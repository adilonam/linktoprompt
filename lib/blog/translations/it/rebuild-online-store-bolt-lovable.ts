import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Ricostruire un negozio online con Bolt o Lovable (prompt da URL + screenshot)",
  description:
    "Trasforma qualsiasi shop pubblico o pagina prodotto in un prompt IA per Bolt.new o Lovable, più uno screenshot full-page opzionale—poi ricostruisci con dati catalogo mock.",
  readingTime: "12 min",
  sections: [
    {
      heading:
        "Risposta breve: URL shop → prompt Bolt/Lovable + screenshot",
      paragraphs: [
        "Per ricostruire un **negozio online** o una pagina e-commerce con **Bolt.new** o **Lovable**, incolla un URL pubblico di prodotto, collezione o vetrina in [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento homepage](/#tool)). Ottieni un **prompt testuale** pronto per l’IA che congela etichette, ordine sezioni e segnali delle card prodotto, più uno **screenshot full-page opzionale**. Incolla entrambi in Bolt o Lovable come brief del shop builder—non affidarti a una chat generica “clona questo negozio”.",
        "LinkToPrompt legge solo **HTML pubblico** e non esegue completamente vetrine pesanti in JavaScript. Se lo screenshot non è disponibile, il **prompt testuale funziona comunque**. Questa guida è per **una schermata shop** (home, collezione o PDP)—non un backend pagamenti completo.",
        "Per i passaggi generali Lovable/Bolt/v0 su qualsiasi sito, vedi [Trasforma qualsiasi sito in prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Per struttura conversione landing, vedi [Prompt per ricostruire landing page](/blog/rebuild-landing-page-prompt). Per condizioni di stop, vedi [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Cosa deve catturare un prompt di rebuild shop",
      paragraphs: [
        "Le vetrine falliscono nei builder IA quando il modello inventa un layout generico “tre card prodotto + testimonial falsi”. Un buon brief shop nomina le **regioni** che hai visto: announcement bar, header/nav, hero o banner categoria, griglia prodotti (colonne e campi card), UI filtri/ordinamento se presente, fascia fiducia, link footer e CTA principali (“Aggiungi al carrello”, “Vedi collezione”).",
        "Le card prodotto di solito richiedono: titolo, prezzo (o fascia), alt immagine o nota placeholder, testo badge (“Saldi”, “Nuovo”) e azioni secondarie. Le PDP: galleria, descrizione, titolo, prezzo, selettori variante (taglia/colore) solo come etichette, controllo quantità, pulsante acquisto principale e tab sotto la piega (descrizione, spedizione, recensioni) con regole oneste per “copy recensione mock”.",
        "Indica **non-obiettivi** subito: nessun gateway pagamento reale, nessun sync inventario, nessun admin, solo SKU mock. Così Bolt e Lovable non scaffoldano mezza piattaforma commerce non richiesta.",
      ],
      bullets: [
        "Un URL pubblico per il primo passaggio (home, PLP o PDP—non tutto il catalogo)",
        "Prodotti e prezzi mock solo dal testo del prompt",
        "Non-obiettivi espliciti: API checkout, tasse, calcolatori spedizione",
        "Niente rating, conteggi recensioni o claim “bestseller” inventati",
      ],
    },
    {
      heading: "Passo dopo passo: LinkToPrompt → Bolt o Lovable",
      paragraphs: [
        "**1. Scegli un URL shop pubblico.** Preferisci vetrina marketing, pagina collezione o prodotto dove titoli e prezzi compaiono nell’HTML iniziale. Carrelli solo login e checkout SPA pesanti spesso estraggono poco—vedi [Come funziona](/how-it-works).",
        "**2. Genera in LinkToPrompt.** Apri [/#tool](/#tool), incolla l’URL, scegli **Rebuild this web app**, imposta tool target **Bolt** o **Lovable** e tieni lo screenshot opzionale se vuoi allegare un’immagine. Genera, poi modifica: correggi brand, taglia rumore legale/footer e elenca righe prodotto mock importanti.",
        "**3. Scarica lo screenshot.** Se la cattura riesce, salva l’immagine full-page accanto al markdown. Gli screenshot **non** sono inviati a OpenAI da LinkToPrompt; OpenAI elabora solo HTML estratto per il prompt testuale. Se fallisce, continua solo col testo.",
        "**4. Incolla in Bolt o Lovable.** Apri con obiettivo di una riga (“Ricostruisci questa pagina collezione come shop demo con dati mock; niente checkout”). Incolla markdown pulito. Allega screenshot nello stesso turno se il builder accetta immagini. Chiedi un breve piano sezioni prima del codice.",
        "**5. Itera con checklist.** Confronta etichette nav, ordine campi card e verbi CTA col prompt. Rispondi solo con disallineamenti—“griglia 3 colonne non 4”, “stringa prezzo deve combaciare col prompt”—non “rendilo più premium”.",
      ],
      bullets: [
        "Tool target Bolt o Lovable prima di generare",
        "Markdown editato è fonte di verità, non l’URL concorrente live a metà chat",
        "Screenshot opzionale; prompt testuale obbligatorio",
        "Una schermata finché la struttura combacia, poi polish visivo",
      ],
    },
    {
      heading:
        "Struttura prompt di esempio (shop builder Bolt.new / Lovable)",
      paragraphs: [
        "Modella l’export LinkToPrompt in un brief eseguibile. Usa questo scheletro quando cercano un **bolt.new lovable ai shop builder prompt**:",
      ],
      bullets: [
        "Obiettivo: Ricostruire questa singola schermata vetrina/collezione/prodotto come shop demo",
        "Stack: React + Tailwind (o default builder); solo dati mock; niente auth; niente payment provider",
        "Non-obiettivi: inventario live, Stripe/PayPal, email ordine, admin multi-store",
        "Riferimento: incolla markdown rebuild LinkToPrompt pulito sotto “Page structure”",
        "Catalogo: elenca N prodotti mock con titolo, prezzo, breve descrizione dal prompt",
        "Visivo: allega screenshot full-page opzionale; il testo vince sulle etichette, l’immagine sugli spazi",
        "Accettazione: ordine sezioni ok; campi card ok; niente testimonial, rating o premi inventati",
      ],
    },
    {
      heading: "Bolt vs Lovable per demo vetrina",
      paragraphs: [
        "**Bolt** spesso risponde bene quando il prompt legge come brief prodotto: nome schermata, job utente (“sfoglia collezione e apri prodotto”), campi e azioni principali. Prefissa stack e non-obiettivi, poi corpo LinkToPrompt. Dopo la prima generazione, diff nav e stringhe prezzo col prompt.",
        "**Lovable** funziona similmente in chat: incolla prima export editato, allega screenshot se possibile e vieta di inventare social proof. Scope stretto—home shop o una PDP—prima di chiedere drawer carrello o UI checkout multi-step.",
        "Se vuoi la preview in un repo Next.js App Router tuo, usa [Lovable.dev a Next.js: workflow prompt IA](/blog/lovable-to-nextjs-prompt). Per Cursor o Copilot invece di builder hosted, vedi [Clona un sito con Cursor](/blog/clone-website-with-cursor) e [Clona un sito con GitHub Copilot](/blog/clone-website-with-github-copilot).",
      ],
    },
    {
      heading: "Limiti onesti per pagine e-commerce",
      paragraphs: [
        "Molti shop moderni idratano le griglie in JavaScript. LinkToPrompt può restituire un guscio sottile anche se lo screenshot sembra completo. Tieni lo screenshot per il layout e incolla manualmente titoli/prezzi visibili nel prompt prima di inviare a Bolt o Lovable.",
        "LinkToPrompt non memorizza URL, prompt o screenshot lato server. Tratta l’export come bozza: sostituisci branding concorrente col tuo prima di qualcosa customer-facing. Copyright, marchi e trade dress restano validi per design e asset distintivi.",
        "Non chiedere mai al modello di inventare metriche conversione, punteggi recensione o badge scarsità assenti dal testo pubblico. Alternative gratuite di cattura: [Screenshot full-page gratuito da qualsiasi URL](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Workflow correlati",
      paragraphs: [
        "Percorso builder generale: [Trasforma qualsiasi sito in prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Clonazione UI: [Clona UI web app con IA](/blog/clone-web-app-ui-with-ai). Basi URL: [Trasforma un sito in prompt IA](/blog/turn-website-into-ai-prompt).",
        "Checklist spec: [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools). Scheletro riutilizzabile: [Template prompt clone web app](/blog/web-app-clone-prompt-template). Sfoglia il [Blog](/blog) o apri [LinkToPrompt](https://www.linktoprompt.com/) per generare ora il prompt shop.",
      ],
    },
  ],
  faq: [
    {
      question:
        "LinkToPrompt può creare un prompt shop builder Bolt.new o Lovable da un URL negozio?",
      answer:
        "Sì. Incolla URL shop, collezione o prodotto pubblico, scegli Rebuild, imposta target Bolt o Lovable e copia il markdown pronto per l’IA. Uno screenshot full-page opzionale può stare accanto al prompt per ancoraggio visivo.",
    },
    {
      question:
        "Serve lo screenshot per ricostruire una vetrina in Bolt o Lovable?",
      answer:
        "No. Il prompt testuale è generato indipendentemente. Usa lo screenshot se la cattura riesce e il builder accetta immagini; se fallisce, continua col testo e annota tu i gap visivi.",
    },
    {
      question: "Ricostruirà tutto il mio backend e-commerce?",
      answer:
        "No. Limita il primo passaggio a una schermata visibile con dati catalogo mock. Pagamenti reali, inventario, tasse e ordini sono fuori scope per un brief UI URL-to-prompt.",
    },
    {
      question:
        "E se la griglia prodotti è vuota nel prompt estratto?",
      answer:
        "Molti shop rendono prodotti con JavaScript lato client. Preferisci URL dove i titoli compaiono nell’HTML iniziale, o incolla manualmente righe visibili nel prompt prima di Bolt o Lovable.",
    },
    {
      question: "Va bene clonare il design shop di un concorrente?",
      answer:
        "Usa pagine pubbliche come riferimento apprendimento o prototipo, poi ricostruisci con branding, copy e immagini tuoi. Copyright, marchi e trade dress restano applicabili. LinkToPrompt non concede diritti sui siti recuperati.",
    },
    {
      question: "Da dove inizio nell’app?",
      answer:
        "Apri lo strumento homepage su linktoprompt.com, incolla URL negozio pubblico, genera prompt (e screenshot opzionale), modifica markdown, poi incolla in Bolt o Lovable.",
    },
  ],
};

export default translation;