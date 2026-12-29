import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Eine Website mit Windsurf oder Replit Agent klonen",
  "description": "Klonen Sie eine Website mit Windsurf Cascade oder Replit Agent: Fügen Sie eine URL in LinkToPrompt ein, kopieren Sie den Prompt (+ optionalen Screenshot) und iterieren Sie dann im Agenten.",
  "readingTime": "12 Min.",
  "sections": [
    {
      "heading": "Kurze Antwort: URL zu Prompt, dann Windsurf oder Replit Agent",
      "paragraphs": [
        "Um **eine Website mit Windsurf oder Replit Agent zu klonen** mithilfe eines URL-zu-Prompt-Workflows: Fügen Sie eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/) (oder [das Homepage-Tool](/#tool)) ein, kopieren Sie den generierten KI-bereiten Text-Prompt und den optionalen Vollbild-Screenshot, fügen Sie diese Artefakte dann in Windsurfs Cascade-Chat oder Replit Agent ein und iterieren Sie. Eine bloße Nachricht wie „diese Seite klonen“ lässt Agenten Labels und Layout erraten; ein festgelegtes Briefing hält sie auf dem Boden der Tatsachen.",
        "LinkToPrompt ruft öffentliches HTML ab, erstellt den Text-Prompt mit OpenAI und kann einen Vollbild-Screenshot von seiner Screenshot-API anzeigen. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet. Der Screenshot ist optional – wenn die Erfassung fehlschlägt, **funktioniert der Text-Prompt weiterhin**.",
        "Dieser Leitfaden konzentriert sich auf Windsurf Cascade und Replit Agent. Für Cursor-Datei-@-Erwähnungen siehe [So klonen Sie eine Website mit Cursor](/blog/clone-website-with-cursor). Für den GitHub Copilot Agent-Modus siehe [So klonen Sie eine Website mit GitHub Copilot](/blog/clone-website-with-github-copilot). Für Claude Code (und einen Windsurf-Überlappungspfad) siehe [So klonen Sie eine Website mit Claude Code](/blog/clone-website-with-claude-code). Für Lovable, Bolt und v0 siehe [Eine Website in einen Lovable, Bolt oder v0 Prompt umwandeln](/blog/website-to-lovable-bolt-v0-prompt). Für ein wiederverwendbares Gerüst siehe [Web-App-Klon-Prompt: Eine Kopier-Einfüge-Vorlage](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Urheberrecht und Marken: Muster neu erstellen, nicht Markenwerte",
      "paragraphs": [
        "Nutzen Sie eine Referenzseite, um **Layout und Informationsarchitektur** – Abschnittsreihenfolge, Hierarchie, Interaktionsmuster – für Ihr eigenes Produkt zu lernen. Verwenden Sie keine Logos, Marken, proprietären Illustrationen oder wörtlichen Marketingaussagen eines anderen Unternehmens, als wären sie Ihre eigenen.",
        "In der Praxis: Ersetzen Sie Markennamen und Produkt-CTAs durch Ihre eigenen Texte; halten Sie Drittanbieter-Assets aus der Produktion fern; verwenden Sie Mock-Daten anstelle des Scrapings privater oder authentifizierter Inhalte. LinkToPrompt liest nur **öffentliches HTML** und gewährt keine Rechte zur Wiederverwendung der Referenzseite.",
        "Wenn Sie üben, bauen Sie einen Bildschirm nach dem anderen neu auf und dokumentieren Sie, was Sie geändert haben. Diese Gewohnheit verhindert auch, dass Agenten in den „pixelgenauen Klon“-Modus wechseln, wenn Sie nur eine Ausgangskomposition benötigten."
      ],
      "bullets": [
        "Layout und IA für Ihr Projekt oder zum Lernen neu erstellen",
        "Vor der Veröffentlichung Ihr Branding, Ihre Texte und Bilder einfügen",
        "Paywall-, Nur-Login- oder nicht-öffentliche Seiten überspringen",
        "Eine öffentliche URL pro erstem Agenten-Durchlauf"
      ]
    },
    {
      "heading": "Schritt für Schritt: URL einfügen → Prompt (+ Screenshot) → Agent",
      "paragraphs": [
        "**1. Wählen Sie einen öffentlichen Bildschirm.** Wählen Sie eine Marketingseite, eine Dokumentationsseite oder eine einfache Landingpage-URL, bei der Überschriften und CTAs im anfänglichen HTML erscheinen. Stark clientseitig gerenderte Shells können nur spärlich extrahiert werden, da LinkToPrompt das Seiten-JavaScript nicht vollständig ausführt.",
        "**2. In LinkToPrompt generieren.** Öffnen Sie [/#tool](/#tool). Modus: **Diese Web-App neu erstellen** für Regionen und CTAs, oder **Das Design kopieren** für Farben und Typografie. Ziel: **Generisch** (oder Claude, wenn Sie eine Chat-ähnliche Formulierung bevorzugen). Lassen Sie den optionalen Screenshot aktiviert, wenn Sie planen, ein Bild im Agenten anzuhängen.",
        "**3. Markdown bearbeiten.** Produktnamen korrigieren, störende Fußzeilen/rechtliche Hinweise kürzen, Stack-Einschränkungen hinzufügen („Next.js App Router, TypeScript, Tailwind“ oder „Replit Web-App mit …“) und **Nicht-Ziele** auflisten (keine Authentifizierung, nur Mock-Daten). Speichern Sie es als Datei im Projekt, wenn das Tool ein Workspace-Dateisystem unterstützt.",
        "**4. Screenshot speichern, wenn er erscheint.** Laden Sie das Vollbild herunter. Wenn die Erfassung fehlschlägt, fahren Sie mit dem Text-Prompt fort und notieren Sie visuelle Unbekannte selbst – die Prompt-Generierung hängt nicht vom Screenshot ab.",
        "**5. Windsurf oder Replit Agent briefen.** Fügen Sie den bereinigten Prompt (und das Bild, wenn das Tool Bilder akzeptiert) ein oder hängen Sie ihn an. Bitten Sie um einen kurzen Plan, der Regionen Dateien zuordnet, und implementieren Sie ihn dann. Zuerst die Struktur, dann der Feinschliff."
      ],
      "bullets": [
        "Bearbeitetes Markdown ist besser als ein einmaliges Einfügen im Chat",
        "Explizite Nicht-Ziele verhindern überraschende Backends",
        "Akzeptanzprüfungen, die an Strings im Prompt gebunden sind",
        "Screenshot optional; Text ist das zentrale Ergebnis"
      ]
    },
    {
      "heading": "Windsurf Cascade: So läuft der Loop",
      "paragraphs": [
        "Öffnen Sie in Windsurf Ihr Projekt und verwenden Sie Cascade mit dem bereinigten Markdown (und optionalem Screenshot). Es ist besser, das Briefing im Repo abzulegen – zum Beispiel `references/page-spec.md` – damit Cascade einen stabilen Pfad lesen kann, anstatt bei jeder Runde eine lange Neueinfügung vornehmen zu müssen.",
        "Beginnen Sie mit einer reinen Planungsanfrage: Lesen Sie die Referenz, listen Sie Komponenten und Dateien auf, schreiben Sie noch keinen Code. Bestätigen Sie den Plan, dann implementieren Sie. Nachfolgeanfragen sollten präzise sein – „den H1-String in der Spezifikation anpassen“, „den Hero-Abstand an den Screenshot anpassen“ – nicht „die ganze Seite neu machen“.",
        "Wenn Cascade in Ihrer Sitzung keine Bilder anhängen kann, kopieren Sie zwei oder drei visuelle Notizen aus dem Screenshot in Aufzählungspunkte (Gefühl der Inhaltsbreite, Kartendichte, Hero-Zuschnitt) unter einer Überschrift „Visuelle Notizen“ im Markdown. Text allein reicht für den Anfang aus.",
        "Beschreiben Sie Windsurf nur als eine KI-Programmierumgebung mit einem Agenten-ähnlichen Chat (Cascade). Funktionen und UI-Bezeichnungen ändern sich im Laufe der Zeit; verlassen Sie sich auf die aktuellen Produktdokumente für genaue Schaltflächennamen."
      ]
    },
    {
      "heading": "Replit Agent: So läuft der Loop",
      "paragraphs": [
        "Öffnen Sie in einem Replit-Projekt den Agenten (oder den Agenten-ähnlichen Chat für Ihren Workspace) und fügen Sie den bereinigten LinkToPrompt-Export als erstes Briefing ein. Beginnen Sie mit Stack und Nicht-Zielen, die der gewünschten Struktur der Replit-App entsprechen – Sprache, Frameworks und „nur Mock-Daten“.",
        "Hängen Sie den Vollbild-Screenshot an oder laden Sie ihn hoch, wenn die Agenten-Benutzeroberfläche in Ihrer Sitzung Bilder akzeptiert. Sagen Sie ihm, dass das Markdown für Text und Abschnittsreihenfolge maßgeblich ist; das Bild für Abstände und visuelles Gewicht; erfinden Sie keine Preise, Testimonials oder Metriken, die nicht im Prompt enthalten sind.",
        "Bitten Sie um einen Abschnittsplan vor der Generierung, wenn der Agent einen Planungsschritt anbietet. Nach dem ersten Durchlauf antworten Sie mit einer Checkliste der Abweichungen vom Prompt, anstatt mit einem vagen „mach es ähnlicher“. Iterieren Sie an einem Bildschirm, bis die Akzeptanzprüfungen bestanden sind.",
        "Beschreiben Sie Replit Agent nur allgemein als einen KI-Assistenten im Workspace, der Projektdateien bearbeiten kann. Genaue Panel-Namen und Fähigkeiten variieren; überprüfen Sie die aktuellen Replit-Dokumente für Ihren Plan."
      ]
    },
    {
      "heading": "Tipps für einen guten Iterations-Loop",
      "paragraphs": [
        "Trennen Sie **Struktur**-Durchläufe von **visuellen** Durchläufen. Gleichen Sie zuerst Überschriften, CTAs und Kartenanzahlen mit dem Markdown ab; passen Sie dann Abstände und Farben anhand des Screenshots an. Das Mischen beider in jeder Nachricht führt zu Neuschreibungen des funktionierenden Layouts.",
        "Halten Sie eine einzige Quelle der Wahrheit: die bearbeitete LinkToPrompt-Datei. Wenn der Agent abweicht, fügen Sie nur den nicht übereinstimmenden Abschnitt ein und zitieren Sie Akzeptanzkriterien – „Primäres CTA-Label stimmt mit dem Prompt überein“, „Sidebar hat fünf Elemente, die im Abschnitt zum Neuaufbau aufgeführt sind.“",
        "Stoppbedingungen sind wichtig. Definieren Sie „fertig“, bevor Sie beginnen: Navigationslabels stimmen überein, Hero H1 stimmt überein, Abschnittsreihenfolge stimmt überein, keine erfundenen Statistiken. Erweitern Sie diese Checkliste mit [Prompt Engineering für KI-Codierungstools](/blog/prompt-engineering-ai-coding-tools).",
        "Ehrliche Produktgrenzen: LinkToPrompt liest nur öffentliches HTML; führt JavaScript-lastige Seiten nicht vollständig aus; speichert keine URLs, Prompts oder Screenshots serverseitig; OpenAI verarbeitet extrahierte Inhalte für den Text-Prompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet."
      ],
      "bullets": [
        "Ein Bildschirm pro Generierung, wenn möglich",
        "Planen → implementieren → Checklisten-Differenzen",
        "Zuerst Struktur, dann Feinschliff",
        "Fakten aus dem Prompt überprüfen, bevor der Text veröffentlicht wird"
      ]
    },
    {
      "heading": "Verwandte Workflows",
      "paragraphs": [
        "Benötigen Sie Cursor-spezifische @-Erwähnungsgewohnheiten? Siehe [So klonen Sie eine Website mit Cursor](/blog/clone-website-with-cursor). Bevorzugen Sie GitHub Copilot in VS Code? Siehe [So klonen Sie eine Website mit GitHub Copilot](/blog/clone-website-with-github-copilot). Bevorzugen Sie Claude Code mit einem gemeinsamen Windsurf-Pfad? Siehe [So klonen Sie eine Website mit Claude Code](/blog/clone-website-with-claude-code).",
        "Bauen Sie stattdessen in Lovable, Bolt oder v0? Siehe [Eine Website in einen Lovable, Bolt oder v0 Prompt umwandeln](/blog/website-to-lovable-bolt-v0-prompt). Möchten Sie ein Ausfüll-Skelett vor jedem Agenten? Siehe [Web-App-Klon-Prompt: Eine Kopier-Einfüge-Vorlage](/blog/web-app-clone-prompt-template).",
        "Beginnen Sie jederzeit erneut mit [dem Homepage-Tool](/#tool) oder durchsuchen Sie den [Blog](/blog) für weitere Website-zu-Prompt-Anleitungen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Können Windsurf oder Replit Agent stattdessen einfach die Live-URL öffnen?",
      "answer": "Sie können eine URL in den Chat einfügen, aber Agenten benötigen immer noch eine zuverlässige Seitenbeschreibung. LinkToPrompt wandelt eine öffentliche URL in ein bearbeitetes Markdown-Briefing (und optionalen Screenshot) um, das Sie über mehrere Sitzungen hinweg wiederverwenden können."
    },
    {
      "question": "Muss der Screenshot erfolgreich sein?",
      "answer": "Nein. LinkToPrompt generiert den Text-Prompt auch dann, wenn der Screenshot nicht verfügbar ist. Hängen Sie das Bild an, wenn Sie es haben; fahren Sie andernfalls mit dem Text fort und notieren Sie visuelle Lücken selbst."
    },
    {
      "question": "Welchen LinkToPrompt-Modus sollte ich für Windsurf oder Replit Agent verwenden?",
      "answer": "Verwenden Sie „Rebuild“ für Struktur und CTAs; „Design“ für Token und visuelle Hierarchie. Viele Workflows führen beide aus und fassen die Abschnitte in einer Referenzdatei zusammen, bevor sie den Agenten anweisen."
    },
    {
      "question": "Ist das dasselbe wie das Kopieren des Brandings einer anderen Website?",
      "answer": "Nein. Verwenden Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen neu aufzubauen. Ersetzen Sie Logos, Marken und unverwechselbare Markenwerte, es sei denn, Sie haben die Erlaubnis dazu."
    },
    {
      "question": "Funktioniert das auch bei einer JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, daher können SPAs nur spärlich extrahiert werden. Bevorzugen Sie eine statische Marketing- oder Dokumentations-URL, oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie den Agenten briefen."
    }
  ]
};

export default translation;
