# Football Fusion

A modern football intelligence app inspired by FotMob, built with a Next.js frontend and a FastAPI backend. The project includes modular match, search, transfer, and cache-ready architecture for a production-caliber sports data platform.

## Stack

- Frontend: Next.js 14, TypeScript, Tailwind CSS, TanStack Query, Lucide Icons
- Backend: FastAPI, SQLAlchemy, PostgreSQL-ready models, Redis-ready configuration
- Real-time layer: WebSocket/SSE-ready API design
- Data ingestion: queue-ready background worker architecture

## Local development

### Web app

```bash
cd apps/web
npm install
npm run dev
```

### API

```bash
cd apps/api
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Architecture notes

- PostgreSQL schema is modeled for teams, players, and fixtures with indexes on search and join keys.
- Redis can be used for live score caching with a 15-30s TTL layer.
- WebSocket endpoints can be added under `app/api/v1/ws` for live fixture updates.
- Celery or BullMQ workers can be connected to ingestion tasks for API-Football rate limiting.
