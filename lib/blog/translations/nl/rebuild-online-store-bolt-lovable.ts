import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Online winkel herbouwen met Bolt of Lovable (URL-prompt + screenshot)",
  description:
    "Zet elke openbare shop of productpagina om in een Bolt.new- of Lovable AI shop-builder-prompt plus optionele full-page screenshot—en herbouw met mock-catalogusdata.",
  readingTime: "12 min",
  sections: [
    {
      heading: "Kort antwoord: shop-URL → Bolt/Lovable-prompt + screenshot",
      paragraphs: [
        "Om een **online winkel** of e-commercepagina met **Bolt.new** of **Lovable** te herbouwen, plak een openbare product-, collectie- of storefront-URL in [LinkToPrompt](https://www.linktoprompt.com/) (of [de homepage-tool](/#tool)). Je krijgt een AI-klare **tekstprompt** die labels, sectievolgorde en productkaart-signalen vastzet, plus een **optionele full-page screenshot**. Plak beide in Bolt of Lovable als shop-builder-brief—vertrouw niet op een kale chat “clone deze winkel”.",
        "LinkToPrompt leest alleen **publieke HTML** en voert JavaScript-zware storefronts niet volledig uit. Als de screenshot ontbreekt, werkt de **tekstprompt nog steeds**. Deze gids is voor **één shopscherm** (home, collectie of PDP)—geen volledig betaal-backend.",
        "Algemene Lovable/Bolt/v0-plakstappen op elke site: [Zet elke website om in een Lovable-, Bolt- of v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). Voor landing-conversiestructuur: [Prompt voor landing page-rebuilds](/blog/rebuild-landing-page-prompt). Voor stopcondities: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Wat een shop-rebuild-prompt moet vastleggen",
      paragraphs: [
        "Storefronts falen in AI-builders wanneer het model een generieke layout “drie productkaarten + nep-testimonials” verzint. Een goede shop-brief noemt de **regio’s** die je zag: aankondigingsbalk, header/nav, hero of categoriebanner, productraster (kolommen en kaartvelden), filter/sort-UI indien aanwezig, vertrouwensstrook, footerlinks en primaire CTA’s (“In winkelwagen”, “Shop collectie”).",
        "Productkaarten hebben meestal nodig: titel, prijs (of band), image-alt of placeholder-notitie, badge-tekst (“Sale”, “Nieuw”) en secundaire acties. PDP’s: galerij, beschrijving, titel, prijs, variantkiezers (maat/kleur) alleen als labels, hoeveelheidsregeling, primaire koopknop en tabs onder de vouw (beschrijving, verzending, reviews) met eerlijke regels voor “mock review-copy”.",
        "Noem **niet-doelen** vroeg: geen echte payment gateway, geen voorraadsync, geen admin, alleen mock-SKU’s. Zo voorkom je dat Bolt en Lovable een half commerce-platform scaffolden dat je niet vroeg.",
      ],
      bullets: [
        "Eén openbare URL per eerste run (home, PLP of PDP—niet de hele catalogus)",
        "Mock-producten en prijzen alleen uit de prompttekst",
        "Expliciete niet-doelen: checkout-API’s, belasting, verzendcalculators",
        "Geen verzonnen ratings, review-tellingen of “bestseller”-claims",
      ],
    },
    {
      heading: "Stap voor stap: LinkToPrompt → Bolt of Lovable",
      paragraphs: [
        "**1. Kies een openbare shop-URL.** Geef de voorkeur aan marketing-storefront, collectie- of productpagina waar titels en prijzen in de initiële HTML staan. Login-only-winkelwagens en zware SPA-checkouts extraheren vaak dun—zie [Hoe het werkt](/how-it-works).",
        "**2. Genereer in LinkToPrompt.** Open [/#tool](/#tool), plak de URL, kies **Rebuild this web app**, zet doeltool op **Bolt** of **Lovable** en houd optionele screenshot aan als je een afbeelding wilt bijvoegen. Genereer, bewerk daarna: fix merknamen, trim juridische/footer-ruis en lijst mock-productrijen die ertoe doen.",
        "**3. Download de screenshot.** Bij geslaagde capture, sla de full-page-afbeelding naast je markdown op. Screenshots worden door LinkToPrompt **niet** naar OpenAI gestuurd; OpenAI verwerkt alleen geëxtraheerde HTML voor de tekstprompt. Bij mislukking ga door met alleen tekst.",
        "**4. Plak in Bolt of Lovable.** Begin met een eenregelig doel (“Herbouw deze collectiepagina als demo-shop met mock-data; geen checkout”). Plak opgeschoonde markdown. Voeg screenshot toe in dezelfde beurt als de builder afbeeldingen accepteert. Vraag een kort sectieplan vóór code.",
        "**5. Itereer met checklists.** Vergelijk nav-labels, kaartveldvolgorde en CTA-werkwoorden met de prompt. Reageer alleen op mismatches—“raster is 3 kolommen niet 4”, “prijsstring moet matchen met prompt”—niet “maak het premium”.",
      ],
      bullets: [
        "Doeltool Bolt of Lovable vóór genereren",
        "Bewerkte markdown is bron van waarheid, niet de live concurrent-URL midden in de chat",
        "Screenshot optioneel; tekstprompt verplicht",
        "Eén scherm tot structuur klopt, dan visuele polish",
      ],
    },
    {
      heading:
        "Voorbeeld promptstructuur (Bolt.new / Lovable shop builder)",
      paragraphs: [
        "Vorm de LinkToPrompt-export tot een brief die builders kunnen uitvoeren. Gebruik dit skelet wanneer mensen zoeken naar een **bolt.new lovable ai shop builder prompt**:",
      ],
      bullets: [
        "Doel: Herbouw dit ene storefront-/collectie-/productscherm als demo-shop",
        "Stack: React + Tailwind (of builder-default); alleen mock-data; geen auth; geen payment provider",
        "Niet-doelen: live voorraad, Stripe/PayPal, ordermails, multi-store-admin",
        "Referentie: plak opgeschoonde LinkToPrompt-rebuild-markdown onder “Page structure”",
        "Catalogus: lijst N mock-producten met titel, prijs, korte beschrijving uit de prompt",
        "Visueel: voeg optionele full-page screenshot toe; tekst wint bij labels, beeld bij spacing",
        "Acceptatie: sectievolgorde klopt; kaartvelden kloppen; geen verzonnen testimonials, ratings of awards",
      ],
    },
    {
      heading: "Bolt vs Lovable voor storefront-demo’s",
      paragraphs: [
        "**Bolt** reageert vaak goed als de prompt leest als productbrief: schermnaam, user job (“blader collectie en open product”), velden en hoofdacties. Zet stack en niet-doelen vooraan, dan LinkToPrompt-body. Na eerste generatie, diff nav en prijsstrings tegen de prompt.",
        "**Lovable** werkt vergelijkbaar in chat: plak eerst bewerkte export, voeg screenshot toe waar mogelijk en verbied verzonnen social proof. Scope strak—één shop-home of één PDP—voordat je winkelwagenlades of multi-step checkout-UI vraagt.",
        "Wil je de preview later in een eigen Next.js App Router-repo, gebruik [Lovable.dev naar Next.js: AI-promptworkflow](/blog/lovable-to-nextjs-prompt). Voor Cursor of Copilot i.p.v. hosted builder: [Kloon een website met Cursor](/blog/clone-website-with-cursor) en [Kloon een website met GitHub Copilot](/blog/clone-website-with-github-copilot).",
      ],
    },
    {
      heading: "Eerlijke limieten voor e-commercepagina’s",
      paragraphs: [
        "Veel moderne shops hydrateren productrasters in JavaScript. LinkToPrompt kan een dunne shell teruggeven ook als de screenshot compleet lijkt. Houd de screenshot voor layout en plak zichtbare producttitels/prijzen handmatig in de prompt vóór Bolt of Lovable.",
        "LinkToPrompt slaat geen URL’s, prompts of screenshots server-side op. Behandel de export als concept: vervang concurrent-branding door die van jou vóór iets customer-facing. Auteursrecht, merken en trade dress gelden nog steeds voor onderscheidende shop-designs.",
        "Vraag het model nooit om conversiemetrics, review-scores of schaarste-badges te verzinnen die niet in de publieke paginatekst stonden. Gratis capture-alternatieven: [Gratis full-page websitescreenshot van elke URL](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Gerelateerde workflows",
      paragraphs: [
        "Algemeen builder-pad: [Zet elke website om in Lovable-, Bolt- of v0-prompt](/blog/website-to-lovable-bolt-v0-prompt). UI-kloon over tools: [Kloon een webapp-UI met AI](/blog/clone-web-app-ui-with-ai). URL-basis: [Zet een website om in een AI-prompt](/blog/turn-website-into-ai-prompt).",
        "Spec-checklist: [Prompt engineering voor AI-codingtools](/blog/prompt-engineering-ai-coding-tools). Herbruikbaar skelet: [Webapp-kloon-prompttemplate](/blog/web-app-clone-prompt-template). Blader de [Blog](/blog) of open [LinkToPrompt](https://www.linktoprompt.com/) om nu je shopprompt te genereren.",
      ],
    },
  ],
  faq: [
    {
      question:
        "Kan LinkToPrompt een Bolt.new- of Lovable shop-builder-prompt maken van een winkel-URL?",
      answer:
        "Ja. Plak een openbare shop-, collectie- of product-URL, kies Rebuild, zet doel op Bolt of Lovable en kopieer de AI-klare markdown. Een optionele full-page screenshot kan naast de prompt voor visuele verankering.",
    },
    {
      question:
        "Heb ik de screenshot nodig om een storefront in Bolt of Lovable te herbouwen?",
      answer:
        "Nee. De tekstprompt wordt onafhankelijk gegenereerd. Gebruik de screenshot als capture slaagt en de builder afbeeldingen accepteert; bij falen ga door met tekst en noteer visuele gaten zelf.",
    },
    {
      question: "Herbouwt dit mijn hele e-commerce-backend?",
      answer:
        "Nee. Beperk de eerste run tot één zichtbaar scherm met mock-catalogusdata. Echte betalingen, voorraad, belasting en orders vallen buiten een URL-naar-prompt UI-brief.",
    },
    {
      question:
        "Wat als het productraster leeg is in de geëxtraheerde prompt?",
      answer:
        "Veel shops renderen producten met client-side JavaScript. Geef de voorkeur aan een URL waar producttitels in de initiële HTML staan, of plak zichtbare productrijen handmatig in de prompt vóór Bolt of Lovable.",
    },
    {
      question: "Is het oké om het winkdesign van een concurrent te klonen?",
      answer:
        "Gebruik publieke pagina’s als leer- of prototype-referentie en herbouw daarna met eigen branding, copy en beelden. Auteursrecht, merken en trade dress blijven gelden. LinkToPrompt verleent geen rechten op opgehaalde sites.",
    },
    {
      question: "Waar begin ik in de app?",
      answer:
        "Open de homepage-tool op linktoprompt.com, plak de openbare winkel-URL, genereer prompt (en optionele screenshot), bewerk markdown en plak in Bolt of Lovable.",
    },
  ],
};

export default translation;