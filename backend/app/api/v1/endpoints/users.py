from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_database_session
from app.models.user import User
from app.schemas.user import UserResponse
from app.services.user_service import UserService

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/me", response_model=UserResponse, summary="Get current user profile")
async def read_current_user(current_user: User = Depends(get_current_user)) -> UserResponse:
    return UserResponse.model_validate(current_user)


@router.get(
    "/account",
    response_model=list[UserResponse],
    summary="List users for the current account",
)
async def list_account_users(
    session: AsyncSession = Depends(get_database_session),
    current_user: User = Depends(get_current_user),
) -> list[UserResponse]:
    account_id = current_user.account_id
    if account_id is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="User is not linked to an account")

    users = await UserService.list_account_users(session, account_id)
    return [UserResponse.model_validate(user) for user in users]

