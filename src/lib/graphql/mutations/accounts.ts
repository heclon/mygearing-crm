/**
 * GraphQL Mutations
 * Placeholder for account-related mutations
 * TODO: Generate actual mutations from GraphQL schema
 */

export const CREATE_ACCOUNT = `
  mutation CreateAccount($input: accountsInsertInput!) {
    insertIntoaccountsCollection(objects: [$input]) {
      records {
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
`;

export const UPDATE_ACCOUNT = `
  mutation UpdateAccount($accountId: UUID!, $input: accountsUpdateInput!) {
    updateaccountsCollection(filter: { accountId: { eq: $accountId } }, set: $input) {
      records {
        accountId
        name
        email
        phone
        mobile
        abn
        accountType
        remainingCredits
        membershipId
        updatedAt
      }
    }
  }
`;

export const DELETE_ACCOUNT = `
  mutation DeleteAccount($accountId: UUID!) {
    deleteFromaccountsCollection(filter: { accountId: { eq: $accountId } }) {
      records {
        accountId
      }
    }
  }
`;

