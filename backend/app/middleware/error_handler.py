from fastapi import Request
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware

from app.core.config import get_settings

settings = get_settings()


class ErrorHandlerMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        try:
            return await call_next(request)
        except RuntimeError as exc:
            return JSONResponse(status_code=500, content={"detail": str(exc)})
        except Exception as exc:
            if settings.environment == "development":
                return JSONResponse(status_code=500, content={"detail": str(exc)})
            return JSONResponse(
                status_code=500,
                content={"detail": "An unexpected server error occurred"},
            )
