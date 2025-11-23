from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_ai_service
from app.core.exceptions import ChatCompletionError, EmbeddingGenerationError
from app.schemas.ai import (
    ChatCompletionRequest,
    ChatCompletionResponse,
    EmbeddingRequest,
    EmbeddingResponse,
)
from app.services.ai_service import AIService

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post(
    "/chat",
    response_model=ChatCompletionResponse,
    summary="Generate chat completion",
    status_code=status.HTTP_200_OK,
)
async def create_chat_completion(
    payload: ChatCompletionRequest,
    ai_service: AIService = Depends(get_ai_service),
) -> ChatCompletionResponse:
    """Create a chat completion response using Azure OpenAI."""

    try:
        return await ai_service.generate_chat_completion(payload)
    except ChatCompletionError as exc:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=str(exc)) from exc


@router.post(
    "/embeddings",
    response_model=EmbeddingResponse,
    summary="Generate embeddings",
    status_code=status.HTTP_200_OK,
)
async def create_embeddings(
    payload: EmbeddingRequest,
    ai_service: AIService = Depends(get_ai_service),
) -> EmbeddingResponse:
    """Generate embeddings using Azure OpenAI."""

    try:
        return await ai_service.generate_embedding(payload)
    except EmbeddingGenerationError as exc:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=str(exc)) from exc

