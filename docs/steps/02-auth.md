% Step 02: Authentication

# Step 02: Authentication

## Goals
- Implement OTP placeholder flow, session management, and device tracking.
- Secure APIs with JWT (short‑lived) + refresh tokens.

## Tasks
- API: NestJS modules for `auth`, `users`, `devices`. Endpoints: request OTP (stub), verify, refresh, logout.
- Web: pages for login/verify; store tokens securely; renew on focus.
- DB: tables for users, devices, sessions; Prisma/Drizzle migrations.

## Acceptance Criteria
- Can log in with a stubbed OTP, obtain JWT, access protected endpoints, and see device registered.
