import type { BlogPost, BlogSection, BlogFaq, BlogTable } from "./types";
import type { BlogPostTranslation, BlogSectionTranslation } from "./translations/types";
import { getAllPosts, getPostBySlug } from "./index";
import type { Locale } from "@/lib/i18n/locales";
import { getBlogTranslations } from "./translations";

function mergeTable(
  english: BlogTable | undefined,
  overlay: BlogSectionTranslation["table"],
): BlogTable | undefined {
  if (!english) {
    return undefined;
  }
  if (!overlay) {
    return english;
  }
  return {
    headers: english.headers.map(
      (header, index) => overlay.headers[index] ?? header,
    ),
    rows: english.rows.map((row, rowIndex) => {
      const overlayRow = overlay.rows[rowIndex];
      if (!overlayRow) {
        return row;
      }
      return row.map((cell, cellIndex) => overlayRow[cellIndex] ?? cell);
    }),
  };
}

function mergeSections(
  english: BlogSection[],
  overlay: BlogPostTranslation["sections"],
): BlogSection[] {
  if (!overlay?.length) {
    return english;
  }
  return english.map((section, index) => {
    const patch = overlay[index];
    if (!patch) {
      return section;
    }
    const paragraphs = section.paragraphs.map((paragraph, pIndex) => {
      const translated = patch.paragraphs?.[pIndex];
      return translated ?? paragraph;
    });
    if (patch.paragraphs && patch.paragraphs.length > section.paragraphs.length) {
      paragraphs.push(...patch.paragraphs.slice(section.paragraphs.length));
    }
    const bullets =
      patch.bullets !== undefined
        ? section.bullets
          ? section.bullets.map((bullet, bIndex) => patch.bullets?.[bIndex] ?? bullet)
          : patch.bullets
        : section.bullets;
    return {
      heading: patch.heading ?? section.heading,
      paragraphs,
      bullets,
      table: mergeTable(section.table, patch.table),
    };
  });
}

function mergeFaq(english: BlogFaq[], overlay: BlogPostTranslation["faq"]): BlogFaq[] {
  if (!overlay?.length) {
    return english;
  }
  return english.map((item, index) => {
    const patch = overlay[index];
    if (!patch) {
      return item;
    }
    return {
      question: patch.question ?? item.question,
      answer: patch.answer ?? item.answer,
    };
  });
}

function applyTranslation(post: BlogPost, translation: BlogPostTranslation | undefined): BlogPost {
  if (!translation) {
    return post;
  }
  return {
    ...post,
    title: translation.title ?? post.title,
    description: translation.description ?? post.description,
    readingTime: translation.readingTime ?? post.readingTime,
    sections: mergeSections(post.sections, translation.sections),
    faq: mergeFaq(post.faq, translation.faq),
  };
}

export function getLocalizedPost(slug: string, locale: Locale | string): BlogPost | undefined {
  const post = getPostBySlug(slug);
  if (!post) {
    return undefined;
  }
  if (locale === "en") {
    return post;
  }
  const translations = getBlogTranslations(locale as Locale);
  if (!translations) {
    return post;
  }
  return applyTranslation(post, translations[slug]);
}

export function getAllLocalizedPosts(locale: Locale | string): BlogPost[] {
  if (locale === "en") {
    return getAllPosts();
  }
  const translations = getBlogTranslations(locale as Locale);
  return getAllPosts().map((post) =>
    applyTranslation(post, translations?.[post.slug]),
  );
}
