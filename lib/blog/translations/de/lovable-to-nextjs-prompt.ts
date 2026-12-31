import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Lovable.dev-zu-Next.js-Konvertierungs-Prompt",
  "description": "Lovable.dev-zu-Next.js-Conversion-Prompt von einer öffentlichen Preview-URL: KI-fertiges Markdown + optionaler Vollseiten-Screenshot, dann App-Router-Gerüst in Cursor.",
  "readingTime": "12 Min.",
  "sections": [
    {
      "heading": "Kurzantwort: Lovable.dev-zu-Next.js-Konvertierungs-Prompt aus einer öffentlichen URL",
      "paragraphs": [
        "**Kurzantwort:** Ein **Lovable.dev-zu-Next.js-Konvertierungs-Prompt** (gleiche Idee für einen **Lovable-zu-Next.js-Konvertierungs-Prompt** oder Bolt/v0) beginnt damit, die **bereitgestellte öffentliche Vorschau-URL** in [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) einzufügen. Du erhältst KI-fertiges Markdown, das die sichtbare Seite beschreibt, plus einen **optionalen Ganzseiten-Screenshot**. Füge das Briefing in Cursor, Claude Code oder einen anderen Agenten ein und bitte um ein **Next.js App Router**- + Tailwind-Gerüst.",
        "Das ist kein Exporter von Lovable-/Bolt-/v0-Quellcode. LinkToPrompt liest **öffentliches HTML**, baut ein strukturiertes Briefing und überlässt die Codegenerierung deinem Agenten. Ist der Screenshot nicht verfügbar, **funktioniert der Text-Prompt weiterhin**. Bolt-Geschwister: [Bolt.new zu Next.js](/blog/bolt-to-nextjs-prompt).",
        "In die andere Richtung—eine Wettbewerber- oder Marketing-URL in Lovable/Bolt/v0 einspeisen—findest du unter [Website zu Lovable-, Bolt- oder v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt). Für Cursor-Dateigewohnheiten: [Cursor-Klon-Prompt](/blog/clone-website-with-cursor). Lieber Gemini-Chat oder AI Studio statt IDE-Agent? Siehe [Website mit Gemini klonen](/blog/clone-website-with-gemini). Spezifikationsdisziplin nach dem Export: [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Zuerst die eigene Live-Site modernisieren? Siehe [Website mit KI neu gestalten](/blog/redesign-website-with-ai-prompt). Wiederverwendbares Skelett: [Web-App-Klon-Prompt: Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Wann dieser Workflow hilft",
      "paragraphs": [
        "Teams prototypen oft in Lovable, Bolt oder v0 und wollen dann ein **eigenes Repo**: App-Router-Routen, geteilte Komponenten, CI und Deploy-Kontrolle auf Vercel oder anderswo. Export-Buttons und „Code herunterladen“ variieren je Builder und Plan; ein eingefrorener **seitenförmiger Prompt** hilft auch, wenn du schon generierte Dateien hast.",
        "Nutze diesen Weg, wenn dir **Übereinstimmung mit der Live-Vorschau** wichtig ist—Abschnittsreihenfolge, Labels, CTAs und Layout-Hinweise—in einer frischen oder bestehenden Next.js-Codebasis. Überspringe ihn, wenn du nur eine Einmal-Demo im Builder brauchst."
      ],
      "bullets": [
        "Du hast eine öffentliche Lovable-/Bolt-/v0-Vorschau-URL",
        "Du willst Next.js App Router + Tailwind als Ziel-Stack",
        "Du bearbeitest den Prompt, bevor ein Agent Dateien schreibt",
        "Du akzeptierst, dass Backends, Auth und versteckte JS-Logik außerhalb liegen"
      ]
    },
    {
      "heading": "Schritt für Schritt: von der deployten URL zum Next.js-Gerüst",
      "paragraphs": [
        "**1. Vorschau veröffentlichen oder öffnen.** Nutze eine öffentliche http(s)-URL, auf der wichtiger Text ohne Login erscheint. Private Workspaces und localhost liegen außerhalb des LinkToPrompt-Scopes.",
        "**2. Prompt generieren.** Öffne [/#tool](/#tool), URL einfügen, **Diese Web-App neu aufbauen** wählen, Ziel-Tool **Cursor** (oder **generic**), optionalen Screenshot aktiviert lassen, wenn du ein Bild anhängen willst. Generieren, dann Markdown auf fehlenden Hero-Text, falsche Nav-Labels oder laute Footers prüfen.",
        "**3. Für Next.js bearbeiten.** Kurzen Stack-Block voranstellen: „Next.js App Router, TypeScript, Tailwind CSS. Erstelle `app/page.tsx` und fokussierte Komponenten unter `components/`. Nur Mock-Daten; kein Auth; keine Live-APIs.“ Funktionale Komponentennamen (`Hero`, `PricingCard`) und explizite Nicht-Ziele.",
        "**4. Gerüst im Agenten.** In Cursor oder Claude Code leeres Next.js-App-Router-Repo anlegen oder öffnen. Bereinigten Prompt einfügen (Screenshot anhängen, wenn das Tool Bilder nimmt). Zuerst Plan: Routen, Komponenten, Mock-Fixtures—dann Umsetzung.",
        "**5. Mit Diffs iterieren.** Nav-Labels und CTA-Verben mit dem Prompt vergleichen. Mit Checklisten-Abweichungen antworten („Feature-Grid sind drei Karten, nicht vier“) statt „mach es ähnlicher“. Zuerst Struktur; visuelles Polish danach am Screenshot."
      ],
      "bullets": [
        "Ein Screen oder Landing pro erstem Durchlauf",
        "Bearbeitetes Markdown im Repo (z. B. `reference/lovable-preview.md`)",
        "Screenshot optional; Text-Prompt ist Pflicht",
        "Akzeptanzkriterien vor Polish-Pässen"
      ]
    },
    {
      "heading": "Beispiel-Prompt-Struktur (nach LinkToPrompt)",
      "paragraphs": [
        "Nach Generieren und Kürzen der Export-Ziel ein Briefing, das dein Agent als eine Datei @-erwähnen kann. Praktische Form:"
      ],
      "bullets": [
        "Ziel: Diese öffentliche Vorschau als Next.js App Router + Tailwind neu aufbauen; nur Mock-Daten",
        "Stack: TypeScript, app/-Verzeichnis, Standard Server Components, Client nur wo nötig",
        "Nicht-Ziele: Auth, Payments, echte APIs, CMS, pixelgenaue Animation",
        "Referenz: LinkToPrompt-Rebuild-Abschnitte einfügen (Nav, Hero, Bänder, CTAs, Footer)",
        "Tokens: Primär-/Sekundärfarben und Schriftfamilien falls vorhanden; sonst Unbekanntes notieren",
        "Akzeptanz: Abschnittsreihenfolge stimmt; H1 und primäre CTA-Strings stimmen; keine erfundenen Statistiken"
      ]
    },
    {
      "heading": "Komponenten und Tailwind vernünftig halten",
      "paragraphs": [
        "Agenten bitten, **Regionen auf Komponenten zu mappen**, bevor eine riesige `page.tsx` entsteht. Header, Hero, Feature-Grid, Pricing, FAQ und Footer verdienen jeweils eine Datei. Geteilte Buttons und Karten gehören in `components/ui` oder ähnlich.",
        "**Utility-Tailwind** bevorzugen, das Abstandshinweise aus Prompt und Screenshot spiegelt, statt ein zweites Designsystem zu erfinden. Für sorgfältiger extrahierte Tokens Design-Modus auf derselben URL und nur den Farb-/Typ-Block einfügen—siehe [Designsystem einer Website mit KI kopieren](/blog/copy-website-design-system-ai).",
        "Bei generischen Kartenlayouts im Builder Props aus Referenzstrings benennen (`title`, `description`, `ctaLabel`), damit Tailwind-Klassen an echten Inhalten hängen, nicht an Platzhalter-Latein."
      ]
    },
    {
      "heading": "Ehrliche Grenzen",
      "paragraphs": [
        "LinkToPrompt beschreibt die **sichtbare öffentliche Seite**. Es **exportiert nicht** Lovable-/Bolt-/v0-Projektquellcode, Server Actions, Datenbankschemata oder proprietäre Builder-Konfiguration. Es **führt** JS-lastige Shells **nicht vollständig aus**; SPAs können dünn extrahiert werden—Marketing- oder Docs-URL bevorzugen oder fehlende Regionen manuell ergänzen.",
        "Der optionale Ganzseiten-Screenshot dient nur der visuellen Verankerung. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet; OpenAI verarbeitet extrahiertes HTML für den Text-Prompt. LinkToPrompt speichert URLs, Prompts oder Screenshots nicht serverseitig.",
        "Urheberrecht, Marken und Trade Dress gelten weiter. Mit eigener Produktidentität neu aufbauen, sofern du keine Rechte an Referenz-UI und -Text hast."
      ]
    },
    {
      "heading": "Verwandte Workflows",
      "paragraphs": [
        "Konversion starten über [das Homepage-Tool](/#tool). Builder-first Paste-Schritte: [Lovable-, Bolt- & v0-Prompt von jeder Website](/blog/website-to-lovable-bolt-v0-prompt). Multi-Tool-UI-Klonen: [Web-App-Klon-Prompt: beliebige UI mit KI kopieren](/blog/clone-web-app-ui-with-ai).",
        "Agenten-Pfade: [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Spez-Disziplin: [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Struktur-Analyse: [Website mit KI reverse-engineeren](/blog/reverse-engineer-website-with-ai). [Blog](/blog) durchstöbern."
      ]
    }
  ],
  "faq": [
    {
      "question": "Was ist ein Lovable.dev-zu-Next.js-Konvertierungs-Prompt?",
      "answer": "Ein KI-fertiges Markdown-Briefing einer öffentlichen Lovable- (oder Bolt/v0-)Vorschauseite—erzeugt durch Einfügen der Live-URL in LinkToPrompt—plus optionaler Ganzseiten-Screenshot. Du fügst das Briefing in Cursor oder einen anderen Agenten ein und bittest um Next.js App Router + Tailwind. Kein Download des privaten Builder-Quellcodes."
    },
    {
      "question": "Wie bekomme ich einen Lovable-zu-Next.js-Konvertierungs-Prompt?",
      "answer": "Öffentliche Vorschau-URL veröffentlichen oder öffnen, in LinkToPrompt mit Rebuild-Modus einfügen, Markdown kopieren oder herunterladen, Zeile Next.js App Router + TypeScript + Tailwind voranstellen, in Cursor (oder Claude Code) einfügen und vor Dateien einen Plan verlangen."
    },
    {
      "question": "Kann LinkToPrompt meinen Lovable- oder Bolt-Quellcode exportieren?",
      "answer": "Nein. Es holt öffentliches HTML und erzeugt einen KI-fertigen Text-Prompt (plus optionalen Ganzseiten-Screenshot). Dein Coding-Agent nutzt das Briefing für Next.js—er erhält nicht die privaten Projektdateien des Builders."
    },
    {
      "question": "Muss der Screenshot klappen, um nach Next.js zu konvertieren?",
      "answer": "Nein. Der Text-Prompt wird allein erzeugt. Ganzseiten-Screenshot anhängen, wenn verfügbar, für Abstand und visuelles Gewicht; schlägt die Aufnahme fehl, mit Markdown weitermachen und visuelle Lücken selbst notieren."
    },
    {
      "question": "Welchen LinkToPrompt-Modus soll ich nutzen?",
      "answer": "Rebuild für Abschnittsstruktur, CTAs und Komponentenregionen für Next.js. Design, wenn du vor allem Farben, Typografie und Abstand brauchst. Viele Konversionen starten mit Rebuild und fügen dann einen kurzen Design-Auszug für Tokens ein."
    },
    {
      "question": "Rekonstruiert das Auth, Datenbanken oder API-Routen aus Lovable?",
      "answer": "Nein. Der Prompt beschreibt, was auf der öffentlichen Seite sichtbar ist. Nicht-Ziele auflisten (kein Auth, nur Mock-Daten), damit der Agent kein halbes Backend erfindet. Echte Daten in einem späteren Durchlauf anbinden."
    },
    {
      "question": "Funktioniert das auch für Bolt.new- und v0-Vorschauen?",
      "answer": "Ja. Jede öffentliche Vorschau-URL lässt sich gleich einfügen. Next.js App Router als Ziel-Stack im bearbeiteten Prompt setzen, unabhängig vom Builder der Vorschau."
    }
  ]
};

export default translation;
