---
name: nestjs-core-graphql
description: Work on NestJS Core GraphQL, including code changes, schema generation, Prisma migrations, testing, and deployment.
---

# NestJS Core GraphQL

Read the repository README for setup and API contracts. Use pnpm 10.33.0 and Node 22.13+ or 24.

Keep Fastify as the HTTP adapter. Place resolvers, DTOs, and services in feature modules. Preserve the GraphQL context, query limits, and formatted error contract when changing the API.

Run `pnpm run prisma:generate:test` after schema changes. Use a dedicated `*_test` database and leave suite database lifecycle to the E2E helpers. Run `pnpm run typecheck`, `pnpm run lint:check`, `pnpm run format:check`, `pnpm run build`, and `pnpm run test:cov` before marking changes complete. For GraphQL changes, regenerate `schema.gql` through app startup and run `pnpm run api` to update the committed Zeus client.
