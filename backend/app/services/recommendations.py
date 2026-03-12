from sqlalchemy.orm import Session
from app.models.menu import MenuItem
from typing import List

# Simple popularity + category-based heuristic recommender

def recommend_items(db: Session, base_item_id: int | None = None, limit: int = 6) -> List[MenuItem]:
    query = db.query(MenuItem).filter(MenuItem.is_available == True)
    if base_item_id:
        base = db.query(MenuItem).filter(MenuItem.id == base_item_id).first()
        if base:
            query = query.filter(MenuItem.category == base.category, MenuItem.id != base.id)
    return query.order_by(MenuItem.popularity.desc(), MenuItem.rating.desc()).limit(limit).all()
