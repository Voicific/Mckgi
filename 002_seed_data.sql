-- MCK Group International Website Seed Data
-- Created: 2025-08-18
-- Description: Initial data for ventures, newsletters, and settings

-- Insert initial ventures
INSERT INTO public.ventures (name, slug, description, short_description, category, featured, sort_order, website_url) VALUES
('Beeancy AI', 'beeancy-ai', 'Professional AI Service Agency providing cutting-edge artificial intelligence solutions for businesses worldwide. We specialize in custom AI implementations, machine learning models, and intelligent automation systems.', 'AI Service Agency delivering professional AI solutions and custom implementations.', 'AI', true, 1, 'https://beeancy.ai'),

('Malu''s AI Collections', 'malus-ai-collections', 'Comprehensive collection of AI tools and resources designed to empower businesses and individuals. Our curated selection includes the latest AI applications, plugins, and innovative solutions.', 'Curated collection of AI tools and resources for businesses and individuals.', 'AI', true, 2, 'https://malus-ai.com'),

('Voicific', 'voicific', 'Revolutionary AI Call Centre solution specifically designed for the travel industry. Enhance customer service with intelligent voice assistance, automated booking support, and 24/7 availability.', 'AI Call Centre solution designed specifically for travel industry customer service.', 'AI', true, 3, 'https://voicific.com'),

('MCKAI', 'mckai', 'Advanced AI Travel Voice Assistant Builder platform enabling travel companies to create custom voice assistants. Build intelligent travel companions that understand and respond to traveler needs.', 'AI Travel Voice Assistant Builder for creating custom travel voice companions.', 'AI', true, 4, 'https://mckai.com'),

('Beat The Crowd News', 'beat-the-crowd-news', 'Real-time AI-powered news aggregation platform delivering breaking news and market insights. Stay ahead with intelligent news curation and trend analysis powered by advanced AI algorithms.', 'Real-Time AI News Aggregator with intelligent curation and trend analysis.', 'AI', true, 5, 'https://beatthecrowd.news'),

('TripDocs', 'tripdocs', 'Intelligent travel documentation service that helps travelers organize, track, and manage all their travel documents. Never miss important deadlines or forget essential paperwork again.', 'Travel documentation service for organizing and tracking travel paperwork.', 'Travel', false, 6, 'https://tripdocs.com'),

('MCK Merch', 'mck-merch', 'Premium promotional branded merchandise service offering high-quality corporate gifts, branded apparel, and custom promotional products for businesses and events.', 'Premium promotional branded merchandise and corporate gifts service.', 'E-commerce', false, 7, 'https://mckmerch.com'),

('MCK Email AI', 'mck-email-ai', 'Intelligent AI-powered writing assistant specifically designed for email communication. Enhance your email productivity with smart suggestions, tone optimization, and automated responses.', 'AI Writing Assistant for enhanced email communication and productivity.', 'AI', false, 8, 'https://mckemail.ai'),

('BTC2AI Newsletter', 'btc2ai-newsletter', 'Weekly newsletter covering the intersection of cryptocurrency, blockchain technology, and artificial intelligence. Get insights into the future of digital finance and AI innovation.', 'Weekly newsletter covering cryptocurrency, blockchain, and AI innovation.', 'Newsletter', false, 9, 'https://btc2ai.newsletter'),

('MCK Travel', 'mck-travel', 'Full-service online travel agency offering personalized travel planning, booking services, and exclusive travel packages. Experience the world with our expert travel consultations.', 'Online Travel Agency with personalized planning and booking services.', 'Travel', false, 10, 'https://mcktravel.com'),

('MCK Stays', 'mck-stays', 'Advanced hotel booking engine providing seamless accommodation reservations worldwide. Find and book the perfect stay with our intelligent search and comparison platform.', 'Hotel booking engine for seamless accommodation reservations worldwide.', 'Travel', false, 11, 'https://mckstays.com');

-- Insert newsletters
INSERT INTO public.newsletters (name, description, subscribe_url, featured) VALUES
('BTC2AI Newsletter', 'Weekly insights into cryptocurrency, blockchain, and AI innovation. Stay updated with the latest trends and developments at the intersection of digital finance and artificial intelligence.', 'https://btc2ai.newsletter/subscribe', true),
('Beat The Crowd News', 'Real-time AI-curated news updates. Get breaking news and market insights delivered directly to your inbox with intelligent analysis and trend predictions.', 'https://beatthecrowd.news/subscribe', true);

-- Insert site settings
INSERT INTO public.site_settings (setting_key, setting_value, setting_type, description) VALUES
('site_title', 'MCK Group International - Where AI, Travel, and Innovation Converge', 'text', 'Main site title'),
('site_description', 'MCK Group International brings together AI, Travel, SaaS, and E-commerce solutions into one global ecosystem. Built on legacy and driven by innovation.', 'text', 'Site meta description'),
('hero_headline', 'Where AI, Travel, and Innovation Converge', 'text', 'Main hero headline'),
('hero_subheadline', 'Built on legacy and driven by innovation, MCK Group International creates the future of intelligent business solutions across AI, Travel, SaaS, and E-commerce.', 'text', 'Hero section subheadline'),
('about_text', 'MCK Group International is named after the founder''s children. Built on legacy and driven by innovation, we bring together AI, Travel, SaaS, and E-commerce solutions into one global ecosystem.', 'text', 'About section text'),
('contact_email', 'hello@mckgroup.international', 'email', 'Primary contact email'),
('contact_phone', '+1 (555) 123-4567', 'text', 'Primary contact phone'),
('social_linkedin', 'https://linkedin.com/company/mck-group-international', 'url', 'LinkedIn profile URL'),
('social_twitter', 'https://twitter.com/mckgroupintl', 'url', 'Twitter profile URL'),
('social_instagram', 'https://instagram.com/mckgroupintl', 'url', 'Instagram profile URL'),
('cta_button_text', 'Work With Us', 'text', 'Primary CTA button text'),
('cta_button_url', '/contact', 'url', 'Primary CTA button URL');

-- Update timestamps
UPDATE public.ventures SET updated_at = NOW();
UPDATE public.newsletters SET updated_at = NOW();
UPDATE public.site_settings SET updated_at = NOW();