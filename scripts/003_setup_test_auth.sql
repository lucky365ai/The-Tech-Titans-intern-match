-- Note: This script provides the SQL setup for auth users
-- You'll need to create actual auth users through Supabase UI or API
-- Here are the reference UUIDs to use when creating auth users:

-- Student test accounts:
-- 550e8400-e29b-41d4-a716-446655440001 - alex.chen@university.edu
-- 550e8400-e29b-41d4-a716-446655440002 - sarah.kumar@university.edu
-- 550e8400-e29b-41d4-a716-446655440003 - james.wilson@university.edu
-- 550e8400-e29b-41d4-a716-446655440004 - emily.rodriguez@university.edu
-- 550e8400-e29b-41d4-a716-446655440005 - michael.tang@university.edu

-- Company test accounts:
-- 550e8400-e29b-41d4-a716-446655550001 - hr@techcorp.com
-- 550e8400-e29b-41d4-a716-446655550002 - recruitment@fintech.com
-- 550e8400-e29b-41d4-a716-446655550003 - careers@ailab.com
-- 550e8400-e29b-41d4-a716-446655550004 - jobs@designstudio.com
-- 550e8400-e29b-41d4-a716-446655550005 - hr@megabank.com

-- All passwords for testing: TempPassword123!

-- Create auth users with Supabase CLI or direct SQL (requires service role key):
-- supabase auth create --email alex.chen@university.edu --password TempPassword123!
