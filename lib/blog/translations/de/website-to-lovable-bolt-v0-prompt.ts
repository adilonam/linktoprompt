import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Lovable, Bolt & v0-Prompt von jeder Website",
  "description": "Verwandeln Sie jede öffentliche Website in eine Lovable-, Bolt.new- oder v0-Rebuild-Eingabeaufforderung sowie einen optionalen ganzseitigen Screenshot – und fügen Sie ihn dann in den Builder ein. Kostenlos, kein Login.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "TL;DR: Website-URL → Lovable / Bolt.new / v0 Prompt + Screenshot",
      "paragraphs": [
        "**TL;DR —** Ein **Website zu Lovable**, **Bolt.new** oder **v0** Prompt beginnt immer gleich: Fügen Sie eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/) (oder [das Homepage-Tool](/#tool)) ein, wählen Sie **Rebuild** (oder **Design**), legen Sie das Ziel-Tool fest und kopieren Sie das KI-bereite Markdown plus einen **optionalem Vollseiten-Screenshot**. Verwenden Sie es für Landingpages, App-Shells, Dashboards oder Shop-Seiten. Eine einzeilige Aufforderung „Klonen Sie diese SaaS-Landingpage“ lässt die Builder raten; ein eingefrorenes **Website-zu-Prompt** Briefing fixiert, was das öffentliche HTML tatsächlich zeigt. Wenn das Bild nicht verfügbar ist, funktioniert der **Text-Prompt weiterhin**.",
        "Lassen Sie den optionalen Vollseiten-Screenshot aktiviert und laden Sie ihn herunter, um ihn neben dem Text anzuhängen, wenn der Builder Bilder akzeptiert – oder erfassen Sie ihn mit Browser-Tools wie in [Screenshot meiner Website kostenlos](/blog/full-page-website-screenshot-free).",
        "Bevorzugen Sie eine Design-/Wireframe-Übergabe in Figma statt eines Code-Builders? Siehe [Website-URL zu Figma-Prompt](/blog/website-to-figma-prompt). Breiteres Multi-Tool UI-Handbuch: [Klonen Sie eine Web-App-UI mit KI](/blog/clone-web-app-ui-with-ai). Landing-fokussierte URL-Übergabe: [Landingpage-Prompt von einer URL](/blog/landing-page-prompt-from-url).",
        "Konvertieren Sie eine bestehende Lovable-, Bolt- oder v0-Vorschau in ein Next.js App Router-Repo? Verwenden Sie die spezielle [Lovable.dev zu Next.js Konvertierungs-Prompt](/blog/lovable-to-nextjs-prompt) Anleitung – nicht diesen Builder-Paste-Artikel.",
        "Tool-spezifische Deep Dives: [Klonen Sie eine Website mit Bolt.new](/blog/clone-website-with-bolt); [Klonen Sie eine Website mit Lovable](/blog/clone-website-with-lovable); [Klonen Sie eine Website mit v0](/blog/clone-website-with-v0). Produkt-Spezifikation zuerst: [Website zu PRD](/blog/website-to-prd-prompt). Shop-Seiten: [Online-Shop mit Bolt oder Lovable neu aufbauen](/blog/rebuild-online-store-bolt-lovable). Ein Band: [Kopieren Sie einen UI-Abschnitt](/blog/copy-ui-section-from-website-ai). Cursor-Pfad: [Klonen Sie eine Website mit Cursor](/blog/clone-website-with-cursor). Mehr im [Blog](/blog)."
      ]
    },
    {
      "heading": "Schritt 1: Generieren Sie den Prompt (und optionalen Screenshot)",
      "paragraphs": [
        "Öffnen Sie [/#tool](/#tool). Fügen Sie eine **öffentliche http(s)-URL** ein, bei der der wichtige Text und das Layout im initialen HTML erscheinen – Marketingseiten und Dokumentationen funktionieren meist besser als stark client-gerenderte Shells.",
        "Wählen Sie den Modus **Diese Web-App neu aufbauen**, wenn Sie Struktur, Bereiche und CTAs wollen. Wählen Sie **Design kopieren**, wenn Sie hauptsächlich Farben, Typografie und Abstände benötigen. Stellen Sie das Ziel-Tool auf **Lovable**, **Bolt** oder **v0** ein, damit der Rahmentext zum jeweiligen Builder passt. Lassen Sie den optionalen Screenshot aktiviert, wenn Sie eine visuelle Referenz anhängen möchten.",
        "Generieren Sie den Prompt und überfliegen Sie das Markdown: Korrigieren Sie Produktnamen, löschen Sie störende Fußzeilen-/Rechtsinformationen und fügen Sie bei Bedarf eine Stack-Zeile hinzu („React + Tailwind“, „Layout Desktop-first beibehalten“). Laden Sie den Screenshot herunter, sobald er erscheint. Falls das Bild fehlschlägt, funktioniert der **Text-Prompt weiterhin** – die Generierung hängt nicht vom Screenshot ab."
      ],
      "bullets": [
        "Eine öffentliche Referenz-URL pro Erstdurchlauf",
        "Ziel-Tool vor der Generierung auf Lovable, Bolt oder v0 setzen",
        "Markdown vor dem Einfügen in einen Builder bearbeiten",
        "Screenshot optional; Text-Prompt ist das Kernprodukt"
      ]
    },
    {
      "heading": "Schritt 2: Was in Lovable einzufügen ist",
      "paragraphs": [
        "Fügen Sie im Lovable-Chat die **bearbeitete LinkToPrompt-Exportdatei** als erste Nachricht ein. Beginnen Sie mit einem einzeiligen Ziel: „Diese einzelne Seite als Demo mit Mock-Daten neu aufbauen; keine Authentifizierung.“ Dann fügen Sie den kompletten Markdown-Block ein.",
        "Wenn Lovable in Ihrer Sitzung Bilder akzeptiert, hängen Sie den heruntergeladenen Vollseiten-Screenshot in **derselben** Runde an. Sagen Sie ihm: Verwenden Sie den Text für exakte Strings und Abschnittsreihenfolge; verwenden Sie das Bild für Abstände und visuelles Gewicht; erfinden Sie keine Preise, Testimonials oder Metriken, die nicht im Prompt stehen.",
        "Begrenzen Sie die erste Anfrage eng: eine Landingpage oder ein App-Screen. Bitten Sie Lovable, die Abschnitte aufzulisten, die es bauen wird, bevor Code geschrieben wird, und bestätigen Sie dies. Folgen Sie mit Diffs („Hero H1 muss dem Prompt-String entsprechen“, „Feature-Grid hat drei Karten, nicht vier“) statt mit „mach es näher dran“."
      ]
    },
    {
      "heading": "Schritt 3: Was in Bolt einzufügen ist",
      "paragraphs": [
        "Bolt funktioniert gut, wenn der Prompt wie ein **Produktbrief** klingt: Bildschirmname, Benutzerziel, Felder und primäre Aktionen. Behalten Sie den LinkToPrompt Rebuild-Text bei, fügen Sie aber zwei kurze Zeilen voran: den gewünschten Stack und explizite Nicht-Ziele (keine Zahlungen, keine Live-APIs, nur Mock-Daten).",
        "Fügen Sie den bereinigten Prompt in den Bolt-Builder-Chat ein. Hängen Sie den Screenshot an, wenn die UI Bilder zulässt; andernfalls kopieren Sie zwei visuelle Hinweise aus der Aufnahme in Bullet-Points (Inhaltsbreite, Kartendichte, Hero-Crop).",
        "Vergleichen Sie nach der ersten Generierung Navigationsbeschriftungen und CTA-Verben mit dem Prompt. Antworten Sie mit einer Checkliste der Abweichungen statt mit einer kompletten Überarbeitung. Für Design-Token-Feinschliff generieren Sie einen kurzen Design-Modus-Auszug von derselben URL und fügen nur den Token-Abschnitt ein – siehe [Kopieren Sie das Designsystem einer Website mit KI](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Schritt 4: Was in v0 einzufügen ist",
      "paragraphs": [
        "v0 glänzt bei **komponentengroßen** Prompts. Kürzen Sie den LinkToPrompt-Export zuerst auf die für Sie wichtigen Bereiche – Hero, Feature-Grid, Pricing-Strip – anstatt eine lange mehrseitige Dump-Nachricht zu senden.",
        "Platzieren Sie Design-Tokens oben (Primärfarbe Hex, falls vorhanden, Schriftfamilie, Border-Radius). Fügen Sie in v0 ein, hängen Sie den Screenshot an, falls verfügbar, und bitten Sie um eine einzelne React-Seite oder eine Komponentengruppe, die der Abschnittsreihenfolge im Text entspricht.",
        "Behandeln Sie v0 als Layout-Beschleuniger: exportieren Sie den Code in Ihr Repo und beheben Sie dann lokal responsive Lücken und Barrierefreiheit. Iterieren Sie mit lokalen Vorschaubildern plus dem Original-Prompt – nicht indem Sie v0 bitten, die Live-Konkurrenz-URL mitten im Thread zu öffnen."
      ]
    },
    {
      "heading": "Beispielhafte Prompt-Struktur, der Builder folgen",
      "paragraphs": [
        "Bevor Sie in Lovable, Bolt oder v0 einfügen, formen Sie den LinkToPrompt-Export zu einem kurzen Briefing, das der Builder ausführen kann. Ein verlässliches Gerüst sieht so aus:"
      ],
      "bullets": [
        "Ziel: ein Satz („Diese einzelne Marketing-Seite als Demo mit Mock-Daten neu aufbauen“)",
        "Stack: React + Tailwind (oder was der Builder standardmäßig nutzt), keine Auth, keine Live-APIs",
        "Nicht-Ziele: Zahlungen, Admin, mehrseitige Navigation über das Prompt hinaus",
        "Referenz: das bereinigte LinkToPrompt-Markdown (Abschnitte, CTAs, Labels)",
        "Visuell: optionalen Vollseiten-Screenshot anhängen, wenn die UI Bilder akzeptiert",
        "Akzeptanz: H1 stimmt überein, CTA-Verben stimmen, Abschnittsreihenfolge stimmt, keine erfundenen Statistiken"
      ]
    },
    {
      "heading": "Tipps zum Iterieren ohne Referenzverlust",
      "paragraphs": [
        "Bewahren Sie das bereinigte Markdown in einer Datei (`reference.md`) auf, sodass jede Folgeanfrage dieselbe Quelle zitiert. Wenn der Builder abdriftet, fügen Sie nur den abweichenden Abschnitt ein – nicht das ganze Dokument erneut – und nennen Sie Akzeptanzkriterien: „Primäres CTA-Label stimmt mit dem Prompt überein“, „Sidebar hat fünf Einträge laut Rebuild-Abschnitt“.",
        "Trennen Sie **Struktur**-Durchläufe von **visuellen** Durchläufen. Stimmen Sie zuerst Überschriften, CTAs und Kartenanzahl ab; passen Sie dann Abstände und Farben anhand des Screenshots an. Beides in jeder Nachricht zu mischen, lädt das Modell ein, ein funktionierendes Layout umzuschreiben.",
        "Ehrliche Grenzen: LinkToPrompt liest öffentliches HTML und führt keine JavaScript-lastigen Apps vollständig aus; es speichert Ihre URLs, Prompts oder Screenshots nicht serverseitig; OpenAI verarbeitet extrahierte Inhalte nur für den Text-Prompt, Screenshots werden von LinkToPrompt nicht an OpenAI gesendet. Für eine allgemeine Engineering-Checkliste nach dem Einfügen verwenden Sie [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Eine Seite pro Generierung, wenn möglich",
        "Zuerst Struktur, dann Feinschliff",
        "Checklisten-Antworten sind besser als vage „mach es besser“",
        "Fakten aus dem Prompt vor Veröffentlichung prüfen"
      ]
    },
    {
      "heading": "Verwandte Workflows",
      "paragraphs": [
        "Spezielle Builder-Pfade: [Klonen Sie eine Website mit Bolt.new](/blog/clone-website-with-bolt), [Klonen Sie eine Website mit Lovable](/blog/clone-website-with-lovable), [Klonen Sie eine Website mit v0](/blog/clone-website-with-v0), [Website mit Base44 klonen](/blog/clone-website-with-base44). Bauen Sie einen Storefront oder Produkt-Grid? Siehe [Online-Shop mit Bolt oder Lovable neu aufbauen](/blog/rebuild-online-store-bolt-lovable). Bauen Sie stattdessen lokal mit einem Agenten? Siehe [Wie man eine Website mit Cursor klont](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf oder Replit Agent](/blog/clone-website-with-windsurf-replit-agent) oder [Gemini / Google AI Studio](/blog/clone-website-with-gemini). Exportieren einer Lovable/Bolt/v0-App in Next.js App Router? Siehe [Lovable.dev zu Next.js: AI-Prompt-Workflow](/blog/lovable-to-nextjs-prompt).",
        "Figma / Wireframe-Pfad: [Website-URL zu Figma-Prompt](/blog/website-to-figma-prompt). Multi-Tool UI-Klon: [Kopieren Sie jede UI mit KI](/blog/clone-web-app-ui-with-ai). Wiederverwendbares Gerüst: [Web-App-Klon-Prompt-Vorlage](/blog/web-app-clone-prompt-template). Spezifikations-Checkliste: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Kostenlose Aufnahmen: [Vollseiten-Website-Screenshot](/blog/full-page-website-screenshot-free). Stöbern Sie im [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kann LinkToPrompt einen Bolt.new- oder Lovable AI-Builder-Prompt von einer Website generieren?",
      "answer": "Ja. Fügen Sie eine öffentliche URL ein, stellen Sie das Ziel-Tool auf Lovable, Bolt oder v0 ein und kopieren Sie das KI-bereite Markdown (plus optionalen Vollseiten-Screenshot). Derselbe bereinigte Text kann in jeden der drei Builder eingefügt werden."
    },
    {
      "question": "Ist das ein Bolt.new / Lovable AI-Shop-Builder-Prompt?",
      "answer": "Es kann einer sein. Verwenden Sie den Rebuild-Modus bei einer öffentlichen Shop-, Kollektion- oder Produkt-URL und fügen Sie dann mit Mock-Produkten und ohne Live-Checkout in Bolt oder Lovable ein. Für eine Shop-fokussierte Checkliste siehe die im Artikel verlinkte Online-Shop-Anleitung."
    },
    {
      "question": "Brauche ich den Screenshot für Lovable, Bolt oder v0?",
      "answer": "Nein. Der Text-Prompt wird eigenständig generiert. Der Vollseiten-Screenshot ist eine optionale visuelle Orientierung. Wenn der Screenshot nicht verfügbar ist, fahren Sie mit dem Text-Prompt fort und notieren Sie visuelle Unbekannte selbst."
    },
    {
      "question": "Wie mache ich aus einer Lovable.dev-App einen Next.js-Konvertierungs-Prompt?",
      "answer": "Dieser Ablauf ist in der Lovable.dev zu Next.js Konvertierungs-Prompt-Anleitung beschrieben: Generieren Sie ein Rebuild-Briefing von der öffentlichen Vorschau-URL, fügen Sie es dann in Cursor (oder einen anderen Agenten) ein und bitten Sie um ein App Router-Gerüst. Dieser Artikel behandelt das Einfügen in Lovable, Bolt oder v0 – nicht den Next.js-Exportpfad."
    },
    {
      "question": "Sollte ich für diese Tools Rebuild- oder Design-Modus verwenden?",
      "answer": "Verwenden Sie Rebuild, wenn Sie Abschnittsstruktur, CTAs und Komponentenbereiche wollen. Verwenden Sie Design, wenn Sie hauptsächlich Farben, Typografie und Abstände benötigen. Viele Workflows laufen zuerst mit Rebuild, dann wird ein kurzer Design-Auszug für Tokens eingefügt."
    },
    {
      "question": "Wird Lovable, Bolt oder v0 die Live-Website für mich abrufen?",
      "answer": "Verlassen Sie sich nicht darauf. Fügen Sie das LinkToPrompt-Markdown ein (und hängen Sie den Screenshot an, wenn möglich), damit der Builder ein eingefrorenes, seitenförmiges Briefing statt einer nackten URL hat."
    },
    {
      "question": "Kann ich diesen Workflow für eine Shop- oder Storefront-Seite verwenden?",
      "answer": "Ja, für eine einzelne öffentliche Produktauflistung, Kollektion oder Shop-Landingpage, bei der der Text im HTML erscheint. Begrenzen Sie den ersten Durchlauf auf einen Screen, verwenden Sie Mock-Produkte und Preise aus dem Prompt und verzichten Sie auf Live-Checkout. Siehe die spezielle Online-Shop-Anleitung für Bolt- und Lovable-Shop-Prompts."
    },
    {
      "question": "Ist das dasselbe wie einen Konkurrenten pixelgenau zu klonen?",
      "answer": "Nein. Der Workflow bietet eine Spezifikationshilfe zum Neuaufbau mit eigener Produktidentität. Urheberrecht, Marken- und Designschutz gelten weiterhin für markante Designs. Verwenden Sie Referenzen zum Lernen und Prototyping, es sei denn, Sie haben eine Erlaubnis."
    },
    {
      "question": "Was, wenn Bolt.new oder Lovable Testimonials oder Metriken erfinden?",
      "answer": "Antworten Sie mit einer Checkliste: Löschen Sie alle Statistiken, Auszeichnungen oder Zitate, die nicht im LinkToPrompt-Text stehen. Bevorzugen Sie „Stimmen mit den Prompt-Strings überein“ statt „mach es überzeugender“. "
    }
  ]
};

export default translation;
