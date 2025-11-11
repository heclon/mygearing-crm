#!/bin/bash
# Migration script for Vercel CI/CD
# Runs Prisma migrations before building the application

set -e

echo "🔍 Checking Prisma migration status..."
npx prisma migrate status

echo "🚀 Applying pending migrations..."
npx prisma migrate deploy

echo "📦 Generating Prisma Client..."
npx prisma generate

echo "✅ Migrations completed successfully"

