import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Screenshot a Prompt: Abbina una Cattura a Pagina Intera con Testo AI",
  "description": "Screenshot a prompt: abbina una cattura di un sito web a pagina intera con l'esportazione di testo AI di LinkToPrompt in ChatGPT, Claude, Cursor, v0, Lovable o Bolt—il prompt funziona anche se l'immagine fallisce.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "I prompt testuali e gli screenshot rispondono a domande diverse",
      "paragraphs": [
        "Quando ricostruisci un sito web con l'AI, un **prompt testuale** dice al modello cosa dice la pagina e come è strutturata. Uno **screenshot a pagina intera** mostra come questi elementi appaiono insieme: spaziatura, allineamento, contrasto e peso visivo che i riassunti HTML spesso appiattiscono.",
        "Abbinare entrambi è la risposta pratica ai flussi di lavoro “screenshot a prompt” e “screenshot di sito web a prompt di codice”. Incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com) o usa [lo strumento sulla homepage](/#tool). Ottieni un prompt testuale pronto per l'AI dall'HTML pubblico della pagina, più uno screenshot opzionale a pagina intera che puoi scaricare e allegare nella stessa sessione di chat o di builder.",
        "Stai scegliendo tra brief solo immagine e brief HTML-first? Vedi il confronto onesto [Solo screenshot vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Per opzioni di cattura gratuite—incluse quelle integrate in Chrome/Firefox rispetto a un flusso di lavoro URL—vedi [Screenshot del mio sito web gratis: cattura a pagina intera + prompt AI](/blog/full-page-website-screenshot-free). Stai clonando una navbar, un hero o una fascia di prezzo? Vedi [Copia qualsiasi UI da un sito web](/blog/copy-ui-section-from-website-ai). Questa guida spiega a cosa serve ogni artefatto, come LinkToPrompt li produce e come consegnarli entrambi a ChatGPT, Claude, Cursor, v0, Lovable o Bolt senza inventare dettagli mancanti."
      ]
    },
    {
      "heading": "Cosa genera LinkToPrompt da un URL",
      "paragraphs": [
        "Incolli un **URL pubblico http(s)**. LinkToPrompt recupera l'HTML della pagina (con protezioni SSRF), estrae segnali utili e utilizza OpenAI per produrre un prompt raffinato sintonizzato per la tua modalità (rebuild, design, context o custom) e lo strumento di destinazione.",
        "In parallelo, quando “Includi screenshot opzionale” è attivo, l'app richiede uno screenshot a pagina intera tramite il suo proxy di screenshot del server (supportato dall'API di screenshot saas-backend). Quell'immagine viene mostrata accanto al prompt e può essere scaricata. Lo screenshot **non** viene inviato a OpenAI da LinkToPrompt; solo il contenuto estratto della pagina viene utilizzato per scrivere il prompt testuale.",
        "Se lo screenshot fallisce o non è disponibile, il **prompt testuale funziona comunque**. La generazione non attende l'immagine. Questa separazione è importante: URL-to-prompt è il percorso principale; lo screenshot è un compagno visivo opzionale."
      ],
      "bullets": [
        "Prompt testuale: struttura, testo, CTA e indicazioni di layout dall'HTML pubblico",
        "Screenshot: anteprima opzionale a pagina intera per un riferimento visivo",
        "Nessuna cronologia lato server di URL, prompt o screenshot",
        "Le app pesanti in JS potrebbero estrarre poco; lo screenshot può comunque aiutare a colmare lacune visive che annoti a mano"
      ]
    },
    {
      "heading": "Perché la coppia batte uno solo",
      "paragraphs": [
        "Uno screenshot da solo costringe il modello a **OCR e indovinare**: etichette dei pulsanti, gerarchia dei titoli e campi dei moduli diventano pixel. I modelli spesso inventano sistemi di spaziatura o perdono schemi di schede ripetuti. Un prompt testuale da solo è forte su stringhe e ordine delle sezioni, ma più debole su densità, spazi bianchi e “questa banda sembra più pesante di quella”.",
        "Insieme, il prompt testuale è la **fonte di verità per parole e struttura**, e lo screenshot è la **fonte di verità per l'aspetto**. Chiedi al modello di seguire il markdown per le etichette e l'ordine delle sezioni, e di abbinare la gerarchia visiva dall'immagine—senza inventare testo che non è nel prompt.",
        "Per un flusso di lavoro di estrazione più profondo senza l'angolo visivo, vedi [Come trasformare qualsiasi sito web in un prompt AI](/blog/turn-website-into-ai-prompt). Per l'inquadramento dello strumento di codifica dopo aver ottenuto entrambi gli artefatti, vedi [Come clonare un'interfaccia utente di un'app web con l'AI](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "Passo dopo passo: URL a prompt + screenshot",
      "paragraphs": [
        "Apri [/#tool](/#tool), incolla l'URL di riferimento pubblico, scegli **Rebuild** (o Design se hai bisogno principalmente di token), seleziona il tuo strumento di destinazione e lascia abilitato lo screenshot opzionale. Genera.",
        "Dai un'occhiata al markdown per primo: correggi i nomi dei prodotti, elimina nav/footer rumorosi e aggiungi vincoli di stack (“Next.js App Router, Tailwind”). Scarica lo screenshot JPEG quando appare.",
        "Nel tuo AI builder, incolla il prompt modificato, quindi allega o incolla lo screenshot nello **stesso** turno quando il prodotto supporta le immagini. Dì esplicitamente al modello: “Usa il testo per stringhe e struttura esatte; usa l'immagine per spaziatura, allineamento e peso visivo. Non inventare prezzi o testimonianze.”",
        "Le ricostruzioni di landing page beneficiano di una mappa di conversione oltre a questa coppia—vedi [Come scrivere un buon prompt per ricostruire una landing page](/blog/rebuild-landing-page-prompt)."
      ],
      "bullets": [
        "Modifica il prompt testuale prima di allegare l'immagine",
        "Una schermata di riferimento per sessione quando possibile",
        "Indica gli obiettivi non desiderati (no auth, solo dati mock) nel blocco di testo",
        "Se lo screenshot manca, procedi con il testo e annota tu stesso le incognite visive"
      ]
    },
    {
      "heading": "Come allegare entrambi in ogni AI builder",
      "paragraphs": [
        "**ChatGPT e Claude:** Incolla il prompt, quindi carica o incolla lo screenshot scaricato nello stesso messaggio. Le chat con capacità di visione usano l'immagine per il layout mentre il testo mantiene le etichette esatte. LinkToPrompt mostra questo suggerimento quando ChatGPT o Claude è selezionato come target.",
        "**Cursor:** Mantieni il prompt pulito come file di repository (ad esempio `reference-page.md`) e rilascia lo screenshot in una cartella `references/`. Menziona entrambi nel messaggio dell'agente (`@reference-page.md` più l'immagine). Chiedi prima la struttura, poi la rifinitura visiva rispetto allo screenshot. Per un percorso end-to-end Cursor-first, vedi [Come clonare un sito web con Cursor](/blog/clone-website-with-cursor).",
        "**v0, Lovable e Bolt:** Incolla il prompt di rebuild o design nella chat del builder, quindi allega lo screenshot se l'interfaccia utente accetta immagini. Se un builder è solo testuale nel tuo piano, usa comunque il prompt testuale e descrivi uno o due spunti visivi dallo screenshot in un breve elenco puntato (larghezza massima del contenuto, sensazione di spazio tra le schede, ritaglio dell'immagine hero). Per una checklist di incolla builder per builder, vedi [Lovable, Bolt & v0 prompt da qualsiasi sito web](/blog/website-to-lovable-bolt-v0-prompt). Spostare un'anteprima finita in Next.js? Vedi [Lovable.dev a Next.js: flusso di lavoro prompt AI](/blog/lovable-to-nextjs-prompt).",
        "Tra gli strumenti, preferisci **criteri di accettazione** che citano entrambe le fonti: “H1 corrisponde alla stringa del prompt” e “l'impilamento dell'hero corrisponde allo screenshot su desktop”. Questo stile di checklist è ampliato in [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools). Preferisci una scomposizione della struttura prima di allegare le immagini? Vedi [Come fare reverse engineering di un sito web con l'AI](/blog/reverse-engineer-website-with-ai)."
      ]
    },
    {
      "heading": "Quando lo screenshot aiuta di più—e quando no",
      "paragraphs": [
        "Gli screenshot aiutano quando la pagina è **visivamente densa**: livelli sovrapposti, griglie insolite, scale di testo strette o colori del brand che l'estrazione cattura solo parzialmente. Aiutano anche quando l'HTML pubblico è scarno ma la pagina di marketing renderizzata mostra comunque un layout chiaro che puoi vedere nella cattura.",
        "Aiutano meno per pagine di documentazione lunghe dove il modello ha bisogno principalmente di titoli e corpo del testo, o quando la cattura fallisce. In questi casi, affidati al prompt testuale e aggiungi le tue note. LinkToPrompt legge solo l'HTML pubblico e non esegue completamente app pesanti in JavaScript, quindi nessuno dei due artefatti è un clone perfetto del browser live.",
        "Non trattare mai uno screenshot come licenza per copiare branding distintivo o asset protetti. La coppia è un **ausilio di specifica** per la ricostruzione con la tua identità di prodotto, a meno che tu non abbia i diritti sul riferimento. Altri passaggi di agente sono disponibili sul [Blog](/blog), incluso [GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Cosa significa “screenshot a prompt” con LinkToPrompt?",
      "answer": "Significa usare uno screenshot a pagina intera insieme a un prompt testuale generato da un URL pubblico. LinkToPrompt crea il prompt testuale dall'HTML recuperato tramite OpenAI e può mostrare uno screenshot opzionale accanto ad esso per scaricarlo e allegarlo in un AI builder."
    },
    {
      "question": "Lo screenshot è necessario affinché il prompt testuale funzioni?",
      "answer": "No. Il prompt testuale viene generato indipendentemente. Se il backend dello screenshot non è disponibile o disattivi l'opzione, ottieni comunque il prompt pronto per l'AI."
    },
    {
      "question": "LinkToPrompt invia lo screenshot a OpenAI?",
      "answer": "No. OpenAI elabora il contenuto estratto della pagina per generare il prompt testuale. Lo screenshot viene catturato tramite un proxy server separato e non viene inviato a OpenAI da LinkToPrompt."
    },
    {
      "question": "Posso ricostruire un sito da un solo screenshot?",
      "answer": "Puoi provare, ma i modelli spesso interpretano male le etichette e inventano la struttura. Abbinare lo screenshot con un'esportazione di testo URL-to-prompt fornisce stringhe, ordine delle sezioni e vincoli più chiari."
    },
    {
      "question": "Quale modalità dovrei usare per un flusso di lavoro da screenshot di sito web a prompt di codice?",
      "answer": "Usa Rebuild quando vuoi regioni di layout e spunti interattivi per gli strumenti di codifica. Usa Design quando i token e la gerarchia visiva contano di più. Molte persone generano Rebuild, quindi aggiungono un breve estratto di Design prima di allegare lo screenshot."
    }
  ]
};

export default translation;
