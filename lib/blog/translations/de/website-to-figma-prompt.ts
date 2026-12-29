import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website-URL zu Figma-Prompt: UI-Spec + Screenshot (kostenlos)",
  "description": "Verwandle jede öffentliche Website-URL in einen strukturierten Figma-Make- und UI-Design-Prompt plus Vollseiten-Screenshot—kostenlos, ohne Login, paste-ready für Figma.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "TL;DR: öffentliche URL → Figma-fertiger UI-Prompt + Vollseiten-Screenshot",
      "paragraphs": [
        "**LinkToPrompt** ist ein kostenloses Web-Tool, das jede öffentliche Website-URL in einen strukturierten Design-System-Prompt plus optionalen Vollseiten-Screenshot verwandelt—bereit zum Einfügen in Figma Make, Figma AI oder einen UI-Wireframe-Workflow. URL unter [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) einfügen, **Design kopieren** und/oder **Diese Web-App neu aufbauen** wählen, generieren, dann Markdown einfügen und Screenshot in Figma anhängen. Kein Login nötig; wenn der Screenshot nicht verfügbar ist, **funktioniert der Text-Prompt weiter**.",
        "Tokens ohne Figma-Übergabe? Siehe [Design-System einer Website mit KI kopieren](/blog/copy-website-design-system-ai). Nur ein Abschnitt? Siehe [UI-Abschnitt von jeder Website mit KI kopieren](/blog/copy-ui-section-from-website-ai). Vollständige App-Rebuilds: [Web-App-Klon: beliebige UI mit KI kopieren](/blog/clone-web-app-ui-with-ai). Grundlagen visueller Paarung: [Screenshot zu Prompt für Website-Rebuilds](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Wie verwandelst du eine Website-URL in einen Figma-Prompt?",
      "paragraphs": [
        "Die meisten Figma-AI-/Make-Sessions scheitern, wenn du nur eine nackte URL oder einen beschnittenen Screenshot einfügst. Das Modell erfindet Layout, erfindet Labels und driftet von der Referenz-Hierarchie ab. Ein LinkToPrompt-Export friert ein, **was das öffentliche HTML tatsächlich zeigt**—Nav-Labels, Überschriftenreihenfolge, CTA-Verben und Design-System-Hinweise—damit Figma ein typisiertes Briefing statt einer Vermutung hat.",
        "Öffne [LinkToPrompt](https://www.linktoprompt.com/en). Füge eine **öffentliche http(s)-URL** ein, wo die Struktur im initialen HTML erscheint (Marketingseiten und Docs funktionieren meist besser als schwere clientseitig gerenderte Shells). Bevorzuge **Design kopieren**, wenn du Überblick, Hell/Dunkel-Farbtokens, Typografie, Layout und Komponenten willst; ergänze **Diese Web-App neu aufbauen**, wenn du zusätzlich Abschnittsreihenfolge und CTAs für einen Wireframe oder High-Fidelity-Frame brauchst.",
        "Generieren, Markdown überfliegen, Produktnamen korrigieren und optionalen Vollseiten-Screenshot herunterladen. Beides in Figma Make / Figma AI mit einer Zielzeile einfügen („Wireframe dieser Marketing-Screen; Label-Strings behalten; keine erfundenen Statistiken“). End-to-End-Produktfluss: [So funktioniert es](/how-it-works)."
      ],
      "bullets": [
        "Eine öffentliche URL / ein Screen pro erstem Figma-Durchlauf",
        "Design-Modus für Tokens; Rebuild für Regionen und CTAs",
        "Markdown bearbeiten, bevor du in Figma einfügst",
        "Vollseiten-Screenshot anhängen, wenn Figma Bilder akzeptiert"
      ]
    },
    {
      "heading": "Welche Design-System-Details extrahiert LinkToPrompt?",
      "paragraphs": [
        "Im Modus **Design kopieren** bittet LinkToPrompt OpenAI, einen paste-fertigen Prompt auf Basis extrahierten öffentlichen HTML und Stil-Signalen zu formen. Der strukturierte Design-System-Block enthält häufig:"
      ],
      "bullets": [
        "Überblick — Markenpersönlichkeit, Zielgruppe und Design-Stil-Hinweise",
        "Farben — Hell- und Dunkel-Token-Rollen (primary, surfaces, on-surface, outline und verwandte)",
        "Typografie — display/headline/body/label-Rollen mit Familie, Größe, Gewicht und line-height-Notizen",
        "Layout & Abstände — Container-Gefühl, Gutters, Abschnittsrhythmus",
        "Elevation, Formen, Motion und Voice — Schatten, Radii, Mikrointeraktions-Sprache, Aktions-Label-Muster",
        "Komponenten — Nav, Hero, Buttons, Inputs, Cards, Formulare, Footer und Ähnliches mit konkreten Stil-Notizen"
      ]
    },
    {
      "heading": "Warum einen Vollseiten-Screenshot mit einem Text-Prompt in Figma paaren?",
      "paragraphs": [
        "Text fixiert **Labels, Hierarchie und Token-Rollen**. Ein Vollseiten-Screenshot fixiert **visuelles Gewicht**—luftig vs. dicht, feste vs. fluide Breite, Hero-Crop, Karten-Dichte. Figma-Make-/AI-Tools, die Bilder akzeptieren, nutzen beides besser als jeweils allein.",
        "LinkToPrompt erfasst den optionalen Screenshot über einen Server-Proxy zur Anzeige und zum Download. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet. Die Prompt-Generierung hängt nicht vom Erfolg der Aufnahme ab—wenn das Bild scheitert, mit dem Text-Briefing weitermachen und visuelle Unbekannte selbst notieren.",
        "Tiefere Paarungs-Notizen: [Screenshot zu Prompt für Website-Rebuilds](/blog/screenshot-to-prompt-website-rebuild). Kostenloser Capture-Kontext: [Vollseiten-Website-Screenshot](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Manuelle Inspektion vs. nur Screenshot vs. LinkToPrompt",
      "paragraphs": [
        "Nutze diesen Workflow-Vergleich, wenn du Figma Make, Figma AI oder einen Wireframe-Agenten briefst. Die Merkmale unten sind überprüfbare Prozessunterschiede—keine Leistungsbehauptungen."
      ],
      "table": {
        "headers": [
          "Merkmal",
          "Manuelle Inspektion",
          "Nur Screenshot",
          "LinkToPrompt (URL-Prompt + Vollseiten-Screenshot)"
        ],
        "rows": [
          [
            "Quelle von Labels & Hierarchie",
            "Handgetippte Notizen aus DevTools / Schätzung",
            "Modell muss OCR oder Raten aus Pixeln",
            "Strukturiertes Markdown aus öffentlichem HTML"
          ],
          [
            "Design-System-Tokens",
            "Manuelles Farb-/Font-Sampling",
            "Aus komprimierten Pixeln abgeleitet",
            "Strukturierter Überblick, Hell/Dunkel-Farben, Typo, Layout, Komponenten"
          ],
          [
            "Visuelle Verankerung",
            "Optionale persönliche Screenshots",
            "Nur Bild",
            "Optionaler Vollseiten-Screenshot neben dem Text-Prompt"
          ],
          [
            "Konten / Speicherung",
            "Welche Tools du nutzt",
            "Welche Tools du nutzt",
            "Kostenlos, kein Login; URLs/Prompts/Screenshots nicht serverseitig gespeichert"
          ],
          [
            "Wenn Capture scheitert",
            "N/A",
            "Kein Briefing übrig",
            "Text-Prompt funktioniert allein weiter"
          ]
        ]
      }
    },
    {
      "heading": "Schritt-für-Schritt-Workflow: URL zu Figma Make / KI-Design-Tool",
      "paragraphs": [
        "**1. Einen öffentlichen Screen wählen.** Bevorzuge Landing-, Pricing- oder Docs-URL, wo Überschriften und CTAs ohne Login erscheinen.",
        "**2. In LinkToPrompt generieren.** Öffne [/#tool](/#tool) oder [die App-Startseite](https://www.linktoprompt.com/en). Modus: **Design kopieren** (Tokens) und/oder **Diese Web-App neu aufbauen** (Regionen). Ziel: **generic**, **ChatGPT** oder **Claude**—dann Stack-Zeile für Figma anpassen. Optionalen Screenshot aktiviert lassen.",
        "**3. In Figma-Briefing bearbeiten.** Voranstellen: „Figma Make / Figma AI: Wireframe erstellen, dann High-Fidelity-Frame. Label-Strings aus dem Prompt übernehmen. Design-System-Block für Farben, Typo und Abstände nutzen. Keine erfundenen Testimonials, Metriken oder Awards.“ Screenshot herunterladen, wenn er erscheint.",
        "**4. In Figma einfügen.** Bild anhängen, wenn die Session Bilder akzeptiert. Outline → Wireframe → gestylten Frame anfordern. Mit Checklisten iterieren („H1 stimmt“, „primäres CTA-Verb unverändert“, „Token-Rollen aus dem Design-Block“) statt „mach es hübscher“.",
        "**5. Fremd-Branding ersetzen** vor Kundenübergabe oder öffentlichem Teilen. Referenz für Struktur und Hierarchie für dein eigenes Produkt nutzen, außer du hast Erlaubnis, markante Assets wiederzuverwenden."
      ]
    },
    {
      "heading": "Was sind die Grenzen der HTML-basierten URL-Extraktion?",
      "paragraphs": [
        "LinkToPrompt liest **nur öffentliches HTML** und führt JavaScript-lastige Seiten nicht vollständig aus. SPAs, Paywall-Apps und Login-only-Dashboards können dünn extrahieren—bevorzuge eine statische Marketing-URL oder ergänze fehlende Regionen manuell vor dem Figma-Prompt.",
        "OpenAI verarbeitet extrahierten HTML-Inhalt zur Generierung des Text-Prompts. Optionale Screenshots dienen nur Anzeige/Download und werden von LinkToPrompt nicht an OpenAI gesendet. Das Produkt speichert URLs, Prompts oder Screenshots nicht serverseitig. Generierung ist pro IP rate-limitiert.",
        "Für Code-Rebuilds statt Figma-Frames weiter mit [Web-App-UI mit KI klonen](/blog/clone-web-app-ui-with-ai) oder [Website in KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt). Abschnitts-Ausschnitte: [UI-Abschnitt kopieren](/blog/copy-ui-section-from-website-ai). Nur Tokens: [Website-Design-System kopieren](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Verwandte Workflows",
      "paragraphs": [
        "Start unter [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool). Design-Tokens: [Website-Farben & Design-Tokens kopieren](/blog/copy-website-design-system-ai). Ein Band: [UI-Abschnitt von jeder Website mit KI kopieren](/blog/copy-ui-section-from-website-ai). App-Rebuild: [Web-App-Klon / beliebige UI kopieren](/blog/clone-web-app-ui-with-ai). Screenshot-Paarung: [Screenshot zu Prompt](/blog/screenshot-to-prompt-website-rebuild). Mehr im [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wie verwandle ich eine Website-URL in einen Figma-Make- oder Figma-AI-Prompt?",
      "answer": "Öffentliche URL in LinkToPrompt einfügen, Design- und/oder Rebuild-Prompt plus optionalen Vollseiten-Screenshot generieren, mit kurzer Figma-orientierter Stack-Zeile bearbeiten, dann Markdown einfügen und Screenshot in Figma Make oder Figma AI anhängen."
    },
    {
      "question": "Was ist LinkToPrompt?",
      "answer": "LinkToPrompt ist ein kostenloses Web-Tool, das jede öffentliche Website-URL in einen KI-fertigen Text-Prompt (oft mit strukturierten Design-System-Details) plus optionalen Vollseiten-Screenshot verwandelt. Kein Login nötig; URLs, Prompts und Screenshots werden nicht serverseitig gespeichert."
    },
    {
      "question": "Brauche ich den Vollseiten-Screenshot für einen Figma-Workflow?",
      "answer": "Nein. Der Text-Prompt wird allein aus öffentlichem HTML generiert. Der optionale Screenshot hilft bei Abständen und visuellem Gewicht in Figma. Wenn die Aufnahme scheitert, mit dem Text-Prompt weitermachen."
    },
    {
      "question": "Welche Design-System-Details erscheinen im Prompt?",
      "answer": "Der Design-Modus enthält häufig Überblick, Hell/Dunkel-Farbtokens, Typografie, Layout/Abstände, Elevation, Formen, Motion, Voice und Komponenten-Notizen aus extrahierten Site-Signalen—keine erfundenen Produktbehauptungen oder Testimonials."
    },
    {
      "question": "Funktioniert das bei einer JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, daher können SPAs dünn extrahieren. Bevorzuge eine statischere öffentliche URL oder ergänze fehlende Regionen manuell vor dem Figma-Prompt."
    }
  ]
};

export default translation;