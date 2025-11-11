/**
 * GraphQL Queries
 * Placeholder for account-related queries
 * TODO: Generate actual queries from GraphQL schema
 */

export const GET_ACCOUNT = `
  query GetAccount($accountId: UUID!) {
    accountsCollection(filter: { accountId: { eq: $accountId } }) {
      edges {
        node {
          accountId
          name
          email
          phone
          mobile
          abn
          accountType
          remainingCredits
          membershipId
          createdAt
          updatedAt
        }
      }
    }
  }
`;

export const LIST_ACCOUNTS = `
  query ListAccounts($limit: Int, $offset: Int) {
    accountsCollection(limit: $limit, offset: $offset) {
      edges {
        node {
          accountId
          name
          email
          phone
          mobile
          abn
          accountType
          remainingCredits
          membershipId
          createdAt
          updatedAt
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
      }
    }
  }
`;

