import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Richiesta Lovable, Bolt e v0 da qualsiasi sito web",
  "description": "Trasforma qualsiasi sito web pubblico in un prompt di ricostruzione Lovable, Bolt.new o v0 più uno screenshot opzionale a pagina intera, quindi incollalo nel builder. Gratuito, nessun accesso.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL del sito web → prompt Lovable / Bolt.new / v0 + screenshot",
      "paragraphs": [
        "**TL;DR —** Un prompt da **sito web a Lovable**, **Bolt.new** o **v0** inizia allo stesso modo: incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento della homepage](/#tool)), scegli **Rebuild** (o **Design**), imposta lo strumento di destinazione e copia il markdown pronto per l'AI più uno **screenshot opzionale a pagina intera**. Usalo per landing page, shell di app, dashboard o pagine di negozio. Una richiesta di una riga \"clona questa landing page SaaS\" lascia i builder a indovinare; un brief **da sito web a prompt** congelato blocca ciò che l'HTML pubblico mostra effettivamente. Se l'immagine non è disponibile, il **prompt testuale funziona comunque**.",
        "Mantieni lo screenshot opzionale a pagina intera attivo e scaricalo per allegarlo accanto al testo quando il builder accetta le immagini, oppure acquisiscilo con gli strumenti del browser come in [screenshot del mio sito web gratis](/blog/full-page-website-screenshot-free).",
        "Preferisci un passaggio di design/wireframe in Figma invece di un builder di codice? Vedi [URL del sito web a prompt Figma](/blog/website-to-figma-prompt). Playbook UI multi-strumento più ampio: [Clonare un'interfaccia utente di un'applicazione web con l'AI](/blog/clone-web-app-ui-with-ai). Passaggio di URL focalizzato sulle landing page: [Prompt per landing page da un URL](/blog/landing-page-prompt-from-url).",
        "Stai convertendo un'anteprima esistente di Lovable, Bolt o v0 in un repository Next.js App Router? Usa la guida dedicata [Prompt di conversione da Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) — non questo articolo sull'incollaggio nel builder.",
        "Approfondimenti specifici per strumento: [Clonare un sito web con Bolt.new](/blog/clone-website-with-bolt); [Clonare un sito web con Lovable](/blog/clone-website-with-lovable); [Clonare un sito web con v0](/blog/clone-website-with-v0). Prima la specifica del prodotto: [Da sito web a PRD](/blog/website-to-prd-prompt). Pagine di negozio: [Ricostruire un negozio online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Una banda: [Copiare una sezione UI](/blog/copy-ui-section-from-website-ai). Percorso Cursor: [Clonare un sito web con Cursor](/blog/clone-website-with-cursor). Maggiori informazioni sul [Blog](/blog)."
      ]
    },
    {
      "heading": "Passaggio 1: Genera il prompt (e lo screenshot opzionale)",
      "paragraphs": [
        "Apri [/#tool](/#tool). Incolla un **URL http(s) pubblico** dove il testo e il layout importanti appaiono nell'HTML iniziale — le pagine di marketing e i documenti di solito funzionano meglio delle shell pesantemente renderizzate lato client.",
        "Scegli la modalità **Rebuild this web app** quando desideri struttura, regioni e CTA. Scegli **Copy the design** quando hai bisogno principalmente di colori, tipo e indicazioni di spaziatura. Imposta lo strumento di destinazione su **Lovable**, **Bolt** o **v0** in modo che il testo di inquadratura corrisponda a quel builder. Lascia lo screenshot opzionale abilitato se prevedi di allegare un riferimento visivo.",
        "Genera, quindi scorri il markdown: correggi i nomi dei prodotti, elimina il rumore del piè di pagina/legale e aggiungi una riga di stack se necessario (\"React + Tailwind\", \"mantieni il layout desktop-first\"). Scarica lo screenshot quando appare. Se l'immagine fallisce, il **prompt testuale funziona comunque** — la generazione non dipende dallo screenshot."
      ],
      "bullets": [
        "Un URL di riferimento pubblico per il primo passaggio",
        "Strumento di destinazione impostato su Lovable, Bolt o v0 prima della generazione",
        "Modifica il markdown prima di incollarlo in un builder",
        "Screenshot opzionale; il prompt testuale è il risultato principale"
      ]
    },
    {
      "heading": "Passaggio 2: Cosa incollare in Lovable",
      "paragraphs": [
        "Nella chat di Lovable, incolla l'**esportazione LinkToPrompt modificata** come primo messaggio. Inizia con un obiettivo di una riga: \"Ricostruisci questa singola schermata come demo con dati fittizi; nessuna autenticazione.\" Quindi incolla l'intero blocco markdown.",
        "Se Lovable accetta immagini nella tua sessione, allega lo screenshot a pagina intera scaricato nello **stesso** turno. Digli: usa il testo per le stringhe esatte e l'ordine delle sezioni; usa l'immagine per la spaziatura e il peso visivo; non inventare prezzi, testimonianze o metriche che non sono nel prompt.",
        "Limita strettamente la prima richiesta: una landing page o una schermata di app. Chiedi a Lovable di elencare le sezioni che costruirà prima di scrivere il codice, quindi conferma. Segui con le differenze (\"L'H1 dell'eroe deve corrispondere alla stringa del prompt\", \"La griglia delle funzionalità è di tre schede, non quattro\") invece di \"rendilo più simile\"."
      ]
    },
    {
      "heading": "Passaggio 3: Cosa incollare in Bolt",
      "paragraphs": [
        "Bolt funziona bene quando il prompt assomiglia a un **brief di prodotto**: nome della schermata, obiettivo dell'utente, campi e azioni primarie. Mantieni il corpo di ricostruzione di LinkToPrompt, quindi anteponi due brevi righe: lo stack che desideri e gli espliciti non-obiettivi (nessun pagamento, nessuna API live, solo righe fittizie).",
        "Incolla il prompt pulito nella chat del builder di Bolt. Allega lo screenshot quando l'interfaccia utente consente le immagini; altrimenti copia due note visive dall'acquisizione in elenchi puntati (sensazione di larghezza del contenuto, densità delle schede, ritaglio dell'eroe).",
        "Dopo la prima generazione, confronta le etichette di navigazione e i verbi CTA con il prompt. Rispondi con una lista di controllo delle discrepanze piuttosto che con una riscrittura completa. Per una rifinitura dei token di design, genera un breve estratto in modalità Design dallo stesso URL e incolla solo la sezione dei token — vedi [Copiare il sistema di design di un sito web con l'AI](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Passaggio 4: Cosa incollare in v0",
      "paragraphs": [
        "v0 tende a brillare sui prompt di **dimensioni di componente**. Taglia l'esportazione di LinkToPrompt alle bande che ti interessano per prime — hero, griglia di funzionalità, striscia dei prezzi — piuttosto che scaricare un lungo dump multipagina in un unico messaggio.",
        "Metti i token di design vicino all'inizio (esadecimale del colore primario se presente, famiglia di font, raggio del bordo). Incolla in v0, allega lo screenshot se disponibile e chiedi una singola pagina React o un gruppo di componenti che corrisponda all'ordine delle sezioni nel testo.",
        "Tratta v0 come un acceleratore di layout: esporta il codice nel tuo repository, quindi correggi localmente le lacune responsive e l'accessibilità. Iterare con screenshot di anteprima locali più il prompt originale — non chiedendo a v0 di \"aprire\" l'URL del concorrente live a metà discussione."
      ]
    },
    {
      "heading": "Esempio di struttura del prompt che i builder seguono",
      "paragraphs": [
        "Prima di incollare in Lovable, Bolt o v0, trasforma l'esportazione di LinkToPrompt in un breve brief che il builder possa eseguire. Uno scheletro affidabile assomiglia a questo:"
      ],
      "bullets": [
        "Obiettivo: una frase (\"Ricostruisci questa singola schermata di marketing come demo con dati fittizi\")",
        "Stack: React + Tailwind (o quello predefinito dal builder), nessuna autenticazione, nessuna API live",
        "Non-obiettivi: pagamenti, amministrazione, navigazione multipagina oltre a quanto elencato nel prompt",
        "Riferimento: il markdown pulito di LinkToPrompt (sezioni, CTA, etichette)",
        "Visivo: allega lo screenshot opzionale a pagina intera quando l'interfaccia utente accetta le immagini",
        "Accettazione: H1 corrisponde, i verbi CTA corrispondono, l'ordine delle sezioni corrisponde, nessuna statistica inventata"
      ]
    },
    {
      "heading": "Suggerimenti per iterare senza perdere il riferimento",
      "paragraphs": [
        "Mantieni il markdown pulito in un file (`reference.md`) in modo che ogni follow-up citi la stessa fonte di verità. Quando il builder si allontana, incolla solo la sezione non corrispondente — non l'intero documento di nuovo — e cita i criteri di accettazione: \"L'etichetta CTA primaria corrisponde al prompt\", \"La barra laterale ha cinque elementi elencati nella sezione di ricostruzione.\"",
        "Separa i passaggi di **struttura** dai passaggi **visivi**. Prima abbina intestazioni, CTA e conteggi delle schede; quindi regola la spaziatura e il colore rispetto allo screenshot. Mescolare entrambi in ogni messaggio invita il modello a riscrivere un layout funzionante.",
        "Limiti onesti: LinkToPrompt legge l'HTML pubblico e non esegue completamente app pesanti in JavaScript; non memorizza i tuoi URL, prompt o screenshot lato server; OpenAI elabora il contenuto estratto per il prompt testuale e gli screenshot non vengono inviati a OpenAI da LinkToPrompt. Per una checklist di ingegneria generale dopo l'incollaggio, usa [Ingegneria dei prompt per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Una schermata per generazione quando possibile",
        "Prima la struttura, poi la rifinitura",
        "Le risposte con checklist battono i vaghi \"migliora\"",
        "Verifica i fatti dal prompt prima di spedire il testo"
      ]
    },
    {
      "heading": "Flussi di lavoro correlati",
      "paragraphs": [
        "Percorsi builder dedicati: [Clonare un sito web con Bolt.new](/blog/clone-website-with-bolt), [Clonare un sito web con Lovable](/blog/clone-website-with-lovable), [Clonare un sito web con v0](/blog/clone-website-with-v0), [Clonare un sito web con Base44](/blog/clone-website-with-base44). Stai costruendo un negozio o una griglia di prodotti? Vedi [Ricostruire un negozio online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Stai costruendo invece con un agente locale? Vedi [Come clonare un sito web con Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), o [Gemini / Google AI Studio](/blog/clone-website-with-gemini). Stai esportando un'app Lovable/Bolt/v0 in Next.js App Router? Vedi [Da Lovable.dev a Next.js: flusso di lavoro con prompt AI](/blog/lovable-to-nextjs-prompt).",
        "Percorso Figma / wireframe: [URL del sito web a prompt Figma](/blog/website-to-figma-prompt). Clone UI multi-strumento: [Copiare qualsiasi UI con l'AI](/blog/clone-web-app-ui-with-ai). Scheletro riutilizzabile: [Modello di prompt per clone di app web](/blog/web-app-clone-prompt-template). Checklist delle specifiche: [Ingegneria dei prompt per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools). Acquisizioni gratuite: [Screenshot di siti web a pagina intera](/blog/full-page-website-screenshot-free). Sfoglia il [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "LinkToPrompt può generare un prompt per il builder AI Bolt.new o Lovable da un sito web?",
      "answer": "Sì. Incolla un URL pubblico, imposta lo strumento di destinazione su Lovable, Bolt o v0 e copia il markdown pronto per l'AI (più uno screenshot opzionale a pagina intera). Lo stesso testo pulito si incolla in uno qualsiasi dei tre builder."
    },
    {
      "question": "Questo è un prompt per un builder di negozi AI Bolt.new / Lovable?",
      "answer": "Può esserlo. Usa la modalità Rebuild su un URL pubblico di un negozio, una collezione o un prodotto, quindi incolla in Bolt o Lovable con prodotti fittizi e senza checkout live. Per una checklist focalizzata sui negozi, consulta la guida ai negozi online collegata in questo articolo."
    },
    {
      "question": "Ho bisogno dello screenshot per Lovable, Bolt o v0?",
      "answer": "No. Il prompt testuale viene generato autonomamente. Lo screenshot a pagina intera è un riferimento visivo opzionale. Se lo screenshot non è disponibile, continua con il prompt testuale e annota tu stesso eventuali incertezze visive."
    },
    {
      "question": "Come trasformo un'app Lovable.dev in un prompt di conversione Next.js?",
      "answer": "Quel flusso si trova nella guida al prompt di conversione da Lovable.dev a Next.js: genera un brief di Rebuild dall'URL di anteprima pubblico, quindi incollalo in Cursor (o un altro agente) e chiedi uno scaffold di App Router. Questo articolo copre l'incollaggio in Lovable, Bolt o v0, non il percorso di esportazione Next.js."
    },
    {
      "question": "Dovrei usare la modalità Rebuild o Design per questi strumenti?",
      "answer": "Usa Rebuild quando desideri la struttura delle sezioni, le CTA e le regioni dei componenti. Usa Design quando hai bisogno principalmente di colori, tipo e spaziatura. Molti flussi di lavoro eseguono prima Rebuild, quindi incollano un breve estratto di Design per i token."
    },
    {
      "question": "Lovable, Bolt o v0 recupereranno il sito web live per me?",
      "answer": "Non fare affidamento su questo. Incolla il markdown di LinkToPrompt (e allega lo screenshot quando puoi) in modo che il builder abbia un brief congelato a forma di pagina invece di un semplice URL."
    },
    {
      "question": "Posso usare questo flusso di lavoro per una pagina di negozio o vetrina?",
      "answer": "Sì, per una singola inserzione di prodotto pubblica, una collezione o una landing page di negozio dove il testo appare nell'HTML. Limita il primo passaggio a una schermata, usa prodotti e prezzi fittizi dal prompt e salta il checkout live. Consulta la guida dedicata ai negozi online per i prompt di negozi Bolt e Lovable."
    },
    {
      "question": "È lo stesso che clonare un concorrente pixel-perfect?",
      "answer": "No. Il flusso di lavoro fornisce un aiuto alla specifica per la ricostruzione con la tua identità di prodotto. Copyright, marchio e trade dress si applicano ancora ai design distintivi. Usa i riferimenti per l'apprendimento e la prototipazione a meno che tu non abbia il permesso."
    },
    {
      "question": "Cosa succede se Bolt.new o Lovable inventano testimonianze o metriche?",
      "answer": "Rispondi con una checklist: elimina qualsiasi statistica, premio o citazione che non sia nel testo di LinkToPrompt. Preferisci \"corrispondi alle stringhe del prompt\" piuttosto che \"rendilo più persuasivo\"."
    }
  ]
};

export default translation;
