# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `5963b08` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
This is a generated 'notes' app scaffold from the Quorq AI SDLC platform, split into two independently runnable pieces in one repo. The frontend is a Vite + Svelte 5 single-page app whose screens were already reviewed and approved; it currently runs against seeded sample data rather than a live API. The backend is a Django 5.1 + Django REST Framework service that has not yet had its architecture approved, so it ships only a health-check endpoint, empty models/serializers/urls, and the scaffolding (settings, Dockerfile, pytest/ruff config) needed to add real endpoints later. The intended stack per the frontend README is Svelte 5, Django 5.1, PostgreSQL 16, deployed on AWS; a docker-compose file provisions a local Postgres instance for development.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for npm and the frontend tooling)
- Python 3.12
- pip
- Docker and Docker Compose (optional, for the Postgres database and backend container)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository
2. Copy .env.example to .env and fill in any required values
3. cd frontend && npm install
4. cd backend && pip install -r requirements.txt
5. (optional) docker-compose up -d to start the Postgres database defined in docker-compose.yml
6. cd backend && python manage.py migrate --run-syncdb to create tables (no migrations are checked in; syncdb builds them from models.py)
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `npm run dev` | Starts the Vite dev server for the Svelte frontend |
| frontend build | `npm run build` | Bundles the frontend for production (does not typecheck) |
| frontend preview | `npm run preview` | Serves the production build locally |
| backend run | `python manage.py runserver` | Runs the Django development server (health check at /health) |
| backend migrate | `python manage.py migrate --run-syncdb` | Creates database tables from current models (no migration files exist yet) |
| db up | `docker-compose up -d` | Starts a local PostgreSQL 16 container for the backend |
| gen:api | `npm run gen:api` | Exports the backend's OpenAPI spec and regenerates frontend/src/api/schema.ts from it |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `.devcontainer` | VS Code devcontainer configuration |
| `.quorq` | Platform metadata (handoff.json) used by the Quorq AI SDLC platform |
| `backend` | Django REST Framework service (API, settings, tests, Dockerfile) |
| `backend/app` | The generated Django app: models, serializers, urls, and api/ views (currently empty stubs) |
| `backend/config` | Django project settings, root URL conf (including /health), and WSGI entrypoint |
| `backend/scripts` | Utility scripts, including export_openapi.py used by the frontend's gen:api script |
| `backend/tests` | Pytest unit and integration tests (e.g. health check integration test) |
| `frontend` | Vite + Svelte 5 application: approved screens running on seeded sample data |
| `frontend/src` | App source: API client/schema, lib utilities, router, shared UI components, styles, entrypoint |
| `frontend/e2e` | Playwright end-to-end specs and support helpers |
| `docker-compose.yml` | Local PostgreSQL 16 service for development |
| `sonar-project.properties` | SonarQube analysis configuration |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Backend follows Django/DRF conventions: models in app/models.py, serializers in app/serializers.py, views grouped under app/api/ (one module per architecture component), routes declared in app/urls.py and included from config/urls.py
- No migration files are checked in; `migrate --run-syncdb` builds tables directly from models.py
- Python code is linted/formatted with ruff (ruff.toml), tests run with pytest/pytest-django, JUnit XML written to reports/junit/
- Frontend screens live under src/screens/ (one Svelte component per approved screen), with src/App.svelte as the navigation shell and src/lib/router.svelte.ts handling routing
- Shared UI primitives live in src/lib/ui/; brand tokens in src/lib/brand.ts and src/index.css
- All backend API calls go through the generated client in src/api/client.ts (from src/api/schema.ts), never raw fetch
- Frontend is linted with ESLint (eslint.config.js) and formatted with Prettier (.prettierrc); both are treated as gates
- Component tests (Vitest + Testing Library) live beside the components they test; e2e tests (Playwright) live separately in frontend/e2e/
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| frontend unit | `npm test` | Runs Vitest component tests (jsdom), writes JUnit XML and coverage reports |
| frontend e2e | `npm run test:e2e` | Runs Playwright acceptance tests from e2e/; boots backend and frontend locally unless E2E_BASE_URL is set |
| frontend e2e install | `npm run test:e2e:install` | Installs the Chromium browser Playwright needs |
| frontend typecheck | `npm run typecheck` | Runs svelte-check over the TypeScript in the app |
| backend tests | `pytest` | Runs backend unit and integration tests (e.g. health check), writes JUnit XML to reports/junit/ |
| backend lint | `ruff check .` | Lints the backend Python code |
| backend format | `ruff format .` | Formats the backend Python code |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Frontend screens show only seeded sample data and calls to real endpoints fail | The backend currently only implements /health; add models, serializers, and views in backend/app before wiring a screen to a real endpoint |
| `npm run test:e2e` fails to start the backend | Ensure Python dependencies are installed in backend/.venv (the Playwright webServer command expects .venv/bin/python) and that migrate --run-syncdb has been run |
| Playwright browser missing | Run `npm run test:e2e:install` to fetch Chromium before running `npm run test:e2e` |
| Backend can't reach a database | Start the local Postgres with `docker-compose up -d`, or rely on the SQLite/in-memory fallback used when no DATABASE_URL is set, per .env.example |
| `npm run gen:api` fails | Ensure the backend virtualenv exists at backend/.venv (or set PYTHON) and that backend dependencies are installed, since the script invokes the backend's Python to export the OpenAPI spec |
<!-- sdlc:auto:end troubleshooting -->
