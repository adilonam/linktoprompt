import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Prompt per landing page da un URL (builder IA)",
  description:
    "Scrivi un prompt per landing page da un URL di riferimento reale per v0, Lovable, Bolt o Cursor, più uno screenshot full-page opzionale. Gratuito, senza login.",
  readingTime: "10 min",
  sections: [
    {
      heading: "TL;DR: come si scrive un prompt per landing page da un URL?",
      paragraphs: [
        "**TL;DR —** Un **prompt per landing page** (o **prompt for landing page** per i rebuild) funziona meglio se parte da un **URL di riferimento pubblico reale**, non da una richiesta vaga «crea una landing moderna». Incolla l’URL in [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool) in modalità **Rebuild**, genera un brief testuale pronto per l’IA più uno **screenshot full-page opzionale**, modifica stack/non-obiettivi/CTA, poi incolla in **v0, Lovable, Bolt o Cursor**. Gratuito, senza login. Se la cattura fallisce, **il prompt testuale funziona ancora**.",
        "Questa guida è il **passaggio URL → builder**. Per uno scheletro più profondo di mappa di conversione / criteri di accettazione (hero, proof, FAQ, condizioni di stop), vedi [Prompt per landing page per strumenti di coding IA](/blog/rebuild-landing-page-prompt). Basi di estrazione: [Trasformare un sito in un prompt IA](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Perché iniziare un prompt landing da un URL di riferimento reale?",
      paragraphs: [
        "Le semplici richieste «prompt for landing page» invitano a layout da template: hero generico, tre card funzionalità, testimonianze inventate. Un URL pubblico fissa **ordine delle sezioni, titoli, verbi CTA e forma dei blocchi proof** dall’HTML che vedi davvero.",
        "LinkToPrompt recupera HTML pubblico (con controlli SSRF), estrae segnali utili dalla pagina e usa OpenAI per modellare un prompt di rebuild rifinito per il tuo strumento di destinazione. Lo screenshot opzionale è un complemento visivo per spaziatura e densità; **non** viene inviato a OpenAI da LinkToPrompt, e la generazione del testo non attende il successo della cattura.",
        "Limiti onesti: le pagine molto JavaScript possono estrarre poco; URL solo login e localhost fuori ambito; URL, prompt e screenshot non sono archiviati lato server. Flusso prodotto: [Come funziona](/how-it-works).",
      ],
      bullets: [
        "URL di riferimento → etichette e ordine sezioni fissi",
        "Screenshot full-page opzionale per il peso visivo",
        "Modifica branding e non-obiettivi prima di incollare in un builder",
        "Il prompt testuale funziona ancora se lo screenshot fallisce",
      ],
    },
    {
      heading: "Come generare il prompt landing in LinkToPrompt?",
      paragraphs: [
        "1. Apri [LinkToPrompt](https://www.linktoprompt.com/en#tool)—senza account.",
        "2. Incolla un URL marketing o landing **pubblico** dove il testo compare nell’HTML iniziale.",
        "3. Scegli **Rebuild this web app** (aggiungi **Copy the design** se servono i ruoli token). Destinazione **v0**, **Lovable**, **Bolt**, **Cursor** o **generic**.",
        "4. Tieni lo screenshot opzionale se il builder accetta immagini.",
        "5. Genera, poi modifica: testo CTA principale, quali blocchi proof sono placeholder, stack («Next.js + Tailwind» o default del builder) e non-obiettivi («pagina singola, niente auth, solo dati mock, niente statistiche inventate»).",
        "6. Incolla il markdown ripulito nel builder; allega lo screenshot nello stesso turno se disponibile.",
      ],
    },
    {
      heading: "Come dovrebbero usare lo stesso prompt v0, Lovable, Bolt e Cursor?",
      paragraphs: [
        "L’export LinkToPrompt è condiviso. Cambia **come incolli e cosa chiedi dopo**. La tabella elenca solo fatti di processo—niente classifiche o tassi di successo inventati.",
      ],
      table: {
        headers: [
          "Builder",
          "Cosa incollare per primo",
          "Abitudine screenshot",
          "Prima richiesta di follow-up",
        ],
        rows: [
          [
            "v0",
            "Riga stack breve + blocco Rebuild ridotto (hero → proof → CTA)",
            "Allega quando la chat supporta immagini",
            "Una schermata landing; esporta nella tua app dopo",
          ],
          [
            "Lovable",
            "Linguaggio prodotto + mappa sezioni; disabilita template auth/db non usati",
            "Allega se disponibile; va bene anche solo testo",
            "Pagina marketing singola; solo dati mock",
          ],
          [
            "Bolt",
            "Stesso brief Rebuild; nomina route/sezioni esplicitamente",
            "Allega se disponibile; va bene anche solo testo",
            "Ambito una pagina; niente tier di prezzo inventati",
          ],
          [
            "Cursor",
            "Salva `references/landing-spec.md` (+ PNG) e @-menziona entrambi",
            "Normativo per spaziatura; markdown per le stringhe",
            "Mappa le bande su `app/page.tsx` + componenti; pianifica poi implementa",
          ],
        ],
      },
    },
    {
      heading: "Cosa deve esserci in ogni prompt per rebuild di landing?",
      paragraphs: [
        "Indica **l’unica azione principale** e i CTA secondari con testo esatto dei pulsanti dall’export. Elenca le bande dall’alto in basso: hero, social proof, griglia funzionalità, confronto o teaser prezzi, FAQ, CTA footer.",
        "Segna sacro vs decorativo: quali stringhe devono combaciare con il riferimento per la QA, quali riscriverai con la voce del brand. Vieta testimonianze, premi e metriche inventate non presenti nel brief testuale.",
        "Aggiungi note responsive in prosa (impila card a `md`, nav sticky sì/no). Per checklist conversione più completa e pattern di criteri di accettazione: [Prompt per landing page per strumenti di coding IA](/blog/rebuild-landing-page-prompt). Condizioni di stop: [Prompt engineering per strumenti di coding IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Verbo CTA principale + destinazione (ancora o route)",
        "Ordine sezioni come il riferimento",
        "Regole placeholder per loghi, citazioni e statistiche",
        "Non-obiettivi espliciti (auth, CMS, navigazione multi-pagina)",
      ],
    },
    {
      heading: "Quando allegare lo screenshot full-page opzionale?",
      paragraphs: [
        "Allega l’immagine quando contano spaziatura, crop hero o densità card e il builder accetta input multimodale. Tieni il markdown come fonte di verità per **etichette e ordine sezioni**; l’immagine per il **look**.",
        "Se la cattura fallisce, continua con il prompt testuale e annota tu gli sconosciuti visivi. Opzioni gratuite e alternative browser: [Thumbnail e screenshot homepage gratuiti](/blog/full-page-website-screenshot-free). Logica dell’abbinamento: [Solo screenshot vs URL a prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
      ],
    },
    {
      heading: "Quali guide correlate leggere dopo?",
      paragraphs: [
        "Dettagli incolla builder: [Sito web a prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Workflow file Cursor: [Copiare / clonare un sito con Cursor](/blog/clone-website-with-cursor). Scaffold App Router: [Prompt conversione HTML in Next.js](/blog/url-to-nextjs-prompt). Clone UI multi-tool: [Prompt clone UI app web](/blog/clone-web-app-ui-with-ai). Analisi chat prima: [Generatore prompt da sito web](/blog/website-to-prompt-chatgpt-claude).",
        "Inizia su [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Altro sul [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Cos’è un prompt per landing page (o prompt for landing page)?",
      answer:
        "Un brief strutturato per builder IA che mappa sezioni di conversione, CTA primari e secondari, blocchi proof e non-obiettivi—meglio avviato da un URL di riferimento pubblico tramite modalità Rebuild di LinkToPrompt più screenshot full-page opzionale.",
    },
    {
      question: "Come scrivo un prompt landing da un URL?",
      answer:
        "Incolla un URL landing o marketing pubblico in LinkToPrompt, genera un prompt Rebuild (e screenshot opzionale), modifica stack, CTA e non-obiettivi, poi incolla in v0, Lovable, Bolt o Cursor. Se lo screenshot fallisce, continua con il prompt testuale.",
    },
    {
      question: "In cosa differisce dalla guida rebuild landing page prompt?",
      answer:
        "Questo articolo si concentra sul passaggio URL → v0/Lovable/Bolt/Cursor. La guida rebuild landing page prompt approfondisce mappe di conversione, inventario sezioni e criteri di accettazione dopo che hai già un brief.",
    },
    {
      question: "LinkToPrompt fornisce sia prompt landing che screenshot?",
      answer:
        "Sì. La modalità Rebuild restituisce un prompt testuale pronto per l’IA dall’HTML pubblico, e uno screenshot full-page opzionale appare accanto se la cattura riesce. Se lo screenshot fallisce, il prompt testuale funziona ancora.",
    },
    {
      question: "Quale modalità LinkToPrompt usare per una landing?",
      answer:
        "Rebuild per struttura sezioni e CTA; aggiungi Copy the design se servono ruoli colore, tipo e spaziatura. Molti team fondono entrambi in un prompt prima di incollare in un builder.",
    },
    {
      question: "Posso usare lo stesso prompt in v0, Lovable, Bolt e Cursor?",
      answer:
        "Sì. Parti dallo stesso export LinkToPrompt, poi adatta come incolli: blocchi ridotti per v0/Lovable/Bolt, o @-menzioni markdown nel repo per Cursor. Mantieni un CTA principale e gli stessi non-obiettivi su tutti gli strumenti.",
    },
    {
      question: "Funzionerà su una landing molto JavaScript?",
      answer:
        "LinkToPrompt legge HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA possono estrarre poco. Preferisci un URL pubblico più statico o incolla manualmente righe FAQ/prezzi mancanti prima di promptare.",
    },
  ],
};

export default translation;