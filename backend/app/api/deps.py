import uuid
from functools import lru_cache
from typing import AsyncGenerator, Dict

from fastapi import Depends, Header, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import Settings, get_settings
from app.core.exceptions import AuthenticationError
from app.core.security import get_token_validator
from app.db.session import get_db
from app.models.user import User
from app.services.ai_service import AIService
from app.services.user_service import UserService


async def get_database_session() -> AsyncGenerator[AsyncSession, None]:
    """Dependency that yields a database session."""

    async for session in get_db():
        yield session


def get_settings_dependency() -> Settings:
    """Provide application settings as a dependency."""

    return get_settings()


@lru_cache
def _ai_service_factory() -> AIService:
    return AIService()


def get_ai_service(_: Settings = Depends(get_settings_dependency)) -> AIService:
    """Provide a cached AI service instance."""

    return _ai_service_factory()


def get_token_payload(
    authorization: str = Header(..., alias="Authorization"),
) -> Dict[str, object]:
    """Extract and validate the bearer token from the Authorization header."""

    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid authorization header")

    token = authorization.split(" ", 1)[1]
    validator = get_token_validator()
    try:
        return validator.validate(token)
    except AuthenticationError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=str(exc)) from exc


async def get_current_user(
    session: AsyncSession = Depends(get_database_session),
    payload: Dict[str, object] = Depends(get_token_payload),
) -> User:
    """Resolve the currently authenticated user from Supabase JWT."""

    subject = payload.get("sub")
    if not isinstance(subject, str):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing subject claim")

    try:
        user_id = uuid.UUID(subject)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid subject claim") from exc

    try:
        return await UserService.get_user_or_raise(session, user_id)
    except AuthenticationError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=str(exc)) from exc

