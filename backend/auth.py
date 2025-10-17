from datetime import datetime, timedelta
from typing import Optional
from jose import jwt
from passlib.context import CryptContext
from pydantic import BaseModel

# =======================
# Config
# =======================
SECRET_KEY = "supersecretkey"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# bcrypt backend fix (compatible with bcrypt>=4.0)
pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

# Simple in-memory user DB (for demo only)
fake_users_db = {}


# =======================
# Schemas
# =======================
class User(BaseModel):
    username: str
    email: str
    password: str


class LoginRequest(BaseModel):
    username: str
    password: str


# =======================
# Password Utilities
# =======================
def get_password_hash(password: str) -> str:
    """Hash user password safely (limit bcrypt to 72 bytes)."""
    return pwd_context.hash(password[:72])  # prevent >72-byte bug


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify user password."""
    try:
        return pwd_context.verify(plain_password, hashed_password)
    except Exception:
        return False


# =======================
# JWT Utilities
# =======================
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Create a JWT access token."""
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
