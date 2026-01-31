-- Create fictional but realistic companies for the internships
DO $$
DECLARE
  techvision_id UUID := gen_random_uuid();
  creativehub_id UUID := gen_random_uuid();
  datapulse_id UUID := gen_random_uuid();
  brandboost_id UUID := gen_random_uuid();
  designstudio_id UUID := gen_random_uuid();
  bizgrow_id UUID := gen_random_uuid();
  appforge_id UUID := gen_random_uuid();
  securetech_id UUID := gen_random_uuid();
  cloudnine_id UUID := gen_random_uuid();
  contentcraft_id UUID := gen_random_uuid();
  
  -- Auth user IDs for companies
  auth_techvision UUID := gen_random_uuid();
  auth_creativehub UUID := gen_random_uuid();
  auth_datapulse UUID := gen_random_uuid();
  auth_brandboost UUID := gen_random_uuid();
  auth_designstudio UUID := gen_random_uuid();
  auth_bizgrow UUID := gen_random_uuid();
  auth_appforge UUID := gen_random_uuid();
  auth_securetech UUID := gen_random_uuid();
  auth_cloudnine UUID := gen_random_uuid();
  auth_contentcraft UUID := gen_random_uuid();
BEGIN

  -- Insert auth users for companies (this is just for demo - in production, users would sign up normally)
  INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at)
  VALUES 
    (auth_techvision, 'hr@techvision.in', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
    (auth_creativehub, 'careers@creativehub.io', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
    (auth_datapulse, 'hiring@datapulse.ai', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
    (auth_brandboost, 'jobs@brandboost.com', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
    (auth_designstudio, 'intern@designstudio.in', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
    (auth_bizgrow, 'recruit@bizgrow.co', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
    (auth_appforge, 'hr@appforge.tech', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
    (auth_securetech, 'careers@securetech.io', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
    (auth_cloudnine, 'jobs@cloudnine.dev', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW()),
    (auth_contentcraft, 'hiring@contentcraft.in', crypt('password123', gen_salt('bf')), NOW(), NOW(), NOW())
  ON CONFLICT (id) DO NOTHING;

  -- Insert companies
  INSERT INTO public.companies (id, email, company_name, website, description, location, industry, company_size)
  VALUES
    (auth_techvision, 'hr@techvision.in', 'TechVision Solutions', 'www.techvision.in', 
     'Leading software development company specializing in web and mobile applications for startups and enterprises.', 
     'Bangalore, Karnataka', 'Information Technology', '100-500'),
    
    (auth_creativehub, 'careers@creativehub.io', 'CreativeHub Studio', 'www.creativehub.io',
     'Award-winning design agency focused on UI/UX design, branding, and digital experiences.',
     'Mumbai, Maharashtra', 'Design & Creative', '50-100'),
    
    (auth_datapulse, 'hiring@datapulse.ai', 'DataPulse Analytics', 'www.datapulse.ai',
     'AI and machine learning company helping businesses leverage data for intelligent decision-making.',
     'Hyderabad, Telangana', 'Data Science & AI', '200-500'),
    
    (auth_brandboost, 'jobs@brandboost.com', 'BrandBoost Marketing', 'www.brandboost.com',
     'Full-service digital marketing agency specializing in social media, content marketing, and brand strategy.',
     'Delhi NCR', 'Marketing & Advertising', '50-200'),
    
    (auth_designstudio, 'intern@designstudio.in', 'DesignStudio Pro', 'www.designstudio.in',
     'Premier graphic design studio creating stunning visuals for brands, publications, and digital media.',
     'Pune, Maharashtra', 'Design & Creative', '20-50'),
    
    (auth_bizgrow, 'recruit@bizgrow.co', 'BizGrow Partners', 'www.bizgrow.co',
     'Business consulting firm helping startups and SMEs scale through strategic partnerships and business development.',
     'Bangalore, Karnataka', 'Consulting', '100-200'),
    
    (auth_appforge, 'hr@appforge.tech', 'AppForge Technologies', 'www.appforge.tech',
     'Mobile app development company building innovative iOS and Android applications for global clients.',
     'Noida, Uttar Pradesh', 'Mobile Development', '50-100'),
    
    (auth_securetech, 'careers@securetech.io', 'SecureTech Systems', 'www.securetech.io',
     'Cybersecurity company providing penetration testing, security audits, and threat intelligence services.',
     'Chennai, Tamil Nadu', 'Cybersecurity', '100-300'),
    
    (auth_cloudnine, 'jobs@cloudnine.dev', 'CloudNine DevOps', 'www.cloudnine.dev',
     'Cloud infrastructure and DevOps consulting firm specializing in AWS, Azure, and Kubernetes deployments.',
     'Remote', 'Cloud & DevOps', '50-150'),
    
    (auth_contentcraft, 'hiring@contentcraft.in', 'ContentCraft Media', 'www.contentcraft.in',
     'Content creation agency producing engaging blogs, articles, and marketing copy for diverse industries.',
     'Jaipur, Rajasthan', 'Media & Content', '20-50')
  ON CONFLICT (id) DO NOTHING;

  -- Insert 15 professional internships across different categories
  
  -- 1. Web Development Internship
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks, 
    stipend_min, stipend_max, currency, required_skills, required_gpa, 
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_techvision,
    'Full Stack Web Development Intern',
    'Join our dynamic development team to build scalable web applications using modern technologies. You will work on real client projects and gain hands-on experience in both frontend and backend development.',
    'Bangalore, Karnataka',
    'hybrid',
    12,
    15000,
    20000,
    'INR',
    ARRAY['React', 'Node.js', 'JavaScript', 'MongoDB', 'REST API', 'Git'],
    3.0,
    E'• Develop and maintain responsive web applications using React and Node.js\n• Collaborate with senior developers on client projects\n• Write clean, maintainable code following best practices\n• Participate in code reviews and team meetings\n• Debug and troubleshoot application issues',
    E'Certificate of Completion | Letter of Recommendation | Flexible Work Hours | Mentorship from Senior Developers | Potential for Full-time Offer',
    (CURRENT_DATE + INTERVAL '30 days')::DATE,
    'BCA/BTech/MCA students or recent graduates | Strong programming fundamentals required',
    'Information Technology',
    (CURRENT_DATE + INTERVAL '45 days')::DATE
  );

  -- 2. UI/UX Design Internship
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_creativehub,
    'UI/UX Design Intern',
    'Work alongside our award-winning design team to create beautiful and intuitive user experiences for web and mobile applications. Perfect opportunity for creative minds passionate about design.',
    'Mumbai, Maharashtra',
    'on-site',
    16,
    12000,
    18000,
    'INR',
    ARRAY['Figma', 'Adobe XD', 'UI Design', 'UX Research', 'Prototyping', 'Wireframing'],
    2.8,
    E'• Design user interfaces for web and mobile applications\n• Conduct user research and create user personas\n• Develop wireframes, prototypes, and high-fidelity mockups\n• Collaborate with developers to implement designs\n• Present design concepts to clients and stakeholders\n• Maintain design system and component libraries',
    E'Certificate of Completion | Portfolio-worthy Projects | Industry Networking | Design Tool Licenses | Flexible Timings | Potential for PPO',
    (CURRENT_DATE + INTERVAL '25 days')::DATE,
    'Design students (B.Des/Any Graduate) | Portfolio required for application',
    'Design & Creative',
    (CURRENT_DATE + INTERVAL '40 days')::DATE
  );

  -- 3. Data Science & Machine Learning Internship
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_datapulse,
    'Data Science & AI Intern',
    'Dive into the world of data science and artificial intelligence. Work on real-world datasets, build predictive models, and contribute to cutting-edge AI projects that impact businesses.',
    'Hyderabad, Telangana',
    'hybrid',
    20,
    20000,
    28000,
    'INR',
    ARRAY['Python', 'Machine Learning', 'Data Analysis', 'TensorFlow', 'SQL', 'Statistics'],
    3.3,
    E'• Analyze large datasets to extract meaningful insights\n• Build and train machine learning models for business applications\n• Develop data pipelines and automation scripts\n• Create data visualizations and dashboards\n• Collaborate with data engineers and business analysts\n• Document findings and present results to stakeholders',
    E'Certificate of Completion | Letter of Recommendation | Access to Premium Datasets | GPU Cloud Credits | Research Publication Opportunity | Performance-based Stipend Increase',
    (CURRENT_DATE + INTERVAL '35 days')::DATE,
    'BTech/MTech/MCA in CS/IT/Data Science | Strong mathematics and statistics background',
    'Data Science & AI',
    (CURRENT_DATE + INTERVAL '50 days')::DATE
  );

  -- 4. Digital Marketing & Social Media Internship
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_brandboost,
    'Digital Marketing & Social Media Intern',
    'Join our marketing team to create engaging content, manage social media campaigns, and help brands grow their online presence. Perfect for creative marketers who love storytelling.',
    'Delhi NCR',
    'remote',
    12,
    10000,
    15000,
    'INR',
    ARRAY['Social Media Marketing', 'Content Writing', 'SEO', 'Google Analytics', 'Canva'],
    2.5,
    E'• Create and schedule engaging social media content across platforms\n• Manage social media accounts and engage with followers\n• Conduct keyword research and implement SEO strategies\n• Analyze campaign performance using analytics tools\n• Collaborate on email marketing campaigns\n• Assist in influencer outreach and partnerships',
    E'Certificate of Completion | Flexible Remote Work | Marketing Tool Access | Industry Certifications (Google Ads, Meta Blueprint) | Letter of Recommendation',
    (CURRENT_DATE + INTERVAL '20 days')::DATE,
    'Any Graduate | MBA students preferred | Strong written and verbal communication skills',
    'Marketing & Advertising',
    (CURRENT_DATE + INTERVAL '35 days')::DATE
  );

  -- 5. Graphic Design Internship
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_designstudio,
    'Graphic Design Intern',
    'Unleash your creativity by designing stunning visuals for brands, social media, and print media. Work on diverse projects ranging from logo design to complete brand identity packages.',
    'Pune, Maharashtra',
    'on-site',
    12,
    8000,
    12000,
    'INR',
    ARRAY['Adobe Photoshop', 'Adobe Illustrator', 'Graphic Design', 'Typography', 'Branding'],
    2.5,
    E'• Design graphics for social media, websites, and print materials\n• Create brand identities including logos, color palettes, and style guides\n• Develop marketing collateral such as brochures, flyers, and posters\n• Collaborate with clients to understand design requirements\n• Maintain organized design files and version control',
    E'Certificate of Completion | Portfolio Development | Adobe Creative Cloud License | Flexible Hours | Creative Freedom | Client Exposure',
    (CURRENT_DATE + INTERVAL '28 days')::DATE,
    'Design students or Any Graduate with design skills | Portfolio mandatory',
    'Design & Creative',
    (CURRENT_DATE + INTERVAL '42 days')::DATE
  );

  -- 6. Business Development Internship
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_bizgrow,
    'Business Development Intern',
    'Be part of our growth team and help identify new business opportunities, build partnerships, and drive revenue. Ideal for ambitious individuals interested in sales and business strategy.',
    'Bangalore, Karnataka',
    'hybrid',
    16,
    12000,
    18000,
    'INR',
    ARRAY['Business Development', 'Sales', 'Communication', 'Market Research', 'CRM Software'],
    3.0,
    E'• Research and identify potential clients and business opportunities\n• Conduct market analysis and competitive research\n• Assist in preparing business proposals and presentations\n• Support the sales team in client meetings and pitches\n• Maintain CRM database and track leads\n• Participate in networking events and industry conferences',
    E'Certificate of Completion | Letter of Recommendation | Sales Commission on Conversions | Networking Opportunities | Business Strategy Training | Potential Full-time Offer',
    (CURRENT_DATE + INTERVAL '22 days')::DATE,
    'BBA/MBA/Any Graduate | Excellent communication and negotiation skills required',
    'Consulting',
    (CURRENT_DATE + INTERVAL '38 days')::DATE
  );

  -- 7. Mobile App Development Internship - Android
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_appforge,
    'Android App Development Intern',
    'Build innovative mobile applications for Android platform using Kotlin and modern Android development practices. Work on apps used by thousands of users globally.',
    'Noida, Uttar Pradesh',
    'hybrid',
    16,
    15000,
    22000,
    'INR',
    ARRAY['Android', 'Kotlin', 'Java', 'Firebase', 'REST API', 'Git'],
    3.2,
    E'• Develop native Android applications using Kotlin/Java\n• Integrate RESTful APIs and third-party libraries\n• Implement Material Design guidelines and best practices\n• Debug and optimize app performance\n• Collaborate with designers and backend developers\n• Participate in sprint planning and agile ceremonies',
    E'Certificate of Completion | Letter of Recommendation | Published App in Portfolio | Device Testing Lab Access | Mentorship Program | Performance Bonus',
    (CURRENT_DATE + INTERVAL '27 days')::DATE,
    'BTech/BCA/MCA in CS/IT | Strong programming fundamentals in Java/Kotlin',
    'Mobile Development',
    (CURRENT_DATE + INTERVAL '43 days')::DATE
  );

  -- 8. Mobile App Development Internship - iOS
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_appforge,
    'iOS App Development Intern',
    'Create elegant iOS applications using Swift and SwiftUI. Join our mobile team to build apps that delight users with smooth animations and intuitive interfaces.',
    'Noida, Uttar Pradesh',
    'hybrid',
    16,
    15000,
    22000,
    'INR',
    ARRAY['Swift', 'iOS', 'SwiftUI', 'Xcode', 'REST API', 'Git'],
    3.2,
    E'• Develop native iOS applications using Swift and SwiftUI\n• Implement Apple Human Interface Guidelines\n• Integrate with backend APIs and cloud services\n• Test apps on various iOS devices and versions\n• Optimize app performance and memory management\n• Submit apps to App Store following review guidelines',
    E'Certificate of Completion | Letter of Recommendation | MacBook for Development | App Store Published App | Mentorship from Senior iOS Developers | Flexible Work Hours',
    (CURRENT_DATE + INTERVAL '27 days')::DATE,
    'BTech/BCA/MCA in CS/IT | Experience with Swift programming required',
    'Mobile Development',
    (CURRENT_DATE + INTERVAL '43 days')::DATE
  );

  -- 9. Cybersecurity Internship
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_securetech,
    'Cybersecurity Analyst Intern',
    'Protect digital assets by learning penetration testing, security auditing, and threat analysis. Gain hands-on experience with industry-standard security tools and frameworks.',
    'Chennai, Tamil Nadu',
    'on-site',
    20,
    18000,
    25000,
    'INR',
    ARRAY['Cybersecurity', 'Network Security', 'Linux', 'Python', 'Ethical Hacking', 'OWASP'],
    3.3,
    E'• Conduct vulnerability assessments and penetration testing\n• Monitor security systems and analyze security logs\n• Assist in security audits and compliance checks\n• Document security findings and prepare reports\n• Research emerging threats and security trends\n• Support incident response and forensics activities',
    E'Certificate of Completion | Letter of Recommendation | Security Certifications (CEH/CompTIA) Preparation | Access to Premium Security Tools | Industry Mentorship | High Potential for Full-time Role',
    (CURRENT_DATE + INTERVAL '32 days')::DATE,
    'BTech/MTech in CS/IT/Cybersecurity | Knowledge of networking and operating systems',
    'Cybersecurity',
    (CURRENT_DATE + INTERVAL '48 days')::DATE
  );

  -- 10. Cloud & DevOps Internship
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_cloudnine,
    'Cloud & DevOps Engineering Intern',
    'Learn modern cloud infrastructure and DevOps practices. Work with AWS, Docker, Kubernetes, and CI/CD pipelines to automate and scale applications.',
    'Remote',
    'remote',
    16,
    18000,
    26000,
    'INR',
    ARRAY['AWS', 'Docker', 'Kubernetes', 'Linux', 'CI/CD', 'Git', 'Terraform'],
    3.2,
    E'• Deploy and manage applications on AWS/Azure cloud platforms\n• Build and maintain CI/CD pipelines using Jenkins/GitHub Actions\n• Containerize applications using Docker and orchestrate with Kubernetes\n• Automate infrastructure provisioning with Terraform/Ansible\n• Monitor system performance and troubleshoot issues\n• Document deployment processes and best practices',
    E'Certificate of Completion | Letter of Recommendation | AWS/Azure Free Credits | Cloud Certification Preparation | Remote Work Flexibility | DevOps Tool Access | Mentorship',
    (CURRENT_DATE + INTERVAL '26 days')::DATE,
    'BTech/MCA in CS/IT | Strong Linux and scripting skills preferred',
    'Cloud & DevOps',
    (CURRENT_DATE + INTERVAL '42 days')::DATE
  );

  -- 11. Content Writing Internship - Technical
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_contentcraft,
    'Technical Content Writer Intern',
    'Write engaging technical blogs, documentation, and tutorials for tech companies. Perfect for those who love explaining complex concepts in simple terms.',
    'Remote',
    'remote',
    12,
    8000,
    12000,
    'INR',
    ARRAY['Content Writing', 'Technical Writing', 'SEO', 'Research', 'Editing'],
    2.8,
    E'• Write technical blogs and articles on programming, cloud, and emerging technologies\n• Create product documentation and user guides\n• Research and stay updated on tech industry trends\n• Optimize content for SEO and readability\n• Edit and proofread content for accuracy and clarity\n• Collaborate with technical teams to ensure content accuracy',
    E'Certificate of Completion | Byline Credit on Published Articles | Flexible Remote Work | Content Portfolio Development | Writing Tool Access | Letter of Recommendation',
    (CURRENT_DATE + INTERVAL '23 days')::DATE,
    'Any Graduate | Technical background (CS/IT) preferred | Strong English writing skills mandatory',
    'Media & Content',
    (CURRENT_DATE + INTERVAL '38 days')::DATE
  );

  -- 12. Content Writing Internship - Creative
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_contentcraft,
    'Creative Content Writer Intern',
    'Craft compelling stories, marketing copy, and social media content for diverse brands. Bring your creativity and storytelling skills to life.',
    'Jaipur, Rajasthan',
    'hybrid',
    12,
    7000,
    11000,
    'INR',
    ARRAY['Content Writing', 'Copywriting', 'Creative Writing', 'Social Media', 'Storytelling'],
    2.5,
    E'• Write creative content for websites, social media, and marketing campaigns\n• Develop brand voice and messaging strategies\n• Create engaging captions, taglines, and ad copy\n• Brainstorm content ideas for various platforms\n• Research target audiences and industry trends\n• Collaborate with designers and marketing teams',
    E'Certificate of Completion | Published Portfolio | Flexible Work Hours | Creative Freedom | Letter of Recommendation | Potential for Freelance Projects',
    (CURRENT_DATE + INTERVAL '21 days')::DATE,
    'Any Graduate | Journalism/English/Mass Communication students preferred | Writing samples required',
    'Media & Content',
    (CURRENT_DATE + INTERVAL '36 days')::DATE
  );

  -- 13. Frontend Web Development Internship
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_techvision,
    'Frontend Developer Intern (React)',
    'Build beautiful and responsive user interfaces using React, Next.js, and modern CSS frameworks. Focus on creating exceptional user experiences.',
    'Bangalore, Karnataka',
    'remote',
    14,
    14000,
    19000,
    'INR',
    ARRAY['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Git'],
    2.9,
    E'• Develop responsive web interfaces using React and Next.js\n• Implement pixel-perfect designs from Figma mockups\n• Optimize application performance and loading times\n• Write reusable and maintainable component code\n• Collaborate with backend developers for API integration\n• Ensure cross-browser compatibility and accessibility',
    E'Certificate of Completion | Letter of Recommendation | Remote Work | Modern Tech Stack Experience | Code Review Mentorship | Potential PPO',
    (CURRENT_DATE + INTERVAL '24 days')::DATE,
    'BCA/BTech/MCA students | Strong JavaScript fundamentals required',
    'Information Technology',
    (CURRENT_DATE + INTERVAL '40 days')::DATE
  );

  -- 14. Data Analytics Internship
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_datapulse,
    'Data Analytics Intern',
    'Transform raw data into actionable insights using SQL, Excel, and visualization tools. Help businesses make data-driven decisions.',
    'Hyderabad, Telangana',
    'hybrid',
    16,
    15000,
    20000,
    'INR',
    ARRAY['SQL', 'Excel', 'Data Analysis', 'Python', 'Tableau', 'Statistics'],
    3.0,
    E'• Analyze business data and create comprehensive reports\n• Build interactive dashboards using Tableau/Power BI\n• Perform statistical analysis to identify trends and patterns\n• Clean and preprocess datasets for analysis\n• Present findings to stakeholders with visualizations\n• Automate reporting processes using Python/SQL scripts',
    E'Certificate of Completion | Letter of Recommendation | Tableau/Power BI License | Data Analytics Tool Access | Industry Projects | Flexible Timings',
    (CURRENT_DATE + INTERVAL '29 days')::DATE,
    'BTech/BCA/MBA/Any Graduate | Strong analytical and problem-solving skills',
    'Data Science & AI',
    (CURRENT_DATE + INTERVAL '45 days')::DATE
  );

  -- 15. Backend Development Internship
  INSERT INTO public.internships (
    company_id, title, description, location, internship_type, duration_weeks,
    stipend_min, stipend_max, currency, required_skills, required_gpa,
    responsibilities, perks, apply_before, eligibility, industry, start_date
  ) VALUES (
    auth_techvision,
    'Backend Developer Intern (Node.js)',
    'Build robust and scalable server-side applications using Node.js, Express, and databases. Work on APIs that power modern web applications.',
    'Bangalore, Karnataka',
    'hybrid',
    16,
    16000,
    21000,
    'INR',
    ARRAY['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST API', 'Git'],
    3.1,
    E'• Design and develop RESTful APIs using Node.js and Express\n• Implement database schemas and queries for MongoDB/PostgreSQL\n• Integrate third-party services and APIs\n• Write unit tests and maintain code quality\n• Optimize API performance and database queries\n• Document API endpoints and technical specifications',
    E'Certificate of Completion | Letter of Recommendation | Flexible Work Hours | Production Environment Experience | Code Review Mentorship | PPO for Top Performers',
    (CURRENT_DATE + INTERVAL '31 days')::DATE,
    'BTech/BCA/MCA in CS/IT | Strong understanding of databases and APIs',
    'Information Technology',
    (CURRENT_DATE + INTERVAL '47 days')::DATE
  );

END $$;
