from pydantic import BaseModel
from typing import List, Dict, Any

class OrderItem(BaseModel):
    item_id: int
    name: str
    qty: int
    price: float

class OrderCreate(BaseModel):
    items: List[OrderItem]
    delivery_address: str
    phone: str | None = None
    payment_method: str  # cod or stripe

class OrderOut(BaseModel):
    id: int
    items: List[dict]
    subtotal: float
    tax: float
    delivery_fee: float
    total: float
    status: str
    payment_status: str
    class Config:
        from_attributes = True

class OrderStatusUpdate(BaseModel):
    order_id: int
    status: str
