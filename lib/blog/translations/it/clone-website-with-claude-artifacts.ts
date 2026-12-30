import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt per clonare un sito web con Claude Artifacts (+ screenshot)",
  "description": "Prompt per clonare un sito web per Claude Artifacts: incolla un URL pubblico in LinkToPrompt per ottenere testo IA più screenshot full-page opzionale.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: cos'è un prompt per clonare un sito web per Claude Artifacts?",
      "paragraphs": [
        "**TL;DR —** Un **prompt per clonare un sito web** (o **prompt per clonare una pagina**) è un brief strutturato che congela l'ordine delle sezioni, i CTA e i segnali di design di una pagina pubblica così che uno strumento IA possa ricostruire **una schermata** per il tuo prodotto. Per **Claude Artifacts**, incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), genera un prompt testuale pronto per l'IA più uno **screenshot full-page opzionale**, modifica stack/non-goal e incollalo in una chat Claude che possa aprire un Artifact. Gratuito, senza login. Se la cattura fallisce, **il prompt testuale funziona comunque**.",
        "Questa guida è il passaggio **URL → Claude Artifacts**. Gli agenti di repo che modificano file in loco sono diversi: [Claude Code](/blog/clone-website-with-claude-code), [Cursor](/blog/clone-website-with-cursor). Scheletro riutilizzabile da compilare (non specifico per Artifacts): [Modello di prompt per clonare web app](/blog/web-app-clone-prompt-template). Incolla per builder v0/Lovable/Bolt: [Sito web verso Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Perché un prompt di clonazione congelato batte «clona questo sito web» in Claude?",
      "paragraphs": [
        "Una richiesta semplice «clona questo sito web» più un URL spesso lascia Claude a indovinare etichette, inventare card o aspettare una navigazione che potrebbe non restituire l'HTML atteso. Un **prompt di clonazione** da LinkToPrompt congela ciò che mostra davvero l'**HTML pubblico**—etichette nav, ordine dei titoli, verbi dei pulsanti—così l'Artifact può aderire alla struttura invece di inventare una landing generica.",
        "LinkToPrompt recupera HTML pubblico (con controlli SSRF), modella un brief pronto per l'IA con OpenAI e può mostrare uno screenshot full-page opzionale accanto al testo. Lo screenshot è **per te**, da allegare in Claude quando la chat accetta immagini; LinkToPrompt **non** invia screenshot a OpenAI. La generazione del prompt non attende il successo della cattura.",
        "Limiti onesti: SPA molto JavaScript possono estrarre poco; URL solo login e localhost sono fuori scope; URL, prompt e screenshot non sono memorizzati lato server. Flusso prodotto: [Come funziona](/how-it-works)."
      ],
      "bullets": [
        "Markdown modificato = fonte di verità per etichette e ordine sezioni",
        "Screenshot full-page opzionale = spaziatura e peso visivo",
        "Una schermata pubblica per il primo passaggio Artifact",
        "Il prompt testuale funziona se lo screenshot fallisce"
      ]
    },
    {
      "heading": "Come generi un prompt per clonare un sito web in LinkToPrompt?",
      "paragraphs": [
        "1. Apri [LinkToPrompt](https://www.linktoprompt.com/en#tool)—nessun account.",
        "2. Incolla un URL http(s) **pubblico** dove la struttura appare nell'HTML iniziale (pagine marketing e documentazione di solito funzionano meglio di shell client pesanti).",
        "3. Scegli **Rebuild this web app** per regioni e CTA; aggiungi **Copy the design** quando servono ruoli colore/tipo/spaziatura. Target **Claude** o **generic**.",
        "4. Tieni lo screenshot opzionale attivo se pensi di allegare un'immagine in Claude.",
        "5. Genera poi modifica: nome prodotto, verbi CTA principali, stack («React single-file + Tailwind per un Artifact» o il tuo stack Artifact preferito) e non-goal («nessuna auth, solo dati mock, niente statistiche o testimonianze inventate»).",
        "6. Copia il markdown pulito. Scarica lo screenshot quando compare."
      ]
    },
    {
      "heading": "Come incollare il prompt di clonazione in Claude Artifacts?",
      "paragraphs": [
        "Avvia una chat Claude che possa creare un **Artifact** (pannello anteprima interattivo). Metti **istruzioni prima**, poi il markdown LinkToPrompt sotto un'intestazione chiara come `## Reference spec`. Chiedi a Claude di aprire un singolo Artifact per **una schermata**—non un'app multi-route al primo passaggio.",
        "Quando la chat accetta immagini, allega lo screenshot full-page nello **stesso turno** della prima richiesta di build. Di' a Claude: il markdown vince per stringhe e ordine sezioni; l'immagine vince per spaziatura e peso visivo. Se manca l'immagine, continua con il testo e annota tu le incognite visive.",
        "I follow-up devono essere chirurgici—«allinea la stringa H1 nella spec», «stringi il gap dell'hero allo screenshot»—non «rifai tutta la pagina». Quando superi Artifacts e ti serve un repo, porta lo stesso brief in [Cursor](/blog/clone-website-with-cursor) o [Claude Code](/blog/clone-website-with-claude-code)."
      ],
      "bullets": [
        "Istruzioni + non-goal sopra l'export incollato",
        "Un Artifact = una schermata (o una fascia principale)",
        "Allega screenshot se disponibile; non bloccarti su di esso",
        "Check di accettazione legati alle etichette nel prompt"
      ]
    },
    {
      "heading": "Cosa deve esserci in ogni prompt per clonare un sito web (checklist pronta da copiare)?",
      "paragraphs": [
        "**Obiettivo** — Una frase: quale schermata stai ricostruendo e perché (esempio: ricostruire la pagina prezzi pubblica come demo Artifact statica con dati mock per il mio prodotto).",
        "**Pagine / sezioni (in ordine)** — Elenco numerato dall'export LinkToPrompt pulito: etichette header/nav; hero (headline, subcopy, CTA); ogni fascia di contenuto; colonne footer che contano.",
        "**Layout e stack** — Viewport target, larghezza contenuto e lo stack adatto ad Artifact (ad esempio un componente React singolo con classi Tailwind). Nomina i non-goal accanto.",
        "**Token di design** — Ruoli hex primario/accento, ruoli tipografici, note raggio da Design mode o dal tuo brand—niente viola inventati di default.",
        "**Vincoli** — Allinea ordine sezioni ed etichette CTA da questo brief; non inventare prezzi, testimonianze, valutazioni o metriche; solo il tuo branding; termina con tre-cinque checkbox di accettazione.",
        "Serve uno scheletro più lungo con intestazioni interazioni? Usa [Modello di prompt per clonare web app](/blog/web-app-clone-prompt-template). Condizioni di stop: [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Come si confrontano Claude Artifacts con v0, Lovable, Bolt e Cursor?",
      "paragraphs": [
        "Il **prompt per clonare un sito web** LinkToPrompt è condiviso. Cambia **dove incolli e cosa chiedi dopo**. La tabella elenca solo fatti di processo—nessuna classifica o tassi di successo inventati."
      ],
      "table": {
        "headers": [
          "Strumento",
          "Cosa incollare per primo",
          "Abitudine screenshot",
          "Prima richiesta di follow-up"
        ],
        "rows": [
          [
            "Claude Artifacts",
            "Stack + non-goal + blocco Rebuild tagliato; chiedi un Artifact",
            "Allega quando la chat supporta immagini",
            "Una schermata; rifinisci etichette prima di ampliare lo scope"
          ],
          [
            "v0",
            "Riga stack breve + fasce tagliate (hero → prova → CTA)",
            "Allega se disponibile",
            "Una schermata landing; esporta nella tua app dopo"
          ],
          [
            "Lovable / Bolt",
            "Linguaggio prodotto + mappa sezioni; disabilita template auth/db non usati",
            "Allega se disponibile; va bene solo testo",
            "Pagina marketing singola; solo dati mock"
          ],
          [
            "Cursor",
            "Salva `references/page-spec.md` (+ PNG) e @-menziona entrambi",
            "Normativo per spaziatura; markdown per stringhe",
            "Mappa fasce ai file; pianifica poi implementa"
          ]
        ]
      }
    },
    {
      "heading": "Quali guide correlate leggere dopo?",
      "paragraphs": [
        "Claude in terminale/repo: [Clonare un sito web con Claude Code](/blog/clone-website-with-claude-code). Analisi in chat senza Artifact: [Sito web a prompt per ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude). Clone UI multi-tool: [Clone web app: copia qualsiasi UI con IA](/blog/clone-web-app-ui-with-ai). Solo una fascia: [Copia qualsiasi UI](/blog/copy-ui-section-from-website-ai).",
        "Inizia a generare su [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Altro sul [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Cos'è un prompt per clonare un sito web (o prompt per clonare una pagina)?",
      "answer": "È un brief strutturato—di solito avviato da un URL pubblico via LinkToPrompt—che congela ordine sezioni, CTA e segnali di design così che uno strumento IA ricostruisca una schermata per il tuo prodotto. Per Claude Artifacts incolli quel brief in una chat Claude e chiedi un'anteprima Artifact singola."
    },
    {
      "question": "Come creo un prompt di clonazione per Claude Artifacts?",
      "answer": "Incolla un URL pubblico in LinkToPrompt, genera un prompt Rebuild (e Design opzionale) più screenshot full-page opzionale, modifica stack e non-goal, poi incolla in una chat Claude che possa aprire un Artifact. Allega lo screenshot quando la chat accetta immagini. Se lo screenshot fallisce, continua con il prompt testuale."
    },
    {
      "question": "È lo stesso di Claude Code o del modello clone web app?",
      "answer": "No. Questa guida è il percorso di incolla URL → Claude Artifacts. Claude Code modifica file in un repo. Il modello di prompt per clonare web app è uno scheletro riutilizzabile usabile su più strumenti, inclusi Artifacts."
    },
    {
      "question": "LinkToPrompt fornisce sia prompt di clonazione che screenshot?",
      "answer": "Sì. Ogni esecuzione produce un prompt testuale pronto per l'IA da HTML pubblico. Uno screenshot full-page è opzionale e appare accanto al prompt quando la cattura riesce. Se lo screenshot fallisce, il prompt testuale di clonazione funziona comunque."
    },
    {
      "question": "Posso usare lo stesso prompt per clonare un sito in v0, Lovable, Bolt e Cursor?",
      "answer": "Sì. Parti dalla stessa export LinkToPrompt e adatta come incolli: un Artifact per Claude, blocchi tagliati per v0/Lovable/Bolt, o @-mention markdown in repo per Cursor. Mantieni gli stessi non-goal su tutti gli strumenti."
    },
    {
      "question": "Funzionerà su un sito web molto JavaScript?",
      "answer": "LinkToPrompt legge HTML pubblico e non esegue completamente il JavaScript di pagina, quindi le SPA possono estrarre poco. Preferisci un URL pubblico più statico o incolla manualmente etichette mancanti prima di promptare Claude Artifacts."
    },
    {
      "question": "Va bene pubblicare il branding di un altro sito dal prompt di clonazione?",
      "answer": "No. Usa il flusso per ricostruire layout e struttura per il tuo progetto o per imparare. Sostituisci loghi, marchi e asset di brand distintivi salvo permesso."
    }
  ]
};

export default translation;