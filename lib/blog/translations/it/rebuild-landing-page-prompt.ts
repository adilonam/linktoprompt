import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt per Landing Page per Strumenti di Codifica AI",
  "description": "Prompt per landing page per strumenti AI: mappa delle sezioni, CTA e controlli di accettazione. Parti da un URL pubblico per la struttura, più uno screenshot opzionale a pagina intera.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Risposta breve: prompt per landing page / prompt per la ricostruzione di landing page",
      "paragraphs": [
        "Un **prompt per landing page** (o **prompt per la ricostruzione di landing page**) indica a uno strumento di codifica AI la mappa di conversione—CTA primaria, ordine delle sezioni, blocchi di prova e controlli di accettazione—in modo che non inventi un layout generico \"hero-più-tre-colonne\". Parti da un URL di riferimento reale quando hai bisogno di estrazione: [LinkToPrompt](https://www.linktoprompt.com/en) in modalità **Rebuild** (o [lo strumento sulla homepage](/#tool)) estrae l'ordine delle sezioni, i titoli, i punti elenco e le etichette dei pulsanti dall'HTML pubblico in un prompt di testo pronto per l'AI, più uno **screenshot opzionale a pagina intera**; abbinalo alle tue note \"sacro vs decorativo\". Se l'acquisizione fallisce, il **prompt di testo funziona comunque**.",
        "Una landing page non è una homepage generica. Ha una **singola azione primaria**, prove a supporto e un arco narrativo: problema, soluzione, credibilità, gestione delle obiezioni, CTA. Esplicita quell'arco, o il modello riempirà i vuoti con schemi di template.",
        "Hai bisogno prima del **passaggio da URL → v0 / Lovable / Bolt / Cursor**? Vedi [Prompt per landing page da un URL](/blog/landing-page-prompt-from-url). Se non hai mai convertito un URL prima, leggi [Trasforma un sito web in un prompt AI](/blog/turn-website-into-ai-prompt). Stai modernizzando il **tuo** sito obsoleto (mantieni l'IA, aggiorna l'interfaccia utente)? Vedi [Riprogetta il tuo sito web con l'AI](/blog/redesign-website-with-ai-prompt)—questo articolo sulle landing page riguarda la struttura di conversione, non un completo aggiornamento del brand. Preferisci un brief di specifiche di prodotto prima del codice UI? Vedi [Da sito web a PRD: prompt per specifiche di prodotto per costruttori AI](/blog/website-to-prd-prompt). Preferisci prima una scomposizione della struttura? Vedi [Come fare reverse engineering di un sito web con l'AI](/blog/reverse-engineer-website-with-ai). Hai bisogno solo dell'hero o della fascia di prezzo—non dell'intera landing? Vedi [Copia una sezione UI da qualsiasi sito web con l'AI](/blog/copy-ui-section-from-website-ai). Per uno scheletro di **prompt clone** riutilizzabile a più sezioni, vedi [Prompt clone per web app: un template copia-incolla](/blog/web-app-clone-prompt-template). Stai ricostruendo un negozio online invece di una landing di marketing? Vedi [Ricostruisci un negozio online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Stai convertendo un'anteprima Lovable/Bolt/v0 in App Router? Vedi [Da Lovable.dev a Next.js: flusso di lavoro del prompt AI](/blog/lovable-to-nextjs-prompt). Disciplina delle specifiche: [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools). Questo articolo si concentra sul livello di ricostruzione della landing page sopra l'estrazione."
      ]
    },
    {
      "heading": "Inventaria le sezioni prima di creare il prompt",
      "paragraphs": [
        "Percorri il riferimento dall'alto verso il basso ed etichetta le fasce: hero, prova sociale, griglia di funzionalità, tabella comparativa, teaser prezzi, FAQ, CTA footer. Annota le **CTA primarie e secondarie** con il testo esatto del pulsante dal markdown estratto.",
        "Contrassegna i pezzi dinamici o fuorvianti: testimonianze a rotazione che sostituirai con segnaposto, contatori che implicano metriche in tempo reale, incorporamenti che necessitano di componenti stub. LinkToPrompt legge l'HTML statico e non esegue widget complessi; devi descrivere le sostituzioni.",
        "Decidi il comportamento responsivo in prosa: impila le schede delle funzionalità a `md`, navigazione fissa sì/no, barra CTA mobile. La fedeltà della landing si rompe prima sui telefoni; dillo esplicitamente."
      ],
      "bullets": [
        "Testo e destinazione della CTA primaria (ancora di sezione o rotta)",
        "CTA secondaria e dove appare",
        "Elementi di prova: loghi, citazioni, statistiche—etichetta quali sono segnaposto",
        "Legale: link alla privacy, nota sui cookie se richiesta nella tua giurisdizione"
      ]
    },
    {
      "heading": "Scheletro del prompt che gli strumenti di codifica comprendono",
      "paragraphs": [
        "Inizia con **stack e ambito**: \"Next.js, Tailwind, una pagina, nessun CMS, nessuna autenticazione.\" Segui con **non-obiettivi**: blog, ricerca documenti, internazionalizzazione.",
        "Inserisci il blocco di ricostruzione di LinkToPrompt sotto `## Contenuto di riferimento`. Aggiungi `## Regole di layout`: larghezza massima, ritmo verticale delle sezioni, proporzioni delle immagini per l'hero e la striscia di loghi.",
        "Aggiungi `## Criteri di accettazione` come caselle di controllo: \"L'H1 dell'hero corrisponde alla stringa di riferimento\", \"La CTA primaria usa il verbo X\", \"Le FAQ hanno N domande con fisarmonica\". I criteri trasformano un soggettivo \"rendilo bello\" in compiti revisionabili—espansi in [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools).",
        "Per i token visivi senza ridigitare il CSS, aggiungi un breve estratto della modalità Design o vedi [Copia il sistema di design di un sito web con l'AI](/blog/copy-website-design-system-ai) per un paragrafo token che puoi riutilizzare."
      ]
    },
    {
      "heading": "Blocchi Hero, prova e obiezioni",
      "paragraphs": [
        "Le sezioni Hero contengono **titolo, sottotitolo, CTA primaria e ancoraggio visivo**. Nel prompt, ribadisci ogni stringa e descrivi il tipo di ancoraggio visivo: screenshot del prodotto, illustrazione o gradiente astratto—non solo \"immagine a destra\".",
        "Le fasce di prova sociale possono mescolare loghi, valutazioni a stelle e citazioni. Specifica quali elementi utilizzano risorse segnaposto che sostituirai in seguito. L'estrazione statica spesso elenca il testo alt senza URL delle immagini; annota le dimensioni o le proporzioni per il layout.",
        "La gestione delle obiezioni potrebbe trovarsi nelle FAQ, nella tabella comparativa o nella striscia di garanzia. Collega ogni obiezione a un ID di sezione in modo che le modifiche successive mirino alla fascia giusta.",
        "I teaser sui prezzi nelle landing page a volte si collegano a una rotta `/pricing` separata. Decidi nell'ambito se i prezzi sono sulla pagina o un link stub; altrimenti gli agenti inseriranno livelli immaginari."
      ],
      "bullets": [
        "Hero: H1, sottotitolo, etichette CTA, tipo visivo",
        "Prova: conteggio loghi, slot citazioni, UI di valutazione sì/no",
        "Obiezioni: mappate a FAQ o righe di funzionalità",
        "Prezzi: tabella sulla pagina versus link esterno"
      ]
    },
    {
      "heading": "Fedeltà della copia versus branding originale",
      "paragraphs": [
        "Potresti volere la **struttura senza plagiare il testo**. Dichiara quella regola: \"Corrispondi all'ordine delle sezioni e ai tipi di componenti; riscrivi il testo del corpo con la nostra voce; mantieni il nome del prodotto segnaposto Acme.\" Altrimenti i modelli incolleranno frasi della concorrenza.",
        "Per il tuo aggiornamento del sito, consenti il riutilizzo letterale delle righe legali e dei prezzi, ma segnala tutto ciò che deve tracciare la fatturazione in tempo reale.",
        "Quando analizzi prima il testo in chat, usa la modalità Contestuale e [Da sito web a prompt per ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude) per delineare il tono prima di codificare."
      ]
    },
    {
      "heading": "Modalità di fallimento comuni e soluzioni",
      "paragraphs": [
        "**Ambito gonfiato**: il modello aggiunge flussi di iscrizione e dashboard. Ribadisci l'ambito a pagina singola in ogni follow-up fino al completamento.",
        "**FAQ ridotte**: l'estrazione ha perso elementi a fisarmonica perché erano solo JS. Incolla manualmente il testo delle FAQ sotto il blocco di riferimento.",
        "**Hero generico**: aggiungi vincoli sul trattamento dello sfondo (angolo del gradiente, posizione dell'immagine) dall'output di Design o una breve nota visiva—non fare affidamento su \"moderno e pulito\".",
        "**Navigazione mobile rotta**: chiedi una riga di accettazione dedicata: \"L'hamburger apre un menu a schermo intero che elenca gli stessi cinque link del desktop.\"",
        "Se il riferimento è una pagina interna dell'app piuttosto che di marketing, passa a [Come clonare un'interfaccia utente di un'app web con l'AI](/blog/clone-web-app-ui-with-ai) per l'inquadramento dei componenti."
      ]
    },
    {
      "heading": "Segnaposto per prestazioni e analisi",
      "paragraphs": [
        "Le ricostruzioni di landing page spesso necessitano di **hook di analisi** e di default di prestazioni leggere. Specifica se aggiungere attributi `data` per il tracciamento degli eventi senza collegare un fornitore, o se saltare del tutto l'analisi nella v1.",
        "La strategia delle immagini influisce sull'LCP: priorità dell'immagine hero, caricamento lazy per i loghi sotto la piega, larghezza e altezza esplicite per ridurre lo spostamento del layout. Chiedi questi nei criteri di accettazione quando ti interessa Lighthouse, non solo l'aspetto.",
        "Il caricamento dei font può modificare la percezione della corrispondenza del brand. Se l'estrazione di Design ha nominato i webfont, includi la strategia `font-display` e i fallback nella sezione stack del prompt.",
        "I banner dei cookie e le UI di consenso variano a seconda della regione. Se l'estrazione includeva un banner, indica se riprodurre un segnaposto statico o omettere l'UI di consenso fino alla revisione legale."
      ]
    },
    {
      "heading": "Consegna, revisione e iterazione",
      "paragraphs": [
        "Rivedi nel browser rispetto alla **mappa di conversione**, non la differenza di pixel rispetto a un concorrente. Controlla l'ordine di messa a fuoco, la gerarchia dei titoli e se la CTA primaria è raggiungibile senza scorrere sui viewport comuni dei laptop.",
        "Cattura un breve Loom o screenshot per gli stakeholder; mantieni il file del prompt nel controllo versione con l'URL e la data di recupero in un'intestazione di commento.",
        "I messaggi di iterazione dovrebbero fare riferimento agli **ID dei criteri di accettazione** (\"AC-3 FAQ accordion\") piuttosto che riaprire l'intera specifica.",
        "I prompt di ricostruzione sono documenti vivi. Quando il sito live cambia, rigenera da LinkToPrompt e unisci le differenze deliberatamente invece di accumulare istruzioni contraddittorie. Affina le condizioni di arresto con [Prompt engineering per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools), o consegna lo stesso brief in [modalità agente GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Cos'è un prompt per landing page (o prompt per la ricostruzione di landing page)?",
      "answer": "È un brief strutturato per strumenti di codifica AI che mappa le sezioni di conversione, le CTA primarie e secondarie, i blocchi di prova e i controlli di accettazione—spesso avviato da un URL pubblico tramite la modalità Rebuild di LinkToPrompt più uno screenshot opzionale a pagina intera."
    },
    {
      "question": "Dovrei usare la modalità Rebuild o Design per una landing page?",
      "answer": "Rebuild per la struttura delle sezioni e le CTA; Design per colori, font e spaziatura. La maggior parte dei progetti di ricostruzione utilizza entrambi gli output uniti in un unico prompt."
    },
    {
      "question": "LinkToPrompt fornisce un prompt per landing page e uno screenshot?",
      "answer": "Sì. La modalità Rebuild restituisce un prompt di testo pronto per l'AI dall'HTML pubblico, e uno screenshot opzionale a pagina intera appare accanto ad esso quando l'acquisizione ha successo. Se lo screenshot fallisce, il prompt di testo funziona comunque."
    },
    {
      "question": "LinkToPrompt può estrarre tabelle dei prezzi?",
      "answer": "Estrae il testo HTML visibile. I prezzi interattivi complessi potrebbero essere incompleti; incolla manualmente le righe della tabella se l'HTML iniziale è scarso."
    },
    {
      "question": "Come faccio a creare un prompt per i metadati SEO?",
      "answer": "Chiedi titolo, descrizione e tag og nei criteri di accettazione. Estrai i valori iniziali dai meta tag estratti, se presenti."
    },
    {
      "question": "E se il riferimento usa animazioni?",
      "answer": "Descrivi il movimento a parole (fade-in allo scroll, durata) o rimanda l'animazione a una seconda iterazione dopo che il layout statico è stato approvato."
    },
    {
      "question": "Ho bisogno di una libreria di componenti?",
      "answer": "Dichiarane una nella riga dello stack. I prompt non specificati spesso predefiniscono kit React popolari che potrebbero non corrispondere alla tua configurazione di produzione."
    }
  ]
};

export default translation;
