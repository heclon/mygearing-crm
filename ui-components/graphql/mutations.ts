/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const createAccount = /* GraphQL */ `
  mutation CreateAccount(
    $condition: ModelAccountConditionInput
    $input: CreateAccountInput!
  ) {
    createAccount(condition: $condition, input: $input) {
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
export const createAgency = /* GraphQL */ `
  mutation CreateAgency(
    $condition: ModelAgencyConditionInput
    $input: CreateAgencyInput!
  ) {
    createAgency(condition: $condition, input: $input) {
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
export const createAgent = /* GraphQL */ `
  mutation CreateAgent(
    $condition: ModelAgentConditionInput
    $input: CreateAgentInput!
  ) {
    createAgent(condition: $condition, input: $input) {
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
export const createAsset = /* GraphQL */ `
  mutation CreateAsset(
    $condition: ModelAssetConditionInput
    $input: CreateAssetInput!
  ) {
    createAsset(condition: $condition, input: $input) {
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
export const createAssignment = /* GraphQL */ `
  mutation CreateAssignment(
    $condition: ModelAssignmentConditionInput
    $input: CreateAssignmentInput!
  ) {
    createAssignment(condition: $condition, input: $input) {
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
export const createBroker = /* GraphQL */ `
  mutation CreateBroker(
    $condition: ModelBrokerConditionInput
    $input: CreateBrokerInput!
  ) {
    createBroker(condition: $condition, input: $input) {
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
export const createBrokerage = /* GraphQL */ `
  mutation CreateBrokerage(
    $condition: ModelBrokerageConditionInput
    $input: CreateBrokerageInput!
  ) {
    createBrokerage(condition: $condition, input: $input) {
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
export const createComment = /* GraphQL */ `
  mutation CreateComment(
    $condition: ModelCommentConditionInput
    $input: CreateCommentInput!
  ) {
    createComment(condition: $condition, input: $input) {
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
export const createCustomer = /* GraphQL */ `
  mutation CreateCustomer(
    $condition: ModelCustomerConditionInput
    $input: CreateCustomerInput!
  ) {
    createCustomer(condition: $condition, input: $input) {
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
export const createDeveloper = /* GraphQL */ `
  mutation CreateDeveloper(
    $condition: ModelDeveloperConditionInput
    $input: CreateDeveloperInput!
  ) {
    createDeveloper(condition: $condition, input: $input) {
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
export const createInvestmentPlan = /* GraphQL */ `
  mutation CreateInvestmentPlan(
    $condition: ModelInvestmentPlanConditionInput
    $input: CreateInvestmentPlanInput!
  ) {
    createInvestmentPlan(condition: $condition, input: $input) {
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
export const createLead = /* GraphQL */ `
  mutation CreateLead(
    $condition: ModelLeadConditionInput
    $input: CreateLeadInput!
  ) {
    createLead(condition: $condition, input: $input) {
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
export const createLegalEntity = /* GraphQL */ `
  mutation CreateLegalEntity(
    $condition: ModelLegalEntityConditionInput
    $input: CreateLegalEntityInput!
  ) {
    createLegalEntity(condition: $condition, input: $input) {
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
export const createLender = /* GraphQL */ `
  mutation CreateLender(
    $condition: ModelLenderConditionInput
    $input: CreateLenderInput!
  ) {
    createLender(condition: $condition, input: $input) {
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
export const createLoan = /* GraphQL */ `
  mutation CreateLoan(
    $condition: ModelLoanConditionInput
    $input: CreateLoanInput!
  ) {
    createLoan(condition: $condition, input: $input) {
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
export const createLoanRepayment = /* GraphQL */ `
  mutation CreateLoanRepayment(
    $condition: ModelLoanRepaymentConditionInput
    $input: CreateLoanRepaymentInput!
  ) {
    createLoanRepayment(condition: $condition, input: $input) {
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
export const createMembership = /* GraphQL */ `
  mutation CreateMembership(
    $condition: ModelMembershipConditionInput
    $input: CreateMembershipInput!
  ) {
    createMembership(condition: $condition, input: $input) {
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
export const createPaymentHistory = /* GraphQL */ `
  mutation CreatePaymentHistory(
    $condition: ModelPaymentHistoryConditionInput
    $input: CreatePaymentHistoryInput!
  ) {
    createPaymentHistory(condition: $condition, input: $input) {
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
export const createProject = /* GraphQL */ `
  mutation CreateProject(
    $condition: ModelProjectConditionInput
    $input: CreateProjectInput!
  ) {
    createProject(condition: $condition, input: $input) {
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
export const createProperty = /* GraphQL */ `
  mutation CreateProperty(
    $condition: ModelPropertyConditionInput
    $input: CreatePropertyInput!
  ) {
    createProperty(condition: $condition, input: $input) {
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
export const createPropertyLoan = /* GraphQL */ `
  mutation CreatePropertyLoan(
    $condition: ModelPropertyLoanConditionInput
    $input: CreatePropertyLoanInput!
  ) {
    createPropertyLoan(condition: $condition, input: $input) {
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
export const createPropertyReport = /* GraphQL */ `
  mutation CreatePropertyReport(
    $condition: ModelPropertyReportConditionInput
    $input: CreatePropertyReportInput!
  ) {
    createPropertyReport(condition: $condition, input: $input) {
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
export const createRentalExpense = /* GraphQL */ `
  mutation CreateRentalExpense(
    $condition: ModelRentalExpenseConditionInput
    $input: CreateRentalExpenseInput!
  ) {
    createRentalExpense(condition: $condition, input: $input) {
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
export const createRentalIncome = /* GraphQL */ `
  mutation CreateRentalIncome(
    $condition: ModelRentalIncomeConditionInput
    $input: CreateRentalIncomeInput!
  ) {
    createRentalIncome(condition: $condition, input: $input) {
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
export const createSale = /* GraphQL */ `
  mutation CreateSale(
    $condition: ModelSaleConditionInput
    $input: CreateSaleInput!
  ) {
    createSale(condition: $condition, input: $input) {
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
export const createSop = /* GraphQL */ `
  mutation CreateSop(
    $condition: ModelSopConditionInput
    $input: CreateSopInput!
  ) {
    createSop(condition: $condition, input: $input) {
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
export const createTodo = /* GraphQL */ `
  mutation CreateTodo(
    $condition: ModelTodoConditionInput
    $input: CreateTodoInput!
  ) {
    createTodo(condition: $condition, input: $input) {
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
export const createTotalMonthlyPayment = /* GraphQL */ `
  mutation CreateTotalMonthlyPayment(
    $condition: ModelTotalMonthlyPaymentConditionInput
    $input: CreateTotalMonthlyPaymentInput!
  ) {
    createTotalMonthlyPayment(condition: $condition, input: $input) {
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
export const createUpfrontCost = /* GraphQL */ `
  mutation CreateUpfrontCost(
    $condition: ModelUpfrontCostConditionInput
    $input: CreateUpfrontCostInput!
  ) {
    createUpfrontCost(condition: $condition, input: $input) {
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
export const createUser = /* GraphQL */ `
  mutation CreateUser(
    $condition: ModelUserConditionInput
    $input: CreateUserInput!
  ) {
    createUser(condition: $condition, input: $input) {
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
export const deleteAccount = /* GraphQL */ `
  mutation DeleteAccount(
    $condition: ModelAccountConditionInput
    $input: DeleteAccountInput!
  ) {
    deleteAccount(condition: $condition, input: $input) {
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
export const deleteAgency = /* GraphQL */ `
  mutation DeleteAgency(
    $condition: ModelAgencyConditionInput
    $input: DeleteAgencyInput!
  ) {
    deleteAgency(condition: $condition, input: $input) {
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
export const deleteAgent = /* GraphQL */ `
  mutation DeleteAgent(
    $condition: ModelAgentConditionInput
    $input: DeleteAgentInput!
  ) {
    deleteAgent(condition: $condition, input: $input) {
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
export const deleteAsset = /* GraphQL */ `
  mutation DeleteAsset(
    $condition: ModelAssetConditionInput
    $input: DeleteAssetInput!
  ) {
    deleteAsset(condition: $condition, input: $input) {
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
export const deleteAssignment = /* GraphQL */ `
  mutation DeleteAssignment(
    $condition: ModelAssignmentConditionInput
    $input: DeleteAssignmentInput!
  ) {
    deleteAssignment(condition: $condition, input: $input) {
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
export const deleteBroker = /* GraphQL */ `
  mutation DeleteBroker(
    $condition: ModelBrokerConditionInput
    $input: DeleteBrokerInput!
  ) {
    deleteBroker(condition: $condition, input: $input) {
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
export const deleteBrokerage = /* GraphQL */ `
  mutation DeleteBrokerage(
    $condition: ModelBrokerageConditionInput
    $input: DeleteBrokerageInput!
  ) {
    deleteBrokerage(condition: $condition, input: $input) {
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
export const deleteComment = /* GraphQL */ `
  mutation DeleteComment(
    $condition: ModelCommentConditionInput
    $input: DeleteCommentInput!
  ) {
    deleteComment(condition: $condition, input: $input) {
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
export const deleteCustomer = /* GraphQL */ `
  mutation DeleteCustomer(
    $condition: ModelCustomerConditionInput
    $input: DeleteCustomerInput!
  ) {
    deleteCustomer(condition: $condition, input: $input) {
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
export const deleteDeveloper = /* GraphQL */ `
  mutation DeleteDeveloper(
    $condition: ModelDeveloperConditionInput
    $input: DeleteDeveloperInput!
  ) {
    deleteDeveloper(condition: $condition, input: $input) {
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
export const deleteInvestmentPlan = /* GraphQL */ `
  mutation DeleteInvestmentPlan(
    $condition: ModelInvestmentPlanConditionInput
    $input: DeleteInvestmentPlanInput!
  ) {
    deleteInvestmentPlan(condition: $condition, input: $input) {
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
export const deleteLead = /* GraphQL */ `
  mutation DeleteLead(
    $condition: ModelLeadConditionInput
    $input: DeleteLeadInput!
  ) {
    deleteLead(condition: $condition, input: $input) {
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
export const deleteLegalEntity = /* GraphQL */ `
  mutation DeleteLegalEntity(
    $condition: ModelLegalEntityConditionInput
    $input: DeleteLegalEntityInput!
  ) {
    deleteLegalEntity(condition: $condition, input: $input) {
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
export const deleteLender = /* GraphQL */ `
  mutation DeleteLender(
    $condition: ModelLenderConditionInput
    $input: DeleteLenderInput!
  ) {
    deleteLender(condition: $condition, input: $input) {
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
export const deleteLoan = /* GraphQL */ `
  mutation DeleteLoan(
    $condition: ModelLoanConditionInput
    $input: DeleteLoanInput!
  ) {
    deleteLoan(condition: $condition, input: $input) {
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
export const deleteLoanRepayment = /* GraphQL */ `
  mutation DeleteLoanRepayment(
    $condition: ModelLoanRepaymentConditionInput
    $input: DeleteLoanRepaymentInput!
  ) {
    deleteLoanRepayment(condition: $condition, input: $input) {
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
export const deleteMembership = /* GraphQL */ `
  mutation DeleteMembership(
    $condition: ModelMembershipConditionInput
    $input: DeleteMembershipInput!
  ) {
    deleteMembership(condition: $condition, input: $input) {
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
export const deletePaymentHistory = /* GraphQL */ `
  mutation DeletePaymentHistory(
    $condition: ModelPaymentHistoryConditionInput
    $input: DeletePaymentHistoryInput!
  ) {
    deletePaymentHistory(condition: $condition, input: $input) {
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
export const deleteProject = /* GraphQL */ `
  mutation DeleteProject(
    $condition: ModelProjectConditionInput
    $input: DeleteProjectInput!
  ) {
    deleteProject(condition: $condition, input: $input) {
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
export const deleteProperty = /* GraphQL */ `
  mutation DeleteProperty(
    $condition: ModelPropertyConditionInput
    $input: DeletePropertyInput!
  ) {
    deleteProperty(condition: $condition, input: $input) {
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
export const deletePropertyLoan = /* GraphQL */ `
  mutation DeletePropertyLoan(
    $condition: ModelPropertyLoanConditionInput
    $input: DeletePropertyLoanInput!
  ) {
    deletePropertyLoan(condition: $condition, input: $input) {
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
export const deletePropertyReport = /* GraphQL */ `
  mutation DeletePropertyReport(
    $condition: ModelPropertyReportConditionInput
    $input: DeletePropertyReportInput!
  ) {
    deletePropertyReport(condition: $condition, input: $input) {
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
export const deleteRentalExpense = /* GraphQL */ `
  mutation DeleteRentalExpense(
    $condition: ModelRentalExpenseConditionInput
    $input: DeleteRentalExpenseInput!
  ) {
    deleteRentalExpense(condition: $condition, input: $input) {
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
export const deleteRentalIncome = /* GraphQL */ `
  mutation DeleteRentalIncome(
    $condition: ModelRentalIncomeConditionInput
    $input: DeleteRentalIncomeInput!
  ) {
    deleteRentalIncome(condition: $condition, input: $input) {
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
export const deleteSale = /* GraphQL */ `
  mutation DeleteSale(
    $condition: ModelSaleConditionInput
    $input: DeleteSaleInput!
  ) {
    deleteSale(condition: $condition, input: $input) {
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
export const deleteSop = /* GraphQL */ `
  mutation DeleteSop(
    $condition: ModelSopConditionInput
    $input: DeleteSopInput!
  ) {
    deleteSop(condition: $condition, input: $input) {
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
export const deleteTodo = /* GraphQL */ `
  mutation DeleteTodo(
    $condition: ModelTodoConditionInput
    $input: DeleteTodoInput!
  ) {
    deleteTodo(condition: $condition, input: $input) {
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
export const deleteTotalMonthlyPayment = /* GraphQL */ `
  mutation DeleteTotalMonthlyPayment(
    $condition: ModelTotalMonthlyPaymentConditionInput
    $input: DeleteTotalMonthlyPaymentInput!
  ) {
    deleteTotalMonthlyPayment(condition: $condition, input: $input) {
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
export const deleteUpfrontCost = /* GraphQL */ `
  mutation DeleteUpfrontCost(
    $condition: ModelUpfrontCostConditionInput
    $input: DeleteUpfrontCostInput!
  ) {
    deleteUpfrontCost(condition: $condition, input: $input) {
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
export const deleteUser = /* GraphQL */ `
  mutation DeleteUser(
    $condition: ModelUserConditionInput
    $input: DeleteUserInput!
  ) {
    deleteUser(condition: $condition, input: $input) {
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
export const updateAccount = /* GraphQL */ `
  mutation UpdateAccount(
    $condition: ModelAccountConditionInput
    $input: UpdateAccountInput!
  ) {
    updateAccount(condition: $condition, input: $input) {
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
export const updateAgency = /* GraphQL */ `
  mutation UpdateAgency(
    $condition: ModelAgencyConditionInput
    $input: UpdateAgencyInput!
  ) {
    updateAgency(condition: $condition, input: $input) {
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
export const updateAgent = /* GraphQL */ `
  mutation UpdateAgent(
    $condition: ModelAgentConditionInput
    $input: UpdateAgentInput!
  ) {
    updateAgent(condition: $condition, input: $input) {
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
export const updateAsset = /* GraphQL */ `
  mutation UpdateAsset(
    $condition: ModelAssetConditionInput
    $input: UpdateAssetInput!
  ) {
    updateAsset(condition: $condition, input: $input) {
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
export const updateAssignment = /* GraphQL */ `
  mutation UpdateAssignment(
    $condition: ModelAssignmentConditionInput
    $input: UpdateAssignmentInput!
  ) {
    updateAssignment(condition: $condition, input: $input) {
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
export const updateBroker = /* GraphQL */ `
  mutation UpdateBroker(
    $condition: ModelBrokerConditionInput
    $input: UpdateBrokerInput!
  ) {
    updateBroker(condition: $condition, input: $input) {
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
export const updateBrokerage = /* GraphQL */ `
  mutation UpdateBrokerage(
    $condition: ModelBrokerageConditionInput
    $input: UpdateBrokerageInput!
  ) {
    updateBrokerage(condition: $condition, input: $input) {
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
export const updateComment = /* GraphQL */ `
  mutation UpdateComment(
    $condition: ModelCommentConditionInput
    $input: UpdateCommentInput!
  ) {
    updateComment(condition: $condition, input: $input) {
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
export const updateCustomer = /* GraphQL */ `
  mutation UpdateCustomer(
    $condition: ModelCustomerConditionInput
    $input: UpdateCustomerInput!
  ) {
    updateCustomer(condition: $condition, input: $input) {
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
export const updateDeveloper = /* GraphQL */ `
  mutation UpdateDeveloper(
    $condition: ModelDeveloperConditionInput
    $input: UpdateDeveloperInput!
  ) {
    updateDeveloper(condition: $condition, input: $input) {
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
export const updateInvestmentPlan = /* GraphQL */ `
  mutation UpdateInvestmentPlan(
    $condition: ModelInvestmentPlanConditionInput
    $input: UpdateInvestmentPlanInput!
  ) {
    updateInvestmentPlan(condition: $condition, input: $input) {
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
export const updateLead = /* GraphQL */ `
  mutation UpdateLead(
    $condition: ModelLeadConditionInput
    $input: UpdateLeadInput!
  ) {
    updateLead(condition: $condition, input: $input) {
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
export const updateLegalEntity = /* GraphQL */ `
  mutation UpdateLegalEntity(
    $condition: ModelLegalEntityConditionInput
    $input: UpdateLegalEntityInput!
  ) {
    updateLegalEntity(condition: $condition, input: $input) {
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
export const updateLender = /* GraphQL */ `
  mutation UpdateLender(
    $condition: ModelLenderConditionInput
    $input: UpdateLenderInput!
  ) {
    updateLender(condition: $condition, input: $input) {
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
export const updateLoan = /* GraphQL */ `
  mutation UpdateLoan(
    $condition: ModelLoanConditionInput
    $input: UpdateLoanInput!
  ) {
    updateLoan(condition: $condition, input: $input) {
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
export const updateLoanRepayment = /* GraphQL */ `
  mutation UpdateLoanRepayment(
    $condition: ModelLoanRepaymentConditionInput
    $input: UpdateLoanRepaymentInput!
  ) {
    updateLoanRepayment(condition: $condition, input: $input) {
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
export const updateMembership = /* GraphQL */ `
  mutation UpdateMembership(
    $condition: ModelMembershipConditionInput
    $input: UpdateMembershipInput!
  ) {
    updateMembership(condition: $condition, input: $input) {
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
export const updatePaymentHistory = /* GraphQL */ `
  mutation UpdatePaymentHistory(
    $condition: ModelPaymentHistoryConditionInput
    $input: UpdatePaymentHistoryInput!
  ) {
    updatePaymentHistory(condition: $condition, input: $input) {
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
export const updateProject = /* GraphQL */ `
  mutation UpdateProject(
    $condition: ModelProjectConditionInput
    $input: UpdateProjectInput!
  ) {
    updateProject(condition: $condition, input: $input) {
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
export const updateProperty = /* GraphQL */ `
  mutation UpdateProperty(
    $condition: ModelPropertyConditionInput
    $input: UpdatePropertyInput!
  ) {
    updateProperty(condition: $condition, input: $input) {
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
export const updatePropertyLoan = /* GraphQL */ `
  mutation UpdatePropertyLoan(
    $condition: ModelPropertyLoanConditionInput
    $input: UpdatePropertyLoanInput!
  ) {
    updatePropertyLoan(condition: $condition, input: $input) {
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
export const updatePropertyReport = /* GraphQL */ `
  mutation UpdatePropertyReport(
    $condition: ModelPropertyReportConditionInput
    $input: UpdatePropertyReportInput!
  ) {
    updatePropertyReport(condition: $condition, input: $input) {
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
export const updateRentalExpense = /* GraphQL */ `
  mutation UpdateRentalExpense(
    $condition: ModelRentalExpenseConditionInput
    $input: UpdateRentalExpenseInput!
  ) {
    updateRentalExpense(condition: $condition, input: $input) {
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
export const updateRentalIncome = /* GraphQL */ `
  mutation UpdateRentalIncome(
    $condition: ModelRentalIncomeConditionInput
    $input: UpdateRentalIncomeInput!
  ) {
    updateRentalIncome(condition: $condition, input: $input) {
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
export const updateSale = /* GraphQL */ `
  mutation UpdateSale(
    $condition: ModelSaleConditionInput
    $input: UpdateSaleInput!
  ) {
    updateSale(condition: $condition, input: $input) {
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
export const updateSop = /* GraphQL */ `
  mutation UpdateSop(
    $condition: ModelSopConditionInput
    $input: UpdateSopInput!
  ) {
    updateSop(condition: $condition, input: $input) {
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
export const updateTodo = /* GraphQL */ `
  mutation UpdateTodo(
    $condition: ModelTodoConditionInput
    $input: UpdateTodoInput!
  ) {
    updateTodo(condition: $condition, input: $input) {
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
export const updateTotalMonthlyPayment = /* GraphQL */ `
  mutation UpdateTotalMonthlyPayment(
    $condition: ModelTotalMonthlyPaymentConditionInput
    $input: UpdateTotalMonthlyPaymentInput!
  ) {
    updateTotalMonthlyPayment(condition: $condition, input: $input) {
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
export const updateUpfrontCost = /* GraphQL */ `
  mutation UpdateUpfrontCost(
    $condition: ModelUpfrontCostConditionInput
    $input: UpdateUpfrontCostInput!
  ) {
    updateUpfrontCost(condition: $condition, input: $input) {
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
export const updateUser = /* GraphQL */ `
  mutation UpdateUser(
    $condition: ModelUserConditionInput
    $input: UpdateUserInput!
  ) {
    updateUser(condition: $condition, input: $input) {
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
