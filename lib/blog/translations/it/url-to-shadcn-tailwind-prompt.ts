import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL a prompt shadcn/ui + Tailwind (+ screenshot)",
  description:
    "Trasforma qualsiasi URL pubblico in un prompt AI shadcn/ui + Tailwind più screenshot a pagina intera opzionale—pronto da incollare per Cursor, v0, Lovable, Bolt o Claude Code.",
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: URL pubblico → prompt shadcn/ui + Tailwind + screenshot opzionale",
      paragraphs: [
        "**LinkToPrompt** è uno strumento web gratuito (senza login) che trasforma qualsiasi URL pubblico in un prompt di testo pronto per l’AI—spesso con dettagli design system strutturati basati sui segnali del sito estratti—più uno screenshot a pagina intera opzionale. Incolla l’URL su [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), scegli **Copia il design** e/o **Ricostruire questa web app**, genera, poi mappa il brief su **primitive shadcn/ui + Tailwind** in Cursor, v0, Lovable, Bolt o Claude Code. Se lo screenshot non è disponibile, il **prompt di testo funziona comunque**.",
        "Solo una sezione: [Copia una sezione UI da qualsiasi sito con AI](/blog/copy-ui-section-from-website-ai). React + Tailwind generico senza shadcn: [URL a prompt React & Tailwind](/blog/url-to-tailwind-react-prompt). Flusso nativo v0: [Clona un sito con v0](/blog/clone-website-with-v0). Rebuild a schermo intero: [Clone web app: copia qualsiasi UI con AI](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Come converti l’URL di un sito in componenti shadcn/ui?",
      paragraphs: [
        "La maggior parte delle chat « ricostruisci in shadcn » fallisce quando incolli solo un URL nudo. Il modello inventa griglie Card, varianti Button e stringhe di etichette che ignorano la gerarchia di riferimento. Un export LinkToPrompt congela **ciò che l’HTML pubblico mostra davvero**—etichette nav, ordine titoli, verbi CTA e segnali di design—così mappi ogni fascia a vere primitive shadcn (`Button`, `Card`, `Input`, `Dialog`, `Accordion`, `NavigationMenu`, e simili) invece di indovinare.",
        "Apri [LinkToPrompt](https://www.linktoprompt.com/en). Incolla un **URL http(s) pubblico** dove la struttura compare nell’HTML iniziale (pagine marketing e docs di solito funzionano meglio delle shell pesanti lato client). Preferisci **Ricostruire questa web app** per ordine sezioni e CTA; aggiungi **Copia il design** quando servono ruoli colore/tipografia/spaziatura come token tema Tailwind o variabili CSS. Target **Cursor**, **v0**, **Lovable**, **Bolt**, **Claude** o **generic**.",
        "Genera, scorri il markdown, correggi nomi prodotto e scarica lo screenshot a pagina intera opzionale. Antepone una riga di stack: «Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui. Preferisci componenti shadcn esistenti; non inventare nuove API di primitive.» Flusso prodotto end-to-end: [Come funziona](/how-it-works).",
      ],
      bullets: [
        "Un URL pubblico / una schermata per il primo passaggio shadcn",
        "Ricostruzione per regioni; Design per token che mappi su Tailwind/`@theme`",
        "Nomina le primitive shadcn nell’intestazione stack prima di chiedere file",
        "Allega lo screenshot a pagina intera quando lo strumento accetta immagini",
      ],
    },
    {
      heading:
        "Come mappi i token di design estratti in Tailwind / variabili CSS?",
      paragraphs: [
        "In modalità **Copia il design**, LinkToPrompt chiede a OpenAI di modellare un prompt pronto da incollare basato su HTML pubblico estratto e segnali di stile. Il blocco design system strutturato include spesso panoramica, ruoli colore chiaro/scuro, ruoli tipografia, layout/spaziatura, elevazione, forme, motion, voice e note componenti—usali come fonte di verità, non claim di brand inventati.",
        "Mappa i ruoli token su Tailwind come in qualsiasi handoff design system: primary/surface/on-surface → variabili CSS o colori `@theme`; display/headline/body → utility dimensione/peso o chiavi tema; ritmo sezione → scala spaziatura. Mantieni i colori brand per il tuo prodotto quando sostituisci branding di terzi—l’UI LinkToPrompt usa **#3880F4** e **#1D1A49**, è chrome prodotto, non un’affermazione su ogni sito di riferimento.",
        "Poi lega le variabili CSS shadcn (`--background`, `--primary`, `--radius`, e correlate) alla stessa tabella token così i componenti ereditano un solo tema. Workflow token più profondo senza stack shadcn: [Copia il design system di un sito con AI](/blog/copy-website-design-system-ai).",
      ],
    },
    {
      heading: "Quando allegare lo screenshot a pagina intera opzionale?",
      paragraphs: [
        "Il testo blocca **etichette, gerarchia e ruoli token**. Uno screenshot a pagina intera blocca il **peso visivo**—arioso vs denso, larghezza fissa vs fluida, crop hero, densità card. Allega l’immagine quando lo strumento di coding accetta input multimodale.",
        "**Cursor / Claude Code:** Salva `references/page-spec.md` e `references/page.png`, @-menziona entrambi, richiedi import shadcn e utility Tailwind, e controlli di accettazione contro le etichette del prompt.",
        "**v0:** Incolla breve riga stack + blocco Ricostruzione/Design ridotto; allega l’immagine; chiedi una schermata che usi primitive in stile shadcn da portare in un repo Next.js. Compagno: [Clona un sito con v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Inizia con «singola schermata, React + Tailwind + UI stile shadcn, solo dati mock.» Allega l’immagine se disponibile. Se la cattura fallisce, continua con il prompt di testo—LinkToPrompt non blocca mai la generazione sul successo dello screenshot.",
        "Gli screenshot vengono catturati tramite proxy server per visualizzazione e download; **non** vengono inviati a OpenAI da LinkToPrompt. Note di abbinamento: [Screenshot a prompt per rebuild di siti](/blog/screenshot-to-prompt-website-rebuild).",
      ],
    },
    {
      heading:
        "Pattern UI web comuni → shadcn/ui + Tailwind (mappatura fattuale)",
      paragraphs: [
        "Usa questa mappatura quando tagli un export LinkToPrompt in confini di componenti. Elenca **corrispondenze di processo**—non claim di performance, classifiche o metriche inventate.",
      ],
      table: {
        headers: [
          "Pattern UI web comune",
          "Primitive shadcn/ui tipiche",
          "Note Tailwind / token",
          "Screenshot opzionale aiuta?",
        ],
        rows: [
          [
            "Header sito / nav sticky",
            "NavigationMenu, Button, Sheet (mobile)",
            "Riga flex, utility gap, sticky top; mappa CTA primario su variante Button",
            "Sì — densità, sensazione sticky, peso drawer mobile",
          ],
          [
            "Hero con CTA primario/secondario",
            "Button, Badge (opzionale)",
            "Split grid/flex, max-w prose, scala tipografica dai ruoli Design",
            "Sì — crop, bilanciamento colonne, peso ancoraggio visivo",
          ],
          [
            "Griglia feature / card",
            "Card, CardHeader, CardContent",
            "Breakpoint grid-cols-*; gap dal ritmo spaziatura",
            "Sì — densità card e sensazione equal-height",
          ],
          [
            "Piani prezzo",
            "Card, Button, Badge, Separator",
            "Colonne uguali; evidenzia piano via token border/ring—non copy « più popolare » inventata",
            "Sì — quale piano è enfatizzato visivamente",
          ],
          [
            "Accordion FAQ",
            "Accordion, AccordionItem, AccordionTrigger, AccordionContent",
            "Allinea stringhe domanda dal prompt; niente Q&A inventate",
            "A volte — peso visivo aperto/chiuso",
          ],
          [
            "Modulo contatto / waitlist",
            "Input, Label, Textarea, Button, helper Form",
            "Ordine campi dalle etichette Ricostruzione; solo submit mock",
            "Sì — spaziatura campi e posizione pulsante",
          ],
          [
            "CTA dialog / modal",
            "Dialog, DialogContent, DialogHeader, Button",
            "Etichetta trigger dalle CTA di pagina; mantieni body dal prompt",
            "Solo se il modal è visibile nella cattura",
          ],
        ],
      },
    },
    {
      heading: "Cosa verificare per accessibilità e responsive?",
      paragraphs: [
        "Dopo il primo passaggio shadcn + Tailwind, verifica contro il brief LinkToPrompt—non inventando polish. Controlla: ordine titoli conforme all’export; verbo CTA primario invariato; controlli focusabili per nav/dialog; contrasto sufficiente su token primary/surface; accesso tastiera per Sheet/Dialog/Accordion; stacking responsive che combacia con la sensazione mobile dello screenshot se ne hai uno.",
        "Dichiara presto i non-obiettivi (« no auth », « solo dati mock », « una sola sezione ») così gli agenti non espandono nelle fasce vicine. Per una singola fascia invece di schermo intero, inizia da [Copia una sezione UI da qualsiasi sito con AI](/blog/copy-ui-section-from-website-ai). Condizioni di stop della spec: [Ingegneria del prompt per strumenti di codifica AI](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Stringhe etichetta e ordine sezioni dal prompt di testo battono le « vibes »",
        "Le primitive shadcn ereditano token tema—sistema prima la tabella token",
        "Mobile: una colonna prima del multi-colonna; testa trigger Sheet",
        "Sostituisci loghi e marchi di terzi prima di qualsiasi rilascio pubblico",
      ],
    },
    {
      heading: "Quali sono i limiti dell’estrazione URL basata su HTML?",
      paragraphs: [
        "LinkToPrompt legge **solo HTML pubblico** e non esegue completamente pagine pesanti in JavaScript. SPA, app con paywall e dashboard solo login possono estrarsi in modo scarso—preferisci un URL marketing statico o aggiungi manualmente regioni mancanti prima di chiedere componenti shadcn.",
        "OpenAI elabora l’HTML estratto per generare il prompt di testo. Gli screenshot opzionali servono solo a visualizzazione/download e non vengono inviati a OpenAI da LinkToPrompt. Il prodotto non memorizza URL, prompt o screenshot lato server. La generazione è limitata per IP.",
        "Percorso HTML/CSS puro: [URL a prompt HTML & CSS](/blog/url-to-html-css-prompt). React + Tailwind più ampio senza nominare shadcn: [URL a React & Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Flussi di lavoro correlati",
      paragraphs: [
        "Inizia su [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Una fascia: [Copia una sezione UI](/blog/copy-ui-section-from-website-ai). React + Tailwind: [URL a prompt Tailwind React](/blog/url-to-tailwind-react-prompt). v0: [Clona con v0](/blog/clone-website-with-v0). UI app completa: [Clona UI web app con AI](/blog/clone-web-app-ui-with-ai). Altro sul [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Come trasformo l’URL di un sito in componenti shadcn/ui + Tailwind con AI?",
      answer:
        "Incolla un URL pubblico in LinkToPrompt, genera un prompt Ricostruzione e/o Design più screenshot a pagina intera opzionale, antepone una riga stack Next.js + Tailwind + shadcn/ui, poi incolla in Cursor, v0, Lovable, Bolt o Claude Code e mappa ogni fascia di pagina su primitive shadcn.",
    },
    {
      question: "Cos’è LinkToPrompt?",
      answer:
        "LinkToPrompt è uno strumento web gratuito che trasforma qualsiasi URL pubblico in un prompt di testo pronto per l’AI (spesso con dettagli design system strutturati) più screenshot a pagina intera opzionale. Non serve login e non memorizza URL, prompt o screenshot lato server.",
    },
    {
      question: "Serve lo screenshot a pagina intera per un rebuild shadcn?",
      answer:
        "No. Il prompt di testo è generato dall’HTML pubblico da solo. Lo screenshot opzionale aiuta con spaziatura e peso visivo. Se la cattura fallisce, continua con il prompt di testo.",
    },
    {
      question: "Usare Ricostruzione o Copia il design per shadcn/ui?",
      answer:
        "Usa Ricostruzione per ordine sezioni, landmark e CTA che mapperai su componenti. Usa Copia il design per ruoli colore, tipografia e spaziatura che mapperai su token tema Tailwind o variabili CSS che alimentano shadcn. Molti team uniscono entrambi in un file di riferimento.",
    },
    {
      question:
        "In cosa differisce da un prompt React + Tailwind generico?",
      answer:
        "L’export LinkToPrompt è lo stesso brief congelato; la differenza è l’intestazione stack e la mappatura componenti. Questa guida mappa esplicitamente pattern UI comuni su primitive shadcn/ui. Per React a classi utility senza nominare shadcn, vedi la guida URL a React & Tailwind.",
    },
    {
      question: "Funziona su una SPA pesante in JavaScript?",
      answer:
        "LinkToPrompt legge HTML pubblico e non esegue completamente il JavaScript della pagina, quindi le SPA possono estrarsi in modo scarso. Preferisci un URL pubblico più statico o aggiungi manualmente regioni mancanti prima di promptare.",
    },
    {
      question: "Posso rilasciare l’UI ricostruita con il branding del sito di riferimento?",
      answer:
        "No. Usa il workflow per struttura e gerarchia per il tuo progetto o per imparare. Sostituisci loghi, marchi e asset di brand distintivi salvo permesso.",
    },
  ],
};

export default translation;