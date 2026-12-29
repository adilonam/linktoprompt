import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Copia colori, font e design token di siti web con l'IA (+ Screenshot)",
  "description": "Trasforma qualsiasi URL pubblico in un prompt AI strutturato per il sistema di design—panoramica, token di colore chiari/scuri, tipografia, spaziatura, elevazione, forme, movimento—più uno screenshot a pagina intera opzionale per Tailwind o variabili CSS.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Risposta breve: copia colori, font e design token di siti web da un URL",
      "paragraphs": [
        "Per **copiare il sistema di design di un sito web con l'IA**, incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/) (o [/#tool](/#tool)) nella modalità **Copia il design**. Ottieni un prompt pronto per l'IA con un **blocco di sistema di design strutturato**—panoramica (personalità del brand, pubblico, stile di design), **token di colore chiari e scuri**, ruoli tipografici, layout/spaziatura, elevazione, forme, movimento, tono di voce e note sui componenti—più uno **screenshot a pagina intera opzionale** per un riferimento visivo. Gli screenshot da soli nascondono i ruoli dei token dietro l'illuminazione e la compressione; il prompt testuale blocca i candidati token modificabili prima che Tailwind o le variabili CSS li implementino.",
        "Se lo screenshot non è disponibile, il **prompt testuale funziona comunque**. L'estrazione legge l'HTML pubblico e i suggerimenti di stile disponibili senza l'esecuzione completa del browser; considera l'output come un **file token di bozza**, non come linee guida autorevoli del brand dal proprietario del sito.",
        "Hai bisogno di markup statico invece di soli token? Vedi [Prompt da URL a HTML e CSS](/blog/url-to-html-css-prompt). Per ricostruzioni strutturali, abbina con [Clona un'app web: copia qualsiasi UI con l'IA](/blog/clone-web-app-ui-with-ai) o [prompt per landing page](/blog/rebuild-landing-page-prompt). Lista di controllo delle specifiche: [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Cosa produce effettivamente la modalità Design di LinkToPrompt",
      "paragraphs": [
        "La modalità Design chiede al modello un singolo prompt pronto per l'incolla che è principalmente una **specifica tecnica del sistema di design** basata sui segnali estratti dal sito (colori CSS, font, intestazioni, layout, testo). Quando l'HTML statico ha CSS limitati, deriva comunque token coerenti e pronti per la produzione da indizi disponibili—colore del tema, umore del brand, suggerimenti tipografici—senza inventare false affermazioni di prodotto, statistiche o testimonianze.",
        "Il blocco strutturato include tipicamente:"
      ],
      "bullets": [
        "Panoramica — personalità del brand, pubblico di riferimento, stile di design",
        "Colori — brevi note sulla palette più tabelle di token chiari e scuri (primario, superfici, su-superficie, contorno, inverso e ruoli correlati)",
        "Tipografia — note sull'abbinamento dei font più ruoli come display, headline, title, body, label e dimensioni mono con famiglia, dimensione, peso, altezza della linea e spaziatura delle lettere",
        "Layout e spaziatura — note su container/griglia più una scala di spaziatura (margini interni, padding delle card, sezione, margine della pagina)",
        "Elevazione e profondità — linguaggio di ombre/elevazione per superfici, card e overlay",
        "Forme — passi del raggio (da sm a full)",
        "Movimento — token di micro-interazione (durata, ritardo, easing)",
        "Tono di voce e strategia dei contenuti — tono, maiuscole, pattern delle etichette di azione",
        "Componenti — nav, hero, buttons, inputs, cards, forms, footer e simili con note di stile concrete"
      ]
    },
    {
      "heading": "Dal blocco del sistema di design a una tabella di token",
      "paragraphs": [
        "Apri il markdown della modalità Design e mappa i valori in **nomi semantici** di tua proprietà: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Preferisci i nomi dei ruoli rispetto al solo esadecimale grezzo.",
        "Usa il yaml della tipografia come punto di partenza per una **scala tipografica**. Se una dimensione è incerta, annota “inferire solo dalla gerarchia h1/h2; non inventare una scala modulare completa.”",
        "Chiedi al modello di **implementare prima i token, poi i componenti**—evita margini una tantum su ogni sezione. Per ricostruzioni strutturali che devono corrispondere al layout, continua con [Clona un'interfaccia utente di un'app web con l'IA](/blog/clone-web-app-ui-with-ai) o [prompt per la ricostruzione di landing page](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "Prompting Tailwind, variabili CSS o HTML/CSS semplice",
      "paragraphs": [
        "Chiedi all'agente di produrre estensioni `tailwind.config` / `@theme` **o** una tabella `:root` in `globals.css` **derivata dal blocco Design**. Richiedi che le utility e le regole dei componenti facciano riferimento a variabili, non a letterali esadecimali sparsi.",
        "Stai costruendo una pagina statica? Punta lo stesso export Design a [Prompt da URL a HTML e CSS](/blog/url-to-html-css-prompt) e richiedi proprietà personalizzate CSS per ogni colore e ruolo di tipo.",
        "Includi **note sul contrasto**: “il colore primario su bianco deve soddisfare WCAG AA per il testo del corpo; in caso contrario, scurire il primario nei token.” I modelli raramente controllano il contrasto da soli, a meno che non venga richiesto.",
        "Quando si parte da qualsiasi URL, [Trasforma un sito web in un prompt AI](/blog/turn-website-into-ai-prompt) spiega la selezione della modalità. Trasferimenti per costruttori: [sito web a Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Superfici chiare/scure, stati e componenti",
      "paragraphs": [
        "La sezione colori di LinkToPrompt include comunemente tabelle di ruoli **sia chiare che scure**. Se hai bisogno solo della versione chiara per v1, dillo esplicitamente; altrimenti chiedi all'agente di collegare `prefers-color-scheme` o un tema scuro basato su classi dai token scuri.",
        "La percezione del brand risiede negli **stati di interazione**. Estendi il prompt con stili per hover, focus ring, opacità disabilitata e errori usando token semantici (`color-danger`, `ring-danger`) piuttosto che rossi hard-coded.",
        "Separa i **pattern** dalla **skin del brand**: richiedi nomi di componenti neutri (`MarketingHero`, `PricingTable`) e i tuoi colori del brand, a meno che tu non abbia i diritti per clonare il brand di riferimento. Documenta ciò che intenzionalmente non hai copiato."
      ]
    },
    {
      "heading": "Abbina il prompt di design allo screenshot",
      "paragraphs": [
        "Scarica lo screenshot a pagina intera opzionale quando appare e allegalo accanto al markdown del Design. Il testo blocca i ruoli dei token; l'immagine blocca il peso visivo (arioso vs denso, vetro vs piatto). Se l'acquisizione fallisce, continua con il solo prompt testuale.",
        "Abbinamento per la ricostruzione visiva: [Screenshot a prompt per la ricostruzione di siti web](/blog/screenshot-to-prompt-website-rebuild). Note sull'acquisizione gratuita: [Screenshot a pagina intera di un sito web](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Manutenzione e deriva",
      "paragraphs": [
        "I siti web cambiano spesso il CSS. Registra l'URL e la data nell'intestazione del tuo file token. Rigenera l'output della modalità Design quando il riferimento si aggiorna e confronta le modifiche esadecimali e dei font.",
        "Mantieni i prompt modulari: `tokens.md`, `components.md`, `pages.md`. Aggiungi passaggi di verifica da [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools). Consegna i token a [Cursor](/blog/clone-website-with-cursor) o [GitHub Copilot](/blog/clone-website-with-github-copilot) allo stesso modo in cui faresti un brief di ricostruzione.",
        "Apri [LinkToPrompt](https://www.linktoprompt.com/) o [/#tool](/#tool) per generare subito un prompt per il sistema di design."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quali dettagli del sistema di design genera LinkToPrompt?",
      "answer": "La modalità Design produce una specifica strutturata che include comunemente una panoramica (personalità del brand, pubblico, stile di design), token di colore chiari e scuri, ruoli tipografici, layout e spaziatura, elevazione, forme, movimento, tono di voce/strategia dei contenuti e note di stile dei componenti—basate sui segnali HTML pubblici estratti."
    },
    {
      "question": "Come copio colori e font di un sito web con l'IA?",
      "answer": "Incolla un URL pubblico in LinkToPrompt nella modalità Copia il design, modifica il blocco del sistema di design con i tuoi nomi di token, allega opzionalmente lo screenshot a pagina intera, quindi chiedi a Tailwind, variabili CSS o strumenti HTML/CSS semplici di implementare i token prima dei componenti."
    },
    {
      "question": "La modalità Design vede il CSS calcolato dai temi JavaScript?",
      "answer": "No. Funziona dall'HTML iniziale e dagli stili disponibili senza l'esecuzione completa del browser. Temi complessi potrebbero richiedere l'aggiunta manuale di note da DevTools al prompt."
    },
    {
      "question": "LinkToPrompt fornisce sia un prompt di design che uno screenshot?",
      "answer": "Sì. La modalità Design produce un prompt testuale pronto per l'IA dall'HTML pubblico, e uno screenshot a pagina intera opzionale appare accanto ad esso quando l'acquisizione ha successo. Se lo screenshot fallisce, il prompt testuale funziona comunque."
    },
    {
      "question": "Posso usare il prompt di design per HTML e CSS semplici?",
      "answer": "Sì. Mappa il blocco Design a proprietà personalizzate CSS e HTML semantico. Consulta la guida al prompt da URL a HTML e CSS per un'intestazione di stack statico che si abbina allo stesso export."
    },
    {
      "question": "I colori estratti corrisponderanno esattamente alla produzione?",
      "answer": "Non sempre. Anti-aliasing, sovrapposizioni di immagini e fogli di stile mancanti causano deviazioni. Usa l'estrazione come punto di partenza e verifica sui tuoi sfondi di destinazione."
    },
    {
      "question": "Dovrei combinare le modalità Design e Rebuild?",
      "answer": "Per una riproduzione completa della pagina, sì. Design gestisce l'aspetto e i token; Rebuild gestisce la struttura delle sezioni e le CTA."
    },
    {
      "question": "LinkToPrompt salva i miei prompt di design?",
      "answer": "È progettato per non archiviare URL o risultati generati lato server. Salva i token nel tuo repository o strumento di design."
    }
  ]
};

export default translation;
