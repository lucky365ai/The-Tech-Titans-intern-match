# InternMatch Deployment Guide

## Deployment Options

### 1. Vercel (Recommended)
Vercel provides the optimal Next.js hosting experience with automatic deployments, edge functions, and seamless Supabase integration.

#### Setup
1. Push your code to GitHub
2. Import project in Vercel dashboard
3. Add environment variables:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
4. Deploy with one click

\`\`\`bash
vercel deploy
\`\`\`

### 2. Docker Deployment

#### Build Image
\`\`\`bash
docker build -t internmatch:latest .
\`\`\`

#### Run Container
\`\`\`bash
docker-compose up -d
\`\`\`

#### Environment Variables
Create `.env.local`:
\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_key
\`\`\`

### 3. Netlify Deployment

#### Setup
1. Push your code to GitHub
2. Log in to Netlify and click "Add new site" -> "Import an existing project"
3. Connect specific GitHub repository
4. Netlify will detect Next.js automatically. ensuring the following settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. **Essential:** Add Environment Variables in "Site configuration" > "Environment variables":
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

#### Note on Next.js Runtime
Netlify automatically installs the `@netlify/plugin-nextjs` to support SSR and API routes.

### 4. Traditional Node.js Server

#### Build
\`\`\`bash
npm run build
\`\`\`

#### Start
\`\`\`bash
npm start
\`\`\`

## Database Setup

### Supabase Setup
1. Create Supabase project
2. Run migration script:
   \`\`\`bash
   psql postgresql://user:password@host/db < scripts/001_create_internmatch_schema.sql
   \`\`\`
3. Seed test data:
   \`\`\`bash
   psql postgresql://user:password@host/db < scripts/002_seed_test_data.sql
   \`\`\`

### Neon Setup (Alternative)
1. Create Neon project
2. Run same migration scripts
3. Update environment variables

## Environment Variables

### Production
- `NODE_ENV=production`
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` - Supabase publishable key

### Development
- `NODE_ENV=development`
- Same Supabase variables
- Optional: `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` - For local testing

## Health Checks

### Docker
\`\`\`bash
docker-compose exec app curl http://localhost:3000
\`\`\`

### Manual
\`\`\`bash
curl https://your-app.com/
\`\`\`

## Monitoring

### Logs
\`\`\`bash
# Docker logs
docker-compose logs app

# Follow logs
docker-compose logs -f app
\`\`\`

### Performance
- Monitor Vercel Analytics dashboard
- Check Supabase query performance
- Review Next.js build metrics

## Scaling

### Vercel Auto-Scaling
- Automatically scales based on traffic
- No configuration needed

### Docker Scaling
\`\`\`bash
# Run multiple instances
docker-compose up -d --scale app=3
\`\`\`

## Backup & Recovery

### Database Backup
\`\`\`bash
# Supabase automatic backups
# Available in dashboard

# Manual backup
pg_dump postgresql://user:password@host/db > backup.sql
\`\`\`

### Restore
\`\`\`bash
psql postgresql://user:password@host/db < backup.sql
\`\`\`

## Rollback

### Vercel
1. Go to Deployments
2. Select previous deployment
3. Click "Promote to Production"

### Docker
\`\`\`bash
# Rollback to previous image
docker tag internmatch:previous internmatch:latest
docker-compose up -d
\`\`\`

## Troubleshooting

### Application won't start
1. Check environment variables
2. Verify Supabase connection
3. Review logs: `docker-compose logs app`

### Database connection issues
1. Verify DATABASE_URL is correct
2. Check firewall rules
3. Test connection: `psql connection_string`

### Performance issues
1. Check Supabase query performance
2. Review Next.js build metrics
3. Optimize database indexes

## Security

### Best Practices
1. Keep secrets in environment variables only
2. Use Row-Level Security (RLS) in Supabase
3. Enable HTTPS
4. Keep dependencies updated
5. Use security headers

### Update Dependencies
\`\`\`bash
npm audit
npm update
npm audit fix
