from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Request
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import text
import time
from app.config import settings
from app.api.v1 import auth as auth_routes
from app.api.v1 import menu as menu_routes
from app.api.v1 import orders as order_routes
from app.websocket.manager import ws_manager
from app.utils.rate_limit import rate_limiter
from app.db.session import engine
from app.db.base import Base
from app.models import user as user_model, menu as menu_model, order as order_model


app = FastAPI(title=settings.PROJECT_NAME)

@app.on_event("startup")
def on_startup():
    # Wait for DB to be ready when running under Docker
    retries = 20
    delay = 1.0
    last_exc = None
    for _ in range(retries):
        try:
            with engine.connect() as conn:
                conn.execute(text("SELECT 1"))
            last_exc = None
            break
        except Exception as e:
            last_exc = e
            time.sleep(delay)
            delay = min(delay * 1.5, 5.0)
    if last_exc:
        # Final attempt; if it fails, raise to surface configuration issues
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
    # Create tables if not using Alembic migrations
    Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def apply_rate_limit(request: Request, call_next):
    try:
        rate_limiter(request)
    except Exception as ex:
        from fastapi.responses import JSONResponse
        return JSONResponse(status_code=429, content={"detail": "Too Many Requests"})
    return await call_next(request)

app.include_router(auth_routes.router, prefix=settings.API_V1_STR)
app.include_router(menu_routes.router, prefix=settings.API_V1_STR)
app.include_router(order_routes.router, prefix=settings.API_V1_STR)

@app.websocket("/ws/orders/{order_id}")
async def websocket_endpoint(websocket: WebSocket, order_id: int):
    await ws_manager.connect(order_id, websocket)
    try:
        while True:
            await websocket.receive_text()  # keepalive/no-op
    except WebSocketDisconnect:
        ws_manager.disconnect(order_id, websocket)

@app.get("/")
async def root():
    return {"message": "BITES KATI ZONE API running"}
