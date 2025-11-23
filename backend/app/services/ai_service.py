from __future__ import annotations

import logging
from typing import Optional

from openai import AsyncAzureOpenAI
from openai._exceptions import OpenAIError

from app.core.config import settings
from app.core.exceptions import ChatCompletionError, EmbeddingGenerationError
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

logger = logging.getLogger(__name__)


class AIService:
    """Service layer responsible for interacting with Azure OpenAI."""

    def __init__(self, client: Optional[AsyncAzureOpenAI] = None) -> None:
        self._client = client or AsyncAzureOpenAI(
            api_key=settings.azure_openai_api_key,
            api_version=settings.azure_openai_api_version,
            azure_endpoint=str(settings.azure_openai_endpoint),
        )
        self._chat_deployment = settings.azure_openai_chat_deployment
        self._embedding_deployment = settings.azure_openai_embedding_deployment

    async def generate_chat_completion(self, request: ChatCompletionRequest) -> ChatCompletionResponse:
        """Generate a chat completion using Azure OpenAI."""

        try:
            response = await self._client.chat.completions.create(
                model=self._chat_deployment,
                messages=[message.model_dump() for message in request.messages],
                temperature=request.temperature,
                max_tokens=request.max_tokens,
                top_p=request.top_p,
            )
        except OpenAIError as exc:
            logger.exception("Azure OpenAI chat completion failed")
            raise ChatCompletionError(str(exc)) from exc

        usage = response.usage
        if usage is None:
            usage = ChatCompletionUsage(prompt_tokens=0, completion_tokens=0, total_tokens=0)
        else:
            usage = ChatCompletionUsage(
                prompt_tokens=usage.prompt_tokens or 0,
                completion_tokens=usage.completion_tokens or 0,
                total_tokens=usage.total_tokens or 0,
            )

        choices = [
            ChatCompletionChoice(
                index=choice.index,
                message=ChatMessage(role=choice.message.role, content=choice.message.content or ""),
            )
            for choice in response.choices
        ]

        return ChatCompletionResponse(
            id=response.id or "",
            model=response.model or self._chat_deployment,
            choices=choices,
            usage=usage,
        )

    async def generate_embedding(self, request: EmbeddingRequest) -> EmbeddingResponse:
        """Generate embeddings for the provided input text."""

        try:
            response = await self._client.embeddings.create(
                model=self._embedding_deployment,
                input=request.input_text,
            )
        except OpenAIError as exc:
            logger.exception("Azure OpenAI embedding generation failed")
            raise EmbeddingGenerationError(str(exc)) from exc

        usage = response.usage
        usage_payload = ChatCompletionUsage(
            prompt_tokens=getattr(usage, "prompt_tokens", 0) or 0,
            completion_tokens=getattr(usage, "completion_tokens", 0) or 0,
            total_tokens=getattr(usage, "total_tokens", 0) or 0,
        )

        vectors = [
            EmbeddingVector(index=item.index, vector=list(item.embedding)) for item in response.data
        ]

        return EmbeddingResponse(
            data=vectors,
            model=response.model or self._embedding_deployment,
            usage=usage_payload,
        )

