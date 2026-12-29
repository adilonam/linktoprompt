import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Was ist LinkToPrompt? Kostenloses Link-zu-Prompt-Tool",
  description:
    "LinkToPrompt (Link to Prompt)—oft gesucht als „link my prompt“ oder LinkMyPrompt—verwandelt jede öffentliche URL in einen KI-Prompt plus optionalen Vollseiten-Screenshot. Kostenlos.",
  readingTime: "9 Min.",
  sections: [
    {
      heading:
        "TL;DR: LinkToPrompt ist ein kostenloser Link-zu-Prompt-Generator (URL → KI-Prompt + Screenshot)",
      paragraphs: [
        "**TL;DR —** **LinkToPrompt** (ausgesprochen **link to prompt**) ist ein kostenloses Web-Tool unter [linktoprompt.com](https://www.linktoprompt.com/en): Füge eine beliebige **öffentliche http(s)-URL** ein, wähle Modus und Ziel-Tool, und erhalte einen **KI-fertigen Text-Prompt** plus einen **optionalen Vollseiten-Screenshot**. Kein Login. Schlägt die Aufnahme fehl, funktioniert der **Text-Prompt trotzdem**. Manche tippen in der Suche **„link my prompt“** oder **LinkMyPrompt**—dieses Produkt heißt **LinkToPrompt / link to prompt**, nicht eine separate „link my prompt“-App.",
        "Öffne das Tool bei [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool). Produkt-Tour: [So funktioniert’s](/how-it-works). Erste Workflow-Anleitung: [Website in einen KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Was ist LinkToPrompt, in einfachen Worten?",
      paragraphs: [
        "LinkToPrompt verwandelt einen **öffentlichen Website-Link** in zwei Ergebnisse, die du in ChatGPT, Claude, Cursor, Gemini, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt oder ein ähnliches Tool mitnehmen kannst:",
        "1) einen strukturierten **Text-Prompt** aus öffentlich verfügbarem HTML (oft inklusive Design-System-Signale wie Farben, Typografie und Layout-Hinweisen, wenn sie auf der Seite vorkommen), und 2) einen **optionalen Vollseiten-Screenshot**, der neben dem Prompt zur Ansicht und zum Download angezeigt wird, wenn die Aufnahme gelingt.",
        "Der Screenshot ist optional. Die Erstellung des Text-Prompts hängt nicht vom Screenshot-Erfolg ab. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet; OpenAI verarbeitet extrahierte HTML-Inhalte, um den Text-Prompt zu formen.",
      ],
      bullets: [
        "Kostenlos nutzbar; kein Konto erforderlich",
        "Modi: Diese Web-App neu aufbauen | Design kopieren | Seite als Kontext | Benutzerdefiniert",
        "Ziel-Tools u. a. ChatGPT, Claude, Cursor, v0, Lovable, Bolt und generisch",
        "Die Ausgabesprache kann den UI-Locales der Website entsprechen (12 Sprachen)",
      ],
    },
    {
      heading: "Sind „link my prompt“ oder LinkMyPrompt dasselbe Produkt?",
      paragraphs: [
        "Suchanfragen wie **„link my prompt“** und **LinkMyPrompt** landen oft nahe bei LinkToPrompt, weil die Marke beim Sprechen oder Tippen ähnlich klingt. Der Produktname ist **LinkToPrompt** (Domain: linktoprompt.com)—wörtlich **Link → Prompt**: Du fügst einen Link ein, du erhältst einen Prompt.",
        "Es gibt keine separate LinkToPrompt-Funktion namens „link my prompt“. Wenn du dieses Tool meintest, nutze [https://www.linktoprompt.com](https://www.linktoprompt.com/en). Wenn du etwas anderes mit ähnlichem Namen suchtest, prüfe die Domain in der Adressleiste, bevor du URLs oder API-Schlüssel irgendwo einfügst.",
      ],
    },
    {
      heading: "Wie funktioniert LinkToPrompt wirklich?",
      paragraphs: [
        "Du fügst eine öffentliche URL ein. Die App lädt die Seite (mit SSRF-Schutz, der private, Loopback-, Link-Local- und Metadaten-Adressen blockiert), extrahiert nützliche HTML-Signale mit einem Parser und bittet OpenAI, einen ausgearbeiteten Prompt für deinen gewählten Modus und dein Tool zu erzeugen. Parallel kann ein Screenshot-Proxy über die serverseitige Screenshot-API ein Vollseitenbild für Anzeige und Download erfassen.",
        "Ehrliche Grenzen: LinkToPrompt liest nur **öffentliches HTML**. Es **führt** JavaScript-lastige Seiten **nicht** vollständig aus wie eine komplette Browser-Sitzung. Es **speichert** URLs, generierte Prompts oder Screenshots **nicht** serverseitig. Generierung und Screenshots sind pro IP ratenbegrenzt (etwa 10 Anfragen pro 10 Minuten).",
        "Produktablauf Schritt für Schritt: [So funktioniert’s](/how-it-works). FAQ-Übersicht: [FAQ](/faq).",
      ],
    },
    {
      heading: "Wann solltest du LinkToPrompt nutzen?",
      paragraphs: [
        "**Neu aufbauen** eines Referenz-Screens in Cursor, Claude Code, Copilot, v0, Lovable oder Bolt—starte mit [Web-App-UI mit KI klonen](/blog/clone-web-app-ui-with-ai) oder einer tool-spezifischen Anleitung wie [Cursor](/blog/clone-website-with-cursor).",
        "**Analysieren** einer Seite in ChatGPT oder Claude mit fundiertem Markdown—siehe [Website zu ChatGPT/Claude-Prompt](/blog/website-to-prompt-chatgpt-claude).",
        "**Migrieren** einer Lovable/Bolt/v0-Vorschau in den Next.js App Router—siehe [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt).",
        "**Erfassen** eines kostenlosen Vollseiten-Screenshots neben einem Prompt—siehe [Kostenloser Vollseiten-Website-Screenshot](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Was LinkToPrompt nicht ist",
      paragraphs: [
        "Es ist kein pixelgenauer automatischer Website-Kloner, der Produktionscode für dich ausliefert. Es ist kein Crawler für reine Login-Dashboards oder private Netzwerke. Es gewährt keine Rechte zur Wiederverwendung von Marken, Logos oder markanten Brand-Assets anderer Unternehmen.",
        "Behandle den Export als ein **eingefrorenes Briefing**, das du bearbeitest—Produktnamen korrigieren, Rauschen kürzen, Stack und Nicht-Ziele ergänzen—und füge es dann in das KI-Tool ein, das du ohnehin nutzt. Spezifikations-Disziplin: [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Verwandte Anleitungen",
      paragraphs: [
        "Starte bei [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool). Kern-Workflow: [Website in einen KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt). Chat-Pfad: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). UI-Klon: [Beliebige UI kopieren](/blog/clone-web-app-ui-with-ai). Next.js App Router: [URL zu Next.js-Prompt](/blog/url-to-nextjs-prompt). Mehr im [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Was ist LinkToPrompt?",
      answer:
        "LinkToPrompt ist ein kostenloses Web-Tool, das jede öffentliche Website-URL in einen KI-fertigen Text-Prompt (oft mit strukturierten Design-System-Details) plus einen optionalen Vollseiten-Screenshot verwandelt. Kein Login nötig; URLs, Prompts oder Screenshots werden nicht serverseitig gespeichert.",
    },
    {
      question: "Ist LinkToPrompt dasselbe wie „link my prompt“ oder LinkMyPrompt?",
      answer:
        "LinkToPrompt (link to prompt) ist das Produkt unter linktoprompt.com. Suchen nach „link my prompt“ oder LinkMyPrompt bezeichnen dieses Tool oft wegen ähnlich klingender Schreibweise. Prüfe, dass du auf www.linktoprompt.com bist, bevor du das Tool nutzt.",
    },
    {
      question: "Liefert LinkToPrompt sowohl einen Prompt als auch einen Screenshot?",
      answer:
        "Ja. Jeder Lauf erzeugt einen KI-fertigen Text-Prompt aus öffentlichem HTML. Ein Vollseiten-Screenshot ist optional und wird neben dem Prompt angezeigt, wenn die Aufnahme gelingt. Schlägt der Screenshot fehl, funktioniert der Text-Prompt weiter.",
    },
    {
      question: "Ist LinkToPrompt kostenlos?",
      answer:
        "Ja. Du kannst Prompts erzeugen, ohne ein Konto anzulegen. Für Generierung und Screenshots gilt eine Rattenbegrenzung pro IP.",
    },
    {
      question: "Speichert es meine URLs oder Prompts?",
      answer:
        "LinkToPrompt ist so konzipiert, dass eingereichte URLs, generierte Prompts und Screenshots nicht serverseitig gespeichert werden. OpenAI verarbeitet extrahiertes HTML für den Text-Prompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet.",
    },
    {
      question: "Funktioniert es bei JavaScript-lastigen Apps?",
      answer:
        "Es liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, daher liefern SPAs oft wenig Extrakt. Bevorzuge eine statischere öffentliche URL oder ergänze fehlende Bereiche manuell vor dem Prompt.",
    },
    {
      question: "Wo fange ich an?",
      answer:
        "Öffne https://www.linktoprompt.com, füge eine öffentliche URL in das Tool auf der Startseite ein, wähle Modus und Ziel-Tool, generiere, kopiere dann das Markdown (und lade den Screenshot herunter, wenn verfügbar).",
    },
  ],
};

export default translation;