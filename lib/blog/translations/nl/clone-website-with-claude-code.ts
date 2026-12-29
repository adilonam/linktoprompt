import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Een website klonen met Claude Code (+ screenshot)",
  "description": "Hoe je een website kloont met Claude Code: plak een openbare URL voor een AI-prompt + optionele full-page screenshot, sla beide op in de repo en herbouw één scherm.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR: een website klonen met Claude Code (URL → prompt + screenshot)",
      "paragraphs": [
        "**TL;DR —** Om **een website te klonen met Claude Code**, plak je een **openbare http(s)-URL** in [LinkToPrompt](https://www.linktoprompt.com/) / [de homepage-tool](/#tool), kies je **Rebuild** (of **Design**), stel je het doel **Claude** of **Generic** in en genereer je een AI-klare tekstprompt plus een **optionele full-page screenshot**. Sla beide op in de repo, brief Claude Code met bestandspaden en niet-doelen en herbouw daarna één scherm voor je eigen product. Claude Code vragen om “deze website te klonen” vanaf een kale URL loopt vaak vast: de agent haalt de live pagina misschien niet op zoals je verwacht of verzint layout en copy. Is de afbeelding niet beschikbaar, **werkt de tekstprompt nog steeds**. Screenshots worden **niet** door LinkToPrompt naar OpenAI gestuurd.",
        "Een duidelijker pad is **URL → gestructureerde prompt (+ optionele full-page screenshot) → Claude Code**, zodat het model bevroren labels, sectievolgorde en visuele signalen krijgt voordat het je repo bewerkt. Merkoverzicht: [Wat is LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Deze gids is voor **Claude Code**. Voor Cursor bestand @-vermeldingen, zie [Een website klonen met Cursor](/blog/clone-website-with-cursor). Voor GitHub Copilot agentmodus, zie [Een website klonen met GitHub Copilot](/blog/clone-website-with-github-copilot). Voor Windsurf Cascade of Replit Agent, zie [Website klonen met Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Voor een React + Tailwind stack-brief, zie [Website-URL naar React- en Tailwind-code](/blog/url-to-tailwind-react-prompt). Voor een herbruikbaar skelet, zie [Web-app-cloneprompt: kopieer-plak sjabloon](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Auteursrecht en scope: layout herbouwen, geen merkassets",
      "paragraphs": [
        "Behandel de referentie als **inspiratie voor structuur**—sectievolgorde, hiërarchie en interactiepatronen—voor je eigen product. Lever geen logo’s, merken, propriëtaire illustraties of letterlijke marketingclaims van een ander bedrijf alsof ze van jou zijn.",
        "In de praktijk: vervang merknamen en product-CTA-copy door de jouwe; houd third-party assets uit productie; gebruik mockdata in plaats van privé of geauthenticeerde content te scrapen. LinkToPrompt leest alleen **openbare HTML** en verleent geen rechten om de referentiesite te hergebruiken.",
        "Als je layoutsystemen leert, herbouw dan één scherm tegelijk en documenteer wat je wijzigde. Die gewoonte houdt agents ook uit de “pixelperfecte kloon”-modus wanneer je alleen een startcompositie nodig had."
      ],
      "bullets": [
        "Layout en informatiearchitectuur herbouwen voor je project",
        "Je branding, copy en beelden invoeren vóór release",
        "Paywall-, alleen-login- of niet-openbare pagina’s overslaan",
        "Eén openbare URL per eerste agentpass"
      ]
    },
    {
      "heading": "Stap voor stap: URL naar prompt + screenshot voor Claude Code",
      "paragraphs": [
        "**1. Kies één openbaar scherm.** Marketingpagina, docspagina of simpele landing-URL waar koppen en CTA’s in de initiële HTML staan. Zwaar client-rendered shells extraheren mogelijk dun omdat LinkToPrompt pagina-JavaScript niet volledig uitvoert.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool). Modus: **Rebuild this web app** voor regio’s en CTA’s, of **Copy the design** voor kleuren en typografie. Doel: **Claude** of **Generic**. Houd optionele screenshot aan als je in Claude Code een afbeelding wilt bijvoegen.",
        "**3. Bewerk de markdown.** Corrigeer productnamen, knip lawaaierige footer/juridische regels, voeg stackbeperkingen toe (“Next.js App Router, TypeScript, Tailwind”) en lijst **niet-doelen** (geen auth, alleen mockdata). Sla op als `references/page-spec.md` in je repo.",
        "**4. Sla de screenshot op wanneer die verschijnt.** Download de full-page afbeelding (bijv. `references/page.png`). Mislukt de capture, ga door met de tekstprompt en noteer visuele onbekenden zelf—promptgeneratie hangt niet af van de screenshot.",
        "**5. Brief Claude Code.** Voeg de markdown bij of plak (en de afbeelding wanneer de tool afbeeldingen accepteert). Vraag om een kort plan dat regio’s aan bestanden koppelt en implementeer. Eerst structuur, daarna polish."
      ],
      "bullets": [
        "Bewerkte markdown in git wint van eenmalig chat-plakken",
        "Expliciete niet-doelen stoppen verrassende backends",
        "Acceptatiechecks gekoppeld aan strings in de prompt",
        "Screenshot optioneel; tekst is de kernlevering"
      ]
    },
    {
      "heading": "Kopieer-plak promptsjabloon voor Claude Code",
      "paragraphs": [
        "Plak dit blok na je opgeschoonde LinkToPrompt-export (of voeg de export samen onder de kop “Reference spec”). Pas paden en stack aan je repo aan.",
        "**Doel** — Het ene referentiescherm herbouwen als statische demo met mockdata voor mijn product. Sectievolgorde en primaire CTA-labels uit de referentiespec matchen. Geen prijzen, testimonials, ratings, metrics of awards verzinnen.",
        "**Referentiespec** — Plak hier de LinkToPrompt Rebuild- (en optionele Design token-)markdown. Behandel als normatief voor labels en hiërarchie.",
        "**Visuele referentie** — Als `references/page.png` is bijgevoegd, gebruik alleen voor spacing, uitlijning en visueel gewicht. Geef tekststrings uit de markdown de voorkeur wanneer ze afwijken van OCR-gokken.",
        "**Bestanden om te maken of bij te werken** — Noem concrete paden (voorbeeld: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`). Liever kleine componenten per visuele band.",
        "**Stack** — Noem framework, taal, styling en package manager. Voorbeeld: Next.js App Router, TypeScript, Tailwind CSS, pnpm.",
        "**Niet-doelen** — Geen authenticatie, geen live API’s, geen betalingen, geen third-party logo’s of gedeponeerde woordmerken in de UI kopiëren.",
        "**Proces** — (1) Componenten en props schetsen, (2) structuur en copy implementeren, (3) spacing afstemmen op screenshot indien aanwezig, (4) stoppen en mismatches tegen de acceptatielijst samenvatten.",
        "**Acceptatiechecklist** — Primaire nav-labels matchen de spec; hero H1 en primaire CTA matchen de spec; sectietelling en -volgorde matchen; geen verzonnen stats of testimonials; alleen eigen branding.",
        "Voor een langer skelet met token- en interactiekoppen, gebruik [Web-app-cloneprompt: kopieer-plak sjabloon](/blog/web-app-clone-prompt-template). Voor engineering stopvoorwaarden, zie [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools). Voor een Tailwind-first stackregel, zie [URL naar React- en Tailwind-prompt](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Claude Code: hoe je de agent brief",
      "paragraphs": [
        "Open je project in Claude Code. Zet liever `references/page-spec.md` (en `references/page.png` indien beschikbaar) in de repo zodat je de agent stabiele paden kunt geven in plaats van elke beurt opnieuw plakken.",
        "Begin met een alleen-plan bericht: “Read `references/page-spec.md`. Propose files and component boundaries. Do not write code yet.” Bevestig het plan en vraag daarna implementatie. Follow-ups moeten chirurgisch zijn—“match the H1 string in the spec,” “tighten the hero gap to match the screenshot”—niet “redo the whole page.”",
        "Ondersteunt je Claude Code-setup afbeeldingen, voeg dan de full-page screenshot toe in dezelfde beurt als het eerste implementatieverzoek. Zeg dat markdown wint voor copy; afbeelding wint voor spacing en gewicht.",
        "LinkToPrompt-doel **Claude** vormt framing naar chatvriendelijke instructies; je kunt de export nog bewerken. Doel **Generic** voor neutrale wording. Hoe dan ook tellen je stack- en niet-doelenregels in het sjabloon meer dan het presetlabel.",
        "Builder-preview later naar App Router verplaatsen? Zie [Lovable.dev naar Next.js: AI-promptworkflow](/blog/lovable-to-nextjs-prompt). Liever Copilot agentmodus in VS Code of GitHub? Zie [Een website klonen met GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    },
    {
      "heading": "Reviewchecklist voordat je de rebuild klaar noemt",
      "paragraphs": [
        "Vergelijk eerst **informatiearchitectuur**: dezelfde primaire nav-labels, dezelfde sectievolgorde, dezelfde kopniveaus als in de opgeschoonde prompt. Controleer daarna visuele hiërarchie tegen de screenshot op een desktopbreedte die je in de brief noemde.",
        "Verwijder verzonnen businesscopy—valse stats, awards of testimonials. Openbare HTML is je toegestane bron voor referentiestrings tenzij je ze vervangt door je eigen productstem.",
        "Bevestig dat je geen third-party merkassets uitrolt. Wissel logo’s en gedeponeerde namen vóór elke publieke deploy.",
        "Eerlijke productlimieten: LinkToPrompt leest alleen openbare HTML; voert JavaScript-zware pagina’s niet volledig uit; slaat geen URL’s, prompts of screenshots server-side op; OpenAI verwerkt geëxtraheerde content voor de tekstprompt; screenshots worden niet door LinkToPrompt naar OpenAI gestuurd. Waarom tekst en screenshot goed samengaan: [Screenshot naar prompt voor website-rebuilds](/blog/screenshot-to-prompt-website-rebuild). Meer workflows op het [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kan Claude Code gewoon de live URL openen?",
      "answer": "Je kunt een URL in de chat plakken, maar agents hebben nog steeds een betrouwbare paginabeschrijving nodig. LinkToPrompt maakt van een openbare URL een bewerkbaar markdown-brief (en optionele screenshot) dat je in git kunt versioneren en tussen sessies hergebruikt."
    },
    {
      "question": "Moet de screenshot lukken?",
      "answer": "Nee. LinkToPrompt genereert de tekstprompt ook wanneer de screenshot niet beschikbaar is. Voeg de afbeelding bij als je die hebt; anders ga door met tekst en noteer visuele gaten zelf."
    },
    {
      "question": "Welke LinkToPrompt-modus gebruik ik met Claude Code?",
      "answer": "Rebuild voor structuur en CTA’s; Design voor tokens en visuele hiërarchie. Veel teams draaien beide en voegen de secties samen in één referentiebestand voordat ze Claude Code briefen."
    },
    {
      "question": "Werkt dit op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA’s kunnen dun extraheren. Geef de voorkeur aan een statischere marketing- of docs-URL, of voeg ontbrekende regio’s handmatig toe voordat je de agent brief."
    },
    {
      "question": "Is het oké om het branding van een andere site te kopiëren?",
      "answer": "Nee. Gebruik de workflow om layout en structuur te herbouwen voor je eigen project of om te leren. Vervang logo’s, merken en onderscheidende merkassets door de jouwe tenzij je toestemming hebt."
    },
    {
      "question": "Hoe kloon ik een website met Claude Code?",
      "answer": "Plak een openbare URL in LinkToPrompt, genereer een Rebuild- (of Design-)prompt plus optionele full-page screenshot, sla beide op in je repo en brief Claude Code met stack, bestandspaden, niet-doelen en acceptatiechecks. Herbouw layout voor je eigen product—rol geen third-party branding uit."
    }
  ]
};

export default translation;