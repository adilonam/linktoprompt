import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Lovable.dev naar Next.js-conversieprompt",
  "description": "Lovable.dev-naar-Next.js-conversieprompt vanaf een openbare preview-URL: AI-klare Markdown + optionele volledige paginascreenshot, daarna App Router-scaffold in Cursor.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Kort antwoord: Lovable.dev naar Next.js-conversieprompt vanaf een openbare URL",
      "paragraphs": [
        "**Kort antwoord:** Een **Lovable.dev naar Next.js-conversieprompt** (zelfde idee voor een **Lovable naar Next.js-conversieprompt**, of Bolt/v0) begint met plakken van de **gepubliceerde openbare preview-URL** in [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)). Je krijgt AI-klare Markdown die de zichtbare pagina beschrijft, plus een **optionele full-page screenshot**. Plak die briefing in Cursor, Claude Code of een andere agent en vraag om een **Next.js App Router** + Tailwind-scaffold.",
        "Dit is geen exporter van Lovable/Bolt/v0-broncode. LinkToPrompt leest **openbare HTML**, bouwt een gestructureerde briefing en laat codegeneratie aan je agent over. Is de screenshot niet beschikbaar, dan **werkt de tekstprompt nog steeds**. Bolt-sibling: [Bolt.new naar Next.js](/blog/bolt-to-nextjs-prompt).",
        "De andere kant op—een concurrent- of marketing-URL in Lovable/Bolt/v0—staat in [Website naar Lovable-, Bolt- of v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). Voor Cursor-bestandsgewoonten: [Cursor-cloneprompt](/blog/clone-website-with-cursor). Liever Gemini-chat of AI Studio dan een IDE-agent? Zie [Website klonen met Gemini](/blog/clone-website-with-gemini). Spec-discipline na export: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools). Eerst je live site moderniseren? Zie [Je website herontwerpen met AI](/blog/redesign-website-with-ai-prompt). Herbruikbaar skelet: [Web-app-cloneprompt: kopieer-plak-sjabloon](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Wanneer deze workflow helpt",
      "paragraphs": [
        "Teams prototypen vaak in Lovable, Bolt of v0 en willen daarna een **eigen repo**: App Router-routes, gedeelde componenten, CI en deploy-controle op Vercel of elders. Exportknoppen en «code downloaden» verschillen per builder en plan; een bevroren **pagina-vormige prompt** helpt ook als je al gegenereerde bestanden hebt.",
        "Gebruik dit pad als je **de live preview wilt matchen**—sectievolgorde, labels, CTA’s en layouthints—in een nieuwe of bestaande Next.js-codebase. Sla over als je alleen een eenmalige demo in de builder nodig hebt."
      ],
      "bullets": [
        "Je hebt een openbare Lovable/Bolt/v0-preview-URL",
        "Je wilt Next.js App Router + Tailwind als doelstack",
        "Je bewerkt de prompt voordat je een agent bestanden laat schrijven",
        "Je accepteert dat backends, auth en verborgen JS-logica buiten scope zijn"
      ]
    },
    {
      "heading": "Stap voor stap: van gedeployde URL naar Next.js-scaffold",
      "paragraphs": [
        "**1. Publiceer of open de preview.** Gebruik een openbare http(s)-URL waar belangrijke copy zonder login verschijnt. Privé workspaces en localhost vallen buiten LinkToPrompt.",
        "**2. Genereer de prompt.** Open [/#tool](/#tool), plak de URL, kies **Deze web-app herbouwen**, zet doeltool op **Cursor** (of **generic**), houd optionele screenshot aan als je een afbeelding wilt bijvoegen. Genereer en scan de markdown op ontbrekende hero-copy, verkeerde nav-labels of luidruchtige footers.",
        "**3. Bewerk voor Next.js.** Vooraan een kort stackblok: «Next.js App Router, TypeScript, Tailwind CSS. Maak `app/page.tsx` en gerichte componenten onder `components/`. Alleen mockdata; geen auth; geen live API’s.» Functionele componentnamen (`Hero`, `PricingCard`) en expliciete niet-doelen.",
        "**4. Scaffold in je agent.** In Cursor of Claude Code een lege Next.js App Router-repo maken of openen. Schone prompt plakken (en screenshot bijvoegen als de tool afbeeldingen accepteert). Eerst een plan: routes, componenten, mockfixtures—dan implementatie.",
        "**5. Itereer met diffs.** Vergelijk nav-labels en CTA-werkwoorden met de prompt. Reageer met checklist-mismatches («Feature-grid is drie kaarten, niet vier») in plaats van «maak het meer zo». Eerst structuur; visuele polish daarna tegen de screenshot."
      ],
      "bullets": [
        "Eén scherm of landing per eerste pass",
        "Bewerkte markdown in-repo (bijv. `reference/lovable-preview.md`)",
        "Screenshot optioneel; tekstprompt verplicht",
        "Acceptatiecriteria vóór polish-passen"
      ]
    },
    {
      "heading": "Voorbeeldpromptstructuur (na LinkToPrompt)",
      "paragraphs": [
        "Na genereren en trimmen van de export: een briefing die je agent als één bestand kan @-noemen. Praktische vorm:"
      ],
      "bullets": [
        "Doel: Herbouw deze openbare preview als Next.js App Router + Tailwind; alleen mockdata",
        "Stack: TypeScript, app/-map, standaard server components, client alleen waar nodig",
        "Niet-doelen: auth, betalingen, echte API’s, CMS, pixel-perfecte animatie",
        "Referentie: plak LinkToPrompt-rebuild-secties (nav, hero, banden, CTA’s, footer)",
        "Tokens: primaire/secundaire kleuren en fontfamilies indien aanwezig; anders onbekenden noteren",
        "Acceptatie: sectievolgorde klopt; H1- en primaire CTA-strings kloppen; geen verzonnen statistieken"
      ]
    },
    {
      "heading": "Componenten en Tailwind gezond houden",
      "paragraphs": [
        "Vraag de agent **regio’s naar componenten te mappen** voordat één enorme `page.tsx` ontstaat. Header, hero, feature-grid, pricing, FAQ en footer verdienen elk een bestand. Gedeelde knoppen en kaarten horen in `components/ui` of vergelijkbaar.",
        "Kies **utility-Tailwind** dat spacing uit prompt en screenshot weerspiegelt boven een tweede designsystem. Voor zorgvuldiger tokens: Design-modus op dezelfde URL en alleen het kleur/type-blok plakken—zie [Kopieer het designsystem van een website met AI](/blog/copy-website-design-system-ai).",
        "Bij generieke kaartlayouts in de builder: noem props naar referentiestrings (`title`, `description`, `ctaLabel`) zodat Tailwind-classes aan echte content hangen, niet aan placeholder-Latin die je vergeet te vervangen."
      ]
    },
    {
      "heading": "Eerlijke grenzen",
      "paragraphs": [
        "LinkToPrompt beschrijft de **zichtbare openbare pagina**. Het **exporteert geen** Lovable/Bolt/v0-projectbron, server actions, databaseschema’s of propriëtaire builderconfig. Het **draait** zware JS-shells **niet volledig**; SPA’s kunnen dun extraheren—kies een marketing- of docs-URL, of vul ontbrekende regio’s handmatig aan.",
        "De optionele full-page screenshot is alleen visuele verankering. Screenshots worden door LinkToPrompt **niet** naar OpenAI gestuurd; OpenAI verwerkt geëxtraheerde HTML voor de tekstprompt. LinkToPrompt slaat URL’s, prompts of screenshots niet server-side op.",
        "Auteursrecht, merken en trade dress blijven gelden. Herbouw met je eigen productidentiteit tenzij je rechten hebt op de referentie-UI en -copy."
      ]
    },
    {
      "heading": "Gerelateerde workflows",
      "paragraphs": [
        "Start conversie via [de homepage-tool](/#tool). Builder-first plakstappen: [Lovable-, Bolt- & v0-prompt van elke website](/blog/website-to-lovable-bolt-v0-prompt). Multi-tool UI-klonen: [Web-app-cloneprompt: kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai).",
        "Agentpaden: [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Spec-discipline: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools). Structuurteardown: [Website reverse-engineeren met AI](/blog/reverse-engineer-website-with-ai). Blader door de [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat is een Lovable.dev naar Next.js-conversieprompt?",
      "answer": "Een AI-klare Markdown-briefing van een openbare Lovable- (of Bolt/v0-)previewpagina—gemaakt door de live URL in LinkToPrompt te plakken—plus optionele full-page screenshot. Je plakt die briefing in Cursor of een andere agent en vraagt om Next.js App Router + Tailwind-scaffold. Geen download van de private builderbron."
    },
    {
      "question": "Hoe krijg ik een Lovable naar Next.js-conversieprompt?",
      "answer": "Publiceer of open de openbare preview-URL, plak in LinkToPrompt met Rebuild-modus, download of kopieer de Markdown, zet een regel Next.js App Router + TypeScript + Tailwind ervoor, plak in Cursor (of Claude Code) en vraag eerst om een plan vóór bestanden."
    },
    {
      "question": "Kan LinkToPrompt mijn Lovable- of Bolt-broncode exporteren?",
      "answer": "Nee. Het haalt openbare HTML op en genereert een AI-klare tekstprompt (plus optionele full-page screenshot). Je coding-agent gebruikt die briefing voor Next.js-scaffold—hij krijgt niet de private projectbestanden van de builder."
    },
    {
      "question": "Moet de screenshot lukken om naar Next.js te converteren?",
      "answer": "Nee. De tekstprompt wordt op zichzelf gegenereerd. Voeg de full-page screenshot bij indien beschikbaar voor spacing en visueel gewicht; als capture faalt, ga door met de markdown en noteer visuele gaten zelf."
    },
    {
      "question": "Welke LinkToPrompt-modus moet ik gebruiken?",
      "answer": "Rebuild voor sectiestructuur, CTA’s en componentregio’s gericht op Next.js. Design wanneer je vooral kleuren, type en spacing nodig hebt. Veel conversies doen eerst Rebuild, daarna een kort Design-excerpt voor tokens."
    },
    {
      "question": "Recreëert dit auth, databases of API-routes uit Lovable?",
      "answer": "Nee. De prompt beschrijft wat op de openbare pagina zichtbaar is. Noem niet-doelen (geen auth, alleen mockdata) zodat de agent geen half backend uitvindt. Koppel echte data in een latere pass."
    },
    {
      "question": "Werkt dit ook voor Bolt.new- en v0-previews?",
      "answer": "Ja. Elke openbare preview-URL plak je op dezelfde manier. Zet Next.js App Router als doelstack in de bewerkte prompt, ongeacht welke builder de preview host."
    }
  ]
};

export default translation;
