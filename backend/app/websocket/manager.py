from typing import Dict, List
from fastapi import WebSocket

class ConnectionManager:
    def __init__(self):
        self.active_connections: Dict[int, List[WebSocket]] = {}

    async def connect(self, order_id: int, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.setdefault(order_id, []).append(websocket)

    def disconnect(self, order_id: int, websocket: WebSocket):
        conns = self.active_connections.get(order_id, [])
        if websocket in conns:
            conns.remove(websocket)
        if not conns:
            self.active_connections.pop(order_id, None)

    async def broadcast_status(self, order_id: int, status: str):
        for ws in self.active_connections.get(order_id, []):
            await ws.send_json({"order_id": order_id, "status": status})

ws_manager = ConnectionManager()
