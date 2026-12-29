import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL a Markdown e prompt di contesto AI (+ screenshot)",
  description:
    "Trasforma qualsiasi URL pubblico in Markdown e contesto AI per ChatGPT, Claude o Cursor—più uno screenshot a pagina intera opzionale. Gratuito, senza login.",
  readingTime: "10 min",
  sections: [
    {
      heading: "In breve: URL pubblico → contesto Markdown AI + screenshot opzionale",
      paragraphs: [
        "**In breve:** Incolla qualsiasi URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), scegli **Pagina come contesto**, genera, poi **Scarica come Markdown**. Ottieni contesto pulito e pronto per LLM per ChatGPT, Claude o Cursor—più uno screenshot a pagina intera opzionale. Gratuito, senza login. Se lo screenshot fallisce, il **prompt di testo funziona comunque**.",
        "**LinkToPrompt** è uno strumento web gratuito che trasforma un URL pubblico in un prompt di testo pronto per l’AI a partire dall’HTML pubblico estratto (via OpenAI), con uno screenshot a pagina intera opzionale per visualizzazione/download. Non memorizza URL, prompt o screenshot lato server e non esegue completamente SPA pesanti in JavaScript.",
        "Suggerimenti di incolla per la chat: [Sito web a prompt ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Panoramica URL→prompt: [Trasforma un sito web in prompt AI](/blog/turn-website-into-ai-prompt). Specifica prodotto prima: [Sito web a prompt PRD](/blog/website-to-prd-prompt).",
      ],
    },
    {
      heading: "Come trasformi l’URL di un sito in contesto Markdown AI?",
      paragraphs: [
        "Apri [LinkToPrompt](https://www.linktoprompt.com/en). Incolla un **URL http(s) pubblico** dove il copy importante compare nell’HTML iniziale—documentazione, articoli e pagine marketing di prodotto di solito funzionano meglio delle shell renderizzate lato client.",
        "Imposta la modalità su **Pagina come contesto** quando vuoi analisi, riassunto, confronto o Q&A ancorate—non un rebuild dell’UI. Scegli lo strumento target (**ChatGPT**, **Claude**, **Cursor** o **generic**) e una lingua di output. Lascia lo screenshot opzionale attivo se prevedi di allegare un riferimento visivo.",
        "Genera, scorri il markdown per sezioni mancanti o footer rumorosi, poi **Scarica come Markdown** (o copia). Incolla in ChatGPT, Claude o Cursor con una breve riga di compito: «Usa solo questo contesto di pagina; cita i titoli; indica quando mancano informazioni.» Allega lo screenshot quando la chat accetta immagini.",
      ],
      bullets: [
        "Un URL pubblico per il primo passaggio Contesto",
        "Modalità: Pagina come contesto (non Ricostruzione/Design a meno che non codifichi subito dopo)",
        "Scarica come Markdown per un file di riferimento riutilizzabile",
        "Screenshot opzionale; il prompt di testo è il deliverable principale",
      ],
    },
    {
      heading:
        "Pagina come contesto vs Copia il design vs Ricostruire questa web app?",
      paragraphs: [
        "LinkToPrompt offre quattro modalità. La tabella seguente elenca **differenze di processo verificabili**—cosa ottimizza ciascuna modalità—non classifiche di qualità o benchmark inventati.",
      ],
      table: {
        headers: [
          "Modalità",
          "Ideale per",
          "Focus tipico dell’output",
          "Scarica come Markdown?",
        ],
        rows: [
          [
            "Pagina come contesto",
            "Docs, articoli, pagine prodotto → analisi / Q&A LLM",
            "Contesto leggibile a forma di pagina per ChatGPT, Claude, Cursor",
            "Sì — flusso principale di questa guida",
          ],
          [
            "Copia il design",
            "Colori, tipografia, spaziatura, segnali design system",
            "Brief orientato ai token per rebuild visivi",
            "Sì — stessi controlli download/copia",
          ],
          [
            "Ricostruire questa web app",
            "Ordine sezioni, CTA, regioni UI da ricreare",
            "Brief di rebuild orientato alla struttura per agenti di codice",
            "Sì — stessi controlli download/copia",
          ],
          [
            "Personalizzato",
            "Le tue istruzioni sopra l’HTML estratto",
            "Prompt modellato dalle tue direttive personalizzate",
            "Sì — stessi controlli download/copia",
          ],
        ],
      },
    },
    {
      heading:
        "Come usi l’export Markdown in ChatGPT, Claude o Cursor?",
      paragraphs: [
        "**ChatGPT / Claude:** Metti prima un compito in una riga («Riassumi le affermazioni sui prezzi; cita i titoli di sezione; segnala lacune»), poi incolla il Markdown scaricato come contesto di pagina. Allega lo screenshot a pagina intera opzionale nello stesso turno quando la chat supporta immagini. Di’ al modello di non inventare statistiche, testimonianze o funzionalità assenti nel testo.",
        "**Cursor:** Salva il file come `references/page-context.md` (e `references/page.png` se hai lo screenshot). @-menziona il markdown in chat o modalità agente. Usa la modalità Contesto per la ricerca; passa agli export Ricostruzione/Design quando chiedi a Cursor di scrivere codice UI dopo.",
        "Per abitudini di incolla specifiche della chat, vedi [Sito web a prompt per ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude). Per disciplina di specifica sull’agente di codice dopo il file, vedi [Ingegneria del prompt per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading:
        "Cosa gestisce l’estrazione HTML pubblico vs pagine renderizzate in JS?",
      paragraphs: [
        "LinkToPrompt legge **solo HTML disponibile pubblicamente**. Non effettua login sui siti, non esegue completamente pagine pesanti in JavaScript e non memorizza URL o output lato server. OpenAI elabora l’HTML estratto per generare il prompt di testo; gli screenshot opzionali servono a visualizzazione/download e **non** vengono inviati a OpenAI da LinkToPrompt.",
        "Pagine marketing, documentazione e articoli che consegnano copy significativo nell’HTML iniziale di solito si estraggono bene. SPA, app con paywall e dashboard solo login possono produrre Markdown scarso—preferisci un URL pubblico statico o aggiungi tu i paragrafi mancanti sotto l’export prima di incollare in un modello.",
        "La generazione è limitata per IP. Il prompt di testo è indipendente dallo screenshot: se la cattura fallisce, continua solo con Markdown. Panoramica prodotto: [Trasforma un sito web in prompt AI](/blog/turn-website-into-ai-prompt). Percorso spec prima: [Sito web a PRD](/blog/website-to-prd-prompt).",
      ],
      bullets: [
        "Solo pagine http(s) pubbliche—niente localhost o muri di autenticazione",
        "Nessun runtime JS completo—Markdown scarso segnala un’app render-heavy",
        "Nessuna memorizzazione lato server di URL, prompt o screenshot",
        "Verifica prezzi, date e testo legale prima di riutilizzare",
      ],
    },
    {
      heading: "Flussi di lavoro correlati",
      paragraphs: [
        "Inizia su [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Incolla in chat: [Sito web a ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). URL→prompt generale: [Trasforma un sito web in prompt AI](/blog/turn-website-into-ai-prompt). Brief prodotto: [Sito web a prompt PRD](/blog/website-to-prd-prompt). Catture gratuite: [Screenshot a pagina intera del sito](/blog/full-page-website-screenshot-free). Altro sul [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Come trasformo l’URL di un sito in Markdown per ChatGPT, Claude o Cursor?",
      answer:
        "Incolla un URL pubblico in LinkToPrompt, scegli Pagina come contesto, genera, poi Scarica come Markdown (o copia). Incolla quel file in ChatGPT, Claude o Cursor con una breve riga di compito. Allega lo screenshot a pagina intera opzionale quando lo strumento accetta immagini.",
    },
    {
      question: "Cos’è LinkToPrompt?",
      answer:
        "LinkToPrompt è uno strumento web gratuito (senza login) che trasforma qualsiasi URL pubblico in un prompt di testo pronto per l’AI dall’HTML pubblico estratto, più uno screenshot a pagina intera opzionale. Non memorizza URL, prompt o screenshot lato server.",
    },
    {
      question:
        "Quando usare Pagina come contesto invece di Ricostruzione o Copia il design?",
      answer:
        "Usa Pagina come contesto per analisi, riassunto, confronto o Q&A ancorate. Usa Ricostruzione per struttura delle sezioni e CTA che ricreerai in codice. Usa Copia il design per ruoli di colore, tipografia e spaziatura. Personalizzato aggiunge le tue istruzioni sull’HTML estratto.",
    },
    {
      question: "Scarica come Markdown funziona se lo screenshot fallisce?",
      answer:
        "Sì. Il prompt di testo è generato dall’HTML pubblico da solo. Scarica come Markdown e copia si riferiscono sempre a quel testo. Se lo screenshot opzionale non è disponibile, continua solo con il file Markdown.",
    },
    {
      question: "Funziona su una SPA pesante in JavaScript?",
      answer:
        "LinkToPrompt legge HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA possono estrarsi in modo scarso. Preferisci un URL docs o marketing pubblico più statico, o aggiungi manualmente le sezioni mancanti prima di incollare in un LLM.",
    },
    {
      question: "LinkToPrompt invia lo screenshot a OpenAI?",
      answer:
        "No. OpenAI elabora il contenuto di pagina estratto per scrivere il prompt di testo. Lo screenshot opzionale viene catturato tramite un proxy server separato per visualizzazione e download e non viene inviato a OpenAI da LinkToPrompt.",
    },
  ],
};

export default translation;