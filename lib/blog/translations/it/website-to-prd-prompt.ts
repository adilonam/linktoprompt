import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Da sito web a PRD: Prompt per specifiche di prodotto per sviluppatori AI",
  "description": "Da sito web a PRD: trasforma qualsiasi URL pubblico di un'app web in un prompt per specifiche di prodotto più screenshot opzionale—storie, requisiti e criteri di accettazione per sviluppatori AI.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Risposta breve: da sito web a PRD da un URL pubblico",
      "paragraphs": [
        "Un flusso di lavoro **da sito web a PRD** trasforma un URL pubblico di un'app web o di marketing in un **prompt per specifiche di prodotto**—dichiarazione del problema, utenti, lavori da svolgere, requisiti delle schermate, campi dati e criteri di accettazione—prima di chiedere a un AI builder di scrivere codice. Incolla l'URL in [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento nella homepage](/#tool)), genera un prompt testuale pronto per l'AI più uno **screenshot opzionale a pagina intera**, quindi rimodella quell'export in un PRD che lo sviluppatore può eseguire. Se la cattura fallisce, il **prompt testuale funziona comunque**.",
        "Questo non è lo stesso di un brief per rifare pixel per pixel. Le guide di rifacimento congelano etichette e layout per clonare l'interfaccia utente; un PRD congela **l'intento del prodotto**—per chi è, cosa deve funzionare e cosa è fuori ambito—così che Cursor, Claude, Copilot, Lovable, Bolt o v0 non inventino funzionalità solo da uno screenshot bello da vedere.",
        "Inizia con le basi dell'estrazione in [Come trasformare un sito web in un prompt AI](/blog/turn-website-into-ai-prompt). Preferisci un’analisi strutturale prima dei requisiti? Vedi [Come fare reverse engineering di un sito web con AI](/blog/reverse-engineer-website-with-ai). Quando sei pronto per codificare l’interfaccia, continua con [Clonare un’app web: copia qualsiasi UI con AI](/blog/clone-web-app-ui-with-ai), [Come clonare un sito web con Cursor](/blog/clone-website-with-cursor) o [Da sito web a prompt per Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt). Disciplina delle specifiche dopo il PRD: [Prompt engineering per strumenti di coding AI](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Quando un prompt PRD batte un prompt di rifacimento",
      "paragraphs": [
        "Usa un **prompt per specifiche di prodotto** quando la pagina live è un riferimento per *cosa fa il prodotto*, non un design da replicare pixel per pixel. Casi tipici: analisi competitiva per la tua roadmap, trasformare un sito marketing di un concorrente in storie di backlog, o fornire un brief a un AI builder prima di scegliere uno stack.",
        "Rimani su un rifacimento o esportazione di design quando la fedeltà di layout, CTA e gerarchia visiva è l’obiettivo—questi casi sono coperti in [prompt per landing page per strumenti di coding AI](/blog/rebuild-landing-page-prompt) e [copia colori e font di un sito con AI](/blog/copy-website-design-system-ai).",
        "I limiti onesti del prodotto restano: LinkToPrompt legge solo **HTML pubblico**, non esegue completamente app pesanti di JavaScript e non memorizza URL, prompt o screenshot lato server. Preferisci un URL pubblico di marketing, prezzi o documentazione dove il testo appare nel documento iniziale."
      ],
      "bullets": [
        "PRD prima: ambito poco chiaro, molti stakeholder o rifacimento greenfield nel tuo brand",
        "Rifacimento prima: una schermata, corrispondenza stretta di ordine sezioni ed etichette",
        "Design prima: token e ruoli visivi senza linguaggio completo di prodotto",
        "Modifica sempre l’export di LinkToPrompt prima di chiamarlo PRD"
      ]
    },
    {
      "heading": "Passo 1: Genera il brief della pagina (+ screenshot opzionale)",
      "paragraphs": [
        "Apri [/#tool](/#tool). Incolla un **URL pubblico http(s)**. Scegli **Rebuild** se vuoi regioni, CTA ed etichette simili a campi; scegli **Context** se ti serve principalmente una narrazione leggibile per ricerca. Imposta lo strumento target sul builder che briefarai dopo (Cursor, Lovable, Bolt, v0, ChatGPT, Claude o generico).",
        "Genera, poi scorri il markdown: correggi nomi di prodotto, elimina righe rumorose di footer/legali e annota regioni mancanti renderizzate client-side. Scarica lo screenshot a pagina intera opzionale quando appare—allegalo dopo come ancoraggio visivo, non come sostituto dei requisiti. Gli screenshot non sono inviati a OpenAI da LinkToPrompt.",
        "Per un tour del prodotto fetch → extract → generate, vedi [Come funziona](/how-it-works). Per alternative gratuite di cattura, vedi [Screenshot gratuito a pagina intera da qualsiasi URL](/blog/full-page-website-screenshot-free)."
      ],
      "bullets": [
        "Un URL / una schermata primaria per il primo passaggio PRD",
        "Il markdown modificato è la fonte di verità; il sito live può cambiare domani",
        "Screenshot opzionale; il prompt testuale è obbligatorio per lo scheletro PRD"
      ]
    },
    {
      "heading": "Passo 2: Rimodella l’export in uno scheletro PRD",
      "paragraphs": [
        "Mantieni le sezioni di LinkToPrompt come **evidenza**, poi riscrivi la parte superiore del documento come specifica di prodotto. Uno scheletro affidabile appare così:"
      ],
      "bullets": [
        "Problema: un paragrafo sul dolore dell’utente che la pagina implica",
        "Utenti e lavori: chi arriva qui e cosa cerca di completare",
        "In ambito / fuori ambito: schermate, autenticazione, pagamenti, amministrazione—sii esplicito",
        "Requisiti funzionali: comportamenti numerati dedotti da CTA, form e navigazione",
        "Contenuti e dati: campi, liste, stati vuoti, solo mock fixtures",
        "Non funzionali: stack, accessibilità, breakpoint responsive di interesse",
        "Criteri di accettazione: checklist legate al prompt (niente metriche inventate)",
        "Riferimento: markdown LinkToPrompt pulito + nota allegato screenshot opzionale"
      ]
    },
    {
      "heading": "Passo 3: Scrivi requisiti che gli sviluppatori AI possano eseguire",
      "paragraphs": [
        "Traduci l’interfaccia visibile in **requisiti testabili**, non impressioni. “CTA primaria avvia prova” diventa “L’etichetta del pulsante primario corrisponde alla stringa di riferimento; clic apre `/signup` stub con mock di successo.” I form diventano liste di campi: nome, tipo, obbligatorio, suggerimento di validazione.",
        "Vieta prove sociali inventate: se il riferimento mostra testimonianze o statistiche che non rilascerai, segnale come **segnaposto da sostituire** o **da omettere in v1**. Mai chiedere al modello di inventare valutazioni, numeri utenti o premi.",
        "Nomina file o confini di route quando la destinazione è un agente di coding: `app/page.tsx`, `components/hero.tsx`, `lib/mock-data.ts`. Gli strumenti builder-first (Lovable, Bolt, v0) preferiscono linguaggio di prodotto e nomi di schermate rispetto ai percorsi file—vedi [Da sito web a prompt per Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Per agenti IDE, salva il PRD come `docs/prd-reference.md` e menzionalo con @ in [Cursor](/blog/clone-website-with-cursor) o [modalità agente GitHub Copilot](/blog/clone-website-with-github-copilot). Esportare una preview builder finita in App Router dopo? Vedi [Lovable.dev a Next.js: workflow prompt AI](/blog/lovable-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Esempio di blocco prompt PRD (compila dal tuo export)",
      "paragraphs": [
        "Dopo la pulizia, anteponi un breve blocco come il seguente, poi incolla il corpo LinkToPrompt sotto un’intestazione `## Reference page extraction`:"
      ],
      "bullets": [
        "Obiettivo: rifare questa singola schermata pubblica come demo prodotto con dati mock",
        "Utenti: visitatore alla prima visita che valuta l’offerta; lavoro = capire il valore e cliccare la CTA primaria",
        "Fuori ambito: autenticazione, fatturazione, API live, amministrazione, navigazione multipagina oltre ai link elencati",
        "Stack: Next.js App Router, TypeScript, Tailwind (o default builder)",
        "Accettazione: H1 e CTA primaria corrispondono alle stringhe di riferimento; ordine sezioni corrisponde; nessuna statistica inventata",
        "Aspetto visivo: usa lo screenshot opzionale per spaziatura/peso solo se allegato"
      ]
    },
    {
      "heading": "Checklist di revisione prima di consegnare a un AI builder",
      "paragraphs": [
        "Conferma che ogni riga di accettazione corrisponda a qualcosa nell’estrazione pulita o nella tua voce di prodotto—non a metriche ipotizzate del concorrente. Conferma che i non-obiettivi appaiano due volte: una nell’intestazione PRD e una nel primo messaggio chat allo sviluppatore.",
        "Se la pagina è principalmente una landing di conversione, integra la struttura di conversione da [Prompt landing page per strumenti di coding AI](/blog/rebuild-landing-page-prompt). Se ti serve ancora uno scheletro clone da riempire dopo il PRD, usa [Prompt clone app web: template copia-incolla](/blog/web-app-clone-prompt-template).",
        "Le condizioni di stop appartengono allo stesso file: cosa significa “finito”, cosa non rifattorizzare e quali test o controlli manuali eseguire. Espandi questo livello con [Prompt engineering per strumenti di coding AI](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Flussi di lavoro correlati",
      "paragraphs": [
        "Panoramica estrazione: [Come trasformare un sito web in un prompt AI](/blog/turn-website-into-ai-prompt). Analisi strutturale: [Reverse engineering di un sito web con AI](/blog/reverse-engineer-website-with-ai). Percorsi clone UI: [Clonare app web](/blog/clone-web-app-ui-with-ai), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini).",
        "Builder: [Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt), [Lovable a Next.js](/blog/lovable-to-nextjs-prompt). Contesto chat: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Catture gratuite: [Screenshot sito a pagina intera](/blog/full-page-website-screenshot-free). Sfoglia il [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Cosa significa “da sito web a PRD”?",
      "answer": "Significa trasformare un sito web pubblico o un URL di app web in un prompt in stile requisiti di prodotto—utenti, ambito, requisiti e criteri di accettazione—così che un AI builder possa implementare il tuo prodotto invece di indovinare da un URL o screenshot nudo."
    },
    {
      "question": "In cosa un prompt PRD è diverso da un prompt di rifacimento?",
      "answer": "Un prompt di rifacimento enfatizza regioni di layout, etichette e gerarchia visiva per clonare una schermata. Un prompt PRD enfatizza intento di prodotto, ambito e requisiti testabili. Spesso parti dallo stesso export LinkToPrompt e riscrivi la parte superiore del documento."
    },
    {
      "question": "LinkToPrompt genera automaticamente un PRD finito?",
      "answer": "No. Genera un brief pagina pronto per AI da HTML pubblico più uno screenshot opzionale a pagina intera. Rimodelli quel brief in sezioni PRD e criteri di accettazione prima di consegnarlo a uno sviluppatore."
    },
    {
      "question": "Ho bisogno dello screenshot per un flusso da sito web a PRD?",
      "answer": "No. Il prompt testuale è sufficiente per redigere i requisiti. Allegalo opzionalmente quando vuoi un ancoraggio visivo per spaziatura e gerarchia. Se la cattura fallisce, continua con il prompt testuale."
    },
    {
      "question": "Quale modalità LinkToPrompt devo usare per un PRD?",
      "answer": "Usa Rebuild quando contano CTA, form e struttura sezioni per i requisiti. Usa Context quando ti serve principalmente la narrazione leggibile della pagina per ricerca. Molti team eseguono Rebuild una volta, poi modificano l’export in intestazioni PRD."
    },
    {
      "question": "Posso usarlo per dashboard prodotto autenticati?",
      "answer": "LinkToPrompt recupera solo HTML pubblico. Per app con login, usa un URL pubblico di marketing o documentazione, o incolla tu stesso le regioni mancanti nel PRD."
    },
    {
      "question": "L’AI inventerà metriche o testimonianze nel PRD?",
      "answer": "Potrebbe, a meno che non lo vieti. Specifica che statistiche, premi e citazioni devono provenire dal riferimento pulito o dal tuo testo approvato—ed elimina tutto ciò che viene inventato durante la revisione."
    }
  ]
};

export default translation;
