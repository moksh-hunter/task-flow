from datetime import datetime, timezone

from bson import ObjectId
from fastapi import HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.models.task_model import task_document
from app.schemas.task_schema import TaskCreate, TaskUpdate


def serialize_task(task: dict) -> dict:
    return {
        "id": str(task["_id"]),
        "title": task["title"],
        "description": task.get("description", ""),
        "status": task["status"],
        "priority": task["priority"],
        "due_date": task.get("due_date"),
        "user_id": task["user_id"],
        "created_at": task["created_at"],
        "updated_at": task.get("updated_at"),
    }


def build_task_filters(
    user_id: str,
    search: str | None = None,
    status_filter: str | None = None,
    priority: str | None = None,
) -> dict:
    filters: dict = {"user_id": user_id}
    if status_filter:
        filters["status"] = status_filter
    if priority:
        filters["priority"] = priority
    if search:
        filters["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"description": {"$regex": search, "$options": "i"}},
        ]
    return filters


async def create_task(
    db: AsyncIOMotorDatabase, payload: TaskCreate, user_id: str
) -> dict:
    result = await db.tasks.insert_one(
        task_document(
            title=payload.title,
            description=payload.description,
            priority=payload.priority.value,
            due_date=payload.due_date,
            user_id=user_id,
        )
    )
    task = await db.tasks.find_one({"_id": result.inserted_id})
    return serialize_task(task)


async def list_tasks(
    db: AsyncIOMotorDatabase,
    user_id: str,
    search: str | None = None,
    status_filter: str | None = None,
    priority: str | None = None,
) -> list[dict]:
    filters = build_task_filters(user_id, search, status_filter, priority)
    cursor = db.tasks.find(filters).sort("created_at", -1)
    return [serialize_task(task) async for task in cursor]


async def get_task_or_404(
    db: AsyncIOMotorDatabase, task_id: str, user_id: str
) -> dict:
    if not ObjectId.is_valid(task_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")

    task = await db.tasks.find_one({"_id": ObjectId(task_id), "user_id": user_id})
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    return task


async def update_task(
    db: AsyncIOMotorDatabase, task_id: str, payload: TaskUpdate, user_id: str
) -> dict:
    await get_task_or_404(db, task_id, user_id)
    update_data = payload.model_dump(exclude_unset=True)
    for key in ("status", "priority"):
        if key in update_data and update_data[key] is not None:
            update_data[key] = update_data[key].value

    if not update_data:
        task = await get_task_or_404(db, task_id, user_id)
        return serialize_task(task)

    update_data["updated_at"] = datetime.now(timezone.utc)
    await db.tasks.update_one(
        {"_id": ObjectId(task_id), "user_id": user_id}, {"$set": update_data}
    )
    task = await get_task_or_404(db, task_id, user_id)
    return serialize_task(task)


async def delete_task(db: AsyncIOMotorDatabase, task_id: str, user_id: str) -> None:
    await get_task_or_404(db, task_id, user_id)
    await db.tasks.delete_one({"_id": ObjectId(task_id), "user_id": user_id})


async def set_task_completed(
    db: AsyncIOMotorDatabase, task_id: str, user_id: str, completed: bool
) -> dict:
    return await update_task(
        db,
        task_id,
        TaskUpdate(status="completed" if completed else "pending"),
        user_id,
    )
