from collections.abc import AsyncIterator

from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.core.config import settings

engine = create_async_engine(settings.assemble_async_database_url(), echo=False, pool_pre_ping=True)

AsyncSessionLocal = async_sessionmaker(  # type: ignore[assignment]
    bind=engine,
    autoflush=False,
    expire_on_commit=False,
    class_=AsyncSession,
)


async def get_db() -> AsyncIterator[AsyncSession]:
    """FastAPI dependency that yields an async database session."""

    async with AsyncSessionLocal() as session:
        yield session

