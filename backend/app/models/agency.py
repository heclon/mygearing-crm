from __future__ import annotations

import uuid
from datetime import datetime
from typing import Optional, TYPE_CHECKING

from sqlalchemy import Boolean, DateTime, Enum, ForeignKey, String, Text, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.models.enums import AccountType

if TYPE_CHECKING:
    from app.models.account import Account
    from app.models.agent import Agent


class Agency(Base):
    """Agency details associated with an account."""

    __tablename__ = "agencies"

    agency_id: Mapped[uuid.UUID] = mapped_column(
        "agency_id",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )
    account_id: Mapped[uuid.UUID] = mapped_column(
        "account_id",
        UUID(as_uuid=True),
        ForeignKey("accounts.account_id", ondelete="CASCADE"),
    )
    name: Mapped[str] = mapped_column(String(255))
    account_type: Mapped[Optional[AccountType]] = mapped_column("account_type", Enum(AccountType, name="accounttype"))
    email: Mapped[str] = mapped_column(String(255))
    abn: Mapped[str] = mapped_column(String(11))
    phone: Mapped[str] = mapped_column(String(50))
    logo: Mapped[Optional[str]] = mapped_column(Text)
    address: Mapped[Optional[str]] = mapped_column(Text)
    is_branch: Mapped[bool] = mapped_column("is_branch", Boolean, default=False)
    parent_agency_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        "parent_agency_id",
        UUID(as_uuid=True),
        ForeignKey("agencies.agency_id", ondelete="SET NULL"),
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

    account: Mapped["Account"] = relationship("Account", back_populates="agencies")
    parent_agency: Mapped[Optional["Agency"]] = relationship(
        "Agency",
        remote_side=[agency_id],
        back_populates="child_agencies",
    )
    child_agencies: Mapped[list["Agency"]] = relationship(
        "Agency",
        back_populates="parent_agency",
        cascade="all, delete-orphan",
    )
    agents: Mapped[list["Agent"]] = relationship(
        "Agent",
        back_populates="agency",
        cascade="all, delete-orphan",
    )

    __mapper_args__ = {"eager_defaults": True}

