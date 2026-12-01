import { BlogPost } from '../types/blog';

interface MetaTagConfig {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  publishedTime?: string;
  modifiedTime?: string;
  authorName?: string;
  noindex?: boolean;
  structuredData?: object[];
}

const DEFAULT_IMAGE = 'https://lputradelearn.vercel.app/lpu-tradelearn-logo.jpg';
const SITE_NAME = 'LPU TradeLearn';

/**
 * Utility to dynamically update standard HTML head metadata, Open Graph, Twitter cards,
 * and JSON-LD structured data in client-side React SPA environments.
 */
export function updateBlogMetaTags(config: MetaTagConfig): () => void {
  if (typeof document === 'undefined') return () => {};

  const previousTitle = document.title;
  document.title = config.title;

  // Helper to set or create <meta> tags
  const setMetaTag = (attribute: 'name' | 'property', key: string, value: string): HTMLMetaElement => {
    let element = document.querySelector(`meta[${attribute}="${key}"]`) as HTMLMetaElement | null;
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attribute, key);
      document.head.appendChild(element);
    }
    element.setAttribute('content', value);
    return element;
  };

  // Helper to set or create <link rel="..."> tags
  const setLinkTag = (rel: string, href: string): HTMLLinkElement => {
    let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
    if (!element) {
      element = document.createElement('link');
      element.setAttribute('rel', rel);
      document.head.appendChild(element);
    }
    element.setAttribute('href', href);
    return element;
  };

  // Standard metadata
  setMetaTag('name', 'description', config.description);
  setMetaTag('name', 'robots', config.noindex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
  setLinkTag('canonical', config.canonicalUrl);

  // Open Graph
  setMetaTag('property', 'og:title', config.title);
  setMetaTag('property', 'og:description', config.description);
  setMetaTag('property', 'og:url', config.canonicalUrl);
  setMetaTag('property', 'og:type', config.ogType || 'website');
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('property', 'og:image', config.ogImage || DEFAULT_IMAGE);

  if (config.publishedTime) {
    setMetaTag('property', 'article:published_time', config.publishedTime);
  }
  if (config.modifiedTime) {
    setMetaTag('property', 'article:modified_time', config.modifiedTime);
  }
  if (config.authorName) {
    setMetaTag('property', 'article:author', config.authorName);
  }

  // Twitter Cards
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', config.title);
  setMetaTag('name', 'twitter:description', config.description);
  setMetaTag('name', 'twitter:image', config.ogImage || DEFAULT_IMAGE);

  // JSON-LD Structured Data
  let scriptElement = document.getElementById('blog-structured-data') as HTMLScriptElement | null;
  if (config.structuredData && config.structuredData.length > 0) {
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = 'blog-structured-data';
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    scriptElement.textContent = JSON.stringify(
      config.structuredData.length === 1 ? config.structuredData[0] : config.structuredData
    );
  } else if (scriptElement) {
    scriptElement.remove();
  }

  // Cleanup callback to restore clean defaults when unmounting
  return () => {
    document.title = previousTitle || 'LPU TradeLearn — Learn • Practice • Master';
    const jsonLd = document.getElementById('blog-structured-data');
    if (jsonLd) jsonLd.remove();
  };
}

/**
 * Generates Google-compliant JSON-LD structured data for a published blog post.
 * Includes BlogPosting schema and, when visible FAQs exist, FAQPage schema.
 */
export function generateArticleStructuredData(post: BlogPost): object[] {
  const articleUrl = `https://lputradelearn.vercel.app/blog/${post.slug}`;
  const publisherLogo = 'https://lputradelearn.vercel.app/lpu-tradelearn-logo.jpg';

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#article`,
    headline: post.title,
    alternativeHeadline: post.subtitle,
    description: post.description,
    image: post.featuredImage || publisherLogo,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl
    },
    author: {
      '@type': 'Organization',
      name: post.author.name,
      url: 'https://lputradelearn.vercel.app/about'
    },
    publisher: {
      '@type': 'Organization',
      name: 'LPU TradeLearn',
      logo: {
        '@type': 'ImageObject',
        url: publisherLogo
      }
    },
    articleSection: post.category,
    keywords: post.keywords.join(', ')
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://lputradelearn.vercel.app/'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://lputradelearn.vercel.app/blog'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: articleUrl
      }
    ]
  };

  const schemas: object[] = [blogPostingSchema, breadcrumbSchema];

  // Generate FAQ schema ONLY when genuine FAQs are present
  if (post.faqs && post.faqs.length > 0) {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    };
    schemas.push(faqSchema);
  }

  return schemas;
}

/**
 * Generates structured data for the main blog directory (/blog).
 */
export function generateBlogHomeStructuredData(): object[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': 'https://lputradelearn.vercel.app/blog#collection',
      url: 'https://lputradelearn.vercel.app/blog',
      name: 'LPU TradeLearn Trading Education Blog',
      description: 'Educational articles, research guides, risk management blueprints, and technical analysis tutorials for disciplined traders.',
      publisher: {
        '@type': 'Organization',
        name: 'LPU TradeLearn',
        logo: {
          '@type': 'ImageObject',
          url: 'https://lputradelearn.vercel.app/lpu-tradelearn-logo.jpg'
        }
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://lputradelearn.vercel.app/'
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Trading Blog',
          item: 'https://lputradelearn.vercel.app/blog'
        }
      ]
    }
  ];
}
