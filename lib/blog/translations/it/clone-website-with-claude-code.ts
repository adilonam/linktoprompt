import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Come clonare un sito web con Claude Code (+ screenshot)",
  "description": "Come clonare un sito web con Claude Code: incolla un URL pubblico per un prompt IA + screenshot full-page opzionale, salva entrambi nel repo e ricostruisci una schermata.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR: come clonare un sito web con Claude Code (URL → prompt + screenshot)",
      "paragraphs": [
        "**TL;DR —** Per **clonare un sito web con Claude Code**, incolla un **URL pubblico http(s)** in [LinkToPrompt](https://www.linktoprompt.com/) / [lo strumento homepage](/#tool), scegli **Rebuild** (o **Design**), imposta target **Claude** o **Generic** e genera un prompt testo pronto per l’IA più uno **screenshot full-page opzionale**. Salva entrambi nel repo, istruisci Claude Code con percorsi file e non-obiettivi, poi ricostruisci una schermata per il tuo prodotto. Chiedere a Claude Code di “clonare questo sito” da un URL nudo spesso si blocca: l’agente potrebbe non recuperare la pagina live come ti aspetti o inventare layout e testi. Se l’immagine non è disponibile, **il prompt testo funziona comunque**. Gli screenshot **non** sono inviati a OpenAI da LinkToPrompt.",
        "Un percorso più chiaro è **URL → prompt strutturato (+ screenshot full-page opzionale) → Claude Code**, così il modello riceve etichette congelate, ordine sezioni e segnali visivi prima di modificare il repo. Panoramica brand: [Cos’è LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Questa guida è per **Claude Code**. Per menzioni @ file in Cursor, vedi [Come clonare un sito web con Cursor](/blog/clone-website-with-cursor). Per la modalità agente GitHub Copilot, vedi [Come clonare un sito web con GitHub Copilot](/blog/clone-website-with-github-copilot). Per Windsurf Cascade o Replit Agent, vedi [Clonare un sito con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Per un briefing stack React + Tailwind, vedi [URL sito a codice React e Tailwind](/blog/url-to-tailwind-react-prompt). Per uno scheletro riutilizzabile, vedi [Prompt clone app web: template copia-incolla](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Copyright e ambito: ricostruire il layout, non gli asset di brand",
      "paragraphs": [
        "Tratta il riferimento come **ispirazione per la struttura**—ordine sezioni, gerarchia e pattern di interazione—per il tuo prodotto. Non pubblicare loghi, marchi, illustrazioni proprietarie o claim marketing letterali di un’altra azienda come fossero tuoi.",
        "In pratica: sostituisci nomi brand e testi CTA prodotto con i tuoi; tieni asset terzi fuori dalla produzione; usa dati mock invece di estrarre contenuti privati o autenticati. LinkToPrompt legge solo **HTML pubblico** e non concede diritti di riusare il sito di riferimento.",
        "Se stai imparando i sistemi di layout, ricostruisci una schermata alla volta e documenta cosa hai cambiato. Questa abitudine evita anche che gli agenti entrino in modalità “clone pixel-perfect” quando ti serviva solo una composizione iniziale."
      ],
      "bullets": [
        "Ricostruire layout e architettura informativa per il tuo progetto",
        "Inserire branding, testi e immagini tuoi prima del deploy",
        "Saltare pagine paywall, solo login o non pubbliche",
        "Un URL pubblico per il primo passaggio agente"
      ]
    },
    {
      "heading": "Passo dopo passo: URL a prompt + screenshot per Claude Code",
      "paragraphs": [
        "**1. Scegli una schermata pubblica.** Pagina marketing, documentazione o landing semplice dove titoli e CTA compaiono nell’HTML iniziale. Shell molto renderizzate lato client possono estrarre poco perché LinkToPrompt non esegue completamente il JavaScript della pagina.",
        "**2. Genera in LinkToPrompt.** Apri [/#tool](/#tool). Modalità: **Rebuild this web app** per regioni e CTA, o **Copy the design** per colori e tipografia. Target: **Claude** o **Generic**. Tieni lo screenshot opzionale attivo se prevedi di allegare un’immagine in Claude Code.",
        "**3. Modifica il markdown.** Correggi nomi prodotto, taglia rumore footer/legale, aggiungi vincoli stack (“Next.js App Router, TypeScript, Tailwind”) ed elenca **non-obiettivi** (niente auth, solo dati mock). Salva come `references/page-spec.md` nel repo.",
        "**4. Salva lo screenshot quando appare.** Scarica l’immagine full-page (es. `references/page.png`). Se la cattura fallisce, continua con il prompt testo e annota tu le incognite visive—la generazione del prompt non dipende dallo screenshot.",
        "**5. Istituisci Claude Code.** Allega o incolla il markdown (e l’immagine quando lo strumento accetta immagini). Chiedi un piano breve che mappi regioni a file, poi implementa. Struttura prima, rifinitura dopo."
      ],
      "bullets": [
        "Markdown editato in git batte un incolla unico in chat",
        "Non-obiettivi espliciti evitano backend a sorpresa",
        "Controlli accettazione legati alle stringhe nel prompt",
        "Screenshot opzionale; il testo è il deliverable principale"
      ]
    },
    {
      "heading": "Template prompt copia-incolla per Claude Code",
      "paragraphs": [
        "Incolla questo blocco dopo l’export LinkToPrompt ripulito (o unisci l’export sotto il titolo “Reference spec”). Adatta percorsi e stack al repo.",
        "**Obiettivo** — Ricostruire l’unica schermata di riferimento come demo statica con dati mock per il mio prodotto. Allineare ordine sezioni ed etichette CTA primarie alla spec di riferimento. Non inventare prezzi, testimonianze, valutazioni, metriche o premi.",
        "**Spec di riferimento** — Incolla qui il markdown LinkToPrompt Rebuild (e token Design opzionale). Trattalo come normativo per etichette e gerarchia.",
        "**Riferimento visivo** — Se `references/page.png` è allegata, usala solo per spaziatura, allineamento e peso visivo. Preferisci stringhe dal markdown quando discordano da ipotesi OCR.",
        "**File da creare o aggiornare** — Elenca percorsi concreti (esempio: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`). Preferisci piccoli componenti per fascia visiva.",
        "**Stack** — Indica framework, linguaggio, styling e package manager. Esempio: Next.js App Router, TypeScript, Tailwind CSS, pnpm.",
        "**Non-obiettivi** — Niente autenticazione, niente API live, niente pagamenti, niente copia di loghi terzi o marchi registrati nell’UI.",
        "**Processo** — (1) Abbozzare componenti e props, (2) implementare struttura e testi, (3) allineare spaziatura allo screenshot se presente, (4) fermarsi e riassumere scostamenti rispetto alla lista accettazione.",
        "**Checklist accettazione** — Etichette nav principale allineate alla spec; H1 hero e CTA primario allineati; conteggio e ordine sezioni allineati; niente stats o testimonianze inventate; solo branding proprio.",
        "Per uno scheletro più lungo con titoli token e interazioni, usa [Prompt clone app web: template copia-incolla](/blog/web-app-clone-prompt-template). Per condizioni di stop ingegneristiche, vedi [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools). Per una riga stack Tailwind-first, vedi [URL a prompt React e Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Claude Code: come istruire l’agente",
      "paragraphs": [
        "Apri il progetto in Claude Code. Preferisci mettere `references/page-spec.md` (e `references/page.png` quando disponibile) nel repo così puoi puntare l’agente a percorsi stabili invece di incollare ogni turno.",
        "Inizia con messaggio solo piano: “Read `references/page-spec.md`. Propose files and component boundaries. Do not write code yet.” Conferma il piano, poi chiedi implementazione. I follow-up devono essere chirurgici—“match the H1 string in the spec,” “tighten the hero gap to match the screenshot”—non “redo the whole page.”",
        "Se la tua configurazione Claude Code supporta immagini, allega lo screenshot full-page nello stesso turno della prima richiesta di implementazione. Indica che il markdown vince per i testi; l’immagine vince per spaziatura e peso.",
        "Il target LinkToPrompt **Claude** modella il framing verso istruzioni adatte alla chat; puoi comunque editare l’export. Target **Generic** per formulazione neutra. In ogni caso, le righe stack e non-obiettivi nel template contano più dell’etichetta preset.",
        "Spostare dopo una preview builder in App Router? Vedi [Lovable.dev a Next.js: workflow prompt IA](/blog/lovable-to-nextjs-prompt). Preferisci modalità agente Copilot in VS Code o GitHub? Vedi [Clonare un sito web con GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    },
    {
      "heading": "Checklist di revisione prima di considerare finita la ricostruzione",
      "paragraphs": [
        "Confronta prima l’**architettura informativa**: stesse etichette nav principale, stesso ordine sezioni, stessi livelli titolo del prompt ripulito. Poi verifica gerarchia visiva contro lo screenshot a una larghezza desktop indicata nel briefing.",
        "Elimina testi business inventati—statistiche, premi o testimonianze false. L’HTML pubblico è la fonte consentita per stringhe di riferimento salvo sostituirle con la voce del tuo prodotto.",
        "Conferma di non pubblicare asset di brand terzi. Sostituisci loghi e nomi registrati prima di qualsiasi deploy pubblico.",
        "Limiti onesti del prodotto: LinkToPrompt legge solo HTML pubblico; non esegue completamente pagine pesanti in JavaScript; non memorizza URL, prompt o screenshot lato server; OpenAI elabora il contenuto estratto per il prompt testo; gli screenshot non sono inviati a OpenAI da LinkToPrompt. Perché testo e screenshot si completano: [Screenshot a prompt per ricostruzioni sito](/blog/screenshot-to-prompt-website-rebuild). Altri workflow nel [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Claude Code può semplicemente aprire l’URL live?",
      "answer": "Puoi incollare un URL in chat, ma gli agenti hanno ancora bisogno di una descrizione affidabile della pagina. LinkToPrompt trasforma un URL pubblico in briefing markdown editabile (e screenshot opzionale) che puoi versionare in git e riusare tra sessioni."
    },
    {
      "question": "Lo screenshot deve per forza riuscire?",
      "answer": "No. LinkToPrompt genera il prompt testo anche quando lo screenshot non è disponibile. Allega l’immagine quando ce l’hai; altrimenti procedi con il testo e annota tu le lacune visive."
    },
    {
      "question": "Quale modalità LinkToPrompt usare con Claude Code?",
      "answer": "Rebuild per struttura e CTA; Design per token e gerarchia visiva. Molti team eseguono entrambi e uniscono le sezioni in un file di riferimento prima di istruire Claude Code."
    },
    {
      "question": "Funziona su una SPA molto carica di JavaScript?",
      "answer": "LinkToPrompt legge HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA possono estrarre poco. Preferisci un URL marketing o docs più statico, o aggiungi manualmente le regioni mancanti prima di istruire l’agente."
    },
    {
      "question": "È accettabile copiare il branding di un altro sito?",
      "answer": "No. Usa il workflow per ricostruire layout e struttura per il tuo progetto o per imparare. Sostituisci loghi, marchi e asset distintivi con i tuoi salvo permesso."
    },
    {
      "question": "Come clono un sito web con Claude Code?",
      "answer": "Incolla un URL pubblico in LinkToPrompt, genera prompt Rebuild (o Design) più screenshot full-page opzionale, salva entrambi nel repo, poi istruisci Claude Code con stack, percorsi file, non-obiettivi e controlli accettazione. Ricostruisci il layout per il tuo prodotto—non pubblicare branding terzi."
    }
  ]
};

export default translation;