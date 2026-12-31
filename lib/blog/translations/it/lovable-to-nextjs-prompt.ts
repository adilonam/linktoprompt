import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt di conversione da Lovable.dev a Next.js",
  "description": "Prompt di conversione da Lovable.dev a Next.js da URL di anteprima pubblica: Markdown pronto per l’IA + screenshot a pagina intera opzionale, poi scaffold App Router in Cursor.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Risposta breve: prompt di conversione Lovable.dev a Next.js da un URL pubblico",
      "paragraphs": [
        "**Risposta breve:** Un **prompt di conversione Lovable.dev a Next.js** (stessa idea per un **prompt di conversione Lovable a Next.js**, o Bolt/v0) inizia incollando l’**URL pubblica dell’anteprima distribuita** in [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)). Ottieni Markdown pronto per l’IA che descrive la pagina visibile, più uno **screenshot a pagina intera opzionale**. Incolla quel briefing in Cursor, Claude Code o un altro agente e chiedi uno scaffold **Next.js App Router** + Tailwind.",
        "Non è un esportatore del codice sorgente Lovable/Bolt/v0. LinkToPrompt legge **HTML pubblico**, costruisce un briefing strutturato e lascia la generazione del codice al tuo agente. Se lo screenshot non è disponibile, il **prompt testuale funziona comunque**. Guida sibling Bolt: [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt).",
        "Nella direzione opposta—inserire un URL concorrente o di marketing in Lovable/Bolt/v0—vedi [Sito web a prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Per abitudini ai file in Cursor: [Prompt clone Cursor](/blog/clone-website-with-cursor). Preferisci chat Gemini o AI Studio invece di un agente IDE? Vedi [Clonare un sito con Gemini](/blog/clone-website-with-gemini). Disciplina di specifica dopo l’export: [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools). Modernizzare prima il sito live? Vedi [Ridisegna il sito con l’IA](/blog/redesign-website-with-ai-prompt). Scheletro riutilizzabile: [Prompt clone web app: modello copia-incolla](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Quando questo workflow aiuta",
      "paragraphs": [
        "I team prototipano spesso in Lovable, Bolt o v0, poi vogliono un **repository di proprietà**: route App Router, componenti condivisi, CI e controllo deploy su Vercel o altrove. Pulsanti di export e «scarica codice» variano per builder e piano; un **prompt congelato a forma di pagina** aiuta anche se hai già file generati.",
        "Usa questo percorso quando ti importa **allinearti all’anteprima live**—ordine sezioni, etichette, CTA e indizi di layout—in una codebase Next.js nuova o esistente. Salta se ti basta una demo una tantum nel builder."
      ],
      "bullets": [
        "Hai un URL pubblico di anteprima Lovable/Bolt/v0",
        "Vuoi Next.js App Router + Tailwind come stack obiettivo",
        "Modifichi il prompt prima di chiedere a un agente di scrivere file",
        "Accetti che backend, auth e logica JS nascosta sono fuori scope"
      ]
    },
    {
      "heading": "Passo passo: dall’URL distribuito allo scaffold Next.js",
      "paragraphs": [
        "**1. Pubblica o apri l’anteprima.** Usa un URL http(s) pubblico dove il copy importante compare senza login. Workspace privati e localhost sono fuori scope per LinkToPrompt.",
        "**2. Genera il prompt.** Apri [/#tool](/#tool), incolla l’URL, scegli **Ricostruisci questa web app**, imposta lo strumento target su **Cursor** (o **generic**), tieni attivo lo screenshot opzionale se prevedi un’immagine. Genera, poi scorri il markdown per copy hero mancante, etichette nav sbagliate o footer rumorosi.",
        "**3. Modifica per Next.js.** Anteporre un breve blocco stack: «Next.js App Router, TypeScript, Tailwind CSS. Crea `app/page.tsx` e componenti mirati sotto `components/`. Solo dati mock; niente auth; niente API live.» Nomi componente funzionali (`Hero`, `PricingCard`) e non-obiettivi espliciti.",
        "**4. Scaffold nel tuo agente.** In Cursor o Claude Code, crea o apri un repo Next.js App Router vuoto. Incolla il prompt ripulito (e allega lo screenshot se lo strumento accetta immagini). Chiedi prima un piano: route, componenti, fixture mock—poi implementazione.",
        "**5. Itera con diff.** Confronta etichette nav e verbi CTA col prompt. Rispondi con mismatch da checklist («La griglia feature ha tre card, non quattro») invece di «avvicinalo». Prima struttura; polish visivo dopo rispetto allo screenshot."
      ],
      "bullets": [
        "Una schermata o landing per il primo passaggio",
        "Markdown modificato nel repo (ad es. `reference/lovable-preview.md`)",
        "Screenshot opzionale; prompt testuale obbligatorio",
        "Criteri di accettazione prima delle passate di polish"
      ]
    },
    {
      "heading": "Struttura prompt di esempio (dopo LinkToPrompt)",
      "paragraphs": [
        "Dopo aver generato e tagliato l’export, punta a un briefing che l’agente possa @-menzionare come un solo file. Forma pratica:"
      ],
      "bullets": [
        "Obiettivo: Ricostruire questa anteprima pubblica come Next.js App Router + Tailwind; solo dati mock",
        "Stack: TypeScript, directory app/, server components di default, client solo dove serve",
        "Non-obiettivi: auth, pagamenti, API reali, CMS, animazione pixel-perfect",
        "Riferimento: incolla le sezioni rebuild LinkToPrompt (nav, hero, bande, CTA, footer)",
        "Token: colori primario/secondario e famiglie font se presenti; altrimenti annota sconosciuti",
        "Accettazione: ordine sezioni ok; stringhe H1 e CTA principale ok; niente statistiche inventate"
      ]
    },
    {
      "heading": "Tenere componenti e Tailwind sensati",
      "paragraphs": [
        "Chiedi all’agente di **mappare le regioni ai componenti** prima di un unico enorme `page.tsx`. Header, hero, griglia feature, pricing, FAQ e footer meritano ciascuno un file. Pulsanti e card condivisi in `components/ui` o simile.",
        "Preferisci **Tailwind utility** che rispecchi spaziature da prompt e screenshot invece di inventare un secondo design system. Per token estratti con più cura, esegui la modalità Design sullo stesso URL e incolla solo il blocco colore/tipo—vedi [Copiare il design system di un sito con l’IA](/blog/copy-website-design-system-ai).",
        "Se il builder usava layout card generici, nomina le props dalle stringhe di riferimento (`title`, `description`, `ctaLabel`) così le classi Tailwind restano su contenuto reale, non latino segnaposto dimenticato."
      ]
    },
    {
      "heading": "Limiti onesti",
      "paragraphs": [
        "LinkToPrompt descrive la **pagina pubblica visibile**. **Non** esporta sorgente progetto Lovable/Bolt/v0, server action, schema DB o config proprietaria del builder. **Non** esegue completamente shell JS pesanti; le SPA possono estrarre poco—preferisci URL marketing o docs, o aggiungi regioni mancanti a mano.",
        "Lo screenshot a pagina intera opzionale è solo ancoraggio visivo. Gli screenshot **non** sono inviati a OpenAI da LinkToPrompt; OpenAI elabora l’HTML estratto per il prompt testuale. LinkToPrompt non memorizza URL, prompt o screenshot lato server.",
        "Copyright, marchi e trade dress si applicano ancora. Ricostruisci con la tua identità di prodotto salvo diritti su UI e copy di riferimento."
      ]
    },
    {
      "heading": "Workflow correlati",
      "paragraphs": [
        "Avvia la conversione da [lo strumento homepage](/#tool). Passi incolla builder-first: [Prompt Lovable, Bolt e v0 da qualsiasi sito](/blog/website-to-lovable-bolt-v0-prompt). Clone UI multi-tool: [Prompt clone web app: copia qualsiasi UI con l’IA](/blog/clone-web-app-ui-with-ai).",
        "Percorsi agente: [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Disciplina spec: [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools). Smontaggio struttura: [Reverse engineering di un sito con l’IA](/blog/reverse-engineer-website-with-ai). Sfoglia il [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Cos’è un prompt di conversione Lovable.dev a Next.js?",
      "answer": "È un briefing Markdown pronto per l’IA di una pagina di anteprima pubblica Lovable (o Bolt/v0)—generato incollando l’URL live in LinkToPrompt—più screenshot a pagina intera opzionale. Incolli quel briefing in Cursor o un altro agente e chiedi scaffold Next.js App Router + Tailwind. Non è download del sorgente privato del builder."
    },
    {
      "question": "Come ottengo un prompt di conversione Lovable a Next.js?",
      "answer": "Pubblica o apri l’URL di anteprima pubblica, incollalo in LinkToPrompt in modalità Rebuild, scarica o copia il Markdown, antepone una riga stack Next.js App Router + TypeScript + Tailwind, poi incolla in Cursor (o Claude Code) e chiedi un piano prima dei file."
    },
    {
      "question": "LinkToPrompt può esportare il mio codice sorgente Lovable o Bolt?",
      "answer": "No. Recupera HTML pubblico e genera un prompt testuale pronto per l’IA (più screenshot a pagina intera opzionale). Il tuo agente di coding usa quel briefing per scaffold Next.js—non riceve i file di progetto privati del builder."
    },
    {
      "question": "Lo screenshot deve riuscire per convertire a Next.js?",
      "answer": "No. Il prompt testuale si genera da solo. Allega lo screenshot a pagina intera quando disponibile per spaziatura e peso visivo; se la cattura fallisce, continua col markdown e annota tu le lacune visive."
    },
    {
      "question": "Quale modalità LinkToPrompt usare?",
      "answer": "Rebuild per struttura sezioni, CTA e regioni componente verso Next.js. Design quando servono soprattutto colori, tipo e spaziatura. Molte conversioni fanno Rebuild prima, poi incollano un breve estratto Design per i token."
    },
    {
      "question": "Ricrea auth, database o route API da Lovable?",
      "answer": "No. Il prompt descrive ciò che è visibile sulla pagina pubblica. Elenca non-obiettivi (niente auth, solo dati mock) così l’agente non inventa mezzo backend. Collega dati reali in un passaggio successivo."
    },
    {
      "question": "Funziona anche per anteprime Bolt.new e v0?",
      "answer": "Sì. Qualsiasi URL di anteprima pubblica si incolla allo stesso modo. Imposta Next.js App Router come stack obiettivo nel prompt modificato, indipendentemente da quale builder ospita l’anteprima."
    }
  ]
};

export default translation;
