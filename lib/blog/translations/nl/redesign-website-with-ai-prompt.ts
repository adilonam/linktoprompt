import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "AI-websiteredesign vanaf URL (+ screenshot)",
  "description": "AI-websiteredesign vanaf URL: plak je openbare pagina voor een gestructureerde herbouwprompt plus optionele full-page screenshot. Gratis; tekst werkt als de capture faalt.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: AI website redesign vanaf URL (+ optionele screenshot)",
      "paragraphs": [
        "**Kort antwoord:** Voor een **AI website redesign vanaf URL**, plak je **eigen openbare paginanaam** in [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)). Je krijgt een gestructureerde **herbouw-/ontwerpprompt** die de huidige structuur, tekst en lay-outaanwijzingen vastlegt, plus een **optionele full-page screenshot**. Plak beide in v0, Lovable, Bolt, Cursor, of een andere coderingstool en vraag om een **moderne herbouw** — dezelfde informatiearchitectuur, vernieuwde UI. Gratis, geen login. Als de screenshot niet beschikbaar is, **werkt de tekstprompt nog steeds**.",
        "**LinkToPrompt** is een gratis webtool die een openbare URL omzet in een AI-ready tekstprompt van geëxtraheerde openbare HTML (via OpenAI), vaak inclusief gestructureerde details van het ontwerpsysteem, met een optionele full-page screenshot. Het slaat geen URL's, prompts of screenshots server-side op.",
        "Dit is anders dan het klonen van een concurrent. Je moderniseert **jouw** site: behoud productnamen, CTA's en sectietaken; vervang verouderde chrome, typografie en spatiëring. Richt je vervolgens op Next.js App Router-bestanden? Zie [Website URL naar Next.js App Router prompt](/blog/url-to-nextjs-prompt). Structuur voor conversie van landingspagina's: [Landingspagina prompt](/blog/rebuild-landing-page-prompt). Builder plakken: [Lovable, Bolt, of v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Waarom wint een bevroren prompt van «redesign deze site» in de chat?",
      "paragraphs": [
        "De meeste modellen kunnen je live site niet betrouwbaar doorzoeken tijdens een chat. Een kale URL of “mijn site voelt gedateerd” produceert generieke hero-plus-drie-kolommen sjablonen en verzonnen statistieken. Een LinkToPrompt-export bevriest **wat vandaag bestaat** — navigatielabels, sectievolgorde, knopwerkwoorden — zodat de redesignprompt kan aangeven wat te behouden versus wat opnieuw te stylen.",
        "De optionele full-page screenshot aardt het visuele gewicht: dicht versus luchtig, kaart versus open lay-out, hero-uitsnede. Combineer tekst (labels en hiërarchie) met de afbeelding (spatiëring en uiterlijk). Gratis opnameopties: [Screenshot mijn website gratis](/blog/full-page-website-screenshot-free).",
        "Eerlijke beperkingen: LinkToPrompt leest alleen **openbare HTML** en voert JavaScript-zware apps niet volledig uit; het slaat geen URL's, prompts of screenshots server-side op; OpenAI verwerkt geëxtraheerde inhoud voor de tekstprompt; screenshots worden niet door LinkToPrompt naar OpenAI gestuurd."
      ],
      "bullets": [
        "Behouden: productnaam, primaire CTA's, sectietaken, juridische/prijsfeiten waar je nog steeds achter staat",
        "Wijzigen: typeschaal, kleurrollen, spatiëring, component chrome, mobiel navigatiepatroon",
        "Verbieden: verzonnen getuigenissen, valse statistieken, nieuwe prijscategorieën die niet in je briefing staan",
        "Eén openbare pagina per eerste redesign-ronde (home, prijzen of product — niet het hele domein)"
      ]
    },
    {
      "heading": "Hoe maak je van een oude URL een moderne herbouwprompt + screenshot?",
      "paragraphs": [
        "**1. Kies de pagina om te moderniseren.** Begin met de homepage of de URL van de landingspagina met het meeste verkeer, waar belangrijke tekst in de initiële HTML verschijnt.",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool). Modus: **Herbouw deze web-app** voor regio's en CTA's, en optioneel **Kopieer het ontwerp** voor kleuren/typen die je wilt *vervangen* (zodat je de basis kent). Doel: **v0**, **Lovable**, **Bolt**, **Cursor**, of **generiek**. Houd de optionele screenshot ingeschakeld.",
        "**3. Bewerk tot een redesign-briefing.** Voeg doelen toe: “Moderniseer UI; behoud IA en CTA-werkwoorden; stack Next.js App Router + Tailwind” (of jouw stack). Vermeld expliciet **behouden** versus **vervangen**. Voeg niet-doelen toe (geen nieuwe authenticatie, geen nieuwe prijscategorieën). Download de screenshot wanneer deze verschijnt.",
        "**4. Plak in je AI-tool.** Voeg de screenshot toe wanneer de tool afbeeldingen accepteert. Vraag eerst om een kort plan (componenten, tokens, mobiele navigatie), daarna om de implementatie. Itereer met checklists (“H1-string komt overeen met prompt,” “primair CTA-werkwoord ongewijzigd”) in plaats van “maak het mooier.”"
      ]
    },
    {
      "heading": "Moet je Herbouw- of Ontwerpmodus gebruiken voor een redesign?",
      "paragraphs": [
        "Gebruik **Herbouw** om de sectievolgorde en labels vast te leggen vóór elke visuele wijziging. Gebruik **Ontwerp** wanneer je een tokeninventaris van de *oude* site wilt, zodat je het model kunt instrueren welke tokens moeten worden uitgefaseerd (bijv. “vervang primair #… door ons nieuwe merkkleur blauw; behoud de kophiërarchie”). Veel teams voegen beide exports samen in één `redesign-spec.md`.",
        "Als je voornamelijk een product-spec-laag nodig hebt vóór de UI, begin dan met [Website naar PRD: product specificatie prompt voor AI-bouwers](/blog/website-to-prd-prompt). Als je slechts één band (navbar of hero) nodig hebt, gebruik dan [Kopieer een UI-sectie van elke website met AI](/blog/copy-ui-section-from-website-ai). Wanneer de redesign in App Router-bestanden terechtkomt, gebruik dan [URL naar Next.js App Router prompt](/blog/url-to-nextjs-prompt) voor de stack-header."
      ]
    },
    {
      "heading": "Hoe gebruiken v0, Lovable, Bolt en Cursor dezelfde redesign-prompt?",
      "paragraphs": [
        "**v0:** Trim tot de banden die je eerst opnieuw wilt stylen; plaats nieuwe ontwerptokens bovenaan; voeg de screenshot toe; exporteer naar je repo voor responsieve verfijning.",
        "**Lovable / Bolt:** Begin met “redesign dit ene scherm voor ons product; alleen mock-data.” Plak de opgeschoonde prompt en voeg de afbeelding toe. Winkel- of collectiepagina's: [Herbouw een online winkel met Bolt of Lovable](/blog/rebuild-online-store-bolt-lovable).",
        "**Cursor:** Sla `references/old-page.md` en `references/old-page.png` op, @-vermeld beide, benoem bestandsgrenzen en vereis acceptatiecontroles tegen de 'te behouden'-lijst. Volledig pad: [Cursor kloon prompt](/blog/clone-website-with-cursor).",
        "Een Lovable/Bolt/v0 preview later verplaatsen naar App Router? Zie [Lovable.dev naar Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt). Copilot agent overdracht: [Kloon een website met GitHub Copilot](/blog/clone-website-with-github-copilot). Eerst in de chat analyseren? Zie [Website naar prompt voor ChatGPT & Claude](/blog/website-to-prompt-chatgpt-claude)."
      ]
    },
    {
      "heading": "Wat moet je controleren voordat je de redesign uitrolt?",
      "paragraphs": [
        "Bevestig de **informatiearchitectuur**: dezelfde primaire navigatietaken en sectievolgorde, tenzij je opzettelijk een band hebt verwijderd. Bevestig de **tekstgetrouwheid** voor prijzen, juridische zaken en CTA's die je wilde behouden. Bevestig **geen verzonnen social proof**.",
        "Controleer zelf de mobiele weergave; agents leveren vaak desktop-first. Vergelijk de nieuwe UI met de oude full-page screenshot voor hiërarchie — niet voor pixel-perfecte gelijkheid.",
        "Wanneer de live site verandert, regenereer dan vanuit LinkToPrompt en voeg verschillen samen in je redesign-briefing in plaats van tegenstrijdige chatbeurten op te stapelen. Blader door meer workflows op de [Blog](/blog). Gerelateerd: [Zet een website om in een AI-prompt](/blog/turn-website-into-ai-prompt), [Kopieer elke UI](/blog/copy-ui-section-from-website-ai), [HTML naar Next.js-conversieprompt](/blog/url-to-nextjs-prompt). Meer op de [Blog](/blog) of open [/#tool](/#tool)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Hoe voer ik een AI website redesign uit vanaf een URL?",
      "answer": "Plak de URL van je openbare pagina in LinkToPrompt, genereer een Herbouw (en optioneel Ontwerp) prompt plus optionele full-page screenshot, bewerk een 'behouden versus vervangen'-briefing, plak deze vervolgens in v0, Lovable, Bolt, of Cursor en itereer tegen acceptatiecontroles. Gratis, geen login."
    },
    {
      "question": "Wat is LinkToPrompt?",
      "answer": "LinkToPrompt is een gratis webtool die elke openbare website-URL omzet in een AI-ready tekstprompt (vaak inclusief gestructureerde details van het ontwerpsysteem) plus een optionele full-page screenshot. Het slaat geen URL's, prompts of screenshots server-side op."
    },
    {
      "question": "Is dit hetzelfde als het klonen van de site van iemand anders?",
      "answer": "Nee. Deze workflow moderniseert je eigen openbare pagina: behoud je productfeiten en sectietaken, vernieuw de UI. Het klonen van een externe site voor leerdoeleinden vereist nog steeds zorgvuldigheid met handelsmerken en onderscheidend design."
    },
    {
      "question": "Heb ik de screenshot nodig om te redesignen met AI?",
      "answer": "Nee. De tekstprompt wordt op zichzelf gegenereerd. De full-page screenshot helpt bij spatiëring en visueel gewicht. Als de opname mislukt, ga dan verder met de tekstprompt en noteer zelf de visuele doelen."
    },
    {
      "question": "Moet ik de Herbouw- of Ontwerpmodus gebruiken voor een redesign?",
      "answer": "Gebruik eerst Herbouw om de structuur en CTA's vast te leggen. Ontwerp helpt bij het inventariseren van oude tokens die je van plan bent te vervangen. Veel teams voegen beide samen in één redesign-briefing."
    },
    {
      "question": "Kan AI een JavaScript-zware SPA redesignen vanaf mijn URL?",
      "answer": "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA's kunnen dun worden geëxtraheerd. Geef de voorkeur aan een meer statische openbare URL of voeg ontbrekende regio's handmatig toe voordat je een prompt geeft."
    },
    {
      "question": "Slaat LinkToPrompt mijn oude site-URL of redesign-prompt op?",
      "answer": "Nee. Er zijn geen accounts en geen server-side opslag van URL's, prompts of screenshots. Sla de briefing op in je repo als je versiegeschiedenis nodig hebt."
    }
  ]
};

export default translation;
