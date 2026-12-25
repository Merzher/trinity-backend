### Overview

The backend coordinates Trinity's application data and integrations. It
authenticates users through wallet-signature challenges, stores deal and
evidence metadata, exposes APIs to the Next.js frontend, submits or
tracks Stellar transactions, reconciles application state with Soroban,
and provides AI-assisted agreement services.

### Product context

Trinity is a Stellar-based escrow and milestone-payment application.
This document is the implementation checklist for one subsystem; it
should be followed in order, with each task completed, tested, and
committed before moving on.

### Scope and responsibilities

Backend responsibilities: API orchestration, authentication,
authorization, persistence, validation, transaction monitoring, event
indexing, AI provider integration, rate limiting, and observability. The
backend must not claim a payment succeeded until verified from the
configured Stellar network. It must never store wallet secret keys or
bypass contract authorization.

### Technology

NestJS, TypeScript, PostgreSQL, Prisma or TypeORM, Stellar SDK, a
background job queue, OpenAPI/Swagger, structured logging, and an AI
provider adapter.

### Prerequisites

Node.js LTS, package manager, Git, Docker, PostgreSQL, Stellar Testnet
access, and credentials for any optional AI provider. A queue service
such as Redis may be introduced when background jobs are implemented.

### Local setup

``` bash
npm i -g @nestjs/cli
nest new trinity-backend
cd trinity-backend
npm run start:dev
```

Start PostgreSQL locally with Docker Compose:

```bash
docker compose up -d postgres
```

The API uses the `DATABASE_URL` environment variable with the NestJS
TypeORM PostgreSQL adapter. Schema synchronization is disabled; apply
migrations as a controlled release step.

### Environment configuration

Create `.env` from `.env.example`. At minimum set:

- `PORT` - HTTP port for the API server.
- `DATABASE_URL` - PostgreSQL connection string used by the NestJS TypeORM adapter.

Example:

```env
PORT=3000
DATABASE_URL=postgresql://trinity:trinity@localhost:5432/trinity
```

Use a secret manager in hosted environments. Never commit real values.
Use profile-specific environment files for each deployment target:

- `.env.local.example` (local development)
- `.env.testnet.example` (testnet)
- `.env.staging.example` (staging)
- `.env.production.example` (production)

Select a profile with `APP_ENV` (defaults to `local`). The app loads `.env.<APP_ENV>` first, then falls back to `.env`.

Example:

```bash
APP_ENV=testnet npm run start:dev
```

Keep secrets out of git. Use a secret manager in hosted environments and never commit real values.
Create `.env` from `.env.example`.

- `NODE_ENV` - `development`, `test`, or `production` (defaults to `development`).
- `PORT` - HTTP port for the NestJS server (defaults to `3000`).
- `DATABASE_URL` - PostgreSQL connection string (validated as a Postgres URI when provided).
- `JWT_SECRET`, `CORS_ORIGINS`, Stellar, queue, and AI provider variables are documented in `.env.example`.

Configuration is loaded through NestJS typed config and validated at startup; invalid values fail fast before the server starts. Use a secret manager in hosted environments and never commit real values.

### Health checks

The health module exposes endpoints for process liveness and service readiness:

- `GET /health/liveness` - returns `200` when the application process is running.
- `GET /health/readiness` - returns `200` when the service is ready to handle traffic, or `503` with check details when a dependency is not ready.
- `GET /health/status` - lightweight module status for basic checks.
### API versioning

The API is versioned by URI and exposed under the `/api/v1` base path.

- Base URL (local): `http://localhost:3000/api/v1`
- Example: `GET /api/v1/health/status`
- Example: `GET /api/v1/users/status`

All controller routes are served under this prefix. Future breaking API
changes should be introduced under a new versioned prefix.

### Development workflow

1.  Pick the next unchecked task and create a focused branch.
2.  Implement only the task's stated scope and keep interfaces aligned
    with the other Trinity subsystems.
3.  Add or update tests before considering the task complete.
4.  Run formatting, linting, type checks, and relevant tests.
5.  Update documentation and `.env.example` when behavior or
    configuration changes.
6.  Commit the completed task with a descriptive message, then continue
    to the next task.

### Testing strategy

Use Jest unit tests for services and guards, integration tests against a
disposable database, API e2e tests for authorization and lifecycle
flows, and Stellar Testnet integration tests for transaction
reconciliation. Mock RPC and AI providers for deterministic failure-path
coverage.

### Testnet deployment

Deploy the API to a public HTTPS environment with managed PostgreSQL and
queue infrastructure. Keep testnet and mainnet configuration isolated.
Apply migrations as a controlled release step, configure backups, health
checks, logs, metrics, and rate limits, then publish OpenAPI docs and
setup instructions.

### Security and trust boundaries

Authenticate wallet ownership through expiring single-use signed
challenges. Enforce participant authorization on every deal/evidence
endpoint. Rate-limit public endpoints, validate all inputs, protect
uploads, redact secrets, and reconcile chain state. AI is advisory only
and must never authorize fund movement.

### Definition of done

-   The feature works in the documented environment.
-   Validation and authorization are enforced by the appropriate trusted
    layer, not only by the UI.
-   Automated tests cover normal, invalid, unauthorized, and failure
    paths where applicable.
-   Errors are actionable and do not leak secrets or sensitive data.
-   Documentation and examples reflect the implemented behavior.
-   No private keys, API secrets, or production credentials are
    committed.