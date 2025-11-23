from __future__ import annotations

import uuid
from datetime import datetime
from decimal import Decimal
from typing import Optional, TYPE_CHECKING

from sqlalchemy import DateTime, Enum, Numeric, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.models.enums import MembershipType

if TYPE_CHECKING:
    from app.models.account import Account


class Membership(Base):
    """Represents billing tiers available to MyGearing accounts."""

    __tablename__ = "memberships"

    membership_id: Mapped[uuid.UUID] = mapped_column(
        "membership_id",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )
    name: Mapped[MembershipType] = mapped_column(Enum(MembershipType, name="membershiptype"))
    price_aud: Mapped[Decimal] = mapped_column("price_aud", Numeric(10, 2))
    credits: Mapped[Optional[int]]
    created_at: Mapped[datetime] = mapped_column(
        "created_at", DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        "updated_at",
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
    )

    accounts: Mapped[list["Account"]] = relationship(
        "Account",
        back_populates="membership",
        cascade="all, delete-orphan",
    )

    __mapper_args__ = {"eager_defaults": True}

