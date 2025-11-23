import os
import sys
from collections.abc import AsyncIterator
from pathlib import Path
from typing import Generator

import pytest
import pytest_asyncio
from fastapi import FastAPI
from httpx import ASGITransport, AsyncClient

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

os.environ.setdefault("AZURE_OPENAI_ENDPOINT", "https://example.openai.azure.com/")
os.environ.setdefault("AZURE_OPENAI_API_KEY", "test-key")
os.environ.setdefault("AZURE_OPENAI_CHAT_DEPLOYMENT", "gpt-4o-mini")
os.environ.setdefault("AZURE_OPENAI_EMBEDDING_DEPLOYMENT", "text-embedding-3-large")
os.environ.setdefault("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/postgres")
os.environ.setdefault("AZURE_STORAGE_ACCOUNT_NAME", "teststorage")
os.environ.setdefault("AZURE_STORAGE_PROPERTY_CONTAINER", "property-images")
os.environ.setdefault("SUPABASE_URL", "http://localhost:54321")
os.environ.setdefault("SUPABASE_ANON_KEY", "test-anon-key")
os.environ.setdefault("ENTRA_B2C_TENANT", "contoso")
os.environ.setdefault("ENTRA_B2C_DOMAIN", "contoso.b2clogin.com")
os.environ.setdefault("ENTRA_B2C_SIGN_IN_POLICY", "B2C_1_signupsignin")
os.environ.setdefault("ENTRA_B2C_CLIENT_ID", "00000000-0000-0000-0000-000000000000")


@pytest.fixture(name="app")
def app_fixture() -> Generator[FastAPI, None, None]:
    from app.main import app as fastapi_app

    yield fastapi_app


@pytest_asyncio.fixture(name="client")
async def client_fixture(app: FastAPI) -> AsyncIterator[AsyncClient]:
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://testserver") as client:
        yield client

