from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.user import User
from app.auth.security import get_password_hash, verify_password
from app.auth.jwt import create_access_token

class AuthService:
    def register(self, db: Session, email: str, password: str, full_name: str | None, phone: str | None) -> User:
        existing = db.query(User).filter(User.email == email).first()
        if existing:
            raise HTTPException(status_code=400, detail="Email already registered")
        user = User(email=email, hashed_password=get_password_hash(password), full_name=full_name, phone=phone)
        db.add(user)
        db.commit()
        db.refresh(user)
        return user

    def authenticate(self, db: Session, email: str, password: str) -> str:
        user = db.query(User).filter(User.email == email).first()
        if not user or not verify_password(password, user.hashed_password):
            raise HTTPException(status_code=400, detail="Incorrect email or password")
        token = create_access_token(str(user.id), user.role)
        return token

auth_service = AuthService()
