-- Migration 001: Add raw_text column to portfolios table
-- Run this if you already have existing tables

-- Add the missing raw_text column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'portfolios' AND column_name = 'raw_text'
    ) THEN
        ALTER TABLE portfolios ADD COLUMN raw_text TEXT;
    END IF;
END $$;

-- Verify the column was added
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'portfolios' 
ORDER BY ordinal_position;
