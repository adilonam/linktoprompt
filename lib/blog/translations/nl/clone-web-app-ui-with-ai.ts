import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Kopieer elke gebruikersinterface met AI vanaf een website-URL",
  "description": "Kopieer elke gebruikersinterface van een openbare URL naar een kloonprompt van een webapp voor Cursor, v0, Lovable of Bolt, plus een optionele schermgrootte van een volledige pagina. Gratis, geen login.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR: wat is een web app kloon / website klonen prompt?",
      "paragraphs": [
        "TL;DR — Een **web app kloon** met AI (of een **website klonen prompt**) begint met het omzetten van een openbare URL in een bevroren herbouw-briefing—plus een optionele **screenshot van de volledige pagina**—en dit vervolgens te plakken in Cursor, GitHub Copilot, v0, Lovable, of Bolt. Gebruik [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool) in de **Herbouw**-modus. Een vage “laat het eruitzien als deze app” mislukt omdat modellen generieke kaarten verzinnen; een **URL naar prompt** bevriest in plaats daarvan structuur, hiërarchie en labels. Als de vastlegging mislukt, werkt de **tekstprompt nog steeds**.",
        "Bewerk de stack, niet-doelen en labels voordat je plakt. Download de optionele screenshot en voeg beide toe wanneer de bouwer afbeeldingen accepteert. Merkoversicht: [Wat is LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Verkiest u statische HTML & CSS? Zie [URL naar HTML & CSS prompt](/blog/url-to-html-css-prompt). Alleen tokens nodig? Zie [Kopieer websitekleuren & ontwerptokens met AI](/blog/copy-website-design-system-ai). Sectie-specifieke uitsneden: [Kopieer een UI-sectie van elke website met AI](/blog/copy-ui-section-from-website-ai). Landingsconversiekaart: [Landingspagina prompt van een URL](/blog/landing-page-prompt-from-url)."
      ],
      "bullets": [
        "Plak één openbare URL → Herbouw prompt + optionele screenshot van de volledige pagina",
        "Bewerk labels, niet-doelen en stack voordat je plakt in een AI-tool",
        "Match eerst de hiërarchie; poets kleuren en schaduwen daarna op",
        "Vervang branding van derden vóór elke openbare implementatie"
      ]
    },
    {
      "heading": "Hoe bereid je de referentie voor voordat je de prompt gebruikt?",
      "paragraphs": [
        "Kies eerst één **enkel scherm**: dashboard home, instellingenpaneel, of onboarding-stap—niet een heel product. LinkToPrompt leest openbare HTML en voert JS-zware shells niet volledig uit, dus kies een URL waar kritieke tekst en structuur in het initiële document verschijnen.",
        "Bewerk na generatie de prompt: verwijder dubbele navigatie-items, corrigeer productnamen en markeer optionele regio's. Voeg viewport-notities en stack toe (“React + Tailwind”, “plain HTML/CSS”, of uw framework). Vermeld **niet-doelen** expliciet: geen authenticatie, geen live API, gebruik mock-data.",
        "Voor visuele getrouwheid zonder volledige herbouw-diepte, plakt u een kort tokenblok van [Kopieer het ontwerpsysteem van een website met AI](/blog/copy-website-design-system-ai)."
      ],
      "bullets": [
        "Eén scherm per prompt-iteratie",
        "Mock data fixtures benoemd in de prompt",
        "Expliciete niet-doelen (authenticatie, facturering, beheer)",
        "Bewerkte markdown, geen ruwe tool-output"
      ]
    },
    {
      "heading": "Hoe verandert de website klonen prompt per AI-tool?",
      "paragraphs": [
        "**Cursor:** Definieer bestandsgrenzen (`components/sidebar.tsx`, `app/(dashboard)/page.tsx`, `lib/mock-data.ts`). Plak het LinkToPrompt herbouwblok als `reference spec`. Match hiërarchie vóór het polijsten. Volledigere checklist: [Kloon een website met Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Trim tot hero, feature grid en één widget; plaats ontwerptokens bovenaan; voeg de screenshot toe. Specifiek pad: [Kloon een website met v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Voer producttaal in—gebruikersverhalen, velden en “Scherm: Instellingen” regio's uit de HTML. Beperk databases nauwkeurig. Naast elkaar: [Website naar Lovable, Bolt of v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini:** Zelfde bevroren markdown + screenshot patroon; zie de tool-specifieke gidsen onder Gerelateerde workflows."
      ]
    },
    {
      "heading": "Hoe breng je HTML-regio's in kaart met componenten?",
      "paragraphs": [
        "Lees de herbouw-output als een **regiolijst**: header, hoofdlandmarks, aside, herhaalde kaarten, formulierclusters. Benoem componenten naar functie (`PricingCard`), niet naar DOM-diepte. Koppel elke knop aan een intentie: verzenden, navigeren, modal openen.",
        "Vermeld data-afhankelijkheden per regio: “Feature grid items zijn `{ title, description, iconName }[]` van mock-data.” Specificeer welke strings woordelijk moeten overeenkomen met de referentie voor QA."
      ],
      "bullets": [
        "Eén component per visuele band op de referentie",
        "Props-interface in de eerste prompt voor data-gestuurde secties",
        "Gedragsnotities voor elementen die niet zichtbaar zijn in statische HTML",
        "Lijst met stringgetrouwheid voor QA-kritische labels"
      ]
    },
    {
      "heading": "Wat moet je controleren voordat je de kloon als voltooid beschouwt?",
      "paragraphs": [
        "Vergelijk de **informatiearchitectuur**: hetzelfde aantal primaire navigatie-items, sectievolgorde en kopniveaus. Let op verzonnen **bedrijfslogica**—prijsniveaus, nepstatistieken, compliance-badges—en verwijder deze, tenzij u opzettelijk fictieve disclaimers hebt toegevoegd.",
        "Scherp stopcondities aan met [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools). Gratis vastleggingen: [Gratis website thumbnail & homepage screenshot](/blog/full-page-website-screenshot-free). App Router overdracht: [HTML naar Next.js conversie prompt](/blog/url-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Welke gerelateerde workflows passen bij een web app kloon?",
      "paragraphs": [
        "Statisch pad: [URL naar HTML & CSS prompt](/blog/url-to-html-css-prompt). Tokens: [Kopieer website ontwerpsysteem](/blog/copy-website-design-system-ai). Sjabloon: [Web app kloon prompt sjabloon](/blog/web-app-clone-prompt-template). Eerst reverse-engineeren: [Reverse-engineer een website met AI](/blog/reverse-engineer-website-with-ai).",
        "Toolpaden: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini), [Lovable naar Next.js](/blog/lovable-to-nextjs-prompt). Meer op de [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat betekent “web app kloon” of “website klonen prompt” hier?",
      "answer": "Het betekent het omzetten van een openbare URL in een herbouw-prompt plus optionele screenshot van de volledige pagina, en die bevroren briefing vervolgens te plakken in Cursor, Copilot, v0, Lovable, of Bolt—niet het model vragen om de live site zonder hulp te doorzoeken."
    },
    {
      "question": "Hoe kopieer ik elke UI met AI en een screenshot van de volledige pagina?",
      "answer": "Plak de openbare URL in LinkToPrompt in de Herbouw-modus, download de optionele screenshot van de volledige pagina wanneer deze verschijnt, bewerk de stack en niet-doelen in de markdown, en plak beide vervolgens in uw AI-coderingstool. Als de vastlegging mislukt, ga dan verder met de tekstprompt."
    },
    {
      "question": "Kan ik elke UI van een openbare web app kopiëren met AI?",
      "answer": "U kunt een gestructureerde herbouw-prompt genereren vanuit een openbare URL en deze gebruiken als specificatiehulpmiddel. LinkToPrompt leest alleen openbare HTML; onderscheidende branding, logo's en beschermde activa vereisen nog steeds uw eigen vervangingen, tenzij u rechten hebt."
    },
    {
      "question": "Is het legaal om de UI van een andere site te klonen?",
      "answer": "Openbare HTML helpt u de lay-out te beschrijven voor leren en prototypen. Auteursrecht, handelsmerk en handelsstijl zijn nog steeds van toepassing op onderscheidende ontwerpen. Gebruik klonen privé voor oefening of met originele branding, tenzij u toestemming hebt."
    },
    {
      "question": "Waarom wordt mijn JS-zware app slecht geëxtraheerd?",
      "answer": "LinkToPrompt draait niet de volledige JavaScript-omgeving van de browser. Gebruik een statische marketing-URL, documentatiepagina, of voeg handmatig tekst toe voor ontbrekende regio's."
    },
    {
      "question": "Moet ik de Herbouw- of Ontwerp-modus gebruiken voor een web app kloon?",
      "answer": "Herbouw voor componentstructuur en schermregio's; Ontwerp voor tokens en visuele hiërarchie. Veel teams gebruiken beide en voegen de secties samen tot één masterprompt."
    },
    {
      "question": "Kan ik klonen naar gewone HTML en CSS in plaats van React?",
      "answer": "Ja. Gebruik dezelfde LinkToPrompt export met een statische HTML & CSS stack header. Zie de URL naar HTML & CSS prompt gids voor kopiëren-plakken sjablonen."
    },
    {
      "question": "Geeft LinkToPrompt zowel een prompt als een screenshot?",
      "answer": "Ja. Elke run produceert een AI-klare tekstprompt van openbare HTML. Een screenshot van de volledige pagina is optioneel en wordt naast de prompt getoond wanneer de vastlegging slaagt. Als de screenshot mislukt, werkt de tekstprompt nog steeds."
    }
  ]
};

export default translation;
