from bson import ObjectId
from fastapi import HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.models.user_model import user_document
from app.schemas.user_schema import UserCreate
from app.utils.security import get_password_hash, verify_password


def serialize_user(user: dict) -> dict:
    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "created_at": user.get("created_at"),
    }


async def get_user_by_email(db: AsyncIOMotorDatabase, email: str) -> dict | None:
    return await db.users.find_one({"email": email.lower()})


async def get_user_by_id(db: AsyncIOMotorDatabase, user_id: str) -> dict | None:
    if not ObjectId.is_valid(user_id):
        return None
    return await db.users.find_one({"_id": ObjectId(user_id)})


async def create_user(db: AsyncIOMotorDatabase, payload: UserCreate) -> dict:
    existing_user = await get_user_by_email(db, payload.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A user with this email already exists",
        )

    hashed_password = get_password_hash(payload.password)
    result = await db.users.insert_one(
        user_document(payload.name, payload.email, hashed_password)
    )
    user = await db.users.find_one({"_id": result.inserted_id})
    return serialize_user(user)


async def authenticate_user(
    db: AsyncIOMotorDatabase, email: str, password: str
) -> dict | None:
    user = await get_user_by_email(db, email)
    if not user or not verify_password(password, user["hashed_password"]):
        return None
    return user
