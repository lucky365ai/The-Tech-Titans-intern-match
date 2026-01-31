-- Add extended fields to internships table for more detailed job postings
ALTER TABLE public.internships 
ADD COLUMN IF NOT EXISTS responsibilities TEXT,
ADD COLUMN IF NOT EXISTS perks TEXT,
ADD COLUMN IF NOT EXISTS apply_before DATE,
ADD COLUMN IF NOT EXISTS eligibility TEXT,
ADD COLUMN IF NOT EXISTS currency TEXT DEFAULT 'INR',
ADD COLUMN IF NOT EXISTS industry TEXT;

-- Update existing internships to have currency set
UPDATE public.internships SET currency = 'INR' WHERE currency IS NULL;
