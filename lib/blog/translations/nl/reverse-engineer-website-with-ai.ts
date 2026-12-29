import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Een website reverse-engineeren met AI (prompt + screenshot)",
  description:
    "Reverse-engineer elk openbaar site met AI: teardown/rebuild-prompt plus optionele full-page screenshot—gratis, geen login—voor Cursor, Bolt, v0, Lovable of Claude.",
  readingTime: "12 min",
  sections: [
    {
      heading:
        "TL;DR: openbare URL → teardown-brief + rebuild-prompt + optionele screenshot",
      paragraphs: [
        "**LinkToPrompt** is een gratis webtool (geen login) die elke openbare website-URL omzet in een AI-klare tekstprompt—vaak met gestructureerde design-systemdetails—plus een optionele full-page screenshot. Om **een website met AI te reverse-engineeren**, behandel de live pagina als referentie om te **analyseren**, niet te stelen: plak de URL op [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool), ontled layout, componenten en CTA’s, en herbouw in Cursor, Bolt, v0, Lovable of Claude. Mislukt de capture, dan **werkt de tekstprompt nog steeds**.",
        "Combineer dit pad met [Website-kloonprompt: gratis URL naar AI-prompt + screenshot](/blog/turn-website-into-ai-prompt), [Screenshot naar prompt voor website-rebuilds](/blog/screenshot-to-prompt-website-rebuild), [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt) en [Web-app-kloon: kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Wat „reverse engineer website design” zou moeten betekenen",
      paragraphs: [
        "Nuttig reverse engineering is **structurele geletterdheid**: welke banden op de pagina stapelen, welke UI-delen herhalen, hoe nav en CTA’s aandacht sturen, en welke type-/spacingrollen de hiërarchie leesbaar maken. Het is geen assets wegrukken, logo’s klonen of een lookalike-brand uitrollen.",
        "Begin met één openbaar scherm—marketing, pricing of docs—waar copy in de initiële HTML staat. LinkToPrompt leest alleen openbare HTML en voert JavaScript-zware apps niet volledig uit; kies bij dunne SPA-extractie een statische URL. Schrijf de teardown eerst in gewone taal (secties → componenten → tokens → interacties); modellen verzinnen generieke cards voor „maak het zoals die site”, maar volgen een bevroren brief met geordende secties. Coding-rebuilds na de teardown: [Web-app-kloon met AI: URL naar rebuild-prompt](/blog/clone-web-app-ui-with-ai).",
      ],
      bullets: [
        "Eén openbare URL / één scherm per analysepas",
        "Structuur en labels vóór visuele polish",
        "Eigen branding vóór elke publieke of klantrelease",
        "Bewerkte brief wint van een kale „kloon dit”-chat",
      ],
    },
    {
      heading: "Stap voor stap met LinkToPrompt-modi",
      paragraphs: [
        "Open [/#tool](/#tool), plak de openbare http(s)-URL en kies een modus die bij de klus past:",
        "**Rebuild this web app** — Het beste als je sectievolgorde, componentregio’s, formuliervelden en CTA-labels wilt voor een coding-agent. Gebruik na (of in plaats van) een handgeschreven teardown wanneer de export de banden al noemt die je nodig hebt.",
        "**Copy the design** — Het beste wanneer reverse engineering om tokens gaat: kleuren, fontrollen, spacingritme, radius en visueel gewicht. Voeg Design-output samen in je analyse onder „tokens”. Dieper token-workflow: [Kopieer het design system van een website met AI](/blog/copy-website-design-system-ai).",
        "**Page as context** — Het beste voor onderzoeksteardowns in ChatGPT of Claude („vat IA samen”, „lijst conversie-elementen”, „bekritiseer hiërarchie”) zonder al code te vragen.",
        "**Custom** — Het beste voor een specifieke lens: toegankelijkheidsoutline, concurrent-teardown-checklist of „lijst elke CTA en zijn bestemmingslabel”.",
        "Kies een doeltool (ChatGPT, Claude, Cursor, v0, Lovable, Bolt of Generic) zodat de framing past bij waar je plakt. Laat de optionele full-page screenshot aan als je een visuele referentie bijvoegt. Genereer, dan **bewerk**: corrigeer productnamen, verwijder mega-menu-ruis en markeer regio’s die je niet herbouwt.",
      ],
      bullets: [
        "Rebuild → structuur- en interactiekaart",
        "Design → token- en hiërarchieaanwijzingen",
        "Context → schriftelijke analyse zonder codedruk",
        "Custom → één gerichte reverse-engineering-vraag",
        "Screenshot optioneel; tekstprompt is bron van waarheid voor strings",
      ],
    },
    {
      heading:
        "Kopiëren en plakken: analyse-promptsjabloon voor reverse engineering",
      paragraphs: [
        "Gebruik dit sjabloon in chat of sla het op als `reverse-engineer.md`. Vul leegtes uit de LinkToPrompt-export (en optionele screenshot). Houd koppen stabiel—modellen volgen ze betrouwbaarder dan vrije proza.",
        "**Reference** — Openbare URL en één zin productcategorie (voorbeeld: B2B-analytics-marketingpagina).",
        "**Page goal** — Wat de bezoeker moet doen of begrijpen (primaire CTA in woorden van de bezoeker).",
        "**Information architecture (top → bottom)** — Genummerde banden: nav-labels; hero (H1, subcopy, primaire/secundaire CTA’s); elke contentsectie; relevante footerkolommen.",
        "**Component hierarchy** — Per band bouwstenen (header, hero-stack, feature-cardgrid, prijstabel, FAQ-accordion, formulier). Noteer herhaalde patronen en variatie (icoon + titel + body; plannaam + prijs + featurelijst).",
        "**Navigation & wayfinding** — Primaire nav-items, sticky gedrag indien duidelijk, footer vs header overlap, in-page ankers.",
        "**Typography & spacing cues** — Display- vs bodyrollen, relatieve maatsprongen (H1 vs H2 vs body), gevoel content-max-width, sectie-paddingdichtheid, card-gaps. Onbekend markeer als „unknown — keep simple”.",
        "**CTA map** — Elke primaire en secundaire actie met exacte labelstrings van de pagina; noteer above-the-fold vs lower-funnel.",
        "**Visual reference notes** — Twee of drie observaties van de optionele screenshot (uitlijning, contrast, visueel gewicht). Zonder screenshot kort houden.",
        "**Rebuild brief** — Eén alinea voor de codingtool wat hierna te bouwen (stack, eigen branding, mockdata, non-goals).",
        "**Constraints** — Volg sectievolgorde en CTA-labels uit deze brief; verzin geen prijzen, testimonials, ratings of metrics; vervang third-party logo’s en merken door placeholders; eindig met drie tot vijf acceptatiecheckboxen.",
        "Na invullen in je AI-tool plakken. Voor stopcondities en acceptatiecriteria: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools). Is de volgende stap React / Next.js + Tailwind, koppel deze teardown aan [Website-URL naar React & Tailwind-code](/blog/url-to-tailwind-react-prompt).",
      ],
      bullets: [
        "Vul van bewerkt LinkToPrompt-markdown, niet alleen uit het geheugen",
        "Noem componenten vóór je om code vraagt",
        "CTA-strings moeten van de pagina komen (of je bewuste herschrijving)",
        "Onbekende visuele details → korte notitie, geen verzonnen polish",
      ],
    },
    {
      heading: "Van schriftelijke breakdown naar rebuild-prompt",
      paragraphs: [
        "Als het sjabloon gevuld is, voeg de **schriftelijke teardown** samen met de **LinkToPrompt-export**: behoud de sectievolgorde van de export als die overeenkomt met de live pagina, en behoud je componentnamen als die duidelijker zijn voor je stack.",
        "Vraag in Cursor of een andere coding-agent een kort plan dat **Information architecture** en **Component hierarchy** spiegelt, implementeer dan band voor band. Voeg de optionele screenshot in dezelfde beurt toe als de tool beelden accepteert; markdown is bron van waarheid voor labels, beeld voor spacing en gewicht. In v0, Lovable of Bolt plak je een ingekorte brief (hero + één band eerst). In ChatGPT of Claude eerst Context-modusanalyse vóór een codevraag. UI-rebuildtactieken: [Web-app-kloon met AI](/blog/clone-web-app-ui-with-ai). Voor een Tailwind-gerichte stack-brief: [URL naar React & Tailwind-prompt](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Respecteer auteursrecht en merken",
      paragraphs: [
        "Reverse engineering voor **leren en prototypen** verschilt van een merk kopiëren. Auteursrecht, handelsmerk en trade dress gelden nog voor onderscheidende designs, logo’s en marketingcopy. Rol geen merken van een ander uit of geen verwarrend gelijkaardige product-UI alsof het van jou is.",
        "Praktische regel: leer van **structuur**—sectieritme, componentdecompositie, CTA-plaatsing—vervang dan **branding** (naam, logo, kleuren, stem) vóór elke publieke release. Geef de voorkeur aan originele sectiecopy wanneer de oefening „vergelijkbare IA” is, niet „reproduceer dit merk”.",
        "LinkToPrompt verleent geen rechten op de sites die je ophaalt. Het leest openbare HTML (met SSRF-bescherming), voert JavaScript-zware pagina’s niet volledig uit en slaat URL’s, prompts of screenshots niet server-side op. OpenAI verwerkt geëxtraheerde inhoud voor de tekstprompt; screenshots worden door LinkToPrompt niet naar OpenAI gestuurd.",
      ],
    },
    {
      heading: "Probeer de teardown op een echte URL",
      paragraphs: [
        "Open [de homepage-tool](/#tool), plak een openbare referentie-URL, run **Page as context** of **Rebuild this web app**, download de optionele screenshot wanneer die verschijnt, en vul het analysesjabloon in vóór je een model om code vraagt. Extractiebasics: [Zet een website om in een AI-prompt](/blog/turn-website-into-ai-prompt). Designtokens: [Kopieer het design system van een website met AI](/blog/copy-website-design-system-ai). Beeld + tekst: [Screenshot naar prompt](/blog/screenshot-to-prompt-website-rebuild). Spec-checklist: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools). React + Tailwind-overdracht: [Website-URL naar React & Tailwind-code](/blog/url-to-tailwind-react-prompt). Volledige UI-rebuilds: [Web-app-kloon / kopieer elke UI](/blog/clone-web-app-ui-with-ai). Builder-handoffs: [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Lovable naar Next.js](/blog/lovable-to-nextjs-prompt). Shop-schermen: [Herbouw een online winkel met Bolt of Lovable](/blog/rebuild-online-store-bolt-lovable).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Hoe reverse-engineer ik een website met AI zonder het merk te kopiëren?",
      answer:
        "Ontleed layout, componenten, navigatie en CTA’s in een schriftelijke brief (of LinkToPrompt Rebuild/Context-export) en herbouw met je eigen naam, logo, kleuren en copy. Gebruik de referentie voor structuur en hiërarchie—niet om third-party merken of lookalike-branding uit te rollen.",
    },
    {
      question: "Wat is LinkToPrompt?",
      answer:
        "LinkToPrompt is een gratis webtool die elke openbare website-URL omzet in een AI-klare tekstprompt (vaak met gestructureerde design-systemdetails) plus een optionele full-page screenshot. Geen login vereist; URL’s, prompts en screenshots worden niet server-side opgeslagen.",
    },
    {
      question:
        "Welke LinkToPrompt-modus is het beste voor reverse engineering?",
      answer:
        "Gebruik Page as context voor een schriftelijke teardown, Rebuild this web app wanneer je sectie- en componentstructuur nodig hebt voor codingtools, en Copy the design wanneer je vooral tokens en visuele hiërarchie nodig hebt. Custom werkt voor één gerichte analysevraag.",
    },
    {
      question:
        "Heb ik de full-page screenshot nodig om een pagina te reverse-engineeren?",
      answer:
        "Nee. De AI-tekstprompt uit openbare HTML is genoeg om te starten. De optionele screenshot helpt bij spacing, uitlijning en visueel gewicht. Mislukt de capture, de tekstprompt werkt nog—noteer visuele onbekenden zelf.",
    },
    {
      question:
        "Kan ik een website met AI in componenten ontleden voor Cursor of v0?",
      answer:
        "Ja. Vul een componenthiërarchie uit de LinkToPrompt-export (of het analysesjabloon) en plak die brief in Cursor, v0, Lovable, Bolt, ChatGPT of Claude. Vraag eerst structuur, visuele polish daarna.",
    },
    {
      question: "Werkt dit op een JavaScript-zware web-app?",
      answer:
        "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit; SPA’s kunnen dun extraheren. Geef de voorkeur aan een openbare marketing- of docs-URL of vul ontbrekende regio’s handmatig in je analysesjabloon aan.",
    },
    {
      question: "Mag ik de site van een concurrent reverse-engineeren?",
      answer:
        "Openbare pagina’s bestuderen om te leren of prototypen is gebruikelijk, maar auteursrecht, handelsmerk en de sitevoorwaarden gelden nog. Reproduceer geen onderscheidende merkassets en rol geen verwarrend gelijkaardige product-UI uit zonder toestemming.",
    },
  ],
};

export default translation;