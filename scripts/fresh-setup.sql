-- Fresh Setup Script for LinkedIn Portfolio Generator
-- Use this for completely new Supabase projects

-- Drop existing tables if they exist (for fresh setup)
DROP TABLE IF EXISTS portfolios CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE,
  github_username TEXT,
  github_access_token TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Portfolio data table
CREATE TABLE portfolios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  name TEXT,
  headline TEXT,
  email TEXT,
  phone TEXT,
  location TEXT,
  summary TEXT,
  experience JSONB,
  education JSONB,
  skills JSONB,
  projects JSONB,
  certifications JSONB,
  awards JSONB,
  volunteering JSONB,
  publications JSONB,
  languages JSONB,
  courses JSONB,
  interests JSONB,
  additional_sections JSONB,
  raw_text TEXT,
  theme_id TEXT DEFAULT 'modern',
  customizations JSONB,
  github_repo_url TEXT,
  live_url TEXT,
  deployed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;

-- Create policies (for development - allow all operations)
CREATE POLICY "Allow all operations on users" ON users FOR ALL USING (true);
CREATE POLICY "Allow all operations on portfolios" ON portfolios FOR ALL USING (true);

-- Verify tables were created
SELECT table_name, column_name, data_type 
FROM information_schema.columns 
WHERE table_name IN ('users', 'portfolios')
ORDER BY table_name, ordinal_position;
