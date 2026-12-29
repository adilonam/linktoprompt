import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Alleen screenshot vs URL naar prompt voor AI-rebuilds",
  description:
    "Alleen screenshot vs URL-naar-prompt voor AI-siterebuilds: wat elk vastlegt, wanneer je ze combineert, en hoe LinkToPrompt openbare HTML bevriest tot een tekstbrief.",
  readingTime: "10 min",
  sections: [
    {
      heading: "TL;DR: rebuilds alleen met screenshot raden labels; URL-naar-prompt bevriest de tekst",
      paragraphs: [
        "**TL;DR —** Een **alleen-screenshot**-verzoek voor “screenshot naar code” laat het model pixels OCR’en en structuur verzinnen. Een **URL-naar-prompt**-export van [LinkToPrompt](https://www.linktoprompt.com/en) (of [/#tool](/#tool)) bevriest openbare HTML in een AI-klare tekstbrief—koppen, CTA’s, sectievolgorde—plus een **optionele volledige paginascreenshot**. Gratis, geen login. Als vastleggen mislukt, werkt de **tekstprompt nog steeds**. Combineer beide als je kunt; behandel geen van beide als licentie om assets van een ander merk te kopiëren.",
        "Deze gids vergelijkt beide benaderingen eerlijk—geen rankings, benchmarks of verzonnen succespercentages. Voor de combineer-workflow: [Screenshot naar prompt](/blog/screenshot-to-prompt-website-rebuild). Basis extractie: [Zet een website om in een AI-prompt](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Wat vraagt een rebuild alleen met screenshot van het model?",
      paragraphs: [
        "In een alleen-screenshot-pad voeg je een afbeelding toe (volledige pagina, bijgesneden strook of telefoonscreenshot) en vraag je Cursor, v0, Lovable, Bolt, ChatGPT of Claude de UI te rebuilden. Visionmodellen kunnen lay-outdichtheid, kleurgewicht en benaderde hiërarchie afleiden.",
        "Ze **raden** nog steeds exacte knoplabels, navigatievolgorde, formulierveldnamen en prijsteksten als OCR wazig is of tekst klein is. Modellen verzinnen vaak aantallen kaarten, badges en testimonials die nooit op de pagina stonden. Dat is de belangrijkste faalmodus van screenshot-naar-code zonder tekstbron van waarheid.",
      ],
      bullets: [
        "Sterk op visueel gewicht, spacinggevoel en totale compositie",
        "Zwak op exacte strings, landmarkvolgorde en herhaalde lijstitems",
        "Makkelijk om decoratieve chrome te overfitten die het product niet nodig heeft",
        "Geen ingebouwde stackbeperkingen tenzij je ze zelf schrijft",
      ],
    },
    {
      heading: "Wat legt een URL-naar-prompt-export in plaats daarvan vast?",
      paragraphs: [
        "LinkToPrompt haalt **openbare HTML** op (met SSRF-checks), extraheert nuttige paginasignalen en gebruikt OpenAI om een gepolijste tekstprompt te vormen voor je modus (rebuild, design, context of custom) en doeltool. De export is bewijs van wat het document echt blootstelt—geen live browsersessie.",
        "Optioneel kan dezelfde run een **volledige paginascreenshot** naast de prompt tonen om te downloaden. LinkToPrompt stuurt die afbeelding **niet** naar OpenAI; alleen geëxtraheerde inhoud voedt de tekstprompt. Screenshots zijn optioneel; tekstgeneratie wacht niet op screenshot-succes.",
        "Eerlijke grenzen: JavaScript-zware apps kunnen dun extraheren; login-only en localhost-URL’s vallen buiten scope; URL’s, prompts en screenshots worden niet server-side opgeslagen. Productflow: [Hoe het werkt](/how-it-works).",
      ],
      bullets: [
        "Sterk op labels, kophiërarchie, CTA’s en sectievolgorde uit openbare HTML",
        "Alleen zwakker op fijne spacing, contrast en visuele dichtheid",
        "Bewerkbare markdown die je kunt inkorten voordat je in een agent plakt",
        "Optionele screenshot als visuele metgezel—geen vereiste afhankelijkheid",
      ],
    },
    {
      heading: "Alleen screenshot vs URL-naar-prompt: feiten naast elkaar",
      paragraphs: [
        "Gebruik de tabel als architectuurchecklist—geen scorebord. Kies op basis van wat je referentiepagina in openbare HTML blootstelt en of je AI-tool afbeeldingen in dezelfde beurt accepteert.",
      ],
      table: {
        headers: [
          "Vraag",
          "Alleen screenshot",
          "URL-naar-prompt (LinkToPrompt-tekst)",
          "Beide samen",
        ],
        rows: [
          [
            "Bron van waarheid voor copy",
            "OCR / modelgok",
            "Geëxtraheerde openbare HTML-strings",
            "Tekst wint voor strings; beeld voor look",
          ],
          [
            "Bron van waarheid voor layoutgevoel",
            "Pixels",
            "Layoutaanwijzingen in markdown (vaak onvolledig)",
            "Beeld voor dichtheid; tekst voor regio’s",
          ],
          [
            "Werkt als beeldvastlegging mislukt",
            "Nee—beeld is de input",
            "Ja—tekstprompt werkt nog",
            "Terugvallen op alleen tekst",
          ],
          [
            "Beste eerste vraag",
            "“Match dit beeld; alleen mockdata”",
            "“Volg deze markdown; alleen mockdata”",
            "“Strings uit markdown; spacing uit beeld”",
          ],
          [
            "Typisch risico",
            "Verzonnen labels en nepstatistieken",
            "Ontbrekende JS-gerenderde regio’s",
            "Beide artefacten tegelijk over-scopen",
          ],
        ],
      },
    },
    {
      heading: "Wanneer geef je URL-naar-prompt de voorkeur?",
      paragraphs: [
        "Geef URL-naar-prompt de voorkeur wanneer **marketingcopy en structuur in de initiële HTML** staan—docs, landingspagina’s, eenvoudige marketingsites. Je wilt bevroren nav-labels, H1/H2-volgorde en CTA-werkwoorden vóór visuele polish.",
        "Ook wanneer je code-agent **tekst-first** is (veel IDE-agents werken het best met een repo-markdownbestand dat je kunt @-noemen). Sla de opgeschoonde export op als `reference/page.md`, voeg stack en non-goals toe, en itereer met labellijsten in plaats van “maak het dichterbij”.",
        "Stack-specifieke overdracht: [URL naar Next.js App Router](/blog/url-to-nextjs-prompt), [URL naar React & Tailwind](/blog/url-to-tailwind-react-prompt), [URL naar HTML & CSS](/blog/url-to-html-css-prompt), [Lovable.dev naar Next.js](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Wanneer is een screenshot genoeg—or beter als hoofdartefact?",
      paragraphs: [
        "Leid met een screenshot wanneer openbare HTML dun is maar de **gerenderde marketingpagina nog een duidelijke layout** toont in een volledige paginacapture. Noteer ontbrekende strings zelf vóór je prompt—verzin geen concurrentprijzen of testimonials.",
        "Screenshots helpen ook na een solide tekstbrief als spacing, kaartdichtheid of hero-crop nog fout zijn. Dat is combineren, niet alleen screenshot: houd markdown als bron van waarheid voor strings. Gratis capture-opties: [Gratis volledige website-screenshot](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Hoe voer je de eerlijke hybride workflow uit?",
      paragraphs: [
        "1. Plak één openbare http(s)-URL in [LinkToPrompt](https://www.linktoprompt.com/en). Kies **Rebuild deze webapp** (of **Kopieer het design** voor tokens). Laat optionele screenshot aan als je een beeld wilt bijvoegen.",
        "2. Bewerk de markdown: corrigeer productnamen, verwijder luidruchtige chrome, voeg stack toe (“Next.js App Router, TypeScript, Tailwind”) en non-goals (“geen auth, alleen mockdata, geen verzonnen stats”).",
        "3. Download de screenshot wanneer die verschijnt. Plak in dezelfde agent-beurt tekst en voeg het beeld bij. Zeg expliciet: tekst voor strings en sectievolgorde; beeld voor spacing en visueel gewicht.",
        "4. Accepteer één scherm of één UI-band per eerste pass. Sectievragen: [Kopieer een UI-sectie](/blog/copy-ui-section-from-website-ai). Spec-discipline: [Prompt engineering voor AI-codeertools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Gerelateerde gidsen",
      paragraphs: [
        "Start bij [LinkToPrompt](https://www.linktoprompt.com/en) of [/#tool](/#tool). Combinatie-diepgaand: [Screenshot naar prompt](/blog/screenshot-to-prompt-website-rebuild). Extractie: [Zet een website om in een AI-prompt](/blog/turn-website-into-ai-prompt). Merkoverzicht: [Wat is LinkToPrompt?](/blog/what-is-linktoprompt). Meer op de [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Is screenshot-naar-code beter dan URL-naar-prompt?",
      answer:
        "Geen van beide is universeel beter. Alleen screenshot is sterker op visueel gevoel en zwakker op exacte labels. URL-naar-prompt bevriest openbare HTML-strings en structuur. Veel rebuilds werken het best als je beide combineert en tekst laat winnen voor copy.",
    },
    {
      question: "Vereist LinkToPrompt een screenshot voor de tekstprompt?",
      answer:
        "Nee. De AI-klare tekstprompt wordt onafhankelijk uit openbare HTML gegenereerd. Een volledige paginascreenshot is optioneel. Als vastleggen mislukt, werkt de tekstprompt nog.",
    },
    {
      question: "Stuurt LinkToPrompt screenshots naar OpenAI?",
      answer:
        "Nee. OpenAI verwerkt geëxtraheerde pagina-inhoud om de tekstprompt te genereren. Screenshots worden via een aparte serverproxy vastgelegd voor weergave en download en worden niet door LinkToPrompt naar OpenAI gestuurd.",
    },
    {
      question: "Wanneer gebruik ik alleen screenshot?",
      answer:
        "Wanneer je alleen een afbeelding hebt, of wanneer openbare HTML te dun is om nuttige structuur te extraheren maar de gerenderde pagina visueel nog duidelijk is. Lijst kritieke labels handmatig vóór je prompt, zodat het model ze niet verzint.",
    },
    {
      question: "Wat is URL-naar-prompt met LinkToPrompt?",
      answer:
        "Je plakt een openbare URL; LinkToPrompt haalt openbare HTML op en levert een AI-klare tekstprompt (vaak met design-systemsignalen indien aanwezig), plus een optionele volledige paginascreenshot. Gratis, geen login, en slaat URL’s, prompts of screenshots niet server-side op.",
    },
    {
      question: "Kan ik een heel product rebuilden met één screenshot of één prompt?",
      answer:
        "Behandel de eerste pass als één scherm of één UI-band. Volledige producten vragen meerdere referenties, je eigen merkassets en expliciete non-goals. LinkToPrompt verleent geen recht om handelsmerken of onderscheidende branding van een ander bedrijf te kopiëren.",
    },
  ],
};

export default translation;