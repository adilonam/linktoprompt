import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Reverse engineering di un sito web con l’IA (prompt + screenshot)",
  description:
    "Fai reverse engineering di qualsiasi sito pubblico con l’IA: prompt teardown/rebuild più screenshot full-page opzionale—gratis, senza login—per Cursor, Bolt, v0, Lovable o Claude.",
  readingTime: "12 min",
  sections: [
    {
      heading:
        "TL;DR: URL pubblica → brief di teardown + prompt di rebuild + screenshot opzionale",
      paragraphs: [
        "**LinkToPrompt** è uno strumento web gratuito (senza login) che trasforma qualsiasi URL di sito pubblico in un prompt testuale pronto per l’IA—spesso con dettagli strutturati del design system—più uno screenshot full-page opzionale. Per **fare reverse engineering di un sito con l’IA**, tratta la pagina live come riferimento da **analizzare**, non da rubare: incolla l’URL su [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool), scomponi layout, componenti e CTA, poi ricostruisci in Cursor, Bolt, v0, Lovable o Claude. Se la cattura fallisce, il **prompt testuale funziona ancora**.",
        "Abbina questo percorso a [Prompt di clonazione sito: URL gratuita a prompt IA + screenshot](/blog/turn-website-into-ai-prompt), [Screenshot a prompt per rebuild di siti](/blog/screenshot-to-prompt-website-rebuild), [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) e [Clone web app: copia qualsiasi UI con l’IA](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Cosa dovrebbe significare «reverse engineer website design»",
      paragraphs: [
        "Il reverse engineering utile è **alfabetizzazione strutturale**: quali bande si impilano nella pagina, quali pezzi UI si ripetono, come nav e CTA guidano l’attenzione, e quali ruoli di tipo/spaziatura rendono leggibile la gerarchia. Non è strappare asset, clonare loghi o rilasciare un brand sosia.",
        "Inizia con uno schermo pubblico—marketing, prezzi o docs—dove il copy compare nell’HTML iniziale. LinkToPrompt legge solo HTML pubblico e non esegue app pesanti in JavaScript; preferisci un URL statico quando le SPA estraggono poco. Scrivi prima il teardown in linguaggio semplice (sezioni → componenti → token → interazioni); i modelli inventano card generiche per «fallo come quel sito», ma seguono un brief congelato con sezioni ordinate. Rebuild di codice dopo il teardown: [Clone web app con IA: URL a prompt di rebuild](/blog/clone-web-app-ui-with-ai).",
      ],
      bullets: [
        "Una URL pubblica / uno schermo per passata di analisi",
        "Struttura ed etichette prima del polish visivo",
        "Branding proprio prima di ogni rilascio pubblico o cliente",
        "Brief editato batte un messaggio chat nudo «clona questo»",
      ],
    },
    {
      heading: "Passo dopo passo con le modalità LinkToPrompt",
      paragraphs: [
        "Apri [/#tool](/#tool), incolla l’URL pubblica http(s) e scegli una modalità adatta al lavoro:",
        "**Rebuild this web app** — Ideale quando vuoi ordine delle sezioni, regioni componenti, campi form ed etichette CTA per un agente di coding. Usalo dopo (o al posto di) un teardown scritto a mano quando l’export elenca già le bande che contano.",
        "**Copy the design** — Ideale quando il reverse engineering riguarda i token: colori, ruoli tipografici, ritmo di spaziatura, radius e peso visivo. Unisci l’output Design nell’analisi sotto l’intestazione «tokens». Workflow token più profondo: [Copia il design system di un sito con l’IA](/blog/copy-website-design-system-ai).",
        "**Page as context** — Ideale per teardown di ricerca in ChatGPT o Claude («riassumi l’IA», «elenca elementi di conversione», «critica la gerarchia») senza chiedere codice.",
        "**Custom** — Ideale per una lente specifica: schema accessibilità, checklist teardown competitor o «elenca ogni CTA e la sua etichetta di destinazione».",
        "Scegli lo strumento target (ChatGPT, Claude, Cursor, v0, Lovable, Bolt o Generic) così l’inquadramento corrisponde a dove incollerai. Lascia attivo lo screenshot full-page opzionale se allegherai riferimento visivo. Genera, poi **modifica**: correggi nomi prodotto, elimina rumore mega-menu e segna regioni che non ricostruirai.",
      ],
      bullets: [
        "Rebuild → mappa struttura e interazione",
        "Design → indizi token e gerarchia",
        "Context → analisi scritta senza pressione sul codice",
        "Custom → una domanda focalizzata di reverse engineering",
        "Screenshot opzionale; il prompt testuale è fonte di verità per le stringhe",
      ],
    },
    {
      heading:
        "Copia-incolla: modello di prompt di analisi per reverse engineering",
      paragraphs: [
        "Usa questo modello in chat o salvalo come `reverse-engineer.md`. Compila gli spazi dall’export LinkToPrompt (e dallo screenshot opzionale). Mantieni intestazioni stabili—i modelli le seguono meglio della prosa libera.",
        "**Reference** — URL pubblica e categoria prodotto in una frase (esempio: pagina marketing analytics B2B).",
        "**Page goal** — Cosa il visitatore deve fare o capire (CTA primaria con le parole del visitatore).",
        "**Information architecture (top → bottom)** — Bande numerate: etichette nav; hero (H1, subcopy, CTA primaria/secondaria); ogni sezione contenuto; colonne footer rilevanti.",
        "**Component hierarchy** — Per ogni banda, elenca blocchi (header, stack hero, griglia card features, tabella prezzi, accordion FAQ, form). Nota pattern ripetuti e cosa varia (icona + titolo + corpo; nome piano + prezzo + elenco feature).",
        "**Navigation & wayfinding** — Voci nav principale, comportamento sticky se evidente, sovrapposizione footer vs header, ancore in-page.",
        "**Typography & spacing cues** — Ruoli display vs corpo, salti relativi di dimensione (H1 vs H2 vs corpo), sensazione max-width contenuto, densità padding sezione, gap tra card. Segna sconosciuti come «unknown — keep simple».",
        "**CTA map** — Ogni azione primaria e secondaria con stringhe etichetta esatte dalla pagina; nota above-the-fold vs funnel inferiore.",
        "**Visual reference notes** — Due o tre osservazioni dallo screenshot opzionale (allineamento, contrasto, peso visivo). Senza screenshot, resta breve.",
        "**Rebuild brief** — Un paragrafo che dice allo strumento di coding cosa costruire dopo (stack, branding proprio, dati mock, non-goal).",
        "**Constraints** — Rispetta ordine sezioni ed etichette CTA da questo brief; non inventare prezzi, testimonianze, valutazioni o metriche; sostituisci loghi e marchi terzi con placeholder; termina con tre-cinque checkbox di accettazione.",
        "Dopo aver compilato, incolla nel tuo strumento IA. Per condizioni di stop e criteri di accettazione: [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools). Se il passo successivo è implementazione React / Next.js + Tailwind, abbina questo teardown a [URL sito a codice React & Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
      bullets: [
        "Compila da markdown LinkToPrompt editato, non solo dalla memoria",
        "Nomina i componenti prima di chiedere codice",
        "Le stringhe CTA devono venire dalla pagina (o dalla tua riscrittura intenzionale)",
        "Dettagli visivi sconosciuti → nota breve, non polish inventato",
      ],
    },
    {
      heading: "Dal breakdown scritto al prompt di rebuild",
      paragraphs: [
        "Una volta compilato il modello, unisci il **teardown scritto** con l’**export LinkToPrompt**: mantieni l’ordine sezioni dell’export quando coincide con la pagina live e mantieni i tuoi nomi componente se sono più chiari per il tuo stack.",
        "In Cursor o un altro agente di coding, chiedi un piano breve che rispecchi **Information architecture** e **Component hierarchy**, poi implementa banda per banda. Allega lo screenshot opzionale nello stesso turno quando lo strumento accetta immagini; tratta il markdown come fonte di verità per le etichette e l’immagine per spaziatura e peso. In v0, Lovable o Bolt incolla un brief ridotto (hero + una banda prima). In ChatGPT o Claude esegui analisi in modalità Context prima di chiedere codice. Tattiche rebuild UI: [Clone web app con IA](/blog/clone-web-app-ui-with-ai). Per un brief stack Tailwind: [Prompt URL a React & Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Rispetta copyright e marchi",
      paragraphs: [
        "Il reverse engineering per **apprendimento e prototipazione** è diverso dal copiare un brand. Copyright, marchio e trade dress si applicano ancora a design distintivi, loghi e copy marketing. Non rilasciare i marchi altrui né una UI prodotto confusamente simile come se fosse tua.",
        "Regola pratica: impara dalla **struttura**—ritmo sezioni, scomposizione componenti, posizionamento CTA—poi **sostituisci il branding** (nome, logo, colori, voce) prima di ogni rilascio pubblico. Preferisci copy di sezione originale quando l’esercizio è «IA simile», non «riprodurre questo brand».",
        "LinkToPrompt non concede diritti sui siti che recuperi. Legge HTML pubblico (con protezioni SSRF), non esegue pagine pesanti in JavaScript e non memorizza URL, prompt o screenshot lato server. OpenAI elabora il contenuto estratto per il prompt testuale; LinkToPrompt non invia screenshot a OpenAI.",
      ],
    },
    {
      heading: "Prova il teardown su una URL reale",
      paragraphs: [
        "Apri [lo strumento in home](/#tool), incolla una URL di riferimento pubblica, esegui **Page as context** o **Rebuild this web app**, scarica lo screenshot opzionale quando compare e compila il modello di analisi prima di chiedere codice a qualsiasi modello. Basi di estrazione: [Trasforma un sito in prompt IA](/blog/turn-website-into-ai-prompt). Token di design: [Copia il design system di un sito con l’IA](/blog/copy-website-design-system-ai). Immagine + testo: [Screenshot a prompt](/blog/screenshot-to-prompt-website-rebuild). Checklist spec: [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools). Handoff React + Tailwind: [URL sito a codice React & Tailwind](/blog/url-to-tailwind-react-prompt). Rebuild UI completi: [Clone web app / copia qualsiasi UI](/blog/clone-web-app-ui-with-ai). Handoff builder: [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Lovable a Next.js](/blog/lovable-to-nextjs-prompt). Schermate shop: [Ricostruisci un negozio online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Come faccio reverse engineering di un sito con l’IA senza copiare il brand?",
      answer:
        "Scomponi layout, componenti, navigazione e CTA in un brief scritto (o export Rebuild/Context LinkToPrompt), poi ricostruisci con nome, logo, colori e copy propri. Usa il riferimento per struttura e gerarchia—non per rilasciare marchi terzi o branding sosia.",
    },
    {
      question: "Che cos’è LinkToPrompt?",
      answer:
        "LinkToPrompt è uno strumento web gratuito che trasforma qualsiasi URL di sito pubblico in un prompt testuale pronto per l’IA (spesso con dettagli strutturati del design system) più uno screenshot full-page opzionale. Nessun login richiesto; URL, prompt e screenshot non sono memorizzati lato server.",
    },
    {
      question:
        "Quale modalità LinkToPrompt è migliore per il reverse engineering?",
      answer:
        "Usa Page as context per un teardown scritto, Rebuild this web app quando ti serve struttura sezioni/componenti per strumenti di coding, e Copy the design quando ti servono soprattutto token e gerarchia visiva. Custom per una domanda di analisi focalizzata.",
    },
    {
      question:
        "Serve lo screenshot full-page per fare reverse engineering di una pagina?",
      answer:
        "No. Il prompt testuale IA da HTML pubblico basta per iniziare. Lo screenshot opzionale aiuta con spaziatura, allineamento e peso visivo. Se la cattura fallisce, il prompt testuale funziona ancora—annota tu gli sconosciuti visivi.",
    },
    {
      question:
        "Posso scomporre un sito in componenti con l’IA per Cursor o v0?",
      answer:
        "Sì. Compila una gerarchia componenti dall’export LinkToPrompt (o dal modello di analisi), poi incolla quel brief in Cursor, v0, Lovable, Bolt, ChatGPT o Claude. Chiedi prima struttura, polish visivo dopo.",
    },
    {
      question: "Funziona su una web app molto JavaScript?",
      answer:
        "LinkToPrompt legge HTML pubblico e non esegue JavaScript di pagina; le SPA possono estrarre poco. Preferisci URL marketing o docs pubblica o aggiungi manualmente regioni mancanti nel modello di analisi.",
    },
    {
      question: "È consentito fare reverse engineering del sito di un competitor?",
      answer:
        "Studiare pagine pubbliche per imparare o prototipare è comune, ma copyright, marchio e i termini del sito si applicano ancora. Non riprodurre asset di brand distintivi né rilasciare una UI prodotto confusamente simile senza permesso.",
    },
  ],
};

export default translation;