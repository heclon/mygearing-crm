/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "./API";
type GeneratedQuery<InputType, OutputType> = string & {
  __generatedQueryInput: InputType;
  __generatedQueryOutput: OutputType;
};

export const getAccount = /* GraphQL */ `query GetAccount($accountId: ID!) {
  getAccount(accountId: $accountId) {
    abn
    accountId
    accountType
    agencies {
      nextToken
      __typename
    }
    createdAt
    customers {
      nextToken
      __typename
    }
    email
    legalEntities {
      nextToken
      __typename
    }
    membership {
      createdAt
      credits
      membershipId
      name
      priceAUD
      updatedAt
      __typename
    }
    membershipId
    mobile
    name
    paymentHistory {
      nextToken
      __typename
    }
    phone
    remainingCredits
    updatedAt
    users {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetAccountQueryVariables,
  APITypes.GetAccountQuery
>;
export const getAgency = /* GraphQL */ `query GetAgency($agencyId: ID!) {
  getAgency(agencyId: $agencyId) {
    abn
    account {
      abn
      accountId
      accountType
      createdAt
      email
      membershipId
      mobile
      name
      phone
      remainingCredits
      updatedAt
      __typename
    }
    accountId
    accountType
    address
    agencyId
    agents {
      nextToken
      __typename
    }
    createdAt
    email
    isBranch
    logo
    name
    owner
    parentAgencyId
    phone
    updatedAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetAgencyQueryVariables, APITypes.GetAgencyQuery>;
export const getAgent = /* GraphQL */ `query GetAgent($agentId: ID!) {
  getAgent(agentId: $agentId) {
    agency {
      abn
      accountId
      accountType
      address
      agencyId
      createdAt
      email
      isBranch
      logo
      name
      owner
      parentAgencyId
      phone
      updatedAt
      __typename
    }
    agencyId
    agentId
    assignments {
      nextToken
      __typename
    }
    createdAt
    email
    fullName
    leads {
      nextToken
      __typename
    }
    mobile
    phone
    photo
    sales {
      nextToken
      __typename
    }
    updatedAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetAgentQueryVariables, APITypes.GetAgentQuery>;
export const getAsset = /* GraphQL */ `query GetAsset($assetId: ID!) {
  getAsset(assetId: $assetId) {
    assetId
    createdAt
    description
    investmentPlan {
      createdAt
      customerId
      investmentPlanId
      legalEntityId
      notes
      propertyId
      updatedAt
      __typename
    }
    investmentPlanId
    notes
    percentageYearlyAppreciation
    type
    updatedAt
    value
    __typename
  }
}
` as GeneratedQuery<APITypes.GetAssetQueryVariables, APITypes.GetAssetQuery>;
export const getAssignment = /* GraphQL */ `query GetAssignment($assignmentId: ID!) {
  getAssignment(assignmentId: $assignmentId) {
    agent {
      agencyId
      agentId
      createdAt
      email
      fullName
      mobile
      phone
      photo
      updatedAt
      __typename
    }
    agentId
    assignmentId
    createdAt
    project {
      address
      createdAt
      developerId
      name
      projectId
      units
      updatedAt
      __typename
    }
    projectId
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetAssignmentQueryVariables,
  APITypes.GetAssignmentQuery
>;
export const getBroker = /* GraphQL */ `query GetBroker($brokerId: ID!) {
  getBroker(brokerId: $brokerId) {
    abn
    brokerId
    brokerage {
      abn
      account
      brokerageId
      createdAt
      email
      mobile
      name
      phone
      updatedAt
      __typename
    }
    brokerageId
    createdAt
    email
    mobile
    name
    phone
    updatedAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetBrokerQueryVariables, APITypes.GetBrokerQuery>;
export const getBrokerage = /* GraphQL */ `query GetBrokerage($brokerageId: ID!) {
  getBrokerage(brokerageId: $brokerageId) {
    abn
    account
    brokerageId
    brokers {
      nextToken
      __typename
    }
    createdAt
    email
    mobile
    name
    phone
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetBrokerageQueryVariables,
  APITypes.GetBrokerageQuery
>;
export const getComment = /* GraphQL */ `query GetComment($commentId: ID!) {
  getComment(commentId: $commentId) {
    commentId
    content
    createdAt
    investmentPlan {
      createdAt
      customerId
      investmentPlanId
      legalEntityId
      notes
      propertyId
      updatedAt
      __typename
    }
    investmentPlanId
    post
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetCommentQueryVariables,
  APITypes.GetCommentQuery
>;
export const getCustomer = /* GraphQL */ `query GetCustomer($customerId: ID!) {
  getCustomer(customerId: $customerId) {
    abn
    account {
      abn
      accountId
      accountType
      createdAt
      email
      membershipId
      mobile
      name
      phone
      remainingCredits
      updatedAt
      __typename
    }
    accountId
    createdAt
    customerId
    email
    fullName
    investmentPlan {
      createdAt
      customerId
      investmentPlanId
      legalEntityId
      notes
      propertyId
      updatedAt
      __typename
    }
    legalEntity {
      abn
      accountId
      createdAt
      email
      legalEntityId
      mobile
      name
      phone
      status
      type
      updatedAt
      __typename
    }
    legalEntityId
    mobile
    phone
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetCustomerQueryVariables,
  APITypes.GetCustomerQuery
>;
export const getDeveloper = /* GraphQL */ `query GetDeveloper($developerId: ID!) {
  getDeveloper(developerId: $developerId) {
    accountId
    createdAt
    developerId
    email
    name
    phone
    projects {
      nextToken
      __typename
    }
    updatedAt
    website
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetDeveloperQueryVariables,
  APITypes.GetDeveloperQuery
>;
export const getInvestmentPlan = /* GraphQL */ `query GetInvestmentPlan($investmentPlanId: ID!) {
  getInvestmentPlan(investmentPlanId: $investmentPlanId) {
    assets {
      nextToken
      __typename
    }
    comments {
      nextToken
      __typename
    }
    createdAt
    customer {
      abn
      accountId
      createdAt
      customerId
      email
      fullName
      legalEntityId
      mobile
      phone
      updatedAt
      __typename
    }
    customerId
    investmentPlanId
    legalEntity {
      abn
      accountId
      createdAt
      email
      legalEntityId
      mobile
      name
      phone
      status
      type
      updatedAt
      __typename
    }
    legalEntityId
    notes
    properties {
      address
      airCon
      balcony
      bathrooms
      bedrooms
      createdAt
      garage
      garden
      openLiving
      parking
      projectId
      propertyId
      sizeSquareMeters
      type
      updatedAt
      value
      __typename
    }
    propertyId
    sops {
      nextToken
      __typename
    }
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetInvestmentPlanQueryVariables,
  APITypes.GetInvestmentPlanQuery
>;
export const getLead = /* GraphQL */ `query GetLead($leadId: ID!) {
  getLead(leadId: $leadId) {
    agent {
      agencyId
      agentId
      createdAt
      email
      fullName
      mobile
      phone
      photo
      updatedAt
      __typename
    }
    agentId
    createdAt
    createdDate
    leadId
    notes
    property {
      address
      airCon
      balcony
      bathrooms
      bedrooms
      createdAt
      garage
      garden
      openLiving
      parking
      projectId
      propertyId
      sizeSquareMeters
      type
      updatedAt
      value
      __typename
    }
    propertyId
    updatedAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetLeadQueryVariables, APITypes.GetLeadQuery>;
export const getLegalEntity = /* GraphQL */ `query GetLegalEntity($legalEntityId: ID!) {
  getLegalEntity(legalEntityId: $legalEntityId) {
    abn
    account {
      abn
      accountId
      accountType
      createdAt
      email
      membershipId
      mobile
      name
      phone
      remainingCredits
      updatedAt
      __typename
    }
    accountId
    createdAt
    customers {
      nextToken
      __typename
    }
    email
    investmentPlans {
      nextToken
      __typename
    }
    legalEntityId
    mobile
    name
    phone
    status
    type
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetLegalEntityQueryVariables,
  APITypes.GetLegalEntityQuery
>;
export const getLender = /* GraphQL */ `query GetLender($lenderId: ID!) {
  getLender(lenderId: $lenderId) {
    abn
    account
    address
    createdAt
    email
    lenderId
    loans {
      nextToken
      __typename
    }
    name
    phone
    updatedAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetLenderQueryVariables, APITypes.GetLenderQuery>;
export const getLoan = /* GraphQL */ `query GetLoan($loanId: ID!) {
  getLoan(loanId: $loanId) {
    cashInjection
    createdAt
    fixedInterestRate
    fixedInterestRateExpiration
    floatingInterestRate
    lender {
      abn
      account
      address
      createdAt
      email
      lenderId
      name
      phone
      updatedAt
      __typename
    }
    lenderId
    lmi
    loanId
    loanRepayments {
      nextToken
      __typename
    }
    monthlyPayment
    propertyLoans {
      nextToken
      __typename
    }
    type
    updatedAt
    value
    years
    __typename
  }
}
` as GeneratedQuery<APITypes.GetLoanQueryVariables, APITypes.GetLoanQuery>;
export const getLoanRepayment = /* GraphQL */ `query GetLoanRepayment($loanRepaymentId: ID!) {
  getLoanRepayment(loanRepaymentId: $loanRepaymentId) {
    createdAt
    interest
    interestOnly
    loan {
      cashInjection
      createdAt
      fixedInterestRate
      fixedInterestRateExpiration
      floatingInterestRate
      lenderId
      lmi
      loanId
      monthlyPayment
      type
      updatedAt
      value
      years
      __typename
    }
    loanId
    loanRepaymentId
    monthlyPayment
    principalPlusInterest
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetLoanRepaymentQueryVariables,
  APITypes.GetLoanRepaymentQuery
>;
export const getMembership = /* GraphQL */ `query GetMembership($membershipId: ID!) {
  getMembership(membershipId: $membershipId) {
    accounts {
      nextToken
      __typename
    }
    createdAt
    credits
    membershipId
    name
    priceAUD
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetMembershipQueryVariables,
  APITypes.GetMembershipQuery
>;
export const getPaymentHistory = /* GraphQL */ `query GetPaymentHistory($paymentHistoryId: ID!) {
  getPaymentHistory(paymentHistoryId: $paymentHistoryId) {
    account {
      abn
      accountId
      accountType
      createdAt
      email
      membershipId
      mobile
      name
      phone
      remainingCredits
      updatedAt
      __typename
    }
    accountId
    amount
    createdAt
    date
    paid
    paymentHistoryId
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetPaymentHistoryQueryVariables,
  APITypes.GetPaymentHistoryQuery
>;
export const getProject = /* GraphQL */ `query GetProject($projectId: ID!) {
  getProject(projectId: $projectId) {
    address
    assignments {
      nextToken
      __typename
    }
    createdAt
    developerId
    developers {
      accountId
      createdAt
      developerId
      email
      name
      phone
      updatedAt
      website
      __typename
    }
    name
    projectId
    properties {
      nextToken
      __typename
    }
    units
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetProjectQueryVariables,
  APITypes.GetProjectQuery
>;
export const getProperty = /* GraphQL */ `query GetProperty($propertyId: ID!) {
  getProperty(propertyId: $propertyId) {
    address
    airCon
    balcony
    bathrooms
    bedrooms
    createdAt
    garage
    garden
    investmentPlan {
      nextToken
      __typename
    }
    leads {
      nextToken
      __typename
    }
    openLiving
    parking
    project {
      address
      createdAt
      developerId
      name
      projectId
      units
      updatedAt
      __typename
    }
    projectId
    propertyId
    propertyLoans {
      nextToken
      __typename
    }
    propertyReports {
      nextToken
      __typename
    }
    sale {
      nextToken
      __typename
    }
    sizeSquareMeters
    type
    updatedAt
    value
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetPropertyQueryVariables,
  APITypes.GetPropertyQuery
>;
export const getPropertyLoan = /* GraphQL */ `query GetPropertyLoan($propertyLoanId: ID!) {
  getPropertyLoan(propertyLoanId: $propertyLoanId) {
    createdAt
    loan {
      cashInjection
      createdAt
      fixedInterestRate
      fixedInterestRateExpiration
      floatingInterestRate
      lenderId
      lmi
      loanId
      monthlyPayment
      type
      updatedAt
      value
      years
      __typename
    }
    loanId
    property {
      address
      airCon
      balcony
      bathrooms
      bedrooms
      createdAt
      garage
      garden
      openLiving
      parking
      projectId
      propertyId
      sizeSquareMeters
      type
      updatedAt
      value
      __typename
    }
    propertyId
    propertyLoanId
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetPropertyLoanQueryVariables,
  APITypes.GetPropertyLoanQuery
>;
export const getPropertyReport = /* GraphQL */ `query GetPropertyReport($propertyReportId: ID!) {
  getPropertyReport(propertyReportId: $propertyReportId) {
    createdAt
    property {
      address
      airCon
      balcony
      bathrooms
      bedrooms
      createdAt
      garage
      garden
      openLiving
      parking
      projectId
      propertyId
      sizeSquareMeters
      type
      updatedAt
      value
      __typename
    }
    propertyId
    propertyReportId
    rentalExpenses {
      nextToken
      __typename
    }
    rentalIncomes {
      nextToken
      __typename
    }
    totalMonthlyPayments {
      nextToken
      __typename
    }
    updatedAt
    upfrontCosts {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetPropertyReportQueryVariables,
  APITypes.GetPropertyReportQuery
>;
export const getRentalExpense = /* GraphQL */ `query GetRentalExpense($rentalExpenseId: ID!) {
  getRentalExpense(rentalExpenseId: $rentalExpenseId) {
    amount
    createdAt
    expense
    frequency
    propertyReport {
      createdAt
      propertyId
      propertyReportId
      updatedAt
      __typename
    }
    propertyReportId
    rentalExpenseId
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetRentalExpenseQueryVariables,
  APITypes.GetRentalExpenseQuery
>;
export const getRentalIncome = /* GraphQL */ `query GetRentalIncome($rentalIncomeId: ID!) {
  getRentalIncome(rentalIncomeId: $rentalIncomeId) {
    createdAt
    fee
    grossIncome
    netIncome
    propertyReport {
      createdAt
      propertyId
      propertyReportId
      updatedAt
      __typename
    }
    propertyReportId
    rentalIncomeId
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetRentalIncomeQueryVariables,
  APITypes.GetRentalIncomeQuery
>;
export const getSale = /* GraphQL */ `query GetSale($saleId: ID!) {
  getSale(saleId: $saleId) {
    agent {
      agencyId
      agentId
      createdAt
      email
      fullName
      mobile
      phone
      photo
      updatedAt
      __typename
    }
    agentId
    createdAt
    notes
    property {
      address
      airCon
      balcony
      bathrooms
      bedrooms
      createdAt
      garage
      garden
      openLiving
      parking
      projectId
      propertyId
      sizeSquareMeters
      type
      updatedAt
      value
      __typename
    }
    propertyId
    saleId
    saleValue
    soldOnDate
    updatedAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetSaleQueryVariables, APITypes.GetSaleQuery>;
export const getSop = /* GraphQL */ `query GetSop($sopId: ID!) {
  getSop(sopId: $sopId) {
    abn
    createdAt
    investmentPlan {
      createdAt
      customerId
      investmentPlanId
      legalEntityId
      notes
      propertyId
      updatedAt
      __typename
    }
    investmentPlanId
    name
    sopId
    status
    type
    updatedAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetSopQueryVariables, APITypes.GetSopQuery>;
export const getTodo = /* GraphQL */ `query GetTodo($id: ID!) {
  getTodo(id: $id) {
    account
    content
    createdAt
    id
    name
    owner
    updatedAt
    user
    __typename
  }
}
` as GeneratedQuery<APITypes.GetTodoQueryVariables, APITypes.GetTodoQuery>;
export const getTotalMonthlyPayment = /* GraphQL */ `query GetTotalMonthlyPayment($totalMonthlyPaymentId: ID!) {
  getTotalMonthlyPayment(totalMonthlyPaymentId: $totalMonthlyPaymentId) {
    createdAt
    interest
    principal
    propertyReport {
      createdAt
      propertyId
      propertyReportId
      updatedAt
      __typename
    }
    propertyReportId
    total
    totalMonthlyPaymentId
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetTotalMonthlyPaymentQueryVariables,
  APITypes.GetTotalMonthlyPaymentQuery
>;
export const getUpfrontCost = /* GraphQL */ `query GetUpfrontCost($upfrontCostId: ID!) {
  getUpfrontCost(upfrontCostId: $upfrontCostId) {
    adjustment
    conveyancing
    createdAt
    deposit
    engagementFee
    petsAndBuildingReport
    propertyReport {
      createdAt
      propertyId
      propertyReportId
      updatedAt
      __typename
    }
    propertyReportId
    stampDuty
    strataReport
    updatedAt
    upfrontCostId
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetUpfrontCostQueryVariables,
  APITypes.GetUpfrontCostQuery
>;
export const getUser = /* GraphQL */ `query GetUser($userId: ID!) {
  getUser(userId: $userId) {
    account {
      abn
      accountId
      accountType
      createdAt
      email
      membershipId
      mobile
      name
      phone
      remainingCredits
      updatedAt
      __typename
    }
    accountId
    createdAt
    email
    lastName
    mobile
    name
    profilePicture
    role
    updatedAt
    userId
    __typename
  }
}
` as GeneratedQuery<APITypes.GetUserQueryVariables, APITypes.GetUserQuery>;
export const listAccounts = /* GraphQL */ `query ListAccounts(
  $accountId: ID
  $filter: ModelAccountFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listAccounts(
    accountId: $accountId
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      abn
      accountId
      accountType
      createdAt
      email
      membershipId
      mobile
      name
      phone
      remainingCredits
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListAccountsQueryVariables,
  APITypes.ListAccountsQuery
>;
export const listAgencies = /* GraphQL */ `query ListAgencies(
  $agencyId: ID
  $filter: ModelAgencyFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listAgencies(
    agencyId: $agencyId
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      abn
      accountId
      accountType
      address
      agencyId
      createdAt
      email
      isBranch
      logo
      name
      owner
      parentAgencyId
      phone
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListAgenciesQueryVariables,
  APITypes.ListAgenciesQuery
>;
export const listAgents = /* GraphQL */ `query ListAgents(
  $agentId: ID
  $filter: ModelAgentFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listAgents(
    agentId: $agentId
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      agencyId
      agentId
      createdAt
      email
      fullName
      mobile
      phone
      photo
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListAgentsQueryVariables,
  APITypes.ListAgentsQuery
>;
export const listAssets = /* GraphQL */ `query ListAssets(
  $assetId: ID
  $filter: ModelAssetFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listAssets(
    assetId: $assetId
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      assetId
      createdAt
      description
      investmentPlanId
      notes
      percentageYearlyAppreciation
      type
      updatedAt
      value
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListAssetsQueryVariables,
  APITypes.ListAssetsQuery
>;
export const listAssignments = /* GraphQL */ `query ListAssignments(
  $assignmentId: ID
  $filter: ModelAssignmentFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listAssignments(
    assignmentId: $assignmentId
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      agentId
      assignmentId
      createdAt
      projectId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListAssignmentsQueryVariables,
  APITypes.ListAssignmentsQuery
>;
export const listBrokerages = /* GraphQL */ `query ListBrokerages(
  $brokerageId: ID
  $filter: ModelBrokerageFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listBrokerages(
    brokerageId: $brokerageId
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      abn
      account
      brokerageId
      createdAt
      email
      mobile
      name
      phone
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListBrokeragesQueryVariables,
  APITypes.ListBrokeragesQuery
>;
export const listBrokers = /* GraphQL */ `query ListBrokers(
  $brokerId: ID
  $filter: ModelBrokerFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listBrokers(
    brokerId: $brokerId
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      abn
      brokerId
      brokerageId
      createdAt
      email
      mobile
      name
      phone
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListBrokersQueryVariables,
  APITypes.ListBrokersQuery
>;
export const listComments = /* GraphQL */ `query ListComments(
  $commentId: ID
  $filter: ModelCommentFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listComments(
    commentId: $commentId
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      commentId
      content
      createdAt
      investmentPlanId
      post
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListCommentsQueryVariables,
  APITypes.ListCommentsQuery
>;
export const listCustomers = /* GraphQL */ `query ListCustomers(
  $customerId: ID
  $filter: ModelCustomerFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listCustomers(
    customerId: $customerId
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      abn
      accountId
      createdAt
      customerId
      email
      fullName
      legalEntityId
      mobile
      phone
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListCustomersQueryVariables,
  APITypes.ListCustomersQuery
>;
export const listDevelopers = /* GraphQL */ `query ListDevelopers(
  $developerId: ID
  $filter: ModelDeveloperFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listDevelopers(
    developerId: $developerId
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      accountId
      createdAt
      developerId
      email
      name
      phone
      updatedAt
      website
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListDevelopersQueryVariables,
  APITypes.ListDevelopersQuery
>;
export const listInvestmentPlans = /* GraphQL */ `query ListInvestmentPlans(
  $filter: ModelInvestmentPlanFilterInput
  $investmentPlanId: ID
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listInvestmentPlans(
    filter: $filter
    investmentPlanId: $investmentPlanId
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      createdAt
      customerId
      investmentPlanId
      legalEntityId
      notes
      propertyId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListInvestmentPlansQueryVariables,
  APITypes.ListInvestmentPlansQuery
>;
export const listLeads = /* GraphQL */ `query ListLeads(
  $filter: ModelLeadFilterInput
  $leadId: ID
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listLeads(
    filter: $filter
    leadId: $leadId
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      agentId
      createdAt
      createdDate
      leadId
      notes
      propertyId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<APITypes.ListLeadsQueryVariables, APITypes.ListLeadsQuery>;
export const listLegalEntities = /* GraphQL */ `query ListLegalEntities(
  $filter: ModelLegalEntityFilterInput
  $legalEntityId: ID
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listLegalEntities(
    filter: $filter
    legalEntityId: $legalEntityId
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      abn
      accountId
      createdAt
      email
      legalEntityId
      mobile
      name
      phone
      status
      type
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListLegalEntitiesQueryVariables,
  APITypes.ListLegalEntitiesQuery
>;
export const listLenders = /* GraphQL */ `query ListLenders(
  $filter: ModelLenderFilterInput
  $lenderId: ID
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listLenders(
    filter: $filter
    lenderId: $lenderId
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      abn
      account
      address
      createdAt
      email
      lenderId
      name
      phone
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListLendersQueryVariables,
  APITypes.ListLendersQuery
>;
export const listLoanRepayments = /* GraphQL */ `query ListLoanRepayments(
  $filter: ModelLoanRepaymentFilterInput
  $limit: Int
  $loanRepaymentId: ID
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listLoanRepayments(
    filter: $filter
    limit: $limit
    loanRepaymentId: $loanRepaymentId
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      createdAt
      interest
      interestOnly
      loanId
      loanRepaymentId
      monthlyPayment
      principalPlusInterest
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListLoanRepaymentsQueryVariables,
  APITypes.ListLoanRepaymentsQuery
>;
export const listLoans = /* GraphQL */ `query ListLoans(
  $filter: ModelLoanFilterInput
  $limit: Int
  $loanId: ID
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listLoans(
    filter: $filter
    limit: $limit
    loanId: $loanId
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      cashInjection
      createdAt
      fixedInterestRate
      fixedInterestRateExpiration
      floatingInterestRate
      lenderId
      lmi
      loanId
      monthlyPayment
      type
      updatedAt
      value
      years
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<APITypes.ListLoansQueryVariables, APITypes.ListLoansQuery>;
export const listMemberships = /* GraphQL */ `query ListMemberships(
  $filter: ModelMembershipFilterInput
  $limit: Int
  $membershipId: ID
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listMemberships(
    filter: $filter
    limit: $limit
    membershipId: $membershipId
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      createdAt
      credits
      membershipId
      name
      priceAUD
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListMembershipsQueryVariables,
  APITypes.ListMembershipsQuery
>;
export const listPaymentHistories = /* GraphQL */ `query ListPaymentHistories(
  $filter: ModelPaymentHistoryFilterInput
  $limit: Int
  $nextToken: String
  $paymentHistoryId: ID
  $sortDirection: ModelSortDirection
) {
  listPaymentHistories(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    paymentHistoryId: $paymentHistoryId
    sortDirection: $sortDirection
  ) {
    items {
      accountId
      amount
      createdAt
      date
      paid
      paymentHistoryId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListPaymentHistoriesQueryVariables,
  APITypes.ListPaymentHistoriesQuery
>;
export const listProjects = /* GraphQL */ `query ListProjects(
  $filter: ModelProjectFilterInput
  $limit: Int
  $nextToken: String
  $projectId: ID
  $sortDirection: ModelSortDirection
) {
  listProjects(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    projectId: $projectId
    sortDirection: $sortDirection
  ) {
    items {
      address
      createdAt
      developerId
      name
      projectId
      units
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListProjectsQueryVariables,
  APITypes.ListProjectsQuery
>;
export const listProperties = /* GraphQL */ `query ListProperties(
  $filter: ModelPropertyFilterInput
  $limit: Int
  $nextToken: String
  $propertyId: ID
  $sortDirection: ModelSortDirection
) {
  listProperties(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    propertyId: $propertyId
    sortDirection: $sortDirection
  ) {
    items {
      address
      airCon
      balcony
      bathrooms
      bedrooms
      createdAt
      garage
      garden
      openLiving
      parking
      projectId
      propertyId
      sizeSquareMeters
      type
      updatedAt
      value
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListPropertiesQueryVariables,
  APITypes.ListPropertiesQuery
>;
export const listPropertyLoans = /* GraphQL */ `query ListPropertyLoans(
  $filter: ModelPropertyLoanFilterInput
  $limit: Int
  $nextToken: String
  $propertyLoanId: ID
  $sortDirection: ModelSortDirection
) {
  listPropertyLoans(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    propertyLoanId: $propertyLoanId
    sortDirection: $sortDirection
  ) {
    items {
      createdAt
      loanId
      propertyId
      propertyLoanId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListPropertyLoansQueryVariables,
  APITypes.ListPropertyLoansQuery
>;
export const listPropertyReports = /* GraphQL */ `query ListPropertyReports(
  $filter: ModelPropertyReportFilterInput
  $limit: Int
  $nextToken: String
  $propertyReportId: ID
  $sortDirection: ModelSortDirection
) {
  listPropertyReports(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    propertyReportId: $propertyReportId
    sortDirection: $sortDirection
  ) {
    items {
      createdAt
      propertyId
      propertyReportId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListPropertyReportsQueryVariables,
  APITypes.ListPropertyReportsQuery
>;
export const listRentalExpenses = /* GraphQL */ `query ListRentalExpenses(
  $filter: ModelRentalExpenseFilterInput
  $limit: Int
  $nextToken: String
  $rentalExpenseId: ID
  $sortDirection: ModelSortDirection
) {
  listRentalExpenses(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    rentalExpenseId: $rentalExpenseId
    sortDirection: $sortDirection
  ) {
    items {
      amount
      createdAt
      expense
      frequency
      propertyReportId
      rentalExpenseId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListRentalExpensesQueryVariables,
  APITypes.ListRentalExpensesQuery
>;
export const listRentalIncomes = /* GraphQL */ `query ListRentalIncomes(
  $filter: ModelRentalIncomeFilterInput
  $limit: Int
  $nextToken: String
  $rentalIncomeId: ID
  $sortDirection: ModelSortDirection
) {
  listRentalIncomes(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    rentalIncomeId: $rentalIncomeId
    sortDirection: $sortDirection
  ) {
    items {
      createdAt
      fee
      grossIncome
      netIncome
      propertyReportId
      rentalIncomeId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListRentalIncomesQueryVariables,
  APITypes.ListRentalIncomesQuery
>;
export const listSales = /* GraphQL */ `query ListSales(
  $filter: ModelSaleFilterInput
  $limit: Int
  $nextToken: String
  $saleId: ID
  $sortDirection: ModelSortDirection
) {
  listSales(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    saleId: $saleId
    sortDirection: $sortDirection
  ) {
    items {
      agentId
      createdAt
      notes
      propertyId
      saleId
      saleValue
      soldOnDate
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<APITypes.ListSalesQueryVariables, APITypes.ListSalesQuery>;
export const listSops = /* GraphQL */ `query ListSops(
  $filter: ModelSopFilterInput
  $limit: Int
  $nextToken: String
  $sopId: ID
  $sortDirection: ModelSortDirection
) {
  listSops(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sopId: $sopId
    sortDirection: $sortDirection
  ) {
    items {
      abn
      createdAt
      investmentPlanId
      name
      sopId
      status
      type
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<APITypes.ListSopsQueryVariables, APITypes.ListSopsQuery>;
export const listTodos = /* GraphQL */ `query ListTodos(
  $filter: ModelTodoFilterInput
  $limit: Int
  $nextToken: String
) {
  listTodos(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      account
      content
      createdAt
      id
      name
      owner
      updatedAt
      user
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<APITypes.ListTodosQueryVariables, APITypes.ListTodosQuery>;
export const listTotalMonthlyPayments = /* GraphQL */ `query ListTotalMonthlyPayments(
  $filter: ModelTotalMonthlyPaymentFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
  $totalMonthlyPaymentId: ID
) {
  listTotalMonthlyPayments(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
    totalMonthlyPaymentId: $totalMonthlyPaymentId
  ) {
    items {
      createdAt
      interest
      principal
      propertyReportId
      total
      totalMonthlyPaymentId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListTotalMonthlyPaymentsQueryVariables,
  APITypes.ListTotalMonthlyPaymentsQuery
>;
export const listUpfrontCosts = /* GraphQL */ `query ListUpfrontCosts(
  $filter: ModelUpfrontCostFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
  $upfrontCostId: ID
) {
  listUpfrontCosts(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
    upfrontCostId: $upfrontCostId
  ) {
    items {
      adjustment
      conveyancing
      createdAt
      deposit
      engagementFee
      petsAndBuildingReport
      propertyReportId
      stampDuty
      strataReport
      updatedAt
      upfrontCostId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListUpfrontCostsQueryVariables,
  APITypes.ListUpfrontCostsQuery
>;
export const listUsers = /* GraphQL */ `query ListUsers(
  $filter: ModelUserFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
  $userId: ID
) {
  listUsers(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
    userId: $userId
  ) {
    items {
      accountId
      createdAt
      email
      lastName
      mobile
      name
      profilePicture
      role
      updatedAt
      userId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<APITypes.ListUsersQueryVariables, APITypes.ListUsersQuery>;
