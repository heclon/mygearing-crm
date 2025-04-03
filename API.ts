/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.

export type Account = {
  __typename: "Account",
  abn?: string | null,
  accountId: string,
  accountType?: AccountAccountType | null,
  agencies?: ModelAgencyConnection | null,
  createdAt: string,
  customers?: ModelCustomerConnection | null,
  email: string,
  legalEntities?: ModelLegalEntityConnection | null,
  membership?: Membership | null,
  membershipId?: string | null,
  mobile?: string | null,
  name: string,
  paymentHistory?: ModelPaymentHistoryConnection | null,
  phone?: string | null,
  remainingCredits?: number | null,
  updatedAt: string,
  users?: ModelUserConnection | null,
};

export enum AccountAccountType {
  COMPANY = "COMPANY",
  INDIVIDUAL = "INDIVIDUAL",
  SMSF = "SMSF",
  TRUST = "TRUST",
}


export type ModelAgencyConnection = {
  __typename: "ModelAgencyConnection",
  items:  Array<Agency | null >,
  nextToken?: string | null,
};

export type Agency = {
  __typename: "Agency",
  abn: string,
  account?: Account | null,
  accountId?: string | null,
  accountType?: AgencyAccountType | null,
  address?: string | null,
  agencyId: string,
  agents?: ModelAgentConnection | null,
  createdAt: string,
  email: string,
  isBranch?: boolean | null,
  logo?: string | null,
  name: string,
  owner?: string | null,
  parentAgencyId?: string | null,
  phone: string,
  updatedAt: string,
};

export enum AgencyAccountType {
  COMPANY = "COMPANY",
  INDIVIDUAL = "INDIVIDUAL",
  SMSF = "SMSF",
  TRUST = "TRUST",
}


export type ModelAgentConnection = {
  __typename: "ModelAgentConnection",
  items:  Array<Agent | null >,
  nextToken?: string | null,
};

export type Agent = {
  __typename: "Agent",
  agency?: Agency | null,
  agencyId?: string | null,
  agentId: string,
  assignments?: ModelAssignmentConnection | null,
  createdAt: string,
  email: string,
  fullName: string,
  leads?: ModelLeadConnection | null,
  mobile?: string | null,
  phone?: string | null,
  photo?: string | null,
  sales?: ModelSaleConnection | null,
  updatedAt: string,
};

export type ModelAssignmentConnection = {
  __typename: "ModelAssignmentConnection",
  items:  Array<Assignment | null >,
  nextToken?: string | null,
};

export type Assignment = {
  __typename: "Assignment",
  agent?: Agent | null,
  agentId?: string | null,
  assignmentId: string,
  createdAt: string,
  project?: Project | null,
  projectId?: string | null,
  updatedAt: string,
};

export type Project = {
  __typename: "Project",
  address: string,
  assignments?: ModelAssignmentConnection | null,
  createdAt: string,
  developerId?: string | null,
  developers?: Developer | null,
  name: string,
  projectId: string,
  properties?: ModelPropertyConnection | null,
  units?: number | null,
  updatedAt: string,
};

export type Developer = {
  __typename: "Developer",
  accountId?: string | null,
  createdAt: string,
  developerId: string,
  email?: string | null,
  name?: string | null,
  phone?: string | null,
  projects?: ModelProjectConnection | null,
  updatedAt: string,
  website?: string | null,
};

export type ModelProjectConnection = {
  __typename: "ModelProjectConnection",
  items:  Array<Project | null >,
  nextToken?: string | null,
};

export type ModelPropertyConnection = {
  __typename: "ModelPropertyConnection",
  items:  Array<Property | null >,
  nextToken?: string | null,
};

export type Property = {
  __typename: "Property",
  address: string,
  airCon?: boolean | null,
  balcony?: boolean | null,
  bathrooms?: number | null,
  bedrooms?: number | null,
  createdAt: string,
  garage?: number | null,
  garden?: boolean | null,
  investmentPlan?: ModelInvestmentPlanConnection | null,
  leads?: ModelLeadConnection | null,
  openLiving?: boolean | null,
  parking?: number | null,
  project?: Project | null,
  projectId?: string | null,
  propertyId: string,
  propertyLoans?: ModelPropertyLoanConnection | null,
  propertyReports?: ModelPropertyReportConnection | null,
  sale?: ModelSaleConnection | null,
  sizeSquareMeters?: number | null,
  type?: PropertyType | null,
  updatedAt: string,
  value?: number | null,
};

export type ModelInvestmentPlanConnection = {
  __typename: "ModelInvestmentPlanConnection",
  items:  Array<InvestmentPlan | null >,
  nextToken?: string | null,
};

export type InvestmentPlan = {
  __typename: "InvestmentPlan",
  assets?: ModelAssetConnection | null,
  comments?: ModelCommentConnection | null,
  createdAt: string,
  customer?: Customer | null,
  customerId?: string | null,
  investmentPlanId: string,
  legalEntity?: LegalEntity | null,
  legalEntityId?: string | null,
  notes?: string | null,
  properties?: Property | null,
  propertyId?: string | null,
  sops?: ModelSopConnection | null,
  updatedAt: string,
};

export type ModelAssetConnection = {
  __typename: "ModelAssetConnection",
  items:  Array<Asset | null >,
  nextToken?: string | null,
};

export type Asset = {
  __typename: "Asset",
  assetId: string,
  createdAt: string,
  description?: string | null,
  investmentPlan?: InvestmentPlan | null,
  investmentPlanId?: string | null,
  notes?: string | null,
  percentageYearlyAppreciation?: number | null,
  type: string,
  updatedAt: string,
  value: number,
};

export type ModelCommentConnection = {
  __typename: "ModelCommentConnection",
  items:  Array<Comment | null >,
  nextToken?: string | null,
};

export type Comment = {
  __typename: "Comment",
  commentId: string,
  content: string,
  createdAt: string,
  investmentPlan?: InvestmentPlan | null,
  investmentPlanId?: string | null,
  post?: string | null,
  updatedAt: string,
};

export type Customer = {
  __typename: "Customer",
  abn?: string | null,
  account?: Account | null,
  accountId?: string | null,
  createdAt: string,
  customerId: string,
  email: string,
  fullName: string,
  investmentPlan?: InvestmentPlan | null,
  legalEntity?: LegalEntity | null,
  legalEntityId?: string | null,
  mobile: string,
  phone?: string | null,
  updatedAt: string,
};

export type LegalEntity = {
  __typename: "LegalEntity",
  abn: string,
  account?: Account | null,
  accountId: string,
  createdAt: string,
  customers?: ModelCustomerConnection | null,
  email?: string | null,
  investmentPlans?: ModelInvestmentPlanConnection | null,
  legalEntityId: string,
  mobile?: string | null,
  name: string,
  phone?: string | null,
  status: string,
  type: string,
  updatedAt: string,
};

export type ModelCustomerConnection = {
  __typename: "ModelCustomerConnection",
  items:  Array<Customer | null >,
  nextToken?: string | null,
};

export type ModelSopConnection = {
  __typename: "ModelSopConnection",
  items:  Array<Sop | null >,
  nextToken?: string | null,
};

export type Sop = {
  __typename: "Sop",
  abn: string,
  createdAt: string,
  investmentPlan?: InvestmentPlan | null,
  investmentPlanId?: string | null,
  name: string,
  sopId: string,
  status: string,
  type: string,
  updatedAt: string,
};

export type ModelLeadConnection = {
  __typename: "ModelLeadConnection",
  items:  Array<Lead | null >,
  nextToken?: string | null,
};

export type Lead = {
  __typename: "Lead",
  agent?: Agent | null,
  agentId?: string | null,
  createdAt: string,
  createdDate: string,
  leadId: string,
  notes?: string | null,
  property?: Property | null,
  propertyId?: string | null,
  updatedAt: string,
};

export type ModelPropertyLoanConnection = {
  __typename: "ModelPropertyLoanConnection",
  items:  Array<PropertyLoan | null >,
  nextToken?: string | null,
};

export type PropertyLoan = {
  __typename: "PropertyLoan",
  createdAt: string,
  loan?: Loan | null,
  loanId?: string | null,
  property?: Property | null,
  propertyId?: string | null,
  propertyLoanId: string,
  updatedAt: string,
};

export type Loan = {
  __typename: "Loan",
  cashInjection?: number | null,
  createdAt: string,
  fixedInterestRate?: number | null,
  fixedInterestRateExpiration?: string | null,
  floatingInterestRate?: number | null,
  lender?: Lender | null,
  lenderId?: string | null,
  lmi?: number | null,
  loanId: string,
  loanRepayments?: ModelLoanRepaymentConnection | null,
  monthlyPayment: number,
  propertyLoans?: ModelPropertyLoanConnection | null,
  type?: string | null,
  updatedAt: string,
  value: number,
  years: number,
};

export type Lender = {
  __typename: "Lender",
  abn?: string | null,
  account?: string | null,
  address?: string | null,
  createdAt: string,
  email: string,
  lenderId: string,
  loans?: ModelLoanConnection | null,
  name: string,
  phone?: string | null,
  updatedAt: string,
};

export type ModelLoanConnection = {
  __typename: "ModelLoanConnection",
  items:  Array<Loan | null >,
  nextToken?: string | null,
};

export type ModelLoanRepaymentConnection = {
  __typename: "ModelLoanRepaymentConnection",
  items:  Array<LoanRepayment | null >,
  nextToken?: string | null,
};

export type LoanRepayment = {
  __typename: "LoanRepayment",
  createdAt: string,
  interest: number,
  interestOnly: number,
  loan?: Loan | null,
  loanId?: string | null,
  loanRepaymentId: string,
  monthlyPayment: number,
  principalPlusInterest: number,
  updatedAt: string,
};

export type ModelPropertyReportConnection = {
  __typename: "ModelPropertyReportConnection",
  items:  Array<PropertyReport | null >,
  nextToken?: string | null,
};

export type PropertyReport = {
  __typename: "PropertyReport",
  createdAt: string,
  property?: Property | null,
  propertyId?: string | null,
  propertyReportId: string,
  rentalExpenses?: ModelRentalExpenseConnection | null,
  rentalIncomes?: ModelRentalIncomeConnection | null,
  totalMonthlyPayments?: ModelTotalMonthlyPaymentConnection | null,
  updatedAt: string,
  upfrontCosts?: ModelUpfrontCostConnection | null,
};

export type ModelRentalExpenseConnection = {
  __typename: "ModelRentalExpenseConnection",
  items:  Array<RentalExpense | null >,
  nextToken?: string | null,
};

export type RentalExpense = {
  __typename: "RentalExpense",
  amount?: number | null,
  createdAt: string,
  expense?: string | null,
  frequency?: string | null,
  propertyReport?: PropertyReport | null,
  propertyReportId?: string | null,
  rentalExpenseId: string,
  updatedAt: string,
};

export type ModelRentalIncomeConnection = {
  __typename: "ModelRentalIncomeConnection",
  items:  Array<RentalIncome | null >,
  nextToken?: string | null,
};

export type RentalIncome = {
  __typename: "RentalIncome",
  createdAt: string,
  fee?: number | null,
  grossIncome?: number | null,
  netIncome?: number | null,
  propertyReport?: PropertyReport | null,
  propertyReportId?: string | null,
  rentalIncomeId: string,
  updatedAt: string,
};

export type ModelTotalMonthlyPaymentConnection = {
  __typename: "ModelTotalMonthlyPaymentConnection",
  items:  Array<TotalMonthlyPayment | null >,
  nextToken?: string | null,
};

export type TotalMonthlyPayment = {
  __typename: "TotalMonthlyPayment",
  createdAt: string,
  interest?: number | null,
  principal?: number | null,
  propertyReport?: PropertyReport | null,
  propertyReportId?: string | null,
  total?: number | null,
  totalMonthlyPaymentId: string,
  updatedAt: string,
};

export type ModelUpfrontCostConnection = {
  __typename: "ModelUpfrontCostConnection",
  items:  Array<UpfrontCost | null >,
  nextToken?: string | null,
};

export type UpfrontCost = {
  __typename: "UpfrontCost",
  adjustment?: string | null,
  conveyancing?: number | null,
  createdAt: string,
  deposit?: number | null,
  engagementFee?: number | null,
  petsAndBuildingReport?: number | null,
  propertyReport?: PropertyReport | null,
  propertyReportId?: string | null,
  stampDuty?: number | null,
  strataReport?: number | null,
  updatedAt: string,
  upfrontCostId: string,
};

export type ModelSaleConnection = {
  __typename: "ModelSaleConnection",
  items:  Array<Sale | null >,
  nextToken?: string | null,
};

export type Sale = {
  __typename: "Sale",
  agent?: Agent | null,
  agentId?: string | null,
  createdAt: string,
  notes?: string | null,
  property?: Property | null,
  propertyId?: string | null,
  saleId: string,
  saleValue?: number | null,
  soldOnDate?: string | null,
  updatedAt: string,
};

export enum PropertyType {
  Apartment = "Apartment",
  Commercial = "Commercial",
  House = "House",
}


export type ModelLegalEntityConnection = {
  __typename: "ModelLegalEntityConnection",
  items:  Array<LegalEntity | null >,
  nextToken?: string | null,
};

export type Membership = {
  __typename: "Membership",
  accounts?: ModelAccountConnection | null,
  createdAt: string,
  credits?: number | null,
  membershipId: string,
  name?: MembershipName | null,
  priceAUD: number,
  updatedAt: string,
};

export type ModelAccountConnection = {
  __typename: "ModelAccountConnection",
  items:  Array<Account | null >,
  nextToken?: string | null,
};

export enum MembershipName {
  AGENCY = "AGENCY",
  BUSINESS = "BUSINESS",
  INVESTOR = "INVESTOR",
}


export type ModelPaymentHistoryConnection = {
  __typename: "ModelPaymentHistoryConnection",
  items:  Array<PaymentHistory | null >,
  nextToken?: string | null,
};

export type PaymentHistory = {
  __typename: "PaymentHistory",
  account?: Account | null,
  accountId: string,
  amount: number,
  createdAt: string,
  date: string,
  paid: boolean,
  paymentHistoryId: string,
  updatedAt: string,
};

export type ModelUserConnection = {
  __typename: "ModelUserConnection",
  items:  Array<User | null >,
  nextToken?: string | null,
};

export type User = {
  __typename: "User",
  account?: Account | null,
  accountId?: string | null,
  createdAt: string,
  email: string,
  lastName: string,
  mobile?: string | null,
  name: string,
  profilePicture?: string | null,
  role?: UserRole | null,
  updatedAt: string,
  userId: string,
};

export enum UserRole {
  ADMINISTRATORS = "ADMINISTRATORS",
  AGENTS = "AGENTS",
  CUSTOMERS = "CUSTOMERS",
  MANAGERS = "MANAGERS",
}


export type Broker = {
  __typename: "Broker",
  abn?: string | null,
  brokerId: string,
  brokerage?: Brokerage | null,
  brokerageId?: string | null,
  createdAt: string,
  email?: string | null,
  mobile?: string | null,
  name: string,
  phone?: string | null,
  updatedAt: string,
};

export type Brokerage = {
  __typename: "Brokerage",
  abn?: string | null,
  account?: string | null,
  brokerageId: string,
  brokers?: ModelBrokerConnection | null,
  createdAt: string,
  email?: string | null,
  mobile?: string | null,
  name: string,
  phone?: string | null,
  updatedAt: string,
};

export type ModelBrokerConnection = {
  __typename: "ModelBrokerConnection",
  items:  Array<Broker | null >,
  nextToken?: string | null,
};

export type Todo = {
  __typename: "Todo",
  account?: string | null,
  content?: string | null,
  createdAt: string,
  id: string,
  name?: string | null,
  owner?: string | null,
  updatedAt: string,
  user?: string | null,
};

