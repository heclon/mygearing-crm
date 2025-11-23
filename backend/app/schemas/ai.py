from typing import List, Literal, Optional

from pydantic import BaseModel, Field


class ChatMessage(BaseModel):
    """Represents a single chat message in a conversation."""

    role: Literal["system", "user", "assistant"]
    content: str = Field(..., min_length=1, max_length=8000)


class ChatCompletionRequest(BaseModel):
    """Payload for requesting a chat completion from Azure OpenAI."""

    messages: List[ChatMessage] = Field(..., min_length=1)
    temperature: float = Field(default=0.2, ge=0.0, le=2.0)
    max_tokens: Optional[int] = Field(default=None, ge=32, le=4096)
    top_p: float = Field(default=1.0, ge=0.1, le=1.0)


class ChatCompletionChoice(BaseModel):
    """Single choice returned from Azure OpenAI."""

    index: int
    message: ChatMessage


class ChatCompletionUsage(BaseModel):
    """Token usage summary for chat completions."""

    prompt_tokens: int
    completion_tokens: int
    total_tokens: int


class ChatCompletionResponse(BaseModel):
    """Response structure for chat completions."""

    id: str
    model: str
    choices: List[ChatCompletionChoice]
    usage: ChatCompletionUsage


class EmbeddingRequest(BaseModel):
    """Payload for generating embeddings."""

    input_text: str = Field(..., min_length=1, max_length=8000)


class EmbeddingVector(BaseModel):
    """Embedding vector metadata."""

    index: int
    vector: List[float]


class EmbeddingResponse(BaseModel):
    """Response with embedding vectors."""

    data: List[EmbeddingVector]
    model: str
    usage: ChatCompletionUsage

