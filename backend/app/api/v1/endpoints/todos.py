from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_database_session
from app.models.user import User
from app.schemas.todo import TodoResponse
from app.services.todo_service import TodoService

router = APIRouter(prefix="/todos", tags=["todos"])


@router.get("/", response_model=list[TodoResponse], summary="List todos for current user")
async def list_todos(
    session: AsyncSession = Depends(get_database_session),
    current_user: User = Depends(get_current_user),
) -> list[TodoResponse]:
    todos = await TodoService.list_user_todos(session, current_user.user_id)
    return [TodoResponse.model_validate(todo) for todo in todos]

