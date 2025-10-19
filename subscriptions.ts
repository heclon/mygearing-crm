/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "./API";
type GeneratedSubscription<InputType, OutputType> = string & {
  __generatedSubscriptionInput: InputType;
  __generatedSubscriptionOutput: OutputType;
};

export const onCreateAccount = /* GraphQL */ `subscription OnCreateAccount($filter: ModelSubscriptionAccountFilterInput) {
  onCreateAccount(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateAccountSubscriptionVariables,
  APITypes.OnCreateAccountSubscription
>;
export const onCreateAgency = /* GraphQL */ `subscription OnCreateAgency(
  $filter: ModelSubscriptionAgencyFilterInput
  $owner: String
) {
  onCreateAgency(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateAgencySubscriptionVariables,
  APITypes.OnCreateAgencySubscription
>;
export const onCreateAgent = /* GraphQL */ `subscription OnCreateAgent($filter: ModelSubscriptionAgentFilterInput) {
  onCreateAgent(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateAgentSubscriptionVariables,
  APITypes.OnCreateAgentSubscription
>;
export const onCreateAsset = /* GraphQL */ `subscription OnCreateAsset($filter: ModelSubscriptionAssetFilterInput) {
  onCreateAsset(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateAssetSubscriptionVariables,
  APITypes.OnCreateAssetSubscription
>;
export const onCreateAssignment = /* GraphQL */ `subscription OnCreateAssignment(
  $filter: ModelSubscriptionAssignmentFilterInput
) {
  onCreateAssignment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateAssignmentSubscriptionVariables,
  APITypes.OnCreateAssignmentSubscription
>;
export const onCreateBroker = /* GraphQL */ `subscription OnCreateBroker($filter: ModelSubscriptionBrokerFilterInput) {
  onCreateBroker(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateBrokerSubscriptionVariables,
  APITypes.OnCreateBrokerSubscription
>;
export const onCreateBrokerage = /* GraphQL */ `subscription OnCreateBrokerage($filter: ModelSubscriptionBrokerageFilterInput) {
  onCreateBrokerage(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateBrokerageSubscriptionVariables,
  APITypes.OnCreateBrokerageSubscription
>;
export const onCreateComment = /* GraphQL */ `subscription OnCreateComment($filter: ModelSubscriptionCommentFilterInput) {
  onCreateComment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateCommentSubscriptionVariables,
  APITypes.OnCreateCommentSubscription
>;
export const onCreateCustomer = /* GraphQL */ `subscription OnCreateCustomer($filter: ModelSubscriptionCustomerFilterInput) {
  onCreateCustomer(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateCustomerSubscriptionVariables,
  APITypes.OnCreateCustomerSubscription
>;
export const onCreateDeveloper = /* GraphQL */ `subscription OnCreateDeveloper($filter: ModelSubscriptionDeveloperFilterInput) {
  onCreateDeveloper(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateDeveloperSubscriptionVariables,
  APITypes.OnCreateDeveloperSubscription
>;
export const onCreateInvestmentPlan = /* GraphQL */ `subscription OnCreateInvestmentPlan(
  $filter: ModelSubscriptionInvestmentPlanFilterInput
) {
  onCreateInvestmentPlan(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateInvestmentPlanSubscriptionVariables,
  APITypes.OnCreateInvestmentPlanSubscription
>;
export const onCreateLead = /* GraphQL */ `subscription OnCreateLead($filter: ModelSubscriptionLeadFilterInput) {
  onCreateLead(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateLeadSubscriptionVariables,
  APITypes.OnCreateLeadSubscription
>;
export const onCreateLegalEntity = /* GraphQL */ `subscription OnCreateLegalEntity(
  $filter: ModelSubscriptionLegalEntityFilterInput
) {
  onCreateLegalEntity(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateLegalEntitySubscriptionVariables,
  APITypes.OnCreateLegalEntitySubscription
>;
export const onCreateLender = /* GraphQL */ `subscription OnCreateLender($filter: ModelSubscriptionLenderFilterInput) {
  onCreateLender(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateLenderSubscriptionVariables,
  APITypes.OnCreateLenderSubscription
>;
export const onCreateLoan = /* GraphQL */ `subscription OnCreateLoan($filter: ModelSubscriptionLoanFilterInput) {
  onCreateLoan(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateLoanSubscriptionVariables,
  APITypes.OnCreateLoanSubscription
>;
export const onCreateLoanRepayment = /* GraphQL */ `subscription OnCreateLoanRepayment(
  $filter: ModelSubscriptionLoanRepaymentFilterInput
) {
  onCreateLoanRepayment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateLoanRepaymentSubscriptionVariables,
  APITypes.OnCreateLoanRepaymentSubscription
>;
export const onCreateMembership = /* GraphQL */ `subscription OnCreateMembership(
  $filter: ModelSubscriptionMembershipFilterInput
) {
  onCreateMembership(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateMembershipSubscriptionVariables,
  APITypes.OnCreateMembershipSubscription
>;
export const onCreatePaymentHistory = /* GraphQL */ `subscription OnCreatePaymentHistory(
  $filter: ModelSubscriptionPaymentHistoryFilterInput
) {
  onCreatePaymentHistory(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreatePaymentHistorySubscriptionVariables,
  APITypes.OnCreatePaymentHistorySubscription
>;
export const onCreateProject = /* GraphQL */ `subscription OnCreateProject($filter: ModelSubscriptionProjectFilterInput) {
  onCreateProject(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateProjectSubscriptionVariables,
  APITypes.OnCreateProjectSubscription
>;
export const onCreateProperty = /* GraphQL */ `subscription OnCreateProperty($filter: ModelSubscriptionPropertyFilterInput) {
  onCreateProperty(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreatePropertySubscriptionVariables,
  APITypes.OnCreatePropertySubscription
>;
export const onCreatePropertyLoan = /* GraphQL */ `subscription OnCreatePropertyLoan(
  $filter: ModelSubscriptionPropertyLoanFilterInput
) {
  onCreatePropertyLoan(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreatePropertyLoanSubscriptionVariables,
  APITypes.OnCreatePropertyLoanSubscription
>;
export const onCreatePropertyReport = /* GraphQL */ `subscription OnCreatePropertyReport(
  $filter: ModelSubscriptionPropertyReportFilterInput
) {
  onCreatePropertyReport(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreatePropertyReportSubscriptionVariables,
  APITypes.OnCreatePropertyReportSubscription
>;
export const onCreateRentalExpense = /* GraphQL */ `subscription OnCreateRentalExpense(
  $filter: ModelSubscriptionRentalExpenseFilterInput
) {
  onCreateRentalExpense(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateRentalExpenseSubscriptionVariables,
  APITypes.OnCreateRentalExpenseSubscription
>;
export const onCreateRentalIncome = /* GraphQL */ `subscription OnCreateRentalIncome(
  $filter: ModelSubscriptionRentalIncomeFilterInput
) {
  onCreateRentalIncome(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateRentalIncomeSubscriptionVariables,
  APITypes.OnCreateRentalIncomeSubscription
>;
export const onCreateSale = /* GraphQL */ `subscription OnCreateSale($filter: ModelSubscriptionSaleFilterInput) {
  onCreateSale(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateSaleSubscriptionVariables,
  APITypes.OnCreateSaleSubscription
>;
export const onCreateSop = /* GraphQL */ `subscription OnCreateSop($filter: ModelSubscriptionSopFilterInput) {
  onCreateSop(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateSopSubscriptionVariables,
  APITypes.OnCreateSopSubscription
>;
export const onCreateTodo = /* GraphQL */ `subscription OnCreateTodo(
  $filter: ModelSubscriptionTodoFilterInput
  $owner: String
) {
  onCreateTodo(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateTodoSubscriptionVariables,
  APITypes.OnCreateTodoSubscription
>;
export const onCreateTotalMonthlyPayment = /* GraphQL */ `subscription OnCreateTotalMonthlyPayment(
  $filter: ModelSubscriptionTotalMonthlyPaymentFilterInput
) {
  onCreateTotalMonthlyPayment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateTotalMonthlyPaymentSubscriptionVariables,
  APITypes.OnCreateTotalMonthlyPaymentSubscription
>;
export const onCreateUpfrontCost = /* GraphQL */ `subscription OnCreateUpfrontCost(
  $filter: ModelSubscriptionUpfrontCostFilterInput
) {
  onCreateUpfrontCost(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateUpfrontCostSubscriptionVariables,
  APITypes.OnCreateUpfrontCostSubscription
>;
export const onCreateUser = /* GraphQL */ `subscription OnCreateUser($filter: ModelSubscriptionUserFilterInput) {
  onCreateUser(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateUserSubscriptionVariables,
  APITypes.OnCreateUserSubscription
>;
export const onDeleteAccount = /* GraphQL */ `subscription OnDeleteAccount($filter: ModelSubscriptionAccountFilterInput) {
  onDeleteAccount(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteAccountSubscriptionVariables,
  APITypes.OnDeleteAccountSubscription
>;
export const onDeleteAgency = /* GraphQL */ `subscription OnDeleteAgency(
  $filter: ModelSubscriptionAgencyFilterInput
  $owner: String
) {
  onDeleteAgency(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteAgencySubscriptionVariables,
  APITypes.OnDeleteAgencySubscription
>;
export const onDeleteAgent = /* GraphQL */ `subscription OnDeleteAgent($filter: ModelSubscriptionAgentFilterInput) {
  onDeleteAgent(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteAgentSubscriptionVariables,
  APITypes.OnDeleteAgentSubscription
>;
export const onDeleteAsset = /* GraphQL */ `subscription OnDeleteAsset($filter: ModelSubscriptionAssetFilterInput) {
  onDeleteAsset(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteAssetSubscriptionVariables,
  APITypes.OnDeleteAssetSubscription
>;
export const onDeleteAssignment = /* GraphQL */ `subscription OnDeleteAssignment(
  $filter: ModelSubscriptionAssignmentFilterInput
) {
  onDeleteAssignment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteAssignmentSubscriptionVariables,
  APITypes.OnDeleteAssignmentSubscription
>;
export const onDeleteBroker = /* GraphQL */ `subscription OnDeleteBroker($filter: ModelSubscriptionBrokerFilterInput) {
  onDeleteBroker(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteBrokerSubscriptionVariables,
  APITypes.OnDeleteBrokerSubscription
>;
export const onDeleteBrokerage = /* GraphQL */ `subscription OnDeleteBrokerage($filter: ModelSubscriptionBrokerageFilterInput) {
  onDeleteBrokerage(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteBrokerageSubscriptionVariables,
  APITypes.OnDeleteBrokerageSubscription
>;
export const onDeleteComment = /* GraphQL */ `subscription OnDeleteComment($filter: ModelSubscriptionCommentFilterInput) {
  onDeleteComment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteCommentSubscriptionVariables,
  APITypes.OnDeleteCommentSubscription
>;
export const onDeleteCustomer = /* GraphQL */ `subscription OnDeleteCustomer($filter: ModelSubscriptionCustomerFilterInput) {
  onDeleteCustomer(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteCustomerSubscriptionVariables,
  APITypes.OnDeleteCustomerSubscription
>;
export const onDeleteDeveloper = /* GraphQL */ `subscription OnDeleteDeveloper($filter: ModelSubscriptionDeveloperFilterInput) {
  onDeleteDeveloper(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteDeveloperSubscriptionVariables,
  APITypes.OnDeleteDeveloperSubscription
>;
export const onDeleteInvestmentPlan = /* GraphQL */ `subscription OnDeleteInvestmentPlan(
  $filter: ModelSubscriptionInvestmentPlanFilterInput
) {
  onDeleteInvestmentPlan(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteInvestmentPlanSubscriptionVariables,
  APITypes.OnDeleteInvestmentPlanSubscription
>;
export const onDeleteLead = /* GraphQL */ `subscription OnDeleteLead($filter: ModelSubscriptionLeadFilterInput) {
  onDeleteLead(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteLeadSubscriptionVariables,
  APITypes.OnDeleteLeadSubscription
>;
export const onDeleteLegalEntity = /* GraphQL */ `subscription OnDeleteLegalEntity(
  $filter: ModelSubscriptionLegalEntityFilterInput
) {
  onDeleteLegalEntity(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteLegalEntitySubscriptionVariables,
  APITypes.OnDeleteLegalEntitySubscription
>;
export const onDeleteLender = /* GraphQL */ `subscription OnDeleteLender($filter: ModelSubscriptionLenderFilterInput) {
  onDeleteLender(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteLenderSubscriptionVariables,
  APITypes.OnDeleteLenderSubscription
>;
export const onDeleteLoan = /* GraphQL */ `subscription OnDeleteLoan($filter: ModelSubscriptionLoanFilterInput) {
  onDeleteLoan(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteLoanSubscriptionVariables,
  APITypes.OnDeleteLoanSubscription
>;
export const onDeleteLoanRepayment = /* GraphQL */ `subscription OnDeleteLoanRepayment(
  $filter: ModelSubscriptionLoanRepaymentFilterInput
) {
  onDeleteLoanRepayment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteLoanRepaymentSubscriptionVariables,
  APITypes.OnDeleteLoanRepaymentSubscription
>;
export const onDeleteMembership = /* GraphQL */ `subscription OnDeleteMembership(
  $filter: ModelSubscriptionMembershipFilterInput
) {
  onDeleteMembership(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteMembershipSubscriptionVariables,
  APITypes.OnDeleteMembershipSubscription
>;
export const onDeletePaymentHistory = /* GraphQL */ `subscription OnDeletePaymentHistory(
  $filter: ModelSubscriptionPaymentHistoryFilterInput
) {
  onDeletePaymentHistory(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeletePaymentHistorySubscriptionVariables,
  APITypes.OnDeletePaymentHistorySubscription
>;
export const onDeleteProject = /* GraphQL */ `subscription OnDeleteProject($filter: ModelSubscriptionProjectFilterInput) {
  onDeleteProject(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteProjectSubscriptionVariables,
  APITypes.OnDeleteProjectSubscription
>;
export const onDeleteProperty = /* GraphQL */ `subscription OnDeleteProperty($filter: ModelSubscriptionPropertyFilterInput) {
  onDeleteProperty(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeletePropertySubscriptionVariables,
  APITypes.OnDeletePropertySubscription
>;
export const onDeletePropertyLoan = /* GraphQL */ `subscription OnDeletePropertyLoan(
  $filter: ModelSubscriptionPropertyLoanFilterInput
) {
  onDeletePropertyLoan(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeletePropertyLoanSubscriptionVariables,
  APITypes.OnDeletePropertyLoanSubscription
>;
export const onDeletePropertyReport = /* GraphQL */ `subscription OnDeletePropertyReport(
  $filter: ModelSubscriptionPropertyReportFilterInput
) {
  onDeletePropertyReport(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeletePropertyReportSubscriptionVariables,
  APITypes.OnDeletePropertyReportSubscription
>;
export const onDeleteRentalExpense = /* GraphQL */ `subscription OnDeleteRentalExpense(
  $filter: ModelSubscriptionRentalExpenseFilterInput
) {
  onDeleteRentalExpense(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteRentalExpenseSubscriptionVariables,
  APITypes.OnDeleteRentalExpenseSubscription
>;
export const onDeleteRentalIncome = /* GraphQL */ `subscription OnDeleteRentalIncome(
  $filter: ModelSubscriptionRentalIncomeFilterInput
) {
  onDeleteRentalIncome(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteRentalIncomeSubscriptionVariables,
  APITypes.OnDeleteRentalIncomeSubscription
>;
export const onDeleteSale = /* GraphQL */ `subscription OnDeleteSale($filter: ModelSubscriptionSaleFilterInput) {
  onDeleteSale(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteSaleSubscriptionVariables,
  APITypes.OnDeleteSaleSubscription
>;
export const onDeleteSop = /* GraphQL */ `subscription OnDeleteSop($filter: ModelSubscriptionSopFilterInput) {
  onDeleteSop(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteSopSubscriptionVariables,
  APITypes.OnDeleteSopSubscription
>;
export const onDeleteTodo = /* GraphQL */ `subscription OnDeleteTodo(
  $filter: ModelSubscriptionTodoFilterInput
  $owner: String
) {
  onDeleteTodo(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteTodoSubscriptionVariables,
  APITypes.OnDeleteTodoSubscription
>;
export const onDeleteTotalMonthlyPayment = /* GraphQL */ `subscription OnDeleteTotalMonthlyPayment(
  $filter: ModelSubscriptionTotalMonthlyPaymentFilterInput
) {
  onDeleteTotalMonthlyPayment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteTotalMonthlyPaymentSubscriptionVariables,
  APITypes.OnDeleteTotalMonthlyPaymentSubscription
>;
export const onDeleteUpfrontCost = /* GraphQL */ `subscription OnDeleteUpfrontCost(
  $filter: ModelSubscriptionUpfrontCostFilterInput
) {
  onDeleteUpfrontCost(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteUpfrontCostSubscriptionVariables,
  APITypes.OnDeleteUpfrontCostSubscription
>;
export const onDeleteUser = /* GraphQL */ `subscription OnDeleteUser($filter: ModelSubscriptionUserFilterInput) {
  onDeleteUser(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteUserSubscriptionVariables,
  APITypes.OnDeleteUserSubscription
>;
export const onUpdateAccount = /* GraphQL */ `subscription OnUpdateAccount($filter: ModelSubscriptionAccountFilterInput) {
  onUpdateAccount(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateAccountSubscriptionVariables,
  APITypes.OnUpdateAccountSubscription
>;
export const onUpdateAgency = /* GraphQL */ `subscription OnUpdateAgency(
  $filter: ModelSubscriptionAgencyFilterInput
  $owner: String
) {
  onUpdateAgency(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateAgencySubscriptionVariables,
  APITypes.OnUpdateAgencySubscription
>;
export const onUpdateAgent = /* GraphQL */ `subscription OnUpdateAgent($filter: ModelSubscriptionAgentFilterInput) {
  onUpdateAgent(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateAgentSubscriptionVariables,
  APITypes.OnUpdateAgentSubscription
>;
export const onUpdateAsset = /* GraphQL */ `subscription OnUpdateAsset($filter: ModelSubscriptionAssetFilterInput) {
  onUpdateAsset(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateAssetSubscriptionVariables,
  APITypes.OnUpdateAssetSubscription
>;
export const onUpdateAssignment = /* GraphQL */ `subscription OnUpdateAssignment(
  $filter: ModelSubscriptionAssignmentFilterInput
) {
  onUpdateAssignment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateAssignmentSubscriptionVariables,
  APITypes.OnUpdateAssignmentSubscription
>;
export const onUpdateBroker = /* GraphQL */ `subscription OnUpdateBroker($filter: ModelSubscriptionBrokerFilterInput) {
  onUpdateBroker(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateBrokerSubscriptionVariables,
  APITypes.OnUpdateBrokerSubscription
>;
export const onUpdateBrokerage = /* GraphQL */ `subscription OnUpdateBrokerage($filter: ModelSubscriptionBrokerageFilterInput) {
  onUpdateBrokerage(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateBrokerageSubscriptionVariables,
  APITypes.OnUpdateBrokerageSubscription
>;
export const onUpdateComment = /* GraphQL */ `subscription OnUpdateComment($filter: ModelSubscriptionCommentFilterInput) {
  onUpdateComment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateCommentSubscriptionVariables,
  APITypes.OnUpdateCommentSubscription
>;
export const onUpdateCustomer = /* GraphQL */ `subscription OnUpdateCustomer($filter: ModelSubscriptionCustomerFilterInput) {
  onUpdateCustomer(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateCustomerSubscriptionVariables,
  APITypes.OnUpdateCustomerSubscription
>;
export const onUpdateDeveloper = /* GraphQL */ `subscription OnUpdateDeveloper($filter: ModelSubscriptionDeveloperFilterInput) {
  onUpdateDeveloper(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateDeveloperSubscriptionVariables,
  APITypes.OnUpdateDeveloperSubscription
>;
export const onUpdateInvestmentPlan = /* GraphQL */ `subscription OnUpdateInvestmentPlan(
  $filter: ModelSubscriptionInvestmentPlanFilterInput
) {
  onUpdateInvestmentPlan(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateInvestmentPlanSubscriptionVariables,
  APITypes.OnUpdateInvestmentPlanSubscription
>;
export const onUpdateLead = /* GraphQL */ `subscription OnUpdateLead($filter: ModelSubscriptionLeadFilterInput) {
  onUpdateLead(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateLeadSubscriptionVariables,
  APITypes.OnUpdateLeadSubscription
>;
export const onUpdateLegalEntity = /* GraphQL */ `subscription OnUpdateLegalEntity(
  $filter: ModelSubscriptionLegalEntityFilterInput
) {
  onUpdateLegalEntity(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateLegalEntitySubscriptionVariables,
  APITypes.OnUpdateLegalEntitySubscription
>;
export const onUpdateLender = /* GraphQL */ `subscription OnUpdateLender($filter: ModelSubscriptionLenderFilterInput) {
  onUpdateLender(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateLenderSubscriptionVariables,
  APITypes.OnUpdateLenderSubscription
>;
export const onUpdateLoan = /* GraphQL */ `subscription OnUpdateLoan($filter: ModelSubscriptionLoanFilterInput) {
  onUpdateLoan(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateLoanSubscriptionVariables,
  APITypes.OnUpdateLoanSubscription
>;
export const onUpdateLoanRepayment = /* GraphQL */ `subscription OnUpdateLoanRepayment(
  $filter: ModelSubscriptionLoanRepaymentFilterInput
) {
  onUpdateLoanRepayment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateLoanRepaymentSubscriptionVariables,
  APITypes.OnUpdateLoanRepaymentSubscription
>;
export const onUpdateMembership = /* GraphQL */ `subscription OnUpdateMembership(
  $filter: ModelSubscriptionMembershipFilterInput
) {
  onUpdateMembership(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateMembershipSubscriptionVariables,
  APITypes.OnUpdateMembershipSubscription
>;
export const onUpdatePaymentHistory = /* GraphQL */ `subscription OnUpdatePaymentHistory(
  $filter: ModelSubscriptionPaymentHistoryFilterInput
) {
  onUpdatePaymentHistory(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdatePaymentHistorySubscriptionVariables,
  APITypes.OnUpdatePaymentHistorySubscription
>;
export const onUpdateProject = /* GraphQL */ `subscription OnUpdateProject($filter: ModelSubscriptionProjectFilterInput) {
  onUpdateProject(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateProjectSubscriptionVariables,
  APITypes.OnUpdateProjectSubscription
>;
export const onUpdateProperty = /* GraphQL */ `subscription OnUpdateProperty($filter: ModelSubscriptionPropertyFilterInput) {
  onUpdateProperty(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdatePropertySubscriptionVariables,
  APITypes.OnUpdatePropertySubscription
>;
export const onUpdatePropertyLoan = /* GraphQL */ `subscription OnUpdatePropertyLoan(
  $filter: ModelSubscriptionPropertyLoanFilterInput
) {
  onUpdatePropertyLoan(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdatePropertyLoanSubscriptionVariables,
  APITypes.OnUpdatePropertyLoanSubscription
>;
export const onUpdatePropertyReport = /* GraphQL */ `subscription OnUpdatePropertyReport(
  $filter: ModelSubscriptionPropertyReportFilterInput
) {
  onUpdatePropertyReport(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdatePropertyReportSubscriptionVariables,
  APITypes.OnUpdatePropertyReportSubscription
>;
export const onUpdateRentalExpense = /* GraphQL */ `subscription OnUpdateRentalExpense(
  $filter: ModelSubscriptionRentalExpenseFilterInput
) {
  onUpdateRentalExpense(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateRentalExpenseSubscriptionVariables,
  APITypes.OnUpdateRentalExpenseSubscription
>;
export const onUpdateRentalIncome = /* GraphQL */ `subscription OnUpdateRentalIncome(
  $filter: ModelSubscriptionRentalIncomeFilterInput
) {
  onUpdateRentalIncome(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateRentalIncomeSubscriptionVariables,
  APITypes.OnUpdateRentalIncomeSubscription
>;
export const onUpdateSale = /* GraphQL */ `subscription OnUpdateSale($filter: ModelSubscriptionSaleFilterInput) {
  onUpdateSale(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateSaleSubscriptionVariables,
  APITypes.OnUpdateSaleSubscription
>;
export const onUpdateSop = /* GraphQL */ `subscription OnUpdateSop($filter: ModelSubscriptionSopFilterInput) {
  onUpdateSop(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateSopSubscriptionVariables,
  APITypes.OnUpdateSopSubscription
>;
export const onUpdateTodo = /* GraphQL */ `subscription OnUpdateTodo(
  $filter: ModelSubscriptionTodoFilterInput
  $owner: String
) {
  onUpdateTodo(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateTodoSubscriptionVariables,
  APITypes.OnUpdateTodoSubscription
>;
export const onUpdateTotalMonthlyPayment = /* GraphQL */ `subscription OnUpdateTotalMonthlyPayment(
  $filter: ModelSubscriptionTotalMonthlyPaymentFilterInput
) {
  onUpdateTotalMonthlyPayment(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateTotalMonthlyPaymentSubscriptionVariables,
  APITypes.OnUpdateTotalMonthlyPaymentSubscription
>;
export const onUpdateUpfrontCost = /* GraphQL */ `subscription OnUpdateUpfrontCost(
  $filter: ModelSubscriptionUpfrontCostFilterInput
) {
  onUpdateUpfrontCost(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateUpfrontCostSubscriptionVariables,
  APITypes.OnUpdateUpfrontCostSubscription
>;
export const onUpdateUser = /* GraphQL */ `subscription OnUpdateUser($filter: ModelSubscriptionUserFilterInput) {
  onUpdateUser(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateUserSubscriptionVariables,
  APITypes.OnUpdateUserSubscription
>;
