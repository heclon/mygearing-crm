-- Row Level Security (RLS) Policies
-- Implements multi-tenant isolation and role-based access control

-- =====================================================
-- ENABLE RLS ON ALL TABLES
-- =====================================================

ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE agencies ENABLE ROW LEVEL SECURITY;
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE developers ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE legal_entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE investment_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE sops ENABLE ROW LEVEL SECURITY;
ALTER TABLE lenders ENABLE ROW LEVEL SECURITY;
ALTER TABLE loans ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_loans ENABLE ROW LEVEL SECURITY;
ALTER TABLE loan_repayments ENABLE ROW LEVEL SECURITY;
ALTER TABLE brokerages ENABLE ROW LEVEL SECURITY;
ALTER TABLE brokers ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE rental_incomes ENABLE ROW LEVEL SECURITY;
ALTER TABLE rental_expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE total_monthly_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE upfront_costs ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- HELPER FUNCTIONS
-- =====================================================

-- Get the current user's role from the users table
CREATE OR REPLACE FUNCTION get_user_role()
RETURNS user_role AS $$
  SELECT role FROM users WHERE user_id = auth.uid();
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- Get the current user's account_id
CREATE OR REPLACE FUNCTION get_user_account_id()
RETURNS UUID AS $$
  SELECT account_id FROM users WHERE user_id = auth.uid();
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- Check if user is administrator
CREATE OR REPLACE FUNCTION is_administrator()
RETURNS BOOLEAN AS $$
  SELECT get_user_role() = 'ADMINISTRATORS';
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- Check if user is manager or administrator
CREATE OR REPLACE FUNCTION is_manager_or_admin()
RETURNS BOOLEAN AS $$
  SELECT get_user_role() IN ('ADMINISTRATORS', 'MANAGERS');
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- =====================================================
-- TODOS - User can manage their own todos
-- =====================================================

CREATE POLICY "Users can view their own todos"
  ON todos FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can create their own todos"
  ON todos FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update their own todos"
  ON todos FOR UPDATE
  USING (user_id = auth.uid());

CREATE POLICY "Users can delete their own todos"
  ON todos FOR DELETE
  USING (user_id = auth.uid());

-- =====================================================
-- AGENCIES - Managers and agents can manage agencies for their account
-- =====================================================

CREATE POLICY "View agencies for account"
  ON agencies FOR SELECT
  USING (
    is_administrator() OR 
    account_id = get_user_account_id()
  );

CREATE POLICY "Managers can create agencies"
  ON agencies FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    (is_manager_or_admin() AND account_id = get_user_account_id())
  );

CREATE POLICY "Managers can update agencies"
  ON agencies FOR UPDATE
  USING (
    is_administrator() OR 
    (is_manager_or_admin() AND account_id = get_user_account_id())
  );

CREATE POLICY "Admins can delete agencies"
  ON agencies FOR DELETE
  USING (is_administrator());

-- =====================================================
-- AGENTS - Managers can manage agents, agents can view
-- =====================================================

CREATE POLICY "View agents for account"
  ON agents FOR SELECT
  USING (
    is_administrator() OR 
    agency_id IN (SELECT agency_id FROM agencies WHERE account_id = get_user_account_id())
  );

CREATE POLICY "Managers can create agents"
  ON agents FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    (is_manager_or_admin() AND agency_id IN (SELECT agency_id FROM agencies WHERE account_id = get_user_account_id()))
  );

CREATE POLICY "Managers can update agents"
  ON agents FOR UPDATE
  USING (
    is_administrator() OR 
    (is_manager_or_admin() AND agency_id IN (SELECT agency_id FROM agencies WHERE account_id = get_user_account_id()))
  );

CREATE POLICY "Admins can delete agents"
  ON agents FOR DELETE
  USING (is_administrator());

-- =====================================================
-- SALES - Managers can manage, agents read-only
-- =====================================================

