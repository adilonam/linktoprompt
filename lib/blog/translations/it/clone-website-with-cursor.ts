import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Cursor Copy: clonare un sito web con un prompt",
  description:
    "Cursor copy / clonare un sito: incolla un URL pubblico per un prompt di rebuild gratuito e screenshot opzionale, salva entrambi nel repo e ricostruisci una schermata.",
  readingTime: "11 min",
  sections: [
    {
      heading:
        "TL;DR: come clonare un sito web con Cursor (cursor copy)?",
      paragraphs: [
        "**TL;DR —** **Cursor copy** / **clonare un sito web con Cursor** significa ricostruire l’UI da un prompt strutturato—non `git clone` di un repository. Incolla un URL pubblico in [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool), scegli **Rebuild** (o **Design**), imposta il target su **Cursor** e genera un brief URL-to-prompt gratuito più uno **screenshot full-page opzionale**. Salva entrambi nel repo, @-menzionali e ricostruisci una schermata con criteri di accettazione chiari. Chiedere a Cursor di «clonare questo sito» da un URL nudo di solito fallisce—l’agente riempie i vuoti con layout generici. Se l’immagine non è disponibile, il **prompt testuale funziona comunque**.",
        "Ottieni un prompt testuale pronto per l’IA da HTML pubblico via OpenAI, più uno screenshot full-page opzionale scaricabile. LinkToPrompt **non** invia lo screenshot a OpenAI. Panoramica del brand: [Cos’è LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Playbook UI multi-tool: [Prompt clone web app](/blog/clone-web-app-ui-with-ai). Passi incolla Lovable/Bolt/v0: [Sito verso prompt Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Handoff landing: [Prompt landing da URL](/blog/landing-page-prompt-from-url).",
      ],
    },
    {
      heading: "Cosa ottieni da un URL pubblico per Cursor?",
      paragraphs: [
        "LinkToPrompt recupera HTML pubblico (con controlli SSRF), estrae segnali come titolo, meta/OG, heading, link di navigazione, pulsanti, form, testo visibile entro un budget, alt immagini, colori e font collegati, e chiede a OpenAI di modellare un prompt rifinito per modalità e tool target.",
        "Modalità utili per il clone: **Rebuild this web app** per regioni, componenti e CTA; **Copy the design** per colori, tipografia e spunte di spaziatura; **Page as context** quando vuoi note di ricerca invece di un brief di rebuild; **Custom** quando aggiungi il tuo testo obiettivo.",
        "Limiti onesti: l’app legge solo HTML pubblico e non esegue appieno pagine pesanti in JavaScript; non memorizza URL, prompt o screenshot lato server. Preferisci URL marketing o docs dove la struttura compare nel documento iniziale. Tour prodotto: [Come funziona](/how-it-works).",
      ],
      bullets: [
        "Prompt testuale: etichette, gerarchia e spunte di layout da HTML pubblico",
        "Screenshot full-page opzionale: compagno visivo per spaziatura e peso",
        "Tool target Cursor così il framing si adatta ad agenti orientati ai file",
        "Nessun account; generazione con rate limit per IP",
      ],
    },
    {
      heading:
        "Quali passi dall’URL al prompt clone per Cursor?",
      paragraphs: [
        "**1. Scegli una schermata.** Una sola pagina pubblica—hero landing, prezzi o impostazioni—non l’intero prodotto. Apri [/#tool](/#tool) e incolla l’URL.",
        "**2. Configura la generazione.** Modalità: Rebuild (struttura) o Design (token). Target: **Cursor**. Tieni lo screenshot opzionale se prevedi un riferimento visivo nella chat agent.",
        "**3. Modifica il markdown.** Correggi nomi prodotto, taglia footer/legal rumoroso, aggiungi vincoli di stack (« Next.js App Router, TypeScript, Tailwind ») e elenca **non-obiettivi** (niente auth, solo dati mock). Salva come `references/page-spec.md` nel repo.",
        "**4. Salva lo screenshot.** Scarica l’immagine full-page quando compare (es. `references/page.png`). Se la cattura fallisce, procedi con il prompt testuale e annota tu i vuoti visivi.",
        "**5. Brief a Cursor.** In Agent/Chat, @-menziona il markdown (e l’immagine se il tuo Cursor accetta immagini). Chiedi un piano breve che mappi le regioni ai file, poi implementa. Prima struttura, poi rifinitura.",
      ],
      bullets: [
        "Un URL di riferimento per la prima sessione Cursor",
        "Markdown editato in git, non un incolla usa-e-getta",
        "Non-obiettivi e stack espliciti nello stesso messaggio della spec",
        "Check di accettazione legati alle stringhe nel prompt e al layout nello screenshot",
      ],
    },
    {
      heading:
        "Come briefare Cursor perché il clone resti in carreggiata?",
      paragraphs: [
        "Nomina i **confini dei file** subito: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Incolla o @-allega la sezione rebuild LinkToPrompt come `reference spec` in blocco. Di’ a Cursor che il markdown è normativo per **etichette e ordine sezioni**; lo screenshot (se allegato) lo è per **spaziatura, allineamento e peso visivo**—e vieta testimonianze, metriche o prezzi non presenti nel testo.",
        "Chiedi un piano prima di diff grandi: elenco componenti, props per bande data-driven, fixture mock allineate alle stringhe di riferimento. Poi approva l’implementazione. I follow-up devono essere chirurgici (« allinea H1 alla stringa in `page-spec.md` ») non « rifai la pagina ».",
        "Tieni gli artefatti di riferimento nel repo così le sessioni successive @-menzionano gli stessi file. LinkToPrompt non conserva cronologia generazioni—git è l’audit trail.",
        "Struttura conversione landing: [Prompt landing da URL](/blog/landing-page-prompt-from-url) e [prompt rebuild landing](/blog/rebuild-landing-page-prompt). Disciplina spec: [Prompt engineering per tool di coding IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Quando usare Rebuild vs Design in Cursor?",
      paragraphs: [
        "**Rebuild** quando servono regioni componenti e copy CTA. **Design** quando il primo passaggio è strutturalmente ok ma colori, ruoli tipografici o spaziatura no—poi un breve blocco token nello stesso thread Cursor. Molti team fondono entrambe le export in un `page-spec.md` prima di chiedere codice.",
        "Se ti servono soprattutto note di ricerca per ChatGPT o Claude invece di un piano file, usa Context e [Generatore prompt da sito](/blog/website-to-prompt-chatgpt-claude)—poi riporta conclusioni in Cursor come vincoli.",
        "Prossimo passo file App Router? Vedi [Prompt conversione HTML verso Next.js](/blog/url-to-nextjs-prompt).",
      ],
    },
    {
      heading:
        "Cosa rivedere prima di considerare finito il clone Cursor?",
      paragraphs: [
        "Confronta l’**architettura informativa**: stesse etichette nav principale, stesso ordine sezioni, stessi livelli heading del prompt ripulito. Poi gerarchia visiva contro lo screenshot a una larghezza desktop nominata nel brief.",
        "Elimina copy business inventato—statistiche, premi o testimonianze false. Verifica tu il responsive; gli agenti spesso consegnano layout desktop-first.",
        "Altri workflow sul [Blog](/blog), o torna a [LinkToPrompt](https://www.linktoprompt.com/en) quando la pagina di riferimento live cambia e serve un export fresco. Capture gratuite: [Thumbnail e screenshot homepage](/blog/full-page-website-screenshot-free).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Come clono un sito con Cursor (vs clonare un repo git)?",
      answer:
        "Clonare un sito in Cursor significa ricostruire una pagina pubblica da un prompt strutturato—not `git clone`. Genera un brief URL-to-prompt (e screenshot opzionale) con LinkToPrompt, salvalo nel repo, @-menzionalo e chiedi a Cursor di implementare una schermata con criteri di accettazione chiari.",
    },
    {
      question:
        "Cosa significano «cursor copy» o un prompt di clonazione sito?",
      answer:
        "È un brief markdown congelato, pronto per l’IA (più screenshot full-page opzionale) che descrive etichette, sezioni e layout di una pagina pubblica così Cursor può copiare/ricostruire la schermata senza indovinare da un URL nudo.",
    },
    {
      question:
        "Cursor può aprire l’URL live invece di LinkToPrompt?",
      answer:
        "Puoi incollare un URL in chat, ma Cursor ha comunque bisogno di una descrizione affidabile della pagina. LinkToPrompt trasforma un URL pubblico in brief markdown editabile (e screenshot opzionale) versionabile in git e @-menzionabile in modo coerente.",
    },
    {
      question:
        "Lo screenshot deve riuscire per il workflow Cursor?",
      answer:
        "No. LinkToPrompt genera il prompt testuale anche senza screenshot. Allega l’immagine quando ce l’hai; altrimenti procedi con testo e annota tu i vuoti visivi.",
    },
    {
      question:
        "Quale modalità LinkToPrompt per clonare in Cursor?",
      answer:
        "Rebuild per struttura e CTA; Design per token e gerarchia visiva. Molti team eseguono entrambe e fondono le sezioni in un file di riferimento prima di promptare Cursor.",
    },
    {
      question: "Funziona su una SPA molto JavaScript?",
      answer:
        "LinkToPrompt legge HTML pubblico e non esegue appieno il JavaScript della pagina, quindi le SPA possono estrarre poco. Preferisci un URL marketing o docs statico, o aggiungi manualmente regioni mancanti prima di briefare Cursor.",
    },
    {
      question:
        "È legale clonare il design di un altro sito in Cursor?",
      answer:
        "Usare una pagina pubblica come spec di apprendimento o prototipo è comune, ma copyright, marchio e trade dress restano applicabili. Ricostruisci con il tuo branding salvo permesso di riusare design o asset distintivi.",
    },
    {
      question:
        "LinkToPrompt fornisce prompt e screenshot per Cursor?",
      answer:
        "Sì. Prompt testuale pronto per l’IA da HTML pubblico e screenshot full-page opzionale da scaricare. Senza screenshot, il prompt testuale funziona ancora per workflow @-mention in Cursor.",
    },
  ],
};

export default translation;