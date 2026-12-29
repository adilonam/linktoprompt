import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website naar PRD: Productspecificatieprompt voor AI-bouwers",
  "description": "Website naar PRD: verander elke openbare web-app URL in een productspecificatieprompt plus optionele schermafbeelding van de volledige pagina – user stories, vereisten en acceptatiecriteria voor AI-bouwers.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Kort antwoord: website naar PRD vanuit een openbare URL",
      "paragraphs": [
        "Een **website naar PRD** workflow zet een openbare web-app of marketing-URL om in een **productspecificatieprompt** – probleemstelling, gebruikers, jobs-to-be-done, schermvereisten, datavelden en acceptatiecriteria – voordat je een AI-bouwer vraagt om code te schrijven. Plak de URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de tool op de homepage](/#tool)), genereer een AI-ready tekstprompt plus een **optionele schermafbeelding van de volledige pagina**, en vorm die export vervolgens om tot een PRD die de bouwer kan uitvoeren. Als de vastlegging mislukt, **werkt de tekstprompt nog steeds**.",
        "Dit is niet hetzelfde als een pixel-rebuild briefing. Rebuild-gidsen bevriezen labels en lay-out voor UI-klonen; een PRD bevriest de **productintentie** – voor wie het is, wat moet werken en wat buiten de scope valt – zodat Cursor, Claude, Copilot, Lovable, Bolt of v0 geen functies uitvinden op basis van alleen een mooie schermafbeelding.",
        "Begin met de basisprincipes van extractie in [Hoe een website om te zetten in een AI-prompt](/blog/turn-website-into-ai-prompt). Liever een structuuranalyse vóór de vereisten? Zie [Hoe een website te reverse-engineeren met AI](/blog/reverse-engineer-website-with-ai). Wanneer je klaar bent om de UI te coderen, ga dan verder met [Web-app kloon: kopieer elke UI met AI](/blog/clone-web-app-ui-with-ai), [Hoe een website te klonen met Cursor](/blog/clone-website-with-cursor), of [Website naar Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Specificatiediscipline na de PRD: [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Wanneer een PRD-prompt een rebuild-prompt verslaat",
      "paragraphs": [
        "Gebruik een **productspecificatieprompt** wanneer de live pagina een referentie is voor *wat het product doet*, niet een ontwerp dat je pixel voor pixel moet matchen. Typische gevallen: concurrentieanalyse voor je eigen roadmap, een marketingwebsite van een concurrent omzetten in backlog stories, of een AI-bouwer briefen voordat je een stack kiest.",
        "Blijf bij een rebuild of design export wanneer de getrouwheid van lay-out, CTA's en visuele hiërarchie het doel is – die paden worden behandeld in [landingspagina prompt voor AI-coderingstools](/blog/rebuild-landing-page-prompt) en [websitekleuren en -lettertypen kopiëren met AI](/blog/copy-website-design-system-ai).",
        "Eerlijke productbeperkingen blijven van toepassing: LinkToPrompt leest alleen **openbare HTML**, voert geen JavaScript-zware apps volledig uit en slaat geen URL's, prompts of schermafbeeldingen server-side op. Geef de voorkeur aan een openbare marketing-, prijs- of documentatie-URL waar de tekst in het initiële document verschijnt."
      ],
      "bullets": [
        "PRD eerst: onduidelijke scope, veel belanghebbenden, of greenfield rebuild in jouw merk",
        "Rebuild eerst: één scherm, sectievolgorde en labels nauwkeurig matchen",
        "Design eerst: tokens en visuele rollen zonder volledige producttaal",
        "Bewerk altijd de LinkToPrompt export voordat je het een PRD noemt"
      ]
    },
    {
      "heading": "Stap 1: Genereer de paginabriefing (+ optionele schermafbeelding)",
      "paragraphs": [
        "Open [/#tool](/#tool). Plak één **openbare http(s) URL**. Kies **Rebuild** wanneer je regio's, CTA's en veldachtige labels wilt; kies **Context** wanneer je voornamelijk leesbare tekst nodig hebt voor onderzoek. Stel de doelttool in op de bouwer die je vervolgens gaat briefen (Cursor, Lovable, Bolt, v0, ChatGPT, Claude, of generiek).",
        "Genereer, en scan vervolgens de markdown: corrigeer productnamen, verwijder storende voettekst/juridische regels en noteer ontbrekende regio's die client-rendered waren. Download de optionele schermafbeelding van de volledige pagina wanneer deze verschijnt – voeg deze later toe als visuele onderbouwing, niet als vervanging voor vereisten. Schermafbeeldingen worden niet door LinkToPrompt naar OpenAI gestuurd.",
        "Voor een producttour van ophalen → extraheren → genereren, zie [Hoe het werkt](/how-it-works). Voor gratis alternatieven voor vastlegging, zie [Gratis schermafbeelding van volledige websitepagina vanaf elke URL](/blog/full-page-website-screenshot-free)."
      ],
      "bullets": [
        "Eén URL / één primair scherm per eerste PRD-pass",
        "Bewerkte markdown is de bron van waarheid; de live site kan morgen veranderen",
        "Schermafbeelding optioneel; tekstprompt is vereist voor het PRD-skelet"
      ]
    },
    {
      "heading": "Stap 2: Vorm de export om tot een PRD-skelet",
      "paragraphs": [
        "Behoud de LinkToPrompt secties als **bewijs**, en herschrijf vervolgens de bovenkant van het document als een productspecificatie. Een betrouwbaar skelet ziet er zo uit:"
      ],
      "bullets": [
        "Probleem: één paragraaf over de gebruikerspijn die de pagina impliceert",
        "Gebruikers & taken: wie hier terechtkomt en wat ze proberen te voltooien",
        "In scope / out of scope: schermen, authenticatie, betalingen, admin – wees expliciet",
        "Functionele vereisten: genummerde gedragingen afgeleid van CTA's, formulieren en navigatie",
        "Inhoud & data: velden, lijsten, lege staten, alleen mock-data",
        "Niet-functioneel: stack, toegankelijkheid, responsieve breakpoints die je belangrijk vindt",
        "Acceptatiecriteria: checklist-strings gekoppeld aan de prompt (geen verzonnen metrics)",
        "Referentie: opgeschoonde LinkToPrompt markdown + optionele notitie voor bijgevoegde schermafbeelding"
      ]
    },
    {
      "heading": "Stap 3: Schrijf vereisten die AI-bouwers kunnen uitvoeren",
      "paragraphs": [
        "Vertaal zichtbare UI naar **testbare vereisten**, niet naar 'vibes'. “Primaire CTA start proefperiode” wordt “Label van primaire knop komt overeen met de referentiestring; klik opent `/signup` stub met mock-succes.” Formulieren worden veldlijsten: naam, type, verplicht, validatiehint.",
        "Verbied verzonnen social proof: als de referentie getuigenissen of statistieken toont die je niet zult verzenden, markeer ze dan als **plaatsaanduidingen om te vervangen** of **weg te laten in v1**. Vraag het model nooit om beoordelingen, gebruikersaantallen of prijzen te verzinnen.",
        "Noem bestands- of routegrenzen wanneer de bestemming een coderingsagent is: `app/page.tsx`, `components/hero.tsx`, `lib/mock-data.ts`. Builder-first tools (Lovable, Bolt, v0) geven de voorkeur aan producttaal en schermnamen boven bestandspaden – zie [Website naar Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt).",
        "Voor IDE-agents, sla de PRD op als `docs/prd-reference.md` en @-vermeld deze in [Cursor](/blog/clone-website-with-cursor) of [GitHub Copilot agent mode](/blog/clone-website-with-github-copilot). Een voltooide builder-preview later exporteren naar App Router? Zie [Lovable.dev naar Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Voorbeeld PRD-promptblok (invullen vanuit je export)",
      "paragraphs": [
        "Na opschoning, voeg een kort blok toe zoals het volgende, en plak vervolgens de LinkToPrompt body onder een `## Referentiepagina-extractie` kop:"
      ],
      "bullets": [
        "Doel: dit ene openbare scherm opnieuw bouwen als onze productdemo met mock-data",
        "Gebruikers: eerste keer bezoeker die het aanbod evalueert; taak = waarde begrijpen en de primaire CTA uitvoeren",
        "Buiten scope: authenticatie, facturering, live API's, admin, navigatie over meerdere pagina's buiten de vermelde links",
        "Stack: Next.js App Router, TypeScript, Tailwind (of je builder-standaard)",
        "Acceptatie: H1 en primaire CTA komen overeen met de referentiestrings; sectievolgorde komt overeen; geen verzonnen statistieken",
        "Visueel: gebruik de optionele schermafbeelding alleen voor spatiëring/gewicht wanneer bijgevoegd"
      ]
    },
    {
      "heading": "Controlelijst vóór overdracht aan een AI-bouwer",
      "paragraphs": [
        "Bevestig dat elke acceptatieregel overeenkomt met iets in de opgeschoonde extractie of je eigen productstem – niet met geschatte concurrentiemetrics. Bevestig dat niet-doelen twee keer verschijnen: één keer in de PRD-header en één keer in het eerste chatbericht aan de bouwer.",
        "Als de pagina voornamelijk een conversielanding is, voeg dan de conversiestructuur samen vanuit [Landingspagina prompt voor AI-coderingstools](/blog/rebuild-landing-page-prompt). Als je na de PRD nog steeds een invul-kloonskelet nodig hebt, gebruik dan [Web-app kloon prompt: een kopiëren-plakken sjabloon](/blog/web-app-clone-prompt-template).",
        "Stopcondities horen in hetzelfde bestand: wat 'klaar' betekent, wat niet te refactoren is, en welke tests of handmatige controles moeten worden uitgevoerd. Breid die laag uit met [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Gerelateerde workflows",
      "paragraphs": [
        "Overzicht extractie: [Hoe een website om te zetten in een AI-prompt](/blog/turn-website-into-ai-prompt). Structuuranalyse: [Reverse-engineer een website met AI](/blog/reverse-engineer-website-with-ai). UI-kloonpaden: [Web-app kloon](/blog/clone-web-app-ui-with-ai), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini).",
        "Bouwers: [Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt), [Lovable naar Next.js](/blog/lovable-to-nextjs-prompt). Chatcontext: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Gratis vastleggingen: [Schermafbeelding van volledige websitepagina](/blog/full-page-website-screenshot-free). Blader door de [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat betekent “website naar PRD”?",
      "answer": "Het betekent het omzetten van een openbare website of web-app URL in een prompt in de stijl van productvereisten – gebruikers, scope, vereisten en acceptatiecriteria – zodat een AI-bouwer je product kan implementeren in plaats van te gissen op basis van alleen een kale URL of schermafbeelding."
    },
    {
      "question": "Hoe verschilt een PRD-prompt van een rebuild-prompt?",
      "answer": "Een rebuild-prompt benadrukt lay-outregio's, labels en visuele hiërarchie voor het klonen van een scherm. Een PRD-prompt benadrukt productintentie, scope en testbare vereisten. Je begint vaak met dezelfde LinkToPrompt export en herschrijft de bovenkant van het document."
    },
    {
      "question": "Genereert LinkToPrompt automatisch een complete PRD?",
      "answer": "Nee. Het genereert een AI-ready paginabriefing vanuit openbare HTML plus een optionele schermafbeelding van de volledige pagina. Je vormt die briefing om tot PRD-secties en acceptatiecriteria voordat je deze aan een bouwer overhandigt."
    },
    {
      "question": "Heb ik de schermafbeelding nodig voor een website-naar-PRD workflow?",
      "answer": "Nee. De tekstprompt is voldoende om vereisten op te stellen. Voeg de optionele schermafbeelding toe wanneer je visuele onderbouwing wilt voor spatiëring en hiërarchie. Als de vastlegging mislukt, ga dan verder met de tekstprompt."
    },
    {
      "question": "Welke LinkToPrompt-modus moet ik gebruiken voor een PRD?",
      "answer": "Gebruik Rebuild wanneer CTA's, formulieren en sectiestructuur belangrijk zijn voor vereisten. Gebruik Context wanneer je voornamelijk leesbare paginabeschrijving nodig hebt voor onderzoek. Veel teams voeren Rebuild één keer uit en bewerken vervolgens de export tot PRD-koppen."
    },
    {
      "question": "Kan ik dit gebruiken voor geauthenticeerde productdashboards?",
      "answer": "LinkToPrompt haalt alleen openbare HTML op. Voor apps die alleen met login werken, gebruik je een openbare marketing- of documentatie-URL, of plak je de ontbrekende regio's zelf in de PRD."
    },
    {
      "question": "Zal de AI metrics of getuigenissen verzinnen in de PRD?",
      "answer": "Dat zou kunnen, tenzij je het verbiedt. Vermeld dat statistieken, prijzen en citaten moeten komen uit de opgeschoonde referentie of je eigen goedgekeurde tekst – en verwijder alles wat tijdens de beoordeling is verzonnen."
    }
  ]
};

export default translation;
