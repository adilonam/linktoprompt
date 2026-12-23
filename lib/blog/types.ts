export type BlogFaq = { question: string; answer: string };

export type BlogTable = {
  headers: string[];
  rows: string[][];
};

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: BlogTable;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  keywords: string[];
  readingTime: string;
  sections: BlogSection[];
  faq: BlogFaq[];
};