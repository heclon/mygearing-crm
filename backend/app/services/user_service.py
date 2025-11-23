import logging
import uuid
from typing import Optional

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import AuthenticationError
from app.models.user import User
from app.repositories.user_repository import UserRepository

logger = logging.getLogger(__name__)


class UserService:
    """Business logic related to users."""

    @staticmethod
    async def get_user_by_id(session: AsyncSession, user_id: uuid.UUID) -> Optional[User]:
        return await UserRepository.get_by_id(session, user_id)

    @staticmethod
    async def get_user_or_raise(session: AsyncSession, user_id: uuid.UUID) -> User:
        user = await UserRepository.get_by_id(session, user_id)
        if user is None:
            logger.warning("User not found for id=%s", user_id)
            raise AuthenticationError("User not found")
        return user

    @staticmethod
    async def list_account_users(session: AsyncSession, account_id: uuid.UUID) -> list[User]:
        return list(await UserRepository.list_by_account(session, account_id))

