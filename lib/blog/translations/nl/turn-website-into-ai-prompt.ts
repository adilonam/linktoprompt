import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Verander elke website in een AI-prompt (gratis)",
  "description": "Plak een openbare URL en ontvang een kant-en-klare AI-prompt plus optioneel screenshot van een volledige pagina. Gratis, geen login: de tekstprompt werkt nog steeds als het vastleggen mislukt.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: verander elke website in een AI-prompt (+ optionele volledige pagina screenshot)",
      "paragraphs": [
        "**TL;DR —** Om **elke website in een AI-prompt te veranderen**, plak je een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de homepage tool](/#tool)), kies je een modus en doelsysteem, en ontvang je gestructureerde AI-klare markdown plus een **optionele volledige pagina screenshot**. Gratis, geen login. Als het vastleggen mislukt, werkt de **tekstprompt nog steeds**. Gebruik de export in ChatGPT, Claude, Cursor, Bolt, Lovable, v0 en vergelijkbare tools. Nieuw bij het merk? Zie [Wat is LinkToPrompt?](/blog/what-is-linktoprompt). Chat-eerst plakpad: [Website naar prompt voor ChatGPT & Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Wanneer je wilt dat een AI-model een webpagina begrijpt, is de neiging vaak om een screenshot te plakken of handmatig zichtbare tekst te kopiëren. Screenshots verliezen structuur: koppen, knoplabels en formulier velden worden pixels waar het model naar moet raden. Kopiëren en plakken vanuit de browser geeft fragmenten zonder hiërarchie en bevat vaak navigatie-elementen die je niet interesseren. Geef de voorkeur aan URL-naar-prompt tekst; vergelijk de benaderingen in [Alleen screenshot versus URL-naar-prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
        "Builder plakpaden: [Website naar Lovable, Bolt of v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Lokale agent pad: [Kloon een website met Cursor](/blog/clone-website-with-cursor). Multi-tool UI herbouw: [Web app kloon: kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai). Figma / wireframe overdracht: [Website URL naar Figma prompt](/blog/website-to-figma-prompt).",
        "Drie extra playbooks hergebruiken dezelfde export: [Kloon een website met Bolt.new](/blog/clone-website-with-bolt); [Kloon een website met v0](/blog/clone-website-with-v0); [GitHub Copilot agent modus](/blog/clone-website-with-github-copilot). Verplaats je een builder preview naar App Router? Zie [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt). Specificatie checklist: [Prompt engineering voor AI coding tools](/blog/prompt-engineering-ai-coding-tools). Visuele koppeling: [Screenshot naar prompt](/blog/screenshot-to-prompt-website-rebuild). Bekijk meer op de [Blog](/blog)."
      ]
    },
    {
      "heading": "Wat leest LinkToPrompt en wat slaat het over?",
      "paragraphs": [
        "LinkToPrompt haalt **openbaar beschikbare HTML** op via HTTP. Het analyseert de documentstructuur—koppen, paragrafen, links, afbeeldingen met alt-tekst en veelvoorkomende meta-tags—en vat ontwerpsignalen samen zoals primaire kleuren en lettertypen wanneer deze in CSS of inline stijlen voorkomen.",
        "Het voert **geen** JavaScript uit zoals een volledige browser dat doet. Single-page apps die bijna alles client-side renderen kunnen schaarse inhoud teruggeven. Pagina’s achter een betaalmuur, alleen met login toegankelijke dashboards en localhost-URL’s vallen buiten de scope. De dienst slaat ook **geen** URLs of gegenereerde prompts op; elke sessie is vluchtig vanuit jouw perspectief.",
        "Deze beperkingen vooraf kennen bespaart tijd. Als de geëxtraheerde tekst leeg lijkt, open dan dezelfde URL in een privévenster zonder in te loggen. Als het nog steeds mager is, vul de prompt aan met je eigen notities of een statische marketing-URL in plaats van een geauthenticeerde app shell."
      ],
      "bullets": [
        "Werkt goed: marketing sites, blogs, documentatie, eenvoudige landingspagina’s",
        "Gemengde resultaten: zwaar client-gerenderde apps; probeer een openbare landings- of documentatie-URL",
        "Niet van toepassing: pagina’s die authenticatie vereisen of niet-HTML antwoorden"
      ]
    },
    {
      "heading": "Hoe verander je een URL in een bruikbare kloonprompt?",
      "paragraphs": [
        "Begin met het **doel**, niet met de URL. Het herbouwen van het hele product vereist de Rebuild-modus en een codeergericht doelsysteem zoals Cursor. Het uitleggen van de pagina aan ChatGPT voor een salesbrief vereist Context-modus. Het kopiëren van look-and-feel vereist Design-modus. De tool past sectiekoppen en instructies in de output aan op die intentie.",
        "Plak de URL en genereer. Scan de markdown op ontbrekende hero-tekst, verkeerde navigatielabels of dubbele voettekstlinks. Bewerk die regels direct in de output voordat je het verder verstuurt—kleine correcties zijn beter dan een vage vervolgboodschap naar het model.",
        "Voeg beperkingen toe in één kort blok bovenaan je bericht: tech stack, “geen prijzen verzinnen,” responsive breakpoints of toegankelijkheidseisen. De geëxtraheerde pagina geeft **wat** er is; jouw beperkingen geven **hoe** het model het moet gebruiken.",
        "Voor codeertools combineer je de gegenereerde prompt met een repo- of frameworknotitie (“Next.js App Router, Tailwind”). Voor chattools vraag je het model aannames te bevestigen voordat het een concept maakt. Als je UI-patronen kloont, lees dan [Hoe clone je een web app UI met AI](/blog/clone-web-app-ui-with-ai) voor toolspecifieke formuleringen."
      ]
    },
    {
      "heading": "Welke modus en doelsysteem moet je kiezen?",
      "paragraphs": [
        "**Rebuild** legt de nadruk op lay-outgebieden, componentgrenzen en interactieve elementen zodat een agent een werkende interface kan recreëren. **Design** benadrukt tokens—kleuren, typografieschaal, afstand en visuele hiërarchie voor design-systeem werk; zie [Kopieer het design systeem van een website met AI](/blog/copy-website-design-system-ai). **Context** maakt de pagina leesbare narratief geschikt voor analyse, samenvattingen of productvragen in ChatGPT en Claude—uitgebreider behandeld in [Website-naar-prompt voor ChatGPT en Claude](/blog/website-to-prompt-chatgpt-claude). **Custom** laat je sturen met je eigen instructieregel.",
        "Doelsysteem presets passen de toon aan: Cursor prompts noemen bestanden en componenten; v0, Lovable en Bolt neigen naar UI-generatie; generic blijft neutraal. Je kunt de uiteindelijke tekst nog steeds bewerken; de preset is een startpunt, geen kooi. Voor builder-specifieke plakstappen, zie [Hoe verander je elke website in een prompt voor Lovable, Bolt of v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Rebuild → nieuwe codebase of feature-pariteit van een referentiepagina",
        "Design → stijlgids of Tailwind-thema van een bestaande site",
        "Context → onderzoek, kritiek of herschrijven van content uit live tekst",
        "Custom → bijzondere taken (toegankelijkheidsaudit, concurrentieanalyse)"
      ]
    },
    {
      "heading": "Welke kwaliteitscontroles moet je uitvoeren voordat je op verzenden drukt?",
      "paragraphs": [
        "Controleer **kritieke teksten**: productnaam, prijzen, juridische disclaimers en CTA-tekst. Extractie kan tekst missen binnen afbeeldingen of canvas-elementen; vervang die handmatig.",
        "Verminder ruis: mega-menu’s en repetitieve blog-zijbalken voegen tokens toe zonder waarde. Verwijder extra secties of vraag het model om navigatie/voettekst te negeren in je inleiding.",
        "Controleer **links en assets**: noteer welke afbeeldingen belangrijk zijn voor merkgetrouwheid versus decoratieve stock. Als lettertypen niet kloppen, voeg dan een regel toe met de juiste Google Fonts of Adobe kit naam.",
        "Als de pagina een landingspagina is die je wilt herbouwen, combineer deze workflow dan met [Hoe schrijf je een prompt om een landingspagina te herbouwen](/blog/rebuild-landing-page-prompt) zodat je structuur en conversie-elementen expliciet blijven."
      ]
    },
    {
      "heading": "Wanneer moet je regenereren versus handmatig bewerken?",
      "paragraphs": [
        "Regenereren als je modus of doelsysteem verandert—dat herschrijft de kaderparagrafen bovenaan de prompt. Handmatig bewerken als de structuur klopt maar een paar feiten niet; dat is sneller en behoudt stabiele sectiegrenzen die het model al zag.",
        "Voor iteratief ontwerp in een codeeragent, sla de opgeschoonde prompt op als bestand in je repo (bijvoorbeeld `reference-page.md`) en vergelijk bewerkingen tussen iteraties. Agents verwerken bestandscontext beter dan herhaaldelijk plakken in chat.",
        "Promptkwaliteit blijft belangrijk na extractie. Gebruik de checklist in [Prompt engineering voor AI coding tools](/blog/prompt-engineering-ai-coding-tools) om acceptatiecriteria, bestandsgrenzen en teststappen toe te voegen zodat het model niet afdwaalt.",
        "Een website in een prompt veranderen is geen magie—het is gestructureerd kopiëren met intentie. LinkToPrompt verzorgt de saaie fetch- en parse-stap eerlijk; jij levert oordeel, beperkingen en de volgende actie die je van de AI wilt."
      ]
    },
    {
      "heading": "Meer handleidingen",
      "paragraphs": [
        "Heb je een herbruikbaar skelet nodig na extractie? Zie [Web app kloon prompt: een copy-paste template](/blog/web-app-clone-prompt-template). Geef je de voorkeur aan een productspecificatiebrief? Zie [Website naar PRD: productspecificatie prompt voor AI builders](/blog/website-to-prd-prompt). Wil je een structuurontleding vóór het coderen? Zie [Hoe reverse-engineer je een website met AI](/blog/reverse-engineer-website-with-ai). Zet je een Lovable/Bolt/v0 preview om naar Next.js? Zie [Lovable.dev naar Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt). Moderniseer je eigen site? Zie [Herontwerp je website met AI](/blog/redesign-website-with-ai-prompt). Bouw je een winkelpagina opnieuw? Zie [Herbouw een online winkel met Bolt of Lovable](/blog/rebuild-online-store-bolt-lovable). Eén UI-band alleen? Zie [Kopieer elke UI van een website](/blog/copy-ui-section-from-website-ai). Vergelijk je alleen-afbeelding versus HTML briefs? Zie [Alleen screenshot versus URL-naar-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Figma wireframes: [Website URL naar Figma prompt](/blog/website-to-figma-prompt).",
        "Agent overdrachten: [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini / Google AI Studio](/blog/clone-website-with-gemini), [kopieer elke UI](/blog/clone-web-app-ui-with-ai). Gratis vastleggingen: [Screenshot mijn website](/blog/full-page-website-screenshot-free). Specificatie discipline: [Prompt engineering voor AI coding tools](/blog/prompt-engineering-ai-coding-tools). Bekijk de volledige [Blog](/blog) index."
      ]
    }
  ],
  "faq": [
    {
      "question": "Hoe verander ik een website in een AI-prompt?",
      "answer": "Plak een openbare URL in LinkToPrompt, kies een modus en doelsysteem, en kopieer dan de gestructureerde markdown. Die website-naar-prompt / link-naar-prompt stap levert koppen, CTA’s, lay-out aanwijzingen en tekstsignalen op—plus een optionele volledige pagina screenshot naast de tekst. Gratis, geen login."
    },
    {
      "question": "Wat is een website-naar-prompt of link-naar-prompt generator?",
      "answer": "Je plakt een openbare pagina URL, LinkToPrompt haalt de HTML op en genereert AI-klare markdown (en een optionele volledige pagina screenshot). Je plakt die bevroren briefing dan in ChatGPT, Claude, Cursor of een andere tool in plaats van te hopen dat het model de live link kan doorzoeken."
    },
    {
      "question": "Geeft LinkToPrompt een kloonprompt en een screenshot?",
      "answer": "Ja. Elke run produceert een AI-klare tekstprompt uit openbare HTML. Een volledige pagina screenshot is optioneel en wordt naast de prompt getoond als het vastleggen lukt. Als de screenshot mislukt, werkt de tekst kloonprompt nog steeds."
    },
    {
      "question": "Kan LinkToPrompt pagina’s achter een login benaderen?",
      "answer": "Nee. Het haalt alleen openbare HTML op. Als inhoud pas na inloggen verschijnt, exporteer dan handmatig wat je nodig hebt of gebruik een openbare staging-URL."
    },
    {
      "question": "Voert het JavaScript uit op de pagina?",
      "answer": "Nee. Het analyseert alleen de initiële HTML-respons. Client-gerenderde sites hebben mogelijk een andere openbare URL of extra notities van jou nodig."
    },
    {
      "question": "Worden mijn URLs opgeslagen op jullie servers?",
      "answer": "LinkToPrompt is ontworpen om ingediende URLs of gegenereerde prompttekst niet op te slaan voor later gebruik. Behandel outputs als elke gevoelige concepttekst en sla ze op waar jij dat wilt."
    },
    {
      "question": "Welke modus moet ik eerst gebruiken?",
      "answer": "Gebruik Context om onbekende pagina’s te verkennen, Design voor visuele extractie, en Rebuild als je code-achtige structuur wilt. Je kunt modi wisselen en outputs vergelijken."
    },
    {
      "question": "Mag ik de prompt commercieel gebruiken?",
      "answer": "De prompt beschrijft publieke inhoud van een derde partij. Respecteer handelsmerken, auteursrechten en gebruiksvoorwaarden van de site die je refereert; LinkToPrompt verleent geen rechten om die site te kopiëren."
    },
    {
      "question": "Wat is LinkToPrompt?",
      "answer": "LinkToPrompt is een gratis webtool die elke openbare website URL omzet in een AI-klare tekstprompt plus een optionele volledige pagina screenshot. Geen login vereist, en het slaat geen URLs, prompts of screenshots server-side op."
    }
  ]
};

export default translation;
