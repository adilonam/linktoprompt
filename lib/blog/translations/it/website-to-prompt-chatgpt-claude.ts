import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Generatore da Sito Web a Prompt (ChatGPT & Claude)",
  "description": "Generatore da sito web a prompt / da link a prompt: trasforma un URL pubblico in un brief pronto da incollare per ChatGPT o Claude più uno screenshot opzionale a pagina intera. Gratis.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR: cos’è un generatore da sito web a prompt / da link a prompt?",
      "paragraphs": [
        "**TL;DR —** Un **generatore da sito web a prompt** (o **da link a prompt**) trasforma un URL di una pagina pubblica in markdown pronto da incollare per ChatGPT o Claude—più uno screenshot opzionale a pagina intera. Usa [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool) in modalità **Context** (o Rebuild/Design quando coderai). Gratis, senza login. Se lo screenshot non è disponibile, il **prompt testuale funziona comunque**. Panoramica del brand: [Cos’è LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Un URL nudo è solo una stringa; la maggior parte delle chat non recupererà affidabilmente la pagina per te. Un export Context pulito è più facile da usare come base: istruisci il modello a citare i titoli delle sezioni e a segnalare quando mancano informazioni.",
        "Consegne di codice dopo l’analisi in chat: [Trasforma un sito web in un prompt AI](/blog/turn-website-into-ai-prompt), [Prompt per clonare un’app web](/blog/clone-web-app-ui-with-ai), [Prompt per landing page da URL](/blog/landing-page-prompt-from-url), [Screenshot gratuito di anteprima sito e homepage](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "In cosa differiscono ChatGPT e Claude quando incolli un export da sito a prompt?",
      "paragraphs": [
        "Entrambi gli strumenti consumano lo stesso export di LinkToPrompt. Le differenze sotto sono **caratteristiche di processo**—come incolli il testo e se alleghi lo screenshot opzionale—non classifiche di qualità o benchmark inventati."
      ],
      "table": {
        "headers": [
          "Caratteristica",
          "ChatGPT",
          "Claude"
        ],
        "rows": [
          [
            "Incollaggio del prompt testuale",
            "Istruzioni prima, poi markdown PAGE CONTEXT",
            "Blocco breve di task + tag opzionali in stile XML <page_context>"
          ],
          [
            "Upload opzionale dello screenshot",
            "Allega quando la chat supporta immagini; il testo funziona comunque da solo",
            "Allega quando la chat supporta immagini; il testo funziona comunque da solo"
          ],
          [
            "Modalità LinkToPrompt migliore per iniziare",
            "Context per analisi; Rebuild/Design prima di codificare",
            "Context per analisi; Rebuild/Design prima di codificare"
          ],
          [
            "Abitudine di grounding",
            "“Cita i titoli delle sezioni; segnala quando mancano informazioni”",
            "Stessa regola di grounding; i delimitatori aiutano nei confronti multi-sezione"
          ]
        ]
      }
    },
    {
      "heading": "Quali sono i limiti onesti dell’estrazione HTML?",
      "paragraphs": [
        "LinkToPrompt legge l’HTML raggiungibile pubblicamente. Non effettua login su siti, non esegue rendering client-side completo e non conserva il tuo URL o output sul server per consultazioni successive. Questi vincoli proteggono la privacy ma significano che devi scegliere gli URL con attenzione.",
        "Se il markdown estratto sembra un guscio vuoto, la pagina potrebbe dipendere da bundle JavaScript per il testo. Prova un URL di articolo in versione stampa, un percorso `/docs` o incolla tu stesso i paragrafi mancanti sotto il blocco generato.",
        "Tratta sempre prezzi, date e testi legali estratti come **istantanee temporali**. Verifica prima di riutilizzarli in contesti rivolti al cliente. I modelli elaboreranno con sicurezza numeri obsoleti a meno che non gli venga detto di citare solo ciò che appare nel blocco di contesto."
      ],
      "bullets": [
        "Solo pagine pubbliche—niente dashboard autenticati",
        "Nessun runtime JS completo—output scarso segnala app pesanti di rendering",
        "Nessuna memorizzazione server delle tue submission",
        "Verifica i fatti prima della pubblicazione esterna"
      ]
    },
    {
      "heading": "Come strutturare il messaggio in ChatGPT?",
      "paragraphs": [
        "Metti **prima le istruzioni**, poi il contesto. Esempio di apertura: “Usa solo il PAGE CONTEXT qui sotto. Cita i titoli delle sezioni quando rispondi. Se mancano informazioni, dillo.” Poi incolla l’output Context di LinkToPrompt.",
        "Chiedi **output ancorati**: tabelle che citano i nomi dei titoli, riassunti a punti per sezione o una lista di domande aperte che la pagina lascia senza risposta. Il grounding riduce liste di funzionalità inventate comuni nelle analisi generiche dei competitor.",
        "Per pagine lunghe, dividi il contesto in più messaggi con una traccia condivisa. Quando il tuo obiettivo cambia da analisi a costruzione, cambia modalità su LinkToPrompt o leggi [Come clonare un’interfaccia web con AI](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "Come strutturare il messaggio in Claude?",
      "paragraphs": [
        "Claude gestisce bene finestre di contesto ampie—comunque, **riduci il boilerplate** di footer e nav duplicati per risparmiare token per la sostanza. Mantieni il blocco istruzioni breve e imperativo.",
        "Usa tag in stile XML se preferisci: `<page_context>…</page_context>` che racchiude il markdown, più `<task>…</task>` per l’assegnazione. Claude spesso rispetta i delimitatori quando confronta più sezioni.",
        "Per flussi documentali, chiedi a Claude di produrre **formati modificabili**: brief in Markdown, titoli pronti per Notion o JSON con chiavi esplicite per sezione. Richiedi che ogni affermazione includa un frammento citato dal contesto.",
        "Se ti serve fedeltà visiva in seguito, abbina un breve sommario Context con l’output Design mode dallo stesso URL—vedi [Copia il design system di un sito con AI](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Come tenere sotto controllo l’uso dei token?",
      "paragraphs": [
        "Pagine lunghe di policy e hub documentali possono superare dimensioni di contesto confortevoli. **Dividi per titolo**: incolla un sottoalbero H2 per messaggio con un preambolo istruzioni condiviso salvato nel primo messaggio.",
        "Preponi ogni blocco con `SOURCE: URL` e `SECTION: testo del titolo` così le risposte non mescolano sezioni. Rimuovi elementi di contorno prima di incollare: consenso cookie, selettori di lingua e sidebar di blog raramente aiutano l’analisi.",
        "Se devi confrontare due pagine, genera due export Context e etichettali `SITE_A` e `SITE_B`. Vietare al modello di unire affermazioni tra siti in una frase senza una tabella di confronto."
      ]
    },
    {
      "heading": "Quali casi d’uso si adattano a un flusso da sito a prompt?",
      "paragraphs": [
        "**Analisi competitive**: estrai la pagina di posizionamento di un concorrente, chiedi angoli di differenziazione senza inventare la loro roadmap. **Deflessione supporto**: trasforma una FAQ pubblica in template email per clienti con link preservati. **Revisione policy**: riassumi sezioni di termini; segnala linguaggio ambiguo senza fornire consulenza legale.",
        "**Operazioni di contenuto**: riscrivi titoli per tono mantenendo le affermazioni fattuali legate alle frasi di origine. **Abilitazione vendite**: costruisci gestori di obiezioni da testi di prodotto e prezzi effettivamente sul sito.",
        "Non adatti: pagine di stato in tempo reale, viste account personalizzate e SPA dove il testo marketing si carica dopo HTML vuoto. Scegli un altro URL o integra manualmente."
      ]
    },
    {
      "heading": "Come passare dalla chat di contesto a un prompt di build?",
      "paragraphs": [
        "Una volta terminata l’analisi in chat, promuovi le conclusioni in **prompt di build**. Un refresh di landing può partire in Context, poi passare a Rebuild per [prompt landing page da URL](/blog/landing-page-prompt-from-url) o l’approfondimento conversion-map [Prompt landing page per strumenti AI di coding](/blog/rebuild-landing-page-prompt).",
        "Salva il file di contesto finalizzato con la data di fetch nel titolo. Controlla le risposte AI per **connettori allucinati**—affermazioni mai fatte dalla pagina. Apri [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool) per generare ora un prompt ChatGPT/Claude."
      ]
    }
  ],
  "faq": [
    {
      "question": "Cos’è un generatore da sito web a prompt o da link a prompt?",
      "answer": "È uno strumento che trasforma un URL pubblico di un sito web in markdown pronto da incollare (e spesso in uno screenshot opzionale a pagina intera) che puoi inserire in ChatGPT, Claude o un’altra chat AI come contesto ancorato—invece di affidarti solo a un link nudo."
    },
    {
      "question": "Come trasformo un sito web in un prompt per ChatGPT o Claude?",
      "answer": "Incolla un URL pubblico in LinkToPrompt, genera un prompt Context (o Rebuild/Design) più uno screenshot opzionale a pagina intera, metti prima le istruzioni e poi il markdown, quindi incolla in ChatGPT o Claude. Allegare lo screenshot quando la chat supporta immagini."
    },
    {
      "question": "Cos’è LinkToPrompt?",
      "answer": "LinkToPrompt è uno strumento web gratuito che trasforma qualsiasi URL pubblico in un prompt testuale pronto per AI (spesso includendo dettagli strutturati del design system) più uno screenshot opzionale a pagina intera. Non richiede login e non memorizza URL, prompt o screenshot lato server."
    },
    {
      "question": "ChatGPT naviga l’URL se incollo solo il link?",
      "answer": "Un URL nudo non sostituisce il contenuto della pagina nella maggior parte dei flussi di lavoro. Incolla markdown estratto o abilita la navigazione se il tuo piano la supporta, poi conferma cosa è stato effettivamente recuperato."
    },
    {
      "question": "LinkToPrompt fornisce sia prompt che screenshot?",
      "answer": "Sì. Ogni esecuzione produce un prompt testuale pronto per AI da HTML pubblico. Lo screenshot a pagina intera è opzionale e mostrato accanto al prompt se la cattura riesce. Se lo screenshot fallisce, il prompt testuale funziona comunque per ChatGPT o Claude."
    },
    {
      "question": "La modalità Context è diversa dalla modalità Rebuild?",
      "answer": "Sì. La modalità Context è ottimizzata per lettura e analisi in chat. La modalità Rebuild enfatizza layout e componenti per agenti di codifica."
    },
    {
      "question": "Posso combinare più pagine in una chat?",
      "answer": "Genera un prompt per ogni URL, etichetta ogni blocco e istruisci il modello a mantenere le fonti separate. Unisci i riassunti solo dopo aver creato note per pagina."
    },
    {
      "question": "Come riduco l’uso dei token?",
      "answer": "Elimina nav, banner cookie e sezioni commenti dal markdown. Riassumi archivi blog ripetitivi prima di incollare."
    }
  ]
};

export default translation;
