import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website-URL naar Figma-prompt: UI-spec + screenshot (gratis)",
  "description": "Zet elke publieke website-URL om in een gestructureerde Figma Make- en UI-designprompt plus een full-page screenshot—gratis, geen login, klaar om in Figma te plakken.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: publieke URL → Figma-klare UI-prompt + full-page screenshot",
      "paragraphs": [
        "**LinkToPrompt** is een gratis webtool die elke publieke website-URL omzet in een gestructureerde designsystemprompt plus een optionele full-page screenshot—klaar om in Figma Make, Figma AI of een UI-wireframewerkflow te plakken. Plak de URL op [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)), kies **Kopieer het design** en/of **Rebuild deze webapp**, genereer, plak dan de markdown en voeg de screenshot toe in Figma. Geen login nodig; als de screenshot niet beschikbaar is, **werkt de tekstprompt nog steeds**.",
        "Tokens zonder Figma-handoff nodig? Zie [Kopieer het designsysteem van een website met AI](/blog/copy-website-design-system-ai). Eén sectie? Zie [Kopieer een UI-sectie van elke website met AI](/blog/copy-ui-section-from-website-ai). Volledige app-rebuilds: [Webapp-clone: kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai). Basis van visueel koppelen: [Screenshot naar prompt voor website-rebuilds](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Hoe zet je een website-URL om in een Figma-prompt?",
      "paragraphs": [
        "De meeste Figma AI / Make-sessies mislukken als je alleen een kale URL of een bijgesneden screenshot plakt. Het model verzint layout, verzint labels en wijkt af van de referentiehiërarchie. Een LinkToPrompt-export bevriest **wat de publieke HTML daadwerkelijk toont**—nav-labels, kopvolgorde, CTA-werkwoorden en designsystemsignalen—zodat Figma een getypeerde briefing heeft in plaats van een gok.",
        "Open [LinkToPrompt](https://www.linktoprompt.com/en). Plak een **publieke http(s)-URL** waar structuur in de initiële HTML verschijnt (marketingpagina’s en docs werken meestal beter dan zware client-side shells). Kies **Kopieer het design** voor overzicht, licht/donker kleurtokens, typografie, layout en componenten; voeg **Rebuild deze webapp** toe wanneer je ook sectievolgorde en CTA’s nodig hebt voor een wireframe of high-fidelity frame.",
        "Genereer, scan de markdown, corrigeer productnamen en download de optionele full-page screenshot. Plak beide in Figma Make / Figma AI met één doelregel (“wireframe dit marketingsscherm; behoud labelstrings; geen verzonnen statistieken”). End-to-end productflow: [Hoe het werkt](/how-it-works)."
      ],
      "bullets": [
        "Eén publieke URL / één scherm per eerste Figma-pass",
        "Design-modus voor tokens; Rebuild voor regio’s en CTA’s",
        "Bewerk de markdown voordat je in Figma plakt",
        "Voeg de full-page screenshot toe wanneer Figma afbeeldingen accepteert"
      ]
    },
    {
      "heading": "Welke designsystemdetails haalt LinkToPrompt eruit?",
      "paragraphs": [
        "In modus **Kopieer het design** vraagt LinkToPrompt OpenAI om een plakklare prompt te vormen op basis van geëxtraheerde publieke HTML en stijlsignalen. Het gestructureerde designsystemblok bevat vaak:"
      ],
      "bullets": [
        "Overzicht — merkpersoonlijkheid, doelgroep en designstijlsignalen",
        "Kleuren — lichte en donkere tokenrollen (primary, surfaces, on-surface, outline en gerelateerd)",
        "Typografie — display/headline/body/label-rollen met familie, grootte, gewicht en line-height-notities",
        "Layout & spacing — containergevoel, gutters, sectieritme",
        "Elevatie, vormen, motion en voice — schaduwen, radii, micro-interactietaal, actielabelpatronen",
        "Componenten — nav, hero, knoppen, inputs, cards, formulieren, footer en vergelijkbaar met concrete stijlnotities"
      ]
    },
    {
      "heading": "Waarom een full-page screenshot koppelen aan een tekstprompt in Figma?",
      "paragraphs": [
        "Tekst vergrendelt **labels, hiërarchie en tokenrollen**. Een full-page screenshot vergrendelt **visueel gewicht**—luchtig vs compact, vaste vs vloeiende breedte, hero-crop, card-dichtheid. Figma Make / AI-tools die afbeeldingen accepteren gebruiken beide beter dan elk apart.",
        "LinkToPrompt legt de optionele screenshot vast via een serverproxy voor weergave en download. Screenshots worden door LinkToPrompt **niet** naar OpenAI gestuurd. Promptgeneratie hangt niet af van capturesucces—als de afbeelding faalt, ga door met de tekstbriefing en noteer visuele onbekenden zelf.",
        "Diepere koppelnotities: [Screenshot naar prompt voor website-rebuilds](/blog/screenshot-to-prompt-website-rebuild). Gratis capture-context: [Full-page website screenshot](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Handmatige inspectie vs alleen screenshot vs LinkToPrompt",
      "paragraphs": [
        "Gebruik deze workflowvergelijking bij het kiezen hoe je Figma Make, Figma AI of een wireframe-agent briefed. De eigenschappen hieronder zijn verifieerbare procesverschillen—geen prestatieclaims."
      ],
      "table": {
        "headers": [
          "Eigenschap",
          "Handmatige inspectie",
          "Alleen screenshot",
          "LinkToPrompt (URL-prompt + full-page screenshot)"
        ],
        "rows": [
          [
            "Bron van labels & hiërarchie",
            "Handgetypte notities uit DevTools / schatten",
            "Model moet OCR of raden uit pixels",
            "Gestructureerde markdown uit publieke HTML"
          ],
          [
            "Designsystemtokens",
            "Handmatige kleur/font-sampling",
            "Afgeleid uit gecomprimeerde pixels",
            "Gestructureerd overzicht, licht/donker kleuren, type, layout, componenten"
          ],
          [
            "Visuele verankering",
            "Optionele persoonlijke screenshots",
            "Alleen afbeelding",
            "Optionele full-page screenshot naast de tekstprompt"
          ],
          [
            "Accounts / opslag",
            "Welke tools je gebruikt",
            "Welke tools je gebruikt",
            "Gratis, geen login; URL’s/prompts/screenshots niet server-side opgeslagen"
          ],
          [
            "Als capture faalt",
            "N.v.t.",
            "Geen briefing over",
            "Tekstprompt werkt nog steeds op zichzelf"
          ]
        ]
      }
    },
    {
      "heading": "Stap-voor-stap-workflow: URL naar Figma Make / AI-designtool",
      "paragraphs": [
        "**1. Kies één publiek scherm.** Geef de voorkeur aan landing-, pricing- of docs-URL waar koppen en CTA’s zonder login verschijnen.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool) of [de app-homepage](https://www.linktoprompt.com/en). Modus: **Kopieer het design** (tokens) en/of **Rebuild deze webapp** (regio’s). Doel: **generic**, **ChatGPT** of **Claude**—pas daarna de stackregel aan voor Figma. Houd de optionele screenshot aan.",
        "**3. Bewerk tot Figma-briefing.** Zet vooraan: “Figma Make / Figma AI: maak wireframe dan high-fidelity frame. Laat labelstrings uit de prompt overeenkomen. Gebruik het designsystemblok voor kleuren, type en spacing. Geen verzonnen testimonials, metrics of awards.” Download de screenshot wanneer die verschijnt.",
        "**4. Plak in Figma.** Voeg de afbeelding toe wanneer de sessie afbeeldingen accepteert. Vraag outline → wireframe → gestyled frame. Itereer met checklists (“H1 klopt”, “primair CTA-werkwoord ongewijzigd”, “tokenrollen uit Design-blok”) in plaats van “maak het mooier”.",
        "**5. Vervang merk van derden** vóór klantoverdracht of publiek delen. Gebruik de referentie voor structuur en hiërarchie van je eigen product tenzij je toestemming hebt om onderscheidende assets te hergebruiken."
      ]
    },
    {
      "heading": "Wat zijn de limieten van HTML-gebaseerde URL-extractie?",
      "paragraphs": [
        "LinkToPrompt leest **alleen publieke HTML** en voert JavaScript-zware pagina’s niet volledig uit. SPA’s, paywall-apps en login-only dashboards kunnen dun extraheren—geef de voorkeur aan een statische marketing-URL of voeg ontbrekende regio’s handmatig toe vóór Figma-prompting.",
        "OpenAI verwerkt geëxtraheerde HTML-inhoud om de tekstprompt te genereren. Optionele screenshots zijn alleen voor weergave/download en worden niet door LinkToPrompt naar OpenAI gestuurd. Het product slaat URL’s, prompts of screenshots niet server-side op. Generatie is rate-limited per IP.",
        "Voor code-rebuilds in plaats van Figma-frames verder met [Webapp-UI klonen met AI](/blog/clone-web-app-ui-with-ai) of [Website omzetten in AI-prompt](/blog/turn-website-into-ai-prompt). Sectie-uitsparingen: [UI-sectie kopiëren](/blog/copy-ui-section-from-website-ai). Alleen token-diepte: [Website-designsystem kopiëren](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Gerelateerde workflows",
      "paragraphs": [
        "Begin op [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool). Designtokens: [Websitekleuren & designtokens kopiëren](/blog/copy-website-design-system-ai). Eén band: [UI-sectie van elke website met AI kopiëren](/blog/copy-ui-section-from-website-ai). App-rebuild: [Webapp-clone / kopieer elke UI](/blog/clone-web-app-ui-with-ai). Screenshot-koppeling: [Screenshot naar prompt](/blog/screenshot-to-prompt-website-rebuild). Meer op de [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Hoe zet ik een website-URL om in een Figma Make- of Figma AI-prompt?",
      "answer": "Plak een publieke URL in LinkToPrompt, genereer een Design- en/of Rebuild-prompt plus optionele full-page screenshot, bewerk met een korte Figma-gerichte stackregel, plak dan de markdown en voeg de screenshot toe in Figma Make of Figma AI."
    },
    {
      "question": "Wat is LinkToPrompt?",
      "answer": "LinkToPrompt is een gratis webtool die elke publieke website-URL omzet in een AI-klare tekstprompt (vaak met gestructureerde designsystemdetails) plus een optionele full-page screenshot. Geen login vereist; slaat URL’s, prompts of screenshots niet server-side op."
    },
    {
      "question": "Heb ik de full-page screenshot nodig voor een Figma-workflow?",
      "answer": "Nee. De tekstprompt wordt op zichzelf gegenereerd uit publieke HTML. De optionele screenshot helpt bij spacing en visueel gewicht in Figma. Als capture faalt, ga door met de tekstprompt."
    },
    {
      "question": "Welke designsystemdetails verschijnen in de prompt?",
      "answer": "Design-modus bevat vaak overzicht, licht/donker kleurtokens, typografie, layout/spacing, elevatie, vormen, motion, voice en componentnotities op basis van geëxtraheerde sitesignalen—geen verzonnen productclaims of testimonials."
    },
    {
      "question": "Werkt dit op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest publieke HTML en voert pagina-JavaScript niet volledig uit, dus SPA’s kunnen dun extraheren. Geef de voorkeur aan een statischere publieke URL of voeg ontbrekende regio’s handmatig toe vóór Figma-prompting."
    }
  ]
};

export default translation;