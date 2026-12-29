import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website-URL naar React & Tailwind-code (AI-prompt + screenshot)",
  "description": "Zet elke openbare website-URL om in React / Next.js + Tailwind CSS met een AI-klaar prompt plus optionele volledige pagina-screenshot—plak het vervolgens in Cursor, v0, Lovable, Bolt, ChatGPT of Claude.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Korte antwoord: URL → React + Tailwind prompt (+ screenshot)",
      "paragraphs": [
        "Om een **openbare website-URL om te zetten in React / Next.js + Tailwind CSS** met AI, plak je de URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de homepage-tool](/#tool)). Je krijgt een AI-klaar **tekstprompt** dat de structuur, labels en lay-out aanwijzingen uit de openbare HTML bevriest, plus een **optionele volledige pagina-screenshot**. Plak beide in Cursor, v0, Lovable, Bolt, ChatGPT of Claude en vraag om een **React + Tailwind** reconstructie—componenten, utility classes en mockdata—en niet een vage “maak dit in Tailwind.”",
        "Gebruik **Kopieer het ontwerp** wanneer je voornamelijk kleuren, typrollen en spatiëring nodig hebt. Gebruik **Rebuild deze webapp** wanneer je sectievolgorde, CTA's en componentgebieden nodig hebt. Als de screenshot niet beschikbaar is, werkt de **tekstprompt nog steeds**.",
        "Design-token focus: [Kopieer websitekleuren en -lettertypen met AI](/blog/copy-website-design-system-ai). Builder overdrachten: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt). Spec discipline: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools). Copilot agent pad: [Clone een website met GitHub Copilot](/blog/clone-website-with-github-copilot). Bekijk meer gidsen op de [Blog](/blog)."
      ]
    },
    {
      "heading": "Waarom “converteer deze URL naar Tailwind” faalt zonder een bevroren brief",
      "paragraphs": [
        "De meeste codingtools kunnen een live pagina niet betrouwbaar crawlen tijdens een chat. Een blote URL of “converteer deze site naar React + Tailwind” produceert generieke kaartroosters, uitgevonden statistieken en class-namen die de referentiehiërarchie negeren. Een LinkToPrompt-export bevriest **wat de openbare HTML daadwerkelijk toont**—navigatielabels, sectievolgorde, knopwerkwoorden—zodat je stackregel (“Next.js App Router, TypeScript, Tailwind CSS”) iets concreets heeft om op te mappen.",
        "De optionele volledige pagina-screenshot verankert visueel gewicht: dicht vs luchtig, kaart vs open lay-out, hero crop. Koppel tekst (labels en hiërarchie) met de afbeelding (spatiëring en uiterlijk). Hoe LinkToPrompt end-to-end werkt: [Hoe het werkt](/how-it-works).",
        "Eerlijke limieten: LinkToPrompt leest **openbare HTML** alleen en voert geen JavaScript-zware apps volledig uit; het slaat geen URL's, prompts of screenshots server-side op; OpenAI verwerkt de geëxtraheerde inhoud voor de tekstprompt; screenshots worden niet naar OpenAI gestuurd door LinkToPrompt."
      ],
      "bullets": [
        "Één openbare URL / één scherm per eerste React + Tailwind-pass",
        "Bewerkte LinkToPrompt-markdown als bewijs; jouw stack bovenop",
        "Optionele volledige pagina-screenshot voor spatiëring en visueel gewicht",
        "Vervang logo's van derden, handelsmerken en onderscheidende branding voordat je het verzendt"
      ]
    },
    {
      "heading": "Stap-voor-stap: openbare URL → React + Tailwind prompt + screenshot",
      "paragraphs": [
        "**1. Kies één openbaar scherm.** Geef de voorkeur aan een marketing-, documentatie- of landings-URL waar koppen en CTA's in de initiële HTML verschijnen. Zware client-rendered shells kunnen dunne extracties opleveren.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool). Modus: **Rebuild deze webapp** voor regio's en CTA's, en/of **Kopieer het ontwerp** voor kleur/type rollen die je als Tailwind-tokens of CSS-variabelen zult uitdrukken. Doel: **Cursor**, **v0**, **Lovable**, **Bolt**, **ChatGPT**, **Claude**, of **generiek**. Houd de optionele screenshot ingeschakeld.",
        "**3. Bewerk naar een React + Tailwind-brief.** Voeg stackregels toe: “Next.js App Router, TypeScript, Tailwind CSS v4 (of jouw versie), pnpm.” Noem bestandsgrenzen (`app/page.tsx`, `components/hero.tsx`). Lijst **niet-doelen** (geen authenticatie, alleen mockdata). Download de screenshot wanneer deze verschijnt.",
        "**4. Plak in je AI-tool.** Voeg de screenshot toe wanneer de tool afbeeldingen accepteert. Vraag eerst om een kort componentplan, daarna om implementatie. Itereer met checklists (“H1-string komt overeen met prompt,” “primaire CTA-werkwoord onveranderd,” “utility classes komen overeen met spatiëringsnotities”) in plaats van “maak het mooier.”"
      ]
    },
    {
      "heading": "Rebuild vs Design modus voor React + Tailwind",
      "paragraphs": [
        "**Rebuild** vergrendelt sectievolgorde, geneste regio's en CTA-strings—ideaal wanneer je elke band aan een React-component wilt koppelen. **Design** inventariseert kleuren, lettertype-rollen, radius en spatiëring ritme—ideaal wanneer je Tailwind-thema-tokens of `@theme`-variabelen wilt definiëren voordat je de UI codeert.",
        "Veel teams combineren beide exports in één `references/page-spec.md`: Rebuild-secties onder “IA,” Design onder “Tokens,” en dan een eenregelige stackheader. Als je alleen één band nodig hebt (navigatiebalk of hero), snijd deze dan eerst uit met [Kopieer een UI-sectie van elke website met AI](/blog/copy-ui-section-from-website-ai)."
      ]
    },
    {
      "heading": "Koppel de tekstprompt met de screenshot in elke tool",
      "paragraphs": [
        "**Cursor:** Sla `references/page-spec.md` en `references/page.png` op, @-noem beide, vereis Tailwind utility classes (of token classes) en benoemde componenten. Acceptatiecontroles tegen de labels van de prompt.",
        "**v0:** Plak een korte stackregel + ingekorte Rebuild/Design-blok; voeg de afbeelding toe; vraag om één schermexport die je in een Next.js-repo kunt plaatsen.",
        "**Lovable / Bolt:** Begin met “enkel scherm, React + Tailwind-stijl utility UI, alleen mockdata.” Voeg de afbeelding toe wanneer deze beschikbaar is. Een preview later verplaatsen naar App Router: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt).",
        "**ChatGPT / Claude:** Plak de opgeschoonde markdown; voeg de screenshot toe als de chat afbeeldingen ondersteunt. Vraag om componentboom + Tailwind class-strategie voordat je volledige bestandsdumpen doet. Spec stopvoorwaarden: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Caveats voordat je de reconstructie verzendt",
      "paragraphs": [
        "Extractie is **openbare HTML alleen**—SPA's en geauthenticeerde apps kunnen dunne brieven opleveren; voeg ontbrekende regio's handmatig toe. Vervang altijd **derde partij kopieën en branding** voordat je iets openbaar uitrolt. De **screenshot is optioneel**; blokkeer nooit bij een mislukte capture.",
        "Verzin geen testimonials, metrics of awards. Geef de voorkeur aan regenereren vanuit LinkToPrompt wanneer de live referentie verandert in plaats van tegenstrijdige chatbeurten te stapelen. Meer agent overdrachten: [Clone met GitHub Copilot](/blog/clone-website-with-github-copilot). Open [LinkToPrompt](https://www.linktoprompt.com/) of [/#tool](/#tool) om nu een React + Tailwind prompt te genereren."
      ]
    }
  ],
  "faq": [
    {
      "question": "Hoe zet ik een website-URL om naar React en Tailwind met AI?",
      "answer": "Plak een openbare URL in LinkToPrompt, genereer een Rebuild en/of Design prompt plus optionele volledige pagina-screenshot, voeg je Next.js + Tailwind stack en bestandsgrenzen toe, en plak het vervolgens in Cursor, v0, Lovable, Bolt, ChatGPT of Claude en iteratief tegen labelchecklists."
    },
    {
      "question": "Moet ik Rebuild of Kopieer het ontwerp gebruiken voor Tailwind-code?",
      "answer": "Gebruik Rebuild voor sectievolgorde, componenten en CTA's. Gebruik Kopieer het ontwerp voor kleuren, typrollen en spatiëring die je naar Tailwind-thema-tokens zult mappen. Veel teams combineren beide in één referentiebestand."
    },
    {
      "question": "Heb ik de volledige pagina-screenshot nodig om React + Tailwind-code te genereren?",
      "answer": "Nee. De tekstprompt wordt zelfstandig gegenereerd uit openbare HTML. De optionele screenshot helpt met spatiëring en visueel gewicht. Als de capture mislukt, ga dan verder met de tekstprompt."
    },
    {
      "question": "Werkt dit op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest openbare HTML en voert de paginajavascript niet volledig uit, dus SPA's kunnen dunne extracties opleveren. Geef de voorkeur aan een meer statische openbare URL of voeg ontbrekende regio's handmatig toe voordat je prompt."
    },
    {
      "question": "Kan ik de gereconstrueerde UI verzenden met de branding van de referentiesite?",
      "answer": "Nee. Gebruik de workflow voor structuur en hiërarchie voor je eigen project of voor leerdoeleinden. Vervang logo's, handelsmerken en onderscheidende merkassets tenzij je toestemming hebt."
    }
  ]
};

export default translation;
