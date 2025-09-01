# Repository Guidelines

## Project Structure & Module Organization
- Source lives under `src/` (feature‑first modules), tests in `tests/`, and static assets in `assets/`. Example:
  - `src/` – core application code (e.g., `src/api/`, `src/lib/`, `src/ui/`)
  - `tests/` – mirrors `src/` (e.g., `tests/api/…`, `tests/lib/…`)
  - `assets/` – images, fonts, fixtures
  - `scripts/` – helper scripts for build/test/dev (if present)

## Build, Test, and Development Commands
- Install deps: use your project’s package/dependency manager (e.g., `npm ci`, `pnpm i`, or Python `pip install -r requirements.txt`).
- Run locally: prefer package scripts or `scripts/dev` (e.g., `npm run dev`, `pnpm dev`, or `python -m src` if Python).
- Build: use the defined build script (e.g., `npm run build` or `scripts/build`).
- Test: run the test task (e.g., `npm test`, `pnpm test`, or `pytest -q`).

## Coding Style & Naming Conventions
- Indentation: 2 spaces for JS/TS; 4 spaces for Python.
- Naming: `camelCase` for variables/functions, `PascalCase` for components/types/classes, `snake_case` for Python modules, and `kebab-case` for files on the web.
- Formatting/Linting: respect repo configs if present (`.editorconfig`, ESLint/Prettier, Black/Ruff). Run linters before committing (e.g., `npm run lint`, `ruff check .`).

## Testing Guidelines
- Frameworks: use what the stack provides (Jest/Vitest for JS/TS; Pytest for Python).
- Structure: mirror `src/`; name tests `*.test.ts`/`*.spec.ts` or `test_*.py`.
- Coverage: add tests for new code and bug fixes; prefer fast, deterministic unit tests.

## Commit & Pull Request Guidelines
- Commits: follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`). Keep messages imperative and concise.
- PRs: include a clear description, screenshots/logs when UI or behavior changes, and link related issues. Keep PRs focused and small.
- CI: ensure build, lint, and tests pass locally before opening a PR.

## Security & Configuration
- Secrets: never commit real credentials; use `.env` with a checked‑in `.env.example`.
- Config: prefer environment variables over hardcoded values; document required keys in README or `.env.example`.
