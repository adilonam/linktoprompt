import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Wie man eine Website mit GitHub Copilot (Agentenmodus) klont",
  "description": "Klonen Sie eine Website mit dem GitHub Copilot Agentenmodus in VS Code: URL in LinkToPrompt einfügen, Prompt (+ optionaler Screenshot) kopieren und dann mit Copilot iterieren.",
  "readingTime": "12 Min.",
  "sections": [
    {
      "heading": "Kurze Antwort: URL zu Prompt, dann Copilot Agentenmodus",
      "paragraphs": [
        "Um eine **Website mit GitHub Copilot (Agentenmodus)** über einen URL-zu-Prompt-Workflow zu klonen: Fügen Sie eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/) (oder [das Homepage-Tool](/#tool)) ein, kopieren Sie den generierten KI-bereiten Textprompt und optionalen Vollseiten-Screenshot und übergeben Sie diese Artefakte dann an Copilot im **Agentenmodus** in VS Code, um zu iterieren. Ein bloßes „klone diese Seite“-Chat lässt den Agenten Labels und Layout erraten; ein festes Briefing hält ihn auf Kurs.",
        "LinkToPrompt ruft öffentliches HTML ab, erstellt den Textprompt mit OpenAI und kann einen Vollseiten-Screenshot über seine Screenshot-API anzeigen. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet. Der Screenshot ist optional – falls die Aufnahme fehlschlägt, funktioniert der **Textprompt weiterhin**.",
        "Diese Anleitung konzentriert sich auf den GitHub Copilot Agentenmodus in VS Code. Für Cursor-Datei-@-Erwähnungen siehe [Cursor clone prompt](/blog/clone-website-with-cursor). Für Claude Code siehe [Wie man eine Website mit Claude Code klont](/blog/clone-website-with-claude-code). Für Windsurf oder Replit Agent siehe [Website klonen mit Windsurf oder Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Für Gemini / Google AI Studio siehe [Website klonen mit Gemini](/blog/clone-website-with-gemini). Für ein wiederverwendbares Grundgerüst siehe [Web app clone prompt: eine Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template). Checkliste: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Lovable/Bolt/v0 → App Router: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt). Modernisieren Sie Ihre eigene Seite? Siehe [Redesign your website with AI](/blog/redesign-website-with-ai-prompt). Grundlagen der Extraktion: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Urheberrecht und Marken: Muster nachbauen, keine Markenassets",
      "paragraphs": [
        "Nutzen Sie eine Referenzseite, um **Layout und Informationsarchitektur** zu lernen – Abschnittsreihenfolge, Hierarchie, Interaktionsmuster – für Ihr eigenes Produkt. Verwenden Sie nicht die Logos, Marken, proprietären Illustrationen oder wortwörtlichen Marketingaussagen eines anderen Unternehmens, als wären sie Ihre eigenen.",
        "In der Praxis: Ersetzen Sie Markennamen und Produkt-CTAs durch Ihre eigenen Texte; halten Sie Drittanbieter-Assets aus der Produktion fern; verwenden Sie Mock-Daten statt private oder authentifizierte Inhalte zu scrapen. LinkToPrompt liest nur **öffentliches HTML** und gewährt keine Rechte zur Wiederverwendung der Referenzseite.",
        "Wenn Sie üben, bauen Sie jeweils einen Bildschirm nach und dokumentieren Sie Ihre Änderungen. Diese Gewohnheit verhindert auch, dass Agenten in den „pixelperfekten Klon“-Modus verfallen, wenn Sie nur eine Startkomposition brauchten."
      ],
      "bullets": [
        "Layout und Informationsarchitektur für Ihr Projekt oder Lernen nachbauen",
        "Vor dem Versand Branding, Texte und Bilder austauschen",
        "Paywall-geschützte, loginpflichtige oder nicht öffentliche Seiten überspringen",
        "Eine öffentliche URL pro erstem Agenten-Durchlauf"
      ]
    },
    {
      "heading": "Schritt-für-Schritt: URL einfügen → Prompt (+ Screenshot) → Copilot",
      "paragraphs": [
        "**1. Wählen Sie einen öffentlichen Bildschirm.** Wählen Sie eine Marketingseite, Dokumentationsseite oder einfache Landing-URL, bei der Überschriften und CTAs im initialen HTML erscheinen. Stark client-gerenderte Shells können dünn extrahieren, da LinkToPrompt die Seiten-JavaScript nicht vollständig ausführt.",
        "**2. Generieren in LinkToPrompt.** Öffnen Sie [/#tool](/#tool). Modus: **Diese Web-App nachbauen** für Regionen und CTAs oder **Design kopieren** für Farben und Typografie. Ziel: **Cursor** oder **Generic** (beide funktionieren als coding-orientierte Briefings). Lassen Sie den optionalen Screenshot aktiviert, wenn Sie planen, ein Bild im Chat anzuhängen.",
        "**3. Markdown bearbeiten.** Korrigieren Sie Produktnamen, kürzen Sie störende Footer-/Rechtstexte, fügen Sie Stack-Einschränkungen hinzu („Next.js App Router, TypeScript, Tailwind“) und listen Sie **Nicht-Ziele** auf (kein Auth, nur Mock-Daten). Speichern Sie die Datei im Repo – z. B. `references/page-spec.md`.",
        "**4. Screenshot speichern, wenn er erscheint.** Laden Sie das Vollseitenbild herunter (z. B. `references/page.png`). Falls die Aufnahme fehlschlägt, fahren Sie mit dem Textprompt fort und notieren Sie visuelle Unbekannte selbst – die Prompt-Erstellung hängt nicht vom Screenshot ab.",
        "**5. Briefen Sie Copilot im Agentenmodus.** Öffnen Sie in VS Code Copilot Chat, wechseln Sie im Modus-Dropdown zu **Agent**, hängen Sie das bereinigte Markdown an oder referenzieren Sie es mit `#` (und das Bild, wenn Ihr Setup Bilder akzeptiert), bitten Sie um einen kurzen Plan, der Regionen auf Dateien abbildet, und implementieren Sie dann. Erst Struktur, dann Feinschliff."
      ],
      "bullets": [
        "Bearbeitetes Markdown in Git schlägt einmaliges Chat-Einfügen",
        "Explizite Nicht-Ziele verhindern überraschende Backends",
        "Akzeptanzprüfungen an Strings im Prompt gebunden",
        "Screenshot optional; Text ist das Kernprodukt"
      ]
    },
    {
      "heading": "GitHub Copilot Agentenmodus: So läuft die Schleife",
      "paragraphs": [
        "Öffnen Sie in VS Code die Copilot Chat-Ansicht und wählen Sie **Agent** im Agenten-/Modus-Dropdown (Bezeichnungen können sich ändern; prüfen Sie die aktuellen GitHub Copilot-Dokumente, falls Ihre UI abweicht). Der Agentenmodus ist für mehrstufige Arbeit konzipiert: Er kann den Workspace durchsuchen, Dateiänderungen vorschlagen und Terminalbefehle ausführen, die Sie genehmigen, bis die Aufgabe erledigt ist oder Sie ihn umleiten.",
        "Legen Sie das Briefing möglichst im Repo ab, damit Copilot einen stabilen Pfad lesen kann. Hängen Sie `references/page-spec.md` mit `#file` / Dateien hinzufügen an oder ziehen Sie die Datei in den Chat. Teilen Sie Copilot mit, dass das Markdown normativ für **Labels und Abschnittsreihenfolge** ist; der Screenshot (falls angehängt) ist normativ für **Abstände und visuelles Gewicht**; erfinden Sie keine Testimonials, Metriken oder Preise, die im Text nicht vorhanden sind.",
        "Beginnen Sie mit einer reinen Plan-Anfrage, wenn Sie Kontrolle wollen: Lesen Sie die Referenz, listen Sie Komponenten und Dateien auf, schreiben Sie noch keinen Code. Bestätigen Sie den Plan, dann bitten Sie um die Umsetzung. Folgeanfragen sollten gezielt sein – „Stimme die H1-Zeichenkette mit der Spezifikation ab“, „verkleinere den Hero-Abstand passend zum Screenshot“ – nicht „mach die ganze Seite neu“. ",
        "Während der Agent arbeitet, können Sie mit Folgeanfragen steuern, Terminalbefehle genehmigen oder ablehnen und unerwünschte Änderungen rückgängig machen. Behandeln Sie den Agentenmodus interaktiv: Iterieren Sie, statt einen perfekten ersten Durchlauf zu erwarten.",
        "Beschreiben Sie Copilot nur allgemein als GitHubs KI-Coding-Assistent mit einem agentenartigen Chat in der IDE. Exakte Panelnamen, Modell-Auswahlen und Bildanhang-Unterstützung variieren je nach Version und Plan – verlassen Sie sich auf aktuelle Produktdokumentationen für Button-Bezeichnungen."
      ]
    },
    {
      "heading": "Tipps für eine gute Iterationsschleife",
      "paragraphs": [
        "Trennen Sie **Struktur**-Durchläufe von **visuellen** Durchläufen. Stimmen Sie zuerst Überschriften, CTAs und Kartenanzahl auf das Markdown ab; passen Sie dann Abstände und Farben am Screenshot an. Beides in jeder Nachricht zu mischen lädt zu Überarbeitungen eines funktionierenden Layouts ein.",
        "Behalten Sie eine einzige Quelle der Wahrheit: die bearbeitete LinkToPrompt-Datei. Wenn der Agent abdriftet, fügen Sie nur den nicht passenden Abschnitt ein und zitieren Sie Akzeptanzkriterien – „Primärer CTA-Label stimmt mit dem Prompt überein“, „Sidebar listet fünf Elemente im Nachbau-Abschnitt“.",
        "Stop-Bedingungen sind wichtig. Definieren Sie „fertig“ bevor Sie starten: Navigationslabels stimmen, Hero-H1 stimmt, Abschnittsreihenfolge stimmt, keine erfundenen Statistiken. Erweitern Sie diese Checkliste mit [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
        "Ehrliche Produktgrenzen: LinkToPrompt liest nur öffentliches HTML; führt JavaScript-lastige Seiten nicht vollständig aus; speichert URLs, Prompts oder Screenshots nicht serverseitig; OpenAI verarbeitet extrahierte Inhalte für den Textprompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet."
      ],
      "bullets": [
        "Wenn möglich, eine Seite pro Generierung",
        "Planen → umsetzen → Checklisten-Diffs",
        "Erst Struktur, dann Feinschliff",
        "Fakten aus dem Prompt vor Versand der Texte verifizieren"
      ]
    },
    {
      "heading": "Verwandte Workflows",
      "paragraphs": [
        "Bevorzugen Sie Cursor-spezifische @-Erwähnungs-Gewohnheiten? Siehe [Wie man eine Website mit Cursor klont](/blog/clone-website-with-cursor). Bevorzugen Sie Claude Code oder Windsurf? Siehe [Wie man eine Website mit Claude Code klont](/blog/clone-website-with-claude-code) und [Website klonen mit Windsurf oder Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Bevorzugen Sie Gemini? Siehe [Website klonen mit Gemini](/blog/clone-website-with-gemini).",
        "Bauen Sie in Lovable, Bolt oder v0? Siehe [Turn a website into a Lovable, Bolt or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Möchten Sie ein ausfüllbares Grundgerüst vor jedem Agenten? Siehe [Web app clone prompt: eine Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template). Stop-Bedingungen: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
        "Starten Sie jederzeit neu vom [Homepage-Tool](/#tool) oder stöbern Sie im [Blog](/blog) für weitere Website-zu-Prompt-Anleitungen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kann Copilot stattdessen einfach die Live-URL öffnen?",
      "answer": "Sie können eine URL in den Chat einfügen, aber Agenten benötigen weiterhin eine verlässliche Seitenbeschreibung. LinkToPrompt verwandelt eine öffentliche URL in ein bearbeitetes Markdown-Briefing (und optional einen Screenshot), das Sie in Git versionieren und konsistent anhängen können."
    },
    {
      "question": "Muss der Screenshot unbedingt gelingen?",
      "answer": "Nein. LinkToPrompt generiert den Textprompt auch, wenn der Screenshot nicht verfügbar ist. Hängen Sie das Bild an, wenn Sie es haben; andernfalls fahren Sie mit dem Text fort und notieren visuelle Lücken selbst."
    },
    {
      "question": "Welchen LinkToPrompt-Modus soll ich für den Copilot Agentenmodus verwenden?",
      "answer": "Verwenden Sie Rebuild für Struktur und CTAs; Design für Tokens und visuelle Hierarchie. Viele Workflows führen beide aus und fügen die Abschnitte vor dem Prompten von Copilot in einer Referenzdatei zusammen."
    },
    {
      "question": "Ist das dasselbe wie das Kopieren des Brandings einer anderen Seite?",
      "answer": "Nein. Verwenden Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen nachzubauen. Ersetzen Sie Logos, Marken und markante Brand-Assets, sofern Sie keine Erlaubnis haben."
    },
    {
      "question": "Funktioniert das bei einer JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, daher kann die Extraktion bei SPAs dünn ausfallen. Bevorzugen Sie eine statische Marketing- oder Dokumentations-URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie Copilot briefen."
    }
  ]
};

export default translation;
