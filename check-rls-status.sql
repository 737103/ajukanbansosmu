-- Check RLS status for all tables
-- Run this in your Supabase SQL Editor

SELECT 
  schemaname, 
  tablename, 
  rowsecurity as rls_enabled,
  CASE 
    WHEN rowsecurity = true THEN '❌ RLS ENABLED - This will cause 406 errors'
    WHEN rowsecurity = false THEN '✅ RLS DISABLED - This is correct'
    ELSE 'Unknown'
  END as status
FROM pg_tables 
WHERE tablename IN ('warga_users', 'admin_users', 'bansos_applications', 'sanggahan_items')
ORDER BY tablename;
