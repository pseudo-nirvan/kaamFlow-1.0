# KaamFlow Backend

Next.js REST API backend for KaamFlow — a voice-first home maintenance platform for India.

## Stack

- **Framework**: Next.js 15 (App Router, API routes only)
- **Language**: TypeScript 5.7 (strict mode)
- **Runtime**: Node.js 20 LTS
- **Package manager**: npm
- **Port**: 8000

## Getting Started

### Prerequisites

- Node.js ≥ 20
- npm

### Install dependencies

```bash
cd backend
npm install
```

### Environment

```bash
cp ../.env.example .env
# Edit .env and fill in credentials (Supabase / OpenAI not required for dev)
```

### Development

```bash
npm run dev
# Backend available at http://localhost:8000
```

### Production build

```bash
npm run build
npm start
```

### Type check

```bash
npm run type-check
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/health` | Health check |

### Health check

```bash
curl http://localhost:8000/api/v1/health
```

Expected response:

```json
{
  "success": true,
  "service": "kaamflow-backend",
  "status": "healthy"
}
```

## Docker

```bash
# From the repository root
docker compose up --build
```

See the root `compose.yaml` for the full service configuration.

## Project Structure

```text
backend/
├── src/
│   ├── app/api/v1/health/route.ts   # Health endpoint
│   ├── config/env.ts                # Environment configuration
│   ├── lib/errors.ts               # HTTP error helpers
│   ├── lib/validation.ts           # Input validation utilities
│   └── types/                       # Shared TypeScript types
├── Dockerfile
├── .dockerignore
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Frontend Integration

The frontend communicates with this backend via REST.

- **Local development**: `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000`
- **Inside Docker**: use the Compose service name `backend` for server-to-server calls; the browser must use the host-mapped port.

See `IMPLEMENTATION_REPORT.md` for the full technical report.
