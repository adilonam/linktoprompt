import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL naar Markdown & AI-contextprompt (+ screenshot)",
  description:
    "Zet elke openbare website-URL om in schone Markdown & AI-context voor ChatGPT, Claude of Cursor—plus een optionele volledige paginascreenshot. Gratis, geen login.",
  readingTime: "10 min",
  sections: [
    {
      heading: "Kort antwoord: openbare URL → Markdown AI-context + optionele screenshot",
      paragraphs: [
        "**Kort antwoord:** Plak een openbare website-URL in [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)), kies **Pagina als context**, genereer en **Download as Markdown**. Je krijgt schone, LLM-klare context voor ChatGPT, Claude of Cursor—plus een optionele volledige paginascreenshot. Gratis, geen login. Als de screenshot mislukt, werkt de **tekstprompt nog steeds**.",
        "**LinkToPrompt** is een gratis webtool die een openbare URL omzet in een AI-klare tekstprompt uit geëxtraheerde openbare HTML (via OpenAI), met een optionele volledige paginascreenshot voor weergave/download. Het slaat URL’s, prompts of screenshots niet server-side op en voert JavaScript-zware SPA’s niet volledig uit.",
        "Chat-plaktips: [Website naar ChatGPT/Claude-prompt](/blog/website-to-prompt-chatgpt-claude). Breder URL→prompt-overzicht: [Zet een website om in een AI-prompt](/blog/turn-website-into-ai-prompt). Productspec eerst: [Website naar PRD-prompt](/blog/website-to-prd-prompt).",
      ],
    },
    {
      heading: "Hoe zet je een website-URL om in Markdown AI-context?",
      paragraphs: [
        "Open [LinkToPrompt](https://www.linktoprompt.com/en). Plak een **openbare http(s)-URL** waar de belangrijke copy in de initiële HTML staat—docs, artikelen en productmarketingpagina’s werken meestal beter dan zware client-rendered shells.",
        "Zet de modus op **Pagina als context** wanneer je analyse, samenvatting, vergelijking of onderbouwde Q&A wilt—geen UI-rebuild. Kies een doeltool (**ChatGPT**, **Claude**, **Cursor** of **generic**) en een uitvoertaal. Laat de optionele screenshot aan als je een visuele referentie wilt bijvoegen.",
        "Genereer, blader door de markdown op ontbrekende secties of luidruchtige footers, en **Download as Markdown** (of kopieer). Plak in ChatGPT, Claude of Cursor met een korte taakregel: “Gebruik alleen deze paginacontext; citeer koppen; zeg wanneer informatie ontbreekt.” Voeg de screenshot bij wanneer de chat afbeeldingen accepteert.",
      ],
      bullets: [
        "Eén openbare URL per eerste Context-pass",
        "Modus: Pagina als context (niet Rebuild/Design tenzij je daarna codeert)",
        "Download as Markdown voor een herbruikbaar referentiebestand",
        "Screenshot optioneel; tekstprompt is de kernlevering",
      ],
    },
    {
      heading: "Pagina als context vs Kopieer het design vs Rebuild deze webapp?",
      paragraphs: [
        "LinkToPrompt biedt vier modi. De tabel hieronder noemt **verifieerbare procesverschillen**—waarvoor elke modus optimaliseert—geen kwaliteitsrankings of verzonnen benchmarks.",
      ],
      table: {
        headers: [
          "Modus",
          "Het beste voor",
          "Typische outputfocus",
          "Download as Markdown?",
        ],
        rows: [
          [
            "Pagina als context",
            "Docs, artikelen, productpagina’s → LLM-analyse / Q&A",
            "Leesbare paginavormige context voor ChatGPT, Claude, Cursor",
            "Ja — primaire workflow voor deze gids",
          ],
          [
            "Kopieer het design",
            "Kleuren, type, spacing, design-systemaanwijzingen",
            "Token-georiënteerde brief voor visuele rebuilds",
            "Ja — dezelfde download/kopieercontrols",
          ],
          [
            "Rebuild deze webapp",
            "Sectievolgorde, CTA’s, UI-regio’s om te recreëren",
            "Structuurgeoriënteerde rebuild-brief voor code-agents",
            "Ja — dezelfde download/kopieercontrols",
          ],
          [
            "Custom",
            "Je eigen instructies bovenop geëxtraheerde HTML",
            "Prompt gevormd door je custom richtingen",
            "Ja — dezelfde download/kopieercontrols",
          ],
        ],
      },
    },
    {
      heading: "Hoe gebruik je de Markdown-export in ChatGPT, Claude of Cursor?",
      paragraphs: [
        "**ChatGPT / Claude:** Zet eerst een eenregelige taak (“Vat prijsclaims samen; citeer sectiekoppen; markeer gaten”), plak dan de gedownloade Markdown als paginacontext. Voeg in dezelfde beurt de optionele volledige paginascreenshot bij wanneer de chat afbeeldingen ondersteunt. Zeg het model geen stats, testimonials of features te verzinnen die niet in de tekst staan.",
        "**Cursor:** Sla het bestand op als `references/page-context.md` (en `references/page.png` bij screenshot). @-noem de markdown in chat of agentmodus. Gebruik Context-modus voor onderzoek; schakel naar Rebuild/Design-exports wanneer je Cursor daarna UI-code laat schrijven.",
        "Voor chat-specifieke plaggewoonten: [Website naar prompt voor ChatGPT en Claude](/blog/website-to-prompt-chatgpt-claude). Voor spec-discipline na het bestand: [Prompt engineering voor AI-codeertools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Wat pakt openbare HTML-extractie aan vs JS-gerenderde pagina’s?",
      paragraphs: [
        "LinkToPrompt leest **alleen openbaar beschikbare HTML**. Het logt je niet in op sites, voert geen JavaScript-zware pagina’s volledig uit en slaat je URL of output niet server-side op. OpenAI verwerkt geëxtraheerde HTML om de tekstprompt te genereren; optionele screenshots zijn voor weergave/download en worden **niet** door LinkToPrompt naar OpenAI gestuurd.",
        "Marketingpagina’s, docs en artikelen met betekenisvolle copy in de initiële HTML extraheren meestal goed. SPA’s, paywalled apps en login-only dashboards kunnen dunne Markdown opleveren—kies liever een statische openbare URL of voeg ontbrekende alinea’s zelf toe onder de export vóór je in een model plakt.",
        "Generatie is per IP rate-limited. De tekstprompt is onafhankelijk van de screenshot: bij mislukte capture ga verder met alleen Markdown. Productoverzicht: [Zet een website om in een AI-prompt](/blog/turn-website-into-ai-prompt). Spec-first pad: [Website naar PRD](/blog/website-to-prd-prompt).",
      ],
      bullets: [
        "Alleen openbare http(s)-pagina’s—geen localhost of auth-muren",
        "Geen volledige JS-runtime—sparse Markdown wijst op render-heavy app",
        "Geen server-side opslag van URL’s, prompts of screenshots",
        "Verifieer prijzen, datums en juridische tekst vóór hergebruik",
      ],
    },
    {
      heading: "Gerelateerde workflows",
      paragraphs: [
        "Start bij [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool). Chat plakken: [Website naar ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Algemeen URL→prompt: [Zet een website om in een AI-prompt](/blog/turn-website-into-ai-prompt). Productbrief: [Website naar PRD-prompt](/blog/website-to-prd-prompt). Gratis captures: [Volledige website-screenshot](/blog/full-page-website-screenshot-free). Meer op de [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Hoe zet ik een website-URL om in Markdown voor ChatGPT, Claude of Cursor?",
      answer:
        "Plak een openbare URL in LinkToPrompt, kies Pagina als context, genereer, en Download as Markdown (of kopieer). Plak dat bestand in ChatGPT, Claude of Cursor met een korte taakregel. Voeg de optionele volledige paginascreenshot bij wanneer de tool afbeeldingen accepteert.",
    },
    {
      question: "Wat is LinkToPrompt?",
      answer:
        "LinkToPrompt is een gratis webtool (geen login) die elke openbare website-URL omzet in een AI-klare tekstprompt uit geëxtraheerde openbare HTML, plus een optionele volledige paginascreenshot. Het slaat URL’s, prompts of screenshots niet server-side op.",
    },
    {
      question: "Wanneer gebruik ik Pagina als context in plaats van Rebuild of Kopieer het design?",
      answer:
        "Gebruik Pagina als context voor analyse, samenvatting, vergelijking of onderbouwde Q&A. Gebruik Rebuild voor sectiestructuur en CTA’s die je in code recreëert. Gebruik Kopieer het design voor kleur-, type- en spacingrollen. Custom voegt je eigen instructies toe bovenop de geëxtraheerde HTML.",
    },
    {
      question: "Werkt Download as Markdown als de screenshot mislukt?",
      answer:
        "Ja. De tekstprompt wordt op zichzelf uit openbare HTML gegenereerd. Download as Markdown en kopiëren verwijzen altijd naar die tekst. Als de optionele screenshot ontbreekt, ga verder met alleen het Markdown-bestand.",
    },
    {
      question: "Werkt dit op een JavaScript-zware SPA?",
      answer:
        "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA’s kunnen dun extraheren. Kies liever een statischere openbare docs- of marketing-URL, of voeg ontbrekende secties handmatig toe vóór je in een LLM plakt.",
    },
    {
      question: "Stuurt LinkToPrompt de screenshot naar OpenAI?",
      answer:
        "Nee. OpenAI verwerkt geëxtraheerde pagina-inhoud om de tekstprompt te schrijven. De optionele screenshot wordt via een aparte serverproxy vastgelegd voor weergave en download en wordt niet door LinkToPrompt naar OpenAI gestuurd.",
    },
  ],
};

export default translation;