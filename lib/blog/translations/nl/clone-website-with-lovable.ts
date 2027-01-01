import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Website klonen met Lovable (URL → Lovable-prompt + screenshot)",
  description:
    "Kloon een website met Lovable: plak een openbare URL in LinkToPrompt, genereer een Lovable-klare Markdown-prompt plus optionele full-page screenshot, en herbouw sectie voor sectie op lovable.dev.",
  readingTime: "11 min",
  sections: [
    {
      heading: "Kort antwoord: URL → Lovable-prompt (+ screenshot)",
      paragraphs: [
        "Om **een website te klonen met Lovable** (lovable.dev), plak je een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de homepage-tool](/#tool)), kies je de modus **Rebuild this web app** of **Copy the design**, zet je het doel-tool op **Lovable**, en kopieer je de AI-klare Markdown-prompt. Plak die briefing in Lovable en hang optioneel in dezelfde chat-turn LinkToPrompts full-page screenshot voor layout-fideliteit. Itereer sectie voor sectie (navbar, hero, pricing, dashboard), bewaar productregels in Lovable Knowledge als het project dat ondersteunt, en verfijn met checklist-antwoorden—niet met vage “maak het meer zo”-verzoeken.",
        "Een kale “klon deze site in Lovable”-boodschap laat het model labels en hiërarchie gissen. Een bevroren **website to prompt** / **lovable.dev website clone prompt**-briefing legt vast wat de openbare HTML echt toont. Screenshots worden door LinkToPrompt **niet** naar OpenAI gestuurd; als capture faalt, **werkt de tekstprompt nog steeds**.",
        "Deze gids is **Lovable-specifiek**. Voor een side-by-side builder-vergelijking (Bolt, Lovable en v0), zie [Elke website omzetten in een Lovable-, Bolt- of v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). Voor een dedicated v0-pad, zie [Website klonen met v0](/blog/clone-website-with-v0). Lovable-preview naar App Router: [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt). Shop/storefront-shells: [Online winkel herbouwen met Bolt of Lovable](/blog/rebuild-online-store-bolt-lovable). Meer op de [Blog](/blog).",
      ],
    },
    {
      heading:
        "Waarom een dedicated Lovable-workflow een vage “klon deze URL” verslaat",
      paragraphs: [
        "Lovable is sterk in chat-gestuurde app- en landing-shells. Het crawlt niet betrouwbaar een live concurrent midden in de chat. Een LinkToPrompt-export—structuur, CTA-teksten en optionele full-page afbeelding—maakt van “maak zoiets” een onderbouwd rebuild-briefing.",
        "LinkToPrompt haalt **openbare HTML** op, bouwt de tekstprompt met OpenAI en kan een full-page screenshot tonen via zijn screenshot-API. Het draait JS-zware SPA’s niet volledig; het slaat URL’s, prompts of screenshots niet server-side op. Geef de voorkeur aan marketing-, docs- of landing-URL’s waar koppen en CTA’s in de initiële HTML staan.",
        "Respecteer auteursrecht en merken: herbouw layout en informatiearchitectuur voor je eigen product of om te leren. Vervang logo’s, onderscheidende brand-assets en letterlijke marketingclaims tenzij je toestemming hebt.",
      ],
      bullets: [
        "Eén openbare URL / één scherm per eerste Lovable-pass",
        "Doel-tool op **Lovable** zodat framing bij de builder past",
        "Optionele full-page screenshot in dezelfde chat-turn indien beschikbaar",
        "Eigen branding vóór elke publieke deploy",
      ],
    },
    {
      heading:
        "Stap voor stap: URL plakken → Lovable-prompt → herbouwen",
      paragraphs: [
        "**1. Plak een openbare URL in LinkToPrompt.** Open [/#tool](/#tool). Gebruik een pagina waar kritieke copy in de initiële HTML staat—geen login-only dashboard.",
        "**2. Kies modus en doel-tool `Lovable`.** **Rebuild this web app** voor sectievolgorde, regio’s en CTA’s. **Copy the design** als je vooral kleuren, type-rollen en spacing nodig hebt. Zet doel-tool op **Lovable**. Kies uitvoertaal indien nodig.",
        "**3. Kopieer de Markdown (en screenshot).** Bewerk productnamen, trim rumoerige footer/legal-regels, voeg stack-notities toe (“React + Tailwind”, “alleen mock data”, “geen auth”). Download de full-page screenshot wanneer die verschijnt. Faalt capture, ga door met alleen tekst.",
        "**4. Plak in Lovable.** Zet de opgeschoonde Markdown als eerste bericht in Lovables chat. Hang optioneel de LinkToPrompt-screenshot in de **zelfde** turn. Vraag Lovable om de te bouwen secties te tonen vóór code, en bevestig.",
        "**5. Itereer sectie voor sectie.** Herbouw navbar, dan hero, dan pricing- of dashboard-banden. Antwoord alleen met mismatches—“Primary CTA-label komt overeen met de prompt”, “Feature-grid heeft drie kaarten, niet vier”—in plaats van de hele briefing te herschrijven.",
        "**6. Bewaar duurzame regels in Lovable Knowledge (indien beschikbaar).** Sla stack-defaults, non-goals en regels als “geen verzonnen testimonials of metrics” op in project Knowledge zodat latere turns aligned blijven zonder de hele export opnieuw te plakken.",
      ],
      bullets: [
        "Bewerkte markdown verslaat een eenmalige chat-paste die je niet hergebruikt",
        "Screenshot optioneel; tekst is de kernlevering",
        "Eén band per iteratie als de eerste full-screen pass afwijkt",
        "Acceptatiechecks gekoppeld aan strings in de prompt",
      ],
    },
    {
      heading: "Sectie-voor-sectie prompttips voor Lovable",
      paragraphs: [
        "Begin met een eenregelig doel, dan het LinkToPrompt Rebuild- (en optionele Design-)blok. Voorbeeld: “Herbouw dit ene marketing-scherm als demo met mock data. React + Tailwind. Geen auth. Verzin geen testimonials, metrics of awards.”",
        "Als Lovable naar generieke card-grids drijft, plak alleen de mismatch-sectie en citeer acceptatiecriteria—“Nav heeft vijf items uit de rebuild-sectie”, “H1 komt overeen met de prompt-string”. Structuur eerst; spacing en kleur daarna tegen de screenshot.",
        "Voor shop- of collection-pagina’s: de storefront-checklist in [Online winkel herbouwen met Bolt of Lovable](/blog/rebuild-online-store-bolt-lovable). Voor App Router-handoff na een Lovable-preview, zie [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt). Voor stopcondities en non-goals, zie [Prompt engineering voor AI-codeertools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Lovable Knowledge en contexttips",
      paragraphs: [
        "Behandel Lovable Knowledge (of persistente projectinstructies) als de plek voor **duurzame constraints**: stack, mock-dataregels, brand voice en “nooit social proof verzinnen”. Houd de **paginaspecifieke** LinkToPrompt-export in de chat (of een vastgepin bestand) zodat Knowledge kort en herbruikbaar blijft over schermen.",
        "Start je een tweede scherm van hetzelfde product, genereer een nieuwe LinkToPrompt-briefing voor die URL en hergebruik dezelfde Knowledge-regels. Vraag Lovable niet een concurrent-URL te “onthouden”—plak het bevroren markdown opnieuw.",
        "Verplaats je de preview later naar een eigen repo, dan wordt dezelfde opgeschoonde briefing het conversieprompt in [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt). Builders side-by-side vergelijken? Gebruik [Website naar Lovable-, Bolt- & v0-prompt](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
    },
    {
      heading: "Eerlijke beperkingen",
      paragraphs: [
        "LinkToPrompt leest alleen **openbare HTML**. Auth-gated pagina’s, paywalls en localhost-URL’s vallen buiten scope. JS-zware SPA’s kunnen dun extraheren omdat page-JS niet volledig draait—kies een statische marketing- of docs-URL of voeg ontbrekende regio’s handmatig toe vóór plakken in Lovable.",
        "De optionele screenshot verankert spacing en visueel gewicht; die is nooit vereist voor promptgeneratie, en LinkToPrompt stuurt screenshots niet naar OpenAI. Vervang altijd third-party logo’s en onderscheidend branding vóór livegang.",
        "Builders vergelijken voor volle app/shop-shells? Gebruik [Website naar Lovable, Bolt & v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). Liever Base44? Zie [Website klonen met Base44](/blog/clone-website-with-base44). Liever een dedicated v0-pad? Zie [Website klonen met v0](/blog/clone-website-with-v0). Begin opnieuw via [de homepage-tool](/#tool) of blader de [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Hoe kloon ik een website met Lovable via een URL?",
      answer:
        "Plak een openbare URL in LinkToPrompt, kies Rebuild of Copy the design, zet doel-tool op Lovable, kopieer de Markdown-prompt (en optionele full-page screenshot), plak in Lovable, en itereren sectie voor sectie met checklist-antwoorden.",
    },
    {
      question: "Wat is een lovable.dev website clone prompt?",
      answer:
        "Een AI-klare Markdown-briefing—structuur, labels en layout-signalen uit openbare HTML—optioneel met full-page screenshot. Je plakt die bevroren briefing in Lovable in plaats van te hopen dat het model de live site midden in de chat browsert.",
    },
    {
      question: "Moet ik Rebuild of Copy the design gebruiken voor Lovable?",
      answer:
        "Rebuild voor sectievolgorde, regio’s en CTA’s. Copy the design voor kleuren, typografie en spacing. Veel workflows gebruiken beide en voegen secties samen vóór plakken in Lovable.",
    },
    {
      question: "Moet ik de full-page screenshot in Lovable bijvoegen?",
      answer:
        "Nee. De tekstprompt wordt op zichzelf uit openbare HTML gegenereerd. De screenshot in dezelfde Lovable-chat-turn helpt layout-fideliteit als capture slaagt. Is de afbeelding niet beschikbaar, ga door met de tekstprompt.",
    },
    {
      question:
        "Hoe gebruik ik Lovable Knowledge met een LinkToPrompt-export?",
      answer:
        "Zet duurzame regels in Knowledge (stack, mock data, geen verzonnen testimonials). Houd de paginaspecifieke LinkToPrompt-markdown in de chat zodat elk scherm grounded blijft zonder Knowledge op te blazen.",
    },
    {
      question:
        "Werkt dit op een JS-zware SPA of auth-gated pagina?",
      answer:
        "LinkToPrompt leest openbare HTML en voert page-JavaScript niet volledig uit, dus SPA’s kunnen dun extraheren. Auth-gated pagina’s vallen buiten scope. Kies een openbare marketing- of docs-URL of voeg ontbrekende regio’s handmatig toe.",
    },
    {
      question:
        "Is dit hetzelfde als de Bolt / Lovable / v0-vergelijkingsgids?",
      answer:
        "Nee. Die gids vergelijkt Bolt, Lovable en v0 voor app- en shop-building. Dit artikel is een dedicated Lovable-workflow: LinkToPrompt → Lovable-prompt (+ screenshot) → sectie-iteratie → optionele Next.js-handoff.",
    },
  ],
};

export default translation;