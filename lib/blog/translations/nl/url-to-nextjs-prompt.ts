import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "HTML-naar-Next.js-conversieprompt (van elke URL)",
  "description": "HTML-naar-Next.js-conversieprompt van elke openbare URL: App Router-brief (layout.tsx, page.tsx, Server vs Client) plus optionele full-page screenshot. Gratis.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "TL;DR: wat is een HTML-naar-Next.js-conversieprompt vanaf een URL?",
      "paragraphs": [
        "**TL;DR —** Een **HTML-naar-Next.js-conversieprompt** zet de geëxtraheerde HTML-signalen van een openbare pagina om in een Next.js App Router-rebuildbrief—`app/layout.tsx`, `app/page.tsx`, Server vs Client Components, Metadata API, Tailwind-tokens—plus een optionele full-page screenshot. Plak de URL op [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)), kies **Deze webapp herbouwen** en/of **Het ontwerp kopiëren**, genereer en vraag Cursor, v0, Claude Code, Lovable, Bolt of GitHub Copilot om het App Router-skelet. Gratis, geen login. Is de screenshot niet beschikbaar, dan **werkt de tekstprompt nog steeds**.",
        "Een **Lovable/Bolt/v0-preview** naar App Router migreren is een andere gids: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new naar Next.js](/blog/bolt-to-nextjs-prompt). Generiek React + Tailwind zonder App Router-conventies: [URL naar React & Tailwind-prompt](/blog/url-to-tailwind-react-prompt). shadcn-first mapping: [URL naar shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "Hoe schrijf je een HTML-naar-Next.js-conversieprompt vanaf een website-URL?",
      "paragraphs": [
        "De meeste «bouw dit opnieuw in Next.js»-chats mislukken als je alleen een kale URL plakt. Het model verzint routes, verzint copy en slaat App Router-grenzen over. Een LinkToPrompt-export bevriest **wat de openbare HTML echt laat zien**—nav-labels, kopvolgorde, CTA-werkwoorden en design-signalen—zodat je elk blok kunt mappen naar `layout.tsx` / `page.tsx` / gerichte componenten in plaats van te gokken.",
        "Open [LinkToPrompt](https://www.linktoprompt.com/en). Plak een **openbare http(s)-URL** waar structuur in de initiële HTML staat (marketingpagina’s en docs werken meestal beter dan zware client-rendered shells). Kies bij voorkeur **Deze webapp herbouwen** voor sectievolgorde en CTA’s; voeg **Het ontwerp kopiëren** toe wanneer je kleur/type/spacing-rollen nodig hebt als Tailwind-themetokens of CSS-variabelen.",
        "Genereer, scan de markdown, corrigeer productnamen en download de optionele full-page screenshot. Zet er een stackregel voor: „Next.js App Router, TypeScript, Tailwind CSS. Standaard Server Components; `'use client'` alleen voor interactiviteit. Metadata API voor titel/beschrijving.” Productflow: [Hoe het werkt](/how-it-works)."
      ],
      "bullets": [
        "Eén openbare URL / één scherm per eerste App Router-pass",
        "Rebuild voor regio’s; Design voor tokens die je naar Tailwind/`@theme` mapt",
        "Noem `app/layout.tsx`, `app/page.tsx` en componentbestanden in de stackheader",
        "Voeg de full-page screenshot toe wanneer de tool afbeeldingen accepteert"
      ]
    },
    {
      "heading": "Wat moet een HTML-naar-Next.js-conversieprompt de coding-agent vragen?",
      "paragraphs": [
        "Na de LinkToPrompt-brief geef je de coding-agent aan welke App Router-onderdelen te produceren. Houd het verzoek **architectuurvormig**—bestandsgrenzen en renderregels—geen verzonnen productclaims.",
        "Een praktische header: root `app/layout.tsx` (fonts, globale CSS, gedeelde chrome), `app/page.tsx` voor het scherm, standaard Server Components, Client Components alleen voor menu’s/formulieren/dialogen, en `export const metadata` (of `generateMetadata`) afgestemd op titel/beschrijving in de brief. Map Design-modus kleur/type/spacing-rollen naar Tailwind-utilities of themetokens vóór je polijst.",
        "Voor Cursor-bestandsgewoonten: [Website klonen met Cursor](/blog/clone-website-with-cursor). Voor v0 → Next.js-export: [Website klonen met v0](/blog/clone-website-with-v0). Spec-stopvoorwaarden: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = gedeelde shell; `page.tsx` = compositie van dit scherm",
        "Server Components standaard; Client Components alleen voor interactiviteit",
        "Metadata API voor titel/beschrijving uit de bevroren brief",
        "Alleen mockdata; geen auth of live API’s in de eerste pass"
      ]
    },
    {
      "heading": "HTML-naar-Next.js-conversieprompt (kopieer-plaksjabloon)",
      "paragraphs": [
        "Gebruik dit als herbruikbare **HTML-naar-Next.js-conversieprompt** nadat je de LinkToPrompt-export hebt opgeschoond. Plak het blok in Cursor, Claude Code, GitHub Copilot, v0, Lovable of Bolt, en voeg de optionele volledige pagina-screenshot toe wanneer de tool afbeeldingen accepteert.",
        "**Doel** — Zet het referentiescherm om in een Next.js App Router-demo met mockdata. Volg sectievolgorde en primaire CTA-labels uit de referentiespecificatie. Verzin geen prijzen, testimonials, ratings, metrics of awards.",
        "**Referentiespecificatie** — Plak hier de opgeschoonde LinkToPrompt Rebuild- (en optionele Design-) markdown. Behandel die als normatief voor labels, hiërarchie en CTA-werkwoorden.",
        "**Visuele referentie** — Als een volledige pagina-screenshot is bijgevoegd, gebruik die alleen voor spacing, uitlijning en visueel gewicht. Verkies tekststrings uit de markdown wanneer ze niet overeenkomen met OCR-gissingen.",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS. Root `app/layout.tsx` voor fonts, globale CSS en gedeelde chrome. `app/page.tsx` voor dit scherm. Standaard Server Components; `'use client'` alleen voor menu’s, formulieren, dialogen of andere interactiviteit. Gebruik `next/image` voor afbeeldingen en `next/link` voor interne navigatie. Map Design-modus kleur/type/spacing-rollen naar Tailwind-utilities of themetokens.",
        "**Metadata** — Voeg `export const metadata` (of `generateMetadata`) toe zodat titel/beschrijving overeenkomen met de bevroren briefing. Verzin geen SEO-claims die niet in de prompt staan.",
        "**Niet-doelen** — Geen authenticatie, geen live API’s, geen betalingen, geen logo’s van derden of gedeponeerde woordmerken in de UI kopiëren.",
        "**Proces** — (1) Bestanden en componenten schetsen, (2) `layout.tsx` / `page.tsx`-structuur en copy implementeren, (3) `next/link` + `next/image` aansluiten, (4) spacing afstemmen op de screenshot indien aanwezig, (5) stoppen en mismatches tegen de acceptatielijst samenvatten.",
        "**Acceptatiechecklist** — Primaire nav-labels komen overeen met de spec; hero H1 en primaire CTA komen overeen met de spec; aantal en volgorde van secties komen overeen; Server Components standaard met Client-eilanden alleen waar nodig; geen verzonnen stats of testimonials; alleen eigen branding."
      ],
      "bullets": [
        "Plak LinkToPrompt-markdown onder Referentiespecificatie vóór je om bestanden vraagt",
        "Noem `app/layout.tsx`, `app/page.tsx`, `next/image` en `next/link` in de stackheader",
        "Structuur eerst, visuele polish tweede",
        "Eén openbare URL / één scherm per eerste conversiepass"
      ]
    },
    {
      "heading": "Hoe voer je de conversie uit in drie korte stappen?",
      "paragraphs": [
        "**1. Bevries de pagina.** Genereer een Rebuild- (+ optionele Design-) export van een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/en), corrigeer productnamen en download de screenshot indien beschikbaar.",
        "**2. Plak het sjabloon.** Zet het kopieer-plakblok hierboven in je codingtool, voeg de opgeschoonde markdown in onder Referentiespecificatie en voeg de screenshot toe wanneer de tool afbeeldingen accepteert.",
        "**3. Controleer acceptatie.** Bevestig nav-labels, H1, CTA-werkwoorden en sectievolgorde tegen de prompt vóór een polish-pass. Breid stopcondities uit met [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Hoe verandert de prompt tussen HTML/CSS, React + Tailwind en Next.js App Router?",
      "paragraphs": [
        "De LinkToPrompt-export is dezelfde bevroren brief. Het verschil is je **stackheader en bestandskaart**. De tabel hieronder noemt **alleen architectuurfacts**—geen rankings, benchmarks of verzonnen performanceclaims."
      ],
      "table": {
        "headers": [
          "Doelstack",
          "Typische bestand- / outputfocus",
          "Waar de prompt op moet hameren",
          "Gerelateerde LinkToPrompt-gids"
        ],
        "rows": [
          [
            "Statische HTML & CSS",
            "Enkele pagina-markup + stylesheet",
            "Landmarks, klassennamen, geen framework-runtime",
            "URL naar HTML & CSS-prompt"
          ],
          [
            "React + Tailwind (generiek)",
            "Componenten + utility-classes",
            "Componentenboom, props, mockdata; framework-agnostisch",
            "URL naar React & Tailwind-prompt"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, Server/Client-split, Metadata",
            "Routesegment, RSC-defaults, metadata, Tailwind-tokens",
            "Deze gids (HTML-naar-Next.js-conversieprompt)"
          ],
          [
            "Lovable/Bolt/v0-preview → Next.js",
            "Builder-preview-URL naar App Router migreren",
            "Openbare preview-URL als bron; daarna App Router-skelet",
            "Lovable.dev naar Next.js"
          ]
        ]
      }
    },
    {
      "heading": "Wanneer de optionele full-page screenshot bijvoegen?",
      "paragraphs": [
        "Tekst vergrendelt **labels, hiërarchie en tokenrollen**. Een full-page screenshot vergrendelt **visueel gewicht**—luchtig vs dicht, vaste vs vloeiende breedte, hero-crop, kaartdichtheid. Voeg de afbeelding toe wanneer de codingtool multimodale input accepteert.",
        "**Cursor / Claude Code / GitHub Copilot:** Sla `references/page-spec.md` en `references/page.png` op, @-vermeld beide, eis App Router-paden en Tailwind-utilities, en acceptatiechecks tegen promptlabels.",
        "**v0 / Lovable / Bolt:** Plak een korte stackregel + ingekort Rebuild/Design-blok; voeg de afbeelding toe; vraag één scherm. Mislukt de capture, ga door met de tekstprompt—LinkToPrompt blokkeert generatie nooit op screenshotsucces.",
        "Screenshots worden via een serverproxy vastgelegd voor weergave en download; ze worden door LinkToPrompt **niet** naar OpenAI gestuurd. Pairing-notities: [Screenshot naar prompt voor website-rebuilds](/blog/screenshot-to-prompt-website-rebuild). Gratis capture-opties: [Website-thumbnail & homepage-screenshot](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Wat zijn de grenzen van HTML-gebaseerde URL-extractie?",
      "paragraphs": [
        "LinkToPrompt leest alleen **openbare HTML** en voert JavaScript-zware pagina’s niet volledig uit. SPA’s, paywall-apps en login-only dashboards kunnen dun extraheren—kies bij voorkeur een statische marketing-URL of voeg ontbrekende regio’s handmatig toe vóór je om App Router-bestanden vraagt.",
        "OpenAI verwerkt geëxtraheerde HTML om de tekstprompt te genereren. Optionele screenshots zijn alleen voor weergave/download en worden door LinkToPrompt niet naar OpenAI gestuurd. Het product slaat geen URL’s, prompts of screenshots server-side op. Generatie is per IP rate-limited.",
        "shadcn-primitives boven App Router nodig? Zie [URL naar shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Liever een generieke React-boom zonder Next.js-routes te noemen? Zie [URL naar React & Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Welke gerelateerde workflows passen bij deze conversieprompt?",
      "paragraphs": [
        "Begin op [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool). Producttour: [Hoe het werkt](/how-it-works). Lovable-preview → App Router: [Lovable naar Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new naar Next.js](/blog/bolt-to-nextjs-prompt). Landing-builders: [Landingpage-prompt vanaf URL](/blog/landing-page-prompt-from-url). Cursor: [Klonen met Cursor](/blog/clone-website-with-cursor). Meer op de [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat is een HTML-naar-Next.js-conversieprompt?",
      "answer": "Een gestructureerde rebuildbrief—meestal gestart vanaf een openbare URL via LinkToPrompt—die een AI-codingtool vraagt om een Next.js App Router-skelet (layout.tsx, page.tsx, Server vs Client Components, Metadata API, Tailwind) op basis van geëxtraheerde openbare HTML, plus optionele full-page screenshot."
    },
    {
      "question": "Hoe maak ik van een website-URL een Next.js App Router-prompt?",
      "answer": "Plak een openbare URL in LinkToPrompt, genereer een Rebuild- en/of Design-prompt plus optionele full-page screenshot, zet er een Next.js App Router + TypeScript + Tailwind-stackregel voor (layout.tsx, page.tsx, Server vs Client Components, Metadata API) en plak in Cursor, v0, Claude Code, Lovable, Bolt of GitHub Copilot."
    },
    {
      "question": "Wat is LinkToPrompt?",
      "answer": "LinkToPrompt is een gratis webtool die elke openbare website-URL omzet in een AI-klare tekstprompt (vaak met gestructureerde design-systemdetails) plus optionele full-page screenshot. Geen login vereist; slaat geen URL’s, prompts of screenshots server-side op."
    },
    {
      "question": "Hoe verschilt dit van Lovable-naar-Next.js- of React + Tailwind-gidsen?",
      "answer": "Deze gids start vanaf elke openbare website-URL en richt zich op Next.js App Router-conventies (een HTML-naar-Next.js-conversieprompt). De Lovable-naar-Next.js-gids is specifiek voor migreren van een Lovable/Bolt/v0-preview-URL. De React + Tailwind-gids blijft framework-agnostisch over routing en Metadata."
    },
    {
      "question": "Heb ik de full-page screenshot nodig voor een Next.js-rebuild?",
      "answer": "Nee. De tekstprompt wordt alleen uit openbare HTML gegenereerd. De optionele screenshot helpt bij spacing en visueel gewicht. Mislukt de capture, ga door met de tekstprompt."
    },
    {
      "question": "Rebuild of Het ontwerp kopiëren voor Next.js App Router?",
      "answer": "Rebuild voor sectievolgorde, landmarks en CTA’s die je naar pagina- en componentbestanden mapt. Het ontwerp kopiëren voor kleur-, type- en spacing-rollen die je naar Tailwind-themetokens of CSS-variabelen mapt. Veel teams voegen beide samen in één referentiebestand."
    },
    {
      "question": "Werkt dit op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit; SPA’s kunnen dun extraheren. Kies bij voorkeur een statischere openbare URL of voeg ontbrekende regio’s handmatig toe vóór je prompt."
    },
    {
      "question": "Kan ik de herbouwde UI met branding van de referentiesite uitrollen?",
      "answer": "Nee. Gebruik de workflow voor structuur en hiërarchie voor je eigen project of om te leren. Vervang logo’s, handelsmerken en onderscheidende merkassets tenzij je toestemming hebt."
    },
    {
      "question": "Wat moet een HTML-naar-Next.js-conversieprompt bevatten?",
      "answer": "Een duidelijke App Router-stackheader (layout.tsx, page.tsx, Server vs Client Components, Metadata API), verwachtingen voor next/image en next/link, Tailwind- of themetoken-mapping, niet-doelen (geen auth/live API’s), de opgeschoonde LinkToPrompt-referentiemarkdown, en een acceptatiechecklist gekoppeld aan labels in die briefing."
    },
    {
      "question": "Moet ik next/image en next/link gebruiken in de eerste conversiepass?",
      "answer": "Ja wanneer de codingtool een echt App Router-skelet genereert. Vraag om next/image voor bitmap-assets en next/link voor interne routes zodat de eerste pass Next.js-conventies volgt in plaats van kale img/a-tags—tenzij je bewust alleen statische HTML prototypt."
    },
    {
      "question": "Hoe verschilt het kopieer-plaksjabloon van alleen een URL in Cursor plakken?",
      "answer": "Een kale URL laat het model routes en copy verzinnen. Het sjabloon bevriest openbare-HTML-labels uit LinkToPrompt, noemt App Router-bestanden en zet acceptatiechecks zodat de agent één scherm herbouwt in plaats van een meerpagina-app te gokken."
    }
  ]
};

export default translation;
