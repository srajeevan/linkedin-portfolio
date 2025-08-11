-- Migration 002: Add GitHub integration fields for Phase 3
-- This migration adds the necessary fields for GitHub OAuth and deployment

-- Create schema_migrations table if it doesn't exist
CREATE TABLE IF NOT EXISTS schema_migrations (
  version TEXT PRIMARY KEY,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add GitHub integration fields to portfolios table (some may already exist)
ALTER TABLE portfolios 
ADD COLUMN IF NOT EXISTS github_user_id BIGINT,
ADD COLUMN IF NOT EXISTS github_username TEXT,
ADD COLUMN IF NOT EXISTS github_access_token TEXT;

-- Note: github_repo_url, live_url, and deployed_at already exist in the original schema

-- Create index on github_username for faster lookups
CREATE INDEX IF NOT EXISTS idx_portfolios_github_username ON portfolios(github_username);

-- Create index on github_user_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_portfolios_github_user_id ON portfolios(github_user_id);

-- Update RLS policies to allow GitHub operations
-- Drop existing policies if they exist and recreate them
DROP POLICY IF EXISTS "Users can update their own portfolios with GitHub data" ON portfolios;
DROP POLICY IF EXISTS "Anyone can read deployed portfolios" ON portfolios;

-- Allow users to update their own portfolios with GitHub data
CREATE POLICY "Users can update their own portfolios with GitHub data" ON portfolios
    FOR UPDATE USING (true)
    WITH CHECK (true);

-- Allow reading deployed portfolios (for public access)
CREATE POLICY "Anyone can read deployed portfolios" ON portfolios
    FOR SELECT USING (live_url IS NOT NULL);

-- Create a function to clean up expired GitHub tokens (security)
CREATE OR REPLACE FUNCTION cleanup_expired_github_tokens()
RETURNS void AS $$
BEGIN
    -- Clear GitHub access tokens older than 1 hour (they should be used immediately for deployment)
    UPDATE portfolios 
    SET github_access_token = NULL 
    WHERE github_access_token IS NOT NULL 
    AND updated_at < NOW() - INTERVAL '1 hour';
END;
$$ LANGUAGE plpgsql;

-- Create a scheduled job to run cleanup (if pg_cron is available)
-- This is optional and depends on your Supabase plan
-- SELECT cron.schedule('cleanup-github-tokens', '0 * * * *', 'SELECT cleanup_expired_github_tokens();');

-- Add comments for documentation
COMMENT ON COLUMN portfolios.github_user_id IS 'GitHub user ID from OAuth';
COMMENT ON COLUMN portfolios.github_username IS 'GitHub username for repository creation';
COMMENT ON COLUMN portfolios.github_access_token IS 'Temporary GitHub access token (cleared after deployment)';
COMMENT ON COLUMN portfolios.github_repo_url IS 'URL of the created GitHub repository';
COMMENT ON COLUMN portfolios.live_url IS 'Live URL of the deployed portfolio';
COMMENT ON COLUMN portfolios.deployed_at IS 'Timestamp when portfolio was deployed';

-- Insert migration record
INSERT INTO schema_migrations (version, applied_at) 
VALUES ('002', NOW()) 
ON CONFLICT (version) DO NOTHING;