CREATE POLICY "View sales for account"
  ON sales FOR SELECT
  USING (
    is_administrator() OR 
    agent_id IN (SELECT agent_id FROM agents a JOIN agencies ag ON a.agency_id = ag.agency_id WHERE ag.account_id = get_user_account_id())
  );

CREATE POLICY "Managers can create sales"
  ON sales FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    (is_manager_or_admin() AND agent_id IN (SELECT agent_id FROM agents a JOIN agencies ag ON a.agency_id = ag.agency_id WHERE ag.account_id = get_user_account_id()))
  );

CREATE POLICY "Managers can update sales"
  ON sales FOR UPDATE
  USING (
    is_administrator() OR 
    (is_manager_or_admin() AND agent_id IN (SELECT agent_id FROM agents a JOIN agencies ag ON a.agency_id = ag.agency_id WHERE ag.account_id = get_user_account_id()))
  );

CREATE POLICY "Admins can delete sales"
  ON sales FOR DELETE
  USING (is_administrator());

-- =====================================================
-- DEVELOPERS - Managers and agents can manage
-- =====================================================

CREATE POLICY "View developers for account"
  ON developers FOR SELECT
  USING (
    is_administrator() OR 
    account_id::UUID = get_user_account_id()
  );

CREATE POLICY "Managers can create developers"
  ON developers FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    (is_manager_or_admin() AND account_id::UUID = get_user_account_id())
  );

CREATE POLICY "Managers can update developers"
  ON developers FOR UPDATE
  USING (
    is_administrator() OR 
    (is_manager_or_admin() AND account_id::UUID = get_user_account_id())
  );

CREATE POLICY "Admins can delete developers"
  ON developers FOR DELETE
  USING (is_administrator());

-- =====================================================
-- PROJECTS - Managers and agents can manage
-- =====================================================

CREATE POLICY "View projects for account"
  ON projects FOR SELECT
  USING (
    is_administrator() OR 
    developer_id IN (SELECT developer_id FROM developers WHERE account_id::UUID = get_user_account_id())
  );

CREATE POLICY "Managers can create projects"
  ON projects FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    (is_manager_or_admin() AND developer_id IN (SELECT developer_id FROM developers WHERE account_id::UUID = get_user_account_id()))
  );

CREATE POLICY "Managers can update projects"
  ON projects FOR UPDATE
  USING (
    is_administrator() OR 
    (is_manager_or_admin() AND developer_id IN (SELECT developer_id FROM developers WHERE account_id::UUID = get_user_account_id()))
  );

CREATE POLICY "Admins can delete projects"
  ON projects FOR DELETE
  USING (is_administrator());

-- =====================================================
-- ASSIGNMENTS - Managers can create, agents can view
-- =====================================================

CREATE POLICY "View assignments for account"
  ON assignments FOR SELECT
  USING (
    is_administrator() OR 
    agent_id IN (SELECT agent_id FROM agents a JOIN agencies ag ON a.agency_id = ag.agency_id WHERE ag.account_id = get_user_account_id())
  );

CREATE POLICY "Managers can create assignments"
  ON assignments FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    (is_manager_or_admin() AND agent_id IN (SELECT agent_id FROM agents a JOIN agencies ag ON a.agency_id = ag.agency_id WHERE ag.account_id = get_user_account_id()))
  );

CREATE POLICY "Managers can update assignments"
  ON assignments FOR UPDATE
  USING (
    is_administrator() OR 
    (is_manager_or_admin() AND agent_id IN (SELECT agent_id FROM agents a JOIN agencies ag ON a.agency_id = ag.agency_id WHERE ag.account_id = get_user_account_id()))
  );

CREATE POLICY "Admins can delete assignments"
  ON assignments FOR DELETE
  USING (is_administrator());

-- =====================================================
-- LENDERS - Managers and agents can manage
-- =====================================================

CREATE POLICY "View lenders"
  ON lenders FOR SELECT
  USING (
    is_administrator() OR 
    get_user_role() IN ('MANAGERS', 'AGENTS')
  );

