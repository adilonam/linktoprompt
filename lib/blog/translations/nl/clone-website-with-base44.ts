import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Kloon een website met Base44 (+ screenshot)",
  description:
    "Kloon een website met Base44: plak een openbare URL in LinkToPrompt voor een Base44-klare prompt plus optionele volledige pagina-screenshot, en herbouw in Base44’s AI-chat. Gratis, geen login.",
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: openbare URL → Base44-prompt + optionele screenshot",
      paragraphs: [
        "**Kort antwoord:** Om **een website te klonen met Base44**, plak je een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)), kopieer je de AI-klare tekstprompt en optionele volledige pagina-screenshot, en plak je dat briefing in [Base44](https://base44.com/) en itereren in AI-chat. Gratis, geen login op LinkToPrompt. Als de screenshot mislukt, **werkt de tekstprompt nog steeds**.",
        "**Base44** is een no-code AI-platform voor websites, apps en AI-agents: je beschrijft in gewone taal wat je wilt, en Base44 genereert ontwerp, layout, pagina’s en functionaliteit, met ingebouwde hosting zodat je op een live URL kunt publiceren. LinkToPrompt bevriest wat een **openbare** referentiepagina daadwerkelijk toont, zodat Base44 niet hoeft te gokken vanaf een kale regel «klon deze site».",
        "Liever Lovable, Bolt of v0? Zie [Website klonen met Lovable](/blog/clone-website-with-lovable), [Website klonen met Bolt.new](/blog/clone-website-with-bolt), of de side-by-side [Website naar Lovable, Bolt of v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). IDE-agents: [Website klonen met Cursor](/blog/clone-website-with-cursor).",
      ],
    },
    {
      heading: "Waar is Base44 nuttig in deze workflow?",
      paragraphs: [
        "Base44’s website-builder is bedoeld voor chat-gedreven creatie: beschrijf het bedrijf, de pagina’s en de toon; genereer een werkende site; en vorm secties, copy, kleuren en formulieren in gesprek. Officiële docs beschrijven ook starten vanuit een prompt, planmodus, een Figma-frame of een bestaande URL die je bezit.",
        "Voor een **concurrent- of referentie**pagina die je niet beheert, vertrouw niet alleen op Base44 om labels midden in de chat te verzinnen. Genereer eerst een LinkToPrompt-briefing uit de openbare HTML en plak die bevroren markdown in Base44 zodat sectievolgorde en CTA-werkwoorden verankerd blijven.",
        "Publiceer wanneer je klaar bent op Base44’s hosting (inclusief een gratis `.base44.app`-adres op hun platform). Aangepaste domeinen en plandetails staan in Base44’s eigen docs—controleer daar voordat je een specifiek planfeature belooft.",
      ],
      bullets: [
        "Prompts in gewone taal → volledige website-shells in Base44",
        "Itereer ontwerp, copy en formulieren in AI-chat",
        "LinkToPrompt levert de verankerde referentiebriefing",
        "Optionele volledige pagina-screenshot voor visueel gewicht",
      ],
    },
    {
      heading: "Auteursrecht en handelsmerken: herbouw patronen, geen merkassets",
      paragraphs: [
        "Gebruik een referentiesite om **layout en informatiearchitectuur te leren**—sectievolgorde, hiërarchie, interactiepatronen—voor je eigen product of om te leren. Publiceer niet de logo’s, handelsmerken, eigendomsillustraties of letterlijke marketingclaims van een ander bedrijf alsof ze van jou zijn.",
        "In de praktijk: vervang merknamen en product-CTA’s door je eigen copy; houd assets van derden uit productie; gebruik mockdata in plaats van privé of geauthenticeerde content te scrapen. LinkToPrompt leest alleen **openbare HTML** en geeft geen rechten om de referentiesite te hergebruiken.",
        "Respecteer de voorwaarden van Base44 en de referentiesite. Herbouw om te leren of voor sites die je bezit; behandel deze workflow niet als toestemming om een concurrent pixel-voor-pixel te kopiëren.",
      ],
      bullets: [
        "Herbouw layout en IA voor je project of om te leren",
        "Vervang je branding, copy en beelden vóór publicatie",
        "Sla paywall-, login-only of niet-openbare pagina’s over",
        "Eén openbare URL per eerste Base44-pass",
      ],
    },
    {
      heading: "Stap voor stap: URL plakken → prompt (+ screenshot) → Base44",
      paragraphs: [
        "**1. Kies één openbaar scherm.** Kies een marketingpagina, docspagina of eenvoudige landing-URL waar koppen en CTA’s in de initiële HTML staan. Zware client-rendered shells kunnen dun extraheren omdat LinkToPrompt pagina-JavaScript niet volledig uitvoert.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool). Modus: **Deze webapp herbouwen** voor regio’s en CTA’s, of **Het ontwerp kopiëren** voor kleuren en type. Doel: **Generic**, **ChatGPT** of **Claude** (allemaal produceert plakklare briefings die Base44 kan volgen). Houd de optionele screenshot aan als je een afbeelding wilt bijvoegen.",
        "**3. Bewerk de markdown.** Corrigeer productnamen, knip luidruchtige footer/juridische regels, voeg constraints toe («enkele marketingpagina», «alleen mock contactformulier»), en noem **niet-doelen** (geen auth, geen live betalingen). Bewaar het briefing ergens duurzaam.",
        "**4. Bewaar de screenshot wanneer die verschijnt.** Download de volledige pagina-afbeelding. Als vastleggen mislukt, ga verder met de tekstprompt—promptgeneratie hangt niet af van de screenshot.",
        "**5. Brief Base44.** Start in Base44 vanuit een prompt (of zet een bestaand projectchat voort). Plak de opgeschoonde markdown. Als de sessie afbeeldingen accepteert, voeg de screenshot toe in dezelfde beurt. Vraag Base44 om **één scherm** te herbouwen dat sectievolgorde en CTA-labels uit de briefing volgt, en itereren in de chat voor polish.",
      ],
      bullets: [
        "Bewerkte markdown wint van een eenmalige chat-plak die je niet hergebruikt",
        "Expliciete niet-doelen stoppen verrassings-backends en checkout-flows",
        "Acceptatiechecks gekoppeld aan strings in de prompt",
        "Screenshot optioneel; tekst is de kernlevering",
      ],
    },
    {
      heading: "Kopieer-plakbriefing die Base44 kan volgen",
      paragraphs: [
        "Plak dit blok na je opgeschoonde LinkToPrompt-export (of voeg de export samen onder «Referentiespecificatie»). Pas de doelen aan je product aan.",
        "**Doel** — Herbouw het enkele referentiescherm als Base44-websitedemo met mockdata voor mijn product. Volg sectievolgorde en primaire CTA-labels uit de referentiespecificatie. Verzin geen prijzen, testimonials, ratings, metrics of awards.",
        "**Referentiespecificatie** — Plak hier de LinkToPrompt Rebuild- (en optionele Design token-) markdown. Behandel die als normatief voor labels en hiërarchie.",
        "**Visuele referentie** — Als een volledige pagina-screenshot is bijgevoegd, gebruik die alleen voor spacing, uitlijning en visueel gewicht. Verkies tekststrings uit de markdown wanneer ze niet overeenkomen met OCR-gissingen.",
        "**Base44-notities** — Bouw eerst een lean pagina met meerdere secties; voeg About/Contact of extra pagina’s alleen toe wanneer ik vraag. Geef de voorkeur aan een contact- of leadformulier alleen als de referentie er een toont. Houd navigatielabels afgestemd op de briefing.",
        "**Niet-doelen** — Geen authenticatie, geen live betalingsproviders, geen logo’s van derden of gedeponeerde woordmerken in de UI kopiëren.",
        "**Proces** — (1) Secties schetsen, (2) structuur en copy implementeren, (3) spacing afstemmen op de screenshot indien aanwezig, (4) stoppen en mismatches tegen de acceptatielijst samenvatten.",
        "**Acceptatiechecklist** — Primaire nav-labels komen overeen met de spec; hero H1 en primaire CTA komen overeen met de spec; aantal en volgorde van secties komen overeen; geen verzonnen stats of testimonials; alleen eigen branding.",
        "Voor een langer invulskelet, gebruik [Web-app-klonprompt: een kopieer-plaksjabloon](/blog/web-app-clone-prompt-template). Voor stopcondities, zie [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Tips voor itereren in Base44 zonder de referentie te verliezen",
      paragraphs: [
        "Scheid **structuur**-passes van **visuele** passes. Laat eerst koppen, CTA’s en kaartaantallen overeenkomen met de markdown; stem daarna spacing en kleur af op de screenshot. Beide in elk bericht mengen nodigt herschrijvingen uit van werkende layout.",
        "Houd één bron van waarheid: het bewerkte LinkToPrompt-bestand. Wanneer Base44 afdrijft, plak alleen de mismatched sectie en citeer acceptatiecriteria—«Primaire CTA-label komt overeen met de prompt», «Feature-raster is drie kaarten, niet vier».",
        "Base44 kan ontwerp, copy, secties en formulieren in de chat na de eerste build vormgeven. Gebruik die kracht voor polish—niet om de labels van de referentiepagina opnieuw te ontdekken.",
        "Eerlijke productlimieten: LinkToPrompt leest alleen openbare HTML; voert JavaScript-zware pagina’s niet volledig uit; slaat geen URL’s, prompts of screenshots server-side op; OpenAI verwerkt geëxtraheerde content voor de tekstprompt; screenshots worden niet naar OpenAI gestuurd door LinkToPrompt.",
      ],
      bullets: [
        "Eén scherm per generatie wanneer mogelijk",
        "Plan → implementeer → checklist-diffs",
        "Structuur eerst, polish tweede",
        "Verifieer feiten uit de prompt vóór je copy publiceert",
      ],
    },
    {
      heading: "Gerelateerde workflows",
      paragraphs: [
        "Chat-builders vergelijken? Zie [Zet elke website om in een Lovable-, Bolt- of v0-prompt](/blog/website-to-lovable-bolt-v0-prompt), [Website klonen met Lovable](/blog/clone-website-with-lovable) en [Website klonen met Bolt.new](/blog/clone-website-with-bolt).",
        "App Router-bestandsgrenzen nodig na een builder-preview? Zie [Website-URL naar Next.js App Router-prompt](/blog/url-to-nextjs-prompt). Liever een IDE-agent? Zie [Website klonen met Cursor](/blog/clone-website-with-cursor) of [Gemini / Google AI Studio](/blog/clone-website-with-gemini).",
        "Begin opnieuw via [de tool op de homepage](/#tool) of blader de [Blog](/blog) voor meer website-naar-prompt-gidsen.",
      ],
    },
  ],
  faq: [
    {
      question: "Hoe kloon ik een website met Base44 via een URL?",
      answer:
        "Plak een openbare URL in LinkToPrompt, kies Herbouwen of Het ontwerp kopiëren, kopieer de Markdown-prompt (en optionele volledige pagina-screenshot), plak in Base44’s prompt of AI-chat, en itereren sectie voor sectie met checklist-antwoorden.",
    },
    {
      question: "Kan Base44 zelf vanuit een bestaande URL starten?",
      answer:
        "Base44 documenteert een pad om te starten vanuit een bestaande URL die je bezit en die te verfijnen. Voor een openbare referentiepagina die je niet beheert, genereer eerst een LinkToPrompt-briefing zodat labels en sectievolgorde verankerd blijven wanneer je in Base44 plakt.",
    },
    {
      question: "Moet de screenshot slagen?",
      answer:
        "Nee. LinkToPrompt genereert de tekstprompt ook wanneer de screenshot niet beschikbaar is. Voeg de afbeelding bij wanneer je die hebt; anders ga verder met tekst en noteer visuele gaten zelf.",
    },
    {
      question: "Welke LinkToPrompt-modus moet ik voor Base44 gebruiken?",
      answer:
        "Gebruik Herbouwen voor structuur en CTA’s; Design voor tokens en visuele hiërarchie. Veel workflows draaien beide en voegen de secties samen vóór plakken in Base44.",
    },
    {
      question: "Is LinkToPrompt gratis en heb ik een account nodig?",
      answer:
        "LinkToPrompt is gratis in de browser zonder login. Het slaat geen URL’s, prompts of screenshots server-side op. Base44 heeft eigen account- en planvereisten—check base44.com daarvoor.",
    },
    {
      question: "Is dit hetzelfde als de branding van een andere site kopiëren?",
      answer:
        "Nee. Gebruik de workflow om layout en structuur voor je eigen project of om te leren te herbouwen. Vervang logo’s, handelsmerken en onderscheidende merkassets tenzij je toestemming hebt.",
    },
    {
      question: "Werkt dit op een JavaScript-zware SPA?",
      answer:
        "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA’s kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of docs-URL, of voeg ontbrekende regio’s handmatig toe vóór je Base44 brief.",
    },
  ],
};

export default translation;