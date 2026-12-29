import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Web-App-Klon-Prompt: Kopiere jede UI mit KI",
  "description": "Web-App-Klon / Website-Klon-Prompt: Verwandle eine öffentliche URL in ein Wiederaufbau-Briefing plus optionalen Screenshot für Cursor, v0, Lovable oder Bolt. Kostenlos.",
  "readingTime": "12 Min.",
  "sections": [
    {
      "heading": "TL;DR: Was ist ein Web-App-Klon / Website-Klon-Prompt?",
      "paragraphs": [
        "**TL;DR —** Ein **Web-App-Klon** mit KI (oder ein **Website-Klon-Prompt**) beginnt damit, eine öffentliche URL in ein eingefrorenes Wiederaufbau-Briefing – plus einen optionalen **Vollseiten-Screenshot** – umzuwandeln und dieses dann in Cursor, GitHub Copilot, v0, Lovable oder Bolt einzufügen. Nutze [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool) im **Rebuild**-Modus. Ein vager „Mach es so wie diese App“ schlägt fehl, weil Modelle generische Karten erfinden; ein **URL-zu-Prompt** friert stattdessen Struktur, Hierarchie und Beschriftungen ein. Wenn die Erfassung fehlschlägt, funktioniert der **Text-Prompt trotzdem**.",
        "Bearbeite Stack, Nicht-Ziele und Beschriftungen, bevor du einfügst. Lade den optionalen Screenshot herunter und füge beides an, wenn der Builder Bilder akzeptiert. Markenübersicht: [Was ist LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Bevorzugst du statisches HTML & CSS? Siehe [URL zu HTML & CSS Prompt](/blog/url-to-html-css-prompt). Brauchst du nur Tokens? Siehe [Website-Farben & Design-Tokens mit KI kopieren](/blog/copy-website-design-system-ai). Abschnittsbezogene Ausnahmen: [UI-Abschnitt von jeder Website mit KI kopieren](/blog/copy-ui-section-from-website-ai). Landing-Conversion-Karte: [Landing-Page-Prompt von einer URL](/blog/landing-page-prompt-from-url)."
      ],
      "bullets": [
        "Füge eine öffentliche URL ein → Wiederaufbau-Prompt + optionaler Vollseiten-Screenshot",
        "Bearbeite Beschriftungen, Nicht-Ziele und Stack, bevor du in ein KI-Tool einfügst",
        "Zuerst Hierarchie abgleichen; Farben und Schatten danach verfeinern",
        "Drittanbieter-Branding vor jeder öffentlichen Bereitstellung ersetzen"
      ]
    },
    {
      "heading": "Wie bereitest du die Referenz vor dem Prompt vor?",
      "paragraphs": [
        "Wähle zuerst einen **einzelnen Bildschirm**: Dashboard-Startseite, Einstellungsbereich oder Onboarding-Schritt – nicht ein ganzes Produkt. LinkToPrompt liest öffentliches HTML und führt keine JS-lastigen Shells vollständig aus, wähle also eine URL, bei der kritische Texte und Struktur im initialen Dokument erscheinen.",
        "Bearbeite den Prompt nach der Generierung: entferne doppelte Navigationspunkte, korrigiere Produktnamen und markiere optionale Bereiche. Füge Viewport-Notizen und Stack hinzu („React + Tailwind“, „plain HTML/CSS“ oder dein Framework). Liste **Nicht-Ziele** explizit auf: keine Authentifizierung, keine Live-API, nutze Mock-Daten.",
        "Für visuelle Treue ohne vollständige Wiederaufbautiefe füge einen kurzen Token-Block aus [Website-Designsystem mit KI kopieren](/blog/copy-website-design-system-ai) ein."
      ],
      "bullets": [
        "Ein Bildschirm pro Prompt-Iteration",
        "Mock-Daten-Fixierungen im Prompt benannt",
        "Explizite Nicht-Ziele (Auth, Abrechnung, Admin)",
        "Bearbeiteter Markdown, nicht rohes Tool-Output"
      ]
    },
    {
      "heading": "Wie ändert sich der Website-Klon-Prompt je nach KI-Tool?",
      "paragraphs": [
        "**Cursor:** Definiere Dateigrenzen (`components/sidebar.tsx`, `app/(dashboard)/page.tsx`, `lib/mock-data.ts`). Füge den LinkToPrompt-Wiederaufbau-Block als `reference spec` ein. Hierarchie zuerst abgleichen, dann verfeinern. Vollständige Checkliste: [Website mit Cursor klonen](/blog/clone-website-with-cursor).",
        "**v0:** Beschränke dich auf Hero, Feature-Grid und ein Widget; setze Design-Tokens oben; füge den Screenshot an. Spezieller Pfad: [Website mit v0 klonen](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Füttere Produktsprache – User Stories, Felder und „Screen: Settings“-Bereiche aus dem HTML. Begrenze Datenbanken eng. Nebeneinander: [Website zu Lovable, Bolt oder v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini:** Gleiches eingefrorenes Markdown + Screenshot-Muster; siehe die toolspezifischen Anleitungen unter Verwandte Workflows."
      ]
    },
    {
      "heading": "Wie ordnest du HTML-Bereiche Komponenten zu?",
      "paragraphs": [
        "Lies den Wiederaufbau-Output als **Bereichsliste**: Header, Haupt-Landmarks, Aside, wiederholte Karten, Formularcluster. Benenne Komponenten nach Funktion (`PricingCard`), nicht nach DOM-Tiefe. Ordne jedem Button eine Absicht zu: absenden, navigieren, Modal öffnen.",
        "Gib Datenabhängigkeiten pro Bereich an: „Feature-Grid-Elemente sind `{ title, description, iconName }[]` aus Mock-Daten.“ Gib an, welche Strings für QA exakt mit der Referenz übereinstimmen müssen."
      ],
      "bullets": [
        "Eine Komponente pro visueller Abschnitt in der Referenz",
        "Props-Interface im ersten Prompt für datengetriebene Abschnitte",
        "Verhaltensnotizen für Elemente, die im statischen HTML nicht sichtbar sind",
        "String-Treue-Liste für QA-kritische Beschriftungen"
      ]
    },
    {
      "heading": "Was solltest du prüfen, bevor du den Klon als fertig erklärst?",
      "paragraphs": [
        "Vergleiche die **Informationsarchitektur**: gleiche Anzahl primärer Navigationselemente, Abschnittsreihenfolge und Überschriftenebenen. Achte auf erfundene **Business-Logik** – Preistufen, gefälschte Metriken, Compliance-Badges – und lösche sie, außer du hast absichtlich fiktive Hinweise hinzugefügt.",
        "Schärfe Abbruchbedingungen mit [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Kostenlose Erfassungen: [Kostenloser Website-Thumbnail & Homepage-Screenshot](/blog/full-page-website-screenshot-free). App Router Übergabe: [HTML zu Next.js Konvertierungs-Prompt](/blog/url-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Welche verwandten Workflows passen zu einem Web-App-Klon?",
      "paragraphs": [
        "Statischer Pfad: [URL zu HTML & CSS Prompt](/blog/url-to-html-css-prompt). Tokens: [Website-Designsystem kopieren](/blog/copy-website-design-system-ai). Vorlage: [Web-App-Klon-Prompt-Vorlage](/blog/web-app-clone-prompt-template). Zuerst rückentwickeln: [Website mit KI rückentwickeln](/blog/reverse-engineer-website-with-ai).",
        "Tool-Pfade: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf oder Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini), [Lovable zu Next.js](/blog/lovable-to-nextjs-prompt). Mehr im [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Was bedeutet hier „Web-App-Klon“ oder „Website-Klon-Prompt“?",
      "answer": "Es bedeutet, eine öffentliche URL in einen Wiederaufbau-Prompt plus optionalen Vollseiten-Screenshot zu verwandeln und dieses eingefrorene Briefing dann in Cursor, Copilot, v0, Lovable oder Bolt einzufügen – nicht, das Modell unbegleitet die Live-Seite durchsuchen zu lassen."
    },
    {
      "question": "Wie kopiere ich jede UI mit KI und einem Vollseiten-Screenshot?",
      "answer": "Füge die öffentliche URL in LinkToPrompt im Rebuild-Modus ein, lade den optionalen Vollseiten-Screenshot herunter, wenn er erscheint, bearbeite Stack und Nicht-Ziele im Markdown und füge dann beides in dein KI-Coding-Tool ein. Wenn die Erfassung fehlschlägt, fahre mit dem Text-Prompt fort."
    },
    {
      "question": "Kann ich jede UI einer öffentlichen Web-App mit KI kopieren?",
      "answer": "Du kannst einen strukturierten Wiederaufbau-Prompt aus einer öffentlichen URL generieren und ihn als Spezifikationshilfe verwenden. LinkToPrompt liest nur öffentliches HTML; markante Marken, Logos und geschützte Assets erfordern weiterhin eigene Ersetzungen, sofern du keine Rechte hast."
    },
    {
      "question": "Ist es legal, die UI einer anderen Seite zu klonen?",
      "answer": "Öffentliches HTML hilft dir, Layouts für Lernen und Prototyping zu beschreiben. Urheberrecht, Markenrecht und Trade Dress gelten weiterhin für markante Designs. Nutze Klone privat zum Üben oder mit Original-Branding, sofern du keine Erlaubnis hast."
    },
    {
      "question": "Warum extrahiert meine JS-lastige App schlecht?",
      "answer": "LinkToPrompt führt nicht die vollständige Browser-JavaScript-Umgebung aus. Verwende eine statische Marketing-URL, Dokumentationsseite oder füge manuell Texte für fehlende Bereiche hinzu."
    },
    {
      "question": "Sollte ich für einen Web-App-Klon Rebuild oder Design-Modus verwenden?",
      "answer": "Rebuild für Komponentenstruktur und Bildschirmbereiche; Design für Tokens und visuelle Hierarchie. Viele Teams nutzen beide und verschmelzen die Abschnitte zu einem Master-Prompt."
    },
    {
      "question": "Kann ich statt React auch zu einfachem HTML und CSS klonen?",
      "answer": "Ja. Verwende denselben LinkToPrompt-Export mit einem statischen HTML- & CSS-Stack-Header. Siehe die URL zu HTML & CSS Prompt-Anleitung für Copy-Paste-Vorlagen."
    },
    {
      "question": "Gibt LinkToPrompt sowohl einen Prompt als auch einen Screenshot aus?",
      "answer": "Ja. Jeder Lauf erzeugt einen KI-bereiten Text-Prompt aus öffentlichem HTML. Ein Vollseiten-Screenshot ist optional und wird neben dem Prompt angezeigt, wenn die Erfassung gelingt. Wenn der Screenshot fehlschlägt, funktioniert der Text-Prompt trotzdem."
    }
  ]
};

export default translation;