CREATE POLICY "Managers can create lenders"
  ON lenders FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    is_manager_or_admin()
  );

CREATE POLICY "Managers can update lenders"
  ON lenders FOR UPDATE
  USING (
    is_administrator() OR 
    is_manager_or_admin()
  );

CREATE POLICY "Admins can delete lenders"
  ON lenders FOR DELETE
  USING (is_administrator());

-- =====================================================
-- CUSTOMERS - Managers and agents can manage for their account
-- =====================================================

CREATE POLICY "View customers for account"
  ON customers FOR SELECT
  USING (
    is_administrator() OR 
    account_id = get_user_account_id()
  );

CREATE POLICY "Managers and agents can create customers"
  ON customers FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    (get_user_role() IN ('MANAGERS', 'AGENTS') AND account_id = get_user_account_id())
  );

CREATE POLICY "Managers and agents can update customers"
  ON customers FOR UPDATE
  USING (
    is_administrator() OR 
    (get_user_role() IN ('MANAGERS', 'AGENTS') AND account_id = get_user_account_id())
  );

CREATE POLICY "Admins can delete customers"
  ON customers FOR DELETE
  USING (is_administrator());

-- =====================================================
-- INVESTMENT PLANS - Managers can manage, agents can view
-- =====================================================

CREATE POLICY "View investment plans for account"
  ON investment_plans FOR SELECT
  USING (
    is_administrator() OR 
    customer_id IN (SELECT customer_id FROM customers WHERE account_id = get_user_account_id())
  );

CREATE POLICY "Managers can create investment plans"
  ON investment_plans FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    (is_manager_or_admin() AND customer_id IN (SELECT customer_id FROM customers WHERE account_id = get_user_account_id()))
  );

CREATE POLICY "Managers can update investment plans"
  ON investment_plans FOR UPDATE
  USING (
    is_administrator() OR 
    (is_manager_or_admin() AND customer_id IN (SELECT customer_id FROM customers WHERE account_id = get_user_account_id()))
  );

CREATE POLICY "Admins can delete investment plans"
  ON investment_plans FOR DELETE
  USING (is_administrator());

-- =====================================================
-- COMMENTS - Linked to investment plans
-- =====================================================

CREATE POLICY "View comments for account"
  ON comments FOR SELECT
  USING (
    is_administrator() OR 
    investment_plan_id IN (SELECT investment_plan_id FROM investment_plans ip JOIN customers c ON ip.customer_id = c.customer_id WHERE c.account_id = get_user_account_id())
  );

CREATE POLICY "Create comments for account"
  ON comments FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    investment_plan_id IN (SELECT investment_plan_id FROM investment_plans ip JOIN customers c ON ip.customer_id = c.customer_id WHERE c.account_id = get_user_account_id())
  );

CREATE POLICY "Update comments for account"
  ON comments FOR UPDATE
  USING (
    is_administrator() OR 
    investment_plan_id IN (SELECT investment_plan_id FROM investment_plans ip JOIN customers c ON ip.customer_id = c.customer_id WHERE c.account_id = get_user_account_id())
  );

CREATE POLICY "Admins can delete comments"
  ON comments FOR DELETE
  USING (is_administrator());

-- =====================================================
-- SOPS - Linked to investment plans
-- =====================================================

CREATE POLICY "View sops for account"
  ON sops FOR SELECT
  USING (
    is_administrator() OR 
    investment_plan_id IN (SELECT investment_plan_id FROM investment_plans ip JOIN customers c ON ip.customer_id = c.customer_id WHERE c.account_id = get_user_account_id())
  );

CREATE POLICY "Create sops for account"
  ON sops FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    investment_plan_id IN (SELECT investment_plan_id FROM investment_plans ip JOIN customers c ON ip.customer_id = c.customer_id WHERE c.account_id = get_user_account_id())
  );

