-- Authentication Triggers
-- Handles post-signup user provisioning with automatic account/agency creation

-- =====================================================
-- FUNCTION: Handle new user signup
-- =====================================================

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  v_account_id UUID;
  v_agency_id UUID;
  v_user_role user_role;
  v_account_count INTEGER;
  v_user_count INTEGER;
  v_first_agency agencies%ROWTYPE;
  v_user_email TEXT;
  v_user_name TEXT;
  v_user_lastname TEXT;
  v_user_mobile TEXT;
BEGIN
  -- Extract user metadata from auth.users
  v_user_email := NEW.email;
  v_user_name := COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1));
  v_user_lastname := COALESCE(NEW.raw_user_meta_data->>'lastName', '');
  v_user_mobile := COALESCE(NEW.raw_user_meta_data->>'mobile', NEW.phone, '');

  -- Check if this is the first account in the system
  SELECT COUNT(*) INTO v_account_count FROM accounts;

  IF v_account_count = 0 THEN
    -- FIRST USER: Create account, agency, and assign MANAGERS role
    v_user_role := 'MANAGERS';
    
    -- Create Account
    INSERT INTO accounts (account_id, name, email, account_type, remaining_credits)
    VALUES (
      uuid_generate_v4(),
      v_user_name || '''s Organization',
      v_user_email,
      'COMPANY',
      0
    )
    RETURNING account_id INTO v_account_id;
    
    -- Create Agency
    INSERT INTO agencies (agency_id, account_id, name, account_type, email, abn, phone)
    VALUES (
      uuid_generate_v4(),
      v_account_id,
      v_user_name || '''s Agency',
      'COMPANY',
      v_user_email,
      '00000000000',
      COALESCE(v_user_mobile, '')
    )
    RETURNING agency_id INTO v_agency_id;
    
  ELSE
    -- SUBSEQUENT USERS: Attach to first agency, assign AGENTS role
    v_user_role := 'AGENTS';
    
    -- Get the first agency
    SELECT * INTO v_first_agency
    FROM agencies
    ORDER BY created_at
    LIMIT 1;
    
    IF v_first_agency IS NULL THEN
      RAISE EXCEPTION 'No agency found to attach new user';
    END IF;
    
    v_account_id := v_first_agency.account_id;
    v_agency_id := v_first_agency.agency_id;
    
    -- Check 10-user limit per agency/account
    SELECT COUNT(*) INTO v_user_count
    FROM users
    WHERE account_id = v_account_id;
    
    IF v_user_count >= 10 THEN
      RAISE EXCEPTION 'Agency has reached the maximum number of users (10)';
    END IF;
  END IF;
  
  -- Create User record
  INSERT INTO users (user_id, name, last_name, email, mobile, role, account_id)
  VALUES (
    NEW.id,
    v_user_name,
    v_user_lastname,
    v_user_email,
    v_user_mobile,
    v_user_role,
    v_account_id
  );
  
  -- If user is an AGENT, create Agent record
  IF v_user_role = 'AGENTS' THEN
    INSERT INTO agents (agent_id, full_name, email, mobile, agency_id)
    VALUES (
      uuid_generate_v4(),
      v_user_name || ' ' || v_user_lastname,
      v_user_email,
      COALESCE(v_user_mobile, ''),
      v_agency_id
    );
  END IF;
  
  -- Update user metadata with role
  NEW.raw_app_meta_data := jsonb_build_object('role', v_user_role);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- TRIGGER: Execute on new user signup
-- =====================================================

CREATE TRIGGER on_auth_user_created
  BEFORE INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- =====================================================
-- FUNCTION: Sync user role to JWT claims
-- =====================================================

CREATE OR REPLACE FUNCTION get_user_claims(user_id UUID)
RETURNS JSONB AS $$
DECLARE
  v_role user_role;
  v_account_id UUID;
BEGIN
  SELECT role, account_id INTO v_role, v_account_id
  FROM users
  WHERE users.user_id = $1;
  
  RETURN jsonb_build_object(
    'role', v_role,
    'account_id', v_account_id
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- =====================================================
-- CONSTRAINT: Enforce 10-user limit per account
-- =====================================================

CREATE OR REPLACE FUNCTION check_user_limit()
RETURNS TRIGGER AS $$
DECLARE
  v_user_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO v_user_count
  FROM users
  WHERE account_id = NEW.account_id;
  
  IF v_user_count >= 10 THEN
    RAISE EXCEPTION 'Account has reached the maximum number of users (10)';
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER enforce_user_limit
  BEFORE INSERT ON users
  FOR EACH ROW
  EXECUTE FUNCTION check_user_limit();

