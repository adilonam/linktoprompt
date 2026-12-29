import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clone een website met Windsurf of Replit Agent",
  "description": "Clone een website met Windsurf Cascade of Replit Agent: plak een URL in LinkToPrompt, kopieer de prompt (+ optionele screenshot), en iteratief in de agent.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Korte antwoord: URL naar prompt, dan Windsurf of Replit Agent",
      "paragraphs": [
        "Om **een website te clonen met Windsurf of Replit Agent** met een URL-naar-prompt workflow: plak een publieke URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de homepage tool](/#tool)), kopieer de gegenereerde AI-klaar tekstprompt en optionele volledige pagina screenshot, en plak die artefacten in de Cascade chat van Windsurf of Replit Agent en iteratief. Een blote \"clone deze site\" boodschap laat agents raden naar labels en lay-out; een bevroren brief houdt ze gefocust.",
        "LinkToPrompt haalt publieke HTML op, bouwt de tekstprompt met OpenAI, en kan een volledige pagina screenshot tonen vanuit zijn screenshot API. Screenshots worden **niet** naar OpenAI gestuurd door LinkToPrompt. De screenshot is optioneel—als de capture mislukt, werkt de **tekstprompt nog steeds**.",
        "Deze gids richt zich op Windsurf Cascade en Replit Agent. Voor Cursor bestand @-vermeldingen, zie [Hoe een website te clonen met Cursor](/blog/clone-website-with-cursor). Voor GitHub Copilot agent modus, zie [Hoe een website te clonen met GitHub Copilot](/blog/clone-website-with-github-copilot). Voor Claude Code (en een Windsurf overlap pad), zie [Hoe een website te clonen met Claude Code](/blog/clone-website-with-claude-code). Voor Lovable, Bolt, en v0, zie [Zet een website om in een Lovable, Bolt of v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Voor een herbruikbaar skelet, zie [Web app clone prompt: een copy-paste sjabloon](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Auteursrecht en handelsmerken: bouw patronen opnieuw, niet merkactiva",
      "paragraphs": [
        "Gebruik een referentiesite om **lay-out en informatiearchitectuur** te leren—sectievolgorde, hiërarchie, interactiepatronen—voor je eigen product. Verzend geen logo's, handelsmerken, eigendomsillustraties of letterlijk marketingclaims van een ander bedrijf alsof ze van jou zijn.",
        "In de praktijk: vervang merknamen en product-CTA's met je eigen tekst; houd derde partij activa uit de productie; gebruik mock data in plaats van privé of geauthenticeerde inhoud te schrapen. LinkToPrompt leest alleen **publieke HTML** en verleent geen rechten om de referentiesite opnieuw te gebruiken.",
        "Als je aan het oefenen bent, bouw dan één scherm tegelijk opnieuw en documenteer wat je hebt veranderd. Die gewoonte voorkomt ook dat agents in de \"pixel-perfect clone\" modus gaan wanneer je alleen een startcompositie nodig had."
      ],
      "bullets": [
        "Bouw lay-out en IA opnieuw voor je project of leren",
        "Vervang je branding, tekst en afbeeldingen voordat je verzendt",
        "Sla betaalde, alleen inloggen of niet-publieke pagina's over",
        "Één publieke URL per eerste agent pass"
      ]
    },
    {
      "heading": "Stapsgewijs: plak URL → prompt (+ screenshot) → agent",
      "paragraphs": [
        "**1. Kies één publieke scherm.** Kies een marketingpagina, documentpagina of eenvoudige landings-URL waar koppen en CTA's in de initiële HTML verschijnen. Zware client-rendered shells kunnen dun extraheren omdat LinkToPrompt de pagina JavaScript niet volledig uitvoert.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool). Modus: **Bouw deze webapp opnieuw** voor regio's en CTA's, of **Kopieer het ontwerp** voor kleuren en type. Doel: **Generiek** (of Claude als je de chat-vormige framing verkiest). Houd de optionele screenshot ingeschakeld als je van plan bent een afbeelding in de agent bij te voegen.",
        "**3. Bewerk de markdown.** Corrigeer productnamen, trim ruisige footer/juridische regels, voeg stackbeperkingen toe (“Next.js App Router, TypeScript, Tailwind” of “Replit web app met ...”), en lijst **niet-doelen** (geen auth, alleen mock data). Sla op als een bestand in het project wanneer de tool een werkruimte-bestandssysteem ondersteunt.",
        "**4. Sla de screenshot op wanneer deze verschijnt.** Download de volledige pagina afbeelding. Als de capture mislukt, ga dan verder met de tekstprompt en noteer visuele onbekenden zelf—promptgeneratie hangt niet af van de screenshot.",
        "**5. Brief Windsurf of Replit Agent.** Plak of voeg de schoongemaakte prompt (en afbeelding wanneer de tool afbeeldingen accepteert) toe. Vraag om een kort plan dat regio's aan bestanden koppelt, en implementeer dan. Structuur eerst, polish tweede."
      ],
      "bullets": [
        "Bewerkte markdown is beter dan een eenmalige chat-plak",
        "Expliciete niet-doelen stoppen verrassings-backends",
        "Acceptatiecontroles gekoppeld aan strings in de prompt",
        "Screenshot optioneel; tekst is de kernlevering"
      ]
    },
    {
      "heading": "Windsurf Cascade: hoe de loop te draaien",
      "paragraphs": [
        "In Windsurf, open je project en gebruik Cascade met de schoongemaakte markdown (en optionele screenshot). Geef de voorkeur aan het plaatsen van de brief in de repo—bijvoorbeeld `references/page-spec.md`—zodat Cascade een stabiel pad kan lezen in plaats van elke keer een lange her-plak.",
        "Begin met een plan-only vraag: lees de referentie, lijst componenten en bestanden, schrijf nog geen code. Bevestig het plan, implementeer dan. Follow-ups moeten chirurgisch zijn—“match de H1 string in de specificatie,” “verklein de hero gap om overeen te komen met de screenshot”—niet “de hele pagina opnieuw doen.”",
        "Als Cascade geen afbeeldingen kan bijvoegen in je sessie, kopieer dan twee of drie visuele notities van de screenshot in bullets (inhoud breedte gevoel, kaartdichtheid, hero crop) onder een “Visuele notities” kop in de markdown. Alleen tekst is genoeg om te beginnen.",
        "Beschrijf Windsurf alleen als een AI-coderingsomgeving met een agent-stijl chat (Cascade). Kenmerken en UI-labels veranderen in de loop van de tijd; vertrouw op de huidige productdocumentatie voor exacte knopnamen."
      ]
    },
    {
      "heading": "Replit Agent: hoe de loop te draaien",
      "paragraphs": [
        "In een Replit-project, open de Agent (of agent-stijl chat voor je werkruimte) en plak de schoongemaakte LinkToPrompt export als de eerste brief. Begin met stack en niet-doelen die overeenkomen met hoe je de Replit-app gestructureerd wilt hebben—taal, frameworks, en “alleen mock data.”",
        "Voeg de volledige pagina screenshot toe of upload deze wanneer de Agent UI afbeeldingen accepteert in je sessie. Vertel het dat de markdown wint voor tekst en sectievolgorde; de afbeelding wint voor ruimte en visueel gewicht; verzin geen prijzen, testimonials of metrics die niet in de prompt staan.",
        "Vraag om een sectieplan voordat je genereert wanneer de Agent een planningsstap aanbiedt. Na de eerste pass, antwoord met een checklist van mismatches tegen de prompt in plaats van een vage “maak het dichterbij.” Blijf itereren op één scherm totdat acceptatiecontroles slagen.",
        "Beschrijf Replit Agent alleen in algemene termen als een AI-assistent in de werkruimte die projectbestanden kan bewerken. Exacte paneelnamen en mogelijkheden variëren; controleer de huidige documentatie van Replit voor je plan."
      ]
    },
    {
      "heading": "Tips voor een goede iteratieloop",
      "paragraphs": [
        "Scheiding **structuur** passes van **visuele** passes. Match eerst koppen, CTA's en kaartenaantallen met de markdown; pas dan ruimte en kleur aan op basis van de screenshot. Het mengen van beide in elk bericht nodigt uit tot herschrijvingen van een werkende lay-out.",
        "Houd één bron van waarheid: het bewerkte LinkToPrompt-bestand. Wanneer de agent afdrijft, plak alleen de mismatched sectie en citeer acceptatiecriteria—“Primair CTA-label komt overeen met de prompt,” “Sidebar heeft vijf items vermeld in de rebuild-sectie.”",
        "Stopvoorwaarden zijn belangrijk. Definieer klaar voordat je begint: nav-labels komen overeen, hero H1 komt overeen, sectievolgorde komt overeen, geen uitgevonden statistieken. Breid die checklist uit met [Prompt engineering voor AI-coderingshulpmiddelen](/blog/prompt-engineering-ai-coding-tools).",
        "Eerlijke productlimieten: LinkToPrompt leest alleen publieke HTML; voert geen JavaScript-zware pagina's volledig uit; slaat geen URL's, prompts of screenshots server-side op; OpenAI verwerkt geëxtraheerde inhoud voor de tekstprompt; screenshots worden niet naar OpenAI gestuurd door LinkToPrompt."
      ],
      "bullets": [
        "Één scherm per generatie wanneer mogelijk",
        "Plan → implementeren → checklist verschillen",
        "Structuur eerst, polish tweede",
        "Verifieer feiten uit de prompt voordat je tekst verzendt"
      ]
    },
    {
      "heading": "Gerelateerde workflows",
      "paragraphs": [
        "Heb je specifieke @-vermeldingen voor Cursor nodig? Zie [Hoe een website te clonen met Cursor](/blog/clone-website-with-cursor). Geef je de voorkeur aan GitHub Copilot in VS Code? Zie [Hoe een website te clonen met GitHub Copilot](/blog/clone-website-with-github-copilot). Geef je de voorkeur aan Claude Code met een gedeeld Windsurf pad? Zie [Hoe een website te clonen met Claude Code](/blog/clone-website-with-claude-code).",
        "Bouw je in Lovable, Bolt, of v0 in plaats daarvan? Zie [Zet een website om in een Lovable, Bolt of v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Wil je een invulskelet voordat je een agent hebt? Zie [Web app clone prompt: een copy-paste sjabloon](/blog/web-app-clone-prompt-template).",
        "Begin opnieuw wanneer je maar wilt vanaf [de homepage tool](/#tool) of blader door de [Blog](/blog) voor meer website-naar-prompt gidsen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kan Windsurf of Replit Agent gewoon de live URL openen?",
      "answer": "Je kunt een URL in de chat plakken, maar agents hebben nog steeds een betrouwbare paginabeschrijving nodig. LinkToPrompt verandert een publieke URL in een bewerkte markdown brief (en optionele screenshot) die je kunt hergebruiken in sessies."
    },
    {
      "question": "Moet de screenshot slagen?",
      "answer": "Nee. LinkToPrompt genereert de tekstprompt zelfs wanneer de screenshot niet beschikbaar is. Voeg de afbeelding toe wanneer je deze hebt; ga anders verder met tekst en noteer visuele hiaten zelf."
    },
    {
      "question": "Welke LinkToPrompt modus moet ik gebruiken voor Windsurf of Replit Agent?",
      "answer": "Gebruik Rebuild voor structuur en CTA's; Design voor tokens en visuele hiërarchie. Veel workflows draaien beide en combineren de secties in één referentiebestand voordat ze de agent aanroepen."
    },
    {
      "question": "Is dit hetzelfde als het kopiëren van de branding van een andere site?",
      "answer": "Nee. Gebruik de workflow om lay-out en structuur opnieuw op te bouwen voor je eigen project of voor leren. Vervang logo's, handelsmerken en onderscheidende merkactiva tenzij je toestemming hebt."
    },
    {
      "question": "Zal dit werken op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest publieke HTML en voert de pagina JavaScript niet volledig uit, dus SPAs kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of document-URL, of voeg ontbrekende regio's handmatig toe voordat je de agent brief."
    }
  ]
};

export default translation;
