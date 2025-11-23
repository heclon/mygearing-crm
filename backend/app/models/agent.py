from __future__ import annotations

import uuid
from datetime import datetime
from typing import Optional, TYPE_CHECKING

from sqlalchemy import DateTime, ForeignKey, String, Text, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.models.agency import Agency


class Agent(Base):
    """Agency agents."""

    __tablename__ = "agents"

    agent_id: Mapped[uuid.UUID] = mapped_column(
        "agent_id",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )
    full_name: Mapped[str] = mapped_column("full_name", String(255))
    phone: Mapped[Optional[str]] = mapped_column(String(50))
    mobile: Mapped[Optional[str]] = mapped_column(String(50))
    email: Mapped[str] = mapped_column(String(255))
    photo: Mapped[Optional[str]] = mapped_column(Text)
    agency_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        "agency_id",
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

    agency: Mapped[Optional["Agency"]] = relationship("Agency", back_populates="agents")

    __mapper_args__ = {"eager_defaults": True}

