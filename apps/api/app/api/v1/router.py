from fastapi import APIRouter

from app.api.v1.endpoints.auth import router as auth_router
from app.api.v1.endpoints.feed import router as feed_router
from app.api.v1.endpoints.health import router as health_router
from app.api.v1.endpoints.search import router as search_router
from app.api.v1.endpoints.matches import router as matches_router
from app.api.v1.endpoints.transfers import router as transfers_router
from app.api.v1.endpoints.ws import router as ws_router

api_router = APIRouter()
api_router.include_router(auth_router, prefix='/auth', tags=['auth'])
api_router.include_router(feed_router, prefix='/feed', tags=['feed'])
api_router.include_router(health_router, prefix='/health', tags=['health'])
api_router.include_router(search_router, prefix='/search', tags=['search'])
api_router.include_router(matches_router, prefix='/matches', tags=['matches'])
api_router.include_router(transfers_router, prefix='/transfers', tags=['transfers'])
api_router.include_router(ws_router, prefix='/ws', tags=['websocket'])
