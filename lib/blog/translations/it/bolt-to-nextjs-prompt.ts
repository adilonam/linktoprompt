import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt di conversione da Bolt.new a Next.js",
  "description": "Prompt di conversione da Bolt.new a Next.js: incolla un URL di anteprima pubblico di Bolt in LinkToPrompt per ottenere Markdown AI + screenshot opzionale, quindi struttura l'App Router.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: cos'è un prompt di conversione da Bolt.new a Next.js?",
      "paragraphs": [
        "**TL;DR —** Un **prompt di conversione da Bolt.new a Next.js** inizia incollando il tuo **URL di anteprima pubblico di Bolt** in [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)). Ottieni un brief Markdown pronto per l'IA della pagina visibile più uno **screenshot a pagina intera opzionale**. Modifica in una riga dello stack Next.js App Router, quindi incolla in Cursor, Claude Code o Copilot per strutturare `app/layout.tsx` / `app/page.tsx`. Gratuito, senza login. Se l'acquisizione fallisce, il **prompt testuale funziona comunque**.",
        "Questo **non** è un esportatore di sorgenti Bolt. LinkToPrompt legge l'**HTML pubblico**, costruisce il brief con OpenAI e lascia la generazione del codice al tuo agente. Parente Lovable-first: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt). Ricostruzione App Router da qualsiasi URL (non una migrazione da builder): [Prompt di conversione da HTML a Next.js](/blog/url-to-nextjs-prompt). Percorso di incolla-all'interno-del-builder di Bolt: [Clonare un sito web con Bolt.new](/blog/clone-website-with-bolt)."
      ]
    },
    {
      "heading": "Quando dovresti migrare un'anteprima Bolt.new in Next.js App Router?",
      "paragraphs": [
        "Bolt è ottimo per prototipi UI veloci. I team spesso desiderano un **repository di loro proprietà** in seguito: rotte App Router, componenti condivisi, CI e controllo del deployment su Vercel o altrove. I pulsanti di esportazione e le opzioni \"scarica codice\" variano a seconda del builder e del piano; un **prompt congelato a forma di pagina** è comunque utile anche quando hai già alcuni file generati.",
        "Usa questo percorso quando ti interessa **corrispondere all'anteprima Bolt live**—ordine delle sezioni, etichette, CTA e indicazioni di layout—all'interno di un codebase Next.js nuovo o esistente. Saltalo se la demo deve rimanere solo all'interno di Bolt."
      ],
      "bullets": [
        "Hai un URL di anteprima pubblico di Bolt.new (o un builder simile)",
        "Vuoi Next.js App Router + TypeScript + Tailwind come stack di destinazione",
        "Modificherai il prompt prima di chiedere a un agente di scrivere i file",
        "Accetti che backend, autenticazione e logica JS nascosta siano fuori ambito"
      ]
    },
    {
      "heading": "Come si trasforma un URL Bolt.new in un prompt di conversione Next.js?",
      "paragraphs": [
        "**1. Pubblica o apri l'anteprima.** Usa un URL http(s) pubblico dove il testo importante appare senza login. Spazi di lavoro privati e localhost sono fuori ambito per LinkToPrompt.",
        "**2. Genera in LinkToPrompt.** Apri [/#tool](/#tool), incolla l'URL di anteprima di Bolt, scegli **Ricostruisci questa web app**, imposta lo strumento di destinazione su **Cursor** (o **generico**), e mantieni lo screenshot opzionale abilitato se prevedi di allegare un'immagine. Genera, quindi scorri per individuare testo hero mancante, etichette di navigazione errate o footer rumorosi.",
        "**3. Modifica per Next.js App Router.** Anteponi un breve blocco di stack che nomini `app/layout.tsx`, `app/page.tsx`, Server Components per impostazione predefinita, Client Components solo per l'interattività, Metadata API, TypeScript e Tailwind. Elenca i **non-obiettivi**: nessuna autenticazione, solo dati fittizi, nessuna statistica o testimonianza inventata.",
        "**4. Struttura nel tuo agente.** In Cursor, Claude Code o in modalità agente GitHub Copilot, apri un repository App Router vuoto (o esistente). Incolla il prompt pulito e allega lo screenshot quando lo strumento accetta le immagini. Chiedi prima un piano—rotte, componenti, dati fittizi—poi l'implementazione.",
        "**5. Itera con differenze da checklist.** Confronta le etichette di navigazione e i verbi CTA con il prompt. Rispondi con le discrepanze (\"La griglia delle funzionalità ha tre schede, non quattro\") invece di \"rendilo più simile\". Prima la struttura; poi la rifinitura visiva rispetto allo screenshot."
      ],
      "bullets": [
        "Una schermata o landing Bolt per il primo passaggio di App Router",
        "Markdown modificato nel repository (ad esempio `reference/bolt-preview.md`)",
        "Screenshot opzionale; il prompt testuale è richiesto",
        "Criteri di accettazione prima dei passaggi di rifinitura"
      ]
    },
    {
      "heading": "Che aspetto ha un modello di prompt Bolt.new → Next.js copiabile?",
      "paragraphs": [
        "Dopo aver generato e tagliato l'esportazione di LinkToPrompt, incolla un'intestazione come questa sopra le sezioni di ricostruzione, quindi @-menziona il file nel tuo agente:"
      ],
      "bullets": [
        "Obiettivo: Ricostruire questa anteprima pubblica di Bolt come Next.js App Router + Tailwind; solo dati fittizi",
        "Stack: TypeScript; `app/layout.tsx` (font, CSS globale, chrome); `app/page.tsx` per questa schermata; Server Components per impostazione predefinita; `'use client'` solo per menu/moduli/dialoghi; Metadata API per titolo/descrizione da questo brief",
        "Non-obiettivi: autenticazione, pagamenti, API reali, CMS, animazioni pixel-perfect, testimonianze o metriche inventate",
        "Riferimento: incolla le bande di ricostruzione di LinkToPrompt (nav, hero, sezioni, CTA, footer) sotto `## Reference spec`",
        "Token: ruoli di colore primario/secondario e famiglie di font se presenti; altrimenti annotare gli sconosciuti",
        "Accettazione: l'ordine delle sezioni corrisponde; le stringhe H1 e CTA primarie corrispondono; nessuna statistica inventata"
      ]
    },
    {
      "heading": "In cosa Bolt → Next.js è diverso da Lovable → Next.js o HTML → Next.js?",
      "paragraphs": [
        "L'esportazione di LinkToPrompt è lo stesso tipo di brief congelato. La differenza è **da quale URL si parte** e come si inquadra la migrazione. Solo fatti del processo—nessuna classifica."
      ],
      "table": {
        "headers": [
          "Guida",
          "URL sorgente tipico",
          "Richiesta principale",
          "Articolo correlato"
        ],
        "rows": [
          [
            "Bolt.new → Next.js",
            "URL di anteprima / deployment pubblico di Bolt",
            "Migrare l'anteprima del builder in un repository App Router di proprietà",
            "Questa guida"
          ],
          [
            "Lovable.dev → Next.js",
            "URL di anteprima pubblico di Lovable",
            "Stesso modello di migrazione; formulazione Lovable-first",
            "Lovable.dev a Next.js"
          ],
          [
            "HTML → Next.js (qualsiasi URL)",
            "Qualsiasi URL pubblico di marketing/documentazione",
            "Brief di ricostruzione App Router da HTML pubblico (non specifico del builder)",
            "Prompt di conversione da HTML a Next.js"
          ],
          [
            "Clonare all'interno di Bolt",
            "URL del sito concorrente o di riferimento",
            "Rimani in Bolt.new e ricostruisci le sezioni lì",
            "Clonare un sito web con Bolt.new"
          ]
        ]
      }
    },
    {
      "heading": "Quali sono i limiti onesti di questo flusso di lavoro di conversione?",
      "paragraphs": [
        "LinkToPrompt descrive la **pagina pubblica visibile**. **Non** esporta il codice sorgente del progetto Bolt, le azioni del server, gli schemi di database o la configurazione proprietaria del builder. **Non** esegue completamente shell pesanti di JavaScript; le SPA potrebbero essere estratte in modo superficiale—preferire un URL di marketing o documentazione, o aggiungere manualmente le regioni mancanti.",
        "Lo screenshot a pagina intera opzionale è solo una base visiva. Gli screenshot **non** vengono inviati a OpenAI da LinkToPrompt; OpenAI elabora il contenuto HTML estratto per il prompt testuale. LinkToPrompt non memorizza URL, prompt o screenshot lato server.",
        "Copyright, marchi e trade dress si applicano ancora. Ricostruisci con la tua identità di prodotto a meno che tu non abbia i diritti sull'interfaccia utente e sul testo di riferimento."
      ]
    },
    {
      "heading": "Quali flussi di lavoro correlati si abbinano a un prompt da Bolt a Next.js?",
      "paragraphs": [
        "Inizia da [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Parente Lovable: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt). App Router da qualsiasi URL: [HTML a Next.js](/blog/url-to-nextjs-prompt). Rimani in Bolt: [Clonare con Bolt.new](/blog/clone-website-with-bolt). Abitudini di Cursor: [Clonare con Cursor](/blog/clone-website-with-cursor). Condizioni di arresto della specifica: [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools). Altro sul [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Cos'è un prompt di conversione da Bolt.new a Next.js?",
      "answer": "È un brief Markdown pronto per l'IA di una pagina di anteprima pubblica di Bolt—generato incollando l'URL live in LinkToPrompt—più uno screenshot a pagina intera opzionale. Incolli quel brief in Cursor o un altro agente e gli chiedi di strutturare Next.js App Router + Tailwind. Non è un download del codice sorgente privato di Bolt."
    },
    {
      "question": "Come si ottiene un prompt di conversione da Bolt a Next.js?",
      "answer": "Pubblica o apri l'URL di anteprima pubblico di Bolt, incollalo in LinkToPrompt con la modalità Ricostruisci, copia il Markdown, anteponi una riga di stack Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client, Metadata API), quindi incolla in Cursor, Claude Code o Copilot e chiedi un piano prima dei file."
    },
    {
      "question": "LinkToPrompt può esportare il mio codice sorgente Bolt.new?",
      "answer": "No. Recupera HTML pubblico e genera un prompt testuale pronto per l'IA (più uno screenshot a pagina intera opzionale). Il tuo agente di codifica usa quel brief per strutturare Next.js—non riceve i file di progetto privati del builder."
    },
    {
      "question": "Lo screenshot deve riuscire per convertire Bolt in Next.js?",
      "answer": "No. Il prompt testuale viene generato autonomamente. Allega lo screenshot a pagina intera quando disponibile per la spaziatura e il peso visivo; se l'acquisizione fallisce, continua con il markdown e annota tu stesso le lacune visive."
    },
    {
      "question": "In cosa differisce dalle guide da Lovable a Next.js o da HTML a Next.js?",
      "answer": "Questa guida parte da un URL di anteprima Bolt.new e mira alla migrazione dell'App Router. La guida Lovable è Lovable-first con la stessa idea. La guida da HTML a Next.js è per qualsiasi URL di sito web pubblico quando non stai migrando un'anteprima specifica di un builder."
    },
    {
      "question": "Questo ricreerà autenticazione, database o rotte API da Bolt?",
      "answer": "No. Il prompt descrive ciò che è visibile sulla pagina pubblica. Elenca i non-obiettivi (nessuna autenticazione, solo dati fittizi) in modo che l'agente non inventi un mezzo backend. Collega i dati reali in un passaggio successivo."
    },
    {
      "question": "Funziona anche per le anteprime Lovable e v0?",
      "answer": "Sì. Qualsiasi URL di anteprima pubblico può essere incollato allo stesso modo. Preferisci la guida specifica per Lovable quando la tua formulazione e le parole chiave sono Lovable-first; usa questa guida quando Bolt.new è la fonte."
    }
  ]
};

export default translation;
