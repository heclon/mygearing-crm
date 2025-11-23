from fastapi import APIRouter

from app.api.v1.endpoints import ai, health, todos, users

api_router = APIRouter()
api_router.include_router(health.router)
api_router.include_router(ai.router)
api_router.include_router(users.router)
api_router.include_router(todos.router)

