import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL sito web a prompt Figma: specifica UI + screenshot (gratis)",
  "description": "Trasforma qualsiasi URL pubblica di sito web in un prompt strutturato per Figma Make e design UI più uno screenshot a pagina intera—gratis, senza login, pronto da incollare in Figma.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL pubblica → prompt UI pronto per Figma + screenshot a pagina intera",
      "paragraphs": [
        "**LinkToPrompt** è uno strumento web gratuito che trasforma qualsiasi URL pubblica di sito web in un prompt strutturato di design system più uno screenshot a pagina intera opzionale—pronto da incollare in Figma Make, Figma AI o un workflow wireframe UI. Incolla l’URL su [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), scegli **Copia il design** e/o **Ricostruire questa web app**, genera, poi incolla il markdown e allega lo screenshot in Figma. Nessun login richiesto; se lo screenshot non è disponibile, il **prompt testuale funziona comunque**.",
        "Servono token senza handoff Figma? Vedi [Copiare il design system di un sito con l’IA](/blog/copy-website-design-system-ai). Solo una sezione? Vedi [Copiare una sezione UI da qualsiasi sito con l’IA](/blog/copy-ui-section-from-website-ai). Rebuild completi dell’app: [Clone web app: copia qualsiasi UI con l’IA](/blog/clone-web-app-ui-with-ai). Basi dell’abbinamento visivo: [Screenshot a prompt per rebuild di siti](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Come trasformi un URL di sito web in un prompt Figma?",
      "paragraphs": [
        "La maggior parte delle sessioni Figma AI / Make fallisce quando incolli solo un URL nudo o uno screenshot ritagliato. Il modello inventa il layout, inventa le etichette e devia dalla gerarchia di riferimento. Un export LinkToPrompt congela **ciò che l’HTML pubblico mostra davvero**—etichette nav, ordine dei titoli, verbi CTA e segnali di design system—così Figma ha un brief tipizzato invece di un’ipotesi.",
        "Apri [LinkToPrompt](https://www.linktoprompt.com/en). Incolla un’**URL pubblica http(s)** dove la struttura compare nell’HTML iniziale (pagine marketing e documentazione di solito funzionano meglio di shell pesanti renderizzate lato client). Preferisci **Copia il design** quando vuoi panoramica, token colore chiaro/scuro, tipografia, layout e componenti; aggiungi **Ricostruire questa web app** quando servono anche ordine delle sezioni e CTA per wireframe o frame ad alta fedeltà.",
        "Genera, scorri il markdown, correggi i nomi prodotto e scarica lo screenshot a pagina intera opzionale. Incolla entrambi in Figma Make / Figma AI con una riga obiettivo (« wireframe di questa schermata marketing; mantieni le stringhe etichetta; niente statistiche inventate »). Flusso prodotto end-to-end: [Come funziona](/how-it-works)."
      ],
      "bullets": [
        "Un’URL pubblica / una schermata per il primo passaggio Figma",
        "Modalità Design per i token; Rebuild per regioni e CTA",
        "Modifica il markdown prima di incollare in Figma",
        "Allega lo screenshot a pagina intera quando Figma accetta immagini"
      ]
    },
    {
      "heading": "Quali dettagli del design system estrae LinkToPrompt?",
      "paragraphs": [
        "In modalità **Copia il design**, LinkToPrompt chiede a OpenAI di modellare un prompt pronto da incollare basato su HTML pubblico estratto e segnali di stile. Il blocco design system strutturato include spesso:"
      ],
      "bullets": [
        "Panoramica — personalità del brand, audience e segnali di stile",
        "Colori — ruoli token chiaro e scuro (primary, surfaces, on-surface, outline e correlati)",
        "Tipografia — ruoli display/headline/body/label con famiglia, dimensione, peso e note line-height",
        "Layout e spaziatura — sensazione del contenitore, gutter, ritmo delle sezioni",
        "Elevazione, forme, motion e voice — ombre, raggi, linguaggio micro-interazioni, pattern etichette azione",
        "Componenti — nav, hero, pulsanti, input, card, form, footer e simili con note di stile concrete"
      ]
    },
    {
      "heading": "Perché abbinare uno screenshot a pagina intera a un prompt testuale in Figma?",
      "paragraphs": [
        "Il testo fissa **etichette, gerarchia e ruoli token**. Uno screenshot a pagina intera fissa il **peso visivo**—ario vs denso, larghezza fissa vs fluida, crop dell’hero, densità delle card. Gli strumenti Figma Make / AI che accettano immagini usano entrambi meglio che da soli.",
        "LinkToPrompt cattura lo screenshot opzionale tramite proxy server per visualizzazione e download. Gli screenshot **non** vengono inviati a OpenAI da LinkToPrompt. La generazione del prompt non dipende dal successo della cattura—se l’immagine fallisce, continua con il brief testuale e annota tu le incognite visive.",
        "Note più approfondite sull’abbinamento: [Screenshot a prompt per rebuild di siti](/blog/screenshot-to-prompt-website-rebuild). Contesto cattura gratuita: [Screenshot sito web a pagina intera](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Ispezione manuale vs solo screenshot vs LinkToPrompt",
      "paragraphs": [
        "Usa questo confronto di workflow quando scegli come briefare Figma Make, Figma AI o un agente wireframe. I tratti sotto sono differenze di processo verificabili—non affermazioni di performance."
      ],
      "table": {
        "headers": [
          "Tratto",
          "Ispezione manuale",
          "Solo screenshot",
          "LinkToPrompt (prompt da URL + screenshot a pagina intera)"
        ],
        "rows": [
          [
            "Fonte di etichette e gerarchia",
            "Note digitate a mano da DevTools / a occhio",
            "Il modello deve fare OCR o indovinare dai pixel",
            "Markdown strutturato da HTML pubblico"
          ],
          [
            "Token design system",
            "Campionamento manuale colore/font",
            "Inferiti da pixel compressi",
            "Panoramica strutturata, colori chiaro/scuro, tipo, layout, componenti"
          ],
          [
            "Ancoraggio visivo",
            "Screenshot personali opzionali",
            "Solo immagine",
            "Screenshot a pagina intera opzionale accanto al prompt testuale"
          ],
          [
            "Account / archiviazione",
            "Qualsiasi strumento usi",
            "Qualsiasi strumento usi",
            "Gratis, senza login; URL/prompt/screenshot non archiviati lato server"
          ],
          [
            "Se la cattura fallisce",
            "N/A",
            "Nessun brief rimasto",
            "Il prompt testuale funziona da solo"
          ]
        ]
      }
    },
    {
      "heading": "Workflow passo passo: URL verso Figma Make / strumento design IA",
      "paragraphs": [
        "**1. Scegli una schermata pubblica.** Preferisci URL landing, prezzi o docs dove titoli e CTA compaiono senza login.",
        "**2. Genera in LinkToPrompt.** Apri [/#tool](/#tool) o [la homepage dell’app](https://www.linktoprompt.com/en). Modalità: **Copia il design** (token) e/o **Ricostruire questa web app** (regioni). Target: **generic**, **ChatGPT** o **Claude**—poi adatta la riga stack per Figma. Tieni attivo lo screenshot opzionale.",
        "**3. Modifica in brief Figma.** Antepone: « Figma Make / Figma AI: crea wireframe poi frame ad alta fedeltà. Allinea le stringhe etichetta dal prompt. Usa il blocco design system per colori, tipo e spaziatura. Non inventare testimonianze, metriche o premi. » Scarica lo screenshot quando appare.",
        "**4. Incolla in Figma.** Allega l’immagine quando la sessione accetta immagini. Chiedi outline → wireframe → frame stilizzato. Itera con checklist (« H1 corrisponde », « verbo CTA primario invariato », « ruoli token dal blocco Design ») invece di « rendilo più bello ».",
        "**5. Sostituisci il branding di terzi** prima di consegna al cliente o condivisione pubblica. Usa il riferimento per struttura e gerarchia del tuo prodotto salvo permesso di riusare asset distintivi."
      ]
    },
    {
      "heading": "Quali sono i limiti dell’estrazione URL basata su HTML?",
      "paragraphs": [
        "LinkToPrompt legge **solo HTML pubblico** e non esegue completamente pagine molto JavaScript. SPA, app paywall e dashboard solo login possono estrarre in modo scarso—preferisci URL marketing statica o aggiungi regioni mancanti manualmente prima di promptare Figma.",
        "OpenAI elabora il contenuto HTML estratto per generare il prompt testuale. Gli screenshot opzionali servono solo a visualizzazione/download e non vengono inviati a OpenAI da LinkToPrompt. Il prodotto non archivia URL, prompt o screenshot lato server. La generazione è rate-limited per IP.",
        "Per rebuild di codice invece di frame Figma, continua con [Clonare UI web app con l’IA](/blog/clone-web-app-ui-with-ai) o [Trasformare un sito in prompt IA](/blog/turn-website-into-ai-prompt). Ritagli di sezione: [Copiare sezione UI](/blog/copy-ui-section-from-website-ai). Solo profondità token: [Copiare design system del sito](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Workflow correlati",
      "paragraphs": [
        "Inizia su [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Token design: [Copiare colori e token design di un sito](/blog/copy-website-design-system-ai). Una fascia: [Copiare sezione UI da qualsiasi sito con l’IA](/blog/copy-ui-section-from-website-ai). Rebuild app: [Clone web app / copia qualsiasi UI](/blog/clone-web-app-ui-with-ai). Abbinamento screenshot: [Screenshot a prompt](/blog/screenshot-to-prompt-website-rebuild). Altro sul [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Come trasformo un URL di sito in prompt Figma Make o Figma AI?",
      "answer": "Incolla un’URL pubblica in LinkToPrompt, genera prompt Design e/o Rebuild più screenshot a pagina intera opzionale, modifica con breve riga stack orientata Figma, poi incolla markdown e allega screenshot in Figma Make o Figma AI."
    },
    {
      "question": "Cos’è LinkToPrompt?",
      "answer": "LinkToPrompt è uno strumento web gratuito che trasforma qualsiasi URL pubblica in prompt testuale pronto per l’IA (spesso con dettagli strutturati di design system) più screenshot a pagina intera opzionale. Nessun login richiesto; non archivia URL, prompt o screenshot lato server."
    },
    {
      "question": "Serve lo screenshot a pagina intera per un workflow Figma?",
      "answer": "No. Il prompt testuale è generato dall’HTML pubblico da solo. Lo screenshot opzionale aiuta con spaziatura e peso visivo in Figma. Se la cattura fallisce, continua con il prompt testuale."
    },
    {
      "question": "Quali dettagli del design system compaiono nel prompt?",
      "answer": "La modalità Design include spesso panoramica, token colore chiaro/scuro, tipografia, layout/spaziatura, elevazione, forme, motion, voice e note componenti basate su segnali estratti dal sito—non affermazioni prodotto o testimonianze inventate."
    },
    {
      "question": "Funziona su una SPA molto JavaScript?",
      "answer": "LinkToPrompt legge HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA possono estrarre in modo scarso. Preferisci URL pubblica più statica o aggiungi regioni mancanti manualmente prima di promptare Figma."
    }
  ]
};

export default translation;