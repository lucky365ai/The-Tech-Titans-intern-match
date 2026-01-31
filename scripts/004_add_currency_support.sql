-- Migration: Add multi-currency support to internships table

-- Add currency column to internships
ALTER TABLE public.internships 
ADD COLUMN IF NOT EXISTS currency TEXT DEFAULT 'USD' CHECK (currency IN ('USD', 'INR', 'EUR', 'GBP'));

-- Update existing internships to USD
UPDATE public.internships SET currency = 'USD' WHERE currency IS NULL;

-- Add index for filtering by currency
CREATE INDEX IF NOT EXISTS idx_internships_currency ON public.internships(currency);

-- Add comment explaining the column
COMMENT ON COLUMN public.internships.currency IS 'Currency code for stipend amounts (USD, INR, EUR, GBP)';
