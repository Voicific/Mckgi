// Static/Mock data for when Supabase is not connected
import { type Venture, type NewsArticle, type Newsletter } from '@/lib/supabase'

export const mockVentures: Venture[] = [
  {
    id: '1',
    name: 'Beeancy AI',
    slug: 'beeancy-ai',
    description: 'Premium AI Service Agency providing cutting-edge artificial intelligence solutions for businesses worldwide.',
    short_description: 'AI Service Agency delivering cutting-edge artificial intelligence solutions for modern businesses.',
    category: 'AI',
    featured: true,
    is_active: true,
    website_url: 'https://beeancy.com',
    logo_url: null,
    sort_order: 1,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'MCK AI Collections',
    slug: 'mck-ai-collections',
    description: 'Comprehensive collection of AI tools and resources for developers and businesses.',
    short_description: 'Curated collection of the best AI tools and resources for developers and businesses.',
    category: 'AI',
    featured: true,
    is_active: true,
    website_url: 'https://mck-ai-collections.lovable.app',
    logo_url: null,
    sort_order: 2,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Voicific',
    slug: 'voicific',
    description: 'AI-powered call centre solutions specifically designed for the travel industry.',
    short_description: 'AI Call Centre solutions revolutionizing customer service in the travel industry.',
    category: 'Travel',
    featured: true,
    is_active: true,
    website_url: 'https://voicific.com',
    logo_url: null,
    sort_order: 3,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'MCKAI',
    slug: 'mckai',
    description: 'Advanced AI Travel Voice Assistant Builder for creating intelligent travel companions.',
    short_description: 'Build intelligent AI travel voice assistants with our advanced platform.',
    category: 'AI',
    featured: true,
    is_active: true,
    website_url: 'https://mckai.app',
    logo_url: null,
    sort_order: 4,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '5',
    name: 'Beat The Crowd News',
    slug: 'beat-the-crowd-news',
    description: 'AI News Realtime Aggregator and AI breakthroughs - stay ahead of the curve with instant access to the latest artificial intelligence developments and breakthrough discoveries.',
    short_description: 'AI News Realtime Aggregator and AI breakthroughs',
    category: 'AI',
    featured: false,
    is_active: true,
    website_url: 'https://beatthecrowd.lovable.app',
    logo_url: null,
    sort_order: 5,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '6',
    name: 'TripDocs',
    slug: 'tripdocs',
    description: 'Comprehensive travel documentation management and chasing service.',
    short_description: 'Streamline your travel documentation process with our expert chasing service.',
    category: 'Travel',
    featured: false,
    is_active: true,
    website_url: 'https://tripdocs.org',
    logo_url: null,
    sort_order: 6,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '7',
    name: 'MCK Merch',
    slug: 'mck-merch',
    description: 'Premium promotional branded merchandise solutions for businesses.',
    short_description: 'Premium promotional branded merchandise solutions for modern businesses.',
    category: 'E-commerce',
    featured: false,
    is_active: true,
    website_url: 'https://mckmerch.com',
    logo_url: null,
    sort_order: 7,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '8',
    name: 'MCK Email AI',
    slug: 'mck-email-ai',
    description: 'AI-powered writing assistant for creating compelling email content.',
    short_description: 'AI writing assistant that helps create compelling and effective email content.',
    category: 'SaaS',
    featured: false,
    is_active: true,
    website_url: 'https://claude.ai/public/artifacts/a625d82a-6a73-4e06-9556-f3dc1b5ba880',
    logo_url: null,
    sort_order: 8,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '9',
    name: 'BTC2AI Newsletter',
    slug: 'btc2ai-newsletter',
    description: 'Beat The Crowd To AI - Your ultimate resource for the latest AI tools, news, and tutorials designed specifically for AI newcomers. Discover the right AI solutions to enhance your side hustles, boost work productivity, and unleash your creativity. Not related to cryptocurrency.',
    short_description: 'Beat The Crowd To AI - Latest AI tools, news, and tutorials for AI newcomers to boost side hustles, productivity, and creativity.',
    category: 'Newsletter',
    featured: false,
    is_active: true,
    website_url: 'https://btc2ai.beehiiv.com/',
    logo_url: null,
    sort_order: 9,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '10',
    name: 'MCK Travel',
    slug: 'mck-travel',
    description: 'Online Flights, Hotels, Tours & Cruises - your comprehensive travel booking platform offering the best deals on flights, accommodations, guided tours, and luxury cruise experiences worldwide.',
    short_description: 'Online Flights, Hotels, Tours & Cruises',
    category: 'Travel',
    featured: false,
    is_active: true,
    website_url: 'https://mcktravel.com',
    logo_url: null,
    sort_order: 10,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '11',
    name: 'MCK Stays',
    slug: 'mck-stays',
    description: 'Hotel Search Engine for best online rates - find and compare millions of hotel deals worldwide to secure the most competitive pricing for your accommodation needs.',
    short_description: 'Hotel Search Engine for best online rates',
    category: 'Travel',
    featured: false,
    is_active: true,
    website_url: 'https://www.travelor.com/?fid=79255',
    logo_url: null,
    sort_order: 11,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  }
]

