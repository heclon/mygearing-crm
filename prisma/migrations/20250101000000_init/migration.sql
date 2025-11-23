-- CreateTable
-- This migration establishes the baseline schema imported from the legacy platform.
-- Mark this migration as applied since the Azure Database for PostgreSQL instance
-- already contains the canonical schema.
-- Run: npx prisma migrate resolve --applied 20250101000000_init

-- Note: This migration file is a placeholder. The actual schema exists in the database
-- imported from the legacy system. This file establishes a Prisma migration history
-- baseline for the Azure-managed environment.

-- To mark this migration as applied (since database already has schema):
-- npx prisma migrate resolve --applied 20250101000000_init

-- Future schema changes should be made via Prisma migrations:
-- 1. Edit prisma/schema.prisma
-- 2. Run: npm run db:migrate -- --name migration_name
-- 3. Commit migration files
-- 4. Azure deployment pipelines will automatically apply on release

