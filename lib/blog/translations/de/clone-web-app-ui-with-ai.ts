import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Kopieren Sie jede Benutzeroberfläche mit KI von einer Website-URL",
  "description": "Kopieren Sie eine beliebige Benutzeroberfläche von einer öffentlichen URL in eine Web-App-Klon-Eingabeaufforderung für Cursor, v0, Lovable oder Bolt – plus optionalem ganzseitigen Screenshot. Kostenlos, kein Login.",
  "readingTime": "12 Min.",
  "sections": [
    {
      "heading": "TL;DR: Was ist ein Web-App-Klon / Website-Klon-Prompt?",
      "paragraphs": [
        "**TL;DR —** Ein **Web-App-Klon** mit KI (oder ein **Website-Klon-Prompt**) beginnt damit, eine öffentliche URL in ein eingefrorenes Rebuild-Briefing – plus einen optionalen **Full-Page-Screenshot** – umzuwandeln und dieses dann in Cursor, GitHub Copilot, v0, Lovable oder Bolt einzufügen. Verwenden Sie [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool) im **Rebuild**-Modus. Ein vages „lass es wie diese App aussehen“ scheitert, weil Modelle generische Karten erfinden; eine **URL zu Prompt** friert stattdessen Struktur, Hierarchie und Beschriftungen ein. Wenn die Erfassung fehlschlägt, **funktioniert der Text-Prompt weiterhin**.",
        "Bearbeiten Sie Stack, Nicht-Ziele und Beschriftungen, bevor Sie einfügen. Laden Sie den optionalen Screenshot herunter und fügen Sie beides hinzu, wenn der Builder Bilder akzeptiert. Markenübersicht: [Was ist LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Bevorzugen Sie statisches HTML & CSS? Siehe [URL zu HTML & CSS Prompt](/blog/url-to-html-css-prompt). Benötigen Sie nur Tokens? Siehe [Website-Farben & Design-Tokens mit KI kopieren](/blog/copy-website-design-system-ai). Abschnittsbezogene Ausgliederungen: [Einen UI-Abschnitt von jeder Website mit KI kopieren](/blog/copy-ui-section-from-website-ai). Landing-Conversion-Map: [Landingpage-Prompt von einer URL](/blog/landing-page-prompt-from-url)."
      ],
      "bullets": [
        "Eine öffentliche URL einfügen → Rebuild-Prompt + optionaler Full-Page-Screenshot",
        "Beschriftungen, Nicht-Ziele und Stack bearbeiten, bevor Sie in ein KI-Tool einfügen",
        "Zuerst Hierarchie anpassen; Farben und Schatten danach polieren",
        "Marken Dritter vor jeder öffentlichen Bereitstellung ersetzen"
      ]
    },
    {
      "heading": "Wie bereiten Sie die Referenz vor dem Prompt vor?",
      "paragraphs": [
        "Wählen Sie zuerst einen **einzelnen Bildschirm**: Dashboard-Startseite, Einstellungsfeld oder Onboarding-Schritt – nicht ein ganzes Produkt. LinkToPrompt liest öffentliches HTML und führt JS-lastige Shells nicht vollständig aus. Wählen Sie daher eine URL, bei der kritischer Text und Struktur im ursprünglichen Dokument erscheinen.",
        "Nach der Generierung bearbeiten Sie den Prompt: Entfernen Sie doppelte Navigationselemente, korrigieren Sie die Produktbenennung und markieren Sie optionale Bereiche. Fügen Sie Viewport-Notizen und Stack hinzu („React + Tailwind“, „plain HTML/CSS“ oder Ihr Framework). Listen Sie **Nicht-Ziele** explizit auf: keine Authentifizierung, keine Live-API, Verwendung von Mock-Daten.",
        "Für visuelle Genauigkeit ohne vollständige Rebuild-Tiefe fügen Sie einen kurzen Token-Block aus [Designsystem einer Website mit KI kopieren](/blog/copy-website-design-system-ai) ein."
      ],
      "bullets": [
        "Ein Bildschirm pro Prompt-Iteration",
        "Mock-Daten-Fixtures im Prompt benannt",
        "Explizite Nicht-Ziele (Authentifizierung, Abrechnung, Admin)",
        "Bearbeitetes Markdown, nicht rohe Tool-Ausgabe"
      ]
    },
    {
      "heading": "Wie ändert sich der Website-Klon-Prompt je nach KI-Tool?",
      "paragraphs": [
        "**Cursor:** Definieren Sie Dateigrenzen (`components/sidebar.tsx`, `app/(dashboard)/page.tsx`, `lib/mock-data.ts`). Fügen Sie den LinkToPrompt-Rebuild-Block als `reference spec` ein. Passen Sie die Hierarchie vor dem Polieren an. Vollständigere Checkliste: [Eine Website mit Cursor klonen](/blog/clone-website-with-cursor).",
        "**v0:** Auf Hero, Feature-Grid und ein Widget kürzen; Design-Tokens oben platzieren; Screenshot anhängen. Dedizierter Pfad: [Eine Website mit v0 klonen](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Produkt-Sprache einspeisen – User Stories, Felder und „Screen: Settings“-Bereiche aus dem HTML. Datenbanken eng fassen. Side-by-Side: [Website zu Lovable, Bolt oder v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini:** Gleiches eingefrorenes Markdown + Screenshot-Muster; siehe die toolspezifischen Anleitungen unter Verwandte Workflows."
      ]
    },
    {
      "heading": "Wie ordnen Sie HTML-Regionen Komponenten zu?",
      "paragraphs": [
        "Lesen Sie die Rebuild-Ausgabe als **Regionsliste**: Header, Haupt-Landmarks, Aside, wiederholte Karten, Formularcluster. Benennen Sie Komponenten nach ihrer Funktion (`PricingCard`), nicht nach DOM-Tiefe. Ordnen Sie jede Schaltfläche einer Absicht zu: senden, navigieren, Modal öffnen.",
        "Geben Sie Datenabhängigkeiten pro Region an: „Feature-Grid-Elemente sind `{ title, description, iconName }[]` aus Mock-Daten.“ Geben Sie an, welche Zeichenketten für die Qualitätssicherung exakt mit der Referenz übereinstimmen müssen."
      ],
      "bullets": [
        "Eine Komponente pro visuellem Band auf der Referenz",
        "Props-Interface im ersten Prompt für datengesteuerte Abschnitte",
        "Verhaltenshinweise für Elemente, die in statischem HTML nicht sichtbar sind",
        "String-Fidelity-Liste für QA-kritische Beschriftungen"
      ]
    },
    {
      "heading": "Was sollten Sie überprüfen, bevor Sie den Klon als fertig bezeichnen?",
      "paragraphs": [
        "Vergleichen Sie die **Informationsarchitektur**: gleiche Anzahl primärer Navigationselemente, Abschnittsreihenfolge und Überschriftenebenen. Achten Sie auf erfundene **Geschäftslogik** – Preisstufen, gefälschte Metriken, Compliance-Badges – und löschen Sie diese, es sei denn, Sie haben absichtlich fiktive Haftungsausschlüsse hinzugefügt.",
        "Schärfen Sie Abbruchbedingungen mit [Prompt Engineering für KI-Codierungstools](/blog/prompt-engineering-ai-coding-tools). Kostenlose Erfassungen: [Kostenloser Website-Thumbnail & Homepage-Screenshot](/blog/full-page-website-screenshot-free). App Router Übergabe: [HTML zu Next.js Konvertierungs-Prompt](/blog/url-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Welche verwandten Workflows passen zu einem Web-App-Klon?",
      "paragraphs": [
        "Statischer Pfad: [URL zu HTML & CSS Prompt](/blog/url-to-html-css-prompt). Tokens: [Website-Designsystem kopieren](/blog/copy-website-design-system-ai). Vorlage: [Web-App-Klon-Prompt-Vorlage](/blog/web-app-clone-prompt-template). Zuerst Reverse Engineering: [Eine Website mit KI reverse-engineeren](/blog/reverse-engineer-website-with-ai).",
        "Tool-Pfade: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf oder Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini), [Lovable zu Next.js](/blog/lovable-to-nextjs-prompt). Mehr im [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Was bedeutet „Web-App-Klon“ oder „Website-Klon-Prompt“ hier?",
      "answer": "Es bedeutet, eine öffentliche URL in einen Rebuild-Prompt plus optionalen Full-Page-Screenshot umzuwandeln und dieses eingefrorene Briefing dann in Cursor, Copilot, v0, Lovable oder Bolt einzufügen – nicht das Modell aufzufordern, die Live-Site ununterstützt zu durchsuchen."
    },
    {
      "question": "Wie kopiere ich eine beliebige Benutzeroberfläche mit KI und einem Full-Page-Screenshot?",
      "answer": "Fügen Sie die öffentliche URL im Rebuild-Modus in LinkToPrompt ein, laden Sie den optionalen Full-Page-Screenshot herunter, sobald er erscheint, bearbeiten Sie Stack und Nicht-Ziele im Markdown und fügen Sie beides dann in Ihr KI-Codierungstool ein. Wenn die Erfassung fehlschlägt, fahren Sie mit dem Text-Prompt fort."
    },
    {
      "question": "Kann ich jede Benutzeroberfläche einer öffentlichen Web-App mit KI kopieren?",
      "answer": "Sie können einen strukturierten Rebuild-Prompt aus einer öffentlichen URL generieren und diesen als Spezifikationshilfe verwenden. LinkToPrompt liest nur öffentliches HTML; unverwechselbares Branding, Logos und geschützte Assets erfordern weiterhin Ihre eigenen Ersetzungen, es sei denn, Sie haben die Rechte dazu."
    },
    {
      "question": "Ist es legal, die Benutzeroberfläche einer anderen Website zu klonen?",
      "answer": "Öffentliches HTML hilft Ihnen, das Layout zum Lernen und Prototyping zu beschreiben. Urheberrecht, Markenrecht und Ausstattungsschutz gelten weiterhin für unverwechselbare Designs. Verwenden Sie Klone privat zum Üben oder mit Original-Branding, es sei denn, Sie haben die Erlaubnis."
    },
    {
      "question": "Warum wird meine JS-lastige App schlecht extrahiert?",
      "answer": "LinkToPrompt führt nicht die vollständige Browser-JavaScript-Umgebung aus. Verwenden Sie eine statische Marketing-URL, eine Dokumentationsseite oder fügen Sie manuellen Text für fehlende Bereiche hinzu."
    },
    {
      "question": "Sollte ich den Rebuild- oder Design-Modus für einen Web-App-Klon verwenden?",
      "answer": "Rebuild für Komponentenstruktur und Bildschirmbereiche; Design für Tokens und visuelle Hierarchie. Viele Teams führen beides aus und fassen die Abschnitte zu einem Master-Prompt zusammen."
    },
    {
      "question": "Kann ich stattdessen in reines HTML und CSS statt in React klonen?",
      "answer": "Ja. Verwenden Sie denselben LinkToPrompt-Export mit einem statischen HTML & CSS Stack-Header. Siehe den URL zu HTML & CSS Prompt-Leitfaden für Copy-Paste-Vorlagen."
    },
    {
      "question": "Liefert LinkToPrompt sowohl einen Prompt als auch einen Screenshot?",
      "answer": "Ja. Jeder Durchlauf erzeugt einen KI-bereiten Text-Prompt aus öffentlichem HTML. Ein Full-Page-Screenshot ist optional und wird neben dem Prompt angezeigt, wenn die Erfassung erfolgreich ist. Wenn der Screenshot fehlschlägt, funktioniert der Text-Prompt weiterhin."
    }
  ]
};

export default translation;
