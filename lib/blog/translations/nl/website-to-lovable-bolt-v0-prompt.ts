import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Lovable, Bolt & v0 Prompt vanaf elke website",
  "description": "Verander elke openbare website in een Lovable-, Bolt.new- of v0-rebuild-prompt plus een optionele schermvullende schermafbeelding en plak deze vervolgens in de builder. Gratis, geen login.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: website URL → Lovable / Bolt.new / v0 prompt + screenshot",
      "paragraphs": [
        "**TL;DR —** Een **website naar Lovable**, **Bolt.new**, of **v0** prompt begint op dezelfde manier: plak een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de homepage tool](/#tool)), kies **Rebuild** (of **Design**), stel de doeltool in, en kopieer de AI-klare markdown plus een **optionele volledige paginascreenshot**. Gebruik het voor landingspagina's, app-shells, dashboards of winkelpagina's. Een eenregelige vraag “kloon deze SaaS landingspagina” laat builders gissen; een bevroren **website-naar-prompt** briefing legt vast wat de openbare HTML daadwerkelijk toont. Als de afbeelding niet beschikbaar is, **werkt de tekstprompt nog steeds**.",
        "Houd de optionele volledige paginascreenshot ingeschakeld en download deze om naast de tekst toe te voegen wanneer de builder afbeeldingen accepteert – of leg vast met browsertools zoals in [maak gratis een screenshot van mijn website](/blog/full-page-website-screenshot-free).",
        "Liever een design/wireframe overdracht in Figma in plaats van een code builder? Zie [Website URL naar Figma prompt](/blog/website-to-figma-prompt). Breder multi-tool UI playbook: [Kloon een web-app UI met AI](/blog/clone-web-app-ui-with-ai). Landingspagina-gerichte URL overdracht: [Landingspagina prompt van een URL](/blog/landing-page-prompt-from-url).",
        "Een bestaande Lovable, Bolt, of v0 preview converteren naar een Next.js App Router repo? Gebruik de speciale [Lovable.dev naar Next.js conversieprompt](/blog/lovable-to-nextjs-prompt) gids – niet dit builder-plak artikel.",
        "Tool-specifieke diepgaande analyses: [Kloon een website met Bolt.new](/blog/clone-website-with-bolt); [Kloon een website met Lovable](/blog/clone-website-with-lovable); [Kloon een website met v0](/blog/clone-website-with-v0). Productspecificatie eerst: [Website naar PRD](/blog/website-to-prd-prompt). Winkelpagina's: [Herbouw een online winkel met Bolt of Lovable](/blog/rebuild-online-store-bolt-lovable). Eén sectie: [Kopieer een UI-sectie](/blog/copy-ui-section-from-website-ai). Cursor pad: [Kloon een website met Cursor](/blog/clone-website-with-cursor). Meer op de [Blog](/blog)."
      ]
    },
    {
      "heading": "Stap 1: Genereer de prompt (en optionele screenshot)",
      "paragraphs": [
        "Open [/#tool](/#tool). Plak een **openbare http(s) URL** waar de belangrijke tekst en lay-out verschijnen in de initiële HTML – marketingpagina's en documenten werken meestal beter dan zwaar client-rendered shells.",
        "Kies de modus **Rebuild this web app** wanneer je structuur, regio's en CTA's wilt. Kies **Copy the design** wanneer je voornamelijk kleuren, typografie en spatiëring wilt. Stel de doeltool in op **Lovable**, **Bolt**, of **v0** zodat de omkaderende tekst overeenkomt met die builder. Laat de optionele screenshot ingeschakeld als je van plan bent een visuele referentie toe te voegen.",
        "Genereer, en scan vervolgens de markdown: corrigeer productnamen, verwijder storende footer/juridische ruis, en voeg indien nodig één stackregel toe (“React + Tailwind,” “houd lay-out desktop-first”). Download de screenshot wanneer deze verschijnt. Als de afbeelding mislukt, **werkt de tekstprompt nog steeds** – generatie is niet afhankelijk van de screenshot."
      ],
      "bullets": [
        "Eén openbare referentie-URL per eerste poging",
        "Doeltool ingesteld op Lovable, Bolt, of v0 vóór generatie",
        "Bewerk de markdown voordat je deze in een builder plakt",
        "Screenshot optioneel; tekstprompt is de belangrijkste oplevering"
      ]
    },
    {
      "heading": "Stap 2: Wat te plakken in Lovable",
      "paragraphs": [
        "Plak in de chat van Lovable de **bewerkte LinkToPrompt export** als eerste bericht. Begin met een doel in één regel: “Herbouw dit enkele scherm als een demo met mock data; geen authenticatie.” Plak vervolgens het volledige markdown-blok.",
        "Als Lovable afbeeldingen accepteert in je sessie, voeg dan de gedownloade volledige paginascreenshot toe in **dezelfde** beurt. Vertel het: gebruik de tekst voor exacte strings en sectievolgorde; gebruik de afbeelding voor spatiëring en visueel gewicht; verzin geen prijzen, testimonials of metrics die niet in de prompt staan.",
        "Beperk de eerste vraag strak: één landingspagina of één app-scherm. Vraag Lovable om de secties op te sommen die het zal bouwen voordat de code wordt geschreven, en bevestig dit vervolgens. Volg op met verschillen (“Hero H1 moet overeenkomen met de prompt string,” “Feature grid heeft drie kaarten, geen vier”) in plaats van “maak het meer gelijkend.”"
      ]
    },
    {
      "heading": "Stap 3: Wat te plakken in Bolt",
      "paragraphs": [
        "Bolt werkt goed wanneer de prompt leest als een **productbrief**: schermnaam, gebruikersdoel, velden en primaire acties. Behoud de LinkToPrompt herbouw body, en voeg vervolgens twee korte regels toe: de stack die je wilt en expliciete niet-doelen (geen betalingen, geen live API's, alleen mock rijen).",
        "Plak de opgeschoonde prompt in de builder chat van Bolt. Voeg de screenshot toe wanneer de UI afbeeldingen toestaat; kopieer anders twee visuele notities van de opname naar opsommingstekens (gevoel van inhoudsbreedte, kaartdichtheid, hero-uitsnede).",
        "Vergelijk na de eerste generatie de navigatielabels en CTA-werkwoorden met de prompt. Antwoord met een checklist van afwijkingen in plaats van een volledige herschrijving. Voor design-token verfijning, genereer een kort Design-modus fragment van dezelfde URL en plak alleen de token-sectie – zie [Kopieer het design systeem van een website met AI](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Stap 4: Wat te plakken in v0",
      "paragraphs": [
        "v0 blinkt vaak uit bij **component-sized** prompts. Trim de LinkToPrompt export eerst tot de secties die je belangrijk vindt – hero, feature grid, pricing strip – in plaats van een lange multi-pagina dump in één bericht te plaatsen.",
        "Plaats designtokens bovenaan (primaire kleur hex indien aanwezig, lettertypefamilie, border radius). Plak in v0, voeg de screenshot toe indien beschikbaar, en vraag om een enkele React pagina of componentgroep die overeenkomt met de sectievolgorde in de tekst.",
        "Behandel v0 als een lay-outversneller: exporteer de code naar je repo, en los vervolgens responsieve hiaten en toegankelijkheid lokaal op. Itereer met lokale preview screenshots plus de originele prompt – niet door v0 te vragen de live URL van de concurrent “te openen” midden in de conversatie."
      ]
    },
    {
      "heading": "Voorbeeld van promptstructuur die builders volgen",
      "paragraphs": [
        "Voordat je plakt in Lovable, Bolt, of v0, vorm de LinkToPrompt export om tot een korte briefing die de builder kan uitvoeren. Een betrouwbaar skelet ziet er zo uit:"
      ],
      "bullets": [
        "Doel: één zin (“Herbouw dit enkele marketingscherm als een demo met mock data”)",
        "Stack: React + Tailwind (of waar de builder standaard mee werkt), geen authenticatie, geen live API's",
        "Niet-doelen: betalingen, admin, navigatie over meerdere pagina's buiten wat de prompt vermeldt",
        "Referentie: de opgeschoonde LinkToPrompt markdown (secties, CTA's, labels)",
        "Visueel: voeg de optionele volledige paginascreenshot toe wanneer de UI afbeeldingen accepteert",
        "Acceptatie: H1 komt overeen, CTA-werkwoorden komen overeen, sectievolgorde komt overeen, geen verzonnen statistieken"
      ]
    },
    {
      "heading": "Tips voor itereren zonder de referentie te verliezen",
      "paragraphs": [
        "Bewaar de opgeschoonde markdown in een bestand (`reference.md`) zodat elke follow-up dezelfde bron van waarheid citeert. Wanneer de builder afwijkt, plak dan alleen de niet-overeenkomende sectie – niet het hele document opnieuw – en vermeld acceptatiecriteria: “Primair CTA-label komt overeen met de prompt,” “Zijbalk heeft vijf items vermeld in de herbouwsectie.”",
        "Scheid **structuur** passes van **visuele** passes. Match eerst koppen, CTA's en kaarttellingen; pas vervolgens de spatiëring en kleur aan op basis van de screenshot. Het mengen van beide in elk bericht nodigt het model uit om een werkende lay-out te herschrijven.",
        "Eerlijke beperkingen: LinkToPrompt leest openbare HTML en draait geen JavaScript-zware apps volledig; het slaat je URL's, prompts of screenshots niet server-side op; OpenAI verwerkt geëxtraheerde inhoud voor de tekstprompt, en screenshots worden niet door LinkToPrompt naar OpenAI gestuurd. Voor een algemene engineering checklist na het plakken, gebruik [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Eén scherm per generatie indien mogelijk",
        "Structuur eerst, polijsten daarna",
        "Checklist-antwoorden zijn beter dan vage “maak het beter”",
        "Controleer feiten uit de prompt voordat je de tekst verzendt"
      ]
    },
    {
      "heading": "Gerelateerde workflows",
      "paragraphs": [
        "Specifieke builder-paden: [Kloon een website met Bolt.new](/blog/clone-website-with-bolt), [Kloon een website met Lovable](/blog/clone-website-with-lovable), [Kloon een website met v0](/blog/clone-website-with-v0), [Kloon een website met Base44](/blog/clone-website-with-base44). Een storefront of productraster bouwen? Zie [Herbouw een online winkel met Bolt of Lovable](/blog/rebuild-online-store-bolt-lovable). Bouwen in een lokale agent in plaats daarvan? Zie [Hoe een website te klonen met Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent), of [Gemini / Google AI Studio](/blog/clone-website-with-gemini). Een Lovable/Bolt/v0 app exporteren naar Next.js App Router? Zie [Lovable.dev naar Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt).",
        "Figma / wireframe pad: [Website URL naar Figma prompt](/blog/website-to-figma-prompt). Multi-tool UI kloon: [Kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai). Herbruikbaar skelet: [Web-app kloon prompt sjabloon](/blog/web-app-clone-prompt-template). Spec checklist: [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools). Gratis captures: [Volledige paginascreenshot van website](/blog/full-page-website-screenshot-free). Blader door de [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kan LinkToPrompt een Bolt.new of Lovable AI builder prompt genereren vanuit een website?",
      "answer": "Ja. Plak een openbare URL, stel de doeltool in op Lovable, Bolt, of v0, en kopieer de AI-klare markdown (plus een optionele volledige paginascreenshot). Dezelfde opgeschoonde tekst kan in elk van de drie builders worden geplakt."
    },
    {
      "question": "Is dit een Bolt.new / Lovable AI shop builder prompt?",
      "answer": "Dat kan. Gebruik de Rebuild-modus op een openbare winkel-, collectie- of product-URL, en plak deze vervolgens in Bolt of Lovable met mock-producten en zonder live afrekenen. Voor een winkelgerichte checklist, zie de online-winkelgids die in dit artikel is gelinkt."
    },
    {
      "question": "Heb ik de screenshot nodig voor Lovable, Bolt, of v0?",
      "answer": "Nee. De tekstprompt wordt op zichzelf gegenereerd. De volledige paginascreenshot is optionele visuele onderbouwing. Als de screenshot niet beschikbaar is, ga dan verder met de tekstprompt en noteer zelf eventuele visuele onbekenden."
    },
    {
      "question": "Hoe zet ik een Lovable.dev app om in een Next.js conversieprompt?",
      "answer": "Die workflow staat beschreven in de Lovable.dev naar Next.js conversieprompt gids: genereer een Rebuild-brief van de openbare preview-URL, plak deze vervolgens in Cursor (of een andere agent) en vraag om een App Router scaffold. Dit artikel behandelt het plakken in Lovable, Bolt, of v0 – niet het Next.js exportpad."
    },
    {
      "question": "Moet ik de Rebuild- of Design-modus gebruiken voor deze tools?",
      "answer": "Gebruik Rebuild wanneer je sectiestructuur, CTA's en componentregio's wilt. Gebruik Design wanneer je voornamelijk kleuren, typografie en spatiëring nodig hebt. Veel workflows voeren eerst Rebuild uit en plakken vervolgens een kort Design-fragment voor tokens."
    },
    {
      "question": "Zullen Lovable, Bolt, of v0 de live website voor mij ophalen?",
      "answer": "Vertrouw daar niet op. Plak de LinkToPrompt markdown (en voeg de screenshot toe wanneer je kunt) zodat de builder een bevroren pagina-vormige briefing heeft in plaats van een kale URL."
    },
    {
      "question": "Kan ik deze workflow gebruiken voor een winkel- of storefront-pagina?",
      "answer": "Ja, voor een enkele openbare productvermelding, collectie of winkel-landingspagina waar tekst in de HTML verschijnt. Beperk de eerste poging tot één scherm, gebruik mock-producten en prijzen uit de prompt, en sla live afrekenen over. Zie de speciale online-winkelgids voor Bolt en Lovable winkelprompts."
    },
    {
      "question": "Is dit hetzelfde als het pixel-perfect klonen van een concurrent?",
      "answer": "Nee. De workflow biedt een specificatiehulpmiddel voor het herbouwen met je eigen productidentiteit. Auteursrecht, handelsmerk en handelsstijl zijn nog steeds van toepassing op onderscheidende ontwerpen. Gebruik referenties voor leren en prototypen, tenzij je toestemming hebt."
    },
    {
      "question": "Wat als Bolt.new of Lovable testimonials of metrics verzint?",
      "answer": "Antwoord met een checklist: verwijder alle statistieken, prijzen of citaten die niet in de LinkToPrompt tekst staan. Geef de voorkeur aan “match de prompt strings” boven “maak het overtuigender.”"
    }
  ]
};

export default translation;
