# Java Pílulas Platform

Monorepo Nx com Angular + NestJS para aprendizado interativo de Java backend.

## Apps

- `apps/web`: frontend Angular standalone com signals + Angular Material + TailwindCSS.
- `apps/api`: backend NestJS com módulos `lessons`, `progress`, `dashboard`, `auth`.

## Libs

- `shared-models`
- `shared-ui`
- `lesson-domain`
- `progress-domain`
- `gamification-domain`
- `auth-domain`

## Banco

Prisma + SQLite em `prisma/schema.prisma`.

## Scripts

- `pnpm start:web`
- `pnpm start:api`
- `pnpm seed`
- `pnpm test`
- `pnpm lint`
