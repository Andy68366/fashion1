import Head from "next/head";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
    tags?: string[];
  };
}

export function SEO({
  title = "Who What Wear - Celebrity Style and Fashion Trend Coverage",
  description = "Get the latest and greatest celebrity style, runway trends, and shopping suggestions from the fashion and beauty experts at Who What Wear.",
  keywords = "fashion, style, celebrity, trends, shopping, beauty, runway",
  image = "/og-image.jpg",
  url,
  article
}: SEOProps) {
  const fullTitle = title.includes("Who What Wear") ? title : `${title} | Who What Wear`;
  const fullUrl = url ? `https://whowhatwear.com${url}` : "https://whowhatwear.com";
  const fullImage = image.startsWith('http') ? image : `https://whowhatwear.com${image}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Who What Wear",
    "url": "https://whowhatwear.com",
    "description": description,
    "publisher": {
      "@type": "Organization",
      "name": "Who What Wear",
      "logo": {
        "@type": "ImageObject",
        "url": "https://whowhatwear.com/logo.png"
      }
    }
  };

  const articleStructuredData = article ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "image": fullImage,
    "url": fullUrl,
    "datePublished": article.publishedTime,
    "dateModified": article.modifiedTime || article.publishedTime,
    "author": {
      "@type": "Person",
      "name": article.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Who What Wear",
      "logo": {
        "@type": "ImageObject",
        "url": "https://whowhatwear.com/logo.png"
      }
    },
    "articleSection": article.section,
    "keywords": article.tags?.join(", ") || keywords
  } : null;

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Who What Wear" />
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="theme-color" content="#000000" />

      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={article ? "article" : "website"} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content="Who What Wear" />
      <meta property="og:locale" content="en_US" />

      {/* Article specific Open Graph */}
      {article && (
        <>
          <meta property="article:published_time" content={article.publishedTime} />
          <meta property="article:modified_time" content={article.modifiedTime || article.publishedTime} />
          <meta property="article:author" content={article.author} />
          <meta property="article:section" content={article.section} />
          {article.tags?.map((tag, index) => (
            <meta key={index} property="article:tag" content={tag} />
          ))}
        </>
      )}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />
      <meta name="twitter:site" content="@whowhatwear" />
      <meta name="twitter:creator" content="@whowhatwear" />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData || structuredData)
        }}
      />

      {/* Preconnect for Performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://images.unsplash.com" />

      {/* DNS Prefetch */}
      <link rel="dns-prefetch" href="//www.google-analytics.com" />
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.gstatic.com" />

      {/* Favicon and Icons */}
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/manifest.json" />
    </Head>
  );
}
