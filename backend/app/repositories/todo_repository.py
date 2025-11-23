import uuid
from typing import Sequence

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.todo import Todo


class TodoRepository:
    """Data access layer for todos."""

    @staticmethod
    async def list_by_user(session: AsyncSession, user_id: uuid.UUID) -> Sequence[Todo]:
        stmt = select(Todo).where(Todo.user_id == user_id).order_by(Todo.created_at.desc())
        result = await session.execute(stmt)
        return result.scalars().all()

