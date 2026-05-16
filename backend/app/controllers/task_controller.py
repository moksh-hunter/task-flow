from motor.motor_asyncio import AsyncIOMotorDatabase

from app.schemas.task_schema import TaskCreate, TaskUpdate
from app.services import task_service
from app.services.websocket_manager import websocket_manager


async def create_task(db: AsyncIOMotorDatabase, payload: TaskCreate, user: dict) -> dict:
    task = await task_service.create_task(db, payload, user["id"])
    await websocket_manager.send_to_user(user["id"], "task.created", task)
    return task


async def list_tasks(
    db: AsyncIOMotorDatabase,
    user: dict,
    search: str | None,
    status_filter: str | None,
    priority: str | None,
) -> list[dict]:
    return await task_service.list_tasks(db, user["id"], search, status_filter, priority)


async def update_task(
    db: AsyncIOMotorDatabase, task_id: str, payload: TaskUpdate, user: dict
) -> dict:
    task = await task_service.update_task(db, task_id, payload, user["id"])
    await websocket_manager.send_to_user(user["id"], "task.updated", task)
    return task


async def delete_task(db: AsyncIOMotorDatabase, task_id: str, user: dict) -> dict:
    await task_service.delete_task(db, task_id, user["id"])
    await websocket_manager.send_to_user(user["id"], "task.deleted", {"id": task_id})
    return {"message": "Task deleted successfully"}


async def complete_task(
    db: AsyncIOMotorDatabase, task_id: str, completed: bool, user: dict
) -> dict:
    task = await task_service.set_task_completed(db, task_id, user["id"], completed)
    await websocket_manager.send_to_user(user["id"], "task.updated", task)
    return task
