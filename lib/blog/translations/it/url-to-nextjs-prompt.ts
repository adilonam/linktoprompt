import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Richiesta di conversione da HTML a Next.js (gratuita)",
  "description": "Ottieni una richiesta di conversione da HTML a Next.js da qualsiasi URL pubblico (file App Router, server o client, metadati) oltre a uno screenshot opzionale a pagina intera. Strumento gratuito.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "TL;DR: cos'è una richiesta di conversione da HTML a Next.js da un URL?",
      "paragraphs": [
        "**TL;DR —** Un **HTML to Next.js conversion prompt** trasforma i segnali HTML estratti di una pagina pubblica in un brief di ricostruzione Next.js App Router—token `app/layout.tsx`, `app/page.tsx`, Server vs Client Components, Metadata API, Tailwind, oltre a uno screenshot opzionale della pagina intera. Incolla l'URL in [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), scegli **Rebuild this web app** e/o **Copy the design**, genera, quindi chiedi Cursor, v0, Claude Code, Lovable, Bolt o GitHub Copilot per il ponteggio App Router. Gratuito, nessun accesso. Se lo screenshot non è disponibile, **text prompt still works**.",
        "La migrazione di un **Lovable/Bolt/v0 preview** in App Router è una guida diversa: da [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). React generico + Tailwind senza convenzioni App Router: [URL per React e Tailwind prompt](/blog/url-to-tailwind-react-prompt). shadcn-prima mappatura: [URL a shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "Come si scrive una richiesta di conversione da HTML a Next.js dall'URL di un sito Web?",
      "paragraphs": [
        "La maggior parte delle chat \"ricostruiscilo in Next.js\" falliscono quando incolli solo un semplice URL. Il modello inventa percorsi, inventa copie e salta i confini App Router. Un'esportazione LinkToPrompt blocca **what the public HTML actually shows** (etichette di navigazione, ordine delle intestazioni, verbi CTA e spunti di progettazione) in modo da poter mappare ciascuna banda in componenti focalizzati `layout.tsx` / `page.tsx` / invece di indovinare.",
        "Apri [LinkToPrompt](https://www.linktoprompt.com/en). Incolla un **public http(s) URL** dove la struttura appare nell'HTML iniziale (le pagine di marketing e i documenti di solito funzionano meglio delle pesanti shell renderizzate dal client). Preferisci **Rebuild this web app** per l'ordine delle sezioni e i CTA; aggiungi **Copy the design** quando hai bisogno di ruoli di colore/tipo/spaziatura da esprimere come token del tema Tailwind o variabili CSS.",
        "Genera, scorri il ribasso, correggi i nomi dei prodotti e scarica lo screenshot opzionale a pagina intera. Anteporre una riga di stack: \"Next.js App Router, TypeScript, Tailwind CSS. Preferisci Server Components per impostazione predefinita; aggiungi `'use client'` solo per l'interattività. Usa Metadata API per titolo/descrizione.\" Flusso del prodotto: [Come funziona](/how-it-works)."
      ],
      "bullets": [
        "Un URL pubblico/una schermata per il primo passaggio App Router",
        "Ricostruire per le regioni; Progetta per i token mappati su Tailwind/`@theme`",
        "Nome `app/layout.tsx`, `app/page.tsx` e file componenti nell'intestazione dello stack",
        "Allega lo screenshot a pagina intera quando lo strumento accetta le immagini"
      ]
    },
    {
      "heading": "Cosa dovrebbe chiedere all'agente di codifica una richiesta di conversione da HTML a Next.js?",
      "paragraphs": [
        "Dopo aver ricevuto il brief LinkToPrompt, comunica all'agente di codifica quali pezzi App Router produrre. Mantieni la richiesta **architecture-shaped**—confini dei file e regole di rendering—non affermazioni di prodotti inventati.",
        "Un'intestazione pratica è simile a: root `app/layout.tsx` (caratteri, CSS globale, chrome condiviso), `app/page.tsx` per lo schermo, Server Components per impostazione predefinita, Client Components solo per menu/moduli/dialoghi e `export const metadata` (o `generateMetadata`) allineato al titolo/descrizione della pagina nel brief. Mappa i ruoli colore/tipo/spaziatura della modalità progettazione nelle utilità Tailwind o nei token del tema prima della lucidatura.",
        "Per le abitudini dei file Cursor: [Clona un sito web con Cursor](/blog/clone-website-with-cursor). Per l'esportazione v0 → Next.js: [Clona un sito web con v0](/blog/clone-website-with-v0). Condizioni di arresto specifiche: [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = guscio condiviso; `page.tsx` = composizione di questa schermata",
        "Server Components predefinito; Client Components solo per interattività",
        "Metadata API per titolo/descrizione dal brief congelato",
        "Solo dati fittizi; nessuna autenticazione o API live al primo passaggio"
      ]
    },
    {
      "heading": "Richiesta di conversione da HTML a Next.js (modello copia-incolla)",
      "paragraphs": [
        "Usalo come **HTML to Next.js conversion prompt** riutilizzabile dopo aver pulito l'esportazione LinkToPrompt. Incolla il blocco in Cursor, Claude Code, GitHub Copilot, v0, Lovable o Bolt, quindi allega lo screenshot opzionale a pagina intera quando lo strumento accetta le immagini.",
        "**Goal** - Converti la schermata di riferimento in una demo Next.js App Router con dati fittizi. Abbina l'ordine delle sezioni e le etichette di invito all'azione principali dalle specifiche di riferimento. Non inventare prezzi, testimonianze, valutazioni, parametri o premi.",
        "**Reference spec**: incolla qui il markdown pulito LinkToPrompt Ricostruisci (e design opzionale). Trattalo come normativo per etichette, gerarchia e verbi CTA.",
        "**Visual reference**: se è allegato uno screenshot a pagina intera, utilizzalo solo per la spaziatura, l'allineamento e il peso visivo. Preferiscono stringhe di testo dal ribasso quando non sono d'accordo con le ipotesi OCR.",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS. Root `app/layout.tsx` per caratteri, CSS globale e Chrome condiviso. `app/page.tsx` per questa schermata. Preferisci Server Components per impostazione predefinita; aggiungi `'use client'` solo per menu, moduli, finestre di dialogo o altra interattività. Utilizza `next/image` per le immagini e `next/link` per la navigazione interna. Mappa i ruoli colore/tipo/spaziatura in modalità progettazione su utilità Tailwind o token tematici.",
        "**Metadata** — Aggiungi `export const metadata` (o `generateMetadata`) in modo che il titolo/descrizione corrisponda al brief congelato. Non inventare affermazioni SEO che non sono presenti nel prompt.",
        "**Non-goals**: nessuna autenticazione, nessuna API attiva, nessun pagamento, nessuna copia di loghi di terze parti o marchi denominativi nell'interfaccia utente.",
        "**Process** — (1) Delinea file e componenti, (2) implementa la struttura e copia `layout.tsx` / `page.tsx`, (3) collega `next/link` + `next/image`, (4) allinea la spaziatura allo screenshot se presente, (5) interrompe e riepiloga le discrepanze rispetto all'elenco di accettazione.",
        "**Acceptance checklist** — Le etichette di navigazione primarie corrispondono alle specifiche; l'eroe H1 e il CTA primario corrispondono alle specifiche; conteggio delle sezioni e corrispondenza dell'ordine; Server Components di default con Isole Clienti solo dove serve; nessuna statistica o testimonianza inventata; solo marchio proprio."
      ],
      "bullets": [
        "Incolla il markdown LinkToPrompt nelle specifiche di riferimento prima di richiedere i file",
        "Nome `app/layout.tsx`, `app/page.tsx`, `next/image` e `next/link` nell'intestazione dello stack",
        "Innanzitutto la struttura, poi la raffinatezza visiva",
        "Un URL pubblico/una schermata per il primo passaggio di conversione"
      ]
    },
    {
      "heading": "Come si esegue la conversione in tre brevi passaggi?",
      "paragraphs": [
        "**1. Freeze the page.** Genera un'esportazione di ricostruzione (+ progettazione opzionale) da un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/en), modifica i nomi dei prodotti e scarica lo screenshot se disponibile.",
        "**2. Paste the template.** Inserisci il blocco copia-incolla sopra nel tuo strumento di codifica, inserisci il markdown pulito in Specifiche di riferimento e allega lo screenshot quando lo strumento accetta le immagini.",
        "**3. Check acceptance.** Conferma le etichette di navigazione, H1, i verbi CTA e l'ordine delle sezioni rispetto al prompt prima di qualsiasi passaggio di lucidatura. Espandi le condizioni di arresto con [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Richiesta di conversione da HTML a Next.js vs da Lovable.dev a Next.js: quale guida?",
      "paragraphs": [
        "Se hai cercato un **HTML to Next.js conversion prompt**, questa pagina è il punto di partenza giusto: incolla **any public website URL** in [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), blocca l'HTML pubblico in un brief di ricostruzione (+ screenshot opzionale a pagina intera), quindi chiedi al tuo agente di codifica un App Router impalcatura (`layout.tsx`, `page.tsx`, Server vs Client Components, Metadata API).",
        "Se hai cercato un **Lovable.dev to Next.js conversion prompt** (o un'anteprima Bolt/v0 → App Router), utilizza invece le guide alla migrazione dedicate: da [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) e da [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). Quelli iniziano da un **builder preview URL** che hai già pubblicato; questa guida inizia da un normale URL pubblico di marketing/documentazione/prodotto che non è un'esportazione Lovable/Bolt/v0.",
        "In entrambi i casi LinkToPrompt legge solo **public HTML**, crea il prompt di testo con OpenAI e può mostrare uno screenshot opzionale che viene **not** inviato a OpenAI. Rimani prima all'interno del costruttore? Vedi [Sito Web per Lovable, Bolt o v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Qualsiasi URL HTML pubblico → questa guida alla richiesta di conversione da HTML a Next.js",
        "URL di anteprima Lovable/Bolt/v0 → Guide da Lovable o da Bolt a Next.js",
        "Stesso strumento LinkToPrompt in ogni caso: incolla URL → prompt (+ screenshot opzionale)",
        "Gratuito, nessun accesso; il messaggio di testo funziona ancora se l'acquisizione dello screenshot fallisce"
      ]
    },
    {
      "heading": "In che modo HTML/CSS vs React + Tailwind vs Next.js App Router modifica il prompt?",
      "paragraphs": [
        "L'esportazione LinkToPrompt è lo stesso brief congelato. La differenza è il tuo **stack header and file map**. La tabella seguente elenca **architecture facts only**: nessuna classifica, benchmark o dichiarazione di performance inventata."
      ],
      "table": {
        "headers": [
          "Pila di obiettivi",
          "Tipico focus su file/output",
          "Ciò che il prompt dovrebbe enfatizzare",
          "Guida LinkToPrompt correlata"
        ],
        "rows": [
          [
            "HTML e CSS statici",
            "Markup a pagina singola + foglio di stile",
            "Punti di riferimento, denominazione delle classi, nessun runtime del framework",
            "URL al prompt HTML e CSS"
          ],
          [
            "Reagisci + Tailwind (generico)",
            "Componenti + classi di utilità",
            "Albero dei componenti, oggetti di scena, dati simulati; indipendente dal contesto",
            "URL per reagire e prompt Tailwind"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, suddivisione server/client, metadati",
            "Segmento di percorso, impostazioni predefinite RSC, metadati, token Tailwind",
            "Questa guida (richiesta di conversione da HTML a Next.js)"
          ],
          [
            "Lovable/Bolt/v0 anteprima → Next.js",
            "Migrare l'URL di anteprima di un builder in App Router",
            "URL di anteprima pubblica come fonte; poi App Router impalcatura",
            "da Lovable.dev a Next.js"
          ]
        ]
      }
    },
    {
      "heading": "Quando dovresti allegare lo screenshot facoltativo a pagina intera?",
      "paragraphs": [
        "Blocchi testo **labels, hierarchy, and token roles**. Uno screenshot a pagina intera blocca **visual weight**: larghezza ariosa vs densa, fissa vs fluida, ritaglio eroe, densità della carta. Allega l'immagine quando lo strumento di codifica accetta l'input multimodale.",
        "**Cursor / Claude Code / GitHub Copilot:** Salva `references/page-spec.md` e `references/page.png`, @-menziona entrambi, richiede percorsi di file App Router e utilità Tailwind e controlli di accettazione rispetto alle etichette dei prompt.",
        "**v0 / Lovable / Bolt:** Incolla una linea short stack + il blocco Ricostruzione/Progettazione tagliato; allega l'immagine; chiedere uno schermo. Se l'acquisizione fallisce, continua con il messaggio di testo: LinkToPrompt non blocca mai la generazione in caso di successo dello screenshot.",
        "Gli screenshot vengono acquisiti tramite un server proxy per la visualizzazione e il download; vengono **not** inviati a OpenAI da LinkToPrompt. Note sull'abbinamento: [Screenshot per richiedere la ricostruzione del sito web](/blog/screenshot-to-prompt-website-rebuild). Opzioni di acquisizione gratuite: [Miniatura del sito Web e screenshot della home page](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Quali sono i limiti dell'estrazione URL basata su HTML?",
      "paragraphs": [
        "LinkToPrompt legge solo **public HTML** e non esegue completamente le pagine pesanti JavaScript. SPAs, paywalled apps, and login-only dashboards may extract thinly—prefer a static marketing URL or add missing regions manually before prompting for App Router files.",
        "OpenAI processes extracted HTML content to generate the text prompt. Optional screenshots are for display/download only and are not sent to OpenAI by LinkToPrompt. The product does not store URLs, prompts, or screenshots server-side. La generazione ha una velocità limitata per IP.",
        "Hai bisogno delle primitive shadcn sopra App Router? Vedi [URL a shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Preferisci un albero React generico senza nominare percorsi Next.js? Vedi [URL per reagire e Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Quali flussi di lavoro correlati si accoppiano con questa richiesta di conversione?",
      "paragraphs": [
        "Inizia da [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Tour del prodotto: [Come funziona](/how-it-works). Anteprima del builder → App Router: da [Lovable a Next.js](/blog/lovable-to-nextjs-prompt) · da [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). Costruttori di destinazione: [Richiesta della pagina di destinazione da un URL](/blog/landing-page-prompt-from-url). Cursor: [Clona con Cursor](/blog/clone-website-with-cursor). Maggiori informazioni sul [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Che cos'è una richiesta di conversione da HTML a Next.js?",
      "answer": "Si tratta di un brief di ricostruzione strutturato, solitamente avviato da un URL pubblico tramite LinkToPrompt, che richiede a uno strumento di codifica AI un'impalcatura Next.js App Router (layout.tsx, page.tsx, Server vs Client Components, Metadata API, Tailwind) basato sull'HTML pubblico estratto, oltre a uno screenshot opzionale a pagina intera."
    },
    {
      "question": "Come posso trasformare l'URL di un sito web in un prompt Next.js App Router?",
      "answer": "Incolla un URL pubblico in LinkToPrompt, genera un prompt di ricostruzione e/o progettazione più uno screenshot opzionale a pagina intera, anteponi una riga di stack Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client Components, Metadata API), quindi incollalo in Cursor, v0, Claude Code, Lovable, Bolt o GitHub Copilot."
    },
    {
      "question": "Cos'è LinkToPrompt?",
      "answer": "LinkToPrompt è uno strumento web gratuito che trasforma qualsiasi URL di un sito web pubblico in un messaggio di testo pronto per l'intelligenza artificiale (spesso includendo dettagli del sistema di progettazione strutturato) più uno screenshot opzionale a pagina intera. Non è richiesto alcun accesso e non memorizza URL, prompt o screenshot sul lato server."
    },
    {
      "question": "In cosa differisce dalle guide da Lovable a Next.js o React + Tailwind?",
      "answer": "Questa guida inizia da qualsiasi URL di sito Web pubblico e prende di mira le convenzioni Next.js App Router (una richiesta di conversione da HTML a Next.js). La guida da Lovable a Next.js è specifica per la migrazione di un URL di anteprima Lovable/Bolt/v0. La guida React + Tailwind rimane indipendente dal framework per quanto riguarda routing e metadati."
    },
    {
      "question": "Ho cercato una richiesta di conversione da Lovable.dev a Next.js: è questa la pagina giusta?",
      "answer": "Utilizza questa pagina per una richiesta di conversione da HTML a Next.js da qualsiasi URL di sito Web pubblico. Per un URL di anteprima Lovable.dev (o Bolt/v0) già pubblicato, utilizza invece le guide dedicate da Lovable a Next.js o da Bolt a Next.js. Entrambi i flussi di lavoro iniziano in LinkToPrompt sullo strumento home page."
    },
    {
      "question": "Ho bisogno dello screenshot a pagina intera per una ricostruzione di Next.js?",
      "answer": "No. Il prompt di testo viene generato autonomamente dall'HTML pubblico. Lo screenshot opzionale aiuta con la spaziatura e il peso visivo. Se l'acquisizione fallisce, continuare con il messaggio di testo."
    },
    {
      "question": "Dovrei usare Ricostruisci o Copia il disegno per Next.js App Router?",
      "answer": "Utilizza Ricostruisci per l'ordine delle sezioni, i punti di riferimento e gli inviti all'azione da mappare ai file di pagina e dei componenti. Utilizza Copia il design per i ruoli di colore, tipo e spaziatura che mapperai ai token del tema Tailwind o alle variabili CSS. Molti team uniscono entrambi in un unico file di riferimento."
    },
    {
      "question": "Funzionerà su una SPA pesante JavaScript?",
      "answer": "LinkToPrompt legge l'HTML pubblico e non esegue completamente la pagina JavaScript, quindi le SPA potrebbero estrarre in modo limitato. Preferisci un URL pubblico più statico o aggiungi manualmente le regioni mancanti prima di chiedere conferma."
    },
    {
      "question": "Posso spedire l'interfaccia utente ricostruita con il marchio del sito di riferimento?",
      "answer": "No. Utilizza il flusso di lavoro per la struttura e la gerarchia del tuo progetto o per l'apprendimento. Sostituisci loghi, marchi e risorse distintive del marchio a meno che tu non abbia il permesso."
    },
    {
      "question": "Cosa dovrebbe includere una richiesta di conversione da HTML a Next.js?",
      "answer": "Un'intestazione dello stack App Router chiara (layout.tsx, page.tsx, Server vs Client Components, Metadata API), aspettative per successivo/immagine e successivo/link, Tailwind o mappatura dei token del tema, non-obiettivi (nessuna API di autenticazione/live), il markdown di riferimento LinkToPrompt pulito e una lista di controllo di accettazione legata alle etichette in quel brief."
    },
    {
      "question": "Dovrei utilizzare next/image e next/link nel primo passaggio di conversione?",
      "answer": "Sì, quando lo strumento di codifica genera un vero e proprio scaffold App Router. Richiedi next/image per risorse bitmap e next/link per percorsi interni in modo che il primo passaggio segua le convenzioni Next.js invece dei tag img/a non elaborati, a meno che tu non stia prototipando intenzionalmente solo HTML statico."
    },
    {
      "question": "In che modo il modello copia-incolla è diverso dal semplice incollare un URL in Cursor?",
      "answer": "Un semplice URL lascia il modello per inventare percorsi e copiare. Il modello blocca le etichette HTML pubbliche dai file LinkToPrompt, nomina i file App Router e imposta i controlli di accettazione in modo che l'agente ricostruisca una schermata invece di indovinare un'app a più pagine."
    }
  ]
};

export default translation;
