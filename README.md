# BITES KATI ZONE — Full-Stack Food Ordering Platform

Production-grade monorepo containing:
- Frontend: React (Vite), Tailwind CSS, React Router, Redux Toolkit, Axios, Framer Motion
- Backend: FastAPI, PostgreSQL (SQLAlchemy + Alembic), Redis cache, JWT auth, role-based access, WebSockets, Stripe test payments
- Docker Compose for local development

## Monorepo Structure

```
.
├─ frontend/
│  ├─ index.html
│  ├─ package.json
│  ├─ vite.config.ts
│  └─ src/
│     ├─ main.tsx
│     ├─ App.tsx
│     ├─ index.css
│     ├─ assets/
│     ├─ components/
│     ├─ pages/
│     ├─ store/
│     ├─ services/
│     ├─ hooks/
│     ├─ routes/
│     ├─ types/
│     └─ utils/
├─ backend/
│  ├─ app/
│  │  ├─ main.py
│  │  ├─ config.py
│  │  ├─ db/
│  │  │  ├─ base.py
│  │  │  ├─ session.py
│  │  │  └��� init_db.py
│  │  ├─ models/
│  │  │  ├─ user.py
│  │  │  ├─ menu.py
│  │  │  └─ order.py
│  │  ├─ schemas/
│  │  │  ├─ auth.py
│  │  │  ├─ user.py
│  │  │  ├─ menu.py
│  │  │  └─ order.py
│  │  ├─ api/
│  │  │  ├─ deps.py
│  │  │  ├─ v1/
│  │  │  │  ├─ auth.py
│  │  │  │  ├─ menu.py
│  │  │  │  └─ orders.py
│  │  ├─ services/
│  │  │  ├─ auth.py
│  │  │  ├─ cache.py
│  │  │  ├─ payments.py
│  │  │  └─ recommendations.py
│  │  ├─ auth/
│  │  │  ├─ jwt.py
│  │  │  └─ security.py
│  │  ├─ websocket/
│  │  │  └─ manager.py
│  │  ├─ utils/
│  │  │  ├─ pagination.py
│  │  │  └─ rate_limit.py
│  │  └─ alembic/
│  │     ├─ env.py
│  │     ├─ script.py.mako
│  │     └─ versions/
│  ├─ alembic.ini
│  ├─ pyproject.toml
│  └─ Dockerfile
├─ docker/
│  └─ docker-compose.yml
└─ .env.example
```

## Quickstart (Docker Compose)

1. Copy environment file
   cp .env.example .env

2. Start services
   docker compose -f docker/docker-compose.yml up --build

Services:
- Frontend: http://localhost:5173
- Backend API docs: http://localhost:8000/docs
- PgAdmin (optional if enabled): http://localhost:5050
- Redis: localhost:6379

## Local Development (without Docker)

Backend
- Install Python 3.11+
- cd backend
- pip install -e .
- Create .env (see .env.example)
- Run DB: ensure PostgreSQL and Redis are running
- Initialize DB (alembic):
  alembic upgrade head
- Start API:
  uvicorn app.main:app --reload --port 8000

Frontend
- cd frontend
- npm i
- npm run dev

## Deployment

Frontend (Vercel / Netlify)
- Build: npm run build
- Output dir: dist
- Set VITE_API_BASE to your backend URL

Backend (Docker on AWS/Render)
- Build: docker build -t bites-kati-zone-api ./backend
- Run: docker run --env-file .env -p 8000:8000 bites-kati-zone-api
- Use managed PostgreSQL and Redis

## API Overview
- POST /api/v1/auth/register
- POST /api/v1/auth/login
- GET /api/v1/menu
- GET /api/v1/menu/{id}
- POST /api/v1/menu (admin)
- PUT /api/v1/menu/{id} (admin)
- DELETE /api/v1/menu/{id} (admin)
- POST /api/v1/orders
- GET /api/v1/orders/user
- GET /api/v1/orders/admin (admin)
- PUT /api/v1/orders/status (admin)
- WebSocket: /ws/orders/{order_id}

## Notes
- Stripe is configured for test mode only. Use 4242 4242 4242 4242.
- Basic AI recommender is a simple popularity + item-based heuristic with room for extension.
- Rate limiting is token-bucket per-IP (in-memory/Redis backed toggle).
- CORS is configured for local dev and can be restricted in production.
