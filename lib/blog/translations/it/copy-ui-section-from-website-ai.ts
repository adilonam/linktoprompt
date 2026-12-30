import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Copia qualsiasi UI da un sito web con IA (+ screenshot)",
  "description": "Copia qualsiasi UI da un sito web: incolla un URL pubblico per un prompt IA di sezione più screenshot full-page opzionale. Gratuito; il testo funziona se la cattura fallisce.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: copia qualsiasi UI / copia sezione UI online—prompt + screenshot opzionale",
      "paragraphs": [
        "**TL;DR —** Per **copiare qualsiasi UI** o **copiare una sezione UI online** senza ricostruire l'intera pagina, incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), genera un prompt di testo pronto per l'AI più uno screenshot opzionale a pagina intera, quindi indica a Cursor, v0, Lovable o Bolt quale banda implementare—navbar, hero, pricing, footer, griglia di funzionalità o FAQ—e cosa ignorare. Gratuito, senza login. Se l'acquisizione fallisce, il **prompt di testo funziona comunque**. Preferisci un redesign a pagina intera? Vedi [Riprogettazione sito web con IA da URL](/blog/redesign-website-with-ai-prompt).",
        "Questo è diverso da un **clone di web app** a schermo intero o da una **ricostruzione di landing page** completa. Quelle guide congelano molte regioni contemporaneamente. Qui congeli **un confine di componente**, in modo che il modello produca un pezzo riutilizzabile invece di una bozza di pagina estesa.",
        "Cloni a pagina intera: [Clonare un'app web: copia qualsiasi UI con l'AI](/blog/clone-web-app-ui-with-ai). Screenshot vs. brief testuale: [Solo screenshot vs. URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Mappatura shadcn/ui + Tailwind: [URL a prompt shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Basi di estrazione: [Come trasformare un sito web in un prompt AI](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Perché i prompt con ambito di sezione superano i generici “copia qualsiasi UI”?",
      "paragraphs": [
        "Una richiesta vaga come “copia qualsiasi UI” o “copia interfaccia online” spesso produce una pagina intera di schede inventate. Un prompt con ambito di sezione nomina la **regione**, elenca **etichette e struttura** dall'esportazione di LinkToPrompt e dichiara gli **obiettivi non prioritari** (nessun footer, nessuna autenticazione, nessuna seconda banda CTA).",
        "Costruttori come v0 e Lovable rispondono meglio anche a brief di dimensioni di componente. Cursor e Bolt gestiscono specifiche più ampie, ma una sezione per passaggio si revisiona comunque più velocemente e mantiene piccole le differenze.",
        "Limiti onesti del prodotto: LinkToPrompt legge **HTML pubblico**, non esegue completamente app pesanti in JavaScript e non memorizza URL, prompt o screenshot lato server. OpenAI elabora il contenuto estratto per il prompt di testo; gli screenshot non vengono inviati a OpenAI da LinkToPrompt."
      ],
      "bullets": [
        "Una sezione per il primo prompt (navbar **o** hero **o** pricing—non tutti e tre)",
        "Markdown di LinkToPrompt modificato come prova; il tuo stack/obiettivi non prioritari in cima",
        "Screenshot opzionale a pagina intera solo per la spaziatura/peso di quella banda",
        "Criteri di accettazione che menzionano solo le etichette di quella sezione"
      ]
    },
    {
      "heading": "Come si genera un brief di pagina e si estrae una banda UI?",
      "paragraphs": [
        "Apri [/#tool](/#tool). Incolla un **URL pubblico http(s)**. Usa **Rebuild** quando hai bisogno dell'ordine delle regioni, delle CTA e di etichette simili a campi; usa **Design** quando hai bisogno principalmente dei ruoli di colore/tipo per la stessa banda. Scegli lo strumento di destinazione in cui incollerai successivamente.",
        "Genera, scarica lo screenshot opzionale quando appare, quindi **modifica il markdown**: elimina le bande che non stai clonando in questo turno. Mantieni le intestazioni, le etichette dei pulsanti e gli elementi annidati della sezione scelta. Aggiungi un'intestazione di ambito su una riga: “Implementa solo l'intestazione del sito / la navigazione fissa. Ignora l'hero e ciò che segue.”",
        "Se l'esportazione è scarna perché la sezione è renderizzata lato client, annota tu stesso gli elementi mancanti dallo screenshot o da una rapida ispezione visiva—non inventare prezzi della concorrenza o testimonianze. Maggiori informazioni sull'abbinamento degli artefatti: [Screenshot a prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Cosa includere in un prompt per copiare la UI di una navbar / intestazione?",
      "paragraphs": [
        "Elenca il **trattamento del logo** (wordmark testuale vs. segnaposto immagine), le **etichette di navigazione principali in ordine**, i **link di utilità** (Login, Docs) e il testo della **CTA principale**. Indica se la barra è fissa e se la versione mobile utilizza un drawer a hamburger.",
        "Gli obiettivi non prioritari contano: “Nessuna ricerca. Nessun selettore di lingua. Nessun mega-menu—solo link piatti.” Altrimenti gli agenti aggiungono elementi che non hai mai richiesto.",
        "In Cursor, chiedi `components/site-header.tsx` (o equivalente) e un piccolo array `navItems` di mock. In v0/Lovable/Bolt, nomina la schermata “Solo intestazione” e incolla il blocco LinkToPrompt tagliato sotto un'intestazione `## Reference header`."
      ],
      "bullets": [
        "Stringhe esatte delle etichette di navigazione dall'esportazione",
        "Comportamento desktop vs. mobile in una frase ciascuno",
        "Etichetta del pulsante CTA e se è outline o solido",
        "Fermati quando etichette e ordine corrispondono; perfeziona la spaziatura in un secondo momento"
      ]
    },
    {
      "heading": "Come si copia un hero, una tabella prezzi o un footer con l'AI?",
      "paragraphs": [
        "**Hero:** Riformula **H1, sottotitolo, CTA principale, CTA secondaria** dall'esportazione pulita. Descrivi il tipo di ancoraggio visivo (foto del prodotto, illustrazione, pannello astratto)—non “bella immagine a destra.” Indica la larghezza del contenuto e l'impilamento: “Due colonne su `lg`, impilate su mobile; riga CTA sotto il sottotitolo.”",
        "**Pricing:** Elenca i nomi dei piani, le stringhe dei prezzi come mostrato (o contrassegna come segnaposto da riscrivere), le righe delle funzionalità e quale piano è evidenziato. Proibisci sconti inventati, badge “più popolare” o conteggi di recensioni falsi a meno che non appaiano nel tuo prompt modificato.",
        "**Footer:** Raggruppa le colonne di link per intestazione, annota se c'è un campo newsletter (sì/no) e i segnaposto delle icone social. Limita il numero di colonne in modo che gli agenti non inventino una profondità della sitemap.",
        "Per colore/tipo a livello di token, aggiungi un breve estratto in modalità Design o consulta [Copia colori e font del sito web con l'AI](/blog/copy-website-design-system-ai). Landing page di conversione complete: [Prompt per landing page per strumenti di codifica AI](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "Come incollare in Cursor, v0, Lovable o Bolt?",
      "paragraphs": [
        "**Cursor:** Salva la sezione tagliata come `docs/reference-header.md` (o hero/pricing/footer), @-menzionala e richiedi un singolo confine di file. Iterare con liste di controllo delle etichette, non “rendilo più carino.” Abitudini specifiche di Cursor: [Come clonare un sito web con Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Incolla una breve riga di stack + il riferimento a sezione singola. Chiedi un'esportazione di componente. Rilancia con una nota ritagliata dallo screenshot se la spaziatura si sposta.",
        "**Lovable / Bolt:** Inquadra la sezione come una regione dello schermo nominata con soli dati mock. Disabilita i template di autenticazione/fatturazione se hai bisogno solo della UI. Percorso di incolla del builder per pagine intere: [Sito web a prompt Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Tra gli strumenti, aggiungi condizioni di stop da [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools) in modo che l'agente non si espanda nelle sezioni adiacenti."
      ]
    },
    {
      "heading": "Flussi di lavoro correlati",
      "paragraphs": [
        "Hai bisogno dell'intera schermata invece di una singola banda? Vedi [Clonare un'app web: copia qualsiasi UI con l'AI](/blog/clone-web-app-ui-with-ai) o il [modello di prompt per clonare un'app web](/blog/web-app-clone-prompt-template). Preferisci i primitivi shadcn/ui? Vedi [URL a prompt shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Preferisci una specifica di prodotto prima della UI? Vedi [Sito web a PRD](/blog/website-to-prd-prompt).",
        "Confronto tra brief solo immagine vs. HTML: [Solo screenshot vs. URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Handoff degli agenti: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Acquisizioni gratuite: [Screenshot del mio sito web / acquisizione a pagina intera](/blog/full-page-website-screenshot-free). Sfoglia il [Blog](/blog), o apri [LinkToPrompt](https://www.linktoprompt.com/en) per generare un prompt di sezione ora."
      ]
    }
  ],
  "faq": [
    {
      "question": "Come si copia una sezione UI da un sito web con l'AI?",
      "answer": "Incolla un URL pubblico in LinkToPrompt, genera un prompt di testo pronto per l'AI più uno screenshot opzionale a pagina intera, elimina ogni sezione che non stai ricostruendo e incolla il brief tagliato in Cursor, v0, Lovable o Bolt con un'istruzione esplicita “implementa solo questa banda”. Allega lo screenshot per un riferimento visivo quando disponibile."
    },
    {
      "question": "Cosa significa “copia UI” o “copia interfaccia online” qui?",
      "answer": "Significa generare un prompt AI con ambito di sezione da un URL di un sito web pubblico—navbar, hero, pricing, footer o simili—quindi ricostruire quella banda nel tuo stack. Non è un cloner di pixel one-click e non concede diritti sugli asset di marca di un'altra azienda."
    },
    {
      "question": "Cos'è LinkToPrompt?",
      "answer": "LinkToPrompt è uno strumento web gratuito che trasforma qualsiasi URL di sito web pubblico in un prompt di testo pronto per l'AI (spesso includendo dettagli strutturati del sistema di design) più uno screenshot opzionale a pagina intera. Non è richiesto alcun login e non memorizza URL, prompt o screenshot lato server."
    },
    {
      "question": "Posso copiare separatamente una navbar, un hero, una tabella prezzi o un footer?",
      "answer": "Sì. Tratta ciascuno come un proprio passaggio di prompt con i propri criteri di accettazione. Mescolare diverse bande in un primo messaggio di solito ricrea una bozza di pagina intera e rallenta la revisione."
    },
    {
      "question": "LinkToPrompt fornisce sia un prompt che uno screenshot per una sezione?",
      "answer": "LinkToPrompt restituisce sempre un prompt di testo pronto per l'AI dall'HTML pubblico per la pagina che incolli. Uno screenshot a pagina intera è opzionale e viene mostrato accanto al prompt quando l'acquisizione ha successo—quindi estrai una sezione da quella coppia. Se lo screenshot fallisce, il prompt di testo funziona comunque."
    },
    {
      "question": "È lo stesso di “copia qualsiasi UI” per un'intera web app?",
      "answer": "No. I cloni di app complete o a schermo intero sono trattati nella guida al clone di web app. Questo articolo riguarda un componente o una banda di pagina alla volta, in modo da ottenere una sezione riutilizzabile invece di un intero layout."
    },
    {
      "question": "Cosa succede se la sezione manca dall'estrazione HTML?",
      "answer": "Le sezioni pesanti in JavaScript potrebbero non apparire nell'HTML iniziale. Preferisci un URL pubblico più statico, o elenca manualmente le etichette visibili dallo screenshot prima di inviare il prompt allo strumento di codifica."
    },
    {
      "question": "LinkToPrompt è gratuito per questo flusso di lavoro?",
      "answer": "Sì. Puoi incollare un URL pubblico sullo strumento della homepage senza un account. Si applicano limiti di frequenza per IP; il prodotto non memorizza i tuoi URL, prompt o screenshot lato server."
    }
  ]
};

export default translation;
