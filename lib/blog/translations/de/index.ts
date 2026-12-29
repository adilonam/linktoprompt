import type { BlogLocaleTranslations } from "../types";
import cloneWebsiteWithClaudeCode from "./clone-website-with-claude-code";
import cloneWebsiteWithCursor from "./clone-website-with-cursor";
import cloneWebsiteWithGemini from "./clone-website-with-gemini";
import cloneWebsiteWithLovable from "./clone-website-with-lovable";
import cloneWebsiteWithV0 from "./clone-website-with-v0";
import landingPagePromptFromUrl from "./landing-page-prompt-from-url";
import promptEngineeringAiCodingTools from "./prompt-engineering-ai-coding-tools";
import rebuildOnlineStoreBoltLovable from "./rebuild-online-store-bolt-lovable";
import screenshotToCodeVsUrlToPrompt from "./screenshot-to-code-vs-url-to-prompt";
import turnWebsiteIntoAiPrompt from "./turn-website-into-ai-prompt";
import urlToHtmlCssPrompt from "./url-to-html-css-prompt";
import urlToNextjsPrompt from "./url-to-nextjs-prompt";
import webAppClonePromptTemplate from "./web-app-clone-prompt-template";
import websiteToPrdPrompt from "./website-to-prd-prompt";
import whatIsLinktoprompt from "./what-is-linktoprompt";

const translations: BlogLocaleTranslations = {
  "clone-website-with-claude-code": cloneWebsiteWithClaudeCode,
  "clone-website-with-cursor": cloneWebsiteWithCursor,
  "clone-website-with-gemini": cloneWebsiteWithGemini,
  "clone-website-with-lovable": cloneWebsiteWithLovable,
  "clone-website-with-v0": cloneWebsiteWithV0,
  "landing-page-prompt-from-url": landingPagePromptFromUrl,
  "prompt-engineering-ai-coding-tools": promptEngineeringAiCodingTools,
  "rebuild-online-store-bolt-lovable": rebuildOnlineStoreBoltLovable,
  "screenshot-to-code-vs-url-to-prompt": screenshotToCodeVsUrlToPrompt,
  "turn-website-into-ai-prompt": turnWebsiteIntoAiPrompt,
  "url-to-html-css-prompt": urlToHtmlCssPrompt,
  "url-to-nextjs-prompt": urlToNextjsPrompt,
  "web-app-clone-prompt-template": webAppClonePromptTemplate,
  "website-to-prd-prompt": websiteToPrdPrompt,
  "what-is-linktoprompt": whatIsLinktoprompt,
};

export default translations;
