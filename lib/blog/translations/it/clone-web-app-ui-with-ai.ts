import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt per Clonare Web App: Copia Qualsiasi UI con l'AI",
  "description": "Prompt per clonare web app / siti web: trasforma un URL pubblico in un brief di ricostruzione più uno screenshot opzionale per Cursor, v0, Lovable o Bolt. Gratis.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR: cos’è un prompt per clonare web app / siti web?",
      "paragraphs": [
        "**TL;DR —** Un **clone di web app** con AI (o un **prompt per clonare siti web**) inizia trasformando un URL pubblico in un brief di ricostruzione congelato—più uno **screenshot a pagina intera** opzionale—per poi incollarlo in Cursor, GitHub Copilot, v0, Lovable o Bolt. Usa [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool) in modalità **Rebuild**. Un vago “fallo sembrare questa app” fallisce perché i modelli inventano schede generiche; un **URL to prompt** congela invece struttura, gerarchia ed etichette. Se la cattura fallisce, il **prompt testuale funziona comunque**.",
        "Modifica stack, non-goals ed etichette prima di incollare. Scarica lo screenshot opzionale e allega entrambi quando il builder accetta immagini. Panoramica del brand: [Cos’è LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Preferisci HTML & CSS statici? Vedi [URL to HTML & CSS prompt](/blog/url-to-html-css-prompt). Ti servono solo i token? Vedi [Copia colori e design token di un sito con AI](/blog/copy-website-design-system-ai). Esclusioni a livello di sezione: [Copia una sezione UI da qualsiasi sito con AI](/blog/copy-ui-section-from-website-ai). Mappa di conversione landing: [Prompt landing page da URL](/blog/landing-page-prompt-from-url)."
      ],
      "bullets": [
        "Incolla un URL pubblico → prompt di ricostruzione + screenshot a pagina intera opzionale",
        "Modifica etichette, non-goals e stack prima di incollare in uno strumento AI",
        "Allinea prima la gerarchia; poi rifinisci colori e ombre",
        "Sostituisci il branding di terze parti prima di qualsiasi deploy pubblico"
      ]
    },
    {
      "heading": "Come prepari il riferimento prima di creare il prompt?",
      "paragraphs": [
        "Scegli prima uno **schermo singolo**: home dashboard, pannello impostazioni o step di onboarding—non un prodotto intero. LinkToPrompt legge l’HTML pubblico e non esegue completamente shell pesanti di JS, quindi scegli un URL dove copia critica e struttura appaiono nel documento iniziale.",
        "Dopo la generazione, modifica il prompt: rimuovi voci di navigazione duplicate, correggi nomi prodotto e marca regioni opzionali. Aggiungi note sul viewport e stack (“React + Tailwind”, “HTML/CSS semplice” o il tuo framework). Elenca esplicitamente i **non-goals**: niente autenticazione, niente API live, usa dati mock.",
        "Per fedeltà visiva senza profondità di ricostruzione completa, incolla un breve blocco token da [Copia il design system di un sito con AI](/blog/copy-website-design-system-ai)."
      ],
      "bullets": [
        "Uno schermo per iterazione di prompt",
        "Fixture di dati mock nominati nel prompt",
        "Non-goals espliciti (auth, billing, admin)",
        "Markdown modificato, non output grezzo dello strumento"
      ]
    },
    {
      "heading": "Come cambia il prompt per clonare siti web a seconda dello strumento AI?",
      "paragraphs": [
        "**Cursor:** Definisci i confini dei file (`components/sidebar.tsx`, `app/(dashboard)/page.tsx`, `lib/mock-data.ts`). Incolla il blocco di ricostruzione LinkToPrompt come `reference spec`. Allinea la gerarchia prima di rifinire. Checklist completa: [Clona un sito con Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Riduci a hero, griglia funzionalità e un widget; metti i design token in cima; allega lo screenshot. Percorso dedicato: [Clona un sito con v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Fornisci linguaggio prodotto—user stories, campi e regioni “Screen: Settings” dall’HTML. Limita strettamente i database. Affiancati: [Sito web a Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini:** Stesso pattern markdown congelato + screenshot; vedi le guide specifiche per strumento sotto Flussi di lavoro correlati."
      ]
    },
    {
      "heading": "Come mappi le regioni HTML ai componenti?",
      "paragraphs": [
        "Leggi l’output di ricostruzione come una **lista di regioni**: header, punti di riferimento principali, aside, schede ripetute, cluster di form. Nomina i componenti in base alla funzione (`PricingCard`), non alla profondità DOM. Mappa ogni bottone a un intento: invia, naviga, apri modale.",
        "Dichiara le dipendenze dati per regione: “Gli elementi della griglia funzionalità sono `{ title, description, iconName }[]` da dati mock.” Specifica quali stringhe devono corrispondere esattamente al riferimento per QA."
      ],
      "bullets": [
        "Un componente per ogni banda visiva nel riferimento",
        "Interfaccia props nel primo prompt per sezioni guidate dai dati",
        "Note comportamentali per elementi non visibili in HTML statico",
        "Lista di fedeltà stringhe per etichette critiche per QA"
      ]
    },
    {
      "heading": "Cosa controlli prima di considerare il clone completato?",
      "paragraphs": [
        "Confronta **architettura informativa**: stesso numero di voci nav primarie, ordine delle sezioni e livelli di intestazione. Attento a logiche di business inventate—livelli di prezzo, metriche false, badge di conformità—e cancellale a meno che tu non abbia aggiunto disclaimer fittizi apposta.",
        "Affina le condizioni di stop con [Prompt engineering per strumenti AI di coding](/blog/prompt-engineering-ai-coding-tools). Catture gratuite: [Thumbnail sito e screenshot homepage gratuiti](/blog/full-page-website-screenshot-free). Passaggio App Router: [Prompt conversione HTML a Next.js](/blog/url-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Quali flussi di lavoro correlati si abbinano a un clone di web app?",
      "paragraphs": [
        "Percorso statico: [URL to HTML & CSS prompt](/blog/url-to-html-css-prompt). Token: [Copia design system sito](/blog/copy-website-design-system-ai). Template: [Template prompt web app clone](/blog/web-app-clone-prompt-template). Prima ingegnerizza al contrario: [Reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai).",
        "Percorsi strumenti: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini), [Lovable a Next.js](/blog/lovable-to-nextjs-prompt). Altro sul [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Cosa significa qui “web app clone” o “website cloning prompt”?",
      "answer": "Significa trasformare un URL pubblico in un prompt di ricostruzione più uno screenshot a pagina intera opzionale, per poi incollare quel brief congelato in Cursor, Copilot, v0, Lovable o Bolt—non chiedere al modello di navigare il sito live senza aiuti."
    },
    {
      "question": "Come posso copiare qualsiasi UI con AI e uno screenshot a pagina intera?",
      "answer": "Incolla l’URL pubblico in LinkToPrompt in modalità Rebuild, scarica lo screenshot a pagina intera opzionale quando appare, modifica stack e non-goals nel markdown, poi incolla entrambi nel tuo strumento AI di coding. Se la cattura fallisce, continua con il prompt testuale."
    },
    {
      "question": "Posso copiare qualsiasi UI da una web app pubblica con AI?",
      "answer": "Puoi generare un prompt di ricostruzione strutturato da un URL pubblico e usarlo come aiuto alla specifica. LinkToPrompt legge solo HTML pubblico; branding distintivo, loghi e asset protetti richiedono comunque tue sostituzioni a meno che tu non abbia i diritti."
    },
    {
      "question": "È legale clonare l’UI di un altro sito?",
      "answer": "L’HTML pubblico ti aiuta a descrivere il layout per apprendimento e prototipazione. Copyright, marchi e trade dress si applicano ancora a design distintivi. Usa i cloni privatamente per pratica o con branding originale a meno che tu non abbia permessi."
    },
    {
      "question": "Perché la mia app pesante di JS si estrae male?",
      "answer": "LinkToPrompt non esegue l’intero ambiente JavaScript del browser. Usa un URL statico marketing, pagina docs o aggiungi copia manuale per regioni mancanti."
    },
    {
      "question": "Devo usare Rebuild o Design mode per un clone di web app?",
      "answer": "Rebuild per struttura componenti e regioni schermo; Design per token e gerarchia visiva. Molti team usano entrambi e uniscono le sezioni in un prompt master."
    },
    {
      "question": "Posso clonare in HTML e CSS semplici invece che in React?",
      "answer": "Sì. Usa lo stesso export LinkToPrompt con header stack HTML & CSS statico. Vedi la guida URL to HTML & CSS prompt per template da copiare e incollare."
    },
    {
      "question": "LinkToPrompt fornisce sia prompt che screenshot?",
      "answer": "Sì. Ogni esecuzione produce un prompt testuale pronto per AI da HTML pubblico. Uno screenshot a pagina intera è opzionale e mostrato accanto al prompt se la cattura ha successo. Se lo screenshot fallisce, il prompt testuale funziona comunque."
    }
  ]
};

export default translation;
