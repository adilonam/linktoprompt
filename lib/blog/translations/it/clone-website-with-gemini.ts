import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clonare un sito web con Gemini / AI Studio (+ Screenshot)",
  "description": "Incolla qualsiasi URL pubblico per un prompt di ricostruzione per Gemini e Google AI Studio più uno screenshot opzionale a pagina intera—gratuito, senza login. Il testo funziona anche se l'acquisizione fallisce.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL pubblico → prompt Gemini / AI Studio + screenshot opzionale",
      "paragraphs": [
        "**Risposta breve:** Incolla qualsiasi URL di un sito web pubblico in [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), copia il prompt testuale pronto per l'AI e lo screenshot opzionale a pagina intera, quindi ricostruisci una schermata nell'app **Gemini**, in **Google AI Studio** o nella **Gemini CLI**. Gratuito, senza login. Un semplice messaggio “clona questo sito” lascia il modello a indovinare; un brief fisso mantiene etichette e layout ancorati. Se lo screenshot fallisce, il **prompt testuale funziona comunque**.",
        "**LinkToPrompt** è uno strumento web gratuito che trasforma un URL pubblico in un prompt testuale pronto per l'AI da HTML pubblico estratto (tramite OpenAI), con uno screenshot opzionale a pagina intera per la visualizzazione/download. Non memorizza URL, prompt o screenshot lato server e non esegue completamente le SPA pesanti in JavaScript. Gli screenshot **non** vengono inviati a OpenAI da LinkToPrompt.",
        "Preferisci un agente IDE? Vedi [Clonare un sito web con Cursor](/blog/clone-website-with-cursor). Hai bisogno di un'intestazione dello stack Next.js App Router? Vedi [URL del sito web al prompt di Next.js App Router](/blog/url-to-nextjs-prompt). Prima l'analisi della chat: [Sito web a ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Scheletro riutilizzabile: [Modello di prompt per la clonazione di app web](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Copyright e marchi: ricostruire pattern, non asset di marca",
      "paragraphs": [
        "Usa un sito di riferimento per **apprendere il layout e l'architettura dell'informazione**—ordine delle sezioni, gerarchia, pattern di interazione—per il tuo prodotto. Non distribuire loghi, marchi, illustrazioni proprietarie o affermazioni di marketing testuali di altre aziende come se fossero tue.",
        "In pratica: sostituisci i nomi dei marchi e le CTA dei prodotti con il tuo testo; tieni gli asset di terze parti fuori dalla produzione; usa dati fittizi invece di estrarre contenuti privati o autenticati. LinkToPrompt legge solo **HTML pubblico** e non concede diritti di riutilizzo del sito di riferimento.",
        "Se ti stai esercitando, ricostruisci una schermata alla volta e documenta ciò che hai cambiato. Questa abitudine impedisce anche a Gemini di entrare in modalità “clone pixel-perfect” quando avevi solo bisogno di una composizione iniziale."
      ],
      "bullets": [
        "Ricostruisci layout e IA per il tuo progetto o per imparare",
        "Sostituisci il tuo branding, testo e immagini prima della distribuzione",
        "Salta le pagine a pagamento, solo con login o non pubbliche",
        "Un URL pubblico per ogni primo passaggio di Gemini"
      ]
    },
    {
      "heading": "Passo dopo passo: incolla URL → prompt (+ screenshot) → Gemini",
      "paragraphs": [
        "**1. Scegli una schermata pubblica.** Scegli una pagina di marketing, una pagina di documentazione o un semplice URL di destinazione dove intestazioni e CTA appaiono nell'HTML iniziale. Le shell pesanti renderizzate lato client potrebbero estrarre poco perché LinkToPrompt non esegue completamente il JavaScript della pagina.",
        "**2. Genera in LinkToPrompt.** Apri [/#tool](/#tool). Modalità: **Ricostruisci questa app web** per regioni e CTA, o **Copia il design** per colori e tipo. Target: **Generico**, **ChatGPT** o **Claude** (tutti producono brief pronti da incollare che Gemini può seguire). Mantieni lo screenshot opzionale abilitato se prevedi di allegare un'immagine.",
        "**3. Modifica il markdown.** Correggi i nomi dei prodotti, taglia le righe rumorose del piè di pagina/legali, aggiungi vincoli dello stack (“Next.js App Router, TypeScript, Tailwind”) ed elenca i **non-obiettivi** (nessuna autenticazione, solo dati fittizi). Salva il file in un luogo duraturo—note, Drive o il tuo repository.",
        "**4. Salva lo screenshot quando appare.** Scarica l'immagine a pagina intera. Se l'acquisizione fallisce, continua con il prompt testuale e annota tu stesso le incognite visive—la generazione del prompt non dipende dallo screenshot.",
        "**5. Brief Gemini.** Nell'app Gemini, in Google AI Studio o nella Gemini CLI, incolla il markdown pulito. Allega lo screenshot quando l'interfaccia accetta immagini. Chiedi un breve piano che mappi le regioni a file o componenti, quindi implementa. Prima la struttura, poi la rifinitura."
      ],
      "bullets": [
        "Il markdown modificato è meglio di un'incollatura di chat usa e getta che non puoi riutilizzare",
        "I non-obiettivi espliciti fermano i backend a sorpresa",
        "Controlli di accettazione legati alle stringhe nel prompt",
        "Screenshot opzionale; il testo è il risultato principale"
      ]
    },
    {
      "heading": "App Gemini, Google AI Studio e Gemini CLI",
      "paragraphs": [
        "**App Gemini** — Incolla la sezione di ricostruzione di LinkToPrompt, quindi allega lo screenshot a pagina intera se la tua chat supporta le immagini. Inizia con le istruzioni: tratta il markdown come normativo per etichette e ordine delle sezioni; usa l'immagine per spaziatura e peso visivo; proibisci di inventare testimonianze, metriche o prezzi non presenti nel testo.",
        "**Google AI Studio** — Utile quando desideri un prompt strutturato più lungo, istruzioni in stile sistema o per iterare sullo stesso brief in più turni. Incolla lo stesso markdown pulito sotto un'intestazione chiara “Specifiche di riferimento”. Mantieni una schermata per conversazione quando possibile in modo che il modello non unisca pagine non correlate.",
        "**Gemini CLI** — Quando lavori da un terminale su un progetto locale, incolla o invia il markdown nel flusso di lavoro CLI supportato dalla tua configurazione e punta ai percorsi del repository che desideri creare o aggiornare. I flag esatti e il comportamento multimodale dipendono dalla versione della CLI—affidati alla documentazione attuale di Google piuttosto che presumere che l'allegato immagine funzioni allo stesso modo dell'interfaccia web.",
        "Su tutte le interfacce, mantieni le affermazioni generiche: Gemini può redigere codice UI, suggerire confini dei componenti e raffinare il testo quando gli viene fornito un brief ben fondato. Non inventare nomi di modelli, dimensioni della finestra di contesto o funzionalità solo pianificate."
      ]
    },
    {
      "heading": "Brief copia-incolla che Gemini può seguire",
      "paragraphs": [
        "Incolla questo blocco dopo l'esportazione pulita di LinkToPrompt (o unisci l'esportazione sotto “Specifiche di riferimento”). Regola lo stack e i percorsi per adattarli al tuo progetto.",
        "**Obiettivo** — Ricostruire la singola schermata di riferimento come demo statica con dati fittizi per il mio prodotto. Corrispondere all'ordine delle sezioni e alle etichette CTA primarie dalle specifiche di riferimento. Non inventare prezzi, testimonianze, valutazioni, metriche o premi.",
        "**Specifiche di riferimento** — Incolla qui il markdown di LinkToPrompt Rebuild (e l'opzionale Design token). Trattalo come normativo per etichette e gerarchia.",
        "**Riferimento visivo** — Se è allegato uno screenshot a pagina intera, usalo solo per spaziatura, allineamento e peso visivo. Preferisci le stringhe di testo dal markdown quando sono in disaccordo con le ipotesi OCR.",
        "**Stack** — Nomina framework, linguaggio e stile. Esempio: Next.js App Router, TypeScript, Tailwind CSS. Per i confini dei file di App Router, vedi [URL del sito web al prompt di Next.js App Router](/blog/url-to-nextjs-prompt).",
        "**Non-obiettivi** — Nessuna autenticazione, nessuna API live, nessun pagamento, nessuna copia di loghi di terze parti o marchi registrati nell'interfaccia utente.",
        "**Processo** — (1) Delineare i componenti, (2) implementare struttura e testo, (3) allineare la spaziatura allo screenshot se presente, (4) fermarsi e riassumere le discrepanze rispetto all'elenco di accettazione.",
        "**Lista di controllo di accettazione** — Le etichette di navigazione principali corrispondono alle specifiche; H1 dell'hero e CTA principale corrispondono alle specifiche; il conteggio e l'ordine delle sezioni corrispondono; nessuna statistica o testimonianza inventata; solo il proprio branding.",
        "Per uno scheletro più lungo da compilare, usa [Prompt per la clonazione di app web: un modello copia-incolla](/blog/web-app-clone-prompt-template). Per le condizioni di arresto, vedi [Ingegneria dei prompt per gli strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Consigli per un buon ciclo di iterazione",
      "paragraphs": [
        "Separa i passaggi di **struttura** dai passaggi **visivi**. Prima abbina intestazioni, CTA e conteggi delle schede al markdown; quindi regola spaziatura e colore rispetto allo screenshot. Mescolare entrambi in ogni messaggio invita a riscrivere layout funzionanti.",
        "Mantieni un'unica fonte di verità: il file LinkToPrompt modificato. Quando Gemini si discosta, incolla solo la sezione non corrispondente e cita i criteri di accettazione—“L'etichetta CTA principale corrisponde al prompt,” “La barra laterale ha cinque elementi elencati nella sezione di ricostruzione.”",
        "Le condizioni di arresto contano. Definisci il completamento prima di iniziare: le etichette di navigazione corrispondono, l'H1 dell'hero corrisponde, l'ordine delle sezioni corrisponde, nessuna statistica inventata. Espandi quella lista di controllo con [Ingegneria dei prompt per gli strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools).",
        "Limiti onesti del prodotto: LinkToPrompt legge solo HTML pubblico; non esegue completamente pagine pesanti in JavaScript; non memorizza URL, prompt o screenshot lato server; OpenAI elabora il contenuto estratto per il prompt testuale; gli screenshot non vengono inviati a OpenAI da LinkToPrompt."
      ],
      "bullets": [
        "Una schermata per generazione quando possibile",
        "Pianifica → implementa → differenze della lista di controllo",
        "Prima la struttura, poi la rifinitura",
        "Verifica i fatti dal prompt prima di distribuire il testo"
      ]
    },
    {
      "heading": "Flussi di lavoro correlati",
      "paragraphs": [
        "Preferisci un agente IDE invece della chat? Vedi [Clonare un sito web con Cursor](/blog/clone-website-with-cursor) o [Come clonare un sito web con GitHub Copilot](/blog/clone-website-with-github-copilot). Preferisci Claude Code o Windsurf? Vedi [Clonare un sito web con Claude Code](/blog/clone-website-with-claude-code).",
        "Hai come obiettivo i confini dei file di Next.js App Router? Vedi [URL del sito web al prompt di Next.js App Router](/blog/url-to-nextjs-prompt). Hai bisogno di un'analisi della chat prima della ricostruzione? Vedi [Sito web a prompt per ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude). Stai costruendo in Lovable, Bolt o v0? Vedi [Trasforma qualsiasi sito web in un prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Ricominci in qualsiasi momento dallo [strumento della homepage](/#tool) o sfoglia il [Blog](/blog) per altre guide da sito web a prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "Gemini può semplicemente aprire l'URL live invece?",
      "answer": "Puoi incollare un URL nella chat quando le funzionalità di navigazione o recupero sono disponibili, ma i risultati variano a seconda del prodotto e della politica. LinkToPrompt trasforma un URL pubblico in un brief markdown modificato (e screenshot opzionale) che puoi riutilizzare in modo coerente nelle sessioni dell'app Gemini, AI Studio o CLI."
    },
    {
      "question": "Lo screenshot deve avere successo?",
      "answer": "No. LinkToPrompt genera il prompt testuale anche quando lo screenshot non è disponibile. Allega l'immagine quando ce l'hai; altrimenti procedi con il testo e annota tu stesso le lacune visive."
    },
    {
      "question": "Quale modalità di LinkToPrompt dovrei usare per Gemini?",
      "answer": "Usa Rebuild per struttura e CTA; Design per token e gerarchia visiva; Context quando hai bisogno solo del testo della pagina per l'analisi. Molti flussi di lavoro eseguono Rebuild e Design, quindi uniscono le sezioni prima di incollarle in Gemini."
    },
    {
      "question": "Google AI Studio è diverso dall'app Gemini per questo flusso di lavoro?",
      "answer": "Entrambi possono accettare un brief LinkToPrompt incollato. AI Studio è spesso usato per prompt strutturati più lunghi e iterazione; l'app Gemini è comoda per chat multimodali veloci quando l'allegato immagine è disponibile. Il brief e la lista di controllo di accettazione rimangono gli stessi."
    },
    {
      "question": "Questo è lo stesso che copiare il branding di un altro sito?",
      "answer": "No. Usa il flusso di lavoro per ricostruire layout e struttura per il tuo progetto o per imparare. Sostituisci loghi, marchi e asset di marca distintivi a meno che tu non abbia il permesso."
    },
    {
      "question": "Funzionerà su una SPA pesante in JavaScript?",
      "answer": "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre poco. Preferisci un URL di marketing o di documentazione statico, o aggiungi manualmente le regioni mancanti prima di fare il brief a Gemini."
    }
  ]
};

export default translation;
