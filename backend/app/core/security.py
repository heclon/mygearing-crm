from __future__ import annotations

import logging
from functools import lru_cache
from typing import Any, Dict

import jwt
from jwt import PyJWKClient
from jwt.exceptions import InvalidTokenError

from app.core.config import settings
from app.core.exceptions import AuthenticationError

logger = logging.getLogger(__name__)


class SupabaseJWTValidator:
    """Validate Supabase access tokens."""

    def __init__(self) -> None:
        jwks_uri = f"{settings.supabase_url}/auth/v1/jwks"
        self._jwk_client = PyJWKClient(jwks_uri)
        self._issuer = f"{settings.supabase_url}/auth/v1"

    def validate(self, token: str) -> Dict[str, Any]:
        """Validate a Supabase JWT and return claims."""

        try:
            signing_key = self._jwk_client.get_signing_key_from_jwt(token)
            claims = jwt.decode(
                token,
                signing_key.key,
                algorithms=["HS256", "RS256"],
                options={"verify_aud": False},
                issuer=self._issuer,
            )
        except (InvalidTokenError, AuthenticationError) as exc:
            logger.warning("Token validation failed: %s", exc)
            raise AuthenticationError("Invalid access token") from exc
        return claims


@lru_cache
def get_token_validator() -> SupabaseJWTValidator:
    """Return a cached token validator instance."""

    return SupabaseJWTValidator()

