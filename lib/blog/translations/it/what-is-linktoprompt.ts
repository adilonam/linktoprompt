import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Cos’è LinkToPrompt? Strumento gratuito da link a prompt",
  description:
    "LinkToPrompt (link to prompt)—spesso cercato come “link my prompt” o LinkMyPrompt—trasforma qualsiasi URL pubblica in un prompt IA + screenshot a pagina intera opzionale. Gratis.",
  readingTime: "9 min",
  sections: [
    {
      heading:
        "TL;DR: LinkToPrompt è un generatore gratuito da link a prompt (URL → prompt IA + screenshot)",
      paragraphs: [
        "**TL;DR —** **LinkToPrompt** (pronuncia **link to prompt**) è uno strumento web gratuito su [linktoprompt.com](https://www.linktoprompt.com/en): incolla una **URL pubblica http(s)**, scegli modalità e strumento di destinazione, e ottieni un **prompt testuale pronto per l’IA** più uno **screenshot a pagina intera opzionale**. Nessun login. Se la cattura fallisce, il **prompt testuale funziona comunque**. A volte le persone digitano **“link my prompt”** o **LinkMyPrompt** nella ricerca—questo prodotto è **LinkToPrompt / link to prompt**, non un’app separata “link my prompt”.",
        "Apri lo strumento su [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Tour del prodotto: [Come funziona](/how-it-works). Prima guida al flusso: [Trasformare un sito web in prompt IA](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Cos’è LinkToPrompt, in parole semplici?",
      paragraphs: [
        "LinkToPrompt trasforma un **link di sito pubblico** in due deliverable da portare in ChatGPT, Claude, Cursor, Gemini, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt o strumento simile:",
        "1) un **prompt testuale strutturato** costruito da HTML disponibile pubblicamente (spesso con segnali stile design system come colori, tipografia e indizi di layout quando compaiono nella pagina), e 2) uno **screenshot a pagina intera opzionale** mostrato accanto al prompt per il download quando la cattura riesce.",
        "Lo screenshot è opzionale. La generazione del prompt testuale non dipende dal successo dello screenshot. Gli screenshot **non** vengono inviati a OpenAI da LinkToPrompt; OpenAI elabora il contenuto HTML estratto per modellare il prompt testuale.",
      ],
      bullets: [
        "Gratuito; nessun account richiesto",
        "Modalità: Ricostruire questa web app | Copia il design | Pagina come contesto | Personalizzato",
        "Gli strumenti di destinazione includono ChatGPT, Claude, Cursor, v0, Lovable, Bolt e generico",
        "La lingua di output può corrispondere alle locali dell’interfaccia del sito (12 lingue)",
      ],
    },
    {
      heading: "“Link my prompt” o LinkMyPrompt è lo stesso prodotto?",
      paragraphs: [
        "Query come **“link my prompt”** e **LinkMyPrompt** spesso portano vicino a LinkToPrompt perché il brand suona simile a voce o con errori di battitura. Il nome del prodotto è **LinkToPrompt** (dominio: linktoprompt.com)—letteralmente **link → prompt**: incolli un link, ottieni un prompt.",
        "Non esiste una funzione LinkToPrompt separata chiamata “link my prompt”. Se intendevi questo strumento, usa [https://www.linktoprompt.com](https://www.linktoprompt.com/en). Se cercavi altro con un nome simile, controlla il dominio nella barra degli indirizzi prima di incollare URL o chiavi API ovunque.",
      ],
    },
    {
      heading: "Come funziona davvero LinkToPrompt?",
      paragraphs: [
        "Incolli una URL pubblica. L’app recupera la pagina (con protezioni SSRF che bloccano indirizzi privati, loopback, link-local e metadati), estrae segnali HTML utili con un parser e chiede a OpenAI di produrre un prompt rifinito per la modalità e lo strumento scelti. In parallelo, un proxy di screenshot può catturare un’immagine a pagina intera tramite l’API screenshot lato server per visualizzazione e download.",
        "Limiti onesti: LinkToPrompt legge solo **HTML pubblico**. **Non** esegue completamente pagine molto JavaScript come una sessione browser piena. **Non** memorizza URL, prompt generati o screenshot lato server. Generazione e screenshot sono limitati per IP (circa 10 richieste ogni 10 minuti).",
        "Flusso prodotto passo passo: [Come funziona](/how-it-works). Indice FAQ: [FAQ](/faq).",
      ],
    },
    {
      heading: "Quando usare LinkToPrompt?",
      paragraphs: [
        "**Ricostruire** una schermata di riferimento in Cursor, Claude Code, Copilot, v0, Lovable o Bolt—inizia con [Clonare un’interfaccia web con l’IA](/blog/clone-web-app-ui-with-ai) o una guida specifica come [Cursor](/blog/clone-website-with-cursor).",
        "**Analizzare** una pagina in ChatGPT o Claude con markdown ancorato—vedi [Sito web in prompt ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude).",
        "**Migrare** un’anteprima Lovable/Bolt/v0 verso Next.js App Router—vedi [Lovable.dev verso Next.js](/blog/lovable-to-nextjs-prompt).",
        "**Catturare** uno screenshot gratuito a pagina intera accanto a un prompt—vedi [Screenshot a pagina intera del sito gratuito](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Cosa LinkToPrompt non è",
      paragraphs: [
        "Non è un clonatore automatico di siti pixel-perfect che consegna codice di produzione per te. Non è un crawler per dashboard solo login o reti private. Non concede diritti di riusare marchi, loghi o asset di brand distintivi di altre aziende.",
        "Tratta l’export come un **brief congelato** da modificare—correggi nomi prodotto, taglia rumore, aggiungi stack e non-obiettivi—poi incollalo nello strumento IA che usi già. Disciplina di specifica: [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Guide correlate",
      paragraphs: [
        "Inizia su [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Flusso principale: [Trasformare un sito web in prompt IA](/blog/turn-website-into-ai-prompt). Percorso chat: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Clone UI: [Copia qualsiasi UI](/blog/clone-web-app-ui-with-ai). Next.js App Router: [URL in prompt Next.js](/blog/url-to-nextjs-prompt). Altro sul [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Cos’è LinkToPrompt?",
      answer:
        "LinkToPrompt è uno strumento web gratuito che trasforma qualsiasi URL di sito pubblico in un prompt testuale pronto per l’IA (spesso con dettagli strutturati del design system) più uno screenshot a pagina intera opzionale. Non serve login e non memorizza URL, prompt o screenshot lato server.",
    },
    {
      question: "LinkToPrompt è la stessa cosa di “link my prompt” o LinkMyPrompt?",
      answer:
        "LinkToPrompt (link to prompt) è il prodotto su linktoprompt.com. Le ricerche “link my prompt” o LinkMyPrompt spesso indicano questo stesso strumento per ortografia simile. Verifica di essere su www.linktoprompt.com prima di usare lo strumento.",
    },
    {
      question: "LinkToPrompt fornisce sia prompt che screenshot?",
      answer:
        "Sì. Ogni esecuzione produce un prompt testuale pronto per l’IA da HTML pubblico. Uno screenshot a pagina intera è opzionale e viene mostrato accanto al prompt quando la cattura riesce. Se lo screenshot fallisce, il prompt testuale funziona ancora.",
    },
    {
      question: "LinkToPrompt è gratuito?",
      answer:
        "Sì. Puoi generare prompt senza creare un account. Si applica un limite di frequenza per IP su generazione e screenshot.",
    },
    {
      question: "Memorizza le mie URL o i miei prompt?",
      answer:
        "LinkToPrompt è progettato per non memorizzare URL inviate, prompt generati o screenshot lato server. OpenAI elabora l’HTML estratto per generare il prompt testuale; gli screenshot non vengono inviati a OpenAI da LinkToPrompt.",
    },
    {
      question: "Funziona su app molto JavaScript?",
      answer:
        "Legge HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA possono estrarre poco. Preferisci una URL pubblica più statica o aggiungi manualmente le regioni mancanti prima del prompt.",
    },
    {
      question: "Da dove inizio?",
      answer:
        "Apri https://www.linktoprompt.com, incolla una URL pubblica nello strumento della homepage, scegli modalità e strumento di destinazione, genera, poi copia il markdown (e scarica lo screenshot quando disponibile).",
    },
  ],
};

export default translation;