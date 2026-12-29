import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Web-app kloonprompt: kopieer-en-plak sjabloon om elke site te klonen",
  "description": "Een herbruikbare web-app-kloonprompt-sjabloon—doel, layout, componenten, tokens, stack, constraints—plus hoe je die vanuit een URL invult met LinkToPrompt.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Wat een «clone prompt» echt is",
      "paragraphs": [
        "Een **clone prompt** is een gestructureerde briefing die een AI-codingtool vertelt wat te herbouwen: het doel, pagina’s of secties, layout, componenten, design tokens, interacties, tech stack en harde constraints. Zonder dat skelet levert «klon deze web-app» meestal een generiek dashboard—verkeerde labels, verzonnen metrics en paarse kaart-defaults.",
        "Deze gids geeft je een **kopieer-en-plak sjabloon voor web-app-kloonprompts** die je voor elke openbare referentiepagina kunt hergebruiken. Vul de blanco’s vanaf een echte site met [LinkToPrompt](https://www.linktoprompt.com/) (of [de tool op de homepage](/#tool)): plak een openbare URL, genereer een AI-klare tekstprompt en download optioneel een full-page screenshot. Pas daarna hetzelfde ingevulde sjabloon aan voor Cursor, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt, ChatGPT of Claude.",
        "Het verschilt bewust van onze tool-specifieke playbooks. Voor Cursor-bestandsgrenzen en @-mentions, zie [Een website klonen met Cursor](/blog/clone-website-with-cursor). Voor GitHub Copilot agent-modus, zie [Een website klonen met GitHub Copilot](/blog/clone-website-with-github-copilot). Voor Claude Code of Windsurf, zie [Een website klonen met Claude Code](/blog/clone-website-with-claude-code). Voor Windsurf of Replit Agent, zie [Website klonen met Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Voor multi-tool UI-iteratie, zie [Web-app kloonprompt: kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai). Eerst structuur uit elkaar halen? Zie [Een website reverse-engineeren met AI](/blog/reverse-engineer-website-with-ai). Lovable/Bolt/v0-preview naar Next.js? Zie [Lovable.dev naar Next.js: AI-promptworkflow](/blog/lovable-to-nextjs-prompt). Combineer het ingevulde sjabloon met [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools) en blader in de [Blog](/blog)."
      ]
    },
    {
      "heading": "Kopieer en plak: web-app-kloonprompt-sjabloon",
      "paragraphs": [
        "Maak een `clone-prompt.md` (of plak in chat) met deze **exacte koppen** in volgorde. Vervang de richtlijnen onder elke kop door details van je referentiepagina. Modellen volgen stabiele koppen betrouwbaarder dan vrije proza.",
        "**Goal** — Eén zin: welk scherm je herbouwt en waarom (voorbeeld: publieke pricingpagina herbouwen als statische Next.js-demo met mockdata).",
        "**Pages / sections (in order)** — Genummerde lijst van boven naar beneden: header/nav-labels; hero (kop, subcopy, primaire en secundaire CTA’s); elke contentband; relevante footerkolommen.",
        "**Layout** — Doel-viewport (bijv. desktop-first op 1280px), grid of maximale contentbreedte, visuele hiërarchie (primair vs secundair), spacing-ritme (bijv. 8px-basis).",
        "**Components** — Noem elk bouwblok met props of velden, varianten, herhaalde kaart/lijstvormen, formuliervelden met validatiehints en submit-labels.",
        "**Design tokens** — Primaire en accent-hex, oppervlaktekleuren, lettertypefamilies per rol (display / body / mono), radius, randen, schaduwnotities.",
        "**Interactions** — Alleen wat je nodig hebt (hover, modal, accordion, tabs). Non-goals ernaast (geen auth, geen live API, geen betalingen).",
        "**Tech stack** — Framework, taal, styling en package manager die je in de output wilt.",
        "**Constraints** — Sectievolgorde en CTA-labels uit deze briefing volgen; geen verzonnen prijzen, testimonials, ratings of metrics; alleen mockdata met benoemde fixtures; eigen branding—geen merken van derden shippen; eindig met drie tot vijf verifieerbare acceptatiecheckboxen.",
        "Lege secties nodigen hallucinaties uit. Is een token of interactie onbekend, schrijf «unknown — leave simple» in plaats van de kop te verwijderen."
      ],
      "bullets": [
        "Eerst het doel: één scherm of één flow per kloonronde",
        "Secties in scrollvolgorde verslaan vaag «maak het vergelijkbaar»",
        "Tokens en stack als korte regels die het model in themabestanden kan kopiëren",
        "Constraints en acceptatiecriteria stoppen eindeloze refactors"
      ]
    },
    {
      "heading": "Vul het sjabloon vanaf een echte pagina met LinkToPrompt",
      "paragraphs": [
        "Open [/#tool](/#tool). Plak een **openbare http(s)-URL** waar belangrijke copy in de initiële HTML staat—marketingpagina’s en docs extraheren meestal beter dan zware client-only shells.",
        "Kies **Rebuild this web app** als je sectievolgorde, CTA’s en componentregio’s nodig hebt. Draai **Copy the design** op dezelfde URL voor kleuren, type en spacing. Zet de doeltool op de builder waarin je plakt (Cursor, v0, Lovable, Bolt, ChatGPT, Claude of generic). Laat de optionele full-page screenshot aan als je visuele referentie wilt bijvoegen.",
        "Genereer en **bewerk** daarna de markdown voordat het je sjabloon-invulling wordt: productnamen corrigeren, mega-menu-ruis schrappen, regio’s markeren die je overslaat. Map Rebuild-output naar **Pages / sections**, **Layout**, **Components** en **Interactions**. Map Design-output naar **Design tokens**. Schrijf zelf **Goal**, **Tech stack** en **Constraints**—de extractor kent je repo-regels niet.",
        "Download de screenshot wanneer die verschijnt en bewaar die naast `clone-prompt.md`. LinkToPrompt genereert de tekstprompt met OpenAI uit openbare HTML; de screenshot is optionele visuele grond en wordt niet door LinkToPrompt naar OpenAI gestuurd. Mislukt de capture, dan **werkt de tekstprompt nog steeds**—vul visuele gaten handmatig. Gratis capture-opties in [Gratis full-page website-screenshot van elke URL](/blog/full-page-website-screenshot-free); waarom het paar telt in [Screenshot naar prompt voor website-rebuilds](/blog/screenshot-to-prompt-website-rebuild)."
      ],
      "bullets": [
        "Eén openbare referentie-URL per eerste kloonronde",
        "Rebuild voor structuur; Design voor tokens; handmatig in sjabloon mergen",
        "Door mensen geschreven doel, stack en non-goals",
        "Screenshot optioneel; bewerkte tekst is bron van waarheid voor labels"
      ]
    },
    {
      "heading": "Pas het ingevulde sjabloon per tool aan",
      "paragraphs": [
        "**Cursor:** Zet bestandsgrenzen vooraan (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Vraag een kort plan, dan implementatie. @-vermeld `clone-prompt.md` en voeg screenshot toe als de chat afbeeldingen accepteert. Chirurgische follow-ups die sjabloonkoppen citeren. Details: [website klonen met Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Knip tot de banden van één generatie (hero + één grid). Houd **Design tokens** bovenaan. v0 als layout-accelerator; exporteer naar je repo voor responsive en a11y.",
        "**Lovable / Bolt:** Begin met producttaal uit **Goal** en **Components** (schermnaam, velden, mockrijen). Plak het volledige ingevulde sjabloon, voeg screenshot toe als toegestaan, schakel auth/betalingen uit in **Constraints**. Plakstappen: [website naar Lovable, Bolt of v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**ChatGPT / Claude:** Gebruik het sjabloon eerst als analyse- of herschrijfcontext («vat IA samen», «ontwerp origineel alternatief layout») vóór code. LinkToPrompt context-mode exports passen goed; zie [Website naar prompt voor ChatGPT en Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Over alle tools: houd **structuurpasses** gescheiden van **visuele passes**—eerst sectievolgorde en CTA-strings, dan spacing en kleur tegen de screenshot. Scherp stopcondities aan met [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Auteursrecht en merken: bouw je eigen design",
      "paragraphs": [
        "Een clone prompt is hulp bij **leren en prototypen**. Auteursrecht, merken en trade dress gelden nog voor onderscheidende designs, logo’s, copy en merkassets. Ship niet de merken, marketing woord voor woord of een verwarrend vergelijkbare product-UI van een ander bedrijf alsof het van jou is.",
        "Praktische regel: gebruik de referentie om layout en componentontleding te oefenen, vervang daarna **branding**—naam, logo, kleuren, stem—door die van jou vóór publieke of klant-release. Verzin liever originele sectietekst als de oefening «vergelijkbare informatiearchitectuur bouwen» is, niet «dit merk reproduceren».",
        "LinkToPrompt verleent geen rechten op de sites die je ophaalt. Het leest alleen openbare HTML (met SSRF-bescherming), voert JS-zware pagina’s niet volledig uit en slaat URL’s, prompts of screenshots niet server-side op. Respecteer de voorwaarden van de referentiesite bij wat je herbouwt."
      ]
    },
    {
      "heading": "Snelle checklist vóór Generate in de builder",
      "paragraphs": [
        "Bevestig dat **Goal** in het sjabloon één scherm noemt. Dat **Pages / sections** in volgorde overeenkomen met de opgeschoonde LinkToPrompt-export. Dat **Constraints** verzonnen social proof verbieden. Dat de tech stack overeenkomt met de repo die je opent.",
        "Ziet extractie er dun uit, schakel naar een statischere openbare URL of voeg handmatige notities toe—zie [Een website omzetten in een AI-prompt](/blog/turn-website-into-ai-prompt). Plak daarna de ingevulde clone prompt—geen blote URL—in je AI-tool. Voor Bolt/Lovable-winkels: [Online winkel herbouwen met Bolt of Lovable](/blog/rebuild-online-store-bolt-lovable). Copilot agent-modus: [Website klonen met GitHub Copilot](/blog/clone-website-with-github-copilot). Stopcondities: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Ingevuld sjabloon opgeslagen als herbruikbaar, diffbaar bestand",
        "Screenshot ernaast opgeslagen indien beschikbaar",
        "Acceptatiecheckboxen zonder subjectief «ziet er goed uit»",
        "Eigen brandingplan vóór publieke release"
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat is een web-app-kloonprompt?",
      "answer": "Een gestructureerde briefing—doel, secties, layout, componenten, design tokens, interacties, stack en constraints—die een AI-codingtool kan volgen om een scherm te herbouwen. Een herbruikbaar sjabloon houdt die koppen consistent tussen projecten."
    },
    {
      "question": "Hoe vul ik een clone prompt vanaf een live website?",
      "answer": "Plak een openbare URL in LinkToPrompt, gebruik Rebuild (en optioneel Design), bewerk de export en map secties en tokens in het sjabloon. Voeg je eigen doel, stack en non-goals toe. Download de optionele full-page screenshot voor visuele referentie."
    },
    {
      "question": "Moet de screenshot lukken?",
      "answer": "Nee. LinkToPrompt genereert de tekstprompt ook als de screenshot niet beschikbaar is. Ga verder met de bewerkte tekst en noteer visuele gaten zelf."
    },
    {
      "question": "Kan ik dezelfde clone prompt in Cursor, v0, Lovable en Bolt gebruiken?",
      "answer": "Ja. Houd hetzelfde ingevulde sjabloon als bron van waarheid. Pas de preamble aan: bestandspaden voor Cursor, ingekorte banden voor v0, product/schermtaal voor Lovable en Bolt."
    },
    {
      "question": "Is het legaal om de UI van een andere web-app te klonen?",
      "answer": "Openbare pagina’s kunnen leren en private prototypes informeren, maar auteursrecht, merken en trade dress gelden nog. Herbouw met eigen branding en geef de identiteit van een ander bedrijf niet als de jouwe uit zonder toestemming."
    }
  ]
};

export default translation;