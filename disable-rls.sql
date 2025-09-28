-- Disable Row Level Security to allow application to work
-- Run this in your Supabase SQL Editor

-- Disable RLS on all tables
ALTER TABLE warga_users DISABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users DISABLE ROW LEVEL SECURITY;
ALTER TABLE bansos_applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE sanggahan_items DISABLE ROW LEVEL SECURITY;

-- Drop existing policies (if any)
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
