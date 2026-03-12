from pydantic import BaseModel, EmailStr

class UserBase(BaseModel):
    email: EmailStr
    full_name: str | None = None
    phone: str | None = None
    role: str

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str | None = None
    phone: str | None = None

class UserOut(UserBase):
    id: int
    class Config:
        from_attributes = True
