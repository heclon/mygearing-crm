/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getAccount = /* GraphQL */ `
  query GetAccount($id: ID!) {
    getAccount(id: $id) {
      abn
      accountId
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
      id
      legalEntities {
        nextToken
        __typename
      }
      membership {
        createdAt
        credits
        id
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
`;
export const getAgency = /* GraphQL */ `
  query GetAgency($agencyId: ID!) {
    getAgency(agencyId: $agencyId) {
      abn
      account {
        abn
        accountId
        createdAt
        email
        id
        membershipId
        mobile
        name
        phone
        remainingCredits
        updatedAt
        __typename
      }
      accountId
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
      parentAgencyId
      phone
      updatedAt
      __typename
    }
  }
`;
export const getAgent = /* GraphQL */ `
  query GetAgent($agentId: ID!) {
    getAgent(agentId: $agentId) {
      agency {
        abn
        accountId
        address
        agencyId
        createdAt
        email
        isBranch
        logo
        name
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
`;
export const getAsset = /* GraphQL */ `
  query GetAsset($assetId: ID!) {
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
`;
export const getAssignment = /* GraphQL */ `
  query GetAssignment($assignmentId: ID!) {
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
        updatedAt
        __typename
      }
      projectId
      updatedAt
      __typename
    }
  }
`;
export const getBroker = /* GraphQL */ `
  query GetBroker($id: ID!) {
    getBroker(id: $id) {
      abn
      brokerId
      brokerage {
        abn
        account
        brokerageId
        createdAt
        email
        id
        mobile
        name
        phone
        updatedAt
        __typename
      }
      brokerageId
      createdAt
      email
      id
      mobile
      name
      phone
      updatedAt
      __typename
    }
  }
`;
export const getBrokerage = /* GraphQL */ `
  query GetBrokerage($id: ID!) {
    getBrokerage(id: $id) {
      abn
      account
      brokerageId
      brokers {
        nextToken
        __typename
      }
      createdAt
      email
      id
      mobile
      name
      phone
      updatedAt
      __typename
    }
  }
`;
export const getComment = /* GraphQL */ `
  query GetComment($commentId: ID!) {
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
`;
export const getCustomer = /* GraphQL */ `
  query GetCustomer($customerId: ID!) {
    getCustomer(customerId: $customerId) {
      abn
      account {
        abn
        accountId
        createdAt
        email
        id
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
`;
export const getDeveloper = /* GraphQL */ `
  query GetDeveloper($developerId: ID!) {
    getDeveloper(developerId: $developerId) {
      account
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
      __typename
    }
  }
`;
export const getInvestmentPlan = /* GraphQL */ `
  query GetInvestmentPlan($investmentPlanId: ID!) {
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
`;
export const getLead = /* GraphQL */ `
  query GetLead($leadId: ID!) {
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
`;
export const getLegalEntity = /* GraphQL */ `
  query GetLegalEntity($legalEntityId: ID!) {
    getLegalEntity(legalEntityId: $legalEntityId) {
      abn
      account {
        abn
        accountId
        createdAt
        email
        id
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
`;
export const getLender = /* GraphQL */ `
  query GetLender($lenderId: ID!) {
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
`;
export const getLoan = /* GraphQL */ `
  query GetLoan($id: ID!) {
    getLoan(id: $id) {
      cashInjection
      createdAt
      fixedInterestRate
      fixedInterestRateExpiration
      floatingInterestRate
      id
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
`;
export const getLoanRepayment = /* GraphQL */ `
  query GetLoanRepayment($id: ID!) {
    getLoanRepayment(id: $id) {
      createdAt
      id
      interest
      interestOnly
      loan {
        cashInjection
        createdAt
        fixedInterestRate
        fixedInterestRateExpiration
        floatingInterestRate
        id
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
`;
export const getMembership = /* GraphQL */ `
  query GetMembership($id: ID!) {
    getMembership(id: $id) {
      accounts {
        nextToken
        __typename
      }
      createdAt
      credits
      id
      membershipId
      name
      priceAUD
      updatedAt
      __typename
    }
  }
`;
export const getPaymentHistory = /* GraphQL */ `
  query GetPaymentHistory($id: ID!) {
    getPaymentHistory(id: $id) {
      account {
        abn
        accountId
        createdAt
        email
        id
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
      id
      paid
      paymentHistoryId
      updatedAt
      __typename
    }
  }
`;
export const getProject = /* GraphQL */ `
  query GetProject($projectId: ID!) {
    getProject(projectId: $projectId) {
      address
      assignments {
        nextToken
        __typename
      }
      createdAt
      developerId
      developers {
        account
        createdAt
        developerId
        email
        name
        phone
        updatedAt
        __typename
      }
      name
      projectId
      properties {
        nextToken
        __typename
      }
      updatedAt
      __typename
    }
  }
`;
export const getProperty = /* GraphQL */ `
  query GetProperty($propertyId: ID!) {
    getProperty(propertyId: $propertyId) {
      address
      airCon
      balcony
      bathrooms
      bedrooms
      createdAt
      garage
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
`;
export const getPropertyLoan = /* GraphQL */ `
  query GetPropertyLoan($id: ID!) {
    getPropertyLoan(id: $id) {
      createdAt
      id
      loan {
        cashInjection
        createdAt
        fixedInterestRate
        fixedInterestRateExpiration
        floatingInterestRate
        id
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
`;
export const getPropertyReport = /* GraphQL */ `
  query GetPropertyReport($id: ID!) {
    getPropertyReport(id: $id) {
      createdAt
      id
      property {
        address
        airCon
        balcony
        bathrooms
        bedrooms
        createdAt
        garage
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
`;
export const getRentalExpense = /* GraphQL */ `
  query GetRentalExpense($id: ID!) {
    getRentalExpense(id: $id) {
      amount
      createdAt
      expense
      frequency
      id
      propertyReport {
        createdAt
        id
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
`;
export const getRentalIncome = /* GraphQL */ `
  query GetRentalIncome($id: ID!) {
    getRentalIncome(id: $id) {
      createdAt
      fee
      grossIncome
      id
      netIncome
      propertyReport {
        createdAt
        id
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
`;
export const getSale = /* GraphQL */ `
  query GetSale($saleId: ID!) {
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
`;
export const getSop = /* GraphQL */ `
  query GetSop($sopId: ID!) {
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
`;
export const getTodo = /* GraphQL */ `
  query GetTodo($id: ID!) {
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
`;
export const getTotalMonthlyPayment = /* GraphQL */ `
  query GetTotalMonthlyPayment($id: ID!) {
    getTotalMonthlyPayment(id: $id) {
      createdAt
      id
      interest
      principal
      propertyReport {
        createdAt
        id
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
`;
export const getUpfrontCost = /* GraphQL */ `
  query GetUpfrontCost($id: ID!) {
    getUpfrontCost(id: $id) {
      adjustment
      conveyancing
      createdAt
      deposit
      engagementFee
      id
      petsAndBuildingReport
      propertyReport {
        createdAt
        id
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
`;
export const getUser = /* GraphQL */ `
  query GetUser($userId: ID!) {
    getUser(userId: $userId) {
      account {
        abn
        accountId
        createdAt
        email
        id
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
`;
export const listAccounts = /* GraphQL */ `
  query ListAccounts(
    $filter: ModelAccountFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listAccounts(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        abn
        accountId
        createdAt
        email
        id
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
`;
export const listAgencies = /* GraphQL */ `
  query ListAgencies(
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
        address
        agencyId
        createdAt
        email
        isBranch
        logo
        name
        parentAgencyId
        phone
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const listAgents = /* GraphQL */ `
  query ListAgents(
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
`;
export const listAssets = /* GraphQL */ `
  query ListAssets(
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
`;
export const listAssignments = /* GraphQL */ `
  query ListAssignments(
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
`;
export const listBrokerages = /* GraphQL */ `
  query ListBrokerages(
    $filter: ModelBrokerageFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listBrokerages(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        abn
        account
        brokerageId
        createdAt
        email
        id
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
`;
export const listBrokers = /* GraphQL */ `
  query ListBrokers(
    $filter: ModelBrokerFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listBrokers(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        abn
        brokerId
        brokerageId
        createdAt
        email
        id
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
`;
export const listComments = /* GraphQL */ `
  query ListComments(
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
`;
export const listCustomers = /* GraphQL */ `
  query ListCustomers(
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
`;
export const listDevelopers = /* GraphQL */ `
  query ListDevelopers(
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
        account
        createdAt
        developerId
        email
        name
        phone
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const listInvestmentPlans = /* GraphQL */ `
  query ListInvestmentPlans(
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
`;
export const listLeads = /* GraphQL */ `
  query ListLeads(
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
`;
export const listLegalEntities = /* GraphQL */ `
  query ListLegalEntities(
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
`;
export const listLenders = /* GraphQL */ `
  query ListLenders(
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
`;
export const listLoanRepayments = /* GraphQL */ `
  query ListLoanRepayments(
    $filter: ModelLoanRepaymentFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listLoanRepayments(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        createdAt
        id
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
`;
export const listLoans = /* GraphQL */ `
  query ListLoans(
    $filter: ModelLoanFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listLoans(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        cashInjection
        createdAt
        fixedInterestRate
        fixedInterestRateExpiration
        floatingInterestRate
        id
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
`;
export const listMemberships = /* GraphQL */ `
  query ListMemberships(
    $filter: ModelMembershipFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listMemberships(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        createdAt
        credits
        id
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
`;
export const listPaymentHistories = /* GraphQL */ `
  query ListPaymentHistories(
    $filter: ModelPaymentHistoryFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listPaymentHistories(
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        accountId
        amount
        createdAt
        date
        id
        paid
        paymentHistoryId
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const listProjects = /* GraphQL */ `
  query ListProjects(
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
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const listProperties = /* GraphQL */ `
  query ListProperties(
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
`;
export const listPropertyLoans = /* GraphQL */ `
  query ListPropertyLoans(
    $filter: ModelPropertyLoanFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listPropertyLoans(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        createdAt
        id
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
`;
export const listPropertyReports = /* GraphQL */ `
  query ListPropertyReports(
    $filter: ModelPropertyReportFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listPropertyReports(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        createdAt
        id
        propertyId
        propertyReportId
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const listRentalExpenses = /* GraphQL */ `
  query ListRentalExpenses(
    $filter: ModelRentalExpenseFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listRentalExpenses(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        amount
        createdAt
        expense
        frequency
        id
        propertyReportId
        rentalExpenseId
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const listRentalIncomes = /* GraphQL */ `
  query ListRentalIncomes(
    $filter: ModelRentalIncomeFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listRentalIncomes(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        createdAt
        fee
        grossIncome
        id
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
`;
export const listSales = /* GraphQL */ `
  query ListSales(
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
`;
export const listSops = /* GraphQL */ `
  query ListSops(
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
`;
export const listTodos = /* GraphQL */ `
  query ListTodos(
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
`;
export const listTotalMonthlyPayments = /* GraphQL */ `
  query ListTotalMonthlyPayments(
    $filter: ModelTotalMonthlyPaymentFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listTotalMonthlyPayments(
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        createdAt
        id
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
`;
export const listUpfrontCosts = /* GraphQL */ `
  query ListUpfrontCosts(
    $filter: ModelUpfrontCostFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listUpfrontCosts(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        adjustment
        conveyancing
        createdAt
        deposit
        engagementFee
        id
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
`;
export const listUsers = /* GraphQL */ `
  query ListUsers(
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
`;
