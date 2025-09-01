% IndiaChat (Web‑First)

# IndiaChat (Web‑First) 1

A WhatsApp‑style, end‑to‑end encrypted chat built for the web first. This repo follows a monorepo layout with a Next.js frontend and a NestJS backend wired for realtime messaging.

## Tech Stack

- Frontend: Next.js 14 (App Router), TypeScript, Tailwind CSS, TanStack Query, Zustand
- Backend: NestJS (Fastify), Socket.IO, BullMQ for jobs, Zod for validation
- Data: Postgres (via Prisma/Drizzle), Redis (presence, rate limits, queues)
- Media: S3‑compatible storage (MinIO/AWS S3) with presigned uploads
- PWA: Service Worker, Web Push (VAPID), offline queue

## Monorepo Layout

- `apps/web` – Next.js web app
- `apps/api` – NestJS API + WebSocket gateway
- `packages/shared` – shared types, utils, validation schemas
- `docs/` – planning, steps, and architecture

## Prerequisites

- Node.js 20+, PNPM (`npm i -g pnpm`)
- Docker (recommended) for Postgres, Redis, MinIO

## Quickstart

- Install: `pnpm i`
- Dev: `pnpm dev --filter web` and `pnpm dev --filter api`
- Build: `pnpm -r build`
- Test/Lint: `pnpm -r test`, `pnpm -r lint`

Environment (examples):

- `apps/api/.env`: `DATABASE_URL`, `REDIS_URL`, `S3_ENDPOINT`, `S3_BUCKET`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `JWT_SECRET`
- `apps/web/.env.local`: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_WS_URL`

## Docs & Roadmap

- Start here: `docs/plan.md`
- Step guides: `docs/steps/`
- Architecture: `docs/architecture.md`

Contributions and conventions: see `AGENTS.md`.
