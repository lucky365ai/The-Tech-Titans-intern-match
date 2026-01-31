-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Students table
CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  first_name TEXT,
  last_name TEXT,
  bio TEXT,
  avatar_url TEXT,
  phone TEXT,
  location TEXT,
  university TEXT,
  graduation_year INTEGER,
  resume_url TEXT,
  resume_updated_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Companies table
CREATE TABLE IF NOT EXISTS public.companies (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  company_name TEXT NOT NULL,
  website TEXT,
  logo_url TEXT,
  description TEXT,
  location TEXT,
  industry TEXT,
  company_size TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Skills table (for students)
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  skill_name TEXT NOT NULL,
  proficiency_level TEXT, -- beginner, intermediate, advanced
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(student_id, skill_name)
);

-- Internships table
CREATE TABLE IF NOT EXISTS public.internships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT,
  internship_type TEXT, -- remote, on-site, hybrid
  duration_weeks INTEGER,
  stipend_min INTEGER,
  stipend_max INTEGER,
  required_skills TEXT[], -- array of skill names
  required_gpa DECIMAL(3,2),
  start_date DATE,
  applications_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Applications table
CREATE TABLE IF NOT EXISTS public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  internship_id UUID NOT NULL REFERENCES public.internships(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'applied', -- applied, reviewed, shortlisted, rejected, accepted, withdrawn
  match_score DECIMAL(5,2), -- 0-100
  cover_letter TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(student_id, internship_id)
);

-- Messages table for in-app communication
CREATE TABLE IF NOT EXISTS public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recipient_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  application_id UUID REFERENCES public.applications(id) ON DELETE SET NULL,
  content TEXT NOT NULL,
  read_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS on all tables
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.internships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Students RLS Policies
CREATE POLICY "students_select_own" ON public.students FOR SELECT USING (auth.uid() = id);
CREATE POLICY "students_select_companies" ON public.students FOR SELECT USING (EXISTS (
  SELECT 1 FROM public.companies WHERE id = auth.uid()
));
CREATE POLICY "students_insert_own" ON public.students FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "students_update_own" ON public.students FOR UPDATE USING (auth.uid() = id);

-- Companies RLS Policies
CREATE POLICY "companies_select_own" ON public.companies FOR SELECT USING (auth.uid() = id);
CREATE POLICY "companies_select_public" ON public.companies FOR SELECT USING (true); -- Students can view all companies
CREATE POLICY "companies_insert_own" ON public.companies FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "companies_update_own" ON public.companies FOR UPDATE USING (auth.uid() = id);

-- Skills RLS Policies
CREATE POLICY "skills_select_own" ON public.skills FOR SELECT USING (student_id = auth.uid());
CREATE POLICY "skills_select_for_viewing" ON public.skills FOR SELECT USING (EXISTS (
  SELECT 1 FROM public.students s WHERE s.id = student_id
));
CREATE POLICY "skills_insert_own" ON public.skills FOR INSERT WITH CHECK (student_id = auth.uid());
CREATE POLICY "skills_update_own" ON public.skills FOR UPDATE USING (student_id = auth.uid());
CREATE POLICY "skills_delete_own" ON public.skills FOR DELETE USING (student_id = auth.uid());

-- Internships RLS Policies
CREATE POLICY "internships_select_all" ON public.internships FOR SELECT USING (true); -- Everyone can view
CREATE POLICY "internships_insert_own" ON public.internships FOR INSERT WITH CHECK (company_id = auth.uid());
CREATE POLICY "internships_update_own" ON public.internships FOR UPDATE USING (company_id = auth.uid());
CREATE POLICY "internships_delete_own" ON public.internships FOR DELETE USING (company_id = auth.uid());

-- Applications RLS Policies
CREATE POLICY "applications_select_own_student" ON public.applications FOR SELECT USING (student_id = auth.uid());
CREATE POLICY "applications_select_own_company" ON public.applications FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.internships WHERE id = internship_id AND company_id = auth.uid())
);
CREATE POLICY "applications_insert_own" ON public.applications FOR INSERT WITH CHECK (student_id = auth.uid());
CREATE POLICY "applications_update_own_student" ON public.applications FOR UPDATE USING (student_id = auth.uid());
CREATE POLICY "applications_update_own_company" ON public.applications FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.internships WHERE id = internship_id AND company_id = auth.uid())
);

-- Messages RLS Policies
CREATE POLICY "messages_select_own" ON public.messages FOR SELECT USING (
  sender_id = auth.uid() OR recipient_id = auth.uid()
);
CREATE POLICY "messages_insert_own" ON public.messages FOR INSERT WITH CHECK (sender_id = auth.uid());
