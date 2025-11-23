from datetime import datetime
from typing import Optional

from pydantic import BaseModel, EmailStr, UUID4

from app.models.enums import UserRole


class UserResponse(BaseModel):
    user_id: UUID4
    name: str
    last_name: str
    email: EmailStr
    mobile: Optional[str] = None
    profile_picture: Optional[str] = None
    role: UserRole
    account_id: Optional[UUID4] = None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}

