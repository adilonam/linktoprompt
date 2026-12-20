import type { Dictionary } from "../types";

const nl: Dictionary = {
  meta: {
    title:
      "LinkToPrompt – Zet elke websitelink om in een AI-prompt en volledige paginascreenshot",
    titleTemplate: "%s | LinkToPrompt — Prompt + screenshot",
    description:
      "LinkToPrompt (Link to Prompt) zet elke websitelink om in een AI-klare tekstprompt en een volledige paginascreenshot—voor ChatGPT, Claude, Cursor, v0, Lovable of Bolt.",
    keywords: [
      "link to prompt",
      "LinkToPrompt",
      "linktoprompt",
      "link naar prompt",
      "website naar prompt",
      "website omzetten in AI-prompt",
      "website screenshot",
      "AI-promptgenerator",
      "website klonen met AI",
      "website klonen met Cursor",
      "website klonen met Gemini",
      "ChatGPT prompt",
      "Claude prompt",
      "Cursor prompt",
      "Gemini prompt",
      "v0 prompt",
      "Lovable",
      "Bolt",
    ],
  },
  nav: {
    howItWorks: "Hoe het werkt",
    blog: "Blog",
    faq: "Veelgestelde vragen",
    about: "Over ons",
    tryItFree: "Gratis proberen",
    primaryAria: "Primair",
    language: "Taal",
  },
  footer: {
    tagline:
      "Zet elke openbare URL om in een AI-klare tekstprompt en optioneel een volledige paginascreenshot voor ChatGPT, Claude, Cursor, Copilot, v0, Lovable, Bolt en meer.",
    product: "Product",
    learn: "Leren",
    company: "Bedrijf",
    tryTool: "Probeer de tool",
    howItWorks: "Hoe het werkt",
    faq: "Veelgestelde vragen",
    blog: "Blog",
    about: "Over ons",
    privacy: "Privacy",
    terms: "Voorwaarden",
    copyright: "© 2026 LinkToPrompt. Alle rechten voorbehouden.",
    privacyNote:
      "Leest alleen openbare HTML. Geen accounts. Geen opgeslagen URL's of resultaten.",
    guideLinks: {
      websiteToPrd: "Website naar PRD-prompt",
      lovableToNextjs: "Lovable naar Next.js-prompt",
      promptEngineering: "Prompt engineering",
      cloneCopilot: "Klonen met GitHub Copilot",
      websiteToAi: "Website naar AI-prompt",
      lovableBoltV0: "Prompt voor Lovable, Bolt en v0",
      cloneCursor: "Een site klonen met Cursor",
    },
  },
  home: {
    brand: "LinkToPrompt",
    headline: "Zet elke websitelink om in een AI-prompt",
    subhead:
      "Plak een openbare website-URL in Link to Prompt, kies rebuild, design, context of custom — en kopieer een AI-klare tekstprompt en optioneel een volledige paginascreenshot naar ChatGPT, Claude, Cursor, v0, Lovable of Bolt.",
    ctaTry: "Gratis proberen",
    ctaHow: "Hoe het werkt",
    ctaBlog: "Bloggidsen",
    featureList: [
      "Zet elke openbare URL om in een AI-klare prompt",
      "Maak een volledige paginascreenshot van de website",
      "Modi: rebuild, design, context, custom",
      "Doelen: ChatGPT, Claude, Cursor, v0, Lovable, Bolt",
    ],
  },
  howSection: {
    eyebrow: "Hoe het werkt",
    title: "Drie stappen van link naar prompt",
    subtitle:
      "Geen account nodig. Niets wordt server-side opgeslagen — je URL en gegenereerde prompt blijven in het verzoek.",
    fullGuide: "Volledige uitleg",
    stepLabel: "Stap {n}",
    steps: [
      {
        title: "Plak een openbare URL",
        body: "Voer een website- of weblink in. LinkToPrompt haalt de openbare HTML op en extraheert structuur, teksten en designsignalen.",
      },
      {
        title: "Kies modus en tool",
        body: "Rebuild, kopieer het design, gebruik de pagina als context of beschrijf een custom doel. Stem de prompt af op ChatGPT, Claude, Cursor, v0 en meer.",
      },
      {
        title: "Kopieer een verfijnde prompt",
        body: "Krijg een kant-en-klare prompt met tellingen, download en optionele Open in ChatGPT / Claude-links als de prompt kort genoeg is.",
      },
    ],
  },
  useCases: {
    eyebrow: "Use cases",
    title: "Gemaakt voor builders, designers en nieuwsgierige lezers",
    subtitle:
      "Eén tool, vier modi — dezelfde link kan een rebuild-brief, een designsysteem of paginacontext worden.",
    items: [
      {
        title: "Een referentie-app rebuilden",
        body: "Zet een live productpagina om in een gedetailleerde build-brief voor Cursor, v0, Lovable of Bolt — met pagina's, componenten en acceptatiecriteria.",
      },
      {
        title: "Een designsysteem lenen",
        body: "Haal layout, typografie, kleuren en componentstijlen in een designprompt die je aan elke UI-gerichte AI kunt geven.",
      },
      {
        title: "Vragen over een pagina stellen",
        body: "Genereer een schoon contextpakket dat de pagina samenvat zodat ChatGPT of Claude kan antwoorden op basis van wat er echt op staat.",
      },
      {
        title: "Een patroon aanpassen aan je product",
        body: "Gebruik Custom-modus om te zeggen wat je wilt — zoals een bakkerij-landing geïnspireerd op een SaaS-hero — en krijg een prompt op maat.",
      },
    ],
  },
  faqSection: {
    eyebrow: "Veelgestelde vragen",
    title: "Vragen beantwoord",
    introBefore: "Wil je de volledige lijst? Ga naar de",
    faqPage: "FAQ-pagina",
    introMid: ", lees",
    howItWorks: "hoe het werkt",
    introOr: ", of bekijk de",
    blog: "blog",
    introEnd: ".",
    items: [
      {
        question: "Wat doet LinkToPrompt?",
        answer:
          "LinkToPrompt haalt de openbare HTML van een URL die je opgeeft, extraheert nuttige paginasignalen en genereert een verfijnde AI-prompt die je in tools zoals ChatGPT, Claude, Cursor, v0, Lovable of Bolt kunt plakken.",
      },
      {
        question: "Voert het JavaScript op de pagina uit?",
        answer:
          "Nee. Het leest publiek beschikbare HTML. JavaScript-zware apps kunnen beperkte inhoud teruggeven. Dan genereert LinkToPrompt nog steeds de beste mogelijke prompt uit titel, meta-tags en gevonden statische HTML.",
      },
      {
        question: "Slaan jullie mijn URL's of prompts op?",
        answer:
          "Nee. Er zijn geen accounts en geen database. URL's, gegenereerde prompts en optionele screenshots worden voor het verzoek verwerkt en worden niet server-side door LinkToPrompt opgeslagen. OpenAI verwerkt pagina-inhoud om de prompt te genereren (niet de screenshot).",
      },
      {
        question: "Maken jullie een screenshot van de pagina?",
        answer:
          "Ja, op verzoek. Als je een prompt genereert met screenshots aan, kan LinkToPrompt de openbare pagina vastleggen en naast de prompt tonen. LinkToPrompt slaat de afbeelding niet op en stuurt die niet naar OpenAI. Als screenshots niet beschikbaar zijn, werkt de prompt nog steeds.",
      },
      {
        question: "Welke modi zijn beschikbaar?",
        answer:
          "Rebuild deze webapp, Kopieer het design, Pagina als context en Custom. Je kunt ook een doeltool en uitvoertaal kiezen.",
      },
      {
        question: "Is LinkToPrompt gratis te proberen?",
        answer:
          "Ja — je kunt de tool op de homepage gebruiken zonder account. Een basislimiet per IP houdt de service eerlijk.",
      },
    ],
  },
  guidesSection: {
    eyebrow: "Populaire gidsen",
    title: "Leer website-naar-prompt workflows",
    viewAll: "Bekijk alle posts",
    readGuide: "Lees gids",
  },
  tool: {
    heading: "Plak een link. Krijg een AI-prompt.",
    subheading:
      "Kies modus, doeltool en taal — en kopieer het resultaat naar je favoriete AI.",
    urlLabel: "Website- of webapp-URL",
    urlPlaceholder: "voorbeeld.nl of https://voorbeeld.nl",
    modeLabel: "Modus",
    modeAria: "Promptmodus",
    modes: {
      rebuild: "Rebuild deze webapp",
      design: "Kopieer het design",
      context: "Pagina als context",
      custom: "Custom",
    },
    customGoalLabel: "Jouw doel",
    customGoalPlaceholder:
      'bijv. "Schrijf een landing zoals deze voor mijn bakkerij"',
    targetToolLabel: "Doeltool",
    outputLanguageLabel: "Uitvoertaal",
    languages: {
      en: "Engels",
      es: "Spaans",
      de: "Duits",
      ja: "Japans",
      fr: "Frans",
      pt: "Portugees",
      ru: "Russisch",
      it: "Italiaans",
      zh: "Chinees",
      nl: "Nederlands",
      ar: "Arabisch",
      hi: "Hindi",
    },
    includeScreenshotTitle: "Optionele screenshot toevoegen",
    includeScreenshotBody:
      "Toon een voorbeeld van de openbare pagina naast je prompt. Generatie wacht hier nooit op, en de afbeelding gaat niet naar OpenAI. Als het voorbeeld mislukt, krijg je nog steeds de tekstprompt.",
    chatAttachTip:
      "Tip: download na genereren de screenshot en plak of voeg die toe in {tool} samen met de prompt voor betere visuele resultaten.",
    generate: "Prompt genereren",
    generating: "Genereren…",
    invalidUrl:
      "Voer een geldige website-URL in (bijv. voorbeeld.nl of https://voorbeeld.nl).",
    generationFailed: "Genereren mislukt.",
    somethingWrong: "Er ging iets mis.",
    generatedPrompt: "Gegenereerde prompt",
    charsWords: "{chars} tekens · {words} woorden",
    streaming: "Prompt streamen…",
    promptPlaceholder: "Prompt verschijnt hier.",
    copy: "Kopiëren",
    copied: "Gekopieerd",
    downloadMd: "Download .md",
    openChatgpt: "Open in ChatGPT",
    openClaude: "Open in Claude",
    attachHint:
      "Voeg de gedownloade screenshot toe in je chat samen met de gekopieerde prompt voor sterker visueel context.",
    screenshot: "Screenshot",
    capturing: "Pagina vastleggen…",
    screenshotAlt: "Screenshot van de geanalyseerde website",
    openLarger: "Groter bekijken",
    previewUnavailable: "Voorbeeld niet beschikbaar",
    screenshotAfterGenerate: "Screenshot verschijnt na het genereren.",
    enableScreenshot:
      "Schakel «Screenshot bij prompt opnemen» in om een voorbeeld vast te leggen.",
    download: "Downloaden",
    openTab: "Tab openen",
    lightboxAria: "Screenshot lightbox",
    closeScreenshot: "Screenshot sluiten",
    enlargedAlt: "Vergrote websitescreenshot",
    screenshotsNotConfigured: "Screenshots niet geconfigureerd",
    screenshotUnavailable: "Screenshot niet beschikbaar",
  },
  blog: {
    eyebrow: "Blog",
    title: "Gidsen voor website-naar-prompt workflows",
    description:
      "Praktische artikelen over AI-prompts en volledige paginascreenshots—rebuilds, designsystemen, reverse engineering, paginacontext en coding tools zoals Cursor, GitHub Copilot, Lovable, Bolt en v0. Begin bij",
    home: "Home",
    readArticle: "Artikel lezen",
    rss: "RSS",
    startTool: "de homepage-tool",
    orRead: ", lees",
    howItWorks: "hoe het werkt",
    orSubscribe: ", of abonneer via",
    metaTitle: "Blog: website naar prompt en volledige paginascreenshot gidsen",
    metaDescription:
      "Bekijk LinkToPrompt-gidsen: zet elke openbare URL om in een AI-prompt en optionele volledige paginascreenshot—rebuilds, design, reverse engineering, Cursor, Copilot, v0, Lovable en Bolt.",
    collectionName: "LinkToPrompt Blog",
    collectionDescription:
      "Gidsen over URL-naar-prompt workflows en volledige paginascreenshots voor ChatGPT, Claude, Cursor en AI-app builders.",
    updated: "Bijgewerkt",
    read: "lezen",
    faqHeading: "Veelgestelde vragen",
    tryTitle: "Probeer LinkToPrompt",
    tryBody:
      "Plak een URL en genereer binnen seconden een rebuild-, design-, context- of custom-prompt.",
    openTool: "Open de tool",
    related: "Gerelateerde gidsen",
    breadcrumbAria: "Broodkruimel",
  },
  about: {
    metaTitle: "Over ons",
    metaDescription:
      "Over LinkToPrompt — een gerichte tool die openbare webpagina's omzet in kant-en-klare AI-prompts.",
    eyebrow: "Over ons",
    title: "Over LinkToPrompt",
    paragraphs: [
      "LinkToPrompt helpt je elke openbare link of webapp om te zetten in een kant-en-klare AI-prompt. Plak een URL, kies wat je wilt — rebuild, kopieer het design, gebruik de pagina als context of beschrijf een custom doel — en krijg een verfijnde prompt voor ChatGPT, Claude, Cursor, v0, Lovable, Bolt en vergelijkbare tools.",
      "Het product is bewust eenvoudig: geen accounts, geen database en geen server-side opslag van URL's of gegenereerde resultaten. Het leest publiek beschikbare HTML, extraheert nuttige signalen en vraagt OpenAI om de prompt te schrijven. JavaScript-zware pagina's kunnen beperkte inhoud geven; dan zie je een melding en krijg je nog steeds de beste mogelijke prompt uit wat gevonden is.",
      "We verzinnen geen statistieken, testimonials, beoordelingen of prijzen in producttekst of gegenereerde guidance. Eerlijkheid over beperkingen hoort bij het product.",
      "Contact: {email} (placeholder inbox).",
    ],
    tryLink: "Probeer LinkToPrompt",
  },
  faqPage: {
    metaTitle: "Veelgestelde vragen",
    metaDescription:
      "Veelgestelde vragen over LinkToPrompt — ophalen, privacy, modi, beperkingen en AI-tools.",
    eyebrow: "Veelgestelde vragen",
    title: "Veelgestelde vragen",
    intro:
      "Duidelijke antwoorden over wat LinkToPrompt doet — en wat niet.",
    extra: [
      {
        question: "Kan ik prompts gebruiken met Cursor, v0, Lovable of Bolt?",
        answer:
          "Ja. Kies de bijpassende doeltool zodat de promptstijl bij die omgeving past, of Generic voor een tool-agnostische prompt.",
      },
      {
        question: "Wat als een site scraping blokkeert?",
        answer:
          "Sommige sites blokkeren geautomatiseerde fetches of leveren bijna lege HTML. LinkToPrompt genereert nog steeds de beste mogelijke prompt uit wat beschikbaar was.",
      },
      {
        question: "Wie verwerkt de pagina-inhoud?",
        answer:
          "OpenAI verwerkt geëxtraheerde pagina-inhoud om de prompt te genereren. Optionele screenshots worden via een screenshotdienst alleen voor weergave vastgelegd en gaan niet naar OpenAI. LinkToPrompt houdt geen server-side opslag van URL's, prompts of screenshots bij.",
      },
      {
        question: "Welke uitvoertalen worden ondersteund?",
        answer:
          "Engels (standaard), Spaans, Duits, Japans, Frans, Portugees, Russisch, Italiaans, Chinees, Nederlands, Arabisch en Hindi.",
      },
    ],
    stillCurious: "Nog nieuwsgierig? Lees",
    about: "Over ons",
    or: "of",
    tryTool: "probeer de tool",
  },
  howPage: {
    metaTitle:
      "Hoe LinkToPrompt werkt: plak een URL → prompt + screenshot",
    metaDescription:
      "Hoe LinkToPrompt stap voor stap werkt: plak een openbare website-URL, krijg een AI-klare tekstprompt plus een optionele volledige paginascreenshot. Gratis; de prompt werkt nog als vastleggen mislukt.",
    eyebrow: "Gids",
    title:
      "Hoe LinkToPrompt werkt: plak een URL → AI-prompt + screenshot",
    intro:
      "Plak een openbare website-URL: LinkToPrompt haalt de pagina op, bouwt een AI-klare tekstprompt met OpenAI en kan een optionele volledige paginascreenshot ernaast tonen—zo ga je weg met prompt én visuele referentie. De screenshot is optioneel—als vastleggen mislukt, werkt de tekstprompt nog. Het voert geen pagina-JavaScript uit en slaat je URL's of resultaten niet op.",
    steps: [
      {
        title: "Plak een openbare URL",
        body: "Voer een http(s) website- of weblink in. LinkToPrompt valideert de URL, beschermt tegen SSRF en haalt openbare HTML op met redirects gecontroleerd bij elke hop.",
      },
      {
        title: "Extraheer paginasignalen",
        body: "Cheerio parseert titel, meta- en OG-tags, koppen, navigatielinks, knoppen, formulieren, zichtbare tekst (binnen een tokenbudget), alt-teksten van afbeeldingen, kleuren en gekoppelde fonts.",
      },
      {
        title: "Kies modus, tool en taal",
        body: "Kies Rebuild, Kopieer het design, Pagina als context of Custom. Richt op ChatGPT, Claude, Cursor, v0, Lovable, Bolt of Generic — en kies een uitvoertaal.",
      },
      {
        title: "Genereer prompt en optionele screenshot",
        body: "OpenAI maakt van de extractie een verfijnde prompt. Kopieer, download Markdown of open in ChatGPT/Claude als die kort genoeg is voor een URL. Leg optioneel een volledige pagina vast voor weergave en download; de afbeelding gaat niet naar OpenAI en de tekstprompt werkt nog als de screenshot niet beschikbaar is.",
      },
    ],
    faqs: [
      {
        question: "Geeft LinkToPrompt zowel een AI-prompt als een screenshot?",
        answer:
          "Ja. Elke run levert een AI-klare tekstprompt uit openbare HTML. Een volledige paginascreenshot is optioneel en wordt naast de prompt getoond als vastleggen lukt. Als de screenshot mislukt, werkt de tekstprompt nog.",
      },
      {
        question: "Hoe wordt een geplakte URL een AI-prompt?",
        answer:
          "LinkToPrompt valideert de openbare URL, haalt HTML op met SSRF-checks, extraheert paginasignalen (titel, koppen, CTA's, tekst, kleuren, fonts) en OpenAI vormt een verfijnde prompt voor je gekozen modus en tool. Een optionele volledige paginascreenshot wordt apart vastgelegd voor weergave.",
      },
      {
        question: "Slaat Link to Prompt mijn URL of prompt op?",
        answer:
          "Nee. Er zijn geen accounts en geen database. URL's, gegenereerde prompts en optionele screenshots worden voor het verzoek verwerkt en worden niet server-side door LinkToPrompt opgeslagen.",
      },
      {
        question: "Wat als de volledige paginascreenshot mislukt?",
        answer:
          "De AI-tekstprompt werkt nog. Screenshot-vastlegging is optioneel en los van promptgeneratie.",
      },
      {
        question: "Voert het JavaScript op de pagina uit?",
        answer:
          "Nee. LinkToPrompt leest publiek beschikbare HTML. JavaScript-zware apps kunnen beperkte inhoud teruggeven; de tool genereert nog steeds de beste mogelijke prompt uit wat beschikbaar was.",
      },
      {
        question: "Wie verwerkt de pagina-inhoud?",
        answer:
          "OpenAI verwerkt geëxtraheerde HTML om de prompt te genereren. Optionele screenshots worden via een screenshotdienst alleen voor weergave vastgelegd en LinkToPrompt stuurt die niet naar OpenAI.",
      },
    ],
    howToName:
      "Een website omzetten in een AI-prompt met Link to Prompt",
    howToDescription:
      "Plak een openbare URL in LinkToPrompt om paginasignalen te extraheren, een AI-klare prompt te genereren en optioneel een volledige paginascreenshot vast te leggen.",
  },
  privacy: {
    metaTitle: "Privacybeleid",
    metaDescription:
      "Privacybeleid voor LinkToPrompt — wat we verwerken, wat we niet opslaan en hoe OpenAI wordt gebruikt.",
    eyebrow: "Juridisch",
    title: "Privacybeleid",
    lastUpdated: "Laatst bijgewerkt: 3 december 2026",
    intro:
      "LinkToPrompt («wij») biedt een webtool die een openbare URL omzet in een AI-prompt. Dit beleid legt uit welke informatie wordt verwerkt wanneer je https://www.linktoprompt.com gebruikt.",
    sections: [
      {
        heading: "Informatie die we verwerken",
        bullets: [
          "URL en opties die je indient — de pagina-URL, modus, doeltool, taal en optioneel custom doel gaan naar onze API om een prompt te genereren.",
          "Pagina-inhoud — we halen publiek beschikbare HTML op van de URL die je opgeeft (met SSRF-bescherming) en extraheren signalen zoals titel, meta-tags, koppen en zichtbare tekst.",
          "Optionele paginascreenshot — als je een screenshot vraagt, vragen we een screenshotdienst de openbare pagina vast te leggen voor een voorbeeld naast je prompt. LinkToPrompt slaat die afbeelding niet op.",
          "Technische gegevens — standaard verzoekmetadata zoals IP-adres kan tijdelijk worden gebruikt voor een in-memory rate limit. We hebben geen gebruikersaccounts.",
        ],
      },
      {
        heading: "Wat we niet opslaan",
        paragraphs: [
          "Er is geen productdatabase met accounts, opgeslagen URL's, gegenereerde prompts of screenshots. Verzoekgegevens worden verwerkt om je generatie- of screenshotverzoek te vervullen en niet bewaard als gebruikersgeschiedenis.",
        ],
      },
      {
        heading: "OpenAI-verwerking",
        paragraphs: [
          "Geëxtraheerde pagina-inhoud en je opties gaan naar OpenAI om de prompt te genereren, met het geconfigureerde model (standaard gpt-4o-mini). LinkToPrompt stuurt screenshots niet naar OpenAI. OpenAI verwerkt prompt-generatie-inhoud volgens eigen voorwaarden en beleid. Dien geen URL's of doelen in met geheimen die je niet mag delen.",
        ],
      },
      {
        heading: "Cookies en analytics",
        paragraphs: [
          "De kerntool vereist geen accountcookie. LinkToPrompt gebruikt Google Tag Manager (container {gtmId}) om analytics en gerelateerde tags te laden. Google kan cookies plaatsen of gebruiksgegevens verzamelen (zoals bekeken pagina's en geschatte locatie uit IP) volgens Google's beleid. Hostingproviders kunnen ook standaard technische logs bewaren om de site te draaien en te beveiligen.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: ["Vragen: {email}."],
      },
    ],
  },
  terms: {
    metaTitle: "Servicevoorwaarden",
    metaDescription:
      "Servicevoorwaarden voor LinkToPrompt — acceptabel gebruik, beperkingen en disclaimer.",
    eyebrow: "Juridisch",
    title: "Servicevoorwaarden",
    lastUpdated: "Laatst bijgewerkt: 3 december 2026",
    intro:
      "Door LinkToPrompt op https://www.linktoprompt.com te gebruiken ga je akkoord met deze voorwaarden.",
    sections: [
      {
        heading: "De dienst",
        paragraphs: [
          "LinkToPrompt genereert AI-prompts uit publiek beschikbare HTML voor een URL die je opgeeft. Het voert JavaScript-zware pagina's niet volledig uit, garandeert geen perfecte trouw aan een live app en slaat je URL's of resultaten niet op als gehoste geschiedenis.",
        ],
      },
      {
        heading: "Acceptabel gebruik",
        bullets: [
          "Dien alleen URL's in die je mag benaderen en analyseren.",
          "Misbruik de dienst niet, omzeil geen rate limits en sondeer geen interne netwerken.",
          "Gebruik gegenereerde prompts niet om rechten van anderen te schenden of de wet te overtreden.",
        ],
      },
      {
        heading: "AI-output",
        paragraphs: [
          "Prompts worden met OpenAI-modellen uit geëxtraheerde inhoud gegenereerd. Output kan onvolledig of onnauwkeurig zijn. Jij bent verantwoordelijk voor beoordeling en passend gebruik.",
        ],
      },
      {
        heading: "Disclaimer",
        paragraphs: [
          "De dienst wordt geleverd «as is» zonder enige garantie. Voor zover de wet dat toestaat is LinkToPrompt niet aansprakelijk voor indirecte of gevolgschade door gebruik van de dienst.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: ["{email}"],
      },
    ],
  },
};

export default nl;