-- Seed data: Add Indian students with relevant skills for Indian internships

-- Insert Indian students (additional to existing ones)
INSERT INTO public.students (id, email, first_name, last_name, bio, university, graduation_year, location, phone, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655440006'::uuid, 'rajesh.sharma@iit.edu', 'Rajesh', 'Sharma', 'Third-year Computer Science student at IIT Delhi. Passionate about full-stack development and open-source contributions.', 'Indian Institute of Technology Delhi', 2025, 'Delhi, India', '+91-98765-43210', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440007'::uuid, 'priya.gupta@bits.edu', 'Priya', 'Gupta', 'BITS Pilani student majoring in Computer Science. Interested in product management and data science internships.', 'BITS Pilani', 2025, 'Hyderabad, India', '+91-97654-32109', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440008'::uuid, 'arjun.nair@nit.edu', 'Arjun', 'Nair', 'NIT student with strong backend development skills. Looking for opportunities to work on scalable systems.', 'National Institute of Technology Karnataka', 2026, 'Bangalore, India', '+91-96543-21098', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440009'::uuid, 'aisha.khan@delhi.edu', 'Aisha', 'Khan', 'Delhi University CS graduate seeking internship in fintech or data science.', 'Delhi University', 2025, 'Mumbai, India', '+91-95432-10987', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'vikram.patel@vit.edu', 'Vikram', 'Patel', 'VIT student interested in machine learning and AI applications. Participated in multiple hackathons.', 'VIT University', 2026, 'Pune, India', '+91-94321-09876', NOW(), NOW());

-- Insert skills for Indian students
INSERT INTO public.skills (student_id, skill_name, proficiency_level) VALUES
-- Rajesh Sharma - Full Stack Developer
('550e8400-e29b-41d4-a716-446655440006'::uuid, 'React', 'advanced'),
('550e8400-e29b-41d4-a716-446655440006'::uuid, 'Node.js', 'advanced'),
('550e8400-e29b-41d4-a716-446655440006'::uuid, 'SQL', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440006'::uuid, 'JavaScript', 'advanced'),
('550e8400-e29b-41d4-a716-446655440006'::uuid, 'REST APIs', 'advanced'),
-- Priya Gupta - Data Scientist
('550e8400-e29b-41d4-a716-446655440007'::uuid, 'Python', 'advanced'),
('550e8400-e29b-41d4-a716-446655440007'::uuid, 'Data Analysis', 'advanced'),
('550e8400-e29b-41d4-a716-446655440007'::uuid, 'SQL', 'advanced'),
('550e8400-e29b-41d4-a716-446655440007'::uuid, 'Machine Learning', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440007'::uuid, 'Tableau', 'intermediate'),
-- Arjun Nair - Backend Developer
('550e8400-e29b-41d4-a716-446655440008'::uuid, 'Java', 'advanced'),
('550e8400-e29b-41d4-a716-446655440008'::uuid, 'AWS', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440008'::uuid, 'Docker', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440008'::uuid, 'Microservices', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440008'::uuid, 'SQL', 'advanced'),
-- Aisha Khan - Fintech Developer
('550e8400-e29b-41d4-a716-446655440009'::uuid, 'Python', 'advanced'),
('550e8400-e29b-41d4-a716-446655440009'::uuid, 'JavaScript', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440009'::uuid, 'React', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440009'::uuid, 'Financial Analysis', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440009'::uuid, 'Data Analysis', 'intermediate'),
-- Vikram Patel - ML Engineer
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'Python', 'advanced'),
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'TensorFlow', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'Machine Learning', 'advanced'),
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'Data Analysis', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'R', 'intermediate');
