import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clona un sito con Bolt.new (+ screenshot)",
  "description": "Clona un sito con Bolt.new: incolla un URL pubblico in LinkToPrompt per un prompt Markdown pronto per Bolt + screenshot a pagina intera opzionale, poi ricostruisci in bolt.new.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Risposta breve: URL → prompt Bolt.new (+ screenshot)",
      "paragraphs": [
        "Per **clonare un sito web con Bolt.new**, incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento della homepage](/#tool)), scegli la modalità **Ricostruisci questa web app** o **Copia il design**, imposta lo strumento di destinazione su **Bolt**, poi copia il prompt Markdown pronto per l’IA. Incolla quel brief in Bolt.new e, opzionalmente, allega lo screenshot a pagina intera di LinkToPrompt nello stesso turno di chat per fedeltà al layout. Itera sezione per sezione (header/nav, hero, funzionalità, prezzi o griglia negozio, footer), poi affina con risposte in stile checklist—non richieste vaghe del tipo « avvicinalo di più ».",
        "Un messaggio nudo « clona questo sito in Bolt » lascia il modello a indovinare etichette e gerarchia. Un brief congelato **website to prompt** / **bolt.new website clone prompt** blocca ciò che l’HTML pubblico mostra davvero. LinkToPrompt **non** invia screenshot a OpenAI; se l’acquisizione fallisce, **il prompt testuale funziona ancora**.",
        "Questa guida è **specifica per Bolt.new**. Per un confronto affiancato dei builder (Bolt, Lovable e v0), vedi [Trasforma qualsiasi sito in un prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Per shell di negozio, vedi [Ricostruire un negozio online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Guide correlate: [Clonare un sito con Lovable](/blog/clone-website-with-lovable) e [Clonare un sito con v0](/blog/clone-website-with-v0). Basi di estrazione: [Trasforma un sito in un prompt IA](/blog/turn-website-into-ai-prompt). Sfoglia il [Blog](/blog). Guida sibling Bolt: [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Perché un workflow dedicato Bolt.new batte un vago « clona questo URL »",
      "paragraphs": [
        "Bolt.new è forte nel creare shell complete di app e landing da un brief a forma di prodotto. Non esegue in modo affidabile il crawl di un concorrente live a metà chat. Consegnargli un export LinkToPrompt—struttura, stringhe CTA e immagine a pagina intera opzionale—trasforma « fai qualcosa del genere » in un brief di ricostruzione fondato.",
        "LinkToPrompt recupera **HTML pubblico**, costruisce il prompt testuale con OpenAI e può mostrare uno screenshot a pagina intera dalla sua API screenshot. Non esegue completamente SPA pesanti in JavaScript; non memorizza URL, prompt o screenshot lato server. Preferisci URL di marketing, documentazione, landing o negozio pubblico dove titoli e CTA compaiono nell’HTML iniziale.",
        "Rispetta copyright e marchi: ricostruisci layout e architettura informativa per il tuo prodotto o per imparare. Sostituisci loghi, asset di brand distintivi e affermazioni di marketing letterali salvo permesso."
      ],
      "bullets": [
        "Un URL pubblico / una schermata per il primo passaggio Bolt",
        "Strumento di destinazione su **Bolt** così il framing corrisponde al builder",
        "Screenshot a pagina intera opzionale allegato nello stesso turno di chat quando disponibile",
        "Branding proprio prima di qualsiasi deploy pubblico"
      ]
    },
    {
      "heading": "Passo dopo passo: incolla URL → prompt Bolt → ricostruisci",
      "paragraphs": [
        "**1. Incolla un URL pubblico in LinkToPrompt.** Apri [/#tool](/#tool). Usa una pagina dove il copy critico è nell’HTML iniziale—non una dashboard solo login.",
        "**2. Scegli modalità e strumento di destinazione `Bolt`.** **Ricostruisci questa web app** per ordine sezioni, regioni e CTA. **Copia il design** quando ti servono soprattutto colori, ruoli tipografici e spaziatura. Strumento di destinazione **Bolt**. Lingua di output se serve.",
        "**3. Copia il Markdown (e lo screenshot).** Modifica nomi prodotto, taglia righe rumorose footer/legale, aggiungi note stack (« React + Tailwind », « solo dati mock », « niente auth »). Scarica lo screenshot a pagina intera quando appare. Se l’acquisizione fallisce, continua solo con testo.",
        "**4. Incolla in Bolt.new.** Metti il Markdown ripulito come primo messaggio nella chat builder di Bolt. Allega opzionalmente lo screenshot LinkToPrompt nello **stesso** turno. Chiedi a Bolt di elencare le sezioni che costruirà prima di scrivere codice, poi conferma.",
        "**5. Itera sezione per sezione.** Ricostruisci header/nav, poi hero, funzionalità, prezzi o griglia prodotti/negozio, poi footer. Rispondi solo con le discrepanze—« L’etichetta CTA principale corrisponde al prompt », « La griglia funzionalità ha tre card, non quattro »—invece di riscrivere tutto il brief.",
        "**6. Mantieni vincoli duraturi nei follow-up.** Ribadisci default di stack, non-obiettivi e « non inventare testimonianze o metriche » quando il thread deriva. Per una seconda schermata dello stesso prodotto, genera un nuovo brief LinkToPrompt per quell’URL invece di chiedere a Bolt di « ricordare » un link concorrente."
      ],
      "bullets": [
        "Markdown editato batte un incolla chat una tantum non riutilizzabile",
        "Screenshot opzionale; il testo è il deliverable principale",
        "Una fascia per iterazione quando il primo passaggio a schermo intero deriva",
        "Controlli di accettazione legati alle stringhe del prompt"
      ]
    },
    {
      "heading": "Checklist pratica del prompt per Bolt.new",
      "paragraphs": [
        "Inizia con un obiettivo di una riga, poi il blocco Rebuild (e opzionale Design) di LinkToPrompt. Esempio: « Ricostruisci questa singola schermata marketing come demo con dati mock. React + Tailwind. Niente auth. Non inventare testimonianze, metriche o premi. »",
        "Modella l’incolla come un **brief di prodotto** che Bolt segue bene: nome schermata, job utente, campi e azioni principali. Antepone stack e non-obiettivi, poi il corpo LinkToPrompt ripulito. Metti i token design in alto se hai anche eseguito Copia il design.",
        "Quando Bolt deriva verso griglie di card generiche, incolla solo la sezione non allineata e cita i criteri di accettazione—« La nav ha cinque voci elencate nella sezione rebuild », « L’H1 corrisponde alla stringa del prompt ». Struttura prima; spaziatura e colore dopo rispetto allo screenshot.",
        "Per pagine negozio o collezione, preferisci la checklist storefront in [Ricostruire un negozio online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Per condizioni di stop e non-obiettivi, vedi [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools). Confrontare i builder? [Sito web in prompt Lovable, Bolt e v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Obiettivo + stack + non-obiettivi sopra l’export LinkToPrompt",
        "Stringhe CTA esatte dal prompt—niente copy marketing inventata",
        "Screenshot per spaziatura/peso; markdown per etichette e ordine",
        "Risposte checklist battono « rendilo più premium »"
      ]
    },
    {
      "heading": "Limiti onesti",
      "paragraphs": [
        "LinkToPrompt legge **solo HTML pubblico**. Pagine protette da auth, paywall e URL localhost fuori scope. Le SPA pesanti in JavaScript possono estrarre poco perché il JS della pagina non viene eseguito del tutto—preferisci un URL marketing, docs o negozio pubblico statico, o aggiungi a mano le regioni mancanti prima di incollare in Bolt.",
        "Lo screenshot opzionale ancora spaziatura e peso visivo; non è mai obbligatorio per generare il prompt, e LinkToPrompt non invia screenshot a OpenAI. Sostituisci sempre loghi di terzi e branding distintivo prima del rilascio.",
        "Confrontare i builder per shell app/negozio complete? [Sito web in prompt Lovable, Bolt e v0](/blog/website-to-lovable-bolt-v0-prompt). Preferisci Base44? Vedi [Clonare un sito con Base44](/blog/clone-website-with-base44). Preferisci Lovable o v0? Vedi [Clonare un sito con Lovable](/blog/clone-website-with-lovable) o [Clonare un sito con v0](/blog/clone-website-with-v0). Ricomincia da [lo strumento della homepage](/#tool) o il [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Come clono un sito con Bolt.new usando un URL?",
      "answer": "Incolla un URL pubblico in LinkToPrompt, scegli Ricostruisci o Copia il design, imposta lo strumento di destinazione su Bolt, copia il prompt Markdown (e lo screenshot a pagina intera opzionale), incolla in Bolt.new, poi itera sezione per sezione con risposte checklist."
    },
    {
      "question": "Cos’è un bolt.new website clone prompt?",
      "answer": "È un brief Markdown pronto per l’IA—struttura, etichette e segnali di layout dall’HTML pubblico—opzionalmente abbinato a uno screenshot a pagina intera. Incolli quel brief congelato in Bolt.new invece di sperare che il modello navighi il sito live a metà chat."
    },
    {
      "question": "Devo usare Ricostruisci o Copia il design per Bolt?",
      "answer": "Ricostruisci per ordine sezioni, regioni e CTA. Copia il design per colori, tipografia e spaziatura. Molti workflow eseguono entrambi e fondono le sezioni prima di incollare in Bolt.new."
    },
    {
      "question": "Devo allegare lo screenshot a pagina intera in Bolt.new?",
      "answer": "No. Il prompt testuale è generato dall’HTML pubblico da solo. Allegare lo screenshot nello stesso turno di chat Bolt aiuta la fedeltà al layout quando l’acquisizione riesce. Se l’immagine non è disponibile, continua con il prompt testuale."
    },
    {
      "question": "Posso usarlo per un Bolt.new / Lovable AI shop builder prompt?",
      "answer": "Sì per una singola pagina pubblica negozio, collezione o prodotto. Strumento di destinazione Bolt, modalità Ricostruisci, solo prodotti mock, niente checkout live. Per una checklist orientata al negozio, vedi la guida negozio online linkata in questo articolo."
    },
    {
      "question": "Funziona su una SPA pesante in JavaScript o pagina protetta da auth?",
      "answer": "LinkToPrompt legge HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA possono estrarre poco. Le pagine protette da auth sono fuori scope. Preferisci un URL marketing, docs o negozio pubblico, o aggiungi a mano le regioni mancanti."
    },
    {
      "question": "È lo stesso della guida di confronto Bolt / Lovable / v0?",
      "answer": "No. Quella guida confronta Bolt, Lovable e v0 per app e negozi. Questo articolo è un workflow Bolt.new dedicato: LinkToPrompt → prompt Bolt (+ screenshot) → iterazione per sezioni."
    }
  ]
};

export default translation;
