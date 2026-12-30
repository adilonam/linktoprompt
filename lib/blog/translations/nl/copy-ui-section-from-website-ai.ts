import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Kopieer elke UI van een website met AI (+ screenshot)",
  "description": "Kopieer elke UI van een website: plak een openbare URL voor een sectie-AI-prompt plus optionele full-page screenshot. Gratis; tekst werkt als de capture faalt.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: kopieer elke UI / kopieer UI-sectie online – prompt + optionele schermafbeelding",
      "paragraphs": [
        "**TL;DR —** Om **elke UI** of **een UI-sectie online te kopiëren** zonder de hele pagina opnieuw op te bouwen, plakt u een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)), genereert u een AI-ready tekstprompt plus een optionele schermafbeelding van de volledige pagina, en vertelt u vervolgens Cursor, v0, Lovable of Bolt welke band moet worden geïmplementeerd – navbar, hero, pricing, footer, feature grid of FAQ – en wat moet worden genegeerd. Gratis, geen login. Als de opname mislukt, **werkt de tekstprompt nog steeds**. Liever een full-page redesign? Zie [AI-websiteredesign vanaf URL](/blog/redesign-website-with-ai-prompt).",
        "Dit is anders dan een full-screen **web app clone** of een volledige **landing page rebuild**. Die handleidingen bevriezen veel regio's tegelijk. Hier bevriest u **één componentgrens**, zodat het model een herbruikbaar stuk levert in plaats van een uitgestrekt pagina-ontwerp.",
        "Volledige pagina-klonen: [Web app clone: kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai). Schermafbeelding versus tekstbrief: [Alleen schermafbeelding versus URL-naar-prompt](/blog/screenshot-to-code-vs-url-to-prompt). shadcn/ui + Tailwind mapping: [URL naar shadcn/ui + Tailwind prompt](/blog/url-to-shadcn-tailwind-prompt). Basisprincipes van extractie: [Hoe een website om te zetten in een AI-prompt](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Waarom zijn sectie-specifieke prompts beter dan vage “copy any UI” dumps?",
      "paragraphs": [
        "Een vage vraag om “copy any UI” of “copy interface online” produceert vaak een volledige pagina met verzonnen kaarten. Een sectie-specifieke prompt benoemt de **regio**, vermeldt **labels en structuur** uit de LinkToPrompt export, en stelt **niet-doelen** (geen footer, geen authenticatie, geen tweede CTA-band).",
        "Builders zoals v0 en Lovable reageren ook beter op component-sized briefs. Cursor en Bolt verwerken grotere specificaties, maar één sectie per keer beoordeelt nog steeds sneller en houdt verschillen klein.",
        "Eerlijke productlimieten: LinkToPrompt leest **openbare HTML**, voert geen JavaScript-zware apps volledig uit en slaat geen URL's, prompts of schermafbeeldingen server-side op. OpenAI verwerkt geëxtraheerde inhoud voor de tekstprompt; schermafbeeldingen worden niet door LinkToPrompt naar OpenAI gestuurd."
      ],
      "bullets": [
        "Eén sectie per eerste prompt (navbar **of** hero **of** pricing – niet alle drie)",
        "Bewerkte LinkToPrompt markdown als bewijs; uw stack/niet-doelen bovenaan",
        "Optionele schermafbeelding van de volledige pagina alleen voor de spatiëring/gewicht van die band",
        "Acceptatiecriteria die alleen de labels van die sectie vermelden"
      ]
    },
    {
      "heading": "Hoe genereert u een paginabrief en snijdt u één UI-band uit?",
      "paragraphs": [
        "Open [/#tool](/#tool). Plak één **openbare http(s) URL**. Gebruik **Rebuild** wanneer u de volgorde van regio's, CTA's en veldachtige labels nodig heeft; gebruik **Design** wanneer u voornamelijk kleur-/typerollen voor dezelfde band nodig heeft. Kies de doeltool waarin u vervolgens plakt.",
        "Genereer, download de optionele schermafbeelding wanneer deze verschijnt, en **bewerk vervolgens de markdown**: verwijder banden die u deze keer niet kloont. Behoud de koppen, knoplabels en geneste items van de gekozen sectie. Voeg een éénregelige scope-header toe: “Implementeer alleen de site-header / sticky nav. Negeer hero en daaronder.”",
        "Als de export dun is omdat de sectie client-rendered is, noteer dan zelf ontbrekende items van de schermafbeelding of een snelle visuele controle – verzin geen prijzen van concurrenten of getuigenissen. Meer over het koppelen van artefacten: [Schermafbeelding naar prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Wat hoort er in een navbar / header copy-UI prompt?",
      "paragraphs": [
        "Vermeld **logo-behandeling** (tekstwoordmerk versus afbeeldingsplaceholder), **primaire navigatielabels in volgorde**, **utility links** (Login, Docs) en **primaire CTA**-tekst. Geef aan of de balk sticky is en of mobiel een hamburgermenu gebruikt.",
        "Niet-doelen zijn belangrijk: “Geen zoekfunctie. Geen locatiewisselaar. Geen mega-menu – alleen platte links.” Anders voegen agents chrome toe waar u nooit om hebt gevraagd.",
        "In Cursor vraagt u om `components/site-header.tsx` (of equivalent) en een kleine mock `navItems` array. In v0/Lovable/Bolt noemt u het scherm “Alleen header” en plakt u het ingekorte LinkToPrompt-blok onder een `## Reference header` kop."
      ],
      "bullets": [
        "Exacte nav-label strings uit de export",
        "Gedrag op desktop versus mobiel in één zin elk",
        "CTA-knoplabel en of het outline of solid is",
        "Stop wanneer labels en volgorde overeenkomen; polijst de spatiëring als tweede"
      ]
    },
    {
      "heading": "Hoe kopieert u een hero, prijstabel of footer met AI?",
      "paragraphs": [
        "**Hero:** Herformuleer **H1, subhead, primaire CTA, secundaire CTA** uit de opgeschoonde export. Beschrijf het visuele ankertype (productfoto, illustratie, abstract paneel) – niet “mooie afbeelding rechts.” Vermeld de inhoudsbreedte en stapeling: “Twee kolommen op `lg`, stapelen op mobiel; CTA-rij onder subhead.”",
        "**Pricing:** Som plannamen, prijsstrings zoals weergegeven (of markeer als placeholders om te herschrijven), feature-rijen en welk plan is gemarkeerd op. Verbied verzonnen kortingen, “meest populair” badges of nep-reviewaantallen, tenzij ze in uw bewerkte prompt verschijnen.",
        "**Footer:** Groepeer linkkolommen per kop, noteer nieuwsbriefveld ja/nee en placeholders voor sociale iconen. Beperk het aantal kolommen zodat agents geen sitemap-diepte verzinnen.",
        "Voor kleur/type op token-niveau, voeg een kort Design-mode fragment toe of zie [Kopieer websitekleuren en lettertypen met AI](/blog/copy-website-design-system-ai). Volledige conversie landingspagina's: [Landing page prompt voor AI-coderingstools](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "Hoe plakt u in Cursor, v0, Lovable of Bolt?",
      "paragraphs": [
        "**Cursor:** Sla de ingekorte sectie op als `docs/reference-header.md` (of hero/pricing/footer), @-vermeld deze en vraag om één bestandsgrens. Itereer met labelchecklists, niet “maak het mooier.” Cursor-specifieke gewoonten: [Hoe een website te klonen met Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Plak een korte stack-regel + de single-section referentie. Vraag om één componentexport. Voer opnieuw uit met een bijgesneden notitie van de schermafbeelding als de spatiëring afwijkt.",
        "**Lovable / Bolt:** Kadreer de sectie als een benoemd schermgebied met alleen mock-data. Schakel auth/billing templates uit als u alleen UI nodig heeft. Builder plakpad voor volledige pagina's: [Website naar Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt).",
        "Voeg, over alle tools heen, stopcondities toe van [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools) zodat de agent niet uitbreidt naar aangrenzende secties."
      ]
    },
    {
      "heading": "Gerelateerde workflows",
      "paragraphs": [
        "De hele scherm nodig in plaats van één band? Zie [Web app clone: kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai) of de invul [web app clone prompt template](/blog/web-app-clone-prompt-template). Geeft u de voorkeur aan shadcn/ui primitives? Zie [URL naar shadcn/ui + Tailwind prompt](/blog/url-to-shadcn-tailwind-prompt). Geeft u de voorkeur aan een product-spec vóór UI? Zie [Website naar PRD](/blog/website-to-prd-prompt).",
        "Vergelijking van alleen afbeeldingen versus HTML-briefings: [Alleen schermafbeelding versus URL-naar-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Agentoverdrachten: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Gratis opnames: [Maak een schermafbeelding van mijn website / volledige pagina-opname](/blog/full-page-website-screenshot-free). Blader door de [Blog](/blog), of open [LinkToPrompt](https://www.linktoprompt.com/en) om nu een sectieprompt te genereren."
      ]
    }
  ],
  "faq": [
    {
      "question": "Hoe kopieer ik een UI-sectie van een website met AI?",
      "answer": "Plak een openbare URL in LinkToPrompt, genereer een AI-ready tekstprompt plus een optionele schermafbeelding van de volledige pagina, verwijder elke sectie die u niet opnieuw opbouwt, en plak de ingekorte brief in Cursor, v0, Lovable of Bolt met een expliciete instructie “implementeer alleen deze band”. Voeg de schermafbeelding toe voor visuele onderbouwing indien beschikbaar."
    },
    {
      "question": "Wat betekent “copy UI” of “copy interface online” hier?",
      "answer": "Het betekent het genereren van een sectie-specifieke AI-prompt van een openbare website-URL – navbar, hero, pricing, footer of iets dergelijks – en vervolgens die band opnieuw opbouwen in uw eigen stack. Het is geen one-click pixel cloner en verleent geen rechten op de merkactiva van een ander bedrijf."
    },
    {
      "question": "Wat is LinkToPrompt?",
      "answer": "LinkToPrompt is een gratis webtool die elke openbare website-URL omzet in een AI-ready tekstprompt (vaak inclusief gestructureerde design-system details) plus een optionele schermafbeelding van de volledige pagina. Geen login is vereist, en het slaat geen URL's, prompts of schermafbeeldingen server-side op."
    },
    {
      "question": "Kan ik een navbar, hero, prijstabel of footer afzonderlijk kopiëren?",
      "answer": "Ja. Behandel elk als een eigen prompt-pass met eigen acceptatiecriteria. Het mengen van meerdere banden in één eerste bericht creëert meestal een volledige pagina-concept en vertraagt de beoordeling."
    },
    {
      "question": "Geeft LinkToPrompt zowel een prompt als een schermafbeelding voor een sectie?",
      "answer": "LinkToPrompt retourneert altijd een AI-ready tekstprompt van openbare HTML voor de pagina die u plakt. Een schermafbeelding van de volledige pagina is optioneel en wordt naast de prompt getoond wanneer de opname slaagt – u snijdt dan één sectie uit dat paar. Als de schermafbeelding mislukt, werkt de tekstprompt nog steeds."
    },
    {
      "question": "Is dit hetzelfde als “copy any UI” voor een hele web-app?",
      "answer": "Nee. Volledige app- of full-screen klonen worden behandeld in de web app clone guide. Dit artikel is voor één component of paginaband tegelijk, zodat u een herbruikbare sectie krijgt in plaats van een volledige lay-out."
    },
    {
      "question": "Wat als de sectie ontbreekt in de HTML-extractie?",
      "answer": "JavaScript-zware secties verschijnen mogelijk niet in de initiële HTML. Geef de voorkeur aan een meer statische openbare URL, of vermeld handmatig de zichtbare labels van de schermafbeelding voordat u de coderingstool een prompt geeft."
    },
    {
      "question": "Is LinkToPrompt gratis voor deze workflow?",
      "answer": "Ja. U kunt een openbare URL plakken in de tool op de homepage zonder account. Er gelden snelheidslimieten per IP; het product slaat uw URL's, prompts of schermafbeeldingen niet server-side op."
    }
  ]
};

export default translation;
