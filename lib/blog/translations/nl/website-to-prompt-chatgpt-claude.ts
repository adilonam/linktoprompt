import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website naar Prompt Generator (ChatGPT & Claude)",
  "description": "Website naar prompt / link naar prompt generator: verander een openbare URL in een kant-en-klare ChatGPT of Claude brief plus optionele screenshot van de volledige pagina. Gratis.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR: wat is een website naar prompt / link naar prompt generator?",
      "paragraphs": [
        "**TL;DR —** Een **website naar prompt** (of **link naar prompt generator**) verandert een openbare pagina-URL in kant-en-klare markdown voor ChatGPT of Claude—plus een optionele screenshot van de volledige pagina. Gebruik [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool) in de **Context**-modus (of Rebuild/Design wanneer je gaat coderen). Gratis, geen login. Als de screenshot niet beschikbaar is, werkt de **tekstprompt nog steeds**. Mergoverzicht: [Wat is LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Een kale URL is slechts een string; de meeste chats zullen de pagina niet betrouwbaar voor je ophalen. Een opgeschoonde Context-export is gemakkelijker te gronden: instrueer het model om sectiekoppen te citeren en aan te geven wanneer informatie ontbreekt.",
        "Codeoverdrachten na chatanalyse: [Verander een website in een AI-prompt](/blog/turn-website-into-ai-prompt), [Web-app kloonprompt](/blog/clone-web-app-ui-with-ai), [Landingspagina prompt van een URL](/blog/landing-page-prompt-from-url), [Gratis website thumbnail & homepage screenshot](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Hoe verschillen ChatGPT en Claude wanneer je een website-naar-prompt export plakt?",
      "paragraphs": [
        "Beide tools gebruiken dezelfde LinkToPrompt-export. De onderstaande verschillen zijn **proceskenmerken**—hoe je tekst plakt en of je de optionele screenshot bijvoegt—geen kwaliteitsranglijsten of verzonnen benchmarks."
      ],
      "table": {
        "headers": [
          "Kenmerk",
          "ChatGPT",
          "Claude"
        ],
        "rows": [
          [
            "Tekstprompt plakken",
            "Instructies eerst, dan PAGE CONTEXT markdown",
            "Kort taakblok + optionele XML-stijl <page_context> tags"
          ],
          [
            "Optionele screenshot uploaden",
            "Bijvoegen wanneer de chat afbeeldingen ondersteunt; tekst werkt nog steeds alleen",
            "Bijvoegen wanneer de chat afbeeldingen ondersteunt; tekst werkt nog steeds alleen"
          ],
          [
            "Beste eerste LinkToPrompt-modus",
            "Context voor analyse; Rebuild/Design vóór het coderen",
            "Context voor analyse; Rebuild/Design vóór het coderen"
          ],
          [
            "Grondingsgewoonte",
            "“Citeer sectiekoppen; zeg wanneer informatie ontbreekt”",
            "Zelfde grondingsregel; scheidingstekens helpen bij vergelijkingen van meerdere secties"
          ]
        ]
      }
    },
    {
      "heading": "Wat zijn de eerlijke grenzen van HTML-extractie?",
      "paragraphs": [
        "LinkToPrompt leest openbaar toegankelijke HTML. Het logt je niet in op sites, voert geen volledige client-side rendering uit en bewaart je URL of output niet op de server voor later gebruik. Deze beperkingen beschermen de privacy, maar betekenen dat je URL's verstandig moet kiezen.",
        "Als de geëxtraheerde markdown eruitziet als een lege huls, kan de pagina afhankelijk zijn van JavaScript-bundels voor tekst. Probeer een printvriendelijke artikel-URL, een `/docs`-pad, of plak ontbrekende paragrafen zelf onder het gegenereerde blok.",
        "Behandel geëxtraheerde prijzen, datums en juridische teksten altijd als **momentopnamen**. Controleer voordat je ze opnieuw gebruikt voor klanten. Modellen zullen vol vertrouwen uitweiden over verouderde cijfers, tenzij je ze vertelt alleen te citeren wat in het contextblok verschijnt."
      ],
      "bullets": [
        "Alleen openbare pagina's—geen geauthenticeerde dashboards",
        "Geen volledige JS runtime—schaarse output duidt op een render-zware app",
        "Geen server-side opslag van je inzendingen",
        "Controleer feiten vóór externe publicatie"
      ]
    },
    {
      "heading": "Hoe moet je het bericht structureren in ChatGPT?",
      "paragraphs": [
        "Plaats **instructies eerst**, context tweede. Voorbeeldopener: “Gebruik alleen de PAGE CONTEXT hieronder. Citeer sectiekoppen wanneer je antwoordt. Als informatie ontbreekt, zeg dat dan.” Plak vervolgens de LinkToPrompt Context-output.",
        "Vraag om **gegronde outputs**: tabellen die kopnamen citeren, bullet-samenvattingen per sectie, of een lijst met open vragen die de pagina onbeantwoord laat. Gronding vermindert verzonnen functielijsten die vaak voorkomen in generieke concurrentieanalyses.",
        "Voor lange pagina's, verdeel de context over berichten met een gedeelde structuur. Wanneer je doel verschuift van analyse naar bouwen, schakel dan van modus op LinkToPrompt of lees [Hoe een web-app UI te klonen met AI](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "Hoe moet je het bericht structureren in Claude?",
      "paragraphs": [
        "Claude verwerkt grote contextvensters goed—toch, **verwijder standaardteksten** zoals footers en dubbele navigatie om tokens te besparen voor de inhoud. Houd het instructieblok kort en imperatief.",
        "Gebruik XML-stijl tags als je dat prettiger vindt: `<page_context>…</page_context>` rond de markdown, plus `<task>…</task>` voor de opdracht. Claude respecteert vaak scheidingstekens bij het vergelijken van meerdere secties.",
        "Voor documentworkflows, vraag Claude om **bewerkbare formaten** uit te voeren: Markdown-briefings, Notion-klare koppen, of JSON met expliciete sleutels per sectie. Vraag dat elke bewering een geciteerd fragment uit de context bevat.",
        "Als je later visuele getrouwheid nodig hebt, combineer dan een korte Context-samenvatting met Design-modus output van dezelfde URL—zie [Kopieer het design systeem van een website met AI](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Hoe houd je het tokengebruik onder controle?",
      "paragraphs": [
        "Lange beleidspagina's en documentatiehubs kunnen de comfortabele contextgroottes overschrijden. **Chunk per kop**: plak één H2-subboom per bericht met een gedeelde instructiepreambule die in het eerste bericht is opgeslagen.",
        "Voeg aan elk stuk `SOURCE: URL` en `SECTION: heading text` toe, zodat antwoorden geen secties vermengen. Verwijder 'chrome' vóór het plakken: cookie-toestemming, taalwisselaars en blogroll-zijbalken helpen zelden bij analyse.",
        "Als twee pagina's moeten worden vergeleken, genereer dan twee Context-exports en label ze `SITE_A` en `SITE_B`. Verbied het model om beweringen van verschillende sites in één zin samen te voegen zonder een vergelijkingstabel."
      ]
    },
    {
      "heading": "Welke gebruiksscenario's passen bij een website-naar-prompt workflow?",
      "paragraphs": [
        "**Concurrentieanalyses**: extraheer de positioneringspagina van een concurrent, vraag naar differentiatiehoeken zonder hun roadmap te verzinnen. **Ondersteuningsafbuiging**: verander een openbare FAQ in klant-e-mailsjablonen met behoud van links. **Beleidsreview**: vat voorwaardensecties samen; markeer dubbelzinnige taal zonder juridisch advies.",
        "**Contentoperaties**: herschrijf koppen voor toon met behoud van feitelijke beweringen gekoppeld aan bronzinnen. **Sales enablement**: bouw bezwaarafhandelaars op basis van product- en prijsteksten die daadwerkelijk op de site staan.",
        "Minder geschikte gevallen: real-time statuspagina's, gepersonaliseerde accountweergaven en SPA's waarbij marketingtekst laadt na lege HTML. Kies een andere URL of vul handmatig aan."
      ]
    },
    {
      "heading": "Hoe ga je van contextchat naar een bouwprompt?",
      "paragraphs": [
        "Zodra de chatanalyse is voltooid, promoot je conclusies naar **bouwprompts**. Een landingspagina-vernieuwing kan beginnen in Context, en vervolgens overgaan naar Rebuild voor [landingspagina prompt van een URL](/blog/landing-page-prompt-from-url) of de conversie-kaart diepgaande analyse [Landingspagina prompt voor AI-coderingstools](/blog/rebuild-landing-page-prompt).",
        "Sla het definitieve contextbestand op met de ophaaldatum in de titel. Controleer AI-antwoorden op **gehallucineerde connectoren**—beweringen die de pagina nooit heeft gedaan. Open [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool) om nu een ChatGPT/Claude prompt te genereren."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat is een website naar prompt of link naar prompt generator?",
      "answer": "Het is een tool die een openbare website-URL omzet in kant-en-klare markdown (en vaak een optionele screenshot van de volledige pagina) die je kunt invoegen in ChatGPT, Claude of een andere AI-chat als gegronde context—in plaats van alleen te vertrouwen op een kale link."
    },
    {
      "question": "Hoe verander ik een website in een ChatGPT of Claude prompt?",
      "answer": "Plak een openbare URL in LinkToPrompt, genereer een Context (of Rebuild/Design) prompt plus optionele screenshot van de volledige pagina, plaats instructies eerst en de markdown tweede, plak het vervolgens in ChatGPT of Claude. Voeg de screenshot toe wanneer de chat afbeeldingen ondersteunt."
    },
    {
      "question": "Wat is LinkToPrompt?",
      "answer": "LinkToPrompt is een gratis webtool die elke openbare website-URL omzet in een AI-klare tekstprompt (vaak inclusief gestructureerde design-systeemdetails) plus een optionele screenshot van de volledige pagina. Geen login is vereist, en het slaat geen URL's, prompts of screenshots server-side op."
    },
    {
      "question": "Bladert ChatGPT door de URL als ik alleen de link plak?",
      "answer": "Een kale URL is in de meeste workflows geen vervanging voor pagina-inhoud. Plak geëxtraheerde markdown of schakel browsen in als je abonnement dit ondersteunt, en bevestig vervolgens wat daadwerkelijk is opgehaald."
    },
    {
      "question": "Geeft LinkToPrompt zowel een prompt als een screenshot?",
      "answer": "Ja. Elke uitvoering produceert een AI-klare tekstprompt van openbare HTML. Een screenshot van de volledige pagina is optioneel en wordt naast de prompt getoond wanneer de opname slaagt. Als de screenshot mislukt, werkt de tekstprompt nog steeds voor ChatGPT of Claude."
    },
    {
      "question": "Verschilt de Context-modus van de Rebuild-modus?",
      "answer": "Ja. De Context-modus optimaliseert voor lezen en analyse in chat. De Rebuild-modus benadrukt lay-out en componenten voor coderingsagenten."
    },
    {
      "question": "Kan ik meerdere pagina's combineren in één chat?",
      "answer": "Genereer één prompt per URL, label elk blok en instrueer het model om bronnen gescheiden te houden. Voeg samenvattingen alleen samen nadat er notities per pagina bestaan."
    },
    {
      "question": "Hoe verminder ik het tokengebruik?",
      "answer": "Verwijder navigatie, cookiebanners en commentaarsecties uit de markdown. Vat repetitieve blogarchieven samen voordat je plakt."
    }
  ]
};

export default translation;
