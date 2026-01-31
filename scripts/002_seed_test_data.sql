-- Seed realistic test data for InternMatch

-- Seed test students (use real auth UIDs if available, or generate UUIDs)
INSERT INTO public.students (id, email, first_name, last_name, bio, university, graduation_year, location, phone, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655440001'::uuid, 'alex.chen@university.edu', 'Alex', 'Chen', 'Passionate software engineer interested in AI and machine learning. Looking for summer internships at innovative tech companies.', 'Stanford University', 2025, 'San Francisco, CA', '+1-415-555-0001', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440002'::uuid, 'sarah.kumar@university.edu', 'Sarah', 'Kumar', 'Full-stack developer with experience in React and Node.js. Interested in fintech and startup environments.', 'UC Berkeley', 2025, 'Berkeley, CA', '+1-510-555-0002', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440003'::uuid, 'james.wilson@university.edu', 'James', 'Wilson', 'Data science enthusiast with strong Python skills. Looking to apply machine learning in real-world problems.', 'MIT', 2026, 'Cambridge, MA', '+1-617-555-0003', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440004'::uuid, 'emily.rodriguez@university.edu', 'Emily', 'Rodriguez', 'UX/UI designer with portfolio in digital products. Seeking design internship at tech-forward companies.', 'Carnegie Mellon University', 2025, 'Pittsburgh, PA', '+1-412-555-0004', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440005'::uuid, 'michael.tang@university.edu', 'Michael', 'Tang', 'Backend developer specializing in cloud infrastructure and microservices. AWS certified.', 'Georgia Tech', 2025, 'Atlanta, GA', '+1-404-555-0005', NOW(), NOW());

-- Seed test companies
INSERT INTO public.companies (id, email, company_name, website, description, location, industry, company_size, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655550001'::uuid, 'hr@techcorp.com', 'TechCorp', 'https://techcorp.com', 'Leading enterprise software company focused on cloud infrastructure and AI solutions.', 'San Francisco, CA', 'Technology', '1000-5000', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550002'::uuid, 'recruitment@fintech.com', 'FinTech Innovations', 'https://fintech-innovations.com', 'Revolutionizing financial services with cutting-edge technology and fintech solutions.', 'New York, NY', 'Finance', '100-500', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550003'::uuid, 'careers@ailab.com', 'AI Research Lab', 'https://ailab.com', 'Pioneering research in artificial intelligence and machine learning applications.', 'Boston, MA', 'Research & Development', '50-200', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550004'::uuid, 'jobs@designstudio.com', 'Creative Design Studio', 'https://designstudio.com', 'Award-winning digital design agency creating experiences for Fortune 500 companies.', 'Los Angeles, CA', 'Design', '50-200', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550005'::uuid, 'hr@megabank.com', 'MegaBank', 'https://megabank.com', 'Global financial institution with focus on digital transformation and innovation.', 'Chicago, IL', 'Finance', '5000+', NOW(), NOW());

-- Seed skills for students
INSERT INTO public.skills (student_id, skill_name, proficiency_level) VALUES
-- Alex Chen
('550e8400-e29b-41d4-a716-446655440001'::uuid, 'Python', 'advanced'),
('550e8400-e29b-41d4-a716-446655440001'::uuid, 'JavaScript', 'advanced'),
('550e8400-e29b-41d4-a716-446655440001'::uuid, 'React', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440001'::uuid, 'Machine Learning', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440001'::uuid, 'Git', 'advanced'),
-- Sarah Kumar
('550e8400-e29b-41d4-a716-446655440002'::uuid, 'React', 'advanced'),
('550e8400-e29b-41d4-a716-446655440002'::uuid, 'Node.js', 'advanced'),
('550e8400-e29b-41d4-a716-446655440002'::uuid, 'SQL', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440002'::uuid, 'REST APIs', 'advanced'),
('550e8400-e29b-41d4-a716-446655440002'::uuid, 'TypeScript', 'intermediate'),
-- James Wilson
('550e8400-e29b-41d4-a716-446655440003'::uuid, 'Python', 'advanced'),
('550e8400-e29b-41d4-a716-446655440003'::uuid, 'Data Analysis', 'advanced'),
('550e8400-e29b-41d4-a716-446655440003'::uuid, 'SQL', 'advanced'),
('550e8400-e29b-41d4-a716-446655440003'::uuid, 'TensorFlow', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440003'::uuid, 'R', 'intermediate'),
-- Emily Rodriguez
('550e8400-e29b-41d4-a716-446655440004'::uuid, 'Figma', 'advanced'),
('550e8400-e29b-41d4-a716-446655440004'::uuid, 'UI/UX Design', 'advanced'),
('550e8400-e29b-41d4-a716-446655440004'::uuid, 'Prototyping', 'advanced'),
('550e8400-e29b-41d4-a716-446655440004'::uuid, 'User Research', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440004'::uuid, 'Adobe XD', 'intermediate'),
-- Michael Tang
('550e8400-e29b-41d4-a716-446655440005'::uuid, 'Java', 'advanced'),
('550e8400-e29b-41d4-a716-446655440005'::uuid, 'AWS', 'advanced'),
('550e8400-e29b-41d4-a716-446655440005'::uuid, 'Docker', 'advanced'),
('550e8400-e29b-41d4-a716-446655440005'::uuid, 'Kubernetes', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440005'::uuid, 'Microservices', 'intermediate');

-- Seed internships
INSERT INTO public.internships (company_id, title, description, location, internship_type, duration_weeks, stipend_min, stipend_max, required_skills, required_gpa, start_date, created_at, updated_at) VALUES
-- TechCorp internships
('550e8400-e29b-41d4-a716-446655550001'::uuid, 'Software Engineering Intern', 'Join our engineering team to work on cloud infrastructure and scalability challenges. You''ll work alongside senior engineers on production systems serving millions of users.', 'San Francisco, CA', 'hybrid', 12, 5000, 7000, ARRAY['Python', 'JavaScript', 'AWS'], 3.5, '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550001'::uuid, 'Frontend Developer Intern', 'Build user interfaces for our next-generation SaaS platform. Experience with modern React patterns and component architecture.', 'San Francisco, CA', 'remote', 12, 4500, 6500, ARRAY['React', 'TypeScript', 'JavaScript'], 3.3, '2025-06-15', NOW(), NOW()),
-- FinTech Innovations
('550e8400-e29b-41d4-a716-446655550002'::uuid, 'Full Stack Developer Intern', 'Develop payment processing systems and financial dashboards. Work with cutting-edge fintech technologies in a fast-paced startup environment.', 'New York, NY', 'on-site', 10, 6000, 8000, ARRAY['React', 'Node.js', 'SQL'], 3.4, '2025-07-01', NOW(), NOW()),
-- AI Research Lab
('550e8400-e29b-41d4-a716-446655550003'::uuid, 'Machine Learning Research Intern', 'Conduct research on deep learning models and neural networks. Publish findings and contribute to open-source ML projects.', 'Boston, MA', 'on-site', 12, 5500, 7500, ARRAY['Python', 'Machine Learning', 'TensorFlow'], 3.6, '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550003'::uuid, 'Data Science Intern', 'Analyze large datasets and build predictive models. Work with Python, SQL, and visualization tools.', 'Boston, MA', 'hybrid', 10, 5000, 7000, ARRAY['Python', 'SQL', 'Data Analysis'], 3.4, '2025-07-15', NOW(), NOW()),
-- Creative Design Studio
('550e8400-e29b-41d4-a716-446655550004'::uuid, 'UX/UI Design Intern', 'Design user experiences for major digital products. Collaborate with product teams and conduct user research.', 'Los Angeles, CA', 'on-site', 12, 4000, 5500, ARRAY['Figma', 'UI/UX Design', 'Prototyping'], 3.2, '2025-06-01', NOW(), NOW()),
-- MegaBank
('550e8400-e29b-41d4-a716-446655550005'::uuid, 'Backend Engineering Intern', 'Work on core financial systems and APIs. Experience with Java, cloud technologies, and financial data processing.', 'Chicago, IL', 'hybrid', 12, 6500, 8500, ARRAY['Java', 'AWS', 'Docker'], 3.5, '2025-06-15', NOW(), NOW());

-- Seed applications
INSERT INTO public.applications (student_id, internship_id, status, match_score, cover_letter, created_at, updated_at) VALUES
-- Alex Chen applications
('550e8400-e29b-41d4-a716-446655440001'::uuid, (SELECT id FROM public.internships WHERE title = 'Software Engineering Intern' LIMIT 1), 'applied', 92, 'I am excited about the opportunity to work on cloud infrastructure at TechCorp. My experience with Python and JavaScript aligns perfectly with your requirements.', NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days'),
('550e8400-e29b-41d4-a716-446655440001'::uuid, (SELECT id FROM public.internships WHERE title = 'Machine Learning Research Intern' LIMIT 1), 'shortlisted', 88, 'With my strong foundation in machine learning and Python, I am ready to contribute to cutting-edge research at your lab.', NOW() - INTERVAL '3 days', NOW() - INTERVAL '1 day'),
-- Sarah Kumar applications
('550e8400-e29b-41d4-a716-446655440002'::uuid, (SELECT id FROM public.internships WHERE title = 'Frontend Developer Intern' LIMIT 1), 'applied', 95, 'I am highly interested in building beautiful and scalable UI components for your platform.', NOW() - INTERVAL '7 days', NOW() - INTERVAL '7 days'),
('550e8400-e29b-41d4-a716-446655440002'::uuid, (SELECT id FROM public.internships WHERE title = 'Full Stack Developer Intern' LIMIT 1), 'reviewed', 90, 'My experience with React and Node.js makes me an ideal candidate for your fintech solutions.', NOW() - INTERVAL '4 days', NOW() - INTERVAL '2 days'),
-- James Wilson applications
('550e8400-e29b-41d4-a716-446655440003'::uuid, (SELECT id FROM public.internships WHERE title = 'Machine Learning Research Intern' LIMIT 1), 'shortlisted', 94, 'I am passionate about applying machine learning to real-world problems and contributing to research.', NOW() - INTERVAL '6 days', NOW() - INTERVAL '1 day'),
('550e8400-e29b-41d4-a716-446655440003'::uuid, (SELECT id FROM public.internships WHERE title = 'Data Science Intern' LIMIT 1), 'applied', 89, 'With my strong background in data analysis and Python, I am ready to tackle complex data science challenges.', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days'),
-- Emily Rodriguez applications
('550e8400-e29b-41d4-a716-446655440004'::uuid, (SELECT id FROM public.internships WHERE title = 'UX/UI Design Intern' LIMIT 1), 'applied', 91, 'I am thrilled to bring my design skills to your creative team and contribute to impactful user experiences.', NOW() - INTERVAL '8 days', NOW() - INTERVAL '8 days'),
-- Michael Tang applications
('550e8400-e29b-41d4-a716-446655440005'::uuid, (SELECT id FROM public.internships WHERE title = 'Backend Engineering Intern' LIMIT 1), 'applied', 96, 'With my AWS expertise and backend experience, I am confident in contributing to MegaBank''s financial systems.', NOW() - INTERVAL '4 days', NOW() - INTERVAL '4 days');

-- Seed messages
INSERT INTO public.messages (sender_id, recipient_id, application_id, content, created_at) VALUES
-- Conversation between Alex and TechCorp
('550e8400-e29b-41d4-a716-446655440001'::uuid, '550e8400-e29b-41d4-a716-446655550001'::uuid, 
  (SELECT id FROM public.applications WHERE student_id = '550e8400-e29b-41d4-a716-446655440001'::uuid AND student_id != NULL LIMIT 1),
  'Hi, I applied for the Software Engineering Intern position. I''m very interested in learning more about the role.', NOW() - INTERVAL '2 days'),
('550e8400-e29b-41d4-a716-446655550001'::uuid, '550e8400-e29b-41d4-a716-446655440001'::uuid, 
  (SELECT id FROM public.applications WHERE student_id = '550e8400-e29b-41d4-a716-446655440001'::uuid AND student_id != NULL LIMIT 1),
  'Thank you for your application! Your background looks impressive. We''d like to schedule an interview.', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day'),
-- Conversation between Sarah and FinTech
('550e8400-e29b-41d4-a716-446655440002'::uuid, '550e8400-e29b-41d4-a716-446655550002'::uuid, 
  (SELECT id FROM public.applications WHERE student_id = '550e8400-e29b-41d4-a716-446655440002'::uuid LIMIT 1),
  'I''m excited about building financial products at your company. Can you tell me more about the tech stack?', NOW() - INTERVAL '3 days'),
('550e8400-e29b-41d4-a716-446655550002'::uuid, '550e8400-e29b-41d4-a716-446655440002'::uuid, 
  (SELECT id FROM public.applications WHERE student_id = '550e8400-e29b-41d4-a716-446655440002'::uuid LIMIT 1),
  'Great question! We primarily use React, Node.js, and PostgreSQL. Looking forward to discussing more!', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days');
