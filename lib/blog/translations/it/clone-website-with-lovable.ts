import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Clonare un sito web con Lovable (URL → prompt Lovable + screenshot)",
  description:
    "Clona un sito con Lovable: incolla un URL pubblico in LinkToPrompt, genera un prompt Markdown pronto per Lovable più uno screenshot full-page opzionale, poi ricostruisci sezione per sezione su lovable.dev.",
  readingTime: "11 min",
  sections: [
    {
      heading: "Risposta breve: URL → prompt Lovable (+ screenshot)",
      paragraphs: [
        "Per **clonare un sito web con Lovable** (lovable.dev), incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento della homepage](/#tool)), scegli la modalità **Rebuild this web app** o **Copy the design**, imposta lo strumento di destinazione su **Lovable**, poi copia il prompt Markdown pronto per l’IA. Incolla quel brief in Lovable e, se vuoi, allega nello **stesso** turno di chat lo screenshot full-page di LinkToPrompt per fedeltà di layout. Itera sezione per sezione (navbar, hero, pricing, dashboard), tieni le regole prodotto in Lovable Knowledge quando il progetto lo supporta e affina con risposte in stile checklist—non richieste vaghe del tipo «avvicinalo di più».",
        "Un messaggio secco «clona questo sito in Lovable» lascia il modello a indovinare etichette e gerarchia. Un brief **website to prompt** / **lovable.dev website clone prompt** congelato fissa ciò che mostra davvero l’HTML pubblico. Gli screenshot **non** vengono inviati a OpenAI da LinkToPrompt; se la cattura fallisce, **il prompt testuale funziona ancora**.",
        "Questa guida è **specifica per Lovable**. Per un confronto affiancato dei builder (Bolt, Lovable e v0), vedi [Trasforma qualsiasi sito in prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Per un percorso v0 dedicato, vedi [Clonare un sito con v0](/blog/clone-website-with-v0). Spostare un’anteprima Lovable in App Router: [Lovable.dev verso Next.js](/blog/lovable-to-nextjs-prompt). Shop / storefront: [Ricostruire un negozio online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Altro nel [Blog](/blog).",
      ],
    },
    {
      heading:
        "Perché un flusso Lovable dedicato batte un vago «clona questo URL»",
      paragraphs: [
        "Lovable è forte su shell di app e landing guidate dalla chat. Non crawla in modo affidabile un concorrente live a metà chat. Passargli un export LinkToPrompt—struttura, testi CTA e immagine full-page opzionale—trasforma «fai qualcosa del genere» in un brief di rebuild fondato.",
        "LinkToPrompt recupera **HTML pubblico**, costruisce il prompt testuale con OpenAI e può mostrare uno screenshot full-page tramite la sua API screenshot. Non esegue completamente SPA pesanti in JavaScript; non memorizza URL, prompt o screenshot lato server. Preferisci URL marketing, docs o landing dove titoli e CTA compaiono nell’HTML iniziale.",
        "Rispetta copyright e marchi: ricostruisci layout e architettura dell’informazione per il tuo prodotto o per imparare. Sostituisci logo, asset di brand distintivi e claim marketing letterali salvo permesso.",
      ],
      bullets: [
        "Un URL pubblico / una schermata per primo passaggio Lovable",
        "Strumento di destinazione su **Lovable** così il framing combacia col builder",
        "Screenshot full-page opzionale nello stesso turno di chat quando disponibile",
        "Il tuo branding prima di qualsiasi deploy pubblico",
      ],
    },
    {
      heading:
        "Passo dopo passo: incolla URL → prompt Lovable → ricostruisci",
      paragraphs: [
        "**1. Incolla un URL pubblico in LinkToPrompt.** Apri [/#tool](/#tool). Usa una pagina dove il copy critico è nell’HTML iniziale—non una dashboard solo login.",
        "**2. Scegli modalità e strumento di destinazione `Lovable`.** **Rebuild this web app** per ordine sezioni, regioni e CTA. **Copy the design** quando ti servono soprattutto colori, ruoli tipografici e spaziatura. Imposta lo strumento di destinazione su **Lovable**. Scegli la lingua di output se serve.",
        "**3. Copia il Markdown (e lo screenshot).** Modifica nomi prodotto, taglia righe rumorose di footer/legal e aggiungi note stack («React + Tailwind», «solo mock data», «no auth»). Scarica lo screenshot full-page quando appare. Se la cattura fallisce, continua solo con testo.",
        "**4. Incolla in Lovable.** Metti il Markdown ripulito nella chat di Lovable come primo messaggio. Allega opzionalmente lo screenshot LinkToPrompt nello **stesso** turno. Chiedi a Lovable di elencare le sezioni che costruirà prima di scrivere codice, poi conferma.",
        "**5. Itera sezione per sezione.** Ricostruisci navbar, poi hero, poi bande pricing o dashboard. Rispondi solo con le discrepanze—«L’etichetta CTA primaria coincide col prompt», «La griglia feature ha tre card, non quattro»—invece di riscrivere tutto il brief.",
        "**6. Tieni regole durature in Lovable Knowledge (se disponibile).** Conserva default di stack, non-goal e regole «non inventare testimonial o metriche» nel Knowledge di progetto così i turni successivi restano allineati senza incollare di nuovo tutto l’export.",
      ],
      bullets: [
        "Markdown editato batte un incolla chat usa e getta non riutilizzabile",
        "Screenshot opzionale; il testo è il deliverable principale",
        "Una banda per iterazione quando il primo passaggio full-screen deriva",
        "Check di accettazione legati alle stringhe nel prompt",
      ],
    },
    {
      heading: "Suggerimenti di prompting sezione per sezione per Lovable",
      paragraphs: [
        "Apri con un obiettivo in una riga, poi il blocco Rebuild (e opzionale Design) di LinkToPrompt. Esempio: «Ricostruisci questa singola schermata marketing come demo con mock data. React + Tailwind. No auth. Non inventare testimonial, metriche o premi.»",
        "Quando Lovable deriva verso griglie di card generiche, incolla solo la sezione disallineata e cita i criteri di accettazione—«La nav ha cinque voci elencate nella sezione rebuild», «L’H1 combacia con la stringa del prompt». Struttura prima; spaziatura e colore dopo rispetto allo screenshot.",
        "Per pagine shop o collection, preferisci la checklist storefront in [Ricostruire un negozio online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Per handoff App Router dopo anteprima Lovable, vedi [Lovable.dev verso Next.js](/blog/lovable-to-nextjs-prompt). Per condizioni di stop e non-goal, vedi [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Lovable Knowledge e consigli sul contesto",
      paragraphs: [
        "Tratta Lovable Knowledge (o istruzioni persistenti di progetto) come il posto per **vincoli duraturi**: stack, regole mock data, voce di brand e «mai inventare social proof». Tieni l’export LinkToPrompt **specifico per pagina** in chat (o file pinned) così Knowledge resta corto e riutilizzabile tra schermate.",
        "Quando avvii una seconda schermata dello stesso prodotto, genera un nuovo brief LinkToPrompt per quell’URL, poi riusa le stesse regole Knowledge. Non chiedere a Lovable di «ricordare» un URL concorrente—incolla di nuovo il markdown congelato.",
        "Se sposti poi l’anteprima in un repo tuo, lo stesso brief ripulito diventa il prompt di conversione in [Lovable.dev verso Next.js](/blog/lovable-to-nextjs-prompt). Confronti builder affiancati? Usa [Sito web verso prompt Lovable, Bolt e v0](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
    },
    {
      heading: "Limiti onesti",
      paragraphs: [
        "LinkToPrompt legge solo **HTML pubblico**. Pagine protette da auth, paywall e URL localhost fuori scope. Le SPA pesanti in JavaScript possono estrarre poco perché il JS di pagina non è eseguito del tutto—preferisci URL marketing o docs statica o aggiungi manualmente le regioni mancanti prima di incollare in Lovable.",
        "Lo screenshot opzionale ancora spaziatura e peso visivo; non è mai richiesto per generare il prompt, e LinkToPrompt non invia screenshot a OpenAI. Sostituisci sempre logo di terzi e branding distintivo prima di andare live.",
        "Confronti builder per shell app / shop complete? Usa [Sito web verso prompt Lovable, Bolt e v0](/blog/website-to-lovable-bolt-v0-prompt). Preferisci Base44? Vedi [Clonare un sito con Base44](/blog/clone-website-with-base44). Preferisci un percorso v0 dedicato? Vedi [Clonare un sito con v0](/blog/clone-website-with-v0). Ricomincia da [lo strumento della homepage](/#tool) o sfoglia il [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Come clono un sito con Lovable usando un URL?",
      answer:
        "Incolla un URL pubblico in LinkToPrompt, scegli Rebuild o Copy the design, imposta lo strumento di destinazione su Lovable, copia il prompt Markdown (e screenshot full-page opzionale), incolla in Lovable, poi itera sezione per sezione con risposte checklist.",
    },
    {
      question: "Cos’è un lovable.dev website clone prompt?",
      answer:
        "È un brief Markdown pronto per l’IA—struttura, etichette e segnali di layout dall’HTML pubblico—eventualmente con screenshot full-page. Incolli quel brief congelato in Lovable invece di sperare che il modello navighi il sito live a metà chat.",
    },
    {
      question: "Devo usare Rebuild o Copy the design per Lovable?",
      answer:
        "Rebuild per ordine sezioni, regioni e CTA. Copy the design per colori, tipografia e spaziatura. Molti flussi usano entrambi e fondono le sezioni prima di incollare in Lovable.",
    },
    {
      question: "Devo allegare lo screenshot full-page in Lovable?",
      answer:
        "No. Il prompt testuale viene generato dall’HTML pubblico da solo. Allegare lo screenshot nello stesso turno di chat Lovable aiuta la fedeltà di layout quando la cattura riesce. Se l’immagine non c’è, continua col prompt testuale.",
    },
    {
      question:
        "Come uso Lovable Knowledge con un export LinkToPrompt?",
      answer:
        "Metti regole durature in Knowledge (stack, mock data, niente testimonial inventati). Tieni il markdown LinkToPrompt specifico per pagina in chat così ogni schermata resta fondata senza gonfiare Knowledge.",
    },
    {
      question:
        "Funziona su una SPA pesante in JavaScript o pagina protetta da auth?",
      answer:
        "LinkToPrompt legge HTML pubblico e non esegue completamente il JavaScript di pagina, quindi le SPA possono estrarre poco. Le pagine protette da auth sono fuori scope. Preferisci URL marketing o docs pubblica o aggiungi manualmente le regioni mancanti.",
    },
    {
      question:
        "È lo stesso della guida di confronto Bolt / Lovable / v0?",
      answer:
        "No. Quella guida confronta Bolt, Lovable e v0 per app e shop. Questo articolo è un flusso Lovable dedicato: LinkToPrompt → prompt Lovable (+ screenshot) → iterazione per sezioni → handoff Next.js opzionale.",
    },
  ],
};

export default translation;