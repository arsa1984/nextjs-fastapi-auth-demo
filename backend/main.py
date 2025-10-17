from fastapi import FastAPI, HTTPException, Depends, Request , Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from datetime import timedelta
from auth import create_access_token, verify_password, get_password_hash, fake_users_db, User, LoginRequest , SECRET_KEY, ALGORITHM
from jose import jwt, JWTError


app = FastAPI()

origins = [
    "http://localhost:3010",
    "http://127.0.0.1:3010",  
    "http://frontend:3010",   
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register endpoint
@app.post("/register")
def register(user: User):
    if user.username in fake_users_db:
        raise HTTPException(status_code=400, detail="User already exists")
    fake_users_db[user.username] = {
        "email": user.email,
        "password": get_password_hash(user.password),
    }
    return {"message": "User registered successfully"}

# Login endpoint
@app.post("/login")
def login(request: LoginRequest):
    user = fake_users_db.get(request.username)
    if not user or not verify_password(request.password, user["password"]):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    token = create_access_token({"sub": request.username}, timedelta(minutes=30))
    response = JSONResponse({"access_token": token})
    response.set_cookie(key="access_token", value=token, httponly=True)
    return response

# Profile endpoint
@app.get("/me")
def get_profile(request: Request):
    token = request.cookies.get("access_token")
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username = payload.get("sub")
        user = fake_users_db.get(username)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        return {"username": username, "email": user["email"]}
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")


# logout endpoint
@app.post("/logout")
def logout(response:Response):
    response.delete_cookie("access_token")
    return {"message": "Logged out"}