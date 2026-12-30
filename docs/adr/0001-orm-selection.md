# ADR 0001: ORM Selection for Trinity Backend

- Status: Accepted
- Date: 2026-03-01
- Issue: #107

## Context
The Trinity backend is a NestJS service that needs a relational data layer for users/wallet identities, deals, milestones, disputes, and transactions. The codebase already includes NestJS configuration patterns and PostgreSQL-oriented environment settings. We need an ORM that integrates cleanly with NestJS modules, supports PostgreSQL, and provides migrations and entity modeling.

## Decision
Adopt **TypeORM** as the primary ORM for the backend.

## Rationale
- **NestJS integration:** First-party `@nestjs/typeorm` package provides straightforward module-based setup and DI-friendly repositories.
- **PostgreSQL support:** Mature PostgreSQL driver support via `pg` with common column/relationship features needed by the domain.
- **Migration workflow:** Built-in CLI and migration primitives align with schema-versioned deployments.
- **Codebase fit:** Existing dependencies and module scaffolding already point to TypeORM, minimizing churn and onboarding cost.
- **TypeScript ergonomics:** Decorator-based entities work naturally with NestJS DTO/entity patterns already used in the project.

## Alternatives considered
### Prisma
- Pros: strong schema DX, generated client, good migrations.
- Cons: introduces a separate schema/workflow and generated-client paradigm that diverges from current NestJS module/repository style; would require reworking bootstrap patterns.

### Sequelize
- Pros: mature ORM with SQL support.
- Cons: weaker NestJS-native ergonomics compared to TypeORM in this codebase; TypeScript experience is less idiomatic for current project conventions.

## Consequences
- Use TypeORM entities/repositories for persistence.
- Keep `synchronize` disabled; manage schema via migrations.
- Standardize database docs and scripts around TypeORM.

## Follow-up
- Implement/maintain the initial migration workflow (#108).
- Define core entities (users/wallet identities, linked wallets) with TypeORM mappings (#109, #110).
