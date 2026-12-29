import type { BlogLocaleTranslations } from "../types";
import turnWebsiteIntoAiPrompt from "./turn-website-into-ai-prompt";
import websiteToPrdPrompt from "./website-to-prd-prompt";

const translations: BlogLocaleTranslations = {
  "turn-website-into-ai-prompt": turnWebsiteIntoAiPrompt,
  "website-to-prd-prompt": websiteToPrdPrompt,
};

export default translations;
