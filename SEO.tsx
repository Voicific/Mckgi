/* SEO and Meta Tags Component */
import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string
  description?: string
  canonical?: string
  ogImage?: string
  ogType?: string
}

export function SEO({
  title = 'MCK Group International - Where AI, Travel, and Innovation Converge',
  description = 'MCK Group International brings together AI, Travel, SaaS, and E-commerce solutions into one global ecosystem. Built on legacy and driven by innovation.',
  canonical = 'https://mckgroup.international',
  ogImage = '/images/og-image.jpg',
  ogType = 'website'
}: SEOProps) {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="MCK Group International" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonical} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={ogImage} />
      
      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#D4AF37" />
      <meta name="msapplication-TileColor" content="#D4AF37" />
      <meta name="keywords" content="AI, Travel, SaaS, E-commerce, Innovation, Technology, MCK Group" />
      <meta name="author" content="MCK Group International" />
      
      {/* Favicon */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "MCK Group International",
          "description": description,
          "url": canonical,
          "logo": `${canonical}/images/logo.png`,
          "sameAs": [
            "https://linkedin.com/company/mck-group-international",
            "https://twitter.com/mckgroupintl"
          ],
          "foundingDate": "2020",
          "industry": "Technology",
          "keywords": "AI, Travel, SaaS, E-commerce, Innovation"
        })}
      </script>
    </Helmet>
  )
}