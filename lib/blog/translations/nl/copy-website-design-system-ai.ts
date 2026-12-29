import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Kopieer Websitekleuren, Lettertypen & Ontwerptokens met AI (+ Screenshot)",
  "description": "Verander elke openbare URL in een gestructureerde AI-prompt voor een ontwerpsysteem – overzicht, lichte/donkere kleurtokens, typografie, spatiëring, elevatie, vormen, beweging – plus een optionele volledige schermafbeelding voor Tailwind of CSS-variabelen.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Kort antwoord: kopieer websitekleuren, lettertypen en ontwerptokens van een URL",
      "paragraphs": [
        "Om **het ontwerpsysteem van een website met AI te kopiëren**, plak je een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [/#tool](/#tool)) in de modus **Kopieer het ontwerp**. Je krijgt een AI-klare prompt met een **gestructureerd ontwerpsysteemblok** – overzicht (merkpersoonlijkheid, doelgroep, ontwerpstijl), **lichte en donkere kleurtokens**, typografische rollen, lay-out/spatiëring, elevatie, vormen, beweging, tone of voice en componentnotities – plus een **optionele volledige schermafbeelding** voor visuele onderbouwing. Schermafbeeldingen alleen verbergen tokenrollen achter belichting en compressie; de tekstprompt bevriest bewerkbare tokencandidaten voordat Tailwind of CSS-variabelen ze implementeren.",
        "Als de schermafbeelding niet beschikbaar is, **werkt de tekstprompt nog steeds**. Extractie leest openbare HTML en stijlaanwijzingen die beschikbaar zijn zonder volledige browseruitvoering; beschouw de uitvoer als een **concepttokenbestand**, niet als gezaghebbende merkrichtlijnen van de site-eigenaar.",
        "Statische markup nodig in plaats van alleen tokens? Zie [URL naar HTML & CSS-prompt](/blog/url-to-html-css-prompt). Voor structuurreconstructies, combineer met [Web-app klonen: kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai) of [landingspagina-prompts](/blog/rebuild-landing-page-prompt). Specificatiechecklist: [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Wat LinkToPrompt's Ontwerpmodus daadwerkelijk uitvoert",
      "paragraphs": [
        "De Ontwerpmodus vraagt het model om één plakklare prompt die voornamelijk een **technische ontwerpsysteemspecificatie** is, gebaseerd op geëxtraheerde sitesignalen (CSS-kleuren, lettertypen, koppen, lay-out, tekst). Wanneer statische HTML beperkte CSS heeft, leidt het nog steeds coherente, productieklare tokens af uit beschikbare aanwijzingen – themakleur, merksfeer, typografische hints – zonder valse productclaims, statistieken of getuigenissen te verzinnen.",
        "Het gestructureerde blok omvat doorgaans:"
      ],
      "bullets": [
        "Overzicht — merkpersoonlijkheid, doelgroep, ontwerpstijl",
        "Kleuren — korte paletnotities plus lichte en donkere tokentabellen (primair, oppervlakken, op-oppervlak, omtrek, omgekeerd en gerelateerde rollen)",
        "Typografie — notities over lettertypecombinaties plus rollen zoals display, headline, title, body, label en mono-groottes met familie, grootte, gewicht, regelhoogte en letterafstand",
        "Lay-out & spatiëring — notities over containers/rasters plus een spatiëringsschaal (goten, kaartopvulling, sectie, paginamarge)",
        "Elevatie & diepte — schaduw-/elevatietaal voor oppervlakken, kaarten en overlays",
        "Vormen — radiusstappen (van sm tot full)",
        "Beweging — micro-interactietokens (duur, vertraging, easing)",
        "Tone of voice & contentstrategie — toon, hoofdlettergebruik, actie-labelpatronen",
        "Componenten — nav, hero, knoppen, invoervelden, kaarten, formulieren, footer en vergelijkbare met concrete stijlinstructies"
      ]
    },
    {
      "heading": "Van het ontwerpsysteemblok naar een tokentabel",
      "paragraphs": [
        "Open de markdown van de Ontwerpmodus en wijs waarden toe aan **semantische namen** die je zelf beheert: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Geef de voorkeur aan rolnamen boven alleen ruwe hex-waarden.",
        "Gebruik de typografie yaml als een **type ramp** startpunt. Als een grootte onzeker is, noteer dan “alleen afleiden uit h1/h2 hiërarchie; geen volledige modulaire schaal uitvinden.”",
        "Vraag het model om **eerst tokens te implementeren, daarna componenten** — dit voorkomt eenmalige marges op elke sectie. Voor structurele reconstructies die de lay-out moeten evenaren, ga verder met [Kloon een web-app UI met AI](/blog/clone-web-app-ui-with-ai) of [reconstructie landingspagina-prompts](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "Prompting Tailwind, CSS-variabelen of pure HTML/CSS",
      "paragraphs": [
        "Vraag de agent om `tailwind.config` / `@theme` extensies **of** een `globals.css` `:root` tabel uit te voeren, **afkomstig uit het Ontwerpblok**. Vereis dat hulpprogramma's en componentregels verwijzen naar variabelen, niet naar verspreide hex-literalen.",
        "Een statische pagina bouwen? Richt dezelfde Ontwerp-export op [URL naar HTML & CSS-prompt](/blog/url-to-html-css-prompt) en vereis CSS custom properties voor elke kleur- en typero.",
        "Voeg **contrastnotities** toe: “primair op wit moet voldoen aan WCAG AA voor hoofdtekst; zo niet, maak primair donkerder in tokens.” Modellen controleren zelden zelf het contrast, tenzij daarom wordt gevraagd.",
        "Bij het starten vanaf elke URL, legt [Verander een website in een AI-prompt](/blog/turn-website-into-ai-prompt) de modusselectie uit. Overdrachten voor bouwers: [website naar Lovable, Bolt of v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Lichte/donkere oppervlakken, staten en componenten",
      "paragraphs": [
        "LinkToPrompt's kleursectie bevat doorgaans **zowel lichte als donkere** roltabellen. Als je alleen licht nodig hebt voor v1, zeg dit dan expliciet; vraag anders de agent om `prefers-color-scheme` of een klasse-gebaseerd donker thema te koppelen vanuit de donkere tokens.",
        "Merkperceptie leeft in **interactiestaten**. Breid de prompt uit met hover, focusring, uitgeschakelde opaciteit en foutstijlen met behulp van semantische tokens (`color-danger`, `ring-danger`) in plaats van hardgecodeerde roodtinten.",
        "Scheid **patronen** van **merkgebonden uiterlijk**: vraag om neutrale componentnamen (`MarketingHero`, `PricingTable`) en je eigen merkkleuren, tenzij je het recht hebt om het referentiemerk te klonen. Documenteer wat je opzettelijk niet hebt gekopieerd."
      ]
    },
    {
      "heading": "Combineer de ontwerpprompt met de schermafbeelding",
      "paragraphs": [
        "Download de optionele volledige schermafbeelding wanneer deze verschijnt en voeg deze toe naast de Design markdown. Tekst vergrendelt tokenrollen; de afbeelding vergrendelt visueel gewicht (luchtig versus dicht, glas versus plat). Als de opname mislukt, ga dan verder met alleen de tekstprompt.",
        "Visuele reconstructiekoppeling: [Schermafbeelding naar prompt voor website-reconstructies](/blog/screenshot-to-prompt-website-rebuild). Gratis opmerkingen over vastleggen: [Volledige schermafbeelding van website](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Onderhoud en afwijking",
      "paragraphs": [
        "Websites wijzigen CSS vaak. Noteer de URL en datum in de header van je tokenbestand. Genereer de uitvoer van de Ontwerpmodus opnieuw wanneer de referentie wordt vernieuwd en vergelijk hex- en lettertypewijzigingen.",
        "Houd prompts modulair: `tokens.md`, `components.md`, `pages.md`. Voeg verificatiestappen toe van [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools). Geef tokens door aan [Cursor](/blog/clone-website-with-cursor) of [GitHub Copilot](/blog/clone-website-with-github-copilot) op dezelfde manier als je een reconstructiebriefing zou doen.",
        "Open [LinkToPrompt](https://www.linktoprompt.com/) of [/#tool](/#tool) om nu een ontwerpsysteemprompt te genereren."
      ]
    }
  ],
  "faq": [
    {
      "question": "Welke ontwerpsysteemdetails genereert LinkToPrompt?",
      "answer": "De Ontwerpmodus produceert een gestructureerde specificatie die doorgaans een overzicht (merkpersoonlijkheid, doelgroep, ontwerpstijl), lichte en donkere kleurtokens, typografische rollen, lay-out en spatiëring, elevatie, vormen, beweging, tone of voice/contentstrategie en componentstijlinstructies omvat – gebaseerd op geëxtraheerde openbare HTML-signalen."
    },
    {
      "question": "Hoe kopieer ik websitekleuren en lettertypen met AI?",
      "answer": "Plak een openbare URL in LinkToPrompt in de modus Kopieer het ontwerp, bewerk het ontwerpsysteemblok tot je tokennamen, voeg optioneel de volledige schermafbeelding toe, en vraag vervolgens Tailwind, CSS-variabelen of pure HTML/CSS-tools om tokens te implementeren vóór componenten."
    },
    {
      "question": "Ziet de Ontwerpmodus berekende CSS van JavaScript-thema's?",
      "answer": "Nee. Het werkt vanuit de initiële HTML en stijlen die beschikbaar zijn zonder volledige browseruitvoering. Complexe thema's vereisen mogelijk handmatige DevTools-notities die aan de prompt worden toegevoegd."
    },
    {
      "question": "Geeft LinkToPrompt zowel een ontwerpprompt als een schermafbeelding?",
      "answer": "Ja. De Ontwerpmodus produceert een AI-klare tekstprompt van openbare HTML, en een optionele volledige schermafbeelding verschijnt ernaast wanneer de opname slaagt. Als de schermafbeelding mislukt, werkt de tekstprompt nog steeds."
    },
    {
      "question": "Kan ik de ontwerpprompt gebruiken voor pure HTML en CSS?",
      "answer": "Ja. Wijs het Ontwerpblok toe aan CSS custom properties en semantische HTML. Zie de URL naar HTML & CSS-promptgids voor een statische stack-header die past bij dezelfde export."
    },
    {
      "question": "Zullen geëxtraheerde kleuren exact overeenkomen met de productie?",
      "answer": "Niet altijd. Anti-aliasing, afbeeldingsoverlays en ontbrekende stylesheets veroorzaken afwijkingen. Gebruik extractie als startpunt en verifieer op je doelachtergronden."
    },
    {
      "question": "Moet ik de Ontwerp- en Reconstructiemodi combineren?",
      "answer": "Voor volledige paginareproductie, ja. Ontwerp behandelt uiterlijk en tokens; Reconstructie behandelt sectiestructuur en CTA's."
    },
    {
      "question": "Slaat LinkToPrompt mijn ontwerpprompts op?",
      "answer": "Het is ontworpen om URL's of gegenereerde resultaten niet server-side op te slaan. Bewaar tokens in je repository of ontwerptool."
    }
  ]
};

export default translation;
