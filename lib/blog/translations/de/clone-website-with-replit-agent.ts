import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Klonen Sie eine Website mit Replit Agent (+ Screenshot)",
  "description": "Klonen Sie eine Website mit Replit Agent: Fügen Sie eine öffentliche URL in LinkToPrompt ein, um eine KI-Eingabeaufforderung und optional einen ganzseitigen Screenshot zu erhalten, und erstellen Sie sie dann in Replit neu. Kostenlos, kein Login.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "TL;DR: URL → Eingabeaufforderung + Screenshot → Replit Agent",
      "paragraphs": [
        "**Short answer:** Für **clone a website with Replit Agent** fügen Sie eine beliebige öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) ein, kopieren Sie die AI-fähige Textaufforderung und den optionalen ganzseitigen Screenshot, fügen Sie dann diese Kurzbeschreibung in Replit Agent in Ihrem Replit-Projekt ein und iterieren. Kostenlos, kein Login auf LinkToPrompt. Wenn der Screenshot fehlschlägt, wird das **text prompt still works**.",
        "LinkToPrompt ruft **public HTML** ab, erstellt die Textaufforderung mit OpenAI und kann über seine Screenshot-API einen ganzseitigen Screenshot anzeigen. Screenshots werden **not** von LinkToPrompt an OpenAI gesendet. Replit Agent ist der In-Workspace-KI-Assistent von Replit, der beim Bearbeiten von Projektdateien helfen kann – genaue Panelnamen und Planfunktionen ändern sich im Laufe der Zeit, schauen Sie also in den Dokumenten von [Replit](https://docs.replit.com/) für Ihr Konto nach.",
        "Möchten Sie Windsurf Cascade im selben Artikel? Sehen Sie sich die kombinierte Anleitung [Klonen einer Website mit Windsurf oder Replit Agent](/blog/clone-website-with-windsurf-replit-agent) an. Bevorzugen Sie Cursor Datei-@-Erwähnungen? Siehe [Klonen einer Website mit Cursor](/blog/clone-website-with-cursor). Bevorzugen Sie Claude Code? Siehe [Eine Website mit Claude Code](/blog/clone-website-with-claude-code) klonen."
      ]
    },
    {
      "heading": "Wofür ist Replit Agent in diesem Workflow nützlich?",
      "paragraphs": [
        "Replit ist eine browserbasierte Codierungsumgebung, in der Sie Apps erstellen und ohne lokale Einrichtung iterieren können. **Replit Agent** (sofern in Ihrem Plan verfügbar) funktioniert in diesem Arbeitsbereich: Sie beschreiben ein Ziel und der Agent hilft dabei, Projektdateien in Richtung dieses Ziels zu ändern.",
        "Verlassen Sie sich bei einem **reference site you do not own** nicht auf eine bloße „Diese URL klonen“-Chat-Runde. Generieren Sie zunächst ein LinkToPrompt-Briefing aus dem öffentlichen HTML und fügen Sie dann den eingefrorenen Markdown in Replit Agent ein, damit Beschriftungen, Abschnittsreihenfolge und CTA-Verben auf dem neuesten Stand bleiben.",
        "Beschreiben Sie Replit Agent nur allgemein – Funktionen und UI-Beschriftungen variieren je nach Plan und Produktaktualisierungen. Überprüfen Sie den aktuellen Agentenzugriff und die aktuellen Beschränkungen in der eigenen Dokumentation von Replit, bevor Sie eine bestimmte Funktion versprechen."
      ],
      "bullets": [
        "Gehosteter Arbeitsbereich: Code in Replit bearbeiten und ausführen",
        "Der Agent hilft bei der Umsetzung anhand eines schriftlichen Briefings",
        "LinkToPrompt liefert den geerdeten Referenzabschlag",
        "Optionaler ganzseitiger Screenshot für visuelles Gewicht"
      ]
    },
    {
      "heading": "Urheberrecht und Marken: Muster neu erstellen, keine Markenwerte",
      "paragraphs": [
        "Verwenden Sie eine Referenzseite zu **learn layout and information architecture** – Abschnittsreihenfolge, Hierarchie, Interaktionsmuster – für Ihr eigenes Produkt oder zum Lernen. Versenden Sie keine Logos, Markenzeichen, proprietären Illustrationen oder wörtlichen Marketingaussagen eines anderen Unternehmens, als wären es Ihre eigenen.",
        "In der Praxis: Ersetzen Sie Markennamen und Produkt-CTAs durch Ihre Kopie; Halten Sie Vermögenswerte Dritter von der Produktion fern. Verwenden Sie Scheindaten, anstatt private oder authentifizierte Inhalte zu extrahieren. LinkToPrompt liest nur **public HTML** und gewährt keine Rechte zur Wiederverwendung der Referenzseite.",
        "Beachten Sie die Bedingungen von Replit und die Nutzungsbedingungen der Referenzseite. Zum Lernen oder für Websites, die Sie besitzen, neu erstellen; Betrachten Sie diesen Arbeitsablauf nicht als Erlaubnis, einen Mitbewerber Pixel für Pixel zu kopieren."
      ],
      "bullets": [
        "Erstellen Sie Layout und IA für Ihr Projekt oder Ihre Schulung neu",
        "Tauschen Sie Ihr Branding, Ihre Texte und Bilder vor der Veröffentlichung aus",
        "Überspringen Sie Paywall-, Login-only- oder nichtöffentliche Seiten",
        "Eine öffentliche URL pro erstem Replit Agent-Durchgang"
      ]
    },
    {
      "heading": "Schritt-für-Schritt: URL einfügen → Eingabeaufforderung (+ Screenshot) → Replit Agent",
      "paragraphs": [
        "**1. Pick one public screen.** Wählen Sie eine Marketingseite, eine Dokumentenseite oder eine einfache Ziel-URL, auf der Überschriften und CTAs im anfänglichen HTML erscheinen. Schwere, vom Client gerenderte Shells werden möglicherweise dünn extrahiert, da LinkToPrompt die Seite JavaScript nicht vollständig ausführt.",
        "**2. Generate in LinkToPrompt.** Öffnen Sie [/#tool](/#tool). Modus: **Rebuild this web app** für Regionen und CTAs oder **Copy the design** für Farben und Typ. Ziel: **Generic**, **ChatGPT** oder **Claude** (alle produzieren einklebbare Slips). Lassen Sie den optionalen Screenshot aktiviert, wenn Sie in Replit ein Bild anhängen möchten.",
        "**3. Edit the markdown.** Korrigieren Sie Produktnamen, kürzen Sie verrauschte Fußzeilen/Rechtszeilen, fügen Sie Stapeleinschränkungen hinzu, die zu Ihrem Replit-Projekt passen („React + Vite“, „Next.js App Router“, „nur HTML/CSS“) und listen Sie **non-goals** auf (keine Authentifizierung, nur Scheindaten).",
        "**4. Save the screenshot when it appears.** Laden Sie das ganzseitige Bild herunter. Wenn die Aufnahme fehlschlägt, fahren Sie mit der Textaufforderung fort – die Generierung der Eingabeaufforderung hängt nicht vom Screenshot ab.",
        "**5. Brief Replit Agent.** Öffnen Sie in Ihrem Replit-Projekt Agent (oder den Chat im Agentenstil für Ihren Arbeitsbereich). Fügen Sie den bereinigten Markdown ein. Wenn die Sitzung Bilder akzeptiert, hängen Sie den Screenshot im selben Zug an. Fordern Sie einen kurzen Plan an, der Regionen Dateien zuordnet, und implementieren Sie dann einen Bildschirm."
      ],
      "bullets": [
        "Ein bearbeiteter Markdown ist besser als eine einmalige Chat-Einfügung, die Sie nicht wiederverwenden können",
        "Explizite Nichtziele verhindern überraschende Backends und Checkout-Flows",
        "Akzeptanzprüfungen sind an Zeichenfolgen in der Eingabeaufforderung gebunden",
        "Screenshot optional; Text ist das Kernstück"
      ]
    },
    {
      "heading": "Kurzbeschreibung zum Kopieren und Einfügen Replit Agent kann folgen",
      "paragraphs": [
        "Fügen Sie diesen Block nach Ihrem bereinigten LinkToPrompt-Export ein (oder führen Sie den Export unter „Referenzspezifikation“ zusammen). Passen Sie die Stapellinie an Ihre Replit-Vorlage an.",
        "**Goal** – Erstellen Sie den einzelnen Referenzbildschirm als Replit-Demo mit Scheindaten für mein Produkt neu. Abschnittsreihenfolge und primäre CTA-Beschriftungen aus der Referenzspezifikation abgleichen. Erfinden Sie keine Preise, Erfahrungsberichte, Bewertungen, Kennzahlen oder Auszeichnungen.",
        "**Reference spec** – Fügen Sie hier den Markdown LinkToPrompt Rebuild (und optionales Design-Token) ein. Behandeln Sie es als normativ für Etiketten und Hierarchie.",
        "**Visual reference** – Wenn ein ganzseitiger Screenshot angehängt ist, verwenden Sie ihn nur für Abstand, Ausrichtung und visuelle Gewichtung. Bevorzugen Sie Textzeichenfolgen aus dem Markdown, wenn sie nicht mit den OCR-Vermutungen übereinstimmen.",
        "**Replit notes** – Arbeiten Sie im vorhandenen Stapel dieses Projekts. Erstellen Sie fokussierte Dateien für Abschnitte; Behalten Sie den ersten Durchgang auf einem Bildschirm bei. Bevorzugen Sie Scheindaten und statische Inhalte.",
        "**Non-goals** – Keine Authentifizierung, keine Live-Zahlungsanbieter, kein Kopieren von Logos oder Markenzeichen Dritter in die Benutzeroberfläche.",
        "**Process** – (1) Dateien und Abschnitte skizzieren, (2) Struktur implementieren und kopieren, (3) Abstände an den Screenshot anpassen, falls vorhanden, (4) Nichtübereinstimmungen stoppen und anhand der Akzeptanzliste zusammenfassen.",
        "**Acceptance checklist** – Primäre Navigationsbeschriftungen entsprechen der Spezifikation; Held H1 und primärer CTA stimmen mit der Spezifikation überein; Abschnittsanzahl und Reihenfolge stimmen überein; keine erfundenen Statistiken oder Erfahrungsberichte; Nur eigenes Branding.",
        "Für ein längeres Füllgerüst verwenden Sie [Web-App-Klon-Eingabeaufforderung: eine Kopier-Einfüge-Vorlage](/blog/web-app-clone-prompt-template). Informationen zu Stoppbedingungen finden Sie unter [Prompt Engineering für AI-Codierungstools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Tipps zum Iterieren in Replit Agent, ohne die Referenz zu verlieren",
      "paragraphs": [
        "Trennen Sie **structure**-Durchgänge von **visual**-Durchgängen. Überschriften, CTAs und Kartenanzahlen werden zuerst mit dem Abschlag abgeglichen; Passen Sie dann Abstand und Farbe anhand des Screenshots an. Das Mischen beider Elemente in jeder Nachricht lädt dazu ein, das Arbeitslayout neu zu schreiben.",
        "Behalten Sie eine Quelle der Wahrheit: die bearbeitete LinkToPrompt-Datei im Replit-Projekt (zum Beispiel `references/page-spec.md`). Wenn der Agent abweicht, fügen Sie nur den nicht übereinstimmenden Abschnitt ein und geben Sie Akzeptanzkriterien an: „Primäres CTA-Label entspricht der Eingabeaufforderung“, „Feature-Raster besteht aus drei Karten, nicht aus vier.“",
        "Wenn der Agent in Ihrer Sitzung keine Bilder anhängen kann, kopieren Sie zwei oder drei visuelle Notizen aus dem Screenshot in Aufzählungszeichen unter der Überschrift „Visuelle Notizen“ im Markdown. Der Text allein reicht aus, um zu beginnen.",
        "Ehrliche Produktbeschränkungen: LinkToPrompt liest nur öffentliches HTML; führt JavaScript-lastige Seiten nicht vollständig aus; speichert keine URLs, Eingabeaufforderungen oder Screenshots serverseitig; OpenAI verarbeitet extrahierten Inhalt für die Textaufforderung; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet."
      ],
      "bullets": [
        "Wenn möglich, ein Bildschirm pro Generation",
        "Unterschiede planen → umsetzen → Checkliste",
        "Zuerst strukturieren, dann polieren",
        "Überprüfen Sie die Fakten anhand der Eingabeaufforderung, bevor Sie eine Kopie veröffentlichen"
      ]
    },
    {
      "heading": "Verwandte Arbeitsabläufe",
      "paragraphs": [
        "Agenten im IDE-Stil vergleichen? Siehe [Klonen einer Website mit Windsurf oder Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Klonen einer Website mit Cursor](/blog/clone-website-with-cursor), [Klonen einer Website mit Claude Code](/blog/clone-website-with-claude-code) und [Klonen Sie eine Website mit GitHub Copilot](/blog/clone-website-with-github-copilot).",
        "Bevorzugen Sie Chat-Builder anstelle eines Replit-Arbeitsbereichs? Siehe [Eine beliebige Website in eine Lovable-, Bolt- oder v0-Eingabeaufforderung](/blog/website-to-lovable-bolt-v0-prompt) umwandeln oder [Eine Website mit Base44](/blog/clone-website-with-base44) klonen.",
        "Beginnen Sie jederzeit erneut mit [dem Homepage-Tool](/#tool) oder durchsuchen Sie den [Blog](/blog) nach weiteren Anleitungen zur Website-zu-Eingabeaufforderung."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wie klone ich eine Website mit Replit Agent mithilfe einer URL?",
      "answer": "Fügen Sie eine öffentliche URL in LinkToPrompt ein, wählen Sie „Neu erstellen“ oder „Design kopieren“, kopieren Sie die Markdown-Eingabeaufforderung (und optional einen ganzseitigen Screenshot), fügen Sie in Replit Agent in Ihrem Replit-Projekt ein und iterieren Sie dann Abschnitt für Abschnitt mit Checklistenantworten."
    },
    {
      "question": "Kann Replit Agent stattdessen einfach die Live-URL öffnen?",
      "answer": "Sie können eine URL in den Chat einfügen, Agenten benötigen jedoch weiterhin eine zuverlässige Seitenbeschreibung. LinkToPrompt verwandelt eine öffentliche URL in einen bearbeiteten Markdown-Brief (und optionalen Screenshot), den Sie sitzungsübergreifend wiederverwenden können."
    },
    {
      "question": "Muss der Screenshot gelingen?",
      "answer": "Nein. LinkToPrompt generiert die Textaufforderung auch dann, wenn der Screenshot nicht verfügbar ist. Hängen Sie das Bild an, wenn Sie es haben. Andernfalls fahren Sie mit dem Text fort und achten Sie selbst auf visuelle Lücken."
    },
    {
      "question": "Welchen LinkToPrompt-Modus soll ich für Replit Agent verwenden?",
      "answer": "Verwenden Sie Rebuild für Struktur und CTAs; Design für Token und visuelle Hierarchie. Viele Workflows führen beide aus und führen die Abschnitte zusammen, bevor sie in Replit Agent eingefügt werden."
    },
    {
      "question": "Ist LinkToPrompt kostenlos und benötige ich ein Konto?",
      "answer": "LinkToPrompt kann kostenlos im Browser ohne Anmeldung verwendet werden. Es werden keine URLs, Eingabeaufforderungen oder Screenshots serverseitig gespeichert. Replit hat seine eigenen Konto- und Plananforderungen – überprüfen Sie die Dokumente von Replit hinsichtlich der Agentenverfügbarkeit in Ihrem Plan."
    },
    {
      "question": "Ist das dasselbe wie das Kopieren des Brandings einer anderen Website?",
      "answer": "Nein. Verwenden Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen neu zu erstellen. Ersetzen Sie Logos, Markenzeichen und unverwechselbare Markenwerte, es sei denn, Sie haben die entsprechende Erlaubnis."
    },
    {
      "question": "Funktioniert dies auf einem JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seite JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur wenig extrahieren. Bevorzugen Sie eine statische Marketing- oder Dokumenten-URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie Replit Agent informieren."
    }
  ]
};

export default translation;
