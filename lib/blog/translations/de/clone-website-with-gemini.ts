import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website klonen mit Gemini / AI Studio (+ Screenshot)",
  "description": "Fügen Sie eine beliebige öffentliche URL ein, um einen Gemini- & Google AI Studio-Rebuild-Prompt plus optionalen Vollseiten-Screenshot zu erhalten – kostenlos, ohne Anmeldung. Der Text funktioniert weiterhin, falls die Aufnahme fehlschlägt.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "TL;DR: öffentliche URL → Gemini / AI Studio Prompt + optionaler Screenshot",
      "paragraphs": [
        "**Kurzfassung:** Fügen Sie eine beliebige öffentliche Website-URL in [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) ein, kopieren Sie den KI-bereiten Textprompt und optional den Vollseiten-Screenshot und bauen Sie dann einen Bildschirm in der **Gemini**-App, **Google AI Studio** oder **Gemini CLI** nach. Kostenlos, keine Anmeldung. Eine bloße Nachricht „Diese Seite klonen“ lässt das Modell raten; ein gefrorenes Briefing hält Beschriftungen und Layout verankert. Wenn der Screenshot fehlschlägt, funktioniert der **Textprompt weiterhin**.",
        "**LinkToPrompt** ist ein kostenloses Web-Tool, das eine öffentliche URL in einen KI-bereiten Textprompt aus extrahiertem öffentlichem HTML (über OpenAI) umwandelt, mit einem optionalen Vollseiten-Screenshot zur Anzeige/Download. Es speichert keine URLs, Prompts oder Screenshots serverseitig und führt keine JavaScript-lastigen SPAs vollständig aus. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet.",
        "Bevorzugen Sie einen IDE-Agenten? Siehe [Website klonen mit Cursor](/blog/clone-website-with-cursor). Brauchen Sie einen Next.js App Router Stack Header? Siehe [Website URL zu Next.js App Router Prompt](/blog/url-to-nextjs-prompt). Chat-Analyse zuerst: [Website zu ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Wiederverwendbares Gerüst: [Web-App-Klon-Prompt-Vorlage](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Urheberrecht und Marken: Rebuild-Muster, keine Markenassets",
      "paragraphs": [
        "Nutzen Sie eine Referenzseite, um **Layout und Informationsarchitektur** zu lernen – Abschnittsreihenfolge, Hierarchie, Interaktionsmuster – für Ihr eigenes Produkt. Verwenden Sie nicht die Logos, Marken, proprietären Illustrationen oder wortwörtlichen Marketingaussagen eines anderen Unternehmens, als wären sie Ihre eigenen.",
        "In der Praxis: Ersetzen Sie Markennamen und Produkt-CTAs durch Ihre eigenen Texte; halten Sie Drittanbieter-Assets aus der Produktion heraus; verwenden Sie Mock-Daten statt private oder authentifizierte Inhalte zu scrapen. LinkToPrompt liest nur **öffentliches HTML** und gewährt keine Rechte zur Wiederverwendung der Referenzseite.",
        "Wenn Sie üben, bauen Sie einen Bildschirm nach dem anderen nach und dokumentieren Sie, was Sie geändert haben. Diese Gewohnheit verhindert auch, dass Gemini in den „pixelperfekten Klon“-Modus wechselt, wenn Sie nur eine Ausgangskomposition brauchten."
      ],
      "bullets": [
        "Layout und Informationsarchitektur für Ihr Projekt oder Lernen nachbauen",
        "Vor dem Versand eigenes Branding, Texte und Bilder einsetzen",
        "Paywall-, Login-geschützte oder nicht öffentliche Seiten überspringen",
        "Eine öffentliche URL pro erstem Gemini-Durchlauf"
      ]
    },
    {
      "heading": "Schritt-für-Schritt: URL einfügen → Prompt (+ Screenshot) → Gemini",
      "paragraphs": [
        "**1. Wählen Sie einen öffentlichen Bildschirm.** Wählen Sie eine Marketingseite, Dokumentationsseite oder einfache Landing-URL, bei der Überschriften und CTAs im initialen HTML erscheinen. Stark client-gerenderte Shells extrahieren möglicherweise dünn, da LinkToPrompt JavaScript der Seite nicht vollständig ausführt.",
        "**2. Generieren in LinkToPrompt.** Öffnen Sie [/#tool](/#tool). Modus: **Diese Web-App neu aufbauen** für Regionen und CTAs oder **Design kopieren** für Farben und Typografie. Ziel: **Generic**, **ChatGPT** oder **Claude** (alle erzeugen ein einfügbares Briefing, dem Gemini folgen kann). Lassen Sie den optionalen Screenshot aktiviert, wenn Sie ein Bild anhängen möchten.",
        "**3. Bearbeiten Sie das Markdown.** Korrigieren Sie Produktnamen, kürzen Sie störende Footer-/Rechtstexte, fügen Sie Stack-Beschränkungen hinzu („Next.js App Router, TypeScript, Tailwind“) und listen Sie **Nicht-Ziele** auf (kein Auth, nur Mock-Daten). Speichern Sie die Datei an einem dauerhaften Ort – Notizen, Drive oder Ihr Repo.",
        "**4. Speichern Sie den Screenshot, wenn er erscheint.** Laden Sie das Vollseitenbild herunter. Falls die Aufnahme fehlschlägt, fahren Sie mit dem Textprompt fort und notieren Sie visuelle Unbekannte selbst – die Prompt-Generierung hängt nicht vom Screenshot ab.",
        "**5. Briefen Sie Gemini.** Fügen Sie in der Gemini-App, Google AI Studio oder Gemini CLI das bereinigte Markdown ein. Hängen Sie den Screenshot an, wenn die Oberfläche Bilder akzeptiert. Bitten Sie um einen kurzen Plan, der Regionen auf Dateien oder Komponenten abbildet, und setzen Sie ihn um. Erst Struktur, dann Feinschliff."
      ],
      "bullets": [
        "Bearbeitetes Markdown schlägt einmaliges Chat-Einfügen, das nicht wiederverwendbar ist",
        "Explizite Nicht-Ziele verhindern überraschende Backends",
        "Akzeptanzprüfungen basieren auf Strings im Prompt",
        "Screenshot optional; Text ist das Kernprodukt"
      ]
    },
    {
      "heading": "Gemini-App, Google AI Studio und Gemini CLI",
      "paragraphs": [
        "**Gemini-App** — Fügen Sie den LinkToPrompt-Rebuild-Abschnitt ein und hängen Sie den Vollseiten-Screenshot an, falls Ihr Chat Bilder unterstützt. Beginnen Sie mit Anweisungen: Behandeln Sie das Markdown als normativ für Beschriftungen und Abschnittsreihenfolge; verwenden Sie das Bild für Abstände und visuelles Gewicht; verbieten Sie das Erfinden von Testimonials, Metriken oder Preisen, die nicht im Text stehen.",
        "**Google AI Studio** — Nützlich, wenn Sie längere strukturierte Prompts, systemartige Anweisungen oder Iterationen über dasselbe Briefing in mehreren Durchläufen wünschen. Fügen Sie dasselbe bereinigte Markdown unter einer klaren Überschrift „Reference spec“ ein. Halten Sie möglichst einen Bildschirm pro Konversation, damit das Modell nicht unzusammenhängende Seiten vermischt.",
        "**Gemini CLI** — Wenn Sie vom Terminal aus an einem lokalen Projekt arbeiten, fügen Sie das Markdown in den CLI-Workflow ein, den Ihre Einrichtung unterstützt, und geben Sie Repo-Pfade an, die erstellt oder aktualisiert werden sollen. Exakte Flags und multimodales Verhalten hängen von der CLI-Version ab – verlassen Sie sich auf die aktuelle Google-Dokumentation, statt anzunehmen, dass das Anhängen von Bildern wie in der Web-UI funktioniert.",
        "Über alle Oberflächen hinweg halten Sie Ansprüche allgemein: Gemini kann UI-Code entwerfen, Komponentengrenzen vorschlagen und Texte verfeinern, wenn ein fundiertes Briefing vorliegt. Erfinden Sie keine Modellnamen, Kontextfenstergrößen oder nur-Plan-Features."
      ]
    },
    {
      "heading": "Copy-Paste-Brief, dem Gemini folgen kann",
      "paragraphs": [
        "Fügen Sie diesen Block nach Ihrem bereinigten LinkToPrompt-Export ein (oder integrieren Sie den Export unter „Reference spec“). Passen Sie Stack und Pfade an Ihr Projekt an.",
        "**Ziel** — Bauen Sie den einzelnen Referenzbildschirm als statische Demo mit Mock-Daten für mein Produkt nach. Stimmen Sie Abschnittsreihenfolge und primäre CTA-Beschriftungen mit der Referenzspezifikation überein. Erfinden Sie keine Preise, Testimonials, Bewertungen, Metriken oder Auszeichnungen.",
        "**Referenzspezifikation** — Fügen Sie hier das LinkToPrompt Rebuild (und optional Design Token) Markdown ein. Behandeln Sie es als normativ für Beschriftungen und Hierarchie.",
        "**Visuelle Referenz** — Falls ein Vollseiten-Screenshot angehängt ist, verwenden Sie ihn nur für Abstände, Ausrichtung und visuelles Gewicht. Bevorzugen Sie Textstrings aus dem Markdown, wenn sie von OCR-Vermutungen abweichen.",
        "**Stack** — Nennen Sie Framework, Sprache und Styling. Beispiel: Next.js App Router, TypeScript, Tailwind CSS. Für App Router-Dateigrenzen siehe [URL zu Next.js App Router Prompt](/blog/url-to-nextjs-prompt).",
        "**Nicht-Ziele** — Keine Authentifizierung, keine Live-APIs, keine Zahlungen, keine Kopie von Drittanbieter-Logos oder markenrechtlich geschützten Wortmarken in der UI.",
        "**Prozess** — (1) Komponenten skizzieren, (2) Struktur und Texte implementieren, (3) Abstände am Screenshot ausrichten, falls vorhanden, (4) anhalten und Abweichungen gegen die Akzeptanzliste zusammenfassen.",
        "**Akzeptanz-Checkliste** — Primäre Navigationsbeschriftungen stimmen mit der Spezifikation überein; Hero-H1 und primärer CTA stimmen überein; Abschnittszahl und Reihenfolge stimmen überein; keine erfundenen Statistiken oder Testimonials; nur eigenes Branding.",
        "Für ein längeres Ausfüllgerüst verwenden Sie [Web-App-Klon-Prompt: eine Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template). Für Stop-Bedingungen siehe [Prompt Engineering für AI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Tipps für eine gute Iterationsschleife",
      "paragraphs": [
        "Trennen Sie **Struktur**-Durchläufe von **visuellen** Durchläufen. Stimmen Sie zuerst Überschriften, CTAs und Kartenanzahl mit dem Markdown ab; passen Sie dann Abstände und Farben am Screenshot an. Beides in jeder Nachricht zu mischen, lädt zu Überarbeitungen eines funktionierenden Layouts ein.",
        "Behalten Sie eine Quelle der Wahrheit: die bearbeitete LinkToPrompt-Datei. Wenn Gemini abdriftet, fügen Sie nur den nicht übereinstimmenden Abschnitt ein und verweisen Sie auf Akzeptanzkriterien – „Primäres CTA-Label stimmt mit dem Prompt überein“, „Sidebar listet fünf Elemente aus dem Rebuild-Abschnitt“.",
        "Stop-Bedingungen sind wichtig. Definieren Sie „fertig“ bevor Sie starten: Navigationsbeschriftungen stimmen, Hero-H1 stimmt, Abschnittsreihenfolge stimmt, keine erfundenen Statistiken. Erweitern Sie diese Checkliste mit [Prompt Engineering für AI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
        "Ehrliche Produktgrenzen: LinkToPrompt liest nur öffentliches HTML; führt JavaScript-lastige Seiten nicht vollständig aus; speichert keine URLs, Prompts oder Screenshots serverseitig; OpenAI verarbeitet extrahierte Inhalte für den Textprompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet."
      ],
      "bullets": [
        "Wenn möglich, einen Bildschirm pro Generierung",
        "Planen → umsetzen → Checklisten-Differenzen prüfen",
        "Erst Struktur, dann Feinschliff",
        "Fakten aus dem Prompt vor Versand der Texte verifizieren"
      ]
    },
    {
      "heading": "Verwandte Workflows",
      "paragraphs": [
        "Bevorzugen Sie einen IDE-Agenten statt Chat? Siehe [Website klonen mit Cursor](/blog/clone-website-with-cursor) oder [Wie man eine Website mit GitHub Copilot klont](/blog/clone-website-with-github-copilot). Bevorzugen Sie Claude Code oder Windsurf? Siehe [Website klonen mit Claude Code](/blog/clone-website-with-claude-code).",
        "Zielen Sie auf Next.js App Router-Dateigrenzen? Siehe [Website URL zu Next.js App Router Prompt](/blog/url-to-nextjs-prompt). Brauchen Sie Chat-Analyse vor dem Rebuild? Siehe [Website zu Prompt für ChatGPT und Claude](/blog/website-to-prompt-chatgpt-claude). Bauen Sie in Lovable, Bolt oder v0? Siehe [Jede Website in Lovable, Bolt oder v0 Prompt verwandeln](/blog/website-to-lovable-bolt-v0-prompt).",
        "Starten Sie jederzeit neu über [das Homepage-Tool](/#tool) oder stöbern Sie im [Blog](/blog) für weitere Website-zu-Prompt-Anleitungen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kann Gemini stattdessen einfach die Live-URL öffnen?",
      "answer": "Sie können eine URL in den Chat einfügen, wenn Browsing- oder Fetch-Funktionen verfügbar sind, aber die Ergebnisse variieren je nach Produkt und Richtlinie. LinkToPrompt wandelt eine öffentliche URL in ein bearbeitetes Markdown-Briefing (und optional einen Screenshot) um, das Sie konsistent in Gemini-App, AI Studio oder CLI-Sitzungen wiederverwenden können."
    },
    {
      "question": "Muss der Screenshot unbedingt gelingen?",
      "answer": "Nein. LinkToPrompt generiert den Textprompt auch, wenn der Screenshot nicht verfügbar ist. Hängen Sie das Bild an, wenn Sie es haben; andernfalls fahren Sie mit dem Text fort und notieren visuelle Lücken selbst."
    },
    {
      "question": "Welchen LinkToPrompt-Modus soll ich für Gemini verwenden?",
      "answer": "Verwenden Sie Rebuild für Struktur und CTAs; Design für Tokens und visuelle Hierarchie; Context, wenn Sie nur Seitentext für Analyse benötigen. Viele Workflows führen Rebuild und Design aus und fügen die Abschnitte vor dem Einfügen in Gemini zusammen."
    },
    {
      "question": "Unterscheidet sich Google AI Studio von der Gemini-App für diesen Workflow?",
      "answer": "Beide können ein eingefügtes LinkToPrompt-Briefing akzeptieren. AI Studio wird oft für längere strukturierte Prompts und Iterationen verwendet; die Gemini-App ist praktisch für schnelle multimodale Chats, wenn Bildanhang verfügbar ist. Das Briefing und die Akzeptanz-Checkliste bleiben gleich."
    },
    {
      "question": "Ist das dasselbe wie das Kopieren des Brandings einer anderen Seite?",
      "answer": "Nein. Verwenden Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen nachzubauen. Ersetzen Sie Logos, Marken und markante Markenassets, sofern Sie keine Erlaubnis haben."
    },
    {
      "question": "Funktioniert das bei einer JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt JavaScript-lastige Seiten nicht vollständig aus, daher kann die Extraktion bei SPAs dünn ausfallen. Bevorzugen Sie eine statische Marketing- oder Dokumentations-URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie Gemini briefen."
    }
  ]
};

export default translation;
