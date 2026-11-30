# KaamFlow 1.0

> Voice-first home maintenance and repair management platform for India.

## Project Structure

```text
kaamFlow-1.0/
├── frontend/          # Raja's Next.js frontend (port 3000)
├── backend/           # Nirvan's Next.js REST API (port 8000)
├── compose.yaml       # Docker Compose (backend ready, frontend TBD)
├── .env.example       # Environment variable template
└── README.md
```

## Services

| Service | Branch | Port | Status |
|---------|--------|------|--------|
| Backend API | `backend-foundation` | 8000 | ✅ Foundation ready |
| Frontend | `frontend` | 3000 | 🚧 In development |

## Quick Start

### Backend only

```bash
cd backend
npm install
npm run dev
# → http://localhost:8000/api/v1/health
```

### Via Docker

```bash
cp .env.example .env
docker compose up --build
# → Backend: http://localhost:8000
```

## Environment Setup

```bash
cp .env.example .env
# Fill in SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, OPENAI_API_KEY when ready
```

## Documentation

- Backend technical report: [`backend/IMPLEMENTATION_REPORT.md`](backend/IMPLEMENTATION_REPORT.md)
- Backend API guide: [`backend/README.md`](backend/README.md)