export const mockNews: NewsArticle[] = [
  {
    id: '1',
    title: 'MCK Group Launches Revolutionary AI Travel Assistant',
    slug: 'mck-group-launches-ai-travel-assistant',
    excerpt: 'Our latest AI innovation transforms how travelers plan and experience their journeys.',
    content: 'MCK Group International proudly announces the launch of our most advanced AI travel assistant...',
    featured_image_url: null,
    category: 'Product Launch',
    featured: true,
    published: true,
    publish_date: '2024-08-15T00:00:00Z',
    created_at: '2024-08-15T00:00:00Z',
    updated_at: '2024-08-15T00:00:00Z'
  },
  {
    id: '2',
    title: 'Expanding Our AI Portfolio: New Partnerships Announced',
    slug: 'expanding-ai-portfolio-new-partnerships',
    excerpt: 'Strategic partnerships with leading tech companies to enhance our AI capabilities.',
    content: 'MCK Group International continues to expand its AI portfolio through strategic partnerships...',
    featured_image_url: null,
    category: 'Partnerships',
    featured: true,
    published: true,
    publish_date: '2024-08-10T00:00:00Z',
    created_at: '2024-08-10T00:00:00Z',
    updated_at: '2024-08-10T00:00:00Z'
  }
]

export const mockNewsletters: Newsletter[] = [
  {
    id: '1',
    name: 'BTC2AI Newsletter',
    description: 'Beat The Crowd To AI - Your ultimate resource for the latest AI tools, news, and tutorials designed specifically for AI newcomers. Discover the right AI solutions to enhance your side hustles, boost work productivity, and unleash your creativity.',
    subscribe_url: 'https://btc2ai.beehiiv.com/',
    featured: true,
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Beat The Crowd News',
    description: 'AI News Realtime Aggregator and AI breakthroughs - stay ahead of the curve with instant access to the latest artificial intelligence developments and breakthrough discoveries.',
    subscribe_url: 'https://beatthecrowd.lovable.app/',
    featured: true,
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  }
]

export const mockSiteSettings: Record<string, string> = {
  hero_headline: 'Where AI, Travel, and Innovation Converge',
  hero_subheadline: 'MCK Group International brings together cutting-edge artificial intelligence, revolutionary travel solutions, and innovative SaaS products into one global ecosystem.',
  about_text: 'MCK Group International is named after the founder\'s children. Built on legacy and driven by innovation, we bring together AI, Travel, SaaS, and E-commerce solutions into one global ecosystem.',
  company_description: 'A global innovation hub connecting AI, Travel, SaaS, and E-commerce solutions worldwide.',
  company_website: 'https://mckgi.com',
  contact_email: 'sales@mckgi.com',
  contact_phone: '+44207 870 7535',
  social_twitter: 'https://twitter.com/mckgroup',
  social_linkedin: 'https://linkedin.com/company/mck-group',
  social_facebook: 'https://facebook.com/mckgroup'
}
