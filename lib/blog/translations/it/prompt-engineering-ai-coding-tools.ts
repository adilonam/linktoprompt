import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Ingegneria dei Prompt per Strumenti di Codifica AI",
  "description": "Risposta breve: le specifiche battono le sensazioni—ambito, stack, non-obiettivi e accettazione binaria per Cursor, v0, Lovable, Bolt—soprattutto dopo un'esportazione da LinkToPrompt.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "Risposta breve: le specifiche battono le sensazioni per gli agenti di codifica",
      "paragraphs": [
        "**Risposta breve:** L'ingegneria dei prompt per strumenti di codifica AI è una **disciplina delle specifiche**—non una questione di formulazioni astute. Congela una schermata (o una singola route), nomina lo stack, elenca i non-obiettivi e scrivi controlli di accettazione binari. Prompt vaghi producono demo che inventano autenticazione, database e testi. Parti da un brief di pagina congelata su [LinkToPrompt](https://www.linktoprompt.com/en) quando hai un URL di riferimento, poi aggiungi vincoli di ingegneria sopra.",
        "Checklist rapida prima di incollare in Cursor, v0, Lovable, Bolt, Claude Code o Copilot:"
      ],
      "bullets": [
        "Un unico risultato principale rivolto all’utente (una schermata o una singola API route)",
        "Linea di stack congelata: framework, linguaggio, styling, package manager",
        "Non-obiettivi elencati con la stessa evidenza degli obiettivi (niente autenticazione, niente pagamenti, dati mock)",
        "Criteri di accettazione binari (“H1 corrisponde alla stringa S,” “CTA scorre a #pricing”)",
        "Testo di riferimento normativo vs informativo chiaramente etichettato",
        "Condizione di stop: non aggiungere route o funzionalità oltre la lista AC"
      ]
    },
    {
      "heading": "Dove si colloca LinkToPrompt nel prompt",
      "paragraphs": [
        "Quando la tua specifica include una pagina di riferimento, genera la struttura con [LinkToPrompt](https://www.linktoprompt.com/en) su [/#tool](/#tool) prima di aggiungere i requisiti di ingegneria. L’esportazione è un input, non l’intero prompt. Preferisci uno strato di specifica prodotto prima? Vedi [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). Articoli su [trasformare un sito web in un prompt AI](/blog/turn-website-into-ai-prompt), [prompt per clone di Cursor](/blog/clone-website-with-cursor), [clonazione con GitHub Copilot](/blog/clone-website-with-github-copilot), [clonazione con Claude Code o Windsurf](/blog/clone-website-with-claude-code), [Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [clonazione con Gemini](/blog/clone-website-with-gemini), [copia di qualsiasi UI / web app clone](/blog/clone-web-app-ui-with-ai) e [ridisegna il tuo sito con AI](/blog/redesign-website-with-ai-prompt) coprono quel passaggio a monte. Per uno scheletro clone riutilizzabile, vedi [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Per catture gratuite a pagina intera, vedi [Screenshot my website free](/blog/full-page-website-screenshot-free). Esporti un’anteprima Lovable/Bolt/v0 in App Router? Vedi [Lovable.dev to Next.js conversion prompt](/blog/lovable-to-nextjs-prompt).",
        "Questa checklist vale per tutti gli strumenti. Adatta il tono per la chat orientata a file di Cursor, Claude Code, Windsurf Cascade, Gemini / Google AI Studio o i loop di componenti di v0, ma mantieni lo stesso scheletro. Altre guide sono elencate sul [Blog](/blog)."
      ]
    },
    {
      "heading": "Ambiente e comandi",
      "paragraphs": [
        "Specifica **package manager** e comando di sviluppo: `pnpm dev` sulla porta 3000, non un ambiguo `npm start`. Gli agenti indovinano male e perdi tempo a riconciliare i lockfile.",
        "Le versioni di Node sono importanti per i moduli nativi. Una riga (`engines.node`) nel prompt previene mismatch ESM/CJS su template più vecchi.",
        "Se il repository esiste già, indica i percorsi che non devono cambiare rispetto a directory greenfield che l’agente potrebbe creare. Errori di confine sovrascrivono la configurazione di produzione."
      ]
    },
    {
      "heading": "La regola dell’ambito a una schermata",
      "paragraphs": [
        "Limita il primo prompt a **una schermata o una singola API route** più tipi condivisi. “Costruisci l’intero SaaS” invita a database fantasiosi e pagine di impostazioni a metà.",
        "Dichiara lo stack nella prima riga: framework, versione del linguaggio, styling e test runner se presente. L’ambiguità qui causa rifacimenti quando l’agente sceglie default che non usi.",
        "Elenca i **non-obiettivi** con la stessa evidenza degli obiettivi: niente pagamenti, niente verifica email, niente RBAC admin. Gli agenti aggiungono questi a meno che non siano vietati."
      ],
      "bullets": [
        "Un risultato principale rivolto all’utente per prompt",
        "Scelte di dipendenze congelate",
        "Non-obiettivi enumerati",
        "Solo dati mock a meno che il backend non sia nell’ambito"
      ]
    },
    {
      "heading": "Contenuti di riferimento senza ambiguità",
      "paragraphs": [
        "Incolla l’output di LinkToPrompt sotto un’intestazione chiara. Indica all’agente quali parti sono **normative** (stringhe esatte di CTA, ordine di navigazione) vs **informative** (note legali nel footer che sostituirai).",
        "Se il sito era molto JS e l’estrazione è scarna, dillo e fornisci manualmente le sezioni mancanti. L’onestà sulle lacune è meglio dell’invenzione silenziosa.",
        "Per la struttura marketing, allineati alle pratiche di [rebuild landing page prompt](/blog/rebuild-landing-page-prompt): mappa di conversione, criteri di accettazione, regole responsive.",
        "Per i token visivi, allega un breve estratto di Design o segui [copy website design system](/blog/copy-website-design-system-ai) così che colori e tipografia non fluttuino fuori dai componenti."
      ]
    },
    {
      "heading": "Criteri di accettazione verificabili dagli sviluppatori",
      "paragraphs": [
        "Scrivi i criteri come **controlli binari**: “Cliccando ‘Start trial’ scorre a `#pricing`,” “`/api/health` restituisce JSON 200,” “La sidebar mostra cinque etichette corrispondenti al riferimento.” Evita “sembra rifinito.”",
        "Includi controlli di **accessibilità** quando rilevanti: focus visibile, etichette form, ordine titoli. Gli agenti saltano a11y se non richiesto.",
        "Aggiungi **condizioni di stop**: “Ferma quando tutti AC-1–AC-8 passano; non aggiungere nuove route.” Riduce lo scope creep in thread lunghi.",
        "Per testi di prodotto ricchi di ricerca, esegui prima la modalità Context usando [ChatGPT e Claude page context](/blog/website-to-prompt-chatgpt-claude), poi codifica dalle conclusioni—non dalla memoria parafrasata della chat."
      ]
    },
    {
      "heading": "Protocollo di iterazione",
      "paragraphs": [
        "I follow-up dovrebbero riferirsi a **file e ID criteri**, non riscrivere tutta la specifica. “In `hero.tsx`, imposta H1 alla stringa S dal riferimento” è meglio di “sistema l’hero.”",
        "Quando l’agente si perde, incolla la differenza più piccola che lo ricollega: tre vincoli a elenco puntato, non un romanzo.",
        "Dopo due tentativi falliti sullo stesso criterio, dividi il compito (passata layout, poi passata stile) o riduci l’ambito di riferimento a una sezione.",
        "Tieni il prompt master in git. LinkToPrompt non conserva le generazioni per te; il controllo versione è la tua traccia di audit."
      ]
    },
    {
      "heading": "Gestione errori e aspettative di logging",
      "paragraphs": [
        "Dì all’agente come devono emergere i fallimenti: toast, banner inline o console silenziosa solo in dev. Comportamenti indefiniti diventano finestre `alert()` o catch ignorati.",
        "Per le API route nell’ambito, specifica codici di stato e forme JSON di errore. “Restituisci 400 con `{ error: string }`” è sufficiente per v1.",
        "La policy di logging conta nei team: niente PII nei log console, feature flag disattivati nei percorsi di produzione a meno che richiesti."
      ]
    },
    {
      "heading": "Impostazioni di sicurezza da esplicitare",
      "paragraphs": [
        "Se l’autenticazione è fuori ambito, dì **niente cookie di sessione, niente middleware JWT**. Gli agenti aggiungono template NextAuth comunque a meno che bloccati.",
        "Sanifica o rifiuta input HTML utente nei form che richiedi. XSS in form demo si ritrova ancora in repo che diventano produzione.",
        "Quando la pagina di riferimento include embed di terze parti, usa componenti placeholder finché non valuti CSP e impatto privacy.",
        "I segreti non devono mai stare nei prompt. LinkToPrompt estrae solo pagine pubbliche; se vedi chiavi API in commenti HTML dopo l’estrazione, cancellale prima di incollare ovunque."
      ]
    },
    {
      "heading": "Documentazione per il prossimo umano",
      "paragraphs": [
        "Chiedi una breve sezione `README`: come eseguire, dove sono i dati mock, quali criteri di accettazione sono stati soddisfatti e quali rimandati.",
        "Richiedi commenti solo dove le regole di business non sono ovvie—limiti di rate, feature flag o deviazioni intenzionali dal riferimento.",
        "Se l’agente genera note in stile ADR, conservale in `docs/` con link all’hash markdown LinkToPrompt salvato o al commit."
      ],
      "bullets": [
        "README con istruzioni di esecuzione e limiti di ambito",
        "Elenco delle lacune note rispetto al riferimento",
        "Indicazione del prompt rigenerato quando cambia l’URL",
        "Nessuna metrica inventata nell’interfaccia demo"
      ]
    },
    {
      "heading": "Promemoria specifici per strumenti",
      "paragraphs": [
        "**Cursor**: nomina i file, richiedi piani, usa @-file per il markdown di riferimento salvato. Preferisci diff incrementali.",
        "**v0**: riduci il riferimento a un gruppo di componenti; itera visivamente con screenshot locali di anteprima.",
        "**Lovable / Bolt**: definisci una tabella mock e righe seed; rifiuta scaffolding di autenticazione a meno che richiesto. Per passaggi pronti da incollare da un URL live, vedi [website to Lovable, Bolt or v0 prompts](/blog/website-to-lovable-bolt-v0-prompt).",
        "Indipendentemente dallo strumento, divulga i limiti dell’estrazione URL: solo HTML pubblico, siti JS incompleti, nessun URL memorizzato da LinkToPrompt.",
        "L’ingegneria dei prompt non è ingannare il modello—è rimuovere gradi di libertà affinché la soluzione giusta sia la più facile da generare."
      ]
    },
    {
      "heading": "Quando rigenerare l’esportazione LinkToPrompt",
      "paragraphs": [
        "Rigenera quando il sito pubblico cambia testi significativi, navigazione o prezzi. Modificare markdown obsoleto nel repo mentre la pagina live è cambiata è come spedire CTA non corrispondenti.",
        "Rigenera quando cambi modalità: lo stesso URL in modalità Design vs Rebuild risponde a domande diverse. Non dare un estratto Design a un agente che si aspetta layout file.",
        "Dopo la rigenerazione, confronta con il markdown precedente in git e aggiorna i criteri di accettazione se sono cambiati conteggi o etichette di sezioni.",
        "Se la qualità dell’estrazione è calata perché il sito è passato a rendering client, passa a un URL statico docs o marketing prima di consumare una sessione di codifica su struttura vuota."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quanto dovrebbe essere lungo un prompt di codifica?",
      "answer": "Abbastanza lungo da rimuovere ambiguità, abbastanza corto da essere gestibile. Le pagine di riferimento vanno in un file allegato o in una sezione collassata, non ripetute in ogni messaggio."
    },
    {
      "question": "Devo chiedere al modello di pianificare prima?",
      "answer": "Sì per lavori multi-file. Rivedi il piano rispetto ai criteri di accettazione prima di approvare l’implementazione."
    },
    {
      "question": "Cosa succede se l’agente ignora i non-obiettivi?",
      "answer": "Riformula i non-obiettivi nel follow-up con “non aggiungere X.” Cancella i file indesiderati invece di discutere in chat."
    },
    {
      "question": "Serve avere test in ogni prompt?",
      "answer": "Includi test quando il comportamento è facile da regredire: routing, contratti API, validazione form. Salta per cloni puramente statici di marketing."
    },
    {
      "question": "Posso riutilizzare una esportazione LinkToPrompt tra progetti?",
      "answer": "Sì, ma verifica periodicamente la pagina live e aggiorna i token quando il sito di riferimento cambia."
    }
  ]
};

export default translation;
