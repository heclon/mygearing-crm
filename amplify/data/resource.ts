import { type ClientSchema, a, defineData } from "@aws-amplify/backend";

const schema = a.schema({
  Todo: a
    .model({
      name: a.string(),
      content: a.string(),
      account: a.string(),
      user: a.string(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Agency: a
    .model({
      agencyId: a.id().required(),
      accountId: a.id(),
      account: a.belongsTo("Account", "accountId"),
      name: a.string().required(),
      email: a.string().required(),
      abn: a.string().required(),
      phone: a.string().required(),
      logo: a.string(),
      address: a.string(),
      isBranch: a.boolean(),
      parentAgencyId: a.id(),
      agents: a.hasMany("Agent", "agencyId"),
    })
    .identifier(["agencyId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Agent: a
    .model({
      agentId: a.id().required(),
      fullName: a.string().required(),
      phone: a.string(),
      mobile: a.string(),
      email: a.string().required(),
      photo: a.string(),
      sales: a.hasMany("Sale", "agentId"),
      assignments: a.hasMany("Assignment", "agentId"),
      leads: a.hasMany("Lead", "agentId"),
      agencyId: a.id(),
      agency: a.belongsTo("Agency", "agencyId"),
    })
    .identifier(["agentId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Sale: a
    .model({
      saleId: a.id().required(),
      notes: a.string(),
      soldOnDate: a.date(),
      saleValue: a.float(),
      agentId: a.id(),
      agent: a.belongsTo("Agent", "agentId"),
      propertyId: a.id(),
      property: a.belongsTo("Property", "propertyId"),
    })
    .identifier(["saleId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Developer: a
    .model({
      developerId: a.id().required(),
      account: a.string(),
      name: a.string(),
      phone: a.string(),
      email: a.string(),
      projects: a.hasMany("Project", "developerId"),
    })
    .identifier(["developerId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Project: a
    .model({
      projectId: a.id().required(),
      name: a.string().required(),
      address: a.string().required(),
      developerId: a.id(),
      developers: a.belongsTo("Developer", "developerId"),
      assignments: a.hasMany("Assignment", "projectId"),
      properties: a.hasMany("Property", "projectId"),
    })
    .identifier(["projectId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Assignment: a
    .model({
      assignmentId: a.id().required(),
      projectId: a.id(),
      project: a.belongsTo("Project", "projectId"),
      agentId: a.id(),
      agent: a.belongsTo("Agent", "agentId"),
    })
    .identifier(["assignmentId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Lender: a
    .model({
      lenderId: a.id().required(),
      account: a.string(),
      name: a.string().required(),
      abn: a.string(),
      email: a.string().required(),
      phone: a.string(),
      address: a.string(),
      loans: a.hasMany("Loan", "lenderId"),
    })
    .identifier(["lenderId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Customer: a
    .model({
      customerId: a.id().required(),
      accountId: a.id(),
      account: a.belongsTo("Account", "accountId"),
      fullName: a.string().required(),
      abn: a.string(),
      phone: a.string(),
      mobile: a.string().required(),
      email: a.string().required(),
      legalEntityId: a.id(),
      legalEntity: a.belongsTo("LegalEntity", "legalEntityId"),
      investmentPlan: a.hasOne("InvestmentPlan", "customerId"),
    })
    .identifier(["customerId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  InvestmentPlan: a
    .model({
      investmentPlanId: a.id().required(),
      customerId: a.id(),
      customer: a.belongsTo("Customer", "customerId"),
      legalEntityId: a.id(),
      legalEntity: a.belongsTo("LegalEntity", "legalEntityId"),
      notes: a.string(),
      sops: a.hasMany("Sop", "investmentPlanId"),
      comments: a.hasMany("Comment", "investmentPlanId"),
      propertyId: a.id(),
      properties: a.belongsTo("Property", "propertyId"),
      assets: a.hasMany("Asset", "investmentPlanId"),
    })
    .identifier(["investmentPlanId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Comment: a
    .model({
      commentId: a.id().required(),
      post: a.string(),
      content: a.string().required(),
      investmentPlanId: a.id(),
      investmentPlan: a.belongsTo("InvestmentPlan", "investmentPlanId"),
    })
    .identifier(["commentId"])
    .authorization((allow) => [
      allow.groups(["AGENTS"]).to(["create", "read", "update"]),
      allow.groups(["MANAGERS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),
  Sop: a
    .model({
      sopId: a.id().required(),
      name: a.string().required(),
      abn: a.string().required(),
      status: a.string().required(),
      type: a.string().required(),
      investmentPlanId: a.id(),
      investmentPlan: a.belongsTo("InvestmentPlan", "investmentPlanId"),
    })
    .identifier(["sopId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Lead: a
    .model({
      leadId: a.id().required(),
      notes: a.string(),
      agentId: a.id(),
      agent: a.belongsTo("Agent", "agentId"),
      propertyId: a.id(),
      property: a.belongsTo("Property", "propertyId"),
      createdDate: a.date().required(),
    })
    .identifier(["leadId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  LegalEntity: a
    .model({
      legalEntityId: a.id().required(),
      name: a.string().required(),
      abn: a.string().required(),
      status: a.string().required(),
      type: a.string().required(),
      phone: a.string(),
      mobile: a.string(),
      email: a.string(),
      customers: a.hasMany("Customer", "legalEntityId"),
      accountId: a.id().required(),
      account: a.belongsTo("Account", "accountId"),
      investmentPlans: a.hasMany("InvestmentPlan", "legalEntityId"),
    })
    .identifier(["legalEntityId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Property: a
    .model({
      propertyId: a.id().required(),
      type: a.enum(["House", "Apartment", "Commercial"]),
      address: a.string().required(),
      bedrooms: a.integer(),
      bathrooms: a.integer(),
      parking: a.integer(),
      garage: a.integer(),
      balcony: a.boolean(),
      airCon: a.boolean(),
      openLiving: a.boolean(),
      value: a.float(),
      sizeSquareMeters: a.integer(),
      investmentPlan: a.hasMany("InvestmentPlan", "propertyId"),
      projectId: a.id(),
      project: a.belongsTo("Project", "projectId"),
      sale: a.hasMany("Sale", "propertyId"),
      leads: a.hasMany("Lead", "propertyId"),
      propertyLoans: a.hasMany("PropertyLoan", "propertyId"),
      propertyReports: a.hasMany("PropertyReport", "propertyId"),
    })
    .identifier(["propertyId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Asset: a
    .model({
      assetId: a.id().required(),
      type: a.string().required(),
      description: a.string(),
      value: a.float().required(),
      notes: a.string(),
      investmentPlanId: a.id(),
      investmentPlan: a.belongsTo("InvestmentPlan", "investmentPlanId"),
      percentageYearlyAppreciation: a.float(),
    })
    .identifier(["assetId"])
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Brokerage: a
    .model({
      brokerageId: a.id(),
      account: a.string(),
      name: a.string().required(),
      abn: a.string(),
      phone: a.string(),
      mobile: a.string(),
      email: a.string(),
      brokers: a.hasMany("Broker", "brokerageId"),
    })
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Broker: a
    .model({
      brokerId: a.id(),
      name: a.string().required(),
      abn: a.string(),
      phone: a.string(),
      mobile: a.string(),
      email: a.string(),
      brokerageId: a.id(),
      brokerage: a.belongsTo("Brokerage", "brokerageId"),
    })
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  PropertyLoan: a
    .model({
      propertyLoanId: a.id().required(),
      propertyId: a.id(),
      property: a.belongsTo("Property", "propertyId"),
      loanId: a.id(),
      loan: a.belongsTo("Loan", "loanId"),
    })
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Loan: a
    .model({
      loanId: a.id().required(),
      value: a.float().required(),
      floatingInterestRate: a.float(),
      fixedInterestRate: a.float(),
      monthlyPayment: a.float().required(),
      years: a.float().required(),
      lmi: a.float(),
      type: a.string(),
      fixedInterestRateExpiration: a.date(),
      cashInjection: a.float(),
      lenderId: a.id(),
      lender: a.belongsTo("Lender", "lenderId"),
      propertyLoans: a.hasMany("PropertyLoan", "loanId"),
      loanRepayments: a.hasMany("LoanRepayment", "loanId"),
    })
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  LoanRepayment: a
    .model({
      loanRepaymentId: a.id().required(),
      interestOnly: a.float().required(),
      principalPlusInterest: a.float().required(),
      monthlyPayment: a.float().required(),
      interest: a.float().required(),
      loanId: a.id(),
      loan: a.belongsTo("Loan", "loanId"),
    })
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  PropertyReport: a
    .model({
      propertyReportId: a.id().required(),
      propertyId: a.id(),
      property: a.belongsTo("Property", "propertyId"),
      rentalIncomes: a.hasMany("RentalIncome", "propertyReportId"),
      rentalExpenses: a.hasMany("RentalExpense", "propertyReportId"),
      totalMonthlyPayments: a.hasMany(
        "TotalMonthlyPayment",
        "propertyReportId",
      ),
      upfrontCosts: a.hasMany("UpfrontCost", "propertyReportId"),
    })
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  RentalIncome: a
    .model({
      rentalIncomeId: a.id().required(),
      grossIncome: a.float(),
      netIncome: a.float(),
      fee: a.float(),
      propertyReportId: a.id(),
      propertyReport: a.belongsTo("PropertyReport", "propertyReportId"),
    })
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  RentalExpense: a
    .model({
      rentalExpenseId: a.id().required(),
      expense: a.string(),
      amount: a.float(),
      frequency: a.string(),
      propertyReportId: a.id(),
      propertyReport: a.belongsTo("PropertyReport", "propertyReportId"),
    })
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  TotalMonthlyPayment: a
    .model({
      totalMonthlyPaymentId: a.id().required(),
      interest: a.float(),
      principal: a.float(),
      total: a.float(),
      propertyReportId: a.id(),
      propertyReport: a.belongsTo("PropertyReport", "propertyReportId"),
    })
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  UpfrontCost: a
    .model({
      upfrontCostId: a.id().required(),
      deposit: a.float(),
      stampDuty: a.float(),
      conveyancing: a.float(),
      engagementFee: a.float(),
      strataReport: a.float(),
      petsAndBuildingReport: a.float(),
      adjustment: a.string(),
      propertyReportId: a.id(),
      propertyReport: a.belongsTo("PropertyReport", "propertyReportId"),
    })
    .authorization((allow) => [
      allow.groups(["MANAGERS", "AGENTS"]).to(["read", "create", "update"]),
      allow.groups(["ADMINS"]),
    ]),

  Account: a
    .model({
      accountId: a.id().required(),
      abn: a.string(),
      name: a.string().required(),
      email: a.string().required(),
      phone: a.string(),
      mobile: a.string(),
      remainingCredits: a.integer(),
      membershipId: a.id(),
      membership: a.belongsTo("Membership", "membershipId"),
      users: a.hasMany("User", "accountId"),
      customers: a.hasMany("Customer", "accountId"),
      legalEntities: a.hasMany("LegalEntity", "accountId"),
      agencies: a.hasMany("Agency", "accountId"),
      paymentHistory: a.hasMany("PaymentHistory", "accountId"),
    })
    .authorization((allow) => [allow.groups(["ADMINS"])]),

  User: a
    .model({
      userId: a.id().required(),
      name: a.string().required(),
      lastName: a.string().required(),
      email: a.string().required(),
      mobile: a.string(),
      profilePicture: a.string(),
      role: a.enum(["ADMINS", "MANAGERS", "AGENTS", "CUSTOMERS"]),
      accountId: a.id(),
      account: a.belongsTo("Account", "accountId"),
    })
    .identifier(["userId"])
    .authorization((allow) => [allow.groups(["ADMINS"])]),

  PaymentHistory: a
    .model({
      paymentHistoryId: a.id().required(),
      date: a.date().required(),
      amount: a.float().required(),
      paid: a.boolean().required(),
      accountId: a.id().required(),
      account: a.belongsTo("Account", "accountId"),
    })
    .authorization((allow) => [allow.groups(["ADMINS"])]),

  Membership: a
    .model({
      membershipId: a.id().required(),
      name: a.enum(["PRO", "TEAM", "BUSINESS"]),
      priceAUD: a.float().required(),
      accounts: a.hasMany("Account", "membershipId"),
      credits: a.integer(),
    })
    .authorization((allow) => [allow.groups(["ADMINS"])]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: "userPool",
    apiKeyAuthorizationMode: {
      expiresInDays: 365,
    },
  },
});
