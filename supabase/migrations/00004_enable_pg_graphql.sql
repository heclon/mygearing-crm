-- Enable pg_graphql extension for GraphQL API
-- This migration enables the pg_graphql extension which auto-generates
-- a GraphQL API from the PostgreSQL schema

CREATE EXTENSION IF NOT EXISTS "pg_graphql";

-- The GraphQL endpoint will be available at:
-- {SUPABASE_URL}/rest/v1/rpc/graphql
-- 
-- To query the GraphQL API, use the endpoint with proper authentication headers:
-- Authorization: Bearer {SUPABASE_ANON_KEY or JWT_TOKEN}
-- 
-- Example query:
-- {
--   query {
--     accountsCollection {
--       edges {
--         node {
--           accountId
--           name
--           email
--         }
--       }
--     }
--   }
-- }

