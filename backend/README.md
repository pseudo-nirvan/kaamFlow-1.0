# KaamFlow Backend

Next.js App Router REST API backend for KaamFlow.

## Requirements

- Node.js 20 LTS (or >= 20)
- npm
- Docker (optional, for containerized builds)

## Install and Run

```bash
cd backend
npm ci
cp ../.env.example .env
npm run dev
```

The API runs at `http://localhost:8000`.

## Verification Checks

```bash
npm run type-check
npm run build
```

## Health Endpoint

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

## Environment Variables

| Variable | Required in Dev | Required in Prod | Notes |
|----------|----------------|------------------|-------|
| `PORT` | No (default `8000`) | No (default `8000`) | Must be integer `1–65535` |
| `FRONTEND_ORIGIN` | No (default `http://localhost:3000`) | Recommended | Used for `/api/*` CORS header |
| `SUPABASE_URL` | No | Yes | Validated at startup in `src/instrumentation.ts` |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Yes | Server-only; never prefix with `NEXT_PUBLIC_` |
| `OPENAI_API_KEY` | No | No (optional until AI tasks) | Server-only |

Development can run without Supabase or OpenAI credentials. In production (`NODE_ENV=production`), `src/instrumentation.ts` validates `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` at server startup.

## Docker

Run from the repository root:

```bash
docker compose config
docker compose up --build
```

- Browser clients must call `http://localhost:8000`.
- Container-to-container server requests can use `http://backend:8000`.
- `compose.yaml` currently defines only the `backend` service until `frontend` is integrated.

## Project Structure

```text
backend/
├── src/
│   ├── instrumentation.ts           # Production env validation on Node.js server startup
│   ├── app/api/v1/health/route.ts   # GET /api/v1/health
│   ├── config/env.ts                # Server-only env parsing & validation
│   ├── lib/errors.ts                # Consistent JSON HTTP error helpers
│   ├── lib/validation.ts            # Indian phone, required-field, and JSON body helpers
│   └── types/                       # Shared API, enquiry, and job types
├── Dockerfile
├── .dockerignore
├── next.config.ts
├── tsconfig.json
├── package.json
└── package-lock.json
```

See [`IMPLEMENTATION_REPORT.md`](IMPLEMENTATION_REPORT.md) for the full audit and verification report.
