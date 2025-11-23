from __future__ import annotations

import logging
from functools import lru_cache
from typing import Any, Optional

try:
    from azure.identity.aio import DefaultAzureCredential
    from azure.storage.blob import ContentSettings
    from azure.storage.blob.aio import BlobServiceClient
except ModuleNotFoundError as exc:  # pragma: no cover - handled at runtime
    DefaultAzureCredential = None  # type: ignore[assignment]
    ContentSettings = None  # type: ignore[assignment]
    BlobServiceClient = None  # type: ignore[assignment]
    _AZURE_IMPORT_ERROR = exc
else:  # pragma: no cover - exercised when dependencies present
    _AZURE_IMPORT_ERROR = None

from app.core.config import settings

logger = logging.getLogger(__name__)


class StorageService:
    """Service wrapper for Azure Blob Storage interactions."""

    def __init__(self) -> None:
        self._client: Optional[Any] = None
        self._credential: Optional[Any] = None

    async def _get_client(self) -> BlobServiceClient:
        if self._client is not None:
            return self._client

        if BlobServiceClient is None:  # pragma: no cover - executed when deps missing
            raise RuntimeError(
                "Azure storage dependencies are not installed. "
                "Install azure-identity and azure-storage-blob to enable blob interactions."
            ) from _AZURE_IMPORT_ERROR

        if settings.azure_storage_connection_string:
            self._client = BlobServiceClient.from_connection_string(settings.azure_storage_connection_string)
        else:
            account_url = f"https://{settings.azure_storage_account_name}.blob.core.windows.net"
            self._credential = DefaultAzureCredential()
            self._client = BlobServiceClient(account_url=account_url, credential=self._credential)
        return self._client

    async def upload_property_image(self, blob_name: str, data: bytes, content_type: str) -> str:
        """Upload property-related assets to blob storage."""

        client = await self._get_client()
        blob_client = client.get_blob_client(container=settings.azure_storage_property_container, blob=blob_name)

        if ContentSettings is None:  # pragma: no cover - executed when deps missing
            raise RuntimeError(
                "Azure storage dependencies are not installed. "
                "Install azure-storage-blob to enable blob interactions."
            ) from _AZURE_IMPORT_ERROR

        await blob_client.upload_blob(
            data,
            overwrite=True,
            content_settings=ContentSettings(content_type=content_type),
        )
        return blob_client.url

    async def close(self) -> None:
        if self._client is not None:
            await self._client.close()
            self._client = None
        if self._credential is not None:
            await self._credential.close()
            self._credential = None


@lru_cache
def get_storage_service() -> StorageService:
    return StorageService()