export type ModelAccountFilterInput = {
  abn?: ModelStringInput | null,
  accountId?: ModelIDInput | null,
  accountType?: ModelAccountAccountTypeInput | null,
  and?: Array< ModelAccountFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  id?: ModelIDInput | null,
  membershipId?: ModelIDInput | null,
  mobile?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelAccountFilterInput | null,
  or?: Array< ModelAccountFilterInput | null > | null,
  phone?: ModelStringInput | null,
  remainingCredits?: ModelIntInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelStringInput = {
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  size?: ModelSizeInput | null,
};

export enum ModelAttributeTypes {
  _null = "_null",
  binary = "binary",
  binarySet = "binarySet",
  bool = "bool",
  list = "list",
  map = "map",
  number = "number",
  numberSet = "numberSet",
  string = "string",
  stringSet = "stringSet",
}


export type ModelSizeInput = {
  between?: Array< number | null > | null,
  eq?: number | null,
  ge?: number | null,
  gt?: number | null,
  le?: number | null,
  lt?: number | null,
  ne?: number | null,
};

export type ModelIDInput = {
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  size?: ModelSizeInput | null,
};

export type ModelAccountAccountTypeInput = {
  eq?: AccountAccountType | null,
  ne?: AccountAccountType | null,
};

export type ModelIntInput = {
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  between?: Array< number | null > | null,
  eq?: number | null,
  ge?: number | null,
  gt?: number | null,
  le?: number | null,
  lt?: number | null,
  ne?: number | null,
};

export enum ModelSortDirection {
  ASC = "ASC",
  DESC = "DESC",
}


export type ModelAgencyFilterInput = {
  abn?: ModelStringInput | null,
  accountId?: ModelIDInput | null,
  accountType?: ModelAgencyAccountTypeInput | null,
  address?: ModelStringInput | null,
  agencyId?: ModelIDInput | null,
  and?: Array< ModelAgencyFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  id?: ModelIDInput | null,
  isBranch?: ModelBooleanInput | null,
  logo?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelAgencyFilterInput | null,
  or?: Array< ModelAgencyFilterInput | null > | null,
  owner?: ModelStringInput | null,
  parentAgencyId?: ModelIDInput | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelAgencyAccountTypeInput = {
  eq?: AgencyAccountType | null,
  ne?: AgencyAccountType | null,
};

export type ModelBooleanInput = {
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  eq?: boolean | null,
  ne?: boolean | null,
};

export type ModelAgentFilterInput = {
  agencyId?: ModelIDInput | null,
  agentId?: ModelIDInput | null,
  and?: Array< ModelAgentFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  fullName?: ModelStringInput | null,
  id?: ModelIDInput | null,
  mobile?: ModelStringInput | null,
  not?: ModelAgentFilterInput | null,
  or?: Array< ModelAgentFilterInput | null > | null,
  phone?: ModelStringInput | null,
  photo?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelAssetFilterInput = {
  and?: Array< ModelAssetFilterInput | null > | null,
  assetId?: ModelIDInput | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  id?: ModelIDInput | null,
  investmentPlanId?: ModelIDInput | null,
  not?: ModelAssetFilterInput | null,
  notes?: ModelStringInput | null,
  or?: Array< ModelAssetFilterInput | null > | null,
  percentageYearlyAppreciation?: ModelFloatInput | null,
  type?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  value?: ModelFloatInput | null,
};

export type ModelFloatInput = {
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  between?: Array< number | null > | null,
  eq?: number | null,
  ge?: number | null,
  gt?: number | null,
  le?: number | null,
  lt?: number | null,
  ne?: number | null,
};

export type ModelAssignmentFilterInput = {
  agentId?: ModelIDInput | null,
  and?: Array< ModelAssignmentFilterInput | null > | null,
  assignmentId?: ModelIDInput | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelAssignmentFilterInput | null,
  or?: Array< ModelAssignmentFilterInput | null > | null,
  projectId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelBrokerageFilterInput = {
  abn?: ModelStringInput | null,
  account?: ModelStringInput | null,
  and?: Array< ModelBrokerageFilterInput | null > | null,
  brokerageId?: ModelIDInput | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  id?: ModelIDInput | null,
  mobile?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelBrokerageFilterInput | null,
  or?: Array< ModelBrokerageFilterInput | null > | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelBrokerageConnection = {
  __typename: "ModelBrokerageConnection",
  items:  Array<Brokerage | null >,
  nextToken?: string | null,
};

export type ModelBrokerFilterInput = {
  abn?: ModelStringInput | null,
  and?: Array< ModelBrokerFilterInput | null > | null,
  brokerId?: ModelIDInput | null,
  brokerageId?: ModelIDInput | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  id?: ModelIDInput | null,
  mobile?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelBrokerFilterInput | null,
  or?: Array< ModelBrokerFilterInput | null > | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelCommentFilterInput = {
  and?: Array< ModelCommentFilterInput | null > | null,
  commentId?: ModelIDInput | null,
  content?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  investmentPlanId?: ModelIDInput | null,
  not?: ModelCommentFilterInput | null,
  or?: Array< ModelCommentFilterInput | null > | null,
  post?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelCustomerFilterInput = {
  abn?: ModelStringInput | null,
  accountId?: ModelIDInput | null,
  and?: Array< ModelCustomerFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  customerId?: ModelIDInput | null,
  email?: ModelStringInput | null,
  fullName?: ModelStringInput | null,
  id?: ModelIDInput | null,
  legalEntityId?: ModelIDInput | null,
  mobile?: ModelStringInput | null,
  not?: ModelCustomerFilterInput | null,
  or?: Array< ModelCustomerFilterInput | null > | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelDeveloperFilterInput = {
  accountId?: ModelStringInput | null,
  and?: Array< ModelDeveloperFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  developerId?: ModelIDInput | null,
  email?: ModelStringInput | null,
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  not?: ModelDeveloperFilterInput | null,
  or?: Array< ModelDeveloperFilterInput | null > | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  website?: ModelStringInput | null,
};

export type ModelDeveloperConnection = {
  __typename: "ModelDeveloperConnection",
  items:  Array<Developer | null >,
  nextToken?: string | null,
};

export type ModelInvestmentPlanFilterInput = {
  and?: Array< ModelInvestmentPlanFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  customerId?: ModelIDInput | null,
  id?: ModelIDInput | null,
  investmentPlanId?: ModelIDInput | null,
  legalEntityId?: ModelIDInput | null,
  not?: ModelInvestmentPlanFilterInput | null,
  notes?: ModelStringInput | null,
  or?: Array< ModelInvestmentPlanFilterInput | null > | null,
  propertyId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelLeadFilterInput = {
  agentId?: ModelIDInput | null,
  and?: Array< ModelLeadFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  createdDate?: ModelStringInput | null,
  id?: ModelIDInput | null,
  leadId?: ModelIDInput | null,
  not?: ModelLeadFilterInput | null,
  notes?: ModelStringInput | null,
  or?: Array< ModelLeadFilterInput | null > | null,
  propertyId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelLegalEntityFilterInput = {
  abn?: ModelStringInput | null,
  accountId?: ModelIDInput | null,
  and?: Array< ModelLegalEntityFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  id?: ModelIDInput | null,
  legalEntityId?: ModelIDInput | null,
  mobile?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelLegalEntityFilterInput | null,
  or?: Array< ModelLegalEntityFilterInput | null > | null,
  phone?: ModelStringInput | null,
  status?: ModelStringInput | null,
  type?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelLenderFilterInput = {
  abn?: ModelStringInput | null,
  account?: ModelStringInput | null,
  address?: ModelStringInput | null,
  and?: Array< ModelLenderFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  id?: ModelIDInput | null,
  lenderId?: ModelIDInput | null,
  name?: ModelStringInput | null,
  not?: ModelLenderFilterInput | null,
  or?: Array< ModelLenderFilterInput | null > | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelLenderConnection = {
  __typename: "ModelLenderConnection",
  items:  Array<Lender | null >,
  nextToken?: string | null,
};

export type ModelLoanRepaymentFilterInput = {
  and?: Array< ModelLoanRepaymentFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  interest?: ModelFloatInput | null,
  interestOnly?: ModelFloatInput | null,
  loanId?: ModelIDInput | null,
  loanRepaymentId?: ModelIDInput | null,
  monthlyPayment?: ModelFloatInput | null,
  not?: ModelLoanRepaymentFilterInput | null,
  or?: Array< ModelLoanRepaymentFilterInput | null > | null,
  principalPlusInterest?: ModelFloatInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelLoanFilterInput = {
  and?: Array< ModelLoanFilterInput | null > | null,
  cashInjection?: ModelFloatInput | null,
  createdAt?: ModelStringInput | null,
  fixedInterestRate?: ModelFloatInput | null,
  fixedInterestRateExpiration?: ModelStringInput | null,
  floatingInterestRate?: ModelFloatInput | null,
  id?: ModelIDInput | null,
  lenderId?: ModelIDInput | null,
  lmi?: ModelFloatInput | null,
  loanId?: ModelIDInput | null,
  monthlyPayment?: ModelFloatInput | null,
  not?: ModelLoanFilterInput | null,
  or?: Array< ModelLoanFilterInput | null > | null,
  type?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  value?: ModelFloatInput | null,
  years?: ModelFloatInput | null,
};

export type ModelMembershipFilterInput = {
  and?: Array< ModelMembershipFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  credits?: ModelIntInput | null,
  id?: ModelIDInput | null,
  membershipId?: ModelIDInput | null,
  name?: ModelMembershipNameInput | null,
  not?: ModelMembershipFilterInput | null,
  or?: Array< ModelMembershipFilterInput | null > | null,
  priceAUD?: ModelFloatInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelMembershipNameInput = {
  eq?: MembershipName | null,
  ne?: MembershipName | null,
};

export type ModelMembershipConnection = {
  __typename: "ModelMembershipConnection",
  items:  Array<Membership | null >,
  nextToken?: string | null,
};

export type ModelPaymentHistoryFilterInput = {
  accountId?: ModelIDInput | null,
  amount?: ModelFloatInput | null,
  and?: Array< ModelPaymentHistoryFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  date?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelPaymentHistoryFilterInput | null,
  or?: Array< ModelPaymentHistoryFilterInput | null > | null,
  paid?: ModelBooleanInput | null,
  paymentHistoryId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelProjectFilterInput = {
  address?: ModelStringInput | null,
  and?: Array< ModelProjectFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  developerId?: ModelIDInput | null,
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  not?: ModelProjectFilterInput | null,
  or?: Array< ModelProjectFilterInput | null > | null,
  projectId?: ModelIDInput | null,
  units?: ModelIntInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelPropertyFilterInput = {
  address?: ModelStringInput | null,
  airCon?: ModelBooleanInput | null,
  and?: Array< ModelPropertyFilterInput | null > | null,
  balcony?: ModelBooleanInput | null,
  bathrooms?: ModelIntInput | null,
  bedrooms?: ModelIntInput | null,
  createdAt?: ModelStringInput | null,
  garage?: ModelIntInput | null,
  garden?: ModelBooleanInput | null,
  id?: ModelIDInput | null,
  not?: ModelPropertyFilterInput | null,
  openLiving?: ModelBooleanInput | null,
  or?: Array< ModelPropertyFilterInput | null > | null,
  parking?: ModelIntInput | null,
  projectId?: ModelIDInput | null,
  propertyId?: ModelIDInput | null,
  sizeSquareMeters?: ModelIntInput | null,
  type?: ModelPropertyTypeInput | null,
  updatedAt?: ModelStringInput | null,
  value?: ModelFloatInput | null,
};

export type ModelPropertyTypeInput = {
  eq?: PropertyType | null,
  ne?: PropertyType | null,
};

export type ModelPropertyLoanFilterInput = {
  and?: Array< ModelPropertyLoanFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  loanId?: ModelIDInput | null,
  not?: ModelPropertyLoanFilterInput | null,
  or?: Array< ModelPropertyLoanFilterInput | null > | null,
  propertyId?: ModelIDInput | null,
  propertyLoanId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelPropertyReportFilterInput = {
  and?: Array< ModelPropertyReportFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelPropertyReportFilterInput | null,
  or?: Array< ModelPropertyReportFilterInput | null > | null,
  propertyId?: ModelIDInput | null,
  propertyReportId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelRentalExpenseFilterInput = {
  amount?: ModelFloatInput | null,
  and?: Array< ModelRentalExpenseFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  expense?: ModelStringInput | null,
  frequency?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelRentalExpenseFilterInput | null,
  or?: Array< ModelRentalExpenseFilterInput | null > | null,
  propertyReportId?: ModelIDInput | null,
  rentalExpenseId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelRentalIncomeFilterInput = {
  and?: Array< ModelRentalIncomeFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  fee?: ModelFloatInput | null,
  grossIncome?: ModelFloatInput | null,
  id?: ModelIDInput | null,
  netIncome?: ModelFloatInput | null,
  not?: ModelRentalIncomeFilterInput | null,
  or?: Array< ModelRentalIncomeFilterInput | null > | null,
  propertyReportId?: ModelIDInput | null,
  rentalIncomeId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelSaleFilterInput = {
  agentId?: ModelIDInput | null,
  and?: Array< ModelSaleFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelSaleFilterInput | null,
  notes?: ModelStringInput | null,
  or?: Array< ModelSaleFilterInput | null > | null,
  propertyId?: ModelIDInput | null,
  saleId?: ModelIDInput | null,
  saleValue?: ModelFloatInput | null,
  soldOnDate?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelSopFilterInput = {
  abn?: ModelStringInput | null,
  and?: Array< ModelSopFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  investmentPlanId?: ModelIDInput | null,
  name?: ModelStringInput | null,
  not?: ModelSopFilterInput | null,
  or?: Array< ModelSopFilterInput | null > | null,
  sopId?: ModelIDInput | null,
  status?: ModelStringInput | null,
  type?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelTodoFilterInput = {
  account?: ModelStringInput | null,
  and?: Array< ModelTodoFilterInput | null > | null,
  content?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  not?: ModelTodoFilterInput | null,
  or?: Array< ModelTodoFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  user?: ModelStringInput | null,
};

export type ModelTodoConnection = {
  __typename: "ModelTodoConnection",
  items:  Array<Todo | null >,
  nextToken?: string | null,
};

export type ModelTotalMonthlyPaymentFilterInput = {
  and?: Array< ModelTotalMonthlyPaymentFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  interest?: ModelFloatInput | null,
  not?: ModelTotalMonthlyPaymentFilterInput | null,
  or?: Array< ModelTotalMonthlyPaymentFilterInput | null > | null,
  principal?: ModelFloatInput | null,
  propertyReportId?: ModelIDInput | null,
  total?: ModelFloatInput | null,
  totalMonthlyPaymentId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelUpfrontCostFilterInput = {
  adjustment?: ModelStringInput | null,
  and?: Array< ModelUpfrontCostFilterInput | null > | null,
  conveyancing?: ModelFloatInput | null,
  createdAt?: ModelStringInput | null,
  deposit?: ModelFloatInput | null,
  engagementFee?: ModelFloatInput | null,
  id?: ModelIDInput | null,
  not?: ModelUpfrontCostFilterInput | null,
  or?: Array< ModelUpfrontCostFilterInput | null > | null,
  petsAndBuildingReport?: ModelFloatInput | null,
  propertyReportId?: ModelIDInput | null,
  stampDuty?: ModelFloatInput | null,
  strataReport?: ModelFloatInput | null,
  updatedAt?: ModelStringInput | null,
  upfrontCostId?: ModelIDInput | null,
};

export type ModelUserFilterInput = {
  accountId?: ModelIDInput | null,
  and?: Array< ModelUserFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  id?: ModelIDInput | null,
  lastName?: ModelStringInput | null,
  mobile?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelUserFilterInput | null,
  or?: Array< ModelUserFilterInput | null > | null,
  profilePicture?: ModelStringInput | null,
  role?: ModelUserRoleInput | null,
  updatedAt?: ModelStringInput | null,
  userId?: ModelIDInput | null,
};

export type ModelUserRoleInput = {
  eq?: UserRole | null,
  ne?: UserRole | null,
};

export type ModelAccountConditionInput = {
  abn?: ModelStringInput | null,
  accountType?: ModelAccountAccountTypeInput | null,
  and?: Array< ModelAccountConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  membershipId?: ModelIDInput | null,
  mobile?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelAccountConditionInput | null,
  or?: Array< ModelAccountConditionInput | null > | null,
  phone?: ModelStringInput | null,
  remainingCredits?: ModelIntInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateAccountInput = {
  abn?: string | null,
  accountId: string,
  accountType?: AccountAccountType | null,
  email: string,
  membershipId?: string | null,
  mobile?: string | null,
  name: string,
  phone?: string | null,
  remainingCredits?: number | null,
};

export type ModelAgencyConditionInput = {
  abn?: ModelStringInput | null,
  accountId?: ModelIDInput | null,
  accountType?: ModelAgencyAccountTypeInput | null,
  address?: ModelStringInput | null,
  and?: Array< ModelAgencyConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  isBranch?: ModelBooleanInput | null,
  logo?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelAgencyConditionInput | null,
  or?: Array< ModelAgencyConditionInput | null > | null,
  owner?: ModelStringInput | null,
  parentAgencyId?: ModelIDInput | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateAgencyInput = {
  abn: string,
  accountId?: string | null,
  accountType?: AgencyAccountType | null,
  address?: string | null,
  agencyId: string,
  email: string,
  isBranch?: boolean | null,
  logo?: string | null,
  name: string,
  parentAgencyId?: string | null,
  phone: string,
};

export type ModelAgentConditionInput = {
  agencyId?: ModelIDInput | null,
  and?: Array< ModelAgentConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  fullName?: ModelStringInput | null,
  mobile?: ModelStringInput | null,
  not?: ModelAgentConditionInput | null,
  or?: Array< ModelAgentConditionInput | null > | null,
  phone?: ModelStringInput | null,
  photo?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateAgentInput = {
  agencyId?: string | null,
  agentId: string,
  email: string,
  fullName: string,
  mobile?: string | null,
  phone?: string | null,
  photo?: string | null,
};

export type ModelAssetConditionInput = {
  and?: Array< ModelAssetConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  investmentPlanId?: ModelIDInput | null,
  not?: ModelAssetConditionInput | null,
  notes?: ModelStringInput | null,
  or?: Array< ModelAssetConditionInput | null > | null,
  percentageYearlyAppreciation?: ModelFloatInput | null,
  type?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  value?: ModelFloatInput | null,
};

export type CreateAssetInput = {
  assetId: string,
  description?: string | null,
  investmentPlanId?: string | null,
  notes?: string | null,
  percentageYearlyAppreciation?: number | null,
  type: string,
  value: number,
};

export type ModelAssignmentConditionInput = {
  agentId?: ModelIDInput | null,
  and?: Array< ModelAssignmentConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  not?: ModelAssignmentConditionInput | null,
  or?: Array< ModelAssignmentConditionInput | null > | null,
  projectId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateAssignmentInput = {
  agentId?: string | null,
  assignmentId: string,
  projectId?: string | null,
};

export type ModelBrokerConditionInput = {
  abn?: ModelStringInput | null,
  and?: Array< ModelBrokerConditionInput | null > | null,
  brokerageId?: ModelIDInput | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  mobile?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelBrokerConditionInput | null,
  or?: Array< ModelBrokerConditionInput | null > | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateBrokerInput = {
  abn?: string | null,
  brokerId: string,
  brokerageId?: string | null,
  email?: string | null,
  mobile?: string | null,
  name: string,
  phone?: string | null,
};

export type ModelBrokerageConditionInput = {
  abn?: ModelStringInput | null,
  account?: ModelStringInput | null,
  and?: Array< ModelBrokerageConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  mobile?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelBrokerageConditionInput | null,
  or?: Array< ModelBrokerageConditionInput | null > | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateBrokerageInput = {
  abn?: string | null,
  account?: string | null,
  brokerageId: string,
  email?: string | null,
  mobile?: string | null,
  name: string,
  phone?: string | null,
};

export type ModelCommentConditionInput = {
  and?: Array< ModelCommentConditionInput | null > | null,
  content?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  investmentPlanId?: ModelIDInput | null,
  not?: ModelCommentConditionInput | null,
  or?: Array< ModelCommentConditionInput | null > | null,
  post?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateCommentInput = {
  commentId: string,
  content: string,
  investmentPlanId?: string | null,
  post?: string | null,
};

export type ModelCustomerConditionInput = {
  abn?: ModelStringInput | null,
  accountId?: ModelIDInput | null,
  and?: Array< ModelCustomerConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  fullName?: ModelStringInput | null,
  legalEntityId?: ModelIDInput | null,
  mobile?: ModelStringInput | null,
  not?: ModelCustomerConditionInput | null,
  or?: Array< ModelCustomerConditionInput | null > | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateCustomerInput = {
  abn?: string | null,
  accountId?: string | null,
  customerId: string,
  email: string,
  fullName: string,
  legalEntityId?: string | null,
  mobile: string,
  phone?: string | null,
};

export type ModelDeveloperConditionInput = {
  accountId?: ModelStringInput | null,
  and?: Array< ModelDeveloperConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelDeveloperConditionInput | null,
  or?: Array< ModelDeveloperConditionInput | null > | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  website?: ModelStringInput | null,
};

export type CreateDeveloperInput = {
  accountId?: string | null,
  developerId: string,
  email?: string | null,
  name?: string | null,
  phone?: string | null,
  website?: string | null,
};

export type ModelInvestmentPlanConditionInput = {
  and?: Array< ModelInvestmentPlanConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  customerId?: ModelIDInput | null,
  legalEntityId?: ModelIDInput | null,
  not?: ModelInvestmentPlanConditionInput | null,
  notes?: ModelStringInput | null,
  or?: Array< ModelInvestmentPlanConditionInput | null > | null,
  propertyId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateInvestmentPlanInput = {
  customerId?: string | null,
  investmentPlanId: string,
  legalEntityId?: string | null,
  notes?: string | null,
  propertyId?: string | null,
};

export type ModelLeadConditionInput = {
  agentId?: ModelIDInput | null,
  and?: Array< ModelLeadConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  createdDate?: ModelStringInput | null,
  not?: ModelLeadConditionInput | null,
  notes?: ModelStringInput | null,
  or?: Array< ModelLeadConditionInput | null > | null,
  propertyId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateLeadInput = {
  agentId?: string | null,
  createdDate: string,
  leadId: string,
  notes?: string | null,
  propertyId?: string | null,
};

export type ModelLegalEntityConditionInput = {
  abn?: ModelStringInput | null,
  accountId?: ModelIDInput | null,
  and?: Array< ModelLegalEntityConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  mobile?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelLegalEntityConditionInput | null,
  or?: Array< ModelLegalEntityConditionInput | null > | null,
  phone?: ModelStringInput | null,
  status?: ModelStringInput | null,
  type?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateLegalEntityInput = {
  abn: string,
  accountId: string,
  email?: string | null,
  legalEntityId: string,
  mobile?: string | null,
  name: string,
  phone?: string | null,
  status: string,
  type: string,
};

export type ModelLenderConditionInput = {
  abn?: ModelStringInput | null,
  account?: ModelStringInput | null,
  address?: ModelStringInput | null,
  and?: Array< ModelLenderConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelLenderConditionInput | null,
  or?: Array< ModelLenderConditionInput | null > | null,
  phone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateLenderInput = {
  abn?: string | null,
  account?: string | null,
  address?: string | null,
  email: string,
  lenderId: string,
  name: string,
  phone?: string | null,
};

export type ModelLoanConditionInput = {
  and?: Array< ModelLoanConditionInput | null > | null,
  cashInjection?: ModelFloatInput | null,
  createdAt?: ModelStringInput | null,
  fixedInterestRate?: ModelFloatInput | null,
  fixedInterestRateExpiration?: ModelStringInput | null,
  floatingInterestRate?: ModelFloatInput | null,
  lenderId?: ModelIDInput | null,
  lmi?: ModelFloatInput | null,
  monthlyPayment?: ModelFloatInput | null,
  not?: ModelLoanConditionInput | null,
  or?: Array< ModelLoanConditionInput | null > | null,
  type?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  value?: ModelFloatInput | null,
  years?: ModelFloatInput | null,
};

export type CreateLoanInput = {
  cashInjection?: number | null,
  fixedInterestRate?: number | null,
  fixedInterestRateExpiration?: string | null,
  floatingInterestRate?: number | null,
  lenderId?: string | null,
  lmi?: number | null,
  loanId: string,
  monthlyPayment: number,
  type?: string | null,
  value: number,
  years: number,
};

export type ModelLoanRepaymentConditionInput = {
  and?: Array< ModelLoanRepaymentConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  interest?: ModelFloatInput | null,
  interestOnly?: ModelFloatInput | null,
  loanId?: ModelIDInput | null,
  monthlyPayment?: ModelFloatInput | null,
  not?: ModelLoanRepaymentConditionInput | null,
  or?: Array< ModelLoanRepaymentConditionInput | null > | null,
  principalPlusInterest?: ModelFloatInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateLoanRepaymentInput = {
  interest: number,
  interestOnly: number,
  loanId?: string | null,
  loanRepaymentId: string,
  monthlyPayment: number,
  principalPlusInterest: number,
};

export type ModelMembershipConditionInput = {
  and?: Array< ModelMembershipConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  credits?: ModelIntInput | null,
  name?: ModelMembershipNameInput | null,
  not?: ModelMembershipConditionInput | null,
  or?: Array< ModelMembershipConditionInput | null > | null,
  priceAUD?: ModelFloatInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateMembershipInput = {
  credits?: number | null,
  membershipId: string,
  name?: MembershipName | null,
  priceAUD: number,
};

export type ModelPaymentHistoryConditionInput = {
  accountId?: ModelIDInput | null,
  amount?: ModelFloatInput | null,
  and?: Array< ModelPaymentHistoryConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  date?: ModelStringInput | null,
  not?: ModelPaymentHistoryConditionInput | null,
  or?: Array< ModelPaymentHistoryConditionInput | null > | null,
  paid?: ModelBooleanInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreatePaymentHistoryInput = {
  accountId: string,
  amount: number,
  date: string,
  paid: boolean,
  paymentHistoryId: string,
};

export type ModelProjectConditionInput = {
  address?: ModelStringInput | null,
  and?: Array< ModelProjectConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  developerId?: ModelIDInput | null,
  name?: ModelStringInput | null,
  not?: ModelProjectConditionInput | null,
  or?: Array< ModelProjectConditionInput | null > | null,
  units?: ModelIntInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateProjectInput = {
  address: string,
  developerId?: string | null,
  name: string,
  projectId: string,
  units?: number | null,
};

export type ModelPropertyConditionInput = {
  address?: ModelStringInput | null,
  airCon?: ModelBooleanInput | null,
  and?: Array< ModelPropertyConditionInput | null > | null,
  balcony?: ModelBooleanInput | null,
  bathrooms?: ModelIntInput | null,
  bedrooms?: ModelIntInput | null,
  createdAt?: ModelStringInput | null,
  garage?: ModelIntInput | null,
  garden?: ModelBooleanInput | null,
  not?: ModelPropertyConditionInput | null,
  openLiving?: ModelBooleanInput | null,
  or?: Array< ModelPropertyConditionInput | null > | null,
  parking?: ModelIntInput | null,
  projectId?: ModelIDInput | null,
  sizeSquareMeters?: ModelIntInput | null,
  type?: ModelPropertyTypeInput | null,
  updatedAt?: ModelStringInput | null,
  value?: ModelFloatInput | null,
};

export type CreatePropertyInput = {
  address: string,
  airCon?: boolean | null,
  balcony?: boolean | null,
  bathrooms?: number | null,
  bedrooms?: number | null,
  garage?: number | null,
  garden?: boolean | null,
  openLiving?: boolean | null,
  parking?: number | null,
  projectId?: string | null,
  propertyId: string,
  sizeSquareMeters?: number | null,
  type?: PropertyType | null,
  value?: number | null,
};

export type ModelPropertyLoanConditionInput = {
  and?: Array< ModelPropertyLoanConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  loanId?: ModelIDInput | null,
  not?: ModelPropertyLoanConditionInput | null,
  or?: Array< ModelPropertyLoanConditionInput | null > | null,
  propertyId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreatePropertyLoanInput = {
  loanId?: string | null,
  propertyId?: string | null,
  propertyLoanId: string,
};

export type ModelPropertyReportConditionInput = {
  and?: Array< ModelPropertyReportConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  not?: ModelPropertyReportConditionInput | null,
  or?: Array< ModelPropertyReportConditionInput | null > | null,
  propertyId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreatePropertyReportInput = {
  propertyId?: string | null,
  propertyReportId: string,
};

export type ModelRentalExpenseConditionInput = {
  amount?: ModelFloatInput | null,
  and?: Array< ModelRentalExpenseConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  expense?: ModelStringInput | null,
  frequency?: ModelStringInput | null,
  not?: ModelRentalExpenseConditionInput | null,
  or?: Array< ModelRentalExpenseConditionInput | null > | null,
  propertyReportId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateRentalExpenseInput = {
  amount?: number | null,
  expense?: string | null,
  frequency?: string | null,
  propertyReportId?: string | null,
  rentalExpenseId: string,
};

export type ModelRentalIncomeConditionInput = {
  and?: Array< ModelRentalIncomeConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  fee?: ModelFloatInput | null,
  grossIncome?: ModelFloatInput | null,
  netIncome?: ModelFloatInput | null,
  not?: ModelRentalIncomeConditionInput | null,
  or?: Array< ModelRentalIncomeConditionInput | null > | null,
  propertyReportId?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateRentalIncomeInput = {
  fee?: number | null,
  grossIncome?: number | null,
  netIncome?: number | null,
  propertyReportId?: string | null,
  rentalIncomeId: string,
};

export type ModelSaleConditionInput = {
  agentId?: ModelIDInput | null,
  and?: Array< ModelSaleConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  not?: ModelSaleConditionInput | null,
  notes?: ModelStringInput | null,
  or?: Array< ModelSaleConditionInput | null > | null,
  propertyId?: ModelIDInput | null,
  saleValue?: ModelFloatInput | null,
  soldOnDate?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateSaleInput = {
  agentId?: string | null,
  notes?: string | null,
  propertyId?: string | null,
  saleId: string,
  saleValue?: number | null,
  soldOnDate?: string | null,
};

export type ModelSopConditionInput = {
  abn?: ModelStringInput | null,
  and?: Array< ModelSopConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  investmentPlanId?: ModelIDInput | null,
  name?: ModelStringInput | null,
  not?: ModelSopConditionInput | null,
  or?: Array< ModelSopConditionInput | null > | null,
  status?: ModelStringInput | null,
  type?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateSopInput = {
  abn: string,
  investmentPlanId?: string | null,
  name: string,
  sopId: string,
  status: string,
  type: string,
};

export type ModelTodoConditionInput = {
  account?: ModelStringInput | null,
  and?: Array< ModelTodoConditionInput | null > | null,
  content?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelTodoConditionInput | null,
  or?: Array< ModelTodoConditionInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  user?: ModelStringInput | null,
};

export type CreateTodoInput = {
  account?: string | null,
  content?: string | null,
  id?: string | null,
  name?: string | null,
  user?: string | null,
};

export type ModelTotalMonthlyPaymentConditionInput = {
  and?: Array< ModelTotalMonthlyPaymentConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  interest?: ModelFloatInput | null,
  not?: ModelTotalMonthlyPaymentConditionInput | null,
  or?: Array< ModelTotalMonthlyPaymentConditionInput | null > | null,
  principal?: ModelFloatInput | null,
  propertyReportId?: ModelIDInput | null,
  total?: ModelFloatInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateTotalMonthlyPaymentInput = {
  interest?: number | null,
  principal?: number | null,
  propertyReportId?: string | null,
  total?: number | null,
  totalMonthlyPaymentId: string,
};

export type ModelUpfrontCostConditionInput = {
  adjustment?: ModelStringInput | null,
  and?: Array< ModelUpfrontCostConditionInput | null > | null,
  conveyancing?: ModelFloatInput | null,
  createdAt?: ModelStringInput | null,
  deposit?: ModelFloatInput | null,
  engagementFee?: ModelFloatInput | null,
  not?: ModelUpfrontCostConditionInput | null,
  or?: Array< ModelUpfrontCostConditionInput | null > | null,
  petsAndBuildingReport?: ModelFloatInput | null,
  propertyReportId?: ModelIDInput | null,
  stampDuty?: ModelFloatInput | null,
  strataReport?: ModelFloatInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateUpfrontCostInput = {
  adjustment?: string | null,
  conveyancing?: number | null,
  deposit?: number | null,
  engagementFee?: number | null,
  petsAndBuildingReport?: number | null,
  propertyReportId?: string | null,
  stampDuty?: number | null,
  strataReport?: number | null,
  upfrontCostId: string,
};

export type ModelUserConditionInput = {
  accountId?: ModelIDInput | null,
  and?: Array< ModelUserConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  email?: ModelStringInput | null,
  lastName?: ModelStringInput | null,
  mobile?: ModelStringInput | null,
  name?: ModelStringInput | null,
  not?: ModelUserConditionInput | null,
  or?: Array< ModelUserConditionInput | null > | null,
  profilePicture?: ModelStringInput | null,
  role?: ModelUserRoleInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateUserInput = {
  accountId?: string | null,
  email: string,
  lastName: string,
  mobile?: string | null,
  name: string,
  profilePicture?: string | null,
  role?: UserRole | null,
  userId: string,
};

export type DeleteAccountInput = {
  accountId: string,
};

export type DeleteAgencyInput = {
  agencyId: string,
};

export type DeleteAgentInput = {
  agentId: string,
};

export type DeleteAssetInput = {
  assetId: string,
};

export type DeleteAssignmentInput = {
  assignmentId: string,
};

export type DeleteBrokerInput = {
  brokerId: string,
};

export type DeleteBrokerageInput = {
  brokerageId: string,
};

export type DeleteCommentInput = {
  commentId: string,
};

export type DeleteCustomerInput = {
  customerId: string,
};

export type DeleteDeveloperInput = {
  developerId: string,
};

export type DeleteInvestmentPlanInput = {
  investmentPlanId: string,
};

export type DeleteLeadInput = {
  leadId: string,
};

export type DeleteLegalEntityInput = {
  legalEntityId: string,
};

export type DeleteLenderInput = {
  lenderId: string,
};

export type DeleteLoanInput = {
  loanId: string,
};

export type DeleteLoanRepaymentInput = {
  loanRepaymentId: string,
};

export type DeleteMembershipInput = {
  membershipId: string,
};

export type DeletePaymentHistoryInput = {
  paymentHistoryId: string,
};

export type DeleteProjectInput = {
  projectId: string,
};

export type DeletePropertyInput = {
  propertyId: string,
};

export type DeletePropertyLoanInput = {
  propertyLoanId: string,
};

export type DeletePropertyReportInput = {
  propertyReportId: string,
};

export type DeleteRentalExpenseInput = {
  rentalExpenseId: string,
};

export type DeleteRentalIncomeInput = {
  rentalIncomeId: string,
};

export type DeleteSaleInput = {
  saleId: string,
};

export type DeleteSopInput = {
  sopId: string,
};

export type DeleteTodoInput = {
  id: string,
};

export type DeleteTotalMonthlyPaymentInput = {
  totalMonthlyPaymentId: string,
};

export type DeleteUpfrontCostInput = {
  upfrontCostId: string,
};

export type DeleteUserInput = {
  userId: string,
};

export type UpdateAccountInput = {
  abn?: string | null,
  accountId: string,
  accountType?: AccountAccountType | null,
  email?: string | null,
  membershipId?: string | null,
  mobile?: string | null,
  name?: string | null,
  phone?: string | null,
  remainingCredits?: number | null,
};

export type UpdateAgencyInput = {
  abn?: string | null,
  accountId?: string | null,
  accountType?: AgencyAccountType | null,
  address?: string | null,
  agencyId: string,
  email?: string | null,
  isBranch?: boolean | null,
  logo?: string | null,
  name?: string | null,
  parentAgencyId?: string | null,
  phone?: string | null,
};

export type UpdateAgentInput = {
  agencyId?: string | null,
  agentId: string,
  email?: string | null,
  fullName?: string | null,
  mobile?: string | null,
  phone?: string | null,
  photo?: string | null,
};

export type UpdateAssetInput = {
  assetId: string,
  description?: string | null,
  investmentPlanId?: string | null,
  notes?: string | null,
  percentageYearlyAppreciation?: number | null,
  type?: string | null,
  value?: number | null,
};

export type UpdateAssignmentInput = {
  agentId?: string | null,
  assignmentId: string,
  projectId?: string | null,
};

export type UpdateBrokerInput = {
  abn?: string | null,
  brokerId: string,
  brokerageId?: string | null,
  email?: string | null,
  mobile?: string | null,
  name?: string | null,
  phone?: string | null,
};

export type UpdateBrokerageInput = {
  abn?: string | null,
  account?: string | null,
  brokerageId: string,
  email?: string | null,
  mobile?: string | null,
  name?: string | null,
  phone?: string | null,
};

export type UpdateCommentInput = {
  commentId: string,
  content?: string | null,
  investmentPlanId?: string | null,
  post?: string | null,
};

export type UpdateCustomerInput = {
  abn?: string | null,
  accountId?: string | null,
  customerId: string,
  email?: string | null,
  fullName?: string | null,
  legalEntityId?: string | null,
  mobile?: string | null,
  phone?: string | null,
};

export type UpdateDeveloperInput = {
  accountId?: string | null,
  developerId: string,
  email?: string | null,
  name?: string | null,
  phone?: string | null,
  website?: string | null,
};

export type UpdateInvestmentPlanInput = {
  customerId?: string | null,
  investmentPlanId: string,
  legalEntityId?: string | null,
  notes?: string | null,
  propertyId?: string | null,
};

export type UpdateLeadInput = {
  agentId?: string | null,
  createdDate?: string | null,
  leadId: string,
  notes?: string | null,
  propertyId?: string | null,
};

export type UpdateLegalEntityInput = {
  abn?: string | null,
  accountId?: string | null,
  email?: string | null,
  legalEntityId: string,
  mobile?: string | null,
  name?: string | null,
  phone?: string | null,
  status?: string | null,
  type?: string | null,
};

export type UpdateLenderInput = {
  abn?: string | null,
  account?: string | null,
  address?: string | null,
  email?: string | null,
  lenderId: string,
  name?: string | null,
  phone?: string | null,
};

export type UpdateLoanInput = {
  cashInjection?: number | null,
  fixedInterestRate?: number | null,
  fixedInterestRateExpiration?: string | null,
  floatingInterestRate?: number | null,
  lenderId?: string | null,
  lmi?: number | null,
  loanId: string,
  monthlyPayment?: number | null,
  type?: string | null,
  value?: number | null,
  years?: number | null,
};

export type UpdateLoanRepaymentInput = {
  interest?: number | null,
  interestOnly?: number | null,
  loanId?: string | null,
  loanRepaymentId: string,
  monthlyPayment?: number | null,
  principalPlusInterest?: number | null,
};

export type UpdateMembershipInput = {
  credits?: number | null,
  membershipId: string,
  name?: MembershipName | null,
  priceAUD?: number | null,
};

export type UpdatePaymentHistoryInput = {
  accountId?: string | null,
  amount?: number | null,
  date?: string | null,
  paid?: boolean | null,
  paymentHistoryId: string,
};

export type UpdateProjectInput = {
  address?: string | null,
  developerId?: string | null,
  name?: string | null,
  projectId: string,
  units?: number | null,
};

export type UpdatePropertyInput = {
  address?: string | null,
  airCon?: boolean | null,
  balcony?: boolean | null,
  bathrooms?: number | null,
  bedrooms?: number | null,
  garage?: number | null,
  garden?: boolean | null,
  openLiving?: boolean | null,
  parking?: number | null,
  projectId?: string | null,
  propertyId: string,
  sizeSquareMeters?: number | null,
  type?: PropertyType | null,
  value?: number | null,
};

export type UpdatePropertyLoanInput = {
  loanId?: string | null,
  propertyId?: string | null,
  propertyLoanId: string,
};

export type UpdatePropertyReportInput = {
  propertyId?: string | null,
  propertyReportId: string,
};

export type UpdateRentalExpenseInput = {
  amount?: number | null,
  expense?: string | null,
  frequency?: string | null,
  propertyReportId?: string | null,
  rentalExpenseId: string,
};

export type UpdateRentalIncomeInput = {
  fee?: number | null,
  grossIncome?: number | null,
  netIncome?: number | null,
  propertyReportId?: string | null,
  rentalIncomeId: string,
};

export type UpdateSaleInput = {
  agentId?: string | null,
  notes?: string | null,
  propertyId?: string | null,
  saleId: string,
  saleValue?: number | null,
  soldOnDate?: string | null,
};

export type UpdateSopInput = {
  abn?: string | null,
  investmentPlanId?: string | null,
  name?: string | null,
  sopId: string,
  status?: string | null,
  type?: string | null,
};

export type UpdateTodoInput = {
  account?: string | null,
  content?: string | null,
  id: string,
  name?: string | null,
  user?: string | null,
};

export type UpdateTotalMonthlyPaymentInput = {
  interest?: number | null,
  principal?: number | null,
  propertyReportId?: string | null,
  total?: number | null,
  totalMonthlyPaymentId: string,
};

export type UpdateUpfrontCostInput = {
  adjustment?: string | null,
  conveyancing?: number | null,
  deposit?: number | null,
  engagementFee?: number | null,
  petsAndBuildingReport?: number | null,
  propertyReportId?: string | null,
  stampDuty?: number | null,
  strataReport?: number | null,
  upfrontCostId: string,
};

export type UpdateUserInput = {
  accountId?: string | null,
  email?: string | null,
  lastName?: string | null,
  mobile?: string | null,
  name?: string | null,
  profilePicture?: string | null,
  role?: UserRole | null,
  userId: string,
};

export type ModelSubscriptionAccountFilterInput = {
  abn?: ModelSubscriptionStringInput | null,
  accountId?: ModelSubscriptionIDInput | null,
  accountType?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionAccountFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  email?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  membershipId?: ModelSubscriptionIDInput | null,
  mobile?: ModelSubscriptionStringInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionAccountFilterInput | null > | null,
  phone?: ModelSubscriptionStringInput | null,
  remainingCredits?: ModelSubscriptionIntInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionStringInput = {
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  in?: Array< string | null > | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionIDInput = {
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  in?: Array< string | null > | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionIntInput = {
  between?: Array< number | null > | null,
  eq?: number | null,
  ge?: number | null,
  gt?: number | null,
  in?: Array< number | null > | null,
  le?: number | null,
  lt?: number | null,
  ne?: number | null,
  notIn?: Array< number | null > | null,
};

export type ModelSubscriptionAgencyFilterInput = {
  abn?: ModelSubscriptionStringInput | null,
  accountId?: ModelSubscriptionIDInput | null,
  accountType?: ModelSubscriptionStringInput | null,
  address?: ModelSubscriptionStringInput | null,
  agencyId?: ModelSubscriptionIDInput | null,
  and?: Array< ModelSubscriptionAgencyFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  email?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  isBranch?: ModelSubscriptionBooleanInput | null,
  logo?: ModelSubscriptionStringInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionAgencyFilterInput | null > | null,
  owner?: ModelStringInput | null,
  parentAgencyId?: ModelSubscriptionIDInput | null,
  phone?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionBooleanInput = {
  eq?: boolean | null,
  ne?: boolean | null,
};

export type ModelSubscriptionAgentFilterInput = {
  agencyId?: ModelSubscriptionIDInput | null,
  agentId?: ModelSubscriptionIDInput | null,
  and?: Array< ModelSubscriptionAgentFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  email?: ModelSubscriptionStringInput | null,
  fullName?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  mobile?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionAgentFilterInput | null > | null,
  phone?: ModelSubscriptionStringInput | null,
  photo?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionAssetFilterInput = {
  and?: Array< ModelSubscriptionAssetFilterInput | null > | null,
  assetId?: ModelSubscriptionIDInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  investmentPlanId?: ModelSubscriptionIDInput | null,
  notes?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionAssetFilterInput | null > | null,
  percentageYearlyAppreciation?: ModelSubscriptionFloatInput | null,
  type?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  value?: ModelSubscriptionFloatInput | null,
};

export type ModelSubscriptionFloatInput = {
  between?: Array< number | null > | null,
  eq?: number | null,
  ge?: number | null,
  gt?: number | null,
  in?: Array< number | null > | null,
  le?: number | null,
  lt?: number | null,
  ne?: number | null,
  notIn?: Array< number | null > | null,
};

export type ModelSubscriptionAssignmentFilterInput = {
  agentId?: ModelSubscriptionIDInput | null,
  and?: Array< ModelSubscriptionAssignmentFilterInput | null > | null,
  assignmentId?: ModelSubscriptionIDInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionAssignmentFilterInput | null > | null,
  projectId?: ModelSubscriptionIDInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionBrokerFilterInput = {
  abn?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionBrokerFilterInput | null > | null,
  brokerId?: ModelSubscriptionIDInput | null,
  brokerageId?: ModelSubscriptionIDInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  email?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  mobile?: ModelSubscriptionStringInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionBrokerFilterInput | null > | null,
  phone?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionBrokerageFilterInput = {
  abn?: ModelSubscriptionStringInput | null,
  account?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionBrokerageFilterInput | null > | null,
  brokerageId?: ModelSubscriptionIDInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  email?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  mobile?: ModelSubscriptionStringInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionBrokerageFilterInput | null > | null,
  phone?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionCommentFilterInput = {
  and?: Array< ModelSubscriptionCommentFilterInput | null > | null,
  commentId?: ModelSubscriptionIDInput | null,
  content?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  investmentPlanId?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionCommentFilterInput | null > | null,
  post?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionCustomerFilterInput = {
  abn?: ModelSubscriptionStringInput | null,
  accountId?: ModelSubscriptionIDInput | null,
  and?: Array< ModelSubscriptionCustomerFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  customerId?: ModelSubscriptionIDInput | null,
  email?: ModelSubscriptionStringInput | null,
  fullName?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  legalEntityId?: ModelSubscriptionIDInput | null,
  mobile?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionCustomerFilterInput | null > | null,
  phone?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionDeveloperFilterInput = {
  accountId?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionDeveloperFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  developerId?: ModelSubscriptionIDInput | null,
  email?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionDeveloperFilterInput | null > | null,
  phone?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  website?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionInvestmentPlanFilterInput = {
  and?: Array< ModelSubscriptionInvestmentPlanFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  customerId?: ModelSubscriptionIDInput | null,
  id?: ModelSubscriptionIDInput | null,
  investmentPlanId?: ModelSubscriptionIDInput | null,
  legalEntityId?: ModelSubscriptionIDInput | null,
  notes?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionInvestmentPlanFilterInput | null > | null,
  propertyId?: ModelSubscriptionIDInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionLeadFilterInput = {
  agentId?: ModelSubscriptionIDInput | null,
  and?: Array< ModelSubscriptionLeadFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  createdDate?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  leadId?: ModelSubscriptionIDInput | null,
  notes?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionLeadFilterInput | null > | null,
  propertyId?: ModelSubscriptionIDInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionLegalEntityFilterInput = {
  abn?: ModelSubscriptionStringInput | null,
  accountId?: ModelSubscriptionIDInput | null,
  and?: Array< ModelSubscriptionLegalEntityFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  email?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  legalEntityId?: ModelSubscriptionIDInput | null,
  mobile?: ModelSubscriptionStringInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionLegalEntityFilterInput | null > | null,
  phone?: ModelSubscriptionStringInput | null,
  status?: ModelSubscriptionStringInput | null,
  type?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionLenderFilterInput = {
  abn?: ModelSubscriptionStringInput | null,
  account?: ModelSubscriptionStringInput | null,
  address?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionLenderFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  email?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  lenderId?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionLenderFilterInput | null > | null,
  phone?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionLoanFilterInput = {
  and?: Array< ModelSubscriptionLoanFilterInput | null > | null,
  cashInjection?: ModelSubscriptionFloatInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  fixedInterestRate?: ModelSubscriptionFloatInput | null,
  fixedInterestRateExpiration?: ModelSubscriptionStringInput | null,
  floatingInterestRate?: ModelSubscriptionFloatInput | null,
  id?: ModelSubscriptionIDInput | null,
  lenderId?: ModelSubscriptionIDInput | null,
  lmi?: ModelSubscriptionFloatInput | null,
  loanId?: ModelSubscriptionIDInput | null,
  monthlyPayment?: ModelSubscriptionFloatInput | null,
  or?: Array< ModelSubscriptionLoanFilterInput | null > | null,
  type?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  value?: ModelSubscriptionFloatInput | null,
  years?: ModelSubscriptionFloatInput | null,
};

export type ModelSubscriptionLoanRepaymentFilterInput = {
  and?: Array< ModelSubscriptionLoanRepaymentFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  interest?: ModelSubscriptionFloatInput | null,
  interestOnly?: ModelSubscriptionFloatInput | null,
  loanId?: ModelSubscriptionIDInput | null,
  loanRepaymentId?: ModelSubscriptionIDInput | null,
  monthlyPayment?: ModelSubscriptionFloatInput | null,
  or?: Array< ModelSubscriptionLoanRepaymentFilterInput | null > | null,
  principalPlusInterest?: ModelSubscriptionFloatInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionMembershipFilterInput = {
  and?: Array< ModelSubscriptionMembershipFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  credits?: ModelSubscriptionIntInput | null,
  id?: ModelSubscriptionIDInput | null,
  membershipId?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionMembershipFilterInput | null > | null,
  priceAUD?: ModelSubscriptionFloatInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionPaymentHistoryFilterInput = {
  accountId?: ModelSubscriptionIDInput | null,
  amount?: ModelSubscriptionFloatInput | null,
  and?: Array< ModelSubscriptionPaymentHistoryFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  date?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionPaymentHistoryFilterInput | null > | null,
  paid?: ModelSubscriptionBooleanInput | null,
  paymentHistoryId?: ModelSubscriptionIDInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionProjectFilterInput = {
  address?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionProjectFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  developerId?: ModelSubscriptionIDInput | null,
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionProjectFilterInput | null > | null,
  projectId?: ModelSubscriptionIDInput | null,
  units?: ModelSubscriptionIntInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionPropertyFilterInput = {
  address?: ModelSubscriptionStringInput | null,
  airCon?: ModelSubscriptionBooleanInput | null,
  and?: Array< ModelSubscriptionPropertyFilterInput | null > | null,
  balcony?: ModelSubscriptionBooleanInput | null,
  bathrooms?: ModelSubscriptionIntInput | null,
  bedrooms?: ModelSubscriptionIntInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  garage?: ModelSubscriptionIntInput | null,
  garden?: ModelSubscriptionBooleanInput | null,
  id?: ModelSubscriptionIDInput | null,
  openLiving?: ModelSubscriptionBooleanInput | null,
  or?: Array< ModelSubscriptionPropertyFilterInput | null > | null,
  parking?: ModelSubscriptionIntInput | null,
  projectId?: ModelSubscriptionIDInput | null,
  propertyId?: ModelSubscriptionIDInput | null,
  sizeSquareMeters?: ModelSubscriptionIntInput | null,
  type?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  value?: ModelSubscriptionFloatInput | null,
};

export type ModelSubscriptionPropertyLoanFilterInput = {
  and?: Array< ModelSubscriptionPropertyLoanFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  loanId?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionPropertyLoanFilterInput | null > | null,
  propertyId?: ModelSubscriptionIDInput | null,
  propertyLoanId?: ModelSubscriptionIDInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionPropertyReportFilterInput = {
  and?: Array< ModelSubscriptionPropertyReportFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionPropertyReportFilterInput | null > | null,
  propertyId?: ModelSubscriptionIDInput | null,
  propertyReportId?: ModelSubscriptionIDInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionRentalExpenseFilterInput = {
  amount?: ModelSubscriptionFloatInput | null,
  and?: Array< ModelSubscriptionRentalExpenseFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  expense?: ModelSubscriptionStringInput | null,
  frequency?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionRentalExpenseFilterInput | null > | null,
  propertyReportId?: ModelSubscriptionIDInput | null,
  rentalExpenseId?: ModelSubscriptionIDInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionRentalIncomeFilterInput = {
  and?: Array< ModelSubscriptionRentalIncomeFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  fee?: ModelSubscriptionFloatInput | null,
  grossIncome?: ModelSubscriptionFloatInput | null,
  id?: ModelSubscriptionIDInput | null,
  netIncome?: ModelSubscriptionFloatInput | null,
  or?: Array< ModelSubscriptionRentalIncomeFilterInput | null > | null,
  propertyReportId?: ModelSubscriptionIDInput | null,
  rentalIncomeId?: ModelSubscriptionIDInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionSaleFilterInput = {
  agentId?: ModelSubscriptionIDInput | null,
  and?: Array< ModelSubscriptionSaleFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  notes?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionSaleFilterInput | null > | null,
  propertyId?: ModelSubscriptionIDInput | null,
  saleId?: ModelSubscriptionIDInput | null,
  saleValue?: ModelSubscriptionFloatInput | null,
  soldOnDate?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionSopFilterInput = {
  abn?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionSopFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  investmentPlanId?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionSopFilterInput | null > | null,
  sopId?: ModelSubscriptionIDInput | null,
  status?: ModelSubscriptionStringInput | null,
  type?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionTodoFilterInput = {
  account?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionTodoFilterInput | null > | null,
  content?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionTodoFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  user?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionTotalMonthlyPaymentFilterInput = {
  and?: Array< ModelSubscriptionTotalMonthlyPaymentFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  interest?: ModelSubscriptionFloatInput | null,
  or?: Array< ModelSubscriptionTotalMonthlyPaymentFilterInput | null > | null,
  principal?: ModelSubscriptionFloatInput | null,
  propertyReportId?: ModelSubscriptionIDInput | null,
  total?: ModelSubscriptionFloatInput | null,
  totalMonthlyPaymentId?: ModelSubscriptionIDInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionUpfrontCostFilterInput = {
  adjustment?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionUpfrontCostFilterInput | null > | null,
  conveyancing?: ModelSubscriptionFloatInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  deposit?: ModelSubscriptionFloatInput | null,
  engagementFee?: ModelSubscriptionFloatInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionUpfrontCostFilterInput | null > | null,
  petsAndBuildingReport?: ModelSubscriptionFloatInput | null,
  propertyReportId?: ModelSubscriptionIDInput | null,
  stampDuty?: ModelSubscriptionFloatInput | null,
  strataReport?: ModelSubscriptionFloatInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  upfrontCostId?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionUserFilterInput = {
  accountId?: ModelSubscriptionIDInput | null,
  and?: Array< ModelSubscriptionUserFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  email?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  lastName?: ModelSubscriptionStringInput | null,
  mobile?: ModelSubscriptionStringInput | null,
  name?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionUserFilterInput | null > | null,
  profilePicture?: ModelSubscriptionStringInput | null,
  role?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  userId?: ModelSubscriptionIDInput | null,
};

export type GetAccountQueryVariables = {
  accountId: string,
};

export type GetAccountQuery = {
  getAccount?:  {
    __typename: "Account",
    abn?: string | null,
    accountId: string,
    accountType?: AccountAccountType | null,
    agencies?:  {
      __typename: "ModelAgencyConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email: string,
    legalEntities?:  {
      __typename: "ModelLegalEntityConnection",
      nextToken?: string | null,
    } | null,
    membership?:  {
      __typename: "Membership",
      createdAt: string,
      credits?: number | null,
      membershipId: string,
      name?: MembershipName | null,
      priceAUD: number,
      updatedAt: string,
    } | null,
    membershipId?: string | null,
    mobile?: string | null,
    name: string,
    paymentHistory?:  {
      __typename: "ModelPaymentHistoryConnection",
      nextToken?: string | null,
    } | null,
    phone?: string | null,
    remainingCredits?: number | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type GetAgencyQueryVariables = {
  agencyId: string,
};

export type GetAgencyQuery = {
  getAgency?:  {
    __typename: "Agency",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    accountType?: AgencyAccountType | null,
    address?: string | null,
    agencyId: string,
    agents?:  {
      __typename: "ModelAgentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    isBranch?: boolean | null,
    logo?: string | null,
    name: string,
    owner?: string | null,
    parentAgencyId?: string | null,
    phone: string,
    updatedAt: string,
  } | null,
};

export type GetAgentQueryVariables = {
  agentId: string,
};

export type GetAgentQuery = {
  getAgent?:  {
    __typename: "Agent",
    agency?:  {
      __typename: "Agency",
      abn: string,
      accountId?: string | null,
      accountType?: AgencyAccountType | null,
      address?: string | null,
      agencyId: string,
      createdAt: string,
      email: string,
      isBranch?: boolean | null,
      logo?: string | null,
      name: string,
      owner?: string | null,
      parentAgencyId?: string | null,
      phone: string,
      updatedAt: string,
    } | null,
    agencyId?: string | null,
    agentId: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    fullName: string,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    mobile?: string | null,
    phone?: string | null,
    photo?: string | null,
    sales?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type GetAssetQueryVariables = {
  assetId: string,
};

export type GetAssetQuery = {
  getAsset?:  {
    __typename: "Asset",
    assetId: string,
    createdAt: string,
    description?: string | null,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    notes?: string | null,
    percentageYearlyAppreciation?: number | null,
    type: string,
    updatedAt: string,
    value: number,
  } | null,
};

export type GetAssignmentQueryVariables = {
  assignmentId: string,
};

export type GetAssignmentQuery = {
  getAssignment?:  {
    __typename: "Assignment",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    assignmentId: string,
    createdAt: string,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    updatedAt: string,
  } | null,
};

export type GetBrokerQueryVariables = {
  brokerId: string,
};

export type GetBrokerQuery = {
  getBroker?:  {
    __typename: "Broker",
    abn?: string | null,
    brokerId: string,
    brokerage?:  {
      __typename: "Brokerage",
      abn?: string | null,
      account?: string | null,
      brokerageId: string,
      createdAt: string,
      email?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    brokerageId?: string | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type GetBrokerageQueryVariables = {
  brokerageId: string,
};

export type GetBrokerageQuery = {
  getBrokerage?:  {
    __typename: "Brokerage",
    abn?: string | null,
    account?: string | null,
    brokerageId: string,
    brokers?:  {
      __typename: "ModelBrokerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type GetCommentQueryVariables = {
  commentId: string,
};

export type GetCommentQuery = {
  getComment?:  {
    __typename: "Comment",
    commentId: string,
    content: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    post?: string | null,
    updatedAt: string,
  } | null,
};

export type GetCustomerQueryVariables = {
  customerId: string,
};

export type GetCustomerQuery = {
  getCustomer?:  {
    __typename: "Customer",
    abn?: string | null,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    customerId: string,
    email: string,
    fullName: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    mobile: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type GetDeveloperQueryVariables = {
  developerId: string,
};

export type GetDeveloperQuery = {
  getDeveloper?:  {
    __typename: "Developer",
    accountId?: string | null,
    createdAt: string,
    developerId: string,
    email?: string | null,
    name?: string | null,
    phone?: string | null,
    projects?:  {
      __typename: "ModelProjectConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    website?: string | null,
  } | null,
};

export type GetInvestmentPlanQueryVariables = {
  investmentPlanId: string,
};

export type GetInvestmentPlanQuery = {
  getInvestmentPlan?:  {
    __typename: "InvestmentPlan",
    assets?:  {
      __typename: "ModelAssetConnection",
      nextToken?: string | null,
    } | null,
    comments?:  {
      __typename: "ModelCommentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customer?:  {
      __typename: "Customer",
      abn?: string | null,
      accountId?: string | null,
      createdAt: string,
      customerId: string,
      email: string,
      fullName: string,
      legalEntityId?: string | null,
      mobile: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    customerId?: string | null,
    investmentPlanId: string,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    notes?: string | null,
    properties?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    sops?:  {
      __typename: "ModelSopConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type GetLeadQueryVariables = {
  leadId: string,
};

export type GetLeadQuery = {
  getLead?:  {
    __typename: "Lead",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    createdDate: string,
    leadId: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    updatedAt: string,
  } | null,
};

export type GetLegalEntityQueryVariables = {
  legalEntityId: string,
};

export type GetLegalEntityQuery = {
  getLegalEntity?:  {
    __typename: "LegalEntity",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email?: string | null,
    investmentPlans?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    legalEntityId: string,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type GetLenderQueryVariables = {
  lenderId: string,
};

export type GetLenderQuery = {
  getLender?:  {
    __typename: "Lender",
    abn?: string | null,
    account?: string | null,
    address?: string | null,
    createdAt: string,
    email: string,
    lenderId: string,
    loans?:  {
      __typename: "ModelLoanConnection",
      nextToken?: string | null,
    } | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type GetLoanQueryVariables = {
  loanId: string,
};

export type GetLoanQuery = {
  getLoan?:  {
    __typename: "Loan",
    cashInjection?: number | null,
    createdAt: string,
    fixedInterestRate?: number | null,
    fixedInterestRateExpiration?: string | null,
    floatingInterestRate?: number | null,
    lender?:  {
      __typename: "Lender",
      abn?: string | null,
      account?: string | null,
      address?: string | null,
      createdAt: string,
      email: string,
      lenderId: string,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    lenderId?: string | null,
    lmi?: number | null,
    loanId: string,
    loanRepayments?:  {
      __typename: "ModelLoanRepaymentConnection",
      nextToken?: string | null,
    } | null,
    monthlyPayment: number,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    type?: string | null,
    updatedAt: string,
    value: number,
    years: number,
  } | null,
};

export type GetLoanRepaymentQueryVariables = {
  loanRepaymentId: string,
};

export type GetLoanRepaymentQuery = {
  getLoanRepayment?:  {
    __typename: "LoanRepayment",
    createdAt: string,
    interest: number,
    interestOnly: number,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    loanRepaymentId: string,
    monthlyPayment: number,
    principalPlusInterest: number,
    updatedAt: string,
  } | null,
};

export type GetMembershipQueryVariables = {
  membershipId: string,
};

export type GetMembershipQuery = {
  getMembership?:  {
    __typename: "Membership",
    accounts?:  {
      __typename: "ModelAccountConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    credits?: number | null,
    membershipId: string,
    name?: MembershipName | null,
    priceAUD: number,
    updatedAt: string,
  } | null,
};

export type GetPaymentHistoryQueryVariables = {
  paymentHistoryId: string,
};

export type GetPaymentHistoryQuery = {
  getPaymentHistory?:  {
    __typename: "PaymentHistory",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    amount: number,
    createdAt: string,
    date: string,
    paid: boolean,
    paymentHistoryId: string,
    updatedAt: string,
  } | null,
};

export type GetProjectQueryVariables = {
  projectId: string,
};

export type GetProjectQuery = {
  getProject?:  {
    __typename: "Project",
    address: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    developerId?: string | null,
    developers?:  {
      __typename: "Developer",
      accountId?: string | null,
      createdAt: string,
      developerId: string,
      email?: string | null,
      name?: string | null,
      phone?: string | null,
      updatedAt: string,
      website?: string | null,
    } | null,
    name: string,
    projectId: string,
    properties?:  {
      __typename: "ModelPropertyConnection",
      nextToken?: string | null,
    } | null,
    units?: number | null,
    updatedAt: string,
  } | null,
};

export type GetPropertyQueryVariables = {
  propertyId: string,
};

export type GetPropertyQuery = {
  getProperty?:  {
    __typename: "Property",
    address: string,
    airCon?: boolean | null,
    balcony?: boolean | null,
    bathrooms?: number | null,
    bedrooms?: number | null,
    createdAt: string,
    garage?: number | null,
    garden?: boolean | null,
    investmentPlan?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    openLiving?: boolean | null,
    parking?: number | null,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    propertyId: string,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    propertyReports?:  {
      __typename: "ModelPropertyReportConnection",
      nextToken?: string | null,
    } | null,
    sale?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    sizeSquareMeters?: number | null,
    type?: PropertyType | null,
    updatedAt: string,
    value?: number | null,
  } | null,
};

export type GetPropertyLoanQueryVariables = {
  propertyLoanId: string,
};

export type GetPropertyLoanQuery = {
  getPropertyLoan?:  {
    __typename: "PropertyLoan",
    createdAt: string,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyLoanId: string,
    updatedAt: string,
  } | null,
};

export type GetPropertyReportQueryVariables = {
  propertyReportId: string,
};

export type GetPropertyReportQuery = {
  getPropertyReport?:  {
    __typename: "PropertyReport",
    createdAt: string,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyReportId: string,
    rentalExpenses?:  {
      __typename: "ModelRentalExpenseConnection",
      nextToken?: string | null,
    } | null,
    rentalIncomes?:  {
      __typename: "ModelRentalIncomeConnection",
      nextToken?: string | null,
    } | null,
    totalMonthlyPayments?:  {
      __typename: "ModelTotalMonthlyPaymentConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    upfrontCosts?:  {
      __typename: "ModelUpfrontCostConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type GetRentalExpenseQueryVariables = {
  rentalExpenseId: string,
};

export type GetRentalExpenseQuery = {
  getRentalExpense?:  {
    __typename: "RentalExpense",
    amount?: number | null,
    createdAt: string,
    expense?: string | null,
    frequency?: string | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalExpenseId: string,
    updatedAt: string,
  } | null,
};

export type GetRentalIncomeQueryVariables = {
  rentalIncomeId: string,
};

export type GetRentalIncomeQuery = {
  getRentalIncome?:  {
    __typename: "RentalIncome",
    createdAt: string,
    fee?: number | null,
    grossIncome?: number | null,
    netIncome?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalIncomeId: string,
    updatedAt: string,
  } | null,
};

export type GetSaleQueryVariables = {
  saleId: string,
};

export type GetSaleQuery = {
  getSale?:  {
    __typename: "Sale",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    saleId: string,
    saleValue?: number | null,
    soldOnDate?: string | null,
    updatedAt: string,
  } | null,
};

export type GetSopQueryVariables = {
  sopId: string,
};

export type GetSopQuery = {
  getSop?:  {
    __typename: "Sop",
    abn: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    name: string,
    sopId: string,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type GetTodoQueryVariables = {
  id: string,
};

export type GetTodoQuery = {
  getTodo?:  {
    __typename: "Todo",
    account?: string | null,
    content?: string | null,
    createdAt: string,
    id: string,
    name?: string | null,
    owner?: string | null,
    updatedAt: string,
    user?: string | null,
  } | null,
};

export type GetTotalMonthlyPaymentQueryVariables = {
  totalMonthlyPaymentId: string,
};

export type GetTotalMonthlyPaymentQuery = {
  getTotalMonthlyPayment?:  {
    __typename: "TotalMonthlyPayment",
    createdAt: string,
    interest?: number | null,
    principal?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    total?: number | null,
    totalMonthlyPaymentId: string,
    updatedAt: string,
  } | null,
};

export type GetUpfrontCostQueryVariables = {
  upfrontCostId: string,
};

export type GetUpfrontCostQuery = {
  getUpfrontCost?:  {
    __typename: "UpfrontCost",
    adjustment?: string | null,
    conveyancing?: number | null,
    createdAt: string,
    deposit?: number | null,
    engagementFee?: number | null,
    petsAndBuildingReport?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    stampDuty?: number | null,
    strataReport?: number | null,
    updatedAt: string,
    upfrontCostId: string,
  } | null,
};

export type GetUserQueryVariables = {
  userId: string,
};

export type GetUserQuery = {
  getUser?:  {
    __typename: "User",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    email: string,
    lastName: string,
    mobile?: string | null,
    name: string,
    profilePicture?: string | null,
    role?: UserRole | null,
    updatedAt: string,
    userId: string,
  } | null,
};

export type ListAccountsQueryVariables = {
  accountId?: string | null,
  filter?: ModelAccountFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListAccountsQuery = {
  listAccounts?:  {
    __typename: "ModelAccountConnection",
    items:  Array< {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListAgenciesQueryVariables = {
  agencyId?: string | null,
  filter?: ModelAgencyFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListAgenciesQuery = {
  listAgencies?:  {
    __typename: "ModelAgencyConnection",
    items:  Array< {
      __typename: "Agency",
      abn: string,
      accountId?: string | null,
      accountType?: AgencyAccountType | null,
      address?: string | null,
      agencyId: string,
      createdAt: string,
      email: string,
      isBranch?: boolean | null,
      logo?: string | null,
      name: string,
      owner?: string | null,
      parentAgencyId?: string | null,
      phone: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListAgentsQueryVariables = {
  agentId?: string | null,
  filter?: ModelAgentFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListAgentsQuery = {
  listAgents?:  {
    __typename: "ModelAgentConnection",
    items:  Array< {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListAssetsQueryVariables = {
  assetId?: string | null,
  filter?: ModelAssetFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListAssetsQuery = {
  listAssets?:  {
    __typename: "ModelAssetConnection",
    items:  Array< {
      __typename: "Asset",
      assetId: string,
      createdAt: string,
      description?: string | null,
      investmentPlanId?: string | null,
      notes?: string | null,
      percentageYearlyAppreciation?: number | null,
      type: string,
      updatedAt: string,
      value: number,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListAssignmentsQueryVariables = {
  assignmentId?: string | null,
  filter?: ModelAssignmentFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListAssignmentsQuery = {
  listAssignments?:  {
    __typename: "ModelAssignmentConnection",
    items:  Array< {
      __typename: "Assignment",
      agentId?: string | null,
      assignmentId: string,
      createdAt: string,
      projectId?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListBrokeragesQueryVariables = {
  brokerageId?: string | null,
  filter?: ModelBrokerageFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListBrokeragesQuery = {
  listBrokerages?:  {
    __typename: "ModelBrokerageConnection",
    items:  Array< {
      __typename: "Brokerage",
      abn?: string | null,
      account?: string | null,
      brokerageId: string,
      createdAt: string,
      email?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListBrokersQueryVariables = {
  brokerId?: string | null,
  filter?: ModelBrokerFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListBrokersQuery = {
  listBrokers?:  {
    __typename: "ModelBrokerConnection",
    items:  Array< {
      __typename: "Broker",
      abn?: string | null,
      brokerId: string,
      brokerageId?: string | null,
      createdAt: string,
      email?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListCommentsQueryVariables = {
  commentId?: string | null,
  filter?: ModelCommentFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListCommentsQuery = {
  listComments?:  {
    __typename: "ModelCommentConnection",
    items:  Array< {
      __typename: "Comment",
      commentId: string,
      content: string,
      createdAt: string,
      investmentPlanId?: string | null,
      post?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListCustomersQueryVariables = {
  customerId?: string | null,
  filter?: ModelCustomerFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListCustomersQuery = {
  listCustomers?:  {
    __typename: "ModelCustomerConnection",
    items:  Array< {
      __typename: "Customer",
      abn?: string | null,
      accountId?: string | null,
      createdAt: string,
      customerId: string,
      email: string,
      fullName: string,
      legalEntityId?: string | null,
      mobile: string,
      phone?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListDevelopersQueryVariables = {
  developerId?: string | null,
  filter?: ModelDeveloperFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListDevelopersQuery = {
  listDevelopers?:  {
    __typename: "ModelDeveloperConnection",
    items:  Array< {
      __typename: "Developer",
      accountId?: string | null,
      createdAt: string,
      developerId: string,
      email?: string | null,
      name?: string | null,
      phone?: string | null,
      updatedAt: string,
      website?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListInvestmentPlansQueryVariables = {
  filter?: ModelInvestmentPlanFilterInput | null,
  investmentPlanId?: string | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListInvestmentPlansQuery = {
  listInvestmentPlans?:  {
    __typename: "ModelInvestmentPlanConnection",
    items:  Array< {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListLeadsQueryVariables = {
  filter?: ModelLeadFilterInput | null,
  leadId?: string | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListLeadsQuery = {
  listLeads?:  {
    __typename: "ModelLeadConnection",
    items:  Array< {
      __typename: "Lead",
      agentId?: string | null,
      createdAt: string,
      createdDate: string,
      leadId: string,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListLegalEntitiesQueryVariables = {
  filter?: ModelLegalEntityFilterInput | null,
  legalEntityId?: string | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListLegalEntitiesQuery = {
  listLegalEntities?:  {
    __typename: "ModelLegalEntityConnection",
    items:  Array< {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListLendersQueryVariables = {
  filter?: ModelLenderFilterInput | null,
  lenderId?: string | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListLendersQuery = {
  listLenders?:  {
    __typename: "ModelLenderConnection",
    items:  Array< {
      __typename: "Lender",
      abn?: string | null,
      account?: string | null,
      address?: string | null,
      createdAt: string,
      email: string,
      lenderId: string,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListLoanRepaymentsQueryVariables = {
  filter?: ModelLoanRepaymentFilterInput | null,
  limit?: number | null,
  loanRepaymentId?: string | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListLoanRepaymentsQuery = {
  listLoanRepayments?:  {
    __typename: "ModelLoanRepaymentConnection",
    items:  Array< {
      __typename: "LoanRepayment",
      createdAt: string,
      interest: number,
      interestOnly: number,
      loanId?: string | null,
      loanRepaymentId: string,
      monthlyPayment: number,
      principalPlusInterest: number,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListLoansQueryVariables = {
  filter?: ModelLoanFilterInput | null,
  limit?: number | null,
  loanId?: string | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListLoansQuery = {
  listLoans?:  {
    __typename: "ModelLoanConnection",
    items:  Array< {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListMembershipsQueryVariables = {
  filter?: ModelMembershipFilterInput | null,
  limit?: number | null,
  membershipId?: string | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListMembershipsQuery = {
  listMemberships?:  {
    __typename: "ModelMembershipConnection",
    items:  Array< {
      __typename: "Membership",
      createdAt: string,
      credits?: number | null,
      membershipId: string,
      name?: MembershipName | null,
      priceAUD: number,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListPaymentHistoriesQueryVariables = {
  filter?: ModelPaymentHistoryFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  paymentHistoryId?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListPaymentHistoriesQuery = {
  listPaymentHistories?:  {
    __typename: "ModelPaymentHistoryConnection",
    items:  Array< {
      __typename: "PaymentHistory",
      accountId: string,
      amount: number,
      createdAt: string,
      date: string,
      paid: boolean,
      paymentHistoryId: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListProjectsQueryVariables = {
  filter?: ModelProjectFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  projectId?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListProjectsQuery = {
  listProjects?:  {
    __typename: "ModelProjectConnection",
    items:  Array< {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListPropertiesQueryVariables = {
  filter?: ModelPropertyFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  propertyId?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListPropertiesQuery = {
  listProperties?:  {
    __typename: "ModelPropertyConnection",
    items:  Array< {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListPropertyLoansQueryVariables = {
  filter?: ModelPropertyLoanFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  propertyLoanId?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListPropertyLoansQuery = {
  listPropertyLoans?:  {
    __typename: "ModelPropertyLoanConnection",
    items:  Array< {
      __typename: "PropertyLoan",
      createdAt: string,
      loanId?: string | null,
      propertyId?: string | null,
      propertyLoanId: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListPropertyReportsQueryVariables = {
  filter?: ModelPropertyReportFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  propertyReportId?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListPropertyReportsQuery = {
  listPropertyReports?:  {
    __typename: "ModelPropertyReportConnection",
    items:  Array< {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListRentalExpensesQueryVariables = {
  filter?: ModelRentalExpenseFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  rentalExpenseId?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListRentalExpensesQuery = {
  listRentalExpenses?:  {
    __typename: "ModelRentalExpenseConnection",
    items:  Array< {
      __typename: "RentalExpense",
      amount?: number | null,
      createdAt: string,
      expense?: string | null,
      frequency?: string | null,
      propertyReportId?: string | null,
      rentalExpenseId: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListRentalIncomesQueryVariables = {
  filter?: ModelRentalIncomeFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  rentalIncomeId?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListRentalIncomesQuery = {
  listRentalIncomes?:  {
    __typename: "ModelRentalIncomeConnection",
    items:  Array< {
      __typename: "RentalIncome",
      createdAt: string,
      fee?: number | null,
      grossIncome?: number | null,
      netIncome?: number | null,
      propertyReportId?: string | null,
      rentalIncomeId: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListSalesQueryVariables = {
  filter?: ModelSaleFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  saleId?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListSalesQuery = {
  listSales?:  {
    __typename: "ModelSaleConnection",
    items:  Array< {
      __typename: "Sale",
      agentId?: string | null,
      createdAt: string,
      notes?: string | null,
      propertyId?: string | null,
      saleId: string,
      saleValue?: number | null,
      soldOnDate?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListSopsQueryVariables = {
  filter?: ModelSopFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sopId?: string | null,
  sortDirection?: ModelSortDirection | null,
};

export type ListSopsQuery = {
  listSops?:  {
    __typename: "ModelSopConnection",
    items:  Array< {
      __typename: "Sop",
      abn: string,
      createdAt: string,
      investmentPlanId?: string | null,
      name: string,
      sopId: string,
      status: string,
      type: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListTodosQueryVariables = {
  filter?: ModelTodoFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListTodosQuery = {
  listTodos?:  {
    __typename: "ModelTodoConnection",
    items:  Array< {
      __typename: "Todo",
      account?: string | null,
      content?: string | null,
      createdAt: string,
      id: string,
      name?: string | null,
      owner?: string | null,
      updatedAt: string,
      user?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListTotalMonthlyPaymentsQueryVariables = {
  filter?: ModelTotalMonthlyPaymentFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
  totalMonthlyPaymentId?: string | null,
};

export type ListTotalMonthlyPaymentsQuery = {
  listTotalMonthlyPayments?:  {
    __typename: "ModelTotalMonthlyPaymentConnection",
    items:  Array< {
      __typename: "TotalMonthlyPayment",
      createdAt: string,
      interest?: number | null,
      principal?: number | null,
      propertyReportId?: string | null,
      total?: number | null,
      totalMonthlyPaymentId: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListUpfrontCostsQueryVariables = {
  filter?: ModelUpfrontCostFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
  upfrontCostId?: string | null,
};

export type ListUpfrontCostsQuery = {
  listUpfrontCosts?:  {
    __typename: "ModelUpfrontCostConnection",
    items:  Array< {
      __typename: "UpfrontCost",
      adjustment?: string | null,
      conveyancing?: number | null,
      createdAt: string,
      deposit?: number | null,
      engagementFee?: number | null,
      petsAndBuildingReport?: number | null,
      propertyReportId?: string | null,
      stampDuty?: number | null,
      strataReport?: number | null,
      updatedAt: string,
      upfrontCostId: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListUsersQueryVariables = {
  filter?: ModelUserFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
  sortDirection?: ModelSortDirection | null,
  userId?: string | null,
};

export type ListUsersQuery = {
  listUsers?:  {
    __typename: "ModelUserConnection",
    items:  Array< {
      __typename: "User",
      accountId?: string | null,
      createdAt: string,
      email: string,
      lastName: string,
      mobile?: string | null,
      name: string,
      profilePicture?: string | null,
      role?: UserRole | null,
      updatedAt: string,
      userId: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type CreateAccountMutationVariables = {
  condition?: ModelAccountConditionInput | null,
  input: CreateAccountInput,
};

export type CreateAccountMutation = {
  createAccount?:  {
    __typename: "Account",
    abn?: string | null,
    accountId: string,
    accountType?: AccountAccountType | null,
    agencies?:  {
      __typename: "ModelAgencyConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email: string,
    legalEntities?:  {
      __typename: "ModelLegalEntityConnection",
      nextToken?: string | null,
    } | null,
    membership?:  {
      __typename: "Membership",
      createdAt: string,
      credits?: number | null,
      membershipId: string,
      name?: MembershipName | null,
      priceAUD: number,
      updatedAt: string,
    } | null,
    membershipId?: string | null,
    mobile?: string | null,
    name: string,
    paymentHistory?:  {
      __typename: "ModelPaymentHistoryConnection",
      nextToken?: string | null,
    } | null,
    phone?: string | null,
    remainingCredits?: number | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type CreateAgencyMutationVariables = {
  condition?: ModelAgencyConditionInput | null,
  input: CreateAgencyInput,
};

export type CreateAgencyMutation = {
  createAgency?:  {
    __typename: "Agency",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    accountType?: AgencyAccountType | null,
    address?: string | null,
    agencyId: string,
    agents?:  {
      __typename: "ModelAgentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    isBranch?: boolean | null,
    logo?: string | null,
    name: string,
    owner?: string | null,
    parentAgencyId?: string | null,
    phone: string,
    updatedAt: string,
  } | null,
};

export type CreateAgentMutationVariables = {
  condition?: ModelAgentConditionInput | null,
  input: CreateAgentInput,
};

export type CreateAgentMutation = {
  createAgent?:  {
    __typename: "Agent",
    agency?:  {
      __typename: "Agency",
      abn: string,
      accountId?: string | null,
      accountType?: AgencyAccountType | null,
      address?: string | null,
      agencyId: string,
      createdAt: string,
      email: string,
      isBranch?: boolean | null,
      logo?: string | null,
      name: string,
      owner?: string | null,
      parentAgencyId?: string | null,
      phone: string,
      updatedAt: string,
    } | null,
    agencyId?: string | null,
    agentId: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    fullName: string,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    mobile?: string | null,
    phone?: string | null,
    photo?: string | null,
    sales?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type CreateAssetMutationVariables = {
  condition?: ModelAssetConditionInput | null,
  input: CreateAssetInput,
};

export type CreateAssetMutation = {
  createAsset?:  {
    __typename: "Asset",
    assetId: string,
    createdAt: string,
    description?: string | null,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    notes?: string | null,
    percentageYearlyAppreciation?: number | null,
    type: string,
    updatedAt: string,
    value: number,
  } | null,
};

export type CreateAssignmentMutationVariables = {
  condition?: ModelAssignmentConditionInput | null,
  input: CreateAssignmentInput,
};

export type CreateAssignmentMutation = {
  createAssignment?:  {
    __typename: "Assignment",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    assignmentId: string,
    createdAt: string,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    updatedAt: string,
  } | null,
};

export type CreateBrokerMutationVariables = {
  condition?: ModelBrokerConditionInput | null,
  input: CreateBrokerInput,
};

export type CreateBrokerMutation = {
  createBroker?:  {
    __typename: "Broker",
    abn?: string | null,
    brokerId: string,
    brokerage?:  {
      __typename: "Brokerage",
      abn?: string | null,
      account?: string | null,
      brokerageId: string,
      createdAt: string,
      email?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    brokerageId?: string | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type CreateBrokerageMutationVariables = {
  condition?: ModelBrokerageConditionInput | null,
  input: CreateBrokerageInput,
};

export type CreateBrokerageMutation = {
  createBrokerage?:  {
    __typename: "Brokerage",
    abn?: string | null,
    account?: string | null,
    brokerageId: string,
    brokers?:  {
      __typename: "ModelBrokerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type CreateCommentMutationVariables = {
  condition?: ModelCommentConditionInput | null,
  input: CreateCommentInput,
};

export type CreateCommentMutation = {
  createComment?:  {
    __typename: "Comment",
    commentId: string,
    content: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    post?: string | null,
    updatedAt: string,
  } | null,
};

export type CreateCustomerMutationVariables = {
  condition?: ModelCustomerConditionInput | null,
  input: CreateCustomerInput,
};

export type CreateCustomerMutation = {
  createCustomer?:  {
    __typename: "Customer",
    abn?: string | null,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    customerId: string,
    email: string,
    fullName: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    mobile: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type CreateDeveloperMutationVariables = {
  condition?: ModelDeveloperConditionInput | null,
  input: CreateDeveloperInput,
};

export type CreateDeveloperMutation = {
  createDeveloper?:  {
    __typename: "Developer",
    accountId?: string | null,
    createdAt: string,
    developerId: string,
    email?: string | null,
    name?: string | null,
    phone?: string | null,
    projects?:  {
      __typename: "ModelProjectConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    website?: string | null,
  } | null,
};

export type CreateInvestmentPlanMutationVariables = {
  condition?: ModelInvestmentPlanConditionInput | null,
  input: CreateInvestmentPlanInput,
};

export type CreateInvestmentPlanMutation = {
  createInvestmentPlan?:  {
    __typename: "InvestmentPlan",
    assets?:  {
      __typename: "ModelAssetConnection",
      nextToken?: string | null,
    } | null,
    comments?:  {
      __typename: "ModelCommentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customer?:  {
      __typename: "Customer",
      abn?: string | null,
      accountId?: string | null,
      createdAt: string,
      customerId: string,
      email: string,
      fullName: string,
      legalEntityId?: string | null,
      mobile: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    customerId?: string | null,
    investmentPlanId: string,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    notes?: string | null,
    properties?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    sops?:  {
      __typename: "ModelSopConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type CreateLeadMutationVariables = {
  condition?: ModelLeadConditionInput | null,
  input: CreateLeadInput,
};

export type CreateLeadMutation = {
  createLead?:  {
    __typename: "Lead",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    createdDate: string,
    leadId: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    updatedAt: string,
  } | null,
};

export type CreateLegalEntityMutationVariables = {
  condition?: ModelLegalEntityConditionInput | null,
  input: CreateLegalEntityInput,
};

export type CreateLegalEntityMutation = {
  createLegalEntity?:  {
    __typename: "LegalEntity",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email?: string | null,
    investmentPlans?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    legalEntityId: string,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type CreateLenderMutationVariables = {
  condition?: ModelLenderConditionInput | null,
  input: CreateLenderInput,
};

export type CreateLenderMutation = {
  createLender?:  {
    __typename: "Lender",
    abn?: string | null,
    account?: string | null,
    address?: string | null,
    createdAt: string,
    email: string,
    lenderId: string,
    loans?:  {
      __typename: "ModelLoanConnection",
      nextToken?: string | null,
    } | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type CreateLoanMutationVariables = {
  condition?: ModelLoanConditionInput | null,
  input: CreateLoanInput,
};

export type CreateLoanMutation = {
  createLoan?:  {
    __typename: "Loan",
    cashInjection?: number | null,
    createdAt: string,
    fixedInterestRate?: number | null,
    fixedInterestRateExpiration?: string | null,
    floatingInterestRate?: number | null,
    lender?:  {
      __typename: "Lender",
      abn?: string | null,
      account?: string | null,
      address?: string | null,
      createdAt: string,
      email: string,
      lenderId: string,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    lenderId?: string | null,
    lmi?: number | null,
    loanId: string,
    loanRepayments?:  {
      __typename: "ModelLoanRepaymentConnection",
      nextToken?: string | null,
    } | null,
    monthlyPayment: number,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    type?: string | null,
    updatedAt: string,
    value: number,
    years: number,
  } | null,
};

export type CreateLoanRepaymentMutationVariables = {
  condition?: ModelLoanRepaymentConditionInput | null,
  input: CreateLoanRepaymentInput,
};

export type CreateLoanRepaymentMutation = {
  createLoanRepayment?:  {
    __typename: "LoanRepayment",
    createdAt: string,
    interest: number,
    interestOnly: number,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    loanRepaymentId: string,
    monthlyPayment: number,
    principalPlusInterest: number,
    updatedAt: string,
  } | null,
};

export type CreateMembershipMutationVariables = {
  condition?: ModelMembershipConditionInput | null,
  input: CreateMembershipInput,
};

export type CreateMembershipMutation = {
  createMembership?:  {
    __typename: "Membership",
    accounts?:  {
      __typename: "ModelAccountConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    credits?: number | null,
    membershipId: string,
    name?: MembershipName | null,
    priceAUD: number,
    updatedAt: string,
  } | null,
};

export type CreatePaymentHistoryMutationVariables = {
  condition?: ModelPaymentHistoryConditionInput | null,
  input: CreatePaymentHistoryInput,
};

export type CreatePaymentHistoryMutation = {
  createPaymentHistory?:  {
    __typename: "PaymentHistory",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    amount: number,
    createdAt: string,
    date: string,
    paid: boolean,
    paymentHistoryId: string,
    updatedAt: string,
  } | null,
};

export type CreateProjectMutationVariables = {
  condition?: ModelProjectConditionInput | null,
  input: CreateProjectInput,
};

export type CreateProjectMutation = {
  createProject?:  {
    __typename: "Project",
    address: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    developerId?: string | null,
    developers?:  {
      __typename: "Developer",
      accountId?: string | null,
      createdAt: string,
      developerId: string,
      email?: string | null,
      name?: string | null,
      phone?: string | null,
      updatedAt: string,
      website?: string | null,
    } | null,
    name: string,
    projectId: string,
    properties?:  {
      __typename: "ModelPropertyConnection",
      nextToken?: string | null,
    } | null,
    units?: number | null,
    updatedAt: string,
  } | null,
};

export type CreatePropertyMutationVariables = {
  condition?: ModelPropertyConditionInput | null,
  input: CreatePropertyInput,
};

export type CreatePropertyMutation = {
  createProperty?:  {
    __typename: "Property",
    address: string,
    airCon?: boolean | null,
    balcony?: boolean | null,
    bathrooms?: number | null,
    bedrooms?: number | null,
    createdAt: string,
    garage?: number | null,
    garden?: boolean | null,
    investmentPlan?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    openLiving?: boolean | null,
    parking?: number | null,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    propertyId: string,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    propertyReports?:  {
      __typename: "ModelPropertyReportConnection",
      nextToken?: string | null,
    } | null,
    sale?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    sizeSquareMeters?: number | null,
    type?: PropertyType | null,
    updatedAt: string,
    value?: number | null,
  } | null,
};

export type CreatePropertyLoanMutationVariables = {
  condition?: ModelPropertyLoanConditionInput | null,
  input: CreatePropertyLoanInput,
};

export type CreatePropertyLoanMutation = {
  createPropertyLoan?:  {
    __typename: "PropertyLoan",
    createdAt: string,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyLoanId: string,
    updatedAt: string,
  } | null,
};

export type CreatePropertyReportMutationVariables = {
  condition?: ModelPropertyReportConditionInput | null,
  input: CreatePropertyReportInput,
};

export type CreatePropertyReportMutation = {
  createPropertyReport?:  {
    __typename: "PropertyReport",
    createdAt: string,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyReportId: string,
    rentalExpenses?:  {
      __typename: "ModelRentalExpenseConnection",
      nextToken?: string | null,
    } | null,
    rentalIncomes?:  {
      __typename: "ModelRentalIncomeConnection",
      nextToken?: string | null,
    } | null,
    totalMonthlyPayments?:  {
      __typename: "ModelTotalMonthlyPaymentConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    upfrontCosts?:  {
      __typename: "ModelUpfrontCostConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type CreateRentalExpenseMutationVariables = {
  condition?: ModelRentalExpenseConditionInput | null,
  input: CreateRentalExpenseInput,
};

export type CreateRentalExpenseMutation = {
  createRentalExpense?:  {
    __typename: "RentalExpense",
    amount?: number | null,
    createdAt: string,
    expense?: string | null,
    frequency?: string | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalExpenseId: string,
    updatedAt: string,
  } | null,
};

export type CreateRentalIncomeMutationVariables = {
  condition?: ModelRentalIncomeConditionInput | null,
  input: CreateRentalIncomeInput,
};

export type CreateRentalIncomeMutation = {
  createRentalIncome?:  {
    __typename: "RentalIncome",
    createdAt: string,
    fee?: number | null,
    grossIncome?: number | null,
    netIncome?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalIncomeId: string,
    updatedAt: string,
  } | null,
};

export type CreateSaleMutationVariables = {
  condition?: ModelSaleConditionInput | null,
  input: CreateSaleInput,
};

export type CreateSaleMutation = {
  createSale?:  {
    __typename: "Sale",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    saleId: string,
    saleValue?: number | null,
    soldOnDate?: string | null,
    updatedAt: string,
  } | null,
};

export type CreateSopMutationVariables = {
  condition?: ModelSopConditionInput | null,
  input: CreateSopInput,
};

export type CreateSopMutation = {
  createSop?:  {
    __typename: "Sop",
    abn: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    name: string,
    sopId: string,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type CreateTodoMutationVariables = {
  condition?: ModelTodoConditionInput | null,
  input: CreateTodoInput,
};

export type CreateTodoMutation = {
  createTodo?:  {
    __typename: "Todo",
    account?: string | null,
    content?: string | null,
    createdAt: string,
    id: string,
    name?: string | null,
    owner?: string | null,
    updatedAt: string,
    user?: string | null,
  } | null,
};

export type CreateTotalMonthlyPaymentMutationVariables = {
  condition?: ModelTotalMonthlyPaymentConditionInput | null,
  input: CreateTotalMonthlyPaymentInput,
};

export type CreateTotalMonthlyPaymentMutation = {
  createTotalMonthlyPayment?:  {
    __typename: "TotalMonthlyPayment",
    createdAt: string,
    interest?: number | null,
    principal?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    total?: number | null,
    totalMonthlyPaymentId: string,
    updatedAt: string,
  } | null,
};

export type CreateUpfrontCostMutationVariables = {
  condition?: ModelUpfrontCostConditionInput | null,
  input: CreateUpfrontCostInput,
};

export type CreateUpfrontCostMutation = {
  createUpfrontCost?:  {
    __typename: "UpfrontCost",
    adjustment?: string | null,
    conveyancing?: number | null,
    createdAt: string,
    deposit?: number | null,
    engagementFee?: number | null,
    petsAndBuildingReport?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    stampDuty?: number | null,
    strataReport?: number | null,
    updatedAt: string,
    upfrontCostId: string,
  } | null,
};

export type CreateUserMutationVariables = {
  condition?: ModelUserConditionInput | null,
  input: CreateUserInput,
};

export type CreateUserMutation = {
  createUser?:  {
    __typename: "User",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    email: string,
    lastName: string,
    mobile?: string | null,
    name: string,
    profilePicture?: string | null,
    role?: UserRole | null,
    updatedAt: string,
    userId: string,
  } | null,
};

export type DeleteAccountMutationVariables = {
  condition?: ModelAccountConditionInput | null,
  input: DeleteAccountInput,
};

export type DeleteAccountMutation = {
  deleteAccount?:  {
    __typename: "Account",
    abn?: string | null,
    accountId: string,
    accountType?: AccountAccountType | null,
    agencies?:  {
      __typename: "ModelAgencyConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email: string,
    legalEntities?:  {
      __typename: "ModelLegalEntityConnection",
      nextToken?: string | null,
    } | null,
    membership?:  {
      __typename: "Membership",
      createdAt: string,
      credits?: number | null,
      membershipId: string,
      name?: MembershipName | null,
      priceAUD: number,
      updatedAt: string,
    } | null,
    membershipId?: string | null,
    mobile?: string | null,
    name: string,
    paymentHistory?:  {
      __typename: "ModelPaymentHistoryConnection",
      nextToken?: string | null,
    } | null,
    phone?: string | null,
    remainingCredits?: number | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type DeleteAgencyMutationVariables = {
  condition?: ModelAgencyConditionInput | null,
  input: DeleteAgencyInput,
};

export type DeleteAgencyMutation = {
  deleteAgency?:  {
    __typename: "Agency",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    accountType?: AgencyAccountType | null,
    address?: string | null,
    agencyId: string,
    agents?:  {
      __typename: "ModelAgentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    isBranch?: boolean | null,
    logo?: string | null,
    name: string,
    owner?: string | null,
    parentAgencyId?: string | null,
    phone: string,
    updatedAt: string,
  } | null,
};

export type DeleteAgentMutationVariables = {
  condition?: ModelAgentConditionInput | null,
  input: DeleteAgentInput,
};

export type DeleteAgentMutation = {
  deleteAgent?:  {
    __typename: "Agent",
    agency?:  {
      __typename: "Agency",
      abn: string,
      accountId?: string | null,
      accountType?: AgencyAccountType | null,
      address?: string | null,
      agencyId: string,
      createdAt: string,
      email: string,
      isBranch?: boolean | null,
      logo?: string | null,
      name: string,
      owner?: string | null,
      parentAgencyId?: string | null,
      phone: string,
      updatedAt: string,
    } | null,
    agencyId?: string | null,
    agentId: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    fullName: string,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    mobile?: string | null,
    phone?: string | null,
    photo?: string | null,
    sales?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type DeleteAssetMutationVariables = {
  condition?: ModelAssetConditionInput | null,
  input: DeleteAssetInput,
};

export type DeleteAssetMutation = {
  deleteAsset?:  {
    __typename: "Asset",
    assetId: string,
    createdAt: string,
    description?: string | null,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    notes?: string | null,
    percentageYearlyAppreciation?: number | null,
    type: string,
    updatedAt: string,
    value: number,
  } | null,
};

export type DeleteAssignmentMutationVariables = {
  condition?: ModelAssignmentConditionInput | null,
  input: DeleteAssignmentInput,
};

export type DeleteAssignmentMutation = {
  deleteAssignment?:  {
    __typename: "Assignment",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    assignmentId: string,
    createdAt: string,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    updatedAt: string,
  } | null,
};

export type DeleteBrokerMutationVariables = {
  condition?: ModelBrokerConditionInput | null,
  input: DeleteBrokerInput,
};

export type DeleteBrokerMutation = {
  deleteBroker?:  {
    __typename: "Broker",
    abn?: string | null,
    brokerId: string,
    brokerage?:  {
      __typename: "Brokerage",
      abn?: string | null,
      account?: string | null,
      brokerageId: string,
      createdAt: string,
      email?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    brokerageId?: string | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type DeleteBrokerageMutationVariables = {
  condition?: ModelBrokerageConditionInput | null,
  input: DeleteBrokerageInput,
};

export type DeleteBrokerageMutation = {
  deleteBrokerage?:  {
    __typename: "Brokerage",
    abn?: string | null,
    account?: string | null,
    brokerageId: string,
    brokers?:  {
      __typename: "ModelBrokerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type DeleteCommentMutationVariables = {
  condition?: ModelCommentConditionInput | null,
  input: DeleteCommentInput,
};

export type DeleteCommentMutation = {
  deleteComment?:  {
    __typename: "Comment",
    commentId: string,
    content: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    post?: string | null,
    updatedAt: string,
  } | null,
};

export type DeleteCustomerMutationVariables = {
  condition?: ModelCustomerConditionInput | null,
  input: DeleteCustomerInput,
};

export type DeleteCustomerMutation = {
  deleteCustomer?:  {
    __typename: "Customer",
    abn?: string | null,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    customerId: string,
    email: string,
    fullName: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    mobile: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type DeleteDeveloperMutationVariables = {
  condition?: ModelDeveloperConditionInput | null,
  input: DeleteDeveloperInput,
};

export type DeleteDeveloperMutation = {
  deleteDeveloper?:  {
    __typename: "Developer",
    accountId?: string | null,
    createdAt: string,
    developerId: string,
    email?: string | null,
    name?: string | null,
    phone?: string | null,
    projects?:  {
      __typename: "ModelProjectConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    website?: string | null,
  } | null,
};

export type DeleteInvestmentPlanMutationVariables = {
  condition?: ModelInvestmentPlanConditionInput | null,
  input: DeleteInvestmentPlanInput,
};

export type DeleteInvestmentPlanMutation = {
  deleteInvestmentPlan?:  {
    __typename: "InvestmentPlan",
    assets?:  {
      __typename: "ModelAssetConnection",
      nextToken?: string | null,
    } | null,
    comments?:  {
      __typename: "ModelCommentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customer?:  {
      __typename: "Customer",
      abn?: string | null,
      accountId?: string | null,
      createdAt: string,
      customerId: string,
      email: string,
      fullName: string,
      legalEntityId?: string | null,
      mobile: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    customerId?: string | null,
    investmentPlanId: string,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    notes?: string | null,
    properties?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    sops?:  {
      __typename: "ModelSopConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type DeleteLeadMutationVariables = {
  condition?: ModelLeadConditionInput | null,
  input: DeleteLeadInput,
};

export type DeleteLeadMutation = {
  deleteLead?:  {
    __typename: "Lead",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    createdDate: string,
    leadId: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    updatedAt: string,
  } | null,
};

export type DeleteLegalEntityMutationVariables = {
  condition?: ModelLegalEntityConditionInput | null,
  input: DeleteLegalEntityInput,
};

export type DeleteLegalEntityMutation = {
  deleteLegalEntity?:  {
    __typename: "LegalEntity",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email?: string | null,
    investmentPlans?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    legalEntityId: string,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type DeleteLenderMutationVariables = {
  condition?: ModelLenderConditionInput | null,
  input: DeleteLenderInput,
};

export type DeleteLenderMutation = {
  deleteLender?:  {
    __typename: "Lender",
    abn?: string | null,
    account?: string | null,
    address?: string | null,
    createdAt: string,
    email: string,
    lenderId: string,
    loans?:  {
      __typename: "ModelLoanConnection",
      nextToken?: string | null,
    } | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type DeleteLoanMutationVariables = {
  condition?: ModelLoanConditionInput | null,
  input: DeleteLoanInput,
};

export type DeleteLoanMutation = {
  deleteLoan?:  {
    __typename: "Loan",
    cashInjection?: number | null,
    createdAt: string,
    fixedInterestRate?: number | null,
    fixedInterestRateExpiration?: string | null,
    floatingInterestRate?: number | null,
    lender?:  {
      __typename: "Lender",
      abn?: string | null,
      account?: string | null,
      address?: string | null,
      createdAt: string,
      email: string,
      lenderId: string,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    lenderId?: string | null,
    lmi?: number | null,
    loanId: string,
    loanRepayments?:  {
      __typename: "ModelLoanRepaymentConnection",
      nextToken?: string | null,
    } | null,
    monthlyPayment: number,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    type?: string | null,
    updatedAt: string,
    value: number,
    years: number,
  } | null,
};

export type DeleteLoanRepaymentMutationVariables = {
  condition?: ModelLoanRepaymentConditionInput | null,
  input: DeleteLoanRepaymentInput,
};

export type DeleteLoanRepaymentMutation = {
  deleteLoanRepayment?:  {
    __typename: "LoanRepayment",
    createdAt: string,
    interest: number,
    interestOnly: number,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    loanRepaymentId: string,
    monthlyPayment: number,
    principalPlusInterest: number,
    updatedAt: string,
  } | null,
};

export type DeleteMembershipMutationVariables = {
  condition?: ModelMembershipConditionInput | null,
  input: DeleteMembershipInput,
};

export type DeleteMembershipMutation = {
  deleteMembership?:  {
    __typename: "Membership",
    accounts?:  {
      __typename: "ModelAccountConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    credits?: number | null,
    membershipId: string,
    name?: MembershipName | null,
    priceAUD: number,
    updatedAt: string,
  } | null,
};

export type DeletePaymentHistoryMutationVariables = {
  condition?: ModelPaymentHistoryConditionInput | null,
  input: DeletePaymentHistoryInput,
};

export type DeletePaymentHistoryMutation = {
  deletePaymentHistory?:  {
    __typename: "PaymentHistory",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    amount: number,
    createdAt: string,
    date: string,
    paid: boolean,
    paymentHistoryId: string,
    updatedAt: string,
  } | null,
};

export type DeleteProjectMutationVariables = {
  condition?: ModelProjectConditionInput | null,
  input: DeleteProjectInput,
};

export type DeleteProjectMutation = {
  deleteProject?:  {
    __typename: "Project",
    address: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    developerId?: string | null,
    developers?:  {
      __typename: "Developer",
      accountId?: string | null,
      createdAt: string,
      developerId: string,
      email?: string | null,
      name?: string | null,
      phone?: string | null,
      updatedAt: string,
      website?: string | null,
    } | null,
    name: string,
    projectId: string,
    properties?:  {
      __typename: "ModelPropertyConnection",
      nextToken?: string | null,
    } | null,
    units?: number | null,
    updatedAt: string,
  } | null,
};

export type DeletePropertyMutationVariables = {
  condition?: ModelPropertyConditionInput | null,
  input: DeletePropertyInput,
};

export type DeletePropertyMutation = {
  deleteProperty?:  {
    __typename: "Property",
    address: string,
    airCon?: boolean | null,
    balcony?: boolean | null,
    bathrooms?: number | null,
    bedrooms?: number | null,
    createdAt: string,
    garage?: number | null,
    garden?: boolean | null,
    investmentPlan?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    openLiving?: boolean | null,
    parking?: number | null,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    propertyId: string,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    propertyReports?:  {
      __typename: "ModelPropertyReportConnection",
      nextToken?: string | null,
    } | null,
    sale?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    sizeSquareMeters?: number | null,
    type?: PropertyType | null,
    updatedAt: string,
    value?: number | null,
  } | null,
};

export type DeletePropertyLoanMutationVariables = {
  condition?: ModelPropertyLoanConditionInput | null,
  input: DeletePropertyLoanInput,
};

export type DeletePropertyLoanMutation = {
  deletePropertyLoan?:  {
    __typename: "PropertyLoan",
    createdAt: string,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyLoanId: string,
    updatedAt: string,
  } | null,
};

export type DeletePropertyReportMutationVariables = {
  condition?: ModelPropertyReportConditionInput | null,
  input: DeletePropertyReportInput,
};

export type DeletePropertyReportMutation = {
  deletePropertyReport?:  {
    __typename: "PropertyReport",
    createdAt: string,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyReportId: string,
    rentalExpenses?:  {
      __typename: "ModelRentalExpenseConnection",
      nextToken?: string | null,
    } | null,
    rentalIncomes?:  {
      __typename: "ModelRentalIncomeConnection",
      nextToken?: string | null,
    } | null,
    totalMonthlyPayments?:  {
      __typename: "ModelTotalMonthlyPaymentConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    upfrontCosts?:  {
      __typename: "ModelUpfrontCostConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type DeleteRentalExpenseMutationVariables = {
  condition?: ModelRentalExpenseConditionInput | null,
  input: DeleteRentalExpenseInput,
};

export type DeleteRentalExpenseMutation = {
  deleteRentalExpense?:  {
    __typename: "RentalExpense",
    amount?: number | null,
    createdAt: string,
    expense?: string | null,
    frequency?: string | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalExpenseId: string,
    updatedAt: string,
  } | null,
};

export type DeleteRentalIncomeMutationVariables = {
  condition?: ModelRentalIncomeConditionInput | null,
  input: DeleteRentalIncomeInput,
};

export type DeleteRentalIncomeMutation = {
  deleteRentalIncome?:  {
    __typename: "RentalIncome",
    createdAt: string,
    fee?: number | null,
    grossIncome?: number | null,
    netIncome?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalIncomeId: string,
    updatedAt: string,
  } | null,
};

export type DeleteSaleMutationVariables = {
  condition?: ModelSaleConditionInput | null,
  input: DeleteSaleInput,
};

export type DeleteSaleMutation = {
  deleteSale?:  {
    __typename: "Sale",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    saleId: string,
    saleValue?: number | null,
    soldOnDate?: string | null,
    updatedAt: string,
  } | null,
};

export type DeleteSopMutationVariables = {
  condition?: ModelSopConditionInput | null,
  input: DeleteSopInput,
};

export type DeleteSopMutation = {
  deleteSop?:  {
    __typename: "Sop",
    abn: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    name: string,
    sopId: string,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type DeleteTodoMutationVariables = {
  condition?: ModelTodoConditionInput | null,
  input: DeleteTodoInput,
};

export type DeleteTodoMutation = {
  deleteTodo?:  {
    __typename: "Todo",
    account?: string | null,
    content?: string | null,
    createdAt: string,
    id: string,
    name?: string | null,
    owner?: string | null,
    updatedAt: string,
    user?: string | null,
  } | null,
};

export type DeleteTotalMonthlyPaymentMutationVariables = {
  condition?: ModelTotalMonthlyPaymentConditionInput | null,
  input: DeleteTotalMonthlyPaymentInput,
};

export type DeleteTotalMonthlyPaymentMutation = {
  deleteTotalMonthlyPayment?:  {
    __typename: "TotalMonthlyPayment",
    createdAt: string,
    interest?: number | null,
    principal?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    total?: number | null,
    totalMonthlyPaymentId: string,
    updatedAt: string,
  } | null,
};

export type DeleteUpfrontCostMutationVariables = {
  condition?: ModelUpfrontCostConditionInput | null,
  input: DeleteUpfrontCostInput,
};

export type DeleteUpfrontCostMutation = {
  deleteUpfrontCost?:  {
    __typename: "UpfrontCost",
    adjustment?: string | null,
    conveyancing?: number | null,
    createdAt: string,
    deposit?: number | null,
    engagementFee?: number | null,
    petsAndBuildingReport?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    stampDuty?: number | null,
    strataReport?: number | null,
    updatedAt: string,
    upfrontCostId: string,
  } | null,
};

export type DeleteUserMutationVariables = {
  condition?: ModelUserConditionInput | null,
  input: DeleteUserInput,
};

export type DeleteUserMutation = {
  deleteUser?:  {
    __typename: "User",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    email: string,
    lastName: string,
    mobile?: string | null,
    name: string,
    profilePicture?: string | null,
    role?: UserRole | null,
    updatedAt: string,
    userId: string,
  } | null,
};

export type UpdateAccountMutationVariables = {
  condition?: ModelAccountConditionInput | null,
  input: UpdateAccountInput,
};

export type UpdateAccountMutation = {
  updateAccount?:  {
    __typename: "Account",
    abn?: string | null,
    accountId: string,
    accountType?: AccountAccountType | null,
    agencies?:  {
      __typename: "ModelAgencyConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email: string,
    legalEntities?:  {
      __typename: "ModelLegalEntityConnection",
      nextToken?: string | null,
    } | null,
    membership?:  {
      __typename: "Membership",
      createdAt: string,
      credits?: number | null,
      membershipId: string,
      name?: MembershipName | null,
      priceAUD: number,
      updatedAt: string,
    } | null,
    membershipId?: string | null,
    mobile?: string | null,
    name: string,
    paymentHistory?:  {
      __typename: "ModelPaymentHistoryConnection",
      nextToken?: string | null,
    } | null,
    phone?: string | null,
    remainingCredits?: number | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type UpdateAgencyMutationVariables = {
  condition?: ModelAgencyConditionInput | null,
  input: UpdateAgencyInput,
};

export type UpdateAgencyMutation = {
  updateAgency?:  {
    __typename: "Agency",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    accountType?: AgencyAccountType | null,
    address?: string | null,
    agencyId: string,
    agents?:  {
      __typename: "ModelAgentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    isBranch?: boolean | null,
    logo?: string | null,
    name: string,
    owner?: string | null,
    parentAgencyId?: string | null,
    phone: string,
    updatedAt: string,
  } | null,
};

export type UpdateAgentMutationVariables = {
  condition?: ModelAgentConditionInput | null,
  input: UpdateAgentInput,
};

export type UpdateAgentMutation = {
  updateAgent?:  {
    __typename: "Agent",
    agency?:  {
      __typename: "Agency",
      abn: string,
      accountId?: string | null,
      accountType?: AgencyAccountType | null,
      address?: string | null,
      agencyId: string,
      createdAt: string,
      email: string,
      isBranch?: boolean | null,
      logo?: string | null,
      name: string,
      owner?: string | null,
      parentAgencyId?: string | null,
      phone: string,
      updatedAt: string,
    } | null,
    agencyId?: string | null,
    agentId: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    fullName: string,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    mobile?: string | null,
    phone?: string | null,
    photo?: string | null,
    sales?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type UpdateAssetMutationVariables = {
  condition?: ModelAssetConditionInput | null,
  input: UpdateAssetInput,
};

export type UpdateAssetMutation = {
  updateAsset?:  {
    __typename: "Asset",
    assetId: string,
    createdAt: string,
    description?: string | null,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    notes?: string | null,
    percentageYearlyAppreciation?: number | null,
    type: string,
    updatedAt: string,
    value: number,
  } | null,
};

export type UpdateAssignmentMutationVariables = {
  condition?: ModelAssignmentConditionInput | null,
  input: UpdateAssignmentInput,
};

export type UpdateAssignmentMutation = {
  updateAssignment?:  {
    __typename: "Assignment",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    assignmentId: string,
    createdAt: string,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    updatedAt: string,
  } | null,
};

export type UpdateBrokerMutationVariables = {
  condition?: ModelBrokerConditionInput | null,
  input: UpdateBrokerInput,
};

export type UpdateBrokerMutation = {
  updateBroker?:  {
    __typename: "Broker",
    abn?: string | null,
    brokerId: string,
    brokerage?:  {
      __typename: "Brokerage",
      abn?: string | null,
      account?: string | null,
      brokerageId: string,
      createdAt: string,
      email?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    brokerageId?: string | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type UpdateBrokerageMutationVariables = {
  condition?: ModelBrokerageConditionInput | null,
  input: UpdateBrokerageInput,
};

export type UpdateBrokerageMutation = {
  updateBrokerage?:  {
    __typename: "Brokerage",
    abn?: string | null,
    account?: string | null,
    brokerageId: string,
    brokers?:  {
      __typename: "ModelBrokerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type UpdateCommentMutationVariables = {
  condition?: ModelCommentConditionInput | null,
  input: UpdateCommentInput,
};

export type UpdateCommentMutation = {
  updateComment?:  {
    __typename: "Comment",
    commentId: string,
    content: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    post?: string | null,
    updatedAt: string,
  } | null,
};

export type UpdateCustomerMutationVariables = {
  condition?: ModelCustomerConditionInput | null,
  input: UpdateCustomerInput,
};

export type UpdateCustomerMutation = {
  updateCustomer?:  {
    __typename: "Customer",
    abn?: string | null,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    customerId: string,
    email: string,
    fullName: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    mobile: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type UpdateDeveloperMutationVariables = {
  condition?: ModelDeveloperConditionInput | null,
  input: UpdateDeveloperInput,
};

export type UpdateDeveloperMutation = {
  updateDeveloper?:  {
    __typename: "Developer",
    accountId?: string | null,
    createdAt: string,
    developerId: string,
    email?: string | null,
    name?: string | null,
    phone?: string | null,
    projects?:  {
      __typename: "ModelProjectConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    website?: string | null,
  } | null,
};

export type UpdateInvestmentPlanMutationVariables = {
  condition?: ModelInvestmentPlanConditionInput | null,
  input: UpdateInvestmentPlanInput,
};

export type UpdateInvestmentPlanMutation = {
  updateInvestmentPlan?:  {
    __typename: "InvestmentPlan",
    assets?:  {
      __typename: "ModelAssetConnection",
      nextToken?: string | null,
    } | null,
    comments?:  {
      __typename: "ModelCommentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customer?:  {
      __typename: "Customer",
      abn?: string | null,
      accountId?: string | null,
      createdAt: string,
      customerId: string,
      email: string,
      fullName: string,
      legalEntityId?: string | null,
      mobile: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    customerId?: string | null,
    investmentPlanId: string,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    notes?: string | null,
    properties?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    sops?:  {
      __typename: "ModelSopConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type UpdateLeadMutationVariables = {
  condition?: ModelLeadConditionInput | null,
  input: UpdateLeadInput,
};

export type UpdateLeadMutation = {
  updateLead?:  {
    __typename: "Lead",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    createdDate: string,
    leadId: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    updatedAt: string,
  } | null,
};

export type UpdateLegalEntityMutationVariables = {
  condition?: ModelLegalEntityConditionInput | null,
  input: UpdateLegalEntityInput,
};

export type UpdateLegalEntityMutation = {
  updateLegalEntity?:  {
    __typename: "LegalEntity",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email?: string | null,
    investmentPlans?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    legalEntityId: string,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type UpdateLenderMutationVariables = {
  condition?: ModelLenderConditionInput | null,
  input: UpdateLenderInput,
};

export type UpdateLenderMutation = {
  updateLender?:  {
    __typename: "Lender",
    abn?: string | null,
    account?: string | null,
    address?: string | null,
    createdAt: string,
    email: string,
    lenderId: string,
    loans?:  {
      __typename: "ModelLoanConnection",
      nextToken?: string | null,
    } | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type UpdateLoanMutationVariables = {
  condition?: ModelLoanConditionInput | null,
  input: UpdateLoanInput,
};

export type UpdateLoanMutation = {
  updateLoan?:  {
    __typename: "Loan",
    cashInjection?: number | null,
    createdAt: string,
    fixedInterestRate?: number | null,
    fixedInterestRateExpiration?: string | null,
    floatingInterestRate?: number | null,
    lender?:  {
      __typename: "Lender",
      abn?: string | null,
      account?: string | null,
      address?: string | null,
      createdAt: string,
      email: string,
      lenderId: string,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    lenderId?: string | null,
    lmi?: number | null,
    loanId: string,
    loanRepayments?:  {
      __typename: "ModelLoanRepaymentConnection",
      nextToken?: string | null,
    } | null,
    monthlyPayment: number,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    type?: string | null,
    updatedAt: string,
    value: number,
    years: number,
  } | null,
};

export type UpdateLoanRepaymentMutationVariables = {
  condition?: ModelLoanRepaymentConditionInput | null,
  input: UpdateLoanRepaymentInput,
};

export type UpdateLoanRepaymentMutation = {
  updateLoanRepayment?:  {
    __typename: "LoanRepayment",
    createdAt: string,
    interest: number,
    interestOnly: number,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    loanRepaymentId: string,
    monthlyPayment: number,
    principalPlusInterest: number,
    updatedAt: string,
  } | null,
};

export type UpdateMembershipMutationVariables = {
  condition?: ModelMembershipConditionInput | null,
  input: UpdateMembershipInput,
};

export type UpdateMembershipMutation = {
  updateMembership?:  {
    __typename: "Membership",
    accounts?:  {
      __typename: "ModelAccountConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    credits?: number | null,
    membershipId: string,
    name?: MembershipName | null,
    priceAUD: number,
    updatedAt: string,
  } | null,
};

export type UpdatePaymentHistoryMutationVariables = {
  condition?: ModelPaymentHistoryConditionInput | null,
  input: UpdatePaymentHistoryInput,
};

export type UpdatePaymentHistoryMutation = {
  updatePaymentHistory?:  {
    __typename: "PaymentHistory",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    amount: number,
    createdAt: string,
    date: string,
    paid: boolean,
    paymentHistoryId: string,
    updatedAt: string,
  } | null,
};

export type UpdateProjectMutationVariables = {
  condition?: ModelProjectConditionInput | null,
  input: UpdateProjectInput,
};

export type UpdateProjectMutation = {
  updateProject?:  {
    __typename: "Project",
    address: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    developerId?: string | null,
    developers?:  {
      __typename: "Developer",
      accountId?: string | null,
      createdAt: string,
      developerId: string,
      email?: string | null,
      name?: string | null,
      phone?: string | null,
      updatedAt: string,
      website?: string | null,
    } | null,
    name: string,
    projectId: string,
    properties?:  {
      __typename: "ModelPropertyConnection",
      nextToken?: string | null,
    } | null,
    units?: number | null,
    updatedAt: string,
  } | null,
};

export type UpdatePropertyMutationVariables = {
  condition?: ModelPropertyConditionInput | null,
  input: UpdatePropertyInput,
};

export type UpdatePropertyMutation = {
  updateProperty?:  {
    __typename: "Property",
    address: string,
    airCon?: boolean | null,
    balcony?: boolean | null,
    bathrooms?: number | null,
    bedrooms?: number | null,
    createdAt: string,
    garage?: number | null,
    garden?: boolean | null,
    investmentPlan?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    openLiving?: boolean | null,
    parking?: number | null,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    propertyId: string,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    propertyReports?:  {
      __typename: "ModelPropertyReportConnection",
      nextToken?: string | null,
    } | null,
    sale?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    sizeSquareMeters?: number | null,
    type?: PropertyType | null,
    updatedAt: string,
    value?: number | null,
  } | null,
};

export type UpdatePropertyLoanMutationVariables = {
  condition?: ModelPropertyLoanConditionInput | null,
  input: UpdatePropertyLoanInput,
};

export type UpdatePropertyLoanMutation = {
  updatePropertyLoan?:  {
    __typename: "PropertyLoan",
    createdAt: string,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyLoanId: string,
    updatedAt: string,
  } | null,
};

export type UpdatePropertyReportMutationVariables = {
  condition?: ModelPropertyReportConditionInput | null,
  input: UpdatePropertyReportInput,
};

export type UpdatePropertyReportMutation = {
  updatePropertyReport?:  {
    __typename: "PropertyReport",
    createdAt: string,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyReportId: string,
    rentalExpenses?:  {
      __typename: "ModelRentalExpenseConnection",
      nextToken?: string | null,
    } | null,
    rentalIncomes?:  {
      __typename: "ModelRentalIncomeConnection",
      nextToken?: string | null,
    } | null,
    totalMonthlyPayments?:  {
      __typename: "ModelTotalMonthlyPaymentConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    upfrontCosts?:  {
      __typename: "ModelUpfrontCostConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type UpdateRentalExpenseMutationVariables = {
  condition?: ModelRentalExpenseConditionInput | null,
  input: UpdateRentalExpenseInput,
};

export type UpdateRentalExpenseMutation = {
  updateRentalExpense?:  {
    __typename: "RentalExpense",
    amount?: number | null,
    createdAt: string,
    expense?: string | null,
    frequency?: string | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalExpenseId: string,
    updatedAt: string,
  } | null,
};

export type UpdateRentalIncomeMutationVariables = {
  condition?: ModelRentalIncomeConditionInput | null,
  input: UpdateRentalIncomeInput,
};

export type UpdateRentalIncomeMutation = {
  updateRentalIncome?:  {
    __typename: "RentalIncome",
    createdAt: string,
    fee?: number | null,
    grossIncome?: number | null,
    netIncome?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalIncomeId: string,
    updatedAt: string,
  } | null,
};

export type UpdateSaleMutationVariables = {
  condition?: ModelSaleConditionInput | null,
  input: UpdateSaleInput,
};

export type UpdateSaleMutation = {
  updateSale?:  {
    __typename: "Sale",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    saleId: string,
    saleValue?: number | null,
    soldOnDate?: string | null,
    updatedAt: string,
  } | null,
};

export type UpdateSopMutationVariables = {
  condition?: ModelSopConditionInput | null,
  input: UpdateSopInput,
};

export type UpdateSopMutation = {
  updateSop?:  {
    __typename: "Sop",
    abn: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    name: string,
    sopId: string,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type UpdateTodoMutationVariables = {
  condition?: ModelTodoConditionInput | null,
  input: UpdateTodoInput,
};

export type UpdateTodoMutation = {
  updateTodo?:  {
    __typename: "Todo",
    account?: string | null,
    content?: string | null,
    createdAt: string,
    id: string,
    name?: string | null,
    owner?: string | null,
    updatedAt: string,
    user?: string | null,
  } | null,
};

export type UpdateTotalMonthlyPaymentMutationVariables = {
  condition?: ModelTotalMonthlyPaymentConditionInput | null,
  input: UpdateTotalMonthlyPaymentInput,
};

export type UpdateTotalMonthlyPaymentMutation = {
  updateTotalMonthlyPayment?:  {
    __typename: "TotalMonthlyPayment",
    createdAt: string,
    interest?: number | null,
    principal?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    total?: number | null,
    totalMonthlyPaymentId: string,
    updatedAt: string,
  } | null,
};

export type UpdateUpfrontCostMutationVariables = {
  condition?: ModelUpfrontCostConditionInput | null,
  input: UpdateUpfrontCostInput,
};

export type UpdateUpfrontCostMutation = {
  updateUpfrontCost?:  {
    __typename: "UpfrontCost",
    adjustment?: string | null,
    conveyancing?: number | null,
    createdAt: string,
    deposit?: number | null,
    engagementFee?: number | null,
    petsAndBuildingReport?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    stampDuty?: number | null,
    strataReport?: number | null,
    updatedAt: string,
    upfrontCostId: string,
  } | null,
};

export type UpdateUserMutationVariables = {
  condition?: ModelUserConditionInput | null,
  input: UpdateUserInput,
};

export type UpdateUserMutation = {
  updateUser?:  {
    __typename: "User",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    email: string,
    lastName: string,
    mobile?: string | null,
    name: string,
    profilePicture?: string | null,
    role?: UserRole | null,
    updatedAt: string,
    userId: string,
  } | null,
};

export type OnCreateAccountSubscriptionVariables = {
  filter?: ModelSubscriptionAccountFilterInput | null,
};

export type OnCreateAccountSubscription = {
  onCreateAccount?:  {
    __typename: "Account",
    abn?: string | null,
    accountId: string,
    accountType?: AccountAccountType | null,
    agencies?:  {
      __typename: "ModelAgencyConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email: string,
    legalEntities?:  {
      __typename: "ModelLegalEntityConnection",
      nextToken?: string | null,
    } | null,
    membership?:  {
      __typename: "Membership",
      createdAt: string,
      credits?: number | null,
      membershipId: string,
      name?: MembershipName | null,
      priceAUD: number,
      updatedAt: string,
    } | null,
    membershipId?: string | null,
    mobile?: string | null,
    name: string,
    paymentHistory?:  {
      __typename: "ModelPaymentHistoryConnection",
      nextToken?: string | null,
    } | null,
    phone?: string | null,
    remainingCredits?: number | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnCreateAgencySubscriptionVariables = {
  filter?: ModelSubscriptionAgencyFilterInput | null,
  owner?: string | null,
};

export type OnCreateAgencySubscription = {
  onCreateAgency?:  {
    __typename: "Agency",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    accountType?: AgencyAccountType | null,
    address?: string | null,
    agencyId: string,
    agents?:  {
      __typename: "ModelAgentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    isBranch?: boolean | null,
    logo?: string | null,
    name: string,
    owner?: string | null,
    parentAgencyId?: string | null,
    phone: string,
    updatedAt: string,
  } | null,
};

export type OnCreateAgentSubscriptionVariables = {
  filter?: ModelSubscriptionAgentFilterInput | null,
};

export type OnCreateAgentSubscription = {
  onCreateAgent?:  {
    __typename: "Agent",
    agency?:  {
      __typename: "Agency",
      abn: string,
      accountId?: string | null,
      accountType?: AgencyAccountType | null,
      address?: string | null,
      agencyId: string,
      createdAt: string,
      email: string,
      isBranch?: boolean | null,
      logo?: string | null,
      name: string,
      owner?: string | null,
      parentAgencyId?: string | null,
      phone: string,
      updatedAt: string,
    } | null,
    agencyId?: string | null,
    agentId: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    fullName: string,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    mobile?: string | null,
    phone?: string | null,
    photo?: string | null,
    sales?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnCreateAssetSubscriptionVariables = {
  filter?: ModelSubscriptionAssetFilterInput | null,
};

export type OnCreateAssetSubscription = {
  onCreateAsset?:  {
    __typename: "Asset",
    assetId: string,
    createdAt: string,
    description?: string | null,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    notes?: string | null,
    percentageYearlyAppreciation?: number | null,
    type: string,
    updatedAt: string,
    value: number,
  } | null,
};

export type OnCreateAssignmentSubscriptionVariables = {
  filter?: ModelSubscriptionAssignmentFilterInput | null,
};

export type OnCreateAssignmentSubscription = {
  onCreateAssignment?:  {
    __typename: "Assignment",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    assignmentId: string,
    createdAt: string,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    updatedAt: string,
  } | null,
};

export type OnCreateBrokerSubscriptionVariables = {
  filter?: ModelSubscriptionBrokerFilterInput | null,
};

export type OnCreateBrokerSubscription = {
  onCreateBroker?:  {
    __typename: "Broker",
    abn?: string | null,
    brokerId: string,
    brokerage?:  {
      __typename: "Brokerage",
      abn?: string | null,
      account?: string | null,
      brokerageId: string,
      createdAt: string,
      email?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    brokerageId?: string | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnCreateBrokerageSubscriptionVariables = {
  filter?: ModelSubscriptionBrokerageFilterInput | null,
};

export type OnCreateBrokerageSubscription = {
  onCreateBrokerage?:  {
    __typename: "Brokerage",
    abn?: string | null,
    account?: string | null,
    brokerageId: string,
    brokers?:  {
      __typename: "ModelBrokerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnCreateCommentSubscriptionVariables = {
  filter?: ModelSubscriptionCommentFilterInput | null,
};

export type OnCreateCommentSubscription = {
  onCreateComment?:  {
    __typename: "Comment",
    commentId: string,
    content: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    post?: string | null,
    updatedAt: string,
  } | null,
};

export type OnCreateCustomerSubscriptionVariables = {
  filter?: ModelSubscriptionCustomerFilterInput | null,
};

export type OnCreateCustomerSubscription = {
  onCreateCustomer?:  {
    __typename: "Customer",
    abn?: string | null,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    customerId: string,
    email: string,
    fullName: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    mobile: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnCreateDeveloperSubscriptionVariables = {
  filter?: ModelSubscriptionDeveloperFilterInput | null,
};

export type OnCreateDeveloperSubscription = {
  onCreateDeveloper?:  {
    __typename: "Developer",
    accountId?: string | null,
    createdAt: string,
    developerId: string,
    email?: string | null,
    name?: string | null,
    phone?: string | null,
    projects?:  {
      __typename: "ModelProjectConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    website?: string | null,
  } | null,
};

export type OnCreateInvestmentPlanSubscriptionVariables = {
  filter?: ModelSubscriptionInvestmentPlanFilterInput | null,
};

export type OnCreateInvestmentPlanSubscription = {
  onCreateInvestmentPlan?:  {
    __typename: "InvestmentPlan",
    assets?:  {
      __typename: "ModelAssetConnection",
      nextToken?: string | null,
    } | null,
    comments?:  {
      __typename: "ModelCommentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customer?:  {
      __typename: "Customer",
      abn?: string | null,
      accountId?: string | null,
      createdAt: string,
      customerId: string,
      email: string,
      fullName: string,
      legalEntityId?: string | null,
      mobile: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    customerId?: string | null,
    investmentPlanId: string,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    notes?: string | null,
    properties?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    sops?:  {
      __typename: "ModelSopConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnCreateLeadSubscriptionVariables = {
  filter?: ModelSubscriptionLeadFilterInput | null,
};

export type OnCreateLeadSubscription = {
  onCreateLead?:  {
    __typename: "Lead",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    createdDate: string,
    leadId: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    updatedAt: string,
  } | null,
};

export type OnCreateLegalEntitySubscriptionVariables = {
  filter?: ModelSubscriptionLegalEntityFilterInput | null,
};

export type OnCreateLegalEntitySubscription = {
  onCreateLegalEntity?:  {
    __typename: "LegalEntity",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email?: string | null,
    investmentPlans?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    legalEntityId: string,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type OnCreateLenderSubscriptionVariables = {
  filter?: ModelSubscriptionLenderFilterInput | null,
};

export type OnCreateLenderSubscription = {
  onCreateLender?:  {
    __typename: "Lender",
    abn?: string | null,
    account?: string | null,
    address?: string | null,
    createdAt: string,
    email: string,
    lenderId: string,
    loans?:  {
      __typename: "ModelLoanConnection",
      nextToken?: string | null,
    } | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnCreateLoanSubscriptionVariables = {
  filter?: ModelSubscriptionLoanFilterInput | null,
};

export type OnCreateLoanSubscription = {
  onCreateLoan?:  {
    __typename: "Loan",
    cashInjection?: number | null,
    createdAt: string,
    fixedInterestRate?: number | null,
    fixedInterestRateExpiration?: string | null,
    floatingInterestRate?: number | null,
    lender?:  {
      __typename: "Lender",
      abn?: string | null,
      account?: string | null,
      address?: string | null,
      createdAt: string,
      email: string,
      lenderId: string,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    lenderId?: string | null,
    lmi?: number | null,
    loanId: string,
    loanRepayments?:  {
      __typename: "ModelLoanRepaymentConnection",
      nextToken?: string | null,
    } | null,
    monthlyPayment: number,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    type?: string | null,
    updatedAt: string,
    value: number,
    years: number,
  } | null,
};

export type OnCreateLoanRepaymentSubscriptionVariables = {
  filter?: ModelSubscriptionLoanRepaymentFilterInput | null,
};

export type OnCreateLoanRepaymentSubscription = {
  onCreateLoanRepayment?:  {
    __typename: "LoanRepayment",
    createdAt: string,
    interest: number,
    interestOnly: number,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    loanRepaymentId: string,
    monthlyPayment: number,
    principalPlusInterest: number,
    updatedAt: string,
  } | null,
};

export type OnCreateMembershipSubscriptionVariables = {
  filter?: ModelSubscriptionMembershipFilterInput | null,
};

export type OnCreateMembershipSubscription = {
  onCreateMembership?:  {
    __typename: "Membership",
    accounts?:  {
      __typename: "ModelAccountConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    credits?: number | null,
    membershipId: string,
    name?: MembershipName | null,
    priceAUD: number,
    updatedAt: string,
  } | null,
};

export type OnCreatePaymentHistorySubscriptionVariables = {
  filter?: ModelSubscriptionPaymentHistoryFilterInput | null,
};

export type OnCreatePaymentHistorySubscription = {
  onCreatePaymentHistory?:  {
    __typename: "PaymentHistory",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    amount: number,
    createdAt: string,
    date: string,
    paid: boolean,
    paymentHistoryId: string,
    updatedAt: string,
  } | null,
};

export type OnCreateProjectSubscriptionVariables = {
  filter?: ModelSubscriptionProjectFilterInput | null,
};

export type OnCreateProjectSubscription = {
  onCreateProject?:  {
    __typename: "Project",
    address: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    developerId?: string | null,
    developers?:  {
      __typename: "Developer",
      accountId?: string | null,
      createdAt: string,
      developerId: string,
      email?: string | null,
      name?: string | null,
      phone?: string | null,
      updatedAt: string,
      website?: string | null,
    } | null,
    name: string,
    projectId: string,
    properties?:  {
      __typename: "ModelPropertyConnection",
      nextToken?: string | null,
    } | null,
    units?: number | null,
    updatedAt: string,
  } | null,
};

export type OnCreatePropertySubscriptionVariables = {
  filter?: ModelSubscriptionPropertyFilterInput | null,
};

export type OnCreatePropertySubscription = {
  onCreateProperty?:  {
    __typename: "Property",
    address: string,
    airCon?: boolean | null,
    balcony?: boolean | null,
    bathrooms?: number | null,
    bedrooms?: number | null,
    createdAt: string,
    garage?: number | null,
    garden?: boolean | null,
    investmentPlan?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    openLiving?: boolean | null,
    parking?: number | null,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    propertyId: string,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    propertyReports?:  {
      __typename: "ModelPropertyReportConnection",
      nextToken?: string | null,
    } | null,
    sale?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    sizeSquareMeters?: number | null,
    type?: PropertyType | null,
    updatedAt: string,
    value?: number | null,
  } | null,
};

export type OnCreatePropertyLoanSubscriptionVariables = {
  filter?: ModelSubscriptionPropertyLoanFilterInput | null,
};

export type OnCreatePropertyLoanSubscription = {
  onCreatePropertyLoan?:  {
    __typename: "PropertyLoan",
    createdAt: string,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyLoanId: string,
    updatedAt: string,
  } | null,
};

export type OnCreatePropertyReportSubscriptionVariables = {
  filter?: ModelSubscriptionPropertyReportFilterInput | null,
};

export type OnCreatePropertyReportSubscription = {
  onCreatePropertyReport?:  {
    __typename: "PropertyReport",
    createdAt: string,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyReportId: string,
    rentalExpenses?:  {
      __typename: "ModelRentalExpenseConnection",
      nextToken?: string | null,
    } | null,
    rentalIncomes?:  {
      __typename: "ModelRentalIncomeConnection",
      nextToken?: string | null,
    } | null,
    totalMonthlyPayments?:  {
      __typename: "ModelTotalMonthlyPaymentConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    upfrontCosts?:  {
      __typename: "ModelUpfrontCostConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnCreateRentalExpenseSubscriptionVariables = {
  filter?: ModelSubscriptionRentalExpenseFilterInput | null,
};

export type OnCreateRentalExpenseSubscription = {
  onCreateRentalExpense?:  {
    __typename: "RentalExpense",
    amount?: number | null,
    createdAt: string,
    expense?: string | null,
    frequency?: string | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalExpenseId: string,
    updatedAt: string,
  } | null,
};

export type OnCreateRentalIncomeSubscriptionVariables = {
  filter?: ModelSubscriptionRentalIncomeFilterInput | null,
};

export type OnCreateRentalIncomeSubscription = {
  onCreateRentalIncome?:  {
    __typename: "RentalIncome",
    createdAt: string,
    fee?: number | null,
    grossIncome?: number | null,
    netIncome?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalIncomeId: string,
    updatedAt: string,
  } | null,
};

export type OnCreateSaleSubscriptionVariables = {
  filter?: ModelSubscriptionSaleFilterInput | null,
};

export type OnCreateSaleSubscription = {
  onCreateSale?:  {
    __typename: "Sale",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    saleId: string,
    saleValue?: number | null,
    soldOnDate?: string | null,
    updatedAt: string,
  } | null,
};

export type OnCreateSopSubscriptionVariables = {
  filter?: ModelSubscriptionSopFilterInput | null,
};

export type OnCreateSopSubscription = {
  onCreateSop?:  {
    __typename: "Sop",
    abn: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    name: string,
    sopId: string,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type OnCreateTodoSubscriptionVariables = {
  filter?: ModelSubscriptionTodoFilterInput | null,
  owner?: string | null,
};

export type OnCreateTodoSubscription = {
  onCreateTodo?:  {
    __typename: "Todo",
    account?: string | null,
    content?: string | null,
    createdAt: string,
    id: string,
    name?: string | null,
    owner?: string | null,
    updatedAt: string,
    user?: string | null,
  } | null,
};

export type OnCreateTotalMonthlyPaymentSubscriptionVariables = {
  filter?: ModelSubscriptionTotalMonthlyPaymentFilterInput | null,
};

export type OnCreateTotalMonthlyPaymentSubscription = {
  onCreateTotalMonthlyPayment?:  {
    __typename: "TotalMonthlyPayment",
    createdAt: string,
    interest?: number | null,
    principal?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    total?: number | null,
    totalMonthlyPaymentId: string,
    updatedAt: string,
  } | null,
};

export type OnCreateUpfrontCostSubscriptionVariables = {
  filter?: ModelSubscriptionUpfrontCostFilterInput | null,
};

export type OnCreateUpfrontCostSubscription = {
  onCreateUpfrontCost?:  {
    __typename: "UpfrontCost",
    adjustment?: string | null,
    conveyancing?: number | null,
    createdAt: string,
    deposit?: number | null,
    engagementFee?: number | null,
    petsAndBuildingReport?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    stampDuty?: number | null,
    strataReport?: number | null,
    updatedAt: string,
    upfrontCostId: string,
  } | null,
};

export type OnCreateUserSubscriptionVariables = {
  filter?: ModelSubscriptionUserFilterInput | null,
};

export type OnCreateUserSubscription = {
  onCreateUser?:  {
    __typename: "User",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    email: string,
    lastName: string,
    mobile?: string | null,
    name: string,
    profilePicture?: string | null,
    role?: UserRole | null,
    updatedAt: string,
    userId: string,
  } | null,
};

export type OnDeleteAccountSubscriptionVariables = {
  filter?: ModelSubscriptionAccountFilterInput | null,
};

export type OnDeleteAccountSubscription = {
  onDeleteAccount?:  {
    __typename: "Account",
    abn?: string | null,
    accountId: string,
    accountType?: AccountAccountType | null,
    agencies?:  {
      __typename: "ModelAgencyConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email: string,
    legalEntities?:  {
      __typename: "ModelLegalEntityConnection",
      nextToken?: string | null,
    } | null,
    membership?:  {
      __typename: "Membership",
      createdAt: string,
      credits?: number | null,
      membershipId: string,
      name?: MembershipName | null,
      priceAUD: number,
      updatedAt: string,
    } | null,
    membershipId?: string | null,
    mobile?: string | null,
    name: string,
    paymentHistory?:  {
      __typename: "ModelPaymentHistoryConnection",
      nextToken?: string | null,
    } | null,
    phone?: string | null,
    remainingCredits?: number | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnDeleteAgencySubscriptionVariables = {
  filter?: ModelSubscriptionAgencyFilterInput | null,
  owner?: string | null,
};

export type OnDeleteAgencySubscription = {
  onDeleteAgency?:  {
    __typename: "Agency",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    accountType?: AgencyAccountType | null,
    address?: string | null,
    agencyId: string,
    agents?:  {
      __typename: "ModelAgentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    isBranch?: boolean | null,
    logo?: string | null,
    name: string,
    owner?: string | null,
    parentAgencyId?: string | null,
    phone: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteAgentSubscriptionVariables = {
  filter?: ModelSubscriptionAgentFilterInput | null,
};

export type OnDeleteAgentSubscription = {
  onDeleteAgent?:  {
    __typename: "Agent",
    agency?:  {
      __typename: "Agency",
      abn: string,
      accountId?: string | null,
      accountType?: AgencyAccountType | null,
      address?: string | null,
      agencyId: string,
      createdAt: string,
      email: string,
      isBranch?: boolean | null,
      logo?: string | null,
      name: string,
      owner?: string | null,
      parentAgencyId?: string | null,
      phone: string,
      updatedAt: string,
    } | null,
    agencyId?: string | null,
    agentId: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    fullName: string,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    mobile?: string | null,
    phone?: string | null,
    photo?: string | null,
    sales?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteAssetSubscriptionVariables = {
  filter?: ModelSubscriptionAssetFilterInput | null,
};

export type OnDeleteAssetSubscription = {
  onDeleteAsset?:  {
    __typename: "Asset",
    assetId: string,
    createdAt: string,
    description?: string | null,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    notes?: string | null,
    percentageYearlyAppreciation?: number | null,
    type: string,
    updatedAt: string,
    value: number,
  } | null,
};

export type OnDeleteAssignmentSubscriptionVariables = {
  filter?: ModelSubscriptionAssignmentFilterInput | null,
};

export type OnDeleteAssignmentSubscription = {
  onDeleteAssignment?:  {
    __typename: "Assignment",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    assignmentId: string,
    createdAt: string,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteBrokerSubscriptionVariables = {
  filter?: ModelSubscriptionBrokerFilterInput | null,
};

export type OnDeleteBrokerSubscription = {
  onDeleteBroker?:  {
    __typename: "Broker",
    abn?: string | null,
    brokerId: string,
    brokerage?:  {
      __typename: "Brokerage",
      abn?: string | null,
      account?: string | null,
      brokerageId: string,
      createdAt: string,
      email?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    brokerageId?: string | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteBrokerageSubscriptionVariables = {
  filter?: ModelSubscriptionBrokerageFilterInput | null,
};

export type OnDeleteBrokerageSubscription = {
  onDeleteBrokerage?:  {
    __typename: "Brokerage",
    abn?: string | null,
    account?: string | null,
    brokerageId: string,
    brokers?:  {
      __typename: "ModelBrokerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteCommentSubscriptionVariables = {
  filter?: ModelSubscriptionCommentFilterInput | null,
};

export type OnDeleteCommentSubscription = {
  onDeleteComment?:  {
    __typename: "Comment",
    commentId: string,
    content: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    post?: string | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteCustomerSubscriptionVariables = {
  filter?: ModelSubscriptionCustomerFilterInput | null,
};

export type OnDeleteCustomerSubscription = {
  onDeleteCustomer?:  {
    __typename: "Customer",
    abn?: string | null,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    customerId: string,
    email: string,
    fullName: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    mobile: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteDeveloperSubscriptionVariables = {
  filter?: ModelSubscriptionDeveloperFilterInput | null,
};

export type OnDeleteDeveloperSubscription = {
  onDeleteDeveloper?:  {
    __typename: "Developer",
    accountId?: string | null,
    createdAt: string,
    developerId: string,
    email?: string | null,
    name?: string | null,
    phone?: string | null,
    projects?:  {
      __typename: "ModelProjectConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    website?: string | null,
  } | null,
};

export type OnDeleteInvestmentPlanSubscriptionVariables = {
  filter?: ModelSubscriptionInvestmentPlanFilterInput | null,
};

export type OnDeleteInvestmentPlanSubscription = {
  onDeleteInvestmentPlan?:  {
    __typename: "InvestmentPlan",
    assets?:  {
      __typename: "ModelAssetConnection",
      nextToken?: string | null,
    } | null,
    comments?:  {
      __typename: "ModelCommentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customer?:  {
      __typename: "Customer",
      abn?: string | null,
      accountId?: string | null,
      createdAt: string,
      customerId: string,
      email: string,
      fullName: string,
      legalEntityId?: string | null,
      mobile: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    customerId?: string | null,
    investmentPlanId: string,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    notes?: string | null,
    properties?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    sops?:  {
      __typename: "ModelSopConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteLeadSubscriptionVariables = {
  filter?: ModelSubscriptionLeadFilterInput | null,
};

export type OnDeleteLeadSubscription = {
  onDeleteLead?:  {
    __typename: "Lead",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    createdDate: string,
    leadId: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteLegalEntitySubscriptionVariables = {
  filter?: ModelSubscriptionLegalEntityFilterInput | null,
};

export type OnDeleteLegalEntitySubscription = {
  onDeleteLegalEntity?:  {
    __typename: "LegalEntity",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email?: string | null,
    investmentPlans?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    legalEntityId: string,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteLenderSubscriptionVariables = {
  filter?: ModelSubscriptionLenderFilterInput | null,
};

export type OnDeleteLenderSubscription = {
  onDeleteLender?:  {
    __typename: "Lender",
    abn?: string | null,
    account?: string | null,
    address?: string | null,
    createdAt: string,
    email: string,
    lenderId: string,
    loans?:  {
      __typename: "ModelLoanConnection",
      nextToken?: string | null,
    } | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteLoanSubscriptionVariables = {
  filter?: ModelSubscriptionLoanFilterInput | null,
};

export type OnDeleteLoanSubscription = {
  onDeleteLoan?:  {
    __typename: "Loan",
    cashInjection?: number | null,
    createdAt: string,
    fixedInterestRate?: number | null,
    fixedInterestRateExpiration?: string | null,
    floatingInterestRate?: number | null,
    lender?:  {
      __typename: "Lender",
      abn?: string | null,
      account?: string | null,
      address?: string | null,
      createdAt: string,
      email: string,
      lenderId: string,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    lenderId?: string | null,
    lmi?: number | null,
    loanId: string,
    loanRepayments?:  {
      __typename: "ModelLoanRepaymentConnection",
      nextToken?: string | null,
    } | null,
    monthlyPayment: number,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    type?: string | null,
    updatedAt: string,
    value: number,
    years: number,
  } | null,
};

export type OnDeleteLoanRepaymentSubscriptionVariables = {
  filter?: ModelSubscriptionLoanRepaymentFilterInput | null,
};

export type OnDeleteLoanRepaymentSubscription = {
  onDeleteLoanRepayment?:  {
    __typename: "LoanRepayment",
    createdAt: string,
    interest: number,
    interestOnly: number,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    loanRepaymentId: string,
    monthlyPayment: number,
    principalPlusInterest: number,
    updatedAt: string,
  } | null,
};

export type OnDeleteMembershipSubscriptionVariables = {
  filter?: ModelSubscriptionMembershipFilterInput | null,
};

export type OnDeleteMembershipSubscription = {
  onDeleteMembership?:  {
    __typename: "Membership",
    accounts?:  {
      __typename: "ModelAccountConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    credits?: number | null,
    membershipId: string,
    name?: MembershipName | null,
    priceAUD: number,
    updatedAt: string,
  } | null,
};

export type OnDeletePaymentHistorySubscriptionVariables = {
  filter?: ModelSubscriptionPaymentHistoryFilterInput | null,
};

export type OnDeletePaymentHistorySubscription = {
  onDeletePaymentHistory?:  {
    __typename: "PaymentHistory",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    amount: number,
    createdAt: string,
    date: string,
    paid: boolean,
    paymentHistoryId: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteProjectSubscriptionVariables = {
  filter?: ModelSubscriptionProjectFilterInput | null,
};

export type OnDeleteProjectSubscription = {
  onDeleteProject?:  {
    __typename: "Project",
    address: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    developerId?: string | null,
    developers?:  {
      __typename: "Developer",
      accountId?: string | null,
      createdAt: string,
      developerId: string,
      email?: string | null,
      name?: string | null,
      phone?: string | null,
      updatedAt: string,
      website?: string | null,
    } | null,
    name: string,
    projectId: string,
    properties?:  {
      __typename: "ModelPropertyConnection",
      nextToken?: string | null,
    } | null,
    units?: number | null,
    updatedAt: string,
  } | null,
};

export type OnDeletePropertySubscriptionVariables = {
  filter?: ModelSubscriptionPropertyFilterInput | null,
};

export type OnDeletePropertySubscription = {
  onDeleteProperty?:  {
    __typename: "Property",
    address: string,
    airCon?: boolean | null,
    balcony?: boolean | null,
    bathrooms?: number | null,
    bedrooms?: number | null,
    createdAt: string,
    garage?: number | null,
    garden?: boolean | null,
    investmentPlan?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    openLiving?: boolean | null,
    parking?: number | null,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    propertyId: string,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    propertyReports?:  {
      __typename: "ModelPropertyReportConnection",
      nextToken?: string | null,
    } | null,
    sale?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    sizeSquareMeters?: number | null,
    type?: PropertyType | null,
    updatedAt: string,
    value?: number | null,
  } | null,
};

export type OnDeletePropertyLoanSubscriptionVariables = {
  filter?: ModelSubscriptionPropertyLoanFilterInput | null,
};

export type OnDeletePropertyLoanSubscription = {
  onDeletePropertyLoan?:  {
    __typename: "PropertyLoan",
    createdAt: string,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyLoanId: string,
    updatedAt: string,
  } | null,
};

export type OnDeletePropertyReportSubscriptionVariables = {
  filter?: ModelSubscriptionPropertyReportFilterInput | null,
};

export type OnDeletePropertyReportSubscription = {
  onDeletePropertyReport?:  {
    __typename: "PropertyReport",
    createdAt: string,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyReportId: string,
    rentalExpenses?:  {
      __typename: "ModelRentalExpenseConnection",
      nextToken?: string | null,
    } | null,
    rentalIncomes?:  {
      __typename: "ModelRentalIncomeConnection",
      nextToken?: string | null,
    } | null,
    totalMonthlyPayments?:  {
      __typename: "ModelTotalMonthlyPaymentConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    upfrontCosts?:  {
      __typename: "ModelUpfrontCostConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnDeleteRentalExpenseSubscriptionVariables = {
  filter?: ModelSubscriptionRentalExpenseFilterInput | null,
};

export type OnDeleteRentalExpenseSubscription = {
  onDeleteRentalExpense?:  {
    __typename: "RentalExpense",
    amount?: number | null,
    createdAt: string,
    expense?: string | null,
    frequency?: string | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalExpenseId: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteRentalIncomeSubscriptionVariables = {
  filter?: ModelSubscriptionRentalIncomeFilterInput | null,
};

export type OnDeleteRentalIncomeSubscription = {
  onDeleteRentalIncome?:  {
    __typename: "RentalIncome",
    createdAt: string,
    fee?: number | null,
    grossIncome?: number | null,
    netIncome?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalIncomeId: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteSaleSubscriptionVariables = {
  filter?: ModelSubscriptionSaleFilterInput | null,
};

export type OnDeleteSaleSubscription = {
  onDeleteSale?:  {
    __typename: "Sale",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    saleId: string,
    saleValue?: number | null,
    soldOnDate?: string | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteSopSubscriptionVariables = {
  filter?: ModelSubscriptionSopFilterInput | null,
};

export type OnDeleteSopSubscription = {
  onDeleteSop?:  {
    __typename: "Sop",
    abn: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    name: string,
    sopId: string,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteTodoSubscriptionVariables = {
  filter?: ModelSubscriptionTodoFilterInput | null,
  owner?: string | null,
};

export type OnDeleteTodoSubscription = {
  onDeleteTodo?:  {
    __typename: "Todo",
    account?: string | null,
    content?: string | null,
    createdAt: string,
    id: string,
    name?: string | null,
    owner?: string | null,
    updatedAt: string,
    user?: string | null,
  } | null,
};

export type OnDeleteTotalMonthlyPaymentSubscriptionVariables = {
  filter?: ModelSubscriptionTotalMonthlyPaymentFilterInput | null,
};

export type OnDeleteTotalMonthlyPaymentSubscription = {
  onDeleteTotalMonthlyPayment?:  {
    __typename: "TotalMonthlyPayment",
    createdAt: string,
    interest?: number | null,
    principal?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    total?: number | null,
    totalMonthlyPaymentId: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteUpfrontCostSubscriptionVariables = {
  filter?: ModelSubscriptionUpfrontCostFilterInput | null,
};

export type OnDeleteUpfrontCostSubscription = {
  onDeleteUpfrontCost?:  {
    __typename: "UpfrontCost",
    adjustment?: string | null,
    conveyancing?: number | null,
    createdAt: string,
    deposit?: number | null,
    engagementFee?: number | null,
    petsAndBuildingReport?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    stampDuty?: number | null,
    strataReport?: number | null,
    updatedAt: string,
    upfrontCostId: string,
  } | null,
};

export type OnDeleteUserSubscriptionVariables = {
  filter?: ModelSubscriptionUserFilterInput | null,
};

export type OnDeleteUserSubscription = {
  onDeleteUser?:  {
    __typename: "User",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    email: string,
    lastName: string,
    mobile?: string | null,
    name: string,
    profilePicture?: string | null,
    role?: UserRole | null,
    updatedAt: string,
    userId: string,
  } | null,
};

export type OnUpdateAccountSubscriptionVariables = {
  filter?: ModelSubscriptionAccountFilterInput | null,
};

export type OnUpdateAccountSubscription = {
  onUpdateAccount?:  {
    __typename: "Account",
    abn?: string | null,
    accountId: string,
    accountType?: AccountAccountType | null,
    agencies?:  {
      __typename: "ModelAgencyConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email: string,
    legalEntities?:  {
      __typename: "ModelLegalEntityConnection",
      nextToken?: string | null,
    } | null,
    membership?:  {
      __typename: "Membership",
      createdAt: string,
      credits?: number | null,
      membershipId: string,
      name?: MembershipName | null,
      priceAUD: number,
      updatedAt: string,
    } | null,
    membershipId?: string | null,
    mobile?: string | null,
    name: string,
    paymentHistory?:  {
      __typename: "ModelPaymentHistoryConnection",
      nextToken?: string | null,
    } | null,
    phone?: string | null,
    remainingCredits?: number | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnUpdateAgencySubscriptionVariables = {
  filter?: ModelSubscriptionAgencyFilterInput | null,
  owner?: string | null,
};

export type OnUpdateAgencySubscription = {
  onUpdateAgency?:  {
    __typename: "Agency",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    accountType?: AgencyAccountType | null,
    address?: string | null,
    agencyId: string,
    agents?:  {
      __typename: "ModelAgentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    isBranch?: boolean | null,
    logo?: string | null,
    name: string,
    owner?: string | null,
    parentAgencyId?: string | null,
    phone: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateAgentSubscriptionVariables = {
  filter?: ModelSubscriptionAgentFilterInput | null,
};

export type OnUpdateAgentSubscription = {
  onUpdateAgent?:  {
    __typename: "Agent",
    agency?:  {
      __typename: "Agency",
      abn: string,
      accountId?: string | null,
      accountType?: AgencyAccountType | null,
      address?: string | null,
      agencyId: string,
      createdAt: string,
      email: string,
      isBranch?: boolean | null,
      logo?: string | null,
      name: string,
      owner?: string | null,
      parentAgencyId?: string | null,
      phone: string,
      updatedAt: string,
    } | null,
    agencyId?: string | null,
    agentId: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email: string,
    fullName: string,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    mobile?: string | null,
    phone?: string | null,
    photo?: string | null,
    sales?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateAssetSubscriptionVariables = {
  filter?: ModelSubscriptionAssetFilterInput | null,
};

export type OnUpdateAssetSubscription = {
  onUpdateAsset?:  {
    __typename: "Asset",
    assetId: string,
    createdAt: string,
    description?: string | null,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    notes?: string | null,
    percentageYearlyAppreciation?: number | null,
    type: string,
    updatedAt: string,
    value: number,
  } | null,
};

export type OnUpdateAssignmentSubscriptionVariables = {
  filter?: ModelSubscriptionAssignmentFilterInput | null,
};

export type OnUpdateAssignmentSubscription = {
  onUpdateAssignment?:  {
    __typename: "Assignment",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    assignmentId: string,
    createdAt: string,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateBrokerSubscriptionVariables = {
  filter?: ModelSubscriptionBrokerFilterInput | null,
};

export type OnUpdateBrokerSubscription = {
  onUpdateBroker?:  {
    __typename: "Broker",
    abn?: string | null,
    brokerId: string,
    brokerage?:  {
      __typename: "Brokerage",
      abn?: string | null,
      account?: string | null,
      brokerageId: string,
      createdAt: string,
      email?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    brokerageId?: string | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateBrokerageSubscriptionVariables = {
  filter?: ModelSubscriptionBrokerageFilterInput | null,
};

export type OnUpdateBrokerageSubscription = {
  onUpdateBrokerage?:  {
    __typename: "Brokerage",
    abn?: string | null,
    account?: string | null,
    brokerageId: string,
    brokers?:  {
      __typename: "ModelBrokerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    email?: string | null,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateCommentSubscriptionVariables = {
  filter?: ModelSubscriptionCommentFilterInput | null,
};

export type OnUpdateCommentSubscription = {
  onUpdateComment?:  {
    __typename: "Comment",
    commentId: string,
    content: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    post?: string | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateCustomerSubscriptionVariables = {
  filter?: ModelSubscriptionCustomerFilterInput | null,
};

export type OnUpdateCustomerSubscription = {
  onUpdateCustomer?:  {
    __typename: "Customer",
    abn?: string | null,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    customerId: string,
    email: string,
    fullName: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    mobile: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateDeveloperSubscriptionVariables = {
  filter?: ModelSubscriptionDeveloperFilterInput | null,
};

export type OnUpdateDeveloperSubscription = {
  onUpdateDeveloper?:  {
    __typename: "Developer",
    accountId?: string | null,
    createdAt: string,
    developerId: string,
    email?: string | null,
    name?: string | null,
    phone?: string | null,
    projects?:  {
      __typename: "ModelProjectConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    website?: string | null,
  } | null,
};

export type OnUpdateInvestmentPlanSubscriptionVariables = {
  filter?: ModelSubscriptionInvestmentPlanFilterInput | null,
};

export type OnUpdateInvestmentPlanSubscription = {
  onUpdateInvestmentPlan?:  {
    __typename: "InvestmentPlan",
    assets?:  {
      __typename: "ModelAssetConnection",
      nextToken?: string | null,
    } | null,
    comments?:  {
      __typename: "ModelCommentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    customer?:  {
      __typename: "Customer",
      abn?: string | null,
      accountId?: string | null,
      createdAt: string,
      customerId: string,
      email: string,
      fullName: string,
      legalEntityId?: string | null,
      mobile: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    customerId?: string | null,
    investmentPlanId: string,
    legalEntity?:  {
      __typename: "LegalEntity",
      abn: string,
      accountId: string,
      createdAt: string,
      email?: string | null,
      legalEntityId: string,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      status: string,
      type: string,
      updatedAt: string,
    } | null,
    legalEntityId?: string | null,
    notes?: string | null,
    properties?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    sops?:  {
      __typename: "ModelSopConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateLeadSubscriptionVariables = {
  filter?: ModelSubscriptionLeadFilterInput | null,
};

export type OnUpdateLeadSubscription = {
  onUpdateLead?:  {
    __typename: "Lead",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    createdDate: string,
    leadId: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateLegalEntitySubscriptionVariables = {
  filter?: ModelSubscriptionLegalEntityFilterInput | null,
};

export type OnUpdateLegalEntitySubscription = {
  onUpdateLegalEntity?:  {
    __typename: "LegalEntity",
    abn: string,
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    createdAt: string,
    customers?:  {
      __typename: "ModelCustomerConnection",
      nextToken?: string | null,
    } | null,
    email?: string | null,
    investmentPlans?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    legalEntityId: string,
    mobile?: string | null,
    name: string,
    phone?: string | null,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateLenderSubscriptionVariables = {
  filter?: ModelSubscriptionLenderFilterInput | null,
};

export type OnUpdateLenderSubscription = {
  onUpdateLender?:  {
    __typename: "Lender",
    abn?: string | null,
    account?: string | null,
    address?: string | null,
    createdAt: string,
    email: string,
    lenderId: string,
    loans?:  {
      __typename: "ModelLoanConnection",
      nextToken?: string | null,
    } | null,
    name: string,
    phone?: string | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateLoanSubscriptionVariables = {
  filter?: ModelSubscriptionLoanFilterInput | null,
};

export type OnUpdateLoanSubscription = {
  onUpdateLoan?:  {
    __typename: "Loan",
    cashInjection?: number | null,
    createdAt: string,
    fixedInterestRate?: number | null,
    fixedInterestRateExpiration?: string | null,
    floatingInterestRate?: number | null,
    lender?:  {
      __typename: "Lender",
      abn?: string | null,
      account?: string | null,
      address?: string | null,
      createdAt: string,
      email: string,
      lenderId: string,
      name: string,
      phone?: string | null,
      updatedAt: string,
    } | null,
    lenderId?: string | null,
    lmi?: number | null,
    loanId: string,
    loanRepayments?:  {
      __typename: "ModelLoanRepaymentConnection",
      nextToken?: string | null,
    } | null,
    monthlyPayment: number,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    type?: string | null,
    updatedAt: string,
    value: number,
    years: number,
  } | null,
};

export type OnUpdateLoanRepaymentSubscriptionVariables = {
  filter?: ModelSubscriptionLoanRepaymentFilterInput | null,
};

export type OnUpdateLoanRepaymentSubscription = {
  onUpdateLoanRepayment?:  {
    __typename: "LoanRepayment",
    createdAt: string,
    interest: number,
    interestOnly: number,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    loanRepaymentId: string,
    monthlyPayment: number,
    principalPlusInterest: number,
    updatedAt: string,
  } | null,
};

export type OnUpdateMembershipSubscriptionVariables = {
  filter?: ModelSubscriptionMembershipFilterInput | null,
};

export type OnUpdateMembershipSubscription = {
  onUpdateMembership?:  {
    __typename: "Membership",
    accounts?:  {
      __typename: "ModelAccountConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    credits?: number | null,
    membershipId: string,
    name?: MembershipName | null,
    priceAUD: number,
    updatedAt: string,
  } | null,
};

export type OnUpdatePaymentHistorySubscriptionVariables = {
  filter?: ModelSubscriptionPaymentHistoryFilterInput | null,
};

export type OnUpdatePaymentHistorySubscription = {
  onUpdatePaymentHistory?:  {
    __typename: "PaymentHistory",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId: string,
    amount: number,
    createdAt: string,
    date: string,
    paid: boolean,
    paymentHistoryId: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateProjectSubscriptionVariables = {
  filter?: ModelSubscriptionProjectFilterInput | null,
};

export type OnUpdateProjectSubscription = {
  onUpdateProject?:  {
    __typename: "Project",
    address: string,
    assignments?:  {
      __typename: "ModelAssignmentConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    developerId?: string | null,
    developers?:  {
      __typename: "Developer",
      accountId?: string | null,
      createdAt: string,
      developerId: string,
      email?: string | null,
      name?: string | null,
      phone?: string | null,
      updatedAt: string,
      website?: string | null,
    } | null,
    name: string,
    projectId: string,
    properties?:  {
      __typename: "ModelPropertyConnection",
      nextToken?: string | null,
    } | null,
    units?: number | null,
    updatedAt: string,
  } | null,
};

export type OnUpdatePropertySubscriptionVariables = {
  filter?: ModelSubscriptionPropertyFilterInput | null,
};

export type OnUpdatePropertySubscription = {
  onUpdateProperty?:  {
    __typename: "Property",
    address: string,
    airCon?: boolean | null,
    balcony?: boolean | null,
    bathrooms?: number | null,
    bedrooms?: number | null,
    createdAt: string,
    garage?: number | null,
    garden?: boolean | null,
    investmentPlan?:  {
      __typename: "ModelInvestmentPlanConnection",
      nextToken?: string | null,
    } | null,
    leads?:  {
      __typename: "ModelLeadConnection",
      nextToken?: string | null,
    } | null,
    openLiving?: boolean | null,
    parking?: number | null,
    project?:  {
      __typename: "Project",
      address: string,
      createdAt: string,
      developerId?: string | null,
      name: string,
      projectId: string,
      units?: number | null,
      updatedAt: string,
    } | null,
    projectId?: string | null,
    propertyId: string,
    propertyLoans?:  {
      __typename: "ModelPropertyLoanConnection",
      nextToken?: string | null,
    } | null,
    propertyReports?:  {
      __typename: "ModelPropertyReportConnection",
      nextToken?: string | null,
    } | null,
    sale?:  {
      __typename: "ModelSaleConnection",
      nextToken?: string | null,
    } | null,
    sizeSquareMeters?: number | null,
    type?: PropertyType | null,
    updatedAt: string,
    value?: number | null,
  } | null,
};

export type OnUpdatePropertyLoanSubscriptionVariables = {
  filter?: ModelSubscriptionPropertyLoanFilterInput | null,
};

export type OnUpdatePropertyLoanSubscription = {
  onUpdatePropertyLoan?:  {
    __typename: "PropertyLoan",
    createdAt: string,
    loan?:  {
      __typename: "Loan",
      cashInjection?: number | null,
      createdAt: string,
      fixedInterestRate?: number | null,
      fixedInterestRateExpiration?: string | null,
      floatingInterestRate?: number | null,
      lenderId?: string | null,
      lmi?: number | null,
      loanId: string,
      monthlyPayment: number,
      type?: string | null,
      updatedAt: string,
      value: number,
      years: number,
    } | null,
    loanId?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyLoanId: string,
    updatedAt: string,
  } | null,
};

export type OnUpdatePropertyReportSubscriptionVariables = {
  filter?: ModelSubscriptionPropertyReportFilterInput | null,
};

export type OnUpdatePropertyReportSubscription = {
  onUpdatePropertyReport?:  {
    __typename: "PropertyReport",
    createdAt: string,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    propertyReportId: string,
    rentalExpenses?:  {
      __typename: "ModelRentalExpenseConnection",
      nextToken?: string | null,
    } | null,
    rentalIncomes?:  {
      __typename: "ModelRentalIncomeConnection",
      nextToken?: string | null,
    } | null,
    totalMonthlyPayments?:  {
      __typename: "ModelTotalMonthlyPaymentConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    upfrontCosts?:  {
      __typename: "ModelUpfrontCostConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnUpdateRentalExpenseSubscriptionVariables = {
  filter?: ModelSubscriptionRentalExpenseFilterInput | null,
};

export type OnUpdateRentalExpenseSubscription = {
  onUpdateRentalExpense?:  {
    __typename: "RentalExpense",
    amount?: number | null,
    createdAt: string,
    expense?: string | null,
    frequency?: string | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalExpenseId: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateRentalIncomeSubscriptionVariables = {
  filter?: ModelSubscriptionRentalIncomeFilterInput | null,
};

export type OnUpdateRentalIncomeSubscription = {
  onUpdateRentalIncome?:  {
    __typename: "RentalIncome",
    createdAt: string,
    fee?: number | null,
    grossIncome?: number | null,
    netIncome?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    rentalIncomeId: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateSaleSubscriptionVariables = {
  filter?: ModelSubscriptionSaleFilterInput | null,
};

export type OnUpdateSaleSubscription = {
  onUpdateSale?:  {
    __typename: "Sale",
    agent?:  {
      __typename: "Agent",
      agencyId?: string | null,
      agentId: string,
      createdAt: string,
      email: string,
      fullName: string,
      mobile?: string | null,
      phone?: string | null,
      photo?: string | null,
      updatedAt: string,
    } | null,
    agentId?: string | null,
    createdAt: string,
    notes?: string | null,
    property?:  {
      __typename: "Property",
      address: string,
      airCon?: boolean | null,
      balcony?: boolean | null,
      bathrooms?: number | null,
      bedrooms?: number | null,
      createdAt: string,
      garage?: number | null,
      garden?: boolean | null,
      openLiving?: boolean | null,
      parking?: number | null,
      projectId?: string | null,
      propertyId: string,
      sizeSquareMeters?: number | null,
      type?: PropertyType | null,
      updatedAt: string,
      value?: number | null,
    } | null,
    propertyId?: string | null,
    saleId: string,
    saleValue?: number | null,
    soldOnDate?: string | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateSopSubscriptionVariables = {
  filter?: ModelSubscriptionSopFilterInput | null,
};

export type OnUpdateSopSubscription = {
  onUpdateSop?:  {
    __typename: "Sop",
    abn: string,
    createdAt: string,
    investmentPlan?:  {
      __typename: "InvestmentPlan",
      createdAt: string,
      customerId?: string | null,
      investmentPlanId: string,
      legalEntityId?: string | null,
      notes?: string | null,
      propertyId?: string | null,
      updatedAt: string,
    } | null,
    investmentPlanId?: string | null,
    name: string,
    sopId: string,
    status: string,
    type: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateTodoSubscriptionVariables = {
  filter?: ModelSubscriptionTodoFilterInput | null,
  owner?: string | null,
};

export type OnUpdateTodoSubscription = {
  onUpdateTodo?:  {
    __typename: "Todo",
    account?: string | null,
    content?: string | null,
    createdAt: string,
    id: string,
    name?: string | null,
    owner?: string | null,
    updatedAt: string,
    user?: string | null,
  } | null,
};

export type OnUpdateTotalMonthlyPaymentSubscriptionVariables = {
  filter?: ModelSubscriptionTotalMonthlyPaymentFilterInput | null,
};

export type OnUpdateTotalMonthlyPaymentSubscription = {
  onUpdateTotalMonthlyPayment?:  {
    __typename: "TotalMonthlyPayment",
    createdAt: string,
    interest?: number | null,
    principal?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    total?: number | null,
    totalMonthlyPaymentId: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateUpfrontCostSubscriptionVariables = {
  filter?: ModelSubscriptionUpfrontCostFilterInput | null,
};

export type OnUpdateUpfrontCostSubscription = {
  onUpdateUpfrontCost?:  {
    __typename: "UpfrontCost",
    adjustment?: string | null,
    conveyancing?: number | null,
    createdAt: string,
    deposit?: number | null,
    engagementFee?: number | null,
    petsAndBuildingReport?: number | null,
    propertyReport?:  {
      __typename: "PropertyReport",
      createdAt: string,
      propertyId?: string | null,
      propertyReportId: string,
      updatedAt: string,
    } | null,
    propertyReportId?: string | null,
    stampDuty?: number | null,
    strataReport?: number | null,
    updatedAt: string,
    upfrontCostId: string,
  } | null,
};

export type OnUpdateUserSubscriptionVariables = {
  filter?: ModelSubscriptionUserFilterInput | null,
};

export type OnUpdateUserSubscription = {
  onUpdateUser?:  {
    __typename: "User",
    account?:  {
      __typename: "Account",
      abn?: string | null,
      accountId: string,
      accountType?: AccountAccountType | null,
      createdAt: string,
      email: string,
      membershipId?: string | null,
      mobile?: string | null,
      name: string,
      phone?: string | null,
      remainingCredits?: number | null,
      updatedAt: string,
    } | null,
    accountId?: string | null,
    createdAt: string,
    email: string,
    lastName: string,
    mobile?: string | null,
    name: string,
    profilePicture?: string | null,
    role?: UserRole | null,
    updatedAt: string,
    userId: string,
  } | null,
};
