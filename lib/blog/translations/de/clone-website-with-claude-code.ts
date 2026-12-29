import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website mit Claude Code klonen (+ Screenshot)",
  "description": "So klonen Sie eine Website mit Claude Code: Öffentliche URL einfügen für KI-Prompt + optionalen Vollseiten-Screenshot, beides im Repo speichern, einen Bildschirm neu aufbauen.",
  "readingTime": "12 Min.",
  "sections": [
    {
      "heading": "TL;DR: Website mit Claude Code klonen (URL → Prompt + Screenshot)",
      "paragraphs": [
        "**Kurzfassung —** Um eine **Website mit Claude Code zu klonen**, fügen Sie eine **öffentliche http(s)-URL** in [LinkToPrompt](https://www.linktoprompt.com/) / [das Homepage-Tool](/#tool) ein, wählen Sie **Rebuild** (oder **Design**), setzen Sie das Ziel **Claude** oder **Generic** und erzeugen Sie einen KI-bereiten Textprompt plus einen **optionalen Vollseiten-Screenshot**. Speichern Sie beides im Repo, briefen Sie Claude Code mit Dateipfaden und Nicht-Zielen und bauen Sie dann einen Bildschirm für Ihr eigenes Produkt nach. Claude Code zu bitten, „diese Website zu klonen“, nur mit einer nackten URL, stockt oft: Der Agent lädt die Live-Seite möglicherweise nicht wie erwartet oder erfindet Layout und Texte. Ist das Bild nicht verfügbar, **funktioniert der Textprompt weiterhin**. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet.",
        "Ein klarerer Weg ist **URL → strukturierter Prompt (+ optionaler Vollseiten-Screenshot) → Claude Code**, damit das Modell eingefrorene Labels, Abschnittsreihenfolge und visuelle Hinweise erhält, bevor es Ihr Repo bearbeitet. Markenüberblick: [Was ist LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Diese Anleitung gilt für **Claude Code**. Für Cursor-Datei-@-Erwähnungen siehe [Website mit Cursor klonen](/blog/clone-website-with-cursor). Für GitHub Copilot-Agentenmodus siehe [Website mit GitHub Copilot klonen](/blog/clone-website-with-github-copilot). Für Windsurf Cascade oder Replit Agent siehe [Website mit Windsurf oder Replit Agent klonen](/blog/clone-website-with-windsurf-replit-agent). Für ein React- + Tailwind-Stack-Briefing siehe [Website-URL zu React- & Tailwind-Code](/blog/url-to-tailwind-react-prompt). Für ein wiederverwendbares Gerüst siehe [Web-App-Klon-Prompt: Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Urheberrecht und Umfang: Layout neu bauen, keine Markenassets",
      "paragraphs": [
        "Behandeln Sie die Referenz als **Inspiration für Struktur**—Abschnittsreihenfolge, Hierarchie und Interaktionsmuster—für Ihr eigenes Produkt. Liefern Sie nicht die Logos, Marken, proprietären Illustrationen oder wortwörtlichen Marketingaussagen eines anderen Unternehmens aus, als wären sie Ihre eigenen.",
        "In der Praxis: Ersetzen Sie Markennamen und Produkt-CTA-Texte durch Ihre eigenen; halten Sie Drittanbieter-Assets aus der Produktion fern; und verwenden Sie Mock-Daten statt privaten oder authentifizierten Inhalts zu scrapen. LinkToPrompt liest nur **öffentliches HTML** und gewährt keine Rechte zur Wiederverwendung der Referenzseite.",
        "Wenn Sie Layoutsysteme lernen, bauen Sie einen Bildschirm nach dem anderen nach und dokumentieren Sie, was Sie geändert haben. Diese Gewohnheit hält Agenten auch vom „pixelperfekten Klon“-Modus ab, wenn Sie nur eine Ausgangskomposition brauchten."
      ],
      "bullets": [
        "Layout und Informationsarchitektur für Ihr Projekt neu aufbauen",
        "Eigenes Branding, Texte und Bilder vor dem Versand einsetzen",
        "Paywall-, nur-Login- oder nicht öffentliche Seiten überspringen",
        "Eine öffentliche URL pro erstem Agenten-Durchlauf"
      ]
    },
    {
      "heading": "Schritt für Schritt: URL zu Prompt + Screenshot für Claude Code",
      "paragraphs": [
        "**1. Wählen Sie einen öffentlichen Bildschirm.** Wählen Sie eine Marketingseite, Dokumentationsseite oder einfache Landing-URL, bei der Überschriften und CTAs im initialen HTML erscheinen. Stark client-gerenderte Shells extrahieren möglicherweise dünn, da LinkToPrompt das Seiten-JavaScript nicht vollständig ausführt.",
        "**2. In LinkToPrompt generieren.** Öffnen Sie [/#tool](/#tool). Modus: **Rebuild this web app** für Regionen und CTAs oder **Copy the design** für Farben und Typografie. Ziel: **Claude** oder **Generic**. Lassen Sie den optionalen Screenshot aktiviert, wenn Sie in Claude Code ein Bild anhängen möchten.",
        "**3. Markdown bearbeiten.** Produktnamen korrigieren, störende Footer-/Rechtzeilen kürzen, Stack-Beschränkungen hinzufügen („Next.js App Router, TypeScript, Tailwind“) und **Nicht-Ziele** auflisten (kein Auth, nur Mock-Daten). Speichern als `references/page-spec.md` in Ihrem Repo.",
        "**4. Screenshot speichern, wenn er erscheint.** Vollseitenbild herunterladen (z. B. `references/page.png`). Schlägt die Aufnahme fehl, mit dem Textprompt fortfahren und visuelle Unbekannte selbst notieren—die Prompt-Generierung hängt nicht vom Screenshot ab.",
        "**5. Claude Code briefen.** Markdown anhängen oder einfügen (und das Bild, wenn die Oberfläche Bilder akzeptiert). Um einen kurzen Plan bitten, der Regionen auf Dateien abbildet, dann umsetzen. Erst Struktur, dann Feinschliff."
      ],
      "bullets": [
        "Bearbeitetes Markdown in Git schlägt einmaliges Chat-Einfügen",
        "Explizite Nicht-Ziele verhindern überraschende Backends",
        "Akzeptanzprüfungen an Strings im Prompt gekoppelt",
        "Screenshot optional; Text ist die Kernlieferung"
      ]
    },
    {
      "heading": "Copy-Paste-Prompt-Vorlage für Claude Code",
      "paragraphs": [
        "Fügen Sie diesen Block nach Ihrer bereinigten LinkToPrompt-Export ein (oder integrieren Sie den Export unter der Überschrift „Reference spec“). Passen Sie Pfade und Stack an Ihr Repo an.",
        "**Ziel** — Den einzelnen Referenzbildschirm als statische Demo mit Mock-Daten für mein Produkt neu aufbauen. Abschnittsreihenfolge und primäre CTA-Beschriftungen der Referenzspezifikation entsprechen. Keine Preise, Testimonials, Bewertungen, Metriken oder Auszeichnungen erfinden.",
        "**Referenzspezifikation** — LinkToPrompt-Rebuild-(und optional Design-Token-)Markdown hier einfügen. Als normativ für Beschriftungen und Hierarchie behandeln.",
        "**Visuelle Referenz** — Wenn `references/page.png` angehängt ist, nur für Abstände, Ausrichtung und visuelles Gewicht verwenden. Textstrings aus dem Markdown bevorzugen, wenn sie von OCR-Vermutungen abweichen.",
        "**Zu erstellende oder zu aktualisierende Dateien** — Konkrete Pfade auflisten (Beispiel: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`). Kleine Komponenten pro visueller Bandbreite bevorzugen.",
        "**Stack** — Framework, Sprache, Styling und Paketmanager nennen. Beispiel: Next.js App Router, TypeScript, Tailwind CSS, pnpm.",
        "**Nicht-Ziele** — Keine Authentifizierung, keine Live-APIs, keine Zahlungen, keine Drittanbieter-Logos oder markenrechtlich geschützten Wortmarken in die UI kopieren.",
        "**Prozess** — (1) Komponenten und Props skizzieren, (2) Struktur und Texte implementieren, (3) Abstände am Screenshot ausrichten, falls vorhanden, (4) anhalten und Abweichungen gegen die Akzeptanzliste zusammenfassen.",
        "**Akzeptanz-Checkliste** — Primäre Nav-Beschriftungen entsprechen der Spec; Hero-H1 und primärer CTA entsprechen der Spec; Abschnittsanzahl und -reihenfolge stimmen; keine erfundenen Statistiken oder Testimonials; nur eigenes Branding.",
        "Für ein längeres Gerüst mit Token- und Interaktionsüberschriften siehe [Web-App-Klon-Prompt: Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template). Für technische Stop-Bedingungen siehe [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Für eine Tailwind-zuerst-Stack-Zeile siehe [URL zu React- & Tailwind-Prompt](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Claude Code: So briefen Sie den Agenten",
      "paragraphs": [
        "Öffnen Sie Ihr Projekt in Claude Code. Legen Sie `references/page-spec.md` (und `references/page.png` wenn verfügbar) lieber ins Repo, damit Sie den Agenten auf stabile Pfade verweisen können, statt in jedem Turn neu einzufügen.",
        "Beginnen Sie mit einer Nur-Plan-Nachricht: „Read `references/page-spec.md`. Propose files and component boundaries. Do not write code yet.“ Plan bestätigen, dann Implementierung anfordern. Nachfragen sollten chirurgisch sein—“match the H1 string in the spec,” “tighten the hero gap to match the screenshot”—nicht „redo the whole page.“",
        "Unterstützt Ihre Claude-Code-Einrichtung Bilder, hängen Sie den Vollseiten-Screenshot im gleichen Turn wie die erste Implementierungsanfrage an. Sagen Sie, Markdown gewinnt für Texte; Bild gewinnt für Abstände und Gewicht.",
        "LinkToPrompt-Ziel **Claude** formt das Framing chat-freundlicher; Sie können den Export weiter bearbeiten. Ziel **Generic**, wenn Sie neutrale Formulierung wollen. In jedem Fall zählen Ihre Stack- und Nicht-Ziele-Zeilen in der Vorlage mehr als das Preset-Label.",
        "Builder-Vorschau später in App Router überführen? Siehe [Lovable.dev zu Next.js: KI-Prompt-Workflow](/blog/lovable-to-nextjs-prompt). Copilot-Agentenmodus in VS Code oder GitHub bevorzugt? Siehe [Website mit GitHub Copilot klonen](/blog/clone-website-with-github-copilot)."
      ]
    },
    {
      "heading": "Review-Checkliste, bevor Sie den Rebuild als fertig bezeichnen",
      "paragraphs": [
        "Vergleichen Sie zuerst die **Informationsarchitektur**: gleiche primäre Nav-Labels, gleiche Abschnittsreihenfolge, gleiche Überschriftsebenen wie im bereinigten Prompt. Prüfen Sie dann die visuelle Hierarchie am Screenshot in einer im Briefing genannten Desktop-Breite.",
        "Erfundene Business-Texte entfernen—gefälschte Statistiken, Auszeichnungen oder Testimonials. Öffentliches HTML ist Ihre erlaubte Quelle für Referenzstrings, sofern Sie sie nicht durch Ihre eigene Produktstimme ersetzen.",
        "Bestätigen Sie, dass Sie keine Markenassets Dritter ausliefern. Logos und geschützte Namen vor jedem öffentlichen Deploy austauschen.",
        "Ehrliche Produktgrenzen: LinkToPrompt liest nur öffentliches HTML; führt JavaScript-lastige Seiten nicht vollständig aus; speichert keine URLs, Prompts oder Screenshots serverseitig; OpenAI verarbeitet extrahierten Inhalt für den Textprompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet. Warum Text und Screenshot gut zusammenpassen, erklärt [Screenshot zu Prompt für Website-Rebuilds](/blog/screenshot-to-prompt-website-rebuild). Weitere Workflows im [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Kann Claude Code stattdessen einfach die Live-URL öffnen?",
      "answer": "Sie können eine URL in den Chat einfügen, aber Agenten brauchen weiterhin eine zuverlässige Seitenbeschreibung. LinkToPrompt macht aus einer öffentlichen URL ein bearbeitetes Markdown-Briefing (und optional Screenshot), das Sie in Git versionieren und sitzungsübergreifend wiederverwenden können."
    },
    {
      "question": "Muss der Screenshot unbedingt gelingen?",
      "answer": "Nein. LinkToPrompt erzeugt den Textprompt auch, wenn der Screenshot nicht verfügbar ist. Bild anhängen, wenn Sie es haben; sonst mit Text fortfahren und visuelle Lücken selbst notieren."
    },
    {
      "question": "Welchen LinkToPrompt-Modus soll ich mit Claude Code verwenden?",
      "answer": "Rebuild für Struktur und CTAs; Design für Tokens und visuelle Hierarchie. Viele Teams führen beides aus und fusionieren die Abschnitte in eine Referenzdatei, bevor sie Claude Code briefen."
    },
    {
      "question": "Funktioniert das bei einer JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, daher kann die Extraktion bei SPAs dünn ausfallen. Bevorzugen Sie eine statische Marketing- oder Dokumentations-URL oder ergänzen Sie fehlende Regionen manuell, bevor Sie den Agenten briefen."
    },
    {
      "question": "Ist es in Ordnung, das Branding einer anderen Seite zu kopieren?",
      "answer": "Nein. Nutzen Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen neu aufzubauen. Ersetzen Sie Logos, Marken und markante Markenassets durch Ihre eigenen, sofern Sie keine Erlaubnis haben."
    },
    {
      "question": "Wie klone ich eine Website mit Claude Code?",
      "answer": "Öffentliche URL in LinkToPrompt einfügen, Rebuild- (oder Design-)Prompt plus optionalen Vollseiten-Screenshot erzeugen, beides im Repo speichern, dann Claude Code mit Stack, Dateipfaden, Nicht-Zielen und Akzeptanzprüfungen briefen. Layout für Ihr eigenes Produkt neu aufbauen—kein Branding Dritter ausliefern."
    }
  ]
};

export default translation;