% Step 01: Foundation & Monorepo

# Step 01: Foundation & Monorepo

## Goals
- Scaffold Turborepo with `apps/web`, `apps/api`, and `packages/shared`.
- Add base tooling: ESLint, Prettier, TypeScript configs, EditorConfig.
- Wire PNPM workspaces, shared tsconfig, path aliases.

## Tasks
- Init repo: `pnpm init -y`; add `pnpm-workspace.yaml`.
- Create apps: `pnpm create next-app apps/web --ts --eslint --tailwind`.
- Create API: `pnpm dlx @nestjs/cli new apps/api --packageManager=pnpm` (Fastify).
- Add `packages/shared`: types, Zod schemas; set `exports` and TS path mapping.
- Dev scripts: `pnpm dev --filter web`, `pnpm dev --filter api`, `pnpm -r lint`, `pnpm -r test`.

## Acceptance Criteria
- Both apps start locally, import from `packages/shared`, lint/test pass.
