# MyGearing

A CRM for residential property sales. It tracks agencies, agents, developers, projects and properties, and follows each buyer from lead to sale, together with the brokers and lenders involved in the purchase.

## Status

Work in progress. What exists today:

- A Prisma schema for PostgreSQL with about 30 models: agencies, agents, developers, projects, properties, leads, customers, sales, brokers, lenders, loans, rental income and expenses.
- Next.js pages for the main records, built on an admin dashboard template, with form validation and a few Jest tests.
- A FastAPI service in `backend/` with users, todos and a first Alembic migration.

Authentication currently uses Supabase, and the backend has Azure storage and an AI endpoint. These are planned to be replaced by plain PostgreSQL and local storage so the project runs offline.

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
