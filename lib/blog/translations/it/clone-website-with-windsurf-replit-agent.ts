import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clonare un Sito Web con Windsurf o Replit Agent",
  "description": "Clona un sito web con Windsurf Cascade o Replit Agent: incolla un URL in LinkToPrompt, copia il prompt (+ screenshot opzionale), quindi itera nell'agente.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Risposta breve: da URL a prompt, poi Windsurf o Replit Agent",
      "paragraphs": [
        "Per **clonare un sito web con Windsurf o Replit Agent** utilizzando un flusso di lavoro da URL a prompt: incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento sulla homepage](/#tool)), copia il prompt di testo pronto per l'IA generato e lo screenshot opzionale a pagina intera, quindi incolla questi artefatti nella chat Cascade di Windsurf o in Replit Agent e itera. Un semplice messaggio \"clona questo sito\" lascia gli agenti a indovinare etichette e layout; un brief fisso li mantiene ancorati.",
        "LinkToPrompt recupera l'HTML pubblico, costruisce il prompt di testo con OpenAI e può mostrare uno screenshot a pagina intera dalla sua API di screenshot. Gli screenshot **non** vengono inviati a OpenAI da LinkToPrompt. Lo screenshot è opzionale: se l'acquisizione fallisce, il **prompt di testo funziona comunque**.",
        "Questa guida si concentra su Windsurf Cascade e Replit Agent. Per le menzioni @-file di Cursor, consulta [Come clonare un sito web con Cursor](/blog/clone-website-with-cursor). Per la modalità agente di GitHub Copilot, consulta [Come clonare un sito web con GitHub Copilot](/blog/clone-website-with-github-copilot). Per Claude Code (e un percorso di sovrapposizione con Windsurf), consulta [Come clonare un sito web con Claude Code](/blog/clone-website-with-claude-code). Per Lovable, Bolt e v0, consulta [Trasforma un sito web in un prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Per uno scheletro riutilizzabile, consulta [Prompt per la clonazione di app web: un modello copia-incolla](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Copyright e marchi: ricostruire schemi, non risorse del brand",
      "paragraphs": [
        "Usa un sito di riferimento per **apprendere il layout e l'architettura dell'informazione** — ordine delle sezioni, gerarchia, schemi di interazione — per il tuo prodotto. Non pubblicare loghi, marchi, illustrazioni proprietarie o affermazioni di marketing testuali di un'altra azienda come se fossero tuoi.",
        "In pratica: sostituisci i nomi dei brand e le CTA dei prodotti con il tuo testo; tieni le risorse di terze parti fuori dalla produzione; usa dati fittizi invece di raschiare contenuti privati o autenticati. LinkToPrompt legge solo l'**HTML pubblico** e non concede diritti di riutilizzo del sito di riferimento.",
        "Se ti stai esercitando, ricostruisci una schermata alla volta e documenta ciò che hai cambiato. Questa abitudine impedisce anche agli agenti di entrare in modalità \"clone pixel-perfect\" quando avevi solo bisogno di una composizione iniziale."
      ],
      "bullets": [
        "Ricostruisci layout e IA per il tuo progetto o per l'apprendimento",
        "Sostituisci il tuo branding, testo e immagini prima della spedizione",
        "Salta le pagine a pagamento, solo con login o non pubbliche",
        "Un URL pubblico per ogni primo passaggio dell'agente"
      ]
    },
    {
      "heading": "Passo dopo passo: incolla URL → prompt (+ screenshot) → agente",
      "paragraphs": [
        "**1. Scegli una schermata pubblica.** Scegli una pagina di marketing, una pagina di documentazione o un semplice URL di destinazione dove intestazioni e CTA appaiono nell'HTML iniziale. Le shell pesantemente renderizzate lato client potrebbero estrarre poco perché LinkToPrompt non esegue completamente il JavaScript della pagina.",
        "**2. Genera in LinkToPrompt.** Apri [/#tool](/#tool). Modalità: **Rebuild this web app** per regioni e CTA, o **Copy the design** per colori e tipo. Target: **Generic** (o Claude se preferisci un'inquadratura a forma di chat). Mantieni lo screenshot opzionale abilitato se intendi allegare un'immagine nell'agente.",
        "**3. Modifica il markdown.** Correggi i nomi dei prodotti, taglia le righe rumorose di piè di pagina/legali, aggiungi vincoli di stack (\"Next.js App Router, TypeScript, Tailwind\" o \"Replit web app con...\") ed elenca i **non-obiettivi** (nessuna autenticazione, solo dati fittizi). Salva come file nel progetto quando lo strumento supporta un filesystem di workspace.",
        "**4. Salva lo screenshot quando appare.** Scarica l'immagine a pagina intera. Se l'acquisizione fallisce, continua con il prompt di testo e annota tu stesso le incognite visive — la generazione del prompt non dipende dallo screenshot.",
        "**5. Brief Windsurf o Replit Agent.** Incolla o allega il prompt pulito (e l'immagine quando lo strumento accetta immagini). Chiedi un breve piano che mappi le regioni ai file, quindi implementa. Prima la struttura, poi la rifinitura."
      ],
      "bullets": [
        "Il markdown modificato è meglio di un copia-incolla di chat una tantum",
        "I non-obiettivi espliciti fermano i backend a sorpresa",
        "Controlli di accettazione legati a stringhe nel prompt",
        "Screenshot opzionale; il testo è il risultato principale"
      ]
    },
    {
      "heading": "Windsurf Cascade: come eseguire il ciclo",
      "paragraphs": [
        "In Windsurf, apri il tuo progetto e usa Cascade con il markdown pulito (e lo screenshot opzionale). Preferisci inserire il brief nel repository — ad esempio `references/page-spec.md` — in modo che Cascade possa leggere un percorso stabile invece di un lungo re-incolla ad ogni turno.",
        "Inizia con una richiesta solo di pianificazione: leggi il riferimento, elenca i componenti e i file, non scrivere ancora codice. Conferma il piano, quindi implementa. I follow-up dovrebbero essere chirurgici — \"corrispondi alla stringa H1 nella specifica\", \"stringi lo spazio dell'hero per corrispondere allo screenshot\" — non \"rifai l'intera pagina\".",
        "Se Cascade non riesce ad allegare immagini nella tua sessione, copia due o tre note visive dallo screenshot in elenchi puntati (sensazione di larghezza del contenuto, densità delle schede, ritaglio dell'hero) sotto un'intestazione \"Note visive\" nel markdown. Il solo testo è sufficiente per iniziare.",
        "Descrivi Windsurf solo come un ambiente di codifica AI con una chat in stile agente (Cascade). Le funzionalità e le etichette dell'interfaccia utente cambiano nel tempo; affidati alla documentazione attuale del prodotto per i nomi esatti dei pulsanti."
      ]
    },
    {
      "heading": "Replit Agent: come eseguire il ciclo",
      "paragraphs": [
        "In un progetto Replit, apri l'Agent (o la chat in stile agente per il tuo workspace) e incolla l'esportazione pulita di LinkToPrompt come primo brief. Inizia con lo stack e i non-obiettivi che corrispondono a come vuoi che l'app Replit sia strutturata — linguaggio, framework e \"solo dati fittizi\".",
        "Allega o carica lo screenshot a pagina intera quando l'interfaccia utente dell'Agent accetta immagini nella tua sessione. Digli che il markdown vince per il testo e l'ordine delle sezioni; l'immagine vince per la spaziatura e il peso visivo; non inventare prezzi, testimonianze o metriche che non sono nel prompt.",
        "Chiedi un piano di sezione prima della generazione quando l'Agent offre un passaggio di pianificazione. Dopo il primo passaggio, rispondi con una checklist delle discrepanze rispetto al prompt piuttosto che un vago \"rendilo più simile\". Continua a iterare su una schermata finché i controlli di accettazione non passano.",
        "Descrivi Replit Agent solo in termini generali come un assistente AI all'interno del workspace che può modificare i file di progetto. I nomi esatti dei pannelli e le capacità variano; controlla la documentazione attuale di Replit per il tuo piano."
      ]
    },
    {
      "heading": "Consigli per un buon ciclo di iterazione",
      "paragraphs": [
        "Separa i passaggi di **struttura** dai passaggi **visivi**. Prima abbina intestazioni, CTA e conteggio delle schede al markdown; quindi regola spaziatura e colore rispetto allo screenshot. Mescolare entrambi in ogni messaggio invita a riscrivere il layout funzionante.",
        "Mantieni un'unica fonte di verità: il file LinkToPrompt modificato. Quando l'agente si allontana, incolla solo la sezione non corrispondente e cita i criteri di accettazione — \"L'etichetta CTA principale corrisponde al prompt\", \"La barra laterale ha cinque elementi elencati nella sezione di ricostruzione\".",
        "Le condizioni di arresto contano. Definisci il \"fatto\" prima di iniziare: le etichette di navigazione corrispondono, l'H1 dell'hero corrisponde, l'ordine delle sezioni corrisponde, nessuna statistica inventata. Espandi questa checklist con [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools).",
        "Limiti onesti del prodotto: LinkToPrompt legge solo HTML pubblico; non esegue completamente pagine pesanti di JavaScript; non memorizza URL, prompt o screenshot lato server; OpenAI elabora il contenuto estratto per il prompt di testo; gli screenshot non vengono inviati a OpenAI da LinkToPrompt."
      ],
      "bullets": [
        "Una schermata per generazione quando possibile",
        "Pianifica → implementa → differenze della checklist",
        "Prima la struttura, poi la rifinitura",
        "Verifica i fatti dal prompt prima di pubblicare il testo"
      ]
    },
    {
      "heading": "Flussi di lavoro correlati",
      "paragraphs": [
        "Hai bisogno di abitudini specifiche per le menzioni @-di Cursor? Vedi [Come clonare un sito web con Cursor](/blog/clone-website-with-cursor). Preferisci GitHub Copilot in VS Code? Vedi [Come clonare un sito web con GitHub Copilot](/blog/clone-website-with-github-copilot). Preferisci Claude Code con un percorso Windsurf condiviso? Vedi [Come clonare un sito web con Claude Code](/blog/clone-website-with-claude-code).",
        "Stai costruendo in Lovable, Bolt o v0 invece? Vedi [Trasforma un sito web in un prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Vuoi uno scheletro da riempire prima di qualsiasi agente? Vedi [Prompt per la clonazione di app web: un modello copia-incolla](/blog/web-app-clone-prompt-template).",
        "Ricominci in qualsiasi momento dallo [strumento sulla homepage](/#tool) o sfoglia il [Blog](/blog) per altre guide da sito web a prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "Windsurf o Replit Agent possono semplicemente aprire l'URL live invece?",
      "answer": "Puoi incollare un URL nella chat, ma gli agenti hanno comunque bisogno di una descrizione affidabile della pagina. LinkToPrompt trasforma un URL pubblico in un brief markdown modificato (e screenshot opzionale) che puoi riutilizzare tra le sessioni."
    },
    {
      "question": "Lo screenshot deve avere successo?",
      "answer": "No. LinkToPrompt genera il prompt di testo anche quando lo screenshot non è disponibile. Allega l'immagine quando ce l'hai; altrimenti procedi con il testo e annota tu stesso le lacune visive."
    },
    {
      "question": "Quale modalità di LinkToPrompt dovrei usare per Windsurf o Replit Agent?",
      "answer": "Usa Rebuild per struttura e CTA; Design per token e gerarchia visiva. Molti flussi di lavoro eseguono entrambi e uniscono le sezioni in un unico file di riferimento prima di inviare il prompt all'agente."
    },
    {
      "question": "È lo stesso che copiare il branding di un altro sito?",
      "answer": "No. Usa il flusso di lavoro per ricostruire layout e struttura per il tuo progetto o per l'apprendimento. Sostituisci loghi, marchi e risorse distintive del brand a meno che tu non abbia il permesso."
    },
    {
      "question": "Funzionerà su una SPA pesante di JavaScript?",
      "answer": "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre poco. Preferisci un URL di marketing o documentazione statico, oppure aggiungi manualmente le regioni mancanti prima di istruire l'agente."
    }
  ]
};

export default translation;
