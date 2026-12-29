import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Kloon een website met Windsurf of Replit Agent",
  "description": "Kloon een website met Windsurf Cascade of Replit Agent: plak een URL in LinkToPrompt, kopieer de prompt (+ optionele screenshot van de volledige pagina), en itereer vervolgens in de agent.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Kort antwoord: URL naar prompt, dan Windsurf of Replit Agent",
      "paragraphs": [
        "Om **een website te klonen met Windsurf of Replit Agent** met behulp van een URL-naar-prompt workflow: plak een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de homepage tool](/#tool)), kopieer de gegenereerde AI-ready tekstprompt en optionele screenshot van de volledige pagina, en plak die artefacten vervolgens in Windsurf's Cascade chat of Replit Agent en itereer. Een kale “kloon deze site” boodschap laat agents raden naar labels en lay-out; een bevroren briefing houdt ze gegrond.",
        "LinkToPrompt haalt openbare HTML op, bouwt de tekstprompt met OpenAI en kan een screenshot van de volledige pagina tonen via zijn screenshot API. Screenshots worden **niet** door LinkToPrompt naar OpenAI gestuurd. De screenshot is optioneel – als de opname mislukt, **werkt de tekstprompt nog steeds**.",
        "Deze gids richt zich op Windsurf Cascade en Replit Agent. Voor Cursor file @-mentions, zie [Hoe een website te klonen met Cursor](/blog/clone-website-with-cursor). Voor GitHub Copilot agent modus, zie [Hoe een website te klonen met GitHub Copilot](/blog/clone-website-with-github-copilot). Voor Claude Code (en een Windsurf overlap pad), zie [Hoe een website te klonen met Claude Code](/blog/clone-website-with-claude-code). Voor Lovable, Bolt en v0, zie [Verander een website in een Lovable, Bolt of v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Voor een herbruikbaar skelet, zie [Web app kloon prompt: een copy-paste template](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Auteursrecht en handelsmerken: herbouw patronen, geen merkmiddelen",
      "paragraphs": [
        "Gebruik een referentiesite om **lay-out en informatiearchitectuur** te leren – sectievolgorde, hiërarchie, interactiepatronen – voor je eigen product. Lever geen logo's, handelsmerken, eigen illustraties of letterlijke marketingclaims van een ander bedrijf alsof ze van jou zijn.",
        "In de praktijk: vervang merknamen en product-CTA's door je eigen tekst; houd activa van derden buiten productie; gebruik mock-data in plaats van privé- of geauthenticeerde inhoud te scrapen. LinkToPrompt leest alleen **openbare HTML** en verleent geen rechten om de referentiesite te hergebruiken.",
        "Als je oefent, herbouw dan één scherm tegelijk en documenteer wat je hebt veranderd. Die gewoonte voorkomt ook dat agents in de “pixel-perfecte kloon” modus gaan wanneer je alleen een startcompositie nodig had."
      ],
      "bullets": [
        "Herbouw lay-out en IA voor je project of om te leren",
        "Vervang door je eigen branding, tekst en afbeeldingen voordat je live gaat",
        "Sla betaalmuur-, alleen-inlog- of niet-openbare pagina's over",
        "Eén openbare URL per eerste agent-pass"
      ]
    },
    {
      "heading": "Stap-voor-stap: plak URL → prompt (+ screenshot) → agent",
      "paragraphs": [
        "**1. Kies één openbaar scherm.** Kies een marketingpagina, documentatiepagina of eenvoudige landings-URL waar koppen en CTA's in de initiële HTML verschijnen. Zwaar client-rendered shells kunnen dun worden geëxtraheerd omdat LinkToPrompt niet volledig JavaScript van de pagina uitvoert.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool). Modus: **Rebuild this web app** voor regio's en CTA's, of **Copy the design** voor kleuren en typografie. Doel: **Generic** (of Claude als je de voorkeur geeft aan een chat-achtige framing). Houd de optionele screenshot ingeschakeld als je van plan bent een afbeelding toe te voegen in de agent.",
        "**3. Bewerk de markdown.** Corrigeer productnamen, verwijder storende footer/juridische regels, voeg stack-beperkingen toe (“Next.js App Router, TypeScript, Tailwind” of “Replit web app met …”), en vermeld **niet-doelen** (geen authenticatie, alleen mock-data). Sla op als een bestand in het project wanneer de tool een workspace-bestandssysteem ondersteunt.",
        "**4. Sla de screenshot op wanneer deze verschijnt.** Download de afbeelding van de volledige pagina. Als de opname mislukt, ga dan verder met de tekstprompt en noteer zelf visuele onbekenden – promptgeneratie is niet afhankelijk van de screenshot.",
        "**5. Brief Windsurf of Replit Agent.** Plak of voeg de opgeschoonde prompt (en afbeelding wanneer de tool afbeeldingen accepteert) toe. Vraag om een kort plan dat regio's aan bestanden koppelt, en implementeer dit vervolgens. Eerst structuur, dan polijsten."
      ],
      "bullets": [
        "Bewerkte markdown is beter dan een eenmalige chat-plakactie",
        "Expliciete niet-doelen voorkomen verrassende backends",
        "Acceptatiecontroles gekoppeld aan strings in de prompt",
        "Screenshot optioneel; tekst is de belangrijkste oplevering"
      ]
    },
    {
      "heading": "Windsurf Cascade: hoe de loop te draaien",
      "paragraphs": [
        "Open in Windsurf je project en gebruik Cascade met de opgeschoonde markdown (en optionele screenshot). Geef de voorkeur aan het plaatsen van de briefing in de repo – bijvoorbeeld `references/page-spec.md` – zodat Cascade een stabiel pad kan lezen in plaats van een lange herhaalde plakactie bij elke beurt.",
        "Begin met een vraag die alleen om een plan vraagt: lees de referentie, lijst componenten en bestanden op, schrijf nog geen code. Bevestig het plan en implementeer het vervolgens. Follow-ups moeten chirurgisch zijn – “match de H1-string in de specificatie,” “verklein de hero-afstand om overeen te komen met de screenshot” – niet “doe de hele pagina opnieuw.”",
        "Als Cascade geen afbeeldingen kan bijvoegen in je sessie, kopieer dan twee of drie visuele notities van de screenshot naar opsommingstekens (gevoel van inhoudsbreedte, kaartdichtheid, hero-uitsnede) onder een kop “Visuele notities” in de markdown. Tekst alleen is voldoende om te beginnen.",
        "Beschrijf Windsurf alleen als een AI-codeeromgeving met een agent-achtige chat (Cascade). Functies en UI-labels veranderen in de loop van de tijd; vertrouw op de huidige productdocumentatie voor exacte knopnamen."
      ]
    },
    {
      "heading": "Replit Agent: hoe de loop te draaien",
      "paragraphs": [
        "Open in een Replit-project de Agent (of agent-achtige chat voor je workspace) en plak de opgeschoonde LinkToPrompt export als de eerste briefing. Begin met stack en niet-doelen die overeenkomen met hoe je de Replit-app gestructureerd wilt hebben – taal, frameworks en “alleen mock-data.”",
        "Voeg de screenshot van de volledige pagina toe of upload deze wanneer de Agent UI afbeeldingen accepteert in je sessie. Vertel het dat de markdown wint voor tekst en sectievolgorde; de afbeelding wint voor spatiëring en visueel gewicht; verzin geen prijzen, getuigenissen of statistieken die niet in de prompt staan.",
        "Vraag om een sectieplan vóór generatie wanneer de Agent een planningsstap aanbiedt. Na de eerste poging, antwoord met een checklist van afwijkingen ten opzichte van de prompt in plaats van een vaag “maak het dichterbij.” Blijf itereren op één scherm totdat de acceptatiecontroles slagen.",
        "Beschrijf Replit Agent alleen in algemene termen als een AI-assistent binnen de workspace die projectbestanden kan bewerken. Exacte paneelnamen en mogelijkheden variëren; raadpleeg de huidige documentatie van Replit voor je plan."
      ]
    },
    {
      "heading": "Tips voor een goede iteratielus",
      "paragraphs": [
        "Scheid **structuur**-passes van **visuele**-passes. Match eerst koppen, CTA's en kaarttellingen met de markdown; pas vervolgens de spatiëring en kleur aan op basis van de screenshot. Het mengen van beide in elk bericht nodigt uit tot herschrijvingen van een werkende lay-out.",
        "Houd één bron van waarheid aan: het bewerkte LinkToPrompt-bestand. Wanneer de agent afdwaalt, plak dan alleen de niet-overeenkomende sectie en vermeld acceptatiecriteria – “Primair CTA-label komt overeen met de prompt,” “Zijbalk heeft vijf items vermeld in de herbouwsectie.”",
        "Stopcondities zijn belangrijk. Definieer “klaar” voordat je begint: nav-labels komen overeen, hero H1 komt overeen, sectievolgorde komt overeen, geen verzonnen statistieken. Breid die checklist uit met [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools).",
        "Eerlijke productlimieten: LinkToPrompt leest alleen openbare HTML; voert JavaScript-zware pagina's niet volledig uit; slaat URL's, prompts of screenshots niet server-side op; OpenAI verwerkt geëxtraheerde inhoud voor de tekstprompt; screenshots worden niet door LinkToPrompt naar OpenAI gestuurd."
      ],
      "bullets": [
        "Eén scherm per generatie indien mogelijk",
        "Plan → implementeer → checklist verschillen",
        "Eerst structuur, dan polijsten",
        "Controleer feiten uit de prompt voordat je de tekst live zet"
      ]
    },
    {
      "heading": "Gerelateerde workflows",
      "paragraphs": [
        "Specifieke @-mention gewoontes voor Cursor nodig? Zie [Hoe een website te klonen met Cursor](/blog/clone-website-with-cursor). Geef je de voorkeur aan GitHub Copilot in VS Code? Zie [Hoe een website te klonen met GitHub Copilot](/blog/clone-website-with-github-copilot). Geef je de voorkeur aan Claude Code met een gedeeld Windsurf-pad? Zie [Hoe een website te klonen met Claude Code](/blog/clone-website-with-claude-code).",
        "Bouw je liever in Lovable, Bolt of v0? Zie [Verander een website in een Lovable, Bolt of v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Wil je een invul-skelet vóór een agent? Zie [Web app kloon prompt: een copy-paste template](/blog/web-app-clone-prompt-template).",
        "Begin op elk moment opnieuw via [de homepage tool](/#tool) of blader door de [Blog](/blog) voor meer website-naar-prompt gidsen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kunnen Windsurf of Replit Agent de live URL niet gewoon openen?",
      "answer": "Je kunt een URL in de chat plakken, maar agents hebben nog steeds een betrouwbare paginabeschrijving nodig. LinkToPrompt zet een openbare URL om in een bewerkte markdown-briefing (en optionele screenshot) die je in verschillende sessies kunt hergebruiken."
    },
    {
      "question": "Moet de screenshot slagen?",
      "answer": "Nee. LinkToPrompt genereert de tekstprompt, zelfs als de screenshot niet beschikbaar is. Voeg de afbeelding toe wanneer je die hebt; ga anders verder met tekst en noteer zelf visuele hiaten."
    },
    {
      "question": "Welke LinkToPrompt-modus moet ik gebruiken voor Windsurf of Replit Agent?",
      "answer": "Gebruik Rebuild voor structuur en CTA's; Design voor tokens en visuele hiërarchie. Veel workflows voeren beide uit en voegen de secties samen tot één referentiebestand voordat de agent wordt geprompt."
    },
    {
      "question": "Is dit hetzelfde als het kopiëren van de branding van een andere site?",
      "answer": "Nee. Gebruik de workflow om de lay-out en structuur opnieuw op te bouwen voor je eigen project of om te leren. Vervang logo's, handelsmerken en onderscheidende merkmiddelen, tenzij je toestemming hebt."
    },
    {
      "question": "Werkt dit op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest openbare HTML en voert JavaScript van de pagina niet volledig uit, dus SPA's kunnen dun worden geëxtraheerd. Geef de voorkeur aan een statische marketing- of documentatie-URL, of voeg ontbrekende regio's handmatig toe voordat je de agent brieft."
    }
  ]
};

export default translation;
