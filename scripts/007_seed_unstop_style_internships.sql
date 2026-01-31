-- Seed comprehensive fake internship data inspired by Unstop
-- Focus on Indian companies, roles, and INR-based stipends

-- Insert additional Indian students
INSERT INTO public.students (id, email, first_name, last_name, bio, university, graduation_year, location, phone, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'ravi.sharma@iit.ac.in', 'Ravi', 'Sharma', 'B.Tech CSE student from IIT Delhi. Passionate about backend development and system design. Experience with Java, Python, and Spring Boot.', 'Indian Institute of Technology Delhi', 2025, 'Delhi, India', '+91-98765-43210', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440011'::uuid, 'priya.patel@bits.ac.in', 'Priya', 'Patel', 'BITS Pilani CS student. Full-stack developer interested in web technologies and startups. Strong in React and Node.js.', 'BITS Pilani', 2025, 'Goa, India', '+91-98765-43211', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440012'::uuid, 'arjun.nair@nit.ac.in', 'Arjun', 'Nair', 'NIT Bangalore B.Tech. Aspiring data scientist with strong foundation in Python and machine learning. GPA 3.7', 'National Institute of Technology Bangalore', 2025, 'Bangalore, India', '+91-98765-43212', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440013'::uuid, 'deepika.verma@du.ac.in', 'Deepika', 'Verma', 'Delhi University B.Sc Computer Science. Frontend developer with UI/UX focus. Figma and React expert.', 'Delhi University', 2025, 'Delhi, India', '+91-98765-43213', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440014'::uuid, 'nikhil.gupta@vit.ac.in', 'Nikhil', 'Gupta', 'VIT Vellore B.Tech. Android developer and competitive programmer. Interested in mobile app development.', 'Vellore Institute of Technology', 2025, 'Vellore, India', '+91-98765-43214', NOW(), NOW());

-- Add skills for Indian students
INSERT INTO public.skills (student_id, skill_name, proficiency_level) VALUES
-- Ravi Sharma
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'Java', 'advanced'),
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'Python', 'advanced'),
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'Spring Boot', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'AWS', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440010'::uuid, 'SQL', 'advanced'),
-- Priya Patel
('550e8400-e29b-41d4-a716-446655440011'::uuid, 'React', 'advanced'),
('550e8400-e29b-41d4-a716-446655440011'::uuid, 'Node.js', 'advanced'),
('550e8400-e29b-41d4-a716-446655440011'::uuid, 'TypeScript', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440011'::uuid, 'MongoDB', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440011'::uuid, 'REST APIs', 'advanced'),
-- Arjun Nair
('550e8400-e29b-41d4-a716-446655440012'::uuid, 'Python', 'advanced'),
('550e8400-e29b-41d4-a716-446655440012'::uuid, 'Data Analysis', 'advanced'),
('550e8400-e29b-41d4-a716-446655440012'::uuid, 'Machine Learning', 'advanced'),
('550e8400-e29b-41d4-a716-446655440012'::uuid, 'SQL', 'advanced'),
('550e8400-e29b-41d4-a716-446655440012'::uuid, 'Pandas', 'advanced'),
-- Deepika Verma
('550e8400-e29b-41d4-a716-446655440013'::uuid, 'Figma', 'advanced'),
('550e8400-e29b-41d4-a716-446655440013'::uuid, 'React', 'advanced'),
('550e8400-e29b-41d4-a716-446655440013'::uuid, 'UI/UX Design', 'advanced'),
('550e8400-e29b-41d4-a716-446655440013'::uuid, 'HTML/CSS', 'advanced'),
('550e8400-e29b-41d4-a716-446655440013'::uuid, 'JavaScript', 'intermediate'),
-- Nikhil Gupta
('550e8400-e29b-41d4-a716-446655440014'::uuid, 'Android', 'advanced'),
('550e8400-e29b-41d4-a716-446655440014'::uuid, 'Kotlin', 'advanced'),
('550e8400-e29b-41d4-a716-446655440014'::uuid, 'Java', 'advanced'),
('550e8400-e29b-41d4-a716-446655440014'::uuid, 'Firebase', 'intermediate'),
('550e8400-e29b-41d4-a716-446655440014'::uuid, 'C++', 'intermediate');

