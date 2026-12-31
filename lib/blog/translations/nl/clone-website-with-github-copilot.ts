import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "GitHub Copilot: kloon een website vanaf een URL",
  "description": "Kloon een site met GitHub Copilot in agentmodus: plak een URL in LinkToPrompt voor een AI-prompt + optionele volledige paginascreenshot, en itereer in VS Code.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Kort antwoord: URL naar prompt, dan Copilot agentmodus",
      "paragraphs": [
        "Om een website te klonen met **GitHub Copilot (agentmodus)** met behulp van een URL-naar-prompt workflow: plak een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de tool op de homepage](/#tool)), kopieer de gegenereerde AI-ready tekstprompt en optionele screenshot van de volledige pagina, geef die artefacten vervolgens aan Copilot in de **agentmodus** in VS Code en itereer. Een kale “kloon deze site” chat laat de agent gissen naar labels en lay-out; een bevroren briefing houdt hem gegrond.",
        "LinkToPrompt haalt openbare HTML op, bouwt de tekstprompt met OpenAI, en kan een screenshot van de volledige pagina tonen via zijn screenshot API. Screenshots worden **niet** naar OpenAI gestuurd door LinkToPrompt. Het screenshot is optioneel – als de opname mislukt, werkt de **tekstprompt nog steeds**.",
        "Deze gids richt zich op GitHub Copilot agentmodus in VS Code. Voor Cursor file @-mentions, zie [Cursor kloonprompt](/blog/clone-website-with-cursor). Voor Claude Code, zie [Hoe een website te klonen met Claude Code](/blog/clone-website-with-claude-code). Voor Windsurf of Replit Agent, zie [Kloon een website met Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Voor Gemini / Google AI Studio, zie [Kloon een website met Gemini](/blog/clone-website-with-gemini). Voor een herbruikbaar skelet, zie [Web-app kloonprompt: een kopiëren-plakken sjabloon](/blog/web-app-clone-prompt-template). Spec-checklist: [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools). Lovable/Bolt/v0 → App Router: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new naar Next.js](/blog/bolt-to-nextjs-prompt). Uw eigen site moderniseren? Zie [Herontwerp uw website met AI](/blog/redesign-website-with-ai-prompt). Basisprincipes van extractie: [Verander een website in een AI-prompt](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Auteursrecht en handelsmerken: herbouw patronen, geen merkmiddelen",
      "paragraphs": [
        "Gebruik een referentiesite om **lay-out en informatiearchitectuur** te leren – sectievolgorde, hiërarchie, interactiepatronen – voor uw eigen product. Verzend geen logo's, handelsmerken, bedrijfseigen illustraties of letterlijke marketingclaims van een ander bedrijf alsof ze van u zijn.",
        "In de praktijk: vervang merknamen en product-CTA's door uw eigen tekst; houd activa van derden buiten productie; gebruik mock-data in plaats van het scrapen van privé- of geauthenticeerde inhoud. LinkToPrompt leest alleen **openbare HTML** en verleent geen rechten om de referentiesite te hergebruiken.",
        "Als u oefent, herbouw dan één scherm tegelijk en documenteer wat u hebt gewijzigd. Die gewoonte voorkomt ook dat agents in de modus “pixel-perfecte kloon” gaan wanneer u alleen een startcompositie nodig had."
      ],
      "bullets": [
        "Herbouw lay-out en IA voor uw project of om te leren",
        "Vervang uw branding, tekst en afbeeldingen voordat u verzendt",
        "Sla betaalde, alleen-inloggen of niet-openbare pagina's over",
        "Eén openbare URL per eerste agent-pass"
      ]
    },
    {
      "heading": "Stap-voor-stap: plak URL → prompt (+ screenshot) → Copilot",
      "paragraphs": [
        "**1. Kies één openbaar scherm.** Kies een marketingpagina, documentatiepagina of eenvoudige landings-URL waar koppen en CTA's in de initiële HTML verschijnen. Zwaar client-gerenderde shells kunnen dun extraheren omdat LinkToPrompt de JavaScript van de pagina niet volledig uitvoert.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool). Modus: **Herbouw deze web-app** voor regio's en CTA's, of **Kopieer het ontwerp** voor kleuren en lettertype. Doel: **Cursor** of **Generiek** (beide werken als code-georiënteerde briefings). Houd de optionele screenshot ingeschakeld als u van plan bent een afbeelding toe te voegen in de chat.",
        "**3. Bewerk de markdown.** Corrigeer productnamen, verwijder ruisende voettekst/juridische regels, voeg stack-beperkingen toe (“Next.js App Router, TypeScript, Tailwind”), en lijst **niet-doelen** op (geen authenticatie, alleen mock-data). Sla op als een bestand in de repo – bijvoorbeeld `references/page-spec.md`.",
        "**4. Sla het screenshot op wanneer het verschijnt.** Download de afbeelding van de volledige pagina (bijvoorbeeld `references/page.png`). Als de opname mislukt, ga dan verder met de tekstprompt en noteer zelf visuele onbekenden – promptgeneratie is niet afhankelijk van het screenshot.",
        "**5. Brief Copilot in agentmodus.** Open in VS Code de Copilot Chat, schakel de modus-dropdown naar **Agent**, voeg de opgeschoonde markdown toe of verwijs ernaar met `#`-referentie (en de afbeelding wanneer uw setup afbeeldingen accepteert), vraag om een kort plan dat regio's aan bestanden koppelt, en implementeer vervolgens. Eerst structuur, dan polijsten."
      ],
      "bullets": [
        "Bewerkte markdown in git is beter dan een eenmalige chat-plakactie",
        "Expliciete niet-doelen voorkomen verrassende backends",
        "Acceptatiecontroles gekoppeld aan strings in de prompt",
        "Screenshot optioneel; tekst is het kerndoel"
      ]
    },
    {
      "heading": "GitHub Copilot agentmodus: hoe de lus te doorlopen",
      "paragraphs": [
        "Open in VS Code de Copilot Chat-weergave en selecteer **Agent** uit de dropdown van agents/modus (labels kunnen veranderen; raadpleeg de huidige GitHub Copilot-documentatie als uw UI afwijkt). Agentmodus is gebouwd voor werk in meerdere stappen: het kan de werkruimte doorzoeken, bestandswijzigingen voorstellen en terminalopdrachten uitvoeren die u goedkeurt totdat de taak is voltooid of u deze omleidt.",
        "Geef de voorkeur aan het plaatsen van de briefing in de repo, zodat Copilot een stabiel pad kan lezen. Voeg `references/page-spec.md` toe met `#file` / Bestanden toevoegen, of sleep het bestand naar de chat. Vertel Copilot dat de markdown normatief is voor **labels en sectievolgorde**; het screenshot (indien bijgevoegd) is normatief voor **spatiëring en visueel gewicht**; verbied het verzinnen van getuigenissen, statistieken of prijzen die niet in de tekst aanwezig zijn.",
        "Begin met een 'alleen-plan'-vraag wanneer u controle wilt: lees de referentie, lijst componenten en bestanden op, schrijf nog geen code. Bevestig het plan en vraag vervolgens om het te implementeren. Follow-ups moeten chirurgisch zijn – “match de H1-string in de specificatie,” “verklein de hero-afstand om overeen te komen met het screenshot” – niet “doe de hele pagina opnieuw.”",
        "Terwijl de agent draait, kunt u sturen met een follow-up, terminalopdrachten goedkeuren of afwijzen, en bewerkingen ongedaan maken die u niet wilt. Behandel de agentmodus als interactief: itereer in plaats van één perfecte eerste poging te verwachten.",
        "Beschrijf Copilot alleen in algemene termen als GitHub's AI-codeerassistent met een agent-achtige chat in de IDE. Exacte paneelnamen, modelkiezers en ondersteuning voor het bijvoegen van afbeeldingen variëren per versie en plan – vertrouw op de huidige productdocumentatie voor knoplabels."
      ]
    },
    {
      "heading": "Tips voor een goede iteratielus",
      "paragraphs": [
        "Scheid **structuur**-passes van **visuele** passes. Match eerst koppen, CTA's en kaarttellingen met de markdown; pas vervolgens de spatiëring en kleur aan op basis van het screenshot. Het mengen van beide in elk bericht nodigt uit tot herschrijven van werkende lay-out.",
        "Houd één bron van waarheid: het bewerkte LinkToPrompt-bestand. Wanneer de agent afdwaalt, plak dan alleen de niet-overeenkomende sectie en citeer acceptatiecriteria – “Primaire CTA-label komt overeen met de prompt,” “Zijbalk heeft vijf items vermeld in de herbouwsectie.”",
        "Stopcondities zijn belangrijk. Definieer 'klaar' voordat u begint: navigatielabels komen overeen, hero H1 komt overeen, sectievolgorde komt overeen, geen verzonnen statistieken. Breid die checklist uit met [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools).",
        "Eerlijke productbeperkingen: LinkToPrompt leest alleen openbare HTML; voert JavaScript-zware pagina's niet volledig uit; slaat geen URL's, prompts of screenshots server-side op; OpenAI verwerkt geëxtraheerde inhoud voor de tekstprompt; screenshots worden niet door LinkToPrompt naar OpenAI gestuurd."
      ],
      "bullets": [
        "Eén scherm per generatie indien mogelijk",
        "Plan → implementeer → checklist verschillen",
        "Eerst structuur, dan polijsten",
        "Controleer feiten uit de prompt voordat u de tekst verzendt"
      ]
    },
    {
      "heading": "Gerelateerde workflows",
      "paragraphs": [
        "Geeft u de voorkeur aan Cursor-specifieke @-mention gewoonten? Zie [Hoe een website te klonen met Cursor](/blog/clone-website-with-cursor). Geeft u de voorkeur aan Claude Code of Windsurf? Zie [Hoe een website te klonen met Claude Code](/blog/clone-website-with-claude-code) en [Kloon een website met Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Geeft u de voorkeur aan Gemini? Zie [Kloon een website met Gemini](/blog/clone-website-with-gemini).",
        "Bouwt u in Lovable, Bolt of v0? Zie [Verander een website in een Lovable, Bolt of v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Wilt u een invul-skelet voordat u een agent gebruikt? Zie [Web-app kloonprompt: een kopiëren-plakken sjabloon](/blog/web-app-clone-prompt-template). Stopcondities: [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools).",
        "Begin op elk moment opnieuw via [de tool op de homepage](/#tool) of blader door de [Blog](/blog) voor meer website-naar-prompt gidsen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kan Copilot de live URL niet gewoon openen?",
      "answer": "U kunt een URL in de chat plakken, maar agents hebben nog steeds een betrouwbare paginabeschrijving nodig. LinkToPrompt verandert een openbare URL in een bewerkte markdown-briefing (en optionele screenshot) die u in git kunt versioneren en consistent kunt bijvoegen."
    },
    {
      "question": "Moet het screenshot slagen?",
      "answer": "Nee. LinkToPrompt genereert de tekstprompt, zelfs wanneer het screenshot niet beschikbaar is. Voeg de afbeelding toe wanneer u deze heeft; ga anders verder met tekst en noteer zelf visuele hiaten."
    },
    {
      "question": "Welke LinkToPrompt-modus moet ik gebruiken voor Copilot agentmodus?",
      "answer": "Gebruik 'Rebuild' voor structuur en CTA's; 'Design' voor tokens en visuele hiërarchie. Veel workflows voeren beide uit en voegen de secties samen tot één referentiebestand voordat ze Copilot aansturen."
    },
    {
      "question": "Is dit hetzelfde als het kopiëren van de branding van een andere site?",
      "answer": "Nee. Gebruik de workflow om lay-out en structuur te herbouwen voor uw eigen project of om te leren. Vervang logo's, handelsmerken en onderscheidende merkmiddelen, tenzij u toestemming heeft."
    },
    {
      "question": "Werkt dit op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest openbare HTML en voert de JavaScript van de pagina niet volledig uit, dus SPA's kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of documentatie-URL, of voeg ontbrekende regio's handmatig toe voordat u Copilot instrueert."
    }
  ]
};

export default translation;
