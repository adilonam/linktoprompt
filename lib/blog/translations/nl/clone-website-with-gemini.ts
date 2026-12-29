import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website klonen met Gemini / AI Studio (+ screenshot)",
  "description": "Plak elke openbare URL voor een Gemini- & Google AI Studio-herbouwprompt plus optionele full-page screenshot—gratis, zonder login. Tekst werkt nog steeds als de capture faalt.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: openbare URL → Gemini / AI Studio prompt + optionele screenshot",
      "paragraphs": [
        "**Kort antwoord:** Plak elke openbare website-URL in [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)), kopieer de AI-klare tekstprompt en optionele full-page screenshot, en bouw vervolgens één scherm opnieuw in de **Gemini** app, **Google AI Studio** of **Gemini CLI**. Gratis, zonder login. Een kale “clone deze site” boodschap laat het model raden; een bevroren briefing houdt labels en layout gegrond. Als de screenshot faalt, werkt de **tekstprompt nog steeds**.",
        "**LinkToPrompt** is een gratis webtool die een openbare URL omzet in een AI-klare tekstprompt uit geëxtraheerde openbare HTML (via OpenAI), met een optionele full-page screenshot voor weergave/download. Het slaat geen URL’s, prompts of screenshots op serverzijde op, en voert geen JavaScript-zware SPA’s volledig uit. Screenshots worden **niet** door LinkToPrompt naar OpenAI gestuurd.",
        "Lievel je een IDE-agent? Zie [Clone a website with Cursor](/blog/clone-website-with-cursor). Heb je een Next.js App Router stack header nodig? Zie [Website URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt). Eerst chat-analyse: [Website to ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Herbruikbare skeleton: [Web app clone prompt template](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Copyright en handelsmerken: herbouw patronen, geen merkassets",
      "paragraphs": [
        "Gebruik een referentiesite om **layout en informatiearchitectuur te leren**—sectievolgorde, hiërarchie, interactiepatronen—voor je eigen product. Verstuur niet de logo’s, handelsmerken, eigendomsillustraties of letterlijke marketingclaims van een ander bedrijf alsof ze van jou zijn.",
        "In de praktijk: vervang merknamen en product-CTA’s door je eigen teksten; houd derden-assets buiten productie; gebruik mockdata in plaats van privé- of geauthenticeerde content te scrapen. LinkToPrompt leest alleen **openbare HTML** en verleent geen rechten om de referentiesite te hergebruiken.",
        "Als je oefent, bouw dan één scherm tegelijk na en documenteer wat je hebt veranderd. Die gewoonte voorkomt ook dat Gemini in “pixel-perfect clone” modus gaat als je alleen een startcompositie nodig had."
      ],
      "bullets": [
        "Hernieuw layout en IA voor je project of leerproces",
        "Vervang branding, teksten en afbeeldingen voor publicatie",
        "Sla paywalled, login-only of niet-openbare pagina’s over",
        "Één openbare URL per eerste Gemini-run"
      ]
    },
    {
      "heading": "Stap-voor-stap: plak URL → prompt (+ screenshot) → Gemini",
      "paragraphs": [
        "**1. Kies één openbaar scherm.** Kies een marketingpagina, documentatiepagina of eenvoudige landingspagina waar headings en CTA’s in de initiële HTML staan. Zware client-gerenderde shells kunnen dun extraheren omdat LinkToPrompt de pagina-JavaScript niet volledig uitvoert.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool). Modus: **Rebuild this web app** voor regio’s en CTA’s, of **Copy the design** voor kleuren en typografie. Doel: **Generic**, **ChatGPT** of **Claude** (allemaal produceren plakklare briefs die Gemini kan volgen). Houd de optionele screenshot aan als je een afbeelding wilt toevoegen.",
        "**3. Bewerk de markdown.** Corrigeer productnamen, knip storende footer-/juridische regels weg, voeg stack-voorwaarden toe (“Next.js App Router, TypeScript, Tailwind”) en lijst **non-goals** (geen authenticatie, alleen mockdata). Sla het bestand ergens duurzaam op—notities, Drive of je repo.",
        "**4. Sla de screenshot op zodra die verschijnt.** Download de full-page afbeelding. Als de capture faalt, ga door met de tekstprompt en noteer visuele onbekenden zelf—promptgeneratie hangt niet af van de screenshot.",
        "**5. Brief Gemini.** Plak in de Gemini app, Google AI Studio of Gemini CLI de opgeschoonde markdown. Voeg de screenshot toe als het oppervlak afbeeldingen accepteert. Vraag om een kort plan dat regio’s aan bestanden of componenten koppelt, en implementeer daarna. Eerst structuur, dan afwerking."
      ],
      "bullets": [
        "Bewerkte markdown is beter dan een eenmalige chatplak die je niet hergebruikt",
        "Expliciete non-goals voorkomen verrassende backends",
        "Acceptatiechecks gekoppeld aan strings in de prompt",
        "Screenshot optioneel; tekst is de kernlevering"
      ]
    },
    {
      "heading": "Gemini app, Google AI Studio en Gemini CLI",
      "paragraphs": [
        "**Gemini app** — Plak de LinkToPrompt herbouwsectie en voeg de full-page screenshot toe als je chat afbeeldingen ondersteunt. Begin met instructies: behandel de markdown als normatief voor labels en sectievolgorde; gebruik de afbeelding voor spacing en visueel gewicht; verbied het verzinnen van testimonials, metrics of prijzen die niet in de tekst staan.",
        "**Google AI Studio** — Handig als je een langere gestructureerde prompt wilt, systeemstijl instructies of iteratie over dezelfde briefing in meerdere beurten. Plak dezelfde opgeschoonde markdown onder een duidelijke “Reference spec” kop. Houd één scherm per gesprek aan zodat het model geen ongerelateerde pagina’s samenvoegt.",
        "**Gemini CLI** — Werk je vanuit een terminal aan een lokaal project, plak of pipe dan de markdown in de CLI workflow die je setup ondersteunt, en wijs repo-paden aan die je wilt aanmaken of bijwerken. Exacte flags en multimodale functionaliteit hangen af van de CLI-versie—vertrouw op actuele Google-documentatie in plaats van aan te nemen dat afbeelding toevoegen hetzelfde werkt als in de web UI.",
        "Over alle oppervlakken heen, houd claims generiek: Gemini kan UI-code schrijven, componentgrenzen voorstellen en teksten verfijnen als je een gegronde briefing geeft. Verzint geen modelnamen, context-window groottes of alleen-plannen features."
      ]
    },
    {
      "heading": "Copy-paste briefing die Gemini kan volgen",
      "paragraphs": [
        "Plak dit blok na je opgeschoonde LinkToPrompt export (of voeg de export samen onder “Reference spec”). Pas stack en paden aan op je project.",
        "**Doel** — Bouw het enkele referentiescherm na als statische demo met mockdata voor mijn product. Volg sectievolgorde en primaire CTA-labels uit de referentiespecificatie. Verzint geen prijzen, testimonials, ratings, metrics of awards.",
        "**Referentiespecificatie** — Plak hier de LinkToPrompt Rebuild (en optionele Design token) markdown. Behandel deze als normatief voor labels en hiërarchie.",
        "**Visuele referentie** — Als een full-page screenshot is toegevoegd, gebruik die dan alleen voor spacing, uitlijning en visueel gewicht. Geef de voorkeur aan tekststrings uit de markdown als die verschillen van OCR-interpretaties.",
        "**Stack** — Noem framework, taal en styling. Voorbeeld: Next.js App Router, TypeScript, Tailwind CSS. Voor App Router-bestandsgrenzen, zie [URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt).",
        "**Non-goals** — Geen authenticatie, geen live API’s, geen betalingen, geen kopiëren van derden-logo’s of handelsmerkwoorden in de UI.",
        "**Proces** — (1) Schets componenten, (2) implementeer structuur en teksten, (3) pas spacing aan op de screenshot indien aanwezig, (4) stop en vat mismatches samen tegen de acceptatielijst.",
        "**Acceptatielijst** — Primaire navigatielabels komen overeen met de specificatie; hero H1 en primaire CTA komen overeen; aantal en volgorde secties komen overeen; geen verzonnen statistieken of testimonials; alleen eigen branding.",
        "Voor een langere invulskeleton, gebruik [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Voor stopcondities, zie [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Tips voor een goede iteratielus",
      "paragraphs": [
        "Schei **structuur**-rondes en **visuele** rondes. Match eerst headings, CTA’s en kaartaantallen met de markdown; pas daarna spacing en kleur aan op de screenshot. Beide in elk bericht mengen nodigt uit tot herschrijvingen van een werkende layout.",
        "Houd één bron van waarheid: het bewerkte LinkToPrompt-bestand. Als Gemini afwijkt, plak dan alleen de mismatchende sectie en verwijs naar acceptatiecriteria—“Primaire CTA-label komt overeen met de prompt,” “Sidebar heeft vijf items zoals in de herbouwsectie.”",
        "Stopcondities zijn belangrijk. Definieer klaar voordat je begint: nav-labels kloppen, hero H1 klopt, sectievolgorde klopt, geen verzonnen statistieken. Breid die checklist uit met [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
        "Eerlijke productlimieten: LinkToPrompt leest alleen openbare HTML; voert JavaScript-zware pagina’s niet volledig uit; slaat geen URL’s, prompts of screenshots serverzijde op; OpenAI verwerkt geëxtraheerde content voor de tekstprompt; screenshots worden niet door LinkToPrompt naar OpenAI gestuurd."
      ],
      "bullets": [
        "Één scherm per generatie waar mogelijk",
        "Plan → implementeer → checklistverschillen",
        "Eerst structuur, dan afwerking",
        "Verifieer feiten uit de prompt vóór publicatie"
      ]
    },
    {
      "heading": "Gerelateerde workflows",
      "paragraphs": [
        "Lievel je een IDE-agent in plaats van chat? Zie [Clone a website with Cursor](/blog/clone-website-with-cursor) of [How to clone a website with GitHub Copilot](/blog/clone-website-with-github-copilot). Liever Claude Code of Windsurf? Zie [Clone a website with Claude Code](/blog/clone-website-with-claude-code).",
        "Richt je op Next.js App Router-bestandsgrenzen? Zie [Website URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt). Wil je chat-analyse vóór herbouw? Zie [Website to prompt for ChatGPT and Claude](/blog/website-to-prompt-chatgpt-claude). Bouw je in Lovable, Bolt of v0? Zie [Turn any website into a Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt).",
        "Begin altijd opnieuw vanaf [de homepage tool](/#tool) of blader door de [Blog](/blog) voor meer website-naar-prompt gidsen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kan Gemini gewoon de live URL openen in plaats daarvan?",
      "answer": "Je kunt een URL in chat plakken wanneer browsen of fetch-functies beschikbaar zijn, maar resultaten verschillen per product en beleid. LinkToPrompt zet een openbare URL om in een bewerkte markdown-brief (en optionele screenshot) die je consistent kunt hergebruiken in Gemini app, AI Studio of CLI sessies."
    },
    {
      "question": "Moet de screenshot slagen?",
      "answer": "Nee. LinkToPrompt genereert de tekstprompt ook als de screenshot niet beschikbaar is. Voeg de afbeelding toe als je die hebt; anders ga door met tekst en noteer visuele hiaten zelf."
    },
    {
      "question": "Welke LinkToPrompt-modus moet ik gebruiken voor Gemini?",
      "answer": "Gebruik Rebuild voor structuur en CTA’s; Design voor tokens en visuele hiërarchie; Context als je alleen paginatekst voor analyse nodig hebt. Veel workflows draaien Rebuild en Design en voegen de secties samen voordat ze in Gemini geplakt worden."
    },
    {
      "question": "Is Google AI Studio anders dan de Gemini app voor deze workflow?",
      "answer": "Beide kunnen een geplakte LinkToPrompt-brief accepteren. AI Studio wordt vaak gebruikt voor langere gestructureerde prompts en iteratie; de Gemini app is handig voor snelle multimodale chats als afbeelding toevoegen beschikbaar is. De briefing en acceptatielijst blijven hetzelfde."
    },
    {
      "question": "Is dit hetzelfde als het kopiëren van de branding van een andere site?",
      "answer": "Nee. Gebruik de workflow om layout en structuur na te bouwen voor je eigen project of om te leren. Vervang logo’s, handelsmerken en kenmerkende merkassets tenzij je toestemming hebt."
    },
    {
      "question": "Werkt dit op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA’s kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of documentatie-URL, of voeg ontbrekende regio’s handmatig toe voordat je Gemini brief."
    }
  ]
};

export default translation;
