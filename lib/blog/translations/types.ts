export type BlogPostTranslation = {
  title?: string;
  description?: string;
  readingTime?: string;
  sections?: Array<{
    heading?: string;
    paragraphs?: string[];
    bullets?: string[];
  }>;
  faq?: Array<{
    question?: string;
    answer?: string;
  }>;
};

export type BlogLocaleTranslations = Record<string, BlogPostTranslation>;