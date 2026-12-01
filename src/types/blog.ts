export type BlogCategory = 
  | 'Trading Basics'
  | 'Technical Analysis'
  | 'Risk Management'
  | 'Trading Psychology'
  | 'Paper Trading'
  | 'Trading Strategies'
  | 'Market Education';

export interface BlogSectionCallout {
  type: 'info' | 'warning' | 'tip' | 'formula';
  title: string;
  text: string;
}

export interface BlogSection {
  heading: string;
  subheading?: string;
  content: string[]; // paragraphs
  keyPoints?: string[];
  callout?: BlogSectionCallout;
  diagramDescription?: string;
  exampleScenario?: {
    setup: string;
    action: string;
    outcome: string;
    lesson: string;
  };
}

export interface BlogFAQ {
  question: string;
  answer: string;
}

export interface BlogBeginnerMistake {
  misconception: string;
  reality: string;
  prevention: string;
}

export interface BlogAppCTA {
  title: string;
  description: string;
  buttonText: string;
  targetRoute: string; // e.g. '/learn/trading-basics', '/training', '/trading'
  badge?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: BlogCategory;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  publishedAt: string; // YYYY-MM-DD
  updatedAt: string;   // YYYY-MM-DD
  readingTime: string; // e.g. "8 min read"
  featured?: boolean;
  featuredImage?: string;
  tags: string[];
  
  // Table of Contents navigation items
  tableOfContents: {
    id: string;
    title: string;
  }[];

  // Core structured content
  sections: BlogSection[];

  // Pedagogical elements
  learningTakeaways: string[];
  beginnerMistakes: BlogBeginnerMistake[];
  faqs: BlogFAQ[];
  
  // Internal linking & platform discovery
  relatedArticleSlugs: string[];
  appCTA: BlogAppCTA;

  // SEO metadata
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}
