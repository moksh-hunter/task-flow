from datetime import datetime, timezone
from typing import Any, Dict, Optional


def task_document(
    title: str,
    description: Optional[str],
    priority: str,
    due_date,
    user_id: str,
) -> Dict[str, Any]:
    return {
        "title": title,
        "description": description or "",
        "status": "pending",
        "priority": priority,
        "due_date": due_date,
        "user_id": user_id,
        "created_at": datetime.now(timezone.utc),
        "updated_at": datetime.now(timezone.utc),
    }
