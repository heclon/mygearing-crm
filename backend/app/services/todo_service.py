import uuid

from sqlalchemy.ext.asyncio import AsyncSession

from app.repositories.todo_repository import TodoRepository


class TodoService:
    """Business logic for Todos."""

    @staticmethod
    async def list_user_todos(session: AsyncSession, user_id: uuid.UUID):
        return await TodoRepository.list_by_user(session, user_id)

