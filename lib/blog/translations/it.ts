import type { BlogLocaleTranslations } from "./types";

const translations: BlogLocaleTranslations = {
  "clone-web-app-ui-with-ai": {
    title: "Clone app Web: copia qualsiasi interfaccia utente con AI (prompt + screenshot)",
    description: "Clona l'interfaccia utente di un'app Web con l'intelligenza artificiale: trasforma un URL pubblico in un prompt di ricostruzione più uno screenshot opzionale a pagina intera, quindi incollalo in Cursor, Copilot, v0, Lovable o Bolt. Il testo funziona se l'acquisizione fallisce.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Risposta breve: clona/copia l'app Web qualsiasi interfaccia utente da un URL",
        paragraphs: ["Un **web app clone** che ti consente di **copy any UI with AI** inizia trasformando un URL pubblico in un brief di ricostruzione, quindi incollando le specifiche congelate in Cursor, GitHub Copilot, v0, Lovable o Bolt. Un vago “fai sembrare questa app” fallisce perché i modelli inventano carte e layout generici; un **URL to prompt** più uno screenshot opzionale a tutta pagina fornisce invece struttura, gerarchia, etichette e base visiva."],
      },
      {
        heading: "Preparare il riferimento prima di chiedere",
        paragraphs: ["Scegli prima un **single screen**: home dashboard, pannello delle impostazioni o passaggio di onboarding, non un intero prodotto. LinkToPrompt legge l'HTML pubblico e non esegue completamente shell JS, quindi scegli un URL in cui la copia e la struttura critiche appaiono nel documento iniziale."],
      },
      {
        heading: "Cursor: file, componenti e differenze",
        paragraphs: ["Cursor funziona meglio quando il prompt definisce **file boundaries**. Chiedi `components/sidebar.tsx`, `app/(dashboard)/page.tsx` e `lib/mock-data.ts` nel primo messaggio. Incolla la sezione di ricostruzione LinkToPrompt come un blocco recintato etichettato `reference spec`."],
      },
      {
        heading: "v0: generazione veloce dell'interfaccia utente dalla struttura",
        paragraphs: ["v0 favorisce l'uscita **component-level**. Taglia la richiesta di ricostruzione all'eroe, alla griglia delle funzionalità e a un widget interattivo. Metti i token di progettazione in alto (esagono primario, carattere, raggio del bordo). v0 inventerà comunque la spaziatura a meno che tu non citi la \"griglia 8px\" o copi le linee dei token dalla modalità Progettazione."],
      },
      {
        heading: "Lovable e Bolt: shell full-stack",
        paragraphs: ["Lovable e Bolt vogliono **product language**: storie degli utenti, modelli di dati e schermate. Alimenta l'output LinkToPrompt come \"Schermata: Impostazioni\" con i campi enumerati dall'HTML. Associa ogni campo al tipo e ai suggerimenti di convalida che deduci (e-mail, obbligatorio, lunghezza massima)."],
      },
      {
        heading: "Mappatura delle regioni HTML sui componenti",
        paragraphs: ["Leggi l'output di ricostruzione LinkToPrompt come **region list**: intestazione, punti di riferimento principali, lato, modelli di carte ripetuti e cluster di moduli. Disegna un rapido diagramma a scatola su carta o in Excalidraw prima di chiedere: gli agenti rispecchiano la tua scomposizione."],
      },
      {
        heading: "Elenco di controllo condiviso tra gli strumenti",
        paragraphs: ["Confronta **information architecture**: stesso numero di voci di navigazione primarie, stesso ordine di sezione, stessi livelli di intestazione. La scala tipografica e i ruoli dei colori vengono in secondo piano, ma contano comunque per i cloni credibili."],
      },
      {
        heading: "Flussi di lavoro correlati",
        paragraphs: ["Preferisci uno smontaggio della struttura prima della codifica? Vedi [. Hai bisogno di uno scheletro di riempimento? Vedi](/blog/reverse-engineer-website-with-ai)[.](/blog/web-app-clone-prompt-template)"],
      },
    ],
    faq: [
      {
        question: "Cosa significa in questo caso \"clone di app Web\" o \"copia qualsiasi interfaccia utente\" con l'intelligenza artificiale?",
        answer: "Significa trasformare un URL pubblico in un prompt di ricostruzione più uno screenshot opzionale a pagina intera, quindi incollare il brief congelato in Cursor, Copilot, v0, Lovable o Bolt, senza chiedere alla modella di navigare nel sito live senza aiuto.",
      },
      {
        question: "Posso copiare qualsiasi interfaccia utente da un'app Web pubblica con l'intelligenza artificiale?",
        answer: "È possibile generare una richiesta di ricostruzione strutturata da un URL pubblico e utilizzarla come ausilio per la specifica. LinkToPrompt legge solo HTML pubblico; marchi distintivi, loghi e risorse protette richiedono comunque la tua sostituzione, a meno che tu non ne disponga di diritti.",
      },
      {
        question: "È legale clonare l'interfaccia utente di un altro sito?",
        answer: "L'HTML pubblico ti aiuta a descrivere il layout per l'apprendimento e la prototipazione. Il copyright, il marchio commerciale e l'immagine commerciale si applicano ancora ai design distintivi. Utilizza i cloni privatamente per esercitarti o con il marchio originale a meno che tu non abbia il permesso.",
      },
      {
        question: "Perché la mia app con uso intensivo di JS viene estratta in modo inadeguato?",
        answer: "LinkToPrompt non esegue l'ambiente JavaScript completo del browser. Utilizza un URL di marketing statico, una pagina di documenti o aggiungi una copia manuale per le regioni mancanti.",
      },
      {
        question: "Quale strumento è più veloce per una copia perfetta al pixel?",
        answer: "Nessuno garantisce la perfezione dei pixel. v0 è veloce per i componenti; Cursor è più forte per i repository integrati. Aspettatevi una rifinitura manuale della spaziatura e del comportamento reattivo.",
      },
      {
        question: "Dovrei utilizzare la modalità Ricostruisci o Progetta?",
        answer: "Ricostruzione della struttura dei componenti e delle regioni dello schermo; Progettazione di token e gerarchia visiva. Molti team eseguono entrambi e uniscono le sezioni in un unico prompt principale.",
      },
      {
        question: "Come posso evitare infiniti refactoring AI?",
        answer: "Blocca prima la struttura, poi le modifiche visive. Definisci i criteri eseguiti (corrispondenza delle etichette di navigazione, corrispondenze del testo CTA dell'eroe) prima di richiedere regolazioni del colore o dell'ombra.",
      },
      {
        question: "LinkToPrompt fornisce sia un messaggio che uno screenshot?",
        answer: "SÌ. Ogni esecuzione produce un messaggio di testo pronto per l'intelligenza artificiale dall'HTML pubblico. Uno screenshot a pagina intera è facoltativo e viene visualizzato accanto al messaggio una volta completata l'acquisizione. Se lo screenshot fallisce, il messaggio di testo continua a funzionare.",
      },
    ],
  },
  "clone-website-with-claude-code": {
    title: "Clonare un sito web con il codice Claude (prompt URL + screenshot)",
    description: "Clona un sito web con il codice Claude: trasforma un URL pubblico in un prompt AI + screenshot opzionale a pagina intera, quindi ricostruisci il layout per il tuo progetto nel repository.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Perché Claude Il codice necessita di un brief di pagina congelato",
        paragraphs: ["Chiedere al codice Claude di \"clonare questo sito Web\" da un semplice URL spesso si blocca: l'agente potrebbe non recuperare la pagina live nel modo previsto o inventare layout e copia. Un percorso più chiaro è **URL → structured prompt (+ optional full-page screenshot) → ⟦B10⟧ Code**, quindi il modello ottiene etichette, ordine delle sezioni e segnali visivi congelati prima di modificare il repository."],
      },
      {
        heading: "Copyright e ambito: ricostruire il layout, non le risorse del marchio",
        paragraphs: ["Tratta il riferimento come **inspiration for structure**—ordine di sezione, gerarchia e modelli di interazione—per il tuo prodotto. Non inviare loghi, marchi, illustrazioni proprietarie o dichiarazioni di marketing letterali di un'altra azienda come se fossero tuoi."],
      },
      {
        heading: "Passo dopo passo: URL per richiedere + screenshot per il codice Claude",
        paragraphs: ["**1. Pick one public screen.** Scegli una pagina di marketing, una pagina di documenti o un semplice URL di destinazione in cui titoli e CTA appaiono nell'HTML iniziale. Le shell con rendering client pesante possono essere estratte in modo limitato perché LinkToPrompt non esegue completamente il JavaScript della pagina."],
      },
      {
        heading: "Modello di richiesta copia-incolla per il codice Claude",
        paragraphs: ["Incolla questo blocco dopo l'esportazione LinkToPrompt pulita (o unisci l'esportazione sotto l'intestazione \"Specifiche di riferimento\"). Modifica i percorsi e impilali per adattarli al tuo repository."],
      },
      {
        heading: "Claude Codice: come informare l'agente",
        paragraphs: ["Apri il tuo progetto in Claude Codice. Preferisci inserire `references/page-spec.md` (e `references/page.png` quando disponibile) nel repository in modo da poter indirizzare l'agente su percorsi stabili invece di incollare nuovamente ogni turno."],
      },
      {
        heading: "Rivedere l'elenco di controllo prima di definire completata la ricostruzione",
        paragraphs: ["Confronta prima **information architecture**: stesse etichette di navigazione primarie, stesso ordine di sezione, stessi livelli di intestazione del prompt pulito. Quindi controlla la gerarchia visiva rispetto allo screenshot sulla larghezza del desktop indicata nel brief."],
      },
    ],
    faq: [
      {
        question: "Invece Claude Code può semplicemente aprire l'URL live?",
        answer: "Puoi incollare un URL nella chat, ma gli agenti necessitano comunque di una descrizione affidabile della pagina. LinkToPrompt trasforma un URL pubblico in un brief di markdown modificato (e screenshot opzionale) che puoi modificare in git e riutilizzare tra le sessioni.",
      },
      {
        question: "Lo screenshot deve avere successo?",
        answer: "No. LinkToPrompt genera il messaggio di testo anche quando lo screenshot non è disponibile. Allega l'immagine quando ce l'hai; altrimenti procedi con il testo e prendi nota tu stesso delle lacune visive.",
      },
      {
        question: "Quale modalità LinkToPrompt dovrei usare con il codice Claude?",
        answer: "Utilizza Ricostruisci per struttura e CTA; Progettazione di token e gerarchia visiva. Molti team eseguono entrambi e uniscono le sezioni in un unico file di riferimento prima di richiedere il codice Claude.",
      },
      {
        question: "Funzionerà su una SPA ricca di JavaScript?",
        answer: "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre in modo limitato. Preferisci un URL di marketing o di documentazione statico oppure aggiungi manualmente le regioni mancanti prima di informare l'agente.",
      },
      {
        question: "Va bene copiare il marchio di un altro sito?",
        answer: "No. Utilizza il flusso di lavoro per ricostruire il layout e la struttura per il tuo progetto o per l'apprendimento. Sostituisci loghi, marchi e risorse distintive del marchio con i tuoi, a meno che tu non abbia l'autorizzazione.",
      },
    ],
  },
  "clone-website-with-cursor": {
    title: "Clonare un sito web con Cursor (URL gratuito → Prompt + Screenshot)",
    description: "URL gratuito per la richiesta di Cursor: incolla un sito Web pubblico, ottieni un markdown pronto per l'intelligenza artificiale più uno screenshot opzionale a pagina intera, salva entrambi nel repository, quindi ricostruisci una schermata con criteri di accettazione chiari.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Risposta breve: URL gratuito → prompt Cursor (+ screenshot a pagina intera)",
        paragraphs: ["Per **clone a website with ⟦B1⟧** (ricostruzione dell'interfaccia utente, non `git clone`), incolla un URL pubblico in [/](https://www.linktoprompt.com/)[, scegli](/#tool)**Rebuild** (o **Design**), imposta il target su **⟦B2⟧** e genera un brief **free URL-to-prompt** più un **optional full-page screenshot**. Salvali entrambi nel repository, menzionali con @ e ricostruisci una schermata con criteri di accettazione chiari. Chiedere a Cursor di \"clonare questo sito web\" da un semplice URL di solito fallisce: l'agente colma le lacune con layout generici."],
      },
      {
        heading: "Cosa ottieni da un URL pubblico",
        paragraphs: ["LinkToPrompt recupera l'HTML pubblico (con controlli SSRF), estrae segnali come titolo, tag meta/OG, intestazioni, collegamenti di navigazione, pulsanti, moduli, testo visibile entro un budget, alt immagine, colori e caratteri collegati, quindi chiede a OpenAI di modellare un prompt raffinato per la tua modalità e strumento di destinazione."],
      },
      {
        heading: "Passo dopo passo: URL al prompt Cursor + screenshot",
        paragraphs: ["**1. Pick one screen.** Scegli una singola pagina pubblica (eroe di destinazione, prezzi o impostazioni) e non un intero prodotto. Open [and paste the URL.](/#tool)"],
      },
      {
        heading: "Come fornire il briefing a Cursor in modo che il clone rimanga sui binari",
        paragraphs: ["Nome **file boundaries** in primo piano: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Incolla o collega con @ la sezione di ricostruzione LinkToPrompt come `reference spec` recintata. Di' a Cursor che il ribasso è normativo per **labels and section order**; lo screenshot (se allegato) è normativo per **spacing, alignment, and visual weight** e vieta di inventare testimonianze, parametri o prezzi non presenti nel testo."],
      },
      {
        heading: "Modalità Ricostruisci vs Progettazione all'interno di un thread Cursor",
        paragraphs: ["Esegui **Rebuild** quando hai bisogno di regioni componenti e copia CTA. Run **Design** when the first pass looks structurally right but colors, type roles, or spacing feel off—then paste a short token block into the same Cursor thread. Molti team uniscono entrambe le esportazioni in un unico `page-spec.md` prima di richiedere il codice."],
      },
      {
        heading: "Rivedi la lista di controllo prima di chiamare il clone finito",
        paragraphs: ["Confronta **information architecture**: stesse etichette di navigazione primarie, stesso ordine di sezione, stessi livelli di intestazione del prompt pulito. Quindi controlla la gerarchia visiva rispetto allo screenshot sulla larghezza del desktop indicata nel brief."],
      },
      {
        heading: "Flussi di lavoro correlati",
        paragraphs: ["Preferisci altri agenti? Vedi [,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[o](/blog/clone-website-with-windsurf-replit-agent)[. Costruire in Lovable, Bolt o v0? Vedi](/blog/clone-website-with-gemini)[. Vuoi spostare un'anteprima Lovable/Bolt/v0 nell'App Router? Vedi](/blog/website-to-lovable-bolt-⟦B3⟧-prompt)[. Modernizzare il tuo sito? Vedi](/blog/lovable-to-nextjs-prompt)[.](/blog/redesign-website-with-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "Come posso clonare un sito Web con Cursor (rispetto alla clonazione di un repository git)?",
        answer: "Clonare un sito web in Cursor significa ricostruire una pagina pubblica da un prompt strutturato, senza eseguire git clone. Genera un brief URL per il prompt (e uno screenshot opzionale) con LinkToPrompt, salvalo nel tuo repository, menzionalo con @ e chiedi a Cursor di implementare una schermata con criteri di accettazione chiari.",
      },
      {
        question: "Che cos'è un prompt di clonazione Cursor o un prompt di clonazione di un sito Web?",
        answer: "Si tratta di un riassunto di markdown congelato e pronto per l'intelligenza artificiale (più uno screenshot opzionale dell'intera pagina) che descrive le etichette, le sezioni e il layout di una pagina pubblica in modo che Cursor possa copiare/ricostruire lo schermo senza indovinare da un semplice URL.",
      },
      {
        question: "Cursor può aprire l'URL live invece di utilizzare LinkToPrompt?",
        answer: "Puoi incollare un URL nella chat, ma Cursor necessita comunque di una descrizione affidabile della pagina. LinkToPrompt trasforma un URL pubblico in un brief di markdown modificato (e screenshot opzionale) che puoi modificare in git e @-mention in modo coerente.",
      },
      {
        question: "Lo screenshot deve avere esito positivo per il flusso di lavoro Cursor?",
        answer: "No. LinkToPrompt genera il messaggio di testo anche quando lo screenshot non è disponibile. Allega l'immagine quando ce l'hai; altrimenti procedi con il testo e prendi nota tu stesso delle lacune visive.",
      },
      {
        question: "Quale modalità LinkToPrompt dovrei usare per clonare in Cursor?",
        answer: "Utilizza Ricostruisci per struttura e CTA; Progettazione di token e gerarchia visiva. Molti team eseguono entrambi e uniscono le sezioni in un unico file di riferimento prima di richiedere Cursor.",
      },
      {
        question: "Funzionerà su una SPA ricca di JavaScript?",
        answer: "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre in modo limitato. Preferisci un URL di marketing o di documenti statico oppure aggiungi manualmente le regioni mancanti prima di inviare il briefing a Cursor.",
      },
      {
        question: "È legale clonare il design di un altro sito in Cursor?",
        answer: "L'utilizzo di una pagina pubblica come specifica di apprendimento o di prototipazione è comune, ma si applicano comunque copyright, marchi e veste commerciale. Ricostruisci con il tuo marchio, a meno che tu non abbia il permesso di riutilizzare design o risorse distintivi.",
      },
      {
        question: "LinkToPrompt fornisce sia un messaggio che uno screenshot per Cursor?",
        answer: "SÌ. Ottieni un messaggio di testo pronto per l'intelligenza artificiale dall'HTML pubblico e uno screenshot opzionale a pagina intera da scaricare. Se lo screenshot non è disponibile, il messaggio di testo funziona ancora per i flussi di lavoro con @menzione in Cursor.",
      },
    ],
  },
  "clone-website-with-gemini": {
    title: "Clonare un sito web con Gemini / Google AI Studio",
    description: "Clona un sito web con Gemini: incolla un URL in LinkToPrompt, copia il prompt AI e lo screenshot opzionale a pagina intera, quindi ricostruisci in Gemini o AI Studio.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Risposta breve: URL da richiedere, quindi Gemini",
        paragraphs: ["Per **clone a website with ⟦B1⟧** (o Google AI Studio / Gemini CLI) utilizzando un flusso di lavoro URL-to-prompt: incolla un URL pubblico in [(o](https://www.linktoprompt.com/)[), copia il prompt di testo pronto per l'intelligenza artificiale generato e lo screenshot opzionale a pagina intera, quindi fornisci entrambi a Gemini e chiedigli di ricostruire una schermata per il tuo prodotto. Un semplice messaggio \"clona questo sito\" lascia il modello a indovinare etichette e layout; un brief congelato lo mantiene con i piedi per terra.](/#tool)"],
      },
      {
        heading: "Copyright e marchi: ricostruire modelli, non asset del marchio",
        paragraphs: ["Utilizza un sito di riferimento per **learn layout and information architecture**—ordine delle sezioni, gerarchia, modelli di interazione—per il tuo prodotto. Non inviare loghi, marchi, illustrazioni proprietarie o dichiarazioni di marketing letterali di un'altra azienda come se fossero tuoi."],
      },
      {
        heading: "Passo dopo passo: incolla l'URL → prompt (+ screenshot) → Gemini",
        paragraphs: ["**1. Pick one public screen.** Scegli una pagina di marketing, una pagina di documenti o un semplice URL di destinazione in cui titoli e CTA appaiono nell'HTML iniziale. Le shell con rendering client pesante possono essere estratte in modo limitato perché LinkToPrompt non esegue completamente il JavaScript della pagina."],
      },
      {
        heading: "App Gemini, Google AI Studio e Gemini CLI",
        paragraphs: ["**⟦B1⟧ app**: incolla la sezione di ricostruzione LinkToPrompt, quindi allega lo screenshot a pagina intera se la tua chat supporta le immagini. Guidare con le istruzioni: considerare il ribasso come normativo per le etichette e l'ordine delle sezioni; utilizzare l'immagine per la spaziatura e il peso visivo; vietare di inventare testimonianze, parametri o prezzi non presenti nel testo."],
      },
      {
        heading: "Può seguire il brief copia-incolla Gemini",
        paragraphs: ["Incolla questo blocco dopo l'esportazione LinkToPrompt pulita (o unisci l'esportazione in \"Specifiche di riferimento\"). Regola stack e percorsi per adattarli al tuo progetto."],
      },
      {
        heading: "Suggerimenti per un buon ciclo di iterazione",
        paragraphs: ["Separare i passaggi **structure** dai passaggi **visual**. I primi titoli della corrispondenza, CTA e conteggi delle carte fino al ribasso; quindi regola la spaziatura e il colore rispetto allo screenshot. Mescolare entrambi in ogni messaggio invita a riscrivere il layout di lavoro."],
      },
      {
        heading: "Flussi di lavoro correlati",
        paragraphs: ["Preferisci un agente IDE invece della chat? Vedi [o](/blog/clone-website-with-cursor)[. Preferisci il codice Claude o Windsurf? Vedi](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "Gemini può invece semplicemente aprire l'URL live?",
        answer: "Puoi incollare un URL nella chat quando sono disponibili funzionalità di navigazione o recupero, ma i risultati variano in base al prodotto e alle norme. LinkToPrompt trasforma un URL pubblico in un brief di markdown modificato (e screenshot facoltativo) che puoi riutilizzare in modo coerente nelle sessioni dell'app Gemini, AI Studio o della CLI.",
      },
      {
        question: "Lo screenshot deve avere successo?",
        answer: "No. LinkToPrompt genera il messaggio di testo anche quando lo screenshot non è disponibile. Allega l'immagine quando ce l'hai; altrimenti procedi con il testo e prendi nota tu stesso delle lacune visive.",
      },
      {
        question: "Quale modalità LinkToPrompt dovrei usare per Gemini?",
        answer: "Utilizza Ricostruisci per struttura e CTA; Design per token e gerarchia visiva; Contesto in cui è necessario solo il testo della pagina per l'analisi. Molti flussi di lavoro eseguono Ricostruisci e progetta, quindi uniscono le sezioni prima di incollarle in Gemini.",
      },
      {
        question: "Google AI Studio è diverso dall'app Gemini per questo flusso di lavoro?",
        answer: "Entrambi possono accettare un brief LinkToPrompt incollato. AI Studio viene spesso utilizzato per istruzioni e iterazioni strutturate più lunghe; l'app Gemini è comoda per chat multimodali veloci quando è disponibile l'allegato immagine. Il brief e la checklist di accettazione rimangono gli stessi.",
      },
      {
        question: "È come copiare il marchio di un altro sito?",
        answer: "No. Utilizza il flusso di lavoro per ricostruire il layout e la struttura per il tuo progetto o per l'apprendimento. Sostituisci loghi, marchi e risorse distintive del marchio a meno che tu non abbia il permesso.",
      },
      {
        question: "Funzionerà su una SPA ricca di JavaScript?",
        answer: "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre in modo limitato. Preferisci un URL di marketing o di documenti statico oppure aggiungi manualmente le regioni mancanti prima di inviare il briefing a Gemini.",
      },
    ],
  },
  "clone-website-with-github-copilot": {
    title: "Come clonare un sito web con GitHub Copilot (modalità agente)",
    description: "Clona un sito web con la modalità agente GitHub Copilot in VS Code: incolla un URL in LinkToPrompt, copia il prompt (+ screenshot opzionale), quindi ripeti in Copilot.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Risposta breve: URL da richiedere, quindi modalità agente Copilot",
        paragraphs: ["Per **clone a website with ⟦B3⟧ ⟦B1⟧ (agent mode)** utilizzando un flusso di lavoro URL-to-prompt: incolla un URL pubblico in [(o](https://www.linktoprompt.com/)[), copia il prompt di testo pronto per l'intelligenza artificiale generato e lo screenshot opzionale a pagina intera, quindi assegna questi artefatti a Copilot in](/#tool)**agent mode** in VS Code e ripeti. Una semplice chat \"clona questo sito\" lascia l'agente a indovinare etichette e layout; un brief congelato lo mantiene con i piedi per terra."],
      },
      {
        heading: "Copyright e marchi: ricostruire modelli, non asset del marchio",
        paragraphs: ["Utilizza un sito di riferimento per **learn layout and information architecture**—ordine delle sezioni, gerarchia, modelli di interazione—per il tuo prodotto. Non inviare loghi, marchi, illustrazioni proprietarie o dichiarazioni di marketing letterali di un'altra azienda come se fossero tuoi."],
      },
      {
        heading: "Passo dopo passo: incolla l'URL → prompt (+ screenshot) → Copilot",
        paragraphs: ["**1. Pick one public screen.** Scegli una pagina di marketing, una pagina di documenti o un semplice URL di destinazione in cui titoli e CTA appaiono nell'HTML iniziale. Le shell con rendering client pesante possono essere estratte in modo limitato perché LinkToPrompt non esegue completamente il JavaScript della pagina."],
      },
      {
        heading: "GitHub Copilot modalità agente: come eseguire il loop",
        paragraphs: ["In VS Code, apri la visualizzazione Chat Copilot e seleziona **Agent** dal menu a discesa agenti/modalità (le etichette possono cambiare; controlla i documenti GitHub Copilot attuali se la tua interfaccia utente è diversa). La modalità agente è progettata per il lavoro in più fasi: può eseguire ricerche nell'area di lavoro, proporre modifiche ai file ed eseguire comandi del terminale approvati fino al completamento dell'attività o al reindirizzamento."],
      },
      {
        heading: "Suggerimenti per un buon ciclo di iterazione",
        paragraphs: ["Separare i passaggi **structure** dai passaggi **visual**. I primi titoli della corrispondenza, CTA e conteggi delle carte fino al ribasso; quindi regola la spaziatura e il colore rispetto allo screenshot. Mescolare entrambi in ogni messaggio invita a riscrivere il layout di lavoro."],
      },
      {
        heading: "Flussi di lavoro correlati",
        paragraphs: ["Preferisci abitudini di @menzione specifiche di Cursor? Vedi [. Preferisci il codice Claude o Windsurf? Vedi](/blog/clone-website-with-cursor)[e](/blog/clone-website-with-claude-code)[. Preferisci Gemini? Vedi](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "Copilot può invece semplicemente aprire l'URL live?",
        answer: "Puoi incollare un URL nella chat, ma gli agenti necessitano comunque di una descrizione affidabile della pagina. LinkToPrompt trasforma un URL pubblico in un brief di markdown modificato (e screenshot opzionale) che puoi modificare in git e allegare in modo coerente.",
      },
      {
        question: "Lo screenshot deve avere successo?",
        answer: "No. LinkToPrompt genera il messaggio di testo anche quando lo screenshot non è disponibile. Allega l'immagine quando ce l'hai; altrimenti procedi con il testo e prendi nota tu stesso delle lacune visive.",
      },
      {
        question: "Quale modalità LinkToPrompt devo utilizzare per la modalità agente Copilot?",
        answer: "Utilizza Ricostruisci per struttura e CTA; Progettazione di token e gerarchia visiva. Molti flussi di lavoro eseguono entrambi e uniscono le sezioni in un unico file di riferimento prima di richiedere Copilot.",
      },
      {
        question: "È come copiare il marchio di un altro sito?",
        answer: "No. Utilizza il flusso di lavoro per ricostruire il layout e la struttura per il tuo progetto o per l'apprendimento. Sostituisci loghi, marchi e risorse distintive del marchio a meno che tu non abbia il permesso.",
      },
      {
        question: "Funzionerà su una SPA ricca di JavaScript?",
        answer: "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre in modo limitato. Preferisci un URL di marketing o di documenti statico oppure aggiungi manualmente le regioni mancanti prima di inviare il briefing a Copilot.",
      },
    ],
  },
  "clone-website-with-lovable": {
    title: "Clonare un sito web con Lovable (URL → Lovable Prompt + Screenshot)",
    description: "Clona un sito web con Lovable: incolla un URL pubblico in LinkToPrompt, genera un prompt Markdown pronto per Lovable più uno screenshot opzionale a pagina intera, quindi ricostruisci sezione per sezione in lovable.dev.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Risposta breve: URL → prompt Lovable (+ screenshot)",
        paragraphs: ["Per **clone a website with ⟦B2⟧** (lovable.dev), incolla un URL pubblico in [(o](https://www.linktoprompt.com/)[), scegli la modalità](/#tool)**Rebuild this web app** o **Copy the design**, imposta lo strumento di destinazione su **⟦B3⟧**, quindi copia il prompt Markdown pronto per l'intelligenza artificiale. Incolla il brief in Lovable e facoltativamente allega lo screenshot a pagina intera di LinkToPrompt nello stesso turno di chat per la fedeltà del layout. Ripeti sezione per sezione (navbar, hero, prezzi, dashboard), mantieni le regole del prodotto in Lovable Knowledge quando il progetto lo supporta, quindi perfeziona con le risposte all'elenco di controllo, senza chiedere vaghe \"avvicinalo\"."],
      },
      {
        heading: "Perché un flusso di lavoro dedicato Lovable è meglio di un vago \"clona questo URL\"",
        paragraphs: ["Lovable è forte nelle app basate sulla chat e nei proiettili di atterraggio. Non esegue la scansione in modo affidabile di un concorrente dal vivo durante la chat. Consegnandogli un'esportazione LinkToPrompt (struttura, stringhe CTA e immagine opzionale a pagina intera) si trasforma \"crea qualcosa di simile\" in un brief di ricostruzione radicato."],
      },
      {
        heading: "Passo dopo passo: incolla l'URL → prompt Lovable → ricostruisci",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Apri [. Utilizza una pagina in cui la copia critica si trova nell'HTML iniziale, non una dashboard di solo accesso.](/#tool)"],
      },
      {
        heading: "Suggerimenti sezione per sezione per Lovable",
        paragraphs: ["Inizia con un obiettivo su una riga, quindi il blocco LinkToPrompt Ricostruisci (e Design opzionale). Esempio: \"Ricostruisci questa singola schermata di marketing come demo con dati fittizi. Reagisci + Tailwind. Nessuna autenticazione. Non inventare testimonianze, metriche o premi\"."],
      },
      {
        heading: "Lovable Suggerimenti sulla conoscenza e sul contesto",
        paragraphs: ["Tratta Lovable Conoscenza (o qualsiasi istruzione di progetto persistente) come il luogo per **durable constraints**: stack, regole sui dati fittizi, voce del marchio e \"non inventare mai prove sociali\". Conserva l'esportazione **page-specific** LinkToPrompt nella chat (o in un file bloccato) in modo che la Conoscenza rimanga breve e riutilizzabile su tutti gli schermi."],
      },
      {
        heading: "Limitazioni oneste",
        paragraphs: ["LinkToPrompt legge **public HTML only**. Le pagine autenticate, i paywall e gli URL localhost non rientrano nell'ambito. Gli SPA con uso intensivo di JavaScript potrebbero eseguire un'estrazione scarsa perché la pagina JS non viene eseguita completamente: preferisci un URL di marketing o di documenti statico oppure aggiungi manualmente le regioni mancanti prima di incollarle in Lovable."],
      },
    ],
    faq: [
      {
        question: "Come faccio a clonare un sito web con Lovable utilizzando un URL?",
        answer: "Incolla un URL pubblico in LinkToPrompt, scegli Ricostruisci o Copia il design, imposta lo strumento di destinazione su Lovable, copia il prompt Markdown (e lo screenshot facoltativo a pagina intera), incolla in Lovable, quindi ripeti sezione per sezione con le risposte dell'elenco di controllo.",
      },
      {
        question: "Cos'è il prompt di clonazione del sito web lovable.dev?",
        answer: "Si tratta di un brief Markdown pronto per l'intelligenza artificiale: struttura, etichette e suggerimenti di layout dall'HTML pubblico, opzionalmente abbinato a uno screenshot a pagina intera. Incolli quel brief congelato in Lovable invece di sperare che la modella possa navigare nel sito live durante la chat.",
      },
      {
        question: "Dovrei usare Ricostruisci o Copia il disegno per Lovable?",
        answer: "Utilizza Ricostruisci per ordine di sezione, regioni e CTA. Utilizzare Copia il disegno per colori, tipo e spaziatura. Molti flussi di lavoro eseguono entrambi e uniscono le sezioni prima di incollarle in Lovable.",
      },
      {
        question: "Devo allegare lo screenshot a pagina intera in Lovable?",
        answer: "No. Il prompt di testo viene generato autonomamente dall'HTML pubblico. Allegare lo screenshot nello stesso turno di chat Lovable aiuta la fedeltà del layout quando l'acquisizione riesce. Se l'immagine non è disponibile, continua con il messaggio di testo.",
      },
      {
        question: "Come dovrei utilizzare Lovable Knowledge con un'esportazione LinkToPrompt?",
        answer: "Inserisci regole durevoli nella Conoscenza (stack, dati fittizi, nessuna testimonianza inventata). Mantieni il markdown LinkToPrompt specifico della pagina nella chat in modo che ogni schermo rimanga a terra senza gonfiare la Conoscenza.",
      },
      {
        question: "Funzionerà su una SPA ricca di JavaScript o su una pagina autorizzata?",
        answer: "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre in modo limitato. Le pagine autorizzate non rientrano nell'ambito. Preferisci un URL di marketing o di documenti pubblico oppure aggiungi manualmente le regioni mancanti.",
      },
      {
        question: "È uguale alla guida comparativa Bolt / Lovable / v0?",
        answer: "No. Questa guida confronta Bolt, Lovable e v0 per la creazione di app e negozi. Questo articolo è un flusso di lavoro Lovable dedicato: LinkToPrompt → Lovable prompt (+ screenshot) → iterazione della sezione → handoff Next.js opzionale.",
      },
    ],
  },
  "clone-website-with-v0": {
    title: "Clonare un sito web con v0 (URL → v0 Prompt + Screenshot)",
    description: "Clona un sito web con v0: incolla un URL pubblico in LinkToPrompt, genera un prompt Markdown pronto per v0 più uno screenshot opzionale a pagina intera, quindi ricostruisci con Tailwind e shadcn/ui.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Risposta breve: URL → prompt v0 (+ screenshot)",
        paragraphs: ["Per **clone a website with ⟦B2⟧** (generatore dell'interfaccia utente di Vercel), incolla un URL pubblico in [(o](https://www.linktoprompt.com/)[), scegli la modalità](/#tool)**Rebuild this web app** o **Copy the design**, imposta lo strumento di destinazione su **⟦B3⟧**, quindi copia il prompt Markdown pronto per AI. Incolla il brief in v0 e facoltativamente allega lo screenshot a pagina intera di LinkToPrompt nella stessa finestra di messaggio per la fedeltà del layout. Itera sezione per sezione (navbar, hero, prezzi, dashboard) con Tailwind + shadcn/ui, quindi esporta o installa in un progetto App Router Next.js."],
      },
      {
        heading: "Perché un flusso di lavoro dedicato v0 è meglio di un vago \"clona questo URL\"",
        paragraphs: ["v0 è efficace nell'interfaccia utente delle dimensioni di un componente con le impostazioni predefinite Tailwind e shadcn/ui. Non esegue la scansione in modo affidabile di un concorrente dal vivo durante la chat. Consegnandogli un'esportazione LinkToPrompt (struttura, stringhe CTA e immagine opzionale a pagina intera) si trasforma \"crea qualcosa di simile\" in un brief di ricostruzione radicato."],
      },
      {
        heading: "Passo dopo passo: incolla l'URL → v0 prompt → ricostruisci → Next.js",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Apri [. Utilizza una pagina in cui la copia critica si trova nell'HTML iniziale, non una dashboard di solo accesso.](/#tool)"],
      },
      {
        heading: "Suggerimenti per il perfezionamento rapido di Tailwind + shadcn/ui in v0",
        paragraphs: ["Inizia con un'intestazione di stack di una riga, quindi il blocco LinkToPrompt Ricostruisci (e Design opzionale). Esempio: \"Schermata di marketing singola. Next.js Router app. Tailwind CSS. Preferisci shadcn/ui. Solo dati fittizi. Non inventare testimonianze, metriche o premi\"."],
      },
      {
        heading: "Limitazioni oneste",
        paragraphs: ["LinkToPrompt legge **public HTML only**. Le pagine autenticate, i paywall e gli URL localhost non rientrano nell'ambito. Gli SPA con uso intensivo di JavaScript potrebbero eseguire un'estrazione scarsa perché la pagina JS non viene eseguita completamente: preferisci un URL di marketing o di documenti statico oppure aggiungi manualmente le regioni mancanti prima di incollarle in v0."],
      },
    ],
    faq: [
      {
        question: "Come faccio a clonare un sito web con v0 utilizzando un URL?",
        answer: "Incolla un URL pubblico in LinkToPrompt, scegli Ricostruisci o Copia il design, imposta lo strumento di destinazione su v0, copia il prompt Markdown (e lo screenshot facoltativo a pagina intera), incolla in v0, ripeti con Tailwind e shadcn/ui, quindi esporta in un progetto App Router Next.js.",
      },
      {
        question: "Che cos'è un prompt di clonazione del sito Web v0.dev?",
        answer: "Si tratta di un brief Markdown pronto per l'intelligenza artificiale: struttura, etichette e suggerimenti di layout dall'HTML pubblico, opzionalmente abbinato a uno screenshot a pagina intera. Incolli quel brief congelato in v0 invece di sperare che la modella possa navigare nel sito live durante la chat.",
      },
      {
        question: "Dovrei usare Ricostruisci o Copia il disegno per v0?",
        answer: "Utilizza Ricostruisci per ordine di sezione, regioni e CTA. Utilizzare Copia il disegno per colori, tipo e spaziatura. Molti flussi di lavoro eseguono entrambi e uniscono le sezioni prima di incollarle in v0.",
      },
      {
        question: "Devo allegare lo screenshot a pagina intera in v0?",
        answer: "No. Il prompt di testo viene generato autonomamente dall'HTML pubblico. Allegare lo screenshot all'interno della finestra di messaggio di v0 aiuta la fedeltà del layout quando l'acquisizione ha esito positivo. Se l'immagine non è disponibile, continua con il messaggio di testo.",
      },
      {
        question: "Posso trasformare l'URL di un sito web in una ricostruzione v0 shadcn/Tailwind?",
        answer: "SÌ. Genera un brief LinkToPrompt mirato a v0, chiedi a v0 i componenti Tailwind + shadcn/ui che corrispondono alle etichette e alla gerarchia del prompt, quindi esporta nel repository del router app Next.js. Sostituisci il marchio di terze parti prima della spedizione.",
      },
      {
        question: "Funzionerà su una SPA ricca di JavaScript o su una pagina autorizzata?",
        answer: "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre in modo limitato. Le pagine autorizzate non rientrano nell'ambito. Preferisci un URL di marketing o di documenti pubblico oppure aggiungi manualmente le regioni mancanti.",
      },
      {
        question: "È uguale alla guida comparativa Bolt / Lovable / v0?",
        answer: "No. Questa guida confronta Bolt, Lovable e v0 per la creazione di app e negozi. Questo articolo è un flusso di lavoro v0 dedicato: LinkToPrompt → v0 prompt (+ screenshot) → Tailwind/shadcn iterazione → Next.js esportazione.",
      },
    ],
  },
  "clone-website-with-windsurf-replit-agent": {
    title: "Clona un sito web con l'agente Windsurf o Replit",
    description: "Clona un sito web con Windsurf Cascade o Replit Agent: incolla un URL in LinkToPrompt, copia il prompt (+ screenshot opzionale), quindi esegui l'iterazione nell'agente.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Risposta breve: URL da richiedere, quindi Windsurf o Replit Agente",
        paragraphs: ["Per **clone a website with ⟦B1⟧ or ⟦B3⟧ Agent** utilizzando un flusso di lavoro URL-to-prompt: incolla un URL pubblico in [(o](https://www.linktoprompt.com/)[), copia il prompt di testo pronto per l'intelligenza artificiale generato e lo screenshot opzionale a pagina intera, quindi incolla gli artefatti nella chat Cascade di Windsurf o nell'agente Replit e ripeti. Un semplice messaggio \"clona questo sito\" lascia gli agenti a indovinare etichette e layout; un brief congelato li mantiene con i piedi per terra.](/#tool)"],
      },
      {
        heading: "Copyright e marchi: ricostruire modelli, non asset del marchio",
        paragraphs: ["Utilizza un sito di riferimento per **learn layout and information architecture**—ordine delle sezioni, gerarchia, modelli di interazione—per il tuo prodotto. Non inviare loghi, marchi, illustrazioni proprietarie o dichiarazioni di marketing letterali di un'altra azienda come se fossero tuoi."],
      },
      {
        heading: "Passo dopo passo: incolla URL → prompt (+ screenshot) → agente",
        paragraphs: ["**1. Pick one public screen.** Scegli una pagina di marketing, una pagina di documenti o un semplice URL di destinazione in cui titoli e CTA appaiono nell'HTML iniziale. Le shell con rendering client pesante possono essere estratte in modo limitato perché LinkToPrompt non esegue completamente il JavaScript della pagina."],
      },
      {
        heading: "Windsurf Cascade: come eseguire il loop",
        paragraphs: ["In Windsurf, apri il tuo progetto e utilizza Cascade con il markdown pulito (e lo screenshot opzionale). Preferisci inserire il brief nel repository, ad esempio `references/page-spec.md`, in modo che Cascade possa leggere un percorso stabile invece di un lungo re-incolla ogni turno."],
      },
      {
        heading: "Replit Agente: come eseguire il loop",
        paragraphs: ["In un progetto Replit, apri l'Agente (o la chat in stile agente per il tuo spazio di lavoro) e incolla l'esportazione LinkToPrompt pulita come primo brief. Guida con stack e non-obiettivi che corrispondono al modo in cui desideri strutturare l'app Replit: linguaggio, framework e \"solo dati fittizi\"."],
      },
      {
        heading: "Suggerimenti per un buon ciclo di iterazione",
        paragraphs: ["Separare i passaggi **structure** dai passaggi **visual**. I primi titoli della corrispondenza, CTA e conteggi delle carte fino al ribasso; quindi regola la spaziatura e il colore rispetto allo screenshot. Mescolare entrambi in ogni messaggio invita a riscrivere il layout di lavoro."],
      },
      {
        heading: "Flussi di lavoro correlati",
        paragraphs: ["Hai bisogno di abitudini di @menzione specifiche di Cursor? Vedi [. Preferisci GitHub Copilot in VS Code? Vedi](/blog/clone-website-with-cursor)[. Preferisci il codice Claude con un percorso Windsurf condiviso? Vedi](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "L'agente Windsurf o Replit può invece semplicemente aprire l'URL live?",
        answer: "Puoi incollare un URL nella chat, ma gli agenti necessitano comunque di una descrizione affidabile della pagina. LinkToPrompt trasforma un URL pubblico in un brief di markdown modificato (e screenshot facoltativo) che puoi riutilizzare tra le sessioni.",
      },
      {
        question: "Lo screenshot deve avere successo?",
        answer: "No. LinkToPrompt genera il messaggio di testo anche quando lo screenshot non è disponibile. Allega l'immagine quando ce l'hai; altrimenti procedi con il testo e prendi nota tu stesso delle lacune visive.",
      },
      {
        question: "Quale modalità LinkToPrompt dovrei utilizzare per l'agente Windsurf o Replit?",
        answer: "Utilizza Ricostruisci per struttura e CTA; Progettazione di token e gerarchia visiva. Molti flussi di lavoro eseguono entrambi e uniscono le sezioni in un unico file di riferimento prima di richiedere all'agente.",
      },
      {
        question: "È come copiare il marchio di un altro sito?",
        answer: "No. Utilizza il flusso di lavoro per ricostruire il layout e la struttura per il tuo progetto o per l'apprendimento. Sostituisci loghi, marchi e risorse distintive del marchio a meno che tu non abbia il permesso.",
      },
      {
        question: "Funzionerà su una SPA ricca di JavaScript?",
        answer: "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre in modo limitato. Preferisci un URL di marketing o di documentazione statico oppure aggiungi manualmente le regioni mancanti prima di informare l'agente.",
      },
    ],
  },
  "copy-ui-section-from-website-ai": {
    title: "Copia qualsiasi sezione dell'interfaccia utente da un sito Web con AI (prompt + screenshot)",
    description: "Copia qualsiasi interfaccia utente/copia una sezione dell'interfaccia utente da un sito Web con AI: incolla un URL pubblico per una barra di navigazione, un eroe, un prompt dei prezzi o un piè di pagina più uno screenshot opzionale a pagina intera: per Cursor, v0, Lovable o Bolt.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Risposta breve: copia una sezione dell'interfaccia utente, non l'intera pagina",
        paragraphs: ["Per **copy UI from a website with AI** senza ricostruire l'intera pagina, adatta il lavoro a **one section**: barra di navigazione, eroe, tabella dei prezzi, piè di pagina, griglia delle funzionalità o accordion delle domande frequenti. Incolla un URL pubblico in [(o](https://www.linktoprompt.com/)[), genera un](/#tool)**text prompt** pronto per l'intelligenza artificiale più un **optional full-page screenshot**, quindi indica a Cursor, v0, Lovable o Bolt quale banda implementare e cosa ignorare. Se la cattura fallisce, il **text prompt still works**."],
      },
      {
        heading: "Perché i prompt con ambito sezione battono i dump \"copia qualsiasi interfaccia utente\".",
        paragraphs: ["Una vaga richiesta di \"copia qualsiasi interfaccia utente\" spesso produce una pagina intera di carte inventate. Un prompt con ambito sezione nomina **region**, elenca **labels and structure** dall'esportazione LinkToPrompt e indica **non-goals** (nessun piè di pagina, nessuna autenticazione, nessuna seconda banda CTA)."],
      },
      {
        heading: "Passaggio 1: genera il brief della pagina, quindi ritaglia una fascia",
        paragraphs: ["Apri [. Incolla uno](/#tool)**public http(s) URL**. Utilizza **Rebuild** quando hai bisogno di ordine regionale, CTA ed etichette simili a campi; usa **Design** quando hai bisogno principalmente di ruoli di colore/tipo per la stessa banda. Scegli lo strumento di destinazione in cui incollerai successivamente."],
      },
      {
        heading: "Navbar/header: cosa inserire nel prompt",
        paragraphs: ["Elenca **logo treatment** (marchio testuale rispetto al segnaposto immagine), **primary nav labels in order**, **utility links** (Login, Documenti) e testo **primary CTA**. Di' se la barra è appiccicosa e se il cellulare utilizza un cassetto per hamburger."],
      },
      {
        heading: "Eroe: titolo, sottotitolo, CTA, ancoraggio visivo",
        paragraphs: ["Ripristina **H1, subhead, primary CTA, secondary CTA** dall'esportazione pulita. Descrivi il tipo di ancoraggio visivo (foto del prodotto, illustrazione, pannello astratto), non \"bella immagine a destra\"."],
      },
      {
        heading: "Tabella dei prezzi e footer: le liste strutturate battono le vibrazioni",
        paragraphs: ["**Pricing:** Enumerare i nomi dei piani, le stringhe di prezzo come mostrato (o contrassegnare come segnaposto per riscrivere), le righe delle caratteristiche e quale piano è evidenziato. Proibisci sconti inventati, badge \"più popolari\" o conteggi di recensioni false a meno che non appaiano nel messaggio modificato."],
      },
      {
        heading: "Incolla modelli per Cursor, v0, Lovable e Bolt",
        paragraphs: ["**⟦B0⟧:** Salva la sezione ritagliata come `docs/reference-header.md` (o hero/pricing/footer), menzionala con @ e richiedi un limite di file. Itera con le liste di controllo delle etichette, non \"rendile più belle\". Abitudini specifiche di Cursor: [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Flussi di lavoro correlati",
        paragraphs: ["Hai bisogno dell'intero schermo invece di una banda? Vedi [o il riempimento](/blog/clone-web-app-ui-with-ai)[. Preferisci le specifiche del prodotto prima dell'interfaccia utente? Vedi](/blog/web-app-clone-prompt-template)[.](/blog/website-to-prd-prompt)"],
      },
    ],
    faq: [
      {
        question: "Come posso copiare l'interfaccia utente da un sito Web con AI senza clonare l'intera pagina?",
        answer: "Genera un'esportazione LinkToPrompt dall'URL pubblico, elimina ogni sezione che non stai ricostruendo e incolla il brief tagliato in Cursor, v0, Lovable o Bolt con un'istruzione esplicita \"implementa solo questa banda\". Allega lo screenshot facoltativo a pagina intera per una base visiva, quando disponibile.",
      },
      {
        question: "Posso copiare separatamente una barra di navigazione, un eroe, una tabella dei prezzi o un piè di pagina?",
        answer: "SÌ. Tratta ciascuno come se fosse un passaggio rapido con i propri criteri di accettazione. Mescolare più gruppi in un primo messaggio di solito ricrea una bozza a pagina intera e rallenta la revisione.",
      },
      {
        question: "LinkToPrompt fornisce sia un prompt che uno screenshot per una sezione?",
        answer: "LinkToPrompt restituisce sempre un messaggio di testo pronto per l'intelligenza artificiale dall'HTML pubblico per la pagina che incolli. Uno screenshot a pagina intera è facoltativo e viene visualizzato accanto al messaggio una volta completata l'acquisizione: quindi ritaglia una sezione da quella coppia. Se lo screenshot fallisce, il messaggio di testo continua a funzionare.",
      },
      {
        question: "È la stessa cosa di \"copia qualsiasi interfaccia utente\" per un'intera app Web?",
        answer: "No. I cloni dell'app completa o a schermo intero sono trattati nella guida al clone dell'app Web. Questo articolo riguarda un componente o una fascia di pagina alla volta in modo da ottenere una sezione riutilizzabile anziché un intero layout.",
      },
      {
        question: "Cosa succede se la sezione manca nell'estratto HTML?",
        answer: "Le sezioni con uso intensivo di JavaScript potrebbero non essere visualizzate nell'HTML iniziale. Preferisci un URL pubblico più statico o elenca manualmente le etichette visibili dallo screenshot prima di richiedere lo strumento di codifica.",
      },
      {
        question: "LinkToPrompt è gratuito per questo flusso di lavoro?",
        answer: "SÌ. Puoi incollare un URL pubblico nello strumento home page senza un account. Si applicano limiti di velocità per IP; il prodotto non memorizza gli URL, i messaggi o gli screenshot lato server.",
      },
    ],
  },
  "copy-website-design-system-ai": {
    title: "Copia colori e caratteri del sito Web con l'intelligenza artificiale (+ screenshot)",
    description: "Estrai colori, caratteri e spaziatura da qualsiasi URL pubblico in un prompt di progettazione AI più screenshot opzionale a pagina intera per Tailwind o agenti di codifica.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Risposta breve: copia i colori, i caratteri e la spaziatura del sito web da un URL",
        paragraphs: ["Per **copy a website’s design system with AI**, incolla un URL pubblico in [(o](https://www.linktoprompt.com/)[) in modalità](/#tool)**Design**. Ottieni un prompt pronto per l'intelligenza artificiale che cattura **roles** (colore dell'azione primaria, testo disattivato, elevazione della superficie, scala del tipo e ritmo di spaziatura) oltre a un **optional full-page screenshot** per la base visiva. Gli screenshot da soli nascondono questi ruoli dietro l'illuminazione e la compressione; il prompt di testo congela i candidati token che puoi modificare prima che Tailwind o un agente di codifica li implementi."],
      },
      {
        heading: "Dai suggerimenti estratti a una tabella di token",
        paragraphs: ["Apri il ribasso della modalità Progettazione e ordina i valori in **semantic names**: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Rinomina i codici esadecimali che non riconosci in ruoli in base a come vengono utilizzati nell'HTML (pulsanti vs paragrafi)."],
      },
      {
        heading: "Richiesta di variabili Tailwind e CSS",
        paragraphs: ["Chiedi all'agente di produrre estensioni del tema `tailwind.config` e un `globals.css` con variabili `:root` **sourced from the token table**. Richiedono che le utilità facciano riferimento a variabili, non a valori letterali esadecimali sparsi."],
      },
      {
        heading: "Tipografia e iconografia",
        paragraphs: ["Se la pagina carica i caratteri tramite i tag di collegamento di Google Fonts, l'estrattore potrebbe elencare i nomi delle famiglie. **Confirm licensing** prima della spedizione delle stesse famiglie in produzione; sostituire le alternative aperte nel prompt, se necessario."],
      },
      {
        heading: "Stati: passaggio del mouse, messa a fuoco, disabilitato, errore",
        paragraphs: ["La percezione del marchio vive nel **interaction states**. L'HTML iniziale può mostrare solo pulsanti e input predefiniti. Estendi il prompt con gli stati richiesti: oscuramento al passaggio del mouse, colore e offset dell'anello di messa a fuoco, opacità disabilitata, bordo di errore e stile del testo del messaggio."],
      },
      {
        heading: "Componenti senza copiare l'immagine commerciale",
        paragraphs: ["Un prompt del sistema di progettazione dovrebbe separare **patterns** da **branded skin**. Richiedi nomi di componenti neutri (`MarketingHero`, `PricingTable`) e i colori del tuo marchio nella tabella dei token, a meno che tu non abbia i diritti per clonare il marchio di riferimento."],
      },
      {
        heading: "Superfici scure e gradienti di marketing",
        paragraphs: ["Le pagine di destinazione SaaS spesso utilizzano **mesh gradients and glass panels** che non vengono visualizzati come semplici valori esadecimali. Descrivili nel prompt come gradienti lineari stratificati con angoli o allega uno screenshot per l'implementazione umana mentre i token ricoprono ruoli solidi."],
      },
      {
        heading: "Manutenzione e deriva",
        paragraphs: ["I siti web cambiano spesso CSS. Registra l'URL e la data nell'intestazione del file token. Rigenera l'output della modalità di progettazione quando il riferimento si aggiorna e l'esadecimale e il carattere diff cambiano."],
      },
    ],
    faq: [
      {
        question: "La modalità Progettazione vede i CSS calcolati dai temi JavaScript?",
        answer: "No. Funziona dall'HTML iniziale e dagli stili disponibili senza l'esecuzione completa del browser. I temi complessi potrebbero richiedere l'aggiunta manuale di note DevTools al prompt.",
      },
      {
        question: "LinkToPrompt fornisce sia una richiesta di progettazione che uno screenshot?",
        answer: "Sì. La modalità di progettazione produce un messaggio di testo pronto per l'intelligenza artificiale dall'HTML pubblico e accanto ad esso viene visualizzato uno screenshot opzionale a pagina intera una volta completata l'acquisizione. Se lo screenshot fallisce, il messaggio di testo continua a funzionare.",
      },
      {
        question: "Posso incollare i token nei plugin Figma tramite AI?",
        answer: "Sì, come testo. Chiedi ai modelli di chat di formattare i token come tabelle compatibili con JSON o Figma Variables dall'output di progettazione ripulito.",
      },
      {
        question: "I colori estratti corrisponderanno esattamente alla produzione?",
        answer: "Improbabile. Anti-aliasing, sovrapposizioni di immagini e fogli di stile mancanti causano deviazioni. Utilizza l'estrazione come punto di partenza e verifica i colori di sfondo target.",
      },
      {
        question: "Dovrei combinare le modalità Progettazione e Ricostruisci?",
        answer: "Per la riproduzione a pagina intera, sì. Aspetto delle maniglie di design; Ricostruisci la struttura della sezione delle maniglie.",
      },
      {
        question: "LinkToPrompt salva le mie istruzioni di progettazione?",
        answer: "È progettato per non memorizzare URL o risultati generati sul lato server. Salva i token nel tuo repository o nello strumento di progettazione.",
      },
    ],
  },
  "full-page-website-screenshot-free": {
    title: "Screenshot del sito Web a pagina intera e acquisizione di miniature (gratuito)",
    description: "Cattura gratuitamente screenshot di siti Web a pagina intera o miniature di siti Web da qualsiasi URL pubblico: strumenti del browser o LinkToPrompt per l'immagine più un messaggio di testo pronto per l'intelligenza artificiale (nessuna estensione o account).",
    readingTime: "10 min",
    sections: [
      {
        heading: "Risposta breve: screenshot del sito Web a pagina intera/acquisizione gratuita delle miniature del sito Web",
        paragraphs: ["Hai bisogno di un **full-page website screenshot**, di un percorso gratuito per **screenshot my website** o di un **website thumbnail capture**? Utilizza gli strumenti integrati del tuo browser (Chrome DevTools \"Cattura screenshot a dimensione intera\" o Firefox \"Cattura screenshot → Salva pagina intera\") oppure incolla un URL pubblico in [/](https://www.linktoprompt.com/)[per un'immagine opzionale a pagina intera](/#tool)**plus** un messaggio di testo pronto per l'intelligenza artificiale: nessuna estensione del browser e nessuna registrazione. L'acquisizione di LinkToPrompt è un riferimento a pagina intera (utile come una grande miniatura per ricostruire le chat), non un piccolo ritaglio di immagini OG."],
      },
      {
        heading: "Cattura gratuitamente uno screenshot a pagina intera o una miniatura di qualsiasi sito web",
        paragraphs: ["Per **capture a full-page screenshot** (o un grande **website thumbnail**) di **any public website** gratuitamente, hai due percorsi onesti. Apri tu stesso la pagina e utilizza l'acquisizione dell'intera pagina di Chrome/Firefox oppure incolla l'URL in LinkToPrompt con lo screenshot opzionale abilitato e scarica l'immagine accanto al prompt AI generato."],
      },
      {
        heading: "Opzioni native del browser (non è richiesto LinkToPrompt)",
        paragraphs: ["Se ti serve solo l'immagine di una pagina che puoi già aprire, utilizza il browser. Questi percorsi funzionano offline per la fase di acquisizione e non inviano la pagina tramite LinkToPrompt."],
      },
      {
        heading: "Screenshot del sito web dall'URL con LinkToPrompt",
        paragraphs: ["Quando desideri un **website screenshot from a URL** senza installare un'estensione, incolla un collegamento http(s) pubblico in [, lascia](/#tool)**Include optional screenshot** abilitato e genera. LinkToPrompt richiede l'acquisizione dell'intera pagina tramite il proxy dello screenshot del server e mostra l'immagine accanto al prompt generato in modo da poterla scaricare."],
      },
      {
        heading: "Passo dopo passo: URL gratuito → screenshot a pagina intera + prompt",
        paragraphs: ["1. Apri [nel tuo browser, senza account.](https://www.linktoprompt.com/#tool)"],
      },
      {
        heading: "Perché abbinare lo screenshot a un messaggio di testo aiuta gli strumenti di intelligenza artificiale",
        paragraphs: ["La sola immagine a pagina intera costringe i modelli a indovinare le etichette dei pulsanti, la gerarchia delle intestazioni e i campi del modulo dai pixel. Un prompt testuale da solo è efficace in termini di ordine del testo e delle sezioni, ma più debole in termini di densità, spazi bianchi e peso visivo. Insieme, il prompt è la fonte della verità per **words and structure** e lo screenshot è la fonte della verità per **look**."],
      },
      {
        heading: "Quando utilizzare il browser rispetto a LinkToPrompt",
        paragraphs: ["Utilizza **browser DevTools / Firefox full-page save** quando hai già la scheda aperta, soprattutto per le visualizzazioni autenticate che solo tu puoi vedere, o quando hai bisogno di un PNG e nient'altro."],
      },
    ],
    faq: [
      {
        question: "Come posso acquisire gratuitamente uno screenshot di un sito Web a pagina intera?",
        answer: "Utilizza Chrome DevTools \"Cattura screenshot a dimensione intera\", Firefox \"Cattura screenshot → Salva pagina intera\" oppure incolla un URL pubblico in LinkToPrompt per scaricare uno screenshot a pagina intera opzionale: non è richiesta alcuna estensione o account per il percorso LinkToPrompt.",
      },
      {
        question: "Come faccio a fare uno screenshot del mio sito web gratuitamente?",
        answer: "Apri la pagina e utilizza l'acquisizione dell'intera pagina del browser oppure incolla l'URL pubblico in LinkToPrompt per un'immagine opzionale a pagina intera più un messaggio di testo pronto per l'intelligenza artificiale. Le pagine di solo accesso richiedono un'acquisizione nel browser in cui hai effettuato l'accesso.",
      },
      {
        question: "Posso acquisire gratuitamente la miniatura di un sito Web di qualsiasi sito pubblico?",
        answer: "Sì per gli URL pubblici: utilizza gli strumenti a pagina intera del browser su una scheda che puoi aprire o incolla l'URL in LinkToPrompt per un'acquisizione opzionale dell'intera pagina che funziona come una grande miniatura della chat (non un piccolo ritaglio OG), oltre a un messaggio di testo pronto per l'intelligenza artificiale.",
      },
      {
        question: "Posso acquisire la miniatura di un sito Web con LinkToPrompt?",
        answer: "LinkToPrompt restituisce uno screenshot facoltativo a pagina intera dell'URL pubblico che incolli. Quell'immagine funziona come una grande miniatura visiva nelle chat di ricostruzione; non è un piccolo raccolto di anteprima sociale. Abbinalo al messaggio di testo pronto per l'intelligenza artificiale della stessa corsa.",
      },
      {
        question: "LinkToPrompt può eseguire screenshot delle pagine dietro un login?",
        answer: "No. Funziona solo con URL raggiungibili pubblicamente. Per le pagine a cui hai effettuato l'accesso, acquisisci lo screenshot nel tuo browser dopo aver effettuato l'accesso.",
      },
      {
        question: "Lo screenshot è necessario per il prompt dell'IA?",
        answer: "No. LinkToPrompt genera sempre il prompt di testo dall'HTML pubblico tramite OpenAI. Lo screenshot è facoltativo; se fallisce o lo disattivi, il prompt funziona ancora.",
      },
      {
        question: "LinkToPrompt invia lo screenshot a OpenAI?",
        answer: "No. OpenAI elabora il contenuto della pagina estratto per scrivere il prompt di testo. Lo screenshot viene acquisito tramite un proxy server separato e non viene inviato a OpenAI da LinkToPrompt.",
      },
      {
        question: "Ho bisogno di un'estensione del browser per uno screenshot del sito Web dall'URL?",
        answer: "Non con LinkToPrompt: incolla l'URL pubblico nello strumento homepage. Anche l'acquisizione dell'intera pagina nativa del browser non richiede estensioni: solo DevTools o lo strumento screenshot integrato di Firefox.",
      },
    ],
  },
  "lovable-to-nextjs-prompt": {
    title: "Da Lovable.dev a Next.js: flusso di lavoro prompt AI",
    description: "Converti un'app Lovable, Bolt o v0 in Next.js: incolla l'URL live per un prompt AI più uno screenshot opzionale a pagina intera, quindi impalcatura App Router in Cursor.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Risposta breve: da Lovable (o Bolt/v0) a Next.js tramite un prompt URL",
        paragraphs: ["Per **convert a ⟦B4⟧ app to ⟦B6⟧**—o lo stesso flusso per Bolt e v0—incolla **deployed public URL** in [(o](https://www.linktoprompt.com/)[). Ottieni un](/#tool)**text prompt** pronto per l'intelligenza artificiale che descrive la pagina visibile, più un **optional full-page screenshot**. Quindi incolla il prompt in Cursor, Claude Code o in un altro agente di codifica e chiedigli di impalcare un progetto **⟦B7⟧ App Router** con Tailwind."],
      },
      {
        heading: "Quando questo flusso di lavoro aiuta",
        paragraphs: ["I team spesso prototipano in Lovable, Bolt o v0, quindi desiderano un **repo they own**: percorsi router app, componenti condivisi, CI e distribuzione del controllo su Vercel o altrove. I pulsanti di esportazione e le opzioni \"codice download\" variano in base al costruttore e al piano; un **page-shaped prompt** congelato aiuta ancora anche quando hai già alcuni file generati."],
      },
      {
        heading: "Passo dopo passo: dall'URL distribuito allo scaffold Next.js",
        paragraphs: ["**1. Publish or open the preview.** Utilizza un URL http(s) pubblico in cui viene visualizzata la copia importante senza effettuare l'accesso. Gli spazi di lavoro privati ​​e l'host locale non rientrano nell'ambito di LinkToPrompt."],
      },
      {
        heading: "Esempio di struttura del prompt (dopo LinkToPrompt)",
        paragraphs: ["Dopo aver generato e tagliato l'esportazione, cerca di creare un brief che il tuo agente possa @menzionare come un singolo file. Una forma pratica:"],
      },
      {
        heading: "Mantenere i componenti e Tailwind sani",
        paragraphs: ["Chiedi all'agente di **map regions to components** prima di scaricare un singolo enorme `page.tsx`. Intestazione, eroe, griglia delle funzionalità, prezzi, domande frequenti e piè di pagina meritano ciascuno un file. I pulsanti e le carte condivisi appartengono a `components/ui` o simili."],
      },
      {
        heading: "Limiti onesti",
        paragraphs: ["LinkToPrompt descrive il **visible public page**. Esporta **not** l'origine del progetto Lovable/Bolt/v0, le azioni del server, gli schemi di database o la configurazione del builder proprietario. Fa **not** eseguire completamente shell con JavaScript pesante; Gli SPA possono estrarre in modo limitato, preferendo un URL di marketing o di documenti oppure aggiungendo manualmente le regioni mancanti."],
      },
      {
        heading: "Flussi di lavoro correlati",
        paragraphs: ["Inizia la conversione da [. Per i primi passaggi di incollaggio del builder, vedere](/#tool)[. Per la clonazione dell'interfaccia utente multi-strumento, vedere](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[.](/blog/clone-web-app-ui-with-ai)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt può esportare il mio codice sorgente Lovable o Bolt?",
        answer: "No. Recupera l'HTML pubblico e genera un messaggio di testo pronto per l'intelligenza artificiale (più uno screenshot opzionale a pagina intera). Il tuo agente di codifica utilizza questo brief per l'impalcatura Next.js: non riceve i file di progetto privati ​​del costruttore.",
      },
      {
        question: "Lo screenshot deve riuscire a essere convertito in Next.js?",
        answer: "No. Il messaggio di testo viene generato da solo. Allega lo screenshot a pagina intera quando disponibile per spaziatura e peso visivo; se l'acquisizione fallisce, continua con il ribasso e prendi nota tu stesso delle lacune visive.",
      },
      {
        question: "Quale modalità LinkToPrompt dovrei usare?",
        answer: "Utilizza Ricostruisci per la struttura della sezione, gli inviti all'azione e le regioni dei componenti mirati a Next.js. Utilizza Design quando hai bisogno principalmente di colori, testo e spaziatura. Molte conversioni eseguono prima la ricostruzione, quindi incollano un breve estratto di progettazione per i token.",
      },
      {
        question: "Verranno ricreati l'autenticazione, i database o i percorsi API da Lovable?",
        answer: "No. Il prompt descrive ciò che è visibile nella pagina pubblica. Elenca i non obiettivi (nessuna autenticazione, solo dati fittizi) in modo che l'agente non inventi un mezzo backend. Collegare i dati reali in un passaggio successivo.",
      },
      {
        question: "Funziona anche con le anteprime Bolt.new e v0?",
        answer: "SÌ. Qualsiasi URL di anteprima pubblica può essere incollato allo stesso modo. Imposta lo stack di destinazione su Next.js App Router nel prompt modificato indipendentemente dal builder che ha ospitato l'anteprima.",
      },
    ],
  },
  "prompt-engineering-ai-coding-tools": {
    title: "Prompt Engineering per strumenti di codifica AI",
    description: "Una pratica lista di controllo per le specifiche che Cursor, v0, Lovable e Bolt possono essere eseguite, soprattutto quando il punto di partenza è un'esportazione LinkToPrompt.",
    readingTime: "13 min",
    sections: [
      {
        heading: "Le specifiche battono le vibrazioni per gli agenti di codifica",
        paragraphs: ["Gli agenti di codifica ottimizzano per **plausible code**, non per l'intento del tuo prodotto. Un messaggio vago produce una demo funzionante che spiazza l'autenticazione, la modellazione dei dati e la denominazione. L'ingegneria rapida per gli strumenti di codifica è principalmente **specification discipline**: ambito, vincoli, test di accettazione e non-obiettivi espliciti."],
      },
      {
        heading: "Ambiente e comandi",
        paragraphs: ["Specificare **package manager** e il comando dev: `pnpm dev` sulla porta 3000, non un `npm start` ambiguo. Gli agenti sbagliano e tu perdi tempo a riconciliare i file di blocco."],
      },
      {
        heading: "La regola dell'ambito di una schermata",
        paragraphs: ["Limita il primo prompt a **one screen or one API route** più i tipi condivisi. \"Costruisci l'intero SaaS\" invita database fantasy e pagine di impostazioni implementate a metà."],
      },
      {
        heading: "Contenuto di riferimento senza ambiguità",
        paragraphs: ["Incolla l'output LinkToPrompt sotto un'intestazione chiara. Spiega all'agente quali parti sono **normative** (stringhe CTA esatte, ordine di navigazione) rispetto a **informational** (footer legalese che sostituirai)."],
      },
      {
        heading: "I criteri di accettazione che gli sviluppatori possono verificare",
        paragraphs: ["Scrivi i criteri come **binary checks**: \"Facendo clic su 'Avvia prova' si scorre fino a `#pricing`\", \"`/api/health` restituisce 200 JSON\", \"La barra laterale mostra cinque etichette corrispondenti al riferimento.\" Evita di \"sentirti lucido\"."],
      },
      {
        heading: "Protocollo di iterazione",
        paragraphs: ["I follow-up dovrebbero fare riferimento a **files and criteria IDs**, non riscrivere l'intera specifica. \"In `hero.tsx`, imposta H1 sulla stringa S dal riferimento\" batte \"aggiusta l'eroe\"."],
      },
      {
        heading: "Gestione degli errori e aspettative di registrazione",
        paragraphs: ["Indica all'agente come dovrebbero emergere gli errori: toast, banner in linea o console silenziosa solo nello sviluppatore. Il comportamento indefinito diventa dialoghi `alert()` o catture ingoiate."],
      },
      {
        heading: "Per impostazione predefinita, la sicurezza è precisa",
        paragraphs: ["Se l'autenticazione non rientra nell'ambito, ad esempio **no session cookies, no JWT middleware**. Gli agenti aggiungono comunque i modelli NextAuth a meno che non vengano bloccati."],
      },
      {
        heading: "Documentare i prossimi bisogni umani",
        paragraphs: ["Richiedi una breve sezione `README`: come funzionare, dove risiedono i dati simulati, quali criteri di accettazione sono stati soddisfatti e quali sono stati rinviati."],
      },
      {
        heading: "Promemoria specifici dello strumento",
        paragraphs: ["**⟦B5⟧**: nominare i file, richiedere piani, utilizzare @-files per il ribasso di riferimento salvato. Preferisci i differenziali incrementali."],
      },
      {
        heading: "Quando rigenerare l'esportazione LinkToPrompt",
        paragraphs: ["Rigenerarsi quando il sito pubblico cambia in modo significativo il testo, la navigazione o i prezzi. La modifica del markdown obsoleto nel repository mentre la pagina live veniva spostata è il modo in cui i team inviano CTA non corrispondenti."],
      },
    ],
    faq: [
      {
        question: "Quanto dovrebbe essere lungo un prompt di codifica?",
        answer: "Abbastanza lungo da rimuovere l'ambiguità, abbastanza breve da mantenerla. Le pagine di riferimento appartengono a un file allegato o a una sezione compressa, non ripetute in ogni messaggio.",
      },
      {
        question: "Dovrei chiedere prima alla modella di pianificare?",
        answer: "Sì per il lavoro su più file. Esaminare il piano rispetto ai criteri di accettazione prima di approvarne l'implementazione.",
      },
      {
        question: "Cosa succede se l'agente ignora i non gol?",
        answer: "Ribadisci i non gol nel follow-up con \"non aggiungere X\". Elimina i file indesiderati invece di discutere in chat.",
      },
      {
        question: "Ho bisogno di test a ogni richiesta?",
        answer: "Includere test quando il comportamento è facile da regredire: routing, contratti API, convalida dei moduli. Salta per i cloni di marketing statico puro.",
      },
      {
        question: "Posso riutilizzare un'esportazione LinkToPrompt tra progetti?",
        answer: "Sì, ma verifica periodicamente la pagina attiva e aggiorna i token quando cambia il sito di riferimento.",
      },
    ],
  },
  "rebuild-landing-page-prompt": {
    title: "Richiesta della pagina di destinazione per gli strumenti di codifica AI",
    description: "Richiesta della pagina di destinazione per gli strumenti AI: mappa della sezione, CTA e controlli di accettazione. Inizia da un URL pubblico per la struttura, oltre a uno screenshot facoltativo a pagina intera.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Risposta breve: richiesta della pagina di destinazione/richiesta per la ricostruzione della pagina di destinazione",
        paragraphs: ["Una ricostruzione **landing page prompt** (o **prompt for landing page**) indica a uno strumento di codifica AI la mappa di conversione (CTA primaria, ordine delle sezioni, blocchi di prova e controlli di accettazione), quindi non inventa un layout generico con eroi più tre colonne. Inizia da un URL di riferimento reale quando hai bisogno di estrazione: [in modalità](https://www.linktoprompt.com/)**Rebuild** (o [) estrae l'ordine delle sezioni, i titoli, i punti elenco e le etichette dei pulsanti dall'HTML pubblico in un prompt di testo pronto per l'intelligenza artificiale, oltre a un](/#tool)**optional full-page screenshot**; abbinalo alle tue note \"sacre vs decorative\". Se la cattura fallisce, il **text prompt still works**."],
      },
      {
        heading: "Sezioni dell'inventario prima della richiesta",
        paragraphs: ["Percorri il riferimento dall'alto verso il basso ed etichetta le fasce: eroe, prova sociale, griglia delle funzionalità, tabella comparativa, teaser dei prezzi, FAQ, CTA a piè di pagina. Nota **primary and secondary CTAs** con il testo esatto del pulsante dal ribasso estratto."],
      },
      {
        heading: "Schema di istruzioni comprensibile dagli strumenti di codifica",
        paragraphs: ["Apri con **stack and scope**: \"Next.js, Tailwind, una pagina, nessun CMS, nessuna autenticazione.\" Seguire con **non-goals**: blog, ricerca documenti, internazionalizzazione."],
      },
      {
        heading: "Blocchi Eroe, prova e obiezione",
        paragraphs: ["Le sezioni degli eroi portano **headline, subhead, primary CTA, and visual anchor**. Nel prompt, riformula ogni stringa e descrivi il tipo di ancoraggio visivo: screenshot del prodotto, illustrazione o gradiente astratto, non solo \"immagine a destra\"."],
      },
      {
        heading: "Copia fedele rispetto al marchio originale",
        paragraphs: ["Potresti volere **structure without plagiarizing copy**. Dichiara questa regola: \"Abbina l'ordine delle sezioni e i tipi di componenti; riscrivi il testo del corpo nella nostra voce; mantieni il nome del prodotto segnaposto Acme\". Altrimenti i modelli incollano le frasi della concorrenza."],
      },
      {
        heading: "Modalità di errore comuni e soluzioni",
        paragraphs: ["**Inflated scope**: il modello aggiunge flussi di registrazione e dashboard. Ribadisci l'ambito di una singola pagina in ogni follow-up fino al termine."],
      },
      {
        heading: "Segnaposto di prestazioni e analisi",
        paragraphs: ["Le ricostruzioni dell'atterraggio spesso richiedono **analytics hooks** e impostazioni predefinite delle prestazioni leggere. Specificare se aggiungere attributi di dati per il monitoraggio degli eventi senza collegare un fornitore o ignorare completamente l'analisi nella versione v1."],
      },
      {
        heading: "Handoff, revisione e iterazione",
        paragraphs: ["Recensione nel browser rispetto al **conversion map**, non differenza di pixel rispetto a un concorrente. Controlla l'ordine di messa a fuoco, la gerarchia delle intestazioni e se il CTA principale è raggiungibile senza scorrere sulle finestre comuni dei laptop."],
      },
    ],
    faq: [
      {
        question: "Cos'è un prompt della pagina di destinazione (o un prompt per la ricostruzione della pagina di destinazione)?",
        answer: "Si tratta di un brief strutturato per gli strumenti di codifica AI che mappa le sezioni di conversione, i CTA primari e secondari, i blocchi di prova e i controlli di accettazione, spesso avviati da un URL pubblico tramite la modalità di ricostruzione LinkToPrompt più uno screenshot opzionale a pagina intera.",
      },
      {
        question: "Devo utilizzare la modalità Ricostruisci o Progetta per una pagina di destinazione?",
        answer: "Ricostruzione della struttura della sezione e dei CTA; Progetta colori, caratteri e spaziatura. La maggior parte dei progetti di ricostruzione utilizzano entrambi gli output uniti in un unico prompt.",
      },
      {
        question: "LinkToPrompt fornisce un prompt della pagina di destinazione e uno screenshot?",
        answer: "Sì. La modalità di ricostruzione restituisce un messaggio di testo pronto per l'intelligenza artificiale dall'HTML pubblico e accanto ad esso viene visualizzato uno screenshot opzionale a pagina intera quando l'acquisizione ha esito positivo. Se lo screenshot fallisce, il messaggio di testo continua a funzionare.",
      },
      {
        question: "LinkToPrompt può estrarre le tabelle dei prezzi?",
        answer: "Estrae il testo HTML visibile. I prezzi interattivi complessi potrebbero essere incompleti; incolla manualmente le righe della tabella se l'HTML iniziale è scarso.",
      },
      {
        question: "Come posso richiedere i metadati SEO?",
        answer: "Richiedi titolo, descrizione e tag og nei criteri di accettazione. Estrai i valori iniziali dai meta tag estratti quando presenti.",
      },
      {
        question: "Cosa succede se il riferimento utilizza animazioni?",
        answer: "Descrivi il movimento in parole (dissolvenza in apertura durante lo scorrimento, durata) o rinvia l'animazione a una seconda iterazione dopo il passaggio del layout statico.",
      },
      {
        question: "Ho bisogno di una libreria di componenti?",
        answer: "Indicarne uno nella riga dello stack. Le richieste non specificate spesso vengono impostate per impostazione predefinita sui kit React più diffusi che potrebbero non corrispondere alla configurazione di produzione.",
      },
    ],
  },
  "rebuild-online-store-bolt-lovable": {
    title: "Ricostruisci un negozio online con Bolt o Lovable (prompt URL + screenshot)",
    description: "Trasforma qualsiasi negozio pubblico o pagina di prodotto in un prompt del costruttore di negozi AI Bolt.new o Lovable più uno screenshot opzionale a pagina intera, quindi ricostruisci con dati di catalogo fittizi.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Risposta breve: URL della pagina del negozio → prompt Bolt/Lovable + screenshot",
        paragraphs: ["Per ricostruire una pagina **online store** o un negozio e-commerce con **⟦B3⟧.new** o **⟦B1⟧**, incolla l'URL di un prodotto pubblico, di una collezione o di una vetrina in [(o](https://www.linktoprompt.com/)[). Ottieni un](/#tool)**text prompt** pronto per l'intelligenza artificiale che blocca etichette, ordine delle sezioni e segnali delle schede prodotto, oltre a un **optional full-page screenshot**. Incolla entrambi in Bolt o Lovable come brief per il costruttore del negozio: non fare affidamento su una semplice chat \"clona questo negozio\"."],
      },
      {
        heading: "Ciò che deve catturare la richiesta di ricostruzione di un negozio",
        paragraphs: ["Le vetrine falliscono nei costruttori di intelligenza artificiale quando il modello inventa un layout generico \"tre schede prodotto + testimonianze false\". Un buon brief del negozio nomina il **regions** che hai effettivamente visto: barra degli annunci, intestazione/nav, banner hero o categoria, griglia del prodotto (colonne e campi della scheda), filtri/ordinamento dell'interfaccia utente se presente, striscia di fiducia, collegamenti a piè di pagina e inviti all'azione primari (\"Aggiungi al carrello\", \"Collezione del negozio\")."],
      },
      {
        heading: "Passo dopo passo: LinkToPrompt → Bolt o Lovable",
        paragraphs: ["**1. Pick a public shop URL.** Preferisci una vetrina di marketing, una pagina di raccolta o una pagina di prodotto in cui titoli e prezzi appaiono nell'HTML iniziale. I carrelli di solo accesso e le pesanti casse SPA spesso estraggono poco: vedi [.](/how-it-works)"],
      },
      {
        heading: "Esempio di struttura del prompt (Bolt.new / Lovable shop builder)",
        paragraphs: ["Modella l'esportazione LinkToPrompt in un brief che i builder possono eseguire. Usa questo scheletro quando le persone cercano **bolt.new lovable ai shop builder prompt**:"],
      },
      {
        heading: "Bolt vs Lovable per le demo delle vetrine",
        paragraphs: ["**⟦B1⟧** spesso risponde bene quando il prompt si legge come una descrizione del prodotto: nome visualizzato, lavoro dell'utente (\"sfoglia la raccolta e apri un prodotto\"), campi e azioni principali. Anteponi stack e non goal, quindi il corpo LinkToPrompt. Dopo la prima generazione, nav differenziale e stringhe di prezzo rispetto al prompt."],
      },
      {
        heading: "Limiti onesti per le pagine di e-commerce",
        paragraphs: ["Molti negozi moderni idratano le griglie dei prodotti in JavaScript. LinkToPrompt potrebbe restituire un guscio sottile anche quando lo screenshot sembra completo. Quando ciò accade, conserva lo screenshot per il layout e incolla manualmente i titoli/prezzi dei prodotti che puoi visualizzare nel prompt prima di inviarlo a Bolt o Lovable."],
      },
      {
        heading: "Flussi di lavoro correlati",
        paragraphs: ["Percorso generale di incollamento del builder: [. Clonazione dell'interfaccia utente tra strumenti:](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[. Nozioni di base sull'URL:](/blog/clone-web-app-ui-with-ai)[.](/blog/turn-website-into-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt può creare un prompt di creazione negozio Bolt.new o Lovable dall'URL di un negozio?",
        answer: "SÌ. Incolla l'URL di un negozio, di una collezione o di un prodotto pubblico, scegli Ricostruisci, imposta il target su Bolt o Lovable e copia il ribasso pronto per l'intelligenza artificiale. Uno screenshot facoltativo a pagina intera può essere posizionato accanto alla richiesta di messa a terra visiva.",
      },
      {
        question: "Ho bisogno dello screenshot per ricostruire una vetrina in Bolt o Lovable?",
        answer: "No. Il messaggio di testo viene generato in modo indipendente. Utilizza lo screenshot quando l'acquisizione ha esito positivo e il builder accetta le immagini; se fallisce, continua con il messaggio di testo e nota tu stesso le lacune visive.",
      },
      {
        question: "Questo ricostruirà il mio intero backend e-commerce?",
        answer: "No. Applica il primo passaggio a una schermata visibile con dati di catalogo fittizi. I pagamenti reali, l'inventario, le tasse e i sistemi di ordine non rientrano nell'ambito di un brief dell'interfaccia utente con URL per richiedere.",
      },
      {
        question: "Cosa succede se la griglia del prodotto è vuota nel prompt estratto?",
        answer: "Molti negozi eseguono il rendering dei prodotti con JavaScript lato client. Preferisci un URL in cui i titoli dei prodotti appaiono nell'HTML iniziale oppure incolla manualmente le righe del prodotto visibili nel prompt prima di inviarlo a Bolt o Lovable.",
      },
      {
        question: "Va bene clonare il design del negozio di un concorrente?",
        answer: "Utilizza le pagine pubbliche come riferimento per l'apprendimento o la prototipazione, quindi ricostruiscile con il tuo marchio, testo e immagini. Si applicano ancora copyright, marchi commerciali e veste commerciale. LinkToPrompt non concede diritti sui siti che recuperi.",
      },
      {
        question: "Da dove comincio nell'app?",
        answer: "Apri lo strumento home page su linktoprompt.com, incolla l'URL del negozio pubblico, genera il prompt (e lo screenshot facoltativo), modifica il markdown, quindi incollalo in Bolt o Lovable.",
      },
    ],
  },
  "redesign-website-with-ai-prompt": {
    title: "Riprogetta il tuo sito web con l'intelligenza artificiale: vecchio URL → prompt di ricostruzione moderna",
    description: "Riprogetta il tuo sito web con l'intelligenza artificiale: incolla l'URL pubblico del tuo vecchio sito in LinkToPrompt per una richiesta di ricostruzione/progettazione pronta per l'intelligenza artificiale più uno screenshot facoltativo a pagina intera, quindi modernizza in v0, Lovable, Bolt o Cursor.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Risposta breve: ridisegna il tuo sito web con l'intelligenza artificiale dal tuo URL",
        paragraphs: ["Per **redesign your website with AI**, incolla il tuo **own public URL** in [(o](https://www.linktoprompt.com/)[). Ottieni un](/#tool)**text prompt** pronto per l'intelligenza artificiale che cattura la struttura, il testo e i suggerimenti di layout di oggi, oltre a un **optional full-page screenshot**. Quindi incollali entrambi in v0, Lovable, Bolt, Cursor o in un altro strumento di codifica e chiedi un **modern rebuild** (stessa architettura delle informazioni, interfaccia utente aggiornata) e non un vago \"fallo sembrare moderno\"."],
      },
      {
        heading: "Perché un messaggio bloccato è meglio di \"ridisegnare questo sito\" in chat",
        paragraphs: ["La maggior parte dei modelli non è in grado di navigare in modo affidabile nel tuo sito live durante la chat. Un semplice URL o \"il mio sito sembra datato\" produce modelli generici di eroi più tre colonne e statistiche inventate. Un'esportazione LinkToPrompt blocca **what exists today** (etichette di navigazione, ordine delle sezioni, verbi dei pulsanti) in modo che il prompt di riprogettazione possa dire cosa mantenere rispetto a cosa rinnovare."],
      },
      {
        heading: "Passo dopo passo: vecchio URL → prompt di ricostruzione moderna + screenshot",
        paragraphs: ["**1. Pick the page to modernize.** Inizia con la home page o l'URL di destinazione con il traffico più elevato in cui viene visualizzata una copia importante nell'HTML iniziale."],
      },
      {
        heading: "Modalità Ricostruisci vs Progettazione per una riprogettazione",
        paragraphs: ["Utilizza **Rebuild** per bloccare l'ordine delle sezioni e le etichette prima di qualsiasi modifica visiva. Utilizza **Design** quando desideri un inventario dei token del *vecchio* sito in modo da poter istruire il modello su quali token ritirare (ad esempio, \"sostituisci il # primario... con il nostro nuovo marchio blu; continua a intestare la gerarchia\"). Molti team uniscono entrambe le esportazioni in una `redesign-spec.md`."],
      },
      {
        heading: "Note specifiche sullo strumento: v0, Lovable, Bolt, Cursor",
        paragraphs: ["**⟦B14⟧:** Taglia le fasce che rifarai per prime; mettere i nuovi token di design in alto; allega lo screenshot; esporta nel tuo repository per una lucidatura reattiva."],
      },
      {
        heading: "Esamina la lista di controllo prima di spedire la riprogettazione",
        paragraphs: ["Conferma **information architecture**: stessi lavori di navigazione primari e stesso ordine di sezione a meno che tu non tagli intenzionalmente una banda. Conferma **copy fidelity** per prezzi, aspetti legali e CTA che intendevi conservare. Conferma **no invented social proof**."],
      },
    ],
    faq: [
      {
        question: "Come posso riprogettare il mio sito web con l'intelligenza artificiale utilizzando LinkToPrompt?",
        answer: "Incolla l'URL della tua pagina pubblica in LinkToPrompt, genera un prompt di ricostruzione (e progettazione facoltativa) più uno screenshot facoltativo dell'intera pagina, modifica un brief keep-vs-replace, quindi incollalo in v0, Lovable, Bolt o Cursor ed esegui l'iterazione rispetto ai controlli di accettazione.",
      },
      {
        question: "È come clonare il sito di qualcun altro?",
        answer: "No. Questo flusso di lavoro modernizza la tua pagina pubblica: mantieni le informazioni sui prodotti e i lavori delle sezioni, aggiorna l'interfaccia utente. La clonazione di un sito di terze parti per l'apprendimento richiede ancora attenzione ai marchi e al design distintivo.",
      },
      {
        question: "Ho bisogno dello screenshot per riprogettare con l'intelligenza artificiale?",
        answer: "No. Il messaggio di testo viene generato da solo. Lo screenshot a pagina intera aiuta con la spaziatura e il peso visivo. Se l'acquisizione fallisce, continua con il messaggio di testo e annota tu stesso gli obiettivi visivi.",
      },
      {
        question: "Dovrei utilizzare la modalità Ricostruisci o Progetta per una riprogettazione?",
        answer: "Ricostruisci prima per congelare la struttura e i CTA. Il design aiuta a inventariare i vecchi token che intendi sostituire. Molti team uniscono entrambi in un unico brief di riprogettazione.",
      },
      {
        question: "L'intelligenza artificiale può riprogettare una SPA ricca di JavaScript dal mio URL?",
        answer: "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre in modo limitato. Preferisci un URL pubblico più statico o aggiungi manualmente le regioni mancanti prima di chiedere conferma.",
      },
      {
        question: "LinkToPrompt memorizza l'URL del mio vecchio sito o la richiesta di riprogettazione?",
        answer: "No. Non sono presenti account né archivi lato server di URL, istruzioni o schermate. Salva il brief nel tuo repository se hai bisogno della cronologia delle versioni.",
      },
    ],
  },
  "reverse-engineer-website-with-ai": {
    title: "Effettua il reverse engineering di un sito Web con l'intelligenza artificiale (prompt + screenshot)",
    description: "Effettua il reverse engineering di qualsiasi sito pubblico con l'intelligenza artificiale: decostruisci layout, componenti e inviti all'azione in un brief, quindi ricevi un prompt di ricostruzione + screenshot opzionale a pagina intera per Cursor, v0 o Claude.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Risposta breve: decodificare la struttura, quindi richiedere una ricostruzione",
        paragraphs: ["Per **reverse engineer a website with AI**, considera la pagina live come un riferimento a **analyze**, non un file da rubare. Suddividi la pagina pubblica in sezioni di layout, gerarchia dei componenti, navigazione, indicazioni tipografiche/spaziature e CTA; scrivi quella ripartizione; quindi convertilo in un prompt di ricostruzione o progettazione per ChatGPT, Claude, Cursor, v0, Lovable, Bolt o un agente di codifica generico."],
      },
      {
        heading: "Cosa dovrebbe significare \"progettazione di siti Web mediante ingegneria inversa\".",
        paragraphs: ["Un utile reverse engineering è **structural literacy**: quali bande si accumulano sulla pagina, quali parti dell'interfaccia utente si ripetono, come nav e CTA attirano l'attenzione e quali ruoli di tipo/spaziatura rendono leggibile la gerarchia. Non si tratta di copiare risorse, clonare loghi o diffondere un marchio sosia."],
      },
      {
        heading: "Passo dopo passo con le modalità LinkToPrompt",
        paragraphs: ["Apri [, incolla l'URL http(s) pubblico e scegli una modalità che corrisponda al lavoro:](/#tool)"],
      },
      {
        heading: "Copia e incolla: modello di richiesta di analisi di reverse engineering",
        paragraphs: ["Utilizza questo modello in chat o salvalo come `reverse-engineer.md`. Riempi gli spazi vuoti dall'esportazione LinkToPrompt (e dallo screenshot opzionale). Mantieni i titoli stabili: i modelli li seguono in modo più affidabile rispetto alla prosa in forma libera."],
      },
      {
        heading: "Dalla ripartizione scritta alla ricostruzione tempestiva",
        paragraphs: ["Una volta riempito il modello, unisci **written teardown** con **⟦B0⟧ export**: mantieni l'ordine della sezione dell'esportazione quando corrisponde alla pagina attiva e mantieni i nomi dei componenti quando sono più chiari per il tuo stack."],
      },
      {
        heading: "Rispettare copyright e marchi",
        paragraphs: ["Il reverse engineering per **learning and prototyping** è diverso dalla copia di un marchio. Il copyright, il marchio commerciale e l'immagine commerciale continuano a applicarsi a disegni distintivi, loghi e testi di marketing. Non spedire i marchi di un'altra azienda o un'interfaccia utente simile in modo confuso come se fosse la tua."],
      },
      {
        heading: "Prova lo smontaggio su un URL reale",
        paragraphs: ["Apri [, incolla un URL di riferimento pubblico, esegui](/#tool)**Page as context** o **Rebuild this web app**, scarica lo screenshot opzionale quando appare e compila il modello di analisi prima di chiedere il codice a qualsiasi modello. Nozioni di base sull'estrazione: [. Gettoni di design:](/blog/turn-website-into-ai-prompt)[. Immagine + testo:](/blog/copy-website-design-system-ai)[. Lista di controllo delle specifiche:](/blog/screenshot-to-prompt-website-rebuild)[. Reagisci + Tailwind trasferimento:](/blog/prompt-engineering-ai-coding-tools)[. Trasferimenti agli agenti:](/blog/url-to-tailwind-react-prompt)[,](/blog/clone-website-with-github-copilot)[. Schermate del negozio:](/blog/lovable-to-nextjs-prompt)[.](/blog/rebuild-online-store-bolt-lovable)"],
      },
    ],
    faq: [
      {
        question: "Come posso decodificare un sito web con l'intelligenza artificiale senza copiare il marchio?",
        answer: "Decostruisci layout, componenti, navigazione e CTA in un brief scritto, quindi ricostruisci con il tuo nome, logo, colori e testo. Utilizza il riferimento per la struttura e la gerarchia, non per la spedizione di marchi di terze parti o marchi simili.",
      },
      {
        question: "Quale modalità LinkToPrompt è migliore per il reverse engineering?",
        answer: "Utilizza la pagina come contesto per uno smontaggio scritto, ricostruisci questa app Web quando hai bisogno di sezioni e strutture di componenti per strumenti di codifica e copia il design quando hai bisogno principalmente di token e gerarchia visiva. La personalizzazione funziona per una domanda di analisi mirata.",
      },
      {
        question: "Ho bisogno dello screenshot dell'intera pagina per decodificare una pagina?",
        answer: "No. Per iniziare è sufficiente il messaggio di testo AI dall'HTML pubblico. Lo screenshot opzionale aiuta con la spaziatura, l'allineamento e il peso visivo. Se l'acquisizione fallisce, il messaggio di testo continua a funzionare: prendi nota tu stesso delle incognite visive.",
      },
      {
        question: "Posso scomporre un sito web in componenti con intelligenza artificiale per Cursor o v0?",
        answer: "SÌ. Compila una gerarchia di componenti dall'esportazione LinkToPrompt (o dal modello di analisi), quindi incolla il brief in Cursor, v0, Lovable, Bolt, ChatGPT o Claude. Chiedi prima la struttura, poi la rifinitura visiva.",
      },
      {
        question: "Funzionerà su un'app Web ricca di JavaScript?",
        answer: "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre in modo limitato. Preferisci un URL di marketing o di documenti pubblico oppure aggiungi manualmente le regioni mancanti nel modello di analisi.",
      },
      {
        question: "È consentito il reverse engineering del sito di un concorrente?",
        answer: "Studiare le pagine pubbliche per apprendere o creare prototipi è comune, ma si applicano ancora copyright, marchi e termini del sito. Non riprodurre risorse distintive del marchio né spedire l'interfaccia utente di un prodotto simile che può creare confusione senza autorizzazione.",
      },
    ],
  },
  "screenshot-to-prompt-website-rebuild": {
    title: "Schermata da richiedere: associa un'acquisizione a pagina intera al testo AI",
    description: "Screenshot da richiedere: abbina l'acquisizione di un sito Web a pagina intera con l'esportazione del testo AI di LinkToPrompt in ChatGPT, Claude, Cursor, v0, Lovable o Bolt: il prompt funziona ancora se l'immagine fallisce.",
    readingTime: "10 min",
    sections: [
      {
        heading: "I messaggi di testo e gli screenshot rispondono a domande diverse",
        paragraphs: ["Quando ricostruisci un sito web con l'intelligenza artificiale, un **text prompt** dice al modello cosa dice la pagina e come è strutturata. Un **full-page screenshot** mostra come appaiono effettivamente questi pezzi insieme: spaziatura, allineamento, contrasto e peso visivo che i riepiloghi HTML spesso appiattiscono."],
      },
      {
        heading: "Cosa genera LinkToPrompt da un URL",
        paragraphs: ["Incolli un **public http(s) URL**. LinkToPrompt recupera l'HTML della pagina (con protezioni SSRF), estrae segnali utili e utilizza OpenAI per produrre un prompt raffinato ottimizzato per la tua modalità (ricostruzione, progettazione, contesto o personalizzato) e lo strumento di destinazione."],
      },
      {
        heading: "Perché la coppia batte da sola",
        paragraphs: ["Uno screenshot da solo forza il modello a **OCR and guess**: le etichette dei pulsanti, la gerarchia delle intestazioni e i campi del modulo diventano pixel. I modelli spesso inventano sistemi di spaziatura o perdono schemi di carte ripetuti. Un messaggio di testo da solo è forte nelle stringhe e nell'ordine delle sezioni ma più debole nella densità, negli spazi bianchi e \"questa banda sembra più pesante di quella\"."],
      },
      {
        heading: "Passo dopo passo: URL del prompt + screenshot",
        paragraphs: ["Apri [, incolla l'URL di riferimento pubblico, seleziona](/#tool)**Rebuild** (o Design se hai principalmente bisogno di token), scegli lo strumento di destinazione e lascia abilitato lo screenshot opzionale. Generare."],
      },
      {
        heading: "Come collegarli entrambi in ciascun builder AI",
        paragraphs: ["**⟦B9⟧ and ⟦B12⟧:** Incolla il messaggio, quindi carica o incolla lo screenshot scaricato nello stesso messaggio. Le chat con funzionalità di visione utilizzano l'immagine per il layout mentre il testo mantiene esatte le etichette. LinkToPrompt emerge da questa punta quando ChatGPT o Claude è selezionato come bersaglio."],
      },
      {
        heading: "Quando lo screenshot aiuta di più e quando no",
        paragraphs: ["Gli screenshot aiutano quando la pagina è **visually dense**: livelli sovrapposti, griglie insolite, scale di testo strette o colori del marchio che l'estrazione cattura solo parzialmente. Aiutano anche quando l'HTML pubblico è scarno ma la pagina di marketing renderizzata dipinge comunque un layout chiaro che puoi vedere nell'acquisizione."],
      },
    ],
    faq: [
      {
        question: "Cosa significa \"screenshot da richiedere\" con LinkToPrompt?",
        answer: "Significa utilizzare uno screenshot a pagina intera insieme a un messaggio di testo generato da un URL pubblico. LinkToPrompt crea il prompt di testo dall'HTML recuperato tramite OpenAI e può mostrare uno screenshot opzionale accanto da scaricare e allegare in un generatore AI.",
      },
      {
        question: "Lo screenshot è necessario affinché la richiesta di testo funzioni?",
        answer: "No. Il messaggio di testo viene generato in modo indipendente. Se il backend dello screenshot non è disponibile o disattivi l'opzione, riceverai comunque il messaggio di pronto per l'intelligenza artificiale.",
      },
      {
        question: "LinkToPrompt invia lo screenshot a OpenAI?",
        answer: "No. OpenAI elabora il contenuto della pagina estratto per generare il messaggio di testo. Lo screenshot viene acquisito tramite un proxy server separato e non viene inviato a OpenAI da LinkToPrompt.",
      },
      {
        question: "Posso ricostruire un sito solo da uno screenshot?",
        answer: "Puoi provarci, ma i modelli spesso fraintendono le etichette e inventano la struttura. L'associazione dello screenshot con un'esportazione di testo da URL a prompt fornisce stringhe, ordine di sezione e vincoli più chiari.",
      },
      {
        question: "Quale modalità dovrei utilizzare per lo screenshot di un sito Web per codificare il flusso di lavoro delle richieste?",
        answer: "Utilizza Ricostruisci quando desideri aree di layout e segnali interattivi per gli strumenti di codifica. Usa il design quando i token e la gerarchia visiva contano di più. Molte persone generano Ricostruisci, quindi aggiungono un breve estratto di progettazione prima di allegare lo screenshot.",
      },
    ],
  },
  "turn-website-into-ai-prompt": {
    title: "Sito Web da sollecitare: trasforma qualsiasi sito in un prompt AI + Screenshot",
    description: "Sito Web per richiedere/trasformare un sito Web in un prompt AI: incolla un URL pubblico per il markdown strutturato più uno screenshot opzionale a pagina intera: per ChatGPT, Claude, Cursor, v0 e altro. Il testo funziona ancora se l'acquisizione fallisce.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Risposta breve: trasforma un sito web in un prompt AI (URL → prompt)",
        paragraphs: ["Ecco **how to turn a website into an AI prompt**: incolla un URL pubblico in [(o](https://www.linktoprompt.com/)[). Questo passaggio](/#tool)**website to prompt** / **URL to prompt** produce un markdown strutturato e pronto per l'intelligenza artificiale (titolo, sezioni, CTA e suggerimenti di layout) in modo da poter ricostruire o analizzare la pagina senza scaricare HTML grezzo. Scegli una modalità e uno strumento di destinazione, quindi copia il prompt. Ottieni anche un **optional full-page screenshot** accanto al testo; se la cattura fallisce, il **text prompt still works**."],
      },
      {
        heading: "Cosa legge LinkToPrompt (e cosa no)",
        paragraphs: ["LinkToPrompt recupera **publicly available HTML** su HTTP. Analizza la struttura del documento (intestazioni, paragrafi, collegamenti, immagini con testo alternativo e meta tag comuni) e riassume i segnali di progettazione come i colori primari e le famiglie di caratteri quando appaiono nei CSS o negli stili incorporati."],
      },
      {
        heading: "Passo dopo passo: dall'URL al prompt di clonazione utilizzabile",
        paragraphs: ["Inizia con **goal**, non con l'URL. La ricostruzione dell'intero prodotto richiede la modalità Ricostruisci e un target orientato alla codifica come Cursor. Per spiegare la pagina a ChatGPT per un brief di vendita è necessaria la modalità Contesto. La copia dell'aspetto richiede la modalità Progettazione. Lo strumento personalizza i titoli delle sezioni e le istruzioni nell'output per tale intento."],
      },
      {
        heading: "Scelta della modalità e dello strumento di destinazione",
        paragraphs: ["**Rebuild** enfatizza le regioni del layout, i confini dei componenti e gli elementi interattivi in ​​modo che un agente possa ricreare un'interfaccia funzionante. **Design** sottolinea i token - colori, scala dei caratteri, spaziatura - e la gerarchia visiva per il lavoro del sistema di progettazione; vedere [.](/blog/copy-website-design-system-ai)**Context** appiattisce la pagina in una narrazione leggibile adatta per analisi, riepiloghi o domande sui prodotti in ChatGPT e Claude, trattati più dettagliatamente in [.](/blog/website-to-prompt-chatgpt-claude)**Custom** ti consente di governare con la tua linea di istruzioni."],
      },
      {
        heading: "Controlli di qualità prima di premere Invia",
        paragraphs: ["Verifica **critical strings**: nome del prodotto, prezzi, esclusioni di responsabilità legali e testo CTA. Nell'estrazione può mancare il testo all'interno delle immagini o degli elementi della tela; sostituirli manualmente."],
      },
      {
        heading: "Quando rigenerare rispetto alla modifica manuale",
        paragraphs: ["Rigenera quando cambi modalità o strumento di destinazione: riscrive i paragrafi di inquadratura nella parte superiore del prompt. Modifica manualmente quando la struttura è corretta ma alcuni fatti sono sbagliati; che è più veloce e mantiene stabili i confini della sezione già visti dal modello."],
      },
      {
        heading: "Più guide",
        paragraphs: ["Hai bisogno di uno scheletro riutilizzabile dopo l'estrazione? Vedi [. Preferisci un brief con le specifiche del prodotto? Vedi](/blog/web-app-clone-prompt-template)[. Preferisci uno smontaggio della struttura prima della codifica? Vedi](/blog/website-to-prd-prompt)[. Convertire un'anteprima Lovable/Bolt/v0 in Next.js? Vedi](/blog/reverse-engineer-website-with-ai)[. Modernizzare il tuo sito? Vedi](/blog/lovable-to-nextjs-prompt)[. Ricostruire una pagina del negozio? Vedi](/blog/redesign-website-with-ai-prompt)[. Una sola banda UI? Vedi](/blog/rebuild-online-store-bolt-lovable)[.](/blog/copy-ui-section-from-website-ai)"],
      },
    ],
    faq: [
      {
        question: "Come trasformo un sito web in un prompt AI?",
        answer: "Incolla un URL pubblico in LinkToPrompt, scegli una modalità e uno strumento di destinazione, quindi copia il markdown strutturato. Il passaggio dal sito web al prompt/dall'URL al prompt produce intestazioni, CTA, suggerimenti di layout e segnali di copia, oltre a uno screenshot opzionale a pagina intera accanto al testo.",
      },
      {
        question: "Che cos'è un flusso di lavoro da sito Web a richiesta o da URL a richiesta?",
        answer: "Incolli l'URL di una pagina pubblica, LinkToPrompt recupera l'HTML e genera un markdown pronto per l'intelligenza artificiale (e uno screenshot opzionale a pagina intera). Quindi incolli il brief congelato in ChatGPT, Claude, Cursor o in un altro strumento invece di sperare che il modello possa sfogliare il collegamento live.",
      },
      {
        question: "LinkToPrompt fornisce una richiesta di clonazione e uno screenshot?",
        answer: "SÌ. Ogni esecuzione produce un messaggio di testo pronto per l'intelligenza artificiale dall'HTML pubblico. Uno screenshot a pagina intera è facoltativo e viene visualizzato accanto al messaggio una volta completata l'acquisizione. Se lo screenshot fallisce, la richiesta di clonazione del testo funziona ancora.",
      },
      {
        question: "LinkToPrompt può accedere alle pagine dietro un login?",
        answer: "No. Recupera solo HTML pubblico. Se il contenuto viene visualizzato solo dopo l'accesso, esporta ciò che ti serve manualmente o utilizza un URL di gestione temporanea pubblica.",
      },
      {
        question: "Viene eseguito JavaScript sulla pagina?",
        answer: "No. Analizza la risposta HTML iniziale. I siti renderizzati dal client potrebbero richiedere un URL pubblico diverso o note aggiuntive da parte tua.",
      },
      {
        question: "I miei URL vengono salvati sui vostri server?",
        answer: "LinkToPrompt è progettato per non memorizzare gli URL inviati o il testo del prompt generato per un successivo recupero. Tratta gli output come qualsiasi bozza sensibile e archiviali dove preferisci.",
      },
      {
        question: "Quale modalità dovrei usare per prima?",
        answer: "Utilizza Contesto per esplorare pagine sconosciute, Progetta per l'estrazione visiva e Ricostruisci quando desideri una struttura simile a un codice. È possibile cambiare modalità e confrontare gli output.",
      },
      {
        question: "Posso utilizzare il prompt a livello commerciale?",
        answer: "Il messaggio descrive il contenuto pubblico di un sito di terze parti. Rispettare marchi, diritti d'autore e termini di utilizzo del sito a cui si fa riferimento; LinkToPrompt non concede il diritto di copiare quel sito.",
      },
    ],
  },
  "url-to-tailwind-react-prompt": {
    title: "URL del sito web per reagire e codice Tailwind (prompt AI + screenshot)",
    description: "Trasforma qualsiasi URL di un sito web pubblico in React / Next.js + Tailwind CSS con un prompt pronto per l'intelligenza artificiale più uno screenshot opzionale a pagina intera, quindi incollalo in Cursor, v0, Lovable, Bolt, ChatGPT o Claude.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Risposta breve: URL → Reagisci + prompt Tailwind (+ screenshot)",
        paragraphs: ["Per trasformare un **public website URL into React / ⟦B24⟧ + ⟦B30⟧ CSS** con AI, incolla l'URL in [(o](https://www.linktoprompt.com/)[). Ottieni un](/#tool)**text prompt** pronto per l'intelligenza artificiale che blocca struttura, etichette e suggerimenti di layout dall'HTML pubblico, oltre a un **optional full-page screenshot**. Incolla entrambi in Cursor, v0, Lovable, Bolt, ChatGPT o Claude e chiedi una ricostruzione di **React + ⟦B31⟧**—componenti, classi di utilità e dati simulati—non un vago \"fallo in Tailwind\"."],
      },
      {
        heading: "Perché \"converti questo URL in Tailwind\" fallisce senza un brief congelato",
        paragraphs: ["La maggior parte degli strumenti di codifica non è in grado di eseguire la scansione in modo affidabile di una pagina live durante la chat. Un semplice URL o \"converti questo sito in React + Tailwind\" produce griglie di carte generiche, statistiche inventate e nomi di classi che ignorano la gerarchia di riferimento. Un'esportazione LinkToPrompt blocca **what the public HTML actually shows** (etichette di navigazione, ordine delle sezioni, verbi dei pulsanti) in modo che la tua stack line (“Next.js App Router, TypeScript, Tailwind CSS”) abbia qualcosa di concreto su cui mappare."],
      },
      {
        heading: "Passo dopo passo: URL pubblico → React + prompt Tailwind + screenshot",
        paragraphs: ["**1. Pick one public screen.** Preferisci un URL di marketing, di documenti o di destinazione in cui titoli e CTA compaiono nell'HTML iniziale. Le shell pesanti renderizzate dal client possono essere estratte in modo sottile."],
      },
      {
        heading: "Modalità ricostruzione vs progettazione per React + Tailwind",
        paragraphs: ["**Rebuild** blocca l'ordine delle sezioni, le regioni nidificate e le stringhe CTA: ideale quando mapperai ciascuna banda su un componente React. **Design** inventaria colori, ruoli dei caratteri, raggio e ritmo di spaziatura: ideale quando definirai token del tema Tailwind o variabili `@theme` prima di codificare l'interfaccia utente."],
      },
      {
        heading: "Associa il messaggio di testo allo screenshot in ciascuno strumento",
        paragraphs: ["**⟦B12⟧:** Salva `references/page-spec.md` e `references/page.png`, @-menziona entrambi, richiede classi di utilità Tailwind (o classi token) e componenti denominati. L'accettazione controlla le etichette del prompt."],
      },
      {
        heading: "Avvertenze prima di spedire la ricostruzione",
        paragraphs: ["L'estrazione è **public HTML only**: le SPA e le app autenticate possono produrre brief sottili; aggiungi manualmente le regioni mancanti. Sempre **replace third-party copy and branding** prima di qualsiasi distribuzione pubblica. Il **screenshot is optional**; non bloccare mai in caso di errore di acquisizione."],
      },
    ],
    faq: [
      {
        question: "Come posso convertire l'URL di un sito web in React e Tailwind con AI?",
        answer: "Incolla un URL pubblico in LinkToPrompt, genera un prompt di ricostruzione e/o progettazione più uno screenshot opzionale a pagina intera, anteponi lo stack Next.js + Tailwind e i limiti del file, quindi incollalo in Cursor, v0, Lovable, Bolt, ChatGPT o Claude e ripetere le liste di controllo delle etichette.",
      },
      {
        question: "Dovrei usare Ricostruisci o Copia il progetto per il codice Tailwind?",
        answer: "Utilizza Ricostruisci per l'ordine delle sezioni, i componenti e gli inviti all'azione. Utilizza Copia il disegno per i colori, i ruoli di tipo e la spaziatura che mapperai ai token del tema Tailwind. Molti team uniscono entrambi in un unico file di riferimento.",
      },
      {
        question: "Ho bisogno dello screenshot a pagina intera per generare il codice React + Tailwind?",
        answer: "No. Il prompt di testo viene generato autonomamente dall'HTML pubblico. Lo screenshot opzionale aiuta con la spaziatura e il peso visivo. Se l'acquisizione fallisce, continuare con il messaggio di testo.",
      },
      {
        question: "Funzionerà su una SPA ricca di JavaScript?",
        answer: "LinkToPrompt legge l'HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA potrebbero estrarre in modo limitato. Preferisci un URL pubblico più statico o aggiungi manualmente le regioni mancanti prima di chiedere conferma.",
      },
      {
        question: "Posso spedire l'interfaccia utente ricostruita con il marchio del sito di riferimento?",
        answer: "No. Utilizza il flusso di lavoro per la struttura e la gerarchia del tuo progetto o per l'apprendimento. Sostituisci loghi, marchi e risorse distintive del marchio a meno che tu non abbia il permesso.",
      },
    ],
  },
  "web-app-clone-prompt-template": {
    title: "Richiesta di clonazione dell'app Web: modello copia-incolla per clonare qualsiasi sito",
    description: "Un modello di prompt riutilizzabile per il clone dell'app Web: obiettivo, layout, componenti, token, stack, vincoli, oltre a come compilarlo da un URL con LinkToPrompt.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Cos'è in realtà un \"prompt di clonazione\".",
        paragraphs: ["Un **clone prompt** è un brief strutturato che indica a uno strumento di codifica AI cosa ricostruire: l'obiettivo, le pagine o le sezioni, il layout, i componenti, i token di progettazione, le interazioni, lo stack tecnologico e i vincoli rigidi. Senza quello scheletro, \"clonare questa app web\" di solito produce una dashboard generica: etichette errate, metriche inventate e impostazioni predefinite della scheda viola."],
      },
      {
        heading: "Copia e incolla: modello di richiesta di clonazione dell'app Web",
        paragraphs: ["Crea un `clone-prompt.md` (o incollalo nella chat) con questi **exact headings** in ordine. Sostituisci le indicazioni sotto ciascuna intestazione con le specifiche della tua pagina di riferimento. I modelli seguono titoli stabili in modo più affidabile rispetto alla prosa in forma libera."],
      },
      {
        heading: "Compila il modello da una pagina reale con LinkToPrompt",
        paragraphs: ["Apri [. Incolla un](/#tool)**public http(s) URL** dove appare la copia importante nell'HTML iniziale: le pagine di marketing e i documenti di solito estraggono meglio delle pesanti shell solo client."],
      },
      {
        heading: "Adattare il modello compilato per strumento",
        paragraphs: ["**⟦B0⟧:** Anteponi i limiti del file (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Richiedi un breve piano, quindi l'implementazione. @-menziona `clone-prompt.md` e allega lo screenshot quando la chat accetta le immagini. Preferire i follow-up chirurgici che citino i titoli del modello. Dettagli: [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Copyright e marchi: ricostruisci il tuo design",
        paragraphs: ["Un prompt di clonazione è un aiuto **learning and prototyping**. Il diritto d'autore, il marchio commerciale e l'immagine commerciale si applicano ancora a design distintivi, loghi, testi e risorse del marchio. Non inviare marchi di un'altra azienda, marketing letterale o un'interfaccia utente di prodotto simile in modo confuso come se fosse tuo."],
      },
      {
        heading: "Elenco di controllo rapido prima di premere Genera nel builder",
        paragraphs: ["Conferma i nomi **Goal** del modello in una schermata. Conferma che **Pages / sections** corrisponda all'esportazione LinkToPrompt pulita in ordine. Confermare il divieto del **Constraints** prova sociale inventata. Conferma che lo stack tecnologico corrisponda al repository che aprirai."],
      },
    ],
    faq: [
      {
        question: "Cos'è la richiesta di clonazione di un'app Web?",
        answer: "Si tratta di un brief strutturato (obiettivo, sezioni, layout, componenti, token di progettazione, interazioni, stack e vincoli) che uno strumento di codifica AI può seguire per ricostruire uno schermo. Un modello riutilizzabile mantiene tali intestazioni coerenti tra i progetti.",
      },
      {
        question: "Come posso compilare una richiesta di clonazione da un sito Web live?",
        answer: "Incolla un URL pubblico in LinkToPrompt, utilizza la modalità Ricostruisci (e facoltativamente Progettazione), modifica l'esportazione, quindi mappa sezioni e token nel modello. Aggiungi il tuo obiettivo, stack e non-obiettivi. Scarica lo screenshot opzionale a pagina intera come riferimento visivo.",
      },
      {
        question: "Lo screenshot deve avere successo?",
        answer: "No. LinkToPrompt genera il messaggio di testo anche quando lo screenshot non è disponibile. Continua con il testo modificato e nota tu stesso le lacune visive.",
      },
      {
        question: "Posso utilizzare lo stesso prompt di clonazione in Cursor, v0, Lovable e Bolt?",
        answer: "SÌ. Conserva lo stesso modello compilato della fonte della verità. Adattare il preambolo: percorsi dei file per Cursor, bande tagliate per v0, lingua del prodotto/schermata per Lovable e Bolt.",
      },
      {
        question: "È legale clonare l'interfaccia utente di un'altra app Web?",
        answer: "Le pagine pubbliche possono informare l'apprendimento e i prototipi privati, ma si applicano ancora copyright, marchi e trade dress. Ricostruisci con il tuo marchio e non spacciare l'identità di un'altra azienda per tua a meno che tu non abbia il permesso.",
      },
    ],
  },
  "website-to-lovable-bolt-v0-prompt": {
    title: "Sito Web su Lovable, Bolt.new o v0 Prompt (+ Screenshot)",
    description: "Trasforma qualsiasi URL di un sito web pubblico in un prompt Lovable, Bolt.new o v0 più uno screenshot facoltativo a pagina intera: markdown pronto per l'intelligenza artificiale per shell di app, landing e pagine di negozio.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Risposta breve: URL del sito web → Lovable / Bolt.new / v0 prompt + screenshot",
        paragraphs: ["Un prompt **website to ⟦B2⟧**, **⟦B3⟧.new** o **⟦B1⟧** si avvia allo stesso modo: incolla un URL pubblico in [(o](https://www.linktoprompt.com/)[), scegli](/#tool)**Rebuild** (o **Design**), imposta lo strumento di destinazione e copia il markdown AI-ready più un **optional full-page screenshot**. Usalo per landing, shell di app, dashboard o pagine di negozi, non solo per vetrine. Una richiesta di una riga \"clona questa pagina di destinazione SaaS\" lascia i costruttori a indovinare le etichette e l'ordine delle sezioni; un brief **website-to-prompt** congelato blocca ciò che l'HTML pubblico mostra effettivamente."],
      },
      {
        heading: "Passaggio 1: genera il prompt (e lo screenshot facoltativo)",
        paragraphs: ["Apri [. Incolla un](/#tool)**public http(s) URL** dove la copia e il layout importanti appaiono nell'HTML iniziale: le pagine di marketing e i documenti di solito funzionano meglio delle shell pesantemente renderizzate dal client."],
      },
      {
        heading: "Passaggio 2: cosa incollare in Lovable",
        paragraphs: ["Nella chat di Lovable, incolla **edited ⟦B0⟧ export** come primo messaggio. Guida con un obiettivo su una sola riga: \"Ricostruisci questa singola schermata come demo con dati fittizi; nessuna autenticazione\". Quindi incolla l'intero blocco di markdown."],
      },
      {
        heading: "Passaggio 3: cosa incollare in Bolt",
        paragraphs: ["Bolt funziona bene quando il prompt si legge come **product brief**: nome visualizzato, obiettivo utente, campi e azioni principali. Mantieni il corpo della ricostruzione LinkToPrompt, quindi anteponi due righe brevi: lo stack desiderato e i non obiettivi espliciti (nessun pagamento, nessuna API live, solo righe fittizie)."],
      },
      {
        heading: "Passaggio 4: cosa incollare in v0",
        paragraphs: ["v0 tende a brillare sui prompt **component-sized**. Riduci l'esportazione LinkToPrompt alle band che ti interessano per prime (eroe, griglia delle funzionalità, listino dei prezzi) invece di scaricare un lungo dump di più pagine in un unico messaggio."],
      },
      {
        heading: "Esempio di struttura di prompt seguita dai builder",
        paragraphs: ["Prima di incollarlo in Lovable, Bolt o v0, modella l'esportazione LinkToPrompt in un breve brief che il builder può eseguire. Uno scheletro affidabile si presenta così:"],
      },
      {
        heading: "Suggerimenti per l'iterazione senza perdere il riferimento",
        paragraphs: ["Conserva il markdown pulito in un file (`reference.md`) in modo che ogni follow-up citi la stessa fonte di verità. Quando il builder va alla deriva, incolla solo la sezione non corrispondente, non l'intero documento, e cita i criteri di accettazione: \"L'etichetta CTA primaria corrisponde al prompt\", \"La barra laterale ha cinque elementi elencati nella sezione di ricostruzione\"."],
      },
      {
        heading: "Flussi di lavoro correlati",
        paragraphs: ["Percorsi costruttori dedicati: [,](/blog/clone-website-with-lovable)[. Costruire una vetrina o una griglia di prodotti? Vedi](/blog/clone-website-with-⟦B3⟧)[. Costruire invece un agente locale? Vedi](/blog/rebuild-online-store-bolt-lovable)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[o](/blog/clone-website-with-windsurf-replit-agent)[. Esportare un'app Lovable/Bolt/v0 nel router app Next.js? Vedi](/blog/clone-website-with-gemini)[.](/blog/lovable-to-nextjs-prompt)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt può generare un prompt del builder AI Bolt.new o Lovable da un sito web?",
        answer: "SÌ. Incolla un URL pubblico, imposta lo strumento di destinazione su Lovable, Bolt o v0 e copia il markdown pronto per l'intelligenza artificiale (più uno screenshot facoltativo a pagina intera). Lo stesso testo pulito viene incollato in uno qualsiasi dei tre builder.",
      },
      {
        question: "È un prompt del costruttore di negozi AI Bolt.new / Lovable?",
        answer: "Può essere. Utilizza la modalità Ricostruisci sull'URL di un negozio, di una collezione o di un prodotto pubblico, quindi incollalo in Bolt o Lovable con prodotti fittizi e senza pagamento in tempo reale. Per un elenco di controllo incentrato sul negozio, consulta la guida del negozio online collegata in questo articolo.",
      },
      {
        question: "Ho bisogno dello screenshot per Lovable, Bolt o v0?",
        answer: "No. Il messaggio di testo viene generato da solo. Lo screenshot a pagina intera è una base visiva opzionale. Se lo screenshot non è disponibile, continua con il messaggio di testo e annota tu stesso eventuali incognite visive.",
      },
      {
        question: "Come posso trasformare un'app Lovable.dev in una richiesta di conversione Next.js?",
        answer: "Genera un prompt di ricostruzione dall'URL di anteprima pubblico Lovable, quindi segui la guida da Lovable.dev a Next.js: incolla il brief in Cursor o in un altro agente e richiedi uno scaffold per router app.",
      },
      {
        question: "Devo utilizzare la modalità Ricostruisci o Progetta per questi strumenti?",
        answer: "Utilizza Ricostruisci quando desideri la struttura della sezione, gli inviti all'azione e le regioni dei componenti. Utilizza Design quando hai bisogno principalmente di colori, testo e spaziatura. Molti flussi di lavoro eseguono prima la ricostruzione, quindi incollano un breve estratto di progettazione per i token.",
      },
      {
        question: "Lovable, Bolt o v0 recupereranno il sito web live per me?",
        answer: "Non fare affidamento su quello. Incolla il markdown LinkToPrompt (e allega lo screenshot quando puoi) in modo che il builder abbia un brief congelato a forma di pagina invece di un semplice URL.",
      },
      {
        question: "Posso utilizzare questo flusso di lavoro per la pagina di un negozio o di una vetrina?",
        answer: "Sì per una singola scheda di prodotto pubblica, collezione o pagina di destinazione del negozio in cui la copia appare nell'HTML. Applica il primo passaggio a una schermata, utilizza prodotti e prezzi fittizi dal prompt e salta il pagamento dal vivo. Consulta la guida dedicata al negozio online per le istruzioni per l'acquisto di Bolt e Lovable.",
      },
      {
        question: "È come clonare un concorrente pixel-perfect?",
        answer: "No. Il flusso di lavoro fornisce un aiuto specifico per ricostruire con la propria identità di prodotto. Il copyright, il marchio commerciale e l'immagine commerciale si applicano ancora ai design distintivi. Utilizza i riferimenti per l'apprendimento e la prototipazione a meno che tu non abbia il permesso.",
      },
      {
        question: "Cosa succede se Bolt.new o Lovable inventa testimonianze o metriche?",
        answer: "Rispondi con una lista di controllo: elimina eventuali statistiche, premi o citazioni che non sono nel testo LinkToPrompt. Preferisci \"abbinare le stringhe del prompt\" piuttosto che \"renderlo più persuasivo\".",
      },
    ],
  },
  "website-to-prd-prompt": {
    title: "Sito Web per PRD: richiesta delle specifiche del prodotto per i costruttori di intelligenza artificiale",
    description: "Da sito Web a PRD: trasforma qualsiasi URL di app Web pubblica in un prompt delle specifiche del prodotto più screenshot facoltativi: storie, requisiti e criteri di accettazione per gli sviluppatori di intelligenza artificiale.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Risposta breve: sito web al PRD da un URL pubblico",
        paragraphs: ["Un flusso di lavoro **website to PRD** trasforma un'app Web pubblica o un URL di marketing in un **product-spec prompt** (dichiarazione del problema, utenti, lavori da svolgere, requisiti dello schermo, campi dati e criteri di accettazione) prima di chiedere a un costruttore di intelligenza artificiale di scrivere il codice. Incolla l'URL in [(o](https://www.linktoprompt.com/)[), genera un prompt di testo pronto per l'intelligenza artificiale più un](/#tool)**optional full-page screenshot**, quindi rimodella l'esportazione in un PRD che il builder può eseguire. Se la cattura fallisce, il **text prompt still works**."],
      },
      {
        heading: "Quando un prompt PRD batte un prompt di ricostruzione",
        paragraphs: ["Utilizza un **product-spec prompt** quando la pagina pubblicata è un riferimento per *cosa fa il prodotto*, non un design a cui devi far corrispondere pixel per pixel. Casi tipici: smontaggio competitivo nella tua roadmap, trasformazione del sito di marketing di un concorrente in storie di arretrati o briefing a un costruttore di intelligenza artificiale prima di scegliere uno stack."],
      },
      {
        heading: "Passaggio 1: genera il page brief (+ screenshot opzionale)",
        paragraphs: ["Apri [. Incolla uno](/#tool)**public http(s) URL**. Scegli **Rebuild** quando desideri regioni, CTA ed etichette simili a campi; scegli **Context** quando hai principalmente bisogno di una narrativa leggibile per la ricerca. Imposta lo strumento di destinazione sul costruttore di cui parlerai successivamente (Cursor, Lovable, Bolt, v0, ChatGPT, Claude o generico)."],
      },
      {
        heading: "Passaggio 2: rimodellare l'esportazione in uno scheletro PRD",
        paragraphs: ["Mantieni le sezioni LinkToPrompt come **evidence**, quindi riscrivi la parte superiore del documento come specifica del prodotto. Uno scheletro affidabile si presenta così:"],
      },
      {
        heading: "Passaggio 3: scrivere i requisiti che gli sviluppatori di intelligenza artificiale possono eseguire",
        paragraphs: ["Traduci l'interfaccia utente visibile in **testable requirements**, non in vibrazioni. \"La CTA primaria avvia la prova\" diventa \"L'etichetta del pulsante principale corrisponde alla stringa di riferimento; il clic apre lo stub `/signup` con successo simulato\". I moduli diventano elenchi di campi: nome, tipo, obbligatorio, suggerimento di convalida."],
      },
      {
        heading: "Esempio di blocco prompt PRD (riempire dall'esportazione)",
        paragraphs: ["Dopo la pulizia, anteponi un breve blocco come il seguente, quindi incolla il corpo LinkToPrompt sotto un'intestazione `## Reference page extraction`:"],
      },
      {
        heading: "Rivedi l'elenco di controllo prima di affidarlo a un costruttore di intelligenza artificiale",
        paragraphs: ["Conferma che ogni riga di accettazione sia associata a qualcosa nell'estrazione pulita o alla voce del tuo prodotto, non a metriche della concorrenza indovinate. La conferma dei non goal appare due volte: una volta nell'intestazione PRD e una volta nel primo messaggio di chat al costruttore."],
      },
      {
        heading: "Flussi di lavoro correlati",
        paragraphs: ["Panoramica dell'estrazione: [. Smontaggio della struttura:](/blog/turn-website-into-ai-prompt)[. Percorsi clone dell'interfaccia utente:](/blog/reverse-engineer-website-with-ai)[,](/blog/clone-web-app-ui-with-ai)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[,](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "Cosa significa “sito web del PRD”?",
        answer: "Significa trasformare un sito Web pubblico o l'URL di un'app Web in una richiesta in stile requisiti del prodotto (utenti, ambito, requisiti e criteri di accettazione) in modo che un costruttore di intelligenza artificiale possa implementare il tuo prodotto anziché indovinare solo da un semplice URL o screenshot.",
      },
      {
        question: "In che modo un prompt PRD è diverso da un prompt di ricostruzione?",
        answer: "Una richiesta di ricostruzione enfatizza le regioni di layout, le etichette e la gerarchia visiva per la clonazione di uno schermo. Un prompt PRD enfatizza l'intento, l'ambito e i requisiti verificabili del prodotto. Spesso si inizia dalla stessa esportazione LinkToPrompt e si riscrive la parte superiore del documento.",
      },
      {
        question: "LinkToPrompt emette automaticamente un PRD finito?",
        answer: "No. Genera un page brief pronto per l'intelligenza artificiale da HTML pubblico più uno screenshot opzionale a pagina intera. Rimodella quel brief in sezioni PRD e criteri di accettazione prima di consegnarlo a un costruttore.",
      },
      {
        question: "Ho bisogno dello screenshot per un flusso di lavoro da sito web a PRD?",
        answer: "No. Il messaggio testuale è sufficiente per redigere i requisiti. Allega lo screenshot facoltativo quando desideri una base visiva per la spaziatura e la gerarchia. Se l'acquisizione fallisce, continuare con il messaggio di testo.",
      },
      {
        question: "Quale modalità LinkToPrompt dovrei usare per un PRD?",
        answer: "Utilizza Ricostruisci quando CTA, moduli e struttura delle sezioni sono importanti per i requisiti. Utilizza Contesto quando hai principalmente bisogno di una narrazione della pagina leggibile per la ricerca. Molti team eseguono Rebuild una volta, quindi modificano l'esportazione in intestazioni PRD.",
      },
      {
        question: "Posso usarlo per dashboard di prodotti autenticati?",
        answer: "LinkToPrompt recupera solo HTML pubblico. Per le app di solo accesso, utilizza un URL di marketing pubblico o di documenti oppure incolla tu stesso le regioni mancanti nel PRD.",
      },
      {
        question: "L’intelligenza artificiale inventerà parametri o testimonianze nel PRD?",
        answer: "Potrebbe, a meno che tu non lo proibisca. Dichiara che le statistiche, i premi e le citazioni devono provenire dal riferimento ripulito o dalla tua copia approvata ed elimina qualsiasi cosa inventata durante la revisione.",
      },
    ],
  },
  "website-to-prompt-chatgpt-claude": {
    title: "Sito Web al prompt ChatGPT/Claude + Screenshot",
    description: "Incolla un URL pubblico per un prompt di contesto pronto per ChatGPT/Claude più uno screenshot facoltativo a pagina intera. Gratuito, senza account: il testo funziona anche se l'acquisizione fallisce.",
    readingTime: "10 min",
    sections: [
      {
        heading: "Risposta breve: sito web per richiedere ChatGPT e Claude",
        paragraphs: ["**Website to prompt** per ChatGPT e Claude significa convertire una pagina web pubblica in markdown leggibile (intestazioni, testo del corpo, elenchi e metadati), quindi incollare quel blocco **URL to prompt** come contesto. LinkToPrompt offre anche un **optional full-page screenshot** accanto al testo. Un semplice collegamento è solo una stringa; la maggior parte delle chat non recupera la pagina per te. Usa [o](https://www.linktoprompt.com/)[in modalità](/#tool)**Context** per produrre quel documento gratuitamente, senza account. Se lo screenshot non è disponibile, **text prompt still works**."],
      },
      {
        heading: "Limiti onesti dell'estrazione HTML",
        paragraphs: ["LinkToPrompt legge HTML raggiungibile pubblicamente. Non ti consente di accedere ai siti, non esegue il rendering completo lato client e non conserva l'URL o l'output sul server per una ricerca successiva. Questi vincoli proteggono la privacy ma significano che devi scegliere gli URL con saggezza."],
      },
      {
        heading: "Strutturare il messaggio in ChatGPT",
        paragraphs: ["Metti **instructions first**, contesto secondo. Esempio di apertura: \"Utilizza solo il CONTESTO DELLA PAGINA di seguito. Intestazioni delle sezioni delle citazioni quando rispondi. Se mancano informazioni, dillo. \" Quindi incolla l'output del contesto LinkToPrompt."],
      },
      {
        heading: "Strutturare il messaggio in Claude",
        paragraphs: ["Claude gestisce bene le finestre di contesto di grandi dimensioni, tuttavia, i piè di pagina **trim boilerplate** e il nav duplicato per risparmiare token per la sostanza. Mantieni il blocco di istruzioni breve e imperativo."],
      },
      {
        heading: "Budget dei token e strategia di Chunking",
        paragraphs: ["Le lunghe pagine di policy e gli hub di documentazione possono superare le dimensioni confortevoli del contesto anche nei modelli con finestre di grandi dimensioni. **Chunk by heading**: incolla un sottoalbero H2 per messaggio con un preambolo di istruzione condiviso salvato nel primo messaggio."],
      },
      {
        heading: "Casi d'uso che funzionano bene",
        paragraphs: ["**Competitive teardowns**: estrai la pagina di posizionamento di un rivale, chiedi angoli di differenziazione senza inventare la sua tabella di marcia. **Support deflection**: trasforma una FAQ pubblica in modelli di email per i clienti con i collegamenti conservati. **Policy review**: riassumere le sezioni dei termini; segnalare un linguaggio ambiguo senza consulenza legale."],
      },
      {
        heading: "Copia su sicurezza, privacy e conformità",
        paragraphs: ["L'HTML pubblico può comunque contenere email, nomi di dipendenti o percorsi interni in commenti e metadati. Scorri il ribasso e oscura prima di inviare a fornitori di chat di terze parti se la tua politica lo richiede."],
      },
      {
        heading: "Dalla chat contestuale all'azione",
        paragraphs: ["Una volta terminata l'analisi della chat, promuovi le conclusioni in **build prompts**. Un aggiornamento dell'atterraggio potrebbe iniziare in Contesto, quindi passare alla modalità Ricostruisci per [.](/blog/rebuild-landing-page-prompt)"],
      },
    ],
    faq: [
      {
        question: "ChatGPT sfoglia l'URL se incollo solo il collegamento?",
        answer: "Un URL semplice non sostituisce il contenuto della pagina nella maggior parte dei flussi di lavoro. Incolla il markdown estratto o abilita la navigazione se il tuo piano lo supporta, quindi conferma ciò che è stato effettivamente recuperato.",
      },
      {
        question: "LinkToPrompt fornisce sia un messaggio che uno screenshot?",
        answer: "SÌ. Ogni esecuzione produce un messaggio di testo pronto per l'intelligenza artificiale dall'HTML pubblico. Uno screenshot a pagina intera è facoltativo e viene visualizzato accanto al messaggio una volta completata l'acquisizione. Se lo screenshot fallisce, il messaggio di testo funziona ancora per ChatGPT o Claude.",
      },
      {
        question: "La modalità Contesto è diversa dalla modalità Ricostruisci?",
        answer: "SÌ. La modalità contesto ottimizza la lettura e l'analisi in chat. La modalità di ricostruzione enfatizza il layout e i componenti per gli agenti di codifica.",
      },
      {
        question: "Posso combinare più pagine in una chat?",
        answer: "Genera un prompt per URL, etichetta ciascun blocco e indica al modello di mantenere le fonti separate. Unisci i riepiloghi solo dopo che esistono note per pagina.",
      },
      {
        question: "Claude ricorderà la pagina in un nuovo progetto?",
        answer: "No. Riincolla il contesto o memorizzalo in un file che carichi a ogni sessione.",
      },
      {
        question: "Come posso ridurre l'utilizzo dei token?",
        answer: "Elimina la navigazione, i banner dei cookie e le sezioni dei commenti dal markdown. Riepilogare gli archivi di blog ripetitivi prima di incollarli.",
      },
    ],
  },
};

export default translations;
