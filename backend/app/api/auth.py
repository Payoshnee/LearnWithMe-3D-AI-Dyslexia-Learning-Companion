from fastapi import APIRouter, Depends, Header, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.base import LoginRequest, LoginResponse, RegisterRequest
from app.services.auth_service import authenticate, issue_token, register, validate_token

router = APIRouter(prefix="/api/auth", tags=["authentication"])
def response(user): return LoginResponse(message="Welcome to LearnWithMe", name=user.name, email=user.email, token=issue_token(user))

@router.post("/register", response_model=LoginResponse, status_code=201)
def register_account(payload: RegisterRequest, db: Session = Depends(get_db)):
    return response(register(db, payload.name, payload.email, payload.password))

@router.post("/login", response_model=LoginResponse)
def login_account(payload: LoginRequest, db: Session = Depends(get_db)):
    return response(authenticate(db, payload.email, payload.password))

@router.get("/session", response_model=LoginResponse)
def validate_session(authorization: str | None = Header(default=None), db: Session = Depends(get_db)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="A session token is required.")
    user_id = validate_token(authorization.removeprefix("Bearer "))
    from app.models import User
    user = db.get(User, user_id)
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Session account no longer exists.")
    return response(user)
