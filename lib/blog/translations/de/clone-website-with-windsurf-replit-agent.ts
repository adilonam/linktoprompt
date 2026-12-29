import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Eine Website mit Windsurf oder Replit Agent klonen",
  "description": "Klonen Sie eine Website mit Windsurf Cascade oder Replit Agent: URL in LinkToPrompt einfügen, Prompt (+ optionaler Screenshot) kopieren und dann im Agent iterieren.",
  "readingTime": "12 Min.",
  "sections": [
    {
      "heading": "Kurzfassung: URL zum Prompt, dann Windsurf oder Replit Agent",
      "paragraphs": [
        "Um **eine Website mit Windsurf oder Replit Agent zu klonen** und dabei einen URL-zu-Prompt-Workflow zu verwenden: Fügen Sie eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/) (oder [das Homepage-Tool](/#tool)) ein, kopieren Sie den generierten KI-bereiten Textprompt und optionalen Vollseiten-Screenshot, und fügen Sie diese Artefakte dann in Windsurfs Cascade-Chat oder Replit Agent ein, um zu iterieren. Eine einfache Nachricht wie „klone diese Seite“ lässt die Agenten Labels und Layout erraten; ein festes Briefing hält sie auf Kurs.",
        "LinkToPrompt lädt öffentliches HTML, erstellt den Textprompt mit OpenAI und kann einen Vollseiten-Screenshot über seine Screenshot-API anzeigen. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet. Der Screenshot ist optional – wenn die Aufnahme fehlschlägt, funktioniert der **Textprompt trotzdem**.",
        "Diese Anleitung konzentriert sich auf Windsurf Cascade und Replit Agent. Für Cursor-Datei-@-Erwähnungen siehe [Wie man eine Website mit Cursor klont](/blog/clone-website-with-cursor). Für den GitHub Copilot Agent-Modus siehe [Wie man eine Website mit GitHub Copilot klont](/blog/clone-website-with-github-copilot). Für Claude Code (und einen Windsurf-Überlappungspfad) siehe [Wie man eine Website mit Claude Code klont](/blog/clone-website-with-claude-code). Für Lovable, Bolt und v0 siehe [Eine Website in einen Lovable-, Bolt- oder v0-Prompt verwandeln](/blog/website-to-lovable-bolt-v0-prompt). Für ein wiederverwendbares Grundgerüst siehe [Web-App-Klon-Prompt: eine Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Urheberrecht und Marken: Muster nachbauen, keine Markenassets",
      "paragraphs": [
        "Nutzen Sie eine Referenzseite, um **Layout und Informationsarchitektur** zu lernen – Abschnittsreihenfolge, Hierarchie, Interaktionsmuster – für Ihr eigenes Produkt. Versenden Sie nicht die Logos, Marken, proprietären Illustrationen oder wortwörtlichen Marketingaussagen eines anderen Unternehmens, als wären sie Ihre eigenen.",
        "In der Praxis: Ersetzen Sie Markennamen und Produkt-CTAs durch Ihre eigenen Texte; halten Sie Drittanbieter-Assets aus der Produktion fern; verwenden Sie Mock-Daten statt private oder authentifizierte Inhalte zu scrapen. LinkToPrompt liest nur **öffentliches HTML** und gewährt keine Rechte zur Wiederverwendung der Referenzseite.",
        "Wenn Sie üben, bauen Sie jeweils einen Bildschirm nach und dokumentieren, was Sie geändert haben. Diese Gewohnheit verhindert auch, dass Agenten in den „pixelperfekten Klon“-Modus verfallen, wenn Sie nur eine Startkomposition brauchten."
      ],
      "bullets": [
        "Layout und Informationsarchitektur für Ihr Projekt oder zum Lernen nachbauen",
        "Vor dem Versand eigene Marken, Texte und Bilder einsetzen",
        "Bezahlte, login-geschützte oder nicht öffentliche Seiten überspringen",
        "Pro erstem Agent-Durchlauf eine öffentliche URL"
      ]
    },
    {
      "heading": "Schritt-für-Schritt: URL einfügen → Prompt (+ Screenshot) → Agent",
      "paragraphs": [
        "**1. Wählen Sie einen öffentlichen Bildschirm.** Wählen Sie eine Marketingseite, Dokumentationsseite oder einfache Landing-URL, bei der Überschriften und CTAs im initialen HTML erscheinen. Stark client-gerenderte Shells können dünn extrahieren, da LinkToPrompt die Seiten-JavaScript nicht vollständig ausführt.",
        "**2. Generieren in LinkToPrompt.** Öffnen Sie [/#tool](/#tool). Modus: **Diese Web-App neu aufbauen** für Regionen und CTAs oder **Design kopieren** für Farben und Typografie. Ziel: **Generisch** (oder Claude, wenn Sie eine Chat-ähnliche Einrahmung bevorzugen). Lassen Sie den optionalen Screenshot aktiviert, wenn Sie planen, im Agent ein Bild anzuhängen.",
        "**3. Bearbeiten Sie das Markdown.** Korrigieren Sie Produktnamen, kürzen Sie störende Fußzeilen-/Rechtstexte, fügen Sie Stack-Beschränkungen hinzu („Next.js App Router, TypeScript, Tailwind“ oder „Replit Web-App mit …“) und listen Sie **Nicht-Ziele** auf (kein Auth, nur Mock-Daten). Speichern Sie die Datei im Projekt, wenn das Tool ein Workspace-Dateisystem unterstützt.",
        "**4. Speichern Sie den Screenshot, wenn er erscheint.** Laden Sie das Vollseitenbild herunter. Wenn die Aufnahme fehlschlägt, fahren Sie mit dem Textprompt fort und notieren Sie visuelle Unbekannte selbst – die Prompt-Erstellung hängt nicht vom Screenshot ab.",
        "**5. Briefen Sie Windsurf oder Replit Agent.** Fügen Sie den bereinigten Prompt (und das Bild, wenn das Tool Bilder akzeptiert) ein oder hängen Sie ihn an. Bitten Sie um einen kurzen Plan, der Regionen auf Dateien abbildet, und setzen Sie ihn dann um. Erst Struktur, dann Feinschliff."
      ],
      "bullets": [
        "Bearbeitetes Markdown schlägt einmaliges Chat-Einfügen",
        "Explizite Nicht-Ziele verhindern unerwartete Backends",
        "Abnahmekriterien an Strings im Prompt gebunden",
        "Screenshot optional; Text ist das Kernprodukt"
      ]
    },
    {
      "heading": "Windsurf Cascade: So läuft die Schleife",
      "paragraphs": [
        "Öffnen Sie in Windsurf Ihr Projekt und verwenden Sie Cascade mit dem bereinigten Markdown (und optionalem Screenshot). Legen Sie das Briefing idealerweise im Repo ab – zum Beispiel `references/page-spec.md` – damit Cascade einen stabilen Pfad lesen kann, statt bei jedem Schritt lang neu einzufügen.",
        "Beginnen Sie mit einer reinen Plan-Anfrage: Lesen Sie die Referenz, listen Sie Komponenten und Dateien auf, schreiben Sie noch keinen Code. Bestätigen Sie den Plan, dann implementieren Sie. Folgeanfragen sollten gezielt sein – „Stimme den H1-Text mit der Spezifikation ab“, „verkleinere den Abstand im Hero, um dem Screenshot zu entsprechen“ – nicht „mach die ganze Seite neu“.",
        "Falls Cascade in Ihrer Sitzung keine Bilder anhängen kann, kopieren Sie zwei oder drei visuelle Notizen aus dem Screenshot als Aufzählungspunkte (Inhaltsbreite, Kartendichte, Hero-Zuschnitt) unter eine Überschrift „Visuelle Notizen“ im Markdown. Text allein reicht zum Start.",
        "Beschreiben Sie Windsurf nur als KI-Coding-Umgebung mit agentenartigem Chat (Cascade). Funktionen und UI-Bezeichnungen ändern sich mit der Zeit; verlassen Sie sich auf die aktuellen Produktdokumentationen für genaue Button-Namen."
      ]
    },
    {
      "heading": "Replit Agent: So läuft die Schleife",
      "paragraphs": [
        "Öffnen Sie in einem Replit-Projekt den Agent (oder agentenartigen Chat für Ihren Workspace) und fügen Sie den bereinigten LinkToPrompt-Export als erstes Briefing ein. Beginnen Sie mit Stack und Nicht-Zielen, die zur gewünschten Struktur der Replit-App passen – Sprache, Frameworks und „nur Mock-Daten“.",
        "Hängen Sie den Vollseiten-Screenshot an oder laden Sie ihn hoch, wenn die Agent-Oberfläche in Ihrer Sitzung Bilder akzeptiert. Sagen Sie, dass das Markdown bei Text und Abschnittsreihenfolge gewinnt; das Bild bei Abständen und visueller Gewichtung; erfinden Sie keine Preise, Testimonials oder Metriken, die nicht im Prompt stehen.",
        "Bitten Sie um einen Abschnittsplan vor der Generierung, wenn der Agent einen Planungsschritt anbietet. Nach dem ersten Durchlauf antworten Sie mit einer Checkliste der Abweichungen zum Prompt statt mit einem vagen „mach es näher dran“. Iterieren Sie so lange an einem Bildschirm, bis die Abnahmekriterien erfüllt sind.",
        "Beschreiben Sie Replit Agent nur allgemein als KI-Assistent im Workspace, der Projektdateien bearbeiten kann. Exakte Panel-Namen und Fähigkeiten variieren; prüfen Sie die aktuellen Replit-Dokumentationen für Ihren Plan."
      ]
    },
    {
      "heading": "Tipps für eine gute Iterationsschleife",
      "paragraphs": [
        "Trennen Sie **Struktur**-Durchläufe von **visuellen** Durchläufen. Stimmen Sie zuerst Überschriften, CTAs und Kartenanzahl mit dem Markdown ab; passen Sie dann Abstände und Farben am Screenshot an. Beides in jeder Nachricht zu mischen lädt zu Überarbeitungen funktionierender Layouts ein.",
        "Bewahren Sie eine einzige Wahrheit: die bearbeitete LinkToPrompt-Datei. Wenn der Agent abdriftet, fügen Sie nur den abweichenden Abschnitt ein und nennen Sie Abnahmekriterien – „Primärer CTA-Text stimmt mit dem Prompt überein“, „Sidebar listet fünf Elemente aus dem Rebuild-Abschnitt“.",
        "Stop-Bedingungen sind wichtig. Definieren Sie „fertig“ bevor Sie starten: Navigationsbeschriftungen stimmen, Hero-H1 stimmt, Abschnittsreihenfolge stimmt, keine erfundenen Statistiken. Erweitern Sie diese Checkliste mit [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
        "Ehrliche Produktgrenzen: LinkToPrompt liest nur öffentliches HTML; führt JavaScript-lastige Seiten nicht vollständig aus; speichert URLs, Prompts oder Screenshots nicht serverseitig; OpenAI verarbeitet extrahierte Inhalte für den Textprompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet."
      ],
      "bullets": [
        "Pro Generierung ein Bildschirm, wenn möglich",
        "Planen → umsetzen → Checklisten-Differenzen",
        "Zuerst Struktur, dann Feinschliff",
        "Fakten aus dem Prompt vor Versand prüfen"
      ]
    },
    {
      "heading": "Verwandte Workflows",
      "paragraphs": [
        "Brauchen Sie Cursor-spezifische @-Erwähnungs-Gewohnheiten? Siehe [Wie man eine Website mit Cursor klont](/blog/clone-website-with-cursor). Bevorzugen Sie GitHub Copilot in VS Code? Siehe [Wie man eine Website mit GitHub Copilot klont](/blog/clone-website-with-github-copilot). Bevorzugen Sie Claude Code mit einem gemeinsamen Windsurf-Pfad? Siehe [Wie man eine Website mit Claude Code klont](/blog/clone-website-with-claude-code).",
        "Bauen Sie stattdessen in Lovable, Bolt oder v0? Siehe [Eine Website in einen Lovable-, Bolt- oder v0-Prompt verwandeln](/blog/website-to-lovable-bolt-v0-prompt). Möchten Sie ein ausfüllbares Grundgerüst vor jedem Agenten? Siehe [Web-App-Klon-Prompt: eine Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template).",
        "Starten Sie jederzeit neu über [das Homepage-Tool](/#tool) oder stöbern Sie im [Blog](/blog) für weitere Website-zu-Prompt-Anleitungen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kann Windsurf oder Replit Agent stattdessen einfach die Live-URL öffnen?",
      "answer": "Sie können eine URL in den Chat einfügen, aber Agenten benötigen trotzdem eine verlässliche Seitenbeschreibung. LinkToPrompt verwandelt eine öffentliche URL in ein bearbeitetes Markdown-Briefing (und optionalen Screenshot), das Sie über Sitzungen hinweg wiederverwenden können."
    },
    {
      "question": "Muss der Screenshot unbedingt gelingen?",
      "answer": "Nein. LinkToPrompt erzeugt den Textprompt auch, wenn der Screenshot nicht verfügbar ist. Fügen Sie das Bild an, wenn Sie es haben; ansonsten fahren Sie mit dem Text fort und notieren visuelle Lücken selbst."
    },
    {
      "question": "Welchen LinkToPrompt-Modus soll ich für Windsurf oder Replit Agent verwenden?",
      "answer": "Verwenden Sie Rebuild für Struktur und CTAs; Design für Tokens und visuelle Hierarchie. Viele Workflows führen beide aus und fassen die Abschnitte vor dem Prompten des Agenten in einer Referenzdatei zusammen."
    },
    {
      "question": "Ist das dasselbe wie das Kopieren der Markenidentität einer anderen Seite?",
      "answer": "Nein. Nutzen Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen neu aufzubauen. Ersetzen Sie Logos, Marken und charakteristische Markenassets, sofern Sie keine Erlaubnis haben."
    },
    {
      "question": "Funktioniert das bei einer JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, daher kann die Extraktion bei SPAs dünn ausfallen. Bevorzugen Sie eine statische Marketing- oder Dokumentations-URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie den Agenten briefen."
    }
  ]
};

export default translation;
