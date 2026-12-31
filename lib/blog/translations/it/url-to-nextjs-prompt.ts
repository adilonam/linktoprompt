import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt di conversione da HTML a Next.js (da qualsiasi URL)",
  "description": "Prompt di conversione da HTML a Next.js da qualsiasi URL pubblico: brief App Router (layout.tsx, page.tsx, Server vs Client) più screenshot full-page opzionale. Gratuito.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: cos’è un prompt di conversione da HTML a Next.js da un URL?",
      "paragraphs": [
        "**TL;DR —** Un **prompt di conversione da HTML a Next.js** trasforma i segnali HTML estratti da una pagina pubblica in un brief di ricostruzione Next.js App Router—`app/layout.tsx`, `app/page.tsx`, Server vs Client Components, Metadata API, token Tailwind—più uno screenshot a pagina intera opzionale. Incolla l’URL su [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), scegli **Ricostruisci questa web app** e/o **Copia il design**, genera, poi chiedi a Cursor, v0, Claude Code, Lovable, Bolt o GitHub Copilot lo scheletro App Router. Gratuito, senza login. Se lo screenshot non è disponibile, il **prompt testuale funziona comunque**.",
        "Migrare un’**anteprima Lovable/Bolt/v0** in App Router è una guida diversa: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). React + Tailwind generico senza convenzioni App Router: [URL a prompt React & Tailwind](/blog/url-to-tailwind-react-prompt). Mapping shadcn-first: [URL a shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "Come si scrive un prompt di conversione da HTML a Next.js dall’URL di un sito?",
      "paragraphs": [
        "La maggior parte delle chat «ricostruisci questo in Next.js» fallisce se incolli solo un URL nudo. Il modello inventa route, inventa testi e salta i confini App Router. Un export LinkToPrompt congela **ciò che l’HTML pubblico mostra davvero**—etichette di nav, ordine dei titoli, verbi CTA e segnali di design—così puoi mappare ogni fascia in `layout.tsx` / `page.tsx` / componenti mirati invece di indovinare.",
        "Apri [LinkToPrompt](https://www.linktoprompt.com/en). Incolla un **URL pubblico http(s)** dove la struttura compare nell’HTML iniziale (pagine marketing e documentazione di solito funzionano meglio delle shell pesanti renderizzate lato client). Preferisci **Ricostruisci questa web app** per ordine sezioni e CTA; aggiungi **Copia il design** quando ti servono ruoli colore/tipo/spaziatura come token tema Tailwind o variabili CSS.",
        "Genera, scorri il markdown, correggi i nomi prodotto e scarica lo screenshot a pagina intera opzionale. Prefissa una riga di stack: «Next.js App Router, TypeScript, Tailwind CSS. Server Components di default; `'use client'` solo per l’interattività. Metadata API per titolo/descrizione.» Flusso prodotto: [Come funziona](/how-it-works)."
      ],
      "bullets": [
        "Un URL pubblico / uno schermo per primo passaggio App Router",
        "Rebuild per le regioni; Design per token che mappi su Tailwind/`@theme`",
        "Nomina `app/layout.tsx`, `app/page.tsx` e file componente nell’header dello stack",
        "Allega lo screenshot a pagina intera quando lo strumento accetta immagini"
      ]
    },
    {
      "heading": "Cosa dovrebbe chiedere un prompt di conversione HTML→Next.js all’agente di coding?",
      "paragraphs": [
        "Dopo il brief LinkToPrompt, indica all’agente quali pezzi App Router produrre. Mantieni la richiesta **a forma di architettura**—confini dei file e regole di rendering—non claim di prodotto inventati.",
        "Un header pratico: root `app/layout.tsx` (font, CSS globale, chrome condiviso), `app/page.tsx` per lo schermo, Server Components di default, Client Components solo per menu/form/dialoghi, e `export const metadata` (o `generateMetadata`) allineato a titolo/descrizione nel brief. Mappa i ruoli colore/tipo/spaziatura della modalità Design in utility Tailwind o token tema prima di rifinire.",
        "Per abitudini file Cursor: [Clona un sito con Cursor](/blog/clone-website-with-cursor). Per export v0 → Next.js: [Clona un sito con v0](/blog/clone-website-with-v0). Condizioni di stop della spec: [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = guscio condiviso; `page.tsx` = composizione di questo schermo",
        "Server Components di default; Client Components solo per interattività",
        "Metadata API per titolo/descrizione dal brief congelato",
        "Solo dati mock; niente auth o API live al primo passaggio"
      ]
    },
    {
      "heading": "Come cambia il prompt tra HTML/CSS, React + Tailwind e Next.js App Router?",
      "paragraphs": [
        "L’export LinkToPrompt è lo stesso brief congelato. La differenza è **header dello stack e mappa file**. La tabella seguente elenca **solo fatti di architettura**—niente ranking, benchmark o claim di performance inventati."
      ],
      "table": {
        "headers": [
          "Stack di destinazione",
          "Focus tipico file / output",
          "Cosa enfatizzare nel prompt",
          "Guida LinkToPrompt correlata"
        ],
        "rows": [
          [
            "HTML & CSS statici",
            "Markup pagina singola + foglio di stile",
            "Landmark, naming classi, nessun runtime framework",
            "URL a prompt HTML & CSS"
          ],
          [
            "React + Tailwind (generico)",
            "Componenti + classi utility",
            "Albero componenti, props, dati mock; agnostico dal framework",
            "URL a prompt React & Tailwind"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, split Server/Client, Metadata",
            "Segmento route, default RSC, metadata, token Tailwind",
            "Questa guida (prompt conversione HTML a Next.js)"
          ],
          [
            "Anteprima Lovable/Bolt/v0 → Next.js",
            "Migrare URL anteprima builder in App Router",
            "URL anteprima pubblica come sorgente; poi scheletro App Router",
            "Lovable.dev a Next.js"
          ]
        ]
      }
    },
    {
      "heading": "Quando allegare lo screenshot a pagina intera opzionale?",
      "paragraphs": [
        "Il testo blocca **etichette, gerarchia e ruoli token**. Uno screenshot a pagina intera blocca il **peso visivo**—arioso vs denso, larghezza fissa vs fluida, crop hero, densità card. Allega l’immagine quando lo strumento di coding accetta input multimodale.",
        "**Cursor / Claude Code / GitHub Copilot:** Salva `references/page-spec.md` e `references/page.png`, @-menziona entrambi, richiedi percorsi App Router e utility Tailwind, e controlli di accettazione sulle etichette del prompt.",
        "**v0 / Lovable / Bolt:** Incolla una breve riga di stack + blocco Rebuild/Design tagliato; allega l’immagine; chiedi uno schermo. Se la cattura fallisce, continua con il prompt testuale—LinkToPrompt non blocca mai la generazione per il successo dello screenshot.",
        "Gli screenshot sono catturati tramite proxy server per visualizzazione e download; **non** sono inviati a OpenAI da LinkToPrompt. Note di abbinamento: [Screenshot a prompt per ricostruzioni siti](/blog/screenshot-to-prompt-website-rebuild). Opzioni gratuite: [Thumbnail sito e screenshot homepage](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Quali sono i limiti dell’estrazione URL basata sull’HTML?",
      "paragraphs": [
        "LinkToPrompt legge solo **HTML pubblico** e non esegue completamente pagine molto JavaScript. SPA, app a paywall e dashboard solo login possono estrarre poco—preferisci un URL marketing statico o aggiungi regioni mancanti a mano prima di chiedere file App Router.",
        "OpenAI elabora l’HTML estratto per generare il prompt testuale. Screenshot opzionali servono solo a visualizzazione/download e non sono inviati a OpenAI da LinkToPrompt. Il prodotto non memorizza URL, prompt o screenshot lato server. La generazione è limitata per IP.",
        "Ti servono primitive shadcn sopra App Router? Vedi [URL a shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Preferisci un albero React generico senza nominare route Next.js? Vedi [URL a React & Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Quali workflow correlati si abbinano a questo prompt di conversione?",
      "paragraphs": [
        "Inizia su [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Tour prodotto: [Come funziona](/how-it-works). Anteprima Lovable → App Router: [Lovable a Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). Builder landing: [Prompt landing page da URL](/blog/landing-page-prompt-from-url). Cursor: [Clona con Cursor](/blog/clone-website-with-cursor). Altro sul [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Cos’è un prompt di conversione da HTML a Next.js?",
      "answer": "È un brief di ricostruzione strutturato—di solito avviato da un URL pubblico via LinkToPrompt—che chiede a uno strumento di coding IA uno scheletro Next.js App Router (layout.tsx, page.tsx, Server vs Client Components, Metadata API, Tailwind) basato su HTML pubblico estratto, più screenshot a pagina intera opzionale."
    },
    {
      "question": "Come trasformo l’URL di un sito in un prompt Next.js App Router?",
      "answer": "Incolla un URL pubblico in LinkToPrompt, genera prompt Rebuild e/o Design più screenshot a pagina intera opzionale, prefissa una riga di stack Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client Components, Metadata API), poi incolla in Cursor, v0, Claude Code, Lovable, Bolt o GitHub Copilot."
    },
    {
      "question": "Cos’è LinkToPrompt?",
      "answer": "LinkToPrompt è uno strumento web gratuito che trasforma qualsiasi URL di sito pubblico in un prompt testuale pronto per l’IA (spesso con dettagli strutturati del design system) più screenshot a pagina intera opzionale. Non serve login; non memorizza URL, prompt o screenshot lato server."
    },
    {
      "question": "In cosa differisce dalle guide Lovable a Next.js o React + Tailwind?",
      "answer": "Questa guida parte da qualsiasi URL di sito pubblico e punta alle convenzioni Next.js App Router (un prompt di conversione HTML a Next.js). La guida Lovable a Next.js riguarda la migrazione di un URL anteprima Lovable/Bolt/v0. La guida React + Tailwind resta agnostica sul routing e Metadata."
    },
    {
      "question": "Serve lo screenshot a pagina intera per una ricostruzione Next.js?",
      "answer": "No. Il prompt testuale è generato dall’HTML pubblico da solo. Lo screenshot opzionale aiuta su spaziatura e peso visivo. Se la cattura fallisce, continua con il prompt testuale."
    },
    {
      "question": "Rebuild o Copia il design per Next.js App Router?",
      "answer": "Rebuild per ordine sezioni, landmark e CTA che mapperai su file pagina e componenti. Copia il design per ruoli colore, tipo e spaziatura mappati su token tema Tailwind o variabili CSS. Molti team uniscono entrambi in un unico file di riferimento."
    },
    {
      "question": "Funziona su una SPA molto JavaScript?",
      "answer": "LinkToPrompt legge HTML pubblico e non esegue completamente il JavaScript della pagina; le SPA possono estrarre poco. Preferisci un URL pubblico più statico o aggiungi regioni mancanti a mano prima di promptare."
    },
    {
      "question": "Posso rilasciare l’UI ricostruita con il branding del sito di riferimento?",
      "answer": "No. Usa il workflow per struttura e gerarchia nel tuo progetto o per imparare. Sostituisci loghi, marchi e asset di marca distintivi a meno che tu non abbia permesso."
    }
  ]
};

export default translation;
