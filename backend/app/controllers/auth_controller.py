from datetime import timedelta

from fastapi import HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.core.config import get_settings
from app.schemas.user_schema import TokenResponse, UserCreate, UserLogin
from app.services.user_service import authenticate_user, create_user, serialize_user
from app.utils.security import create_access_token

settings = get_settings()


async def register_user(db: AsyncIOMotorDatabase, payload: UserCreate) -> TokenResponse:
    user = await create_user(db, payload)
    token = create_access_token(
        subject=user["id"],
        expires_delta=timedelta(minutes=settings.access_token_expire_minutes),
    )
    return TokenResponse(access_token=token, user=user)


async def login_user(db: AsyncIOMotorDatabase, payload: UserLogin) -> TokenResponse:
    user = await authenticate_user(db, payload.email, payload.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    serialized_user = serialize_user(user)
    token = create_access_token(
        subject=serialized_user["id"],
        expires_delta=timedelta(minutes=settings.access_token_expire_minutes),
    )
    return TokenResponse(access_token=token, user=serialized_user)
