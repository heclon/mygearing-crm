-- =====================================================
-- MyGearing Complete Database Setup
-- Single idempotent migration for auth + schema
-- =====================================================
--
-- This script sets up:
-- 1. PostgreSQL extensions
-- 2. Custom types and enums
-- 3. All database tables
-- 4. Auth provisioning trigger
-- 5. Indexes and constraints
--
-- Safe to run multiple times (idempotent)
-- Works on both local Supabase CLI and hosted instances
--
-- =====================================================

BEGIN;

--------------------------------------------------------------
-- EXTENSIONS
--------------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS "pg_graphql";
CREATE EXTENSION IF NOT EXISTS "pgcrypto"; -- Provides gen_random_uuid()

--------------------------------------------------------------
-- CUSTOM TYPES & ENUMS
--------------------------------------------------------------
DO $$ BEGIN
  CREATE TYPE account_type AS ENUM ('INDIVIDUAL', 'COMPANY', 'TRUST', 'SMSF');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('ADMINISTRATORS', 'MANAGERS', 'AGENTS', 'CUSTOMERS');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE property_type AS ENUM ('HOUSE', 'APARTMENT', 'TOWNHOUSE', 'LAND', 'COMMERCIAL', 'INDUSTRIAL', 'RETAIL', 'OFFICE');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE project_status AS ENUM ('PLANNING', 'UNDER_CONSTRUCTION', 'COMPLETED');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE membership_type AS ENUM ('INVESTOR', 'AGENCY', 'BUSINESS');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

--------------------------------------------------------------
-- CORE TABLES
--------------------------------------------------------------

