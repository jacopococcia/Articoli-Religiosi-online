export interface FaqItem {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  asin: string;
  title: string;
  slug: string;
  category: string;
  subcategory: string;
  occasions: string[];
  recipient?: string[];
  material?: string;
  dimensions?: string;
  style?: string;
  devotion?: string;
  giftIdea?: boolean;
  shortDescription: string;
  editorialNotes: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  amazonUrl?: string;
  exampleSearchQuery?: string;
  isFeatured?: boolean;
  isExample: boolean;
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  editorialIntro: string[];
  buyingAdvice: string[];
  subcategories: string[];
  relatedCategories: string[];
  relatedGuides: string[];
  imageUrl: string;
  imageAlt: string;
  faqs: FaqItem[];
}

export interface Occasion {
  slug: string;
  name: string;
  shortName: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  introParagraphs: string[];
  practicalTips: string[];
  relatedCategories: string[];
  relatedGuides: string[];
  faqs: FaqItem[];
  featuredOnHome?: boolean;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  readingMinutes: number;
  publishedDate: string;
  updatedDate: string;
  topicLabel: string;
  imageUrl: string;
  imageAlt: string;
  sections: GuideSection[];
  relatedCategories: string[];
  relatedOccasions: string[];
  relatedProductSlugs: string[];
  featuredOnHome?: boolean;
}

export interface LegalPageContent {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  lastUpdated: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}
