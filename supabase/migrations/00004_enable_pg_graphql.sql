-- Enable pg_graphql extension for GraphQL API
-- This migration enables the pg_graphql extension which auto-generates
-- a GraphQL API from the PostgreSQL schema

CREATE EXTENSION IF NOT EXISTS "pg_graphql";

-- Create a wrapper function in the public schema to expose GraphQL via PostgREST
-- This allows the GraphQL API to be accessed at: {SUPABASE_URL}/rest/v1/rpc/graphql
CREATE OR REPLACE FUNCTION public.graphql(query text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN graphql.resolve(query);
END;
$$;

-- Grant execute permission to authenticated and anon users
GRANT EXECUTE ON FUNCTION public.graphql(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.graphql(text) TO anon;

-- The GraphQL endpoint will be available at:
-- {SUPABASE_URL}/rest/v1/rpc/graphql
-- 
-- To query the GraphQL API, use the endpoint with proper authentication headers:
-- Authorization: Bearer {SUPABASE_ANON_KEY or JWT_TOKEN}
-- Content-Type: application/json
-- 
-- Example POST request body:
-- {
--   "query": "query { accountsCollection { edges { node { accountId name email } } } }"
-- }

