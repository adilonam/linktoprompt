import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Trasforma qualsiasi sito web in un prompt AI (gratuito)",
  "description": "Incolla un URL pubblico e ottieni un prompt AI pronto all'uso più uno screenshot opzionale a pagina intera. Gratuito, nessun accesso: il messaggio di testo funziona ancora se l'acquisizione fallisce.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: trasforma qualsiasi sito web in un AI prompt (+ screenshot a piena pagina opzionale)",
      "paragraphs": [
        "**TL;DR —** Per **trasformare qualsiasi sito web in un AI prompt**, incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento della homepage](/#tool)), scegli una modalità e uno strumento target, e ottieni markdown strutturato pronto per l'AI più uno **screenshot a piena pagina opzionale**. Gratuito, senza login. Se la cattura fallisce, il **prompt di testo funziona comunque**. Usa l'esportazione in ChatGPT, Claude, Cursor, Bolt, Lovable, v0 e strumenti simili. Nuovo del marchio? Vedi [Cos'è LinkToPrompt?](/blog/what-is-linktoprompt). Percorso incolla in chat: [Sito web a prompt per ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Quando vuoi che un modello AI comprenda una pagina web, l'istinto è spesso quello di incollare uno screenshot o copiare manualmente il testo visibile. Gli screenshot perdono struttura: intestazioni, etichette dei pulsanti e campi del modulo diventano pixel su cui il modello deve indovinare. Copiare e incollare dal browser ti dà frammenti senza gerarchia e spesso include elementi di navigazione che non ti interessano. Preferisci il testo da URL a prompt prima; confronta gli approcci in [Screenshot-only vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
        "Percorsi di incolla per i costruttori: [Sito web a prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Percorso agente locale: [Clona un sito web con Cursor](/blog/clone-website-with-cursor). Ricostruzione UI multi-tool: [Clona un'app web: copia qualsiasi UI con AI](/blog/clone-web-app-ui-with-ai). Passaggio Figma / wireframe: [URL del sito web a prompt Figma](/blog/website-to-figma-prompt).",
        "Altri tre playbook riutilizzano la stessa esportazione: [Clona un sito web con Bolt.new](/blog/clone-website-with-bolt); [Clona un sito web con v0](/blog/clone-website-with-v0); [Modalità agente GitHub Copilot](/blog/clone-website-with-github-copilot). Stai spostando un'anteprima del costruttore in App Router? Vedi [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt). Checklist di specifiche: [Ingegneria del prompt per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools). Accoppiamento visivo: [Screenshot a prompt](/blog/screenshot-to-prompt-website-rebuild). Esplora di più nel [Blog](/blog)."
      ]
    },
    {
      "heading": "Cosa legge LinkToPrompt—e cosa salta?",
      "paragraphs": [
        "LinkToPrompt recupera **HTML pubblicamente disponibile** tramite HTTP. Analizza la struttura del documento—intestazioni, paragrafi, link, immagini con testo alternativo e tag meta comuni—e riassume segnali di design come colori primari e famiglie di font quando appaiono in CSS o stili in linea.",
        "Non esegue JavaScript come farebbe un browser completo. Le app a pagina singola che rendono quasi tutto lato client possono restituire contenuti scarsi. Le pagine con paywall, dashboard solo per login e URL localhost sono fuori portata. Il servizio inoltre **non** memorizza i tuoi URL o i prompt generati; ogni esecuzione è effimera dalla prospettiva della tua sessione.",
        "Conoscere questi limiti in anticipo fa risparmiare tempo. Se il testo estratto sembra vuoto, apri lo stesso URL in una finestra privata senza effettuare il login. Se è ancora scarso, completa il prompt con le tue note o un URL di marketing statico invece di un'app shell autenticata."
      ],
      "bullets": [
        "Funziona bene: siti di marketing, blog, documentazione, semplici pagine di atterraggio",
        "Risultati misti: app pesantemente renderizzate dal client; prova un URL pubblico di atterraggio o documenti",
        "Non si applica: pagine che richiedono autenticazione o risposte non HTML"
      ]
    },
    {
      "heading": "Come trasformi un URL in un prompt clone utilizzabile?",
      "paragraphs": [
        "Inizia con il **goal**, non con l'URL. Ricostruire l'intero prodotto richiede la modalità Ricostruzione e un obiettivo orientato alla codifica come Cursor. Spiegare la pagina a ChatGPT per un briefing di vendita richiede la modalità Contesto. Copiare look-and-feel richiede la modalità Design. Lo strumento adatta le intestazioni delle sezioni e le istruzioni nell'output per quell'intento.",
        "Incolla l'URL e genera. Scansiona il markdown per copiare eroe mancanti, etichette di navigazione errate o link di piè di pagina duplicati. Modifica quelle righe direttamente nell'output prima di inviarlo—piccole correzioni sono migliori di un messaggio di follow-up vago per il modello.",
        "Aggiungi vincoli in un breve blocco all'inizio del tuo messaggio: stack tecnologico, “non inventare prezzi,” breakpoint reattivi o requisiti di accessibilità. La pagina estratta fornisce **cosa** esiste; i tuoi vincoli forniscono **come** il modello dovrebbe usarlo.",
        "Per strumenti di codifica, abbina il prompt generato con una nota di repo o framework (“Next.js App Router, Tailwind”). Per strumenti di chat, chiedi al modello di confermare le assunzioni prima di redigere. Se stai clonando modelli UI, leggi [Come clonare un'app web UI con AI](/blog/clone-web-app-ui-with-ai) per frasi specifiche per lo strumento."
      ]
    },
    {
      "heading": "Quale modalità e strumento target dovresti scegliere?",
      "paragraphs": [
        "**Ricostruzione** enfatizza le regioni di layout, i confini dei componenti e gli elementi interattivi affinché un agente possa ricreare un'interfaccia funzionante. **Design** sottolinea i token—colori, scala dei tipi, spaziatura—e gerarchia visiva per il lavoro sul sistema di design; vedi [Copia il sistema di design di un sito web con AI](/blog/copy-website-design-system-ai). **Contesto** appiattisce la pagina in una narrativa leggibile adatta per analisi, riassunti o domande di prodotto in ChatGPT e Claude—trattato in maggiore dettaglio in [Sito web a prompt per ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude). **Personalizzato** ti consente di guidare con la tua linea di istruzioni.",
        "Le impostazioni predefinite dello strumento target regolano il tono: i prompt di Cursor menzionano file e componenti; v0, Lovable e Bolt tendono verso la generazione di UI; generico rimane neutro. Puoi comunque modificare il testo finale; la preset è un punto di partenza, non una gabbia. Per i passaggi di incolla specifici per il costruttore, vedi [Come trasformare qualsiasi sito web in un prompt per Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Ricostruzione → nuova base di codice o parità di funzionalità da una pagina di riferimento",
        "Design → guida di stile o tema Tailwind da un sito esistente",
        "Contesto → ricerca, critica o riscrittura di contenuti da copia live",
        "Personalizzato → lavori vari (bozza di audit di accessibilità, teardown di concorrenti)"
      ]
    },
    {
      "heading": "Quali controlli di qualità dovresti eseguire prima di inviare?",
      "paragraphs": [
        "Verifica le **stringhe critiche**: nome del prodotto, prezzi, disclaimer legali e formulazione del CTA. L'estrazione può perdere testo all'interno di immagini o elementi canvas; sostituiscili manualmente.",
        "Riduci il rumore: mega-menu e barre laterali di blog ripetitive aggiungono token senza valore. Elimina sezioni extra o chiedi al modello di ignorare la navigazione/piè di pagina nel tuo preambolo.",
        "Controlla **link e risorse**: annota quali immagini sono importanti per la fedeltà del marchio rispetto a quelle decorative. Se i font sono errati, aggiungi una riga con il nome corretto dei Google Fonts o del kit Adobe.",
        "Se la pagina è una pagina di atterraggio che intendi ricreare, combina questo flusso di lavoro con [Come scrivere un prompt per ricostruire una pagina di atterraggio](/blog/rebuild-landing-page-prompt) affinché la tua struttura e gli elementi di conversione rimangano espliciti."
      ]
    },
    {
      "heading": "Quando dovresti rigenerare rispetto a modificare a mano?",
      "paragraphs": [
        "Rigenera quando cambi modalità o strumento target—questo riscrive i paragrafi di inquadramento in cima al prompt. Modifica a mano quando la struttura è corretta ma alcuni fatti sono errati; questo è più veloce e mantiene i confini delle sezioni stabili che il modello ha già visto.",
        "Per design iterativo in un agente di codifica, salva il prompt pulito come file nel tuo repo (ad esempio `reference-page.md`) e confronta le modifiche tra le iterazioni. Gli agenti gestiscono meglio il contesto dei file rispetto a ripetute incollature di chat.",
        "La qualità del prompt conta ancora dopo l'estrazione. Usa la checklist in [Ingegneria del prompt per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools) per aggiungere criteri di accettazione, confini di file e passaggi di test affinché il modello non vaghi.",
        "Trasformare un sito web in un prompt non è magia—è copia strutturata con intento. LinkToPrompt gestisce onestamente il noioso passaggio di recupero e analisi; tu fornisci giudizio, vincoli e la prossima azione che desideri che l'AI intraprenda."
      ]
    },
    {
      "heading": "Altre guide",
      "paragraphs": [
        "Hai bisogno di uno scheletro riutilizzabile dopo l'estrazione? Vedi [Prompt di clonazione di app web: un modello di copia e incolla](/blog/web-app-clone-prompt-template). Preferisci un briefing sulle specifiche del prodotto? Vedi [Sito web a PRD: prompt di specifiche del prodotto per costruttori AI](/blog/website-to-prd-prompt). Preferisci un teardown della struttura prima della codifica? Vedi [Come ingegnerizzare a ritroso un sito web con AI](/blog/reverse-engineer-website-with-ai). Convertire un'anteprima Lovable/Bolt/v0 in Next.js? Vedi [Lovable.dev a Next.js: flusso di lavoro del prompt AI](/blog/lovable-to-nextjs-prompt). Modernizzare il tuo sito? Vedi [Ridisegna il tuo sito web con AI](/blog/redesign-website-with-ai-prompt). Ricostruire una pagina di negozio? Vedi [Ricostruisci un negozio online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Solo un UI band? Vedi [Copia qualsiasi UI da un sito web](/blog/copy-ui-section-from-website-ai). Confrontare briefing solo immagine vs HTML? Vedi [Screenshot-only vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Wireframe Figma: [URL del sito web a prompt Figma](/blog/website-to-figma-prompt).",
        "Passaggi di trasferimento agente: [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini / Google AI Studio](/blog/clone-website-with-gemini), [copia qualsiasi UI](/blog/clone-web-app-ui-with-ai). Catture gratuite: [Screenshot del mio sito web](/blog/full-page-website-screenshot-free). Disciplina delle specifiche: [Ingegneria del prompt per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools). Esplora l'intero indice del [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Come trasformo un sito web in un AI prompt?",
      "answer": "Incolla un URL pubblico in LinkToPrompt, scegli una modalità e uno strumento target, quindi copia il markdown strutturato. Quel passaggio sito web-a-prompt / link-a-prompt produce intestazioni, CTA, segnali di layout e segnali di copia—più uno screenshot a piena pagina opzionale accanto al testo. Gratuito, senza login."
    },
    {
      "question": "Cos'è un generatore di sito web-a-prompt o link-a-prompt?",
      "answer": "Incolli un URL di pagina pubblica, LinkToPrompt recupera l'HTML e genera markdown pronto per l'AI (e uno screenshot a piena pagina opzionale). Puoi quindi incollare quel briefing congelato in ChatGPT, Claude, Cursor o un altro strumento invece di sperare che il modello possa navigare nel link live."
    },
    {
      "question": "LinkToPrompt fornisce un prompt clone e uno screenshot?",
      "answer": "Sì. Ogni esecuzione produce un prompt di testo pronto per l'AI da HTML pubblico. Uno screenshot a piena pagina è opzionale e mostrato accanto al prompt quando la cattura ha successo. Se lo screenshot fallisce, il prompt clone di testo funziona comunque."
    },
    {
      "question": "LinkToPrompt può accedere a pagine dietro un login?",
      "answer": "No. Recupera solo HTML pubblico. Se il contenuto appare solo dopo il login, esporta ciò di cui hai bisogno manualmente o utilizza un URL di staging pubblico."
    },
    {
      "question": "Esegue JavaScript sulla pagina?",
      "answer": "No. Analizza la risposta HTML iniziale. I siti renderizzati dal client potrebbero necessitare di un URL pubblico diverso o note aggiuntive da parte tua."
    },
    {
      "question": "I miei URL vengono salvati sui vostri server?",
      "answer": "LinkToPrompt è progettato per non memorizzare URL inviati o testo di prompt generato per un recupero successivo. Tratta le uscite come qualsiasi bozza sensibile e memorizzale dove preferisci."
    },
    {
      "question": "Quale modalità dovrei usare per prima?",
      "answer": "Usa Contesto per esplorare pagine sconosciute, Design per estrazione visiva e Ricostruzione quando desideri una struttura simile al codice. Puoi cambiare modalità e confrontare gli output."
    },
    {
      "question": "Posso usare il prompt commercialmente?",
      "answer": "Il prompt descrive il contenuto pubblico di un sito di terze parti. Rispetta marchi, diritti d'autore e termini di utilizzo del sito che citi; LinkToPrompt non concede diritti per copiare quel sito."
    },
    {
      "question": "Cos'è LinkToPrompt?",
      "answer": "LinkToPrompt è uno strumento web gratuito che trasforma qualsiasi URL di sito web pubblico in un prompt di testo pronto per l'AI più uno screenshot a piena pagina opzionale. Non è richiesto alcun login e non memorizza URL, prompt o screenshot sul server."
    }
  ]
};

export default translation;
