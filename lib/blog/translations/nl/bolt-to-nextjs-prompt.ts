import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Bolt.new naar Next.js Conversie Prompt",
  "description": "Bolt.new naar Next.js conversie prompt: plak een openbare Bolt preview URL in LinkToPrompt voor AI Markdown + optionele screenshot, en scaffold vervolgens App Router.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: wat is een Bolt.new naar Next.js conversie prompt?",
      "paragraphs": [
        "**TL;DR —** Een **Bolt.new naar Next.js conversie prompt** begint met het plakken van je **openbare Bolt preview URL** in [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)). Je krijgt een AI-klaar Markdown overzicht van de zichtbare pagina plus een **optionele volledige pagina screenshot**. Bewerk in een Next.js App Router stack regel, en plak vervolgens in Cursor, Claude Code of Copilot om `app/layout.tsx` / `app/page.tsx` te scaffolden. Gratis, geen inlog vereist. Als de capture mislukt, werkt de **tekstprompt nog steeds**.",
        "Dit is **geen** Bolt bron-exporteur. LinkToPrompt leest **openbare HTML**, bouwt het overzicht met OpenAI, en laat codegeneratie over aan je agent. Lovable-eerste broer: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt). Elke-URL App Router herbouwen (geen builder migratie): [HTML naar Next.js conversie prompt](/blog/url-to-nextjs-prompt). Bolt plak-in-bouwer pad: [Clone een website met Bolt.new](/blog/clone-website-met-bolt)."
      ]
    },
    {
      "heading": "Wanneer moet je een Bolt.new preview migreren naar Next.js App Router?",
      "paragraphs": [
        "Bolt is geweldig voor snelle UI prototypes. Teams willen vaak een **repo die ze bezitten**: App Router routes, gedeelde componenten, CI, en controle over de uitrol op Vercel of elders. Exportknoppen en 'download code' opties variëren per bouwer en plan; een bevroren **pagina-vormige prompt** helpt nog steeds, zelfs als je al enkele gegenereerde bestanden hebt.",
        "Gebruik dit pad wanneer je geeft om **het overeenkomen met de live Bolt preview**—sectievolgorde, labels, CTA's, en lay-out aanwijzingen—binnen een nieuwe of bestaande Next.js codebase. Sla het over als de demo alleen binnen Bolt moet blijven."
      ],
      "bullets": [
        "Je hebt een openbare Bolt.new (of vergelijkbare bouwer) preview URL",
        "Je wilt Next.js App Router + TypeScript + Tailwind als de doelstack",
        "Je zult de prompt bewerken voordat je een agent vraagt om bestanden te schrijven",
        "Je accepteert dat backends, auth, en verborgen JS-logica buiten scope zijn"
      ]
    },
    {
      "heading": "Hoe zet je een Bolt.new URL om in een Next.js conversie prompt?",
      "paragraphs": [
        "**1. Publiceer of open de preview.** Gebruik een openbare http(s) URL waar belangrijke tekst verschijnt zonder inloggen. Privé werkruimtes en localhost vallen buiten scope voor LinkToPrompt.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool), plak de Bolt preview URL, kies **Herbouw deze webapp**, stel de doeltool in op **Cursor** (of **algemeen**), en houd de optionele screenshot ingeschakeld als je van plan bent een afbeelding bij te voegen. Genereer, en kijk snel naar ontbrekende hero tekst, verkeerde navigatielabels, of rommelige voetteksten.",
        "**3. Bewerk voor Next.js App Router.** Voeg een korte stackblok toe met de naam `app/layout.tsx`, `app/page.tsx`, Server Components standaard, Client Components alleen voor interactiviteit, Metadata API, TypeScript, en Tailwind. Lijst **niet-doelen**: geen auth, alleen mockdata, geen uitgevonden statistieken of getuigenissen.",
        "**4. Scaffold in je agent.** In Cursor, Claude Code, of GitHub Copilot agentmodus, open een lege (of bestaande) App Router repo. Plak de opgeschoonde prompt en voeg de screenshot toe wanneer de tool afbeeldingen accepteert. Vraag eerst om een plan—routes, componenten, mock fixtures—dan implementatie.",
        "**5. Itereer met checklist verschillen.** Vergelijk navigatielabels en CTA werkwoorden met de prompt. Reageer met mismatches (“Feature grid is drie kaarten, niet vier”) in plaats van “maak het dichterbij.” Structuur eerst; visuele afwerking tweede tegen de screenshot."
      ],
      "bullets": [
        "Eén Bolt scherm of landing per eerste App Router pass",
        "Bewerkte markdown in-repo (bijvoorbeeld `reference/bolt-preview.md`)",
        "Screenshot optioneel; tekstprompt is vereist",
        "Acceptatiecriteria voor polish passes"
      ]
    },
    {
      "heading": "Hoe ziet een kopieerbare Bolt.new → Next.js prompt template eruit?",
      "paragraphs": [
        "Nadat je de LinkToPrompt export hebt gegenereerd en bijgesneden, plak je een header zoals deze boven de herbouwingen, en @-noem het bestand in je agent:"
      ],
      "bullets": [
        "Doel: Herbouw deze openbare Bolt preview als Next.js App Router + Tailwind; alleen mockdata",
        "Stack: TypeScript; `app/layout.tsx` (lettertypen, globale CSS, chrome); `app/page.tsx` voor dit scherm; Server Components standaard; `'use client'` alleen voor menu's/formulieren/dialogen; Metadata API voor titel/beschrijving uit dit overzicht",
        "Niet-doelen: auth, betalingen, echte API's, CMS, pixel-perfect animatie, uitgevonden getuigenissen of metrics",
        "Referentie: plak de LinkToPrompt Herbouw banden (nav, hero, secties, CTA's, footer) onder `## Referentie specificatie`",
        "Tokens: primaire/secundaire kleurrollen en lettertypefamilies indien aanwezig; anders onbekenden noteren",
        "Acceptatie: sectievolgorde komt overeen; H1 en primaire CTA strings komen overeen; geen uitgevonden statistieken"
      ]
    },
    {
      "heading": "Hoe verschilt Bolt → Next.js van Lovable → Next.js of HTML → Next.js?",
      "paragraphs": [
        "De LinkToPrompt export is hetzelfde soort bevroren overzicht. Het verschil is **van welke URL je begint** en hoe je de migratie kadert. Verwerk alleen feiten—geen ranglijsten."
      ],
      "table": {
        "headers": [
          "Gids",
          "Typische bron URL",
          "Primaire vraag",
          "Gerelateerd bericht"
        ],
        "rows": [
          [
            "Bolt.new → Next.js",
            "Openbare Bolt preview / deploy URL",
            "Migreer bouwer preview naar App Router repo die je bezit",
            "Deze gids"
          ],
          [
            "Lovable.dev → Next.js",
            "Openbare Lovable preview URL",
            "Zelfde migratiepatroon; Lovable-eerste formulering",
            "Lovable.dev naar Next.js"
          ],
          [
            "HTML → Next.js (elke URL)",
            "Elke openbare marketing/docs URL",
            "App Router herbouwen overzicht van openbare HTML (niet bouwer-specifiek)",
            "HTML naar Next.js conversie prompt"
          ],
          [
            "Clone binnen Bolt",
            "Concurrent of referentie site URL",
            "Blijf in Bolt.new en herbouw secties daar",
            "Clone een website met Bolt.new"
          ]
        ]
      }
    },
    {
      "heading": "Wat zijn de eerlijke limieten van deze conversieworkflow?",
      "paragraphs": [
        "LinkToPrompt beschrijft de **zichtbare openbare pagina**. Het exporteert **geen** Bolt projectbron, serveracties, databaseschema's, of eigendomsconfiguraties van de bouwer. Het draait **geen** JavaScript-zware shells volledig; SPAs kunnen dun extracten—geef de voorkeur aan een marketing of docs URL, of voeg ontbrekende regio's handmatig toe.",
        "De optionele volledige pagina screenshot is alleen visuele gronding. Screenshots worden **niet** naar OpenAI gestuurd door LinkToPrompt; OpenAI verwerkt geëxtraheerde HTML-inhoud voor de tekstprompt. LinkToPrompt slaat geen URL's, prompts of screenshots server-side op.",
        "Auteursrecht, handelsmerken en handelsdressing blijven van toepassing. Herbouwen met je eigen productidentiteit tenzij je rechten hebt op de referentie UI en tekst."
      ]
    },
    {
      "heading": "Welke gerelateerde workflows passen bij een Bolt naar Next.js prompt?",
      "paragraphs": [
        "Begin bij [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool). Lovable broer: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt). Elke-URL App Router: [HTML naar Next.js](/blog/url-to-nextjs-prompt). Blijf in Bolt: [Clone met Bolt.new](/blog/clone-website-met-bolt). Cursor gewoonten: [Clone met Cursor](/blog/clone-website-met-cursor). Specificatie stopvoorwaarden: [Prompt engineering voor AI coding tools](/blog/prompt-engineering-ai-coding-tools). Meer op de [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat is een Bolt.new naar Next.js conversie prompt?",
      "answer": "Het is een AI-klaar Markdown overzicht van een openbare Bolt preview pagina—gegenereerd door de live URL in LinkToPrompt te plakken—plus een optionele volledige pagina screenshot. Je plakt dat overzicht in Cursor of een andere agent en vraagt het om Next.js App Router + Tailwind te scaffolden. Het is geen download van Bolt's private source."
    },
    {
      "question": "Hoe krijg ik een Bolt naar Next.js conversie prompt?",
      "answer": "Publiceer of open de openbare Bolt preview URL, plak deze in LinkToPrompt met Herbouw modus, kopieer de Markdown, voeg een Next.js App Router + TypeScript + Tailwind stack regel toe (layout.tsx, page.tsx, Server vs Client, Metadata API), en plak deze vervolgens in Cursor, Claude Code, of Copilot en vraag om een plan voordat je bestanden aanmaakt."
    },
    {
      "question": "Kan LinkToPrompt mijn Bolt.new broncode exporteren?",
      "answer": "Nee. Het haalt openbare HTML op en genereert een AI-klaar tekstprompt (plus een optionele volledige pagina screenshot). Je coderingsagent gebruikt dat overzicht om Next.js te scaffolden—het ontvangt geen private projectbestanden van de bouwer."
    },
    {
      "question": "Moet de screenshot slagen om Bolt naar Next.js te converteren?",
      "answer": "Nee. De tekstprompt wordt op zichzelf gegenereerd. Voeg de volledige pagina screenshot toe wanneer beschikbaar voor ruimte en visueel gewicht; als de capture mislukt, ga dan verder met de markdown en noteer visuele hiaten zelf."
    },
    {
      "question": "Hoe verschilt dit van de Lovable naar Next.js of HTML naar Next.js gidsen?",
      "answer": "Deze gids begint vanaf een Bolt.new preview URL en richt zich op App Router migratie. De Lovable gids is Lovable-eerste met hetzelfde idee. De HTML naar Next.js gids is voor elke openbare website URL wanneer je geen specifieke bouwer preview migreert."
    },
    {
      "question": "Zal dit auth, databases of API-routes van Bolt recreëren?",
      "answer": "Nee. De prompt beschrijft wat zichtbaar is op de openbare pagina. Lijst niet-doelen (geen auth, alleen mockdata) zodat de agent geen halve backend uitvindt. Verbind echte data in een latere pass."
    },
    {
      "question": "Werkt dit ook voor Lovable en v0 previews?",
      "answer": "Ja. Elke openbare preview URL kan op dezelfde manier worden geplakt. Geef de voorkeur aan de Lovable-specifieke gids wanneer je formuleringen en zoekwoorden Lovable-eerste zijn; gebruik deze gids wanneer Bolt.new de bron is."
    }
  ]
};

export default translation;
