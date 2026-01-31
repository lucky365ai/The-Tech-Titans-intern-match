-- Add GPA field to students table for better internship matching
-- Updated to support any GPA scale (3.0, 4.0, 10.0, 100, etc.)

ALTER TABLE public.students 
ADD COLUMN IF NOT EXISTS gpa DECIMAL(5,2);

-- Add comment for documentation
COMMENT ON COLUMN public.students.gpa IS 'Student GPA - supports any scale (3.0, 4.0, 10.0, 100, etc.)';
