import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Cursor Copy: een website klonen met een prompt",
  description:
    "Cursor copy / website klonen: plak een openbare URL voor een gratis rebuild-prompt plus optionele screenshot, bewaar beide in de repo en herbouw één scherm.",
  readingTime: "11 min",
  sections: [
    {
      heading:
        "TL;DR: hoe kloon je een website met Cursor (cursor copy)?",
      paragraphs: [
        "**TL;DR —** **Cursor copy** / **een website klonen met Cursor** betekent een UI-rebuild uit een gestructureerde prompt—geen `git clone` van een repo. Plak een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool), kies **Rebuild** (of **Design**), zet het doel op **Cursor** en genereer een gratis URL-naar-prompt-brief plus een **optionele full-page screenshot**. Bewaar beide in de repo, @-vermeld ze en herbouw één scherm met duidelijke acceptatiecriteria. Cursor vragen om „deze website te klonen” vanaf een kale URL mislukt meestal—de agent vult gaten met generieke layouts. Als de afbeelding ontbreekt, **werkt de tekstprompt nog steeds**.",
        "Je krijgt een AI-klare tekstprompt uit openbare HTML via OpenAI, plus een optionele full-page screenshot om te downloaden. LinkToPrompt stuurt de screenshot **niet** naar OpenAI. Merkoverzicht: [Wat is LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Multi-tool UI-playbook: [Web-app-clone-prompt](/blog/clone-web-app-ui-with-ai). Lovable/Bolt/v0-plakstappen: [Website naar Lovable-, Bolt- of v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). Landing-overdracht: [Landingpage-prompt vanuit een URL](/blog/landing-page-prompt-from-url).",
      ],
    },
    {
      heading: "Wat krijg je uit een openbare URL voor Cursor?",
      paragraphs: [
        "LinkToPrompt haalt openbare HTML op (met SSRF-checks), extraheert signalen zoals titel, meta/OG-tags, koppen, nav-links, knoppen, formulieren, zichtbare tekst binnen een budget, image-alts, kleuren en gekoppelde fonts, en vraagt OpenAI een gepolijste prompt voor je modus en doeltool te vormen.",
        "Modi die tellen voor klonen: **Rebuild this web app** voor regio’s, componenten en CTA’s; **Copy the design** voor kleuren, typografie en spatiëringshints; **Page as context** wanneer je onderzoeksnotities wilt in plaats van een rebuild-brief; **Custom** wanneer je eigen doeltekst toevoegt.",
        "Eerlijke grenzen: de app leest alleen openbare HTML en voert JS-zware pagina’s niet volledig uit; slaat geen URL’s, prompts of screenshots server-side op. Geef de voorkeur aan marketing- of docs-URL’s waar structuur in het initiële document staat. Producttour: [Hoe het werkt](/how-it-works).",
      ],
      bullets: [
        "Tekstprompt: labels, hiërarchie en layouthints uit openbare HTML",
        "Optionele full-page screenshot: visuele metgezel voor spatiëring en gewicht",
        "Doeltool Cursor zodat framing past bij bestandsgerichte agents",
        "Geen accounts; generatie is per IP rate-limited",
      ],
    },
    {
      heading:
        "Welke stappen van URL naar Cursor-clone-prompt?",
      paragraphs: [
        "**1. Kies één scherm.** Eén openbare pagina—landing-hero, pricing of instellingen—niet een heel product. Open [/#tool](/#tool) en plak de URL.",
        "**2. Configureer generatie.** Modus: Rebuild (structuur) of Design (tokens). Doel: **Cursor**. Laat optionele screenshot aan als je een visuele referentie in de agent-chat wilt bijvoegen.",
        "**3. Bewerk de markdown.** Corrigeer productnamen, knip luidruchtige footer/legal-regels, voeg stackbeperkingen toe („Next.js App Router, TypeScript, Tailwind”) en noem **niet-doelen** (geen auth, alleen mockdata). Bewaar als bv. `references/page-spec.md` in je repo.",
        "**4. Bewaar de screenshot.** Download de full-page-afbeelding wanneer die verschijnt (bv. `references/page.png`). Mislukt de capture, ga verder met de tekstprompt en noteer visuele onbekenden zelf.",
        "**5. Brief Cursor.** In Agent/Chat @-vermeld de markdown (en de afbeelding als je Cursor-setup beelden accepteert). Vraag een kort plan dat regio’s aan bestanden mapt, implementeer daarna. Eerst structuur, dan afwerking.",
      ],
      bullets: [
        "Eén referentie-URL per eerste Cursor-sessie",
        "Bewerkte markdown in git, geen eenmalige plak die verdwijnt",
        "Expliciete niet-doelen en stack in hetzelfde bericht als de spec",
        "Acceptatiechecks gekoppeld aan strings in de prompt en layout in de screenshot",
      ],
    },
    {
      heading:
        "Hoe brief je Cursor zodat de clone op koers blijft?",
      paragraphs: [
        "Noem **bestandsgrenzen** vooraf: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Plak of @-attach het LinkToPrompt-rebuild-gedeelte als omheinde `reference spec`. Zeg Cursor dat markdown normatief is voor **labels en sectievolgorde**; de screenshot (indien bijgevoegd) voor **spatiëring, uitlijning en visueel gewicht**—en verbied verzonnen testimonials, metrics of prijzen die niet in de tekst staan.",
        "Vraag een plan vóór grote diffs: componentenlijst, props voor datagedreven banden, mock-fixtures die reference-strings matchen. Keur implementatie daarna goed. Follow-ups moeten chirurgisch zijn („H1 afstemmen op string in `page-spec.md`”) in plaats van „pagina opnieuw”.",
        "Houd referentie-artefacten in de repo zodat latere sessies dezelfde bestanden @-kunnen vermelden. LinkToPrompt bewaart geen generatiegeschiedenis voor je—git is het auditspoor.",
        "Landing-conversiestructuur: [Landingpage-prompt vanuit URL](/blog/landing-page-prompt-from-url) en [landing-rebuild-prompts](/blog/rebuild-landing-page-prompt). Spec-discipline: [Prompt engineering voor AI-codeertools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Wanneer Rebuild vs Design in Cursor?",
      paragraphs: [
        "**Rebuild** wanneer je componentregio’s en CTA-copy nodig hebt. **Design** wanneer de eerste pass structureel klopt maar kleuren, typorollen of spatiëring niet—plak dan een kort tokenblok in dezelfde Cursor-thread. Veel teams mergen beide exports in één `page-spec.md` vóór ze om code vragen.",
        "Heb je vooral onderzoeksnotities voor ChatGPT of Claude in plaats van een bestandsplan, gebruik Context-modus en [Website-naar-prompt-generator](/blog/website-to-prompt-chatgpt-claude)—en breng conclusies terug naar Cursor als constraints.",
        "App Router-bestanden als volgende stap? Zie [HTML-naar-Next.js-conversieprompt](/blog/url-to-nextjs-prompt).",
      ],
    },
    {
      heading:
        "Wat controleren voordat je de Cursor-clone af declareert?",
      paragraphs: [
        "Vergelijk **informatiearchitectuur**: dezelfde primaire nav-labels, sectievolgorde en kopniveaus als de opgeschoonde prompt. Check visuele hiërarchie tegen de screenshot op een desktopbreedte die je in de brief noemde.",
        "Verwijder verzonnen business-copy—fake stats, awards of testimonials. Bevestig responsive gedrag zelf; agents leveren vaak desktop-first layouts.",
        "Meer workflows op de [Blog](/blog), of terug naar [LinkToPrompt](https://www.linktoprompt.com/en) wanneer de live referentiepagina wijzigt en je een nieuwe export nodig hebt. Gratis captures: [Website-thumbnail en homepage-screenshot](/blog/full-page-website-screenshot-free).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Hoe kloon ik een website met Cursor (vs een git-repo klonen)?",
      answer:
        "Een website klonen in Cursor betekent een openbare pagina herbouwen uit een gestructureerde prompt—not `git clone`. Genereer een URL-naar-prompt-brief (en optionele screenshot) met LinkToPrompt, bewaar in je repo, @-vermeld en vraag Cursor één scherm te implementeren met duidelijke acceptatiecriteria.",
    },
    {
      question:
        "Wat betekenen „cursor copy” of een website-clone-prompt?",
      answer:
        "Een bevroren, AI-klare markdown-brief (plus optionele full-page screenshot) die labels, secties en layout van een openbare pagina beschrijft zodat Cursor het scherm kan kopiëren/herbouwen zonder te gissen vanaf een kale URL.",
    },
    {
      question:
        "Kan Cursor de live URL openen in plaats van LinkToPrompt?",
      answer:
        "Je kunt een URL in chat plakken, maar Cursor heeft nog steeds een betrouwbare paginabeschrijving nodig. LinkToPrompt maakt van een openbare URL een bewerkbare markdown-brief (en optionele screenshot) die je in git kunt versioneren en consistent @-kunt vermelden.",
    },
    {
      question:
        "Moet de screenshot slagen voor de Cursor-workflow?",
      answer:
        "Nee. LinkToPrompt genereert de tekstprompt ook zonder screenshot. Voeg de afbeelding toe wanneer je die hebt; anders ga verder met tekst en noteer visuele hiaten zelf.",
    },
    {
      question:
        "Welke LinkToPrompt-modus voor klonen in Cursor?",
      answer:
        "Rebuild voor structuur en CTA’s; Design voor tokens en visuele hiërarchie. Veel teams draaien beide en mergen secties in één referentiebestand vóór ze Cursor prompten.",
    },
    {
      question: "Werkt dit op een JS-zware SPA?",
      answer:
        "LinkToPrompt leest openbare HTML en voert pagina-JavaScript niet volledig uit, dus SPA’s kunnen dun extraheren. Geef de voorkeur aan een statische marketing- of docs-URL, of voeg ontbrekende regio’s handmatig toe vóór je Cursor brief.",
    },
    {
      question:
        "Is het legaal het design van een andere site in Cursor te klonen?",
      answer:
        "Een openbare pagina als leer- of prototypespec gebruiken is gebruikelijk, maar auteursrecht, merk en trade dress blijven gelden. Herbouw met je eigen branding tenzij je toestemming hebt om onderscheidende designs of assets te hergebruiken.",
    },
    {
      question:
        "Geeft LinkToPrompt zowel prompt als screenshot voor Cursor?",
      answer:
        "Ja. Je krijgt een AI-klare tekstprompt uit openbare HTML en een optionele full-page screenshot om te downloaden. Zonder screenshot werkt de tekstprompt nog voor @-mention-workflows in Cursor.",
    },
  ],
};

export default translation;