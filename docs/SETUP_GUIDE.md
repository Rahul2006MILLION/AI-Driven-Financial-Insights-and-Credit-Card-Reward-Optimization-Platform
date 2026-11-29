# CLIQ Local Setup & Development Guide

Follow these instructions to set up, run and test CLIQ locally. They were verified end to end on an Apple Silicon (M1) Mac running macOS 26 with Python 3.12.14 and Node.js 25.

The root [README](../README.md#getting-started) carries the same steps in condensed form.

---

## Prerequisites

| Tool | Version | Notes |
| :--- | :--- | :--- |
| Python | **3.12** (3.12.14 verified) | The backend Docker image also uses `python:3.12-slim`. |
| [uv](https://docs.astral.sh/uv/) | any recent | Recommended on macOS — see the Homebrew note below. Plain `venv` + `pip` also works. |
| Node.js / npm | Node 20+ (20 is used by the frontend Dockerfile; 25.8 verified locally) | `npm ci` installs from the committed lockfile. |
| Git | any | |

No database server, Supabase project or AI key is required for local development: the backend defaults to a local SQLite file and a deterministic, on-device assistant engine.

### macOS: Homebrew Python 3.12 and `pyexpat`

On some Homebrew installs, `python@3.12` ships a `pyexpat` module that is newer than the system `libexpat`. Symptoms: `pip` fails during `ensurepip` with a `truststore` import error, and `uv` reports *"Broken Python installation, platform.mac_ver() returned an empty value"*. Check with:

```bash
python3.12 -c "import pyexpat, platform; print(platform.mac_ver()[0])"
```

If that raises `Symbol not found: _XML_SetAllocTrackerActivationThreshold`, use a uv-managed interpreter for the project instead of reinstalling system packages:

```bash
uv python install 3.12
```

---

## 1. Backend

```bash
cd backend

# Create the virtual environment (uv-managed Python 3.12)
uv venv --python 3.12 .venv
source .venv/bin/activate
uv pip install -r requirements.txt
#   — or, with a working system Python 3.12:
#   python3.12 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt

# Configure (backend/.env is gitignored)
cp ../.env.example .env
#   then set APP_SECRET_KEY to a long random value, e.g.:
#   python -c "import secrets; print(secrets.token_urlsafe(48))"

# Run
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

- Health check: <http://localhost:8000/health>
- Swagger UI: <http://localhost:8000/docs> · ReDoc: <http://localhost:8000/redoc>

On first start the backend creates `backend/data/cliq.db`, seeds spending categories, the offer source registry, sample offers, and a **local development** admin account (see the README's security section before deploying).

> `requirements.txt` declares `sqlalchemy[asyncio]` (pulls in `greenlet`), `pydantic[email]` (pulls in `email-validator`) and `pypdf`. Older checkouts that lack these extras fail at import time with `ImportError` on a fresh environment.

---

## 2. Frontend

```bash
cd frontend
npm ci
echo "NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1" > .env.local   # gitignored
npm run dev            # http://localhost:3000
```

---

## 3. Choosing free ports

Ports 3000 and 8000 are the defaults. If either is taken, pick free ones rather than stopping other software:

```bash
lsof -nP -iTCP -sTCP:LISTEN | grep -E ':(300[0-9]|80[0-9]{2})\b'   # what is listening
free_port() { for p in "$@"; do lsof -nP -iTCP:$p -sTCP:LISTEN >/dev/null 2>&1 || { echo $p; return; }; done; }
FRONTEND_PORT=$(free_port 3000 3001 3002 3003)
BACKEND_PORT=$(free_port 8000 8001 8002 8080 8081)
```

Then keep the three settings in step:

| Setting | Where | Value |
| :--- | :--- | :--- |
| `--port $BACKEND_PORT` | `uvicorn` command | backend port |
| `ALLOWED_ORIGINS` | `backend/.env` | `http://localhost:$FRONTEND_PORT,http://127.0.0.1:$FRONTEND_PORT` |
| `NEXT_PUBLIC_API_URL` | `frontend/.env.local` | `http://localhost:$BACKEND_PORT/api/v1` |
| `CLIQ_BACKEND_ORIGIN` *(optional)* | environment of `next dev` | `http://127.0.0.1:$BACKEND_PORT` — only used by the same-origin `/api/v1` proxy in `next.config.mjs` |

Start the frontend with `npx next dev -p $FRONTEND_PORT`. Restart `next dev` after changing `.env.local`; `NEXT_PUBLIC_*` values are inlined at build time.

---

## 4. Automated checks

```bash
# Backend — 75 tests (unit, security, API end-to-end)
cd backend && source .venv/bin/activate
pytest -q
pytest tests/security -q        # security & privacy subset

# Frontend
cd frontend
npx tsc --noEmit                # type check
npm run build                   # production build (21 static routes)
```

Several offer-discovery tests make **live HTTP requests** to bank and merchant sites. Their results depend on those sites' current responses, so they can fail offline or when a site changes its bot policy — see [TESTING.md](TESTING.md#network-dependent-tests).
