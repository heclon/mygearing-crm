#!/bin/bash
# Migration helper for Azure Static Web Apps / Container Apps CI pipelines.
# Runs Prisma migrations before building the application.

set -e

echo "🔍 Checking Prisma migration status..."
npx prisma migrate status

echo "🚀 Applying pending migrations..."
npx prisma migrate deploy

echo "📦 Generating Prisma Client..."
npx prisma generate

echo "✅ Migrations completed successfully"

