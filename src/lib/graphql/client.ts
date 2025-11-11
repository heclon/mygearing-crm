/**
 * GraphQL Client for Supabase pg_graphql
 * Handles authenticated GraphQL requests to Supabase
 */

import { GraphQLClient } from 'graphql-request';
import { createClient } from '@/lib/supabase/client';

const getGraphQLUrl = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL is not set');
  }
  // Supabase GraphQL endpoint format
  return `${supabaseUrl}/rest/v1/rpc/graphql`;
};

/**
 * Get authenticated GraphQL client
 * Fetches the current session token and creates a GraphQL client with auth headers
 */
export async function getGraphQLClient() {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (session?.access_token) {
    headers['Authorization'] = `Bearer ${session.access_token}`;
  } else {
    // Fallback to anon key if no session
    headers['apikey'] = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  }

  return new GraphQLClient(getGraphQLUrl(), {
    headers,
  });
}

/**
 * Server-side GraphQL client
 * For use in Server Components, API routes, and Server Actions
 */
export async function getServerGraphQLClient(accessToken?: string) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  } else {
    headers['apikey'] = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  }

  return new GraphQLClient(getGraphQLUrl(), {
    headers,
  });
}

