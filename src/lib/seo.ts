import type { Metadata } from "next";

interface SEOParams {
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

export function generateSEO({
  title = "Who What Wear - Celebrity Style and Fashion Trend Coverage",
  description = "Get the latest and greatest celebrity style, runway trends, and shopping suggestions from the fashion and beauty experts at Who What Wear.",
  keywords = "fashion, style, celebrity, trends, shopping, beauty, runway",
  image = "/og-image.jpg",
  url,
  article
}: SEOParams = {}): Metadata {
  const fullTitle = title.includes("Who What Wear") ? title : `${title} | Who What Wear`;
  const fullUrl = url ? `https://whowhatwear.com${url}` : "https://whowhatwear.com";
  const fullImage = image.startsWith('http') ? image : `https://whowhatwear.com${image}`;

  const metadata: Metadata = {
    title: fullTitle,
    description,
    keywords,
    authors: [{ name: "Who What Wear" }],
    creator: "Who What Wear",
    publisher: "Who What Wear",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

    openGraph: {
      type: article ? "article" : "website",
      title: fullTitle,
      description,
      url: fullUrl,
      siteName: "Who What Wear",
      locale: "en_US",
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 630,
          alt: title,
        }
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [fullImage],
      site: "@whowhatwear",
      creator: "@whowhatwear",
    },

    alternates: {
      canonical: fullUrl,
    },

    other: {
      "theme-color": "#000000",
    }
  };

  return metadata;
}
