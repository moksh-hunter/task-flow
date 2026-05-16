from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from jose import JWTError, jwt

from app.core.config import get_settings
from app.db.database import get_database
from app.services.user_service import get_user_by_id
from app.services.websocket_manager import websocket_manager

router = APIRouter(tags=["WebSockets"])
settings = get_settings()


@router.websocket("/ws/tasks")
async def task_updates(websocket: WebSocket):
    token = websocket.query_params.get("token")
    if not token:
        await websocket.close(code=1008)
        return

    try:
        payload = jwt.decode(token, settings.jwt_secret_key, algorithms=[settings.jwt_algorithm])
        user_id = payload.get("sub")
    except JWTError:
        await websocket.close(code=1008)
        return

    db = get_database()
    user = await get_user_by_id(db, user_id)
    if not user:
        await websocket.close(code=1008)
        return

    await websocket_manager.connect(user_id, websocket)
    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        websocket_manager.disconnect(user_id, websocket)
