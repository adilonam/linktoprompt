import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Kloon een website met Bolt.new (+ screenshot)",
  "description": "Kloon een site met Bolt.new: plak een openbare URL in LinkToPrompt voor een Bolt-klare Markdown-prompt + optionele volledige paginascreenshot, en bouw opnieuw in bolt.new.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Kort antwoord: URL → Bolt.new-prompt (+ screenshot)",
      "paragraphs": [
        "Om **een website te klonen met Bolt.new**, plak je een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de tool op de homepage](/#tool)), kies je de modus **Deze webapp herbouwen** of **Het ontwerp kopiëren**, zet je het doelhulpmiddel op **Bolt**, en kopieer je de AI-klare Markdown-prompt. Plak dat briefing in Bolt.new en voeg optioneel de volledige pagina-screenshot van LinkToPrompt toe in dezelfde chatbeurt voor layoutgetrouwheid. Itereer sectie voor sectie (header/nav, hero, features, prijzen of winkelraster, footer) en verfijn met checklist-antwoorden—geen vage «maak het dichterbij»-vragen.",
        "Een kale «klon deze site in Bolt»-boodschap laat het model labels en hiërarchie raden. Een bevroren **website to prompt** / **bolt.new website clone prompt**-briefing legt vast wat de openbare HTML werkelijk toont. LinkToPrompt stuurt screenshots **niet** naar OpenAI; als vastleggen mislukt, **werkt de tekstprompt nog steeds**.",
        "Deze gids is **Bolt.new-specifiek**. Voor een builder-vergelijking naast elkaar (Bolt, Lovable en v0), zie [Zet elke website om in een Lovable-, Bolt- of v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). Voor winkel/storefront-shells, zie [Online winkel herbouwen met Bolt of Lovable](/blog/rebuild-online-store-bolt-lovable). Zuster-gidsen: [Website klonen met Lovable](/blog/clone-website-with-lovable) en [Website klonen met v0](/blog/clone-website-with-v0). Extractie-basis: [Website omzetten in een AI-prompt](/blog/turn-website-into-ai-prompt). Meer op de [Blog](/blog). Bolt-sibling: [Bolt.new naar Next.js](/blog/bolt-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Waarom een dedicated Bolt.new-workflow beter is dan een vage «klon deze URL»",
      "paragraphs": [
        "Bolt.new is sterk in het opzetten van volledige app- en landing-shells vanuit een productvormig briefing. Het crawlt geen live concurrent betrouwbaar midden in de chat. Een LinkToPrompt-export—structuur, CTA-strings en optionele volledige pagina-afbeelding—maakt van «maak zoiets» een verankerd herbouw-briefing.",
        "LinkToPrompt haalt **openbare HTML** op, bouwt de tekstprompt met OpenAI en kan een volledige pagina-screenshot tonen via de screenshot-API. Het voert zware JavaScript-SPA’s niet volledig uit; het slaat geen URL’s, prompts of screenshots server-side op. Geef de voorkeur aan marketing-, docs-, landing- of openbare winkel-URL’s waar koppen en CTA’s in de initiële HTML staan.",
        "Respecteer auteursrecht en merken: herbouw layout en informatiearchitectuur voor je eigen product of om te leren. Vervang logo’s, onderscheidende merkassets en letterlijke marketingclaims tenzij je toestemming hebt."
      ],
      "bullets": [
        "Eén openbare URL / één scherm per eerste Bolt-pass",
        "Doelhulpmiddel op **Bolt** zodat framing bij de builder past",
        "Optionele volledige pagina-screenshot in dezelfde chatbeurt wanneer beschikbaar",
        "Eigen branding vóór elke publieke deploy"
      ]
    },
    {
      "heading": "Stap voor stap: URL plakken → Bolt-prompt → herbouwen",
      "paragraphs": [
        "**1. Plak een openbare URL in LinkToPrompt.** Open [/#tool](/#tool). Gebruik een pagina waar kritieke copy in de initiële HTML staat—geen login-only dashboard.",
        "**2. Kies modus en doelhulpmiddel `Bolt`.** **Deze webapp herbouwen** voor sectievolgorde, regio’s en CTA’s. **Het ontwerp kopiëren** wanneer je vooral kleuren, type-rollen en spacing nodig hebt. Doelhulpmiddel **Bolt**. Uitvoertaal indien nodig.",
        "**3. Kopieer de Markdown (en screenshot).** Bewerk productnamen, knip luidruchtige footer/juridische regels, voeg stack-notities toe («React + Tailwind», «alleen mockdata», «geen auth»). Download de volledige pagina-screenshot wanneer die verschijnt. Als vastleggen mislukt, ga verder met alleen tekst.",
        "**4. Plak in Bolt.new.** Zet de opgeschoonde Markdown als eerste bericht in Bolt’s builder-chat. Voeg optioneel de LinkToPrompt-screenshot toe in de **zelfde** beurt. Vraag Bolt om de secties te noemen die het gaat bouwen vóór code, en bevestig.",
        "**5. Itereer sectie voor sectie.** Herbouw header/nav, dan hero, features, prijzen of product-/winkelraster, dan footer. Antwoord alleen met afwijkingen—«Primaire CTA-label komt overeen met de prompt», «Feature-raster is drie kaarten, niet vier»—in plaats van het hele briefing te herschrijven.",
        "**6. Houd duurzame constraints in vervolgen.** Herhaal stack-defaults, niet-doelen en «geen testimonials of metrics verzinnen» wanneer de thread afdrijft. Voor een tweede scherm van hetzelfde product, genereer een nieuw LinkToPrompt-briefing voor die URL in plaats van Bolt te vragen een concurrent-link te «onthouden»."
      ],
      "bullets": [
        "Bewerkte markdown wint van een eenmalige chat-plak die je niet hergebruikt",
        "Screenshot optioneel; tekst is de kernlevering",
        "Eén band per iteratie wanneer de eerste volledige scherm-pass afdrijft",
        "Acceptatiechecks gekoppeld aan strings in de prompt"
      ]
    },
    {
      "heading": "Praktische prompt-checklist voor Bolt.new",
      "paragraphs": [
        "Begin met een éénregelig doel, dan het LinkToPrompt Rebuild- (en optionele Design-)blok. Voorbeeld: «Herbouw dit enkele marketingsscherm als demo met mockdata. React + Tailwind. Geen auth. Verzin geen testimonials, metrics of awards.»",
        "Vorm de plak als een **productbriefing** die Bolt goed volgt: schermnaam, gebruikerstaak, velden en primaire acties. Zet stack en niet-doelen ervoor, dan de opgeschoonde LinkToPrompt-body. Design tokens bovenaan wanneer je ook Het ontwerp kopiëren hebt gedraaid.",
        "Wanneer Bolt naar generieke kaartrasters drijft, plak alleen de mismatch-sectie en citeer acceptatiecriteria—«Nav heeft vijf items uit het rebuild-gedeelte», «H1 komt overeen met de prompt-string». Structuur eerst; spacing en kleur daarna tegen de screenshot.",
        "Voor winkel- of collectiepagina’s, gebruik de storefront-checklist in [Online winkel herbouwen met Bolt of Lovable](/blog/rebuild-online-store-bolt-lovable). Voor stopcondities en niet-doelen, zie [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools). Builders naast elkaar? [Website naar Lovable-, Bolt- & v0-prompt](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Doel + stack + niet-doelen boven de LinkToPrompt-export",
        "Exacte CTA-strings uit de prompt—geen verzonnen marketingcopy",
        "Screenshot voor spacing/gewicht; markdown voor labels en volgorde",
        "Checklist-antwoorden verslaan «maak het premiumer»"
      ]
    },
    {
      "heading": "Eerlijke beperkingen",
      "paragraphs": [
        "LinkToPrompt leest **alleen openbare HTML**. Auth-beschermde pagina’s, paywalls en localhost-URL’s vallen buiten scope. Zware JavaScript-SPA’s kunnen dun extraheren omdat pagina-JS niet volledig wordt uitgevoerd—geef de voorkeur aan een statische marketing-, docs- of openbare winkel-URL, of voeg ontbrekende regio’s handmatig toe vóór plakken in Bolt.",
        "De optionele screenshot verankert spacing en visueel gewicht; hij is nooit vereist voor promptgeneratie, en LinkToPrompt stuurt screenshots niet naar OpenAI. Vervang altijd logos van derden en onderscheidend branding vóór release.",
        "Builders vergelijken voor volledige app-/winkel-shells? [Website naar Lovable-, Bolt- & v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). Liever Base44? Zie [Website klonen met Base44](/blog/clone-website-with-base44). Liever Lovable of v0? Zie [Website klonen met Lovable](/blog/clone-website-with-lovable) of [Website klonen met v0](/blog/clone-website-with-v0). Opnieuw beginnen bij [de tool op de homepage](/#tool) of de [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Hoe kloon ik een website met Bolt.new via een URL?",
      "answer": "Plak een openbare URL in LinkToPrompt, kies Herbouwen of Het ontwerp kopiëren, zet het doelhulpmiddel op Bolt, kopieer de Markdown-prompt (en optionele volledige pagina-screenshot), plak in Bolt.new en itereren sectie voor sectie met checklist-antwoorden."
    },
    {
      "question": "Wat is een bolt.new website clone prompt?",
      "answer": "Een AI-klare Markdown-briefing—structuur, labels en layout-signalen uit openbare HTML—optioneel met volledige pagina-screenshot. Je plakt dat bevroren briefing in Bolt.new in plaats van te hopen dat het model de live site midden in de chat kan browsen."
    },
    {
      "question": "Moet ik Herbouwen of Het ontwerp kopiëren gebruiken voor Bolt?",
      "answer": "Herbouwen voor sectievolgorde, regio’s en CTA’s. Het ontwerp kopiëren voor kleuren, typografie en spacing. Veel workflows draaien beide en voegen de secties samen vóór plakken in Bolt.new."
    },
    {
      "question": "Moet ik de volledige pagina-screenshot in Bolt.new bijvoegen?",
      "answer": "Nee. De tekstprompt wordt alleen uit openbare HTML gegenereerd. De screenshot in dezelfde Bolt-chatbeurt helpt layoutgetrouwheid wanneer vastleggen lukt. Is de afbeelding niet beschikbaar, ga verder met de tekstprompt."
    },
    {
      "question": "Kan ik dit gebruiken voor een Bolt.new / Lovable AI shop builder prompt?",
      "answer": "Ja voor één openbare winkel-, collectie- of productpagina. Doelhulpmiddel Bolt, Herbouwen-modus, alleen mockproducten, geen live checkout. Voor een winkelgerichte checklist, zie de online-store-gids gelinkt in dit artikel."
    },
    {
      "question": "Werkt dit op een zware JavaScript-SPA of auth-pagina?",
      "answer": "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA’s kunnen dun extraheren. Auth-beschermde pagina’s vallen buiten scope. Geef de voorkeur aan een openbare marketing-, docs- of winkel-URL, of voeg ontbrekende regio’s handmatig toe."
    },
    {
      "question": "Is dit hetzelfde als de Bolt / Lovable / v0-vergelijking?",
      "answer": "Nee. Die gids vergelijkt Bolt, Lovable en v0 voor app- en winkelbouw. Dit artikel is een dedicated Bolt.new-workflow: LinkToPrompt → Bolt-prompt (+ screenshot) → sectie-iteratie."
    }
  ]
};

export default translation;
