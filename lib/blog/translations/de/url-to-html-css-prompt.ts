import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL zu HTML- & CSS-Prompt: Jede Website in sauberen statischen Code verwandeln (+ Screenshot)",
  "description": "Wandeln Sie jede öffentliche Website-URL in einen sauberen HTML- & CSS-KI-Prompt plus optionalen Vollseiten-Screenshot um—semantisches Markup, CSS Custom Properties und responsives Layout für ChatGPT, Claude, Cursor oder jeden Coding-Agenten.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "Kurzantwort: URL → sauberer HTML- & CSS-Prompt (+ Screenshot)",
      "paragraphs": [
        "Um eine **öffentliche Website-URL mit KI in sauberes HTML und CSS** zu verwandeln, fügen Sie die URL in [LinkToPrompt](https://www.linktoprompt.com/) ein (oder [das Startseiten-Tool](/#tool)). Sie erhalten einen **Textprompt**, der Struktur, Beschriftungen und Layout-Hinweise aus öffentlichem HTML einfriert, plus einen **optionalen Vollseiten-Screenshot**. Fügen Sie beides in ChatGPT, Claude, Cursor oder einen anderen Coding-Agenten ein und bitten Sie um **semantisches HTML + schlichtes CSS**—keinen Framework-Stack—, sofern Sie nicht bewusst einen wollen.",
        "Nutzen Sie **Diese Web-App neu aufbauen**, wenn Sie Abschnittsreihenfolge, Landmarks und CTAs brauchen. Nutzen Sie **Design kopieren**, wenn Sie vor allem Farben, Typ-Rollen und Abstände als CSS Custom Properties ausdrücken müssen. Ist der Screenshot nicht verfügbar, **funktioniert der Textprompt weiter**.",
        "Lieber React + Tailwind? Siehe [Website-URL zu React & Tailwind](/blog/url-to-tailwind-react-prompt). Builder-Vorschau in den App Router überführen? Siehe [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt). Extraktionsgrundlagen: [Website in einen KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt). Design-Tokens: [Website-Farben und -Schriften mit KI kopieren](/blog/copy-website-design-system-ai). Visuelle Paarung: [Screenshot zu Prompt für Website-Rebuilds](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Warum „diese Seite in HTML/CSS umwandeln“ ohne eingefrorenes Briefing scheitert",
      "paragraphs": [
        "Die meisten Chat-Modelle können eine Live-Seite mitten im Gespräch nicht zuverlässig crawlen. Eine bloße URL oder „klone diese Seite in HTML und CSS“ liefert generische Karten-Grids, erfundene Statistiken und Markup, das die Referenzhierarchie ignoriert. Ein LinkToPrompt-Export friert ein, **was das öffentliche HTML tatsächlich zeigt**—Nav-Labels, Überschriftenreihenfolge, Button-Verben—, damit Ihre Stack-Zeile („eine HTML-Datei + eine CSS-Datei, kein Framework“) etwas Konkretes zum Abbilden hat.",
        "Der optionale Vollseiten-Screenshot verankert visuelles Gewicht: dicht vs. luftig, feste vs. fluide Breite, Hero-Bildausschnitt. Kombinieren Sie Text (Labels und Hierarchie) mit dem Bild (Abstände und Look). Wie LinkToPrompt Ende-zu-Ende funktioniert: [So funktioniert es](/how-it-works).",
        "Ehrliche Grenzen: LinkToPrompt liest **nur öffentliches HTML** und führt JavaScript-lastige Apps nicht vollständig aus; speichert URLs, Prompts oder Screenshots nicht serverseitig; OpenAI verarbeitet extrahierten Inhalt für den Textprompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet."
      ],
      "bullets": [
        "Eine öffentliche URL / ein Screen pro erstem HTML- & CSS-Durchlauf",
        "Bearbeitetes LinkToPrompt-Markdown als Beleg; Ihr Stack darüber",
        "Optionaler Vollseiten-Screenshot für Abstände und visuelles Gewicht",
        "Ersetzen Sie Logos, Marken und auffälliges Fremd-Branding vor dem Go-Live"
      ]
    },
    {
      "heading": "Schritt für Schritt: öffentliche URL → HTML- & CSS-Prompt + Screenshot",
      "paragraphs": [
        "**1. Einen öffentlichen Screen wählen.** Bevorzugen Sie Marketing-, Docs- oder Landing-URLs, wo Überschriften und CTAs im initialen HTML stehen. Schwer clientseitig gerenderte Shells extrahieren oft dünn.",
        "**2. In LinkToPrompt generieren.** Öffnen Sie [/#tool](/#tool). Modus: **Diese Web-App neu aufbauen** für Regionen und CTAs und/oder **Design kopieren** für Farb-/Typ-Rollen, die Sie als CSS-Variablen ausdrücken. Ziel: **ChatGPT**, **Claude**, **Cursor** oder **generic**. Optionalen Screenshot aktiviert lassen.",
        "**3. In ein statisches HTML- & CSS-Briefing editieren.** Stack-Zeilen voranstellen: „Einzelnes `index.html` + `styles.css`. Semantische Landmarks (`header`, `main`, `nav`, `section`, `footer`). CSS Custom Properties für Farben und Typografie. Responsives CSS Grid / Flexbox. Kein React, kein Tailwind, außer ich frage danach.“ **Nicht-Ziele** listen (keine Auth, nur Mock-Text). Screenshot herunterladen, wenn er erscheint.",
        "**4. In Ihr KI-Tool einfügen.** Screenshot anhängen, wenn das Tool Bilder akzeptiert. Zuerst kurze Landmark-Übersicht, dann Markup und CSS. Mit Checklisten iterieren („H1-String passt zum Prompt“, „primäres CTA-Verb unverändert“, „`--color-primary` statt Roh-Hex in Komponenten“) statt „mach es hübscher“."
      ]
    },
    {
      "heading": "Copy-Paste-Prompt-Vorlagen für HTML & CSS",
      "paragraphs": [
        "Nachdem Sie den LinkToPrompt-Export erzeugt und bereinigt haben, stellen Sie eine dieser Stack-Kopfzeilen voran, damit das Modell bei schlichtem HTML/CSS bleibt:"
      ],
      "bullets": [
        "Statische Einzelseite: „Baue diesen Screen als semantisches HTML5 + eine externe CSS-Datei. Verwende CSS Custom Properties für Farben, Typografie, Radien und Abstände. Layout mit Flexbox und CSS Grid. Mobile-First-Media-Queries. Keine Frameworks, keine Inline-Styles außer wo unvermeidbar.“",
        "Design-Tokens zuerst: „Aus dem Design-Modus-Block unten: `:root`-Tabelle mit Custom Properties (Farben hell/dunkel falls vorhanden, Typ-Rampe, Abstands-Skala, Radien). Dann Rebuild-Abschnitte nur mit diesen Variablen umsetzen.“",
        "Abschnitt herauslösen: „Implementiere nur den Hero (oder Nav / Pricing / Footer) als in sich geschlossenes HTML-Fragment + scoped CSS. Label-Strings aus dem Prompt treffen. Andere Regionen als HTML-Kommentare.“",
        "QA-Durchlauf: „Abgleich mit Referenz-Prompt: gleiche Landmark-Reihenfolge, gleiches primäres CTA-Verb, keine erfundenen Testimonials oder Metriken. Abweichungen listen, bevor CSS geändert wird.“"
      ]
    },
    {
      "heading": "Semantisches HTML + CSS Custom Properties + responsives Grid",
      "paragraphs": [
        "Zuerst **Landmarks** verlangen: `header` / `nav`, `main` mit geordneten `section`s und `footer`. Überschriften sollen einer echten Gliederung folgen (`h1` einmal, dann `h2`/`h3`) passend zur LinkToPrompt-Abschnittsreihenfolge—nicht ein Haufen `div`s mit scheinbar semantischen Klassennamen.",
        "Design-Modus-Ausgabe auf **CSS Custom Properties** mappen: `--color-primary`, `--color-on-primary`, `--color-surface`, `--font-display`, `--font-body`, `--space-section`, `--radius-md`. Der Design-System-Block von LinkToPrompt enthält oft Überblick (Markenpersönlichkeit, Zielgruppe, Stil), Hell/Dunkel-Farbtokens, Typ-Rollen, Layout/Abstände, Elevation, Formen, Motion, Voice und Komponenten-Notizen—als Quelle der Wahrheit für `:root`, Variablen in Komponentenregeln referenzieren.",
        "Fürs Layout **ein Grid- oder Flex-Rezept pro Band** (Hero-Split, Feature-Grid, Pricing-Zeile) statt absoluter Positionierung. Mobile-First-Breakpoint-Plan verlangen (z. B. eine Spalte → mehrspaltig ab `48rem`) und festhalten, dass Deko-Bilder Platzhalter mit sinnvollem `alt` oder `alt=\"\"` wenn dekorativ sind.",
        "Token-Tiefe und Treue-Hinweise: [Website-Farben und -Schriften mit KI kopieren](/blog/copy-website-design-system-ai). Visuelle Abstandsprüfung: [Screenshot zu Prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Wann schlichtes HTML/CSS vs. Tailwind/React",
      "paragraphs": [
        "**Schlichtes HTML & CSS** wählen, wenn Sie ein portables statisches Deliverable, ein Lehrbeispiel, einen E-Mail-nahen Layout-Sketch, ein Design-Handoff-Prototyp ohne Bundler oder eine saubere Basis vor einem Framework wollen. Das LinkToPrompt-Briefing bleibt gleich; nur die Stack-Kopfzeile ändert sich.",
        "**React + Tailwind** wählen, wenn Sie wiederverwendbare Komponenten, App-Router-Routing, Design-System-Tokens in Theme-Config oder Handoff in Cursor/v0/Lovable/Bolt-Workflows mit JSX brauchen. Nutzen Sie die Begleitanleitung [URL zu React- & Tailwind-Prompt](/blog/url-to-tailwind-react-prompt) und dieselben Screenshot- plus Rebuild/Design-Exporte.",
        "Viele Teams generieren **einmal** in LinkToPrompt und verzweigen dann: HTML/CSS für einen statischen Spike, React/Tailwind fürs Produkt-Repo. Führen Sie nicht zwei widersprüchliche Chat-Threads gegen die Live-URL—wiederverwenden Sie das eingefrorene Markdown."
      ]
    },
    {
      "heading": "Textprompt mit Screenshot paaren",
      "paragraphs": [
        "**ChatGPT / Claude:** Bereinigtes Markdown einfügen; Vollseiten-Screenshot anhängen, wenn der Chat Bilder unterstützt. Landmark-Übersicht → HTML → CSS verlangen und erfundene Stats oder Testimonials verbieten.",
        "**Cursor:** `references/page-spec.md` und `references/page.png` speichern, beide @-erwähnen, semantisches HTML + CSS-Variablen und Akzeptanzchecks gegen Prompt-Labels verlangen.",
        "**Jeder Agent:** Erste Zeile „nur statisches HTML & CSS“. Wechseln Sie später zu Tailwind/React, starten Sie einen neuen Thread aus derselben LinkToPrompt-Datei statt die statischen Dateien vor Ort zu verändern.",
        "Produktfluss Ende-zu-Ende: [So funktioniert es](/how-it-works). Öffnen Sie [LinkToPrompt](https://www.linktoprompt.com/) oder [/#tool](/#tool), um jetzt einen HTML- & CSS-Prompt zu erzeugen."
      ]
    },
    {
      "heading": "Hinweise vor dem Go-Live",
      "paragraphs": [
        "Extraktion ist **nur öffentliches HTML**—SPAs und authentifizierte Apps können dünne Briefings liefern; fehlende Regionen manuell ergänzen. **Fremdtext und -branding** vor jedem öffentlichen Deploy ersetzen. Der **Screenshot ist optional**; niemals wegen Aufnahmefehler blockieren.",
        "Keine Testimonials, Metriken oder Auszeichnungen erfinden. Lieber aus LinkToPrompt neu generieren, wenn sich die Live-Referenz ändert, statt widersprüchliche Chat-Turns zu stapeln. Verwandt: [Website in einen KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt), [Website-Designsystem kopieren](/blog/copy-website-design-system-ai), [React- & Tailwind-Pfad](/blog/url-to-tailwind-react-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wie wandle ich eine Website-URL mit KI in sauberes HTML und CSS um?",
      "answer": "Öffentliche URL in LinkToPrompt einfügen, Rebuild- und/oder Design-Prompt plus optionalen Vollseiten-Screenshot erzeugen, statischen HTML- + CSS-Stack voranstellen (semantische Landmarks, CSS Custom Properties, responsives Grid/Flexbox), dann in ChatGPT, Claude, Cursor oder einen anderen Coding-Agenten einfügen und mit Label-Checklisten iterieren."
    },
    {
      "question": "Was ist ein URL-zu-HTML- & CSS-Prompt?",
      "answer": "Ein eingefrorenes, editierbares Briefing aus dem HTML einer öffentlichen Seite—Struktur, Labels und Design-Hinweise—plus optionaler Vollseiten-Screenshot, geschrieben damit eine KI den Screen als semantisches HTML und schlichtes CSS neu bauen kann statt aus einem bloßen Link zu raten."
    },
    {
      "question": "Soll ich Rebuild oder Design kopieren für HTML/CSS nutzen?",
      "answer": "Rebuild für Abschnittsreihenfolge, Landmarks und CTAs. Design kopieren für Farben, Typ-Rollen, Abstände und zugehörige Tokens, die Sie auf CSS Custom Properties mappen. Viele Teams mergen beides in eine Referenzdatei."
    },
    {
      "question": "Wann schlichtes HTML/CSS statt React und Tailwind?",
      "answer": "Schlichtes HTML/CSS für statische Prototypen, Lehrbeispiele oder frameworkfreie Handoffs. React + Tailwind für Komponenten, Routing oder Builder-Workflows mit JSX. Derselbe LinkToPrompt-Export kann beide Pfade mit unterschiedlicher Stack-Kopfzeile speisen."
    },
    {
      "question": "Brauche ich den Vollseiten-Screenshot für HTML und CSS?",
      "answer": "Nein. Der Textprompt entsteht allein aus öffentlichem HTML. Der optionale Screenshot hilft bei Abständen und visuellem Gewicht. Schlägt die Aufnahme fehl, mit dem Textprompt weitermachen."
    },
    {
      "question": "Funktioniert das bei einer JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus; SPAs extrahieren oft dünn. Bevorzugen Sie eine statischere öffentliche URL oder ergänzen Sie fehlende Regionen manuell vor dem Prompt."
    },
    {
      "question": "Kann ich die neu gebaute Seite mit dem Branding der Referenzsite veröffentlichen?",
      "answer": "Nein. Nutzen Sie den Workflow für Struktur und Hierarchie in Ihrem eigenen Projekt oder zum Lernen. Ersetzen Sie Logos, Marken und auffällige Brand-Assets, sofern Sie keine Erlaubnis haben."
    },
    {
      "question": "Speichert LinkToPrompt meine URL oder den erzeugten HTML/CSS-Prompt?",
      "answer": "Nein. LinkToPrompt ist so konzipiert, dass URLs, Prompts und Screenshots nicht serverseitig gespeichert werden. Markdown und Screenshots in Ihrem eigenen Projekt sichern."
    }
  ]
};

export default translation;