CREATE POLICY "Update sops for account"
  ON sops FOR UPDATE
  USING (
    is_administrator() OR 
    investment_plan_id IN (SELECT investment_plan_id FROM investment_plans ip JOIN customers c ON ip.customer_id = c.customer_id WHERE c.account_id = get_user_account_id())
  );

CREATE POLICY "Admins can delete sops"
  ON sops FOR DELETE
  USING (is_administrator());

-- =====================================================
-- LEADS - Agents can view their leads
-- =====================================================

CREATE POLICY "View leads for account"
  ON leads FOR SELECT
  USING (
    is_administrator() OR 
    agent_id IN (SELECT agent_id FROM agents a JOIN agencies ag ON a.agency_id = ag.agency_id WHERE ag.account_id = get_user_account_id())
  );

CREATE POLICY "Managers can create leads"
  ON leads FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    (is_manager_or_admin() AND agent_id IN (SELECT agent_id FROM agents a JOIN agencies ag ON a.agency_id = ag.agency_id WHERE ag.account_id = get_user_account_id()))
  );

CREATE POLICY "Managers can update leads"
  ON leads FOR UPDATE
  USING (
    is_administrator() OR 
    (is_manager_or_admin() AND agent_id IN (SELECT agent_id FROM agents a JOIN agencies ag ON a.agency_id = ag.agency_id WHERE ag.account_id = get_user_account_id()))
  );

CREATE POLICY "Admins can delete leads"
  ON leads FOR DELETE
  USING (is_administrator());

-- =====================================================
-- LEGAL ENTITIES - Linked to accounts
-- =====================================================

CREATE POLICY "View legal entities for account"
  ON legal_entities FOR SELECT
  USING (
    is_administrator() OR 
    account_id = get_user_account_id()
  );

CREATE POLICY "Create legal entities for account"
  ON legal_entities FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    account_id = get_user_account_id()
  );

CREATE POLICY "Update legal entities for account"
  ON legal_entities FOR UPDATE
  USING (
    is_administrator() OR 
    account_id = get_user_account_id()
  );

CREATE POLICY "Admins can delete legal entities"
  ON legal_entities FOR DELETE
  USING (is_administrator());

-- =====================================================
-- PROPERTIES - Managers and agents can manage
-- =====================================================

CREATE POLICY "View properties for account"
  ON properties FOR SELECT
  USING (
    is_administrator() OR 
    project_id IN (SELECT project_id FROM projects p JOIN developers d ON p.developer_id = d.developer_id WHERE d.account_id::UUID = get_user_account_id())
  );

CREATE POLICY "Managers can create properties"
  ON properties FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    (is_manager_or_admin() AND project_id IN (SELECT project_id FROM projects p JOIN developers d ON p.developer_id = d.developer_id WHERE d.account_id::UUID = get_user_account_id()))
  );

CREATE POLICY "Managers can update properties"
  ON properties FOR UPDATE
  USING (
    is_administrator() OR 
    (is_manager_or_admin() AND project_id IN (SELECT project_id FROM projects p JOIN developers d ON p.developer_id = d.developer_id WHERE d.account_id::UUID = get_user_account_id()))
  );

CREATE POLICY "Admins can delete properties"
  ON properties FOR DELETE
  USING (is_administrator());

-- =====================================================
-- ASSETS - Linked to investment plans
-- =====================================================

CREATE POLICY "View assets for account"
  ON assets FOR SELECT
  USING (
    is_administrator() OR 
    investment_plan_id IN (SELECT investment_plan_id FROM investment_plans ip JOIN customers c ON ip.customer_id = c.customer_id WHERE c.account_id = get_user_account_id())
  );

CREATE POLICY "Create assets for account"
  ON assets FOR INSERT
  WITH CHECK (
    is_administrator() OR 
    investment_plan_id IN (SELECT investment_plan_id FROM investment_plans ip JOIN customers c ON ip.customer_id = c.customer_id WHERE c.account_id = get_user_account_id())
  );

