import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt di clonazione web app: modello copia-incolla per clonare qualsiasi sito",
  "description": "Un modello riutilizzabile di prompt per clonare web app—obiettivo, layout, componenti, token, stack, vincoli—e come compilarlo da un URL con LinkToPrompt.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Cos’è davvero un «clone prompt»",
      "paragraphs": [
        "Un **clone prompt** è un brief strutturato che dice a uno strumento di coding IA cosa ricostruire: obiettivo, pagine o sezioni, layout, componenti, design token, interazioni, stack tecnologico e vincoli rigidi. Senza quello scheletro, «clona questa web app» produce spesso una dashboard generica—etichette sbagliate, metriche inventate e card viola predefinite.",
        "Questa guida offre un **modello di prompt di clonazione web app da copiare e incollare** riutilizzabile per qualsiasi pagina di riferimento pubblica. Compila gli spazi da un sito reale con [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento in homepage](/#tool)): incolla un URL pubblico, genera un prompt testuale pronto per l’IA e, opzionalmente, scarica uno screenshot a pagina intera. Poi adatta lo stesso modello compilato per Cursor, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt, ChatGPT o Claude.",
        "È volutamente diversa dai nostri playbook per strumento. Per i confini dei file e le @-mention in Cursor, vedi [Come clonare un sito web con Cursor](/blog/clone-website-with-cursor). Per la modalità agente GitHub Copilot, vedi [Come clonare un sito web con GitHub Copilot](/blog/clone-website-with-github-copilot). Per Claude Code o Windsurf, vedi [Come clonare un sito web con Claude Code](/blog/clone-website-with-claude-code). Per Windsurf o Replit Agent, vedi [Clonare un sito web con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Per iterazione UI multi-tool, vedi [Prompt di clonazione web app: copia qualsiasi UI con l’IA](/blog/clone-web-app-ui-with-ai). Preferisci uno smontaggio strutturale prima di compilare? Vedi [Come fare reverse engineering di un sito web con l’IA](/blog/reverse-engineer-website-with-ai). Convertire un’anteprima Lovable/Bolt/v0 in Next.js? Vedi [Lovable.dev a Next.js: workflow di prompt IA](/blog/lovable-to-nextjs-prompt). Abbina il modello compilato a [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools) e sfoglia il [Blog](/blog)."
      ]
    },
    {
      "heading": "Copia-incolla: modello di prompt di clonazione web app",
      "paragraphs": [
        "Crea un `clone-prompt.md` (o incolla in chat) con questi **titoli esatti** in ordine. Sostituisci le indicazioni sotto ogni titolo con i dettagli della pagina di riferimento. I modelli seguono titoli stabili più affidabilmente della prosa libera.",
        "**Goal** — Una frase: quale schermata stai ricostruendo e perché (esempio: ricostruire la pagina prezzi pubblica come demo Next.js statica con dati mock).",
        "**Pages / sections (in order)** — Elenco numerato dall’alto in basso: etichette header/nav; hero (titolo, sottotesto, CTA primaria e secondaria); ogni fascia di contenuto; colonne footer rilevanti.",
        "**Layout** — Viewport target (ad es. desktop-first a 1280px), griglia o larghezza massima contenuto, gerarchia visiva (primario vs secondario), ritmo di spaziatura (ad es. base 8px).",
        "**Components** — Nomina ogni blocco con props o campi, varianti, forme ripetute card/lista, campi form con hint di validazione ed etichette di invio.",
        "**Design tokens** — Hex primario e accent, colori di superficie, famiglie font per ruolo (display / body / mono), raggio, bordi, note sulle ombre.",
        "**Interactions** — Solo ciò che serve (hover, modal, accordion, tab). Elenca i non-goal accanto (no auth, no API live, no pagamenti).",
        "**Tech stack** — Framework, linguaggio, styling e package manager desiderati in output.",
        "**Constraints** — Rispetta ordine sezioni ed etichette CTA da questo brief; non inventare prezzi, testimonianze, valutazioni o metriche; solo dati mock con fixture nominate; usa il tuo branding—non distribuire marchi di terzi; termina con tre-cinque checkbox di accettazione verificabili.",
        "Sezioni vuote invitano allucinazioni. Se un token o un’interazione è sconosciuto, scrivi «unknown — leave simple» invece di cancellare il titolo."
      ],
      "bullets": [
        "Obiettivo prima: una schermata o un flusso per passata di clonazione",
        "Sezioni in ordine di scroll battono un vago «fallo simile»",
        "Token e stack come righe brevi copiabili nei file tema",
        "Vincoli e criteri di accettazione fermano refactor infiniti"
      ]
    },
    {
      "heading": "Compila il modello da una pagina reale con LinkToPrompt",
      "paragraphs": [
        "Apri [/#tool](/#tool). Incolla un **URL pubblico http(s)** dove il copy importante appare nell’HTML iniziale—pagine marketing e documentazione si estraggono spesso meglio di shell pesanti solo client.",
        "Scegli **Rebuild this web app** quando ti servono ordine sezioni, CTA e regioni componenti. Esegui **Copy the design** sullo stesso URL per colori, tipografia e spaziatura. Imposta lo strumento target sul builder in cui incollerai (Cursor, v0, Lovable, Bolt, ChatGPT, Claude o generic). Lascia attivo lo screenshot opzionale a pagina intera se vuoi allegare un riferimento visivo.",
        "Genera, poi **modifica** il markdown prima che diventi il riempimento del modello: correggi nomi prodotto, elimina rumore mega-menu, segna regioni da saltare. Mappa l’output Rebuild in **Pages / sections**, **Layout**, **Components** e **Interactions**. Mappa l’output Design in **Design tokens**. Scrivi tu **Goal**, **Tech stack** e **Constraints**—l’estrattore non conosce le regole del tuo repo.",
        "Scarica lo screenshot quando compare e tienilo accanto a `clone-prompt.md`. LinkToPrompt genera il prompt testuale con OpenAI da HTML pubblico; lo screenshot è ancoraggio visivo opzionale e non viene inviato a OpenAI da LinkToPrompt. Se la cattura fallisce, il **prompt testuale funziona comunque**—compila manualmente i vuoti visivi. Opzioni gratuite in [Screenshot gratuito a pagina intera da qualsiasi URL](/blog/full-page-website-screenshot-free); perché la coppia conta in [Screenshot a prompt per rebuild di siti](/blog/screenshot-to-prompt-website-rebuild)."
      ],
      "bullets": [
        "Un URL di riferimento pubblico per la prima passata di clonazione",
        "Rebuild per struttura; Design per token; unisci a mano nel modello",
        "Obiettivo, stack e non-goal scritti da te",
        "Screenshot opzionale; il testo editato è fonte di verità per le etichette"
      ]
    },
    {
      "heading": "Adatta il modello compilato per strumento",
      "paragraphs": [
        "**Cursor:** Antepone i confini file (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Chiedi un piano breve, poi implementazione. @-menziona `clone-prompt.md` e allega lo screenshot se la chat accetta immagini. Follow-up chirurgici che citano i titoli del modello. Dettagli: [clonare un sito web con Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Riduci alle fasce di una generazione (hero + una griglia). Tieni **Design tokens** in cima. v0 come acceleratore di layout; esporta nel repo per responsive e a11y.",
        "**Lovable / Bolt:** Inizia con linguaggio prodotto da **Goal** e **Components** (nome schermata, campi, righe mock). Incolla il modello completo compilato, allega screenshot se consentito, disabilita auth/pagamenti in **Constraints**. Passi: [sito web a Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**ChatGPT / Claude:** Usa il modello prima come contesto di analisi o riscrittura («riassumi IA», «bozza layout alternativo originale») prima di chiedere codice. Le export in modalità contesto di LinkToPrompt si abbinano bene; vedi [Sito web a prompt per ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Su tutti gli strumenti, separa **passate struttura** da **passate visive**: prima ordine sezioni e stringhe CTA, poi spaziatura e colore rispetto allo screenshot. Affina le condizioni di stop con [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Copyright e marchi: ricostruisci il tuo design",
      "paragraphs": [
        "Un clone prompt è aiuto per **imparare e prototipare**. Copyright, marchi e trade dress si applicano ancora a design distintivi, loghi, copy e asset di brand. Non pubblicare marchi, marketing parola per parola né una UI prodotto confusamente simile di un’altra azienda come se fosse tua.",
        "Regola pratica: usa il riferimento per layout e scomposizione componenti, poi **sostituisci il branding**—nome, logo, colori, tono—con il tuo prima di qualsiasi rilascio pubblico o al cliente. Inventa copy di sezione originale quando l’esercizio è «costruire un’architettura informativa simile», non «riprodurre questo brand».",
        "LinkToPrompt non concede diritti sui siti che recuperi. Legge solo HTML pubblico (con protezioni SSRF), non esegue completamente pagine pesanti in JavaScript e non memorizza URL, prompt o screenshot lato server. Rispetta i termini del sito di riferimento quando decidi cosa ricostruire."
      ]
    },
    {
      "heading": "Checklist rapida prima di Generate nel builder",
      "paragraphs": [
        "Conferma che il **Goal** del modello nomini una schermata. Che **Pages / sections** corrispondano all’export LinkToPrompt ripulito in ordine. Che **Constraints** vietino social proof inventata. Che lo stack tecnologico corrisponda al repo che aprirai.",
        "Se l’estrazione sembra scarsa, passa a un URL pubblico più statico o aggiungi note manuali—vedi [Trasformare un sito web in prompt IA](/blog/turn-website-into-ai-prompt). Poi incolla il clone prompt compilato—non un URL nudo—nel tuo strumento IA. Per negozi Bolt/Lovable, vedi [Ricostruire un negozio online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Modalità agente Copilot: [Clonare un sito web con GitHub Copilot](/blog/clone-website-with-github-copilot). Condizioni di stop: [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Modello compilato salvato come file riutilizzabile e diffabile",
        "Screenshot salvato accanto quando disponibile",
        "Checkbox di accettazione senza un soggettivo «è bello»",
        "Piano di branding proprio prima di qualsiasi rilascio pubblico"
      ]
    }
  ],
  "faq": [
    {
      "question": "Cos’è un prompt di clonazione web app?",
      "answer": "È un brief strutturato—obiettivo, sezioni, layout, componenti, design token, interazioni, stack e vincoli—che uno strumento di coding IA può seguire per ricostruire una schermata. Un modello riutilizzabile mantiene quei titoli coerenti tra progetti."
    },
    {
      "question": "Come compilo un clone prompt da un sito live?",
      "answer": "Incolla un URL pubblico in LinkToPrompt, usa Rebuild (e opzionalmente Design), modifica l’export, poi mappa sezioni e token nel modello. Aggiungi obiettivo, stack e non-goal tuoi. Scarica lo screenshot opzionale a pagina intera per riferimento visivo."
    },
    {
      "question": "Lo screenshot deve riuscire?",
      "answer": "No. LinkToPrompt genera il prompt testuale anche se lo screenshot non è disponibile. Continua con il testo editato e annota tu i vuoti visivi."
    },
    {
      "question": "Posso usare lo stesso clone prompt in Cursor, v0, Lovable e Bolt?",
      "answer": "Sì. Mantieni lo stesso modello compilato come fonte di verità. Adatta il preambolo: percorsi file per Cursor, fasce ridotte per v0, linguaggio prodotto/schermata per Lovable e Bolt."
    },
    {
      "question": "È legale clonare l’UI di un’altra web app?",
      "answer": "Le pagine pubbliche possono informare apprendimento e prototipi privati, ma copyright, marchi e trade dress si applicano comunque. Ricostruisci con il tuo branding e non spacci l’identità di un’altra azienda come tua senza permesso."
    }
  ]
};

export default translation;