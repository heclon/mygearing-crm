import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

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

  Blog: a
    .model({
      name: a.string().required(),
      htmlContent: a.string(),
      account: a.string(),
      owner: a.string(),
      posts: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Post: a
    .model({
      title: a.string().required(),
      htmlContent: a.string(),
      image: a.string(),
      location: a.string(),
      blog: a.string(),
      comments: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Comment: a
    .model({
      post: a.string(),
      postedBy: a.string(),
      content: a.string().required(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Agency: a
    .model({
      account: a.string(),
      name: a.string().required(),
      phone: a.string(),
      email: a.string().required(),
      abn: a.string(),
      logo: a.string(),
      address: a.string(),
      isBranch: a.boolean(),
      agencyID: a.string(),
      agents: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Agent: a
    .model({
      fullName: a.string().required(),
      phone: a.string(),
      mobile: a.string(),
      email: a.string().required(),
      assignments: a.json(),
      agency: a.string(),
      photo: a.string(),
      sales: a.json(),
      leads: a.json(),
      leases: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Sale: a
    .model({
      notes: a.string(),
      soldOnDate: a.date(),
      saleValue: a.float(),
      agent: a.string(),
      property: a.string().required(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Developer: a
    .model({
      account: a.string(),
      name: a.string(),
      phone: a.string(),
      email: a.string(),
      projects: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Project: a
    .model({
      name: a.string().required(),
      address: a.string().required(),
      developer: a.string().required(),
      assignments: a.json(),
      properties: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Assignment: a
    .model({
      project: a.string().required(),
      agent: a.string().required(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Lender: a
    .model({
      account: a.string(),
      name: a.string().required(),
      abn: a.string().required(),
      phone: a.string(),
      email: a.string(),
      address: a.string(),
      loans: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Person: a
    .model({
      account: a.string(),
      fullName: a.string(),
      abn: a.string(),
      phone: a.string(),
      mobile: a.string(),
      email: a.string().required(),
      legalEntity: a.string(),
      investmentPlan: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  InvestmentPlan: a
    .model({
      person: a.string(),
      legalEntity: a.string(),
      notes: a.string(),
      sops: a.json(),
      properties: a.json(),
      assets: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Sop: a
    .model({
      name: a.string().required(),
      abn: a.string().required(),
      status: a.string().required(),
      type: a.string().required(),
      investmentPlan: a.string().required(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Lead: a
    .model({
      notes: a.string(),
      agent: a.string().required(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  LegalEntity: a
    .model({
      account: a.string(),
      name: a.string().required(),
      abn: a.string().required(),
      status: a.string().required(),
      type: a.string().required(),
      phone: a.string(),
      mobile: a.string(),
      email: a.string(),
      people: a.json(),
      investmentPlans: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Lease: a
    .model({
      notes: a.string(),
      agent: a.string(),
      documentURL: a.string(),
      property: a.string(),
      lengthInMonths: a.string().required(),
      monthlyRent: a.float().required(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Property: a
    .model({
      type: a.string().required(),
      address: a.string().required(),
      bedrooms: a.integer(),
      bathrooms: a.integer(),
      garage: a.integer(),
      balcony: a.boolean(),
      airCon: a.boolean(),
      openLiving: a.boolean(),
      investmentPlan: a.string(),
      project: a.string(),
      lease: a.json(),
      sale: a.json(),
      propertyLoanInfo: a.json(),
      propertyReports: a.json(),
      value: a.float(),
      sizeSquareMeters: a.integer(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Asset: a
    .model({
      type: a.string().required(),
      description: a.string(),
      value: a.float().required(),
      notes: a.string(),
      investmentPlan: a.string(),
      percentageYearlyAppreciation: a.float(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Brokerage: a
    .model({
      account: a.string(),
      name: a.string().required(),
      abn: a.string(),
      phone: a.string(),
      mobile: a.string(),
      email: a.string(),
      brokers: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Broker: a
    .model({
      name: a.string().required(),
      abn: a.string(),
      phone: a.string(),
      mobile: a.string(),
      email: a.string(),
      brokerage: a.string().required(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Loan: a
    .model({
      value: a.float().required(),
      floatingInterestRate: a.float(),
      fixedInterestRate: a.float(),
      monthlyRepayment: a.float().required(),
      years: a.float().required(),
      lmi: a.float(),
      type: a.string(),
      lender: a.string(),
      fixedInterestRateExpiration: a.date(),
      cashInjection: a.float(),
      loanRepayments: a.json(),
      propertyLoanInfo: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  LoanRepayment: a
    .model({
      interestOnly: a.float().required(),
      principalPlusInterest: a.float().required(),
      monthlyRepayment: a.float().required(),
      loan: a.string().required(),
      interest: a.float().required(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  PropertyLoanInfo: a
    .model({
      property: a.string(),
      loan: a.string(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  PropertyReport: a
    .model({
      property: a.string().required(),
      rentalIncomes: a.json(),
      rentalExpenses: a.json(),
      totalMonthlyRepayments: a.json(),
      upfrontCosts: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  Account: a
    .model({
      abn: a.string().required(),
      name: a.string().required(),
      email: a.string(),
      phone: a.string(),
      mobile: a.string(),
      membershipPlan: a.string().required(),
      users: a.json(),
      lenders: a.json(),
      brokerages: a.json(),
      persons: a.json(),
      legalEntities: a.json(),
      developers: a.json(),
      agencies: a.json(),
      todos: a.json(),
      blogs: a.json(),
      paymentHistory: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  User: a
    .model({
      name: a.string().required(),
      lastName: a.string().required(),
      email: a.string().required(),
      mobile: a.string(),
      userProfile: a.string(),
      account: a.string().required(),
      userAccess: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  PaymentHistory: a
    .model({
      date: a.date().required(),
      amount: a.float().required(),
      paid: a.boolean().required(),
      account: a.string().required(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  MembershipPlan: a
    .model({
      planName: a.string().required(),
      paymentFrequency: a.string().required(),
      priceAUD: a.float().required(),
      accounts: a.json(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),

  StaffUserAccess: a
    .model({
      user: a.string().required(),
      tableName: a.string().required(),
      hasAccess: a.boolean().required(),
    })
    .authorization((allow: { publicApiKey: () => any }) => [
      allow.publicApiKey(),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
});
