from sqlalchemy import Column, Integer, String, Text, Float, Boolean
from app.db.base import Base

class MenuItem(Base):
    __tablename__ = "menu_items"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), index=True, nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String(64), index=True, nullable=False)
    ingredients = Column(Text, nullable=True)
    image_url = Column(String(512), nullable=True)
    price = Column(Float, nullable=False)
    rating = Column(Float, nullable=True, default=0.0)
    is_available = Column(Boolean, default=True)
    popularity = Column(Integer, default=0)
