from typing import Any, Optional
import json
import redis
from app.config import settings

_redis_client: Optional[redis.Redis] = None

if settings.REDIS_URL:
    _redis_client = redis.from_url(settings.REDIS_URL, decode_responses=True)

MENU_CACHE_KEY = "menu:list"

def cache_set(key: str, value: Any, ttl_seconds: int = 60):
    if _redis_client is None:
        return
    _redis_client.setex(key, ttl_seconds, json.dumps(value))

def cache_get(key: str) -> Any | None:
    if _redis_client is None:
        return None
    data = _redis_client.get(key)
    if not data:
        return None
    return json.loads(data)

