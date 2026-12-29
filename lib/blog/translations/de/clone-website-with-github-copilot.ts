import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Wie man eine Website mit GitHub Copilot (Agentenmodus) klont",
  "description": "Klonen Sie eine Website mit dem GitHub Copilot Agentenmodus in VS Code: Fügen Sie eine URL in LinkToPrompt ein, kopieren Sie den Prompt (+ optionalen Screenshot) und iterieren Sie dann in Copilot.",
  "readingTime": "12 Min.",
  "sections": [
    {
      "heading": "Kurze Antwort: URL zu Prompt, dann Copilot Agentenmodus",
      "paragraphs": [
        "Um **eine Website mit GitHub Copilot (Agentenmodus) zu klonen** mithilfe eines URL-zu-Prompt-Workflows: Fügen Sie eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/) (oder [das Homepage-Tool](/#tool)) ein, kopieren Sie den generierten KI-bereiten Text-Prompt und den optionalen Screenshot der gesamten Seite, geben Sie diese Artefakte dann an Copilot im **Agentenmodus** in VS Code und iterieren Sie. Ein bloßer „Klone diese Seite“-Chat lässt den Agenten Bezeichnungen und Layout erraten; ein feststehendes Briefing hält ihn auf dem Boden.",
        "LinkToPrompt ruft öffentliches HTML ab, erstellt den Text-Prompt mit OpenAI und kann einen Screenshot der gesamten Seite von seiner Screenshot-API anzeigen. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet. Der Screenshot ist optional – wenn die Erfassung fehlschlägt, **funktioniert der Text-Prompt weiterhin**.",
        "Dieser Leitfaden konzentriert sich auf den GitHub Copilot Agentenmodus in VS Code. Für Cursor-Datei-@-Erwähnungen siehe [Cursor-Klon-Prompt](/blog/clone-website-with-cursor). Für Claude Code siehe [Wie man eine Website mit Claude Code klont](/blog/clone-website-with-claude-code). Für Windsurf oder Replit Agent siehe [Eine Website mit Windsurf oder Replit Agent klonen](/blog/clone-website-with-windsurf-replit-agent). Für Gemini / Google AI Studio siehe [Eine Website mit Gemini klonen](/blog/clone-website-with-gemini). Für ein wiederverwendbares Skelett siehe [Web-App-Klon-Prompt: Eine Kopier-Einfüge-Vorlage](/blog/web-app-clone-prompt-template). Spezifikations-Checkliste: [Prompt Engineering für KI-Codierungstools](/blog/prompt-engineering-ai-coding-tools). Lovable/Bolt/v0 → App Router: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt). Modernisieren Sie Ihre eigene Website? Siehe [Gestalten Sie Ihre Website mit KI neu](/blog/redesign-website-with-ai-prompt). Grundlagen der Extraktion: [Verwandeln Sie eine Website in einen KI-Prompt](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Urheberrechte und Marken: Muster neu erstellen, nicht Markenwerte",
      "paragraphs": [
        "Nutzen Sie eine Referenzseite, um **Layout und Informationsarchitektur** – Abschnittsreihenfolge, Hierarchie, Interaktionsmuster – für Ihr eigenes Produkt zu lernen. Versenden Sie keine Logos, Marken, proprietären Illustrationen oder wörtlichen Marketingaussagen eines anderen Unternehmens, als wären sie Ihre eigenen.",
        "In der Praxis: Ersetzen Sie Markennamen und Produkt-CTAs durch Ihre eigenen Texte; halten Sie Drittanbieter-Assets aus der Produktion fern; verwenden Sie Mock-Daten anstelle des Scrapings privater oder authentifizierter Inhalte. LinkToPrompt liest nur **öffentliches HTML** und gewährt keine Rechte zur Wiederverwendung der Referenzseite.",
        "Wenn Sie üben, bauen Sie einen Bildschirm nach dem anderen neu auf und dokumentieren Sie, was Sie geändert haben. Diese Gewohnheit verhindert auch, dass Agenten in den „Pixel-perfekten Klon“-Modus geraten, wenn Sie nur eine Ausgangskomposition benötigten."
      ],
      "bullets": [
        "Layout und IA für Ihr Projekt oder zum Lernen neu erstellen",
        "Ihre Markenidentität, Texte und Bilder vor dem Versand einfügen",
        "Paywall-geschützte, nur mit Login zugängliche oder nicht-öffentliche Seiten überspringen",
        "Eine öffentliche URL pro erstem Agenten-Durchlauf"
      ]
    },
    {
      "heading": "Schritt für Schritt: URL einfügen → Prompt (+ Screenshot) → Copilot",
      "paragraphs": [
        "**1. Wählen Sie einen öffentlichen Bildschirm.** Wählen Sie eine Marketingseite, eine Dokumentationsseite oder eine einfache Landingpage-URL, bei der Überschriften und CTAs im anfänglichen HTML erscheinen. Stark clientseitig gerenderte Shells können nur spärlich extrahiert werden, da LinkToPrompt das Seiten-JavaScript nicht vollständig ausführt.",
        "**2. Generieren Sie in LinkToPrompt.** Öffnen Sie [/#tool](/#tool). Modus: **Diese Web-App neu erstellen** für Regionen und CTAs, oder **Das Design kopieren** für Farben und Typ. Ziel: **Cursor** oder **Generic** (beide funktionieren als codierungsorientierte Briefings). Lassen Sie den optionalen Screenshot aktiviert, wenn Sie planen, ein Bild im Chat anzuhängen.",
        "**3. Bearbeiten Sie das Markdown.** Korrigieren Sie Produktnamen, kürzen Sie störende Fußzeilen/rechtliche Hinweise, fügen Sie Stack-Einschränkungen hinzu („Next.js App Router, TypeScript, Tailwind“) und listen Sie **Nicht-Ziele** auf (keine Authentifizierung, nur Mock-Daten). Speichern Sie dies als Datei im Repository – zum Beispiel `references/page-spec.md`.",
        "**4. Speichern Sie den Screenshot, wenn er erscheint.** Laden Sie das vollständige Seitenbild herunter (zum Beispiel `references/page.png`). Wenn die Erfassung fehlschlägt, fahren Sie mit dem Text-Prompt fort und notieren Sie visuelle Unbekannte selbst – die Prompt-Generierung hängt nicht vom Screenshot ab.",
        "**5. Briefen Sie Copilot im Agentenmodus.** Öffnen Sie in VS Code den Copilot Chat, wechseln Sie im Modus-Dropdown zu **Agent**, hängen Sie das bereinigte Markdown an oder referenzieren Sie es mit `#` (und das Bild, wenn Ihr Setup Bilder akzeptiert), bitten Sie um einen kurzen Plan, der Regionen Dateien zuordnet, und implementieren Sie dann. Zuerst die Struktur, dann der Feinschliff."
      ],
      "bullets": [
        "Bearbeitetes Markdown in Git ist besser als ein einmaliges Einfügen im Chat",
        "Explizite Nicht-Ziele verhindern überraschende Backends",
        "Akzeptanzprüfungen, die an Strings im Prompt gebunden sind",
        "Screenshot optional; Text ist das Kern-Ergebnis"
      ]
    },
    {
      "heading": "GitHub Copilot Agentenmodus: So läuft der Loop",
      "paragraphs": [
        "Öffnen Sie in VS Code die Copilot Chat-Ansicht und wählen Sie **Agent** aus dem Dropdown-Menü für Agenten/Modus (Bezeichnungen können sich ändern; überprüfen Sie die aktuellen GitHub Copilot-Dokumente, falls Ihre Benutzeroberfläche abweicht). Der Agentenmodus ist für mehrstufige Arbeiten konzipiert: Er kann den Arbeitsbereich durchsuchen, Dateibearbeitungen vorschlagen und Terminalbefehle ausführen, die Sie genehmigen, bis die Aufgabe erledigt ist oder Sie sie umleiten.",
        "Ziehen Sie es vor, das Briefing im Repo abzulegen, damit Copilot einen stabilen Pfad lesen kann. Hängen Sie `references/page-spec.md` mit `#file` / Dateien hinzufügen an oder ziehen Sie die Datei in den Chat. Sagen Sie Copilot, dass das Markdown normativ für **Bezeichnungen und Abschnittsreihenfolge** ist; der Screenshot (falls angehängt) ist normativ für **Abstände und visuelles Gewicht**; verbieten Sie das Erfinden von Testimonials, Metriken oder Preisen, die nicht im Text vorhanden sind.",
        "Beginnen Sie mit einer reinen Planungsanfrage, wenn Sie Kontrolle wünschen: Lesen Sie die Referenz, listen Sie Komponenten und Dateien auf, schreiben Sie noch keinen Code. Bestätigen Sie den Plan und bitten Sie dann um die Implementierung. Nachfragen sollten präzise sein – „stimmen Sie den H1-String in der Spezifikation ab“, „verringern Sie den Hero-Abstand, um dem Screenshot zu entsprechen“ – und nicht „die ganze Seite neu machen“.",
        "Während der Agent läuft, können Sie mit einer Nachfrage steuern, Terminalbefehle genehmigen oder ablehnen und unerwünschte Bearbeitungen rückgängig machen. Behandeln Sie den Agentenmodus als interaktiv: Iterieren Sie, anstatt einen perfekten ersten Durchlauf zu erwarten.",
        "Beschreiben Sie Copilot nur allgemein als GitHubs KI-Codierungsassistent mit einem Agenten-ähnlichen Chat in der IDE. Genaue Panelnamen, Modellauswahlen und die Unterstützung für Bildanhänge variieren je nach Version und Plan – verlassen Sie sich auf die aktuellen Produktdokumente für Schaltflächenbeschriftungen."
      ]
    },
    {
      "heading": "Tipps für einen guten Iterations-Loop",
      "paragraphs": [
        "Trennen Sie **Struktur**-Durchläufe von **visuellen** Durchläufen. Gleichen Sie zuerst Überschriften, CTAs und Kartenanzahlen mit dem Markdown ab; passen Sie dann Abstände und Farben anhand des Screenshots an. Das Mischen beider in jeder Nachricht führt zu Neuschreibungen des funktionierenden Layouts.",
        "Halten Sie eine einzige Quelle der Wahrheit: die bearbeitete LinkToPrompt-Datei. Wenn der Agent abweicht, fügen Sie nur den nicht übereinstimmenden Abschnitt ein und zitieren Sie Akzeptanzkriterien – „Primäres CTA-Label stimmt mit dem Prompt überein“, „Sidebar hat fünf Elemente, die im Neuaufbau-Abschnitt aufgeführt sind.“",
        "Stoppbedingungen sind wichtig. Definieren Sie „fertig“, bevor Sie beginnen: Navigationsbeschriftungen stimmen überein, Hero H1 stimmt überein, Abschnittsreihenfolge stimmt überein, keine erfundenen Statistiken. Erweitern Sie diese Checkliste mit [Prompt Engineering für KI-Codierungstools](/blog/prompt-engineering-ai-coding-tools).",
        "Ehrliche Produktgrenzen: LinkToPrompt liest nur öffentliches HTML; führt JavaScript-lastige Seiten nicht vollständig aus; speichert keine URLs, Prompts oder Screenshots serverseitig; OpenAI verarbeitet extrahierte Inhalte für den Text-Prompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet."
      ],
      "bullets": [
        "Ein Bildschirm pro Generierung, wenn möglich",
        "Plan → implementieren → Checklisten-Differenzen",
        "Zuerst Struktur, dann Feinschliff",
        "Fakten aus dem Prompt überprüfen, bevor der Text versendet wird"
      ]
    },
    {
      "heading": "Verwandte Workflows",
      "paragraphs": [
        "Bevorzugen Sie Cursor-spezifische @-Erwähnungsgewohnheiten? Siehe [Wie man eine Website mit Cursor klont](/blog/clone-website-with-cursor). Bevorzugen Sie Claude Code oder Windsurf? Siehe [Wie man eine Website mit Claude Code klont](/blog/clone-website-with-claude-code) und [Eine Website mit Windsurf oder Replit Agent klonen](/blog/clone-website-with-windsurf-replit-agent). Bevorzugen Sie Gemini? Siehe [Eine Website mit Gemini klonen](/blog/clone-website-with-gemini).",
        "Bauen Sie stattdessen in Lovable, Bolt oder v0? Siehe [Verwandeln Sie eine Website in einen Lovable, Bolt oder v0 Prompt](/blog/website-to-lovable-bolt-v0-prompt). Möchten Sie ein ausfüllbares Skelett vor jedem Agenten? Siehe [Web-App-Klon-Prompt: Eine Kopier-Einfüge-Vorlage](/blog/web-app-clone-prompt-template). Stoppbedingungen: [Prompt Engineering für KI-Codierungstools](/blog/prompt-engineering-ai-coding-tools).",
        "Beginnen Sie jederzeit erneut mit [dem Homepage-Tool](/#tool) oder durchsuchen Sie den [Blog](/blog) für weitere Website-zu-Prompt-Anleitungen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kann Copilot stattdessen einfach die Live-URL öffnen?",
      "answer": "Sie können eine URL in den Chat einfügen, aber Agenten benötigen immer noch eine zuverlässige Seitenbeschreibung. LinkToPrompt verwandelt eine öffentliche URL in ein bearbeitetes Markdown-Briefing (und optionalen Screenshot), das Sie in Git versionieren und konsistent anhängen können."
    },
    {
      "question": "Muss der Screenshot erfolgreich sein?",
      "answer": "Nein. LinkToPrompt generiert den Text-Prompt auch dann, wenn der Screenshot nicht verfügbar ist. Hängen Sie das Bild an, wenn Sie es haben; fahren Sie andernfalls mit dem Text fort und notieren Sie visuelle Lücken selbst."
    },
    {
      "question": "Welchen LinkToPrompt-Modus sollte ich für den Copilot Agentenmodus verwenden?",
      "answer": "Verwenden Sie „Rebuild“ für Struktur und CTAs; „Design“ für Tokens und visuelle Hierarchie. Viele Workflows führen beide aus und fassen die Abschnitte in einer Referenzdatei zusammen, bevor sie Copilot anweisen."
    },
    {
      "question": "Ist das dasselbe wie das Kopieren des Brandings einer anderen Website?",
      "answer": "Nein. Verwenden Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen neu aufzubauen. Ersetzen Sie Logos, Marken und unverwechselbare Markenwerte, es sei denn, Sie haben die Erlaubnis dazu."
    },
    {
      "question": "Funktioniert das auch bei einer JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, daher können SPAs nur spärlich extrahiert werden. Bevorzugen Sie eine statische Marketing- oder Dokumentations-URL, oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie Copilot briefen."
    }
  ]
};

export default translation;
