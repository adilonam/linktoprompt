/**
 * Validate that every non-English locale has a complete translation
 * for every English blog post (matching section/paragraph/bullet/faq/table shapes).
 *
 * Run: pnpm exec tsx scripts/check-blog-translations.mjs
 */
import { readdirSync, existsSync, readFileSync } from "fs";
import { join } from "path";
import { getAllPosts } from "../lib/blog/index.ts";
import { LOCALES } from "../lib/i18n/locales.ts";

const root = join(process.cwd(), "lib/blog/translations");
const posts = getAllPosts();
const locales = LOCALES.filter((l) => l !== "en");

let errors = 0;

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  errors += 1;
}

for (const locale of locales) {
  const dir = join(root, locale);
  if (!existsSync(dir)) {
    fail(`missing locale directory ${locale}/`);
    continue;
  }

  for (const post of posts) {
    const file = join(dir, `${post.slug}.ts`);
    if (!existsSync(file)) {
      fail(`${locale}/${post.slug}.ts missing`);
      continue;
    }

    // Dynamic import of the translation module
    const mod = await import(file);
    const t = mod.default ?? mod.translation;
    if (!t || typeof t !== "object") {
      fail(`${locale}/${post.slug}: no default/translation export`);
      continue;
    }

    if (!t.title?.trim()) fail(`${locale}/${post.slug}: empty title`);
    if (!t.description?.trim()) fail(`${locale}/${post.slug}: empty description`);
    if (!t.readingTime?.trim()) fail(`${locale}/${post.slug}: empty readingTime`);

    if (!Array.isArray(t.sections) || t.sections.length !== post.sections.length) {
      fail(
        `${locale}/${post.slug}: sections ${t.sections?.length ?? 0} != ${post.sections.length}`,
      );
    } else {
      post.sections.forEach((section, i) => {
        const s = t.sections[i];
        if (!s?.heading?.trim()) {
          fail(`${locale}/${post.slug}: section[${i}] missing heading`);
        }
        if (!Array.isArray(s?.paragraphs) || s.paragraphs.length !== section.paragraphs.length) {
          fail(
            `${locale}/${post.slug}: section[${i}] paragraphs ${s?.paragraphs?.length ?? 0} != ${section.paragraphs.length}`,
          );
        }
        const enBullets = section.bullets?.length ?? 0;
        const trBullets = s?.bullets?.length ?? 0;
        if (enBullets > 0 && trBullets !== enBullets) {
          fail(
            `${locale}/${post.slug}: section[${i}] bullets ${trBullets} != ${enBullets}`,
          );
        }
        if (section.table) {
          if (!s?.table) {
            fail(`${locale}/${post.slug}: section[${i}] missing table`);
          } else {
            if (s.table.headers?.length !== section.table.headers.length) {
              fail(`${locale}/${post.slug}: section[${i}] table headers mismatch`);
            }
            if (s.table.rows?.length !== section.table.rows.length) {
              fail(`${locale}/${post.slug}: section[${i}] table rows mismatch`);
            }
          }
        }
      });
    }

    if (!Array.isArray(t.faq) || t.faq.length !== post.faq.length) {
      fail(`${locale}/${post.slug}: faq ${t.faq?.length ?? 0} != ${post.faq.length}`);
    } else {
      t.faq.forEach((item, i) => {
        if (!item?.question?.trim() || !item?.answer?.trim()) {
          fail(`${locale}/${post.slug}: faq[${i}] incomplete`);
        }
      });
    }

    // Detect leftover English title (exact match) as a soft signal for missing posts
    if (t.title === post.title) {
      fail(`${locale}/${post.slug}: title identical to English (likely untranslated)`);
    }
  }
}

if (errors > 0) {
  console.error(`\n${errors} translation check error(s).`);
  process.exit(1);
}

console.log(
  `OK: ${posts.length} posts × ${locales.length} locales fully translated.`,
);
