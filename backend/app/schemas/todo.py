from datetime import datetime
from typing import Optional

from pydantic import BaseModel, UUID4


class TodoResponse(BaseModel):
    todo_id: UUID4
    name: Optional[str]
    content: Optional[str]
    account: Optional[str]
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}

