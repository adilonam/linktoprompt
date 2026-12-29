import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Landingpage-prompt van een URL (AI-builders)",
  description:
    "Schrijf een landingpage-prompt van een echte referentie-URL voor v0, Lovable, Bolt of Cursor—plus een optionele full-page screenshot. Gratis, geen login.",
  readingTime: "10 min",
  sections: [
    {
      heading: "TL;DR: hoe schrijf je een landingpage-prompt van een URL?",
      paragraphs: [
        "**TL;DR —** Een **landingpage-prompt** (of **prompt for landing page** voor rebuilds) werkt het best als die start van een **echte publieke referentie-URL**, niet van een vage vraag «maak een moderne landingpage». Plak de URL in [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool) in modus **Rebuild**, genereer een AI-klare tekstbrief plus een **optionele full-page screenshot**, bewerk stack/niet-doelen/CTA’s en plak in **v0, Lovable, Bolt of Cursor**. Gratis, geen login. Als capture mislukt, **werkt de tekstprompt nog steeds**.",
        "Deze gids is de **URL → builder-overdracht**. Voor een dieper conversiemap- / acceptatiecriteria-skelet (hero, proof, FAQ, stopvoorwaarden), zie [Landingpage-prompt voor AI-codingtools](/blog/rebuild-landing-page-prompt). Extractiebasics: [Website omzetten in een AI-prompt](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Waarom een landingpage-prompt starten van een echte referentie-URL?",
      paragraphs: [
        "Kale «prompt for landing page»-vragen nodigen template-layouts uit: generieke hero, drie featurekaarten, verzonnen testimonials. Een publieke URL bevriest **sectievolgorde, koppen, CTA-werkwoorden en proof-blokvormen** uit HTML die je echt ziet.",
        "LinkToPrompt haalt publieke HTML op (met SSRF-checks), extraheert nuttige paginasignalen en gebruikt OpenAI om een gepolijste rebuild-prompt voor je doeltool te vormen. De optionele screenshot is een visuele metgezel voor spacing en dichtheid—die wordt door LinkToPrompt **niet** naar OpenAI gestuurd, en tekstgeneratie wacht niet op capturesucces.",
        "Eerlijke limieten: JavaScript-zware pagina’s kunnen dun worden geëxtraheerd; alleen-login- en localhost-URL’s vallen buiten scope; URL’s, prompts en screenshots worden niet server-side opgeslagen. Productflow: [Hoe het werkt](/how-it-works).",
      ],
      bullets: [
        "Referentie-URL → vaste labels en sectievolgorde",
        "Optionele full-page screenshot voor visueel gewicht",
        "Bewerk branding en niet-doelen voordat je in een builder plakt",
        "Tekstprompt werkt nog als de screenshot mislukt",
      ],
    },
    {
      heading: "Hoe genereer je de landingpage-prompt in LinkToPrompt?",
      paragraphs: [
        "1. Open [LinkToPrompt](https://www.linktoprompt.com/en#tool)—geen account.",
        "2. Plak één **publieke** marketing- of landing-URL waar copy in de initiële HTML staat.",
        "3. Kies **Rebuild this web app** (voeg **Copy the design** toe als je tokenrollen nodig hebt). Doel **v0**, **Lovable**, **Bolt**, **Cursor** of **generic**.",
        "4. Houd de optionele screenshot aan als je builder afbeeldingen accepteert.",
        "5. Genereer en bewerk: primaire CTA-tekst, welke proof-blokken placeholders zijn, stack («Next.js + Tailwind» of builder-default) en niet-doelen («enkele pagina, geen auth, alleen mockdata, geen verzonnen stats»).",
        "6. Plak de opgeschoonde markdown in je builder; voeg de screenshot in dezelfde beurt toe als beschikbaar.",
      ],
    },
    {
      heading: "Hoe moeten v0, Lovable, Bolt en Cursor dezelfde prompt gebruiken?",
      paragraphs: [
        "De LinkToPrompt-export is gedeeld. Wat verandert is **hoe je plakt en wat je daarna vraagt**. De tabel noemt alleen procesfeiten—geen rankings of verzonnen succespercentages.",
      ],
      table: {
        headers: [
          "Builder",
          "Eerst plakken",
          "Screenshotgewoonte",
          "Eerste vervolgvraag",
        ],
        rows: [
          [
            "v0",
            "Korte stackregel + ingekort Rebuild-blok (hero → proof → CTA)",
            "Bijvoegen als chat afbeeldingen ondersteunt",
            "Eén landingscherm; daarna exporteren naar je app",
          ],
          [
            "Lovable",
            "Producttaal + sectiemap; ongebruikte auth/db-templates uitzetten",
            "Bijvoegen indien beschikbaar; alleen tekst is prima",
            "Eén marketingpagina; alleen mockdata",
          ],
          [
            "Bolt",
            "Zelfde Rebuild-brief; routes/secties expliciet benoemen",
            "Bijvoegen indien beschikbaar; alleen tekst is prima",
            "Eén-pagina-scope; geen verzonnen prijsniveaus",
          ],
          [
            "Cursor",
            "Sla `references/landing-spec.md` (+ PNG) op en @-vermeld beide",
            "Normatief voor spacing; markdown voor strings",
            "Map bands naar `app/page.tsx` + componenten; plan dan implementeer",
          ],
        ],
      },
    },
    {
      heading: "Wat hoort in elke prompt voor landing-rebuilds?",
      paragraphs: [
        "Noem de **enkele primaire actie** en secundaire CTA’s met exacte knoptekst uit de export. Lijst bands top-down: hero, social proof, featuregrid, vergelijking of pricing-teaser, FAQ, footer-CTA.",
        "Markeer heilig vs decoratief: welke strings moeten matchen met de referentie voor QA, welke je in je merkstem herschrijft. Verbied verzonnen testimonials, awards en metrics die niet in de tekstbrief staan.",
        "Voeg responsive notities in proza toe (kaarten stapelen bij `md`, sticky nav ja/nee). Voor een volledigere conversiechecklist en acceptatiecriteriapatronen: [Landingpage-prompt voor AI-codingtools](/blog/rebuild-landing-page-prompt). Stopvoorwaarden: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Primair CTA-werkwoord + doel (anker of route)",
        "Sectievolgorde zoals de referentie",
        "Placeholderregels voor logo’s, quotes en stats",
        "Expliciete niet-doelen (auth, CMS, multipage-navigatie)",
      ],
    },
    {
      heading: "Wanneer de optionele full-page screenshot bijvoegen?",
      paragraphs: [
        "Voeg de afbeelding bij als spacing, hero-crop of kaartdichtheid ertoe doen en de builder multimodale input accepteert. Houd markdown als bron van waarheid voor **labels en sectievolgorde**; gebruik de afbeelding voor **look**.",
        "Als capture mislukt, ga door met de tekstprompt en noteer visuele onbekenden zelf. Gratis capture-opties en browseralternatieven: [Gratis website-thumbnail en homepage-screenshot](/blog/full-page-website-screenshot-free). Waarom combineren: [Alleen screenshot vs URL-naar-prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
      ],
    },
    {
      heading: "Welke gerelateerde gidsen lees je daarna?",
      paragraphs: [
        "Builder-plakdetails: [Website naar Lovable-, Bolt- of v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). Cursor-bestandsworkflow: [Website kopiëren / klonen met Cursor](/blog/clone-website-with-cursor). App Router-scaffold: [HTML naar Next.js-conversieprompt](/blog/url-to-nextjs-prompt). Multi-tool UI-kloon: [Webapp UI-kloonprompt](/blog/clone-web-app-ui-with-ai). Eerst chatanalyse: [Website-naar-promptgenerator](/blog/website-to-prompt-chatgpt-claude).",
        "Begin genereren op [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool). Meer op de [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Wat is een landingpage-prompt (of prompt for landing page)?",
      answer:
        "Een gestructureerde brief voor AI-builders die conversiesecties, primaire en secundaire CTA’s, proof-blokken en niet-doelen mapt—het best gestart vanaf een publieke referentie-URL via LinkToPrompt Rebuild-modus plus optionele full-page screenshot.",
    },
    {
      question: "Hoe schrijf ik een landingpage-prompt van een URL?",
      answer:
        "Plak een publieke landing- of marketing-URL in LinkToPrompt, genereer een Rebuild-prompt (en optionele screenshot), bewerk stack, CTA’s en niet-doelen en plak in v0, Lovable, Bolt of Cursor. Als de screenshot mislukt, ga door met de tekstprompt.",
    },
    {
      question: "Hoe verschilt dit van de rebuild landing page prompt-gids?",
      answer:
        "Dit artikel focust op de URL → v0/Lovable/Bolt/Cursor-overdracht. De rebuild landing page prompt-gids gaat dieper op conversiemaps, sectie-inventaris en acceptatiecriteria nadat je al een brief hebt.",
    },
    {
      question: "Geeft LinkToPrompt zowel een landing-prompt als een screenshot?",
      answer:
        "Ja. Rebuild-modus levert een AI-klare tekstprompt uit publieke HTML, en een optionele full-page screenshot verschijnt ernaast als capture slaagt. Als de screenshot mislukt, werkt de tekstprompt nog steeds.",
    },
    {
      question: "Welke LinkToPrompt-modus voor een landingpage?",
      answer:
        "Gebruik Rebuild voor sectiestructuur en CTA’s; voeg Copy the design toe als je kleur-, type- en spacingrollen nodig hebt. Veel teams mergen beide tot één prompt voordat ze in een builder plakken.",
    },
    {
      question: "Kan ik dezelfde prompt in v0, Lovable, Bolt en Cursor gebruiken?",
      answer:
        "Ja. Start van dezelfde LinkToPrompt-export en pas aan hoe je plakt: ingekorte blokken voor v0/Lovable/Bolt, of markdown @-vermeldingen in de repo voor Cursor. Houd één primaire CTA en dezelfde niet-doelen over alle tools.",
    },
    {
      question: "Werkt dit op een JavaScript-zware landingpage?",
      answer:
        "LinkToPrompt leest publieke HTML en voert pagina-JavaScript niet volledig uit, dus SPA’s kunnen dun worden geëxtraheerd. Kies een statischere publieke URL of plak ontbrekende FAQ-/pricingregels handmatig voordat je prompt.",
    },
  ],
};

export default translation;