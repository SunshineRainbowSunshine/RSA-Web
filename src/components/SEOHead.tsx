// src/components/SEOHead.tsx
import Head from 'next/head';
import { useRouter } from 'next/router';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  canonical?: string;
  noindex?: boolean;
  type?: 'website' | 'article' | 'product';
}

const DEFAULT_SEO = {
  title: 'RS Advisory - Limitless Possibilities',
  description: 'Transform raw operational data into actionable decisions through AI-powered forecasting, replenishment, and margin-optimized scenario planning. Built by supply chain experts.',
  keywords: 'supply chain, forecasting, AI, inventory management, replenishment, ERP optimization, demand planning, supply chain analytics',
  image: '/images/rsa-logo.jpg',
  type: 'website' as const,
};

export default function SEOHead({
  title,
  description = DEFAULT_SEO.description,
  keywords = DEFAULT_SEO.keywords,
  image = DEFAULT_SEO.image,
  canonical,
  noindex = false,
  type = 'website',
}: SEOHeadProps) {
  const router = useRouter();
  const currentUrl = `https://rainbowsunshine.org${router.asPath}`;
  const fullTitle = title ? `${title} - SCubits` : DEFAULT_SEO.title;

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={canonical || currentUrl} />
      
      {/* Robots */}
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={`https://raoinbowsunshine.org${image}`} />
      <meta property="og:site_name" content="SCubits" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`https://rainbowsunshine.org${image}`} />
      
      {/* Additional SEO */}
      <meta name="author" content="Rainbow Sunshine, LLC." />
      <meta name="theme-color" content="#669980" />
      
      {/* Favicons */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      
      {/* Structured Data - Basic Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'RS Advisory',
            url: 'https://rainbowsunshine.org',
            logo: 'https://rainbowsunshine.org/images/rsa-logo-slogan.png',
            description: 'World Class Supply Chains - AI and Old Style',
            sameAs: [
              // Add your social media URLs here
              // 'https://linkedin.com/company/scubits',
              // 'https://twitter.com/scubits'
            ],
          }),
        }}
      />
    </Head>
  );
}