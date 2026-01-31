# Quick Start Deployment

## For Vercel (Easiest)

1. **Connect GitHub**
   - Push code to GitHub repository
   - Go to https://vercel.com/new
   - Import your GitHub repository

2. **Add Environment Variables**
   - In Vercel Project Settings → Environment Variables, add:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

3. **Deploy**
   - Click "Deploy"
   - View live at https://your-project.vercel.app

## For Docker (Advanced)

1. **Build & Run**
   \`\`\`bash
   docker-compose up -d
   \`\`\`

2. **Access Application**
   - Visit http://localhost:3000

3. **View Logs**
   \`\`\`bash
   docker-compose logs -f app
   \`\`\`

## Database Setup

1. **Create Supabase Project**
   - Visit https://supabase.com
   - Create new project

2. **Run Migrations**
   - Copy connection string from Supabase
   - Run: `psql connection_string < scripts/001_create_internmatch_schema.sql`

3. **Seed Test Data** (Optional)
   - Run: `psql connection_string < scripts/002_seed_test_data.sql`

## Verify Deployment

Visit your application URL:
- Student Login: Use any test student email
- Company Login: Use any test company email
- Check that internships are loading
- Test application submission flow

## Support

For deployment issues:
1. Check `.github/workflows/` for CI/CD setup
2. Review logs in Vercel or Docker
3. Verify all environment variables are set
4. Check Supabase project settings
