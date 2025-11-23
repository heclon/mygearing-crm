import uuid
from typing import Optional

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.account import Account


class AccountRepository:
    """Data access layer for accounts."""

    @staticmethod
    async def get_by_id(session: AsyncSession, account_id: uuid.UUID) -> Optional<Account]:
        stmt = select(Account).where(Account.account_id == account_id)
        result = await session.execute(stmt)
        return result.scalar_one_or_none()

    @staticmethod
    async def get_by_email(session: AsyncSession, email: str) -> Optional<Account]:
        stmt = select(Account).where(Account.email == email.lower())
        result = await session.execute(stmt)
        return result.scalar_one_or_none()

