import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Copia qualsiasi interfaccia utente con AI dall'URL di un sito web",
  "description": "Copia qualsiasi interfaccia utente da un URL pubblico in un prompt di clonazione dell'app Web per Cursor, v0, Lovable o Bolt, oltre a uno screenshot facoltativo a pagina intera. Gratuito, nessun accesso.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR: cos'è un prompt per clonare app web / siti web?",
      "paragraphs": [
        "**TL;DR —** Un **clone di app web** con l'IA (o un **prompt per clonare siti web**) inizia trasformando un URL pubblico in un brief di ricostruzione congelato—più uno **screenshot a pagina intera** opzionale—per poi incollarlo in Cursor, GitHub Copilot, v0, Lovable o Bolt. Usa [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool) in modalità **Rebuild**. Un vago “fai in modo che assomigli a questa app” fallisce perché i modelli inventano schede generiche; un **URL to prompt** congela invece struttura, gerarchia ed etichette. Se l'acquisizione fallisce, il **prompt testuale funziona comunque**.",
        "Modifica lo stack, gli obiettivi non prioritari e le etichette prima di incollare. Scarica lo screenshot opzionale e allega entrambi quando il builder accetta le immagini. Panoramica del brand: [Cos'è LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Preferisci HTML e CSS statici? Vedi [Prompt da URL a HTML e CSS](/blog/url-to-html-css-prompt). Hai bisogno solo di token? Vedi [Copia colori e token di design di un sito web con l'IA](/blog/copy-website-design-system-ai). Estrazioni di sezioni specifiche: [Copia una sezione UI da qualsiasi sito web con l'IA](/blog/copy-ui-section-from-website-ai). Mappa di conversione della landing: [Prompt per landing page da un URL](/blog/landing-page-prompt-from-url)."
      ],
      "bullets": [
        "Incolla un URL pubblico → Prompt di ricostruzione + screenshot a pagina intera opzionale",
        "Modifica etichette, obiettivi non prioritari e stack prima di incollare in uno strumento AI",
        "Prima abbina la gerarchia; poi perfeziona colori e ombre",
        "Sostituisci il branding di terze parti prima di qualsiasi deploy pubblico"
      ]
    },
    {
      "heading": "Come si prepara il riferimento prima di creare il prompt?",
      "paragraphs": [
        "Scegli prima una **singola schermata**: home della dashboard, pannello delle impostazioni o passaggio di onboarding—non un intero prodotto. LinkToPrompt legge l'HTML pubblico e non esegue completamente shell pesanti in JS, quindi scegli un URL dove il testo e la struttura critici appaiono nel documento iniziale.",
        "Dopo la generazione, modifica il prompt: rimuovi elementi di navigazione duplicati, correggi la denominazione del prodotto e contrassegna le regioni opzionali. Aggiungi note sul viewport e sullo stack (“React + Tailwind”, “plain HTML/CSS” o il tuo framework). Elenca esplicitamente gli **obiettivi non prioritari**: nessuna autenticazione, nessuna API live, usa dati fittizi.",
        "Per fedeltà visiva senza una profondità di ricostruzione completa, incolla un breve blocco di token da [Copia il sistema di design di un sito web con l'IA](/blog/copy-website-design-system-ai)."
      ],
      "bullets": [
        "Una schermata per iterazione del prompt",
        "Dati fittizi denominati nel prompt",
        "Obiettivi non prioritari espliciti (autenticazione, fatturazione, amministrazione)",
        "Markdown modificato, non output grezzo dello strumento"
      ]
    },
    {
      "heading": "Come cambia il prompt per clonare siti web a seconda dello strumento AI?",
      "paragraphs": [
        "**Cursor:** Definisci i confini dei file (`components/sidebar.tsx`, `app/(dashboard)/page.tsx`, `lib/mock-data.ts`). Incolla il blocco di ricostruzione di LinkToPrompt come `reference spec`. Abbina la gerarchia prima di perfezionare. Checklist più completa: [Clonare un sito web con Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Riduci a hero, griglia delle funzionalità e un widget; metti i token di design in cima; allega lo screenshot. Percorso dedicato: [Clonare un sito web con v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Inserisci il linguaggio del prodotto—storie utente, campi e regioni “Screen: Settings” dall'HTML. Limita strettamente i database. Confronto: [Da sito web a Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini:** Stesso pattern di markdown congelato + screenshot; vedi le guide specifiche dello strumento sotto Flussi di lavoro correlati."
      ]
    },
    {
      "heading": "Come si mappano le regioni HTML ai componenti?",
      "paragraphs": [
        "Leggi l'output di ricostruzione come una **lista di regioni**: header, landmark principali, aside, schede ripetute, cluster di form. Nomina i componenti in base alla funzione (`PricingCard`), non alla profondità del DOM. Mappa ogni pulsante a un intento: invia, naviga, apri modale.",
        "Indica le dipendenze dei dati per regione: “Gli elementi della griglia delle funzionalità sono `{ title, description, iconName }[]` da dati fittizi.” Specifica quali stringhe devono corrispondere esattamente al riferimento per il QA."
      ],
      "bullets": [
        "Un componente per banda visiva sul riferimento",
        "Interfaccia props nel primo prompt per sezioni basate sui dati",
        "Note sul comportamento per elementi non visibili in HTML statico",
        "Lista di fedeltà delle stringhe per etichette critiche per il QA"
      ]
    },
    {
      "heading": "Cosa dovresti controllare prima di considerare il clone completato?",
      "paragraphs": [
        "Confronta l'**architettura dell'informazione**: stesso numero di navigazioni primarie, ordine delle sezioni e livelli di intestazione. Fai attenzione alla **logica di business** inventata—livelli di prezzo, metriche false, badge di conformità—ed eliminali a meno che tu non abbia aggiunto disclaimer fittizi di proposito.",
        "Affina le condizioni di arresto con [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools). Acquisizioni gratuite: [Screenshot gratuito di thumbnail e homepage di un sito web](/blog/full-page-website-screenshot-free). Handoff per App Router: [Prompt di conversione da HTML a Next.js](/blog/url-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Quali flussi di lavoro correlati si abbinano a un clone di app web?",
      "paragraphs": [
        "Percorso statico: [Prompt da URL a HTML e CSS](/blog/url-to-html-css-prompt). Token: [Copia sistema di design del sito web](/blog/copy-website-design-system-ai). Template: [Template di prompt per clone di app web](/blog/web-app-clone-prompt-template). Prima ingegneria inversa: [Ingegneria inversa di un sito web con l'IA](/blog/reverse-engineer-website-with-ai).",
        "Percorsi degli strumenti: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini), [Lovable a Next.js](/blog/lovable-to-nextjs-prompt). Altro sul [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Cosa significa qui “clone di app web” o “prompt per clonare siti web”?",
      "answer": "Significa trasformare un URL pubblico in un prompt di ricostruzione più uno screenshot a pagina intera opzionale, quindi incollare quel brief congelato in Cursor, Copilot, v0, Lovable o Bolt—non chiedere al modello di navigare autonomamente il sito live."
    },
    {
      "question": "Come posso copiare qualsiasi interfaccia utente con l'IA e uno screenshot a pagina intera?",
      "answer": "Incolla l'URL pubblico in LinkToPrompt in modalità Rebuild, scarica lo screenshot a pagina intera opzionale quando appare, modifica lo stack e gli obiettivi non prioritari nel markdown, quindi incolla entrambi nel tuo strumento di codifica AI. Se l'acquisizione fallisce, continua con il prompt testuale."
    },
    {
      "question": "Posso copiare qualsiasi interfaccia utente da un'app web pubblica con l'IA?",
      "answer": "Puoi generare un prompt di ricostruzione strutturato da un URL pubblico e usarlo come ausilio per le specifiche. LinkToPrompt legge solo l'HTML pubblico; branding distintivo, loghi e asset protetti richiedono comunque le tue sostituzioni a meno che tu non abbia i diritti."
    },
    {
      "question": "È legale clonare l'interfaccia utente di un altro sito?",
      "answer": "L'HTML pubblico ti aiuta a descrivere il layout per l'apprendimento e la prototipazione. Diritto d'autore, marchio e trade dress si applicano ancora ai design distintivi. Usa i cloni privatamente per esercitarti o con il branding originale a meno che tu non abbia il permesso."
    },
    {
      "question": "Perché la mia app pesante in JS viene estratta male?",
      "answer": "LinkToPrompt non esegue l'intero ambiente JavaScript del browser. Usa un URL di marketing statico, una pagina di documentazione o aggiungi manualmente il testo per le regioni mancanti."
    },
    {
      "question": "Dovrei usare la modalità Rebuild o Design per un clone di app web?",
      "answer": "Rebuild per la struttura dei componenti e le regioni dello schermo; Design per i token e la gerarchia visiva. Molti team eseguono entrambe le modalità e uniscono le sezioni in un unico prompt principale."
    },
    {
      "question": "Posso clonare in HTML e CSS semplici invece di React?",
      "answer": "Sì. Usa lo stesso export di LinkToPrompt con un'intestazione di stack HTML e CSS statici. Consulta la guida al prompt da URL a HTML e CSS per i template copia-incolla."
    },
    {
      "question": "LinkToPrompt fornisce sia un prompt che uno screenshot?",
      "answer": "Sì. Ogni esecuzione produce un prompt testuale pronto per l'IA dall'HTML pubblico. Uno screenshot a pagina intera è opzionale e viene mostrato accanto al prompt quando l'acquisizione ha successo. Se lo screenshot fallisce, il prompt testuale funziona comunque."
    }
  ]
};

export default translation;
