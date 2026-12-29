import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Wat is LinkToPrompt? Gratis link-naar-prompt-tool",
  description:
    "LinkToPrompt (link to prompt)—vaak gezocht als “link my prompt” of LinkMyPrompt—zet elke openbare URL om in een AI-prompt + optionele screenshot van de volledige pagina. Gratis.",
  readingTime: "9 min",
  sections: [
    {
      heading:
        "TL;DR: LinkToPrompt is een gratis link-naar-prompt-generator (URL → AI-prompt + screenshot)",
      paragraphs: [
        "**TL;DR —** **LinkToPrompt** (zeg **link to prompt**) is een gratis webtool op [linktoprompt.com](https://www.linktoprompt.com/en): plak een **openbare http(s)-URL**, kies een modus en doeltool, en krijg een **AI-klare tekstprompt** plus een **optionele screenshot van de volledige pagina**. Geen login. Als de capture mislukt, **werkt de tekstprompt nog steeds**. Mensen typen soms **“link my prompt”** of **LinkMyPrompt** in de zoekbalk—dit product is **LinkToPrompt / link to prompt**, geen aparte “link my prompt”-app.",
        "Open de tool op [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool). Productrondleiding: [Hoe het werkt](/how-it-works). Eerste workflowgids: [Website omzetten in een AI-prompt](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Wat is LinkToPrompt, in gewone taal?",
      paragraphs: [
        "LinkToPrompt maakt van een **openbare websitelink** twee resultaten die je kunt meenemen naar ChatGPT, Claude, Cursor, Gemini, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt of een vergelijkbare tool:",
        "1) een gestructureerde **tekstprompt** op basis van publiek beschikbare HTML (vaak met design-systemsignalen zoals kleuren, typografie en layouthints wanneer die op de pagina staan), en 2) een **optionele screenshot van de volledige pagina** naast de prompt om te downloaden wanneer de capture lukt.",
        "De screenshot is optioneel. Het maken van de tekstprompt hangt niet af van screenshot-succes. Screenshots worden door LinkToPrompt **niet** naar OpenAI gestuurd; OpenAI verwerkt geëxtraheerde HTML om de tekstprompt vorm te geven.",
      ],
      bullets: [
        "Gratis te gebruiken; geen account nodig",
        "Modi: Rebuild deze webapp | Kopieer het design | Pagina als context | Custom",
        "Doeltools zijn o.a. ChatGPT, Claude, Cursor, v0, Lovable, Bolt en generiek",
        "De uitvoertaal kan overeenkomen met de UI-locales van de site (12 talen)",
      ],
    },
    {
      heading: "Is “link my prompt” of LinkMyPrompt hetzelfde product?",
      paragraphs: [
        "Zoekopdrachten zoals **“link my prompt”** en **LinkMyPrompt** komen vaak uit bij LinkToPrompt omdat het merk vergelijkbaar klinkt of wordt getypt. De productnaam is **LinkToPrompt** (domein: linktoprompt.com)—letterlijk **link → prompt**: je plakt een link, je krijgt een prompt.",
        "Er is geen aparte LinkToPrompt-functie “link my prompt”. Bedoelde je deze tool, gebruik [https://www.linktoprompt.com](https://www.linktoprompt.com/en). Zocht je iets anders met een vergelijkbare naam, controleer het domein in de adresbalk voordat je ergens URL’s of API-sleutels plakt.",
      ],
    },
    {
      heading: "Hoe werkt LinkToPrompt echt?",
      paragraphs: [
        "Je plakt een openbare URL. De app haalt de pagina op (met SSRF-bescherming die private, loopback-, link-local- en metadata-adressen blokkeert), extraheert nuttige HTML-signalen met een parser en vraagt OpenAI een gepolijste prompt voor je gekozen modus en tool. Parallel kan een screenshot-proxy een afbeelding van de volledige pagina vastleggen via de server-side screenshot-API voor weergave en download.",
        "Eerlijke grenzen: LinkToPrompt leest alleen **openbare HTML**. Het **voert** JavaScript-zware pagina’s **niet** volledig uit zoals een volledige browsersessie. Het **slaat** URL’s, gegenereerde prompts of screenshots **niet** server-side op. Generatie en screenshots zijn per IP rate-limited (ongeveer 10 requests per 10 minuten).",
        "Stap-voor-stap productflow: [Hoe het werkt](/how-it-works). FAQ-index: [FAQ](/faq).",
      ],
    },
    {
      heading: "Wanneer LinkToPrompt gebruiken?",
      paragraphs: [
        "**Rebuild** een referentiescherm in Cursor, Claude Code, Copilot, v0, Lovable of Bolt—begin met [Web-app-UI klonen met AI](/blog/clone-web-app-ui-with-ai) of een tool-specifieke gids zoals [Cursor](/blog/clone-website-with-cursor).",
        "**Analyseer** een pagina in ChatGPT of Claude met onderbouwd markdown—zie [Website naar ChatGPT/Claude-prompt](/blog/website-to-prompt-chatgpt-claude).",
        "**Migreer** een Lovable/Bolt/v0-preview naar Next.js App Router—zie [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt).",
        "**Leg vast** een gratis screenshot van de volledige pagina naast een prompt—zie [Gratis screenshot volledige websitepagina](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Wat LinkToPrompt niet is",
      paragraphs: [
        "Het is geen pixelperfecte automatische websitekloner die productiecode voor je oplevert. Het is geen crawler voor login-only dashboards of privénetwerken. Het geeft geen recht om handelsmerken, logo’s of onderscheidende merkassets van een ander bedrijf te hergebruiken.",
        "Behandel de export als een **bevroren brief** die je bewerkt—productnamen corrigeren, ruis weghalen, stack en niet-doelen toevoegen—en plak die in de AI-tool die je al gebruikt. Spec-discipline: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Gerelateerde gidsen",
      paragraphs: [
        "Begin op [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool). Kernworkflow: [Website omzetten in een AI-prompt](/blog/turn-website-into-ai-prompt). Chatpad: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). UI-kloon: [Kopieer elke UI](/blog/clone-web-app-ui-with-ai). Next.js App Router: [URL naar Next.js-prompt](/blog/url-to-nextjs-prompt). Meer op de [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Wat is LinkToPrompt?",
      answer:
        "LinkToPrompt is een gratis webtool die elke openbare website-URL omzet in een AI-klare tekstprompt (vaak met gestructureerde design-systemdetails) plus een optionele screenshot van de volledige pagina. Geen login nodig; het slaat URL’s, prompts of screenshots niet server-side op.",
    },
    {
      question: "Is LinkToPrompt hetzelfde als “link my prompt” of LinkMyPrompt?",
      answer:
        "LinkToPrompt (link to prompt) is het product op linktoprompt.com. Zoeken op “link my prompt” of LinkMyPrompt verwijst vaak naar dezezelfde tool door gelijkende spelling. Controleer dat je op www.linktoprompt.com bent voordat je de tool gebruikt.",
    },
    {
      question: "Geeft LinkToPrompt zowel een prompt als een screenshot?",
      answer:
        "Ja. Elke run levert een AI-klare tekstprompt uit openbare HTML. Een screenshot van de volledige pagina is optioneel en wordt naast de prompt getoond wanneer de capture lukt. Als de screenshot mislukt, werkt de tekstprompt nog steeds.",
    },
    {
      question: "Is LinkToPrompt gratis?",
      answer:
        "Ja. Je kunt prompts genereren zonder account. Rate limiting geldt per IP voor generatie en screenshots.",
    },
    {
      question: "Slaat het mijn URL’s of prompts op?",
      answer:
        "LinkToPrompt is ontworpen om ingediende URL’s, gegenereerde prompts en screenshots niet server-side op te slaan. OpenAI verwerkt geëxtraheerde HTML voor de tekstprompt; screenshots worden door LinkToPrompt niet naar OpenAI gestuurd.",
    },
    {
      question: "Werkt het op JavaScript-zware apps?",
      answer:
        "Het leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA’s kunnen weinig opleveren. Kies liever een statischere openbare URL of voeg ontbrekende delen handmatig toe vóór je prompt.",
    },
    {
      question: "Waar begin ik?",
      answer:
        "Open https://www.linktoprompt.com, plak een openbare URL in de tool op de homepage, kies modus en doeltool, genereer, kopieer dan de markdown (en download de screenshot wanneer beschikbaar).",
    },
  ],
};

export default translation;