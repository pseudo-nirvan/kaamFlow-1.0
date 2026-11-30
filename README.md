# KaamFlow 1.0

> Voice-first home maintenance and repair management platform for India.

## Project Structure

```text
kaamFlow-1.0/
├── frontend/          # Raja's Next.js frontend (frontend branch, port 3000)
├── backend/           # Nirvan's Next.js REST API (backend-foundation branch, port 8000)
├── compose.yaml       # Docker Compose (backend service only; frontend pending integration)
├── .env.example       # Environment variable template
└── README.md
```

## Services

| Service | Branch | Port | Status |
|---------|--------|------|--------|
| Backend API | `backend-foundation` | 8000 | Foundation verified (health endpoint + strict TS + production build) |
| Frontend | `frontend` | 3000 | Scaffold ready (Next.js 16 + Tailwind v4 + shadcn/ui) |

## Quick Start

### Backend only

```bash
cd backend
npm ci
cp ../.env.example .env
npm run dev
# -> http://localhost:8000/api/v1/health
```

### Production mode (local)

```bash
cd backend
npm ci
npm run build
# Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in environment before starting
npm start
```

### Via Docker

```bash
cp .env.example .env
docker compose config
docker compose up --build
# -> Backend: http://localhost:8000/api/v1/health
```

> **Note:** `compose.yaml` currently defines only the `backend` service because the `frontend` Next.js app lives on the separate `frontend` branch and has not yet been integrated into `main`. Docker commands have not yet been executed in an environment with Docker installed.

## Environment Setup

```bash
cp .env.example .env
```

- **Development (`npm run dev`):** starts without Supabase or OpenAI credentials.
- **Production (`npm start` / Docker):** requires `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`; `OPENAI_API_KEY` remains optional until voice features are added.

## Documentation

- Backend technical report: [`backend/IMPLEMENTATION_REPORT.md`](backend/IMPLEMENTATION_REPORT.md)
- Backend API guide: [`backend/README.md`](backend/README.md)
