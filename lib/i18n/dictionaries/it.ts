import type { Dictionary } from "../types";

const it: Dictionary = {
  meta: {
    title:
      "LinkToPrompt – Trasforma qualsiasi link di sito in un prompt IA e screenshot a pagina intera",
    titleTemplate: "%s | LinkToPrompt — Prompt + screenshot",
    description:
      "LinkToPrompt (Link to Prompt) trasforma qualsiasi link di sito in un prompt di testo pronto per l'IA e uno screenshot a pagina intera—for ChatGPT, Claude, Cursor, v0, Lovable o Bolt.",
    keywords: [
      "link to prompt",
      "LinkToPrompt",
      "linktoprompt",
      "link a prompt",
      "sito a prompt",
      "trasformare sito in prompt IA",
      "screenshot sito web",
      "generatore di prompt IA",
      "clonare sito con IA",
      "clonare sito con Cursor",
      "clonare sito con Gemini",
      "prompt ChatGPT",
      "prompt Claude",
      "prompt Cursor",
      "prompt Gemini",
      "prompt v0",
      "Lovable",
      "Bolt",
    ],
  },
  nav: {
    howItWorks: "Come funziona",
    blog: "Blog",
    faq: "FAQ",
    about: "Chi siamo",
    tryItFree: "Provalo gratis",
    primaryAria: "Principale",
    language: "Lingua",
  },
  footer: {
    tagline:
      "Trasforma qualsiasi URL pubblico in un prompt di testo pronto per l'IA e, opzionalmente, uno screenshot a pagina intera per ChatGPT, Claude, Cursor, Copilot, v0, Lovable, Bolt e altro.",
    product: "Prodotto",
    learn: "Impara",
    company: "Azienda",
    tryTool: "Prova lo strumento",
    howItWorks: "Come funziona",
    faq: "FAQ",
    blog: "Blog",
    about: "Chi siamo",
    privacy: "Privacy",
    terms: "Termini",
    copyright: "© 2026 LinkToPrompt. Tutti i diritti riservati.",
    privacyNote:
      "Legge solo HTML pubblico. Nessun account. Non memorizziamo URL né risultati.",
    guideLinks: {
      websiteToPrd: "Sito a prompt PRD",
      lovableToNextjs: "Prompt da Lovable a Next.js",
      promptEngineering: "Prompt engineering",
      cloneCopilot: "Clonare con GitHub Copilot",
      websiteToAi: "Sito a prompt IA",
      lovableBoltV0: "Prompt per Lovable, Bolt e v0",
      cloneCursor: "Clonare un sito con Cursor",
    },
  },
  home: {
    brand: "LinkToPrompt",
    headline: "Trasforma qualsiasi link di sito in un prompt IA",
    subhead:
      "Incolla un URL pubblico in Link to Prompt, scegli ricostruire, design, contesto o personalizzato — poi copia un prompt di testo pronto per l'IA e, opzionalmente, uno screenshot a pagina intera in ChatGPT, Claude, Cursor, v0, Lovable o Bolt.",
    ctaTry: "Provalo gratis",
    ctaHow: "Come funziona",
    ctaBlog: "Guide del blog",
    featureList: [
      "Converti qualsiasi URL pubblico in un prompt pronto per l'IA",
      "Cattura uno screenshot a pagina intera del sito",
      "Modalità: ricostruire, design, contesto, personalizzato",
      "Destinazioni: ChatGPT, Claude, Cursor, v0, Lovable, Bolt",
    ],
  },
  howSection: {
    eyebrow: "Come funziona",
    title: "Tre passi dal link al prompt",
    subtitle:
      "Nessun account richiesto. Nulla viene memorizzato lato server — il tuo URL e il prompt generato restano nella richiesta.",
    fullGuide: "Guida completa al funzionamento",
    stepLabel: "Passo {n}",
    steps: [
      {
        title: "Incolla un URL pubblico",
        body: "Inserisci un link di sito o web app. LinkToPrompt recupera l'HTML pubblico ed estrae struttura, testi e segnali di design.",
      },
      {
        title: "Scegli modalità e strumento",
        body: "Ricostruire, copiare il design, usare la pagina come contesto o descrivi un obiettivo personalizzato. Adatta il prompt per ChatGPT, Claude, Cursor, v0 e altro.",
      },
      {
        title: "Copia un prompt rifinito",
        body: "Ottieni un prompt pronto da incollare con conteggi, download e link opzionali Apri in ChatGPT / Claude quando il prompt è abbastanza corto.",
      },
    ],
  },
  useCases: {
    eyebrow: "Casi d'uso",
    title: "Pensato per creatori, designer e lettori curiosi",
    subtitle:
      "Uno strumento, quattro modalità — lo stesso link può diventare un brief di ricostruzione, un design system o contesto di pagina.",
    items: [
      {
        title: "Ricostruire un'app di riferimento",
        body: "Trasforma una pagina prodotto live in un brief di sviluppo dettagliato per Cursor, v0, Lovable o Bolt — pagine, componenti e criteri di accettazione inclusi.",
      },
      {
        title: "Prendere in prestito un design system",
        body: "Estrai layout, tipografia, colori e stili dei componenti in un prompt di design da dare a qualsiasi IA focalizzata sull'UI.",
      },
      {
        title: "Fare domande su una pagina",
        body: "Genera un pacchetto di contesto pulito che riassume la pagina così ChatGPT o Claude possono rispondere in base a ciò che c'è davvero.",
      },
      {
        title: "Adattare un pattern al tuo prodotto",
        body: "Usa la modalità Personalizzato per dire cosa vuoi — ad esempio una landing di panetteria ispirata a un hero SaaS — e ottieni un prompt su misura.",
      },
    ],
  },
  faqSection: {
    eyebrow: "FAQ",
    title: "Domande, con risposta",
    introBefore: "Preferisci l'elenco completo? Visita la",
    faqPage: "pagina FAQ",
    introMid: ", leggi",
    howItWorks: "come funziona",
    introOr: ", o sfoglia il",
    blog: "blog",
    introEnd: ".",
    items: [
      {
        question: "Cosa fa LinkToPrompt?",
        answer:
          "LinkToPrompt recupera l'HTML pubblico di un URL che fornisci, estrae segnali utili della pagina e genera un prompt IA rifinito da incollare in strumenti come ChatGPT, Claude, Cursor, v0, Lovable o Bolt.",
      },
      {
        question: "Esegue JavaScript sulla pagina?",
        answer:
          "No. Legge HTML disponibile pubblicamente. Le app molto JavaScript-heavy possono restituire contenuto limitato. In quel caso, LinkToPrompt genera comunque il miglior prompt possibile da titolo, meta tag e HTML statico trovato.",
      },
      {
        question: "Memorizzate i miei URL o prompt?",
        answer:
          "No. Non ci sono account né database. URL, prompt generati e screenshot opzionali sono elaborati per la richiesta e LinkToPrompt non li memorizza lato server. OpenAI elabora il contenuto della pagina per generare il prompt (non lo screenshot).",
      },
      {
        question: "Catturate uno screenshot della pagina?",
        answer:
          "Sì, su richiesta. Quando generi un prompt con screenshot attivi, LinkToPrompt può catturare la pagina pubblica e mostrarla accanto al prompt. LinkToPrompt non memorizza l'immagine e non la invia a OpenAI. Se gli screenshot non sono disponibili, il prompt funziona comunque.",
      },
      {
        question: "Quali modalità sono disponibili?",
        answer:
          "Ricostruire questa web app, Copia il design, Pagina come contesto e Personalizzato. Puoi anche scegliere strumento di destinazione e lingua di output.",
      },
      {
        question: "LinkToPrompt è gratis da provare?",
        answer:
          "Sì — puoi usare lo strumento sulla homepage senza creare un account. Un limite base per IP aiuta a mantenere il servizio equo.",
      },
    ],
  },
  guidesSection: {
    eyebrow: "Guide popolari",
    title: "Impara i flussi da sito a prompt",
    viewAll: "Vedi tutti i post",
    readGuide: "Leggi la guida",
  },
  tool: {
    heading: "Incolla un link. Ottieni un prompt IA.",
    subheading:
      "Scegli modalità, strumento di destinazione e lingua — poi copia il risultato nella tua IA preferita.",
    urlLabel: "URL di sito o web app",
    urlPlaceholder: "esempio.com o https://esempio.com",
    modeLabel: "Modalità",
    modeAria: "Modalità prompt",
    modes: {
      rebuild: "Ricostruire questa web app",
      design: "Copia il design",
      context: "Pagina come contesto",
      custom: "Personalizzato",
    },
    customGoalLabel: "Il tuo obiettivo",
    customGoalPlaceholder:
      'es. "Scrivi una landing come questa per la mia panetteria"',
    targetToolLabel: "Strumento di destinazione",
    outputLanguageLabel: "Lingua di output",
    languages: {
      en: "Inglese",
      es: "Spagnolo",
      de: "Tedesco",
      ja: "Giapponese",
      fr: "Francese",
      pt: "Portoghese",
      ru: "Russo",
      it: "Italiano",
      zh: "Cinese",
      nl: "Olandese",
      ar: "Arabo",
      hi: "Hindi",
    },
    includeScreenshotTitle: "Includi screenshot opzionale",
    includeScreenshotBody:
      "Mostra un'anteprima della pagina pubblica accanto al tuo prompt. La generazione non aspetta mai questo, e l'immagine non viene inviata a OpenAI. Se l'anteprima fallisce, ottieni comunque il prompt di testo.",
    chatAttachTip:
      "Suggerimento: dopo la generazione, scarica lo screenshot e incollalo o allegalo in {tool} insieme al prompt per risultati visivi migliori.",
    generate: "Genera prompt",
    generating: "Generazione…",
    invalidUrl:
      "Inserisci un URL valido (es. esempio.com o https://esempio.com).",
    generationFailed: "Generazione non riuscita.",
    somethingWrong: "Qualcosa è andato storto.",
    generatedPrompt: "Prompt generato",
    charsWords: "{chars} caratteri · {words} parole",
    streaming: "Streaming del prompt…",
    promptPlaceholder: "Il prompt apparirà qui.",
    copy: "Copia",
    copied: "Copiato",
    downloadMd: "Scarica .md",
    openChatgpt: "Apri in ChatGPT",
    openClaude: "Apri in Claude",
    attachHint:
      "Allega lo screenshot scaricato nella chat insieme al prompt copiato per un contesto visivo più forte.",
    screenshot: "Screenshot",
    capturing: "Cattura pagina…",
    screenshotAlt: "Screenshot del sito analizzato",
    openLarger: "Apri vista ingrandita",
    previewUnavailable: "Anteprima non disponibile",
    screenshotAfterGenerate: "Lo screenshot apparirà dopo la generazione.",
    enableScreenshot:
      "Attiva «Includi screenshot con il prompt» per catturare un'anteprima.",
    download: "Scarica",
    openTab: "Apri scheda",
    lightboxAria: "Lightbox screenshot",
    closeScreenshot: "Chiudi screenshot",
    enlargedAlt: "Screenshot del sito ingrandito",
    screenshotsNotConfigured: "Screenshot non configurati",
    screenshotUnavailable: "Screenshot non disponibile",
  },
  blog: {
    eyebrow: "Blog",
    title: "Guide per i flussi da sito a prompt",
    description:
      "Articoli pratici su prompt IA e screenshot a pagina intera—ricostruzioni, design system, reverse engineering, contesto di pagina e strumenti di coding come Cursor, GitHub Copilot, Lovable, Bolt e v0. Inizia dalla",
    home: "Home",
    readArticle: "Leggi articolo",
    rss: "RSS",
    startTool: "strumento della homepage",
    orRead: ", leggi",
    howItWorks: "come funziona",
    orSubscribe: ", o iscriviti via",
    metaTitle: "Blog: guide da sito a prompt e screenshot a pagina intera",
    metaDescription:
      "Sfoglia le guide LinkToPrompt: trasforma qualsiasi URL pubblico in un prompt IA e screenshot opzionale a pagina intera—ricostruzioni, design, reverse engineering, Cursor, Copilot, v0, Lovable e Bolt.",
    collectionName: "Blog LinkToPrompt",
    collectionDescription:
      "Guide sui flussi URL-to-prompt e screenshot a pagina intera per ChatGPT, Claude, Cursor e builder di app IA.",
    updated: "Aggiornato",
    read: "lettura",
    faqHeading: "FAQ",
    tryTitle: "Prova LinkToPrompt",
    tryBody:
      "Incolla un URL e genera un prompt di ricostruzione, design, contesto o personalizzato in pochi secondi.",
    openTool: "Apri lo strumento",
    related: "Guide correlate",
    breadcrumbAria: "Breadcrumb",
  },
  about: {
    metaTitle: "Chi siamo",
    metaDescription:
      "Informazioni su LinkToPrompt — uno strumento mirato che trasforma pagine web pubbliche in prompt IA pronti all'uso.",
    eyebrow: "Chi siamo",
    title: "Informazioni su LinkToPrompt",
    paragraphs: [
      "LinkToPrompt ti aiuta a trasformare qualsiasi link pubblico o web app in un prompt IA pronto all'uso. Incolla un URL, scegli cosa vuoi — ricostruire, copiare il design, usare la pagina come contesto o descrivere un obiettivo personalizzato — e ottieni un prompt rifinito per ChatGPT, Claude, Cursor, v0, Lovable, Bolt e strumenti simili.",
      "Il prodotto è volutamente semplice: nessun account, nessun database e nessuna memorizzazione lato server di URL o risultati generati. Legge HTML disponibile pubblicamente, estrae segnali utili e chiede a OpenAI di redigere il prompt. Le pagine molto JavaScript-heavy possono dare contenuto limitato; in quel caso vedrai un avviso e otterrai comunque il miglior prompt possibile da ciò che è stato trovato.",
      "Non inventiamo statistiche, testimonianze, valutazioni o premi nel copy del prodotto né nella guida generata. L'onestà sui limiti fa parte del prodotto.",
      "Contatto: {email} (casella placeholder).",
    ],
    tryLink: "Prova LinkToPrompt",
  },
  faqPage: {
    metaTitle: "FAQ",
    metaDescription:
      "Domande frequenti su LinkToPrompt — fetch, privacy, modalità, limitazioni e strumenti IA.",
    eyebrow: "FAQ",
    title: "Domande frequenti",
    intro:
      "Risposte chiare su cosa fa LinkToPrompt — e cosa non fa.",
    extra: [
      {
        question: "Posso usare i prompt con Cursor, v0, Lovable o Bolt?",
        answer:
          "Sì. Scegli lo strumento di destinazione corrispondente così lo stile del prompt si adatta a quell'ambiente, oppure Generic per un prompt indipendente dallo strumento.",
      },
      {
        question: "E se un sito blocca lo scraping?",
        answer:
          "Alcuni siti bloccano fetch automatizzati o servono HTML quasi vuoto. LinkToPrompt genera comunque il miglior prompt possibile da quanto disponibile.",
      },
      {
        question: "Chi elabora il contenuto della pagina?",
        answer:
          "OpenAI elabora il contenuto estratto per generare il prompt. Gli screenshot opzionali sono catturati tramite un servizio solo per la visualizzazione e non vengono inviati a OpenAI. LinkToPrompt non mantiene uno storage lato server di URL, prompt o screenshot.",
      },
      {
        question: "Quali lingue di output sono supportate?",
        answer:
          "Inglese (predefinito), spagnolo, tedesco, giapponese, francese, portoghese, russo, italiano, cinese, olandese, arabo e hindi.",
      },
    ],
    stillCurious: "Ancora curioso? Leggi",
    about: "Chi siamo",
    or: "o",
    tryTool: "prova lo strumento",
  },
  howPage: {
    metaTitle:
      "Come funziona LinkToPrompt: incolla un URL → prompt + screenshot",
    metaDescription:
      "Come funziona LinkToPrompt passo dopo passo: incolla un URL pubblico, ottieni un prompt di testo pronto per l'IA più uno screenshot opzionale a pagina intera. Gratis; il prompt funziona ancora se la cattura fallisce.",
    eyebrow: "Guida",
    title:
      "Come funziona LinkToPrompt: incolla un URL → prompt IA + screenshot",
    intro:
      "Incolla qualsiasi URL pubblico: LinkToPrompt recupera la pagina, costruisce un prompt di testo pronto per l'IA con OpenAI e può mostrare uno screenshot opzionale a pagina intera accanto — così esci con prompt e riferimento visivo. Lo screenshot è opzionale — se la cattura fallisce, il prompt di testo funziona ancora. Non esegue JavaScript di pagina e non memorizza URL o risultati.",
    steps: [
      {
        title: "Incolla un URL pubblico",
        body: "Inserisci un link http(s) di sito o web app. LinkToPrompt valida l'URL, protegge da SSRF e recupera HTML pubblico controllando i redirect a ogni hop.",
      },
      {
        title: "Estrai segnali di pagina",
        body: "Cheerio analizza titolo, meta e tag OG, intestazioni, link di navigazione, pulsanti, moduli, testo visibile (entro un budget di token), alt delle immagini, colori e font collegati.",
      },
      {
        title: "Scegli modalità, strumento e lingua",
        body: "Scegli Ricostruire, Copia il design, Pagina come contesto o Personalizzato. Destina ChatGPT, Claude, Cursor, v0, Lovable, Bolt o Generic — e scegli la lingua di output.",
      },
      {
        title: "Genera prompt e screenshot opzionale",
        body: "OpenAI trasforma l'estrazione in un prompt rifinito. Copialo, scarica Markdown o aprilo in ChatGPT/Claude quando è abbastanza corto per un URL. Opzionalmente cattura la pagina intera per visualizzazione e download; l'immagine non viene inviata a OpenAI e il prompt di testo funziona ancora se lo screenshot non è disponibile.",
      },
    ],
    faqs: [
      {
        question: "LinkToPrompt fornisce sia prompt IA che screenshot?",
        answer:
          "Sì. Ogni esecuzione produce un prompt di testo pronto per l'IA da HTML pubblico. Uno screenshot a pagina intera è opzionale e mostrato accanto al prompt quando la cattura riesce. Se lo screenshot fallisce, il prompt di testo funziona ancora.",
      },
      {
        question: "Come un URL incollato diventa un prompt IA?",
        answer:
          "LinkToPrompt valida l'URL pubblico, recupera HTML con controlli SSRF, estrae segnali di pagina (titolo, intestazioni, CTA, testo, colori, font) e OpenAI modella un prompt rifinito per la modalità e lo strumento scelti. Uno screenshot opzionale a pagina intera viene catturato separatamente per la visualizzazione.",
      },
      {
        question: "Link to Prompt memorizza il mio URL o prompt?",
        answer:
          "No. Non ci sono account né database. URL, prompt generati e screenshot opzionali sono elaborati per la richiesta e LinkToPrompt non li memorizza lato server.",
      },
      {
        question: "E se lo screenshot a pagina intera fallisce?",
        answer:
          "Il prompt di testo IA funziona ancora. La cattura screenshot è opzionale e indipendente dalla generazione del prompt.",
      },
      {
        question: "Esegue JavaScript sulla pagina?",
        answer:
          "No. LinkToPrompt legge HTML disponibile pubblicamente. Le app JavaScript-heavy possono restituire contenuto limitato; lo strumento genera comunque il miglior prompt possibile da quanto disponibile.",
      },
      {
        question: "Chi elabora il contenuto della pagina?",
        answer:
          "OpenAI elabora l'HTML estratto per generare il prompt. Gli screenshot opzionali sono catturati tramite un servizio solo per la visualizzazione e LinkToPrompt non li invia a OpenAI.",
      },
    ],
    howToName:
      "Come trasformare un sito in prompt IA con Link to Prompt",
    howToDescription:
      "Incolla un URL pubblico in LinkToPrompt per estrarre segnali di pagina, generare un prompt pronto per l'IA e, opzionalmente, catturare uno screenshot a pagina intera.",
  },
  privacy: {
    metaTitle: "Informativa sulla privacy",
    metaDescription:
      "Privacy di LinkToPrompt — cosa elaboriamo, cosa non memorizziamo e come viene usata OpenAI.",
    eyebrow: "Legale",
    title: "Informativa sulla privacy",
    lastUpdated: "Ultimo aggiornamento: 3 dicembre 2026",
    intro:
      "LinkToPrompt («noi») offre uno strumento web che trasforma un URL pubblico in un prompt IA. Questa informativa spiega quali informazioni vengono elaborate quando usi https://www.linktoprompt.com.",
    sections: [
      {
        heading: "Informazioni che elaboriamo",
        bullets: [
          "URL e opzioni che invii — URL della pagina, modalità, strumento di destinazione, lingua e obiettivo personalizzato opzionale vengono inviati alla nostra API per generare un prompt.",
          "Contenuto della pagina — recuperiamo HTML pubblicamente disponibile dall'URL che fornisci (con protezioni SSRF) ed estraiamo segnali come titolo, meta tag, intestazioni e testo visibile.",
          "Screenshot opzionale della pagina — quando richiedi uno screenshot, chiediamo a un servizio di catturare la pagina pubblica per mostrare un'anteprima accanto al tuo prompt. LinkToPrompt non memorizza quell'immagine.",
          "Dati tecnici — metadati standard della richiesta come l'indirizzo IP possono essere usati temporaneamente per un rate limit in memoria. Non gestiamo account utente.",
        ],
      },
      {
        heading: "Cosa non memorizziamo",
        paragraphs: [
          "Non esiste un database di prodotto con account, URL salvati, prompt generati o screenshot. I dati della richiesta sono elaborati per soddisfare la generazione o lo screenshot e non sono conservati come cronologia utente.",
        ],
      },
      {
        heading: "Elaborazione OpenAI",
        paragraphs: [
          "Il contenuto estratto e le tue opzioni vengono inviati a OpenAI per generare il prompt, usando il modello configurato (predefinito gpt-4o-mini). LinkToPrompt non invia screenshot a OpenAI. OpenAI elabora il contenuto per la generazione del prompt secondo i propri termini e policy. Non inviare URL o obiettivi che includano segreti che non puoi condividere.",
        ],
      },
      {
        heading: "Cookie e analytics",
        paragraphs: [
          "Lo strumento principale non richiede cookie di account. LinkToPrompt usa Google Tag Manager (container {gtmId}) per caricare analytics e tag correlati. Google può impostare cookie o raccogliere dati d'uso (come pagine visualizzate e posizione approssimativa derivata dall'IP) secondo le policy di Google. I provider di hosting possono anche conservare log tecnici standard per operare e proteggere il sito.",
        ],
      },
      {
        heading: "Contatto",
        paragraphs: ["Domande: {email}."],
      },
    ],
  },
  terms: {
    metaTitle: "Termini di servizio",
    metaDescription:
      "Termini di servizio di LinkToPrompt — uso accettabile, limitazioni e disclaimer.",
    eyebrow: "Legale",
    title: "Termini di servizio",
    lastUpdated: "Ultimo aggiornamento: 3 dicembre 2026",
    intro:
      "Usando LinkToPrompt su https://www.linktoprompt.com accetti questi termini.",
    sections: [
      {
        heading: "Il servizio",
        paragraphs: [
          "LinkToPrompt genera prompt IA da HTML pubblicamente disponibile per un URL che fornisci. Non esegue completamente pagine JavaScript-heavy, non garantisce fedeltà perfetta all'app live e non memorizza URL o risultati come cronologia ospitata.",
        ],
      },
      {
        heading: "Uso accettabile",
        bullets: [
          "Invia solo URL che hai il permesso di accedere e analizzare.",
          "Non abusare del servizio, aggirare i rate limit o sondare reti interne.",
          "Non usare i prompt generati per violare diritti altrui o la legge applicabile.",
        ],
      },
      {
        heading: "Output IA",
        paragraphs: [
          "I prompt sono generati con modelli OpenAI dal contenuto estratto. Gli output possono essere incompleti o imprecisi. Sei responsabile di revisionarli e usarli in modo appropriato.",
        ],
      },
      {
        heading: "Disclaimer",
        paragraphs: [
          "Il servizio è fornito «così com'è» senza garanzie di alcun tipo. Nella misura massima consentita dalla legge, LinkToPrompt non è responsabile per danni indiretti o consequenziali derivanti dall'uso del servizio.",
        ],
      },
      {
        heading: "Contatto",
        paragraphs: ["{email}"],
      },
    ],
  },
};

export default it;