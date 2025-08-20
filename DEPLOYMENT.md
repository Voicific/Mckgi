# MCK Group International Website - Complete Deployment Guide

## Quick Start Summary

This is a complete self-deployment package for the MCK Group International website with full Supabase backend integration. Follow this guide to deploy on your own infrastructure.

## 📋 Prerequisites

- Node.js 18+ and pnpm installed
- Supabase account (free tier available)
- Hosting platform account (Vercel, Netlify, etc.)

## 🚀 Deployment Steps

### Step 1: Supabase Backend Setup

1. **Create Supabase Project:**
   ```bash
   # Go to https://supabase.com and create a new project
   # Project name: mck-group-website
   # Note down your database password
   ```

2. **Install Supabase CLI:**
   ```bash
   npm install -g supabase
   supabase login
   ```

3. **Link Your Project:**
   ```bash
   cd mck-group-website
   supabase link --project-ref YOUR_PROJECT_REF
   ```

4. **Run Database Migrations:**
   ```bash
   supabase db push
   # This will create all tables, policies, and seed data
   ```

5. **Deploy Edge Functions:**
   ```bash
   supabase functions deploy newsletter-subscribe
   supabase functions deploy contact-form
   ```

6. **Set Up Storage:**
   ```bash
   # Run the storage setup SQL in your Supabase SQL Editor
   # Copy content from supabase/migrations/003_storage_setup.sql
   ```

### Step 2: Frontend Deployment

1. **Environment Variables:**
   ```bash
   # Copy the environment template
   cp .env.example .env
   
   # Edit .env with your Supabase credentials
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

2. **Install Dependencies:**
   ```bash
   pnpm install
   ```

3. **Build the Project:**
   ```bash
   pnpm build
   ```

4. **Deploy to Your Platform:**

   **Vercel:**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel --prod
   
   # Add environment variables in Vercel dashboard
   ```

   **Netlify:**
   ```bash
   # Install Netlify CLI
   npm i -g netlify-cli
   
   # Deploy
   netlify deploy --prod --dir=dist
   
   # Add environment variables in Netlify dashboard
   ```

## 🗄️ Database Schema Overview

The database includes these tables:
- `ventures` - Your portfolio companies
- `news` - News articles and updates
- `site_settings` - Global site configuration
- `newsletters` - Newsletter information
- `subscribers` - Newsletter subscribers
- `contacts` - Contact form submissions
- `admin_users` - CMS admin access

## 🔧 Content Management

### Adding New Ventures
```sql
INSERT INTO ventures (name, slug, description, short_description, category, featured, website_url)
VALUES (
  'New Venture Name',
  'new-venture-slug',
  'Detailed description...',
  'Short description for cards',
  'AI', -- or 'Travel', 'SaaS', 'E-commerce'
  true, -- featured on homepage
  'https://website.com'
);
```

### Updating Site Settings
```sql
UPDATE site_settings 
SET setting_value = 'New Value' 
WHERE setting_key = 'hero_headline';
```

### Managing Newsletter Subscriptions
```sql
-- View all subscribers
SELECT * FROM subscribers WHERE is_active = true;

-- Add newsletter
INSERT INTO newsletters (name, description, subscribe_url, featured)
VALUES ('Newsletter Name', 'Description', 'https://subscribe-url.com', true);
```

## 🎨 Customization

### Colors and Branding
The website uses a premium color palette:
- Primary Gold: `#D4AF37`
- Primary Teal: `#008080`
- Pure White: `#FFFFFF`
- Soft Charcoal: `#2C2C2C`
- Accent Blue: `#007BFF`

To modify colors, update the Tailwind configuration or CSS custom properties.

### Adding New Sections
1. Create component in `src/components/sections/`
2. Import and add to `App.tsx`
3. Update navigation in `Header.tsx`

## 📊 Analytics Integration

To add analytics, update your environment variables:
```bash
VITE_GA_TRACKING_ID=your_google_analytics_id
VITE_HOTJAR_ID=your_hotjar_id
```

Then add the tracking scripts to `index.html`.

## 🔒 Security Considerations

- Row Level Security (RLS) is enabled on all tables
- Public read access for published content
- Admin policies for content management
- Edge functions handle sensitive operations
- Environment variables secure API keys

## 🐛 Troubleshooting

### Common Issues

1. **Build Errors:**
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   ```

2. **Supabase Connection Issues:**
   - Verify environment variables
   - Check Supabase project status
   - Confirm RLS policies are set correctly

3. **Edge Function Errors:**
   ```bash
   # Check function logs
   supabase functions logs newsletter-subscribe
   ```

## 📞 Support

For technical issues:
1. Check the browser console for errors
2. Verify all environment variables are set
3. Test Supabase connection in the dashboard
4. Review edge function logs

## 🔄 Updates and Maintenance

### Regular Tasks
- Monitor newsletter subscriptions
- Update venture information
- Review contact form submissions
- Backup database regularly

### Adding New Features
1. Update database schema with migrations
2. Modify React components as needed
3. Update edge functions if required
4. Test thoroughly before deploying

## 📝 Content Guidelines

### Ventures
- Keep descriptions concise but informative
- Use high-quality logos (SVG preferred)
- Maintain consistent categorization
- Update website URLs regularly

### News & Updates
- Write engaging headlines
- Include featured images
- Set proper publish dates
- Use categories for organization

## 🚀 Performance Optimization

- Images are optimized automatically
- Lazy loading implemented
- Efficient database queries
- CDN delivery through hosting platform
- Minimal JavaScript bundle size

---

**MCK Group International Website**  
Built with React, TypeScript, Tailwind CSS, and Supabase  
Deployment-ready package for self-hosting