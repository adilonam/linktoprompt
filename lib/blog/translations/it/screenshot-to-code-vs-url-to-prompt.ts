import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Solo screenshot vs URL in prompt per ricostruzioni con IA",
  description:
    "Solo screenshot vs URL in prompt per ricostruire siti con IA: cosa cattura ciascuno, quando abbinarli e come LinkToPrompt congela l'HTML pubblico in un brief testuale.",
  readingTime: "10 min",
  sections: [
    {
      heading:
        "TL;DR: le ricostruzioni solo screenshot indovinano le etichette; URL in prompt congela il testo",
      paragraphs: [
        "**TL;DR —** Una richiesta «screenshot in codice» **solo con immagine** fa fare OCR sui pixel al modello e inventare la struttura. Un export **URL in prompt** da [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)) congela l'HTML pubblico in un brief testuale pronto per l'IA—titoli, CTA, ordine delle sezioni—più uno **screenshot a pagina intera opzionale**. Gratis, senza login. Se la cattura fallisce, il **prompt testuale funziona ancora**. Abbina entrambi quando puoi; non trattare nessuno dei due come licenza per copiare asset di un altro brand.",
        "Questa guida confronta i due approcci con onestà—senza classifiche, benchmark o tassi di successo inventati. Per il workflow di abbinamento, vedi [Screenshot in prompt](/blog/screenshot-to-prompt-website-rebuild). Per le basi dell'estrazione, vedi [Trasformare un sito in prompt IA](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Cosa chiede al modello una ricostruzione solo screenshot?",
      paragraphs: [
        "Nel percorso solo screenshot allegi un'immagine (cattura a pagina intera, fascia ritagliata o screenshot dal telefono) e chiedi a Cursor, v0, Lovable, Bolt, ChatGPT o Claude di ricostruire la UI. I modelli vision possono inferire densità del layout, peso del colore e gerarchia approssimativa.",
        "Comunque **indovinano** etichette esatte dei pulsanti, ordine della nav, nomi dei campi form e stringhe di prezzo quando l'OCR è impreciso o il testo è piccolo. I modelli spesso inventano conteggi di card, badge e testimonianze che non c'erano mai sulla pagina. Questa è la principale modalità di fallimento di screenshot-in-codice senza una fonte di verità testuale.",
      ],
      bullets: [
        "Forte su peso visivo, sensazione degli spazi e composizione complessiva",
        "Debole su stringhe esatte, ordine dei landmark e voci ripetute nelle liste",
        "Facile sovradattare chrome decorativo che il prodotto non serve",
        "Nessun vincolo di stack integrato se non li scrivi tu",
      ],
    },
    {
      heading: "Cosa cattura invece un export URL in prompt?",
      paragraphs: [
        "LinkToPrompt recupera **HTML pubblico** (con controlli SSRF), estrae segnali utili dalla pagina e usa OpenAI per modellare un prompt testuale rifinito per la tua modalità (rebuild, design, context o custom) e lo strumento di destinazione. L'export è prova di ciò che il documento espone davvero—non una sessione browser live.",
        "Opzionalmente, la stessa esecuzione può mostrare uno **screenshot a pagina intera** accanto al prompt per il download. LinkToPrompt **non** invia quell'immagine a OpenAI; solo il contenuto estratto alimenta il prompt testuale. Gli screenshot sono opzionali; la generazione del testo non aspetta il successo della cattura.",
        "Limiti onesti: app pesanti su JavaScript possono estrarre poco; URL solo login e localhost sono fuori scope; URL, prompt e screenshot non sono archiviati lato server. Flusso prodotto: [Come funziona](/how-it-works).",
      ],
      bullets: [
        "Forte su etichette, gerarchia dei titoli, CTA e ordine sezioni dall'HTML pubblico",
        "Più debole da solo su spaziatura fine, contrasto e densità visiva",
        "Markdown modificabile che puoi tagliare prima di incollare in un agente",
        "Screenshot opzionale come compagno visivo—non una dipendenza obbligatoria",
      ],
    },
    {
      heading: "Solo screenshot vs URL in prompt: fatti a confronto",
      paragraphs: [
        "Usa la tabella come checklist architetturale—non come punteggio. Scegli in base a cosa la pagina di riferimento espone nell'HTML pubblico e se il tuo strumento IA accetta immagini nello stesso turno.",
      ],
      table: {
        headers: [
          "Domanda",
          "Solo screenshot",
          "URL in prompt (testo LinkToPrompt)",
          "Entrambi insieme",
        ],
        rows: [
          [
            "Fonte di verità per il copy",
            "OCR / supposizione del modello",
            "Stringhe dall'HTML pubblico estratto",
            "Il testo vince sulle stringhe; l'immagine sull'aspetto",
          ],
          [
            "Fonte di verità per la sensazione del layout",
            "Pixel",
            "Indizi di layout in markdown (spesso incompleti)",
            "Immagine per densità; testo per regioni",
          ],
          [
            "Funziona se la cattura immagine fallisce",
            "No—l'immagine è l'input",
            "Sì—il prompt testuale funziona ancora",
            "Ripiegarsi sul solo testo",
          ],
          [
            "Migliore prima richiesta",
            "«Uguaglia questa immagine; solo dati fittizi»",
            "«Segui questo markdown; solo dati fittizi»",
            "«Stringhe dal markdown; spaziatura dall'immagine»",
          ],
          [
            "Rischio tipico",
            "Etichette inventate e statistiche false",
            "Regioni non renderizzate da JS assenti",
            "Scope eccessivo di entrambi gli artefatti insieme",
          ],
        ],
      },
    },
    {
      heading: "Quando preferire prima URL in prompt?",
      paragraphs: [
        "Preferisci URL in prompt quando **copy di marketing e struttura compaiono nell'HTML iniziale**—doc, landing page, siti marketing semplici. Vuoi etichette nav congelate, ordine H1/H2 e verbi CTA prima della rifinitura visiva.",
        "Preferiscilo anche quando il tuo agente di codice è **text-first** (molti agenti IDE funzionano meglio con un file markdown nel repo che puoi @-menzionare). Salva l'export pulito come `reference/page.md`, aggiungi stack e non-obiettivi, poi itera con checklist di etichette invece di «più simile».",
        "Handoff per stack: [URL verso Next.js App Router](/blog/url-to-nextjs-prompt), [URL verso React e Tailwind](/blog/url-to-tailwind-react-prompt), [URL verso HTML e CSS](/blog/url-to-html-css-prompt), [Lovable.dev verso Next.js](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Quando basta uno screenshot — o è meglio come artefatto principale?",
      paragraphs: [
        "Parti dallo screenshot quando l'HTML pubblico è scarso ma la **pagina marketing renderizzata mostra ancora un layout chiaro** in una cattura a pagina intera. Annota tu le stringhe mancanti prima del prompt—non inventare prezzi dei concorrenti o testimonianze.",
        "Gli screenshot aiutano anche dopo un solido brief testuale quando spaziatura, densità delle card o crop dell'hero sono ancora sbagliati. È abbinamento, non solo screenshot: tieni il markdown come fonte di verità delle stringhe. Opzioni gratuite di cattura: [Screenshot sito a pagina intera gratis](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Come eseguire il workflow ibrido onesto?",
      paragraphs: [
        "1. Incolla un URL pubblico http(s) in [LinkToPrompt](https://www.linktoprompt.com/en). Scegli **Ricostruisci questa web app** (o **Copia il design** per i token). Tieni lo screenshot opzionale attivo se prevedi di allegare un'immagine.",
        "2. Modifica il markdown: correggi nomi prodotto, elimina chrome rumoroso, aggiungi stack («Next.js App Router, TypeScript, Tailwind») e non-obiettivi («no auth, solo dati fittizi, niente statistiche inventate»).",
        "3. Scarica lo screenshot quando compare. Nello stesso turno dell'agente, incolla il testo e allega l'immagine. Dì esplicitamente: testo per stringhe e ordine sezioni; immagine per spaziatura e peso visivo.",
        "4. Accetta una schermata o una fascia UI per il primo passaggio. Richieste per sezione: [Copia una sezione UI](/blog/copy-ui-section-from-website-ai). Disciplina di spec: [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Guide correlate",
      paragraphs: [
        "Inizia da [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Approfondimento abbinamento: [Screenshot in prompt](/blog/screenshot-to-prompt-website-rebuild). Estrazione: [Trasformare un sito in prompt IA](/blog/turn-website-into-ai-prompt). Panoramica brand: [Cos'è LinkToPrompt?](/blog/what-is-linktoprompt). Altro sul [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Screenshot-in-codice è meglio di URL in prompt?",
      answer:
        "Nessuno dei due è universalmente migliore. Solo screenshot è più forte sulla sensazione visiva e più debole sulle etichette esatte. URL in prompt congela stringhe e struttura dell'HTML pubblico. Molte ricostruzioni funzionano meglio abbinando entrambi e lasciando che il testo vinca sul copy.",
    },
    {
      question: "LinkToPrompt richiede uno screenshot per il prompt testuale?",
      answer:
        "No. Il prompt testuale pronto per l'IA è generato dall'HTML pubblico in modo indipendente. Uno screenshot a pagina intera è opzionale. Se la cattura fallisce, il prompt testuale funziona ancora.",
    },
    {
      question: "LinkToPrompt invia gli screenshot a OpenAI?",
      answer:
        "No. OpenAI elabora il contenuto di pagina estratto per generare il prompt testuale. Gli screenshot sono catturati tramite un proxy server separato per visualizzazione e download e LinkToPrompt non li invia a OpenAI.",
    },
    {
      question: "Quando usare solo screenshot?",
      answer:
        "Quando hai solo un'immagine, o quando l'HTML pubblico è troppo scarso per estrarre struttura utile ma la pagina renderizzata è ancora chiara visivamente. Elenca manualmente le etichette critiche prima del prompt così il modello non le inventa.",
    },
    {
      question: "Cos'è URL in prompt con LinkToPrompt?",
      answer:
        "Incolli un URL pubblico; LinkToPrompt recupera HTML pubblico e produce un prompt testuale pronto per l'IA (spesso con segnali design system quando presenti), più uno screenshot a pagina intera opzionale. Gratis, senza login, e non archivia URL, prompt o screenshot lato server.",
    },
    {
      question: "Posso ricostruire un intero prodotto con uno screenshot o un prompt?",
      answer:
        "Tratta il primo passaggio come una schermata o una fascia UI. I prodotti completi richiedono più riferimenti, i tuoi asset di brand e non-obiettivi espliciti. LinkToPrompt non concede diritti per copiare marchi o branding distintivo di un'altra azienda.",
    },
  ],
};

export default translation;