CREATE POLICY "Update assets for account"
  ON assets FOR UPDATE
  USING (
    is_administrator() OR 
    investment_plan_id IN (SELECT investment_plan_id FROM investment_plans ip JOIN customers c ON ip.customer_id = c.customer_id WHERE c.account_id = get_user_account_id())
  );

CREATE POLICY "Admins can delete assets"
  ON assets FOR DELETE
  USING (is_administrator());

-- =====================================================
-- BROKERAGES & BROKERS
-- =====================================================

CREATE POLICY "View brokerages"
  ON brokerages FOR SELECT
  USING (is_administrator() OR get_user_role() IN ('MANAGERS', 'AGENTS'));

CREATE POLICY "Managers can create brokerages"
  ON brokerages FOR INSERT
  WITH CHECK (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Managers can update brokerages"
  ON brokerages FOR UPDATE
  USING (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Admins can delete brokerages"
  ON brokerages FOR DELETE
  USING (is_administrator());

CREATE POLICY "View brokers"
  ON brokers FOR SELECT
  USING (is_administrator() OR get_user_role() IN ('MANAGERS', 'AGENTS'));

CREATE POLICY "Managers can create brokers"
  ON brokers FOR INSERT
  WITH CHECK (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Managers can update brokers"
  ON brokers FOR UPDATE
  USING (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Admins can delete brokers"
  ON brokers FOR DELETE
  USING (is_administrator());

-- =====================================================
-- LOANS & RELATED TABLES
-- =====================================================

CREATE POLICY "View loans"
  ON loans FOR SELECT
  USING (is_administrator() OR get_user_role() IN ('MANAGERS', 'AGENTS'));

CREATE POLICY "Managers can create loans"
  ON loans FOR INSERT
  WITH CHECK (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Managers can update loans"
  ON loans FOR UPDATE
  USING (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Admins can delete loans"
  ON loans FOR DELETE
  USING (is_administrator());

CREATE POLICY "View property loans"
  ON property_loans FOR SELECT
  USING (is_administrator() OR get_user_role() IN ('MANAGERS', 'AGENTS'));

CREATE POLICY "Managers can create property loans"
  ON property_loans FOR INSERT
  WITH CHECK (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Managers can update property loans"
  ON property_loans FOR UPDATE
  USING (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Admins can delete property loans"
  ON property_loans FOR DELETE
  USING (is_administrator());

CREATE POLICY "View loan repayments"
  ON loan_repayments FOR SELECT
  USING (is_administrator() OR get_user_role() IN ('MANAGERS', 'AGENTS'));

CREATE POLICY "Managers can create loan repayments"
  ON loan_repayments FOR INSERT
  WITH CHECK (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Managers can update loan repayments"
  ON loan_repayments FOR UPDATE
  USING (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Admins can delete loan repayments"
  ON loan_repayments FOR DELETE
  USING (is_administrator());

-- =====================================================
-- PROPERTY RELATED FINANCIAL TABLES
-- =====================================================

CREATE POLICY "View property reports"
  ON property_reports FOR SELECT
  USING (is_administrator() OR get_user_role() IN ('MANAGERS', 'AGENTS'));

CREATE POLICY "Managers can create property reports"
  ON property_reports FOR INSERT
  WITH CHECK (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Managers can update property reports"
  ON property_reports FOR UPDATE
  USING (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Admins can delete property reports"
  ON property_reports FOR DELETE
  USING (is_administrator());

CREATE POLICY "View rental incomes"
  ON rental_incomes FOR SELECT
  USING (is_administrator() OR get_user_role() IN ('MANAGERS', 'AGENTS'));

CREATE POLICY "Managers can create rental incomes"
  ON rental_incomes FOR INSERT
  WITH CHECK (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Managers can update rental incomes"
  ON rental_incomes FOR UPDATE
  USING (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Admins can delete rental incomes"
  ON rental_incomes FOR DELETE
  USING (is_administrator());

CREATE POLICY "View rental expenses"
  ON rental_expenses FOR SELECT
  USING (is_administrator() OR get_user_role() IN ('MANAGERS', 'AGENTS'));

CREATE POLICY "Managers can create rental expenses"
  ON rental_expenses FOR INSERT
  WITH CHECK (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Managers can update rental expenses"
  ON rental_expenses FOR UPDATE
  USING (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Admins can delete rental expenses"
  ON rental_expenses FOR DELETE
  USING (is_administrator());

CREATE POLICY "View total monthly payments"
  ON total_monthly_payments FOR SELECT
  USING (is_administrator() OR get_user_role() IN ('MANAGERS', 'AGENTS'));

CREATE POLICY "Managers can create total monthly payments"
  ON total_monthly_payments FOR INSERT
  WITH CHECK (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Managers can update total monthly payments"
  ON total_monthly_payments FOR UPDATE
  USING (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Admins can delete total monthly payments"
  ON total_monthly_payments FOR DELETE
  USING (is_administrator());

CREATE POLICY "View upfront costs"
  ON upfront_costs FOR SELECT
  USING (is_administrator() OR get_user_role() IN ('MANAGERS', 'AGENTS'));

CREATE POLICY "Managers can create upfront costs"
  ON upfront_costs FOR INSERT
  WITH CHECK (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Managers can update upfront costs"
  ON upfront_costs FOR UPDATE
  USING (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Admins can delete upfront costs"
  ON upfront_costs FOR DELETE
  USING (is_administrator());

-- =====================================================
-- ACCOUNTS & USERS - Admin only for accounts, restricted for users
-- =====================================================

CREATE POLICY "Admins can view all accounts"
  ON accounts FOR SELECT
  USING (is_administrator());

CREATE POLICY "Admins can create accounts"
  ON accounts FOR INSERT
  WITH CHECK (is_administrator());

CREATE POLICY "Admins can update accounts"
  ON accounts FOR UPDATE
  USING (is_administrator());

CREATE POLICY "Admins can delete accounts"
  ON accounts FOR DELETE
  USING (is_administrator());

CREATE POLICY "View users for account"
  ON users FOR SELECT
  USING (
    is_administrator() OR 
    account_id = get_user_account_id() OR
    user_id = auth.uid()
  );

CREATE POLICY "Admins can create users"
  ON users FOR INSERT
  WITH CHECK (is_administrator());

CREATE POLICY "Users can update their own profile"
  ON users FOR UPDATE
  USING (
    is_administrator() OR 
    user_id = auth.uid()
  );

CREATE POLICY "Admins can delete users"
  ON users FOR DELETE
  USING (is_administrator());

-- =====================================================
-- PAYMENT HISTORY - Admins only
-- =====================================================

CREATE POLICY "Admins can view payment history"
  ON payment_history FOR SELECT
  USING (is_administrator());

CREATE POLICY "Admins can create payment history"
  ON payment_history FOR INSERT
  WITH CHECK (is_administrator());

CREATE POLICY "Admins can update payment history"
  ON payment_history FOR UPDATE
  USING (is_administrator());

CREATE POLICY "Admins can delete payment history"
  ON payment_history FOR DELETE
  USING (is_administrator());

-- =====================================================
-- MEMBERSHIPS - Managers read-only, Admins full access
-- =====================================================

CREATE POLICY "Managers can view memberships"
  ON memberships FOR SELECT
  USING (is_administrator() OR is_manager_or_admin());

CREATE POLICY "Admins can create memberships"
  ON memberships FOR INSERT
  WITH CHECK (is_administrator());

CREATE POLICY "Admins can update memberships"
  ON memberships FOR UPDATE
  USING (is_administrator());

CREATE POLICY "Admins can delete memberships"
  ON memberships FOR DELETE
  USING (is_administrator());

