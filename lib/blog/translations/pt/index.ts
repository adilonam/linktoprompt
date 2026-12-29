import type { BlogLocaleTranslations } from "../types";
import cloneWebsiteWithGemini from "./clone-website-with-gemini";
import cloneWebsiteWithV0 from "./clone-website-with-v0";
import landingPagePromptFromUrl from "./landing-page-prompt-from-url";
import promptEngineeringAiCodingTools from "./prompt-engineering-ai-coding-tools";
import screenshotToCodeVsUrlToPrompt from "./screenshot-to-code-vs-url-to-prompt";
import turnWebsiteIntoAiPrompt from "./turn-website-into-ai-prompt";
import websiteToPrdPrompt from "./website-to-prd-prompt";
import whatIsLinktoprompt from "./what-is-linktoprompt";

const translations: BlogLocaleTranslations = {
  "clone-website-with-gemini": cloneWebsiteWithGemini,
  "clone-website-with-v0": cloneWebsiteWithV0,
  "landing-page-prompt-from-url": landingPagePromptFromUrl,
  "prompt-engineering-ai-coding-tools": promptEngineeringAiCodingTools,
  "screenshot-to-code-vs-url-to-prompt": screenshotToCodeVsUrlToPrompt,
  "turn-website-into-ai-prompt": turnWebsiteIntoAiPrompt,
  "website-to-prd-prompt": websiteToPrdPrompt,
  "what-is-linktoprompt": whatIsLinktoprompt,
};

export default translations;
