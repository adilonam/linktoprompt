import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Cattura Miniatura Sito Web e Screenshot Homepage Gratuito",
  "description": "Cattura gratuita della miniatura di un sito web o screenshot della homepage da qualsiasi URL pubblico—strumenti del browser o LinkToPrompt per l'immagine più un testo pronto per l'AI.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR: come catturare una miniatura di un sito web o uno screenshot della homepage gratuitamente?",
      "paragraphs": [
        "**TL;DR —** Per una **cattura di miniatura del sito web** gratuita, **screenshot della homepage**, o immagine a piena pagina “**screenshot del mio sito web**”: utilizza gli strumenti di sviluppo di Chrome “Cattura screenshot a dimensione intera”, Firefox “Prendi Screenshot → Salva pagina intera”, oppure incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool) per un'immagine a piena pagina **più** un testo pronto per l'AI—senza estensione, senza registrazione. La cattura di LinkToPrompt è un riferimento a pagina scrollabile completa (una grande miniatura di chat), non un piccolo ritaglio OG. Se la cattura fallisce, **il testo prompt funziona comunque**.",
        "Abbina le catture con [Screenshot-only vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt), [Screenshot per ricostruzioni di siti web](/blog/screenshot-to-prompt-website-rebuild), o flussi di lavoro per [Cursor](/blog/clone-website-with-cursor) e [ChatGPT / Claude](/blog/website-to-prompt-chatgpt-claude). Altri guide: [Blog](/blog)."
      ]
    },
    {
      "heading": "Qual è la differenza tra una cattura di miniatura di un sito web e uno screenshot della homepage?",
      "paragraphs": [
        "Uno **screenshot della homepage** è semplicemente una cattura a pagina intera (o viewport) del tuo URL principale. Una **cattura di miniatura del sito web** nelle chat di ricostruzione di solito significa lo stesso PNG a pagina intera utilizzato come grande riferimento visivo—non una scheda di anteprima sociale ritagliata. L'immagine opzionale di LinkToPrompt è quel tipo di miniatura a pagina intera.",
        "Gli strumenti del browser e LinkToPrompt funzionano entrambi su pagine che puoi raggiungere. Solo gli URL http(s) **pubblici** funzionano in LinkToPrompt; le pareti di accesso, localhost e dashboard private necessitano di una cattura nel tuo browser autenticato."
      ],
      "bullets": [
        "Screenshot della homepage = cattura dell'URL principale (pagina intera o viewport)",
        "Miniatura di chat = PNG a pagina intera utilizzato come riferimento visivo accanto a un prompt",
        "Non è la stessa cosa di un piccolo ritaglio OG/social",
        "Solo URL pubblici per LinkToPrompt; usa il tuo browser per pagine con accesso autenticato"
      ]
    },
    {
      "heading": "Come posso fare uno screenshot del mio sito web gratuitamente nel browser?",
      "paragraphs": [
        "**Chrome / Chromium / Edge:** Apri DevTools (F12 o Ctrl/Cmd+Shift+I), apri il Menu Comandi (Ctrl/Cmd+Shift+P), digita “screenshot” e scegli **Cattura screenshot a dimensione intera**. Chrome salva un PNG dell'intera pagina scrollabile—non solo il viewport visibile.",
        "**Firefox:** Usa **Prendi Screenshot → Salva pagina intera** dal menu della pagina o dallo strumento di screenshot della barra degli strumenti quando è abilitato.",
        "Gli strumenti del browser sono ideali quando hai già aperta la scheda (inclusi molti visualizzazioni autenticati sul tuo dispositivo) e hai bisogno solo di un PNG. Non producono **non** un prompt AI strutturato da soli."
      ],
      "bullets": [
        "Migliore per: pagine che puoi aprire tu stesso, incluse molte visualizzazioni con accesso autenticato",
        "Output: solo immagine",
        "Limitazione: nessun testo URL→prompt; descrivi o allega tu stesso l'immagine"
      ]
    },
    {
      "heading": "Posso catturare una miniatura di un sito web da un URL senza un'estensione?",
      "paragraphs": [
        "Sì. Incolla un link pubblico http(s) in [/#tool](/#tool), lascia abilitata l'opzione **Includi screenshot opzionale**, e genera. LinkToPrompt richiede una cattura a pagina intera tramite il suo proxy di screenshot server e mostra l'immagine accanto al prompt AI generato in modo da poterla scaricare.",
        "Nello stesso processo ottieni un prompt markdown pronto per l'AI (ricostruzione, design, contesto o personalizzato) sintonizzato per il tuo strumento target. Questa è la differenza rispetto a un sito di screenshot puro: esci con **entrambi** un riferimento visivo e un testo strutturato. Perché la coppia è importante: [Screenshot to prompt](/blog/screenshot-to-prompt-website-rebuild).",
        "Limiti onesti: le app pesanti in JavaScript possono produrre un'estrazione HTML sottile anche quando lo screenshot sembra a posto. Gli screenshot possono fallire; quando ciò accade, **il testo prompt funziona comunque**. LinkToPrompt non memorizza URL, prompt o screenshot sul server e non invia lo screenshot a OpenAI."
      ]
    },
    {
      "heading": "Quali sono i passaggi per URL → screenshot a pagina intera + prompt AI?",
      "paragraphs": [
        "1. Apri [LinkToPrompt](https://www.linktoprompt.com/en#tool)—nessun account.",
        "2. Incolla un URL di un sito web **pubblico** (pagina di marketing, documenti, pagina di atterraggio).",
        "3. Scegli una modalità (Ricostruzione per cloni UI, Design per token, Contesto per analisi) e uno strumento target.",
        "4. Tieni attivata la casella di controllo dello screenshot opzionale, quindi genera.",
        "5. Copia o scarica il prompt di testo; scarica lo screenshot a pagina intera quando appare.",
        "6. In ChatGPT, Claude, Cursor, v0, Lovable o Bolt, incolla il prompt e allega l'immagine nello stesso turno quando il prodotto supporta la visione. Dì al modello di usare il testo per etichette e struttura esatte, e l'immagine per spaziatura e peso visivo.",
        "Analisi prima della chat: [Website to prompt for ChatGPT and Claude](/blog/website-to-prompt-chatgpt-claude). Checklist di codifica: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Quando dovrei usare il browser rispetto a LinkToPrompt per uno screenshot della homepage?",
      "paragraphs": [
        "Usa **DevTools del browser / salvataggio pagina intera di Firefox** quando hai già aperta la scheda—soprattutto per visualizzazioni autenticate che solo tu puoi vedere—o quando hai bisogno di un PNG e nient'altro.",
        "Usa **LinkToPrompt** quando vuoi uno **screenshot gratuito del sito web da URL** più un prompt AI riutilizzabile in un solo passaggio, senza un'estensione—ideale per siti di riferimento pubblici che stai ricostruendo, ridisegnando o analizzando.",
        "Salta entrambi per pagine a cui non puoi accedere pubblicamente e non puoi aprire tu stesso. Nessuno strumento di screenshot gratuito può aggirare legalmente l'autenticazione per te. Nozioni di base sull'estrazione: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Come posso fare una cattura di miniatura di un sito web gratuitamente?",
      "answer": "Usa gli strumenti di sviluppo di Chrome “Cattura screenshot a dimensione intera”, Firefox “Salva pagina intera”, oppure incolla un URL pubblico in LinkToPrompt per una cattura a pagina intera opzionale che funziona come una grande miniatura di chat—più un testo pronto per l'AI. Nessuna estensione o account per il percorso LinkToPrompt."
    },
    {
      "question": "Come posso fare uno screenshot della homepage gratuitamente?",
      "answer": "Apri la tua homepage e usa gli strumenti di sviluppo di Chrome “Cattura screenshot a dimensione intera” o Firefox “Salva pagina intera”, oppure incolla l'URL pubblico della homepage in LinkToPrompt per una cattura a pagina intera opzionale più un testo pronto per l'AI."
    },
    {
      "question": "Come posso fare uno screenshot del mio sito web gratuitamente?",
      "answer": "Apri la pagina e usa la cattura a pagina intera del browser, oppure incolla l'URL pubblico in LinkToPrompt per un'immagine a pagina intera opzionale più un testo pronto per l'AI. Le pagine solo per accesso richiedono una cattura nel tuo browser autenticato."
    },
    {
      "question": "Posso catturare una miniatura di un sito web di qualsiasi sito pubblico gratuitamente?",
      "answer": "Sì per URL pubblici: usa gli strumenti a pagina intera del browser su una scheda che puoi aprire, oppure incolla l'URL in LinkToPrompt per una cattura a pagina intera opzionale che funziona come una grande miniatura di chat (non un piccolo ritaglio OG), più un testo pronto per l'AI."
    },
    {
      "question": "LinkToPrompt può fare screenshot di pagine dietro un login?",
      "answer": "No. Funziona solo con URL pubblicamente raggiungibili. Per pagine con accesso, cattura lo screenshot nel tuo browser mentre sei autenticato."
    },
    {
      "question": "È necessario lo screenshot per il prompt AI?",
      "answer": "No. LinkToPrompt genera sempre il prompt di testo dall'HTML pubblico tramite OpenAI. Lo screenshot è opzionale; se fallisce o lo disattivi, il prompt funziona comunque."
    },
    {
      "question": "LinkToPrompt invia lo screenshot a OpenAI?",
      "answer": "No. OpenAI elabora il contenuto della pagina estratto per scrivere il prompt di testo. Lo screenshot viene catturato tramite un proxy server separato e non viene inviato a OpenAI da LinkToPrompt."
    },
    {
      "question": "Ho bisogno di un'estensione del browser per uno screenshot di un sito web da URL?",
      "answer": "Non con LinkToPrompt: incolla l'URL pubblico nello strumento della homepage. La cattura a pagina intera nativa del browser non richiede nemmeno un'estensione—solo DevTools o lo strumento di screenshot integrato di Firefox."
    }
  ]
};

export default translation;
