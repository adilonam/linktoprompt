import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Landingspagina Prompt voor AI-coderingstools",
  "description": "Landingspagina prompt voor AI-tools: sectiekaart, CTA's en acceptatiecontroles. Begin met een openbare URL voor de structuur – plus een optionele schermafbeelding van de volledige pagina.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Kort antwoord: landingspagina prompt / prompt voor herbouw van landingspagina's",
      "paragraphs": [
        "Een **landingspagina prompt** (of **prompt voor landingspagina** herbouw) vertelt een AI-coderingstool de conversiekaart – primaire CTA, sectievolgorde, bewijsblokken en acceptatiecontroles – zodat het geen generieke hero-plus-drie-kolommen lay-out bedenkt. Begin met een echte referentie-URL wanneer je extractie nodig hebt: [LinkToPrompt](https://www.linktoprompt.com/en) in de **Rebuild**-modus (of [de homepage tool](/#tool)) haalt de sectievolgorde, koppen, opsommingen en knoplabels uit openbare HTML in een AI-ready tekstprompt, plus een **optionele schermafbeelding van de volledige pagina**; combineer dat met je eigen “heilig versus decoratief” notities. Als de opname mislukt, **werkt de tekstprompt nog steeds**.",
        "Een landingspagina is geen generieke homepage. Het heeft een **enkele primaire actie**, ondersteunend bewijs en een narratieve boog: probleem, oplossing, geloofwaardigheid, bezwaarbehandeling, CTA. Spel die boog uit, anders vult het model gaten op met sjabloonpatronen.",
        "Eerst de **URL → v0 / Lovable / Bolt / Cursor overdracht** nodig? Zie [Landingspagina prompt vanuit een URL](/blog/landing-page-prompt-from-url). Als je nog nooit een URL hebt geconverteerd, lees dan [Verander een website in een AI-prompt](/blog/turn-website-into-ai-prompt). Je **eigen** verouderde site moderniseren (IA behouden, UI vernieuwen)? Zie [Ontwerp je website opnieuw met AI](/blog/redesign-website-with-ai-prompt) – dit landingspagina-artikel gaat over conversiestructuur, niet over een volledige merkvernieuwing. Liever een product-specificatiebrief vóór de UI-code? Zie [Website naar PRD: product specificatie prompt voor AI-bouwers](/blog/website-to-prd-prompt). Liever eerst een structuuranalyse? Zie [Hoe een website reverse-engineeren met AI](/blog/reverse-engineer-website-with-ai). Alleen de hero of prijsband nodig – niet de volledige landingspagina? Zie [Kopieer een UI-sectie van elke website met AI](/blog/copy-ui-section-from-website-ai). Voor een herbruikbaar multi-sectie **kloonprompt** skelet, zie [Web app kloonprompt: een copy-paste sjabloon](/blog/web-app-clone-prompt-template). Een storefront herbouwen in plaats van een marketing landingspagina? Zie [Herbouw een online winkel met Bolt of Lovable](/blog/rebuild-online-store-bolt-lovable). Een Lovable/Bolt/v0 preview converteren naar App Router? Zie [Lovable.dev naar Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt). Specificatiediscipline: [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools). Dit artikel richt zich op de landingspagina-herbouwlaag bovenop de extractie."
      ]
    },
    {
      "heading": "Inventariseer secties voordat je een prompt geeft",
      "paragraphs": [
        "Loop de referentie van boven naar beneden af en label banden: hero, social proof, feature grid, vergelijkingstabel, prijzen teaser, FAQ, footer CTA. Noteer **primaire en secundaire CTA's** met exacte knoptekst uit de geëxtraheerde markdown.",
        "Markeer dynamische of misleidende onderdelen: roterende testimonials die je zult vervangen door placeholders, tellers die live statistieken impliceren, embeds die stub-componenten nodig hebben. LinkToPrompt leest statische HTML en voert geen rijke widgets uit; je moet vervangingen beschrijven.",
        "Beslis responsief gedrag in proza: stapel feature-kaarten bij `md`, sticky nav ja/nee, mobiele CTA-balk. Landingsgetrouwheid breekt het eerst op telefoons; zeg dit expliciet."
      ],
      "bullets": [
        "Primaire CTA-tekst en doel (sectie-anker of route)",
        "Secundaire CTA en waar deze verschijnt",
        "Bewijselementen: logo's, citaten, statistieken – label welke placeholders zijn",
        "Juridisch: privacy-link, cookie-melding indien vereist in jouw jurisdictie"
      ]
    },
    {
      "heading": "Prompt skelet dat coderingstools begrijpen",
      "paragraphs": [
        "Begin met **stack en scope**: “Next.js, Tailwind, één pagina, geen CMS, geen authenticatie.” Volg met **niet-doelen**: blog, documentatie zoeken, internationalisatie.",
        "Voeg het LinkToPrompt rebuild-blok toe onder `## Reference content`. Voeg `## Layout rules` toe: maximale breedte, verticaal ritme van secties, beeldverhoudingen voor hero en logo-strip.",
        "Voeg `## Acceptance criteria` toe als selectievakjes: “Hero H1 komt overeen met referentietekst,” “Primaire CTA gebruikt werkwoord X,” “FAQ heeft N vragen met accordeon.” Criteria veranderen subjectief “maak het mooi” in controleerbare taken – uitgebreid in [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools).",
        "Voor visuele tokens zonder CSS opnieuw te typen, voeg een kort Design-modus fragment toe of zie [Kopieer het ontwerpsysteem van een website met AI](/blog/copy-website-design-system-ai) voor een token-paragraaf die je kunt hergebruiken."
      ]
    },
    {
      "heading": "Hero, bewijs en bezwaarblokken",
      "paragraphs": [
        "Hero-secties bevatten **kop, subkop, primaire CTA en visueel anker**. Herhaal in de prompt elke string en beschrijf het type visueel anker: productschermafbeelding, illustratie of abstracte gradiënt – niet alleen “afbeelding rechts.”",
        "Social proof-banden kunnen logo's, sterbeoordelingen en citaten combineren. Specificeer welke elementen placeholder-assets gebruiken die je later zult vervangen. Statische extractie vermeldt vaak alt-tekst zonder afbeeldings-URL's; noteer afmetingen of beeldverhouding voor de lay-out.",
        "Bezwaarbehandeling kan in FAQ, vergelijkingstabel of garantie-strip staan. Koppel elk bezwaar aan een sectie-ID, zodat vervolgbewerkingen de juiste band targeten.",
        "Prijzen-teasers op landingspagina's linken soms naar een aparte `/pricing` route. Beslis binnen de scope of prijzen op de pagina staan of een stub-link zijn; anders zullen agents denkbeeldige lagen inline plaatsen."
      ],
      "bullets": [
        "Hero: H1, subkop, CTA-labels, visueel type",
        "Bewijs: aantal logo's, citaat-slots, rating UI ja/nee",
        "Bezwaren: gekoppeld aan FAQ of feature-rijen",
        "Prijzen: tabel op de pagina versus uitgaande link"
      ]
    },
    {
      "heading": "Kopieergetrouwheid versus originele branding",
      "paragraphs": [
        "Je wilt misschien **structuur zonder plagiaat te plegen**. Vermeld die regel: “Match sectievolgorde en componenttypen; herschrijf de body-tekst in onze tone of voice; behoud de placeholder productnaam Acme.” Modellen plakken anders zinnen van concurrenten.",
        "Voor je eigen site-vernieuwing, sta letterlijke hergebruik van juridische en prijsregels toe, maar markeer alles wat live facturering moet volgen.",
        "Bij het eerst analyseren van tekst in de chat, gebruik de Context-modus en [Website-naar-prompt voor ChatGPT en Claude](/blog/website-to-prompt-chatgpt-claude) om de toon te schetsen voordat je codeert."
      ]
    },
    {
      "heading": "Veelvoorkomende faalmodi en oplossingen",
      "paragraphs": [
        "**Opgeblazen scope**: het model voegt aanmeldingsstromen en dashboards toe. Herhaal de single-page scope in elke follow-up totdat het klaar is.",
        "**Gekrompen FAQ**: extractie miste accordeon-items omdat ze alleen JS waren. Plak de FAQ-tekst handmatig onder het referentieblok.",
        "**Generieke hero**: voeg beperkingen toe aan de achtergrondbehandeling (gradiënt-hoek, afbeeldingspositie) uit de Design-output of een korte visuele notitie – vertrouw niet op “modern en strak.”",
        "**Kapotte mobiele navigatie**: vraag om een speciale acceptatieregel: “Hamburger opent een full-screen menu met dezelfde vijf links als desktop.”",
        "Als de referentie een interne app-pagina is in plaats van marketing, schakel dan over naar [Hoe een web-app UI te klonen met AI](/blog/clone-web-app-ui-with-ai) voor component-framing."
      ]
    },
    {
      "heading": "Prestatie- en analyse-placeholders",
      "paragraphs": [
        "Landingspagina-herbouw heeft vaak **analyse-hooks** en lichtgewicht prestatie-standaarden nodig. Specificeer of je data-attributen wilt toevoegen voor event-tracking zonder een leverancier te koppelen, of analyse volledig wilt overslaan in v1.",
        "Afbeeldingsstrategie beïnvloedt LCP: prioriteit van hero-afbeelding, lazy loading voor logo's onder de vouw, expliciete breedte en hoogte om lay-outverschuiving te verminderen. Vraag hierom in de acceptatiecriteria als je om Lighthouse geeft, niet alleen om het uiterlijk.",
        "Lettertype-laden kan de waargenomen merkovereenkomst veranderen. Als Design-extractie webfonts heeft genoemd, neem dan de `font-display`-strategie en fallbacks op in de stack-sectie van de prompt.",
        "Cookiebanners en toestemmings-UI's variëren per regio. Als de extractie een banner bevatte, vermeld dan of een statische placeholder moet worden gereproduceerd of dat de toestemmings-UI moet worden weggelaten tot na juridische beoordeling."
      ]
    },
    {
      "heading": "Overdracht, beoordeling en iteratie",
      "paragraphs": [
        "Beoordeel in de browser aan de hand van de **conversiekaart**, niet pixelverschil ten opzichte van een concurrent. Controleer de focusvolgorde, kophiërarchie en of de primaire CTA bereikbaar is zonder te scrollen op veelvoorkomende laptop-viewports.",
        "Maak een korte Loom of schermafbeeldingen voor belanghebbenden; bewaar het prompt-bestand in versiebeheer met de URL en ophaaldatum in een commentaarheader.",
        "Iteratieberichten moeten verwijzen naar **acceptatiecriteria-ID's** (“AC-3 FAQ accordeon”) in plaats van de hele specificatie opnieuw te openen.",
        "Rebuild-prompts zijn levende documenten. Wanneer de live site verandert, regenereer dan vanuit LinkToPrompt en voeg verschillen bewust samen in plaats van tegenstrijdige instructies op te stapelen. Verscherp stopcondities met [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools), of geef dezelfde briefing over in [GitHub Copilot agent mode](/blog/clone-website-with-github-copilot)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat is een landingspagina prompt (of prompt voor herbouw van landingspagina's)?",
      "answer": "Het is een gestructureerde briefing voor AI-coderingstools die conversiesecties, primaire en secundaire CTA's, bewijsblokken en acceptatiecontroles in kaart brengt – vaak gestart vanuit een openbare URL via LinkToPrompt Rebuild-modus plus een optionele schermafbeelding van de volledige pagina."
    },
    {
      "question": "Moet ik Rebuild- of Design-modus gebruiken voor een landingspagina?",
      "answer": "Rebuild voor sectiestructuur en CTA's; Design voor kleuren, lettertypen en spatiëring. De meeste rebuild-projecten gebruiken beide outputs samengevoegd in één prompt."
    },
    {
      "question": "Geeft LinkToPrompt een landingspagina prompt en een schermafbeelding?",
      "answer": "Ja. De Rebuild-modus retourneert een AI-ready tekstprompt van openbare HTML, en een optionele schermafbeelding van de volledige pagina verschijnt ernaast wanneer de opname slaagt. Als de schermafbeelding mislukt, werkt de tekstprompt nog steeds."
    },
    {
      "question": "Kan LinkToPrompt prijstabellen extraheren?",
      "answer": "Het extraheert zichtbare HTML-tekst. Complexe interactieve prijzen kunnen onvolledig zijn; plak tabelrijen handmatig als de initiële HTML schaars is."
    },
    {
      "question": "Hoe vraag ik om SEO-metadata?",
      "answer": "Vraag om title, description en og tags in de acceptatiecriteria. Haal initiële waarden uit geëxtraheerde meta tags indien aanwezig."
    },
    {
      "question": "Wat als de referentie animaties gebruikt?",
      "answer": "Beschrijf beweging in woorden (fade-in bij scrollen, duur) of stel animatie uit tot een tweede iteratie nadat de statische lay-out is goedgekeurd."
    },
    {
      "question": "Heb ik een componentbibliotheek nodig?",
      "answer": "Vermeld er een in de stack-regel. Niet-gespecificeerde prompts vallen vaak terug op populaire React-kits die mogelijk niet overeenkomen met je productie-setup."
    }
  ]
};

export default translation;
