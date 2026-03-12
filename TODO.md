clear
# Run CAFE Project Manually (VSCode Terminals)

## Steps:

1. [x] Create .env file with required config
2. [x] Backend: cd backend && python -m venv venv && venv\\Scripts\\Activate.ps1 && pip install -r requirements.txt
3. [ ] Backend: Ensure Postgres (5432, bkz db) & Redis (6379) running locally (install winget, start services)
4. [ ] Backend: cd backend/app/alembic && alembic upgrade head && cd ../../
5. [ ] Backend: uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
6. [ ] Frontend (new terminal): cd frontend && npm i && npm run dev
7. [ ] Test: Frontend http://localhost:5173, API docs http://localhost:8000/docs (register/login via docs)

Note: Local Postgres/Redis required (no Docker). Startup retries DB connect.

Access app, use Stripe test card 4242424242424242.
