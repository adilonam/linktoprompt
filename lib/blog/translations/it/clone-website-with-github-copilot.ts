import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "GitHub Copilot: clona un sito da un URL",
  "description": "Clona un sito con GitHub Copilot in modalità agent: incolla un URL in LinkToPrompt per un prompt IA + screenshot a pagina intera opzionale, poi itera in VS Code.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Risposta breve: da URL a prompt, poi modalità agente di Copilot",
      "paragraphs": [
        "Per **clonare un sito web con GitHub Copilot (modalità agente)** utilizzando un flusso di lavoro da URL a prompt: incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento della homepage](/#tool)), copia il prompt di testo pronto per l'IA generato e lo screenshot opzionale a pagina intera, quindi fornisci questi artefatti a Copilot in **modalità agente** in VS Code e itera. Una semplice chat “clona questo sito” lascia l'agente a indovinare etichette e layout; un brief ben definito lo mantiene focalizzato.",
        "LinkToPrompt recupera l'HTML pubblico, costruisce il prompt di testo con OpenAI e può mostrare uno screenshot a pagina intera dalla sua API di screenshot. Gli screenshot **non** vengono inviati a OpenAI da LinkToPrompt. Lo screenshot è opzionale—se l'acquisizione fallisce, il **prompt di testo funziona comunque**.",
        "Questa guida si concentra sulla modalità agente di GitHub Copilot in VS Code. Per le @-menzioni di file di Cursor, consulta [Prompt di clonazione di Cursor](/blog/clone-website-with-cursor). Per Claude Code, consulta [Come clonare un sito web con Claude Code](/blog/clone-website-with-claude-code). Per Windsurf o Replit Agent, consulta [Clonare un sito web con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Per Gemini / Google AI Studio, consulta [Clonare un sito web con Gemini](/blog/clone-website-with-gemini). Per uno scheletro riutilizzabile, consulta [Prompt di clonazione di app web: un modello copia-incolla](/blog/web-app-clone-prompt-template). Lista di controllo delle specifiche: [Ingegneria dei prompt per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools). Lovable/Bolt/v0 → App Router: [Da Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). Stai modernizzando il tuo sito? Consulta [Riprogetta il tuo sito web con l'IA](/blog/redesign-website-with-ai-prompt). Basi dell'estrazione: [Trasforma un sito web in un prompt AI](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Copyright e marchi: ricostruire schemi, non risorse di marca",
      "paragraphs": [
        "Usa un sito di riferimento per **apprendere il layout e l'architettura delle informazioni**—ordine delle sezioni, gerarchia, schemi di interazione—per il tuo prodotto. Non distribuire loghi, marchi, illustrazioni proprietarie o affermazioni di marketing testuali di altre aziende come se fossero tue.",
        "In pratica: sostituisci i nomi dei marchi e le CTA dei prodotti con il tuo testo; tieni le risorse di terze parti fuori dalla produzione; usa dati fittizi invece di estrarre contenuti privati o autenticati. LinkToPrompt legge solo **HTML pubblico** e non concede diritti di riutilizzo del sito di riferimento.",
        "Se ti stai esercitando, ricostruisci una schermata alla volta e documenta ciò che hai cambiato. Questa abitudine impedisce anche agli agenti di entrare in modalità “clonazione pixel-perfect” quando avevi solo bisogno di una composizione iniziale."
      ],
      "bullets": [
        "Ricostruisci layout e IA per il tuo progetto o apprendimento",
        "Sostituisci con il tuo branding, testo e immagini prima della distribuzione",
        "Salta le pagine a pagamento, solo per login o non pubbliche",
        "Un URL pubblico per il primo passaggio dell'agente"
      ]
    },
    {
      "heading": "Passo dopo passo: incolla URL → prompt (+ screenshot) → Copilot",
      "paragraphs": [
        "**1. Scegli una schermata pubblica.** Scegli una pagina di marketing, una pagina di documentazione o un semplice URL di destinazione dove intestazioni e CTA appaiono nell'HTML iniziale. Le shell pesantemente renderizzate lato client potrebbero estrarre poco perché LinkToPrompt non esegue completamente il JavaScript della pagina.",
        "**2. Genera in LinkToPrompt.** Apri [/#tool](/#tool). Modalità: **Ricostruisci questa app web** per regioni e CTA, o **Copia il design** per colori e tipografia. Target: **Cursor** o **Generico** (entrambi funzionano come brief orientati alla codifica). Mantieni lo screenshot opzionale abilitato se prevedi di allegare un'immagine nella chat.",
        "**3. Modifica il markdown.** Correggi i nomi dei prodotti, taglia le righe rumorose del piè di pagina/legali, aggiungi vincoli di stack (“Next.js App Router, TypeScript, Tailwind”) ed elenca gli **obiettivi non prioritari** (nessuna autenticazione, solo dati fittizi). Salva come file nel repository—ad esempio `references/page-spec.md`.",
        "**4. Salva lo screenshot quando appare.** Scarica l'immagine a pagina intera (ad esempio `references/page.png`). Se l'acquisizione fallisce, continua con il prompt di testo e annota tu stesso le incognite visive—la generazione del prompt non dipende dallo screenshot.",
        "**5. Istruisci Copilot in modalità agente.** In VS Code, apri Copilot Chat, cambia il menu a discesa della modalità su **Agente**, allega o `#`-riferisci il markdown pulito (e l'immagine quando la tua configurazione accetta immagini), chiedi un breve piano che mappi le regioni ai file, quindi implementa. Prima la struttura, poi la rifinitura."
      ],
      "bullets": [
        "Il markdown modificato in git è meglio di un incolla e via nella chat",
        "Gli obiettivi non prioritari espliciti evitano backend a sorpresa",
        "Controlli di accettazione legati a stringhe nel prompt",
        "Screenshot opzionale; il testo è il risultato principale"
      ]
    },
    {
      "heading": "Modalità agente di GitHub Copilot: come eseguire il ciclo",
      "paragraphs": [
        "In VS Code, apri la vista Copilot Chat e seleziona **Agente** dal menu a discesa agenti/modalità (le etichette possono cambiare; controlla la documentazione attuale di GitHub Copilot se la tua UI è diversa). La modalità agente è costruita per lavori a più passaggi: può cercare nell'area di lavoro, proporre modifiche ai file ed eseguire comandi del terminale che approvi finché il compito non è completato o lo reindirizzi.",
        "Preferisci inserire il brief nel repository in modo che Copilot possa leggere un percorso stabile. Allega `references/page-spec.md` con `#file` / Aggiungi File, o trascina il file nella chat. Dì a Copilot che il markdown è normativo per **etichette e ordine delle sezioni**; lo screenshot (se allegato) è normativo per **spaziatura e peso visivo**; vieta di inventare testimonianze, metriche o prezzi non presenti nel testo.",
        "Inizia con una richiesta solo di piano quando vuoi avere il controllo: leggi il riferimento, elenca componenti e file, non scrivere ancora codice. Conferma il piano, quindi chiedi di implementare. I follow-up dovrebbero essere chirurgici—“fai corrispondere la stringa H1 nella specifica”, “riduci lo spazio dell'hero per corrispondere allo screenshot”—non “rifai l'intera pagina”.",
        "Mentre l'agente è in esecuzione, puoi guidarlo con un follow-up, approvare o rifiutare i comandi del terminale e annullare le modifiche che non desideri. Tratta la modalità agente come interattiva: itera piuttosto che aspettarti un primo passaggio perfetto.",
        "Descrivi Copilot solo in termini generali come l'assistente di codifica AI di GitHub con una chat in stile agente nell'IDE. I nomi esatti dei pannelli, i selettori di modelli e il supporto per l'allegato di immagini variano in base alla versione e al piano—affidati alla documentazione attuale del prodotto per le etichette dei pulsanti."
      ]
    },
    {
      "heading": "Consigli per un buon ciclo di iterazione",
      "paragraphs": [
        "Separa i passaggi di **struttura** da quelli **visivi**. Per prima cosa, fai corrispondere intestazioni, CTA e conteggi delle schede al markdown; quindi regola spaziatura e colore rispetto allo screenshot. Mescolare entrambi in ogni messaggio invita a riscrivere il layout funzionante.",
        "Mantieni un'unica fonte di verità: il file LinkToPrompt modificato. Quando l'agente si discosta, incolla solo la sezione non corrispondente e cita i criteri di accettazione—“L'etichetta CTA principale corrisponde al prompt”, “La barra laterale ha cinque elementi elencati nella sezione di ricostruzione”.",
        "Le condizioni di arresto contano. Definisci il “fatto” prima di iniziare: le etichette di navigazione corrispondono, l'H1 dell'hero corrisponde, l'ordine delle sezioni corrisponde, nessuna statistica inventata. Espandi questa lista di controllo con [Ingegneria dei prompt per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools).",
        "Limiti onesti del prodotto: LinkToPrompt legge solo HTML pubblico; non esegue completamente pagine pesanti di JavaScript; non memorizza URL, prompt o screenshot lato server; OpenAI elabora il contenuto estratto per il prompt di testo; gli screenshot non vengono inviati a OpenAI da LinkToPrompt."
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
        "Preferisci le abitudini di @-menzione specifiche di Cursor? Consulta [Come clonare un sito web con Cursor](/blog/clone-website-with-cursor). Preferisci Claude Code o Windsurf? Consulta [Come clonare un sito web con Claude Code](/blog/clone-website-with-claude-code) e [Clonare un sito web con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Preferisci Gemini? Consulta [Clonare un sito web con Gemini](/blog/clone-website-with-gemini).",
        "Stai costruendo in Lovable, Bolt o v0 invece? Consulta [Trasforma un sito web in un prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Vuoi uno scheletro da riempire prima di qualsiasi agente? Consulta [Prompt di clonazione di app web: un modello copia-incolla](/blog/web-app-clone-prompt-template). Condizioni di arresto: [Ingegneria dei prompt per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools).",
        "Ricominci da capo in qualsiasi momento dallo [strumento della homepage](/#tool) o sfoglia il [Blog](/blog) per altre guide da sito web a prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "Copilot può semplicemente aprire l'URL live invece?",
      "answer": "Puoi incollare un URL nella chat, ma gli agenti hanno comunque bisogno di una descrizione affidabile della pagina. LinkToPrompt trasforma un URL pubblico in un brief markdown modificato (e screenshot opzionale) che puoi versionare in git e allegare in modo coerente."
    },
    {
      "question": "Lo screenshot deve avere successo?",
      "answer": "No. LinkToPrompt genera il prompt di testo anche quando lo screenshot non è disponibile. Allega l'immagine quando ce l'hai; altrimenti procedi con il testo e annota tu stesso le lacune visive."
    },
    {
      "question": "Quale modalità di LinkToPrompt dovrei usare per la modalità agente di Copilot?",
      "answer": "Usa Ricostruisci per struttura e CTA; Design per token e gerarchia visiva. Molti flussi di lavoro eseguono entrambi e uniscono le sezioni in un unico file di riferimento prima di istruire Copilot."
    },
    {
      "question": "È lo stesso che copiare il branding di un altro sito?",
      "answer": "No. Usa il flusso di lavoro per ricostruire il layout e la struttura per il tuo progetto o per l'apprendimento. Sostituisci loghi, marchi e risorse di marca distintive a meno che tu non abbia il permesso."
    },
    {
      "question": "Funzionerà su una SPA pesante di JavaScript?",
      "answer": "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre poco. Preferisci un URL di marketing o documentazione statico, oppure aggiungi manualmente le regioni mancanti prima di istruire Copilot."
    }
  ]
};

export default translation;
