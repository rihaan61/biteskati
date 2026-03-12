from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.order import Order, OrderStatus
from app.models.menu import MenuItem
from app.schemas.order import OrderCreate, OrderOut, OrderStatusUpdate
from app.auth.jwt import get_current_user, require_role
from app.services.payments import payment_service
from app.websocket.manager import ws_manager

router = APIRouter(tags=["orders"], prefix="/orders")

@router.post("/", response_model=OrderOut)
def create_order(payload: OrderCreate, db: Session = Depends(get_db), user=Depends(get_current_user)):
    # Calculate totals
    items_detail = []
    subtotal = 0.0
    for it in payload.items:
        item = db.query(MenuItem).filter(MenuItem.id == it.item_id, MenuItem.is_available == True).first()
        if not item:
            raise HTTPException(status_code=400, detail=f"Item {it.item_id} unavailable")
        line_total = item.price * it.qty
        subtotal += line_total
        items_detail.append({"item_id": item.id, "name": item.name, "qty": it.qty, "price": item.price})
        # increment popularity
        item.popularity += it.qty
    tax = round(subtotal * 0.05, 2)
    delivery_fee = 30.0 if subtotal < 300 else 0.0
    total = round(subtotal + tax + delivery_fee, 2)

    payment_status = "pending"
    if payload.payment_method == "stripe":
        intent = payment_service.create_payment_intent(int(total * 100))
        payment_status = "requires_payment" if intent else "pending"

    order = Order(
        user_id=user.id,
        items=items_detail,
        subtotal=subtotal,
        tax=tax,
        delivery_fee=delivery_fee,
        total=total,
        payment_method=payload.payment_method,
        payment_status=payment_status,
        delivery_address=payload.delivery_address,
        phone=payload.phone,
    )
    db.add(order)
    db.commit()
    db.refresh(order)
    return order

@router.get("/user", response_model=list[OrderOut])
def list_user_orders(db: Session = Depends(get_db), user=Depends(get_current_user)):
    orders = db.query(Order).filter(Order.user_id == user.id).order_by(Order.id.desc()).all()
    return orders

@router.get("/admin", response_model=list[OrderOut], dependencies=[Depends(require_role("admin"))])
def list_all_orders(db: Session = Depends(get_db)):
    orders = db.query(Order).order_by(Order.id.desc()).all()
    return orders

@router.put("/status", dependencies=[Depends(require_role("admin"))])
def update_status(payload: OrderStatusUpdate, db: Session = Depends(get_db)):
    order = db.query(Order).filter(Order.id == payload.order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if payload.status not in [s.value for s in OrderStatus]:
        raise HTTPException(status_code=400, detail="Invalid status")
    order.status = OrderStatus(payload.status)
    db.commit()
    # Notify WS
    try:
        import asyncio
        asyncio.create_task(ws_manager.broadcast_status(order.id, order.status.value))
    except RuntimeError:
        # No running loop (e.g., in worker), ignore
        pass
    return {"ok": True}