-- Memberships
CREATE TABLE IF NOT EXISTS memberships (
  membership_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name membership_type NOT NULL,
  price_aud DECIMAL(10,2) NOT NULL,
  credits INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Accounts
CREATE TABLE IF NOT EXISTS accounts (
  account_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

-- Users (references auth.users)
CREATE TABLE IF NOT EXISTS users (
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

-- Agencies
CREATE TABLE IF NOT EXISTS agencies (
  agency_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

-- Agents
CREATE TABLE IF NOT EXISTS agents (
  agent_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  mobile VARCHAR(50),
  email VARCHAR(255) NOT NULL,
  photo TEXT,
  agency_id UUID REFERENCES agencies(agency_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Developers
CREATE TABLE IF NOT EXISTS developers (
  developer_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID,
  name VARCHAR(255),
  phone VARCHAR(50),
  email VARCHAR(255),
  website TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects
CREATE TABLE IF NOT EXISTS projects (
  project_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  units INTEGER,
  status project_status,
  developer_id UUID REFERENCES developers(developer_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Properties
CREATE TABLE IF NOT EXISTS properties (
  property_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

-- Assignments
CREATE TABLE IF NOT EXISTS assignments (
  assignment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(project_id) ON DELETE CASCADE,
  agent_id UUID REFERENCES agents(agent_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sales
CREATE TABLE IF NOT EXISTS sales (
  sale_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  notes TEXT,
  sold_on_date DATE,
  sale_value DECIMAL(15,2),
  agent_id UUID REFERENCES agents(agent_id) ON DELETE SET NULL,
  property_id UUID REFERENCES properties(property_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Leads
CREATE TABLE IF NOT EXISTS leads (
  lead_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  notes TEXT,
  agent_id UUID REFERENCES agents(agent_id) ON DELETE SET NULL,
  created_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Legal Entities
CREATE TABLE IF NOT EXISTS legal_entities (
  legal_entity_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255),
  abn VARCHAR(11),
  account_id UUID REFERENCES accounts(account_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Customers
CREATE TABLE IF NOT EXISTS customers (
  customer_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

-- Investment Plans
CREATE TABLE IF NOT EXISTS investment_plans (
  investment_plan_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES customers(customer_id) ON DELETE CASCADE,
  legal_entity_id UUID REFERENCES legal_entities(legal_entity_id) ON DELETE SET NULL,
  notes TEXT,
  property_id UUID REFERENCES properties(property_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Assets
CREATE TABLE IF NOT EXISTS assets (
  asset_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type VARCHAR(100),
  description TEXT,
  value DECIMAL(15,2),
  investment_plan_id UUID REFERENCES investment_plans(investment_plan_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Comments
CREATE TABLE IF NOT EXISTS comments (
  comment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post TEXT,
  content TEXT,
  investment_plan_id UUID REFERENCES investment_plans(investment_plan_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- SOPs
CREATE TABLE IF NOT EXISTS sops (
  sop_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255),
  abn VARCHAR(11),
  status VARCHAR(50),
  investment_plan_id UUID REFERENCES investment_plans(investment_plan_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lenders
CREATE TABLE IF NOT EXISTS lenders (
  lender_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account VARCHAR(255),
  name VARCHAR(255) NOT NULL,
  abn VARCHAR(11),
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Loans
CREATE TABLE IF NOT EXISTS loans (
  loan_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255),
  amount DECIMAL(15,2),
  interest_rate DECIMAL(5,2),
  loan_type VARCHAR(100),
  lender_id UUID REFERENCES lenders(lender_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Property Loans (junction table)
CREATE TABLE IF NOT EXISTS property_loans (
  property_loan_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  loan_id UUID REFERENCES loans(loan_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(property_id, loan_id)
);

-- Loan Repayments
CREATE TABLE IF NOT EXISTS loan_repayments (
  loan_repayment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  amount DECIMAL(15,2),
  date DATE,
  loan_id UUID REFERENCES loans(loan_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Brokerages
CREATE TABLE IF NOT EXISTS brokerages (
  brokerage_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Brokers
CREATE TABLE IF NOT EXISTS brokers (
  broker_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255),
  brokerage_id UUID REFERENCES brokerages(brokerage_id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Property Reports
CREATE TABLE IF NOT EXISTS property_reports (
  property_report_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  report_data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rental Income
CREATE TABLE IF NOT EXISTS rental_incomes (
  rental_income_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  amount DECIMAL(15,2),
  frequency VARCHAR(50),
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rental Expenses
CREATE TABLE IF NOT EXISTS rental_expenses (
  rental_expense_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  amount DECIMAL(15,2),
  description TEXT,
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Total Monthly Payments
CREATE TABLE IF NOT EXISTS total_monthly_payments (
  total_monthly_payment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  amount DECIMAL(15,2),
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Upfront Costs
CREATE TABLE IF NOT EXISTS upfront_costs (
  upfront_cost_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  amount DECIMAL(15,2),
  description TEXT,
  property_id UUID REFERENCES properties(property_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Payment History
CREATE TABLE IF NOT EXISTS payment_history (
  payment_history_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL,
  amount DECIMAL(15,2) NOT NULL,
  paid BOOLEAN NOT NULL DEFAULT FALSE,
  account_id UUID NOT NULL REFERENCES accounts(account_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Todos
CREATE TABLE IF NOT EXISTS todos (
  todo_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255),
  content TEXT,
  account VARCHAR(255),
  user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

--------------------------------------------------------------
-- INDEXES
--------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_accounts_membership ON accounts(membership_id);
CREATE INDEX IF NOT EXISTS idx_users_account ON users(account_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_agencies_account ON agencies(account_id);
CREATE INDEX IF NOT EXISTS idx_agencies_parent ON agencies(parent_agency_id);
CREATE INDEX IF NOT EXISTS idx_agents_agency ON agents(agency_id);
CREATE INDEX IF NOT EXISTS idx_agents_email ON agents(email);
CREATE INDEX IF NOT EXISTS idx_developers_account ON developers(account_id);
CREATE INDEX IF NOT EXISTS idx_projects_developer ON projects(developer_id);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_properties_project ON properties(project_id);
CREATE INDEX IF NOT EXISTS idx_properties_type ON properties(property_type);
CREATE INDEX IF NOT EXISTS idx_properties_suburb ON properties(suburb);
CREATE INDEX IF NOT EXISTS idx_assignments_project ON assignments(project_id);
CREATE INDEX IF NOT EXISTS idx_assignments_agent ON assignments(agent_id);
CREATE INDEX IF NOT EXISTS idx_sales_agent ON sales(agent_id);
CREATE INDEX IF NOT EXISTS idx_sales_property ON sales(property_id);
CREATE INDEX IF NOT EXISTS idx_sales_date ON sales(sold_on_date);
CREATE INDEX IF NOT EXISTS idx_leads_agent ON leads(agent_id);
CREATE INDEX IF NOT EXISTS idx_leads_date ON leads(created_date);
CREATE INDEX IF NOT EXISTS idx_legal_entities_account ON legal_entities(account_id);
CREATE INDEX IF NOT EXISTS idx_customers_account ON customers(account_id);
CREATE INDEX IF NOT EXISTS idx_customers_legal_entity ON customers(legal_entity_id);
CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(email);
CREATE INDEX IF NOT EXISTS idx_investment_plans_customer ON investment_plans(customer_id);
CREATE INDEX IF NOT EXISTS idx_investment_plans_legal_entity ON investment_plans(legal_entity_id);
CREATE INDEX IF NOT EXISTS idx_investment_plans_property ON investment_plans(property_id);
CREATE INDEX IF NOT EXISTS idx_assets_investment_plan ON assets(investment_plan_id);
CREATE INDEX IF NOT EXISTS idx_comments_investment_plan ON comments(investment_plan_id);
CREATE INDEX IF NOT EXISTS idx_sops_investment_plan ON sops(investment_plan_id);
CREATE INDEX IF NOT EXISTS idx_lenders_email ON lenders(email);
CREATE INDEX IF NOT EXISTS idx_loans_lender ON loans(lender_id);
CREATE INDEX IF NOT EXISTS idx_property_loans_property ON property_loans(property_id);
CREATE INDEX IF NOT EXISTS idx_property_loans_loan ON property_loans(loan_id);
CREATE INDEX IF NOT EXISTS idx_loan_repayments_loan ON loan_repayments(loan_id);
CREATE INDEX IF NOT EXISTS idx_loan_repayments_date ON loan_repayments(date);
CREATE INDEX IF NOT EXISTS idx_brokers_brokerage ON brokers(brokerage_id);
CREATE INDEX IF NOT EXISTS idx_property_reports_property ON property_reports(property_id);
CREATE INDEX IF NOT EXISTS idx_rental_incomes_property ON rental_incomes(property_id);
CREATE INDEX IF NOT EXISTS idx_rental_expenses_property ON rental_expenses(property_id);
CREATE INDEX IF NOT EXISTS idx_total_monthly_payments_property ON total_monthly_payments(property_id);
CREATE INDEX IF NOT EXISTS idx_upfront_costs_property ON upfront_costs(property_id);
CREATE INDEX IF NOT EXISTS idx_payment_history_account ON payment_history(account_id);
CREATE INDEX IF NOT EXISTS idx_payment_history_date ON payment_history(date);
CREATE INDEX IF NOT EXISTS idx_todos_user ON todos(user_id);

--------------------------------------------------------------
-- UPDATED_AT TRIGGERS
--------------------------------------------------------------
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to all tables that have updated_at column (idempotent)
DO $$
DECLARE
  t TEXT;
BEGIN
  FOR t IN
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
    AND table_type = 'BASE TABLE'
    AND table_name NOT IN ('schema_migrations')
    AND EXISTS (
      SELECT 1 FROM information_schema.columns
      WHERE table_schema = 'public'
      AND table_name = information_schema.tables.table_name
      AND column_name = 'updated_at'
    )
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS update_%I_updated_at ON %I', t, t);
    EXECUTE format('CREATE TRIGGER update_%I_updated_at BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION update_updated_at_column()', t, t);
  END LOOP;
END $$;

--------------------------------------------------------------
-- AUTH PROVISIONING
--------------------------------------------------------------

-- Clean up any existing auth triggers/functions
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TRIGGER IF EXISTS on_auth_user_created ON users;
DROP FUNCTION IF EXISTS handle_new_user() CASCADE;

-- Create auth provisioning function
CREATE FUNCTION handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public, auth, pg_catalog
LANGUAGE plpgsql
AS $$
DECLARE
  v_account_id UUID;
  v_agency_id UUID;
  v_user_role user_role;
  v_account_count INTEGER;
  v_user_count INTEGER;
  v_first_agency agencies%ROWTYPE;
  v_email TEXT;
  v_name TEXT;
  v_lastname TEXT;
  v_mobile TEXT;
BEGIN
  -- Extract metadata from auth.users
  v_email := NEW.email;
  v_name := COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1));
  v_lastname := COALESCE(NEW.raw_user_meta_data->>'lastName', '');
  v_mobile := COALESCE(NEW.raw_user_meta_data->>'mobile', NEW.phone, '');

  -- Check if this is the first account
  SELECT COUNT(*) INTO v_account_count FROM accounts;

  IF v_account_count = 0 THEN
    -- First user: Create account + agency, assign MANAGERS role
    v_user_role := 'MANAGERS';

    INSERT INTO accounts (account_id, name, email, account_type, remaining_credits)
    VALUES (gen_random_uuid(), v_name || '''s Organization', v_email, 'COMPANY', 0)
    RETURNING account_id INTO v_account_id;

    INSERT INTO agencies (agency_id, account_id, name, account_type, email, abn, phone)
    VALUES (gen_random_uuid(), v_account_id, v_name || '''s Agency', 'COMPANY', v_email, '00000000000', COALESCE(v_mobile, ''))
    RETURNING agency_id INTO v_agency_id;
  ELSE
    -- Subsequent users: Attach to first agency, assign AGENTS role
    v_user_role := 'AGENTS';

    SELECT * INTO v_first_agency
    FROM agencies
    ORDER BY created_at
    LIMIT 1;

    IF v_first_agency IS NULL THEN
      RAISE EXCEPTION 'No agency found to attach new user';
    END IF;

    v_account_id := v_first_agency.account_id;
    v_agency_id := v_first_agency.agency_id;

    -- Enforce 10-user limit per account
    SELECT COUNT(*) INTO v_user_count
    FROM users
    WHERE account_id = v_account_id;

    IF v_user_count >= 10 THEN
      RAISE EXCEPTION 'Account has reached the maximum number of users (10)';
    END IF;
  END IF;

  -- Create user profile in public.users
  INSERT INTO users (user_id, name, last_name, email, mobile, role, account_id)
  VALUES (NEW.id, v_name, v_lastname, v_email, v_mobile, v_user_role, v_account_id);

  -- Create agent record if user is an AGENT
  IF v_user_role = 'AGENTS' THEN
    INSERT INTO agents (agent_id, full_name, email, mobile, agency_id)
    VALUES (gen_random_uuid(), v_name || ' ' || v_lastname, v_email, COALESCE(v_mobile, ''), v_agency_id);
  END IF;

  -- Store role in auth metadata for JWT claims
  UPDATE auth.users
  SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || jsonb_build_object('role', v_user_role)
  WHERE id = NEW.id;

  RETURN NEW;
END;
$$;

-- Create trigger on auth.users
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Make FK constraint deferrable so trigger can complete before FK check
DO $$
BEGIN
  ALTER TABLE users
    ALTER CONSTRAINT users_user_id_fkey
    DEFERRABLE INITIALLY DEFERRED;
EXCEPTION
  WHEN undefined_object THEN NULL;
  WHEN duplicate_object THEN NULL;
END $$;

COMMIT;

-- =====================================================
-- Setup Complete
-- =====================================================
-- 
-- Next steps:
-- 1. Verify tables created: SELECT * FROM information_schema.tables WHERE table_schema = 'public';
-- 2. Test signup flow in your application
-- 3. Check that users are created in both auth.users and public.users
--
-- For production: Enable email confirmation in Supabase Dashboard
-- Authentication → Providers → Email → Enable "Confirm email"
--
-- =====================================================

