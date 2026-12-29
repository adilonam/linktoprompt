import type { BlogLocaleTranslations } from "../types";
import cloneWebsiteWithGemini from "./clone-website-with-gemini";
import promptEngineeringAiCodingTools from "./prompt-engineering-ai-coding-tools";
import screenshotToCodeVsUrlToPrompt from "./screenshot-to-code-vs-url-to-prompt";
import urlToMarkdownAiContextPrompt from "./url-to-markdown-ai-context-prompt";

const translations: BlogLocaleTranslations = {
  "clone-website-with-gemini": cloneWebsiteWithGemini,
  "prompt-engineering-ai-coding-tools": promptEngineeringAiCodingTools,
  "screenshot-to-code-vs-url-to-prompt": screenshotToCodeVsUrlToPrompt,
  "url-to-markdown-ai-context-prompt": urlToMarkdownAiContextPrompt,
};

export default translations;
