import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Een website klonen met v0 (URL → v0-prompt + screenshot)",
  description:
    "Kloon een website met v0: plak een publieke URL in LinkToPrompt, genereer een v0-klare Markdown-prompt plus optionele full-page screenshot, en herbouw met Tailwind en shadcn/ui.",
  readingTime: "11 min",
  sections: [
    {
      heading: "Kort antwoord: URL → v0-prompt (+ screenshot)",
      paragraphs: [
        "Om **een website te klonen met v0** (Vercels UI-generator), plak je een publieke URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de homepage-tool](/#tool)), kies je de modus **Rebuild this web app** of **Copy the design**, zet je het doeltool op **v0**, en kopieer je de AI-klare Markdown-prompt. Plak die briefing in v0 en voeg optioneel de full-page screenshot van LinkToPrompt toe in hetzelfde promptveld voor layoutgetrouwheid. Itereer sectie voor sectie (navbar, hero, pricing, dashboard) met Tailwind + shadcn/ui, en exporteer of installeer daarna in een Next.js App Router-project.",
        "Een kale “clone deze site in v0” laat het model labels en hiërarchie raden. Een bevroren **website to prompt** / **v0.dev website clone prompt**-briefing legt vast wat de publieke HTML echt toont. LinkToPrompt stuurt screenshots **niet** naar OpenAI; als capture mislukt, **werkt de tekstprompt nog steeds**.",
        "Deze gids is **v0-specifiek**. Voor een dedicated Lovable-pad, zie [Website klonen met Lovable](/blog/clone-website-with-lovable). Voor een builder-vergelijking (Bolt, Lovable en v0 voor app/shop-shells), zie [Elke website omzetten in een Lovable-, Bolt- of v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). Landing pages voor AI-builders: [Landingpage-prompt vanuit een URL](/blog/landing-page-prompt-from-url). Voor React + Tailwind-framing tussen tools: [Website-URL naar React- & Tailwind-code](/blog/url-to-tailwind-react-prompt). Builder-preview naar App Router: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt) of [HTML-naar-Next.js-conversieprompt](/blog/url-to-nextjs-prompt). Spec stopcondities: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools). Meer op de [Blog](/blog).",
      ],
    },
    {
      heading:
        "Waarom een dedicated v0-workflow een vage “clone deze URL” verslaat",
      paragraphs: [
        "v0 is sterk in componentgrote UI met Tailwind en shadcn/ui-defaults. Het crawlt geen live concurrent betrouwbaar midden in de chat. Een LinkToPrompt-export—structuur, CTA-strings en optionele full-page afbeelding—maakt van “maak zoiets” een onderbouwd rebuild-brief.",
        "LinkToPrompt haalt **publieke HTML** op, bouwt de tekstprompt met OpenAI en kan een full-page screenshot tonen via de screenshot-API. Het draait JS-zware SPA’s niet volledig; het slaat geen URL’s, prompts of screenshots server-side op. Geef de voorkeur aan marketing-, docs- of landing-URL’s waar koppen en CTA’s in de initiële HTML staan.",
        "Respecteer auteursrecht en merken: herbouw layout en informatiearchitectuur voor je eigen product of om te leren. Vervang logo’s, onderscheidende merkassets en letterlijke marketingclaims tenzij je toestemming hebt.",
      ],
      bullets: [
        "Eén publieke URL / één scherm per eerste v0-pass",
        "Doeltool op **v0** zodat framing bij de builder past",
        "Optionele full-page screenshot in v0 bijvoegen wanneer beschikbaar",
        "Eigen branding vóór elke publieke deploy",
      ],
    },
    {
      heading:
        "Stap voor stap: URL plakken → v0-prompt → rebuild → Next.js",
      paragraphs: [
        "**1. Plak een publieke URL in LinkToPrompt.** Open [/#tool](/#tool). Gebruik een pagina waar kritieke copy in de initiële HTML staat—geen login-only dashboard.",
        "**2. Kies modus en doeltool `v0`.** **Rebuild this web app** voor sectievolgorde, regio’s en CTA’s. **Copy the design** wanneer je vooral kleuren, typorollen en spacing nodig hebt. Doeltool **v0**. Outputtaal indien nodig.",
        "**3. Kopieer Markdown (en screenshot).** Bewerk productnamen, knip luidruchtige footer/legal-regels, voeg stacknotities toe (“Next.js App Router, TypeScript, Tailwind, shadcn/ui”). Download de full-page screenshot wanneer die verschijnt. Bij mislukte capture: alleen tekst.",
        "**4. Plak in v0.** Schone Markdown in v0’s promptveld. Optioneel LinkToPrompt-screenshot voor visuele layoutgetrouwheid. Vraag eerst één scherm—niet het hele product.",
        "**5. Itereer sectie voor sectie.** Herbouw navbar, dan hero, dan pricing- of dashboardbanden. Geef de voorkeur aan Tailwind-utilities en shadcn/ui-primitives; overschrijf defaults in follow-ups als de briefing andere radius, dichtheid of CTA-accent vraagt.",
        "**6. Export / installeer in Next.js App Router.** Accepteer de generatie, exporteer of kopieer componenten naar je repo, en route onder `app/`. Behandel v0 als layoutversneller; draai responsive en toegankelijkheidscontroles lokaal.",
      ],
      bullets: [
        "Bewerkte markdown verslaat een eenmalige chat-plak die je niet hergebruikt",
        "Screenshot optioneel; tekst is de kernlevering",
        "Eén band per iteratie wanneer de eerste full-screen pass afwijkt",
        "Acceptatiecriteria gekoppeld aan strings in de prompt",
      ],
    },
    {
      heading:
        "Tips voor promptverfijning voor Tailwind + shadcn/ui in v0",
      paragraphs: [
        "Begin met een eenregelige stack-header, dan het LinkToPrompt Rebuild-blok (optioneel Design). Voorbeeld: “Enkel marketingsscherm. Next.js App Router. Tailwind CSS. Geef de voorkeur aan shadcn/ui. Alleen mockdata. Geen verzonnen testimonials, metrics of awards.”",
        "Wanneer v0 naar generieke card-grids drijft, plak alleen de sectie die niet klopt en citeer acceptatiecriteria—“Primary CTA-label komt overeen met de prompt”, “Nav heeft vijf items zoals in de rebuild-sectie”. Structuur eerst; spacing en kleur daarna tegen de screenshot.",
        "Voor React + Tailwind bestandsgrenzen na export: [Website-URL naar React & Tailwind](/blog/url-to-tailwind-react-prompt). Voor stopcondities en non-goals: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools). Voor App Router-overdracht na builder-preview: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Eerlijke beperkingen",
      paragraphs: [
        "LinkToPrompt leest **alleen publieke HTML**. Auth-pagina’s, paywalls en localhost-URL’s vallen buiten scope. JS-zware SPA’s kunnen dun extraheren omdat pagina-JS niet volledig draait—kies een statische marketing- of docs-URL, of voeg ontbrekende regio’s handmatig toe vóór plakken in v0.",
        "De optionele screenshot verankert spacing en visueel gewicht; die is nooit vereist voor promptgeneratie, en LinkToPrompt stuurt geen screenshots naar OpenAI. Vervang altijd logo’s van derden en onderscheidend branding vóór livegang.",
        "Builders vergelijken voor volledige app/shop-shells? [Website naar Lovable-, Bolt- & v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). IDE-agent? [Website klonen met GitHub Copilot](/blog/clone-website-with-github-copilot). Opnieuw beginnen via [de homepage-tool](/#tool) of blader op de [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Hoe kloon ik een website met v0 via een URL?",
      answer:
        "Plak een publieke URL in LinkToPrompt, kies Rebuild of Copy the design, zet doeltool op v0, kopieer de Markdown-prompt (en optionele full-page screenshot), plak in v0, itereer met Tailwind en shadcn/ui, en exporteer naar een Next.js App Router-project.",
    },
    {
      question: "Wat is een v0.dev website clone prompt?",
      answer:
        "Een AI-klare Markdown-briefing—structuur, labels en layoutsignalen uit publieke HTML—optioneel met full-page screenshot. Je plakt die bevroren briefing in v0 in plaats van te hopen dat het model de live site midden in de chat kan browsen.",
    },
    {
      question: "Rebuild of Copy the design voor v0?",
      answer:
        "Rebuild voor sectievolgorde, regio’s en CTA’s. Copy the design voor kleuren, type en spacing. Veel workflows doen beide en mergen de secties vóór plakken in v0.",
    },
    {
      question: "Moet ik de full-page screenshot in v0 bijvoegen?",
      answer:
        "Nee. De tekstprompt wordt alleen uit publieke HTML gegenereerd. De screenshot in v0’s promptveld helpt layoutgetrouwheid bij geslaagde capture. Ontbreekt de afbeelding, ga verder met de tekstprompt.",
    },
    {
      question:
        "Kan ik een website-URL omzetten in een v0 shadcn/Tailwind-rebuild?",
      answer:
        "Ja. Genereer een v0-gerichte LinkToPrompt-briefing, vraag v0 om Tailwind + shadcn/ui-componenten die labels en hiërarchie uit de prompt volgen, en exporteer naar je Next.js App Router-repo. Vervang branding van derden vóór je live gaat.",
    },
    {
      question:
        "Werkt dit op een JS-zware SPA of auth-beschermde pagina?",
      answer:
        "LinkToPrompt leest publieke HTML en voert pagina-JavaScript niet volledig uit, dus SPA’s kunnen dun extraheren. Auth-pagina’s vallen buiten scope. Kies een publieke marketing- of docs-URL, of voeg ontbrekende regio’s handmatig toe.",
    },
    {
      question:
        "Is dit hetzelfde als de Bolt / Lovable / v0-vergelijkingsgids?",
      answer:
        "Nee. Die gids vergelijkt Bolt, Lovable en v0 voor app- en shopbouw. Dit artikel is een dedicated v0-workflow: LinkToPrompt → v0-prompt (+ screenshot) → Tailwind/shadcn-iteratie → Next.js-export.",
    },
  ],
};

export default translation;