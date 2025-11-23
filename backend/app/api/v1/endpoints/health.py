from fastapi import APIRouter

router = APIRouter()


@router.get("/health", summary="Health check", tags=["health"])
async def read_health() -> dict[str, str]:
    """Application health check endpoint."""

    return {"status": "ok"}

