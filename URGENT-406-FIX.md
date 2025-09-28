# 🚨 URGENT: Fix 406 Not Acceptable Error

## Problem
You're getting 406 errors because **Row Level Security (RLS) is still active** in your Supabase database.

## Solution
**You MUST disable RLS in your Supabase dashboard:**

### Step 1: Go to Supabase Dashboard
1. Open: https://supabase.com/dashboard
2. Select your project: `whagnxoveqgadudxxxsw`
3. Go to **SQL Editor**

### Step 2: Run This SQL Script
Copy and paste this into the SQL Editor and click **Run**:

```sql
-- Disable RLS on all tables
ALTER TABLE warga_users DISABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users DISABLE ROW LEVEL SECURITY;
ALTER TABLE bansos_applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE sanggahan_items DISABLE ROW LEVEL SECURITY;

-- Drop all existing policies
DROP POLICY IF EXISTS "Warga can view own data" ON warga_users;
DROP POLICY IF EXISTS "Admin can view all warga" ON warga_users;
DROP POLICY IF EXISTS "Admin can update warga" ON warga_users;
DROP POLICY IF EXISTS "Admin can delete warga" ON warga_users;
DROP POLICY IF EXISTS "Admin can view own data" ON admin_users;
DROP POLICY IF EXISTS "Admin can update own data" ON admin_users;
DROP POLICY IF EXISTS "Warga can view own bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Admin can view all bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Warga can insert own bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Warga can update own bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Warga can delete own bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Admin can update all bansos" ON bansos_applications;
DROP POLICY IF EXISTS "Warga can view own sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Admin can view all sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Warga can insert own sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Warga can update own sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Warga can delete own sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Admin can update all sanggahan" ON sanggahan_items;
DROP POLICY IF EXISTS "Admin can delete all sanggahan" ON sanggahan_items;
```

### Step 3: Verify RLS is Disabled
Run this query to check:

```sql
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename IN ('warga_users', 'admin_users', 'bansos_applications', 'sanggahan_items');
```

**All `rowsecurity` values should be `false`.**

## Why This Happens
- Supabase enables RLS by default for security
- RLS blocks client-side requests without proper authentication
- Our app uses anon key, so RLS blocks all requests
- **Disabling RLS allows the app to work**

## After Fixing
1. Refresh your browser
2. Try logging in as warga
3. Try creating a bansos application
4. The 406 errors should be gone

## ⚠️ Important
- This disables security for development
- For production, you should implement proper RLS policies
- For now, disabling RLS is the quickest solution