-- Insert major Indian tech companies
INSERT INTO public.companies (id, email, company_name, website, description, location, industry, company_size, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655550020'::uuid, 'careers@amazon.com', 'Amazon India', 'https://amazon.in', 'Global e-commerce and cloud computing leader with massive presence in India.', 'Bangalore, India', 'Technology', '5000+', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550021'::uuid, 'jobs@google.com', 'Google India', 'https://google.com', 'Tech giant with R&D centers across major Indian cities.', 'Bangalore, India', 'Technology', '5000+', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550022'::uuid, 'careers@microsoft.com', 'Microsoft India', 'https://microsoft.com', 'Global software and cloud services leader with strong India operations.', 'Hyderabad, India', 'Technology', '5000+', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550023'::uuid, 'jobs@swiggy.com', 'Swiggy', 'https://swiggy.com', 'India''s leading food and logistics delivery platform with aggressive tech hiring.', 'Bangalore, India', 'E-commerce & Logistics', '1000-5000', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550024'::uuid, 'recruitment@phonepe.com', 'PhonePe', 'https://phonepe.com', 'India''s leading digital payments app backed by Walmart and Flipkart.', 'Bangalore, India', 'FinTech', '500-1000', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550025'::uuid, 'careers@paytm.com', 'Paytm', 'https://paytm.com', 'Leading Indian digital payments and financial services platform.', 'Noida, India', 'FinTech', '1000-5000', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550026'::uuid, 'jobs@ola.com', 'Ola', 'https://ola.com', 'India''s ride-sharing and mobility platform with global ambitions.', 'Bangalore, India', 'Mobility & Technology', '500-1000', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550027'::uuid, 'careers@razorpay.com', 'Razorpay', 'https://razorpay.com', 'India''s leading payments platform for businesses and startups.', 'Bangalore, India', 'FinTech', '100-500', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550028'::uuid, 'jobs@unacademy.com', 'Unacademy', 'https://unacademy.com', 'Leading online learning platform transforming education in India.', 'Bangalore, India', 'EdTech', '500-1000', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550029'::uuid, 'recruitment@cleartax.com', 'ClearTax', 'https://cleartax.com', 'Tax technology startup revolutionizing compliance and accounting.', 'Bangalore, India', 'FinTech', '100-500', NOW(), NOW());

-- Insert 25+ realistic Indian internships with INR stipends based on Unstop patterns
INSERT INTO public.internships (company_id, title, description, location, internship_type, duration_weeks, stipend_min, stipend_max, required_skills, required_gpa, currency, start_date, created_at, updated_at) VALUES

-- Amazon India (₹20,000-30,000/month)
('550e8400-e29b-41d4-a716-446655550020'::uuid, 'SDE Intern - Summer 2025', 'Work on Amazon''s core infrastructure and services. Build scalable systems used by millions of customers. Experience with distributed systems and cloud architecture.', 'Bangalore, India', 'on-site', 12, 25000, 32000, ARRAY['Java', 'Python', 'AWS', 'SQL'], 3.5, 'INR', '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550020'::uuid, 'Data Science Intern', 'Analyze petabytes of data to improve Amazon''s recommendations and search. Work with ML models and big data technologies at scale.', 'Bangalore, India', 'on-site', 12, 23000, 28000, ARRAY['Python', 'Machine Learning', 'SQL', 'Data Analysis'], 3.6, 'INR', '2025-06-15', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550020'::uuid, 'Product Manager Intern', 'Shape the future of Amazon''s products. Work on strategy, user research, and product development. Learn from world-class PMs.', 'Bangalore, India', 'hybrid', 12, 20000, 25000, ARRAY['Analytical Skills', 'Communication', 'Data Analysis'], 3.4, 'INR', '2025-07-01', NOW(), NOW()),

-- Google India (₹22,000-32,000/month)
('550e8400-e29b-41d4-a716-446655550021'::uuid, 'Software Engineer Intern', 'Build products that reach billions globally. Work on Google Search, Android, or Cloud infrastructure. Collaborate with world-class engineers.', 'Bangalore, India', 'on-site', 12, 26000, 32000, ARRAY['Python', 'JavaScript', 'C++', 'Data Structures'], 3.6, 'INR', '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550021'::uuid, 'UX Design Intern', 'Design user experiences for millions. Conduct user research, create prototypes, and influence design decisions at scale.', 'Bangalore, India', 'on-site', 10, 22000, 28000, ARRAY['UI/UX Design', 'Figma', 'Prototyping', 'User Research'], 3.3, 'INR', '2025-06-15', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550021'::uuid, 'Business Analyst Intern', 'Analyze market trends and user behavior. Support strategic initiatives and business growth across Google''s products.', 'Bangalore, India', 'hybrid', 10, 19000, 24000, ARRAY['Data Analysis', 'SQL', 'Business Acumen'], 3.2, 'INR', '2025-07-01', NOW(), NOW()),

-- Microsoft India (₹21,000-30,000/month)
('550e8400-e29b-41d4-a716-446655550022'::uuid, 'Cloud Engineer Intern', 'Build cloud infrastructure on Azure. Work with enterprise solutions, microservices, and DevOps practices.', 'Hyderabad, India', 'on-site', 12, 24000, 30000, ARRAY['Azure', 'DevOps', 'C#', 'Python'], 3.5, 'INR', '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550022'::uuid, 'AI/ML Engineer Intern', 'Work on machine learning models and AI solutions for enterprise customers. Experience with TensorFlow and PyTorch.', 'Hyderabad, India', 'on-site', 12, 23000, 29000, ARRAY['Python', 'Machine Learning', 'TensorFlow'], 3.6, 'INR', '2025-06-15', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550022'::uuid, 'Security Researcher Intern', 'Research and identify security vulnerabilities. Work on cybersecurity initiatives and contribute to secure product development.', 'Hyderabad, India', 'on-site', 10, 22000, 27000, ARRAY['Security', 'C++', 'Python'], 3.7, 'INR', '2025-07-01', NOW(), NOW()),

-- Swiggy (₹18,000-26,000/month)
('550e8400-e29b-41d4-a716-446655550023'::uuid, 'Backend Engineer Intern', 'Build scalable backend systems for millions of orders. Work with microservices, Docker, and real-time systems.', 'Bangalore, India', 'on-site', 12, 21000, 26000, ARRAY['Java', 'Python', 'Docker', 'SQL'], 3.4, 'INR', '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550023'::uuid, 'Frontend Engineer Intern', 'Build user-facing features on Swiggy app. Work with React Native and create seamless delivery experiences.', 'Bangalore, India', 'on-site', 12, 19000, 24000, ARRAY['React', 'JavaScript', 'React Native'], 3.3, 'INR', '2025-06-15', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550023'::uuid, 'Data Analytics Intern', 'Analyze delivery patterns, customer behavior, and business metrics. Drive decisions through data insights.', 'Bangalore, India', 'remote', 10, 18000, 23000, ARRAY['SQL', 'Python', 'Data Analysis', 'Excel'], 3.2, 'INR', '2025-07-01', NOW(), NOW()),

-- PhonePe (₹20,000-28,000/month)
('550e8400-e29b-41d4-a716-446655550024'::uuid, 'FinTech Engineer Intern', 'Build payment systems and financial products. Work on real-time transactions, security, and scalability.', 'Bangalore, India', 'on-site', 12, 22000, 28000, ARRAY['Java', 'Python', 'Payments', 'SQL'], 3.5, 'INR', '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550024'::uuid, 'Mobile Developer Intern', 'Develop iOS/Android apps used by 50M+ users. Work on payments, UPI integration, and user experiences.', 'Bangalore, India', 'on-site', 12, 20000, 26000, ARRAY['Android', 'Kotlin', 'Swift', 'Firebase'], 3.4, 'INR', '2025-06-15', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550024'::uuid, 'Data Science Intern', 'Build ML models for fraud detection and user recommendations. Work with real-time payment data.', 'Bangalore, India', 'remote', 12, 21000, 27000, ARRAY['Python', 'Machine Learning', 'SQL'], 3.6, 'INR', '2025-07-01', NOW(), NOW()),

-- Paytm (₹17,000-25,000/month)
('550e8400-e29b-41d4-a716-446655550025'::uuid, 'Java Developer Intern', 'Build payment and financial services platforms. Experience with high-volume transactions and scalability.', 'Noida, India', 'on-site', 12, 19000, 24000, ARRAY['Java', 'Spring Boot', 'SQL', 'AWS'], 3.4, 'INR', '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550025'::uuid, 'React Developer Intern', 'Build consumer-facing web applications for millions of users. Work on Paytm''s main platform and payments flow.', 'Noida, India', 'on-site', 12, 17000, 22000, ARRAY['React', 'JavaScript', 'Node.js'], 3.3, 'INR', '2025-06-15', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550025'::uuid, 'QA Engineer Intern', 'Test fintech systems and ensure reliability. Work on automation, performance testing, and quality assurance.', 'Noida, India', 'on-site', 10, 15000, 20000, ARRAY['Testing', 'Selenium', 'Python'], 3.1, 'INR', '2025-07-01', NOW(), NOW()),

-- Ola (₹18,000-25,000/month)
('550e8400-e29b-41d4-a716-446655550026'::uuid, 'Backend Engineer Intern', 'Build systems that power millions of rides. Work on real-time location services, matching algorithms, and scalability.', 'Bangalore, India', 'on-site', 12, 20000, 25000, ARRAY['Python', 'Go', 'SQL', 'Redis'], 3.4, 'INR', '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550026'::uuid, 'Mobile Developer Intern', 'Build Ola consumer or driver app. Create seamless ride booking and delivery experiences for millions.', 'Bangalore, India', 'on-site', 12, 18000, 23000, ARRAY['Android', 'Kotlin', 'Swift'], 3.3, 'INR', '2025-06-15', NOW(), NOW()),

-- Razorpay (₹19,000-27,000/month)
('550e8400-e29b-41d4-a716-446655550027'::uuid, 'SDE Intern', 'Build payments infrastructure for Indian startups and SMBs. Work on APIs, webhooks, and payment processing.', 'Bangalore, India', 'on-site', 12, 21000, 27000, ARRAY['Python', 'Node.js', 'Go', 'SQL'], 3.5, 'INR', '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550027'::uuid, 'Frontend Engineer Intern', 'Build Razorpay dashboards and checkout experiences. Work on performance and user experience optimization.', 'Bangalore, India', 'remote', 12, 19000, 25000, ARRAY['React', 'TypeScript', 'JavaScript'], 3.3, 'INR', '2025-06-15', NOW(), NOW()),

-- Unacademy (₹16,000-23,000/month)
('550e8400-e29b-41d4-a716-446655550028'::uuid, 'Full Stack Engineer Intern', 'Build educational platforms used by millions. Work on video streaming, live classes, and learning analytics.', 'Bangalore, India', 'on-site', 12, 18000, 23000, ARRAY['React', 'Node.js', 'Python', 'MongoDB'], 3.3, 'INR', '2025-06-01', NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655550028'::uuid, 'Content Operations Intern', 'Support content creation and quality assurance. Work with educators and ensure platform quality.', 'Bangalore, India', 'hybrid', 10, 14000, 18000, ARRAY['Communication', 'Excel', 'Content Curation'], 3.0, 'INR', '2025-07-01', NOW(), NOW()),

-- ClearTax (₹17,000-24,000/month)
('550e8400-e29b-41d4-a716-446655550029'::uuid, 'Backend Engineer Intern', 'Build tax and compliance software. Work with large financial datasets and complex business logic.', 'Bangalore, India', 'on-site', 12, 19000, 24000, ARRAY['Python', 'Java', 'SQL', 'AWS'], 3.4, 'INR', '2025-06-01', NOW(), NOW());

-- Seed applications from Indian students
INSERT INTO public.applications (student_id, internship_id, status, match_score, cover_letter, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655440010'::uuid, 
  (SELECT id FROM public.internships WHERE title = 'SDE Intern - Summer 2025' AND company_id = '550e8400-e29b-41d4-a716-446655550020'::uuid LIMIT 1), 
  'applied', 94, 'With my strong foundation in Java and AWS, I''m excited to contribute to Amazon''s infrastructure team.', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days'),
('550e8400-e29b-41d4-a716-446655440010'::uuid, 
  (SELECT id FROM public.internships WHERE title = 'Cloud Engineer Intern' AND company_id = '550e8400-e29b-41d4-a716-446655550022'::uuid LIMIT 1), 
  'shortlisted', 92, 'Excited about Azure and DevOps. Ready to learn and contribute.', NOW() - INTERVAL '3 days', NOW() - INTERVAL '1 day'),
('550e8400-e29b-41d4-a716-446655440011'::uuid, 
  (SELECT id FROM public.internships WHERE title = 'Frontend Engineer Intern' AND company_id = '550e8400-e29b-41d4-a716-446655550027'::uuid LIMIT 1), 
  'applied', 96, 'As a passionate React developer, I''m looking forward to building Razorpay''s frontend.', NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days'),
('550e8400-e29b-41d4-a716-446655440011'::uuid, 
  (SELECT id FROM public.internships WHERE title = 'React Developer Intern' AND company_id = '550e8400-e29b-41d4-a716-446655550025'::uuid LIMIT 1), 
  'reviewed', 93, 'Strong React and Node.js experience. Ready to build Paytm''s next generation platform.', NOW() - INTERVAL '4 days', NOW() - INTERVAL '2 days'),
('550e8400-e29b-41d4-a716-446655440012'::uuid, 
  (SELECT id FROM public.internships WHERE title = 'Data Science Intern' WHERE company_id = '550e8400-e29b-41d4-a716-446655550024'::uuid LIMIT 1), 
  'applied', 98, 'ML and payment data analysis is my passion. Looking forward to working with PhonePe''s data team.', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day'),
('550e8400-e29b-41d4-a716-446655440012'::uuid, 
  (SELECT id FROM public.internships WHERE title = 'Data Analytics Intern' AND company_id = '550e8400-e29b-41d4-a716-446655550023'::uuid LIMIT 1), 
  'applied', 95, 'Data analysis and Python expertise ready to analyze Swiggy''s operational metrics.', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days'),
('550e8400-e29b-41d4-a716-446655440013'::uuid, 
  (SELECT id FROM public.internships WHERE title = 'UX Design Intern' AND company_id = '550e8400-e29b-41d4-a716-446655550021'::uuid LIMIT 1), 
  'shortlisted', 97, 'Thrilled to design UX for Google''s products. Portfolio showcases my design expertise.', NOW() - INTERVAL '6 days', NOW() - INTERVAL '1 day'),
('550e8400-e29b-41d4-a716-446655440014'::uuid, 
  (SELECT id FROM public.internships WHERE title = 'Mobile Developer Intern' AND company_id = '550e8400-e29b-41d4-a716-446655550024'::uuid LIMIT 1), 
  'applied', 91, 'Kotlin and Android expert. Ready to build PhonePe''s next generation mobile experience.', NOW() - INTERVAL '4 days', NOW() - INTERVAL '4 days');
