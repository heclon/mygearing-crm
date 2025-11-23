import uuid
from datetime import datetime, timezone
from typing import Iterator

import pytest
from fastapi import FastAPI
from httpx import AsyncClient

from app.api import deps
from app.models.enums import UserRole
from app.models.user import User
from app.services.user_service import UserService


@pytest.fixture
def dummy_user() -> User:
    return User(
        user_id=uuid.uuid4(),
        name="Test",
        last_name="User",
        email="test@example.com",
        mobile=None,
        profile_picture=None,
        role=UserRole.MANAGERS,
        account_id=uuid.uuid4(),
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc),
    )


@pytest.fixture(autouse=True)
def override_current_user(app: FastAPI, dummy_user: User) -> Iterator[None]:
    app.dependency_overrides[deps.get_current_user] = lambda: dummy_user
    yield
    app.dependency_overrides.pop(deps.get_current_user, None)


@pytest.mark.asyncio
async def test_get_current_user_profile(client: AsyncClient, dummy_user: User) -> None:
    response = await client.get("/v1/users/me")
    assert response.status_code == 200
    body = response.json()
    assert body["email"] == dummy_user.email
    assert body["user_id"] == str(dummy_user.user_id)


@pytest.mark.asyncio
async def test_list_account_users(client: AsyncClient, dummy_user: User, monkeypatch: pytest.MonkeyPatch) -> None:
    async def mock_list_account_users(*args, **kwargs):
        return [dummy_user]

    monkeypatch.setattr(UserService, "list_account_users", mock_list_account_users)

    response = await client.get("/v1/users/account")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["user_id"] == str(dummy_user.user_id)

