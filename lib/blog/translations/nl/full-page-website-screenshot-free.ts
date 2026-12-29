import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Gratis Website Miniatuur & Homepage Screenshot",
  "description": "Gratis website miniatuur vastleggen of homepage screenshot van elke openbare URL—browser tools of LinkToPrompt voor de afbeelding plus een AI-klaar tekstprompt.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR: hoe maak ik gratis een website miniatuur of homepage screenshot?",
      "paragraphs": [
        "**TL;DR —** Voor een gratis **website miniatuur vastleggen**, **homepage screenshot**, of “**screenshot van mijn website**” volledige pagina afbeelding: gebruik Chrome DevTools “Capture full size screenshot,” Firefox “Take Screenshot → Save full page,” of plak een openbare URL in [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool) voor een optionele volledige pagina afbeelding **plus** een AI-klaar tekstprompt—geen extensie, geen aanmelding. De capture van LinkToPrompt is een volledige scrollbare pagina referentie (een grote chat miniatuur), geen kleine OG uitsnede. Als de capture mislukt, werkt de **tekstprompt nog steeds**.",
        "Combineer captures met [Screenshot-only vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt), [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild), of agent workflows voor [Cursor](/blog/clone-website-with-cursor) en [ChatGPT / Claude](/blog/website-to-prompt-chatgpt-claude). Meer handleidingen: [Blog](/blog)."
      ]
    },
    {
      "heading": "Wat is het verschil tussen een website miniatuur vastleggen en een homepage screenshot?",
      "paragraphs": [
        "Een **homepage screenshot** is simpelweg een volledige pagina (of viewport) opname van je home URL. Een **website miniatuur vastleggen** in rebuild chats betekent meestal dezelfde volledige pagina PNG die wordt gebruikt als een grote visuele referentie—niet een bijgesneden social-preview kaart. De optionele afbeelding van LinkToPrompt is dat volledige pagina stijl miniatuur.",
        "Browser tools en LinkToPrompt werken beide op pagina’s die je kunt bereiken. Alleen **openbare** http(s) URL’s werken in LinkToPrompt; login muren, localhost en privé dashboards vereisen een capture in je eigen ingelogde browser."
      ],
      "bullets": [
        "Homepage screenshot = opname van de home URL (volledige pagina of viewport)",
        "Chat miniatuur = volledige pagina PNG gebruikt als visuele referentie naast een prompt",
        "Niet hetzelfde als een kleine OG/social uitsnede",
        "Alleen openbare URL’s voor LinkToPrompt; gebruik je browser voor ingelogde pagina’s"
      ]
    },
    {
      "heading": "Hoe maak ik gratis een screenshot van mijn website in de browser?",
      "paragraphs": [
        "**Chrome / Chromium / Edge:** Open DevTools (F12 of Ctrl/Cmd+Shift+I), open het Command Menu (Ctrl/Cmd+Shift+P), typ “screenshot,” en kies **Capture full size screenshot**. Chrome slaat een PNG op van de volledige scrollbare pagina—niet alleen het zichtbare viewport.",
        "**Firefox:** Gebruik **Take Screenshot → Save full page** vanuit het paginamenu of de screenshot tool in de werkbalk wanneer ingeschakeld.",
        "Browser tools zijn ideaal wanneer je de tab al open hebt (inclusief veel ingelogde weergaven op je apparaat) en alleen een PNG nodig hebt. Ze produceren **geen** gestructureerde AI prompt op zichzelf."
      ],
      "bullets": [
        "Beste voor: pagina’s die je zelf kunt openen, inclusief veel ingelogde weergaven",
        "Output: alleen afbeelding",
        "Beperking: geen URL→prompt tekst; je beschrijft of voegt de afbeelding zelf toe"
      ]
    },
    {
      "heading": "Kan ik een website miniatuur vastleggen van een URL zonder extensie?",
      "paragraphs": [
        "Ja. Plak een openbare http(s) link in [/#tool](/#tool), laat **Include optional screenshot** ingeschakeld, en genereer. LinkToPrompt vraagt een volledige pagina capture via zijn server screenshot proxy en toont de afbeelding naast de gegenereerde AI prompt zodat je deze kunt downloaden.",
        "In dezelfde run krijg je een AI-klaar markdown prompt (rebuild, design, context, of custom) afgestemd op je doeltarget tool. Dat is het verschil met een pure screenshot site: je gaat weg met **zowel** een visuele referentie als gestructureerde tekst. Waarom het paar belangrijk is: [Screenshot to prompt](/blog/screenshot-to-prompt-website-rebuild).",
        "Eerlijke beperkingen: JavaScript-zware apps kunnen een magere HTML-extractie opleveren, zelfs als de screenshot er goed uitziet. Screenshots kunnen mislukken; als dat gebeurt, werkt **de tekstprompt nog steeds**. LinkToPrompt slaat geen URL’s, prompts of screenshots op de server op, en stuurt de screenshot niet naar OpenAI."
      ]
    },
    {
      "heading": "Wat zijn de stappen voor URL → volledige pagina screenshot + AI prompt?",
      "paragraphs": [
        "1. Open [LinkToPrompt](https://www.linktoprompt.com/en#tool)—geen account nodig.",
        "2. Plak een **openbare** website URL (marketingpagina, docs, landingspagina).",
        "3. Kies een modus (Rebuild voor UI-klonen, Design voor tokens, Context voor analyse) en een doeltarget tool.",
        "4. Laat het optionele screenshot vakje aanstaan, en genereer.",
        "5. Kopieer of download de tekstprompt; download de volledige pagina screenshot zodra deze verschijnt.",
        "6. Plak in ChatGPT, Claude, Cursor, v0, Lovable, of Bolt de prompt en voeg de afbeelding toe in dezelfde beurt wanneer het product vision ondersteunt. Vertel het model om de tekst te gebruiken voor exacte labels en structuur, en de afbeelding voor ruimte en visueel gewicht.",
        "Chat-first analyse: [Website to prompt for ChatGPT and Claude](/blog/website-to-prompt-chatgpt-claude). Coding checklist: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Wanneer gebruik ik de browser vs LinkToPrompt voor een homepage screenshot?",
      "paragraphs": [
        "Gebruik **browser DevTools / Firefox full-page save** wanneer je de tab al open hebt—vooral voor geauthenticeerde weergaven die alleen jij kunt zien—of wanneer je alleen een PNG nodig hebt.",
        "Gebruik **LinkToPrompt** wanneer je een gratis **website screenshot van URL** plus een herbruikbare AI prompt in één stap wilt, zonder extensie—ideaal voor openbare referentiesites die je aan het herbouwen, herontwerpen of analyseren bent.",
        "Sla beide over voor pagina’s die je niet openbaar kunt bereiken en niet zelf kunt openen. Geen enkele gratis screenshot tool kan wettelijk authenticatie voor je omzeilen. Extractie basics: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Hoe maak ik gratis een website miniatuur vastlegging?",
      "answer": "Gebruik Chrome DevTools “Capture full size screenshot,” Firefox “Save full page,” of plak een openbare URL in LinkToPrompt voor een optionele volledige pagina capture die werkt als een grote chat miniatuur—plus een AI-klaar tekstprompt. Geen extensie of account nodig voor de LinkToPrompt methode."
    },
    {
      "question": "Hoe maak ik gratis een homepage screenshot?",
      "answer": "Open je homepage en gebruik Chrome DevTools “Capture full size screenshot” of Firefox “Save full page,” of plak de openbare homepage URL in LinkToPrompt voor een optionele volledige pagina capture plus een AI-klaar tekstprompt."
    },
    {
      "question": "Hoe maak ik gratis een screenshot van mijn website?",
      "answer": "Open de pagina en gebruik browser volledige pagina capture, of plak de openbare URL in LinkToPrompt voor een optionele volledige pagina afbeelding plus een AI-klaar tekstprompt. Pagina’s die alleen met login toegankelijk zijn, vereisen een capture in je eigen ingelogde browser."
    },
    {
      "question": "Kan ik gratis een website miniatuur vastleggen van elke openbare site?",
      "answer": "Ja voor openbare URL’s: gebruik browser volledige pagina tools op een tab die je kunt openen, of plak de URL in LinkToPrompt voor een optionele volledige pagina capture die werkt als een grote chat miniatuur (geen kleine OG uitsnede), plus een AI-klaar tekstprompt."
    },
    {
      "question": "Kan LinkToPrompt pagina’s achter een login screenshotten?",
      "answer": "Nee. Het werkt alleen met openbaar bereikbare URL’s. Voor ingelogde pagina’s maak je de screenshot in je eigen browser terwijl je bent ingelogd."
    },
    {
      "question": "Is de screenshot verplicht voor de AI prompt?",
      "answer": "Nee. LinkToPrompt genereert altijd de tekstprompt uit openbare HTML via OpenAI. De screenshot is optioneel; als deze mislukt of je zet hem uit, werkt de prompt nog steeds."
    },
    {
      "question": "Stuurt LinkToPrompt de screenshot naar OpenAI?",
      "answer": "Nee. OpenAI verwerkt de geëxtraheerde pagina-inhoud om de tekstprompt te schrijven. De screenshot wordt via een aparte server proxy gemaakt en wordt niet door LinkToPrompt naar OpenAI gestuurd."
    },
    {
      "question": "Heb ik een browser extensie nodig voor een website screenshot van URL?",
      "answer": "Niet met LinkToPrompt: plak de openbare URL in de homepage tool. Browser-native volledige pagina capture heeft ook geen extensie nodig—alleen DevTools of de ingebouwde screenshot tool van Firefox."
    }
  ]
};

export default translation;
