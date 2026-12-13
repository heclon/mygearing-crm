# MyGearing

A CRM for residential property sales. It tracks agencies, agents, developers, projects and properties, and follows each buyer from lead to sale, together with the brokers and lenders involved in the purchase.

## Status

Work in progress. What exists today:

- A Prisma schema for PostgreSQL with about 30 models: agencies, agents, developers, projects, properties, leads, customers, sales, brokers, lenders, loans, rental income and expenses.
- Next.js pages for the main records, built on the TailAdmin template (see `THIRD_PARTY_NOTICES.md`), with form validation and a few Jest tests.
- A FastAPI service in `backend/` with users, todos and a first Alembic migration.

Authentication currently uses Supabase, and the backend has Azure storage and an AI endpoint. All three will be removed so the project runs offline on plain PostgreSQL.

## Planned core: commission engine

None of this exists yet.

- A small rule language for commission splits, stages and volume tiers, with its own parser, type checks and evaluator.
- Volume tiers that recalculate earlier sales when an agency crosses or loses a threshold.
- A ledger that records when something happened and when the system learned about it. Entries are never edited, and cancellations claw money back with new entries.
- A simpler reference calculation that the engine must match to the cent on 1,000 generated histories.

The CRM is the client of the engine. Stock holds, sale states and access rules feed it with events.

All data in this project is made up.

## Run

```bash
npm install
npm test
npm run dev
```

The app needs a `DATABASE_URL` for PostgreSQL. See `prisma/schema.prisma`.

## License

MIT
