# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `0e6cb1f` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
jojoj ("Library Book Lending") is a generated two-app repository from the Quorq AI SDLC platform. The frontend is an approved Vite + React 19 single-page app (TypeScript, Tailwind CSS, React Router, React Hook Form/Zod) that currently runs entirely on seeded sample data and talks to the backend through a generated openapi-fetch client. The backend is a FastAPI 0.115 service using SQLAlchemy 2 models, Alembic migrations, and a SQLite database by default (PostgreSQL in deployment/tests); as no architecture had been approved yet, it currently only exposes a health check and a bcrypt/JWT-based auth router (login + current-user), with every other endpoint scaffolded as a typed 'not implemented' stub.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for Vite 6 / React 19 frontend tooling)
- Python 3.12
- pip
- Docker and docker-compose (for PostgreSQL/Redis used in testing/deployment)
- PostgreSQL 16 (required to run backend's pytest suite, per TESTING.md)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository
2. Copy .env.example to .env and fill in required values
3. cd frontend && npm install
4. cd backend && pip install -r requirements.txt
5. (optional) from the repo root run: docker-compose up -d   # starts PostgreSQL and Redis for integration testing
6. Start the backend: cd backend && uvicorn app.main:app --reload   # applies Alembic migrations and seeds users on startup
7. Start the frontend: cd frontend && npm run dev
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `npm run dev` | Runs the Vite dev server for the React SPA |
| frontend build | `npm run build` | Bundles the frontend app (does not typecheck) |
| frontend preview | `npm run preview` | Serves the production build locally |
| frontend typecheck | `npm run typecheck` | Runs tsc --noEmit over the frontend |
| backend dev | `uvicorn app.main:app --reload` | Runs the FastAPI service locally with auto-reload; prepares the database via Alembic and seeds users on startup |
| infra up | `docker-compose up -d` | Starts PostgreSQL 16 and Redis 7 containers used for testing/deployment |
| generate API client | `npm run gen:api` | Exports the backend's OpenAPI spec and regenerates frontend/src/api/schema.ts |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `frontend/` | Vite + React 19 SPA: approved screens, UI/component library, and the generated API client |
| `frontend/src` | Application source: blocks (UI building blocks), lib (api/navigation/ui helpers), api (generated client and schema) |
| `frontend/e2e` | Playwright acceptance tests and support fixtures |
| `backend/` | FastAPI service: app code, Alembic migrations, scripts, and tests |
| `backend/app` | Application package: main entrypoint, database setup, SQLAlchemy models, Pydantic schemas, auth, services, seeding, and routers |
| `backend/alembic` | Alembic migration environment and versioned migration scripts, run automatically on startup |
| `backend/tests` | Pytest unit and integration tests (auth, health) |
| `backend/scripts` | Utility scripts: OpenAPI export and a smoke test |
| `.devcontainer/` | VS Code devcontainer configuration |
| `.quorq/` | Quorq platform metadata (handoff.json) |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Backend Pydantic models use ApiModel (app/api_model.py) so JSON keys are camelCase while Python stays snake_case
- One FastAPI router per approved architecture component; unimplemented endpoints return a typed StubResponse rather than erroring
- One SQLAlchemy model class per data-model entity in app/models.py
- Database schema is managed exclusively through Alembic migrations (alembic/versions/), never via create_all; the app runs migrations at startup
- Configuration is environment-driven: DATABASE_URL (defaults to local SQLite), ALLOWED_ORIGINS for CORS, VITE_API_BASE_URL/VITE_API_PROJECT_ID on the frontend
- Frontend component tests live beside the components they test; Playwright e2e specs live under e2e/
- All test runners (pytest, Vitest, Playwright) write JUnit XML to a fixed reports/junit/ path for the platform's dashboard
- Frontend calls the backend only through the generated openapi-fetch client (src/api/client.ts), never raw fetch
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| backend tests | `pytest` | Runs backend unit/integration tests; requires a PostgreSQL database (see TESTING.md) |
| backend lint | `ruff check .` | Lints the backend Python code |
| backend format | `ruff format .` | Formats backend Python code |
| frontend unit tests | `npm run test` | Runs Vitest component tests |
| frontend e2e tests | `npm run test:e2e` | Runs Playwright acceptance tests (builds/serves the app or targets E2E_BASE_URL) |
| frontend e2e browser install | `npm run test:e2e:install` | Installs the Chromium browser Playwright needs |
| frontend lint | `npm run lint` | Runs ESLint over the frontend; this is the gate the platform enforces |
| frontend format check | `npm run format:check` | Checks formatting with Prettier |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Backend pytest fails to connect to a database | The backend test suite requires PostgreSQL; run `docker-compose up -d` to start the db service, or see TESTING.md for details |
| Frontend calls to the backend are blocked by the browser (CORS) | Set ALLOWED_ORIGINS on the backend to include the frontend's origin (defaults to the Vite dev server at localhost:5173) |
| `npm run build` succeeds but `tsc` reports type errors | Run `npm run typecheck` separately; build does not typecheck, so fix type errors before deploying |
| Backend fails to start with an error about alembic.ini missing | Ensure alembic.ini and the alembic/ directory are present beside backend/app (the Dockerfile copies both into the image) |
| Playwright e2e tests fail to launch a browser | Run `npm run test:e2e:install` first to fetch the Chromium binary |
<!-- sdlc:auto:end troubleshooting -->
