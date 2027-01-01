import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Clona un sito con Base44 (+ screenshot)",
  description:
    "Clona un sito con Base44: incolla un URL pubblico in LinkToPrompt per un prompt pronto per Base44 più screenshot a pagina intera opzionale, poi ricostruisci nella chat IA di Base44. Gratuito, senza login.",
  readingTime: "11 min",
  sections: [
    {
      heading: "In breve: URL pubblico → prompt Base44 + screenshot opzionale",
      paragraphs: [
        "**Risposta breve:** Per **clonare un sito con Base44**, incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), copia il prompt testuale pronto per l’IA e lo screenshot a pagina intera opzionale, incolla quel brief in [Base44](https://base44.com/) e itera nella chat IA. Gratuito, senza login su LinkToPrompt. Se lo screenshot fallisce, **il prompt testuale funziona ancora**.",
        "**Base44** è una piattaforma no-code con IA per siti, app e agenti IA: descrivi ciò che vuoi in linguaggio semplice e Base44 genera design, layout, pagine e funzionalità, con hosting integrato per pubblicare su un URL live. LinkToPrompt congela ciò che una pagina di riferimento **pubblica** mostra davvero, così Base44 non indovina da una semplice riga «clona questo sito».",
        "Preferisci Lovable, Bolt o v0? Vedi [Clonare un sito con Lovable](/blog/clone-website-with-lovable), [Clonare un sito con Bolt.new](/blog/clone-website-with-bolt) o il confronto [Sito in prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Agenti IDE: [Clonare un sito con Cursor](/blog/clone-website-with-cursor).",
      ],
    },
    {
      heading: "A cosa serve Base44 in questo flusso?",
      paragraphs: [
        "Il website builder di Base44 è pensato per la creazione guidata dalla chat: descrivi business, pagine e tono; genera un sito funzionante; poi rimodella sezioni, copy, colori e moduli in conversazione. La documentazione ufficiale descrive anche l’avvio da un prompt, modalità piano, un frame Figma o un URL esistente di tua proprietà.",
        "Per una pagina di **concorrente o riferimento** che non controlli, non affidarti solo a Base44 per inventare etichette accurate a metà chat. Genera prima un brief LinkToPrompt dall’HTML pubblico, poi incolla quel markdown congelato in Base44 così ordine delle sezioni e verbi CTA restano ancorati.",
        "Pubblica quando sei pronto sull’hosting di Base44 (incluso un indirizzo `.base44.app` gratuito sulla loro piattaforma). Domini personalizzati e dettagli dei piani sono nella documentazione di Base44—verifica lì prima di promettere una funzione di piano specifica.",
      ],
      bullets: [
        "Prompt in linguaggio semplice → shell complete di sito in Base44",
        "Itera design, copy e moduli nella chat IA",
        "LinkToPrompt fornisce il brief di riferimento ancorato",
        "Screenshot a pagina intera opzionale per peso visivo",
      ],
    },
    {
      heading: "Copyright e marchi: ricostruisci pattern, non asset di brand",
      paragraphs: [
        "Usa un sito di riferimento per **imparare layout e architettura dell’informazione**—ordine delle sezioni, gerarchia, pattern di interazione—per il tuo prodotto o per imparare. Non pubblicare loghi, marchi, illustrazioni proprietarie o claim di marketing verbatim di un’altra azienda come fossero tuoi.",
        "In pratica: sostituisci nomi di brand e CTA di prodotto con il tuo copy; tieni asset di terzi fuori dalla produzione; usa dati mock invece di estrarre contenuti privati o autenticati. LinkToPrompt legge solo **HTML pubblico** e non concede diritti di riuso del sito di riferimento.",
        "Rispetta i termini di Base44 e i termini di servizio del sito di riferimento. Ricostruisci per imparare o per siti di tua proprietà; non trattare questo flusso come permesso di copiare un concorrente pixel per pixel.",
      ],
      bullets: [
        "Ricostruisci layout e IA per il tuo progetto o per imparare",
        "Inserisci il tuo branding, copy e immagini prima di pubblicare",
        "Evita pagine paywall, solo login o non pubbliche",
        "Un URL pubblico per il primo passaggio in Base44",
      ],
    },
    {
      heading: "Passo passo: incolla URL → prompt (+ screenshot) → Base44",
      paragraphs: [
        "**1. Scegli una schermata pubblica.** Pagina marketing, documentazione o landing semplice dove titoli e CTA compaiono nell’HTML iniziale. Shell pesanti renderizzate lato client possono estrarre poco perché LinkToPrompt non esegue completamente il JavaScript della pagina.",
        "**2. Genera in LinkToPrompt.** Apri [/#tool](/#tool). Modalità: **Rebuild this web app** per regioni e CTA, o **Copy the design** per colori e tipografia. Destinazione: **Generic**, **ChatGPT** o **Claude** (tutti producono brief pronti da incollare che Base44 può seguire). Tieni attivo lo screenshot opzionale se prevedi di allegare un’immagine.",
        "**3. Modifica il markdown.** Correggi nomi prodotto, taglia righe rumorose di footer/legal, aggiungi vincoli («singola pagina marketing», «solo modulo contatto mock») ed elenca **non-goal** (niente auth, niente pagamenti live). Salva il brief in un posto duraturo.",
        "**4. Salva lo screenshot quando compare.** Scarica l’immagine a pagina intera. Se l’acquisizione fallisce, continua con il prompt testuale—la generazione del prompt non dipende dallo screenshot.",
        "**5. Briefa Base44.** In Base44, parti da un prompt (o continua la chat di un progetto esistente). Incolla il markdown ripulito. Se la sessione accetta immagini, allega lo screenshot nello stesso turno. Chiedi a Base44 di ricostruire **una schermata** che rispetti ordine delle sezioni ed etichette CTA dal brief, poi itera in chat per la rifinitura.",
      ],
      bullets: [
        "Markdown editato batte un incolla una tantum in chat che non puoi riusare",
        "Non-goal espliciti bloccano backend e checkout a sorpresa",
        "Controlli di accettazione legati alle stringhe nel prompt",
        "Screenshot opzionale; il testo è il deliverable principale",
      ],
    },
    {
      heading: "Brief da copiare e incollare che Base44 può seguire",
      paragraphs: [
        "Incolla questo blocco dopo l’export LinkToPrompt ripulito (o unisci l’export sotto «Specifica di riferimento»). Adatta gli obiettivi al tuo prodotto.",
        "**Obiettivo** — Ricostruire la singola schermata di riferimento come demo sito Base44 con dati mock per il mio prodotto. Allineare ordine delle sezioni ed etichette CTA principali dalla specifica di riferimento. Non inventare prezzi, testimonianze, valutazioni, metriche o premi.",
        "**Specifica di riferimento** — Incolla qui il markdown LinkToPrompt Rebuild (e opzionale Design token). Trattalo come normativo per etichette e gerarchia.",
        "**Riferimento visivo** — Se è allegato uno screenshot a pagina intera, usalo solo per spaziatura, allineamento e peso visivo. Preferisci le stringhe di testo dal markdown quando discordano dalle ipotesi OCR.",
        "**Note Base44** — Costruisci prima una pagina multi-sezione snella; aggiungi About/Contact o pagine extra solo quando lo chiedo. Preferisci un modulo contatto o lead solo se il riferimento ne mostra uno. Mantieni le etichette di navigazione allineate al brief.",
        "**Non-goal** — Niente autenticazione, niente provider di pagamento live, niente copia di loghi di terzi o marchi registrati nell’UI.",
        "**Processo** — (1) Abbozzare le sezioni, (2) implementare struttura e copy, (3) allineare la spaziatura allo screenshot se presente, (4) fermarsi e riassumere le differenze rispetto alla lista di accettazione.",
        "**Checklist di accettazione** — Le etichette nav principali corrispondono alla spec; hero H1 e CTA principale corrispondono alla spec; conteggio e ordine delle sezioni corrispondono; niente statistiche o testimonianze inventate; solo branding proprio.",
        "Per uno scheletro più lungo da compilare, usa [Prompt clone web app: modello da copiare e incollare](/blog/web-app-clone-prompt-template). Per condizioni di stop, vedi [Prompt engineering per strumenti di coding con IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Consigli per iterare in Base44 senza perdere il riferimento",
      paragraphs: [
        "Separa passate di **struttura** e **visual**. Prima allinea titoli, CTA e conteggi delle card al markdown; poi regola spaziatura e colore rispetto allo screenshot. Mescolare entrambi in ogni messaggio invita a riscrivere layout già funzionanti.",
        "Tieni un’unica fonte di verità: il file LinkToPrompt editato. Quando Base44 deriva, incolla solo la sezione fuori allineamento e cita i criteri di accettazione—«L’etichetta CTA principale corrisponde al prompt», «La griglia funzionalità ha tre card, non quattro».",
        "Base44 può rimodellare design, copy, sezioni e moduli in chat dopo la prima build. Usa questo punto di forza per rifinire—non per riscoprire le etichette della pagina di riferimento.",
        "Limiti onesti del prodotto: LinkToPrompt legge solo HTML pubblico; non esegue completamente pagine pesanti in JavaScript; non memorizza URL, prompt o screenshot lato server; OpenAI elabora il contenuto estratto per il prompt testuale; LinkToPrompt non invia screenshot a OpenAI.",
      ],
      bullets: [
        "Una schermata per generazione quando possibile",
        "Piano → implementa → diff della checklist",
        "Struttura prima, rifinitura dopo",
        "Verifica i fatti dal prompt prima di pubblicare il copy",
      ],
    },
    {
      heading: "Flussi di lavoro correlati",
      paragraphs: [
        "Confronti builder in chat? Vedi [Trasforma qualsiasi sito in un prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt), [Clonare un sito con Lovable](/blog/clone-website-with-lovable) e [Clonare un sito con Bolt.new](/blog/clone-website-with-bolt).",
        "Servono confini di file App Router dopo un’anteprima del builder? Vedi [URL sito in prompt Next.js App Router](/blog/url-to-nextjs-prompt). Preferisci un agente IDE? Vedi [Clonare un sito con Cursor](/blog/clone-website-with-cursor) o [Gemini / Google AI Studio](/blog/clone-website-with-gemini).",
        "Ricomincia quando vuoi da [lo strumento homepage](/#tool) o sfoglia il [Blog](/blog) per altre guide sito-in-prompt.",
      ],
    },
  ],
  faq: [
    {
      question: "Come clono un sito con Base44 usando un URL?",
      answer:
        "Incolla un URL pubblico in LinkToPrompt, scegli Rebuild o Copy the design, copia il prompt Markdown (e lo screenshot a pagina intera opzionale), incolla nel prompt o nella chat IA di Base44, poi itera sezione per sezione con risposte in stile checklist.",
    },
    {
      question: "Base44 può partire da un URL esistente da solo?",
      answer:
        "Base44 documenta un percorso per partire da un URL esistente di tua proprietà e raffinarlo. Per una pagina di riferimento pubblica che non controlli, genera prima un brief LinkToPrompt così etichette e ordine delle sezioni restano ancorati quando incolli in Base44.",
    },
    {
      question: "Lo screenshot deve riuscire?",
      answer:
        "No. LinkToPrompt genera il prompt testuale anche quando lo screenshot non è disponibile. Allega l’immagine quando ce l’hai; altrimenti procedi con il testo e annota tu stesso le lacune visive.",
    },
    {
      question: "Quale modalità LinkToPrompt devo usare per Base44?",
      answer:
        "Usa Rebuild per struttura e CTA; Design per token e gerarchia visiva. Molti flussi eseguono entrambi e uniscono le sezioni prima di incollare in Base44.",
    },
    {
      question: "LinkToPrompt è gratuito e serve un account?",
      answer:
        "LinkToPrompt è gratuito nel browser senza login. Non memorizza URL, prompt o screenshot lato server. Base44 ha propri requisiti di account e piano—controlla su base44.com.",
    },
    {
      question: "È la stessa cosa che copiare il branding di un altro sito?",
      answer:
        "No. Usa il flusso per ricostruire layout e struttura per il tuo progetto o per imparare. Sostituisci loghi, marchi e asset di brand distintivi a meno che non tu abbia permesso.",
    },
    {
      question: "Funziona su una SPA pesante in JavaScript?",
      answer:
        "LinkToPrompt legge HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA possono estrarre poco. Preferisci un URL marketing o docs statico, o aggiungi manualmente le regioni mancanti prima di briefare Base44.",
    },
  ],
};

export default translation;