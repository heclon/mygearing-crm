import logging
from typing import Any, Dict

from pythonjsonlogger import jsonlogger

from app.core.config import settings


class CustomJsonFormatter(jsonlogger.JsonFormatter):
    """JSON formatter with additional context fields."""

    def add_fields(self, log_record: Dict[str, Any], record: logging.LogRecord, message_dict: Dict[str, Any]) -> None:
        super().add_fields(log_record, record, message_dict)
        log_record.setdefault("level", record.levelname)
        log_record.setdefault("logger", record.name)
        log_record.setdefault("app", settings.app_name)
        log_record.setdefault("environment", settings.environment)


def configure_logging() -> None:
    """Configure application-wide logging."""

    logger = logging.getLogger()
    handler = logging.StreamHandler()
    formatter = CustomJsonFormatter(
        "%(asctime)s %(level)s %(name)s %(message)s",
    )
    handler.setFormatter(formatter)
    logger.handlers = [handler]
    logger.setLevel(getattr(logging, settings.log_level, logging.INFO))


