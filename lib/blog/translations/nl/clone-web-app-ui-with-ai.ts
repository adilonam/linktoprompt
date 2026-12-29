import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Web App Clone Prompt: Kopieer Elke UI Met AI",
  "description": "Web app clone / website cloning prompt: verander een publieke URL in een rebuild brief plus optionele screenshot voor Cursor, v0, Lovable, of Bolt. Gratis.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR: wat is een web app clone / website cloning prompt?",
      "paragraphs": [
        "**TL;DR —** Een **web app clone** met AI (of een **website cloning prompt**) begint met het omzetten van een publieke URL in een bevroren rebuild brief—plus een optionele **full-page screenshot**—en plakt dat vervolgens in Cursor, GitHub Copilot, v0, Lovable, of Bolt. Gebruik [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool) in **Rebuild** modus. Een vage “maak het eruit als deze app” mislukt omdat modellen generieke kaarten verzinnen; een **URL naar prompt** bevriest in plaats daarvan structuur, hiërarchie en labels. Als het vastleggen mislukt, werkt de **tekstprompt nog steeds**.",
        "Bewerk stack, non-goals en labels voordat je plakt. Download de optionele screenshot en voeg beide toe wanneer de builder afbeeldingen accepteert. Merkenoverzicht: [Wat is LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Heb je liever statische HTML & CSS? Zie [URL naar HTML & CSS prompt](/blog/url-to-html-css-prompt). Alleen tokens nodig? Zie [Kopieer website kleuren & design tokens met AI](/blog/copy-website-design-system-ai). Sectie-afgebakende uitsluitingen: [Kopieer een UI-sectie van elke website met AI](/blog/copy-ui-section-from-website-ai). Landingsconversiekaart: [Landing page prompt van een URL](/blog/landing-page-prompt-from-url)."
      ],
      "bullets": [
        "Plak één publieke URL → Rebuild prompt + optionele full-page screenshot",
        "Bewerk labels, non-goals en stack voordat je plakt in een AI-tool",
        "Match eerst hiërarchie; polijst daarna kleuren en schaduwen",
        "Vervang branding van derden vóór elke publieke uitrol"
      ]
    },
    {
      "heading": "Hoe bereid je de referentie voor voordat je prompt?",
      "paragraphs": [
        "Kies eerst een **enkel scherm**: dashboard home, instellingenpaneel, of onboarding stap—niet een heel product. LinkToPrompt leest publieke HTML en voert geen volledig JS-zware shells uit, dus kies een URL waar kritieke tekst en structuur in het initiële document zichtbaar zijn.",
        "Bewerk na generatie de prompt: verwijder dubbele navigatie-items, corrigeer productnamen en markeer optionele regio’s. Voeg viewport-notities en stack toe (“React + Tailwind”, “plain HTML/CSS”, of jouw framework). Noem **non-goals** expliciet: geen authenticatie, geen live API, gebruik mock data.",
        "Voor visuele getrouwheid zonder volledige rebuild diepte, plak een korte tokenblok van [Kopieer een website’s design system met AI](/blog/copy-website-design-system-ai)."
      ],
      "bullets": [
        "Één scherm per prompt-iteratie",
        "Mock data fixtures genoemd in de prompt",
        "Expliciete non-goals (authenticatie, facturatie, admin)",
        "Bewerkte markdown, geen ruwe tool output"
      ]
    },
    {
      "heading": "Hoe verandert de website cloning prompt per AI-tool?",
      "paragraphs": [
        "**Cursor:** Definieer bestandsgrenzen (`components/sidebar.tsx`, `app/(dashboard)/page.tsx`, `lib/mock-data.ts`). Plak het LinkToPrompt rebuild blok als `reference spec`. Match eerst hiërarchie, daarna polijst. Volledige checklist: [Clone een website met Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Beperk tot hero, feature grid en één widget; zet design tokens bovenaan; voeg de screenshot toe. Toegewijde route: [Clone een website met v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Voer producttaal in—gebruikersverhalen, velden en “Screen: Settings” regio’s uit de HTML. Scope databases nauwkeurig. Side-by-side: [Website naar Lovable, Bolt of v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini:** Zelfde bevroren markdown + screenshot patroon; zie de toolspecifieke handleidingen onder Gerelateerde workflows."
      ]
    },
    {
      "heading": "Hoe map je HTML-regio’s naar componenten?",
      "paragraphs": [
        "Lees de rebuild output als een **regiolijst**: header, hoofdlandmarks, aside, herhaalde kaarten, formulierclusters. Noem componenten naar functie (`PricingCard`), niet naar DOM-diepte. Koppel elke knop aan een intentie: verzenden, navigeren, modal openen.",
        "Geef datadependenties per regio aan: “Feature grid items zijn `{ title, description, iconName }[]` uit mock data.” Specificeer welke strings exact moeten overeenkomen met de referentie voor QA."
      ],
      "bullets": [
        "Één component per visuele band op de referentie",
        "Props interface in de eerste prompt voor data-gedreven secties",
        "Gedragsnotities voor elementen die niet zichtbaar zijn in statische HTML",
        "String getrouwheidslijst voor QA-kritische labels"
      ]
    },
    {
      "heading": "Wat moet je controleren voordat je de clone als klaar beschouwt?",
      "paragraphs": [
        "Vergelijk **informatiearchitectuur**: hetzelfde aantal primaire navigatie-items, sectievolgorde en kopniveaus. Let op verzonnen **business logic**—prijsniveaus, nepstatistieken, compliance badges—en verwijder deze tenzij je opzettelijk fictieve disclaimers hebt toegevoegd.",
        "Verscherp stopcondities met [Prompt engineering voor AI coding tools](/blog/prompt-engineering-ai-coding-tools). Gratis captures: [Gratis website thumbnail & homepage screenshot](/blog/full-page-website-screenshot-free). App Router overdracht: [HTML naar Next.js conversie prompt](/blog/url-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Welke gerelateerde workflows passen bij een web app clone?",
      "paragraphs": [
        "Statische route: [URL naar HTML & CSS prompt](/blog/url-to-html-css-prompt). Tokens: [Kopieer website design system](/blog/copy-website-design-system-ai). Template: [Web app clone prompt template](/blog/web-app-clone-prompt-template). Reverse engineer eerst: [Reverse engineer een website met AI](/blog/reverse-engineer-website-with-ai).",
        "Tool routes: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini), [Lovable naar Next.js](/blog/lovable-to-nextjs-prompt). Meer op de [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat betekent “web app clone” of “website cloning prompt” hier?",
      "answer": "Het betekent het omzetten van een publieke URL in een rebuild prompt plus optionele full-page screenshot, en die bevroren brief plakken in Cursor, Copilot, v0, Lovable, of Bolt—niet het model vragen om zelfstandig de live site te browsen."
    },
    {
      "question": "Hoe kopieer ik elke UI met AI en een full-page screenshot?",
      "answer": "Plak de publieke URL in LinkToPrompt in Rebuild modus, download de optionele full-page screenshot wanneer die verschijnt, bewerk stack en non-goals in de markdown, en plak beide vervolgens in je AI coding tool. Als het vastleggen mislukt, ga dan door met de tekstprompt."
    },
    {
      "question": "Kan ik elke UI van een publieke web app kopiëren met AI?",
      "answer": "Je kunt een gestructureerde rebuild prompt genereren van een publieke URL en die gebruiken als specificatiehulp. LinkToPrompt leest alleen publieke HTML; onderscheidende branding, logo’s en beschermde assets vereisen nog steeds je eigen vervangingen tenzij je rechten hebt."
    },
    {
      "question": "Is het legaal om de UI van een andere site te klonen?",
      "answer": "Publieke HTML helpt je bij het beschrijven van layout voor leren en prototyping. Auteursrecht, handelsmerk en trade dress blijven van toepassing op onderscheidende ontwerpen. Gebruik clones privé voor oefening of met originele branding tenzij je toestemming hebt."
    },
    {
      "question": "Waarom wordt mijn JS-zware app slecht geëxtraheerd?",
      "answer": "LinkToPrompt voert de volledige browser JavaScript-omgeving niet uit. Gebruik een statische marketing-URL, documentatiepagina, of voeg handmatig tekst toe voor ontbrekende regio’s."
    },
    {
      "question": "Moet ik Rebuild of Design modus gebruiken voor een web app clone?",
      "answer": "Rebuild voor componentstructuur en schermregio’s; Design voor tokens en visuele hiërarchie. Veel teams gebruiken beide en combineren de secties in één master prompt."
    },
    {
      "question": "Kan ik klonen naar plain HTML en CSS in plaats van React?",
      "answer": "Ja. Gebruik dezelfde LinkToPrompt export met een statische HTML & CSS stack header. Zie de URL naar HTML & CSS prompt gids voor copy-paste templates."
    },
    {
      "question": "Geeft LinkToPrompt zowel een prompt als een screenshot?",
      "answer": "Ja. Elke run produceert een AI-klaar tekstprompt uit publieke HTML. Een full-page screenshot is optioneel en wordt naast de prompt getoond wanneer het vastleggen lukt. Als de screenshot mislukt, werkt de tekstprompt nog steeds."
    }
  ]
};

export default translation;
