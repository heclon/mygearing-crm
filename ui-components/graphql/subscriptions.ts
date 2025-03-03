/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const onCreateAccount = /* GraphQL */ `
  subscription OnCreateAccount($filter: ModelSubscriptionAccountFilterInput) {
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
`;
export const onCreateAgency = /* GraphQL */ `
  subscription OnCreateAgency(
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
`;
export const onCreateAgent = /* GraphQL */ `
  subscription OnCreateAgent($filter: ModelSubscriptionAgentFilterInput) {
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
`;
export const onCreateAsset = /* GraphQL */ `
  subscription OnCreateAsset($filter: ModelSubscriptionAssetFilterInput) {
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
`;
export const onCreateAssignment = /* GraphQL */ `
  subscription OnCreateAssignment(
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
        updatedAt
        __typename
      }
      projectId
      updatedAt
      __typename
    }
  }
`;
export const onCreateBroker = /* GraphQL */ `
  subscription OnCreateBroker($filter: ModelSubscriptionBrokerFilterInput) {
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
`;
export const onCreateBrokerage = /* GraphQL */ `
  subscription OnCreateBrokerage(
    $filter: ModelSubscriptionBrokerageFilterInput
  ) {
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
`;
export const onCreateComment = /* GraphQL */ `
  subscription OnCreateComment($filter: ModelSubscriptionCommentFilterInput) {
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
`;
export const onCreateCustomer = /* GraphQL */ `
  subscription OnCreateCustomer($filter: ModelSubscriptionCustomerFilterInput) {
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
`;
export const onCreateDeveloper = /* GraphQL */ `
  subscription OnCreateDeveloper(
    $filter: ModelSubscriptionDeveloperFilterInput
  ) {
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
`;
export const onCreateInvestmentPlan = /* GraphQL */ `
  subscription OnCreateInvestmentPlan(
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
`;
export const onCreateLead = /* GraphQL */ `
  subscription OnCreateLead($filter: ModelSubscriptionLeadFilterInput) {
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
`;
export const onCreateLegalEntity = /* GraphQL */ `
  subscription OnCreateLegalEntity(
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
`;
export const onCreateLender = /* GraphQL */ `
  subscription OnCreateLender($filter: ModelSubscriptionLenderFilterInput) {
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
`;
export const onCreateLoan = /* GraphQL */ `
  subscription OnCreateLoan($filter: ModelSubscriptionLoanFilterInput) {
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
`;
export const onCreateLoanRepayment = /* GraphQL */ `
  subscription OnCreateLoanRepayment(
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
`;
export const onCreateMembership = /* GraphQL */ `
  subscription OnCreateMembership(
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
`;
export const onCreatePaymentHistory = /* GraphQL */ `
  subscription OnCreatePaymentHistory(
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
`;
export const onCreateProject = /* GraphQL */ `
  subscription OnCreateProject($filter: ModelSubscriptionProjectFilterInput) {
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
      updatedAt
      __typename
    }
  }
`;
export const onCreateProperty = /* GraphQL */ `
  subscription OnCreateProperty($filter: ModelSubscriptionPropertyFilterInput) {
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
export const onCreatePropertyLoan = /* GraphQL */ `
  subscription OnCreatePropertyLoan(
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
`;
export const onCreatePropertyReport = /* GraphQL */ `
  subscription OnCreatePropertyReport(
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
`;
export const onCreateRentalExpense = /* GraphQL */ `
  subscription OnCreateRentalExpense(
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
`;
export const onCreateRentalIncome = /* GraphQL */ `
  subscription OnCreateRentalIncome(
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
`;
export const onCreateSale = /* GraphQL */ `
  subscription OnCreateSale($filter: ModelSubscriptionSaleFilterInput) {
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
`;
export const onCreateSop = /* GraphQL */ `
  subscription OnCreateSop($filter: ModelSubscriptionSopFilterInput) {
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
`;
export const onCreateTodo = /* GraphQL */ `
  subscription OnCreateTodo(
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
`;
export const onCreateTotalMonthlyPayment = /* GraphQL */ `
  subscription OnCreateTotalMonthlyPayment(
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
`;
export const onCreateUpfrontCost = /* GraphQL */ `
  subscription OnCreateUpfrontCost(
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
`;
export const onCreateUser = /* GraphQL */ `
  subscription OnCreateUser($filter: ModelSubscriptionUserFilterInput) {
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
`;
export const onDeleteAccount = /* GraphQL */ `
  subscription OnDeleteAccount($filter: ModelSubscriptionAccountFilterInput) {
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
`;
export const onDeleteAgency = /* GraphQL */ `
  subscription OnDeleteAgency(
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
`;
export const onDeleteAgent = /* GraphQL */ `
  subscription OnDeleteAgent($filter: ModelSubscriptionAgentFilterInput) {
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
`;
export const onDeleteAsset = /* GraphQL */ `
  subscription OnDeleteAsset($filter: ModelSubscriptionAssetFilterInput) {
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
`;
export const onDeleteAssignment = /* GraphQL */ `
  subscription OnDeleteAssignment(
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
        updatedAt
        __typename
      }
      projectId
      updatedAt
      __typename
    }
  }
`;
export const onDeleteBroker = /* GraphQL */ `
  subscription OnDeleteBroker($filter: ModelSubscriptionBrokerFilterInput) {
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
`;
export const onDeleteBrokerage = /* GraphQL */ `
  subscription OnDeleteBrokerage(
    $filter: ModelSubscriptionBrokerageFilterInput
  ) {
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
`;
export const onDeleteComment = /* GraphQL */ `
  subscription OnDeleteComment($filter: ModelSubscriptionCommentFilterInput) {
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
`;
export const onDeleteCustomer = /* GraphQL */ `
  subscription OnDeleteCustomer($filter: ModelSubscriptionCustomerFilterInput) {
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
`;
export const onDeleteDeveloper = /* GraphQL */ `
  subscription OnDeleteDeveloper(
    $filter: ModelSubscriptionDeveloperFilterInput
  ) {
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
`;
export const onDeleteInvestmentPlan = /* GraphQL */ `
  subscription OnDeleteInvestmentPlan(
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
`;
export const onDeleteLead = /* GraphQL */ `
  subscription OnDeleteLead($filter: ModelSubscriptionLeadFilterInput) {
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
`;
export const onDeleteLegalEntity = /* GraphQL */ `
  subscription OnDeleteLegalEntity(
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
`;
export const onDeleteLender = /* GraphQL */ `
  subscription OnDeleteLender($filter: ModelSubscriptionLenderFilterInput) {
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
`;
export const onDeleteLoan = /* GraphQL */ `
  subscription OnDeleteLoan($filter: ModelSubscriptionLoanFilterInput) {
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
`;
export const onDeleteLoanRepayment = /* GraphQL */ `
  subscription OnDeleteLoanRepayment(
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
`;
export const onDeleteMembership = /* GraphQL */ `
  subscription OnDeleteMembership(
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
`;
export const onDeletePaymentHistory = /* GraphQL */ `
  subscription OnDeletePaymentHistory(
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
`;
export const onDeleteProject = /* GraphQL */ `
  subscription OnDeleteProject($filter: ModelSubscriptionProjectFilterInput) {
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
      updatedAt
      __typename
    }
  }
`;
export const onDeleteProperty = /* GraphQL */ `
  subscription OnDeleteProperty($filter: ModelSubscriptionPropertyFilterInput) {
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
export const onDeletePropertyLoan = /* GraphQL */ `
  subscription OnDeletePropertyLoan(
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
`;
export const onDeletePropertyReport = /* GraphQL */ `
  subscription OnDeletePropertyReport(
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
`;
export const onDeleteRentalExpense = /* GraphQL */ `
  subscription OnDeleteRentalExpense(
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
`;
export const onDeleteRentalIncome = /* GraphQL */ `
  subscription OnDeleteRentalIncome(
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
`;
export const onDeleteSale = /* GraphQL */ `
  subscription OnDeleteSale($filter: ModelSubscriptionSaleFilterInput) {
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
`;
export const onDeleteSop = /* GraphQL */ `
  subscription OnDeleteSop($filter: ModelSubscriptionSopFilterInput) {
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
`;
export const onDeleteTodo = /* GraphQL */ `
  subscription OnDeleteTodo(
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
`;
export const onDeleteTotalMonthlyPayment = /* GraphQL */ `
  subscription OnDeleteTotalMonthlyPayment(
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
`;
export const onDeleteUpfrontCost = /* GraphQL */ `
  subscription OnDeleteUpfrontCost(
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
`;
export const onDeleteUser = /* GraphQL */ `
  subscription OnDeleteUser($filter: ModelSubscriptionUserFilterInput) {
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
`;
export const onUpdateAccount = /* GraphQL */ `
  subscription OnUpdateAccount($filter: ModelSubscriptionAccountFilterInput) {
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
`;
export const onUpdateAgency = /* GraphQL */ `
  subscription OnUpdateAgency(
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
`;
export const onUpdateAgent = /* GraphQL */ `
  subscription OnUpdateAgent($filter: ModelSubscriptionAgentFilterInput) {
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
`;
export const onUpdateAsset = /* GraphQL */ `
  subscription OnUpdateAsset($filter: ModelSubscriptionAssetFilterInput) {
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
`;
export const onUpdateAssignment = /* GraphQL */ `
  subscription OnUpdateAssignment(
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
        updatedAt
        __typename
      }
      projectId
      updatedAt
      __typename
    }
  }
`;
export const onUpdateBroker = /* GraphQL */ `
  subscription OnUpdateBroker($filter: ModelSubscriptionBrokerFilterInput) {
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
`;
export const onUpdateBrokerage = /* GraphQL */ `
  subscription OnUpdateBrokerage(
    $filter: ModelSubscriptionBrokerageFilterInput
  ) {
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
`;
export const onUpdateComment = /* GraphQL */ `
  subscription OnUpdateComment($filter: ModelSubscriptionCommentFilterInput) {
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
`;
export const onUpdateCustomer = /* GraphQL */ `
  subscription OnUpdateCustomer($filter: ModelSubscriptionCustomerFilterInput) {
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
`;
export const onUpdateDeveloper = /* GraphQL */ `
  subscription OnUpdateDeveloper(
    $filter: ModelSubscriptionDeveloperFilterInput
  ) {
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
`;
export const onUpdateInvestmentPlan = /* GraphQL */ `
  subscription OnUpdateInvestmentPlan(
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
`;
export const onUpdateLead = /* GraphQL */ `
  subscription OnUpdateLead($filter: ModelSubscriptionLeadFilterInput) {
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
`;
export const onUpdateLegalEntity = /* GraphQL */ `
  subscription OnUpdateLegalEntity(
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
`;
export const onUpdateLender = /* GraphQL */ `
  subscription OnUpdateLender($filter: ModelSubscriptionLenderFilterInput) {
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
`;
export const onUpdateLoan = /* GraphQL */ `
  subscription OnUpdateLoan($filter: ModelSubscriptionLoanFilterInput) {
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
`;
export const onUpdateLoanRepayment = /* GraphQL */ `
  subscription OnUpdateLoanRepayment(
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
`;
export const onUpdateMembership = /* GraphQL */ `
  subscription OnUpdateMembership(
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
`;
export const onUpdatePaymentHistory = /* GraphQL */ `
  subscription OnUpdatePaymentHistory(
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
`;
export const onUpdateProject = /* GraphQL */ `
  subscription OnUpdateProject($filter: ModelSubscriptionProjectFilterInput) {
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
      updatedAt
      __typename
    }
  }
`;
export const onUpdateProperty = /* GraphQL */ `
  subscription OnUpdateProperty($filter: ModelSubscriptionPropertyFilterInput) {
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
export const onUpdatePropertyLoan = /* GraphQL */ `
  subscription OnUpdatePropertyLoan(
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
`;
export const onUpdatePropertyReport = /* GraphQL */ `
  subscription OnUpdatePropertyReport(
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
`;
export const onUpdateRentalExpense = /* GraphQL */ `
  subscription OnUpdateRentalExpense(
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
`;
export const onUpdateRentalIncome = /* GraphQL */ `
  subscription OnUpdateRentalIncome(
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
`;
export const onUpdateSale = /* GraphQL */ `
  subscription OnUpdateSale($filter: ModelSubscriptionSaleFilterInput) {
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
`;
export const onUpdateSop = /* GraphQL */ `
  subscription OnUpdateSop($filter: ModelSubscriptionSopFilterInput) {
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
`;
export const onUpdateTodo = /* GraphQL */ `
  subscription OnUpdateTodo(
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
`;
export const onUpdateTotalMonthlyPayment = /* GraphQL */ `
  subscription OnUpdateTotalMonthlyPayment(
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
`;
export const onUpdateUpfrontCost = /* GraphQL */ `
  subscription OnUpdateUpfrontCost(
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
`;
export const onUpdateUser = /* GraphQL */ `
  subscription OnUpdateUser($filter: ModelSubscriptionUserFilterInput) {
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
`;
