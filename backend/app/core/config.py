from functools import lru_cache
from typing import List, Literal, Optional

from pydantic import AnyHttpUrl, PostgresDsn, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application configuration sourced from environment variables."""

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = "MyGearing API"
    environment: Literal["dev", "staging", "prod"] = "dev"

    azure_openai_endpoint: AnyHttpUrl
    azure_openai_api_key: str
    azure_openai_api_version: str = "2024-05-01-preview"
    azure_openai_chat_deployment: str
    azure_openai_embedding_deployment: str

    database_url: PostgresDsn

    allowed_cors_origins: List[AnyHttpUrl] = []
    azure_storage_account_name: str
    azure_storage_connection_string: Optional[str] = None
    azure_storage_property_container: str = "property-images"
    azure_storage_document_container: str = "documents"

    supabase_url: AnyHttpUrl
    supabase_anon_key: str
    supabase_service_role_key: Optional[str] = None

    log_level: Literal["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"] = "INFO"

    def assemble_async_database_url(self) -> str:
        """Convert sync Postgres DSN into asyncpg-compatible DSN."""
        dsn = str(self.database_url)
        if not dsn.startswith("postgresql://"):
            raise ValueError("database_url must start with postgresql://")
        return dsn.replace("postgresql://", "postgresql+asyncpg://", 1)

    @field_validator("allowed_cors_origins", mode="before")
    @classmethod
    def convert_cors_origin(cls, value: Optional[str | List[AnyHttpUrl]]) -> List[AnyHttpUrl]:
        if value is None or value == "":
            return []
        if isinstance(value, str):
            return [origin.strip() for origin in value.split(",") if origin.strip()]
        return value


@lru_cache
def get_settings() -> Settings:
    """Return a cached instance of application settings."""

    return Settings()


settings = get_settings()

