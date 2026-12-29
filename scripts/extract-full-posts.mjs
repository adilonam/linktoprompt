/**
 * Extract full English blog posts to /tmp/blog-posts-en/{slug}.json
 * Run: pnpm exec tsx scripts/extract-full-posts.mjs
 */
import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";
import { getAllPosts } from "../lib/blog/index.ts";

const outDir = "/tmp/blog-posts-en";
mkdirSync(outDir, { recursive: true });

const posts = getAllPosts();
for (const post of posts) {
  writeFileSync(join(outDir, `${post.slug}.json`), JSON.stringify(post, null, 2));
}
writeFileSync(
  join(outDir, "_index.json"),
  JSON.stringify(
    posts.map((p) => ({
      slug: p.slug,
      sections: p.sections.length,
      paragraphs: p.sections.reduce((n, s) => n + s.paragraphs.length, 0),
      bullets: p.sections.reduce((n, s) => n + (s.bullets?.length || 0), 0),
      hasTable: p.sections.some((s) => !!s.table),
      faq: p.faq.length,
    })),
    null,
    2,
  ),
);
console.log(`Wrote ${posts.length} posts to ${outDir}`);
