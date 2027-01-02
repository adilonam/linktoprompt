import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clonare un sito web con Replit Agent (+ Screenshot)",
  "description": "Clona un sito web con Replit Agent: incolla un URL pubblico in LinkToPrompt per un prompt AI più uno screenshot opzionale a pagina intera, quindi ricostruisci in Replit. Gratuito, nessun accesso.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL → richiesta + schermata → Replit Agent",
      "paragraphs": [
        "**Short answer:** A **clone a website with Replit Agent**, incolla qualsiasi URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), copia il messaggio di testo pronto per AI e lo screenshot opzionale a pagina intera, quindi incolla il brief in Replit Agent all'interno del tuo progetto Replit e ripetere. Gratuito, nessun accesso su LinkToPrompt. Se lo screenshot fallisce, **text prompt still works**.",
        "LinkToPrompt recupera **public HTML**, crea il prompt di testo con OpenAI e può mostrare uno screenshot a pagina intera dalla sua API screenshot. Gli screenshot vengono **not** inviati a OpenAI da LinkToPrompt. Replit Agent è l'assistente AI nell'area di lavoro di Replit che può aiutarti a modificare i file di progetto: i nomi esatti dei pannelli e le funzionalità del piano cambiano nel tempo, quindi controlla i documenti di [Replit’s docs](https://docs.replit.com/)Replit per il tuo account.",
        "Vuoi Windsurf Cascade nello stesso articolo? Vedi la guida combinata [Clona un sito web con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Preferisci le @menzioni del file Cursor? Vedi [Clonare un sito web con Cursor](/blog/clone-website-with-cursor). Preferisci Claude Code? Vedi [Clonare un sito web con Claude Code](/blog/clone-website-with-claude-code)."
      ]
    },
    {
      "heading": "A cosa serve Replit Agent in questo flusso di lavoro?",
      "paragraphs": [
        "Replit è un ambiente di codifica basato su browser in cui puoi creare app ed eseguire iterazioni senza una configurazione locale. **Replit Agent** (se disponibile nel tuo piano) funziona all'interno di quell'area di lavoro: descrivi un obiettivo e l'agente aiuta a modificare i file di progetto verso quell'obiettivo.",
        "Per un **reference site you do not own**, non fare affidamento su un semplice turno di chat \"clona questo URL\". Genera prima un brief LinkToPrompt dall'HTML pubblico, quindi incolla il markdown congelato in Replit Agent in modo che le etichette, l'ordine delle sezioni e i verbi CTA rimangano radicati.",
        "Descrivi Replit Agent solo in termini generali: le funzionalità e le etichette dell'interfaccia utente variano in base al piano e agli aggiornamenti del prodotto. Verifica l'accesso e i limiti attuali dell'agente nella documentazione di Replit prima di promettere una funzionalità specifica."
      ],
      "bullets": [
        "Spazio di lavoro ospitato: modifica ed esegui codice in Replit",
        "L'agente aiuta a implementare da un brief scritto",
        "LinkToPrompt fornisce il markdown di riferimento messo a terra",
        "Screenshot opzionale a tutta pagina per il peso visivo"
      ]
    },
    {
      "heading": "Copyright e marchi: ricostruire modelli, non asset del marchio",
      "paragraphs": [
        "Utilizza un sito di riferimento per **learn layout and information architecture**—ordine delle sezioni, gerarchia, modelli di interazione—per il tuo prodotto o per l'apprendimento. Non inviare loghi, marchi commerciali, illustrazioni proprietarie o dichiarazioni di marketing letterali di un'altra azienda come se fossero tuoi.",
        "In pratica: sostituisci i nomi dei marchi e i CTA dei prodotti con la tua copia; tenere fuori dalla produzione i beni di terzi; utilizzare dati fittizi invece di estrarre contenuti privati ​​o autenticati. LinkToPrompt legge solo **public HTML** e non concede il diritto di riutilizzare il sito di riferimento.",
        "Rispettare i termini di Replit e i termini di servizio del sito di riferimento. Ricostruisci per l'apprendimento o per i siti che possiedi; non considerare questo flusso di lavoro come un permesso per copiare un concorrente pixel per pixel."
      ],
      "bullets": [
        "Ricostruisci layout e IA per il tuo progetto o apprendimento",
        "Scambia il tuo marchio, il testo e le immagini prima della pubblicazione",
        "Salta le pagine protette da paywall, di solo accesso o non pubbliche",
        "Un URL pubblico per il primo passaggio Replit Agent"
      ]
    },
    {
      "heading": "Passo dopo passo: incolla l'URL → prompt (+ screenshot) → Replit Agent",
      "paragraphs": [
        "**1. Pick one public screen.** Scegli una pagina di marketing, una pagina di documenti o un semplice URL di destinazione in cui i titoli e gli inviti all'azione appaiono nell'HTML iniziale. Le shell con rendering client pesante potrebbero essere estratte in modo limitato perché LinkToPrompt non esegue completamente la pagina JavaScript.",
        "**2. Generate in LinkToPrompt.** Apri [/#tool](/#tool). Modalità: **Rebuild this web app** per regioni e CTA, o **Copy the design** per colori e tipologia. Obiettivo: **Generic**, **ChatGPT** o **Claude** (tutti producono brief pronti per essere incollati). Mantieni abilitato lo screenshot opzionale se prevedi di allegare un'immagine in Replit.",
        "**3. Edit the markdown.** Correggi i nomi dei prodotti, ritaglia piè di pagina/righe legali rumorose, aggiungi vincoli di stack che corrispondono al tuo progetto Replit (“React + Vite”, “Next.js App Router”, “Solo HTML/CSS”) ed elenca **non-goals** (nessuna autenticazione, solo dati fittizi).",
        "**4. Save the screenshot when it appears.** Scarica l'immagine a pagina intera. Se l'acquisizione fallisce, continua con il messaggio di testo: la generazione del messaggio non dipende dallo screenshot.",
        "**5. Brief Replit Agent.** Nel tuo progetto Replit, apri Agente (o la chat in stile agente per il tuo spazio di lavoro). Incolla il markdown pulito. Se la sessione accetta immagini, allega nello stesso turno lo screenshot. Richiedi un breve piano che mappi le regioni sui file, quindi implementa una schermata."
      ],
      "bullets": [
        "Il markdown modificato batte un incolla di chat una tantum che non puoi riutilizzare",
        "I non-obiettivi espliciti interrompono i backend a sorpresa e i flussi di pagamento",
        "Controlli di accettazione legati a stringhe nel prompt",
        "Schermata opzionale; il testo è il risultato principale"
      ]
    },
    {
      "heading": "Può seguire il brief copia-incolla Replit Agent",
      "paragraphs": [
        "Incolla questo blocco dopo l'esportazione LinkToPrompt pulita (o unisci l'esportazione in \"Specifiche di riferimento\"). Regola la linea dello stack in modo che corrisponda al tuo modello Replit.",
        "**Goal** — Ricostruisci la singola schermata di riferimento come demo Replit con dati fittizi per il mio prodotto. Abbina l'ordine delle sezioni e le etichette di invito all'azione principali dalle specifiche di riferimento. Non inventare prezzi, testimonianze, valutazioni, parametri o premi.",
        "**Reference spec**: incolla qui il markdown LinkToPrompt Rebuild (e il token di progettazione opzionale). Trattatelo come normativo per etichette e gerarchia.",
        "**Visual reference**: se è allegato uno screenshot a pagina intera, utilizzalo solo per la spaziatura, l'allineamento e il peso visivo. Preferiscono stringhe di testo dal ribasso quando non sono d'accordo con le ipotesi OCR.",
        "**Replit notes** - Lavora all'interno dello stack esistente di questo progetto. Crea file mirati per le sezioni; mantieni il primo passaggio su una schermata. Preferisci dati fittizi e contenuti statici.",
        "**Non-goals**: nessuna autenticazione, nessun fornitore di servizi di pagamento in tempo reale, nessuna copia di loghi di terze parti o marchi denominativi nell'interfaccia utente.",
        "**Process** — (1) Delinea file e sezioni, (2) implementa struttura e copia, (3) allinea la spaziatura allo screenshot se presente, (4) interrompe e riepiloga le discrepanze rispetto all'elenco di accettazione.",
        "**Acceptance checklist** — Le etichette di navigazione primarie corrispondono alle specifiche; l'eroe H1 e il CTA primario corrispondono alle specifiche; conteggio delle sezioni e corrispondenza dell'ordine; nessuna statistica o testimonianza inventata; solo marchio proprio.",
        "Per uno scheletro di compilazione più lungo, utilizza [Prompt clone dell'app Web: un modello copia-incolla](/blog/web-app-clone-prompt-template). Per le condizioni di arresto, vedere [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Suggerimenti per iterare in Replit Agent senza perdere il riferimento",
      "paragraphs": [
        "Separare i passaggi **structure** dai passaggi **visual**. I primi titoli della corrispondenza, CTA e conteggi delle carte fino al ribasso; quindi regola la spaziatura e il colore rispetto allo screenshot. Mescolare entrambi in ogni messaggio invita a riscrivere il layout di lavoro.",
        "Mantieni una fonte di verità: il file LinkToPrompt modificato nel progetto Replit (ad esempio `references/page-spec.md`). Quando l'agente va alla deriva, incolla solo la sezione non corrispondente e cita i criteri di accettazione: \"L'etichetta CTA primaria corrisponde al prompt\", \"La griglia delle funzionalità è composta da tre carte, non quattro\".",
        "Se l'agente non riesce ad allegare immagini nella sessione, copia due o tre note visive dallo screenshot nei punti elenco sotto l'intestazione \"Note visive\" nel markdown. Per iniziare è sufficiente il solo testo.",
        "Limiti onesti del prodotto: LinkToPrompt legge solo HTML pubblico; non esegue completamente le pagine pesanti JavaScript; non memorizza URL, istruzioni o screenshot lato server; OpenAI elabora il contenuto estratto per il prompt testuale; gli screenshot non vengono inviati a OpenAI da LinkToPrompt."
      ],
      "bullets": [
        "Quando possibile, uno schermo per generazione",
        "Pianificare → implementare → liste di controllo differenze",
        "Prima la struttura, poi la lucidatura",
        "Verificare i fatti dal prompt prima di pubblicare la copia"
      ]
    },
    {
      "heading": "Flussi di lavoro correlati",
      "paragraphs": [
        "Confronto tra gli agenti in stile IDE? Vedi [Clona un sito web con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Clona un sito web con Cursor](/blog/clone-website-with-cursor), [Clona un sito web con Claude Code](/blog/clone-website-with-claude-code) e [Clona un sito web con GitHub Copilot](/blog/clone-website-with-github-copilot).",
        "Preferisci i creatori di chat invece di uno spazio di lavoro Replit? Vedi [Trasforma qualsiasi sito web in un prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt) o [Clona un sito web con Base44](/blog/clone-website-with-base44).",
        "Ricomincia in qualsiasi momento da [the homepage tool](/#tool) o sfoglia il [Blog](/blog) per ulteriori guide sul sito web per ottenere suggerimenti."
      ]
    }
  ],
  "faq": [
    {
      "question": "Come posso clonare un sito web con Replit Agent utilizzando un URL?",
      "answer": "Incolla un URL pubblico in LinkToPrompt, scegli Ricostruisci o Copia il design, copia il prompt Markdown (e lo screenshot facoltativo a pagina intera), incollalo in Replit Agent nel tuo progetto Replit, quindi ripeti sezione per sezione con le risposte dell'elenco di controllo."
    },
    {
      "question": "Replit Agent può invece semplicemente aprire l'URL live?",
      "answer": "Puoi incollare un URL nella chat, ma gli agenti necessitano comunque di una descrizione affidabile della pagina. LinkToPrompt trasforma un URL pubblico in un brief di markdown modificato (e screenshot facoltativo) che puoi riutilizzare tra le sessioni."
    },
    {
      "question": "Lo screenshot deve avere successo?",
      "answer": "No. LinkToPrompt genera il messaggio di testo anche quando lo screenshot non è disponibile. Allega l'immagine quando ce l'hai; altrimenti procedi con il testo e prendi nota tu stesso delle lacune visive."
    },
    {
      "question": "Quale modalità LinkToPrompt dovrei usare per Replit Agent?",
      "answer": "Utilizza Ricostruisci per struttura e CTA; Progettazione di token e gerarchia visiva. Molti flussi di lavoro eseguono entrambi e uniscono le sezioni prima di incollarle in Replit Agent."
    },
    {
      "question": "LinkToPrompt è gratuito e ho bisogno di un account?",
      "answer": "LinkToPrompt può essere utilizzato gratuitamente nel browser senza effettuare il login. Non memorizza URL, istruzioni o screenshot lato server. Replit ha i propri requisiti per l'account e il piano: controlla la documentazione di Replit per verificare la disponibilità dell'agente sul tuo piano."
    },
    {
      "question": "È come copiare il marchio di un altro sito?",
      "answer": "No. Utilizza il flusso di lavoro per ricostruire il layout e la struttura per il tuo progetto o per l'apprendimento. Sostituisci loghi, marchi e risorse distintive del marchio a meno che tu non abbia il permesso."
    },
    {
      "question": "Funzionerà su una SPA pesante JavaScript?",
      "answer": "LinkToPrompt legge l'HTML pubblico e non esegue completamente la pagina JavaScript, quindi le SPA potrebbero estrarre in modo limitato. Preferisci un URL di marketing o di documenti statico oppure aggiungi manualmente le regioni mancanti prima di fornire il briefing a Replit Agent."
    }
  ]
};

export default translation;
