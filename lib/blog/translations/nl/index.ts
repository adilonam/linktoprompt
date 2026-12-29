import type { BlogLocaleTranslations } from "../types";
import cloneWebsiteWithGemini from "./clone-website-with-gemini";
import landingPagePromptFromUrl from "./landing-page-prompt-from-url";
import whatIsLinktoprompt from "./what-is-linktoprompt";

const translations: BlogLocaleTranslations = {
  "clone-website-with-gemini": cloneWebsiteWithGemini,
  "landing-page-prompt-from-url": landingPagePromptFromUrl,
  "what-is-linktoprompt": whatIsLinktoprompt,
};

export default translations;
