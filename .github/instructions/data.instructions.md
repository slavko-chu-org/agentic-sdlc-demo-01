---
description: Deterministic local data and focused unit tests
applyTo: "db/**/*.ts,src/lib/**/*.ts,src/types/**/*.ts"
---

- Schema: `db/schema.ts`; synthetic source: `db/games.csv`.
  Migrate with `npm run db:migrate`; seed with `npm run db:seed`.
- Helpers accept an injected database; reuse `db/test-helpers.ts` for migrated,
  in-memory unit databases. Co-locate Vitest tests as `*.test.ts`.
- Preserve stable title ordering, nullable category/publisher handling and
  deterministic ratings. Do not fetch remote catalog data.
- Seed skips existing game titles; it does not reconcile edited CSV rows.
  Never delete or overwrite a user's database to hide a failure.
- Run `npm run test:unit` for data changes and `npm run typecheck:all`.
