import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL di un sito web in codice React & Tailwind (Prompt AI + Screenshot)",
  "description": "Trasforma qualsiasi URL di un sito web pubblico in React / Next.js + Tailwind CSS con un prompt pronto per l'IA più uno screenshot opzionale a pagina intera—quindi incollalo in Cursor, v0, Lovable, Bolt, ChatGPT o Claude.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Risposta breve: URL → Prompt React + Tailwind (+ screenshot)",
      "paragraphs": [
        "Per trasformare un **URL di un sito web pubblico in React / Next.js + Tailwind CSS** con l'IA, incolla l'URL in [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento sulla homepage](/#tool)). Ottieni un **prompt di testo** pronto per l'IA che fissa la struttura, le etichette e gli indizi di layout dall'HTML pubblico, più uno **screenshot opzionale a pagina intera**. Incolla entrambi in Cursor, v0, Lovable, Bolt, ChatGPT o Claude e chiedi una ricostruzione **React + Tailwind**—componenti, classi di utilità e dati fittizi—non un vago “crea questo in Tailwind.”",
        "Usa **Copia il design** quando hai bisogno principalmente di colori, ruoli tipografici e ritmo di spaziatura. Usa **Ricostruisci questa web app** quando hai bisogno dell'ordine delle sezioni, delle CTA e delle regioni dei componenti. Se lo screenshot non è disponibile, il **prompt di testo funziona comunque**.",
        "Focus sui token di design: [Copia colori e font del sito web con l'IA](/blog/copy-website-design-system-ai). Passaggi di consegna per sviluppatori: [Da Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt). Disciplina delle specifiche: [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools). Percorso agente Copilot: [Clona un sito web con GitHub Copilot](/blog/clone-website-with-github-copilot). Sfoglia altre guide sul [Blog](/blog)."
      ]
    },
    {
      "heading": "Perché “converti questo URL in Tailwind” fallisce senza un brief congelato",
      "paragraphs": [
        "La maggior parte degli strumenti di codifica non può eseguire in modo affidabile la scansione di una pagina live a metà chat. Un semplice URL o “converti questo sito in React + Tailwind” produce griglie di schede generiche, statistiche inventate e nomi di classi che ignorano la gerarchia di riferimento. Un'esportazione di LinkToPrompt congela **ciò che l'HTML pubblico mostra effettivamente**—etichette di navigazione, ordine delle sezioni, verbi dei pulsanti—in modo che la tua riga di stack (“Next.js App Router, TypeScript, Tailwind CSS”) abbia qualcosa di concreto su cui mappare.",
        "Lo screenshot opzionale a pagina intera definisce il peso visivo: denso vs arioso, layout a schede vs aperto, ritaglio dell'hero. Abbina il testo (etichette e gerarchia) all'immagine (spaziatura e aspetto). Come funziona LinkToPrompt end-to-end: [Come funziona](/how-it-works).",
        "Limiti onesti: LinkToPrompt legge solo **HTML pubblico** e non esegue completamente app pesanti in JavaScript; non memorizza URL, prompt o screenshot lato server; OpenAI elabora il contenuto estratto per il prompt di testo; gli screenshot non vengono inviati a OpenAI da LinkToPrompt."
      ],
      "bullets": [
        "Un URL pubblico / una schermata per il primo passaggio React + Tailwind",
        "Markdown di LinkToPrompt modificato come prova; il tuo stack in cima",
        "Screenshot opzionale a pagina intera per spaziatura e peso visivo",
        "Sostituisci loghi, marchi e branding distintivi di terze parti prima di rilasciare"
      ]
    },
    {
      "heading": "Passo dopo passo: URL pubblico → Prompt React + Tailwind + screenshot",
      "paragraphs": [
        "**1. Scegli una schermata pubblica.** Preferisci un URL di marketing, documentazione o landing page dove titoli e CTA appaiono nell'HTML iniziale. Shell pesanti renderizzate lato client potrebbero estrarre poco.",
        "**2. Genera in LinkToPrompt.** Apri [/#tool](/#tool). Modalità: **Ricostruisci questa web app** per regioni e CTA, e/o **Copia il design** per ruoli di colore/tipo che esprimerai come token Tailwind o variabili CSS. Target: **Cursor**, **v0**, **Lovable**, **Bolt**, **ChatGPT**, **Claude**, o **generico**. Mantieni lo screenshot opzionale abilitato.",
        "**3. Modifica in un brief React + Tailwind.** Anteponi le righe dello stack: “Next.js App Router, TypeScript, Tailwind CSS v4 (o la tua versione), pnpm.” Nomina i confini dei file (`app/page.tsx`, `components/hero.tsx`). Elenca i **non-obiettivi** (nessuna autenticazione, solo dati fittizi). Scarica lo screenshot quando appare.",
        "**4. Incolla nel tuo strumento AI.** Allega lo screenshot quando lo strumento accetta immagini. Chiedi prima un breve piano dei componenti, poi l'implementazione. Intera con checklist (“La stringa H1 corrisponde al prompt,” “il verbo CTA primario è invariato,” “le classi di utilità corrispondono alle note di spaziatura”) piuttosto che “rendilo più carino.”"
      ]
    },
    {
      "heading": "Modalità Ricostruisci vs Design per React + Tailwind",
      "paragraphs": [
        "**Ricostruisci** blocca l'ordine delle sezioni, le regioni annidate e le stringhe CTA—ideale quando mapperai ogni banda a un componente React. **Design** inventaria colori, ruoli dei font, raggio e ritmo di spaziatura—ideale quando definirai i token del tema Tailwind o le variabili `@theme` prima di codificare l'interfaccia utente.",
        "Molti team uniscono entrambe le esportazioni in un unico `references/page-spec.md`: le sezioni di Ricostruzione sotto “IA,” il Design sotto “Token,” quindi un'intestazione dello stack su una riga. Se hai bisogno solo di una banda (navbar o hero), estraila prima con [Copia una sezione UI da qualsiasi sito web con l'IA](/blog/copy-ui-section-from-website-ai)."
      ]
    },
    {
      "heading": "Abbina il prompt di testo allo screenshot in ogni strumento",
      "paragraphs": [
        "**Cursor:** Salva `references/page-spec.md` e `references/page.png`, menziona entrambi con @, richiedi classi di utilità Tailwind (o classi token) e componenti nominati. Controlli di accettazione rispetto alle etichette del prompt.",
        "**v0:** Incolla una breve riga di stack + blocco Ricostruisci/Design tagliato; allega l'immagine; chiedi un'esportazione di una schermata che puoi inserire in un repository Next.js.",
        "**Lovable / Bolt:** Inizia con “schermata singola, UI di utilità in stile React + Tailwind, solo dati fittizi.” Allega l'immagine quando disponibile. Spostare un'anteprima in App Router in seguito: [Da Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt).",
        "**ChatGPT / Claude:** Incolla il markdown pulito; allega lo screenshot se la chat supporta le immagini. Chiedi l'albero dei componenti + la strategia delle classi Tailwind prima di scaricare i file completi. Condizioni di arresto delle specifiche: [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Avvertenze prima di rilasciare la ricostruzione",
      "paragraphs": [
        "L'estrazione è **solo HTML pubblico**—le SPA e le app autenticate potrebbero produrre brief scarni; aggiungi manualmente le regioni mancanti. Sostituisci sempre **testi e branding di terze parti** prima di qualsiasi distribuzione pubblica. Lo **screenshot è opzionale**; non bloccare mai in caso di fallimento della cattura.",
        "Non inventare testimonianze, metriche o premi. Preferisci rigenerare da LinkToPrompt quando il riferimento live cambia invece di accumulare turni di chat contraddittori. Ulteriori passaggi di consegna dell'agente: [Clona con GitHub Copilot](/blog/clone-website-with-github-copilot). Apri [LinkToPrompt](https://www.linktoprompt.com/) o [/#tool](/#tool) per generare subito un prompt React + Tailwind."
      ]
    }
  ],
  "faq": [
    {
      "question": "Come converto un URL di un sito web in React e Tailwind con l'IA?",
      "answer": "Incolla un URL pubblico in LinkToPrompt, genera un prompt di Ricostruzione e/o Design più uno screenshot opzionale a pagina intera, anteponi il tuo stack Next.js + Tailwind e i confini dei file, quindi incolla in Cursor, v0, Lovable, Bolt, ChatGPT o Claude e itera rispetto alle checklist delle etichette."
    },
    {
      "question": "Dovrei usare Ricostruisci o Copia il design per il codice Tailwind?",
      "answer": "Usa Ricostruisci per l'ordine delle sezioni, i componenti e le CTA. Usa Copia il design per colori, ruoli tipografici e spaziatura che mapperai ai token del tema Tailwind. Molti team uniscono entrambi in un unico file di riferimento."
    },
    {
      "question": "Ho bisogno dello screenshot a pagina intera per generare codice React + Tailwind?",
      "answer": "No. Il prompt di testo viene generato dall'HTML pubblico autonomamente. Lo screenshot opzionale aiuta con la spaziatura e il peso visivo. Se la cattura fallisce, continua con il prompt di testo."
    },
    {
      "question": "Funzionerà su una SPA con molto JavaScript?",
      "answer": "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre poco. Preferisci un URL pubblico più statico o aggiungi manualmente le regioni mancanti prima di inviare il prompt."
    },
    {
      "question": "Posso rilasciare l'interfaccia utente ricostruita con il branding del sito di riferimento?",
      "answer": "No. Usa il flusso di lavoro per la struttura e la gerarchia per il tuo progetto o per l'apprendimento. Sostituisci loghi, marchi e asset di branding distintivi a meno che tu non abbia il permesso."
    }
  ]
};

export default translation;
