import { writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const { getAllPosts } = await import(join(__dirname, "../lib/blog/index.ts"));

const posts = getAllPosts()
  .map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    readingTime: p.readingTime,
    sections: p.sections.map((s) => ({
      heading: s.heading,
      firstParagraph: s.paragraphs[0] ?? "",
    })),
    faq: p.faq.map((f) => ({ question: f.question, answer: f.answer })),
  }))
  .sort((a, b) => a.slug.localeCompare(b.slug));

writeFileSync("/tmp/blog-extract.json", JSON.stringify(posts, null, 2));
console.log(`Wrote ${posts.length} posts to /tmp/blog-extract.json`);