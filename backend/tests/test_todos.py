import uuid
from datetime import datetime, timezone
from typing import Iterator

import pytest
from fastapi import FastAPI
from httpx import AsyncClient

from app.api import deps
from app.models.enums import UserRole
from app.models.todo import Todo
from app.models.user import User
from app.services.todo_service import TodoService


@pytest.fixture
def todo_user() -> User:
    return User(
        user_id=uuid.uuid4(),
        name="Todo",
        last_name="Owner",
        email="todo@example.com",
        role=UserRole.AGENTS,
        account_id=uuid.uuid4(),
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc),
    )


@pytest.fixture(autouse=True)
def override_user_dependency(app: FastAPI, todo_user: User) -> Iterator[None]:
    app.dependency_overrides[deps.get_current_user] = lambda: todo_user
    yield
    app.dependency_overrides.pop(deps.get_current_user, None)


@pytest.mark.asyncio
async def test_list_todos(client: AsyncClient, todo_user: User, monkeypatch: pytest.MonkeyPatch) -> None:
    todo = Todo(
        todo_id=uuid.uuid4(),
        name="Follow up",
        content="Call the client",
        account="Main",
        user_id=todo_user.user_id,
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc),
    )

    async def mock_list_user_todos(*args, **kwargs):
        return [todo]

    monkeypatch.setattr(TodoService, "list_user_todos", mock_list_user_todos)

    response = await client.get("/v1/todos/")
    assert response.status_code == 200
    data = response.json()
    assert data[0]["name"] == "Follow up"

