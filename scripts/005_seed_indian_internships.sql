-- Seed data: Add realistic Indian internship opportunities in INR

-- Insert Indian companies (in addition to existing ones)
INSERT INTO public.companies (id, email, company_name, website, description, location, industry, company_size, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655550006'::uuid, 'hr@infosys.com', 'Infosys', 'https://infosys.com', 'Global IT consulting and services company with offices across India.', 'Bangalore, India', 'Technology', '5000+', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550007'::uuid, 'recruitment@flipkart.com', 'Flipkart', 'https://flipkart.com', 'Leading e-commerce platform in India with focus on tech innovation.', 'Bangalore, India', 'E-commerce', '1000-5000', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550008'::uuid, 'jobs@zomato.com', 'Zomato', 'https://zomato.com', 'India''s leading food delivery and restaurant discovery platform.', 'Gurgaon, India', 'Technology', '500-1000', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550009'::uuid, 'careers@byju.com', 'BYJU''S', 'https://byjus.com', 'EdTech platform revolutionizing education in India and globally.', 'Bangalore, India', 'Education Technology', '1000-5000', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550010'::uuid, 'hr@tcs.com', 'Tata Consultancy Services', 'https://tcs.com', 'One of India''s largest IT services companies with global presence.', 'Mumbai, India', 'Technology', '5000+', NOW(), NOW());

-- Insert Indian internships with INR currency
INSERT INTO public.internships (company_id, title, description, location, internship_type, duration_weeks, stipend_min, stipend_max, required_skills, required_gpa, currency, start_date, created_at, updated_at) VALUES
-- Infosys internships (₹15,000-25,000/month)
('550e8400-e29b-41d4-a716-446655550006'::uuid, 'Software Engineering Intern - Bangalore', 'Work on enterprise software solutions for global clients. Join our innovation labs and work with latest technologies including cloud computing and AI.', 'Bangalore, India', 'on-site', 12, 15000, 22000, ARRAY['Java', 'Python', 'SQL'], 3.2, 'INR', '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550006'::uuid, 'Data Science Intern', 'Analyze large datasets and build machine learning models for business intelligence. Work with Python, TensorFlow, and big data technologies.', 'Bangalore, India', 'hybrid', 10, 16000, 24000, ARRAY['Python', 'Data Analysis', 'Machine Learning'], 3.4, 'INR', '2025-07-01', NOW(), NOW()),
-- Flipkart internships (₹20,000-30,000/month)
('550e8400-e29b-41d4-a716-446655550007'::uuid, 'Full Stack Developer Intern', 'Build features for India''s largest e-commerce platform. Work with React, Node.js, and PostgreSQL in a fast-paced startup environment.', 'Bangalore, India', 'remote', 12, 20000, 28000, ARRAY['React', 'Node.js', 'SQL'], 3.3, 'INR', '2025-06-15', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550007'::uuid, 'Backend Engineer Intern', 'Develop scalable backend systems for millions of users. Experience with microservices, Docker, and cloud infrastructure.', 'Bangalore, India', 'hybrid', 12, 22000, 30000, ARRAY['Java', 'AWS', 'Docker'], 3.5, 'INR', '2025-07-01', NOW(), NOW()),
-- Zomato internships (₹18,000-26,000/month)
('550e8400-e29b-41d4-a716-446655550008'::uuid, 'Product Engineer Intern', 'Build features that impact millions of users. Work on our mobile and web platforms with focus on performance and user experience.', 'Gurgaon, India', 'on-site', 10, 18000, 25000, ARRAY['React', 'JavaScript', 'Node.js'], 3.2, 'INR', '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550008'::uuid, 'Data Analytics Intern', 'Analyze user behavior and build dashboards to drive business decisions. Work with SQL, Python, and analytics tools.', 'Gurgaon, India', 'remote', 10, 16000, 23000, ARRAY['SQL', 'Python', 'Data Analysis'], 3.1, 'INR', '2025-07-15', NOW(), NOW()),
-- BYJU''S internships (₹17,000-25,000/month)
('550e8400-e29b-41d4-a716-446655550009'::uuid, 'Full Stack Developer Intern', 'Build educational technology products used by millions. Work with modern tech stack and focus on learning outcomes.', 'Bangalore, India', 'remote', 12, 17000, 24000, ARRAY['React', 'Node.js', 'MongoDB'], 3.0, 'INR', '2025-06-01', NOW(), NOW()),
-- TCS internships (₹14,000-20,000/month)
('550e8400-e29b-41d4-a716-446655550010'::uuid, 'IT Consulting Intern', 'Assist in IT consulting projects for global enterprises. Learn about enterprise solutions, cloud computing, and digital transformation.', 'Mumbai, India', 'on-site', 12, 14000, 20000, ARRAY['Java', 'SQL', 'AWS'], 3.1, 'INR', '2025-06-15', NOW(), NOW());
