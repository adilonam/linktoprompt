import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL naar HTML- en CSS-prompt: elke website omzetten in schone statische code (+ screenshot)",
  "description": "Zet elke openbare website-URL om in een schone HTML- en CSS-AI-prompt plus optionele full-page screenshot—semantische markup, CSS custom properties en responsive layout voor ChatGPT, Claude, Cursor of elke coding-agent.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Kort antwoord: URL → schone HTML- en CSS-prompt (+ screenshot)",
      "paragraphs": [
        "Om een **openbare website-URL met AI om te zetten in schone HTML en CSS**, plak je de URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de homepage-tool](/#tool)). Je krijgt een **tekstprompt** die structuur, labels en layoutsignalen uit openbare HTML vastlegt, plus een **optionele full-page screenshot**. Plak beide in ChatGPT, Claude, Cursor of een andere coding-agent en vraag om **semantische HTML + plain CSS**—geen framework-stack—tenzij je dat bewust wilt.",
        "Gebruik **Rebuild deze webapp** als je sectievolgorde, landmarks en CTA’s nodig hebt. Gebruik **Kopieer het design** als je vooral kleuren, typ-rollen en spacing nodig hebt om als CSS custom properties uit te drukken. Is de screenshot niet beschikbaar, dan **werkt de tekstprompt nog steeds**.",
        "Liever React + Tailwind? Zie [Website-URL naar React & Tailwind](/blog/url-to-tailwind-react-prompt). Builder-preview naar App Router? Zie [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt). Extractiebasics: [Website omzetten in AI-prompt](/blog/turn-website-into-ai-prompt). Designtokens: [Websitekleuren en -fonts met AI kopiëren](/blog/copy-website-design-system-ai). Visuele pairing: [Screenshot naar prompt voor website-rebuilds](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Waarom «zet deze site om naar HTML/CSS» faalt zonder bevroren brief",
      "paragraphs": [
        "De meeste chatmodellen kunnen een live pagina midden in een gesprek niet betrouwbaar crawlen. Een kale URL of «clone deze pagina in HTML en CSS» levert generieke kaartgrids, verzonnen statistieken en markup die de referentiehiërarchie negeert. Een LinkToPrompt-export legt vast **wat de openbare HTML echt toont**—nav-labels, kopvolgorde, knopwerkwoorden—zodat je stackregel («één HTML-bestand + één CSS-bestand, geen framework») iets concreets heeft om op te mappen.",
        "De optionele full-page screenshot verankert visueel gewicht: compact vs luchtig, vaste vs vloeiende breedte, hero-crop. Combineer tekst (labels en hiërarchie) met beeld (spacing en look). Hoe LinkToPrompt end-to-end werkt: [Hoe het werkt](/how-it-works).",
        "Eerlijke grenzen: LinkToPrompt leest **alleen openbare HTML** en voert JavaScript-zware apps niet volledig uit; slaat URLs, prompts of screenshots niet server-side op; OpenAI verwerkt geëxtraheerde inhoud voor de tekstprompt; screenshots worden door LinkToPrompt niet naar OpenAI gestuurd."
      ],
      "bullets": [
        "Eén openbare URL / één scherm per eerste HTML- en CSS-pass",
        "Bewerkt LinkToPrompt-markdown als bewijs; jouw stack erbovenop",
        "Optionele full-page screenshot voor spacing en visueel gewicht",
        "Vervang logo’s, handelsmerken en opvallend merk van derden vóór je live gaat"
      ]
    },
    {
      "heading": "Stap voor stap: openbare URL → HTML- en CSS-prompt + screenshot",
      "paragraphs": [
        "**1. Kies één openbaar scherm.** Geef de voorkeur aan marketing-, docs- of landing-URL’s waar koppen en CTA’s in de initiële HTML staan. Zwaar client-side gerenderde shells extraheren vaak dun.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool). Modus: **Rebuild deze webapp** voor regio’s en CTA’s en/of **Kopieer het design** voor kleur/typ-rollen die je als CSS-variabelen uitdrukt. Doel: **ChatGPT**, **Claude**, **Cursor** of **generic**. Houd de optionele screenshot aan.",
        "**3. Bewerk tot een statische HTML- en CSS-brief.** Zet stackregels vooraan: «Enkel `index.html` + `styles.css`. Semantische landmarks (`header`, `main`, `nav`, `section`, `footer`). CSS custom properties voor kleuren en typografie. Responsive CSS Grid / Flexbox. Geen React, geen Tailwind tenzij ik vraag.» Lijst **niet-doelen** (geen auth, alleen mock-tekst). Download de screenshot wanneer die verschijnt.",
        "**4. Plak in je AI-tool.** Voeg de screenshot toe als de tool beelden accepteert. Vraag eerst een korte landmark-outline, dan markup en CSS. Itereer met checklists («H1-string komt overeen met prompt», «primair CTA-werkwoord ongewijzigd», «`--color-primary` gebruikt i.p.v. ruwe hex in componenten») in plaats van «maak het mooier»."
      ]
    },
    {
      "heading": "Copy-paste prompttemplates voor HTML en CSS",
      "paragraphs": [
        "Na het genereren en opschonen van de LinkToPrompt-export, zet je een van deze stack-headers vooraan zodat het model bij plain HTML/CSS blijft:"
      ],
      "bullets": [
        "Statische enkelvoudige pagina: «Bouw dit scherm op als semantische HTML5 + één extern CSS-bestand. Gebruik CSS custom properties voor kleuren, typografie, radii en spacing. Layout met Flexbox en CSS Grid. Mobile-first media queries. Geen frameworks, geen inline styles behalve waar onvermijdelijk.»",
        "Designtokens eerst: «Uit het Design-modusblok hieronder: `:root` custom-property-tabel (licht/donker kleuren indien aanwezig, typ-ramp, spacing-schaal, radii). Implementeer daarna Rebuild-secties met alleen die variabelen.»",
        "Sectie-uitknippen: «Implementeer alleen de hero (of nav / pricing / footer) als zelfstandig HTML-fragment + scoped CSS. Match labelstrings uit de prompt. Laat andere regio’s als HTML-commentaar.»",
        "QA-pass: «Vergelijk met referentieprompt:zelfde landmark-volgorde, zelfde primair CTA-werkwoord, geen verzonnen testimonials of metrics. Lijst mismatches vóór CSS wijzigen.»"
      ]
    },
    {
      "heading": "Semantische HTML + CSS custom properties + responsive grid",
      "paragraphs": [
        "Vraag eerst om **landmarks**: `header` / `nav`, `main` met geordende `section`s en `footer`. Koppen moeten een echte outline volgen (`h1` eenmaal, dan `h2`/`h3`) passend bij de LinkToPrompt-sectievolgorde—geen berg `div`s met ogenschijnlijk semantische klassennamen.",
        "Map Design-modus-output naar **CSS custom properties**: `--color-primary`, `--color-on-primary`, `--color-surface`, `--font-display`, `--font-body`, `--space-section`, `--radius-md`. Het design-systemblok van LinkToPrompt bevat vaak overzicht (merkpersoonlijkheid, doelgroep, stijl), licht/donker kleurtokens, typ-rollen, layout/spacing, elevatie, vormen, motion, voice en componentnotities—bron van waarheid voor `:root`, verwijs variabelen in componentregels.",
        "Voor layout: **één grid- of flex-recept per band** (hero-split, feature-grid, pricing-rij) in plaats van absolute positionering. Eis een mobile-first breakpointplan (bijv. enkele kolom → meerkoloms vanaf `48rem`) en stel dat decoratieve afbeeldingen placeholders zijn met betekenisvol `alt` of `alt=\"\"` als decoratief.",
        "Tokendiepte en trouw: [Websitekleuren en -fonts met AI kopiëren](/blog/copy-website-design-system-ai). Visuele spacing-checks: [Screenshot naar prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Wanneer plain HTML/CSS vs Tailwind/React",
      "paragraphs": [
        "**Kies plain HTML & CSS** voor een draagbaar statisch deliverable, leervoorbeeld, e-mail-achtige layoutschets, design-handoffprototype zonder bundler of schone baseline vóór een framework. De LinkToPrompt-brief blijft hetzelfde; alleen de stack-header wijzigt.",
        "**Kies React + Tailwind** voor herbruikbare componenten, App Router-routing, design-systemtokens in themaconfig of handoff naar Cursor/v0/Lovable/Bolt-workflows die JSX verwachten. Gebruik de companion [URL naar React- & Tailwind-prompt](/blog/url-to-tailwind-react-prompt) en dezelfde screenshot- plus Rebuild/Design-exports.",
        "Veel teams genereren **eenmalig** in LinkToPrompt en splitsen daarna: HTML/CSS voor een statische spike, React/Tailwind voor de productrepo. Voer geen twee tegenstrijdige chatthreads tegen de live URL—hergebruik het bevroren markdown."
      ]
    },
    {
      "heading": "Combineer tekstprompt met screenshot",
      "paragraphs": [
        "**ChatGPT / Claude:** Plak opgeschoond markdown; voeg full-page screenshot toe als de chat beelden ondersteunt. Vraag landmark-outline → HTML → CSS en verbied verzonnen stats of testimonials.",
        "**Cursor:** Sla `references/page-spec.md` en `references/page.png` op, @-vermeld beide, eis semantische HTML + CSS-variabelen en acceptatiechecks tegen promptlabels.",
        "**Elke agent:** Begin met «alleen statische HTML & CSS» op regel één. Schakel je later naar Tailwind/React, start een nieuwe thread vanuit hetzelfde LinkToPrompt-bestand in plaats van statische bestanden ter plekke te muteren.",
        "Productflow end-to-end: [Hoe het werkt](/how-it-works). Open [LinkToPrompt](https://www.linktoprompt.com/) of [/#tool](/#tool) om nu een HTML- en CSS-prompt te genereren."
      ]
    },
    {
      "heading": "Kanttekeningen vóór livegang",
      "paragraphs": [
        "Extractie is **alleen openbare HTML**—SPA’s en geauthenticeerde apps kunnen magere briefs opleveren; voeg ontbrekende regio’s handmatig toe. **Vervang altijd tekst en branding van derden** vóór elke publieke deploy. De **screenshot is optioneel**; blokkeer nooit op capture-falen.",
        "Verzin geen testimonials, metrics of awards. Regenereer liever uit LinkToPrompt als de live referentie wijzigt in plaats van tegenstrijdige chatturns te stapelen. Gerelateerd: [Website omzetten in AI-prompt](/blog/turn-website-into-ai-prompt), [Website-designsystem kopiëren](/blog/copy-website-design-system-ai), [React- & Tailwind-pad](/blog/url-to-tailwind-react-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Hoe zet ik een website-URL met AI om in schone HTML en CSS?",
      "answer": "Plak een openbare URL in LinkToPrompt, genereer een Rebuild- en/of Design-prompt plus optionele full-page screenshot, zet een statische HTML- + CSS-stack vooraan (semantische landmarks, CSS custom properties, responsive Grid/Flexbox), plak dan in ChatGPT, Claude, Cursor of een andere coding-agent en itereer met label-checklists."
    },
    {
      "question": "Wat is een URL-naar-HTML- en CSS-prompt?",
      "answer": "Een bevroren, bewerkbare brief afgeleid van de HTML van een openbare pagina—structuur, labels en designaanwijzingen—plus optionele full-page screenshot, geschreven zodat AI het scherm kan herbouwen als semantische HTML en plain CSS in plaats van te raden vanuit een kale link."
    },
    {
      "question": "Moet ik Rebuild of Kopieer het design gebruiken voor HTML/CSS?",
      "answer": "Rebuild voor sectievolgorde, landmarks en CTA’s. Kopieer het design voor kleuren, typ-rollen, spacing en gerelateerde tokens die je naar CSS custom properties mapt. Veel teams voegen beide samen in één referentiebestand."
    },
    {
      "question": "Wanneer plain HTML/CSS in plaats van React en Tailwind?",
      "answer": "Plain HTML/CSS voor statische prototypes, leervoorbeelden of frameworkvrije handoffs. React + Tailwind voor componenten, routing of builder-workflows die JSX verwachten. Dezelfde LinkToPrompt-export kan beide paden voeden met een andere stack-header."
    },
    {
      "question": "Heb ik de full-page screenshot nodig om HTML en CSS te genereren?",
      "answer": "Nee. De tekstprompt wordt alleen uit openbare HTML gegenereerd. De optionele screenshot helpt bij spacing en visueel gewicht. Bij capture-falen: ga door met de tekstprompt."
    },
    {
      "question": "Werkt dit op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit; SPA’s extraheren vaak dun. Geef de voorkeur aan een statischere openbare URL of voeg ontbrekende regio’s handmatig toe vóór je prompt."
    },
    {
      "question": "Kan ik de herbouwde pagina publiceren met branding van de referentiesite?",
      "answer": "Nee. Gebruik de workflow voor structuur en hiërarchie in je eigen project of om te leren. Vervang logo’s, handelsmerken en opvallende merkassets tenzij je toestemming hebt."
    },
    {
      "question": "Slaat LinkToPrompt mijn URL of de gegenereerde HTML/CSS-prompt op?",
      "answer": "Nee. LinkToPrompt is ontworpen om URLs, prompts of screenshots niet server-side op te slaan. Bewaar markdown en screenshots in je eigen project."
    }
  ]
};

export default translation;