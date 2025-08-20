# MCK Group International Website - Technical Specifications

## Architecture Overview

This is a modern, scalable single-page application (SPA) built with premium design principles and enterprise-grade backend infrastructure.

### Frontend Architecture

**Technology Stack:**
- **React 18.3** - Component-based UI framework
- **TypeScript 5.6** - Type-safe development
- **Vite 6.0** - Fast build tool and dev server
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Lucide React** - Premium icon library

**Key Features:**
- Server-side rendering ready
- Code splitting and lazy loading
- Progressive Web App (PWA) capabilities
- Responsive design (mobile-first)
- SEO optimized
- Performance optimized

### Backend Architecture

**Supabase Infrastructure:**
- **PostgreSQL** - Primary database with Row Level Security
- **Edge Functions** - Serverless functions for business logic
- **Storage** - File and image management
- **Real-time** - Live data synchronization
- **Auth** - User authentication (ready for admin features)

### Database Schema

```sql
-- Core Tables
ventures          # Portfolio companies
news             # News and updates
site_settings    # Global configuration
newsletters      # Newsletter management
subscribers      # Newsletter subscriptions
contacts         # Contact form submissions
admin_users      # CMS access control
```

### API Endpoints

**Edge Functions:**
- `/newsletter-subscribe` - Newsletter subscription handling
- `/contact-form` - Contact form submission processing

**Database APIs:**
- Auto-generated REST API for all tables
- Real-time subscriptions available
- GraphQL endpoint available

## Performance Specifications

### Frontend Performance
- **Initial Load:** < 2 seconds on 3G
- **Bundle Size:** < 500KB (gzipped)
- **Lighthouse Score:** 90+ (all metrics)
- **Core Web Vitals:** Optimized for Google rankings

### Backend Performance
- **API Response Time:** < 200ms average
- **Database Queries:** Optimized with indexes
- **Edge Functions:** < 50ms cold start
- **Storage:** Global CDN delivery

## Security Specifications

### Frontend Security
- **Content Security Policy (CSP)** - XSS protection
- **HTTPS Only** - Secure data transmission
- **Environment Variables** - Secure credential management
- **Input Validation** - Client-side validation

### Backend Security
- **Row Level Security (RLS)** - Database-level access control
- **API Authentication** - JWT-based security
- **CORS Protection** - Cross-origin request control
- **Input Sanitization** - Server-side validation

## Deployment Specifications

### Supported Platforms
- **Vercel** (Recommended)
- **Netlify**
- **AWS Amplify**
- **Custom hosting** (any static host)

### Environment Requirements
- **Node.js** 18+ (LTS)
- **pnpm** 8+ (package manager)
- **Supabase CLI** (for backend deployment)

### Build Process
```bash
# Development
pnpm dev          # Start dev server
pnpm build        # Production build
pnpm preview      # Preview build

# Deployment
pnpm deploy       # Automated deployment
```

## Scalability Specifications

### Frontend Scalability
- **CDN Distribution** - Global content delivery
- **Caching Strategy** - Browser and CDN caching
- **Code Splitting** - Load only required code
- **Asset Optimization** - Images and fonts optimized

### Backend Scalability
- **Auto-scaling** - Supabase handles traffic spikes
- **Database Pooling** - Connection optimization
- **Edge Functions** - Serverless auto-scaling
- **Storage CDN** - Global file delivery

## Monitoring and Analytics

### Performance Monitoring
- **Web Vitals** - Core performance metrics
- **Error Tracking** - Runtime error monitoring
- **Load Times** - Page performance tracking

### Business Analytics
- **Google Analytics 4** - User behavior tracking
- **Hotjar** - User experience insights
- **Custom Events** - Business metric tracking

### Supabase Monitoring
- **Database Performance** - Query performance tracking
- **API Usage** - Request monitoring
- **Storage Usage** - File storage tracking
- **Function Logs** - Edge function monitoring

## Content Management System

### Admin Interface
- **Direct Database Access** - Supabase dashboard
- **Custom Admin Panel** - (Future enhancement)
- **API Management** - RESTful API access

### Content Types
- **Ventures** - Portfolio company management
- **News Articles** - Content publishing
- **Site Settings** - Global configuration
- **Newsletter** - Subscription management

### Workflow
1. **Create/Edit** - Add or modify content
2. **Preview** - Review changes
3. **Publish** - Make content live
4. **Archive** - Remove from public view

## SEO Specifications

### Technical SEO
- **Meta Tags** - Comprehensive meta information
- **Open Graph** - Social media optimization
- **Structured Data** - Schema.org markup
- **XML Sitemap** - Search engine indexing
- **Robots.txt** - Crawler guidance

### Content SEO
- **Semantic HTML** - Proper markup structure
- **Heading Hierarchy** - H1-H6 organization
- **Alt Text** - Image accessibility
- **Internal Linking** - Site structure optimization

## Accessibility Specifications

### WCAG 2.1 Compliance
- **Level AA** - Accessibility standard
- **Keyboard Navigation** - Full keyboard support
- **Screen Reader** - ARIA labels and descriptions
- **Color Contrast** - 4.5:1 minimum ratio
- **Focus Management** - Clear focus indicators

### Testing
- **Automated Testing** - Accessibility scanning
- **Manual Testing** - Screen reader validation
- **User Testing** - Real user feedback

## Browser Support

### Modern Browsers (100% Support)
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Mobile Browsers (100% Support)
- iOS Safari 14+
- Chrome Mobile 90+
- Samsung Internet 14+

## Maintenance Specifications

### Regular Maintenance
- **Security Updates** - Monthly dependency updates
- **Performance Review** - Quarterly optimization
- **Content Audit** - Regular content review
- **Backup Strategy** - Daily database backups

### Version Control
- **Git Workflow** - Feature branch development
- **Code Review** - Pull request process
- **Deployment** - Automated CI/CD pipeline
- **Rollback** - Quick rollback capability

## Cost Specifications

### Development Costs
- **Initial Development** - Complete self-deployment package
- **Customization** - Modify design or functionality
- **Maintenance** - Ongoing updates and support

### Operational Costs (Monthly)
- **Supabase** - Free tier up to limits, then $25+/month
- **Hosting** - $0-20/month depending on platform
- **Domain** - $10-15/year
- **Analytics** - Free (Google Analytics)

### Scaling Costs
- **High Traffic** - Auto-scaling with usage-based pricing
- **Storage** - $0.021/GB/month for files
- **Bandwidth** - Included in most hosting plans

---

**Technical Specifications Document**  
MCK Group International Website  
Version 1.0 - Built for Self-Deployment