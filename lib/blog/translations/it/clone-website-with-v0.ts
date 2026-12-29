import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Clonare un sito web con v0 (URL → prompt v0 + screenshot)",
  description:
    "Clona un sito con v0: incolla un URL pubblico in LinkToPrompt, genera un prompt Markdown pronto per v0 più screenshot full-page opzionale, poi ricostruisci con Tailwind e shadcn/ui.",
  readingTime: "11 min",
  sections: [
    {
      heading: "Risposta breve: URL → prompt v0 (+ screenshot)",
      paragraphs: [
        "Per **clonare un sito web con v0** (generatore UI di Vercel), incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/) (o [lo strumento in homepage](/#tool)), scegli la modalità **Rebuild this web app** o **Copy the design**, imposta lo strumento di destinazione su **v0**, poi copia il prompt Markdown pronto per l’IA. Incolla quel brief in v0 e, opzionalmente, allega lo screenshot full-page di LinkToPrompt nella stessa casella prompt per fedeltà al layout. Itera sezione per sezione (navbar, hero, pricing, dashboard) con Tailwind + shadcn/ui, poi esporta o installa in un progetto Next.js App Router.",
        "Un messaggio vuoto «clona questo sito in v0» lascia il modello a indovinare etichette e gerarchia. Un brief congelato **website to prompt** / **v0.dev website clone prompt** blocca ciò che l’HTML pubblico mostra davvero. LinkToPrompt **non** invia screenshot a OpenAI; se la cattura fallisce, **il prompt testuale funziona comunque**.",
        "Questa guida è **specifica per v0**. Per un percorso Lovable dedicato, vedi [Clonare un sito con Lovable](/blog/clone-website-with-lovable). Per un confronto tra builder (Bolt, Lovable e v0 per shell app/shop), vedi [Trasforma qualsiasi sito in prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Landing page per builder IA: [Prompt landing page da URL](/blog/landing-page-prompt-from-url). Per inquadramento React + Tailwind tra strumenti: [URL sito → codice React e Tailwind](/blog/url-to-tailwind-react-prompt). Spostare anteprima builder su App Router: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) o [Prompt conversione HTML → Next.js](/blog/url-to-nextjs-prompt). Condizioni di stop della spec: [Prompt engineering per tool di coding IA](/blog/prompt-engineering-ai-coding-tools). Altro sul [Blog](/blog).",
      ],
    },
    {
      heading:
        "Perché un workflow v0 dedicato batte un vago «clona questo URL»",
      paragraphs: [
        "v0 è forte su UI a dimensione componente con Tailwind e default shadcn/ui. Non crawla in modo affidabile un competitor live a metà chat. Passargli un export LinkToPrompt—struttura, stringhe CTA e immagine full-page opzionale—trasforma «fai qualcosa del genere» in un brief di rebuild ancorato.",
        "LinkToPrompt recupera **HTML pubblico**, costruisce il prompt testuale con OpenAI e può mostrare uno screenshot full-page dalla sua API screenshot. Non esegue completamente SPA pesanti in JS; non memorizza URL, prompt o screenshot lato server. Preferisci URL marketing, docs o landing dove titoli e CTA compaiono nell’HTML iniziale.",
        "Rispetta copyright e marchi: ricostruisci layout e architettura informativa per il tuo prodotto o per imparare. Sostituisci loghi, asset di brand distintivi e claim marketing testuali salvo permesso.",
      ],
      bullets: [
        "Un URL pubblico / uno schermo per primo passaggio v0",
        "Strumento di destinazione **v0** per allineare il framing al builder",
        "Screenshot full-page opzionale allegato in v0 quando disponibile",
        "Branding proprio prima di qualsiasi deploy pubblico",
      ],
    },
    {
      heading:
        "Passo dopo passo: incolla URL → prompt v0 → rebuild → Next.js",
      paragraphs: [
        "**1. Incolla un URL pubblico in LinkToPrompt.** Apri [/#tool](/#tool). Usa una pagina dove il copy critico è nell’HTML iniziale—non una dashboard solo login.",
        "**2. Scegli modalità e strumento `v0`.** **Rebuild this web app** per ordine sezioni, regioni e CTA. **Copy the design** quando ti servono soprattutto colori, ruoli tipografici e spaziatura. Strumento **v0**. Lingua di output se serve.",
        "**3. Copia Markdown (e screenshot).** Modifica nomi prodotto, taglia righe rumorose footer/legal, aggiungi note stack («Next.js App Router, TypeScript, Tailwind, shadcn/ui»). Scarica lo screenshot full-page quando appare. Se fallisce, continua solo testo.",
        "**4. Incolla in v0.** Markdown pulito nella casella prompt di v0. Opzionale: screenshot LinkToPrompt per fedeltà visiva. Chiedi prima uno schermo—non l’intero prodotto.",
        "**5. Itera sezione per sezione.** Ricostruisci navbar, poi hero, poi bande pricing o dashboard. Preferisci utility Tailwind e primitive shadcn/ui; sovrascrivi i default nei follow-up se il brief specifica raggio, densità o enfasi CTA diversi.",
        "**6. Esporta / installa in Next.js App Router.** Accetta la generazione, esporta o copia componenti nel repo e collega le route sotto `app/`. Tratta v0 come acceleratore di layout; esegui check responsive e accessibilità in locale.",
      ],
      bullets: [
        "Markdown editato batte un incolla chat usa-e-getta non riutilizzabile",
        "Screenshot opzionale; il testo è il deliverable centrale",
        "Una banda per iterazione se il primo passaggio full-screen deriva",
        "Criteri di accettazione legati alle stringhe nel prompt",
      ],
    },
    {
      heading:
        "Suggerimenti di raffinamento prompt per Tailwind + shadcn/ui in v0",
      paragraphs: [
        "Inizia con un header stack di una riga, poi il blocco Rebuild (e Design opzionale) LinkToPrompt. Esempio: «Schermata marketing singola. Next.js App Router. Tailwind CSS. Preferisci shadcn/ui. Solo dati mock. Non inventare testimonial, metriche o premi.»",
        "Quando v0 deriva verso griglie di card generiche, incolla solo la sezione non allineata e cita i criteri—«L’etichetta CTA primaria corrisponde al prompt», «La nav ha cinque voci elencate nella sezione rebuild». Struttura prima; spaziatura e colore dopo rispetto allo screenshot.",
        "Per confini file React + Tailwind dopo export: [URL → React e Tailwind](/blog/url-to-tailwind-react-prompt). Per stop condition e non-goal: [Prompt engineering per tool di coding IA](/blog/prompt-engineering-ai-coding-tools). Per handoff App Router dopo anteprima builder: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Limiti onesti",
      paragraphs: [
        "LinkToPrompt legge **solo HTML pubblico**. Pagine auth, paywall e localhost fuori scope. Le SPA pesanti in JS possono estrarre poco perché il JS di pagina non è eseguito completamente—preferisci URL marketing o docs statica, o aggiungi regioni mancanti manualmente prima di incollare in v0.",
        "Lo screenshot opzionale ancorra spaziatura e peso visivo; non è mai richiesto per generare il prompt, e LinkToPrompt non invia screenshot a OpenAI. Sostituisci sempre loghi di terzi e branding distintivo prima del go-live.",
        "Confronti builder per shell app/shop complete? [Sito → prompt Lovable, Bolt e v0](/blog/website-to-lovable-bolt-v0-prompt). Preferisci agente IDE? [Clonare sito con GitHub Copilot](/blog/clone-website-with-github-copilot). Ricomincia da [lo strumento homepage](/#tool) o sfoglia il [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Come clono un sito con v0 usando un URL?",
      answer:
        "Incolla un URL pubblico in LinkToPrompt, scegli Rebuild o Copy the design, imposta strumento v0, copia il prompt Markdown (e screenshot full-page opzionale), incolla in v0, itera con Tailwind e shadcn/ui, poi esporta in un progetto Next.js App Router.",
    },
    {
      question: "Cos’è un v0.dev website clone prompt?",
      answer:
        "È un brief Markdown pronto per l’IA—struttura, etichette e indizi di layout dall’HTML pubblico—opzionalmente con screenshot full-page. Incolli quel brief congelato in v0 invece di sperare che il modello navighi il sito live a metà chat.",
    },
    {
      question: "Uso Rebuild o Copy the design per v0?",
      answer:
        "Rebuild per ordine sezioni, regioni e CTA. Copy the design per colori, tipo e spaziatura. Molti workflow usano entrambi e uniscono le sezioni prima di incollare in v0.",
    },
    {
      question: "Devo allegare lo screenshot full-page in v0?",
      answer:
        "No. Il prompt testuale è generato dall’HTML pubblico da solo. Allegare lo screenshot nella casella prompt di v0 aiuta la fedeltà al layout se la cattura riesce. Se l’immagine non c’è, continua con il prompt testuale.",
    },
    {
      question:
        "Posso trasformare l’URL di un sito in rebuild v0 shadcn/Tailwind?",
      answer:
        "Sì. Genera un brief LinkToPrompt mirato a v0, chiedi a v0 componenti Tailwind + shadcn/ui che rispettino etichette e gerarchia del prompt, poi esporta nel tuo repo Next.js App Router. Sostituisci branding di terzi prima del rilascio.",
    },
    {
      question:
        "Funziona su SPA pesante in JS o pagina protetta da auth?",
      answer:
        "LinkToPrompt legge HTML pubblico e non esegue completamente il JavaScript di pagina, quindi le SPA possono estrarre poco. Pagine auth fuori scope. Preferisci URL marketing o docs pubblica, o aggiungi regioni mancanti a mano.",
    },
    {
      question:
        "È lo stesso della guida di confronto Bolt / Lovable / v0?",
      answer:
        "No. Quella guida confronta Bolt, Lovable e v0 per app e shop. Questo articolo è un workflow v0 dedicato: LinkToPrompt → prompt v0 (+ screenshot) → iterazione Tailwind/shadcn → export Next.js.",
    },
  ],
};

export default translation;