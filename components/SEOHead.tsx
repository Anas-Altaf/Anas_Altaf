import Head from 'next/head';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string[];
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';
  structuredData?: Record<string, unknown>;
  noindex?: boolean;
  alternateLanguages?: Array<{ lang: string; url: string }>;
}

export function SEOHead({
  title,
  description,
  keywords = [],
  canonical,
  ogImage = '/og-image.jpg',
  ogType = 'website',
  twitterCard = 'summary_large_image',
  structuredData,
  noindex = false,
  alternateLanguages = [],
}: SEOHeadProps) {
  const siteTitle = title || "Anas Altaf - Flutter Developer | React Native Expert | AI Specialist";
  const siteDescription = description || "Professional Flutter Developer & React Native Expert specializing in cross-platform mobile apps and AI-powered solutions.";
  const siteKeywords = keywords.length > 0 ? keywords : [
    "Flutter Developer",
    "React Native Developer",
    "AI Expert",
    "Mobile App Developer",
    "Cross Platform Development"
  ];

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={siteDescription} />
      <meta name="keywords" content={siteKeywords.join(', ')} />
      <meta name="author" content="Anas Altaf" />
      <meta name="robots" content={noindex ? 'noindex,nofollow' : 'index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1'} />
      <meta name="googlebot" content={noindex ? 'noindex,nofollow' : 'index,follow'} />
      <meta name="bingbot" content={noindex ? 'noindex,nofollow' : 'index,follow'} />

      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Alternate Language Links */}
      {alternateLanguages.map(({ lang, url }) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={url} />
      ))}

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonical || 'https://yourdomain.com'} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="Anas Altaf Portfolio" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDescription} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:creator" content="@yourtwitterhandle" />
      <meta name="twitter:site" content="@yourtwitterhandle" />

      {/* Additional SEO Meta Tags */}
      <meta name="theme-color" content="#000000" />
      <meta name="msapplication-TileColor" content="#000000" />
      <meta name="application-name" content="Anas Altaf Portfolio" />

      {/* Mobile Optimization */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="format-detection" content="telephone=no" />

      {/* Performance and Security */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="//www.google-analytics.com" />
      <link rel="dns-prefetch" href="//www.googletagmanager.com" />

      {/* Structured Data */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      )}

      {/* Favicons */}
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link rel="icon" href="/favicon.png" type="image/png" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/manifest.json" />
    </Head>
  );
}

// Specialized SEO components for different page types
export function ArticleSEOHead({ article, ...props }: { article: Record<string, unknown> } & Omit<SEOHeadProps, 'structuredData'>) {
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.description,
    "image": article.image,
    "datePublished": article.datePublished,
    "dateModified": article.dateModified,
    "author": {
      "@type": "Person",
      "name": "Anas Altaf"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Anas Altaf Portfolio",
      "logo": {
        "@type": "ImageObject",
        "url": "https://yourdomain.com/logo.png"
      }
    }
  };

  return <SEOHead {...props} ogType="article" structuredData={articleStructuredData} />;
}

export function ProfileSEOHead(props: Omit<SEOHeadProps, 'structuredData'>) {
  const profileStructuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@type": "Person",
      "name": "Anas Altaf",
      "jobTitle": "Flutter Developer & React Native Expert",
      "description": "Professional Flutter Developer & React Native Expert specializing in cross-platform mobile apps and AI-powered solutions"
    }
  };

  return <SEOHead {...props} ogType="profile" structuredData={profileStructuredData} />;
}