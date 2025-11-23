from __future__ import annotations

import uuid
from datetime import datetime
from typing import Optional, TYPE_CHECKING

from sqlalchemy import DateTime, Enum, ForeignKey, String, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.models.enums import AccountType

if TYPE_CHECKING:
    from app.models.agency import Agency
    from app.models.membership import Membership
    from app.models.user import User


class Account(Base):
    """Represents tenants/organizations within the platform."""

    __tablename__ = "accounts"

    account_id: Mapped[uuid.UUID] = mapped_column(
        "account_id",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )
    abn: Mapped[Optional[str]] = mapped_column(String(11))
    name: Mapped[str] = mapped_column(String(255))
    email: Mapped[str] = mapped_column(String(255))
    phone: Mapped[Optional[str]] = mapped_column(String(50))
    mobile: Mapped[Optional[str]] = mapped_column(String(50))
    account_type: Mapped[Optional[AccountType]] = mapped_column("account_type", Enum(AccountType, name="accounttype"))
    remaining_credits: Mapped[int] = mapped_column("remaining_credits", default=0)
    membership_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        "membership_id",
        UUID(as_uuid=True),
        ForeignKey("memberships.membership_id", ondelete="SET NULL"),
        nullable=True,
    )
    created_at: Mapped[datetime] = mapped_column(
        "created_at", DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        "updated_at",
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
    )

    membership: Mapped[Optional["Membership"]] = relationship(
        "Membership",
        back_populates="accounts",
    )
    users: Mapped[list["User"]] = relationship(
        "User",
        back_populates="account",
        cascade="all, delete-orphan",
    )
    agencies: Mapped[list["Agency"]] = relationship(
        "Agency",
        back_populates="account",
        cascade="all, delete-orphan",
    )

    __mapper_args__ = {"eager_defaults": True}

