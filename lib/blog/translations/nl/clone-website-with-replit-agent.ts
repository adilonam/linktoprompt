import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Kloon een website met Replit Agent (+ Screenshot)",
  "description": "Kloon een website met Replit Agent: plak een openbare URL in LinkToPrompt voor een AI-prompt plus een optionele schermvullende schermafbeelding, en bouw deze vervolgens opnieuw op in Replit. Gratis, geen login.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL → prompt + screenshot → Replit Agent",
      "paragraphs": [
        "**Short answer:** Om **clone a website with Replit Agent** te plakken, plakt u een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)), kopieert u de AI-ready tekstprompt en de optionele schermafbeelding van de volledige pagina, plakt u vervolgens dat overzicht in Replit Agent in uw Replit-project en herhalen. Gratis, geen login op LinkToPrompt. Als de schermafbeelding mislukt, wordt het bestand **text prompt still works**.",
        "LinkToPrompt haalt **public HTML** op, bouwt de tekstprompt op met OpenAI en kan een screenshot van een volledige pagina weergeven vanuit de screenshot-API. Schermafbeeldingen worden **not** verzonden naar OpenAI door LinkToPrompt. Replit Agent is de AI-assistent van Replit in de werkruimte die kan helpen bij het bewerken van projectbestanden. Exacte paneelnamen en planfuncties veranderen in de loop van de tijd, dus controleer de documenten van [Replit’s docs](https://docs.replit.com/)Replit voor uw account.",
        "Wilt u Windsurf Cascade in hetzelfde artikel? Zie de gecombineerde handleiding [Een website klonen met Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Liever Cursor bestand @-vermeldingen? Zie [Een website klonen met Cursor](/blog/clone-website-with-cursor). Liever Claude Code? Zie [Een website klonen met Claude Code](/blog/clone-website-with-claude-code)."
      ]
    },
    {
      "heading": "Waar is Replit Agent nuttig voor in deze workflow?",
      "paragraphs": [
        "Replit is een browsergebaseerde codeeromgeving waarin u apps kunt maken en herhalen zonder lokale instellingen. **Replit Agent** (indien beschikbaar in uw plan) werkt binnen die werkruimte: u beschrijft een doel en de agent helpt bij het wijzigen van projectbestanden in de richting van dat doel.",
        "Vertrouw voor een **reference site you do not own** niet op een kale chatbeurt “kloon deze URL”. Genereer eerst een LinkToPrompt-briefing uit de openbare HTML en plak vervolgens de bevroren markdown in Replit Agent, zodat labels, sectievolgorde en CTA-werkwoorden op de juiste plek blijven.",
        "Beschrijf Replit Agent alleen in algemene termen: de mogelijkheden en UI-labels variëren per abonnement en productupdates. Controleer de huidige agenttoegang en -limieten in de eigen documentatie van Replit voordat u een specifieke functie belooft."
      ],
      "bullets": [
        "Gehoste werkruimte: code bewerken en uitvoeren in Replit",
        "Agent helpt bij de implementatie vanuit een schriftelijke opdracht",
        "LinkToPrompt levert de geaarde referentieprijsverlaging",
        "Optioneel screenshot van volledige pagina voor visueel gewicht"
      ]
    },
    {
      "heading": "Auteursrecht en handelsmerken: herbouw patronen, geen merkmiddelen",
      "paragraphs": [
        "Gebruik een referentiesite voor **learn layout and information architecture** (sectievolgorde, hiërarchie, interactiepatronen) voor uw eigen product of om te leren. Verzend geen logo's, handelsmerken, bedrijfseigen illustraties of letterlijke marketingclaims van een ander bedrijf alsof deze van u zijn.",
        "In de praktijk: vervang merknamen en product-CTA’s door uw exemplaar; activa van derden buiten productie houden; gebruik nepgegevens in plaats van privé- of geverifieerde inhoud te schrappen. LinkToPrompt leest alleen **public HTML** en verleent geen rechten om de referentiesite te hergebruiken.",
        "Respecteer de voorwaarden van Replit en de servicevoorwaarden van de referentiesite. Herbouwen om te leren of voor sites waarvan u de eigenaar bent; behandel deze workflow niet als toestemming om pixel voor pixel een concurrent te kopiëren."
      ],
      "bullets": [
        "Herbouw de lay-out en IA voor uw project of leeropdracht",
        "Wissel uw branding, tekst en afbeeldingen in voordat u deze publiceert",
        "Sla pagina's met een betaalmuur, alleen inloggen of niet-openbare pagina's over",
        "Eén openbare URL per eerste Replit Agent-passage"
      ]
    },
    {
      "heading": "Stap voor stap: URL plakken → prompt (+ screenshot) → Replit Agent",
      "paragraphs": [
        "**1. Pick one public screen.** Kies een marketingpagina, documentenpagina of eenvoudige landings-URL waar koppen en CTA's in de initiële HTML verschijnen. Zware, door de client weergegeven shells kunnen dun worden geëxtraheerd omdat LinkToPrompt pagina JavaScript niet volledig uitvoert.",
        "**2. Generate in LinkToPrompt.** Open [/#tool](/#tool). Modus: **Rebuild this web app** voor regio's en CTA's, of **Copy the design** voor kleuren en type. Doel: **Generic**, **ChatGPT** of **Claude** (allemaal produceren ze plakklare slips). Houd de optionele schermafbeelding ingeschakeld als u van plan bent een afbeelding toe te voegen in Replit.",
        "**3. Edit the markdown.** Productnamen corrigeren, luidruchtige voettekst/juridische regels verwijderen, stapelbeperkingen toevoegen die overeenkomen met uw Replit-project (\"React + Vite\", \"Next.js App Router\", \"Alleen HTML/CSS\"), en lijst **non-goals** (geen auth, alleen nepgegevens).",
        "**4. Save the screenshot when it appears.** Download de afbeelding op volledige pagina. Als het vastleggen mislukt, ga dan verder met de tekstprompt. Het genereren van de prompt is niet afhankelijk van de schermafbeelding.",
        "**5. Brief Replit Agent.** Open Agent in uw Replit-project (of de chat in agentstijl voor uw werkruimte). Plak de schoongemaakte markdown. Als de sessie afbeeldingen accepteert, voeg dan de screenshot in dezelfde beurt toe. Vraag om een ​​kort plan dat regio's aan bestanden toewijst en implementeer vervolgens één scherm."
      ],
      "bullets": [
        "Een bewerkte prijsverlaging is beter dan een eenmalige chatpasta die je niet opnieuw kunt gebruiken",
        "Expliciete niet-doelen voorkomen verrassende backends en betalingsstromen",
        "Acceptatiecontroles zijn gekoppeld aan strings in de prompt",
        "Screenshot optioneel; tekst is het kernresultaat"
      ]
    },
    {
      "heading": "Copy-paste korte Replit Agent kan volgen",
      "paragraphs": [
        "Plak dit blok na uw opgeschoonde LinkToPrompt-export (of voeg de export samen onder “Referentiespecificatie”). Pas de stapellijn aan zodat deze overeenkomt met uw Replit-sjabloon.",
        "**Goal** — Bouw het enkele referentiescherm opnieuw op als een Replit demo met proefgegevens voor mijn product. Zorg ervoor dat de sectievolgorde en primaire CTA-labels overeenkomen met de referentiespecificatie. Bedenk geen prijzen, getuigenissen, beoordelingen, statistieken of beloningen.",
        "**Reference spec** — Plak hier de prijsverlaging LinkToPrompt Rebuild (en optioneel ontwerptoken). Beschouw het als normatief voor labels en hiërarchie.",
        "**Visual reference** — Als er een screenshot van een volledige pagina is bijgevoegd, gebruik deze dan alleen voor de afstand, uitlijning en visueel gewicht. Geef de voorkeur aan tekstreeksen uit de prijsverlaging als ze het niet eens zijn met OCR-gissingen.",
        "**Replit notes** — Werk binnen de bestaande stapel van dit project. Creëer gerichte bestanden voor secties; houd de eerste doorgang op één scherm. Geef de voorkeur aan nepgegevens en statische inhoud.",
        "**Non-goals** — Geen authenticatie, geen aanbieders van livebetalingen, geen kopiëren van logo's van derden of woordmerken met handelsmerken naar de gebruikersinterface.",
        "**Process** — (1) Maak een overzicht van bestanden en secties, (2) implementeer structuur en kopieer, (3) lijn de spatiëring uit met de schermafdruk, indien aanwezig, (4) stop en vat de mismatches samen met de acceptatielijst.",
        "**Acceptance checklist** — Primaire navigatielabels komen overeen met de specificaties; held H1 en primaire CTA komen overeen met de specificaties; aantal secties en volgordematch; geen verzonnen statistieken of getuigenissen; alleen eigen merk.",
        "Voor een langer invulskelet gebruikt u [Webapp-kloonprompt: een sjabloon voor kopiëren en plakken](/blog/web-app-clone-prompt-template). Zie [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools) voor stopvoorwaarden."
      ]
    },
    {
      "heading": "Tips voor iteratie in Replit Agent zonder de referentie te verliezen",
      "paragraphs": [
        "Scheid **structure** passen van **visual** passen. Kopteksten van de eerste wedstrijd, CTA's en kaarttellingen tot aan de prijsverlaging; pas vervolgens de afstand en kleur aan ten opzichte van de schermafbeelding. Het combineren van beide in elk bericht nodigt uit tot herschrijving van de werkindeling.",
        "Bewaar één bron van waarheid: het bewerkte LinkToPrompt-bestand in het Replit-project (bijvoorbeeld `references/page-spec.md`). Wanneer de agent afdwaalt, plakt u alleen het niet-overeenkomende gedeelte en vermeldt u acceptatiecriteria: 'Het primaire CTA-label komt overeen met de prompt', 'Functieraster bestaat uit drie kaarten, niet vier.'",
        "Als Agent geen afbeeldingen kan bijvoegen in uw sessie, kopieert u twee of drie visuele notities uit de schermafbeelding in opsommingstekens onder de kop 'Visuele notities' in de prijsverlaging. Alleen tekst is voldoende om te beginnen.",
        "Eerlijke productlimieten: LinkToPrompt leest alleen openbare HTML; voert JavaScript-zware pagina's niet volledig uit; slaat geen URL's, aanwijzingen of schermafbeeldingen op de server op; OpenAI verwerkt geëxtraheerde inhoud voor de tekstprompt; screenshots worden niet door LinkToPrompt naar OpenAI verzonden."
      ],
      "bullets": [
        "Eén scherm per generatie indien mogelijk",
        "Plan → implementeer → checklist verschillen",
        "Eerst structuur, daarna polijsten",
        "Controleer de feiten vanaf de prompt voordat u een kopie publiceert"
      ]
    },
    {
      "heading": "Gerelateerde werkstromen",
      "paragraphs": [
        "Agenten in IDE-stijl vergelijken? Zie [Een website klonen met Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Een website klonen met Cursor](/blog/clone-website-with-cursor), [Een website klonen met Claude Code](/blog/clone-website-with-claude-code), en [Kloon een website met GitHub Copilot](/blog/clone-website-with-github-copilot).",
        "Liever chatbouwers in plaats van een Replit werkruimte? Zie [Verander elke website in een Lovable, Bolt of v0 prompt](/blog/website-to-lovable-bolt-v0-prompt) of [Kloon een website met Base44](/blog/clone-website-with-base44).",
        "Begin op elk gewenst moment opnieuw vanaf [de startpaginatool](/#tool) of blader door de [Blog](/blog) voor meer website-naar-prompt-handleidingen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Hoe kloon ik een website met Replit Agent met behulp van een URL?",
      "answer": "Plak een openbare URL in LinkToPrompt, kies Opnieuw bouwen of Kopieer het ontwerp, kopieer de Markdown-prompt (en optioneel screenshot van de volledige pagina), plak in Replit Agent in uw Replit-project en herhaal vervolgens sectie voor sectie met antwoorden op de checklist."
    },
    {
      "question": "Kan Replit Agent in plaats daarvan gewoon de live URL openen?",
      "answer": "U kunt een URL in de chat plakken, maar agenten hebben nog steeds een betrouwbare paginabeschrijving nodig. LinkToPrompt verandert een openbare URL in een bewerkte markdown-briefing (en optioneel screenshot) die u tijdens sessies kunt hergebruiken."
    },
    {
      "question": "Moet de screenshot slagen?",
      "answer": "Nee. LinkToPrompt genereert de tekstprompt, zelfs als de schermafbeelding niet beschikbaar is. Voeg de afbeelding toe als je die hebt; ga anders verder met de tekst en noteer zelf de visuele hiaten."
    },
    {
      "question": "Welke LinkToPrompt-modus moet ik gebruiken voor Replit Agent?",
      "answer": "Gebruik Rebuild voor structuur en CTA’s; Ontwerp voor tokens en visuele hiërarchie. Veel workflows voeren beide uit en voegen de secties samen voordat ze in Replit Agent worden geplakt."
    },
    {
      "question": "Is LinkToPrompt gratis en heb ik een account nodig?",
      "answer": "LinkToPrompt is gratis te gebruiken in de browser zonder login. Het slaat geen URL's, aanwijzingen of schermafbeeldingen op de server op. Replit heeft zijn eigen account- en planvereisten. Controleer de documenten van Replit voor de beschikbaarheid van agenten in uw plan."
    },
    {
      "question": "Is dit hetzelfde als het kopiëren van de branding van een andere site?",
      "answer": "Nee. Gebruik de workflow om de lay-out en structuur voor uw eigen project of om te leren opnieuw in te richten. Vervang logo's, handelsmerken en onderscheidende merkmiddelen, tenzij u toestemming heeft."
    },
    {
      "question": "Zal dit werken op een JavaScript-zware SPA?",
      "answer": "LinkToPrompt leest openbare HTML en voert pagina JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of document-URL, of voeg ontbrekende regio's handmatig toe voordat u Replit Agent brieft."
    }
  ]
};

export default translation;
