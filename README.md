# 🚀 Next.js + FastAPI Auth Starter (Dockerized)

A Full-Stack Authentication Demo built with Next.js (TypeScript) and FastAPI (Python) — fully containerized with Docker Compose.
Includes Register, Login, and Protected Dashboard with cookie-based JWT authentication.


---

## 🧩 Tech Stack

### Frontend
- Next.js 15 + TypeScript
- TailwindCSS for styling
- Fetch API with session cookies
- Environment-based API config

### Backend
- FastAPI + Python 3.11
- JWT authentication (via python-jose)
- Password hashing (passlib[bcrypt])
- CORS and secure cookies
- In-memory user store (can be upgraded to DB)

### DevOps
- Docker & Docker Compose
- Two containers (frontend & backend)
- Shared bridge network (appnet)
- Hot reload for both services


## 📂 Project Structure

nextjs-fastapi-auth-demo/
│
├── backend/
│   ├── main.py            # FastAPI app with routes
│   ├── auth.py            # JWT + password utilities
│   ├── requirements.txt   # Backend dependencies
│   └── Dockerfile         # FastAPI image config
│
├── frontend/
│   ├── pages/
│   │   ├── index.tsx      # Home
│   │   ├── login.tsx      # Login page
│   │   ├── register.tsx   # Register page
│   │   └── dashboard.tsx  # Protected route
│   ├── styles/            # Tailwind styles
│   ├── .env.local         # API URL (used by Next.js)
│   └── Dockerfile         # Next.js image config
│
└── docker-compose.yml     # Multi-container orchestration



---

## ⚙️ Environment Variables

Create this file inside frontend/.env.local 👇

NEXT_PUBLIC_API_URL=http://backend:8000

Note:
The name “backend” works because both services share the same Docker network.

## 🧠 How It Works

1. Register – POST /register → creates user in memory  
2. Login – POST /login → validates credentials, sets access_token cookie  
3. Dashboard – GET /me → reads JWT from cookie and returns user info  
4. Logout – (optional) can be added to clear cookie  

## 🐳 Run with Docker

**1️⃣ Build and start containers**
```bash
docker compose up --build

2️⃣ Open in browser:
Frontend → http://localhost:3010
Backend  → http://localhost:8010/docs

3️⃣ Stop containers:
docker compose down

───────────────────────────────────────────────────────────────
🧪 Testing the API (via Swagger)
───────────────────────────────────────────────────────────────

Visit:
http://localhost:8010/docs

Try these endpoints:
POST /register → create a new user  
POST /login → get JWT cookie  
GET /me → view user profile (requires cookie)

───────────────────────────────────────────────────────────────
🔐 Auth Flow Summary
───────────────────────────────────────────────────────────────

[Frontend Form] → POST /register → FastAPI creates user  
               → POST /login → sets cookie  
               → GET /me → retrieves user info  

✅ Cookies are HttpOnly for security  
✅ Works cross-origin via CORS middleware  
✅ Fully isolated with Docker network  

───────────────────────────────────────────────────────────────
🧰 Commands
───────────────────────────────────────────────────────────────

docker compose up --build     # Build and start both containers  
docker compose down           # Stop and remove containers  
docker compose logs -f backend  # View FastAPI logs  
docker compose exec frontend sh  # Open shell in frontend container  

───────────────────────────────────────────────────────────────
🌟 Optional Enhancements (for portfolio boost)
───────────────────────────────────────────────────────────────

🗃️ SQLite + SQLAlchemy  → Replace fake DB with persistent storage  
🔄 Refresh Tokens        → Auto re-login after token expiry  
🚪 Logout Endpoint       → Clear cookie manually  
🧭 Protected Routes      → Redirect unauthenticated users in Next.js  
🎨 Better UI             → Tailwind + Toast notifications  
📖 README Showcase       → Add screenshots & live demo link  

───────────────────────────────────────────────────────────────
🧱 Example Docker Network
───────────────────────────────────────────────────────────────

Frontend → http://backend:8000/register  
Backend  → http://localhost:8010/  

───────────────────────────────────────────────────────────────
🧑‍💻 Author
───────────────────────────────────────────────────────────────

Your Name  
GitHub: https://github.com/yourusername  
Email: you@example.com  

───────────────────────────────────────────────────────────────
🏁 Final Notes
───────────────────────────────────────────────────────────────

This project is perfect for showcasing:
- Full-stack integration  
- Docker skills  
- API security basics  
- Next.js + FastAPI workflow  

You can easily deploy it on:
- Vercel + Render  
- Railway + Docker Hub  
- Any VPS (Docker-ready)

“Simple stack, clean architecture, and real authentication — all in one demo.” 💪
