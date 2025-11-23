from __future__ import annotations

import uuid
from datetime import datetime
from typing import Optional, TYPE_CHECKING

from sqlalchemy import DateTime, Enum, ForeignKey, String, Text, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.models.enums import UserRole

if TYPE_CHECKING:
    from app.models.account import Account
    from app.models.todo import Todo


class User(Base):
    """Platform user record synchronized from Azure Entra ID B2C claims."""

    __tablename__ = "users"

    user_id: Mapped[uuid.UUID] = mapped_column(
        "user_id",
        UUID(as_uuid=True),
        primary_key=True,
    )
    name: Mapped[str] = mapped_column(String(255))
    last_name: Mapped[str] = mapped_column("last_name", String(255))
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    mobile: Mapped[Optional[str]] = mapped_column(String(50))
    profile_picture: Mapped[Optional[str]] = mapped_column("profile_picture", Text)
    role: Mapped[UserRole] = mapped_column(Enum(UserRole, name="userrole"), default=UserRole.AGENTS)
    account_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        "account_id",
        UUID(as_uuid=True),
        ForeignKey("accounts.account_id", ondelete="SET NULL"),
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

    account: Mapped[Optional["Account"]] = relationship("Account", back_populates="users")
    todos: Mapped[list["Todo"]] = relationship("Todo", back_populates="user")

    __mapper_args__ = {"eager_defaults": True}

