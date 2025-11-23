class AIServiceError(Exception):
    """Base exception for AI service errors."""


class ChatCompletionError(AIServiceError):
    """Raised when chat completion generation fails."""


class EmbeddingGenerationError(AIServiceError):
    """Raised when embedding generation fails."""


class AuthenticationError(Exception):
    """Raised when authentication fails."""

