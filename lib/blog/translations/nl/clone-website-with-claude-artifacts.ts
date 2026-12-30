import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website-klonprompt voor Claude Artifacts (+ screenshot)",
  "description": "Website-klonprompt / prompt om een website te klonen voor Claude Artifacts: plak een openbare URL in LinkToPrompt voor AI-tekst plus optionele full-page screenshot.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: wat is een website-klonprompt voor Claude Artifacts?",
      "paragraphs": [
        "**TL;DR —** Een **website-klonprompt** (of **prompt om een website te klonen**) is een gestructureerde briefing die de sectievolgorde, CTA's en designsignalen van een openbare pagina vastlegt zodat een AI-tool **één scherm** voor jouw product kan herbouwen. Voor **Claude Artifacts** plak je een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)), genereer je een AI-klare tekstprompt plus een **optionele full-page screenshot**, bewerk je stack/non-goals en plak je in een Claude-chat die een Artifact kan openen. Gratis, geen login. Als de capture faalt, **werkt de tekstprompt nog steeds**.",
        "Deze gids is de **URL → Claude Artifacts**-overdracht. Repo-agents die bestanden ter plaatse bewerken zijn anders: [Claude Code](/blog/clone-website-with-claude-code), [Cursor](/blog/clone-website-with-cursor). Herbruikbaar invulskelet (niet Artifacts-specifiek): [Web-app-klonpromptsjabloon](/blog/web-app-clone-prompt-template). Builder-plakken voor v0/Lovable/Bolt: [Website naar Lovable, Bolt of v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Waarom wint een bevroren klonprompt van «klon deze website» in Claude?",
      "paragraphs": [
        "Een kale vraag «klon deze website» plus een URL laat Claude vaak labels raden, kaarten verzinnen of wachten op browsen dat misschien niet het verwachte HTML teruggeeft. Een **klonprompt** van LinkToPrompt legt vast wat de **openbare HTML** echt toont—nav-labels, kopvolgorde, knopwerkwoorden—zodat het Artifact structuur kan volgen in plaats van een generieke landing.",
        "LinkToPrompt haalt openbare HTML op (met SSRF-checks), vormt met OpenAI een AI-klare briefing en kan optioneel een full-page screenshot naast de tekst tonen. De screenshot is **voor jou**, om in Claude te plakken wanneer de chat afbeeldingen accepteert; LinkToPrompt stuurt **geen** screenshots naar OpenAI. Promptgeneratie wacht niet op capture-succes.",
        "Eerlijke grenzen: JavaScript-zware SPA's kunnen dun worden geëxtraheerd; alleen-login- en localhost-URL's vallen buiten scope; URL's, prompts en screenshots worden niet server-side opgeslagen. Productflow: [Hoe het werkt](/how-it-works)."
      ],
      "bullets": [
        "Bewerkte markdown = bron van waarheid voor labels en sectievolgorde",
        "Optionele full-page screenshot = spacing en visueel gewicht",
        "Één openbaar scherm per eerste Artifact-pass",
        "Tekstprompt werkt nog als de screenshot faalt"
      ]
    },
    {
      "heading": "Hoe genereer je een prompt om een website te klonen in LinkToPrompt?",
      "paragraphs": [
        "1. Open [LinkToPrompt](https://www.linktoprompt.com/en#tool)—geen account.",
        "2. Plak één **openbare** http(s)-URL waar structuur in de initiële HTML verschijnt (marketing- en docpagina's werken meestal beter dan zware clientshells).",
        "3. Kies **Rebuild this web app** voor regio's en CTA's; voeg **Copy the design** toe wanneer je kleur/type/spacing-rollen nodig hebt. Doel **Claude** of **generic**.",
        "4. Houd de optionele screenshot aan als je een afbeelding in Claude wilt plakken.",
        "5. Genereer en bewerk: productnaam, primaire CTA-werkwoorden, stack («single-file React + Tailwind voor een Artifact» of jouw voorkeurs-Artifact-stack) en non-goals («geen auth, alleen mockdata, geen verzonnen stats of testimonials»).",
        "6. Kopieer de opgeschoonde markdown. Download de screenshot wanneer die verschijnt."
      ]
    },
    {
      "heading": "Hoe plak je de klonprompt in Claude Artifacts?",
      "paragraphs": [
        "Start een Claude-chat die een **Artifact** (interactief voorbeeldpaneel) kan maken. Zet **instructies eerst**, dan de LinkToPrompt-markdown onder een duidelijke kop zoals `## Reference spec`. Vraag Claude om één Artifact voor **één scherm** te openen—geen multi-route-app in de eerste pass.",
        "Wanneer de chat afbeeldingen accepteert, plak de full-page screenshot in de **zelfde beurt** als de eerste build-vraag. Zeg tegen Claude: markdown wint voor strings en sectievolgorde; de afbeelding wint voor spacing en visueel gewicht. Ontbreekt de afbeelding, ga door met tekst en noteer visuele onbekenden zelf.",
        "Follow-ups moeten chirurgisch zijn—«match de H1-string in de spec», «trek de hero-gap aan naar de screenshot»—niet «doe de hele pagina opnieuw». Wanneer je Artifacts ontgroeit en een repo nodig hebt, verplaats dezelfde briefing naar [Cursor](/blog/clone-website-with-cursor) of [Claude Code](/blog/clone-website-with-claude-code)."
      ],
      "bullets": [
        "Instructies + non-goals boven de geplakte export",
        "Eén Artifact = één scherm (of één hoofdband)",
        "Screenshot plakken wanneer beschikbaar; niet blokkeren erop",
        "Acceptatiechecks gekoppeld aan labels in de prompt"
      ]
    },
    {
      "heading": "Wat hoort in elke website-klonprompt (kopieklare checklist)?",
      "paragraphs": [
        "**Doel** — Één zin: welk scherm je herbouwt en waarom (voorbeeld: herbouw de openbare pricingpagina als statische Artifact-demo met mockdata voor mijn product).",
        "**Pagina's / secties (in volgorde)** — Genummerde lijst uit de opgeschoonde LinkToPrompt-export: header/nav-labels; hero (headline, subcopy, CTA's); elke contentband; relevante footerkolommen.",
        "**Layout & stack** — Doel-viewport, contentbreedte en de Artifact-vriendelijke stack die je wilt (bijvoorbeeld één React-component met Tailwind-classes). Noem non-goals ernaast.",
        "**Designtokens** — Primair/accent-hex-rollen, typorollen, radiusnotities uit Design-modus of jouw merk—geen verzonnen paarse defaults.",
        "**Beperkingen** — Match sectievolgorde en CTA-labels uit deze briefing; geen verzonnen prijzen, testimonials, ratings of metrics; alleen eigen branding; eindig met drie tot vijf acceptatiecheckboxen.",
        "Langere invulskelet met interactiekoppen nodig? Gebruik [Web-app-klonpromptsjabloon](/blog/web-app-clone-prompt-template). Stopcondities: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Hoe verhouden Claude Artifacts zich tot v0, Lovable, Bolt en Cursor?",
      "paragraphs": [
        "De LinkToPrompt-**website-klonprompt** is gedeeld. Wat verandert is **waar je plakt en wat je daarna vraagt**. De tabel somt alleen procesfeiten op—geen rankings of verzonnen succespercentages."
      ],
      "table": {
        "headers": [
          "Tool",
          "Wat eerst plakken",
          "Screenshotgewoonte",
          "Eerste vervolgvraag"
        ],
        "rows": [
          [
            "Claude Artifacts",
            "Stack + non-goals + ingekort Rebuild-blok; vraag één Artifact",
            "Plakken wanneer de chat afbeeldingen ondersteunt",
            "Één scherm; labels polijsten voor scope-uitbreiding"
          ],
          [
            "v0",
            "Korte stackregel + ingekorte banden (hero → proof → CTA)",
            "Plakken wanneer beschikbaar",
            "Één landingscherm; daarna exporteren naar je app"
          ],
          [
            "Lovable / Bolt",
            "Producttaal + sectiekaart; ongebruikte auth/db-sjablonen uitzetten",
            "Plakken wanneer beschikbaar; alleen tekst is prima",
            "Enkele marketingpagina; alleen mockdata"
          ],
          [
            "Cursor",
            "Sla `references/page-spec.md` (+ PNG) op en @-noem beide",
            "Normatief voor spacing; markdown voor strings",
            "Map banden naar bestanden; plan dan implementeer"
          ]
        ]
      }
    },
    {
      "heading": "Welke gerelateerde gidsen lees je hierna?",
      "paragraphs": [
        "Claude in terminal/repo: [Website klonen met Claude Code](/blog/clone-website-with-claude-code). Chatanalyse zonder Artifact: [Website naar prompt voor ChatGPT & Claude](/blog/website-to-prompt-chatgpt-claude). Multi-tool UI-klon: [Web-app-klon: kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai). Alleen één band: [Kopieer elke UI](/blog/copy-ui-section-from-website-ai).",
        "Begin op [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool). Meer op de [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat is een website-klonprompt (of prompt om een website te klonen)?",
      "answer": "Het is een gestructureerde briefing—meestal gestart vanaf een openbare URL via LinkToPrompt—die sectievolgorde, CTA's en designsignalen vastlegt zodat een AI-tool één scherm voor jouw product herbouwt. Voor Claude Artifacts plak je die briefing in een Claude-chat en vraag je om één Artifact-voorbeeld."
    },
    {
      "question": "Hoe maak ik een klonprompt voor Claude Artifacts?",
      "answer": "Plak een openbare URL in LinkToPrompt, genereer een Rebuild- (en optioneel Design-)prompt plus optionele full-page screenshot, bewerk stack en non-goals, plak dan in een Claude-chat die een Artifact kan openen. Plak de screenshot wanneer de chat afbeeldingen accepteert. Faalt de screenshot, ga door met de tekstprompt."
    },
    {
      "question": "Is dit hetzelfde als Claude Code of het web-app-klonsjabloon?",
      "answer": "Nee. Deze gids is het URL → Claude Artifacts plakpad. Claude Code bewerkt bestanden in een repo. Het web-app-klonpromptsjabloon is een herbruikbaar invulskelet voor meerdere tools, inclusief Artifacts."
    },
    {
      "question": "Geeft LinkToPrompt zowel een klonprompt als een screenshot?",
      "answer": "Ja. Elke run levert een AI-klare tekstprompt uit openbare HTML. Een full-page screenshot is optioneel en verschijnt naast de prompt wanneer capture slaagt. Faalt de screenshot, de tekstklonprompt werkt nog steeds."
    },
    {
      "question": "Kan ik dezelfde website-klonprompt gebruiken in v0, Lovable, Bolt en Cursor?",
      "answer": "Ja. Start van dezelfde LinkToPrompt-export en pas het plakken aan: één Artifact voor Claude, ingekorte blokken voor v0/Lovable/Bolt, of in-repo markdown @-mentions voor Cursor. Houd dezelfde non-goals over alle tools."
    },
    {
      "question": "Werkt dit op een JavaScript-zware website?",
      "answer": "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun worden geëxtraheerd. Kies een statischere openbare URL of plak ontbrekende labels handmatig voordat je Claude Artifacts prompt."
    },
    {
      "question": "Is het oké om iemand anders branding van de klonprompt te shippen?",
      "answer": "Nee. Gebruik de workflow om layout en structuur voor je eigen project of om te leren te herbouwen. Vervang logo's, handelsmerken en onderscheidende merkassets tenzij je toestemming hebt."
    }
  ]
};

export default translation;