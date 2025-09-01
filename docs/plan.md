% Project Plan

# Project Plan

This plan sequences a web‑first WhatsApp‑style MVP with clear, incremental milestones. Each step has acceptance criteria and links to detailed guides in `docs/steps/`.

## Milestones
- M1 – Core Chat: auth (OTP placeholder), contacts, 1:1 messaging, typing, read receipts, basic PWA. See steps 01–04.
- M2 – Media & Search: image/video messages, presigned uploads, thumbnails, message search (Meilisearch/OpenSearch). See steps 05–06.
- M3 – E2E & Delivery: Signal‑style E2E for 1:1, backups/export, web push notifications, basic observability & deployment. See steps 06–08.

## Delivery Cadence
- Small PRs (<500 LOC), CI green (build/lint/test), preview URLs for web. Definition of Done: feature doc updated, tests added, telemetry wired where relevant.

## Step Index
- 01 Foundation & Monorepo – `docs/steps/01-foundation.md`
- 02 Authentication – `docs/steps/02-auth.md`
- 03 Chat Basics – `docs/steps/03-chat-basics.md`
- 04 Realtime & Presence – `docs/steps/04-realtime.md`
- 05 Media Pipeline – `docs/steps/05-media.md`
- 06 E2E Encryption – `docs/steps/06-e2e.md`
- 07 PWA & Offline – `docs/steps/07-pwa.md`
- 08 Deploy & Observability – `docs/steps/08-deploy.md`
