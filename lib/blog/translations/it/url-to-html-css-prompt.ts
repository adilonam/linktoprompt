import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt da URL a HTML e CSS: trasforma qualsiasi sito in codice statico pulito (+ screenshot)",
  "description": "Converti qualsiasi URL pubblica di sito web in un prompt IA HTML e CSS pulito più uno screenshot full-page opzionale—markup semantico, proprietà personalizzate CSS e layout responsive per ChatGPT, Claude, Cursor o qualsiasi agente di codice.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Risposta breve: URL → prompt HTML e CSS pulito (+ screenshot)",
      "paragraphs": [
        "Per trasformare una **URL pubblica di sito web in HTML e CSS puliti** con l’IA, incolla l’URL in [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento della homepage](/#tool)). Ottieni un **prompt testuale** pronto per l’IA che congela struttura, etichette e segnali di layout dall’HTML pubblico, più uno **screenshot full-page opzionale**. Incolla entrambi in ChatGPT, Claude, Cursor o qualsiasi agente di codice e chiedi **HTML semantico + CSS semplice**—non uno stack di framework—a meno che non lo voglia deliberatamente.",
        "Usa **Ricostruire questa web app** quando servono ordine delle sezioni, landmark e CTA. Usa **Copia il design** quando servono soprattutto colori, ruoli tipografici e spaziatura da esprimere come proprietà personalizzate CSS. Se lo screenshot non è disponibile, il **prompt testuale funziona comunque**.",
        "Preferisci React + Tailwind? Vedi [URL sito verso React e Tailwind](/blog/url-to-tailwind-react-prompt). Spostare un’anteprima builder nell’App Router? Vedi [Lovable.dev verso Next.js](/blog/lovable-to-nextjs-prompt). Basi di estrazione: [Trasformare un sito in prompt IA](/blog/turn-website-into-ai-prompt). Token di design: [Copiare colori e font di un sito con l’IA](/blog/copy-website-design-system-ai). Abbinamento visivo: [Screenshot a prompt per rebuild web](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Perché «converti questo sito in HTML/CSS» fallisce senza un brief congelato",
      "paragraphs": [
        "La maggior parte dei modelli chat non può esplorare in modo affidabile una pagina live a metà conversazione. Un URL nudo o «clona questa pagina in HTML e CSS» produce griglie di card generiche, statistiche inventate e markup che ignora la gerarchia di riferimento. Un’esportazione LinkToPrompt congela **ciò che l’HTML pubblico mostra davvero**—etichette di navigazione, ordine dei titoli, verbi dei pulsanti—così la riga di stack («un file HTML + un file CSS, senza framework») ha qualcosa di concreto su cui mappare.",
        "Lo screenshot full-page opzionale ancora il peso visivo: denso vs arioso, larghezza fissa vs fluida, ritaglio dell’hero. Abbina testo (etichette e gerarchia) e immagine (spaziatura e look). Come funziona LinkToPrompt end-to-end: [Come funziona](/how-it-works).",
        "Limiti onesti: LinkToPrompt legge **solo HTML pubblico** e non esegue pienamente app pesanti in JavaScript; non memorizza URL, prompt o screenshot lato server; OpenAI elabora il contenuto estratto per il prompt testuale; gli screenshot non vengono inviati a OpenAI da LinkToPrompt."
      ],
      "bullets": [
        "Una URL pubblica / uno schermo per il primo passaggio HTML e CSS",
        "Markdown LinkToPrompt modificato come evidenza; il tuo stack sopra",
        "Screenshot full-page opzionale per spaziatura e peso visivo",
        "Sostituisci loghi, marchi e branding distintivo di terzi prima del go-live"
      ]
    },
    {
      "heading": "Passo dopo passo: URL pubblica → prompt HTML e CSS + screenshot",
      "paragraphs": [
        "**1. Scegli uno schermo pubblico.** Preferisci URL marketing, documentazione o landing dove titoli e CTA compaiono nell’HTML iniziale. Shell fortemente renderizzate lato client possono estrarre poco.",
        "**2. Genera in LinkToPrompt.** Apri [/#tool](/#tool). Modalità: **Ricostruire questa web app** per regioni e CTA e/o **Copia il design** per ruoli colore/tipo da esprimere come variabili CSS. Target: **ChatGPT**, **Claude**, **Cursor** o **generic**. Tieni attivo lo screenshot opzionale.",
        "**3. Modifica in un brief HTML e CSS statico.** Antepone righe di stack: «Singolo `index.html` + `styles.css`. Landmark semantici (`header`, `main`, `nav`, `section`, `footer`). Proprietà personalizzate CSS per colori e tipografia. CSS Grid / Flexbox responsive. Niente React, niente Tailwind salvo richiesta.» Elenca **non-obiettivi** (niente auth, solo testo fittizio). Scarica lo screenshot quando appare.",
        "**4. Incolla nel tuo strumento IA.** Allega lo screenshot se lo strumento accetta immagini. Chiedi prima una breve outline dei landmark, poi markup e CSS. Itera con checklist («stringa H1 coincide col prompt», «verbo CTA primario invariato», «`--color-primary` usato invece di hex grezzo nei componenti») invece di «rendilo più bello»."
      ]
    },
    {
      "heading": "Modelli di prompt da copiare per HTML e CSS",
      "paragraphs": [
        "Dopo aver generato e ripulito l’esportazione LinkToPrompt, antepone una di queste intestazioni di stack così il modello resta su HTML/CSS semplice:"
      ],
      "bullets": [
        "Pagina statica singola: «Ricostruisci questa schermata come HTML5 semantico + un file CSS esterno. Usa proprietà personalizzate CSS per colori, tipografia, raggi e spaziatura. Layout con Flexbox e CSS Grid. Media query mobile-first. Niente framework, niente stili inline salvo dove inevitabile.»",
        "Token di design prima: «Dal blocco modalità Design sotto, produci una tabella di proprietà personalizzate `:root` (colori chiaro/scuro se presenti, rampa tipografica, scala di spaziatura, raggi). Poi implementa le sezioni Rebuild usando solo quelle variabili.»",
        "Ritaglio di sezione: «Implementa solo l’hero (o nav / pricing / footer) come frammento HTML autonomo + CSS scoped. Allinea le stringhe di etichetta del prompt. Lascia le altre regioni come commenti HTML.»",
        "Passaggio QA: «Confronta col prompt di riferimento: stesso ordine di landmark, stesso verbo CTA primario, niente testimonianze o metriche inventate. Elenca le discrepanze prima di cambiare CSS.»"
      ]
    },
    {
      "heading": "HTML semantico + proprietà personalizzate CSS + griglia responsive",
      "paragraphs": [
        "Chiedi prima i **landmark**: `header` / `nav`, `main` con `section` ordinate e `footer`. I titoli devono seguire una vera outline (`h1` una volta, poi `h2`/`h3`) allineata all’ordine delle sezioni LinkToPrompt—not un mucchio di `div` con nomi di classe che sembrano semantici.",
        "Mappa l’output modalità Design su **proprietà personalizzate CSS**: `--color-primary`, `--color-on-primary`, `--color-surface`, `--font-display`, `--font-body`, `--space-section`, `--radius-md`. Il blocco design system di LinkToPrompt include spesso panoramica (personalità del brand, audience, stile), token colore chiaro/scuro, ruoli tipografici, layout/spaziatura, elevazione, forme, motion, voce e note componenti—fonte di verità per `:root`, poi referenzia le variabili nelle regole dei componenti.",
        "Per il layout, preferisci **una ricetta grid o flex per fascia** (hero diviso, griglia feature, riga pricing) invece del posizionamento assoluto. Richiedi un piano di breakpoint mobile-first (es. colonna singola → multi-colonna a `48rem`) e dichiara che le immagini decorative sono placeholder con `alt` significativo o `alt=\"\"` se decorative.",
        "Profondità token e fedeltà: [Copiare colori e font di un sito con l’IA](/blog/copy-website-design-system-ai). Controlli visivi di spaziatura: [Screenshot a prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Quando usare HTML/CSS semplice vs Tailwind/React",
      "paragraphs": [
        "**Scegli HTML e CSS semplici** per un deliverable statico portabile, un esempio didattico, uno sketch di layout simile all’email, un prototipo di handoff senza bundler o una baseline pulita prima di un framework. Il brief LinkToPrompt resta lo stesso; cambia solo l’intestazione di stack.",
        "**Scegli React + Tailwind** per componenti riutilizzabili, routing App Router, token di design system in config tema o handoff in flussi Cursor/v0/Lovable/Bolt che si aspettano JSX. Usa la guida correlata [Prompt URL verso React e Tailwind](/blog/url-to-tailwind-react-prompt) e mantieni le stesse esportazioni screenshot + Rebuild/Design.",
        "Molti team generano **una volta** in LinkToPrompt poi biforcano: HTML/CSS per uno spike statico, React/Tailwind per il repo prodotto. Non aprire due thread chat contraddittori sull’URL live—riusa il markdown congelato."
      ]
    },
    {
      "heading": "Abbina il prompt testuale allo screenshot",
      "paragraphs": [
        "**ChatGPT / Claude:** Incolla il markdown ripulito; allega lo screenshot full-page se la chat supporta immagini. Chiedi outline landmark → HTML → CSS e vieta statistiche o testimonianze inventate.",
        "**Cursor:** Salva `references/page-spec.md` e `references/page.png`, @-menziona entrambi, richiedi HTML semantico + variabili CSS e criteri di accettazione sulle etichette del prompt.",
        "**Qualsiasi agente:** Inizia con «solo HTML e CSS statici» nella prima riga. Se passi poi a Tailwind/React, apri un nuovo thread dallo stesso file LinkToPrompt invece di mutare i file statici sul posto.",
        "Flusso prodotto end-to-end: [Come funziona](/how-it-works). Apri [LinkToPrompt](https://www.linktoprompt.com/) o [/#tool](/#tool) per generare un prompt HTML e CSS ora."
      ]
    },
    {
      "heading": "Avvertenze prima del go-live",
      "paragraphs": [
        "L’estrazione è **solo HTML pubblico**—SPA e app autenticate possono dare brief scarsi; aggiungi regioni mancanti a mano. **Sostituisci sempre testo e branding di terzi** prima di qualsiasi deploy pubblico. Lo **screenshot è opzionale**; non bloccare mai per un fallimento di cattura.",
        "Non inventare testimonianze, metriche o premi. Preferisci rigenerare da LinkToPrompt quando cambia il riferimento live invece di accumulare turni chat contraddittori. Correlati: [Trasformare un sito in prompt IA](/blog/turn-website-into-ai-prompt), [Copiare design system di un sito](/blog/copy-website-design-system-ai), [Percorso React e Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Come converto un URL di sito in HTML e CSS puliti con l’IA?",
      "answer": "Incolla un URL pubblica in LinkToPrompt, genera un prompt Rebuild e/o Design più screenshot full-page opzionale, antepone uno stack HTML + CSS statico (landmark semantici, proprietà personalizzate CSS, Grid/Flexbox responsive), poi incolla in ChatGPT, Claude, Cursor o un altro agente di codice e itera con checklist sulle etichette."
    },
    {
      "question": "Cos’è un prompt da URL a HTML e CSS?",
      "answer": "È un brief congelato e modificabile derivato dall’HTML di una pagina pubblica—struttura, etichette e segnali di design—più screenshot full-page opzionale, scritto perché un’IA possa ricostruire la schermata come HTML semantico e CSS semplice invece di indovinare da un link nudo."
    },
    {
      "question": "Devo usare Ricostruire o Copia il design per HTML/CSS?",
      "answer": "Usa Ricostruire per ordine sezioni, landmark e CTA. Usa Copia il design per colori, ruoli tipografici, spaziatura e token correlati da mappare su proprietà personalizzate CSS. Molti team uniscono entrambi in un unico file di riferimento."
    },
    {
      "question": "Quando usare HTML/CSS semplice invece di React e Tailwind?",
      "answer": "HTML/CSS semplice per prototipi statici, esempi didattici o handoff senza framework. React + Tailwind per componenti, routing o flussi builder che si aspettano JSX. La stessa esportazione LinkToPrompt può alimentare entrambi i percorsi con intestazione di stack diversa."
    },
    {
      "question": "Serve lo screenshot full-page per generare HTML e CSS?",
      "answer": "No. Il prompt testuale viene generato solo dall’HTML pubblico. Lo screenshot opzionale aiuta con spaziatura e peso visivo. Se la cattura fallisce, continua col prompt testuale."
    },
    {
      "question": "Funzionerà su una SPA molto ricca di JavaScript?",
      "answer": "LinkToPrompt legge HTML pubblico e non esegue pienamente il JavaScript della pagina, quindi le SPA possono estrarre poco. Preferisci un URL pubblica più statica o aggiungi regioni mancanti manualmente prima di usare il prompt."
    },
    {
      "question": "Posso pubblicare la pagina ricostruita con il branding del sito di riferimento?",
      "answer": "No. Usa il flusso per struttura e gerarchia nel tuo progetto o per imparare. Sostituisci loghi, marchi e asset di brand distintivi salvo permesso."
    },
    {
      "question": "LinkToPrompt memorizza la mia URL o il prompt HTML/CSS generato?",
      "answer": "No. LinkToPrompt è progettato per non memorizzare URL, prompt o screenshot lato server. Salva markdown e screenshot nel tuo progetto."
    }
  ]
};

export default translation;