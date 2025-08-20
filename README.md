# MCK Group International Website

A premium, modern, and scalable multi-brand website showcasing MCK Group International's umbrella company for AI, Travel, SaaS, and E-commerce ventures. Built with React, TypeScript, Tailwind CSS, and Supabase for complete self-deployment.

## 🎆 Features

- **Premium Design**: Sleek, futuristic aesthetic with gold-to-teal gradient branding
- **Responsive**: Mobile-first design that works perfectly on all devices
- **CMS Integration**: Full content management system powered by Supabase
- **SEO Optimized**: Proper meta tags, semantic HTML, and performance optimization
- **Scalable Architecture**: Modular design for easy addition of new ventures
- **Real-time Updates**: Dynamic content loading from Supabase database
- **Newsletter Integration**: Built-in subscription management
- **Contact Forms**: Professional contact form with backend processing
- **Analytics Ready**: Easy integration with Google Analytics and other tools

## 💼 Portfolio Ventures Included

- **Beeancy AI** - AI Service Agency
- **Malu's AI Collections** - AI Tools Collection  
- **Voicific** - AI Call Centre for Travel
- **MCKAI** - AI Travel Voice Assistant Builder
- **Beat The Crowd News** - Real-Time AI News Aggregator
- **TripDocs** - Travel Docs Chaser
- **MCK Merch** - Promotional Branded Merchandise
- **MCK Email AI** - AI Writing Assistant
- **BTC2AI Newsletter** - Crypto & AI Newsletter
- **MCK Travel** - Online Travel Agency
- **MCK Stays** - Hotels Booking Engine

## 🎨 Design System

### Color Palette
- **Primary Gold**: #D4AF37
- **Primary Teal**: #008080  
- **Pure White**: #FFFFFF
- **Soft Charcoal**: #2C2C2C
- **Accent Blue**: #007BFF

### Visual Style
- Clean, modern typography with excellent hierarchy
- Sophisticated gradient usage (especially gold-to-teal)
- Premium spacing and modern grid layouts
- Subtle animations and hover effects
- Professional, enterprise-level design quality

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm
- Supabase account

### Installation

1. **Clone and Install:**
   ```bash
   cd mck-group-website
   pnpm install
   ```

2. **Environment Setup:**
   ```bash
   cp .env.example .env
   # Edit .env with your Supabase credentials
   ```

3. **Start Development:**
   ```bash
   pnpm dev
   ```

4. **Deploy Backend:**
   ```bash
   # Set up Supabase (see DEPLOYMENT.md for detailed instructions)
   supabase link --project-ref YOUR_PROJECT_REF
   supabase db push
   supabase functions deploy
   ```

## 📁 Project Structure

```
mck-group-website/
├── src/
│   ├── components/          # React components
│   │   ├── sections/        # Page sections
│   │   ├── Header.tsx       # Navigation header
│   │   └── Footer.tsx       # Site footer
│   ├── hooks/              # Custom React hooks
│   │   └── useData.ts      # Data fetching hooks
│   ├── lib/                # Utilities
│   │   └── supabase.ts     # Supabase client
│   └── App.tsx             # Main application
├── supabase/
│   ├── migrations/         # Database schema
│   ├── functions/          # Edge functions
│   └── config.toml         # Supabase configuration
├── public/                 # Static assets
├── .env.example           # Environment template
├── DEPLOYMENT.md          # Detailed deployment guide
└── README.md              # This file
```

## 📊 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast development and building
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icons

### Backend
- **Supabase** - Database, auth, storage, edge functions
- **PostgreSQL** - Robust relational database
- **Row Level Security** - Built-in security policies
- **Real-time subscriptions** - Live data updates

### Deployment
- **Vercel/Netlify** - Frontend hosting
- **Supabase** - Backend infrastructure
- **CDN** - Global content delivery

## 🔧 Content Management

The website includes a complete CMS system via Supabase:

- **Ventures Management**: Add, edit, and organize portfolio companies
- **News & Updates**: Publish articles and announcements
- **Site Settings**: Control global content and configuration
- **Newsletter Management**: Handle subscriptions and campaigns
- **Contact Forms**: Receive and manage customer inquiries

## 📱 Responsive Design

- **Mobile-first**: Optimized for mobile devices
- **Tablet-friendly**: Perfect layout on tablets
- **Desktop-enhanced**: Rich experience on large screens
- **Touch-optimized**: Intuitive touch interactions

## 🔍 SEO Features

- Semantic HTML structure
- Meta tags and Open Graph support
- Optimized images with alt text
- Clean URLs and navigation
- Fast loading times
- Mobile-friendly design

## 🔒 Security

- Row Level Security (RLS) on all database tables
- Environment variable protection
- Secure API endpoints
- Input validation and sanitization
- CORS protection

## 📊 Performance

- Optimized bundle size
- Lazy loading components
- Efficient database queries
- Image optimization
- CDN delivery
- Caching strategies

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📈 Analytics

Ready for integration with:
- Google Analytics 4
- Hotjar
- Mixpanel
- Custom tracking solutions

## 🐛 Testing

```bash
# Run development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Type checking
pnpm type-check
```

## 📝 License

This project is proprietary software created for MCK Group International. All rights reserved.

## 🚀 Deployment

For complete deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## 📧 Support

For technical support or questions about this deployment package, please refer to the troubleshooting section in DEPLOYMENT.md.

---

**Built with ❤️ for MCK Group International**  
*Where AI, Travel, and Innovation Converge*