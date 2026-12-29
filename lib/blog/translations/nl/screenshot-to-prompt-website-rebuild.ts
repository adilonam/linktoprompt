import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Screenshot naar Prompt: Combineer een Volledige Pagina-opname met AI-tekst",
  "description": "Screenshot naar prompt: combineer een volledige website-opname met LinkToPrompt's AI-tekstexport in ChatGPT, Claude, Cursor, v0, Lovable of Bolt – de prompt werkt nog steeds als de afbeelding mislukt.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "Tekstprompts en screenshots beantwoorden verschillende vragen",
      "paragraphs": [
        "Wanneer je een website herbouwt met AI, vertelt een **tekstprompt** het model wat de pagina zegt en hoe deze is gestructureerd. Een **screenshot van de volledige pagina** laat zien hoe die onderdelen er samen uitzien: spatiëring, uitlijning, contrast en visueel gewicht dat HTML-samenvattingen vaak afvlakken.",
        "Het combineren van beide is het praktische antwoord op workflows zoals 'screenshot naar prompt' en 'website screenshot naar code prompt'. Plak een openbare URL in [LinkToPrompt](https://www.linktoprompt.com) of gebruik [de tool op de homepage](/#tool). Je krijgt een AI-klare tekstprompt van de openbare HTML van de pagina, plus een optionele screenshot van de volledige pagina die je kunt downloaden en bijvoegen in dezelfde chat- of buildersessie.",
        "Kiezen tussen alleen afbeeldingen en HTML-first briefs? Zie de eerlijke vergelijking [Alleen screenshot versus URL-naar-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Voor gratis opname-opties – inclusief ingebouwde Chrome/Firefox-functies versus een URL-workflow – zie [Maak gratis een screenshot van mijn website: volledige pagina-opname + AI-prompt](/blog/full-page-website-screenshot-free). Eén navigatiebalk, hero-sectie of prijsband klonen? Zie [Kopieer elke UI van een website](/blog/copy-ui-section-from-website-ai). Deze gids legt uit waar elk artefact goed voor is, hoe LinkToPrompt ze produceert en hoe je beide aan ChatGPT, Claude, Cursor, v0, Lovable of Bolt kunt geven zonder ontbrekende details te verzinnen."
      ]
    },
    {
      "heading": "Wat LinkToPrompt genereert vanuit een URL",
      "paragraphs": [
        "Je plakt een **openbare http(s) URL**. LinkToPrompt haalt de HTML van de pagina op (met SSRF-beveiligingen), extraheert nuttige signalen en gebruikt OpenAI om een verfijnde prompt te produceren die is afgestemd op jouw modus (herbouwen, ontwerpen, context of aangepast) en doeltool.",
        "Parallel hieraan, wanneer 'Optionele screenshot toevoegen' is ingeschakeld, vraagt de app een screenshot van de volledige pagina aan via zijn server screenshot proxy (ondersteund door de saas-backend screenshot API). Die afbeelding wordt naast de prompt getoond en kan worden gedownload. De screenshot wordt **niet** door LinkToPrompt naar OpenAI gestuurd; alleen geëxtraheerde paginacontent wordt gebruikt om de tekstprompt te schrijven.",
        "Als de screenshot mislukt of niet beschikbaar is, werkt de **tekstprompt nog steeds**. Generatie wacht niet op de afbeelding. Die scheiding is belangrijk: URL-naar-prompt is het kernpad; de screenshot is een optionele visuele aanvulling."
      ],
      "bullets": [
        "Tekstprompt: structuur, tekst, CTA's en lay-outaanwijzingen van openbare HTML",
        "Screenshot: optionele volledige pagina-preview voor visuele onderbouwing",
        "Geen server-side geschiedenis van URL's, prompts of screenshots",
        "JS-zware apps kunnen dun extraheren; de screenshot kan nog steeds helpen visuele hiaten op te vullen die je handmatig opmerkt"
      ]
    },
    {
      "heading": "Waarom de combinatie beter is dan elk afzonderlijk",
      "paragraphs": [
        "Een screenshot alleen dwingt het model om te **OCR'en en te raden**: knoplabels, kophiërarchie en formuliervelden worden pixels. Modellen verzinnen vaak spatiëringssystemen of missen herhaalde kaartpatronen. Een tekstprompt alleen is sterk in strings en sectievolgorde, maar zwakker in dichtheid, witruimte en 'deze band voelt zwaarder aan dan die andere'.",
        "Samen is de tekstprompt de **bron van waarheid voor woorden en structuur**, en de screenshot is de **bron van waarheid voor het uiterlijk**. Vraag het model om de Markdown te volgen voor labels en sectievolgorde, en om de visuele hiërarchie van de afbeelding te matchen – zonder tekst te verzinnen die niet in de prompt staat.",
        "Voor een diepere extractieworkflow zonder de visuele invalshoek, zie [Hoe je elke website in een AI-prompt verandert](/blog/turn-website-into-ai-prompt). Voor het kaderen van coderingstools nadat je beide artefacten hebt, zie [Hoe je een web-app UI kloont met AI](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "Stap voor stap: URL naar prompt + screenshot",
      "paragraphs": [
        "Open [/#tool](/#tool), plak de openbare referentie-URL, kies **Herbouwen** (of Ontwerpen als je voornamelijk tokens nodig hebt), kies je doeltool en laat de optionele screenshot ingeschakeld. Genereer.",
        "Lees eerst de Markdown vluchtig door: corrigeer productnamen, verwijder storende nav/footer en voeg stackbeperkingen toe ('Next.js App Router, Tailwind'). Download de screenshot JPEG wanneer deze verschijnt.",
        "Plak in je AI-builder de bewerkte prompt en voeg vervolgens de screenshot toe of plak deze in dezelfde beurt wanneer het product afbeeldingen ondersteunt. Vertel het model expliciet: 'Gebruik de tekst voor exacte strings en structuur; gebruik de afbeelding voor spatiëring, uitlijning en visueel gewicht. Verzin geen prijzen of getuigenissen.'",
        "Herbouw van landingspagina's profiteren van een conversiekaart bovenop dit paar – zie [Hoe je een goede prompt schrijft om een landingspagina te herbouwen](/blog/rebuild-landing-page-prompt)."
      ],
      "bullets": [
        "Bewerk de tekstprompt voordat je de afbeelding bijvoegt",
        "Eén referentiescherm per sessie indien mogelijk",
        "Vermeld niet-doelen (geen authenticatie, alleen mock-data) in het tekstblok",
        "Als de screenshot ontbreekt, ga dan verder met tekst en noteer zelf visuele onbekenden"
      ]
    },
    {
      "heading": "Hoe je beide in elke AI-builder bijvoegt",
      "paragraphs": [
        "**ChatGPT en Claude:** Plak de prompt en upload of plak vervolgens de gedownloade screenshot in hetzelfde bericht. Chats met visuele mogelijkheden gebruiken de afbeelding voor de lay-out, terwijl de tekst de labels exact houdt. LinkToPrompt toont deze tip wanneer ChatGPT of Claude als doel is geselecteerd.",
        "**Cursor:** Bewaar de opgeschoonde prompt als een repo-bestand (bijvoorbeeld `reference-page.md`) en plaats de screenshot in een `references/` map. Vermeld beide in het agentbericht (`@reference-page.md` plus de afbeelding). Vraag eerst om structuur, daarna om visuele verfijning aan de hand van de screenshot. Voor een Cursor-first end-to-end pad, zie [Hoe je een website kloont met Cursor](/blog/clone-website-with-cursor).",
        "**v0, Lovable en Bolt:** Plak de herbouw- of ontwerpprompt in de builder-chat en voeg vervolgens de screenshot toe als de UI afbeeldingen accepteert. Als een builder in jouw abonnement alleen tekst ondersteunt, gebruik dan nog steeds de tekstprompt en beschrijf één of twee visuele aanwijzingen van de screenshot in een korte opsomming (maximale inhoudsbreedte, gevoel van kaartafstand, uitsnede van hero-afbeelding). Voor een builder-per-builder plakchecklist, zie [Lovable, Bolt & v0 prompt van elke website](/blog/website-to-lovable-bolt-v0-prompt). Een voltooide preview verplaatsen naar Next.js? Zie [Lovable.dev naar Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt).",
        "Over alle tools heen, geef de voorkeur aan **acceptatiecriteria** die beide bronnen aanhalen: 'H1 komt overeen met de promptstring' en 'hero-stapeling komt overeen met de screenshot op desktop.' Die checkliststijl wordt uitgebreid in [Prompt engineering voor AI-coderingstools](/blog/prompt-engineering-ai-coding-tools). Geef je de voorkeur aan een structuurafbraak voordat je afbeeldingen bijvoegt? Zie [Hoe je een website reverse-engineert met AI](/blog/reverse-engineer-website-with-ai)."
      ]
    },
    {
      "heading": "Wanneer de screenshot het meest helpt – en wanneer niet",
      "paragraphs": [
        "Screenshots helpen wanneer de pagina **visueel dicht** is: overlappende lagen, ongebruikelijke rasters, strakke lettergroottes of merkkleuren die extractie slechts gedeeltelijk vastlegt. Ze helpen ook wanneer openbare HTML dun is, maar de gerenderde marketingpagina nog steeds een duidelijke lay-out toont die je in de opname kunt zien.",
        "Ze helpen minder bij lange documentatiepagina's waar het model voornamelijk koppen en hoofdtekst nodig heeft, of wanneer de opname mislukt. Vertrouw in die gevallen op de tekstprompt en voeg je eigen aantekeningen toe. LinkToPrompt leest alleen openbare HTML en voert JavaScript-zware apps niet volledig uit, dus geen van beide artefacten is een perfecte live-browserkloon.",
        "Behandel een screenshot nooit als een licentie om onderscheidende branding of beschermde activa te kopiëren. Het paar is een **specificatiehulpmiddel** voor het herbouwen met je eigen productidentiteit, tenzij je rechten hebt op de referentie. Meer agentoverdrachten vind je op de [Blog](/blog), inclusief [GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wat betekent 'screenshot naar prompt' met LinkToPrompt?",
      "answer": "Het betekent het gebruik van een screenshot van een volledige pagina samen met een tekstprompt die is gegenereerd vanuit een openbare URL. LinkToPrompt maakt de tekstprompt van opgehaalde HTML via OpenAI en kan er een optionele screenshot naast tonen die je kunt downloaden en bijvoegen in een AI-builder."
    },
    {
      "question": "Is de screenshot vereist om de tekstprompt te laten werken?",
      "answer": "Nee. De tekstprompt wordt onafhankelijk gegenereerd. Als de screenshot-backend niet beschikbaar is of je de optie uitschakelt, krijg je nog steeds de AI-klare prompt."
    },
    {
      "question": "Stuurt LinkToPrompt de screenshot naar OpenAI?",
      "answer": "Nee. OpenAI verwerkt geëxtraheerde paginacontent om de tekstprompt te genereren. De screenshot wordt vastgelegd via een aparte serverproxy en wordt niet door LinkToPrompt naar OpenAI gestuurd."
    },
    {
      "question": "Kan ik een site herbouwen met alleen een screenshot?",
      "answer": "Je kunt het proberen, maar modellen lezen labels vaak verkeerd en verzinnen structuren. Het combineren van de screenshot met een URL-naar-prompt tekstexport geeft duidelijkere strings, sectievolgorde en beperkingen."
    },
    {
      "question": "Welke modus moet ik gebruiken voor een website screenshot naar code prompt workflow?",
      "answer": "Gebruik Herbouwen wanneer je lay-outregio's en interactieve aanwijzingen wilt voor coderingstools. Gebruik Ontwerpen wanneer tokens en visuele hiërarchie het belangrijkst zijn. Veel mensen genereren Herbouwen en voegen vervolgens een kort Ontwerp-fragment toe voordat ze de screenshot bijvoegen."
    }
  ]
};

export default translation;
