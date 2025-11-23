from collections.abc import Iterator
from typing import Any

import pytest
from fastapi import FastAPI
from httpx import AsyncClient

from app.api import deps
from app.schemas.ai import (
    ChatCompletionChoice,
    ChatCompletionRequest,
    ChatCompletionResponse,
    ChatCompletionUsage,
    ChatMessage,
    EmbeddingRequest,
    EmbeddingResponse,
    EmbeddingVector,
)


class DummyAIService:
    async def generate_chat_completion(self, request: ChatCompletionRequest) -> ChatCompletionResponse:  # noqa: ARG002
        return ChatCompletionResponse(
            id="chatcmpl-test",
            model="gpt-4o-mini",
            choices=[
                ChatCompletionChoice(
                    index=0,
                    message=ChatMessage(role="assistant", content="Hello from test"),
                )
            ],
            usage=ChatCompletionUsage(prompt_tokens=5, completion_tokens=12, total_tokens=17),
        )

    async def generate_embedding(self, request: EmbeddingRequest) -> EmbeddingResponse:  # noqa: ARG002
        return EmbeddingResponse(
            data=[EmbeddingVector(index=0, vector=[0.1, 0.2, 0.3])],
            model="text-embedding-3-large",
            usage=ChatCompletionUsage(prompt_tokens=3, completion_tokens=0, total_tokens=3),
        )


@pytest.fixture(autouse=True)
def override_ai_service(app: FastAPI) -> Iterator[None]:
    deps._ai_service_factory.cache_clear()  # type: ignore[attr-defined]
    app.dependency_overrides[deps.get_ai_service] = lambda: DummyAIService()
    yield
    app.dependency_overrides.pop(deps.get_ai_service, None)
    deps._ai_service_factory.cache_clear()  # type: ignore[attr-defined]


@pytest.mark.asyncio
async def test_chat_completion_endpoint(client: AsyncClient) -> None:
    payload: dict[str, Any] = {
        "messages": [{"role": "user", "content": "Hello"}],
        "temperature": 0.2,
    }

    response = await client.post("/v1/ai/chat", json=payload)

    assert response.status_code == 200
    body = response.json()
    assert body["model"] == "gpt-4o-mini"
    assert body["choices"][0]["message"]["content"] == "Hello from test"


@pytest.mark.asyncio
async def test_embeddings_endpoint(client: AsyncClient) -> None:
    payload = {"input_text": "Hello world"}

    response = await client.post("/v1/ai/embeddings", json=payload)

    assert response.status_code == 200
    data = response.json()
    assert data["model"] == "text-embedding-3-large"
    assert len(data["data"][0]["vector"]) == 3

