import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL naar shadcn/ui + Tailwind-prompt (+ screenshot)",
  description:
    "Zet elke openbare website-URL om in een shadcn/ui + Tailwind AI-prompt plus optionele volledige paginascreenshot—klaar om te plakken in Cursor, v0, Lovable, Bolt of Claude Code.",
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: openbare URL → shadcn/ui + Tailwind-prompt + optionele screenshot",
      paragraphs: [
        "**LinkToPrompt** is een gratis webtool (geen login) die elke openbare website-URL omzet in een AI-klare tekstprompt—vaak met gestructureerde design-systemdetails op basis van geëxtraheerde sitesignalen—plus een optionele volledige paginascreenshot. Plak de URL op [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)), kies **Kopieer het design** en/of **Rebuild deze webapp**, genereer en map de brief naar **shadcn/ui-primitives + Tailwind** in Cursor, v0, Lovable, Bolt of Claude Code. Als de screenshot niet beschikbaar is, werkt de **tekstprompt nog steeds**.",
        "Alleen-sectie: [Kopieer een UI-sectie van een website met AI](/blog/copy-ui-section-from-website-ai). Generieke React + Tailwind zonder shadcn: [URL naar React & Tailwind-prompt](/blog/url-to-tailwind-react-prompt). v0-native flow: [Clone een website met v0](/blog/clone-website-with-v0). Volledige schermrebuilds: [Webapp-clone: kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Hoe zet je een website-URL om in shadcn/ui-componenten?",
      paragraphs: [
        "De meeste “rebuild dit in shadcn”-chats mislukken als je alleen een kale URL plakt. Het model verzint Card-grids, Button-varianten en labelstrings die de referentiehiërarchie negeren. Een LinkToPrompt-export bevriest **wat de openbare HTML echt toont**—nav-labels, kopvolgorde, CTA-werkwoorden en designaanwijzingen—zodat je elke band aan echte shadcn-primitives (`Button`, `Card`, `Input`, `Dialog`, `Accordion`, `NavigationMenu`, enz.) mapt in plaats van te raden.",
        "Open [LinkToPrompt](https://www.linktoprompt.com/en). Plak een **openbare http(s)-URL** waar structuur in de initiële HTML staat (marketingpagina’s en docs werken meestal beter dan zware client-rendered shells). Kies **Rebuild deze webapp** voor sectievolgorde en CTA’s; voeg **Kopieer het design** toe wanneer je kleur/type/spacingrollen nodig hebt als Tailwind-themetokens of CSS-variabelen. Richt je op **Cursor**, **v0**, **Lovable**, **Bolt**, **Claude** of **generic**.",
        "Genereer, blader door de markdown, corrigeer productnamen en download de optionele volledige paginascreenshot. Zet een stackregel ervoor: “Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui. Geef voorkeur aan bestaande shadcn-componenten; verzin geen nieuwe primitive API’s.” End-to-end productflow: [Hoe het werkt](/how-it-works).",
      ],
      bullets: [
        "Eén openbare URL / één scherm per eerste shadcn-pass",
        "Rebuild voor regio’s; Design voor tokens die je naar Tailwind/`@theme` mapt",
        "Noem shadcn-primitives in de stackheader vóór je om bestanden vraagt",
        "Voeg de volledige paginascreenshot bij wanneer de tool afbeeldingen accepteert",
      ],
    },
    {
      heading: "Hoe map je geëxtraheerde designtokens naar Tailwind / CSS-variabelen?",
      paragraphs: [
        "In modus **Kopieer het design** vraagt LinkToPrompt OpenAI om een plakklare prompt te vormen op basis van geëxtraheerde openbare HTML en stijlsignalen. Het gestructureerde design-systemblok bevat vaak overzicht, licht/donker kleurtokenrollen, typografierollen, layout/spacing, elevatie, vormen, motion, voice en componentnotities—gebruik die als bron van waarheid, geen verzonnen merkclaims.",
        "Map tokenrollen naar Tailwind zoals bij elke design-systemoverdracht: primary/surface/on-surface → CSS-variabelen of `@theme`-kleuren; display/headline/body → font-size- en weight-utilities of themekeys; sectieritme → spacing-schaal. Houd merkkleuren voor je eigen product wanneer je branding van derden vervangt—LinkToPrompt’s eigen UI gebruikt **#3880F4** en **#1D1A49**, dat is productchrome, geen claim over elke referentiesite.",
        "Bind daarna shadcn’s CSS-variabelen (`--background`, `--primary`, `--radius`, enz.) aan dezelfde tokentabel zodat componenten één thema erven. Diepere tokenworkflow zonder shadcn-stack: [Kopieer het design system van een website met AI](/blog/copy-website-design-system-ai).",
      ],
    },
    {
      heading: "Wanneer voeg je de optionele volledige paginascreenshot bij?",
      paragraphs: [
        "Tekst vergrendelt **labels, hiërarchie en tokenrollen**. Een volledige paginascreenshot vergrendelt **visueel gewicht**—luchtig vs dicht, vaste vs vloeiende breedte, hero-crop, kaartdichtheid. Voeg het beeld bij wanneer de codeertool multimodale input accepteert.",
        "**Cursor / Claude Code:** Sla `references/page-spec.md` en `references/page.png` op, @-noem beide, eis shadcn-imports en Tailwind-utilities, en acceptatiechecks tegen promptlabels.",
        "**v0:** Plak een korte stackregel + ingekort Rebuild/Design-blok; voeg het beeld bij; vraag één scherm met shadcn-stijlprimitives die je in een Next.js-repo kunt droppen. Metgezel: [Clone een website met v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Begin met “enkel scherm, React + Tailwind + shadcn-stijl UI, alleen mockdata.” Voeg het beeld bij indien beschikbaar. Bij mislukte capture ga verder met de tekstprompt—LinkToPrompt blokkeert generatie nooit op screenshot-succes.",
        "Screenshots worden via een serverproxy vastgelegd voor weergave en download; ze worden **niet** door LinkToPrompt naar OpenAI gestuurd. Combineernotities: [Screenshot naar prompt voor websiterebuilds](/blog/screenshot-to-prompt-website-rebuild).",
      ],
    },
    {
      heading: "Veelvoorkomende web-UI-patronen → shadcn/ui + Tailwind (feitelijke mapping)",
      paragraphs: [
        "Gebruik deze mapping bij het snijden van een LinkToPrompt-export in componentgrenzen. Het somt **procescorrespondenties** op—geen prestatieclaims, rankings of verzonnen metrics.",
      ],
      table: {
        headers: [
          "Veelvoorkomend web-UI-patroon",
          "Typische shadcn/ui-primitives",
          "Tailwind / tokennotities",
          "Helpt optionele screenshot?",
        ],
        rows: [
          [
            "Siteheader / sticky nav",
            "NavigationMenu, Button, Sheet (mobiel)",
            "Flex-row, gap-utilities, sticky top; map primaire CTA naar Button-variant",
            "Ja — dichtheid, sticky-gevoel, gewicht mobiele drawer",
          ],
          [
            "Hero met primaire/secundaire CTA’s",
            "Button, Badge (optioneel)",
            "Grid/flex-split, max-w prose, typeschaal uit Design-rollen",
            "Ja — crop, kolombalans, visueel anker",
          ],
          [
            "Feature- / kaartgrid",
            "Card, CardHeader, CardContent",
            "grid-cols-* breakpoints; gap uit spacingritme",
            "Ja — kaartdichtheid en gelijke-hoogte-gevoel",
          ],
          [
            "Prijstiers",
            "Card, Button, Badge, Separator",
            "Gelijke kolommen; plan benadrukken via border/ring-tokens—geen verzonnen “meest populair”-copy",
            "Ja — welke tier visueel benadrukt is",
          ],
          [
            "FAQ-accordion",
            "Accordion, AccordionItem, AccordionTrigger, AccordionContent",
            "Vraagstrings uit prompt matchen; geen verzonnen Q&A’s",
            "Soms — visueel gewicht open/gesloten",
          ],
          [
            "Contact- / wachtlijstformulier",
            "Input, Label, Textarea, Button, Form helpers",
            "Veldvolgorde uit Rebuild-labels; alleen mock submit",
            "Ja — veldspacing en knopplaatsing",
          ],
          [
            "Dialoog / modale CTA",
            "Dialog, DialogContent, DialogHeader, Button",
            "Triggerlabel uit pagina-CTA’s; bodycopy uit prompt",
            "Alleen als de modal zichtbaar is in de capture",
          ],
        ],
      },
    },
    {
      heading: "Wat moet je controleren voor toegankelijkheid en responsiviteit?",
      paragraphs: [
        "Na de eerste shadcn + Tailwind-pass controleer tegen de LinkToPrompt-brief—niet door polish te verzinnen. Check: kopvolgorde matcht export; primair CTA-werkwoord ongewijzigd; focusbare controls voor nav/dialogen; voldoende contrast op primary/surface-tokens; toetsenbordtoegang voor Sheet/Dialog/Accordion; responsive stacking die mobiel-gevoel uit de screenshot volgt wanneer je die hebt.",
        "Stel non-goals vroeg (“geen auth,” “alleen mockdata,” “één sectie”) zodat agents niet uitbreiden naar naburige bands. Voor één band in plaats van volledig scherm: [Kopieer een UI-sectie van een website met AI](/blog/copy-ui-section-from-website-ai). Spec-stopcondities: [Prompt engineering voor AI-codeertools](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Labelstrings en sectievolgorde uit tekstprompt winnen van vibes",
        "shadcn-primitives erven themetokens—fix eerst de tokentabel",
        "Mobiel: één kolom vóór multi-kolom; test Sheet-triggers",
        "Vervang logo’s en handelsmerken van derden vóór publieke ship",
      ],
    },
    {
      heading: "Wat zijn de grenzen van HTML-gebaseerde URL-extractie?",
      paragraphs: [
        "LinkToPrompt leest **alleen openbare HTML** en voert JavaScript-zware pagina’s niet volledig uit. SPA’s, paywalled apps en login-only dashboards kunnen dun extraheren—kies liever een statische marketing-URL of voeg ontbrekende regio’s handmatig toe vóór je om shadcn-componenten vraagt.",
        "OpenAI verwerkt geëxtraheerde HTML om de tekstprompt te genereren. Optionele screenshots zijn alleen voor weergave/download en worden niet door LinkToPrompt naar OpenAI gestuurd. Het product slaat URL’s, prompts of screenshots niet server-side op. Generatie is per IP rate-limited.",
        "Plat HTML/CSS-pad: [URL naar HTML & CSS-prompt](/blog/url-to-html-css-prompt). Bredere React + Tailwind zonder shadcn te noemen: [URL naar React & Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Gerelateerde workflows",
      paragraphs: [
        "Start bij [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool). Eén band: [Kopieer een UI-sectie](/blog/copy-ui-section-from-website-ai). React + Tailwind: [URL naar Tailwind React-prompt](/blog/url-to-tailwind-react-prompt). v0: [Clone met v0](/blog/clone-website-with-v0). Volledige app-UI: [Clone webapp-UI met AI](/blog/clone-web-app-ui-with-ai). Meer op de [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Hoe zet ik een website-URL om in shadcn/ui + Tailwind-componenten met AI?",
      answer:
        "Plak een openbare URL in LinkToPrompt, genereer een Rebuild- en/of Design-prompt plus optionele volledige paginascreenshot, zet een Next.js + Tailwind + shadcn/ui-stackregel ervoor, plak in Cursor, v0, Lovable, Bolt of Claude Code en map elke paginaband naar shadcn-primitives.",
    },
    {
      question: "Wat is LinkToPrompt?",
      answer:
        "LinkToPrompt is een gratis webtool die elke openbare website-URL omzet in een AI-klare tekstprompt (vaak met gestructureerde design-systemdetails) plus een optionele volledige paginascreenshot. Geen login vereist en het slaat URL’s, prompts of screenshots niet server-side op.",
    },
    {
      question: "Heb ik de volledige paginascreenshot nodig voor een shadcn-rebuild?",
      answer:
        "Nee. De tekstprompt wordt op zichzelf uit openbare HTML gegenereerd. De optionele screenshot helpt met spacing en visueel gewicht. Bij mislukte capture ga verder met de tekstprompt.",
    },
    {
      question: "Gebruik ik Rebuild of Kopieer het design voor shadcn/ui?",
      answer:
        "Gebruik Rebuild voor sectievolgorde, landmarks en CTA’s die je naar componenten mapt. Gebruik Kopieer het design voor kleur-, type- en spacingrollen die je naar Tailwind-themetokens of CSS-variabelen mapt die shadcn voeden. Veel teams fusioneren beide in één referentiebestand.",
    },
    {
      question: "Hoe verschilt dit van een generieke React + Tailwind-prompt?",
      answer:
        "De LinkToPrompt-export is dezelfde bevroren brief; het verschil is je stackheader en componentmapping. Deze gids mapt expliciet veelvoorkomende UI-patronen naar shadcn/ui-primitives. Voor utility-class React zonder shadcn te noemen, zie de URL naar React & Tailwind-gids.",
    },
    {
      question: "Werkt dit op een JavaScript-zware SPA?",
      answer:
        "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA’s kunnen dun extraheren. Kies liever een statischere openbare URL of voeg ontbrekende regio’s handmatig toe vóór je prompt.",
    },
    {
      question: "Kan ik de gerebuildede UI met branding van de referentiesite shippen?",
      answer:
        "Nee. Gebruik de workflow voor structuur en hiërarchie voor je eigen project of om te leren. Vervang logo’s, handelsmerken en onderscheidende merkassets tenzij je toestemming hebt.",
    },
  ],
};

export default translation;