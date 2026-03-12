from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
from app.db.session import get_db
from app.models.menu import MenuItem
from app.schemas.menu import MenuItemCreate, MenuItemOut, MenuItemUpdate
from app.auth.jwt import require_role, get_current_user
from app.services.cache import cache_get, cache_set, MENU_CACHE_KEY
from app.utils.pagination import paginate

router = APIRouter(tags=["menu"], prefix="/menu")

@router.get("/", response_model=list[MenuItemOut])
def list_menu(
    db: Session = Depends(get_db),
    category: Optional[str] = None,
    search: Optional[str] = None,
    sort: Optional[str] = Query(None, description="price_asc|price_desc|popularity"),
    page: int = 1,
    page_size: int = 50,
):
    if not category and not search and not sort and page == 1 and page_size >= 50:
        cached = cache_get(MENU_CACHE_KEY)
        if cached:
            return cached
    query = db.query(MenuItem).filter(MenuItem.is_available == True)
    if category:
        query = query.filter(MenuItem.category == category)
    if search:
        like = f"%{search}%"
        query = query.filter(MenuItem.name.ilike(like))
    if sort == "price_asc":
        query = query.order_by(MenuItem.price.asc())
    elif sort == "price_desc":
        query = query.order_by(MenuItem.price.desc())
    else:
        query = query.order_by(MenuItem.popularity.desc(), MenuItem.rating.desc())
    items = [MenuItemOut.model_validate(i) for i in paginate(query, page, page_size)["items"]]
    if not category and not search and not sort and page == 1 and page_size >= 50:
        cache_set(MENU_CACHE_KEY, [i.model_dump() for i in items], ttl_seconds=60)
    return items

@router.get("/{item_id}", response_model=MenuItemOut)
def get_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(MenuItem).filter(MenuItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

@router.post("/", response_model=MenuItemOut, dependencies=[Depends(require_role("admin"))])
def create_item(payload: MenuItemCreate, db: Session = Depends(get_db)):
    item = MenuItem(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@router.put("/{item_id}", response_model=MenuItemOut, dependencies=[Depends(require_role("admin"))])
def update_item(item_id: int, payload: MenuItemUpdate, db: Session = Depends(get_db)):
    item = db.query(MenuItem).filter(MenuItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    for k, v in payload.model_dump(exclude_unset=True).items():
        setattr(item, k, v)
    db.commit()
    db.refresh(item)
    return item

@router.delete("/{item_id}", dependencies=[Depends(require_role("admin"))])
def delete_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(MenuItem).filter(MenuItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(item)
    db.commit()
    return {"ok": True}
