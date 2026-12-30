# Database (PostgreSQL + TypeORM)

## Provisioning
- Use PostgreSQL 14+ (local Docker or managed Postgres both work).
- Create a database and user for Trinity, then set `DATABASE_URL` in your env file.

Example local connection string:

```env
DATABASE_URL=postgresql://trinity:trinity@localhost:5432/trinity
```

## NestJS adapter
- The app uses `@nestjs/typeorm` with the PostgreSQL driver (`pg`).
- Database configuration is centralized in `src/database/database.module.ts` and loaded via Nest `ConfigService`.
- `synchronize` is disabled. Schema changes must go through migrations (see `docs/database-migrations.md`).

## Runtime settings
- `DB_SSL=true` enables SSL (with `rejectUnauthorized: false` for managed environments that require it).
- `DB_LOGGING=true` enables TypeORM query logging for non-production troubleshooting.

## Local quick start (Docker)
```bash
docker run --name trinity-postgres -e POSTGRES_USER=trinity -e POSTGRES_PASSWORD=trinity -e POSTGRES_DB=trinity -p 5432:5432 -d postgres:16
```

Then copy `.env.example` to `.env.local` (or `.env`) and start the API.
