export type BlogTableTranslation = {
  headers: string[];
  rows: string[][];
};

export type BlogSectionTranslation = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: BlogTableTranslation;
};

export type BlogFaqTranslation = {
  question: string;
  answer: string;
};

/** Full localization overlay for one English blog post. All fields required. */
export type BlogPostTranslation = {
  title: string;
  description: string;
  readingTime: string;
  sections: BlogSectionTranslation[];
  faq: BlogFaqTranslation[];
};

export type BlogLocaleTranslations = Record<string, BlogPostTranslation>;
