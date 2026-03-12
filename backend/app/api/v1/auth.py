from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas.auth import LoginRequest, RegisterRequest, Token
from app.schemas.user import UserOut
from app.services.auth import auth_service
from app.db.session import get_db

router = APIRouter(tags=["auth"], prefix="/auth")

@router.post("/register", response_model=UserOut)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    user = auth_service.register(db, payload.email, payload.password, payload.full_name, payload.phone)
    return UserOut(id=user.id, email=user.email, full_name=user.full_name, phone=user.phone, role=user.role)

@router.post("/login", response_model=Token)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    token = auth_service.authenticate(db, payload.email, payload.password)
    return Token(access_token=token)
