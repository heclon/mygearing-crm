-- MyGearing Database Schema
-- Complete schema for property investment management platform
--
-- IMPORTANT: This migration must be run in Supabase SQL Editor, not local PostgreSQL!
-- The pg_graphql extension is only available in Supabase-managed databases.
--
-- To run this migration:
-- 1. Go to Supabase Dashboard → SQL Editor
-- 2. Copy and paste this entire file
-- 3. Click RUN
--
-- DO NOT run this in DBeaver or local PostgreSQL - pg_graphql extension won't be available!

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_graphql"; -- Supabase-only extension

-- =====================================================
-- CUSTOM TYPES & ENUMS
-- =====================================================

CREATE TYPE account_type AS ENUM ('INDIVIDUAL', 'COMPANY', 'TRUST', 'SMSF');
CREATE TYPE user_role AS ENUM ('ADMINISTRATORS', 'MANAGERS', 'AGENTS', 'CUSTOMERS');
CREATE TYPE property_type AS ENUM ('HOUSE', 'APARTMENT', 'TOWNHOUSE', 'LAND', 'COMMERCIAL', 'INDUSTRIAL', 'RETAIL', 'OFFICE');
CREATE TYPE project_status AS ENUM ('PLANNING', 'UNDER_CONSTRUCTION', 'COMPLETED');
CREATE TYPE membership_type AS ENUM ('INVESTOR', 'AGENCY', 'BUSINESS');

-- =====================================================
-- CORE TABLES
-- =====================================================

