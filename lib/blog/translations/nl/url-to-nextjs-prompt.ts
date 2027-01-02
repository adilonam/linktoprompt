import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "HTML naar Next.js Conversieprompt (gratis)",
  "description": "Ontvang een HTML-naar-Next.js-conversieprompt van elke openbare URL (App Router-bestanden, Server versus Client, Metadata) plus een optionele schermvullende schermafbeelding. Gratis hulpmiddel.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "TL;DR: wat is een conversieprompt van HTML naar Next.js van een URL?",
      "paragraphs": [
        "**TL;DR —** Een **HTML to Next.js conversion prompt** zet de geëxtraheerde HTML-signalen van een openbare pagina om in een Next.js App Router herbouwopdracht – `app/layout.tsx`, `app/page.tsx`, Server vs Client Components, Metadata API, Tailwind tokens – plus een optionele volledige pagina schermafdruk. Plak de URL op [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)), kies **Rebuild this web app** en/of **Copy the design**, genereer en vraag vervolgens Cursor, v0, Claude Code, Lovable, Bolt of GitHub Copilot voor de App Router steiger. Gratis, geen login. Als de schermafbeelding niet beschikbaar is, wordt het bestand **text prompt still works**.",
        "Het migreren van een **Lovable/Bolt/v0 preview** naar App Router is een andere handleiding: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new naar Next.js](/blog/bolt-to-nextjs-prompt). Generieke React + Tailwind zonder App Router conventies: [URL om te reageren & Tailwind prompt](/blog/url-to-tailwind-react-prompt). shadcn-eerste toewijzing: [URL naar shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "Hoe schrijf je een conversieprompt van HTML naar Next.js vanaf een website-URL?",
      "paragraphs": [
        "De meeste “rebuild this in Next.js”-chats mislukken als je alleen een kale URL plakt. Het model bedenkt routes, bedenkt kopieën en slaat App Router-grenzen over. Een LinkToPrompt-export bevriest **what the public HTML actually shows** (navigatielabels, kopvolgorde, CTA-werkwoorden en ontwerpaanwijzingen), zodat u elke band kunt toewijzen aan `layout.tsx` / `page.tsx` / gerichte componenten in plaats van te raden.",
        "Open [LinkToPrompt](https://www.linktoprompt.com/en). Plak een **public http(s) URL** waar structuur verschijnt in de initiële HTML (marketingpagina's en documenten werken meestal beter dan zware, door de klant weergegeven shells). Geef de voorkeur aan **Rebuild this web app** voor sectievolgorde en CTA's; voeg **Copy the design** toe als je kleur/type/afstandsrollen nodig hebt om uit te drukken als Tailwind thematokens of CSS-variabelen.",
        "Genereer, bekijk de prijsverlaging, corrigeer productnamen en download de optionele schermgrootte van de volledige pagina. Voeg een stapelregel toe: \"Next.js App Router, TypeScript, Tailwind CSS. Geef standaard de voorkeur aan Server Components; voeg `'use client'` alleen toe voor interactiviteit. Gebruik Metadata API voor titel/beschrijving.\" Productstroom: [Hoe het werkt](/how-it-works)."
      ],
      "bullets": [
        "Eén openbare URL / één scherm per eerste App Router-passage",
        "Herbouw voor regio's; Ontwerp voor tokens die u toewijst aan Tailwind/`@theme`",
        "Naam `app/layout.tsx`, `app/page.tsx` en componentbestanden in de stapelkop",
        "Voeg de schermvullende schermafbeelding toe wanneer de tool afbeeldingen accepteert"
      ]
    },
    {
      "heading": "Wat moet een conversieprompt van HTML naar Next.js aan de codeeragent vragen?",
      "paragraphs": [
        "Nadat u de LinkToPrompt-opdracht hebt ontvangen, vertelt u de codeeragent welke App Router-stukken hij moet produceren. Houd de vraag **architecture-shaped** (bestandsgrenzen en weergaveregels) in acht en niet verzonnen productclaims.",
        "Een praktische header ziet er als volgt uit: root `app/layout.tsx` (lettertypen, globale CSS, gedeeld chroom), `app/page.tsx` voor het scherm, standaard Server Components, Client Components alleen voor menu's/formulieren/dialogen, en `export const metadata` (of `generateMetadata`) uitgelijnd met de paginatitel/beschrijving in de briefing. Wijs kleur/type/afstandsrollen in de ontwerpmodus toe aan Tailwind hulpprogramma's of thematokens voordat u gaat polijsten.",
        "Voor Cursor bestandsgewoonten: [Kloon een website met Cursor](/blog/clone-website-with-cursor). Voor v0 → Next.js exporteren: [Kloon een website met v0](/blog/clone-website-with-v0). Voorwaarden voor specificaties: [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = gedeelde schil; `page.tsx` = de compositie van dit scherm",
        "Server Components standaard; Client Components alleen voor interactiviteit",
        "Metadata API voor titel/beschrijving van de bevroren opdracht",
        "Alleen nepgegevens; geen auth of live API's bij de eerste doorgang"
      ]
    },
    {
      "heading": "HTML naar Next.js conversieprompt (sjabloon kopiëren en plakken)",
      "paragraphs": [
        "Gebruik dit als een herbruikbare **HTML to Next.js conversion prompt** nadat u de LinkToPrompt-export hebt opgeschoond. Plak het blok in Cursor, Claude Code, GitHub Copilot, v0, Lovable of Bolt en voeg vervolgens de optionele schermvullende schermafbeelding toe wanneer de tool afbeeldingen accepteert.",
        "**Goal** — Converteer het referentiescherm naar een Next.js App Router demo met proefgegevens. Zorg ervoor dat de sectievolgorde en primaire CTA-labels overeenkomen met de referentiespecificatie. Bedenk geen prijzen, getuigenissen, beoordelingen, statistieken of beloningen.",
        "**Reference spec** — Plak hier de opgeschoonde LinkToPrompt Rebuild- (en optionele ontwerp)-markering. Beschouw het als normatief voor labels, hiërarchie en CTA-werkwoorden.",
        "**Visual reference** — Als er een screenshot van een volledige pagina is bijgevoegd, gebruik deze dan alleen voor de afstand, uitlijning en visueel gewicht. Geef de voorkeur aan tekstreeksen uit de prijsverlaging als ze het niet eens zijn met OCR-gissingen.",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS. Root `app/layout.tsx` voor lettertypen, globale CSS en gedeeld chroom. `app/page.tsx` voor dit scherm. Geef standaard de voorkeur aan Server Components; voeg `'use client'` alleen toe voor menu's, formulieren, dialoogvensters of andere interactiviteit. Gebruik `next/image` voor afbeeldingen en `next/link` voor interne navigatie. Wijs kleur/type/afstandsrollen in de ontwerpmodus toe aan Tailwind hulpprogramma's of thematokens.",
        "**Metadata** — Voeg `export const metadata` (of `generateMetadata`) toe, zodat de titel/beschrijving overeenkomt met de bevroren opdracht. Verzin geen SEO-claims die niet in de prompt staan.",
        "**Non-goals** — Geen authenticatie, geen live API's, geen betalingen, geen kopiëren van logo's van derden of woordmerken met handelsmerken naar de gebruikersinterface.",
        "**Process** — (1) Geef een overzicht van bestanden en componenten, (2) implementeer `layout.tsx` / `page.tsx` structureren en kopiëren, (3) bekabel `next/link` + `next/image`, (4) lijn de spatiëring uit met de schermafdruk, indien aanwezig, (5) stop en vat de mismatches samen met de acceptatielijst.",
        "**Acceptance checklist** — Primaire navigatielabels komen overeen met de specificaties; held H1 en primaire CTA komen overeen met de specificaties; aantal secties en volgordematch; Server Components standaard met alleen clienteilanden waar nodig; geen verzonnen statistieken of getuigenissen; alleen eigen merk."
      ],
      "bullets": [
        "Plak de prijsverlaging LinkToPrompt onder Referentiespecificatie voordat u om bestanden vraagt",
        "Naam `app/layout.tsx`, `app/page.tsx`, `next/image` en `next/link` in de stapelkop",
        "Eerst structuur, daarna visueel polijsten",
        "Eén openbare URL / één scherm per eerste conversiepas"
      ]
    },
    {
      "heading": "Hoe voer je de conversie uit in drie korte stappen?",
      "paragraphs": [
        "**1. Freeze the page.** Genereer een herbouw (+ optioneel ontwerp) export vanaf een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/en), bewerk productnamen en download de schermafbeelding indien beschikbaar.",
        "**2. Paste the template.** Plaats het kopieer-plakblok hierboven in uw codeertool, plaats de opgeschoonde markdown onder Referentiespecificatie en voeg de schermafbeelding toe wanneer de tool afbeeldingen accepteert.",
        "**3. Check acceptance.** Bevestig navigatielabels, H1, CTA-werkwoorden en sectievolgorde tegen de prompt voordat er een poetsbeurt wordt uitgevoerd. Breid de stopvoorwaarden uit met [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "HTML naar Next.js conversieprompt versus Lovable.dev naar Next.js — welke gids?",
      "paragraphs": [
        "Als je naar een **HTML to Next.js conversion prompt** hebt gezocht, is deze pagina het juiste startpunt: plak **any public website URL** in [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)), bevries de openbare HTML in een herbouwopdracht (+ optionele schermvullende schermafbeelding) en vraag vervolgens je codeeragent om een App Router steiger (`layout.tsx`, `page.tsx`, Server versus Client Components, Metadata API).",
        "Als u naar een **Lovable.dev to Next.js conversion prompt** (of een Bolt/v0 voorbeeld → App Router pad) hebt gezocht, gebruikt u in plaats daarvan de speciale migratiehandleidingen: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt) en [Bolt.new naar Next.js](/blog/bolt-to-nextjs-prompt). Deze beginnen met een **builder preview URL** die je al hebt gepubliceerd; deze handleiding vertrekt van een normale openbare marketing/docs/product-URL die geen Lovable/Bolt/v0-export is.",
        "In beide gevallen leest LinkToPrompt alleen **public HTML**, bouwt de tekstprompt op met OpenAI en kan een optionele schermafdruk weergeven die **not** naar OpenAI wordt gestuurd. Eerst binnen de bouwer blijven? Zie [Website naar Lovable, Bolt of v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Elke openbare HTML-URL → deze HTML naar Next.js conversiepromptgids",
        "Lovable/Bolt/v0 voorbeeld-URL → Lovable of Bolt naar Next.js handleidingen",
        "Hoe dan ook hetzelfde LinkToPrompt-hulpmiddel: plak URL → prompt (+ optionele screenshot)",
        "Gratis, geen login; tekstprompt werkt nog steeds als het maken van een screenshot mislukt"
      ]
    },
    {
      "heading": "Hoe verandert HTML/CSS versus React + Tailwind versus Next.js App Router de prompt?",
      "paragraphs": [
        "De LinkToPrompt-export is dezelfde bevroren opdracht. Het verschil is jouw **stack header and file map**. In de onderstaande tabel staat **architecture facts only**: geen ranglijsten, benchmarks of verzonnen prestatieclaims."
      ],
      "table": {
        "headers": [
          "Doelstapel",
          "Typische bestands-/uitvoerfocus",
          "Wat de prompt moet benadrukken",
          "Gerelateerde LinkToPrompt handleiding"
        ],
        "rows": [
          [
            "Statische HTML & CSS",
            "Opmaak van één pagina + stylesheet",
            "Oriëntatiepunten, klassenaamgeving, geen framework-runtime",
            "URL naar HTML- en CSS-prompt"
          ],
          [
            "Reageren + Tailwind (algemeen)",
            "Componenten + nutsklassen",
            "Componentboom, rekwisieten, nepgegevens; raamwerk-agnostisch",
            "URL naar reactie- en Tailwind-prompt"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, Server/Client-splitsing, Metagegevens",
            "Routesegment, RSC-standaardwaarden, metadata, Tailwind tokens",
            "Deze handleiding (conversieprompt HTML naar Next.js)"
          ],
          [
            "Lovable/Bolt/v0 voorbeeld → Next.js",
            "Migreer een voorbeeld-URL van een builder naar App Router",
            "Openbare preview-URL als bron; dan App Router steiger",
            "Lovable.dev tot Next.js"
          ]
        ]
      }
    },
    {
      "heading": "Wanneer moet u de optionele paginagrote schermafbeelding bijvoegen?",
      "paragraphs": [
        "Tekstvergrendelingen **labels, hierarchy, and token roles**. Een screenshot van een volledige pagina vergrendelt **visual weight**: luchtig versus compact, vaste versus vloeiende breedte, heldenuitsnede, kaartdichtheid. Voeg de afbeelding toe wanneer de codeertool multimodale invoer accepteert.",
        "**Cursor / Claude Code / GitHub Copilot:** Opslaan `references/page-spec.md` en `references/page.png`, @-vermelding beide, vereisen App Router bestandspaden en Tailwind hulpprogramma's, en acceptatiecontroles aan de hand van promptlabels.",
        "**v0 / Lovable / Bolt:** Plak een korte stapellijn + bijgesneden Rebuild/Design-blok; voeg de afbeelding toe; vraag om één scherm. Als het vastleggen mislukt, ga dan verder met de tekstprompt: LinkToPrompt blokkeert nooit het genereren van een screenshot.",
        "Schermafbeeldingen worden vastgelegd via een serverproxy voor weergave en download; ze worden **not** verzonden naar OpenAI door LinkToPrompt. Opmerkingen over het koppelen: [Screenshot om te vragen om het opnieuw opbouwen van de website](/blog/screenshot-to-prompt-website-rebuild). Gratis opnameopties: [Miniatuur van website en screenshot van startpagina](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Wat zijn de limieten van op HTML gebaseerde URL-extractie?",
      "paragraphs": [
        "LinkToPrompt leest alleen **public HTML** en voert JavaScript-zware pagina's niet volledig uit. SPA's, apps met een betaalmuur en dashboards met alleen inloggen kunnen dun worden geëxtraheerd. Geef de voorkeur aan een statische marketing-URL of voeg ontbrekende regio's handmatig toe voordat u om App Router-bestanden vraagt.",
        "OpenAI verwerkt geëxtraheerde HTML-inhoud om de tekstprompt te genereren. Optionele schermafbeeldingen zijn alleen bedoeld voor weergave/download en worden niet door LinkToPrompt naar OpenAI verzonden. Het product slaat geen URL's, aanwijzingen of schermafbeeldingen op de server op. De generatie is beperkt per IP.",
        "shadcn primitieven nodig bovenop App Router? Zie [URL tot shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Liever een generieke React-boom zonder Next.js-routes te benoemen? Zie [URL om te reageren & Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Welke gerelateerde workflows passen bij deze conversieprompt?",
      "paragraphs": [
        "Begin bij [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool). Productrondleiding: [Hoe het werkt](/how-it-works). Builder-voorbeeld → App Router: [Lovable naar Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new naar Next.js](/blog/bolt-to-nextjs-prompt). Landingsbouwers: [Prompt van bestemmingspagina vanaf een URL](/blog/landing-page-prompt-from-url). Cursor: [Kloon met Cursor](/blog/clone-website-with-cursor). Meer op de [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat is een conversieprompt van HTML naar Next.js?",
      "answer": "Het is een gestructureerde herbouwopdracht (meestal gestart vanaf een openbare URL via LinkToPrompt) die een AI-coderingstool vraagt ​​om een ​​Next.js App Router scaffold (layout.tsx, page.tsx, Server vs Client Components, Metadata API, Tailwind) op basis van geëxtraheerde openbare HTML, plus een optionele schermafbeelding van een volledige pagina."
    },
    {
      "question": "Hoe verander ik een website-URL in een Next.js App Router-prompt?",
      "answer": "Plak een openbare URL in LinkToPrompt, genereer een Rebuild- en/of Design-prompt plus een optionele schermvullende schermafbeelding, plaats een Next.js App Router + TypeScript + Tailwind stapelregel (layout.tsx, page.tsx, Server vs Client Components, Metadata API) en plak vervolgens in Cursor, v0, Claude Code, Lovable, Bolt of GitHub Copilot."
    },
    {
      "question": "Wat is LinkToPrompt?",
      "answer": "LinkToPrompt is een gratis webtool die elke openbare website-URL omzet in een AI-ready tekstprompt (vaak inclusief gestructureerde ontwerpsysteemdetails) plus een optioneel screenshot van een volledige pagina. Er is geen login vereist en er worden geen URL's, aanwijzingen of schermafbeeldingen op de server opgeslagen."
    },
    {
      "question": "Hoe verschilt dit van Lovable tot Next.js of React + Tailwind handleidingen?",
      "answer": "Deze handleiding vertrekt vanuit elke openbare website-URL en richt zich op de Next.js App Router-conventies (een conversieprompt van HTML naar Next.js). De handleiding Lovable naar Next.js is specifiek bedoeld voor het migreren van een voorbeeld-URL Lovable/Bolt/v0. De React + Tailwind-gids blijft raamwerk-agnostisch wat betreft routering en metadata."
    },
    {
      "question": "Ik heb gezocht naar een conversieprompt van Lovable.dev naar Next.js. Is dit de juiste pagina?",
      "answer": "Gebruik deze pagina voor een conversieprompt van HTML naar Next.js vanaf elke openbare website-URL. Voor een Lovable.dev (of Bolt/v0) voorbeeld-URL die u al hebt gepubliceerd, gebruikt u in plaats daarvan de speciale hulplijnen Lovable tot Next.js of Bolt tot Next.js. Beide workflows starten in LinkToPrompt op de startpaginatool."
    },
    {
      "question": "Heb ik de schermafbeelding van de volledige pagina nodig voor een Next.js-rebuild?",
      "answer": "Nee. De tekstprompt wordt zelf gegenereerd uit openbare HTML. De optionele schermafbeelding helpt bij de afstand en het visuele gewicht. Als het vastleggen mislukt, gaat u verder met de tekstprompt."
    },
    {
      "question": "Moet ik het ontwerp opnieuw opbouwen of kopiëren voor Next.js App Router?",
      "answer": "Gebruik Rebuild voor sectievolgorde, oriëntatiepunten en CTA's die u toewijst aan pagina- en componentbestanden. Gebruik Kopieer het ontwerp voor kleur-, type- en spatiëringrollen die u toewijst aan Tailwind thematokens of CSS-variabelen. Veel teams voegen beide samen in één referentiebestand."
    },
    {
      "question": "Zal dit werken op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest openbare HTML en voert pagina JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geef de voorkeur aan een meer statische openbare URL of voeg ontbrekende regio's handmatig toe voordat u hierom vraagt."
    },
    {
      "question": "Kan ik de opnieuw opgebouwde gebruikersinterface verzenden met de branding van de referentiesite?",
      "answer": "Nee. Gebruik de workflow voor structuur en hiërarchie voor uw eigen project of om te leren. Vervang logo's, handelsmerken en onderscheidende merkmiddelen, tenzij u toestemming heeft."
    },
    {
      "question": "Wat moet een conversieprompt van HTML naar Next.js bevatten?",
      "answer": "Een duidelijke App Router stack header (layout.tsx, page.tsx, Server vs Client Components, Metadata API), next/image en next/link verwachtingen, Tailwind of thema-token mapping, niet-doelen (geen auth/live API's), de opgeschoonde LinkToPrompt referentieprijsverlaging en een acceptatiechecklist gekoppeld aan labels in die briefing."
    },
    {
      "question": "Moet ik next/image en next/link gebruiken in de eerste conversiepas?",
      "answer": "Ja, wanneer de codeertool een echte App Router-scaffold genereert. Vraag om next/image voor bitmap-items en next/link voor interne routes, zodat de eerste passage de Next.js-conventies volgt in plaats van onbewerkte img/a-tags, tenzij je opzettelijk alleen een prototype van statische HTML maakt."
    },
    {
      "question": "Waarin verschilt de kopieer-plaksjabloon van het simpelweg plakken van een URL in Cursor?",
      "answer": "Een kale URL verlaat het model om routes te bedenken en te kopiëren. De sjabloon bevriest openbare HTML-labels van LinkToPrompt, geeft App Router-bestanden een naam en stelt acceptatiecontroles in, zodat de agent één scherm opnieuw opbouwt in plaats van een app met meerdere pagina's te raden."
    }
  ]
};

export default translation;
