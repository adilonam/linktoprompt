import type { BlogLocaleTranslations } from "../types";
import cloneWebsiteWithGemini from "./clone-website-with-gemini";
import landingPagePromptFromUrl from "./landing-page-prompt-from-url";
import promptEngineeringAiCodingTools from "./prompt-engineering-ai-coding-tools";
import turnWebsiteIntoAiPrompt from "./turn-website-into-ai-prompt";
import whatIsLinktoprompt from "./what-is-linktoprompt";

const translations: BlogLocaleTranslations = {
  "clone-website-with-gemini": cloneWebsiteWithGemini,
  "landing-page-prompt-from-url": landingPagePromptFromUrl,
  "prompt-engineering-ai-coding-tools": promptEngineeringAiCodingTools,
  "turn-website-into-ai-prompt": turnWebsiteIntoAiPrompt,
  "what-is-linktoprompt": whatIsLinktoprompt,
};

export default translations;