-- Memberships (no dependencies)
CREATE TABLE memberships (
  membership_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name membership_type NOT NULL,
  price_aud DECIMAL(10,2) NOT NULL,
  credits INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Accounts (references Memberships)
CREATE TABLE accounts (
  account_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  abn VARCHAR(11),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  mobile VARCHAR(50),
  account_type account_type,
  remaining_credits INTEGER DEFAULT 0,
  membership_id UUID REFERENCES memberships(membership_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_accounts_membership ON accounts(membership_id);

-- Users (references Accounts and auth.users)
CREATE TABLE users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  mobile VARCHAR(50),
  profile_picture TEXT,
  role user_role DEFAULT 'AGENTS',
  account_id UUID REFERENCES accounts(account_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_account ON users(account_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- Agencies (references Accounts)
CREATE TABLE agencies (
  agency_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  account_id UUID REFERENCES accounts(account_id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  account_type account_type,
  email VARCHAR(255) NOT NULL,
  abn VARCHAR(11) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  logo TEXT,
  address TEXT,
  is_branch BOOLEAN DEFAULT FALSE,
  parent_agency_id UUID REFERENCES agencies(agency_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_agencies_account ON agencies(account_id);
CREATE INDEX idx_agencies_parent ON agencies(parent_agency_id);

-- Agents (references Agencies)
CREATE TABLE agents (
  agent_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  mobile VARCHAR(50),
  email VARCHAR(255) NOT NULL,
  photo TEXT,
  agency_id UUID REFERENCES agencies(agency_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_agents_agency ON agents(agency_id);
CREATE INDEX idx_agents_email ON agents(email);

-- Developers
CREATE TABLE developers (
  developer_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  account_id UUID,
  name VARCHAR(255),
  phone VARCHAR(50),
  email VARCHAR(255),
  website TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_developers_account ON developers(account_id);

-- Projects (references Developers)
CREATE TABLE projects (
  project_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  units INTEGER,
  status project_status,
  developer_id UUID REFERENCES developers(developer_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_projects_developer ON projects(developer_id);
CREATE INDEX idx_projects_status ON projects(status);

-- Properties (references Projects)
CREATE TABLE properties (
  property_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  street_number VARCHAR(50),
  street_name VARCHAR(255),
  suburb VARCHAR(255),
  state VARCHAR(50),
  postcode VARCHAR(10),
  country VARCHAR(100),
  bedrooms INTEGER,
  bathrooms INTEGER,
  car_spaces INTEGER,
  land_size DECIMAL(10,2),
  floor_area DECIMAL(10,2),
  property_type property_type,
  project_id UUID REFERENCES projects(project_id) ON DELETE SET NULL,
  lot_number VARCHAR(50),
  is_commercial BOOLEAN DEFAULT FALSE,
  commercial_type VARCHAR(100),
  commercial_area DECIMAL(10,2),
  zoning VARCHAR(100),
  tenancy VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_properties_project ON properties(project_id);
CREATE INDEX idx_properties_type ON properties(property_type);
CREATE INDEX idx_properties_suburb ON properties(suburb);

-- Assignments (references Projects and Agents)
CREATE TABLE assignments (
  assignment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(project_id) ON DELETE CASCADE,
  agent_id UUID REFERENCES agents(agent_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_assignments_project ON assignments(project_id);
CREATE INDEX idx_assignments_agent ON assignments(agent_id);

-- Sales (references Agents and Properties)
CREATE TABLE sales (
  sale_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  notes TEXT,
  sold_on_date DATE,
  sale_value DECIMAL(15,2),
  agent_id UUID REFERENCES agents(agent_id) ON DELETE SET NULL,
  property_id UUID REFERENCES properties(property_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sales_agent ON sales(agent_id);
CREATE INDEX idx_sales_property ON sales(property_id);
CREATE INDEX idx_sales_date ON sales(sold_on_date);

-- Leads (references Agents)
CREATE TABLE leads (
  lead_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  notes TEXT,
  agent_id UUID REFERENCES agents(agent_id) ON DELETE SET NULL,
  created_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_leads_agent ON leads(agent_id);
CREATE INDEX idx_leads_date ON leads(created_date);

-- Legal Entities (references Accounts)
CREATE TABLE legal_entities (
  legal_entity_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255),
  abn VARCHAR(11),
  account_id UUID REFERENCES accounts(account_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_legal_entities_account ON legal_entities(account_id);

-- Customers (references Accounts and Legal Entities)
CREATE TABLE customers (
  customer_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  account_id UUID REFERENCES accounts(account_id) ON DELETE CASCADE,
  full_name VARCHAR(255) NOT NULL,
  abn VARCHAR(11),
  phone VARCHAR(50),
  mobile VARCHAR(50) NOT NULL,
  email VARCHAR(255) NOT NULL,
  legal_entity_id UUID REFERENCES legal_entities(legal_entity_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_customers_account ON customers(account_id);
CREATE INDEX idx_customers_legal_entity ON customers(legal_entity_id);
CREATE INDEX idx_customers_email ON customers(email);

-- Investment Plans (references Customers, Legal Entities, Properties)
CREATE TABLE investment_plans (
  investment_plan_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID REFERENCES customers(customer_id) ON DELETE CASCADE,
  legal_entity_id UUID REFERENCES legal_entities(legal_entity_id) ON DELETE SET NULL,
  notes TEXT,
  property_id UUID REFERENCES properties(property_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_investment_plans_customer ON investment_plans(customer_id);
CREATE INDEX idx_investment_plans_legal_entity ON investment_plans(legal_entity_id);
CREATE INDEX idx_investment_plans_property ON investment_plans(property_id);

-- Assets (references Investment Plans)
CREATE TABLE assets (
  asset_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type VARCHAR(100),
  description TEXT,
  value DECIMAL(15,2),
  investment_plan_id UUID REFERENCES investment_plans(investment_plan_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_assets_investment_plan ON assets(investment_plan_id);

-- Comments (references Investment Plans)
CREATE TABLE comments (
  comment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post TEXT,
  content TEXT,
  investment_plan_id UUID REFERENCES investment_plans(investment_plan_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_comments_investment_plan ON comments(investment_plan_id);

-- SOPs (references Investment Plans)
CREATE TABLE sops (
  sop_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255),
  abn VARCHAR(11),
  status VARCHAR(50),
  investment_plan_id UUID REFERENCES investment_plans(investment_plan_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sops_investment_plan ON sops(investment_plan_id);

-- Lenders
CREATE TABLE lenders (
  lender_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  account VARCHAR(255),
  name VARCHAR(255) NOT NULL,
  abn VARCHAR(11),
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_lenders_email ON lenders(email);

-- Loans (references Lenders)
CREATE TABLE loans (
  loan_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255),
  amount DECIMAL(15,2),
  interest_rate DECIMAL(5,2),
  loan_type VARCHAR(100),
  lender_id UUID REFERENCES lenders(lender_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_loans_lender ON loans(lender_id);

-- Property Loans (junction table for Properties and Loans)
CREATE TABLE property_loans (
  property_loan_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  loan_id UUID REFERENCES loans(loan_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(property_id, loan_id)
);

CREATE INDEX idx_property_loans_property ON property_loans(property_id);
CREATE INDEX idx_property_loans_loan ON property_loans(loan_id);

-- Loan Repayments (references Loans)
CREATE TABLE loan_repayments (
  loan_repayment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  amount DECIMAL(15,2),
  date DATE,
  loan_id UUID REFERENCES loans(loan_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_loan_repayments_loan ON loan_repayments(loan_id);
CREATE INDEX idx_loan_repayments_date ON loan_repayments(date);

-- Brokerages
CREATE TABLE brokerages (
  brokerage_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Brokers (references Brokerages)
CREATE TABLE brokers (
  broker_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255),
  brokerage_id UUID REFERENCES brokerages(brokerage_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_brokers_brokerage ON brokers(brokerage_id);

-- Property Reports (references Properties)
CREATE TABLE property_reports (
  property_report_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  report_data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_property_reports_property ON property_reports(property_id);

-- Rental Income (references Properties)
CREATE TABLE rental_incomes (
  rental_income_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  amount DECIMAL(15,2),
  frequency VARCHAR(50),
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_rental_incomes_property ON rental_incomes(property_id);

-- Rental Expenses (references Properties)
CREATE TABLE rental_expenses (
  rental_expense_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  amount DECIMAL(15,2),
  description TEXT,
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_rental_expenses_property ON rental_expenses(property_id);

-- Total Monthly Payments (references Properties)
CREATE TABLE total_monthly_payments (
  total_monthly_payment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  amount DECIMAL(15,2),
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_total_monthly_payments_property ON total_monthly_payments(property_id);

-- Upfront Costs (references Properties)
CREATE TABLE upfront_costs (
  upfront_cost_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  amount DECIMAL(15,2),
  description TEXT,
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_upfront_costs_property ON upfront_costs(property_id);

-- Payment History (references Accounts)
CREATE TABLE payment_history (
  payment_history_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  date DATE NOT NULL,
  amount DECIMAL(15,2) NOT NULL,
  paid BOOLEAN NOT NULL DEFAULT FALSE,
  account_id UUID NOT NULL REFERENCES accounts(account_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_payment_history_account ON payment_history(account_id);
CREATE INDEX idx_payment_history_date ON payment_history(date);

-- Todos (references Users)
CREATE TABLE todos (
  todo_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255),
  content TEXT,
  account VARCHAR(255),
  user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_todos_user ON todos(user_id);

-- =====================================================
-- TRIGGERS FOR UPDATED_AT
-- =====================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to all tables
CREATE TRIGGER update_memberships_updated_at BEFORE UPDATE ON memberships FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_accounts_updated_at BEFORE UPDATE ON accounts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_agencies_updated_at BEFORE UPDATE ON agencies FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_agents_updated_at BEFORE UPDATE ON agents FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_developers_updated_at BEFORE UPDATE ON developers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON properties FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_assignments_updated_at BEFORE UPDATE ON assignments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_sales_updated_at BEFORE UPDATE ON sales FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_leads_updated_at BEFORE UPDATE ON leads FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_legal_entities_updated_at BEFORE UPDATE ON legal_entities FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON customers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_investment_plans_updated_at BEFORE UPDATE ON investment_plans FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_assets_updated_at BEFORE UPDATE ON assets FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON comments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_sops_updated_at BEFORE UPDATE ON sops FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_lenders_updated_at BEFORE UPDATE ON lenders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_loans_updated_at BEFORE UPDATE ON loans FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_property_loans_updated_at BEFORE UPDATE ON property_loans FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_loan_repayments_updated_at BEFORE UPDATE ON loan_repayments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_brokerages_updated_at BEFORE UPDATE ON brokerages FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_brokers_updated_at BEFORE UPDATE ON brokers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_property_reports_updated_at BEFORE UPDATE ON property_reports FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_rental_incomes_updated_at BEFORE UPDATE ON rental_incomes FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_rental_expenses_updated_at BEFORE UPDATE ON rental_expenses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_total_monthly_payments_updated_at BEFORE UPDATE ON total_monthly_payments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_upfront_costs_updated_at BEFORE UPDATE ON upfront_costs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_payment_history_updated_at BEFORE UPDATE ON payment_history FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_todos_updated_at BEFORE UPDATE ON todos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

