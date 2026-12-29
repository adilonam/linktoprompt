import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Hoe een website te klonen met GitHub Copilot (Agentmodus)",
  "description": "Kloon een website met de agentmodus van GitHub Copilot in VS Code: plak een URL in LinkToPrompt, kopieer de prompt (+ optionele screenshot), en iteratief werken in Copilot.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Korte antwoord: URL naar prompt, dan Copilot agentmodus",
      "paragraphs": [
        "Om een **website te klonen met GitHub Copilot (agentmodus)** met een URL-naar-prompt workflow: plak een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de homepage tool](/#tool)), kopieer de gegenereerde AI-klaar tekstprompt en optionele volledige screenshot, en geef die artefacten aan Copilot in **agentmodus** in VS Code en iteratief werken. Een blote “clone deze site” chat laat de agent raden naar labels en lay-out; een bevroren samenvatting houdt het gefocust.",
        "LinkToPrompt haalt openbare HTML op, bouwt de tekstprompt met OpenAI, en kan een volledige screenshot tonen vanuit zijn screenshot API. Screenshots worden **niet** naar OpenAI gestuurd door LinkToPrompt. De screenshot is optioneel—als de opname mislukt, werkt de **tekstprompt nog steeds**.",
        "Deze gids richt zich op de agentmodus van GitHub Copilot in VS Code. Voor Cursor-bestand @-vermeldingen, zie [Cursor clone prompt](/blog/clone-website-with-cursor). Voor Claude Code, zie [Hoe een website te klonen met Claude Code](/blog/clone-website-with-claude-code). Voor Windsurf of Replit Agent, zie [Kloon een website met Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Voor Gemini / Google AI Studio, zie [Kloon een website met Gemini](/blog/clone-website-with-gemini). Voor een herbruikbaar skelet, zie [Web app clone prompt: een copy-paste sjabloon](/blog/web-app-clone-prompt-template). Checklist voor specificaties: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools). Lovable/Bolt/v0 → App Router: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt). Je eigen site moderniseren? Zie [Herontwerp je website met AI](/blog/redesign-website-with-ai-prompt). Basisprincipes van extractie: [Zet een website om in een AI-prompt](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Auteursrecht en handelsmerken: bouw patronen opnieuw, niet merkactiva",
      "paragraphs": [
        "Gebruik een referentiesite om **lay-out en informatiearchitectuur** te leren—sectievolgorde, hiërarchie, interactiepatronen—voor je eigen product. Verzend geen logo's, handelsmerken, eigendomsillustraties of letterlijke marketingclaims van een ander bedrijf alsof ze van jou zijn.",
        "In de praktijk: vervang merknamen en product-CTA's door je eigen tekst; houd derde partij activa buiten productie; gebruik mockdata in plaats van privé of geverifieerde inhoud te schrapen. LinkToPrompt leest alleen **openbare HTML** en verleent geen rechten om de referentiesite opnieuw te gebruiken.",
        "Als je aan het oefenen bent, bouw dan één scherm tegelijk opnieuw en documenteer wat je hebt veranderd. Die gewoonte voorkomt ook dat agents in de “pixel-perfect clone” modus gaan wanneer je alleen een startcompositie nodig had."
      ],
      "bullets": [
        "Bouw lay-out en IA opnieuw voor je project of leren",
        "Vervang je branding, tekst en afbeeldingen voordat je verzendt",
        "Sla betaalde, alleen inloggen of niet-openbare pagina's over",
        "Één openbare URL per eerste agentpass"
      ]
    },
    {
      "heading": "Stapsgewijs: plak URL → prompt (+ screenshot) → Copilot",
      "paragraphs": [
        "**1. Kies één openbare pagina.** Kies een marketingpagina, documentpagina of eenvoudige landings-URL waar koppen en CTA's in de initiële HTML verschijnen. Zware client-rendered shells kunnen dun extraheren omdat LinkToPrompt de pagina-JavaScript niet volledig uitvoert.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool). Modus: **Bouw deze webapp opnieuw** voor regio's en CTA's, of **Kopieer het ontwerp** voor kleuren en typografie. Doel: **Cursor** of **Generiek** (beide werken als codegerichte briefs). Houd de optionele screenshot ingeschakeld als je van plan bent een afbeelding in de chat bij te voegen.",
        "**3. Bewerk de markdown.** Corrigeer productnamen, trim storende footer/juridische regels, voeg stackbeperkingen toe (“Next.js App Router, TypeScript, Tailwind”), en lijst **niet-doelen** (geen authenticatie, alleen mockdata). Sla op als een bestand in de repo—bijvoorbeeld `references/page-spec.md`.",
        "**4. Sla de screenshot op wanneer deze verschijnt.** Download de volledige afbeelding (bijvoorbeeld `references/page.png`). Als de opname mislukt, ga dan verder met de tekstprompt en noteer visuele onbekenden zelf—promptgeneratie hangt niet af van de screenshot.",
        "**5. Brief Copilot in agentmodus.** Open in VS Code Copilot Chat, schakel de modus dropdown naar **Agent**, voeg de schoongemaakte markdown bij of `#`-verwijs ernaar (en de afbeelding wanneer je setup afbeeldingen accepteert), vraag om een kort plan dat regio's aan bestanden koppelt, en implementeer dan. Structuur eerst, polish daarna."
      ],
      "bullets": [
        "Bewerkte markdown in git is beter dan een eenmalige chatplak",
        "Expliciete niet-doelen stoppen verrassingsbackends",
        "Acceptatiecontroles gekoppeld aan strings in de prompt",
        "Screenshot optioneel; tekst is de kernlevering"
      ]
    },
    {
      "heading": "GitHub Copilot agentmodus: hoe de loop te draaien",
      "paragraphs": [
        "Open in VS Code de Copilot Chat-weergave en selecteer **Agent** uit de agents/modus dropdown (labels kunnen veranderen; controleer de huidige GitHub Copilot-documentatie als je UI verschilt). Agentmodus is gebouwd voor meerstapswerk: het kan de werkruimte doorzoeken, bestandsbewerkingen voorstellen en terminalopdrachten uitvoeren die je goedkeurt totdat de taak is voltooid of je het omleidt.",
        "Geef de voorkeur aan het plaatsen van de briefing in de repo zodat Copilot een stabiel pad kan lezen. Voeg `references/page-spec.md` bij met `#file` / Bestanden toevoegen, of sleep het bestand in de chat. Vertel Copilot dat de markdown normatief is voor **labels en sectievolgorde**; de screenshot (indien bijgevoegd) is normatief voor **spatiëring en visueel gewicht**; verbied het uitvinden van testimonials, metrics of prijzen die niet in de tekst aanwezig zijn.",
        "Begin met een plan-only vraag wanneer je controle wilt: lees de referentie, lijst componenten en bestanden, schrijf nog geen code. Bevestig het plan, vraag dan om implementatie. Follow-ups moeten chirurgisch zijn—“match de H1-string in de specificatie,” “verklein de hero gap om overeen te komen met de screenshot”—niet “herdoe de hele pagina.”",
        "Terwijl de agent draait, kun je sturen met een follow-up, terminalopdrachten goedkeuren of afwijzen, en bewerkingen ongedaan maken die je niet wilt. Behandel agentmodus als interactief: iteratief werken in plaats van te verwachten dat er één perfecte eerste poging is.",
        "Beschrijf Copilot alleen in algemene termen als GitHub's AI-codingassistent met een agent-stijl chat in de IDE. Exacte paneelnamen, modelkeuzers en ondersteuning voor het bijvoegen van afbeeldingen variëren per versie en plan—verlaat je op de huidige productdocumentatie voor knoplabels."
      ],
      "bullets": [
        "Scheiding van **structuur** passes van **visuele** passes.",
        "Houd één bron van waarheid: het bewerkte LinkToPrompt-bestand.",
        "Stopvoorwaarden zijn belangrijk. Definieer klaar voordat je begint.",
        "Eerlijke productlimieten: LinkToPrompt leest alleen openbare HTML."
      ]
    },
    {
      "heading": "Tips voor een goede iteratieloop",
      "paragraphs": [
        "Scheiding van **structuur** passes van **visuele** passes. Match eerst koppen, CTA's en kaartenaantallen met de markdown; pas daarna spatiëring en kleur aan aan de hand van de screenshot. Het mengen van beide in elk bericht nodigt uit tot herschrijvingen van werkende lay-out.",
        "Houd één bron van waarheid: het bewerkte LinkToPrompt-bestand. Wanneer de agent afdrijft, plak alleen het niet-overeenkomende gedeelte en citeer acceptatiecriteria—“Primair CTA-label komt overeen met de prompt,” “Zijbalk heeft vijf items vermeld in de herbouwsectie.”",
        "Stopvoorwaarden zijn belangrijk. Definieer klaar voordat je begint: nav-labels komen overeen, hero H1 komt overeen, sectievolgorde komt overeen, geen uitgevonden statistieken. Breid die checklist uit met [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools).",
        "Eerlijke productlimieten: LinkToPrompt leest alleen openbare HTML; voert geen JavaScript-zware pagina's volledig uit; slaat geen URL's, prompts of screenshots server-side op; OpenAI verwerkt geëxtraheerde inhoud voor de tekstprompt; screenshots worden niet naar OpenAI gestuurd door LinkToPrompt."
      ],
      "bullets": [
        "Één scherm per generatie wanneer mogelijk",
        "Plan → implementeren → checklist verschillen",
        "Structuur eerst, polish daarna",
        "Verifieer feiten uit de prompt voordat je tekst verzendt"
      ]
    },
    {
      "heading": "Gerelateerde workflows",
      "paragraphs": [
        "Geef je de voorkeur aan Cursor-specifieke @-vermeldingen? Zie [Hoe een website te klonen met Cursor](/blog/clone-website-with-cursor). Geef je de voorkeur aan Claude Code of Windsurf? Zie [Hoe een website te klonen met Claude Code](/blog/clone-website-with-claude-code) en [Kloon een website met Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Geef je de voorkeur aan Gemini? Zie [Kloon een website met Gemini](/blog/clone-website-with-gemini).",
        "Bouw je in Lovable, Bolt of v0 in plaats daarvan? Zie [Zet een website om in een Lovable, Bolt of v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Wil je een invulskelet voordat je een agent hebt? Zie [Web app clone prompt: een copy-paste sjabloon](/blog/web-app-clone-prompt-template). Stopvoorwaarden: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools).",
        "Begin opnieuw wanneer je maar wilt vanaf [de homepage tool](/#tool) of blader door de [Blog](/blog) voor meer website-naar-prompt gidsen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kan Copilot gewoon de live URL openen?",
      "answer": "Je kunt een URL in de chat plakken, maar agents hebben nog steeds een betrouwbare pagina beschrijving nodig. LinkToPrompt zet een openbare URL om in een bewerkte markdown brief (en optionele screenshot) die je kunt versiebeheer in git en consistent kunt bijvoegen."
    },
    {
      "question": "Moet de screenshot slagen?",
      "answer": "Nee. LinkToPrompt genereert de tekstprompt zelfs wanneer de screenshot niet beschikbaar is. Voeg de afbeelding toe wanneer je deze hebt; ga anders verder met tekst en noteer visuele hiaten zelf."
    },
    {
      "question": "Welke LinkToPrompt-modus moet ik gebruiken voor Copilot agentmodus?",
      "answer": "Gebruik Rebuild voor structuur en CTA's; Design voor tokens en visuele hiërarchie. Veel workflows draaien beide en combineren de secties in één referentiebestand voordat ze Copilot aansteken."
    },
    {
      "question": "Is dit hetzelfde als het kopiëren van de branding van een andere site?",
      "answer": "Nee. Gebruik de workflow om lay-out en structuur opnieuw op te bouwen voor je eigen project of voor leren. Vervang logo's, handelsmerken en onderscheidende merkactiva tenzij je toestemming hebt."
    },
    {
      "question": "Werkt dit op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest openbare HTML en voert de pagina-JavaScript niet volledig uit, dus SPAs kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of document-URL, of voeg ontbrekende regio's handmatig toe voordat je Copilot brief."
    }
  ]
};

export default translation;
