from pydantic import BaseModel
from typing import Optional

class MenuItemBase(BaseModel):
    name: str
    description: Optional[str] = None
    category: str
    ingredients: Optional[str] = None
    image_url: Optional[str] = None
    price: float
    rating: float | None = 0.0
    is_available: bool = True

class MenuItemCreate(MenuItemBase):
    pass

class MenuItemUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    ingredients: Optional[str] = None
    image_url: Optional[str] = None
    price: Optional[float] = None
    rating: Optional[float] = None
    is_available: Optional[bool] = None

class MenuItemOut(MenuItemBase):
    id: int
    popularity: int
    class Config:
        from_attributes = True
