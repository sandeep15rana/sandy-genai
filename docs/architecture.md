% Architecture Overview

# Architecture Overview

## Components
- Web (`apps/web`): Next.js 14, TypeScript, Tailwind, TanStack Query, Zustand, PWA.
- API (`apps/api`): NestJS (Fastify), REST + Socket.IO gateway, BullMQ workers.
- Shared (`packages/shared`): types, Zod schemas, cross‑cutting utilities.

## Realtime Flow
Client connects via Socket.IO → joins user/device rooms → sends messages → API persists to Postgres → publishes via Redis to fanout → delivers to recipient rooms → emits receipts/typing.

## Data Model (high‑level)
- Users, Devices, Conversations (1:1/group), Memberships, Messages, Receipts, Attachments.

## Storage
- Postgres: canonical data. Redis: presence, rate limits, pub/sub, queues. S3/MinIO: media and thumbnails.

## Security
- JWT sessions (short‑lived) + refresh. E2E (Double Ratchet/X3DH) for 1:1 in M3. WebCrypto + IndexedDB for key storage. Presigned, client‑side encrypted uploads.

See `docs/steps/` for detailed implementation guidance.
