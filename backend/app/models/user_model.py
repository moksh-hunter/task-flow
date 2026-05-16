from datetime import datetime, timezone
from typing import Any, Dict


def user_document(name: str, email: str, hashed_password: str) -> Dict[str, Any]:
    return {
        "name": name,
        "email": email.lower(),
        "hashed_password": hashed_password,
        "created_at": datetime.now(timezone.utc),
    }
