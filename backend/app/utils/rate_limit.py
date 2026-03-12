import time
from fastapi import Request, HTTPException
from typing import Dict

# Simple in-memory token bucket per IP for demo; can extend to Redis

class RateLimiter:
    def __init__(self, rate: int = 60, per_seconds: int = 60):
        self.rate = rate
        self.per_seconds = per_seconds
        self.buckets: Dict[str, list[float]] = {}

    def __call__(self, request: Request):
        ip = request.client.host if request.client else "unknown"
        now = time.time()
        window_start = now - self.per_seconds
        bucket = self.buckets.setdefault(ip, [])
        # clear old
        self.buckets[ip] = [t for t in bucket if t > window_start]
        if len(self.buckets[ip]) >= self.rate:
            raise HTTPException(status_code=429, detail="Too Many Requests")
        self.buckets[ip].append(now)

rate_limiter = RateLimiter(rate=120, per_seconds=60)
