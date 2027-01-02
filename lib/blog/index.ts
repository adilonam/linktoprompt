import type { BlogPost } from "./types";
import { post as turnWebsiteIntoAiPrompt } from "./posts/turn-website-into-ai-prompt";
import { post as cloneWebAppUiWithAi } from "./posts/clone-web-app-ui-with-ai";
import { post as websiteToPromptChatgptClaude } from "./posts/website-to-prompt-chatgpt-claude";
import { post as rebuildLandingPagePrompt } from "./posts/rebuild-landing-page-prompt";
import { post as copyWebsiteDesignSystemAi } from "./posts/copy-website-design-system-ai";
import { post as promptEngineeringAiCodingTools } from "./posts/prompt-engineering-ai-coding-tools";
import { post as screenshotToPromptWebsiteRebuild } from "./posts/screenshot-to-prompt-website-rebuild";
import { post as websiteToLovableBoltV0Prompt } from "./posts/website-to-lovable-bolt-v0-prompt";
import { post as cloneWebsiteWithCursor } from "./posts/clone-website-with-cursor";
import { post as fullPageWebsiteScreenshotFree } from "./posts/full-page-website-screenshot-free";
import { post as webAppClonePromptTemplate } from "./posts/web-app-clone-prompt-template";
import { post as cloneWebsiteWithClaudeCode } from "./posts/clone-website-with-claude-code";
import { post as cloneWebsiteWithWindsurfReplitAgent } from "./posts/clone-website-with-windsurf-replit-agent";
import { post as cloneWebsiteWithGithubCopilot } from "./posts/clone-website-with-github-copilot";
import { post as reverseEngineerWebsiteWithAi } from "./posts/reverse-engineer-website-with-ai";
import { post as lovableToNextjsPrompt } from "./posts/lovable-to-nextjs-prompt";
import { post as rebuildOnlineStoreBoltLovable } from "./posts/rebuild-online-store-bolt-lovable";
import { post as cloneWebsiteWithGemini } from "./posts/clone-website-with-gemini";
import { post as websiteToPrdPrompt } from "./posts/website-to-prd-prompt";
import { post as copyUiSectionFromWebsiteAi } from "./posts/copy-ui-section-from-website-ai";
import { post as redesignWebsiteWithAiPrompt } from "./posts/redesign-website-with-ai-prompt";
import { post as urlToTailwindReactPrompt } from "./posts/url-to-tailwind-react-prompt";
import { post as urlToHtmlCssPrompt } from "./posts/url-to-html-css-prompt";
import { post as cloneWebsiteWithV0 } from "./posts/clone-website-with-v0";
import { post as cloneWebsiteWithLovable } from "./posts/clone-website-with-lovable";
import { post as cloneWebsiteWithBolt } from "./posts/clone-website-with-bolt";
import { post as cloneWebsiteWithBase44 } from "./posts/clone-website-with-base44";
import { post as websiteToFigmaPrompt } from "./posts/website-to-figma-prompt";
import { post as urlToShadcnTailwindPrompt } from "./posts/url-to-shadcn-tailwind-prompt";
import { post as urlToMarkdownAiContextPrompt } from "./posts/url-to-markdown-ai-context-prompt";
import { post as urlToNextjsPrompt } from "./posts/url-to-nextjs-prompt";
import { post as whatIsLinktoprompt } from "./posts/what-is-linktoprompt";
import { post as screenshotToCodeVsUrlToPrompt } from "./posts/screenshot-to-code-vs-url-to-prompt";
import { post as landingPagePromptFromUrl } from "./posts/landing-page-prompt-from-url";
import { post as cloneWebsiteWithClaudeArtifacts } from "./posts/clone-website-with-claude-artifacts";
import { post as boltToNextjsPrompt } from "./posts/bolt-to-nextjs-prompt";
import { post as cloneWebsiteWithReplitAgent } from "./posts/clone-website-with-replit-agent";

const posts: BlogPost[] = [
  cloneWebsiteWithReplitAgent,
  cloneWebsiteWithBase44,
  boltToNextjsPrompt,
  cloneWebsiteWithClaudeArtifacts,
  landingPagePromptFromUrl,
  screenshotToCodeVsUrlToPrompt,
  whatIsLinktoprompt,
  urlToNextjsPrompt,
  urlToMarkdownAiContextPrompt,
  urlToShadcnTailwindPrompt,
  websiteToFigmaPrompt,
  turnWebsiteIntoAiPrompt,
  cloneWebAppUiWithAi,
  websiteToPromptChatgptClaude,
  rebuildLandingPagePrompt,
  copyWebsiteDesignSystemAi,
  promptEngineeringAiCodingTools,
  screenshotToPromptWebsiteRebuild,
  websiteToLovableBoltV0Prompt,
  cloneWebsiteWithCursor,
  fullPageWebsiteScreenshotFree,
  webAppClonePromptTemplate,
  cloneWebsiteWithClaudeCode,
  cloneWebsiteWithWindsurfReplitAgent,
  cloneWebsiteWithGithubCopilot,
  reverseEngineerWebsiteWithAi,
  lovableToNextjsPrompt,
  rebuildOnlineStoreBoltLovable,
  cloneWebsiteWithGemini,
  websiteToPrdPrompt,
  copyUiSectionFromWebsiteAi,
  redesignWebsiteWithAiPrompt,
  urlToTailwindReactPrompt,
  urlToHtmlCssPrompt,
  cloneWebsiteWithV0,
  cloneWebsiteWithLovable,
  cloneWebsiteWithBolt,
];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRelatedPosts(
  slug: string,
  limit = 3,
): BlogPost[] {
  const current = getPostBySlug(slug);
  if (!current) {
    return getAllPosts()
      .filter((p) => p.slug !== slug)
      .slice(0, limit);
  }

  const currentKeywords = new Set(current.keywords);

  const scored = posts
    .filter((p) => p.slug !== slug)
    .map((p) => {
      const overlap = p.keywords.filter((k) => currentKeywords.has(k)).length;
      return { post: p, overlap };
    })
    .sort((a, b) => {
      if (b.overlap !== a.overlap) {
        return b.overlap - a.overlap;
      }
      return (
        new Date(b.post.publishedAt).getTime() -
        new Date(a.post.publishedAt).getTime()
      );
    });

  return scored.slice(0, limit).map((s) => s.post);
}

export type { BlogPost, BlogSection, BlogFaq, BlogTable } from "./types";