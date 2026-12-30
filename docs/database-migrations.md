# Database migrations (TypeORM)

This project uses TypeORM migrations with PostgreSQL. `synchronize` is disabled.

## Prerequisites
- `DATABASE_URL` points to a reachable PostgreSQL database.
- Dependencies installed (`npm install`).

## Commands
- Run pending migrations:
  ```bash
  npm run migration:run
  ```
- Revert last migration:
  ```bash
  npm run migration:revert
  ```
- Show migration status:
  ```bash
  npm run migration:show
  ```
- Generate a migration from entity changes (after adding/updating entities):
  ```bash
  npm run migration:generate --name=AddSomething
  ```

## Notes
- The TypeORM CLI data source is `src/database/data-source.ts`.
- Migration files live in `src/database/migrations/`.
- The initial schema migration creates baseline `users` and `wallets` tables used by identity/wallet features.
