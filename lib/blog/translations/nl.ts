import type { BlogLocaleTranslations } from "./types";

const translations: BlogLocaleTranslations = {
  "clone-web-app-ui-with-ai": {
    title: "Webapp-kloon: kopieer elke gebruikersinterface met AI (prompt + screenshot)",
    description: "Kloon de gebruikersinterface van een webapp met AI: verander een openbare URL in een herbouwprompt plus een optionele schermafbeelding van een volledige pagina en plak deze vervolgens in Cursor, Copilot, v0, Lovable of Bolt. Tekst werkt als het vastleggen mislukt.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Kort antwoord: webapp kloon / kopieer elke gebruikersinterface van een URL",
        paragraphs: ["Een **web app clone** waarmee je **copy any UI with AI** kunt beginnen door een openbare URL om te zetten in een herbouwopdracht en vervolgens die bevroren specificatie in Cursor, GitHub Copilot, v0, Lovable of Bolt te plakken. Een vaag ‘laat het op deze app lijken’ mislukt omdat modellen generieke kaarten en lay-outs bedenken; een **URL to prompt** plus een optionele schermvullende schermafbeelding geeft in plaats daarvan structuur, hiërarchie, labels en visuele basis."],
      },
      {
        heading: "Bereid de referentie voor voordat u erom vraagt",
        paragraphs: ["Kies eerst een **single screen**: dashboardhome, instellingenpaneel of introductiestap, niet een heel product. LinkToPrompt leest openbare HTML en voert JS-zware shells niet volledig uit, dus kies een URL waar kritische kopie en structuur in het oorspronkelijke document verschijnen."],
      },
      {
        heading: "Cursor: bestanden, componenten en diffs",
        paragraphs: ["Cursor werkt het beste wanneer de prompt **file boundaries** definieert. Vraag in het eerste bericht om `components/sidebar.tsx`, `app/(dashboard)/page.tsx` en een `lib/mock-data.ts`. Plak de herbouwsectie LinkToPrompt als een omheind blok met de naam `reference spec`."],
      },
      {
        heading: "v0: snelle UI-generatie vanuit structuur",
        paragraphs: ["v0 geeft de voorkeur aan **component-level** uitvoer. Snijd de herbouwprompt in tot de held, het functieraster en één interactieve widget. Plaats ontwerpfiches bovenaan (primaire hex, lettertype, randradius). v0 zal nog steeds de spatiëring uitvinden, tenzij u “8px grid” citeert of tokenlijnen kopieert vanuit de ontwerpmodus."],
      },
      {
        heading: "Lovable en Bolt: full-stack-shells",
        paragraphs: ["Lovable en Bolt willen **product language**: gebruikersverhalen, datamodellen en schermen. Voer de uitvoer LinkToPrompt in als “Scherm: Instellingen” met velden opgesomd uit de HTML. Koppel elk veld aan het type en de validatiehints die u afleidt (e-mail, vereist, maximale lengte)."],
      },
      {
        heading: "HTML-regio's toewijzen aan componenten",
        paragraphs: ["Lees de LinkToPrompt-rebuild-uitvoer als een **region list**: header, belangrijkste oriëntatiepunten, terzijde, herhaalde kaartpatronen en vormclusters. Teken snel een doosdiagram op papier of in Excalidraw voordat u erom vraagt; agenten weerspiegelen uw ontleding."],
      },
      {
        heading: "Bekijk de checklist die door alle tools wordt gedeeld",
        paragraphs: ["Vergelijk **information architecture**: hetzelfde aantal primaire navigatie-items, dezelfde sectievolgorde, dezelfde kopniveaus. Typografische schaal en kleurrollen komen op de tweede plaats, maar zijn nog steeds van belang voor geloofwaardige klonen."],
      },
      {
        heading: "Gerelateerde werkstromen",
        paragraphs: ["Liever een structuurdemontage vóór het coderen? Zie [. Invulskelet nodig? Zie](/blog/reverse-engineer-website-with-ai)[.](/blog/web-app-clone-prompt-template)"],
      },
    ],
    faq: [
      {
        question: "Wat betekent hier ‘webapp-kloon’ of ‘kopieer een gebruikersinterface’ met AI?",
        answer: "Het betekent dat je een openbare URL omzet in een prompt voor opnieuw opbouwen plus een optionele schermgrootte van een volledige pagina, en vervolgens dat bevroren overzicht in Cursor, Copilot, v0, Lovable of Bolt plakt, waarbij je het model niet vraagt ​​om zonder hulp door de live site te bladeren.",
      },
      {
        question: "Kan ik elke gebruikersinterface van een openbare webapp met AI kopiëren?",
        answer: "U kunt een gestructureerde herbouwprompt genereren vanaf een openbare URL en deze gebruiken als specificatiehulpmiddel. LinkToPrompt leest alleen openbare HTML; onderscheidende merken, logo's en beschermde activa vereisen nog steeds uw eigen vervanging, tenzij u over rechten beschikt.",
      },
      {
        question: "Is het legaal om de gebruikersinterface van een andere site te klonen?",
        answer: "Openbare HTML helpt u bij het beschrijven van de lay-out voor leren en prototypen. Auteursrecht, handelsmerk en handelsopmaak zijn nog steeds van toepassing op onderscheidende ontwerpen. Gebruik klonen privé om te oefenen of met originele branding, tenzij je toestemming hebt.",
      },
      {
        question: "Waarom extraheert mijn JS-zware app slecht?",
        answer: "LinkToPrompt voert niet de volledige JavaScript-browseromgeving uit. Gebruik een statische marketing-URL, een documentenpagina of voeg een handmatige kopie toe voor ontbrekende regio's.",
      },
      {
        question: "Welke tool is het snelst voor een pixel-perfecte kopie?",
        answer: "Geen enkele garandeert pixelperfectie. v0 is snel voor componenten; Cursor is sterker voor geïntegreerde repo's. Verwacht handmatig polijsten voor afstand en responsief gedrag.",
      },
      {
        question: "Moet ik de Rebuild- of Design-modus gebruiken?",
        answer: "Herbouw voor componentstructuur en schermgebieden; Ontwerp voor tokens en visuele hiërarchie. Veel teams voeren beide uit en voegen de secties samen tot één hoofdprompt.",
      },
      {
        question: "Hoe voorkom ik oneindige AI-refactoren?",
        answer: "Vergrendel eerst de structuur en pas daarna de visuele aanpassingen toe. Definieer voltooide criteria (nav-labels komen overeen, held-CTA-tekst komt overeen) voordat u om kleur- of schaduwaanpassingen vraagt.",
      },
      {
        question: "Geeft LinkToPrompt zowel een prompt als een screenshot?",
        answer: "Ja. Elke run produceert een AI-ready tekstprompt uit openbare HTML. Een schermvullende schermafbeelding is optioneel en wordt naast de prompt weergegeven wanneer het vastleggen is gelukt. Als de schermafbeelding mislukt, werkt de tekstprompt nog steeds.",
      },
    ],
  },
  "clone-website-with-claude-code": {
    title: "Kloon een website met Claude-code (URL-prompt + screenshot)",
    description: "Kloon een website met Claude Code: verander een openbare URL in een AI-prompt + optioneel screenshot van een volledige pagina, en bouw vervolgens de lay-out opnieuw op voor uw eigen project in de repository.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Waarom Claude Code een bevroren paginaoverzicht nodig heeft",
        paragraphs: ["Het vragen van Claude-code om deze website te klonen vanaf een kale URL loopt vaak vast: de agent haalt de livepagina mogelijk niet op zoals u verwacht, of hij bedenkt de lay-out en de kopie. Een duidelijker pad is **URL → structured prompt (+ optional full-page screenshot) → ⟦B10⟧ Code**, zodat het model bevroren labels, sectievolgorde en visuele aanwijzingen krijgt voordat het uw opslagplaats bewerkt."],
      },
      {
        heading: "Auteursrecht en reikwijdte: herbouw de lay-out, geen merkitems",
        paragraphs: ["Behandel de verwijzing als **inspiration for structure** (sectievolgorde, hiërarchie en interactiepatronen) voor uw eigen product. Verzend geen logo's, handelsmerken, bedrijfseigen illustraties of woordelijke marketingclaims van een ander bedrijf alsof deze van u zijn."],
      },
      {
        heading: "Stap voor stap: URL naar prompt + screenshot voor Claude Code",
        paragraphs: ["**1. Pick one public screen.** Kies een marketingpagina, documentenpagina of eenvoudige landings-URL waar koppen en CTA's in de initiële HTML verschijnen. Zware, door de client weergegeven shells kunnen dun worden geëxtraheerd omdat LinkToPrompt pagina-JavaScript niet volledig uitvoert."],
      },
      {
        heading: "Kopieer en plak promptsjabloon voor Claude-code",
        paragraphs: ["Plak dit blok na uw opgeschoonde LinkToPrompt-export (of voeg de export samen onder de kop 'Referentiespecificatie'). Pas paden en stapel aan zodat deze bij uw repository passen."],
      },
      {
        heading: "Claude Code: hoe u de agent brieft",
        paragraphs: ["Open uw project in Claude Code. Plaats liever `references/page-spec.md` (en `references/page.png` indien beschikbaar) in de repository, zodat je de agent op stabiele paden kunt wijzen in plaats van elke beurt opnieuw te plakken."],
      },
      {
        heading: "Controleer de checklist voordat u de herbouw voltooid noemt",
        paragraphs: ["Vergelijk eerst **information architecture**: dezelfde primaire navigatielabels, dezelfde sectievolgorde, dezelfde kopniveaus als de opgeschoonde prompt. Controleer vervolgens de visuele hiërarchie aan de hand van de schermafbeelding op een bureaubladbreedte die u in de opdracht hebt genoemd."],
      },
    ],
    faq: [
      {
        question: "Kan Claude Code in plaats daarvan gewoon de live URL openen?",
        answer: "U kunt een URL in de chat plakken, maar agenten hebben nog steeds een betrouwbare paginabeschrijving nodig. LinkToPrompt verandert een openbare URL in een bewerkte markdown-briefing (en optioneel screenshot) waarvan je een versie in git kunt maken en deze in verschillende sessies kunt hergebruiken.",
      },
      {
        question: "Moet de screenshot slagen?",
        answer: "Nee. LinkToPrompt genereert de tekstprompt, zelfs als de schermafbeelding niet beschikbaar is. Voeg de afbeelding toe als je die hebt; ga anders verder met de tekst en noteer zelf de visuele hiaten.",
      },
      {
        question: "Welke LinkToPrompt-modus moet ik gebruiken met Claude-code?",
        answer: "Gebruik Rebuild voor structuur en CTA’s; Ontwerp voor tokens en visuele hiërarchie. Veel teams voeren beide uit en voegen de secties samen tot één referentiebestand voordat er om Claude Code wordt gevraagd.",
      },
      {
        question: "Zal dit werken op een JavaScript-zware SPA?",
        answer: "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of document-URL, of voeg ontbrekende regio's handmatig toe voordat u de agent informeert.",
      },
      {
        question: "Is het toegestaan om de branding van een andere site te kopiëren?",
        answer: "Nee. Gebruik de workflow om de lay-out en structuur voor uw eigen project of om te leren opnieuw in te richten. Vervang logo's, handelsmerken en onderscheidende merkmiddelen door uw eigen logo's, tenzij u daarvoor toestemming heeft.",
      },
    ],
  },
  "clone-website-with-cursor": {
    title: "Kloon een website met Cursor (Gratis URL → Prompt + Screenshot)",
    description: "Gratis URL-naar-prompt voor Cursor: plak een openbare website, ontvang een AI-ready prijsverlaging plus een optionele schermgrootte van de volledige pagina, sla beide op in de repository en bouw vervolgens één scherm opnieuw op met duidelijke acceptatiecriteria.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Kort antwoord: gratis URL → Cursor prompt (+ screenshot van volledige pagina)",
        paragraphs: ["Om **clone a website with ⟦B1⟧** (UI opnieuw op te bouwen – niet `git clone`), plakt u een openbare URL in [/](https://www.linktoprompt.com/)[, kiest u](/#tool)**Rebuild** (of **Design**), stelt u het doel in op **⟦B2⟧** en genereert u een **free URL-to-prompt** brief plus een **optional full-page screenshot**. Bewaar beide in de repository, @-vermeld ze en bouw één scherm opnieuw op met duidelijke acceptatiecriteria. Het vragen van Cursor om “deze website te klonen” vanaf een kale URL mislukt meestal: de agent vult gaten op met generieke lay-outs."],
      },
      {
        heading: "Wat u krijgt van een openbare URL",
        paragraphs: ["LinkToPrompt haalt openbare HTML op (met SSRF-controles), extraheert signalen zoals titel, meta/OG-tags, koppen, navigatielinks, knoppen, formulieren, zichtbare tekst binnen een budget, afbeeldingsalts, kleuren en gekoppelde lettertypen, en vraagt ​​OpenAI vervolgens om een ​​gepolijste prompt voor uw modus en doeltool vorm te geven."],
      },
      {
        heading: "Stap voor stap: URL naar Cursor prompt + screenshot",
        paragraphs: ["**1. Pick one screen.** Kies één openbare pagina (landingsheld, prijzen of instellingen) en niet een heel product. Open [en plak de URL.](/#tool)"],
      },
      {
        heading: "Hoe u Cursor brieft, zodat de kloon op rails blijft",
        paragraphs: ["Naam **file boundaries** vooraan: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Plak of @-bevestig de herbouwsectie LinkToPrompt als een omheinde `reference spec`. Vertel Cursor dat de prijsverlaging normatief is voor **labels and section order**; de schermafbeelding (indien bijgevoegd) is normatief voor **spacing, alignment, and visual weight** en verbiedt het verzinnen van getuigenissen, statistieken of prijzen die niet in de tekst voorkomen."],
      },
      {
        heading: "Herbouw versus ontwerpmodus binnen een Cursor-thread",
        paragraphs: ["Voer **Rebuild** uit als u componentregio's en CTA-kopie nodig heeft. Voer **Design** uit wanneer de eerste passage er structureel goed uitziet, maar kleuren, typerollen of spatiëring niet kloppen. Plak vervolgens een kort tokenblok in dezelfde Cursor-thread. Veel teams voegen beide exports samen in één `page-spec.md` voordat ze om code vragen."],
      },
      {
        heading: "Bekijk de checklist voordat u de kloon klaar noemt",
        paragraphs: ["Vergelijk **information architecture**: dezelfde primaire navigatielabels, dezelfde sectievolgorde, dezelfde kopniveaus als de opgeschoonde prompt. Controleer vervolgens de visuele hiërarchie aan de hand van de schermafbeelding op een bureaubladbreedte die u in de opdracht hebt genoemd."],
      },
      {
        heading: "Gerelateerde werkstromen",
        paragraphs: ["Liever andere makelaars? Zie [,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[of](/blog/clone-website-with-windsurf-replit-agent)[. Lovable, Bolt of v0 inbouwen? Zie](/blog/clone-website-with-gemini)[. Een voorbeeld Lovable/Bolt/v0 verplaatsen naar App Router? Zie](/blog/website-to-lovable-bolt-⟦B3⟧-prompt)[. Uw eigen site moderniseren? Zie](/blog/lovable-to-nextjs-prompt)[.](/blog/redesign-website-with-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "Hoe kloon ik een website met Cursor (versus het klonen van een git-repository)?",
        answer: "Het klonen van een website in Cursor betekent het opnieuw opbouwen van een openbare pagina vanaf een gestructureerde prompt, en niet het uitvoeren van git clone. Genereer een URL-naar-prompt-briefing (en optioneel screenshot) met LinkToPrompt, sla deze op in uw opslagplaats, @-vermeld deze en vraag Cursor om één scherm met duidelijke acceptatiecriteria te implementeren.",
      },
      {
        question: "Wat is een Cursor kloonprompt of websitekloonprompt?",
        answer: "Het is een bevroren, AI-ready markdown-briefing (plus een optionele schermvullende schermafbeelding) die de labels, secties en lay-out van een openbare pagina beschrijft, zodat Cursor het scherm kan kopiëren/herbouwen zonder te raden op basis van een kale URL.",
      },
      {
        question: "Kan Cursor de live URL openen in plaats van LinkToPrompt te gebruiken?",
        answer: "Je kunt een URL in de chat plakken, maar Cursor heeft nog steeds een betrouwbare paginabeschrijving nodig. LinkToPrompt verandert een openbare URL in een bewerkte markdown-briefing (en optioneel screenshot), waarvan je de versie consistent in git en @-mention kunt gebruiken.",
      },
      {
        question: "Moet de screenshot slagen voor de Cursor workflow?",
        answer: "Nee. LinkToPrompt genereert de tekstprompt, zelfs als de schermafbeelding niet beschikbaar is. Voeg de afbeelding toe als je die hebt; ga anders verder met de tekst en noteer zelf de visuele hiaten.",
      },
      {
        question: "Welke LinkToPrompt-modus moet ik gebruiken voor het klonen in Cursor?",
        answer: "Gebruik Rebuild voor structuur en CTA’s; Ontwerp voor tokens en visuele hiërarchie. Veel teams voeren beide uit en voegen de secties samen tot één referentiebestand voordat Cursor wordt gevraagd.",
      },
      {
        question: "Zal dit werken op een JavaScript-zware SPA?",
        answer: "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of document-URL, of voeg ontbrekende regio's handmatig toe voordat u Cursor brieft.",
      },
      {
        question: "Is het legaal om het ontwerp van een andere site in Cursor te klonen?",
        answer: "Het gebruik van een openbare pagina als leer- of prototypespecificatie is gebruikelijk, maar auteursrecht, handelsmerk en handelsopmaak zijn nog steeds van toepassing. Herbouw met uw eigen branding, tenzij u toestemming heeft om onderscheidende ontwerpen of middelen opnieuw te gebruiken.",
      },
      {
        question: "Geeft LinkToPrompt zowel een prompt als een screenshot voor Cursor?",
        answer: "Ja. U krijgt een AI-ready tekstprompt van openbare HTML en een optioneel screenshot van een volledige pagina om te downloaden. Als de schermafbeelding niet beschikbaar is, werkt de tekstprompt nog steeds voor @-mention-workflows in Cursor.",
      },
    ],
  },
  "clone-website-with-gemini": {
    title: "Kloon een website met Gemini / Google AI Studio",
    description: "Kloon een website met Gemini: plak een URL in LinkToPrompt, kopieer de AI-prompt en een optionele schermvullende schermafbeelding en bouw deze vervolgens opnieuw op in Gemini of AI Studio.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Kort antwoord: URL naar prompt en vervolgens Gemini",
        paragraphs: ["Om **clone a website with ⟦B1⟧** (of Google AI Studio / Gemini CLI) te gebruiken met een URL-naar-prompt-workflow: plak een openbare URL in [(of](https://www.linktoprompt.com/)[), kopieer de gegenereerde AI-ready tekstprompt en optionele schermvullende schermafbeelding, geef beide vervolgens aan Gemini en vraag deze om één scherm voor uw eigen product opnieuw op te bouwen. Een kaal bericht \"kloon deze site\" laat het model de labels en lay-out raden; een bevroren opdracht houdt het op de grond.](/#tool)"],
      },
      {
        heading: "Auteursrecht en handelsmerken: herbouw patronen, geen merkmiddelen",
        paragraphs: ["Gebruik een referentiesite voor **learn layout and information architecture** (sectievolgorde, hiërarchie, interactiepatronen) voor uw eigen product. Verzend geen logo's, handelsmerken, bedrijfseigen illustraties of woordelijke marketingclaims van een ander bedrijf alsof deze van u zijn."],
      },
      {
        heading: "Stap voor stap: plak URL → prompt (+ screenshot) → Gemini",
        paragraphs: ["**1. Pick one public screen.** Kies een marketingpagina, documentenpagina of eenvoudige landings-URL waar koppen en CTA's in de initiële HTML verschijnen. Zware, door de client weergegeven shells kunnen dun worden geëxtraheerd omdat LinkToPrompt pagina-JavaScript niet volledig uitvoert."],
      },
      {
        heading: "Gemini-app, Google AI Studio en Gemini CLI",
        paragraphs: ["**⟦B1⟧ app** — Plak de sectie LinkToPrompt opnieuw opbouwen en voeg vervolgens de schermafbeelding van de volledige pagina toe als uw chat afbeeldingen ondersteunt. Leid met instructies: behandel de prijsverlaging als normatief voor labels en sectievolgorde; gebruik de afbeelding voor de afstand en het visuele gewicht; verbied het bedenken van getuigenissen, statistieken of prijzen die niet in de tekst staan."],
      },
      {
        heading: "Copy-paste briefing Gemini kan volgen",
        paragraphs: ["Plak dit blok na uw opgeschoonde LinkToPrompt-export (of voeg de export samen onder “Referentiespecificatie”). Pas de stapel en paden aan zodat ze bij uw project passen."],
      },
      {
        heading: "Tips voor een goede iteratielus",
        paragraphs: ["Scheid **structure** passen van **visual** passen. Kopteksten van de eerste wedstrijd, CTA's en kaarttellingen tot aan de prijsverlaging; pas vervolgens de afstand en kleur aan ten opzichte van de schermafbeelding. Het combineren van beide in elk bericht nodigt uit tot herschrijving van de werkindeling."],
      },
      {
        heading: "Gerelateerde werkstromen",
        paragraphs: ["Liever een IDE-agent in plaats van chatten? Zie [of](/blog/clone-website-with-cursor)[. Liever Claude Code of Windsurf? Zie](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "Kan Gemini in plaats daarvan gewoon de live URL openen?",
        answer: "U kunt een URL in de chat plakken wanneer er browse- of ophaalfuncties beschikbaar zijn, maar de resultaten variëren per product en beleid. LinkToPrompt verandert een openbare URL in een bewerkte prijsopgave (en optioneel screenshot) die u consistent kunt hergebruiken in Gemini app-, AI Studio- of CLI-sessies.",
      },
      {
        question: "Moet de screenshot slagen?",
        answer: "Nee. LinkToPrompt genereert de tekstprompt, zelfs als de schermafbeelding niet beschikbaar is. Voeg de afbeelding toe als je die hebt; ga anders verder met de tekst en noteer zelf de visuele hiaten.",
      },
      {
        question: "Welke LinkToPrompt-modus moet ik gebruiken voor Gemini?",
        answer: "Gebruik Rebuild voor structuur en CTA’s; Ontwerp voor tokens en visuele hiërarchie; Context wanneer u alleen paginatekst nodig heeft voor analyse. Bij veel workflows wordt Rebuild en Design uitgevoerd, waarna de secties worden samengevoegd voordat ze in Gemini worden geplakt.",
      },
      {
        question: "Verschilt Google AI Studio van de app Gemini voor deze workflow?",
        answer: "Beiden kunnen een geplakte LinkToPrompt-briefing accepteren. AI Studio wordt vaak gebruikt voor langere gestructureerde aanwijzingen en iteratie; de Gemini-app is handig voor snelle multimodale chats wanneer afbeelding bijvoegen beschikbaar is. De opdracht en acceptatiechecklist blijven hetzelfde.",
      },
      {
        question: "Is dit hetzelfde als het kopiëren van de branding van een andere site?",
        answer: "Nee. Gebruik de workflow om de lay-out en structuur voor uw eigen project of om te leren opnieuw in te richten. Vervang logo's, handelsmerken en onderscheidende merkmiddelen, tenzij u toestemming heeft.",
      },
      {
        question: "Zal dit werken op een JavaScript-zware SPA?",
        answer: "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of document-URL, of voeg ontbrekende regio's handmatig toe voordat u Gemini brieft.",
      },
    ],
  },
  "clone-website-with-github-copilot": {
    title: "Een website klonen met GitHub Copilot (Agentmodus)",
    description: "Kloon een website met GitHub Copilot agentmodus in VS Code: plak een URL in LinkToPrompt, kopieer de prompt (+ optioneel screenshot) en herhaal vervolgens in Copilot.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Kort antwoord: URL naar prompt en vervolgens Copilot agentmodus",
        paragraphs: ["Om **clone a website with ⟦B3⟧ ⟦B1⟧ (agent mode)** een URL-naar-prompt-workflow te gebruiken: plak een openbare URL in [(of](https://www.linktoprompt.com/)[), kopieer de gegenereerde AI-ready tekstprompt en optionele schermvullende schermafbeelding, geef deze artefacten vervolgens aan Copilot in](/#tool)**agent mode** in VS Code en herhaal. Een kale 'kloon deze site'-chat laat de agent de labels en lay-out raden; een bevroren opdracht houdt het op de grond."],
      },
      {
        heading: "Auteursrecht en handelsmerken: herbouw patronen, geen merkmiddelen",
        paragraphs: ["Gebruik een referentiesite voor **learn layout and information architecture** (sectievolgorde, hiërarchie, interactiepatronen) voor uw eigen product. Verzend geen logo's, handelsmerken, bedrijfseigen illustraties of woordelijke marketingclaims van een ander bedrijf alsof deze van u zijn."],
      },
      {
        heading: "Stap voor stap: plak URL → prompt (+ screenshot) → Copilot",
        paragraphs: ["**1. Pick one public screen.** Kies een marketingpagina, documentenpagina of eenvoudige landings-URL waar koppen en CTA's in de initiële HTML verschijnen. Zware, door de client weergegeven shells kunnen dun worden geëxtraheerd omdat LinkToPrompt pagina-JavaScript niet volledig uitvoert."],
      },
      {
        heading: "GitHub Copilot agentmodus: hoe de lus wordt uitgevoerd",
        paragraphs: ["Open in VS Code de chatweergave Copilot en selecteer **Agent** in de vervolgkeuzelijst Agents/modus (labels kunnen veranderen; controleer de huidige GitHub Copilot documenten als uw gebruikersinterface verschilt). De Agent-modus is gebouwd voor werken in meerdere stappen: het kan de werkruimte doorzoeken, bestandsbewerkingen voorstellen en terminalopdrachten uitvoeren die u goedkeurt totdat de taak is voltooid of u deze omleidt."],
      },
      {
        heading: "Tips voor een goede iteratielus",
        paragraphs: ["Scheid **structure** passen van **visual** passen. Kopteksten van de eerste wedstrijd, CTA's en kaarttellingen tot aan de prijsverlaging; pas vervolgens de afstand en kleur aan ten opzichte van de schermafbeelding. Het combineren van beide in elk bericht nodigt uit tot herschrijving van de werkindeling."],
      },
      {
        heading: "Gerelateerde werkstromen",
        paragraphs: ["Geeft u de voorkeur aan Cursor-specifieke @-mention-gewoonten? Zie [. Liever Claude Code of Windsurf? Zie](/blog/clone-website-with-cursor)[en](/blog/clone-website-with-claude-code)[. Liever Gemini? Zie](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "Kan Copilot in plaats daarvan gewoon de live URL openen?",
        answer: "U kunt een URL in de chat plakken, maar agenten hebben nog steeds een betrouwbare paginabeschrijving nodig. LinkToPrompt verandert een openbare URL in een bewerkte markdown-briefing (en optioneel screenshot) die je in git kunt versien en consistent kunt bijvoegen.",
      },
      {
        question: "Moet de screenshot slagen?",
        answer: "Nee. LinkToPrompt genereert de tekstprompt, zelfs als de schermafbeelding niet beschikbaar is. Voeg de afbeelding toe als je die hebt; ga anders verder met de tekst en noteer zelf de visuele hiaten.",
      },
      {
        question: "Welke LinkToPrompt-modus moet ik gebruiken voor de Copilot-agentmodus?",
        answer: "Gebruik Rebuild voor structuur en CTA’s; Ontwerp voor tokens en visuele hiërarchie. Veel workflows voeren beide uit en voegen de secties samen tot één referentiebestand voordat Copilot wordt gevraagd.",
      },
      {
        question: "Is dit hetzelfde als het kopiëren van de branding van een andere site?",
        answer: "Nee. Gebruik de workflow om de lay-out en structuur voor uw eigen project of om te leren opnieuw in te richten. Vervang logo's, handelsmerken en onderscheidende merkmiddelen, tenzij u toestemming heeft.",
      },
      {
        question: "Zal dit werken op een JavaScript-zware SPA?",
        answer: "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of document-URL, of voeg ontbrekende regio's handmatig toe voordat u Copilot brieft.",
      },
    ],
  },
  "clone-website-with-lovable": {
    title: "Kloon een website met Lovable (URL → Lovable Prompt + screenshot)",
    description: "Kloon een website met Lovable: plak een openbare URL in LinkToPrompt, genereer een Lovable-ready Markdown-prompt plus een optionele schermvullende schermafbeelding en bouw vervolgens sectie voor sectie opnieuw op in lovable.dev.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Kort antwoord: URL → Lovable prompt (+ screenshot)",
        paragraphs: ["Om **clone a website with ⟦B2⟧** (lovable.dev) te gebruiken, plakt u een openbare URL in [(of](https://www.linktoprompt.com/)[), kiest u modus](/#tool)**Rebuild this web app** of **Copy the design**, stelt u het doelgereedschap in op **⟦B3⟧** en kopieert u vervolgens de AI-ready Markdown-prompt. Plak dat overzicht in Lovable en voeg optioneel de schermafbeelding van LinkToPrompt toe in dezelfde chatbeurt voor een betrouwbare lay-out. Herhaal sectie voor sectie (navbar, hero, prijzen, dashboard), houd de productregels in Lovable Knowledge wanneer het project dit ondersteunt, en verfijn vervolgens met antwoorden op de checklist - niet de vage vraag 'maak het dichterbij'."],
      },
      {
        heading: "Waarom een ​​speciale Lovable-workflow beter is dan een vage “kloon deze URL”",
        paragraphs: ["Lovable is sterk in chatgestuurde app- en landingshells. Het crawlt niet op betrouwbare wijze een live concurrent tijdens de chat. Door het een LinkToPrompt exportstructuur, CTA-strings en een optionele afbeelding van een volledige pagina te geven, verandert “maak zoiets als dit” in een gefundeerde herbouwopdracht."],
      },
      {
        heading: "Stap voor stap: plak de URL → Lovable prompt → opnieuw opbouwen",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Open [. Gebruik een pagina waarvan de kritische kopie in de initiële HTML staat, en niet een dashboard dat alleen bedoeld is om in te loggen.](/#tool)"],
      },
      {
        heading: "Tips voor sectie-voor-sectie-aanwijzingen voor Lovable",
        paragraphs: ["Leid met een doel van één regel en vervolgens het blok LinkToPrompt Herbouwen (en optioneel ontwerp). Voorbeeld: \"Herbouw dit enkele marketingscherm als demo met nepgegevens. Reageer + Tailwind. Geen authenticatie. Verzin geen getuigenissen, statistieken of prijzen.\""],
      },
      {
        heading: "Lovable Kennis- en contexttips",
        paragraphs: ["Beschouw Lovable Kennis (of andere hardnekkige projectinstructies) als de plaats voor **durable constraints**: stapeling, mock-dataregels, merkstem en “verzin nooit sociaal bewijs.” Bewaar de **page-specific** LinkToPrompt-export in de chat (of een vastgezet bestand), zodat de kennis kort blijft en herbruikbaar is op verschillende schermen."],
      },
      {
        heading: "Eerlijke beperkingen",
        paragraphs: ["LinkToPrompt luidt **public HTML only**. Auth-gated pagina's, betaalmuren en localhost-URL's vallen buiten het bereik. JavaScript-zware SPA's kunnen weinig extraheren omdat pagina-JS niet volledig wordt uitgevoerd. Geef de voorkeur aan een statische marketing- of document-URL, of voeg ontbrekende regio's handmatig toe voordat u deze in Lovable plakt."],
      },
    ],
    faq: [
      {
        question: "Hoe kloon ik een website met Lovable met behulp van een URL?",
        answer: "Plak een openbare URL in LinkToPrompt, kies Opnieuw bouwen of Kopieer het ontwerp, stel het doelgereedschap in op Lovable, kopieer de Markdown-prompt (en optioneel schermvullende schermafbeelding), plak in Lovable en herhaal vervolgens sectie voor sectie met antwoorden op de checklist.",
      },
      {
        question: "Wat is een lovable.dev-websitekloonprompt?",
        answer: "Het is een AI-ready Markdown-overzicht – structuur, labels en lay-outaanwijzingen uit openbare HTML – optioneel gecombineerd met een schermvullende schermafbeelding. Je plakt die bevroren opdracht in Lovable in plaats van te hopen dat het model tijdens de chat door de live site kan bladeren.",
      },
      {
        question: "Moet ik het ontwerp opnieuw opbouwen of kopiëren voor Lovable?",
        answer: "Gebruik Rebuild voor sectievolgorde, regio's en CTA's. Gebruik Kopieer het ontwerp voor kleuren, tekst en spatiëring. Veel workflows voeren beide uit en voegen de secties samen voordat ze in Lovable worden geplakt.",
      },
      {
        question: "Moet ik de schermafbeelding van de volledige pagina toevoegen in Lovable?",
        answer: "Nee. De tekstprompt wordt zelf gegenereerd uit openbare HTML. Door de schermafbeelding in dezelfde chatbeurt Lovable bij te voegen, wordt de lay-out betrouwbaarder wanneer het vastleggen slaagt. Als de afbeelding niet beschikbaar is, gaat u verder met de tekstprompt.",
      },
      {
        question: "Hoe moet ik Lovable Kennis gebruiken met een LinkToPrompt export?",
        answer: "Zet duurzame regels in Knowledge (stapel, nepgegevens, geen verzonnen getuigenissen). Houd de paginaspecifieke LinkToPrompt-prijsverlaging in de chat aan, zodat elk scherm geaard blijft zonder kennis op te blazen.",
      },
      {
        question: "Zal dit werken op een SPA- of auth-gated pagina die veel JavaScript bevat?",
        answer: "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geauthenticeerde pagina's vallen buiten het bereik. Geef de voorkeur aan een openbare marketing- of document-URL, of voeg ontbrekende regio's handmatig toe.",
      },
      {
        question: "Is dit hetzelfde als de vergelijkingsgids Bolt / Lovable / v0?",
        answer: "Nee. Die gids vergelijkt Bolt, Lovable en v0 voor het bouwen van apps en winkels. Dit artikel is een speciale Lovable-workflow: LinkToPrompt → Lovable-prompt (+ screenshot) → sectie-iteratie → optionele Next.js-overdracht.",
      },
    ],
  },
  "clone-website-with-v0": {
    title: "Kloon een website met v0 (URL → v0 Prompt + screenshot)",
    description: "Kloon een website met v0: plak een openbare URL in LinkToPrompt, genereer een v0-ready Markdown-prompt plus een optionele schermvullende schermafbeelding, en bouw vervolgens opnieuw op met Tailwind en shadcn/ui.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Kort antwoord: URL → v0 prompt (+ screenshot)",
        paragraphs: ["Om **clone a website with ⟦B2⟧** (de UI-generator van Vercel) te plakken, plakt u een openbare URL in [(of](https://www.linktoprompt.com/)[), kiest u modus](/#tool)**Rebuild this web app** of **Copy the design**, stelt u het doelgereedschap in op **⟦B3⟧** en kopieert u vervolgens de AI-ready Markdown-prompt. Plak dat overzicht in v0 en voeg optioneel de schermafbeelding van LinkToPrompt toe in hetzelfde promptvak voor een betrouwbare lay-out. Herhaal sectie voor sectie (navbar, hero, prijzen, dashboard) met Tailwind + shadcn/ui en exporteer of installeer vervolgens naar een Next.js App Router-project."],
      },
      {
        heading: "Waarom een ​​speciale v0-workflow beter is dan een vage “kloon deze URL”",
        paragraphs: ["v0 is sterk in een gebruikersinterface op componentgrootte met de standaardwaarden Tailwind en shadcn/ui. Het crawlt niet op betrouwbare wijze een live concurrent tijdens de chat. Door het een LinkToPrompt exportstructuur, CTA-strings en een optionele afbeelding van een volledige pagina te geven, verandert “maak zoiets als dit” in een gefundeerde herbouwopdracht."],
      },
      {
        heading: "Stap voor stap: URL plakken → v0 prompt → opnieuw opbouwen → Next.js",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Open [. Gebruik een pagina waarvan de kritische kopie in de initiële HTML staat, en niet een dashboard dat alleen bedoeld is om in te loggen.](/#tool)"],
      },
      {
        heading: "Tips voor snelle verfijning voor Tailwind + shadcn/ui in v0",
        paragraphs: ["Begin met een stapelkop van één regel en vervolgens het blok LinkToPrompt Rebuild (en optioneel ontwerp). Voorbeeld: \"Enkel marketingscherm. Next.js App Router. Tailwind CSS. Geef de voorkeur aan shadcn/ui. Alleen nepgegevens. Bedenk geen getuigenissen, statistieken of prijzen.\""],
      },
      {
        heading: "Eerlijke beperkingen",
        paragraphs: ["LinkToPrompt luidt **public HTML only**. Auth-gated pagina's, betaalmuren en localhost-URL's vallen buiten het bereik. JavaScript-zware SPA's kunnen weinig extraheren omdat pagina-JS niet volledig wordt uitgevoerd. Geef de voorkeur aan een statische marketing- of document-URL, of voeg ontbrekende regio's handmatig toe voordat u deze in v0 plakt."],
      },
    ],
    faq: [
      {
        question: "Hoe kloon ik een website met v0 met behulp van een URL?",
        answer: "Plak een openbare URL in LinkToPrompt, kies Opnieuw bouwen of Kopieer het ontwerp, stel het doelgereedschap in op v0, kopieer de Markdown-prompt (en optioneel schermvullende schermafbeelding), plak in v0, herhaal met Tailwind en shadcn/ui en exporteer vervolgens naar een Next.js App Router-project.",
      },
      {
        question: "Wat is een v0.dev-websitekloonprompt?",
        answer: "Het is een AI-ready Markdown-overzicht – structuur, labels en lay-outaanwijzingen uit openbare HTML – optioneel gecombineerd met een schermvullende schermafbeelding. Je plakt die bevroren opdracht in v0 in plaats van te hopen dat het model tijdens de chat door de live site kan bladeren.",
      },
      {
        question: "Moet ik het ontwerp opnieuw opbouwen of kopiëren voor v0?",
        answer: "Gebruik Rebuild voor sectievolgorde, regio's en CTA's. Gebruik Kopieer het ontwerp voor kleuren, tekst en spatiëring. Veel workflows voeren beide uit en voegen de secties samen voordat ze in v0 worden geplakt.",
      },
      {
        question: "Moet ik de schermafbeelding van de volledige pagina toevoegen in v0?",
        answer: "Nee. De tekstprompt wordt zelf gegenereerd uit openbare HTML. Door de schermafbeelding in het promptvenster van v0 bij te voegen, wordt de lay-out betrouwbaarder wanneer het vastleggen slaagt. Als de afbeelding niet beschikbaar is, gaat u verder met de tekstprompt.",
      },
      {
        question: "Kan ik een website-URL omzetten in een v0 shadcn/Tailwind-rebuild?",
        answer: "Ja. Genereer een op v0 gerichte LinkToPrompt-briefing, vraag v0 om Tailwind + shadcn/ui-componenten die overeenkomen met de labels en hiërarchie van de prompt en exporteer deze vervolgens naar uw Next.js App Router-opslagplaats. Vervang de branding van derden voordat u verzendt.",
      },
      {
        question: "Zal dit werken op een SPA- of auth-gated pagina die veel JavaScript bevat?",
        answer: "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geauthenticeerde pagina's vallen buiten het bereik. Geef de voorkeur aan een openbare marketing- of document-URL, of voeg ontbrekende regio's handmatig toe.",
      },
      {
        question: "Is dit hetzelfde als de vergelijkingsgids Bolt / Lovable / v0?",
        answer: "Nee. Die gids vergelijkt Bolt, Lovable en v0 voor het bouwen van apps en winkels. Dit artikel is een speciale v0-workflow: LinkToPrompt → v0 prompt (+ screenshot) → Tailwind/shadcn iteratie → Next.js exporteren.",
      },
    ],
  },
  "clone-website-with-windsurf-replit-agent": {
    title: "Kloon een website met Windsurf of Replit Agent",
    description: "Kloon een website met Windsurf Cascade of Replit Agent: plak een URL in LinkToPrompt, kopieer de prompt (+ optioneel screenshot) en herhaal vervolgens de agent.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Kort antwoord: URL naar prompt, vervolgens Windsurf of Replit Agent",
        paragraphs: ["Om **clone a website with ⟦B1⟧ or ⟦B3⟧ Agent** een URL-naar-prompt-workflow te gebruiken: plak een openbare URL in [(of](https://www.linktoprompt.com/)[), kopieer de gegenereerde AI-ready tekstprompt en optionele schermgrootte van de volledige pagina en plak deze artefacten vervolgens in de Cascade-chat van Windsurf of Replit Agent en herhaal. Een eenvoudig bericht 'kloon deze site' zorgt ervoor dat agenten de labels en de lay-out moeten raden; een bevroren opdracht houdt ze met beide benen op de grond.](/#tool)"],
      },
      {
        heading: "Auteursrecht en handelsmerken: herbouw patronen, geen merkmiddelen",
        paragraphs: ["Gebruik een referentiesite voor **learn layout and information architecture** (sectievolgorde, hiërarchie, interactiepatronen) voor uw eigen product. Verzend geen logo's, handelsmerken, bedrijfseigen illustraties of woordelijke marketingclaims van een ander bedrijf alsof deze van u zijn."],
      },
      {
        heading: "Stap voor stap: plak URL → prompt (+ screenshot) → agent",
        paragraphs: ["**1. Pick one public screen.** Kies een marketingpagina, documentenpagina of eenvoudige landings-URL waar koppen en CTA's in de initiële HTML verschijnen. Zware, door de client weergegeven shells kunnen dun worden geëxtraheerd omdat LinkToPrompt pagina-JavaScript niet volledig uitvoert."],
      },
      {
        heading: "Windsurf Cascade: hoe de lus wordt uitgevoerd",
        paragraphs: ["Open in Windsurf uw project en gebruik Cascade met de opgeschoonde markdown (en optionele screenshot). Plaats de opdracht liever in de repository, bijvoorbeeld `references/page-spec.md`, zodat Cascade een stabiel pad kan lezen in plaats van elke beurt lang opnieuw te plakken."],
      },
      {
        heading: "Replit Agent: hoe de lus wordt uitgevoerd",
        paragraphs: ["Open in een Replit-project de Agent (of chat in agentstijl voor uw werkruimte) en plak de opgeschoonde LinkToPrompt-export als de eerste opdracht. Leid met stapel- en niet-doelen die overeenkomen met hoe u de Replit-app wilt structureren: taal, raamwerken en 'alleen nepgegevens'."],
      },
      {
        heading: "Tips voor een goede iteratielus",
        paragraphs: ["Scheid **structure** passen van **visual** passen. Kopteksten van de eerste wedstrijd, CTA's en kaarttellingen tot aan de prijsverlaging; pas vervolgens de afstand en kleur aan ten opzichte van de schermafbeelding. Het combineren van beide in elk bericht nodigt uit tot herschrijving van de werkindeling."],
      },
      {
        heading: "Gerelateerde werkstromen",
        paragraphs: ["Heeft u Cursor-specifieke @-mention-gewoonten nodig? Zie [. Liever GitHub Copilot in VS-code? Zie](/blog/clone-website-with-cursor)[. Liever Claude Code met een gedeeld Windsurf pad? Zie](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "Kan de agent Windsurf of Replit in plaats daarvan gewoon de live URL openen?",
        answer: "U kunt een URL in de chat plakken, maar agenten hebben nog steeds een betrouwbare paginabeschrijving nodig. LinkToPrompt verandert een openbare URL in een bewerkte markdown-briefing (en optioneel screenshot) die u tijdens sessies kunt hergebruiken.",
      },
      {
        question: "Moet de screenshot slagen?",
        answer: "Nee. LinkToPrompt genereert de tekstprompt, zelfs als de schermafbeelding niet beschikbaar is. Voeg de afbeelding toe als je die hebt; ga anders verder met de tekst en noteer zelf de visuele hiaten.",
      },
      {
        question: "Welke LinkToPrompt-modus moet ik gebruiken voor Windsurf of Replit Agent?",
        answer: "Gebruik Rebuild voor structuur en CTA’s; Ontwerp voor tokens en visuele hiërarchie. Veel workflows voeren beide uit en voegen de secties samen tot één referentiebestand voordat de agent hierom wordt gevraagd.",
      },
      {
        question: "Is dit hetzelfde als het kopiëren van de branding van een andere site?",
        answer: "Nee. Gebruik de workflow om de lay-out en structuur voor uw eigen project of om te leren opnieuw in te richten. Vervang logo's, handelsmerken en onderscheidende merkmiddelen, tenzij u toestemming heeft.",
      },
      {
        question: "Zal dit werken op een JavaScript-zware SPA?",
        answer: "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of document-URL, of voeg ontbrekende regio's handmatig toe voordat u de agent informeert.",
      },
    ],
  },
  "copy-ui-section-from-website-ai": {
    title: "Kopieer elke UI-sectie van een website met AI (prompt + screenshot)",
    description: "Kopieer elke UI / kopieer een UI-sectie van een website met AI: plak een openbare URL voor een navigatiebalk, hero, prijsstelling of voettekstprompt plus een optionele schermvullende schermafbeelding - voor Cursor, v0, Lovable of Bolt.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Kort antwoord: kopieer één UI-sectie, niet de hele pagina",
        paragraphs: ["Als u **copy UI from a website with AI** wilt gebruiken zonder de hele pagina opnieuw op te bouwen, beperkt u de taak tot **one section**: navigatiebalk, held, prijstabel, voettekst, functieraster of accordeon met veelgestelde vragen. Plak een openbare URL in [(of](https://www.linktoprompt.com/)[), genereer een AI-ready](/#tool)**text prompt** plus een **optional full-page screenshot** en vertel vervolgens Cursor, v0, Lovable of Bolt welke band moet worden geïmplementeerd en wat moet worden genegeerd. Als het vastleggen mislukt, wordt de **text prompt still works**."],
      },
      {
        heading: "Waarom sectiegerichte aanwijzingen de dumps van 'kopieer elke UI' verslaan",
        paragraphs: ["Een vage “kopieer elke UI”-vraag levert vaak een volledige pagina met verzonnen kaarten op. Een sectiegerichte prompt geeft de naam **region**, vermeldt **labels and structure** uit de LinkToPrompt-export en vermeldt **non-goals** (geen voettekst, geen auth, geen tweede CTA-band)."],
      },
      {
        heading: "Stap 1: Genereer de paginabeschrijving en snijd vervolgens één band uit",
        paragraphs: ["Open [. Plak er één](/#tool)**public http(s) URL**. Gebruik **Rebuild** als u regiovolgorde, CTA's en veldachtige labels nodig heeft; gebruik **Design** als je voornamelijk kleur-/typerollen nodig hebt voor dezelfde band. Kies het doelgereedschap waarin u het volgende gaat plakken."],
      },
      {
        heading: "Navigatiebalk / koptekst: wat u in de prompt moet plaatsen",
        paragraphs: ["Lijst **logo treatment** (tekstwoordmerk versus tijdelijke aanduiding voor afbeelding), **primary nav labels in order**, **utility links** (Inloggen, Documenten) en **primary CTA** tekst. Zeg of de bar plakkerig is en of mobiel een hamburgerlade gebruikt."],
      },
      {
        heading: "Held: kop, subkop, CTA's, visueel anker",
        paragraphs: ["Geef **H1, subhead, primary CTA, secondary CTA** opnieuw op uit de opgeschoonde export. Beschrijf het type visuele anker (productfoto, illustratie, abstract paneel) – niet ‘mooie afbeelding aan de rechterkant’."],
      },
      {
        heading: "Prijstabel en voettekst: gestructureerde lijsten zijn beter dan vibes",
        paragraphs: ["**Pricing:** Noteer de plannamen, prijsreeksen zoals weergegeven (of markeer als tijdelijke aanduidingen om te herschrijven), functierijen en welk plan is gemarkeerd. Verbied verzonnen kortingen, 'meest populaire' badges of valse beoordelingen, tenzij deze in uw bewerkte prompt verschijnen."],
      },
      {
        heading: "Patronen plakken voor Cursor, v0, Lovable en Bolt",
        paragraphs: ["**⟦B0⟧:** Sla het bijgesneden gedeelte op als `docs/reference-header.md` (of hero/pricing/footer), @-vermeld het en vraag één bestandsgrens aan. Herhaal het met labelchecklists, niet ‘maak het mooier’. Cursor-specifieke gewoonten: [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Gerelateerde werkstromen",
        paragraphs: ["Heb je het hele scherm nodig in plaats van één band? Zie [of de invulling](/blog/clone-web-app-ui-with-ai)[. Liever een productspecificatie vóór de gebruikersinterface? Zie](/blog/web-app-clone-prompt-template)[.](/blog/website-to-prd-prompt)"],
      },
    ],
    faq: [
      {
        question: "Hoe kopieer ik de gebruikersinterface van een website met AI zonder de hele pagina te klonen?",
        answer: "Genereer een LinkToPrompt-export van de openbare URL, verwijder elke sectie die u niet opnieuw opbouwt en plak de bijgesneden opdracht in Cursor, v0, Lovable of Bolt met de expliciete instructie 'implementeer alleen deze band'. Voeg de optionele schermvullende schermafbeelding toe voor visuele basis, indien beschikbaar.",
      },
      {
        question: "Kan ik een navigatiebalk, held, prijstabel of voettekst afzonderlijk kopiëren?",
        answer: "Ja. Behandel elk als zijn eigen snelle pas met zijn eigen acceptatiecriteria. Door meerdere bands in één eerste bericht te mixen, ontstaat meestal een concept van een volledige pagina en wordt de beoordeling vertraagd.",
      },
      {
        question: "Geeft LinkToPrompt zowel een prompt als een screenshot voor een sectie?",
        answer: "LinkToPrompt retourneert altijd een AI-ready tekstprompt van openbare HTML voor de pagina die u plakt. Een schermvullende schermafbeelding is optioneel en wordt naast de prompt weergegeven wanneer het vastleggen is gelukt. Vervolgens snijdt u één sectie uit dat paar. Als de schermafbeelding mislukt, werkt de tekstprompt nog steeds.",
      },
      {
        question: "Is dit hetzelfde als “kopieer een gebruikersinterface” voor een hele webapp?",
        answer: "Nee. Klonen van volledige apps of schermvullend worden behandeld in de kloongids voor webapps. Dit artikel is bedoeld voor één component of paginaband tegelijk, zodat u een herbruikbaar gedeelte krijgt in plaats van een volledige lay-out.",
      },
      {
        question: "Wat moet ik doen als de sectie ontbreekt in het HTML-extract?",
        answer: "JavaScript-zware secties verschijnen mogelijk niet in de initiële HTML. Geef de voorkeur aan een meer statische openbare URL, of vermeld handmatig de zichtbare labels uit de schermafbeelding voordat u de codeertool vraagt.",
      },
      {
        question: "Is LinkToPrompt gratis voor deze workflow?",
        answer: "Ja. U kunt zonder account een openbare URL op de startpagina plakken. Tarieflimieten gelden per IP; het product slaat uw URL's, aanwijzingen of schermafbeeldingen niet op de server op.",
      },
    ],
  },
  "copy-website-design-system-ai": {
    title: "Kopieer websitekleuren en lettertypen met AI (+ screenshot)",
    description: "Extraheer kleuren, lettertypen en spatiëring van elke openbare URL naar een AI-ontwerpprompt plus een optionele schermvullende schermgrootte voor Tailwind of codeeragenten.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Kort antwoord: kopieer websitekleuren, lettertypen en spatiëring van een URL",
        paragraphs: ["Voor **copy a website’s design system with AI** plakt u een openbare URL in [(of](https://www.linktoprompt.com/)[) in de modus](/#tool)**Design**. U krijgt een AI-ready prompt die **roles** vastlegt (primaire actiekleur, gedempte tekst, oppervlaktehoogte, typeschaal en spatiëringsritme) plus een **optional full-page screenshot** voor visuele basis. Alleen al screenshots verbergen die rollen achter belichting en compressie; de tekstprompt bevriest tokenkandidaten die u kunt bewerken voordat Tailwind of een codeeragent ze implementeert."],
      },
      {
        heading: "Van geëxtraheerde hints tot een tokentabel",
        paragraphs: ["Open de prijsverlaging in de ontwerpmodus en sorteer waarden in **semantic names**: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Hernoem hexadecimale codes die u niet herkent naar rollen door de manier waarop ze in de HTML worden gebruikt (knoppen versus paragrafen)."],
      },
      {
        heading: "Vragen over Tailwind en CSS-variabelen",
        paragraphs: ["Vraag de agent om `tailwind.config` thema-extensies en een `globals.css` met `:root` variabelen **sourced from the token table** uit te voeren. Vereisen dat hulpprogramma's naar variabelen verwijzen, en niet naar verspreide hexadecimale letterlijke waarden."],
      },
      {
        heading: "Typografie en iconografie",
        paragraphs: ["Als de pagina lettertypen laadt via linktags van Google Fonts, kan de extractor familienamen vermelden. **Confirm licensing** voordat dezelfde families in productie worden verzonden; vervang indien nodig open alternatieven in de prompt."],
      },
      {
        heading: "Staten: hover, focus, uitgeschakeld, fout",
        paragraphs: ["Merkperceptie leeft in **interaction states**. De initiële HTML toont mogelijk alleen standaardknoppen en invoer. Breid de prompt uit met de vereiste statussen: hoververdonkering, kleur en verschuiving van de focusring, uitgeschakelde dekking, foutrand en berichttekststijl."],
      },
      {
        heading: "Componenten zonder de handelsstijl te kopiëren",
        paragraphs: ["Een ontwerpsysteemprompt moet **patterns** scheiden van **branded skin**. Vraag neutrale componentnamen (`MarketingHero`, `PricingTable`) en uw eigen merkkleuren aan in de tokentabel, tenzij u rechten heeft om het referentiemerk te klonen."],
      },
      {
        heading: "Donkere oppervlakken en marketinggradiënten",
        paragraphs: ["SaaS-bestemmingspagina's gebruiken vaak **mesh gradients and glass panels** die niet als eenvoudige hexadecimale waarden worden weergegeven. Beschrijf ze in de prompt als gelaagde lineaire gradiënten met hoeken, of voeg een screenshot toe voor menselijke implementatie terwijl tokens solide rollen bedekken."],
      },
      {
        heading: "Onderhoud en drift",
        paragraphs: ["Websites veranderen vaak CSS. Noteer de URL en de datum in de header van uw tokenbestand. Genereer de uitvoer van de ontwerpmodus opnieuw wanneer de referentie wordt vernieuwd en de hex- en lettertypeverschillen worden gewijzigd."],
      },
    ],
    faq: [
      {
        question: "Ziet de ontwerpmodus berekende CSS van JavaScript-thema's?",
        answer: "Nee. Het werkt vanuit de oorspronkelijke HTML en stijlen die beschikbaar zijn zonder volledige browseruitvoering. Voor complexe thema's zijn mogelijk handmatige DevTools-notities toegevoegd aan de prompt.",
      },
      {
        question: "Geeft LinkToPrompt zowel een ontwerpprompt als een screenshot?",
        answer: "Ja. De ontwerpmodus produceert een AI-ready tekstprompt uit openbare HTML, en er verschijnt een optionele schermvullende schermafbeelding ernaast wanneer het vastleggen is gelukt. Als de schermafbeelding mislukt, werkt de tekstprompt nog steeds.",
      },
      {
        question: "Kan ik tokens via AI in Figma-plug-ins plakken?",
        answer: "Ja, als tekst. Vraag chatmodellen om tokens op te maken als JSON- of Figma-variabelen-compatibele tabellen uit uw opgeschoonde ontwerpuitvoer.",
      },
      {
        question: "Komen de geëxtraheerde kleuren exact overeen met de productie?",
        answer: "Onwaarschijnlijk. Anti-aliasing, beeldoverlays en ontbrekende stylesheets veroorzaken drift. Gebruik extractie als uitgangspunt en controleer de achtergrondkleuren van uw doel.",
      },
      {
        question: "Moet ik de modi Design en Rebuild combineren?",
        answer: "Voor reproductie op volledige pagina: ja. Design handgrepen uiterlijk; De herbouw verwerkt de sectiestructuur.",
      },
      {
        question: "Slaat LinkToPrompt mijn ontwerpaanwijzingen op?",
        answer: "Het is ontworpen om geen URL's of gegenereerde resultaten op de server op te slaan. Bewaar tokens in uw repository of ontwerptool.",
      },
    ],
  },
  "full-page-website-screenshot-free": {
    title: "Screenshot en miniatuurweergave van volledige pagina website (gratis)",
    description: "Gratis screenshot van een volledige pagina van de website of miniatuurweergave van een website vanaf elke openbare URL: browsertools, of LinkToPrompt voor de afbeelding plus een AI-ready tekstprompt (geen extensie of account).",
    readingTime: "10 min",
    sections: [
      {
        heading: "Kort antwoord: screenshot van de volledige pagina van de website / miniatuurafbeelding van de website gratis",
        paragraphs: ["Heb je een **full-page website screenshot**, een gratis weg naar **screenshot my website** of een **website thumbnail capture** nodig? Gebruik de ingebouwde tools van uw browser (Chrome DevTools “Maak screenshot op volledige grootte” of Firefox “Maak screenshot → Volledige pagina opslaan”), of plak een openbare URL in [/](https://www.linktoprompt.com/)[voor een optionele afbeelding van volledige pagina](/#tool)**plus**, een AI-ready tekstprompt – geen browserextensie en geen aanmelding. De opname van LinkToPrompt is een verwijzing naar de volledige pagina (handig als grote miniatuur voor het opnieuw opbouwen van chats), en niet een kleine uitsnede van een OG-afbeelding."],
      },
      {
        heading: "Maak gratis een schermafbeelding of miniatuur van een volledige pagina van een website",
        paragraphs: ["Naar **capture a full-page screenshot** (of een grote **website thumbnail**) van **any public website** gratis heb je twee eerlijke paden. Open de pagina zelf en gebruik Chrome/Firefox voor het vastleggen van de volledige pagina, of plak de URL in LinkToPrompt met de optionele schermafbeelding ingeschakeld en download de afbeelding naast de gegenereerde AI-prompt."],
      },
      {
        heading: "Browser-native opties (geen LinkToPrompt vereist)",
        paragraphs: ["Als u alleen een afbeelding nodig heeft van een pagina die u al kunt openen, gebruikt u de browser. Deze paden werken offline voor de vastlegstap en sturen de pagina niet via LinkToPrompt."],
      },
      {
        heading: "Websitescreenshot van URL met LinkToPrompt",
        paragraphs: ["Als je een **website screenshot from a URL** wilt zonder een extensie te installeren, plak dan een openbare http(s)-link in [, laat](/#tool)**Include optional screenshot** ingeschakeld en genereer. LinkToPrompt vraagt ​​om een ​​opname van de volledige pagina via de screenshot-proxy van de server en toont de afbeelding naast de gegenereerde prompt, zodat u deze kunt downloaden."],
      },
      {
        heading: "Stap voor stap: gratis URL → schermvullende schermafbeelding + prompt",
        paragraphs: ["1. Open [in uw browser: geen account.](https://www.linktoprompt.com/#tool)"],
      },
      {
        heading: "Waarom het koppelen van de schermafbeelding aan een tekstprompt AI-tools helpt",
        paragraphs: ["Alleen al een afbeelding op een volledige pagina dwingt modellen om knoplabels, kophiërarchie en formuliervelden te raden op basis van pixels. Een tekstprompt alleen is sterk op het gebied van kopiëren en sectievolgorde, maar zwakker op het gebied van dichtheid, witruimte en visueel gewicht. Samen is de prompt de bron van waarheid voor **words and structure**, en de schermafbeelding is de bron van waarheid voor **look**."],
      },
      {
        heading: "Wanneer moet u de browser gebruiken versus LinkToPrompt",
        paragraphs: ["Gebruik **browser DevTools / Firefox full-page save** wanneer u het tabblad al geopend heeft, vooral voor geverifieerde weergaven die alleen u kunt zien, of wanneer u een PNG nodig heeft en niets anders."],
      },
    ],
    faq: [
      {
        question: "Hoe maak ik gratis een screenshot van een volledige pagina van de website?",
        answer: "Gebruik Chrome DevTools 'Maak screenshot op volledige grootte', Firefox 'Maak screenshot → Volledige pagina opslaan' of plak een openbare URL in LinkToPrompt om een ​​optionele schermafbeelding van volledige pagina te downloaden. Er is geen extensie of account vereist voor het pad LinkToPrompt.",
      },
      {
        question: "Hoe maak ik gratis een screenshot van mijn website?",
        answer: "Open de pagina en gebruik de volledige pagina-opname van de browser, of plak de openbare URL in LinkToPrompt voor een optionele afbeelding van volledige pagina plus een AI-ready tekstprompt. Pagina's die alleen inloggen, moeten worden vastgelegd in uw eigen ingelogde browser.",
      },
      {
        question: "Kan ik gratis een websiteminiatuur van een openbare site vastleggen?",
        answer: "Ja voor openbare URL's: gebruik browsertools voor volledige pagina's op een tabblad dat u kunt openen, of plak de URL in LinkToPrompt voor een optionele opname van de volledige pagina die werkt als een grote chatminiatuur (geen kleine OG-uitsnede), plus een AI-ready tekstprompt.",
      },
      {
        question: "Kan ik een miniatuur van een website vastleggen met LinkToPrompt?",
        answer: "LinkToPrompt retourneert een optionele schermgrootte van de volledige pagina van de openbare URL die u plakt. Die afbeelding werkt als een grote visuele miniatuur in chats voor het opnieuw opbouwen; het is geen klein gewas voor sociale previews. Koppel het met de AI-ready tekstprompt uit dezelfde run.",
      },
      {
        question: "Kan LinkToPrompt screenshots maken van pagina's achter een login?",
        answer: "Nee. Het werkt alleen met openbaar bereikbare URL's. Voor ingelogde pagina's maakt u de schermafbeelding in uw eigen browser terwijl u bent ingelogd.",
      },
      {
        question: "Is de schermafbeelding vereist voor de AI-prompt?",
        answer: "Nee. LinkToPrompt genereert altijd de tekstprompt van openbare HTML via OpenAI. De schermafbeelding is optioneel; als het mislukt of als u het uitschakelt, werkt de prompt nog steeds.",
      },
      {
        question: "Verzendt LinkToPrompt de schermafbeelding naar OpenAI?",
        answer: "Nee. OpenAI verwerkt de geëxtraheerde pagina-inhoud om de tekstprompt te schrijven. De schermafbeelding wordt vastgelegd via een afzonderlijke serverproxy en wordt niet door LinkToPrompt naar OpenAI verzonden.",
      },
      {
        question: "Heb ik een browserextensie nodig voor een screenshot van een website vanaf de URL?",
        answer: "Niet met LinkToPrompt: plak de openbare URL in de startpaginatool. Browser-native vastleggen van een volledige pagina heeft ook geen extensie nodig: alleen DevTools of de ingebouwde screenshot-tool van Firefox.",
      },
    ],
  },
  "lovable-to-nextjs-prompt": {
    title: "Lovable.dev tot Next.js: AI-promptworkflow",
    description: "Converteer een app Lovable, Bolt of v0 naar Next.js: plak de live-URL voor een AI-prompt plus een optionele schermgrootte van de volledige pagina en plaats vervolgens App Router in Cursor.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Kort antwoord: Lovable (of Bolt/v0) naar Next.js via een URL-prompt",
        paragraphs: ["Om **convert a ⟦B4⟧ app to ⟦B6⟧** (of dezelfde stroom voor Bolt en v0) te plakken, plakt u **deployed public URL** in [(of](https://www.linktoprompt.com/)[). U krijgt een AI-ready](/#tool)**text prompt** die de zichtbare pagina beschrijft, plus een **optional full-page screenshot**. Plak die prompt vervolgens in Cursor, Claude Code of een andere codeeragent en vraag deze om een ​​**⟦B7⟧ App Router**-project te ondersteunen met Tailwind."],
      },
      {
        heading: "Wanneer deze workflow helpt",
        paragraphs: ["Teams maken vaak prototypes in Lovable, Bolt of v0 en willen vervolgens een **repo they own**: App Router-routes, gedeelde componenten, CI, en de controle implementeren op Vercel of elders. Exportknoppen en ‘downloadcode’-opties variëren per bouwer en abonnement; een bevroren **page-shaped prompt** helpt nog steeds, zelfs als je al enkele gegenereerde bestanden hebt."],
      },
      {
        heading: "Stap voor stap: van geïmplementeerde URL naar Next.js scaffold",
        paragraphs: ["**1. Publish or open the preview.** Gebruik een openbare http(s)-URL waar de belangrijke kopie verschijnt zonder login. Privéwerkruimten en localhost vallen buiten het bereik van LinkToPrompt."],
      },
      {
        heading: "Voorbeeld promptstructuur (na LinkToPrompt)",
        paragraphs: ["Nadat u de export heeft gegenereerd en bijgesneden, streeft u naar een briefing die uw agent kan @-vermelden als één enkel bestand. Een praktische vorm:"],
      },
      {
        heading: "Componenten en Tailwind gezond houden",
        paragraphs: ["Vraag de agent om **map regions to components** voordat hij een enkele grote `page.tsx` dumpt. Koptekst, held, functieraster, prijzen, veelgestelde vragen en voettekst verdienen elk een bestand. Gedeelde knoppen en kaarten horen thuis in `components/ui` of iets dergelijks."],
      },
      {
        heading: "Eerlijke grenzen",
        paragraphs: ["LinkToPrompt beschrijft de **visible public page**. Het exporteert **not** Lovable/Bolt/v0 projectbron, serveracties, databaseschema's of eigen builderconfiguratie. Het voert **not** JavaScript-zware shells volledig uit; SPA's kunnen dun extraheren: geven de voorkeur aan een marketing- of document-URL, of voegen ontbrekende regio's handmatig toe."],
      },
      {
        heading: "Gerelateerde werkstromen",
        paragraphs: ["Start de conversie vanaf [. Zie](/#tool)[voor de stappen voor het eerst plakken van de builder. Voor het klonen van de gebruikersinterface met meerdere tools, zie](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[.](/blog/clone-web-app-ui-with-ai)"],
      },
    ],
    faq: [
      {
        question: "Kan LinkToPrompt mijn Lovable of Bolt broncode exporteren?",
        answer: "Nee. Het haalt openbare HTML op en genereert een AI-ready tekstprompt (plus een optioneel screenshot van een volledige pagina). Uw codeeragent gebruikt die opdracht om Next.js te ondersteunen; hij ontvangt de privéprojectbestanden van de bouwer niet.",
      },
      {
        question: "Moet het screenshot lukken om te converteren naar Next.js?",
        answer: "Nee. De tekstprompt wordt automatisch gegenereerd. Voeg de schermvullende schermafbeelding toe, indien beschikbaar voor de afstand en het visuele gewicht; als het vastleggen mislukt, ga dan verder met de prijsverlaging en noteer zelf de visuele hiaten.",
      },
      {
        question: "Welke LinkToPrompt-modus moet ik gebruiken?",
        answer: "Gebruik Rebuild voor sectiestructuur, CTA's en componentregio's gericht op Next.js. Gebruik Ontwerp als u vooral kleuren, tekst en spatiëring nodig heeft. Bij veel conversies wordt eerst Rebuild uitgevoerd en vervolgens een kort ontwerpfragment voor tokens geplakt.",
      },
      {
        question: "Zal dit de authenticatie, databases of API-routes van Lovable opnieuw creëren?",
        answer: "Nee. De prompt beschrijft wat zichtbaar is op de openbare pagina. Maak een lijst van niet-doelen (geen authenticatie, alleen nepgegevens), zodat de agent geen halve backend bedenkt. Voer echte gegevens later door.",
      },
      {
        question: "Werkt dit ook voor Bolt.new en v0 previews?",
        answer: "Ja. Elke openbare voorbeeld-URL kan op dezelfde manier worden geplakt. Stel uw doelstapel in op Next.js App Router in de bewerkte prompt, ongeacht welke builder de preview heeft gehost.",
      },
    ],
  },
  "prompt-engineering-ai-coding-tools": {
    title: "Snelle engineering voor AI-coderingstools",
    description: "Een praktische checklist voor specificaties die Cursor, v0, Lovable en Bolt kunnen worden uitgevoerd, vooral als uw startpunt een LinkToPrompt-export is.",
    readingTime: "13 min",
    sections: [
      {
        heading: "Specificaties verslaan de vibes voor codeeragenten",
        paragraphs: ["Codeermiddelen optimaliseren voor **plausible code**, niet voor uw productintentie. Een vage prompt levert een werkende demo op die auth, datamodellering en naamgeving op het verkeerde been zet. Snelle engineering voor codeertools is meestal **specification discipline**: reikwijdte, beperkingen, acceptatietests en expliciete niet-doelen."],
      },
      {
        heading: "Omgeving en commando's",
        paragraphs: ["Geef **package manager** en dev-opdracht op: `pnpm dev` op poort 3000, geen dubbelzinnige `npm start`. Agenten raden verkeerd en u verliest tijd bij het afstemmen van vergrendelingsbestanden."],
      },
      {
        heading: "De regel voor één scherm",
        paragraphs: ["Beperk de eerste prompt tot **one screen or one API route** plus gedeelde typen. “Bouw de volledige SaaS” nodigt uit tot fantasiedatabases en half-geïmplementeerde instellingenpagina’s."],
      },
      {
        heading: "Referentie-inhoud zonder dubbelzinnigheid",
        paragraphs: ["Plak de uitvoer LinkToPrompt onder een duidelijke kop. Vertel de agent welke delen **normative** zijn (exacte CTA-tekenreeksen, navigatievolgorde) versus **informational** (legale voettekst die u gaat vervangen)."],
      },
      {
        heading: "Acceptatiecriteria die ontwikkelaars kunnen verifiëren",
        paragraphs: ["Schrijf criteria als **binary checks**: “Als u op ‘Proefperiode starten’ klikt, scrolt u naar `#pricing`,” “`/api/health` retourneert 200 JSON,” “Zijbalk toont vijf labels die overeenkomen met de referentie.” Vermijd ‘voelt gepolijst’."],
      },
      {
        heading: "Iteratieprotocol",
        paragraphs: ["Follow-ups moeten naar **files and criteria IDs** verwijzen en niet de hele specificatie herschrijven. “In `hero.tsx`, stel H1 in op string S vanuit referentie” verslaat “repareer de held.”"],
      },
      {
        heading: "Foutafhandeling en loggen van verwachtingen",
        paragraphs: ["Vertel de agent hoe fouten aan het licht moeten komen: toast, inline banner of stille console alleen in dev. Ongedefinieerd gedrag wordt `alert()`-dialogen of ingeslikte vangsten."],
      },
      {
        heading: "Beveiligingsstandaarden om te spellen",
        paragraphs: ["Als auth buiten bereik valt, zeg dan **no session cookies, no JWT middleware**. Agenten voegen toch NextAuth-sjablonen toe, tenzij geblokkeerd."],
      },
      {
        heading: "Documentatie van de volgende menselijke behoeften",
        paragraphs: ["Vraag om een kort `README`-gedeelte: hoe te werken, waar de nepgegevens zich bevinden, aan welke acceptatiecriteria is voldaan en welke zijn uitgesteld."],
      },
      {
        heading: "Tool-specifieke herinneringen",
        paragraphs: ["**⟦B5⟧**: bestanden een naam geven, plannen aanvragen, @-files gebruiken voor de opgeslagen referentieprijsverlaging. Geef de voorkeur aan incrementele verschillen."],
      },
      {
        heading: "Wanneer moet de LinkToPrompt-export opnieuw worden gegenereerd?",
        paragraphs: ["Genereer opnieuw wanneer de openbare site betekenisvolle teksten, navigatie of prijzen wijzigt. Het bewerken van verouderde prijsverlagingen in de repository terwijl de livepagina verder ging, is de manier waarop teams niet-overeenkomende CTA's verzenden."],
      },
    ],
    faq: [
      {
        question: "Hoe lang moet een coderingsprompt zijn?",
        answer: "Lang genoeg om dubbelzinnigheid weg te nemen, kort genoeg om in stand te houden. Referentiepagina's horen thuis in een bijgevoegd bestand of in een samengevouwen sectie, en niet in elk bericht.",
      },
      {
        question: "Moet ik het model eerst vragen om een planning te maken?",
        answer: "Ja voor werk met meerdere bestanden. Beoordeel het plan aan de hand van de acceptatiecriteria voordat u de implementatie goedkeurt.",
      },
      {
        question: "Wat als de agent niet-doelen negeert?",
        answer: "Herhaal de niet-doelen in het vervolg met ‘voeg geen X toe’. Verwijder ongewenste bestanden in plaats van te debatteren in de chat.",
      },
      {
        question: "Heb ik bij elke prompt tests nodig?",
        answer: "Voeg tests toe als gedrag gemakkelijk kan worden teruggedraaid: routing, API-contracten, formuliervalidatie. Sla over voor pure statische marketingklonen.",
      },
      {
        question: "Kan ik één LinkToPrompt-export voor verschillende projecten hergebruiken?",
        answer: "Ja, maar verifieer de livepagina regelmatig opnieuw en vernieuw de tokens wanneer de referentiesite verandert.",
      },
    ],
  },
  "rebuild-landing-page-prompt": {
    title: "Bestemmingspagina-prompt voor AI-coderingstools",
    description: "Prompt op de bestemmingspagina voor AI-tools: sectiekaart, CTA's en acceptatiecontroles. Begin met een openbare URL voor structuur, plus een optionele schermgrootte van een volledige pagina.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Kort antwoord: prompt voor de landingspagina / prompt voor het opnieuw opbouwen van de landingspagina",
        paragraphs: ["Een **landing page prompt** (of **prompt for landing page**-rebuilds) vertelt een AI-coderingstool de conversiekaart (primaire CTA, sectievolgorde, proefblokken en acceptatiecontroles) zodat er geen generieke held-plus-drie-kolommen-indeling wordt bedacht. Begin met een echte referentie-URL als je extractie nodig hebt: [in de](https://www.linktoprompt.com/)**Rebuild**-modus (of [) haalt de sectievolgorde, koppen, opsommingstekens en knoplabels uit openbare HTML naar een AI-ready tekstprompt, plus een](/#tool)**optional full-page screenshot**; combineer dat met je eigen “heilige versus decoratieve” noten. Als het vastleggen mislukt, wordt de **text prompt still works**."],
      },
      {
        heading: "Inventarisatiesecties voordat u erom vraagt",
        paragraphs: ["Loop de referentie van boven naar beneden en label bands: held, sociaal bewijs, functieraster, vergelijkingstabel, prijsteaser, FAQ, voettekst CTA. Opmerking **primary and secondary CTAs** met de exacte knoptekst uit de geëxtraheerde prijsverlaging."],
      },
      {
        heading: "Prompt-skelet dat codeertools begrijpen",
        paragraphs: ["Open met **stack and scope**: “Next.js, Tailwind, één pagina, geen CMS, geen auth.” Volg met **non-goals**: blog, documenten zoeken, internationalisering."],
      },
      {
        heading: "Held-, bewijs- en bezwaarblokken",
        paragraphs: ["Hero-secties dragen **headline, subhead, primary CTA, and visual anchor**. Herhaal in de prompt elke tekenreeks en beschrijf het type visuele anker: productscreenshot, illustratie of abstract verloop, niet alleen 'afbeelding aan de rechterkant'."],
      },
      {
        heading: "Kopieer trouw versus originele branding",
        paragraphs: ["Misschien wilt u **structure without plagiarizing copy**. Geef die regel aan: \"Maak de sectievolgorde en componenttypen op elkaar afgestemd; herschrijf de hoofdtekst in onze stem; behoud de tijdelijke productnaam Acme.\" Modellen plakken anders zinnen van concurrenten."],
      },
      {
        heading: "Veelvoorkomende foutmodi en oplossingen",
        paragraphs: ["**Inflated scope**: het model voegt aanmeldingsstromen en dashboards toe. Herhaal het bereik van één pagina bij elke follow-up totdat u klaar bent."],
      },
      {
        heading: "Tijdelijke aanduidingen voor prestaties en analyses",
        paragraphs: ["Voor het opnieuw opbouwen van landingen zijn vaak **analytics hooks** en lichtgewicht prestatiestandaarden nodig. Geef op of u gegevenskenmerken wilt toevoegen voor het bijhouden van gebeurtenissen zonder een leverancier te hoeven inschakelen, of dat u analyses volledig wilt overslaan in v1."],
      },
      {
        heading: "Overdracht, beoordeling en iteratie",
        paragraphs: ["Review in browser tegen de **conversion map**, niet pixel diff tegen een concurrent. Controleer de focusvolgorde, de kophiërarchie en of de primaire CTA bereikbaar is zonder te scrollen in veelgebruikte laptopviewports."],
      },
    ],
    faq: [
      {
        question: "Wat is een prompt voor een landingspagina (of een prompt voor het opnieuw opbouwen van een landingspagina)?",
        answer: "Het is een gestructureerde opdracht voor AI-coderingstools die conversiesecties, primaire en secundaire CTA's, proefblokken en acceptatiecontroles in kaart brengt, vaak gestart vanaf een openbare URL via de LinkToPrompt Rebuild-modus plus een optioneel screenshot van een volledige pagina.",
      },
      {
        question: "Moet ik de Rebuild- of Design-modus gebruiken voor een landingspagina?",
        answer: "Herbouw voor sectiestructuur en CTA's; Ontwerp voor kleuren, lettertypen en spatiëring. De meeste herbouwprojecten gebruiken beide uitgangen samengevoegd in één prompt.",
      },
      {
        question: "Geeft LinkToPrompt een prompt voor de landingspagina en een screenshot?",
        answer: "Ja. De herbouwmodus retourneert een AI-ready tekstprompt van openbare HTML, en er verschijnt een optionele schermvullende schermafbeelding ernaast wanneer het vastleggen slaagt. Als de schermafbeelding mislukt, werkt de tekstprompt nog steeds.",
      },
      {
        question: "Kan LinkToPrompt prijstabellen extraheren?",
        answer: "Het extraheert zichtbare HTML-tekst. Complexe interactieve prijzen kunnen onvolledig zijn; plak tabelrijen handmatig als de initiële HTML schaars is.",
      },
      {
        question: "Hoe vraag ik om SEO-metagegevens?",
        answer: "Vraag naar titel, beschrijving en og-tags in acceptatiecriteria. Haal initiële waarden op uit geëxtraheerde metatags, indien aanwezig.",
      },
      {
        question: "Wat als de referentie animaties gebruikt?",
        answer: "Beschrijf beweging in woorden (fade-in bij scrollen, duur) of stel animatie uit tot een tweede iteratie nadat de statische lay-out is verstreken.",
      },
      {
        question: "Heb ik een componentenbibliotheek nodig?",
        answer: "Zet er één op de stapellijn. Niet-gespecificeerde aanwijzingen zijn vaak standaard ingesteld op populaire React-kits die mogelijk niet overeenkomen met uw productie-instellingen.",
      },
    ],
  },
  "rebuild-online-store-bolt-lovable": {
    title: "Bouw een online winkel opnieuw op met Bolt of Lovable (URL-prompt + screenshot)",
    description: "Verander elke openbare winkel- of productpagina in een Bolt.new of Lovable AI-winkelbouwerprompt plus een optionele schermgrootte van de volledige pagina en bouw deze vervolgens opnieuw op met nepcatalogusgegevens.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Kort antwoord: winkelpagina-URL → Bolt/Lovable prompt + screenshot",
        paragraphs: ["Als u een **online store**- of e-commercewinkelpagina opnieuw wilt opbouwen met **⟦B3⟧.new** of **⟦B1⟧**, plakt u een openbare product-, collectie- of winkelpagina-URL in [(of](https://www.linktoprompt.com/)[). Je krijgt een AI-ready](/#tool)**text prompt** die labels, sectievolgorde en productkaartaanwijzingen bevriest, plus een **optional full-page screenshot**. Plak beide in Bolt of Lovable als uw winkelbouweropdracht. Vertrouw niet op een kale 'kloon deze winkel'-chat."],
      },
      {
        heading: "Wat een winkelherbouwprompt moet vastleggen",
        paragraphs: ["Winkelpuien falen bij AI-bouwers wanneer het model een generieke lay-out met ‘drie productkaarten + nep-getuigenissen’ bedenkt. Een goede winkelbeschrijving noemt de **regions** die je daadwerkelijk hebt gezien: aankondigingsbalk, koptekst/nav, held- of categoriebanner, productraster (kolommen en kaartvelden), filters/sorteer-UI indien aanwezig, truststrip, voettekstlinks en primaire CTA's ('Toevoegen aan winkelwagen', 'Winkelcollectie')."],
      },
      {
        heading: "Stap voor stap: LinkToPrompt → Bolt of Lovable",
        paragraphs: ["**1. Pick a public shop URL.** Geef de voorkeur aan een marketingwinkel, collectiepagina of productpagina waar titels en prijzen in de initiële HTML verschijnen. Karren die alleen inloggen en zware SPA-kassa's worden vaak dun uitgepakt - zie [.](/how-it-works)"],
      },
      {
        heading: "Voorbeeld promptstructuur (Bolt.new / Lovable winkelbouwer)",
        paragraphs: ["Vorm de LinkToPrompt-export tot een korte opdracht die bouwers kunnen uitvoeren. Gebruik dit skelet wanneer mensen zoeken naar een **bolt.new lovable ai shop builder prompt**:"],
      },
      {
        heading: "Bolt versus Lovable voor winkeldemo's",
        paragraphs: ["**⟦B1⟧** reageert vaak goed als de prompt leest als een productbeschrijving: schermnaam, gebruikerstaak (“door collectie bladeren en een product openen”), velden en primaire acties. Plaats stapel en niet-doelen en vervolgens de body LinkToPrompt. Na de eerste generatie, diff nav en prijsreeksen tegen de prompt."],
      },
      {
        heading: "Eerlijke limieten voor e-commercepagina's",
        paragraphs: ["Veel moderne winkels hydrateren productrasters in JavaScript. LinkToPrompt kan een dunne schil retourneren, zelfs als de schermafbeelding er compleet uitziet. Wanneer dat gebeurt, bewaart u de schermafbeelding voor de lay-out en plakt u handmatig de producttitels/prijzen die u kunt zien in de prompt voordat u deze naar Bolt of Lovable verzendt."],
      },
      {
        heading: "Gerelateerde werkstromen",
        paragraphs: ["Algemeen builder-plakpad: [. UI-klonen tussen tools:](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[. Basisprincipes van URL's:](/blog/clone-web-app-ui-with-ai)[.](/blog/turn-website-into-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "Kan LinkToPrompt een Bolt.new of Lovable winkelbouwerprompt maken op basis van een winkel-URL?",
        answer: "Ja. Plak een openbare winkel, collectie of product-URL, kies Opnieuw opbouwen, stel het doel in op Bolt of Lovable en kopieer de AI-ready korting. Een optioneel screenshot van een volledige pagina kan naast de prompt worden geplaatst voor visuele basis.",
      },
      {
        question: "Heb ik de schermafbeelding nodig om een ​​winkelpui opnieuw te bouwen in Bolt of Lovable?",
        answer: "Nee. De tekstprompt wordt onafhankelijk gegenereerd. Gebruik de schermafbeelding wanneer het vastleggen is gelukt en de bouwer afbeeldingen accepteert; Als dit niet lukt, ga dan verder met de tekstprompt en noteer zelf de visuele hiaten.",
      },
      {
        question: "Zal dit mijn volledige e-commerce-backend opnieuw opbouwen?",
        answer: "Nee. Bereik de eerste doorgang naar één zichtbaar scherm met nepcatalogusgegevens. Echte betalings-, voorraad-, belasting- en bestelsystemen vallen buiten het bereik van een URL-naar-prompt UI-opdracht.",
      },
      {
        question: "Wat moet ik doen als het productraster leeg is in de uitgepakte prompt?",
        answer: "Veel winkels geven producten weer met JavaScript aan de clientzijde. Geef de voorkeur aan een URL waar producttitels in de initiële HTML verschijnen, of plak de zichtbare productrijen handmatig in de prompt voordat u deze naar Bolt of Lovable verzendt.",
      },
      {
        question: "Is het oké om het winkelontwerp van een concurrent te klonen?",
        answer: "Gebruik openbare pagina's als leer- of prototypereferentie en bouw deze vervolgens opnieuw op met uw eigen branding, tekst en afbeeldingen. Auteursrecht, handelsmerk en handelsopmaak zijn nog steeds van toepassing. LinkToPrompt verleent geen rechten op de sites die u ophaalt.",
      },
      {
        question: "Waar moet ik beginnen in de app?",
        answer: "Open de startpaginatool op linktoprompt.com, plak de openbare winkel-URL, genereer de prompt (en optionele schermafbeelding), bewerk de prijsverlaging en plak deze vervolgens in Bolt of Lovable.",
      },
    ],
  },
  "redesign-website-with-ai-prompt": {
    title: "Ontwerp uw website opnieuw met AI: Oude URL → Moderne herbouwprompt",
    description: "Ontwerp uw website opnieuw met AI: plak de openbare URL van uw oude site in LinkToPrompt voor een AI-ready herbouw-/ontwerpprompt plus een optionele schermgrootte van de volledige pagina. Moderniseer vervolgens in v0, Lovable, Bolt of Cursor.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Kort antwoord: herontwerp uw website met AI vanaf uw eigen URL",
        paragraphs: ["Voor **redesign your website with AI** plakt u uw **own public URL** in [(of](https://www.linktoprompt.com/)[). Je krijgt een AI-ready](/#tool)**text prompt** die de huidige structuur-, kopieer- en lay-outaanwijzingen vastlegt, plus een **optional full-page screenshot**. Plak ze vervolgens allebei in v0, Lovable, Bolt, Cursor of een ander codeerhulpmiddel en vraag om een ​​**modern rebuild** – dezelfde informatiearchitectuur, vernieuwde gebruikersinterface – en niet een vaag ‘laat het er modern uitzien’."],
      },
      {
        heading: "Waarom een bevroren prompt beter is dan ‘ontwerp deze site opnieuw’ in de chat",
        paragraphs: ["De meeste modellen kunnen tijdens de chat niet op betrouwbare wijze door uw live site bladeren. Een kale URL of ‘mijn site voelt gedateerd aan’ levert generieke hero-plus-drie-kolommen-sjablonen en verzonnen statistieken op. Een LinkToPrompt-export bevriest **what exists today** (navigatielabels, sectievolgorde, knopwerkwoorden), zodat de herontwerpprompt kan zeggen wat te behouden en wat te restylen."],
      },
      {
        heading: "Stap voor stap: oude URL → moderne herbouwprompt + screenshot",
        paragraphs: ["**1. Pick the page to modernize.** Begin met de startpagina of de landings-URL met het hoogste verkeer, waar belangrijke teksten in de initiële HTML verschijnen."],
      },
      {
        heading: "Rebuild vs. Design-modus voor een herontwerp",
        paragraphs: ["Gebruik **Rebuild** om de sectievolgorde en labels te vergrendelen vóór enige visuele wijziging. Gebruik **Design** als u een tokeninventaris van de *oude* site wilt, zodat u het model kunt instrueren welke tokens moeten worden ingetrokken (bijvoorbeeld: \"vervang primair #... door ons nieuwe merkblauw; blijf kophiërarchie\"). Veel teams voegen beide exports samen in één `redesign-spec.md`."],
      },
      {
        heading: "Gereedschapsspecifieke opmerkingen: v0, Lovable, Bolt, Cursor",
        paragraphs: ["**⟦B14⟧:** Knip eerst de banden af die je gaat restylen; plaats nieuwe ontwerpfiches bovenaan; voeg de schermafbeelding toe; exporteer naar uw repository voor responsief polijsten."],
      },
      {
        heading: "Controleer de checklist voordat u het herontwerp verzendt",
        paragraphs: ["Bevestig **information architecture**: dezelfde primaire navigatietaken en sectievolgorde tenzij u opzettelijk een band hebt doorgesneden. Bevestig **copy fidelity** voor prijzen, juridische zaken en CTA's die u wilde behouden. Bevestig **no invented social proof**."],
      },
    ],
    faq: [
      {
        question: "Hoe ontwerp ik mijn website opnieuw met AI met behulp van LinkToPrompt?",
        answer: "Plak de URL van uw openbare pagina in LinkToPrompt, genereer een prompt voor opnieuw opbouwen (en optioneel ontwerp) plus een optionele schermafbeelding van de volledige pagina, bewerk een keep-vs-replace-overzicht en plak deze vervolgens in v0, Lovable, Bolt of Cursor en herhaal de acceptatiecontroles.",
      },
      {
        question: "Is dit hetzelfde als het klonen van de site van iemand anders?",
        answer: "Nee. Deze workflow moderniseert uw eigen openbare pagina: bewaar uw productfeiten en sectietaken, vernieuw de gebruikersinterface. Het klonen van een site van derden voor het leren vereist nog steeds zorg met handelsmerken en onderscheidend ontwerp.",
      },
      {
        question: "Heb ik de schermafbeelding nodig om opnieuw te ontwerpen met AI?",
        answer: "Nee. De tekstprompt wordt automatisch gegenereerd. De schermvullende schermafbeelding helpt bij de spatiëring en het visuele gewicht. Als het vastleggen mislukt, ga dan verder met de tekstprompt en noteer zelf de visuele doelen.",
      },
      {
        question: "Moet ik de Rebuild- of Design-modus gebruiken voor een herontwerp?",
        answer: "Herbouw eerst om de structuur en CTA's te bevriezen. Ontwerp helpt bij het inventariseren van oude tokens die u wilt vervangen. Veel teams voegen beide samen in één herontwerpopdracht.",
      },
      {
        question: "Kan AI een JavaScript-zware SPA opnieuw ontwerpen op basis van mijn URL?",
        answer: "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geef de voorkeur aan een meer statische openbare URL of voeg ontbrekende regio's handmatig toe voordat u hierom vraagt.",
      },
      {
        question: "Slaat LinkToPrompt mijn oude site-URL of herontwerpprompt op?",
        answer: "Nee. Er zijn geen accounts en geen server-side opslag van URL's, aanwijzingen of schermafbeeldingen. Bewaar de opdracht in uw repository als u versiegeschiedenis nodig heeft.",
      },
    ],
  },
  "reverse-engineer-website-with-ai": {
    title: "Reverse-engineering van een website met AI (prompt + screenshot)",
    description: "Reverse-engineering van elke openbare site met AI: deconstrueer de lay-out, componenten en CTA's in een korte versie en ontvang vervolgens een herbouwprompt + optioneel screenshot van de volledige pagina voor Cursor, v0 of Claude.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Kort antwoord: reverse-engineer de structuur en vraag vervolgens om een ​​herbouw",
        paragraphs: ["Voor **reverse engineer a website with AI** behandel je de livepagina als een verwijzing naar **analyze**, en niet als een bestand om te stelen. Verdeel de openbare pagina in lay-outsecties, componentenhiërarchie, navigatie, typografie/spatie-aanwijzingen en CTA's; schrijf die uitsplitsing op; converteer het vervolgens naar een herbouw- of ontwerpprompt voor ChatGPT, Claude, Cursor, v0, Lovable, Bolt, of een generieke codeeragent."],
      },
      {
        heading: "Wat “reverse engineer website-ontwerp” zou moeten betekenen",
        paragraphs: ["Handige reverse engineering is **structural literacy**: welke banden op de pagina worden gestapeld, welke UI-stukken worden herhaald, hoe navigatie en CTA's de aandacht sturen, en welke type-/afstandsrollen de hiërarchie leesbaar maken. Het gaat niet om het rippen van assets, het klonen van logo's of het verzenden van een vergelijkbaar merk."],
      },
      {
        heading: "Stap voor stap met LinkToPrompt-modi",
        paragraphs: ["Open [, plak de openbare http(s)-URL en kies een modus die overeenkomt met de taak:](/#tool)"],
      },
      {
        heading: "Kopiëren en plakken: promptsjabloon voor reverse engineering-analyse",
        paragraphs: ["Gebruik dit sjabloon in de chat of sla het op als `reverse-engineer.md`. Vul lege plekken in uit de LinkToPrompt-export (en uit de optionele schermafbeelding). Houd de koppen stabiel: modellen volgen ze betrouwbaarder dan proza ​​in vrije vorm."],
      },
      {
        heading: "Van schriftelijke uitsplitsing tot wederopbouw",
        paragraphs: ["Zodra de sjabloon is gevuld, voegt u de **written teardown** samen met de **⟦B0⟧ export**: behoud de sectievolgorde van de export wanneer deze overeenkomt met de livepagina, en behoud uw componentnamen wanneer deze duidelijker zijn voor uw stapel."],
      },
      {
        heading: "Respecteer auteursrechten en handelsmerken",
        paragraphs: ["Reverse engineering voor **learning and prototyping** is anders dan het kopiëren van een merk. Auteursrecht, handelsmerk en handelsopmaak zijn nog steeds van toepassing op onderscheidende ontwerpen, logo's en marketingteksten. Stuur geen merken van een ander bedrijf of een verwarrend vergelijkbare gebruikersinterface alsof deze van u zijn."],
      },
      {
        heading: "Probeer de demontage op een echte URL",
        paragraphs: ["Open [, plak een openbare referentie-URL, voer](/#tool)**Page as context** of **Rebuild this web app** uit, download de optionele schermafbeelding wanneer deze verschijnt en vul het analysesjabloon in voordat u een model om code vraagt. Basisprincipes van extractie: [. Ontwerpfiches:](/blog/turn-website-into-ai-prompt)[. Afbeelding + tekst:](/blog/copy-website-design-system-ai)[. Specificatieschecklist:](/blog/screenshot-to-prompt-website-rebuild)[. Reageren + Tailwind overdracht:](/blog/prompt-engineering-ai-coding-tools)[. Agentoverdrachten:](/blog/url-to-tailwind-react-prompt)[,](/blog/clone-website-with-github-copilot)[. Winkelschermen:](/blog/lovable-to-nextjs-prompt)[.](/blog/rebuild-online-store-bolt-lovable)"],
      },
    ],
    faq: [
      {
        question: "Hoe reverse-engineer ik een website met AI zonder het merk te kopiëren?",
        answer: "Deconstrueer de lay-out, componenten, navigatie en CTA's in een schriftelijke opdracht en bouw deze vervolgens opnieuw op met uw eigen naam, logo, kleuren en tekst. Gebruik de referentie voor structuur en hiërarchie, niet voor het verzenden van handelsmerken van derden of vergelijkbare branding.",
      },
      {
        question: "Welke LinkToPrompt-modus is het beste voor reverse engineering?",
        answer: "Gebruik Pagina als context voor een geschreven demontage, Bouw deze webapp opnieuw op als je sectie- en componentstructuur nodig hebt voor codeertools, en Kopieer het ontwerp als je vooral tokens en visuele hiërarchie nodig hebt. Maatwerk voor één gerichte analysevraag.",
      },
      {
        question: "Heb ik de schermafbeelding van de volledige pagina nodig om een ​​pagina te reverse-engineeren?",
        answer: "Nee. De AI-tekstprompt van openbare HTML is voldoende om te starten. De optionele schermafbeelding helpt bij de afstand, uitlijning en het visuele gewicht. Als het vastleggen mislukt, werkt de tekstprompt nog steeds. Let zelf op visuele onbekenden.",
      },
      {
        question: "Kan ik een website deconstrueren in componenten met AI voor Cursor of v0?",
        answer: "Ja. Vul een componentenhiërarchie uit de LinkToPrompt-export (of de analysesjabloon) en plak die opdracht vervolgens in Cursor, v0, Lovable, Bolt, ChatGPT of Claude. Vraag eerst om structuur, daarna om visuele verfijning.",
      },
      {
        question: "Zal dit werken op een JavaScript-zware web-app?",
        answer: "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geef de voorkeur aan een openbare marketing- of document-URL, of voeg ontbrekende regio's handmatig toe aan uw analysesjabloon.",
      },
      {
        question: "Is reverse-engineering van de site van een concurrent toegestaan?",
        answer: "Het bestuderen van openbare pagina's voor het leren of het maken van prototypen is gebruikelijk, maar het auteursrecht, het handelsmerk en de voorwaarden van de site zijn nog steeds van toepassing. Reproduceer geen onderscheidende merkelementen en stuur geen verwarrend vergelijkbare product-UI zonder toestemming.",
      },
    ],
  },
  "screenshot-to-prompt-website-rebuild": {
    title: "Screenshot om te vragen: koppel een opname van een volledige pagina met AI-tekst",
    description: "Schermafbeelding voor prompt: koppel een website-opname van een volledige pagina met de AI-tekstexport van LinkToPrompt in ChatGPT, Claude, Cursor, v0, Lovable of Bolt: de prompt werkt nog steeds als de afbeelding mislukt.",
    readingTime: "10 min",
    sections: [
      {
        heading: "Tekstprompts en schermafbeeldingen beantwoorden verschillende vragen",
        paragraphs: ["Wanneer u een website opnieuw opbouwt met AI, vertelt een **text prompt** het model wat de pagina zegt en hoe deze is gestructureerd. Een **full-page screenshot** laat zien hoe die stukken er feitelijk samen uitzien: spatiëring, uitlijning, contrast en visueel gewicht dat HTML-samenvattingen vaak afvlakken."],
      },
      {
        heading: "Wat LinkToPrompt genereert op basis van een URL",
        paragraphs: ["Je plakt een **public http(s) URL**. LinkToPrompt haalt de HTML van de pagina op (met SSRF-beveiliging), extraheert nuttige signalen en gebruikt OpenAI om een ​​gepolijste prompt te produceren die is afgestemd op uw modus (opnieuw opbouwen, ontwerp, context of aangepast) en doeltool."],
      },
      {
        heading: "Waarom het paar beide alleen verslaat",
        paragraphs: ["Alleen al een schermafbeelding dwingt het model tot **OCR and guess**: knoplabels, kophiërarchie en formuliervelden worden pixels. Modellen bedenken vaak afstandssystemen of missen herhaalde kaartpatronen. Alleen al een tekstprompt is sterk wat betreft snaren en sectievolgorde, maar zwakker wat betreft dichtheid, witruimte en “deze band voelt zwaarder aan dan die.”"],
      },
      {
        heading: "Stap voor stap: URL naar prompt + screenshot",
        paragraphs: ["Open [, plak de openbare referentie-URL, kies](/#tool)**Rebuild** (of Ontwerp als u voornamelijk tokens nodig heeft), kies uw doeltool en laat de optionele schermafbeelding ingeschakeld. Genereer."],
      },
      {
        heading: "Hoe u beide in elke AI-bouwer kunt koppelen",
        paragraphs: ["**⟦B9⟧ and ⟦B12⟧:** Plak de prompt en upload of plak vervolgens de gedownloade schermafbeelding in hetzelfde bericht. Visuele chats gebruiken de afbeelding voor de lay-out, terwijl de tekst de labels exact houdt. LinkToPrompt brengt deze tip naar boven wanneer ChatGPT of Claude als doel is geselecteerd."],
      },
      {
        heading: "Wanneer de schermafbeelding het meest helpt, en wanneer niet",
        paragraphs: ["Schermafbeeldingen helpen als de pagina **visually dense** is: overlappende lagen, ongebruikelijke rasters, strakke lettertypeschalen of merkkleuren die door extractie slechts gedeeltelijk worden vastgelegd. Ze helpen ook als de openbare HTML dun is, maar de weergegeven marketingpagina nog steeds een duidelijke lay-out heeft die u in de opname kunt zien."],
      },
    ],
    faq: [
      {
        question: "Wat betekent 'screenshot om te vragen' met LinkToPrompt?",
        answer: "Het betekent het gebruik van een schermvullende schermafbeelding samen met een tekstprompt gegenereerd op basis van een openbare URL. LinkToPrompt maakt de tekstprompt van opgehaalde HTML via OpenAI en kan ernaast een optionele schermafbeelding weergeven die u kunt downloaden en bijvoegen in een AI-builder.",
      },
      {
        question: "Is de schermafbeelding vereist om de tekstprompt te laten werken?",
        answer: "Nee. De tekstprompt wordt onafhankelijk gegenereerd. Als de screenshot-backend niet beschikbaar is of als u de optie uitschakelt, krijgt u nog steeds de AI-ready-prompt.",
      },
      {
        question: "Stuurt LinkToPrompt de schermafbeelding naar OpenAI?",
        answer: "Nee. OpenAI verwerkt de geëxtraheerde pagina-inhoud om de tekstprompt te genereren. De schermafbeelding wordt vastgelegd via een afzonderlijke serverproxy en wordt niet door LinkToPrompt naar OpenAI verzonden.",
      },
      {
        question: "Kan ik een site opnieuw opbouwen op basis van alleen een screenshot?",
        answer: "Je kunt het proberen, maar modellen interpreteren labels vaak verkeerd en bedenken structuur. Het koppelen van de schermafbeelding aan een URL-naar-prompt-tekstexport geeft duidelijkere tekenreeksen, sectievolgorde en beperkingen.",
      },
      {
        question: "Welke modus moet ik gebruiken voor een website-screenshot naar de codepromptworkflow?",
        answer: "Gebruik Rebuild als u lay-outgebieden en interactieve aanwijzingen voor codeerhulpmiddelen wilt. Gebruik Design wanneer tokens en visuele hiërarchie het belangrijkst zijn. Veel mensen genereren Rebuild en voegen vervolgens een kort ontwerpfragment toe voordat ze de schermafbeelding bijvoegen.",
      },
    ],
  },
  "turn-website-into-ai-prompt": {
    title: "Website om te vragen: verander elke site in een AI-prompt + screenshot",
    description: "Website om een ​​website te prompten/om te zetten in een AI-prompt: plak een openbare URL voor gestructureerde prijsverlaging plus een optionele schermvullende schermafbeelding voor ChatGPT, Claude, Cursor, v0 en meer. Tekst werkt nog steeds als het vastleggen mislukt.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Kort antwoord: maak van een website een AI-prompt (URL → prompt)",
        paragraphs: ["Hier is **how to turn a website into an AI prompt**: plak een openbare URL in [(of](https://www.linktoprompt.com/)[). Die](/#tool)**website to prompt** / **URL to prompt** stap levert gestructureerde, AI-ready prijsverlagingen op (titel, secties, CTA's en lay-outaanwijzingen), zodat u de pagina opnieuw kunt opbouwen of analyseren zonder onbewerkte HTML te dumpen. Kies een modus en doeltool en kopieer vervolgens de prompt. Je krijgt ook een **optional full-page screenshot** naast de tekst; als het vastleggen mislukt, wordt de **text prompt still works**."],
      },
      {
        heading: "Wat LinkToPrompt leest (en wat niet)",
        paragraphs: ["LinkToPrompt haalt **publicly available HTML** op via HTTP. Het ontleedt de documentstructuur (koppen, alinea's, links, afbeeldingen met alternatieve tekst en veelgebruikte metatags) en vat ontwerpsignalen samen, zoals primaire kleuren en lettertypefamilies, wanneer deze in CSS of inline-stijlen verschijnen."],
      },
      {
        heading: "Stap voor stap: van URL naar bruikbare kloonprompt",
        paragraphs: ["Begin met **goal**, niet met de URL. Voor het opnieuw opbouwen van het hele product is de Rebuild-modus en een coderingsgericht doel zoals Cursor nodig. Voor het uitleggen van de pagina aan ChatGPT voor een verkoopbriefing is de Context-modus nodig. Voor het kopiëren van look-and-feel is de ontwerpmodus nodig. De tool past sectiekoppen en instructies in de uitvoer hiervoor aan."],
      },
      {
        heading: "Modus en doeltool kiezen",
        paragraphs: ["**Rebuild** legt de nadruk op lay-outgebieden, componentgrenzen en interactieve elementen, zodat een agent een werkende interface kan creëren. **Design** legt de nadruk op tokens (kleuren, typeschaal, spatiëring) en visuele hiërarchie voor ontwerpsysteemwerk; zie [.](/blog/copy-website-design-system-ai)**Context** vlakt de pagina af tot een leesbaar verhaal dat geschikt is voor analyse, samenvattingen of productvragen in ChatGPT en Claude, meer gedetailleerd behandeld in [. Met](/blog/website-to-prompt-chatgpt-claude)**Custom** kunt u sturen met uw eigen instructielijn."],
      },
      {
        heading: "Kwaliteitscontroles voordat u op verzenden klikt",
        paragraphs: ["Controleer **critical strings**: productnaam, prijzen, juridische disclaimers en CTA-tekst. Bij het extraheren kan tekst in afbeeldingen of canvaselementen ontbreken; vervang deze handmatig."],
      },
      {
        heading: "Wanneer opnieuw genereren versus handmatig bewerken",
        paragraphs: ["Opnieuw genereren wanneer u de modus of het doelgereedschap wijzigt, waardoor de kaderparagrafen bovenaan de prompt worden herschreven. Met de hand bewerken als de structuur goed is, maar een paar feiten onjuist zijn; dat is sneller en zorgt voor stabiele sectiegrenzen die het model al zag."],
      },
      {
        heading: "Meer gidsen",
        paragraphs: ["Na extractie een herbruikbaar skelet nodig? Zie [. Liever een productspecificatieoverzicht? Zie](/blog/web-app-clone-prompt-template)[. Liever een structuurdemontage vóór het coderen? Zie](/blog/website-to-prd-prompt)[. Een Lovable/Bolt/v0 voorbeeld converteren naar Next.js? Zie](/blog/reverse-engineer-website-with-ai)[. Uw eigen site moderniseren? Zie](/blog/lovable-to-nextjs-prompt)[. Een winkelpagina opnieuw opbouwen? Zie](/blog/redesign-website-with-ai-prompt)[. Slechts één UI-band? Zie](/blog/rebuild-online-store-bolt-lovable)[.](/blog/copy-ui-section-from-website-ai)"],
      },
    ],
    faq: [
      {
        question: "Hoe verander ik een website in een AI-prompt?",
        answer: "Plak een openbare URL in LinkToPrompt, kies een modus en doeltool en kopieer vervolgens de gestructureerde prijsverlaging. Die stap van website naar prompt/URL naar prompt levert koppen, CTA's, lay-outaanwijzingen en kopieersignalen op, plus een optioneel screenshot van een volledige pagina naast de tekst.",
      },
      {
        question: "Wat is een website-naar-prompt- of URL-naar-prompt-workflow?",
        answer: "U plakt de URL van een openbare pagina, LinkToPrompt haalt de HTML op en genereert een AI-ready markdown (en optioneel een screenshot van de volledige pagina). Vervolgens plak je die bevroren opdracht in ChatGPT, Claude, Cursor of een ander hulpmiddel in plaats van te hopen dat het model door de live link kan bladeren.",
      },
      {
        question: "Geeft LinkToPrompt een kloonprompt en een screenshot?",
        answer: "Ja. Elke run produceert een AI-ready tekstprompt uit openbare HTML. Een schermvullende schermafbeelding is optioneel en wordt naast de prompt weergegeven wanneer het vastleggen is gelukt. Als de schermafbeelding mislukt, werkt de tekstkloonprompt nog steeds.",
      },
      {
        question: "Kan LinkToPrompt toegang krijgen tot pagina's achter een login?",
        answer: "Nee. Het haalt alleen openbare HTML op. Als inhoud alleen verschijnt nadat u zich heeft aangemeld, exporteert u handmatig wat u nodig heeft of gebruikt u een openbare staging-URL.",
      },
      {
        question: "Voert het JavaScript uit op de pagina?",
        answer: "Nee. Het parseert het initiële HTML-antwoord. Door klanten gegenereerde sites hebben mogelijk een andere openbare URL of extra opmerkingen van u nodig.",
      },
      {
        question: "Worden mijn URL's op jullie servers opgeslagen?",
        answer: "LinkToPrompt is ontworpen om ingediende URL's of gegenereerde prompttekst niet op te slaan voor later ophalen. Behandel de uitvoer als elk gevoelig concept en bewaar ze waar u maar wilt.",
      },
      {
        question: "Welke modus moet ik eerst gebruiken?",
        answer: "Gebruik Context om onbekende pagina's te verkennen, Ontwerp voor visuele extractie en Herbouw als u een code-achtige structuur wilt. U kunt van modus wisselen en de uitgangen vergelijken.",
      },
      {
        question: "Kan ik de prompt commercieel gebruiken?",
        answer: "De prompt beschrijft de openbare inhoud van een site van derden. Respecteer handelsmerken, auteursrechten en gebruiksvoorwaarden van de site waarnaar u verwijst; LinkToPrompt verleent geen rechten om die site te kopiëren.",
      },
    ],
  },
  "url-to-tailwind-react-prompt": {
    title: "Website-URL om te reageren en Tailwind-code (AI-prompt + screenshot)",
    description: "Verander elke openbare website-URL in React / Next.js + Tailwind CSS met een AI-ready prompt plus een optionele schermvullende schermafbeelding en plak deze vervolgens in Cursor, v0, Lovable, Bolt, ChatGPT of Claude.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Kort antwoord: URL → Reageren + Tailwind prompt (+ screenshot)",
        paragraphs: ["Om een **public website URL into React / ⟦B24⟧ + ⟦B30⟧ CSS** met AI te veranderen, plakt u de URL in [(of](https://www.linktoprompt.com/)[). Je krijgt een AI-ready](/#tool)**text prompt** die structuur, labels en lay-outaanwijzingen uit openbare HTML bevriest, plus een **optional full-page screenshot**. Plak beide in Cursor, v0, Lovable, Bolt, ChatGPT of Claude en vraag om een ​​**React + ⟦B31⟧**-rebuild – componenten, hulpprogrammaklassen en nepgegevens – en geen vaag ‘maak dit in Tailwind’."],
      },
      {
        heading: "Waarom “converteer deze URL naar Tailwind” mislukt zonder een bevroren opdracht",
        paragraphs: ["De meeste codeertools kunnen een livepagina tijdens de chat niet op betrouwbare wijze crawlen. Een kale URL of “converteer deze site naar React + Tailwind” produceert generieke kaartrasters, verzonnen statistieken en klassenamen die de referentiehiërarchie negeren. Een LinkToPrompt-export bevriest **what the public HTML actually shows** (navigatielabels, sectievolgorde, knopwerkwoorden), zodat uw stapelregel (\"Next.js App Router, TypeScript, Tailwind CSS\") iets concreets heeft om op te wijzen."],
      },
      {
        heading: "Stap voor stap: publieke URL → Reageren + Tailwind prompt + screenshot",
        paragraphs: ["**1. Pick one public screen.** Geef de voorkeur aan een marketing-, documenten- of landings-URL waarbij koppen en CTA's in de initiële HTML verschijnen. Zware, door de client weergegeven shells kunnen dun worden geëxtraheerd."],
      },
      {
        heading: "Herbouw versus ontwerpmodus voor React + Tailwind",
        paragraphs: ["**Rebuild** vergrendelt de sectievolgorde, geneste regio's en CTA-reeksen - ideaal wanneer u elke band aan een React-component toewijst. **Design** inventariseert kleuren, lettertyperollen, straal en spatiëringsritme – ideaal wanneer u Tailwind thematokens of `@theme` variabelen definieert voordat u de gebruikersinterface codeert."],
      },
      {
        heading: "Koppel de tekstprompt met de schermafbeelding in elk hulpmiddel",
        paragraphs: ["**⟦B12⟧:** Bewaar `references/page-spec.md` en `references/page.png`, @-vermelding beide, vereist Tailwind hulpprogrammaklassen (of tokenklassen) en benoemde componenten. Acceptatiecontroles aan de hand van de labels van de prompt."],
      },
      {
        heading: "Waarschuwingen voordat u de herbouw verzendt",
        paragraphs: ["Extractie is **public HTML only**: SPA's en geauthenticeerde apps kunnen weinig informatie opleveren; voeg ontbrekende regio's handmatig toe. Altijd **replace third-party copy and branding** vóór elke openbare implementatie. De **screenshot is optional**; blokkeer nooit bij een mislukte opname."],
      },
    ],
    faq: [
      {
        question: "Hoe converteer ik een website-URL naar React en Tailwind met AI?",
        answer: "Plak een openbare URL in LinkToPrompt, genereer een Rebuild- en/of Design-prompt plus een optionele schermvullende schermafbeelding, plaats uw Next.js + Tailwind stapel- en bestandsgrenzen vóór en plak deze vervolgens in Cursor, v0, Lovable, Bolt, ChatGPT, of Claude en itereer op basis van de labelchecklists.",
      },
      {
        question: "Moet ik het ontwerp opnieuw opbouwen of kopiëren voor Tailwind-code?",
        answer: "Gebruik Rebuild voor sectievolgorde, componenten en CTA's. Gebruik Kopieer het ontwerp voor kleuren, typerollen en spatiëring die u toewijst aan Tailwind thematokens. Veel teams voegen beide samen in één referentiebestand.",
      },
      {
        question: "Heb ik de schermvullende schermafbeelding nodig om React + Tailwind-code te genereren?",
        answer: "Nee. De tekstprompt wordt zelf gegenereerd uit openbare HTML. De optionele schermafbeelding helpt bij de afstand en het visuele gewicht. Als het vastleggen mislukt, gaat u verder met de tekstprompt.",
      },
      {
        question: "Zal dit werken op een JavaScript-zware SPA?",
        answer: "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun extraheren. Geef de voorkeur aan een meer statische openbare URL of voeg ontbrekende regio's handmatig toe voordat u hierom vraagt.",
      },
      {
        question: "Kan ik de opnieuw opgebouwde gebruikersinterface verzenden met de branding van de referentiesite?",
        answer: "Nee. Gebruik de workflow voor structuur en hiërarchie voor uw eigen project of om te leren. Vervang logo's, handelsmerken en onderscheidende merkmiddelen, tenzij u toestemming heeft.",
      },
    ],
  },
  "web-app-clone-prompt-template": {
    title: "Webapp-kloonprompt: kopieer en plak de sjabloon om elke site te klonen",
    description: "Een herbruikbare promptsjabloon voor een kloon van een webapp (doel, lay-out, componenten, tokens, stapel, beperkingen) plus hoe u deze kunt vullen vanaf een URL met LinkToPrompt.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Wat een \"kloonprompt\" eigenlijk is",
        paragraphs: ["Een **clone prompt** is een gestructureerde opdracht die een AI-coderingstool vertelt wat hij opnieuw moet opbouwen: het doel, de pagina's of secties, de lay-out, componenten, ontwerptokens, interacties, tech-stack en harde beperkingen. Zonder dat skelet levert het ‘klonen van deze webapp’ meestal een generiek dashboard op: verkeerde labels, verzonnen statistieken en standaardinstellingen met paarse kaarten."],
      },
      {
        heading: "Kopiëren en plakken: promptsjabloon voor kloon van web-app",
        paragraphs: ["Maak een `clone-prompt.md` (of plak deze in de chat) met deze **exact headings** op volgorde. Vervang de richtlijnen onder elke kop door details van uw referentiepagina. Modellen volgen stabiele koppen betrouwbaarder dan proza ​​in vrije vorm."],
      },
      {
        heading: "Vul de sjabloon vanaf een echte pagina met LinkToPrompt",
        paragraphs: ["Open [. Plak een](/#tool)**public http(s) URL** waar de belangrijke kopie in de initiële HTML verschijnt; marketingpagina's en documenten extraheren doorgaans beter dan zware shells die alleen voor klanten bedoeld zijn."],
      },
      {
        heading: "Pas het ingevulde sjabloon per gereedschap aan",
        paragraphs: ["**⟦B0⟧:** Voeg bestandsgrenzen toe (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Vraag om een ​​kort plan, daarna de uitvoering. @-vermeld `clone-prompt.md` en voeg de schermafbeelding toe wanneer de chat afbeeldingen accepteert. Geef de voorkeur aan chirurgische follow-ups waarin sjabloonkoppen worden vermeld. Details: [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Auteursrecht en handelsmerken: herbouw je eigen ontwerp",
        paragraphs: ["Een kloonprompt is een **learning and prototyping** hulpmiddel. Auteursrecht, handelsmerk en handelsopmaak zijn nog steeds van toepassing op onderscheidende ontwerpen, logo's, teksten en merkmiddelen. Verzend geen merken, woord-voor-woord marketing of een verwarrend vergelijkbare productinterface van een ander bedrijf alsof deze van u zijn."],
      },
      {
        heading: "Snelle checklist voordat u op genereren klikt in de bouwer",
        paragraphs: ["Bevestig de **Goal**-namen van de sjabloon één scherm. Bevestig dat **Pages / sections** overeenkomt met de opgeschoonde LinkToPrompt-export. Bevestig dat **Constraints** verbod het sociale bewijs heeft uitgevonden. Bevestig dat de tech-stack overeenkomt met de repository die u opent."],
      },
    ],
    faq: [
      {
        question: "Wat is een kloonprompt voor een webapp?",
        answer: "Het is een gestructureerde opdracht – doel, secties, lay-out, componenten, ontwerptokens, interacties, stapel en beperkingen – die een AI-coderingstool kan volgen om een ​​scherm opnieuw op te bouwen. Een herbruikbare sjabloon zorgt ervoor dat deze koppen consistent blijven in alle projecten.",
      },
      {
        question: "Hoe vul ik een kloonprompt in vanaf een live website?",
        answer: "Plak een openbare URL in LinkToPrompt, gebruik de modus Opnieuw opbouwen (en optioneel Ontwerp), bewerk de export en wijs vervolgens secties en tokens toe aan de sjabloon. Voeg je eigen doel, stapel en niet-doelen toe. Download de optionele schermvullende schermafbeelding voor visuele referentie.",
      },
      {
        question: "Moet de screenshot slagen?",
        answer: "Nee. LinkToPrompt genereert de tekstprompt, zelfs als de schermafbeelding niet beschikbaar is. Ga verder met de bewerkte tekst en noteer zelf visuele hiaten.",
      },
      {
        question: "Kan ik dezelfde kloonprompt gebruiken in Cursor, v0, Lovable en Bolt?",
        answer: "Ja. Bewaar hetzelfde ingevulde sjabloon als de bron van de waarheid. Pas de preambule aan: bestandspaden voor Cursor, bijgesneden banden voor v0, product-/schermtaal voor Lovable en Bolt.",
      },
      {
        question: "Is het legaal om de gebruikersinterface van een andere webapp te klonen?",
        answer: "Openbare pagina's kunnen informatie verschaffen over leren en privé-prototypes, maar auteursrecht, handelsmerk en handelsopmaak zijn nog steeds van toepassing. Herbouw met uw eigen branding en geef de identiteit van een ander bedrijf niet door als de uwe, tenzij u daarvoor toestemming heeft.",
      },
    ],
  },
  "website-to-lovable-bolt-v0-prompt": {
    title: "Website naar Lovable, Bolt.new of v0 Prompt (+ schermafbeelding)",
    description: "Verander elke openbare website-URL in een Lovable-, Bolt.new- of v0-prompt plus een optionele schermvullende schermafbeelding: AI-ready korting voor app-shells, landings- en winkelpagina's.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Kort antwoord: website-URL → Lovable / Bolt.new / v0 prompt + screenshot",
        paragraphs: ["Een **website to ⟦B2⟧**, **⟦B3⟧.new** of **⟦B1⟧** prompt begint op dezelfde manier: plak een openbare URL in [(of](https://www.linktoprompt.com/)[), kies](/#tool)**Rebuild** (of **Design**), stel het doelgereedschap in en kopieer de AI-ready markdown plus een **optional full-page screenshot**. Gebruik het voor landingen, app-shells, dashboards of winkelpagina's, niet alleen voor winkelpuien. Een vraag van één regel 'kloon deze SaaS-bestemmingspagina' laat bouwers de labels en sectievolgorde raden; een bevroren **website-to-prompt**-briefje legt vast wat de openbare HTML daadwerkelijk laat zien."],
      },
      {
        heading: "Stap 1: Genereer de prompt (en optionele screenshot)",
        paragraphs: ["Open [. Plak een](/#tool)**public http(s) URL** waar de belangrijke kopie en lay-out in de initiële HTML verschijnen. Marketingpagina's en -documenten werken meestal beter dan zwaar door de klant gerenderde shells."],
      },
      {
        heading: "Stap 2: Wat te plakken in Lovable",
        paragraphs: ["Plak in de chat van Lovable de **edited ⟦B0⟧ export** als het eerste bericht. Leid met een doel van één regel: \"Herbouw dit enkele scherm als een demo met nepgegevens; geen authenticatie.\" Plak vervolgens het volledige markdown-blok."],
      },
      {
        heading: "Stap 3: Wat te plakken in Bolt",
        paragraphs: ["Bolt werkt goed als de prompt leest als een **product brief**: schermnaam, gebruikersdoel, velden en primaire acties. Laat de hoofdtekst LinkToPrompt opnieuw opbouwen en plaats er twee korte regels voor: de gewenste stapel en expliciete niet-doelen (geen betalingen, geen live API's, alleen neprijen)."],
      },
      {
        heading: "Stap 4: Wat te plakken in v0",
        paragraphs: ["v0 heeft de neiging te schitteren op **component-sized**-prompts. Trim de LinkToPrompt-export naar de bands die u het eerst interesseert (held, functieraster, prijsstrook) in plaats van een lange dump van meerdere pagina's in één bericht te dumpen."],
      },
      {
        heading: "Voorbeeld van een promptstructuur die bouwers volgen",
        paragraphs: ["Voordat u in Lovable, Bolt of v0 plakt, geeft u de export LinkToPrompt een korte opdracht die de bouwer kan uitvoeren. Een betrouwbaar skelet ziet er als volgt uit:"],
      },
      {
        heading: "Tips voor iteratie zonder de referentie te verliezen",
        paragraphs: ["Bewaar de opgeschoonde prijsverlaging in een bestand (`reference.md`), zodat elke vervolgactie dezelfde bron van waarheid citeert. Wanneer de bouwer afdwaalt, plakt u alleen de niet-overeenkomende sectie (niet opnieuw het hele document) en vermeldt u de acceptatiecriteria: 'Het primaire CTA-label komt overeen met de prompt', 'Zijbalk bevat vijf items in de sectie voor opnieuw opbouwen.'"],
      },
      {
        heading: "Gerelateerde werkstromen",
        paragraphs: ["Speciale builderpaden: [,](/blog/clone-website-with-lovable)[. Een winkelpui of productraster bouwen? Zie](/blog/clone-website-with-⟦B3⟧)[. In plaats daarvan een lokale agent inbouwen? Zie](/blog/rebuild-online-store-bolt-lovable)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[of](/blog/clone-website-with-windsurf-replit-agent)[. Een Lovable/Bolt/v0 app exporteren naar Next.js App Router? Zie](/blog/clone-website-with-gemini)[.](/blog/lovable-to-nextjs-prompt)"],
      },
    ],
    faq: [
      {
        question: "Kan LinkToPrompt een Bolt.new of Lovable AI builder-prompt genereren vanaf een website?",
        answer: "Ja. Plak een openbare URL, stel het doelgereedschap in op Lovable, Bolt of v0 en kopieer de AI-ready markdown (plus een optionele schermafbeelding van een volledige pagina). Dezelfde opgeschoonde tekst plakt in elk van de drie bouwers.",
      },
      {
        question: "Is dit een Bolt.new / Lovable AI-winkelbouwerprompt?",
        answer: "Het kan zijn. Gebruik de herbouwmodus voor een openbare winkel, collectie of product-URL en plak deze vervolgens in Bolt of Lovable met nepproducten en zonder live afrekenen. Voor een winkelgerichte checklist raadpleegt u de onlinewinkelgids die in dit artikel is gelinkt.",
      },
      {
        question: "Heb ik de schermafbeelding nodig voor Lovable, Bolt of v0?",
        answer: "Nee. De tekstprompt wordt automatisch gegenereerd. De schermvullende schermafbeelding is een optionele visuele basis. Als de schermafbeelding niet beschikbaar is, ga dan verder met de tekstprompt en noteer zelf eventuele visuele onbekenden.",
      },
      {
        question: "Hoe verander ik een Lovable.dev-app in een Next.js-conversieprompt?",
        answer: "Genereer een Rebuild-prompt vanuit de openbare Lovable voorbeeld-URL en volg vervolgens de handleiding Lovable.dev naar Next.js: plak die opdracht in Cursor of een andere agent en vraag om een ​​App Router-scaffold.",
      },
      {
        question: "Moet ik de Rebuild- of Design-modus gebruiken voor deze tools?",
        answer: "Gebruik Rebuild als u sectiestructuur, CTA's en componentregio's wilt. Gebruik Ontwerp als u vooral kleuren, tekst en spatiëring nodig heeft. Bij veel workflows wordt eerst Rebuild uitgevoerd en vervolgens een kort ontwerpfragment voor tokens geplakt.",
      },
      {
        question: "Zal Lovable, Bolt of v0 de live website voor mij ophalen?",
        answer: "Vertrouw daar niet op. Plak de LinkToPrompt-markering (en voeg indien mogelijk de schermafbeelding toe) zodat de bouwer een bevroren paginavormige opdracht heeft in plaats van een kale URL.",
      },
      {
        question: "Kan ik deze workflow gebruiken voor een winkel- of etalagepagina?",
        answer: "Ja voor één openbare productvermelding, collectie of winkelbestemmingspagina waarvan de tekst in de HTML wordt weergegeven. Reik de eerste doorgang naar één scherm, gebruik nepproducten en prijzen uit de prompt en sla het live afrekenen over. Zie de speciale onlinewinkelgids voor winkelaanwijzingen Bolt en Lovable.",
      },
      {
        question: "Is dit hetzelfde als het pixel-perfect klonen van een concurrent?",
        answer: "Nee. De workflow biedt een specificatiehulpmiddel voor het opnieuw opbouwen met uw eigen productidentiteit. Auteursrecht, handelsmerk en handelsopmaak zijn nog steeds van toepassing op onderscheidende ontwerpen. Gebruik referenties voor leren en prototypen, tenzij u toestemming hebt.",
      },
      {
        question: "Wat als Bolt.new of Lovable getuigenissen of statistieken bedenkt?",
        answer: "Reageer met een checklist: verwijder alle statistieken, prijzen of citaten die niet in de LinkToPrompt tekst staan. Geef de voorkeur aan ‘match de promptstrings’ boven ‘maak het overtuigender’.",
      },
    ],
  },
  "website-to-prd-prompt": {
    title: "Website naar PRD: Productspecificatieprompt voor AI-bouwers",
    description: "Website naar PRD: verander elke openbare webapp-URL in een productspecificatieprompt plus optionele screenshot: verhalen, vereisten en acceptatiecriteria voor AI-bouwers.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Kort antwoord: website naar PRD vanaf een openbare URL",
        paragraphs: ["Een **website to PRD**-workflow verandert een openbare webapp of marketing-URL in een **product-spec prompt** – probleemstelling, gebruikers, uit te voeren taken, schermvereisten, gegevensvelden en acceptatiecriteria – voordat u een AI-bouwer vraagt ​​om code te schrijven. Plak de URL in [(of](https://www.linktoprompt.com/)[), genereer een AI-ready tekstprompt plus een](/#tool)**optional full-page screenshot**, en geef die export vervolgens een nieuwe vorm in een PRD die de bouwer kan uitvoeren. Als het vastleggen mislukt, wordt de **text prompt still works**."],
      },
      {
        heading: "Wanneer een PRD-prompt een herbouwprompt verslaat",
        paragraphs: ["Gebruik een **product-spec prompt** als de livepagina een referentie is voor *wat het product doet*, en niet een ontwerp dat je pixel voor pixel moet matchen. Typische gevallen: competitieve demontage in uw eigen roadmap, het omzetten van een marketingsite van een concurrent in backlog-verhalen, of het informeren van een AI-bouwer voordat u een stapel kiest."],
      },
      {
        heading: "Stap 1: Genereer de paginabeschrijving (+ optionele screenshot)",
        paragraphs: ["Open [. Plak er één](/#tool)**public http(s) URL**. Kies **Rebuild** als u regio's, CTA's en veldachtige labels wilt; kies **Context** als je vooral een leesbaar verhaal nodig hebt voor onderzoek. Stel het doelgereedschap in op de bouwer die u vervolgens gaat briefen (Cursor, Lovable, Bolt, v0, ChatGPT, Claude of generiek)."],
      },
      {
        heading: "Stap 2: Geef de export een nieuwe vorm in een PRD-skelet",
        paragraphs: ["Behoud de secties LinkToPrompt als **evidence** en herschrijf vervolgens de bovenkant van het document als productspecificatie. Een betrouwbaar skelet ziet er als volgt uit:"],
      },
      {
        heading: "Stap 3: Schrijf vereisten die AI-bouwers kunnen uitvoeren",
        paragraphs: ["Vertaal de zichtbare gebruikersinterface naar **testable requirements**, niet naar vibraties. 'Primaire CTA start proefperiode' wordt 'Primair knoplabel komt overeen met de referentiereeks; klik opent `/signup` stub met nepsucces.' Formulieren worden veldlijsten: naam, type, vereist, validatiehint."],
      },
      {
        heading: "Voorbeeld PRD-promptblok (invullen vanuit uw export)",
        paragraphs: ["Na het opruimen plaatst u een kort blok zoals hieronder en plakt u vervolgens de hoofdtekst LinkToPrompt onder een kop `## Reference page extraction`:"],
      },
      {
        heading: "Bekijk de checklist voordat u deze overdraagt ​​aan een AI-bouwer",
        paragraphs: ["Bevestig dat elke acceptatielijn verband houdt met iets in de opgeschoonde extractie of uw eigen productstem, en niet met geraden concurrentiestatistieken. Bevestig dat niet-doelen twee keer verschijnen: één keer in de PRD-header en één keer in het eerste chatbericht aan de bouwer."],
      },
      {
        heading: "Gerelateerde werkstromen",
        paragraphs: ["Extractieoverzicht: [. Structuur afbreken:](/blog/turn-website-into-ai-prompt)[. UI-kloonpaden:](/blog/reverse-engineer-website-with-ai)[,](/blog/clone-web-app-ui-with-ai)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[,](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "Wat betekent “website naar PRD”?",
        answer: "Het betekent dat je een openbare website of web-app-URL moet omzetten in een prompt in de vorm van productvereisten (gebruikers, bereik, vereisten en acceptatiecriteria), zodat een AI-bouwer je product kan implementeren in plaats van te raden op basis van alleen een kale URL of screenshot.",
      },
      {
        question: "Waarin verschilt een PRD-prompt van een herbouwprompt?",
        answer: "Een herbouwprompt legt de nadruk op lay-outgebieden, labels en visuele hiërarchie voor het klonen van een scherm. Een PRD-prompt benadrukt de productintentie, reikwijdte en testbare vereisten. Je vertrekt vaak vanuit dezelfde LinkToPrompt-export en herschrijft de bovenkant van het document.",
      },
      {
        question: "Voert LinkToPrompt automatisch een voltooide PRD uit?",
        answer: "Nee. Het genereert een AI-ready paginaoverzicht van openbare HTML plus een optioneel screenshot van de volledige pagina. U hervormt die opdracht in PRD-secties en acceptatiecriteria voordat u deze aan een bouwer overhandigt.",
      },
      {
        question: "Heb ik de schermafbeelding nodig voor een website-naar-PRD-workflow?",
        answer: "Nee. De tekstprompt is voldoende om vereisten op te stellen. Voeg de optionele schermafbeelding toe als u visuele basis wilt voor de spatiëring en hiërarchie. Als het vastleggen mislukt, gaat u verder met de tekstprompt.",
      },
      {
        question: "Welke LinkToPrompt-modus moet ik gebruiken voor een PRD?",
        answer: "Gebruik Rebuild wanneer CTA's, formulieren en sectiestructuur van belang zijn voor vereisten. Gebruik Context wanneer je vooral leesbare paginaverhalen nodig hebt voor onderzoek. Veel teams voeren Rebuild één keer uit en bewerken vervolgens de export naar PRD-koppen.",
      },
      {
        question: "Kan ik dit gebruiken voor geverifieerde productdashboards?",
        answer: "LinkToPrompt haalt alleen openbare HTML op. Voor apps die alleen inloggen, gebruikt u een openbare marketing- of documenten-URL, of plakt u de ontbrekende regio's zelf in de PRD.",
      },
      {
        question: "Zal de AI statistieken of getuigenissen uitvinden in de PRD?",
        answer: "Dat zou kunnen, tenzij je het verbiedt. Geef aan dat statistieken, onderscheidingen en citaten afkomstig moeten zijn van de opgeschoonde referentie of uw eigen goedgekeurde kopie, en verwijder alles wat tijdens de beoordeling is bedacht.",
      },
    ],
  },
  "website-to-prompt-chatgpt-claude": {
    title: "Website naar ChatGPT/Claude Prompt + screenshot",
    description: "Plak een openbare URL voor een contextprompt die klaar is voor ChatGPT/Claude, plus een optionele schermgrootte van een volledige pagina. Gratis, geen account: tekst werkt zelfs als het vastleggen mislukt.",
    readingTime: "10 min",
    sections: [
      {
        heading: "Kort antwoord: website om te vragen naar ChatGPT en Claude",
        paragraphs: ["**Website to prompt** voor ChatGPT en Claude betekent het converteren van een openbare webpagina naar leesbare markdown (koppen, hoofdtekst, lijsten en metagegevens) en vervolgens het **URL to prompt**-blok als context plakken. LinkToPrompt biedt ook een **optional full-page screenshot** naast de tekst. Een kale link is slechts een string; de meeste chats halen de pagina niet voor je op. Gebruik [of](https://www.linktoprompt.com/)[in de](/#tool)**Context**-modus om dat document gratis en zonder account te produceren. Als de schermafbeelding niet beschikbaar is, wordt het bestand **text prompt still works**."],
      },
      {
        heading: "Eerlijke grenzen van HTML-extractie",
        paragraphs: ["LinkToPrompt leest publiekelijk bereikbare HTML. Het logt u niet in op sites, voert geen volledige weergave aan de clientzijde uit en bewaart uw URL of uitvoer op de server niet voor later opzoeken. Deze beperkingen beschermen de privacy, maar betekenen dat u verstandig URL's moet kiezen."],
      },
      {
        heading: "Het bericht structureren in ChatGPT",
        paragraphs: ["Zet **instructions first**, context tweede. Voorbeeldopener: \"Gebruik alleen de onderstaande PAGINACONTEXT. Citeer de sectiekoppen wanneer u antwoordt. Als er informatie ontbreekt, zeg dat dan.\" Plak vervolgens de LinkToPrompt Contextuitvoer."],
      },
      {
        heading: "Het bericht structureren in Claude",
        paragraphs: ["Claude kan goed overweg met grote contextvensters, maar **trim boilerplate** voetteksten en dubbele navigatie om tokens voor de inhoud op te slaan. Houd het instructieblok kort en krachtig."],
      },
      {
        heading: "Tokenbudget en chunkingstrategie",
        paragraphs: ["Lange beleidspagina's en documentatiehubs kunnen comfortabele contextgroottes overschrijden, zelfs in modellen met een groot venster. **Chunk by heading**: plak één H2-subboom per bericht met een gedeelde instructiepreambule opgeslagen in het eerste bericht."],
      },
      {
        heading: "Gebruik cases die goed werken",
        paragraphs: ["**Competitive teardowns**: extraheer de positioneringspagina van een rivaal, vraag om differentiatiehoeken zonder hun routekaart uit te vinden. **Support deflection**: zet een openbare veelgestelde vraag om in e-mailsjablonen voor klanten, waarbij de links behouden blijven. **Policy review**: termensecties samenvatten; markeer dubbelzinnige taal zonder juridisch advies."],
      },
      {
        heading: "Kopie voor veiligheid, privacy en compliance",
        paragraphs: ["Openbare HTML kan nog steeds e-mails, werknemersnamen of interne paden in opmerkingen en metagegevens bevatten. Bekijk de prijsverlaging en redigeren voordat u deze naar externe chatproviders verzendt, als uw beleid dit vereist."],
      },
      {
        heading: "Van contextchat naar actie",
        paragraphs: ["Zodra de chatanalyse is uitgevoerd, kunt u de conclusies in **build prompts** verwerken. Een landingsvernieuwing kan starten in Context en vervolgens overgaan naar de modus Opnieuw opbouwen voor [.](/blog/rebuild-landing-page-prompt)"],
      },
    ],
    faq: [
      {
        question: "Bladert ChatGPT door de URL als ik alleen de link plak?",
        answer: "Een kale URL is in de meeste workflows geen vervanging voor pagina-inhoud. Plak de uitgepakte markdown of schakel browsen in als uw plan dit ondersteunt, en bevestig vervolgens wat daadwerkelijk is opgehaald.",
      },
      {
        question: "Geeft LinkToPrompt zowel een prompt als een screenshot?",
        answer: "Ja. Elke run produceert een AI-ready tekstprompt uit openbare HTML. Een schermvullende schermafbeelding is optioneel en wordt naast de prompt weergegeven wanneer het vastleggen is gelukt. Als de schermafbeelding mislukt, werkt de tekstprompt nog steeds voor ChatGPT of Claude.",
      },
      {
        question: "Verschilt de Context-modus van de Rebuild-modus?",
        answer: "Ja. Contextmodus optimaliseert voor lezen en analyseren in chat. De Rebuild-modus legt de nadruk op lay-out en componenten voor codeeragenten.",
      },
      {
        question: "Kan ik meerdere pagina's combineren in één chat?",
        answer: "Genereer één prompt per URL, label elk blok en instrueer het model om bronnen gescheiden te houden. Voeg samenvattingen pas samen nadat er notities per pagina bestaan.",
      },
      {
        question: "Zal Claude de pagina onthouden in een nieuw project?",
        answer: "Nee. Plak de context opnieuw of sla deze op in een bestand dat u elke sessie uploadt.",
      },
      {
        question: "Hoe verminder ik het tokengebruik?",
        answer: "Verwijder navigatie-, cookiebanners en commentaarsecties uit de prijsverlaging. Vat repetitieve blogarchieven samen voordat u ze plakt.",
      },
    ],
  },
};

export default translations;
