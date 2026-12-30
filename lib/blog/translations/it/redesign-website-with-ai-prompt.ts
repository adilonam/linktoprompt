import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Riprogettazione sito web con IA da URL (+ screenshot)",
  "description": "Riprogettazione sito web con IA da URL: incolla la tua pagina pubblica per un prompt di ricostruzione strutturato più screenshot full-page opzionale. Gratuito; il testo funziona se la cattura fallisce.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: Riprogettazione AI del sito web da URL (+ screenshot opzionale)",
      "paragraphs": [
        "**Risposta breve:** Per una **riprogettazione AI del sito web da URL**, incolla l’**URL pubblico della tua pagina** su [LinkToPrompt](https://www.linktoprompt.com/en) (o su [/#tool](/#tool)). Riceverai un **prompt strutturato per la ricostruzione/design** che congela la struttura, i testi e gli indizi di layout attuali, più uno **screenshot a pagina intera opzionale**. Incolla entrambi in v0, Lovable, Bolt, Cursor o un altro strumento di coding e chiedi una **ricostruzione moderna**—stessa architettura informativa, UI aggiornata. Gratis, senza login. Se lo screenshot non è disponibile, il **prompt testuale funziona comunque**.",
        "**LinkToPrompt** è uno strumento web gratuito che trasforma un URL pubblico in un prompt testuale pronto per AI estratto dall’HTML pubblico (tramite OpenAI), spesso includendo dettagli strutturati del design system, con uno screenshot a pagina intera opzionale. Non memorizza URL, prompt o screenshot lato server.",
        "Questo è diverso dal clonare un concorrente. Stai modernizzando **il tuo** sito: mantieni nomi di prodotto, CTA e funzioni delle sezioni; sostituisci chrome, tipografia e spaziature obsolete. Vuoi puntare ai file Next.js App Router? Vedi [Website URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt). Struttura per conversione landing page: [Landing page prompt](/blog/rebuild-landing-page-prompt). Incolla per builder: [Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Perché un prompt congelato batte «riprogetta questo sito» in chat?",
      "paragraphs": [
        "La maggior parte dei modelli non può navigare in modo affidabile il tuo sito live durante la chat. Un URL nudo o “il mio sito sembra datato” produce template generici con hero più tre colonne e statistiche inventate. Un export da LinkToPrompt congela **ciò che esiste oggi**—etichette di navigazione, ordine delle sezioni, verbi dei pulsanti—così il prompt di riprogettazione può indicare cosa mantenere e cosa restyling.",
        "Lo screenshot a pagina intera opzionale dà un riferimento visivo: denso vs arioso, layout a schede vs aperto, ritaglio dell’hero. Abbina testo (etichette e gerarchia) con immagine (spaziatura e aspetto). Opzioni gratuite di cattura: [Screenshot my website free](/blog/full-page-website-screenshot-free).",
        "Limiti onesti: LinkToPrompt legge solo **HTML pubblico** e non esegue completamente app pesanti di JavaScript; non memorizza URL, prompt o screenshot lato server; OpenAI elabora il contenuto estratto per il prompt testuale; gli screenshot non sono inviati a OpenAI da LinkToPrompt."
      ],
      "bullets": [
        "Mantieni: nome prodotto, CTA principali, funzioni delle sezioni, dati legali/prezzi che sostieni ancora",
        "Cambia: scala tipografica, ruoli colore, spaziature, chrome dei componenti, pattern di navigazione mobile",
        "Vieta: testimonianze inventate, metriche false, nuove fasce di prezzo non nel tuo brief",
        "Una pagina pubblica per ogni primo passaggio di riprogettazione (home, prezzi o prodotto—non tutto il dominio)"
      ]
    },
    {
      "heading": "Come trasformi un vecchio URL in un prompt di ricostruzione moderno + screenshot?",
      "paragraphs": [
        "**1. Scegli la pagina da modernizzare.** Parti dalla homepage o dall’URL di landing con più traffico dove il testo importante appare nell’HTML iniziale.",
        "**2. Genera in LinkToPrompt.** Apri [/#tool](/#tool). Modalità: **Rebuild this web app** per regioni e CTA, poi opzionalmente **Copy the design** per colori/tipografia da *sostituire* (così conosci la baseline). Target: **v0**, **Lovable**, **Bolt**, **Cursor** o **generic**. Mantieni lo screenshot opzionale abilitato.",
        "**3. Modifica in un brief di riprogettazione.** Preponi obiettivi: “Modernizza UI; mantieni IA e verbi CTA; usa Next.js App Router + Tailwind” (o il tuo stack). Elenca esplicitamente cosa **mantenere** e cosa **sostituire**. Aggiungi non-obiettivi (no nuova autenticazione, no nuove fasce di prezzo). Scarica lo screenshot quando appare.",
        "**4. Incolla nel tuo strumento AI.** Allegalo quando lo strumento accetta immagini. Chiedi prima un piano breve (componenti, token, navigazione mobile), poi l’implementazione. Itera con checklist (“stringa H1 corrisponde al prompt,” “verbo CTA principale invariato”) invece di “rendilo più bello.”"
      ]
    },
    {
      "heading": "Devi usare la modalità Rebuild o Design per una riprogettazione?",
      "paragraphs": [
        "Usa **Rebuild** per bloccare ordine delle sezioni ed etichette prima di qualsiasi cambiamento visivo. Usa **Design** quando vuoi un inventario di token del sito *vecchio* per istruire il modello su quali token ritirare (es. “sostituisci primario #… con il nostro nuovo blu brand; mantieni gerarchia titoli”). Molti team uniscono entrambi gli export in un unico `redesign-spec.md`.",
        "Se ti serve soprattutto uno strato di specifica prodotto prima della UI, inizia con [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). Se ti serve solo una sezione (navbar o hero), usa [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai). Quando la riprogettazione arriva nei file App Router, usa [URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt) per l’header dello stack."
      ]
    },
    {
      "heading": "Come usano v0, Lovable, Bolt e Cursor lo stesso prompt di riprogettazione?",
      "paragraphs": [
        "**v0:** Riduci alle bande che riprogetterai prima; metti i nuovi token design in cima; allega lo screenshot; esporta nel tuo repo per rifiniture responsive.",
        "**Lovable / Bolt:** Parti con “riprogetta questa singola schermata per il nostro prodotto; solo dati mock.” Incolla il prompt pulito e allega l’immagine. Pagine shop o collezioni: [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable).",
        "**Cursor:** Salva `references/old-page.md` e `references/old-page.png`, menziona entrambi con @, nomina i confini dei file e richiedi controlli di accettazione rispetto alla lista di mantenimento. Percorso completo: [Cursor clone prompt](/blog/clone-website-with-cursor).",
        "Spostando una preview Lovable/Bolt/v0 in App Router dopo? Vedi [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt). Passaggio agente Copilot: [Clone a website with GitHub Copilot](/blog/clone-website-with-github-copilot). Preferisci analizzare prima in chat? Vedi [Sito web a prompt per ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude)."
      ]
    },
    {
      "heading": "Cosa dovresti controllare prima di pubblicare la riprogettazione?",
      "paragraphs": [
        "Conferma **architettura informativa**: stesse funzioni di navigazione primaria e ordine delle sezioni a meno che non tagli intenzionalmente una banda. Conferma **fedeltà dei testi** per prezzi, legali e CTA che intendi mantenere. Conferma **assenza di social proof inventata**.",
        "Controlla tu stesso il mobile; gli agenti spesso rilasciano prima desktop. Confronta la nuova UI con lo screenshot a pagina intera vecchio per gerarchia—non per identità pixel-perfect.",
        "Quando il sito live cambia, rigenera da LinkToPrompt e unisci le differenze nel brief di riprogettazione invece di accumulare turni di chat contraddittori. Scopri altri workflow sul [Blog](/blog). Correlati: [Trasforma un sito in un prompt IA](/blog/turn-website-into-ai-prompt), [Copia qualsiasi UI](/blog/copy-ui-section-from-website-ai), [Prompt di conversione da HTML a Next.js](/blog/url-to-nextjs-prompt). Altro sul [Blog](/blog) o apri [/#tool](/#tool)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Come faccio una riprogettazione AI del sito web da un URL?",
      "answer": "Incolla l’URL pubblico della tua pagina in LinkToPrompt, genera un prompt Rebuild (e opzionalmente Design) più uno screenshot a pagina intera opzionale, modifica un brief con cosa mantenere e cosa sostituire, poi incolla in v0, Lovable, Bolt o Cursor e itera con controlli di accettazione. Gratis, senza login."
    },
    {
      "question": "Cos’è LinkToPrompt?",
      "answer": "LinkToPrompt è uno strumento web gratuito che trasforma qualsiasi URL pubblico di sito web in un prompt testuale pronto per AI (spesso includendo dettagli strutturati del design system) più uno screenshot a pagina intera opzionale. Non memorizza URL, prompt o screenshot lato server."
    },
    {
      "question": "È la stessa cosa che clonare il sito di qualcun altro?",
      "answer": "No. Questo workflow modernizza la tua pagina pubblica: mantiene i fatti del tuo prodotto e le funzioni delle sezioni, aggiorna la UI. Clonare un sito terzo per apprendimento richiede comunque attenzione a marchi e design distintivi."
    },
    {
      "question": "Ho bisogno dello screenshot per riprogettare con AI?",
      "answer": "No. Il prompt testuale viene generato da solo. Lo screenshot a pagina intera aiuta con spaziature e peso visivo. Se la cattura fallisce, continua con il prompt testuale e annota tu stesso gli obiettivi visivi."
    },
    {
      "question": "Devo usare la modalità Rebuild o Design per una riprogettazione?",
      "answer": "Prima Rebuild per congelare struttura e CTA. Design aiuta a inventariare i token vecchi che vuoi sostituire. Molti team uniscono entrambi in un unico brief di riprogettazione."
    },
    {
      "question": "L’AI può riprogettare una SPA pesante di JavaScript dal mio URL?",
      "answer": "LinkToPrompt legge l’HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA possono essere estratte in modo limitato. Preferisci un URL pubblico più statico o aggiungi manualmente regioni mancanti prima di generare il prompt."
    },
    {
      "question": "LinkToPrompt memorizza l’URL del mio vecchio sito o il prompt di riprogettazione?",
      "answer": "No. Non ci sono account né archiviazione lato server di URL, prompt o screenshot. Salva il brief nel tuo repo se ti serve la cronologia delle versioni."
    }
  ]
};

export default translation;
