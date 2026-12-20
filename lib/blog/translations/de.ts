import type { BlogLocaleTranslations } from "./types";

const translations: BlogLocaleTranslations = {
  "clone-web-app-ui-with-ai": {
    title: "Web-App-Klon: Kopieren Sie jede Benutzeroberfläche mit KI (Eingabeaufforderung + Screenshot)",
    description: "Klonen Sie eine Web-App-Benutzeroberfläche mit KI: Verwandeln Sie eine öffentliche URL in eine Neuerstellungsaufforderung und optional einen ganzseitigen Screenshot – und fügen Sie ihn dann in Cursor, Copilot, v0, Lovable oder Bolt ein. Text funktioniert, wenn die Erfassung fehlschlägt.",
    readingTime: "12 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Web-App klonen/kopieren Sie jede Benutzeroberfläche von einer URL",
        paragraphs: ["Ein **web app clone**, mit dem Sie **copy any UI with AI** beginnen können, indem Sie eine öffentliche URL in eine Neuaufbauanweisung umwandeln und diese eingefrorene Spezifikation dann in Cursor, GitHub Copilot, v0, Lovable oder Bolt einfügen. Ein vages „Lass es wie diese App aussehen“ scheitert, weil Models generische Karten und Layouts erfinden; Ein **URL to prompt** plus optionaler ganzseitiger Screenshot sorgt stattdessen für Struktur, Hierarchie, Beschriftungen und visuelle Grundlage."],
      },
      {
        heading: "Bereiten Sie die Referenz vor, bevor Sie dazu aufgefordert werden",
        paragraphs: ["Wählen Sie zuerst ein **single screen** aus: Dashboard-Startseite, Einstellungsfeld oder Onboarding-Schritt – nicht ein ganzes Produkt. LinkToPrompt liest öffentliches HTML und führt JS-lastige Shells nicht vollständig aus. Wählen Sie daher eine URL, bei der wichtige Kopien und Strukturen im Originaldokument erscheinen."],
      },
      {
        heading: "Cursor: Dateien, Komponenten und Unterschiede",
        paragraphs: ["Cursor funktioniert am besten, wenn die Eingabeaufforderung **file boundaries** definiert. Fragen Sie in der ersten Nachricht nach `components/sidebar.tsx`, `app/(dashboard)/page.tsx` und einem `lib/mock-data.ts`. Fügen Sie den Wiederaufbauabschnitt LinkToPrompt als umzäunten Block mit der Bezeichnung `reference spec` ein."],
      },
      {
        heading: "v0: schnelle UI-Generierung aus der Struktur",
        paragraphs: ["v0 begünstigt den **component-level**-Ausgang. Reduzieren Sie die Neuaufbauaufforderung auf den Helden, das Feature-Raster und ein interaktives Widget. Platzieren Sie Design-Token oben (primäres Hexadezimalfeld, Schriftart, Randradius). v0 erfindet weiterhin Abstände, es sei denn, Sie zitieren „8px-Raster“ oder kopieren Token-Linien aus dem Designmodus."],
      },
      {
        heading: "Lovable und Bolt: Full-Stack-Geschosse",
        paragraphs: ["Lovable und Bolt wollen **product language**: User Stories, Datenmodelle und Bildschirme. Füttern Sie die LinkToPrompt-Ausgabe als „Bildschirm: Einstellungen“ mit aus dem HTML aufgezählten Feldern. Ordnen Sie jedem Feld Typ- und Validierungshinweise zu, die Sie ableiten (E-Mail, erforderlich, maximale Länge)."],
      },
      {
        heading: "Zuordnen von HTML-Regionen zu Komponenten",
        paragraphs: ["Lesen Sie die LinkToPrompt-Rekonstruktionsausgabe als **region list**: Kopfzeile, Hauptmarkierungen, Rand, wiederholte Kartenmuster und Formcluster. Zeichnen Sie schnell ein Kastendiagramm auf Papier oder in Excalidraw, bevor Sie dazu aufgefordert werden – Agenten spiegeln Ihre Zerlegung wider."],
      },
      {
        heading: "Überprüfen Sie die Checkliste, die von allen Tools gemeinsam genutzt wird",
        paragraphs: ["Vergleichen Sie **information architecture**: gleiche Anzahl primärer Navigationseinträge, gleiche Abschnittsreihenfolge, gleiche Überschriftenebenen. Typografische Skalierung und Farbrollen stehen an zweiter Stelle, sind aber für glaubwürdige Klone immer noch wichtig."],
      },
      {
        heading: "Verwandte Arbeitsabläufe",
        paragraphs: ["Bevorzugen Sie einen Strukturabbau vor dem Codieren? Siehe [. Benötigen Sie ein Füllgerüst? Siehe](/blog/reverse-engineer-website-with-ai)[.](/blog/web-app-clone-prompt-template)"],
      },
    ],
    faq: [
      {
        question: "Was bedeutet hier „Web-App klonen“ oder „jede Benutzeroberfläche kopieren“ mit KI?",
        answer: "Es bedeutet, eine öffentliche URL in eine Eingabeaufforderung für die Neuerstellung und optional einen ganzseitigen Screenshot umzuwandeln und diese eingefrorene Kurzbeschreibung dann in Cursor, Copilot, v0, Lovable oder Bolt einzufügen – ohne das Modell zu bitten, die Live-Site ohne fremde Hilfe zu durchsuchen.",
      },
      {
        question: "Kann ich mit KI eine beliebige Benutzeroberfläche aus einer öffentlichen Web-App kopieren?",
        answer: "Sie können aus einer öffentlichen URL eine strukturierte Rebuild-Eingabeaufforderung generieren und diese als Spezifikationshilfe verwenden. LinkToPrompt liest nur öffentliches HTML; Für markante Markenzeichen, Logos und geschützte Vermögenswerte müssen Sie weiterhin selbst Ersatz leisten, es sei denn, Sie verfügen über entsprechende Rechte.",
      },
      {
        question: "Ist es legal, die Benutzeroberfläche einer anderen Website zu klonen?",
        answer: "Mit öffentlichem HTML können Sie das Layout zum Lernen und Prototyping beschreiben. Für unverwechselbare Designs gelten weiterhin Urheberrecht, Warenzeichen und Handelsaufmachung. Verwenden Sie Klone privat zum Üben oder mit Original-Branding, es sei denn, Sie haben die Erlaubnis.",
      },
      {
        question: "Warum lässt sich meine JS-lastige App schlecht extrahieren?",
        answer: "LinkToPrompt führt nicht die vollständige Browser-JavaScript-Umgebung aus. Verwenden Sie eine statische Marketing-URL oder eine Dokumentenseite oder fügen Sie eine manuelle Kopie für fehlende Regionen hinzu.",
      },
      {
        question: "Welches Tool ist am schnellsten für eine pixelgenaue Kopie?",
        answer: "Keines garantiert Pixelperfektion. v0 ist schnell für Komponenten; Cursor ist für integrierte Repos stärker. Erwarten Sie manuelle Optimierung der Abstände und des Reaktionsverhaltens.",
      },
      {
        question: "Sollte ich den Rebuild- oder Design-Modus verwenden?",
        answer: "Neuaufbau für Komponentenstruktur und Bildschirmbereiche; Design für Token und visuelle Hierarchie. Viele Teams führen beides aus und führen die Abschnitte zu einer Master-Eingabeaufforderung zusammen.",
      },
      {
        question: "Wie vermeide ich unendliche KI-Refaktoren?",
        answer: "Zuerst die Struktur sperren, dann die visuellen Optimierungen. Definieren Sie Fertigkriterien (Übereinstimmung der Navigationsbeschriftungen, Übereinstimmung mit dem Hero-CTA-Text), bevor Sie nach Farb- oder Schattenanpassungen fragen.",
      },
      {
        question: "Gibt LinkToPrompt sowohl eine Eingabeaufforderung als auch einen Screenshot aus?",
        answer: "Ja. Bei jedem Lauf wird eine KI-fähige Texteingabeaufforderung aus öffentlichem HTML erstellt. Ein ganzseitiger Screenshot ist optional und wird neben der Eingabeaufforderung angezeigt, wenn die Aufnahme erfolgreich ist. Wenn der Screenshot fehlschlägt, funktioniert die Textaufforderung weiterhin.",
      },
    ],
  },
  "clone-website-with-claude-code": {
    title: "Klonen Sie eine Website mit Claude-Code (URL-Eingabeaufforderung + Screenshot)",
    description: "Klonen Sie eine Website mit Claude-Code: Verwandeln Sie eine öffentliche URL in eine KI-Eingabeaufforderung + optional einen ganzseitigen Screenshot und erstellen Sie dann das Layout für Ihr eigenes Projekt im Repo neu.",
    readingTime: "12 Min.",
    sections: [
      {
        heading: "Warum Claude Code eine eingefrorene Seite benötigt",
        paragraphs: ["Die Aufforderung an den Claude-Code zum „Klonen dieser Website“ von einer bloßen URL scheitert oft: Der Agent ruft die Live-Seite möglicherweise nicht wie erwartet ab oder er erfindet Layout und Kopie. Ein klarerer Pfad ist **URL → structured prompt (+ optional full-page screenshot) → ⟦B10⟧ Code**, sodass das Modell eingefrorene Beschriftungen, Abschnittsreihenfolge und visuelle Hinweise erhält, bevor es Ihr Repo bearbeitet."],
      },
      {
        heading: "Urheberrecht und Geltungsbereich: Layout neu erstellen, nicht Markenwerte",
        paragraphs: ["Behandeln Sie die Referenz als **inspiration for structure** – Abschnittsreihenfolge, Hierarchie und Interaktionsmuster – für Ihr eigenes Produkt. Versenden Sie keine Logos, Markenzeichen, proprietären Illustrationen oder wörtlichen Marketingaussagen eines anderen Unternehmens, als wären es Ihre eigenen."],
      },
      {
        heading: "Schritt-für-Schritt: URL zur Eingabeaufforderung + Screenshot für den Claude-Code",
        paragraphs: ["**1. Pick one public screen.** Wählen Sie eine Marketingseite, eine Dokumentenseite oder eine einfache Ziel-URL, auf der Überschriften und CTAs im anfänglichen HTML erscheinen. Schwere, vom Client gerenderte Shells können dünn extrahiert werden, da LinkToPrompt Seiten-JavaScript nicht vollständig ausführt."],
      },
      {
        heading: "Eingabeaufforderungsvorlage für Claude-Code kopieren und einfügen",
        paragraphs: ["Fügen Sie diesen Block nach Ihrem bereinigten LinkToPrompt-Export ein (oder führen Sie den Export unter der Überschrift „Referenzspezifikation“ zusammen). Passen Sie Pfade und Stapel an Ihr Repo an."],
      },
      {
        heading: "Claude Code: So unterweisen Sie den Agenten",
        paragraphs: ["Öffnen Sie Ihr Projekt im Claude-Code. Fügen Sie lieber `references/page-spec.md` (und `references/page.png`, sofern verfügbar) in das Repo ein, damit Sie den Agenten auf stabile Pfade verweisen können, anstatt jede Runde neu einzufügen."],
      },
      {
        heading: "Überprüfen Sie die Checkliste, bevor Sie den Umbau als abgeschlossen bezeichnen",
        paragraphs: ["Vergleichen Sie zuerst **information architecture**: dieselben primären Navigationsbeschriftungen, dieselbe Abschnittsreihenfolge, dieselben Überschriftenebenen wie die bereinigte Eingabeaufforderung. Vergleichen Sie dann die visuelle Hierarchie anhand des Screenshots auf einer Desktop-Breite, die Sie im Briefing genannt haben."],
      },
    ],
    faq: [
      {
        question: "Kann der Claude-Code stattdessen einfach die Live-URL öffnen?",
        answer: "Sie können eine URL in den Chat einfügen, Agenten benötigen jedoch weiterhin eine zuverlässige Seitenbeschreibung. LinkToPrompt verwandelt eine öffentliche URL in einen bearbeiteten Markdown-Brief (und optionalen Screenshot), den Sie in Git versionieren und sitzungsübergreifend wiederverwenden können.",
      },
      {
        question: "Muss der Screenshot gelingen?",
        answer: "Nein. LinkToPrompt generiert die Textaufforderung auch dann, wenn der Screenshot nicht verfügbar ist. Hängen Sie das Bild an, wenn Sie es haben. Andernfalls fahren Sie mit dem Text fort und achten Sie selbst auf visuelle Lücken.",
      },
      {
        question: "Welchen LinkToPrompt-Modus sollte ich mit Claude-Code verwenden?",
        answer: "Verwenden Sie Rebuild für Struktur und CTAs; Design für Token und visuelle Hierarchie. Viele Teams führen beides aus und führen die Abschnitte in einer Referenzdatei zusammen, bevor sie den Claude-Code aufrufen.",
      },
      {
        question: "Funktioniert dies auf einem JavaScript-lastigen SPA?",
        answer: "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur dünn extrahieren. Bevorzugen Sie eine statische Marketing- oder Dokumenten-URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie den Agenten informieren.",
      },
      {
        question: "Ist es in Ordnung, das Branding einer anderen Website zu kopieren?",
        answer: "Nein. Verwenden Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen neu zu erstellen. Ersetzen Sie Logos, Markenzeichen und unverwechselbare Markenwerte durch Ihre eigenen, es sei denn, Sie haben die entsprechende Erlaubnis.",
      },
    ],
  },
  "clone-website-with-cursor": {
    title: "Klonen Sie eine Website mit Cursor (Kostenlose URL → Eingabeaufforderung + Screenshot)",
    description: "Kostenlose URL-zu-Eingabeaufforderung für Cursor: Fügen Sie eine öffentliche Website ein, erhalten Sie einen KI-fähigen Markdown sowie einen optionalen ganzseitigen Screenshot, speichern Sie beides im Repository und erstellen Sie dann einen Bildschirm mit klaren Akzeptanzkriterien neu.",
    readingTime: "11 Min.",
    sections: [
      {
        heading: "Kurze Antwort: kostenlose URL → Eingabeaufforderung Cursor (+ ganzseitiger Screenshot)",
        paragraphs: ["Für **clone a website with ⟦B1⟧** (UI-Neuerstellung – nicht `git clone`) fügen Sie eine öffentliche URL in [/](https://www.linktoprompt.com/)[ein, wählen Sie](/#tool)**Rebuild** (oder **Design**), setzen Sie das Ziel auf **⟦B2⟧** und generieren Sie ein **free URL-to-prompt**-Briefing sowie ein **optional full-page screenshot**. Speichern Sie beide im Repo, @-erwähnen Sie sie und erstellen Sie einen Bildschirm mit klaren Akzeptanzkriterien neu. Die Aufforderung an Cursor, von einer bloßen URL aus „diese Website zu klonen“, schlägt normalerweise fehl – ​​der Agent füllt Lücken mit generischen Layouts."],
      },
      {
        heading: "Was Sie von einer öffentlichen URL erhalten",
        paragraphs: ["LinkToPrompt ruft öffentliches HTML ab (mit SSRF-Prüfungen), extrahiert Signale wie Titel, Meta-/OG-Tags, Überschriften, Navigationslinks, Schaltflächen, Formulare, sichtbaren Text innerhalb eines Budgets, Bildalternativen, Farben und verknüpfte Schriftarten und bittet OpenAI dann, eine ausgefeilte Eingabeaufforderung für Ihren Modus und Ihr Zieltool zu erstellen."],
      },
      {
        heading: "Schritt-für-Schritt: URL zur Cursor-Eingabeaufforderung + Screenshot",
        paragraphs: ["**1. Pick one screen.** Wählen Sie eine einzelne öffentliche Seite – Landing Hero, Preise oder Einstellungen – und nicht ein ganzes Produkt. Öffnen Sie [und fügen Sie die URL ein.](/#tool)"],
      },
      {
        heading: "So briefen Sie Cursor, damit der Klon auf den Schienen bleibt",
        paragraphs: ["Name **file boundaries** vorne: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Fügen Sie den Neuaufbauabschnitt LinkToPrompt als eingezäunten `reference spec` ein oder fügen Sie ihn per @-Anhängung an. Sagen Sie Cursor, dass der Abschlag normativ für **labels and section order** ist; Der Screenshot (falls beigefügt) ist maßgebend für **spacing, alignment, and visual weight** – und verbietet die Erfindung von Erfahrungsberichten, Kennzahlen oder Preisen, die nicht im Text enthalten sind."],
      },
      {
        heading: "Rebuild vs. Design-Modus innerhalb eines Cursor-Threads",
        paragraphs: ["Führen Sie **Rebuild** aus, wenn Sie Komponentenregionen und eine CTA-Kopie benötigen. Führen Sie **Design** aus, wenn der erste Durchgang strukturell richtig aussieht, aber Farben, Schriftrollen oder Abstände nicht stimmen – fügen Sie dann einen kurzen Token-Block in denselben Cursor-Thread ein. Viele Teams führen beide Exporte in einem `page-spec.md` zusammen, bevor sie nach Code fragen."],
      },
      {
        heading: "Überprüfen Sie die Checkliste, bevor Sie den Klon als erledigt bezeichnen",
        paragraphs: ["Vergleichen Sie **information architecture**: dieselben primären Navigationsbeschriftungen, dieselbe Abschnittsreihenfolge, dieselben Überschriftenebenen wie die bereinigte Eingabeaufforderung. Vergleichen Sie dann die visuelle Hierarchie anhand des Screenshots auf einer Desktop-Breite, die Sie im Briefing genannt haben."],
      },
      {
        heading: "Verwandte Arbeitsabläufe",
        paragraphs: ["Bevorzugen Sie andere Agenten? Siehe [,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[oder](/blog/clone-website-with-windsurf-replit-agent)[. Bauen in Lovable, Bolt oder v0? Siehe](/blog/clone-website-with-gemini)[. Eine Lovable/Bolt/v0-Vorschau in App Router verschieben? Siehe](/blog/website-to-lovable-bolt-⟦B3⟧-prompt)[. Modernisieren Sie Ihre eigene Website? Siehe](/blog/lovable-to-nextjs-prompt)[.](/blog/redesign-website-with-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "Wie klone ich eine Website mit Cursor (im Vergleich zum Klonen eines Git-Repos)?",
        answer: "Das Klonen einer Website in Cursor bedeutet, eine öffentliche Seite anhand einer strukturierten Eingabeaufforderung neu zu erstellen – nicht das Ausführen von git clone. Erstellen Sie mit LinkToPrompt eine URL-zu-Eingabeaufforderungsbeschreibung (und optional einen Screenshot), speichern Sie sie in Ihrem Repo, @-erwähnen Sie sie und bitten Sie Cursor, einen Bildschirm mit klaren Akzeptanzkriterien zu implementieren.",
      },
      {
        question: "Was ist eine Cursor-Klonaufforderung oder Website-Klonaufforderung?",
        answer: "Es handelt sich um eine eingefrorene, KI-fähige Markdown-Briefvorlage (plus optionalem ganzseitigen Screenshot), die die Beschriftungen, Abschnitte und das Layout einer öffentlichen Seite beschreibt, sodass Cursor den Bildschirm kopieren/neu erstellen kann, ohne anhand einer bloßen URL zu raten.",
      },
      {
        question: "Kann Cursor die Live-URL öffnen, anstatt LinkToPrompt zu verwenden?",
        answer: "Sie können eine URL in den Chat einfügen, Cursor benötigt jedoch weiterhin eine zuverlässige Seitenbeschreibung. LinkToPrompt verwandelt eine öffentliche URL in einen bearbeiteten Markdown-Brief (und optionalen Screenshot), den Sie konsistent in Git versionieren und @-erwähnen können.",
      },
      {
        question: "Muss der Screenshot für den Cursor-Workflow erfolgreich sein?",
        answer: "Nein. LinkToPrompt generiert die Textaufforderung auch dann, wenn der Screenshot nicht verfügbar ist. Hängen Sie das Bild an, wenn Sie es haben. Andernfalls fahren Sie mit dem Text fort und achten Sie selbst auf visuelle Lücken.",
      },
      {
        question: "Welchen LinkToPrompt-Modus sollte ich zum Klonen in Cursor verwenden?",
        answer: "Verwenden Sie Rebuild für Struktur und CTAs; Design für Token und visuelle Hierarchie. Viele Teams führen beides aus und führen die Abschnitte in einer Referenzdatei zusammen, bevor sie Cursor auffordern.",
      },
      {
        question: "Funktioniert dies auf einem JavaScript-lastigen SPA?",
        answer: "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur dünn extrahieren. Bevorzugen Sie eine statische Marketing- oder Dokumenten-URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie Cursor informieren.",
      },
      {
        question: "Ist es legal, das Design einer anderen Website in Cursor zu klonen?",
        answer: "Die Verwendung einer öffentlichen Seite als Lern- oder Prototyping-Spezifikation ist üblich, es gelten jedoch weiterhin Urheberrechte, Markenrechte und Handelsaufmachungen. Erstellen Sie es mit Ihrem eigenen Branding neu, es sei denn, Sie haben die Erlaubnis, besondere Designs oder Assets wiederzuverwenden.",
      },
      {
        question: "Gibt LinkToPrompt sowohl eine Eingabeaufforderung als auch einen Screenshot für Cursor aus?",
        answer: "Ja. Sie erhalten eine KI-fähige Textaufforderung aus öffentlichem HTML und optional einen ganzseitigen Screenshot zum Herunterladen. Wenn der Screenshot nicht verfügbar ist, funktioniert die Textaufforderung weiterhin für @-Erwähnungs-Workflows in Cursor.",
      },
    ],
  },
  "clone-website-with-gemini": {
    title: "Klonen Sie eine Website mit Gemini / Google AI Studio",
    description: "Klonen Sie eine Website mit Gemini: Fügen Sie eine URL in LinkToPrompt ein, kopieren Sie die AI-Eingabeaufforderung und optional einen ganzseitigen Screenshot und erstellen Sie sie dann in Gemini oder AI Studio neu.",
    readingTime: "11 Min.",
    sections: [
      {
        heading: "Kurze Antwort: URL zur Eingabeaufforderung, dann Gemini",
        paragraphs: ["Für **clone a website with ⟦B1⟧** (oder Google AI Studio / Gemini CLI) mithilfe eines URL-zu-Eingabeaufforderungs-Workflows: Fügen Sie eine öffentliche URL in [(oder](https://www.linktoprompt.com/)[) ein, kopieren Sie die generierte AI-fähige Textaufforderung und den optionalen ganzseitigen Screenshot, geben Sie beides an Gemini und bitten Sie es, einen Bildschirm für Ihr eigenes Produkt neu zu erstellen. Eine bloße „Diese Site klonen“-Meldung lässt das Modell die Beschriftungen und das Layout erraten; Ein eingefrorener Slip sorgt dafür, dass es auf dem Boden bleibt.](/#tool)"],
      },
      {
        heading: "Urheberrecht und Marken: Muster neu erstellen, keine Markenwerte",
        paragraphs: ["Verwenden Sie eine Referenzseite für **learn layout and information architecture** – Abschnittsreihenfolge, Hierarchie, Interaktionsmuster – für Ihr eigenes Produkt. Versenden Sie keine Logos, Markenzeichen, proprietären Illustrationen oder wörtlichen Marketingaussagen eines anderen Unternehmens, als wären es Ihre eigenen."],
      },
      {
        heading: "Schritt-für-Schritt: URL einfügen → Eingabeaufforderung (+ Screenshot) → Gemini",
        paragraphs: ["**1. Pick one public screen.** Wählen Sie eine Marketingseite, eine Dokumentenseite oder eine einfache Ziel-URL, auf der Überschriften und CTAs im anfänglichen HTML erscheinen. Schwere, vom Client gerenderte Shells können dünn extrahiert werden, da LinkToPrompt Seiten-JavaScript nicht vollständig ausführt."],
      },
      {
        heading: "Gemini App, Google AI Studio und Gemini CLI",
        paragraphs: ["**⟦B1⟧ app** – Fügen Sie den Abschnitt „Neuaufbau“ LinkToPrompt ein und hängen Sie dann den ganzseitigen Screenshot an, wenn Ihr Chat Bilder unterstützt. Führen Sie mit Anweisungen: Behandeln Sie den Preisnachlass als maßgebend für Beschriftungen und Abschnittsreihenfolge. Verwenden Sie das Bild für Abstand und visuelle Gewichtung. Verbieten Sie das Erfinden von Erfahrungsberichten, Kennzahlen oder Preisen, die nicht im Text enthalten sind."],
      },
      {
        heading: "Kurzbeschreibung zum Kopieren und Einfügen Gemini kann folgen",
        paragraphs: ["Fügen Sie diesen Block nach Ihrem bereinigten LinkToPrompt-Export ein (oder führen Sie den Export unter „Referenzspezifikation“ zusammen). Passen Sie Stapel und Pfade an Ihr Projekt an."],
      },
      {
        heading: "Tipps für eine gute Iterationsschleife",
        paragraphs: ["Trennen Sie **structure**-Durchgänge von **visual**-Durchgängen. Überschriften, CTAs und Kartenanzahlen werden zuerst mit dem Abschlag abgeglichen; Passen Sie dann den Abstand und die Farbe anhand des Screenshots an. Das Mischen beider Elemente in jeder Nachricht lädt dazu ein, das Arbeitslayout neu zu schreiben."],
      },
      {
        heading: "Verwandte Arbeitsabläufe",
        paragraphs: ["Bevorzugen Sie einen IDE-Agenten anstelle eines Chats? Siehe [oder](/blog/clone-website-with-cursor)[. Bevorzugen Sie den Code Claude oder Windsurf? Siehe](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "Kann Gemini stattdessen einfach die Live-URL öffnen?",
        answer: "Sie können eine URL in den Chat einfügen, wenn Such- oder Abruffunktionen verfügbar sind. Die Ergebnisse variieren jedoch je nach Produkt und Richtlinie. LinkToPrompt verwandelt eine öffentliche URL in einen bearbeiteten Markdown-Brief (und optionalen Screenshot), den Sie in allen Gemini App-, AI Studio- oder CLI-Sitzungen konsistent wiederverwenden können.",
      },
      {
        question: "Muss der Screenshot gelingen?",
        answer: "Nein. LinkToPrompt generiert die Textaufforderung auch dann, wenn der Screenshot nicht verfügbar ist. Hängen Sie das Bild an, wenn Sie es haben. Andernfalls fahren Sie mit dem Text fort und achten Sie selbst auf visuelle Lücken.",
      },
      {
        question: "Welchen LinkToPrompt-Modus soll ich für Gemini verwenden?",
        answer: "Verwenden Sie Rebuild für Struktur und CTAs; Design für Token und visuelle Hierarchie; Kontext, wenn Sie nur Seitentext zur Analyse benötigen. Viele Arbeitsabläufe führen „Neu erstellen und entwerfen“ aus und führen dann die Abschnitte zusammen, bevor sie in Gemini eingefügt werden.",
      },
      {
        question: "Unterscheidet sich Google AI Studio von der Gemini-App für diesen Workflow?",
        answer: "Beide können einen eingefügten LinkToPrompt-Brief akzeptieren. AI Studio wird häufig für länger strukturierte Eingabeaufforderungen und Iterationen verwendet. Die Gemini-App ist praktisch für schnelle multimodale Chats, wenn das Anhängen von Bildern verfügbar ist. Das Briefing und die Checkliste für die Abnahme bleiben gleich.",
      },
      {
        question: "Ist das dasselbe wie das Kopieren des Brandings einer anderen Website?",
        answer: "Nein. Verwenden Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen neu zu erstellen. Ersetzen Sie Logos, Markenzeichen und unverwechselbare Markenwerte, es sei denn, Sie haben die entsprechende Erlaubnis.",
      },
      {
        question: "Funktioniert dies auf einem JavaScript-lastigen SPA?",
        answer: "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur dünn extrahieren. Bevorzugen Sie eine statische Marketing- oder Dokumenten-URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie Gemini informieren.",
      },
    ],
  },
  "clone-website-with-github-copilot": {
    title: "So klonen Sie eine Website mit GitHub Copilot (Agent-Modus)",
    description: "Klonen Sie eine Website mit dem Agentenmodus GitHub Copilot in VS Code: Fügen Sie eine URL in LinkToPrompt ein, kopieren Sie die Eingabeaufforderung (+ optionaler Screenshot) und iterieren Sie dann in Copilot.",
    readingTime: "12 Min.",
    sections: [
      {
        heading: "Kurze Antwort: URL zur Eingabeaufforderung, dann Copilot Agentenmodus",
        paragraphs: ["Für **clone a website with ⟦B3⟧ ⟦B1⟧ (agent mode)** mit einem URL-zu-Eingabeaufforderungs-Workflow: Fügen Sie eine öffentliche URL in [(oder](https://www.linktoprompt.com/)[) ein, kopieren Sie die generierte AI-fähige Textaufforderung und den optionalen ganzseitigen Screenshot, geben Sie diese Artefakte dann an Copilot in](/#tool)**agent mode** in VS Code und iterieren Sie. Bei einem bloßen „Diese Website klonen“-Chat muss der Agent über Beschriftungen und Layout rätseln; Ein eingefrorener Slip sorgt dafür, dass es auf dem Boden bleibt."],
      },
      {
        heading: "Urheberrecht und Marken: Muster neu erstellen, keine Markenwerte",
        paragraphs: ["Verwenden Sie eine Referenzseite für **learn layout and information architecture** – Abschnittsreihenfolge, Hierarchie, Interaktionsmuster – für Ihr eigenes Produkt. Versenden Sie keine Logos, Markenzeichen, proprietären Illustrationen oder wörtlichen Marketingaussagen eines anderen Unternehmens, als wären es Ihre eigenen."],
      },
      {
        heading: "Schritt-für-Schritt: URL einfügen → Eingabeaufforderung (+ Screenshot) → Copilot",
        paragraphs: ["**1. Pick one public screen.** Wählen Sie eine Marketingseite, eine Dokumentenseite oder eine einfache Ziel-URL, auf der Überschriften und CTAs im anfänglichen HTML erscheinen. Schwere, vom Client gerenderte Shells können dünn extrahiert werden, da LinkToPrompt Seiten-JavaScript nicht vollständig ausführt."],
      },
      {
        heading: "GitHub Copilot Agentenmodus: So führen Sie die Schleife aus",
        paragraphs: ["Öffnen Sie in VS Code die Copilot-Chat-Ansicht und wählen Sie **Agent** aus der Dropdown-Liste „Agenten/Modus“ aus (Bezeichnungen können sich ändern; überprüfen Sie die aktuellen GitHub-Copilot-Dokumente, wenn Ihre Benutzeroberfläche davon abweicht). Der Agentenmodus ist für mehrstufiges Arbeiten konzipiert: Er kann den Arbeitsbereich durchsuchen, Dateibearbeitungen vorschlagen und von Ihnen genehmigte Terminalbefehle ausführen, bis die Aufgabe erledigt ist oder Sie sie umleiten."],
      },
      {
        heading: "Tipps für eine gute Iterationsschleife",
        paragraphs: ["Trennen Sie **structure**-Durchgänge von **visual**-Durchgängen. Überschriften, CTAs und Kartenanzahlen werden zuerst mit dem Abschlag abgeglichen; Passen Sie dann den Abstand und die Farbe anhand des Screenshots an. Das Mischen beider Elemente in jeder Nachricht lädt dazu ein, das Arbeitslayout neu zu schreiben."],
      },
      {
        heading: "Verwandte Arbeitsabläufe",
        paragraphs: ["Bevorzugen Sie Cursor-spezifische @-Erwähnungsgewohnheiten? Siehe [. Bevorzugen Sie den Code Claude oder Windsurf? Siehe](/blog/clone-website-with-cursor)[und](/blog/clone-website-with-claude-code)[. Bevorzugen Sie Gemini? Siehe](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "Kann Copilot stattdessen einfach die Live-URL öffnen?",
        answer: "Sie können eine URL in den Chat einfügen, Agenten benötigen jedoch weiterhin eine zuverlässige Seitenbeschreibung. LinkToPrompt verwandelt eine öffentliche URL in einen bearbeiteten Markdown-Brief (und optionalen Screenshot), den Sie in Git versionieren und konsistent anhängen können.",
      },
      {
        question: "Muss der Screenshot gelingen?",
        answer: "Nein. LinkToPrompt generiert die Textaufforderung auch dann, wenn der Screenshot nicht verfügbar ist. Hängen Sie das Bild an, wenn Sie es haben. Andernfalls fahren Sie mit dem Text fort und achten Sie selbst auf visuelle Lücken.",
      },
      {
        question: "Welchen LinkToPrompt-Modus sollte ich für den Copilot-Agentenmodus verwenden?",
        answer: "Verwenden Sie Rebuild für Struktur und CTAs; Design für Token und visuelle Hierarchie. Viele Workflows führen beide aus und führen die Abschnitte in einer Referenzdatei zusammen, bevor sie Copilot auffordern.",
      },
      {
        question: "Ist das dasselbe wie das Kopieren des Brandings einer anderen Website?",
        answer: "Nein. Verwenden Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen neu zu erstellen. Ersetzen Sie Logos, Markenzeichen und unverwechselbare Markenwerte, es sei denn, Sie haben die entsprechende Erlaubnis.",
      },
      {
        question: "Funktioniert dies auf einem JavaScript-lastigen SPA?",
        answer: "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur dünn extrahieren. Bevorzugen Sie eine statische Marketing- oder Dokumenten-URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie Copilot informieren.",
      },
    ],
  },
  "clone-website-with-lovable": {
    title: "Klonen Sie eine Website mit Lovable (URL → Lovable Eingabeaufforderung + Screenshot)",
    description: "Klonen Sie eine Website mit Lovable: Fügen Sie eine öffentliche URL in LinkToPrompt ein, generieren Sie eine Lovable-fähige Markdown-Eingabeaufforderung sowie optional einen ganzseitigen Screenshot und erstellen Sie dann Abschnitt für Abschnitt in lovable.dev neu.",
    readingTime: "11 Min.",
    sections: [
      {
        heading: "Kurze Antwort: URL → Eingabeaufforderung Lovable (+ Screenshot)",
        paragraphs: ["Fügen Sie für **clone a website with ⟦B2⟧** (lovable.dev) eine öffentliche URL in [(oder](https://www.linktoprompt.com/)[) ein, wählen Sie den Modus](/#tool)**Rebuild this web app** oder **Copy the design**, stellen Sie das Zieltool auf **⟦B3⟧** ein und kopieren Sie dann die AI-ready Markdown-Eingabeaufforderung. Fügen Sie dieses Briefing in Lovable ein und hängen Sie optional den ganzseitigen Screenshot von LinkToPrompt in derselben Chat-Runde an, um die Layouttreue zu gewährleisten. Durchlaufen Sie Abschnitt für Abschnitt (Navigationsleiste, Held, Preise, Dashboard), behalten Sie die Produktregeln im Lovable-Know-how bei, wenn das Projekt dies unterstützt, und verfeinern Sie es dann mit Checklisten-Antworten – keine vagen „Machen Sie es näher“-Fragen."],
      },
      {
        heading: "Warum ein dedizierter Lovable-Workflow ein vages „Diese URL klonen“ übertrifft",
        paragraphs: ["Lovable ist stark bei chatgesteuerten Apps und Landing-Shells. Es crawlt einen Live-Konkurrenten während des Chats nicht zuverlässig. Durch die Übergabe eines LinkToPrompt-Exports – Struktur, CTA-Strings und optionales ganzseitiges Bild – wird „so etwas machen“ zu einem fundierten Umbauauftrag."],
      },
      {
        heading: "Schritt-für-Schritt: URL einfügen → Eingabeaufforderung Lovable → Neu erstellen",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Öffnen Sie [. Verwenden Sie eine Seite, auf der sich wichtige Kopien im anfänglichen HTML-Code befinden – und kein Dashboard, auf dem nur die Anmeldung möglich ist.](/#tool)"],
      },
      {
        heading: "Tipps zur abschnittsweisen Eingabeaufforderung für Lovable",
        paragraphs: ["Führen Sie mit einem einzeiligen Ziel, dann dem LinkToPrompt-Neuaufbau- (und optionalem Design-)Block. Beispiel: „Erstellen Sie diesen einzelnen Marketingbildschirm als Demo mit Scheindaten neu. Reagieren + Tailwind. Keine Authentifizierung. Erfinden Sie keine Testimonials, Kennzahlen oder Auszeichnungen.“"],
      },
      {
        heading: "Lovable Wissens- und Kontexttipps",
        paragraphs: ["Behandeln Sie Lovable-Wissen (oder alle dauerhaften Projektanweisungen) als den Ort für **durable constraints**: Stack, Mock-Data-Regeln, Markenstimme und „Niemals Social Proof erfinden“. Behalten Sie den **page-specific** LinkToPrompt-Export im Chat (oder einer angehefteten Datei), damit Wissen kurz und auf allen Bildschirmen wiederverwendbar bleibt."],
      },
      {
        heading: "Ehrliche Einschränkungen",
        paragraphs: ["LinkToPrompt liest **public HTML only**. Authentifizierungsgeschützte Seiten, Paywalls und Localhost-URLs liegen außerhalb des Geltungsbereichs. JavaScript-lastige SPAs extrahieren möglicherweise dünn, weil Seiten-JS nicht vollständig ausgeführt wird – bevorzugen Sie eine statische Marketing- oder Dokumenten-URL oder fügen Sie fehlende Bereiche manuell hinzu, bevor Sie sie in Lovable einfügen."],
      },
    ],
    faq: [
      {
        question: "Wie klone ich eine Website mit Lovable mithilfe einer URL?",
        answer: "Fügen Sie eine öffentliche URL in LinkToPrompt ein, wählen Sie „Design neu erstellen“ oder „Kopieren“, stellen Sie das Zieltool auf Lovable ein, kopieren Sie die Markdown-Eingabeaufforderung (und optional einen ganzseitigen Screenshot), fügen Sie in Lovable ein und iterieren Sie dann Abschnitt für Abschnitt mit Checklistenantworten.",
      },
      {
        question: "Was ist eine Aufforderung zum Klonen einer Website „lovable.dev“?",
        answer: "Es handelt sich um ein KI-fähiges Markdown-Briefing – Struktur, Beschriftungen und Layout-Hinweise aus öffentlichem HTML – optional gepaart mit einem ganzseitigen Screenshot. Sie fügen das eingefrorene Briefing in Lovable ein, anstatt zu hoffen, dass das Model mitten im Chat die Live-Site durchsuchen kann.",
      },
      {
        question: "Sollte ich „Neu erstellen“ oder „Das Design kopieren“ für Lovable verwenden?",
        answer: "Verwenden Sie „Neu erstellen“ für Abschnittsreihenfolge, Regionen und CTAs. Verwenden Sie „Kopieren Sie das Design“ für Farben, Typ und Abstand. Viele Workflows führen beide aus und führen die Abschnitte zusammen, bevor sie in Lovable eingefügt werden.",
      },
      {
        question: "Muss ich den ganzseitigen Screenshot in Lovable anhängen?",
        answer: "Nein. Die Textaufforderung wird selbst aus öffentlichem HTML generiert. Das Anhängen des Screenshots im selben Lovable-Chat-Zug verbessert die Layouttreue, wenn die Aufnahme erfolgreich ist. Wenn das Bild nicht verfügbar ist, fahren Sie mit der Textaufforderung fort.",
      },
      {
        question: "Wie soll ich Lovable-Wissen mit einem LinkToPrompt-Export verwenden?",
        answer: "Setzen Sie dauerhafte Regeln in Knowledge ein (Stapel, Scheindaten, keine erfundenen Testimonials). Behalten Sie den seitenspezifischen LinkToPrompt-Markdown im Chat bei, damit jeder Bildschirm geerdet bleibt, ohne das Wissen aufzublähen.",
      },
      {
        question: "Funktioniert dies auf einer JavaScript-lastigen SPA oder einer authentifizierten Seite?",
        answer: "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur dünn extrahieren. Authentifizierungsgeschützte Seiten liegen außerhalb des Gültigkeitsbereichs. Bevorzugen Sie eine öffentliche Marketing- oder Dokumenten-URL oder fügen Sie fehlende Regionen manuell hinzu.",
      },
      {
        question: "Ist dies dasselbe wie der Vergleichsführer Bolt / Lovable / v0?",
        answer: "Nein. Dieser Leitfaden vergleicht Bolt, Lovable und v0 für die App- und Shop-Erstellung. Bei diesem Artikel handelt es sich um einen dedizierten Lovable-Workflow: LinkToPrompt → Lovable Eingabeaufforderung (+ Screenshot) → Abschnittsiteration → optionale Next.js-Übergabe.",
      },
    ],
  },
  "clone-website-with-v0": {
    title: "Klonen Sie eine Website mit v0 (URL → v0 Eingabeaufforderung + Screenshot)",
    description: "Klonen Sie eine Website mit v0: Fügen Sie eine öffentliche URL in LinkToPrompt ein, generieren Sie eine v0-bereite Markdown-Eingabeaufforderung sowie einen optionalen ganzseitigen Screenshot und erstellen Sie sie dann mit Tailwind und shadcn/ui neu.",
    readingTime: "11 Min.",
    sections: [
      {
        heading: "Kurze Antwort: URL → Eingabeaufforderung v0 (+ Screenshot)",
        paragraphs: ["Fügen Sie für **clone a website with ⟦B2⟧** (Vercels UI-Generator) eine öffentliche URL in [(oder](https://www.linktoprompt.com/)[) ein, wählen Sie den Modus](/#tool)**Rebuild this web app** oder **Copy the design**, stellen Sie das Zieltool auf **⟦B3⟧** ein und kopieren Sie dann die AI-ready Markdown-Eingabeaufforderung. Fügen Sie dieses Briefing in v0 ein und hängen Sie optional den ganzseitigen Screenshot von LinkToPrompt im selben Eingabeaufforderungsfeld an, um die Layouttreue zu gewährleisten. Durchlaufen Sie Abschnitt für Abschnitt (Navigationsleiste, Held, Preise, Dashboard) mit Tailwind + shadcn/ui und exportieren oder installieren Sie es dann in ein Next.js App Router-Projekt."],
      },
      {
        heading: "Warum ein dedizierter v0-Workflow ein vages „Diese URL klonen“ übertrifft",
        paragraphs: ["v0 eignet sich hervorragend für Benutzeroberflächen in Komponentengröße mit den Standardeinstellungen Tailwind und shadcn/ui. Es crawlt einen Live-Konkurrenten während des Chats nicht zuverlässig. Durch die Übergabe eines LinkToPrompt-Exports – Struktur, CTA-Strings und optionales ganzseitiges Bild – wird „so etwas machen“ zu einem fundierten Umbauauftrag."],
      },
      {
        heading: "Schritt-für-Schritt: URL einfügen → Eingabeaufforderung v0 → Neu erstellen → Next.js",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Öffnen Sie [. Verwenden Sie eine Seite, auf der sich wichtige Kopien im anfänglichen HTML-Code befinden – und kein Dashboard, auf dem nur die Anmeldung möglich ist.](/#tool)"],
      },
      {
        heading: "Prompt-Verfeinerungstipps für Tailwind + shadcn/ui in v0",
        paragraphs: ["Führen Sie mit einem einzeiligen Stack-Header und dann mit dem LinkToPrompt-Rebuild-Block (und optionalem Design-Block) ein. Beispiel: „Einzelner Marketingbildschirm. Next.js App Router. Tailwind CSS. Bevorzugen Sie shadcn/ui. Nur Scheindaten. Erfinden Sie keine Testimonials, Metriken oder Auszeichnungen.“"],
      },
      {
        heading: "Ehrliche Einschränkungen",
        paragraphs: ["LinkToPrompt liest **public HTML only**. Authentifizierungsgeschützte Seiten, Paywalls und Localhost-URLs liegen außerhalb des Geltungsbereichs. JavaScript-lastige SPAs extrahieren möglicherweise dünn, weil Seiten-JS nicht vollständig ausgeführt wird – bevorzugen Sie eine statische Marketing- oder Dokumenten-URL oder fügen Sie fehlende Bereiche manuell hinzu, bevor Sie sie in v0 einfügen."],
      },
    ],
    faq: [
      {
        question: "Wie klone ich eine Website mit v0 mithilfe einer URL?",
        answer: "Fügen Sie eine öffentliche URL in LinkToPrompt ein, wählen Sie „Neu erstellen“ oder „Design kopieren“, stellen Sie das Zieltool auf v0 ein, kopieren Sie die Markdown-Eingabeaufforderung (und optional einen ganzseitigen Screenshot), fügen Sie in v0 ein, iterieren Sie mit Tailwind und shadcn/ui und exportieren Sie dann in ein Next.js App Router-Projekt.",
      },
      {
        question: "Was ist eine v0.dev-Website-Klonaufforderung?",
        answer: "Es handelt sich um ein KI-fähiges Markdown-Briefing – Struktur, Beschriftungen und Layout-Hinweise aus öffentlichem HTML – optional gepaart mit einem ganzseitigen Screenshot. Sie fügen das eingefrorene Briefing in v0 ein, anstatt zu hoffen, dass das Model mitten im Chat die Live-Site durchsuchen kann.",
      },
      {
        question: "Sollte ich „Neu erstellen“ oder „Das Design kopieren“ für v0 verwenden?",
        answer: "Verwenden Sie „Neu erstellen“ für Abschnittsreihenfolge, Regionen und CTAs. Verwenden Sie „Kopieren Sie das Design“ für Farben, Typ und Abstand. Viele Workflows führen beide aus und führen die Abschnitte zusammen, bevor sie in v0 eingefügt werden.",
      },
      {
        question: "Muss ich den ganzseitigen Screenshot in v0 anhängen?",
        answer: "Nein. Die Textaufforderung wird selbst aus öffentlichem HTML generiert. Das Anhängen des Screenshots im Eingabeaufforderungsfeld von v0 trägt zur Genauigkeit des Layouts bei, wenn die Aufnahme erfolgreich ist. Wenn das Bild nicht verfügbar ist, fahren Sie mit der Textaufforderung fort.",
      },
      {
        question: "Kann ich eine Website-URL in eine v0 shadcn/Tailwind-Neukonstruktion umwandeln?",
        answer: "Ja. Generieren Sie ein auf v0 ausgerichtetes LinkToPrompt-Briefing, fragen Sie v0 nach Tailwind + shadcn/UI-Komponenten, die den Beschriftungen und der Hierarchie der Eingabeaufforderung entsprechen, und exportieren Sie es dann in Ihr Next.js App Router-Repository. Ersetzen Sie das Branding von Drittanbietern vor dem Versand.",
      },
      {
        question: "Funktioniert dies auf einer JavaScript-lastigen SPA oder einer authentifizierten Seite?",
        answer: "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur dünn extrahieren. Authentifizierungsgeschützte Seiten liegen außerhalb des Gültigkeitsbereichs. Bevorzugen Sie eine öffentliche Marketing- oder Dokumenten-URL oder fügen Sie fehlende Regionen manuell hinzu.",
      },
      {
        question: "Ist dies dasselbe wie der Vergleichsführer Bolt / Lovable / v0?",
        answer: "Nein. Dieser Leitfaden vergleicht Bolt, Lovable und v0 für die App- und Shop-Erstellung. Bei diesem Artikel handelt es sich um einen dedizierten v0-Workflow: LinkToPrompt → v0-Eingabeaufforderung (+ Screenshot) → Tailwind/shadcn-Iteration → Next.js-Export.",
      },
    ],
  },
  "clone-website-with-windsurf-replit-agent": {
    title: "Klonen Sie eine Website mit dem Windsurf- oder Replit-Agenten",
    description: "Klonen Sie eine Website mit Windsurf Cascade oder Replit Agent: Fügen Sie eine URL in LinkToPrompt ein, kopieren Sie die Eingabeaufforderung (+ optionaler Screenshot) und iterieren Sie dann im Agenten.",
    readingTime: "12 Min.",
    sections: [
      {
        heading: "Kurze Antwort: URL zur Eingabeaufforderung, dann Windsurf oder Replit Agent",
        paragraphs: ["Für **clone a website with ⟦B1⟧ or ⟦B3⟧ Agent** mit einem URL-zu-Prompt-Workflow: Fügen Sie eine öffentliche URL in [(oder](https://www.linktoprompt.com/)[) ein, kopieren Sie die generierte AI-fähige Textaufforderung und den optionalen ganzseitigen Screenshot, fügen Sie diese Artefakte dann in den Cascade-Chat von Windsurf oder den Replit-Agenten ein und wiederholen Sie den Vorgang. Eine bloße „Diese Website klonen“-Meldung lässt Agenten die Bezeichnungen und das Layout erraten; Ein eingefrorener Slip hält sie auf dem Boden.](/#tool)"],
      },
      {
        heading: "Urheberrecht und Marken: Muster neu erstellen, keine Markenwerte",
        paragraphs: ["Verwenden Sie eine Referenzseite für **learn layout and information architecture** – Abschnittsreihenfolge, Hierarchie, Interaktionsmuster – für Ihr eigenes Produkt. Versenden Sie keine Logos, Markenzeichen, proprietären Illustrationen oder wörtlichen Marketingaussagen eines anderen Unternehmens, als wären es Ihre eigenen."],
      },
      {
        heading: "Schritt-für-Schritt: URL einfügen → Eingabeaufforderung (+ Screenshot) → Agent",
        paragraphs: ["**1. Pick one public screen.** Wählen Sie eine Marketingseite, eine Dokumentenseite oder eine einfache Ziel-URL, auf der Überschriften und CTAs im anfänglichen HTML erscheinen. Schwere, vom Client gerenderte Shells können dünn extrahiert werden, da LinkToPrompt Seiten-JavaScript nicht vollständig ausführt."],
      },
      {
        heading: "Windsurf Cascade: So führen Sie die Schleife aus",
        paragraphs: ["Öffnen Sie in Windsurf Ihr Projekt und verwenden Sie Cascade mit dem bereinigten Markdown (und optionalem Screenshot). Fügen Sie das Briefing lieber in das Repo ein – zum Beispiel `references/page-spec.md` –, damit Cascade einen stabilen Pfad lesen kann, anstatt es jedes Mal aufwändig neu einfügen zu müssen."],
      },
      {
        heading: "Replit Agent: So führen Sie die Schleife aus",
        paragraphs: ["Öffnen Sie in einem Replit-Projekt den Agenten (oder einen Chat im Agentenstil für Ihren Arbeitsbereich) und fügen Sie den bereinigten LinkToPrompt-Export als erstes Briefing ein. Führen Sie mit Stack- und Nicht-Zielen, die der gewünschten Struktur der Replit-App entsprechen – Sprache, Frameworks und „nur Scheindaten“."],
      },
      {
        heading: "Tipps für eine gute Iterationsschleife",
        paragraphs: ["Trennen Sie **structure**-Durchgänge von **visual**-Durchgängen. Überschriften, CTAs und Kartenanzahlen werden zuerst mit dem Abschlag abgeglichen; Passen Sie dann den Abstand und die Farbe anhand des Screenshots an. Das Mischen beider Elemente in jeder Nachricht lädt dazu ein, das Arbeitslayout neu zu schreiben."],
      },
      {
        heading: "Verwandte Arbeitsabläufe",
        paragraphs: ["Benötigen Sie Cursor-spezifische @-Erwähnungsgewohnheiten? Siehe [. Bevorzugen Sie GitHub Copilot im VS-Code? Siehe](/blog/clone-website-with-cursor)[. Bevorzugen Sie Claude-Code mit einem gemeinsamen Windsurf-Pfad? Siehe](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "Kann der Agent Windsurf oder Replit stattdessen einfach die Live-URL öffnen?",
        answer: "Sie können eine URL in den Chat einfügen, Agenten benötigen jedoch weiterhin eine zuverlässige Seitenbeschreibung. LinkToPrompt verwandelt eine öffentliche URL in einen bearbeiteten Markdown-Brief (und optionalen Screenshot), den Sie sitzungsübergreifend wiederverwenden können.",
      },
      {
        question: "Muss der Screenshot gelingen?",
        answer: "Nein. LinkToPrompt generiert die Textaufforderung auch dann, wenn der Screenshot nicht verfügbar ist. Hängen Sie das Bild an, wenn Sie es haben. Andernfalls fahren Sie mit dem Text fort und achten Sie selbst auf visuelle Lücken.",
      },
      {
        question: "Welchen LinkToPrompt-Modus sollte ich für Windsurf oder Replit Agent verwenden?",
        answer: "Verwenden Sie Rebuild für Struktur und CTAs; Design für Token und visuelle Hierarchie. Viele Workflows führen beide aus und führen die Abschnitte in einer Referenzdatei zusammen, bevor sie den Agenten dazu auffordern.",
      },
      {
        question: "Ist das dasselbe wie das Kopieren des Brandings einer anderen Website?",
        answer: "Nein. Verwenden Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen neu zu erstellen. Ersetzen Sie Logos, Markenzeichen und unverwechselbare Markenwerte, es sei denn, Sie haben die entsprechende Erlaubnis.",
      },
      {
        question: "Funktioniert dies auf einem JavaScript-lastigen SPA?",
        answer: "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur dünn extrahieren. Bevorzugen Sie eine statische Marketing- oder Dokumenten-URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie den Agenten informieren.",
      },
    ],
  },
  "copy-ui-section-from-website-ai": {
    title: "Kopieren Sie einen beliebigen UI-Abschnitt von einer Website mit KI (Eingabeaufforderung + Screenshot)",
    description: "Kopieren Sie eine beliebige Benutzeroberfläche bzw. kopieren Sie einen Benutzeroberflächenabschnitt von einer Website mit KI: Fügen Sie eine öffentliche URL für eine Navigationsleiste, einen Helden, einen Preis oder eine Fußzeile sowie optional einen ganzseitigen Screenshot ein – für Cursor, v0, Lovable oder Bolt.",
    readingTime: "11 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Kopieren Sie einen UI-Abschnitt, nicht die ganze Seite",
        paragraphs: ["Um **copy UI from a website with AI** zu erreichen, ohne die gesamte Seite neu zu erstellen, richten Sie den Job auf **one section** ein – Navigationsleiste, Held, Preistabelle, Fußzeile, Funktionsraster oder FAQ-Akkordeon. Fügen Sie eine öffentliche URL in [(oder](https://www.linktoprompt.com/)[) ein, generieren Sie ein KI-fähiges](/#tool)**text prompt** plus ein **optional full-page screenshot** und teilen Sie dann Cursor, v0, Lovable oder Bolt mit, welches Band implementiert und was ignoriert werden soll. Wenn die Erfassung fehlschlägt, wird der **text prompt still works**."],
      },
      {
        heading: "Warum abschnittsbezogene Eingabeaufforderungen besser sind als „Kopieren Sie jede Benutzeroberfläche“-Dumps",
        paragraphs: ["Eine vage „Kopieren Sie jede Benutzeroberfläche“-Aufforderung führt oft zu einer ganzen Seite mit erfundenen Karten. Eine abschnittsbezogene Eingabeaufforderung benennt **region**, listet **labels and structure** aus dem LinkToPrompt-Export auf und gibt **non-goals** an (keine Fußzeile, keine Authentifizierung, kein zweites CTA-Band)."],
      },
      {
        heading: "Schritt 1: Erstellen Sie das Seitenbriefing und schneiden Sie dann ein Band heraus",
        paragraphs: ["Öffnen Sie [. Fügen Sie ein](/#tool)**public http(s) URL** ein. Verwenden Sie **Rebuild**, wenn Sie die Reihenfolge der Regionen, CTAs und feldähnliche Beschriftungen benötigen. Verwenden Sie **Design**, wenn Sie hauptsächlich Farb-/Typrollen für dasselbe Band benötigen. Wählen Sie das Zielwerkzeug aus, in das Sie als Nächstes einfügen möchten."],
      },
      {
        heading: "Navigationsleiste/Kopfzeile: Was in die Eingabeaufforderung eingefügt werden soll",
        paragraphs: ["Listen Sie **logo treatment** (Textwortmarke vs. Bildplatzhalter), **primary nav labels in order**, **utility links** (Anmeldung, Dokumente) und **primary CTA** Text auf. Sagen Sie, ob der Riegel klebrig ist und ob das Handy eine Hamburgerschublade verwendet."],
      },
      {
        heading: "Held: Überschrift, Zwischenüberschrift, CTAs, visueller Anker",
        paragraphs: ["Wiederholen Sie **H1, subhead, primary CTA, secondary CTA** aus dem bereinigten Export. Beschreiben Sie den visuellen Ankertyp (Produktfoto, Illustration, abstraktes Panel) – nicht „schönes Bild rechts“."],
      },
      {
        heading: "Preistabelle und Fußzeile: Strukturierte Listen schlagen die Stimmung",
        paragraphs: ["**Pricing:** Listen Sie die Plannamen, die angezeigten Preiszeichenfolgen (oder markieren Sie sie als Platzhalter zum Umschreiben), die Funktionszeilen und den hervorgehobenen Plan auf. Verbieten Sie erfundene Rabatte, „beliebteste“ Abzeichen oder gefälschte Bewertungszahlen, es sei denn, sie erscheinen in Ihrer bearbeiteten Eingabeaufforderung."],
      },
      {
        heading: "Muster für Cursor, v0, Lovable und Bolt einfügen",
        paragraphs: ["**⟦B0⟧:** Speichern Sie den zugeschnittenen Abschnitt als `docs/reference-header.md` (oder hero/pricing/footer), @-erwähnen Sie ihn und fordern Sie eine Dateigrenze an. Wiederholen Sie die Etiketten-Checklisten und machen Sie es nicht „schöner“. Cursor-spezifische Gewohnheiten: [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Verwandte Arbeitsabläufe",
        paragraphs: ["Benötigen Sie den gesamten Bildschirm anstelle eines Bandes? Siehe [oder die Ergänzung](/blog/clone-web-app-ui-with-ai)[. Bevorzugen Sie eine Produktspezifikation anstelle einer Benutzeroberfläche? Siehe](/blog/web-app-clone-prompt-template)[.](/blog/website-to-prd-prompt)"],
      },
    ],
    faq: [
      {
        question: "Wie kopiere ich die Benutzeroberfläche einer Website mit KI, ohne die gesamte Seite zu klonen?",
        answer: "Generieren Sie einen LinkToPrompt-Export aus der öffentlichen URL, löschen Sie jeden Abschnitt, den Sie nicht neu erstellen, und fügen Sie das zugeschnittene Briefing in Cursor, v0, Lovable oder Bolt mit der expliziten Anweisung „Nur dieses Band implementieren“ ein. Fügen Sie zur visuellen Veranschaulichung den optionalen ganzseitigen Screenshot bei, sofern verfügbar.",
      },
      {
        question: "Kann ich eine Navigationsleiste, einen Helden, eine Preistabelle oder eine Fußzeile separat kopieren?",
        answer: "Ja. Behandeln Sie jedes als eigenen Prompt Pass mit eigenen Akzeptanzkriterien. Das Mischen mehrerer Bands in einer ersten Nachricht führt normalerweise dazu, dass ein ganzseitiger Entwurf neu erstellt wird, und verlangsamt die Überprüfung.",
      },
      {
        question: "Bietet LinkToPrompt sowohl eine Eingabeaufforderung als auch einen Screenshot für einen Abschnitt?",
        answer: "LinkToPrompt gibt für die von Ihnen eingefügte Seite immer eine KI-fähige Textaufforderung aus öffentlichem HTML zurück. Ein ganzseitiger Screenshot ist optional und wird bei erfolgreicher Aufnahme neben der Eingabeaufforderung angezeigt. Anschließend schneiden Sie einen Abschnitt aus diesem Paar heraus. Wenn der Screenshot fehlschlägt, funktioniert die Textaufforderung weiterhin.",
      },
      {
        question: "Ist das dasselbe wie „Kopieren einer beliebigen Benutzeroberfläche“ für eine ganze Web-App?",
        answer: "Nein. Vollständige App- oder Vollbild-Klone werden im Leitfaden zum Klonen von Web-Apps behandelt. Dieser Artikel bezieht sich jeweils auf eine Komponente oder einen Seitenbereich, sodass Sie einen wiederverwendbaren Abschnitt anstelle eines gesamten Layouts erhalten.",
      },
      {
        question: "Was passiert, wenn der Abschnitt im HTML-Extrakt fehlt?",
        answer: "JavaScript-lastige Abschnitte werden möglicherweise nicht im ursprünglichen HTML angezeigt. Bevorzugen Sie eine statischere öffentliche URL oder listen Sie die sichtbaren Beschriftungen manuell aus dem Screenshot auf, bevor Sie das Codierungstool auffordern.",
      },
      {
        question: "Ist LinkToPrompt für diesen Workflow kostenlos?",
        answer: "Ja. Sie können eine öffentliche URL ohne Konto in das Homepage-Tool einfügen. Es gelten Ratenbegrenzungen pro IP; Das Produkt speichert Ihre URLs, Eingabeaufforderungen oder Screenshots nicht serverseitig.",
      },
    ],
  },
  "copy-website-design-system-ai": {
    title: "Kopieren Sie Website-Farben und -Schriftarten mit KI (+ Screenshot)",
    description: "Extrahieren Sie Farben, Schriftarten und Abstände aus jeder öffentlichen URL in eine KI-Design-Eingabeaufforderung sowie optional einen ganzseitigen Screenshot für Tailwind oder Codierungsagenten.",
    readingTime: "12 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Kopieren Sie die Farben, Schriftarten und Abstände der Website von einer URL",
        paragraphs: ["Fügen Sie für **copy a website’s design system with AI** eine öffentliche URL in [(oder](https://www.linktoprompt.com/)[) im](/#tool)**Design**-Modus ein. Sie erhalten eine KI-fähige Eingabeaufforderung, die **roles** – primäre Aktionsfarbe, gedämpfter Text, Oberflächenhöhe, Schriftskalierung und Abstandsrhythmus – sowie ein **optional full-page screenshot** zur visuellen Erdung erfasst. Allein Screenshots verbergen diese Rollen hinter Beleuchtung und Komprimierung; Die Textaufforderung friert Token-Kandidaten ein, die Sie bearbeiten können, bevor Tailwind oder ein Codierungsagent sie implementiert."],
      },
      {
        heading: "Von extrahierten Hinweisen bis zu einer Token-Tabelle",
        paragraphs: ["Öffnen Sie den Design-Modus-Markdown und sortieren Sie die Werte nach **semantic names**: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Benennen Sie Hex-Codes, die Sie nicht erkennen, anhand ihrer Verwendung im HTML (Schaltflächen oder Absätze) in Rollen um."],
      },
      {
        heading: "Eingabe von Tailwind- und CSS-Variablen",
        paragraphs: ["Bitten Sie den Agenten, `tailwind.config` Theme-Erweiterungen und ein `globals.css` mit `:root`-Variablen **sourced from the token table** auszugeben. Fordern Sie, dass Dienstprogramme auf Variablen verweisen, nicht auf verstreute Hex-Literale."],
      },
      {
        heading: "Typografie und Ikonografie",
        paragraphs: ["Wenn die Seite Schriftarten über Google Fonts-Link-Tags lädt, listet der Extraktor möglicherweise Familiennamen auf. **Confirm licensing** vor dem Versand derselben Familien in der Produktion; Ersetzen Sie bei Bedarf offene Alternativen in der Eingabeaufforderung."],
      },
      {
        heading: "Zustände: schweben, Fokus, deaktiviert, Fehler",
        paragraphs: ["Die Markenwahrnehmung lebt in **interaction states**. Der ursprüngliche HTML-Code zeigt möglicherweise nur Standardschaltflächen und -eingaben an. Erweitern Sie die Eingabeaufforderung um erforderliche Zustände: Schwebeverdunkelung, Farbe und Versatz des Fokusrings, deaktivierte Deckkraft, Fehlerrahmen und Nachrichtentextstil."],
      },
      {
        heading: "Komponenten ohne Handelsaufmachung zu kopieren",
        paragraphs: ["Eine Design-System-Eingabeaufforderung sollte **patterns** von **branded skin** trennen. Fordern Sie neutrale Komponentennamen (`MarketingHero`, `PricingTable`) und Ihre eigenen Markenfarben in der Token-Tabelle an, es sei denn, Sie haben Rechte zum Klonen der Referenzmarke."],
      },
      {
        heading: "Dunkle Oberflächen und Marketingverläufe",
        paragraphs: ["SaaS-Landingpages verwenden häufig **mesh gradients and glass panels**, die nicht als einfache Hexadezimalwerte angezeigt werden. Beschreiben Sie sie in der Eingabeaufforderung als geschichtete lineare Farbverläufe mit Winkeln oder fügen Sie einen Screenshot für die menschliche Implementierung bei, während Token feste Rollen abdecken."],
      },
      {
        heading: "Wartung und Drift",
        paragraphs: ["Websites ändern CSS häufig. Notieren Sie die URL und das Datum im Header Ihrer Token-Datei. Generieren Sie die Ausgabe im Entwurfsmodus neu, wenn die Referenz aktualisiert wird und sich die Diff-Hexadezimalzahl und die Schriftart ändern."],
      },
    ],
    faq: [
      {
        question: "Erkennt der Designmodus berechnetes CSS aus JavaScript-Designs?",
        answer: "Nein. Es funktioniert mit dem anfänglichen HTML und den verfügbaren Stilen ohne vollständige Browserausführung. Bei komplexen Themen müssen der Eingabeaufforderung möglicherweise manuelle DevTools-Notizen hinzugefügt werden.",
      },
      {
        question: "Bietet LinkToPrompt sowohl eine Designaufforderung als auch einen Screenshot?",
        answer: "Ja. Im Entwurfsmodus wird aus öffentlichem HTML eine KI-fähige Texteingabeaufforderung erstellt. Bei erfolgreicher Erfassung wird daneben ein optionaler ganzseitiger Screenshot angezeigt. Wenn der Screenshot fehlschlägt, funktioniert die Textaufforderung weiterhin.",
      },
      {
        question: "Kann ich Token über KI in Figma-Plugins einfügen?",
        answer: "Ja, als Text. Bitten Sie Chat-Modelle, Token aus Ihrer bereinigten Design-Ausgabe als JSON- oder Figma-Variablen-kompatible Tabellen zu formatieren.",
      },
      {
        question: "Entsprechen die extrahierten Farben genau der Produktion?",
        answer: "Unwahrscheinlich. Anti-Aliasing, Bildüberlagerungen und fehlende Stylesheets verursachen Abweichungen. Verwenden Sie die Extraktion als Ausgangspunkt und überprüfen Sie Ihre Zielhintergrundfarben.",
      },
      {
        question: "Sollte ich die Modi Entwurf und Neuaufbau kombinieren?",
        answer: "Für die ganzseitige Wiedergabe ja. Design-Griffe sehen aus; Der Neuaufbau übernimmt die Abschnittsstruktur.",
      },
      {
        question: "Speichert LinkToPrompt meine Design-Eingabeaufforderungen?",
        answer: "Es ist nicht darauf ausgelegt, URLs oder generierte Ergebnisse serverseitig zu speichern. Speichern Sie Token in Ihrem Repo oder Design-Tool.",
      },
    ],
  },
  "full-page-website-screenshot-free": {
    title: "Ganzseitiger Website-Screenshot und Miniaturbild-Erfassung (kostenlos)",
    description: "Kostenloser ganzseitiger Website-Screenshot oder Website-Miniaturansicht von jeder öffentlichen URL – Browser-Tools oder LinkToPrompt für das Bild plus eine AI-fähige Textaufforderung (keine Erweiterung oder Konto).",
    readingTime: "10 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Ganzseitiger Website-Screenshot/Website-Miniaturansicht kostenlos erfassen",
        paragraphs: ["Benötigen Sie einen **full-page website screenshot**, einen freien Weg zu **screenshot my website** oder einen **website thumbnail capture**? Verwenden Sie die integrierten Tools Ihres Browsers (Chrome DevTools „Screenshot in voller Größe aufnehmen“ oder Firefox „Screenshot erstellen → Ganze Seite speichern“) oder fügen Sie eine öffentliche URL in [/](https://www.linktoprompt.com/)[ein, um ein optionales ganzseitiges Bild zu erhalten,](/#tool)**plus** eine KI-fähige Textaufforderung – keine Browsererweiterung und keine Anmeldung. Bei der Aufnahme von LinkToPrompt handelt es sich um eine ganzseitige Referenz (nützlich als großes Miniaturbild für Rebuild-Chats), nicht um einen winzigen OG-Bildausschnitt."],
      },
      {
        heading: "Erstellen Sie kostenlos einen ganzseitigen Screenshot oder eine Miniaturansicht einer beliebigen Website",
        paragraphs: ["Um **capture a full-page screenshot** (oder ein großes **website thumbnail**) von **any public website** kostenlos zu erhalten, haben Sie zwei ehrliche Wege. Öffnen Sie die Seite selbst und verwenden Sie die Chrome/Firefox-Ganzseitenerfassung oder fügen Sie die URL in LinkToPrompt ein, wobei der optionale Screenshot aktiviert ist, und laden Sie das Bild neben der generierten KI-Eingabeaufforderung herunter."],
      },
      {
        heading: "Browsernative Optionen (kein LinkToPrompt erforderlich)",
        paragraphs: ["Wenn Sie nur ein Bild einer Seite benötigen, die Sie bereits öffnen können, verwenden Sie den Browser. Diese Pfade funktionieren offline für den Erfassungsschritt und senden die Seite nicht über LinkToPrompt."],
      },
      {
        heading: "Website-Screenshot von URL mit LinkToPrompt",
        paragraphs: ["Wenn Sie ein **website screenshot from a URL** ohne Installation einer Erweiterung wünschen, fügen Sie einen öffentlichen http(s)-Link in [ein, lassen Sie](/#tool)**Include optional screenshot** aktiviert und generieren Sie. LinkToPrompt fordert über seinen Server-Screenshot-Proxy eine ganzseitige Aufnahme an und zeigt das Bild neben der generierten Eingabeaufforderung an, damit Sie es herunterladen können."],
      },
      {
        heading: "Schritt-für-Schritt: kostenlose URL → ganzseitiger Screenshot + Eingabeaufforderung",
        paragraphs: ["1. Öffnen Sie [in Ihrem Browser – kein Konto.](https://www.linktoprompt.com/#tool)"],
      },
      {
        heading: "Warum die Kombination des Screenshots mit einer Textaufforderung KI-Tools hilft",
        paragraphs: ["Allein ein ganzseitiges Bild zwingt Modelle dazu, Schaltflächenbeschriftungen und Überschriftenhierarchien zu erraten und Felder anhand von Pixeln zu bilden. Eine Textaufforderung allein ist stark in Bezug auf Kopie und Abschnittsreihenfolge, schwächer jedoch in Bezug auf Dichte, Leerraum und visuelle Gewichtung. Zusammen ist die Eingabeaufforderung die Quelle der Wahrheit für **words and structure** und der Screenshot ist die Quelle der Wahrheit für **look**."],
      },
      {
        heading: "Wann sollte der Browser vs. LinkToPrompt verwendet werden?",
        paragraphs: ["Verwenden Sie **browser DevTools / Firefox full-page save**, wenn Sie die Registerkarte bereits geöffnet haben, insbesondere für authentifizierte Ansichten, die nur Sie sehen können, oder wenn Sie ein PNG und nichts anderes benötigen."],
      },
    ],
    faq: [
      {
        question: "Wie erstelle ich kostenlos einen ganzseitigen Website-Screenshot?",
        answer: "Verwenden Sie Chrome DevTools „Screenshot in voller Größe aufnehmen“, Firefox „Screenshot erstellen → Ganze Seite speichern“ oder fügen Sie eine öffentliche URL in LinkToPrompt ein, um einen optionalen ganzseitigen Screenshot herunterzuladen – für den Pfad LinkToPrompt ist keine Erweiterung oder kein Konto erforderlich.",
      },
      {
        question: "Wie kann ich kostenlos einen Screenshot meiner Website erstellen?",
        answer: "Öffnen Sie die Seite und verwenden Sie die Browser-Ganzseitenerfassung oder fügen Sie die öffentliche URL in LinkToPrompt ein, um optional ein ganzseitiges Bild und eine KI-fähige Textaufforderung zu erhalten. Nur-Anmeldeseiten müssen in Ihrem eigenen angemeldeten Browser erfasst werden.",
      },
      {
        question: "Kann ich kostenlos eine Website-Miniaturansicht einer öffentlichen Website erfassen?",
        answer: "Ja für öffentliche URLs: Verwenden Sie Browser-Ganzseitentools auf einer Registerkarte, die Sie öffnen können, oder fügen Sie die URL in LinkToPrompt ein, um eine optionale ganzseitige Erfassung zu erhalten, die als großes Chat-Thumbnail (kein winziger OG-Ausschnitt) plus einer KI-fähigen Textaufforderung funktioniert.",
      },
      {
        question: "Kann ich mit LinkToPrompt ein Website-Thumbnail erfassen?",
        answer: "LinkToPrompt gibt einen optionalen ganzseitigen Screenshot der von Ihnen eingefügten öffentlichen URL zurück. Dieses Bild dient als großes visuelles Miniaturbild in Rebuild-Chats; Es handelt sich nicht um eine winzige Social-Preview-Ernte. Kombinieren Sie es mit der KI-fähigen Textaufforderung aus demselben Lauf.",
      },
      {
        question: "Kann LinkToPrompt Screenshot-Seiten hinter einem Login erstellen?",
        answer: "Nein. Es funktioniert nur mit öffentlich erreichbaren URLs. Erfassen Sie bei angemeldeten Seiten den Screenshot in Ihrem eigenen Browser, während Sie angemeldet sind.",
      },
      {
        question: "Ist der Screenshot für die KI-Eingabeaufforderung erforderlich?",
        answer: "Nein. LinkToPrompt generiert die Textaufforderung immer aus öffentlichem HTML über OpenAI. Der Screenshot ist optional; Wenn dies fehlschlägt oder Sie es deaktivieren, funktioniert die Eingabeaufforderung weiterhin.",
      },
      {
        question: "Sendet LinkToPrompt den Screenshot an OpenAI?",
        answer: "Nein. OpenAI verarbeitet den extrahierten Seiteninhalt, um die Textaufforderung zu schreiben. Der Screenshot wird über einen separaten Server-Proxy erfasst und nicht von LinkToPrompt an OpenAI gesendet.",
      },
      {
        question: "Benötige ich eine Browsererweiterung für einen Website-Screenshot von der URL?",
        answer: "Nicht mit LinkToPrompt: Fügen Sie die öffentliche URL in das Homepage-Tool ein. Auch die browsernative Ganzseitenerfassung benötigt keine Erweiterung – nur DevTools oder das integrierte Screenshot-Tool von Firefox.",
      },
    ],
  },
  "lovable-to-nextjs-prompt": {
    title: "Lovable.dev bis Next.js: AI Prompt Workflow",
    description: "Konvertieren Sie eine Lovable-, Bolt- oder v0-App in Next.js: Fügen Sie die Live-URL für eine KI-Eingabeaufforderung sowie optional einen ganzseitigen Screenshot ein und bauen Sie dann den App Router in Cursor auf.",
    readingTime: "12 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Lovable (oder Bolt/v0) zu Next.js über eine URL-Eingabeaufforderung",
        paragraphs: ["Fügen Sie in **convert a ⟦B4⟧ app to ⟦B6⟧** – oder den gleichen Ablauf für Bolt und v0 – **deployed public URL** in [(oder](https://www.linktoprompt.com/)[) ein. Sie erhalten einen AI-fähigen](/#tool)**text prompt**, der die sichtbare Seite beschreibt, plus einen **optional full-page screenshot**. Fügen Sie diese Eingabeaufforderung dann in Cursor-, Claude-Code oder einen anderen Codierungsagenten ein und bitten Sie ihn, ein **⟦B7⟧ App Router**-Projekt mit Tailwind zu erstellen."],
      },
      {
        heading: "Wenn dieser Workflow hilft",
        paragraphs: ["Teams erstellen oft Prototypen in Lovable, Bolt oder v0 und benötigen dann einen **repo they own**: App-Router-Routen, gemeinsame Komponenten, CI und Bereitstellungssteuerung auf Vercel oder anderswo. Exportschaltflächen und „Code herunterladen“-Optionen variieren je nach Builder und Plan; Ein eingefrorenes **page-shaped prompt** hilft auch dann noch, wenn Sie bereits einige generierte Dateien haben."],
      },
      {
        heading: "Schritt für Schritt: von der bereitgestellten URL zum Next.js-Gerüst",
        paragraphs: ["**1. Publish or open the preview.** Verwenden Sie eine öffentliche http(s)-URL, unter der die wichtige Kopie ohne Anmeldung angezeigt wird. Private Arbeitsbereiche und Localhost liegen außerhalb des Geltungsbereichs von LinkToPrompt."],
      },
      {
        heading: "Beispiel einer Eingabeaufforderungsstruktur (nach LinkToPrompt)",
        paragraphs: ["Nachdem Sie den Export generiert und gekürzt haben, streben Sie nach einem Briefing, das Ihr Agent als einzelne Datei @-erwähnen kann. Eine praktische Form:"],
      },
      {
        heading: "Komponenten und Tailwind gesund halten",
        paragraphs: ["Bitten Sie den Agenten um **map regions to components**, bevor Sie ein einziges großes `page.tsx` entsorgen. Header, Hero, Feature Grid, Preise, FAQ und Footer verdienen jeweils eine Datei. Geteilte Schaltflächen und Karten gehören in `components/ui` oder ähnlich."],
      },
      {
        heading: "Ehrliche Grenzen",
        paragraphs: ["LinkToPrompt beschreibt den **visible public page**. **not** exportiert Lovable/Bolt/v0 Projektquellen, Serveraktionen, Datenbankschemata oder proprietäre Builder-Konfigurationen. Es führt **not** JavaScript-lastige Shells vollständig aus; SPAs extrahieren möglicherweise dünn – bevorzugen Sie eine Marketing- oder Dokumenten-URL oder fügen Sie fehlende Regionen manuell hinzu."],
      },
      {
        heading: "Verwandte Arbeitsabläufe",
        paragraphs: ["Starten Sie die Konvertierung ab [. Informationen zu den Builder-First-Einfügeschritten finden Sie unter](/#tool)[. Informationen zum Klonen der Multitool-Benutzeroberfläche finden Sie unter](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[.](/blog/clone-web-app-ui-with-ai)"],
      },
    ],
    faq: [
      {
        question: "Kann LinkToPrompt meinen Lovable- oder Bolt-Quellcode exportieren?",
        answer: "Nein. Es ruft öffentliches HTML ab und generiert eine KI-fähige Textaufforderung (plus optional einen ganzseitigen Screenshot). Ihr Coding-Agent verwendet diesen Auftrag als Gerüst für Next.js – er empfängt nicht die privaten Projektdateien des Builders.",
      },
      {
        question: "Muss der Screenshot erfolgreich in Next.js konvertiert werden?",
        answer: "Nein. Die Textaufforderung wird eigenständig generiert. Hängen Sie den ganzseitigen Screenshot an, sofern verfügbar, um Abstand und visuelle Stärke zu berücksichtigen. Wenn die Erfassung fehlschlägt, fahren Sie mit dem Markdown fort und notieren Sie selbst visuelle Lücken.",
      },
      {
        question: "Welchen LinkToPrompt-Modus soll ich verwenden?",
        answer: "Verwenden Sie Rebuild für Abschnittsstruktur, CTAs und Komponentenbereiche, die auf Next.js abzielen. Verwenden Sie Design, wenn Sie hauptsächlich Farben, Schriftart und Abstände benötigen. Bei vielen Konvertierungen wird zuerst „Rebuild“ ausgeführt und dann ein kurzer Design-Auszug für Token eingefügt.",
      },
      {
        question: "Werden dadurch Authentifizierung, Datenbanken oder API-Routen von Lovable neu erstellt?",
        answer: "Nein. Die Eingabeaufforderung beschreibt, was auf der öffentlichen Seite sichtbar ist. Listen Sie Nichtziele auf (keine Authentifizierung, nur Scheindaten), damit der Agent kein halbes Backend erfindet. Verknüpfen Sie echte Daten in einem späteren Durchgang.",
      },
      {
        question: "Funktioniert das auch für die Vorschauversionen Bolt.new und v0?",
        answer: "Ja. Jede öffentliche Vorschau-URL kann auf die gleiche Weise eingefügt werden. Stellen Sie Ihren Zielstack in der bearbeiteten Eingabeaufforderung auf Next.js App Router ein, unabhängig davon, welcher Builder die Vorschau gehostet hat.",
      },
    ],
  },
  "prompt-engineering-ai-coding-tools": {
    title: "Prompt Engineering für KI-Codierungstools",
    description: "Eine praktische Checkliste für Spezifikationen, die Cursor, v0, Lovable und Bolt ausführen können – insbesondere, wenn Ihr Ausgangspunkt ein LinkToPrompt-Export ist.",
    readingTime: "13 Min.",
    sections: [
      {
        heading: "Spezifikationen schlagen den Ruf von Codierungsagenten",
        paragraphs: ["Codierungsagenten optimieren für **plausible code**, nicht für Ihre Produktabsicht. Eine vage Eingabeaufforderung führt zu einer funktionierenden Demo, die Authentifizierung, Datenmodellierung und Benennung falsch interpretiert. Prompt Engineering für Codierungstools ist größtenteils **specification discipline**: Umfang, Einschränkungen, Akzeptanztests und explizite Nichtziele."],
      },
      {
        heading: "Umgebung und Befehle",
        paragraphs: ["Geben Sie **package manager** und den Dev-Befehl an: `pnpm dev` auf Port 3000, kein mehrdeutiges `npm start`. Agenten raten falsch und Sie verlieren Zeit beim Abgleichen von Sperrdateien."],
      },
      {
        heading: "Die Ein-Bildschirm-Bereichsregel",
        paragraphs: ["Beschränken Sie die erste Eingabeaufforderung auf **one screen or one API route** plus gemeinsam genutzte Typen. „Bauen Sie das gesamte SaaS“ lädt zu Fantasiedatenbanken und halbimplementierten Einstellungsseiten ein."],
      },
      {
        heading: "Verweisen Sie auf Inhalte ohne Mehrdeutigkeit",
        paragraphs: ["Fügen Sie die Ausgabe von LinkToPrompt unter einer klaren Überschrift ein. Teilen Sie dem Agenten mit, welche Teile **normative** (genaue CTA-Strings, Navigationsreihenfolge) und **informational** (Fußzeile in juristischer Sprache, die Sie ersetzen werden) sind."],
      },
      {
        heading: "Akzeptanzkriterien, die Entwickler überprüfen können",
        paragraphs: ["Schreiben Sie die Kriterien als **binary checks**: „Wenn Sie auf ‚Testversion starten‘ klicken, scrollen Sie zu `#pricing`“, „`/api/health` gibt 200 JSON zurück“, „Seitenleiste zeigt fünf Beschriftungen an, die mit der Referenz übereinstimmen.“ Vermeiden Sie „fühlt sich poliert an“."],
      },
      {
        heading: "Iterationsprotokoll",
        paragraphs: ["Folgemaßnahmen sollten sich auf **files and criteria IDs** beziehen und nicht die gesamte Spezifikation neu schreiben. „Setze in `hero.tsx` H1 auf Saite S aus der Referenz“ statt „Repariere den Helden.“"],
      },
      {
        heading: "Fehlerbehandlungs- und Protokollierungserwartungen",
        paragraphs: ["Teilen Sie dem Agenten mit, wie Fehler angezeigt werden sollen: Toast, Inline-Banner oder stille Konsole (nur in der Entwicklung). Undefiniertes Verhalten wird zu `alert()`-Dialogen oder verschluckten Fängen."],
      },
      {
        heading: "Die Sicherheit wird standardmäßig ausgeschrieben",
        paragraphs: ["Wenn die Authentifizierung außerhalb des Gültigkeitsbereichs liegt, sagen Sie **no session cookies, no JWT middleware**. Agenten fügen NextAuth-Vorlagen trotzdem hinzu, sofern sie nicht blockiert werden."],
      },
      {
        heading: "Dokumentation, die der nächste Mensch braucht",
        paragraphs: ["Bitten Sie um einen kurzen `README`-Abschnitt: Wie läuft es ab, wo sind Scheindaten gespeichert, welche Akzeptanzkriterien wurden erfüllt und welche wurden zurückgestellt."],
      },
      {
        heading: "Werkzeugspezifische Erinnerungen",
        paragraphs: ["**⟦B5⟧**: Dateien benennen, Pläne anfordern, @-Dateien für den gespeicherten Referenzabschlag verwenden. Bevorzugen Sie inkrementelle Unterschiede."],
      },
      {
        heading: "Wann der LinkToPrompt-Export neu generiert werden soll",
        paragraphs: ["Führen Sie eine Neugenerierung durch, wenn sich auf der öffentlichen Website sinnvoller Text, Navigation oder Preise ändern. Das Bearbeiten veralteter Markdowns im Repo, während die Live-Seite weiterläuft, ist die Art und Weise, wie Teams nicht übereinstimmende CTAs versenden."],
      },
    ],
    faq: [
      {
        question: "Wie lang sollte eine Codierungsaufforderung sein?",
        answer: "Lang genug, um Unklarheiten zu beseitigen, kurz genug, um sie aufrechtzuerhalten. Referenzseiten gehören in eine angehängte Datei oder einen minimierten Abschnitt und werden nicht in jeder Nachricht wiederholt.",
      },
      {
        question: "Sollte ich das Model zuerst um die Planung bitten?",
        answer: "Ja, für Arbeiten mit mehreren Dateien. Überprüfen Sie den Plan anhand der Akzeptanzkriterien, bevor Sie die Umsetzung genehmigen.",
      },
      {
        question: "Was passiert, wenn der Agent Nichtziele ignoriert?",
        answer: "Formulieren Sie Nicht-Ziele im Nachgang noch einmal mit „Fügen Sie kein X hinzu.“ Löschen Sie unerwünschte Dateien, anstatt im Chat zu diskutieren.",
      },
      {
        question: "Benötige ich in jeder Eingabeaufforderung Tests?",
        answer: "Beziehen Sie Tests ein, wenn sich das Verhalten leicht zurückbilden lässt: Routing, API-Verträge, Formularvalidierung. Überspringen Sie die Option für rein statische Marketing-Klone.",
      },
      {
        question: "Kann ich einen LinkToPrompt-Export projektübergreifend wiederverwenden?",
        answer: "Ja, aber überprüfen Sie die Live-Seite regelmäßig erneut und aktualisieren Sie die Token, wenn sich die Referenzseite ändert.",
      },
    ],
  },
  "rebuild-landing-page-prompt": {
    title: "Landingpage-Eingabeaufforderung für KI-Codierungstools",
    description: "Landingpage-Eingabeaufforderung für KI-Tools: Abschnittskarte, CTAs und Akzeptanzprüfungen. Beginnen Sie mit einer öffentlichen URL zur Strukturierung – plus einem optionalen ganzseitigen Screenshot.",
    readingTime: "11 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Landingpage-Eingabeaufforderung/Eingabeaufforderung für Landingpage-Neuerstellungen",
        paragraphs: ["Ein **landing page prompt** (oder **prompt for landing page**-Neuaufbau) teilt einem KI-Codierungstool die Konvertierungskarte mit – primärer CTA, Abschnittsreihenfolge, Proofblöcke und Akzeptanzprüfungen –, sodass kein generisches Hero-plus-Drei-Spalten-Layout erfunden wird. Beginnen Sie mit einer echten Referenz-URL, wenn Sie eine Extraktion benötigen: [im](https://www.linktoprompt.com/)**Rebuild**-Modus (oder [) zieht Abschnittsreihenfolge, Überschriften, Aufzählungszeichen und Schaltflächenbeschriftungen aus öffentlichem HTML in eine KI-fähige Textaufforderung sowie ein](/#tool)**optional full-page screenshot**; Kombinieren Sie das mit Ihren eigenen „heiligen vs. dekorativen“ Noten. Wenn die Erfassung fehlschlägt, wird der **text prompt still works**."],
      },
      {
        heading: "Inventarabschnitte, bevor Sie dazu aufgefordert werden",
        paragraphs: ["Gehen Sie die Referenz von oben nach unten durch und beschriften Sie die Bänder: Held, Social Proof, Feature Grid, Vergleichstabelle, Preis-Teaser, FAQ, Fußzeilen-CTA. Hinweis **primary and secondary CTAs** mit exaktem Schaltflächentext aus dem extrahierten Markdown."],
      },
      {
        heading: "Prompt-Skelett, das Codierungstools verstehen",
        paragraphs: ["Öffnen Sie mit **stack and scope**: „Next.js, Tailwind, eine Seite, kein CMS, keine Authentifizierung.“ Folgen Sie mit **non-goals**: Blog, Dokumentensuche, Internationalisierung."],
      },
      {
        heading: "Helden-, Beweis- und Einspruchsblöcke",
        paragraphs: ["Heldenabschnitte tragen **headline, subhead, primary CTA, and visual anchor**. Formulieren Sie in der Eingabeaufforderung jede Zeichenfolge neu und beschreiben Sie den Typ des visuellen Ankers: Produkt-Screenshot, Illustration oder abstrakter Farbverlauf – nicht nur „Bild rechts“."],
      },
      {
        heading: "Kopiertreue versus Original-Branding",
        paragraphs: ["Möglicherweise möchten Sie **structure without plagiarizing copy**. Geben Sie diese Regel an: „Passen Sie die Reihenfolge der Abschnitte und die Komponententypen an; schreiben Sie den Text in unserer Stimme neu; behalten Sie den Platzhalter-Produktnamen Acme bei.“ Ansonsten fügen Models Konkurrenzsätze ein."],
      },
      {
        heading: "Häufige Fehlermodi und Fehlerbehebungen",
        paragraphs: ["**Inflated scope**: Das Modell fügt Anmeldeabläufe und Dashboards hinzu. Formulieren Sie den Umfang einer einzelnen Seite bei jedem Follow-up erneut, bis Sie fertig sind."],
      },
      {
        heading: "Platzhalter für Leistung und Analyse",
        paragraphs: ["Landungsumbauten erfordern oft **analytics hooks** und leichte Leistungsstandards. Geben Sie an, ob Datenattribute für die Ereignisverfolgung hinzugefügt werden sollen, ohne einen Anbieter zu beauftragen, oder ob die Analyse in Version 1 vollständig übersprungen werden soll."],
      },
      {
        heading: "Übergabe, Überprüfung und Iteration",
        paragraphs: ["Vergleich im Browser mit dem **conversion map**, kein Pixelunterschied mit einem Mitbewerber. Überprüfen Sie die Fokusreihenfolge, die Überschriftenhierarchie und ob der primäre CTA ohne Scrollen in gängigen Laptop-Ansichtsfenstern erreichbar ist."],
      },
    ],
    faq: [
      {
        question: "Was ist eine Landing-Page-Eingabeaufforderung (oder eine Eingabeaufforderung für Landing-Page-Neuerstellungen)?",
        answer: "Es handelt sich um eine strukturierte Kurzbeschreibung für KI-Codierungstools, die Konvertierungsabschnitte, primäre und sekundäre CTAs, Proof-Blöcke und Akzeptanzprüfungen abbildet – oft gestartet von einer öffentlichen URL über den LinkToPrompt-Neuerstellungsmodus sowie einen optionalen ganzseitigen Screenshot.",
      },
      {
        question: "Sollte ich für eine Landingpage den Modus „Neu erstellen“ oder „Design“ verwenden?",
        answer: "Neuaufbau für Abschnittsstruktur und CTAs; Design für Farben, Schriftarten und Abstände. Bei den meisten Umbauprojekten werden beide Ausgaben in einer Eingabeaufforderung zusammengeführt.",
      },
      {
        question: "Bietet LinkToPrompt eine Eingabeaufforderung zur Zielseite und einen Screenshot?",
        answer: "Ja. Der Wiederherstellungsmodus gibt eine KI-fähige Textaufforderung aus öffentlichem HTML zurück und bei erfolgreicher Erfassung wird daneben ein optionaler ganzseitiger Screenshot angezeigt. Wenn der Screenshot fehlschlägt, funktioniert die Textaufforderung weiterhin.",
      },
      {
        question: "Kann LinkToPrompt Preistabellen extrahieren?",
        answer: "Es extrahiert sichtbaren HTML-Text. Komplexe interaktive Preisgestaltung ist möglicherweise unvollständig. Fügen Sie Tabellenzeilen manuell ein, wenn der anfängliche HTML-Code spärlich ist.",
      },
      {
        question: "Wie frage ich nach SEO-Metadaten?",
        answer: "Fragen Sie nach Titel, Beschreibung und OG-Tags in den Akzeptanzkriterien. Ziehen Sie Anfangswerte aus extrahierten Meta-Tags, sofern vorhanden.",
      },
      {
        question: "Was passiert, wenn die Referenz Animationen verwendet?",
        answer: "Beschreiben Sie die Bewegung in Worten (Einblenden beim Scrollen, Dauer) oder verschieben Sie die Animation auf eine zweite Iteration, nachdem das statische Layout abgeschlossen wurde.",
      },
      {
        question: "Benötige ich eine Komponentenbibliothek?",
        answer: "Geben Sie eins in der Stapelzeile an. Bei nicht spezifizierten Eingabeaufforderungen werden häufig standardmäßig beliebte React-Kits verwendet, die möglicherweise nicht zu Ihrem Produktions-Setup passen.",
      },
    ],
  },
  "rebuild-online-store-bolt-lovable": {
    title: "Erstellen Sie einen Online-Shop mit Bolt oder Lovable neu (URL-Eingabeaufforderung + Screenshot)",
    description: "Verwandeln Sie jede öffentliche Shop- oder Produktseite in eine Bolt.new- oder Lovable AI-Shop-Builder-Eingabeaufforderung sowie einen optionalen ganzseitigen Screenshot – und erstellen Sie ihn dann mit Scheinkatalogdaten neu.",
    readingTime: "12 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Shop-Seiten-URL → Eingabeaufforderung Bolt/Lovable + Screenshot",
        paragraphs: ["Um eine **online store**- oder E-Commerce-Shop-Seite mit **⟦B3⟧.new** oder **⟦B1⟧** neu zu erstellen, fügen Sie eine öffentliche Produkt-, Sammlungs- oder Storefront-URL in [(oder](https://www.linktoprompt.com/)[) ein. Sie erhalten einen KI-fähigen](/#tool)**text prompt**, der Etiketten, Abschnittsreihenfolge und Produktkartenhinweise einfriert, sowie einen **optional full-page screenshot**. Fügen Sie beides in Bolt oder Lovable als Ihr Shop-Builder-Brief ein – verlassen Sie sich nicht auf einen bloßen „Diesen Shop klonen“-Chat."],
      },
      {
        heading: "Was eine Shop-Neuaufbauaufforderung erfassen muss",
        paragraphs: ["Storefronts scheitern bei KI-Buildern, wenn das Modell ein generisches „drei Produktkarten + gefälschte Testimonials“-Layout erfindet. Eine gute Shop-Übersicht benennt die **regions**, die Sie tatsächlich gesehen haben: Ankündigungsleiste, Kopfzeile/Navigation, Helden- oder Kategoriebanner, Produktraster (Spalten und Kartenfelder), Filter-/Sortier-Benutzeroberfläche, falls vorhanden, Vertrauensleiste, Fußzeilenlinks und primäre CTAs („In den Warenkorb“, „Shop-Sammlung“)."],
      },
      {
        heading: "Schritt-für-Schritt: LinkToPrompt → Bolt oder Lovable",
        paragraphs: ["**1. Pick a public shop URL.** Bevorzugen Sie eine Marketing-Storefront, eine Kollektionsseite oder eine Produktseite, auf der Titel und Preise im anfänglichen HTML erscheinen. Nur-Login-Warenkörbe und umfangreiche SPA-Kassen bringen oft nur geringe Ergebnisse – siehe [.](/how-it-works)"],
      },
      {
        heading: "Beispiel einer Eingabeaufforderungsstruktur (Bolt.new / Lovable Shop Builder)",
        paragraphs: ["Gestalten Sie den LinkToPrompt-Export in eine kurze Beschreibung, die Entwickler ausführen können. Verwenden Sie dieses Gerüst, wenn Leute nach einem **bolt.new lovable ai shop builder prompt** suchen:"],
      },
      {
        heading: "Bolt vs. Lovable für Storefront-Demos",
        paragraphs: ["**⟦B1⟧** reagiert oft gut, wenn sich die Eingabeaufforderung wie eine Produktbeschreibung liest: Benutzername, Benutzerauftrag („Sammlung durchsuchen und ein Produkt öffnen“), Felder und primäre Aktionen. Stellen Sie Stapel und Nicht-Ziele voran, dann den LinkToPrompt-Körper. Nach der ersten Generation werden Diff-Navigations- und Preiszeichenfolgen gegen die Eingabeaufforderung angezeigt."],
      },
      {
        heading: "Ehrliche Grenzen für E-Commerce-Seiten",
        paragraphs: ["Viele moderne Shops hydrieren Produktraster in JavaScript. LinkToPrompt gibt möglicherweise eine dünne Hülle zurück, selbst wenn der Screenshot vollständig aussieht. Bewahren Sie in diesem Fall den Screenshot für das Layout auf und fügen Sie die Produkttitel/Preise, die Sie sehen können, manuell in die Eingabeaufforderung ein, bevor Sie sie an Bolt oder Lovable senden."],
      },
      {
        heading: "Verwandte Arbeitsabläufe",
        paragraphs: ["Allgemeiner Builder-Einfügepfad: [. Toolübergreifendes Klonen der Benutzeroberfläche:](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[. URL-Grundlagen:](/blog/clone-web-app-ui-with-ai)[.](/blog/turn-website-into-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "Kann LinkToPrompt aus einer Shop-URL eine Shop-Builder-Eingabeaufforderung Bolt.new oder Lovable erstellen?",
        answer: "Ja. Fügen Sie eine öffentliche Shop-, Sammlungs- oder Produkt-URL ein, wählen Sie „Neu erstellen“, setzen Sie das Ziel auf Bolt oder Lovable und kopieren Sie den AI-ready-Markdown. Ein optionaler ganzseitiger Screenshot kann neben der Aufforderung zur visuellen Begründung stehen.",
      },
      {
        question: "Benötige ich den Screenshot, um eine Storefront in Bolt oder Lovable neu zu erstellen?",
        answer: "Nein. Die Textaufforderung wird unabhängig generiert. Verwenden Sie den Screenshot, wenn die Aufnahme erfolgreich war und der Builder Bilder akzeptiert. Wenn dies fehlschlägt, fahren Sie mit der Textaufforderung fort und achten Sie selbst auf visuelle Lücken.",
      },
      {
        question: "Wird dadurch mein gesamtes E-Commerce-Backend neu erstellt?",
        answer: "Nein. Beschränken Sie den ersten Durchgang auf einen sichtbaren Bildschirm mit Scheinkatalogdaten. Echte Zahlungs-, Inventar-, Steuer- und Bestellsysteme sind für eine URL-zu-Eingabeaufforderungs-UI-Brieffassung außerhalb des Anwendungsbereichs.",
      },
      {
        question: "Was passiert, wenn das Produktraster in der extrahierten Eingabeaufforderung leer ist?",
        answer: "Viele Shops rendern Produkte mit clientseitigem JavaScript. Bevorzugen Sie eine URL, bei der Produkttitel im anfänglichen HTML-Code erscheinen, oder fügen Sie die sichtbaren Produktzeilen manuell in die Eingabeaufforderung ein, bevor Sie sie an Bolt oder Lovable senden.",
      },
      {
        question: "Ist es in Ordnung, das Ladendesign eines Mitbewerbers zu klonen?",
        answer: "Nutzen Sie öffentliche Seiten als Lern- oder Prototyping-Referenz und bauen Sie sie dann mit Ihrem eigenen Branding, Text und Bildmaterial neu auf. Urheberrecht, Warenzeichen und Handelsaufmachung gelten weiterhin. LinkToPrompt gewährt keine Rechte an den von Ihnen abgerufenen Websites.",
      },
      {
        question: "Wo fange ich in der App an?",
        answer: "Öffnen Sie das Homepage-Tool unter linktoprompt.com, fügen Sie die URL des öffentlichen Shops ein, generieren Sie die Eingabeaufforderung (und optional einen Screenshot), bearbeiten Sie den Markdown und fügen Sie ihn dann in Bolt oder Lovable ein.",
      },
    ],
  },
  "redesign-website-with-ai-prompt": {
    title: "Gestalten Sie Ihre Website mit KI neu: Alte URL → Moderne Neuerstellungsaufforderung",
    description: "Gestalten Sie Ihre Website mit KI neu: Fügen Sie die öffentliche URL Ihrer alten Website in LinkToPrompt ein, um eine AI-fähige Aufforderung zum Neuaufbau/Design sowie einen optionalen ganzseitigen Screenshot zu erhalten – und modernisieren Sie dann in v0, Lovable, Bolt oder Cursor.",
    readingTime: "11 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Gestalten Sie Ihre Website mit KI von Ihrer eigenen URL aus neu",
        paragraphs: ["Fügen Sie für **redesign your website with AI** Ihr **own public URL** in [(oder](https://www.linktoprompt.com/)[) ein. Sie erhalten einen KI-fähigen](/#tool)**text prompt**, der die aktuellen Struktur-, Text- und Layout-Hinweise erfasst, sowie einen **optional full-page screenshot**. Fügen Sie dann beide in v0, Lovable, Bolt, Cursor oder ein anderes Codierungstool ein und verlangen Sie ein **modern rebuild** – gleiche Informationsarchitektur, aktualisierte Benutzeroberfläche – und kein vages „Lass es modern aussehen“."],
      },
      {
        heading: "Warum eine eingefrorene Aufforderung besser ist als „Diese Website neu gestalten“ im Chat",
        paragraphs: ["Die meisten Models können Ihre Live-Site während des Chats nicht zuverlässig durchsuchen. Eine bloße URL oder „Meine Website fühlt sich veraltet an“ erzeugt generische Helden-plus-drei-Spalten-Vorlagen und erfundene Statistiken. Ein LinkToPrompt-Export friert **what exists today** ein – Navigationsbeschriftungen, Abschnittsreihenfolge, Schaltflächenverben –, sodass die Neugestaltungsaufforderung sagen kann, was beibehalten und was neu gestaltet werden soll."],
      },
      {
        heading: "Schritt-für-Schritt: alte URL → moderne Neuerstellungsaufforderung + Screenshot",
        paragraphs: ["**1. Pick the page to modernize.** Beginnen Sie mit der Startseite oder der Ziel-URL mit dem höchsten Traffic, wo wichtige Kopien im anfänglichen HTML erscheinen."],
      },
      {
        heading: "Rebuild vs. Design-Modus für ein Redesign",
        paragraphs: ["Verwenden Sie **Rebuild**, um die Abschnittsreihenfolge und Beschriftungen vor jeder visuellen Änderung zu sperren. Verwenden Sie **Design**, wenn Sie ein Token-Inventar der *alten* Site wünschen, damit Sie dem Modell anweisen können, welche Token entfernt werden sollen (z. B. „ersetzen Sie die primäre #… durch unser neues Markenblau; behalten Sie die Überschriftenhierarchie bei“). Viele Teams führen beide Exporte zu einem `redesign-spec.md` zusammen."],
      },
      {
        heading: "Werkzeugspezifische Hinweise: v0, Lovable, Bolt, Cursor",
        paragraphs: ["**⟦B14⟧:** Schneiden Sie zuerst die Bänder zu, die Sie neu stylen möchten. Lege neue Designmarker oben an. Hängen Sie den Screenshot an. Exportieren Sie es in Ihr Repo, um eine reaktionsfähige Politur zu erhalten."],
      },
      {
        heading: "Überprüfen Sie die Checkliste, bevor Sie das Neudesign versenden",
        paragraphs: ["Bestätigen Sie **information architecture**: dieselben primären Navigationsaufgaben und dieselbe Abschnittsreihenfolge, es sei denn, Sie schneiden absichtlich ein Band ab. Bestätigen Sie **copy fidelity** für Preise, rechtliche Hinweise und CTAs, die Sie beibehalten wollten. Bestätigen Sie **no invented social proof**."],
      },
    ],
    faq: [
      {
        question: "Wie gestalte ich meine Website mit KI mithilfe von LinkToPrompt neu?",
        answer: "Fügen Sie die URL Ihrer öffentlichen Seite in LinkToPrompt ein, generieren Sie eine Eingabeaufforderung zum Neuaufbau (und optional Design) sowie einen optionalen ganzseitigen Screenshot, bearbeiten Sie einen Keep-vs-Replace-Brief, fügen Sie ihn dann in v0, Lovable, Bolt oder Cursor ein und iterieren Sie anhand der Akzeptanzprüfungen.",
      },
      {
        question: "Ist das dasselbe wie das Klonen der Website einer anderen Person?",
        answer: "Nein. Dieser Workflow modernisiert Ihre eigene öffentliche Seite: Behalten Sie Ihre Produktfakten und Abschnittsaufgaben bei, aktualisieren Sie die Benutzeroberfläche. Das Klonen einer Website eines Drittanbieters zum Lernen erfordert immer noch Sorgfalt bei Markenzeichen und unverwechselbarem Design.",
      },
      {
        question: "Benötige ich den Screenshot für die Neugestaltung mit KI?",
        answer: "Nein. Die Textaufforderung wird eigenständig generiert. Der ganzseitige Screenshot hilft beim Abstand und der visuellen Gewichtung. Wenn die Erfassung fehlschlägt, fahren Sie mit der Textaufforderung fort und notieren Sie sich selbst die visuellen Ziele.",
      },
      {
        question: "Sollte ich für eine Neugestaltung den Neuaufbau- oder den Entwurfsmodus verwenden?",
        answer: "Zuerst neu erstellen, um Struktur und CTAs einzufrieren. Design hilft bei der Inventarisierung alter Token, die Sie ersetzen möchten. Viele Teams führen beides in einem Redesign-Briefing zusammen.",
      },
      {
        question: "Kann AI ein JavaScript-lastiges SPA über meine URL neu gestalten?",
        answer: "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur dünn extrahieren. Bevorzugen Sie eine statischere öffentliche URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie dazu aufgefordert werden.",
      },
      {
        question: "Speichert LinkToPrompt meine alte Website-URL oder meine Neugestaltungsaufforderung?",
        answer: "Nein. Es gibt keine Konten und keine serverseitige Speicherung von URLs, Eingabeaufforderungen oder Screenshots. Speichern Sie das Briefing in Ihrem Repo, wenn Sie den Versionsverlauf benötigen.",
      },
    ],
  },
  "reverse-engineer-website-with-ai": {
    title: "Reverse Engineering einer Website mit KI (Eingabeaufforderung + Screenshot)",
    description: "Reverse Engineering jeder öffentlichen Website mit KI: Zerlegen Sie Layout, Komponenten und CTAs in einem Briefing und erhalten Sie dann eine Aufforderung zum Neuaufbau + optional einen ganzseitigen Screenshot für Cursor, v0 oder Claude.",
    readingTime: "12 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Struktur zurückentwickeln und dann einen Neuaufbau veranlassen",
        paragraphs: ["Behandeln Sie für **reverse engineer a website with AI** die Live-Seite als Verweis auf **analyze** – nicht als eine Datei, die Sie stehlen können. Unterteilen Sie die öffentliche Seite in Layoutabschnitte, Komponentenhierarchie, Navigation, Typografie-/Abstandshinweise und CTAs. Schreiben Sie diese Aufschlüsselung auf. Konvertieren Sie es dann in eine Rebuild- oder Design-Eingabeaufforderung für ChatGPT, Claude, Cursor, v0, Lovable, Bolt oder einen generischen Codierungsagenten."],
      },
      {
        heading: "Was „Reverse-Engineer-Website-Design“ bedeuten sollte",
        paragraphs: ["Nützliches Reverse Engineering ist **structural literacy**: welche Bänder sich auf der Seite stapeln, welche UI-Teile sich wiederholen, wie Navigation und CTAs die Aufmerksamkeit lenken und welche Typ-/Abstandsrollen die Hierarchie lesbar machen. Es geht nicht darum, Assets zu rippen, Logos zu klonen oder eine ähnliche Marke zu verbreiten."],
      },
      {
        heading: "Schritt für Schritt mit den LinkToPrompt-Modi",
        paragraphs: ["Öffnen Sie [, fügen Sie die öffentliche http(s)-URL ein und wählen Sie einen Modus aus, der zum Job passt:](/#tool)"],
      },
      {
        heading: "Kopieren und Einfügen: Eingabeaufforderungsvorlage für Reverse Engineering-Analyse",
        paragraphs: ["Verwenden Sie diese Vorlage im Chat oder speichern Sie sie als `reverse-engineer.md`. Füllen Sie die Lücken aus dem LinkToPrompt-Export (und aus dem optionalen Screenshot). Halten Sie die Überschriften stabil – Modelle folgen ihnen zuverlässiger als Prosa in freier Form."],
      },
      {
        heading: "Von der schriftlichen Aufschlüsselung bis zur Aufforderung zum Wiederaufbau",
        paragraphs: ["Sobald die Vorlage gefüllt ist, führen Sie **written teardown** mit **⟦B0⟧ export** zusammen: Behalten Sie die Abschnittsreihenfolge des Exports bei, wenn sie mit der Live-Seite übereinstimmt, und behalten Sie Ihre Komponentennamen bei, wenn sie für Ihren Stapel klarer sind."],
      },
      {
        heading: "Respektieren Sie Urheberrechte und Marken",
        paragraphs: ["Reverse Engineering für **learning and prototyping** unterscheidet sich vom Kopieren einer Marke. Für unverwechselbare Designs, Logos und Marketingtexte gelten weiterhin Urheberrechte, Markenzeichen und Handelsaufmachungen. Versenden Sie nicht die Marken eines anderen Unternehmens oder eine zum Verwechseln ähnliche Benutzeroberfläche, als ob es Ihre eigene wäre."],
      },
      {
        heading: "Versuchen Sie den Teardown auf einer echten URL",
        paragraphs: ["Öffnen Sie [, fügen Sie eine öffentliche Referenz-URL ein, führen Sie](/#tool)**Page as context** oder **Rebuild this web app** aus, laden Sie den optionalen Screenshot herunter, wenn er angezeigt wird, und füllen Sie die Analysevorlage aus, bevor Sie ein Modell nach Code fragen. Extraktionsgrundlagen: [. Design-Token:](/blog/turn-website-into-ai-prompt)[. Bild + Text:](/blog/copy-website-design-system-ai)[. Spezifikations-Checkliste:](/blog/screenshot-to-prompt-website-rebuild)[. Reagieren + Tailwind Übergabe:](/blog/prompt-engineering-ai-coding-tools)[. Agentenübergaben:](/blog/url-to-tailwind-react-prompt)[,](/blog/clone-website-with-github-copilot)[. Shop-Bildschirme:](/blog/lovable-to-nextjs-prompt)[.](/blog/rebuild-online-store-bolt-lovable)"],
      },
    ],
    faq: [
      {
        question: "Wie kann ich eine Website mit KI zurückentwickeln, ohne die Marke zu kopieren?",
        answer: "Zerlegen Sie Layout, Komponenten, Navigation und CTAs in einem schriftlichen Briefing und bauen Sie es dann mit Ihrem eigenen Namen, Logo, Farben und Text neu auf. Verwenden Sie die Referenz für Struktur und Hierarchie – nicht für den Versand von Marken Dritter oder ähnlichem Branding.",
      },
      {
        question: "Welcher LinkToPrompt-Modus eignet sich am besten für Reverse Engineering?",
        answer: "Verwenden Sie die Seite als Kontext für einen schriftlichen Teardown, erstellen Sie diese Web-App neu, wenn Sie Abschnitts- und Komponentenstruktur für Codierungstools benötigen, und kopieren Sie das Design, wenn Sie hauptsächlich Token und visuelle Hierarchie benötigen. Benutzerdefinierte Arbeiten für eine fokussierte Analysefrage.",
      },
      {
        question: "Benötige ich den ganzseitigen Screenshot, um eine Seite zurückzuentwickeln?",
        answer: "Nein. Die KI-Texteingabeaufforderung aus öffentlichem HTML reicht zum Starten aus. Der optionale Screenshot hilft bei Abstand, Ausrichtung und visueller Gewichtung. Wenn die Erfassung fehlschlägt, funktioniert die Textaufforderung weiterhin – notieren Sie sich selbst visuelle Unbekannte.",
      },
      {
        question: "Kann ich eine Website mit KI für Cursor oder v0 in Komponenten zerlegen?",
        answer: "Ja. Füllen Sie eine Komponentenhierarchie aus dem LinkToPrompt-Export (oder der Analysevorlage) und fügen Sie diese Kurzbeschreibung dann in Cursor, v0, Lovable, Bolt, ChatGPT oder Claude ein. Fragen Sie zuerst nach Struktur, dann nach optischem Feinschliff.",
      },
      {
        question: "Funktioniert dies auf einer JavaScript-lastigen Web-App?",
        answer: "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur dünn extrahieren. Bevorzugen Sie eine öffentliche Marketing- oder Dokumenten-URL oder fügen Sie fehlende Regionen manuell in Ihrer Analysevorlage hinzu.",
      },
      {
        question: "Ist Reverse Engineering der Website eines Mitbewerbers zulässig?",
        answer: "Es ist üblich, öffentliche Seiten zu Lern- oder Prototypingzwecken zu studieren, es gelten jedoch weiterhin Urheberrechte, Warenzeichen und die Nutzungsbedingungen der Website. Reproduzieren Sie keine markanten Markenwerte und versenden Sie keine zum Verwechseln ähnliche Produktoberfläche ohne Genehmigung.",
      },
    ],
  },
  "screenshot-to-prompt-website-rebuild": {
    title: "Screenshot zur Eingabeaufforderung: Koppeln Sie eine ganzseitige Aufnahme mit KI-Text",
    description: "Screenshot zur Eingabeaufforderung: Koppeln Sie eine ganzseitige Website-Erfassung mit dem KI-Textexport von LinkToPrompt in ChatGPT, Claude, Cursor, v0, Lovable oder Bolt – die Eingabeaufforderung funktioniert weiterhin, wenn das Bild fehlschlägt.",
    readingTime: "10 Min.",
    sections: [
      {
        heading: "Textaufforderungen und Screenshots beantworten verschiedene Fragen",
        paragraphs: ["Wenn Sie eine Website mit KI neu erstellen, teilt ein **text prompt** dem Modell mit, was auf der Seite steht und wie sie strukturiert ist. Ein **full-page screenshot** zeigt, wie diese Teile tatsächlich zusammen aussehen: Abstand, Ausrichtung, Kontrast und visuelle Gewichtung, die HTML-Zusammenfassungen oft abflachen."],
      },
      {
        heading: "Was LinkToPrompt aus einer URL generiert",
        paragraphs: ["Sie fügen ein **public http(s) URL** ein. LinkToPrompt ruft den HTML-Code der Seite ab (mit SSRF-Schutz), extrahiert nützliche Signale und verwendet OpenAI, um eine ausgefeilte Eingabeaufforderung zu erstellen, die auf Ihren Modus (Neuaufbau, Design, Kontext oder Benutzerdefiniert) und Ihr Zieltool abgestimmt ist."],
      },
      {
        heading: "Warum das Paar alleine schlägt",
        paragraphs: ["Allein ein Screenshot zwingt das Modell zu **OCR and guess**: Schaltflächenbeschriftungen, Überschriftenhierarchie und Formularfelder werden zu Pixeln. Models erfinden oft Abstandssysteme oder übersehen sich wiederholende Kartenmuster. Eine Textaufforderung allein ist stark in Bezug auf Zeichenfolgen und Abschnittsreihenfolge, aber schwächer in Bezug auf Dichte, Leerzeichen und „Dieses Band fühlt sich schwerer an als das.“"],
      },
      {
        heading: "Schritt-für-Schritt: URL zur Eingabeaufforderung + Screenshot",
        paragraphs: ["Öffnen Sie [, fügen Sie die öffentliche Referenz-URL ein, wählen Sie](/#tool)**Rebuild** (oder Design, wenn Sie hauptsächlich Token benötigen), wählen Sie Ihr Zieltool und lassen Sie den optionalen Screenshot aktiviert. Erzeugen."],
      },
      {
        heading: "So fügen Sie beides in jedem AI Builder hinzu",
        paragraphs: ["**⟦B9⟧ and ⟦B12⟧:** Fügen Sie die Eingabeaufforderung ein und laden Sie dann den heruntergeladenen Screenshot hoch oder fügen Sie ihn in dieselbe Nachricht ein. Visionfähige Chats verwenden das Bild für das Layout, während der Text die Beschriftungen genau hält. LinkToPrompt zeigt diesen Tipp an, wenn ChatGPT oder Claude als Ziel ausgewählt ist."],
      },
      {
        heading: "Wann der Screenshot am meisten hilft – und wann nicht",
        paragraphs: ["Screenshots helfen, wenn die Seite **visually dense** ist: überlappende Ebenen, ungewöhnliche Raster, enge Schriftskalen oder Markenfarben, die durch die Extraktion nur teilweise erfasst werden. Sie helfen auch, wenn der öffentliche HTML-Code dünn ist, die gerenderte Marketingseite aber dennoch ein klares Layout aufweist, das Sie in der Erfassung sehen können."],
      },
    ],
    faq: [
      {
        question: "Was bedeutet „Screenshot zur Eingabeaufforderung“ mit LinkToPrompt?",
        answer: "Dies bedeutet die Verwendung eines ganzseitigen Screenshots zusammen mit einer Textaufforderung, die von einer öffentlichen URL generiert wird. LinkToPrompt erstellt die Textaufforderung aus abgerufenem HTML über OpenAI und kann daneben einen optionalen Screenshot anzeigen, den Sie herunterladen und in einem AI-Builder anhängen können.",
      },
      {
        question: "Ist der Screenshot erforderlich, damit die Textaufforderung funktioniert?",
        answer: "Nein. Die Textaufforderung wird unabhängig generiert. Wenn das Screenshot-Backend nicht verfügbar ist oder Sie die Option deaktivieren, erhalten Sie trotzdem die AI-Ready-Eingabeaufforderung.",
      },
      {
        question: "Sendet LinkToPrompt den Screenshot an OpenAI?",
        answer: "Nein. OpenAI verarbeitet extrahierte Seiteninhalte, um die Textaufforderung zu generieren. Der Screenshot wird über einen separaten Server-Proxy erfasst und nicht von LinkToPrompt an OpenAI gesendet.",
      },
      {
        question: "Kann ich eine Website allein anhand eines Screenshots neu erstellen?",
        answer: "Sie können es versuchen, aber Models interpretieren Etiketten oft falsch und erfinden Strukturen. Wenn Sie den Screenshot mit einem Textexport von der URL zur Eingabeaufforderung kombinieren, erhalten Sie klarere Zeichenfolgen, Abschnittsreihenfolge und Einschränkungen.",
      },
      {
        question: "Welchen Modus sollte ich für einen Website-Screenshot verwenden, um den Eingabeaufforderungs-Workflow zu codieren?",
        answer: "Verwenden Sie Rebuild, wenn Sie Layoutbereiche und interaktive Hinweise für Codierungstools benötigen. Verwenden Sie Design, wenn Token und visuelle Hierarchie am wichtigsten sind. Viele Leute generieren Rebuild und hängen dann einen kurzen Design-Auszug an, bevor sie den Screenshot anhängen.",
      },
    ],
  },
  "turn-website-into-ai-prompt": {
    title: "Website zur Eingabeaufforderung: Verwandeln Sie jede Website in eine KI-Eingabeaufforderung + Screenshot",
    description: "Website zur Eingabeaufforderung / Umwandlung einer Website in eine KI-Eingabeaufforderung: Fügen Sie eine öffentliche URL für strukturiertes Markdown sowie einen optionalen ganzseitigen Screenshot ein – für ChatGPT, Claude, Cursor, v0 und mehr. Der Text funktioniert weiterhin, wenn die Erfassung fehlschlägt.",
    readingTime: "11 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Verwandeln Sie eine Website in eine KI-Eingabeaufforderung (URL → Eingabeaufforderung)",
        paragraphs: ["Hier ist **how to turn a website into an AI prompt**: Fügen Sie eine öffentliche URL in [(oder](https://www.linktoprompt.com/)[) ein. Dieser Schritt](/#tool)**website to prompt** / **URL to prompt** führt zu einem strukturierten, KI-fähigen Markdown – Titel, Abschnitte, CTAs und Layout-Hinweise –, sodass Sie die Seite neu erstellen oder analysieren können, ohne rohes HTML zu speichern. Wählen Sie einen Modus und ein Zielwerkzeug aus und kopieren Sie dann die Eingabeaufforderung. Neben dem Text erhalten Sie auch ein **optional full-page screenshot**; Wenn die Erfassung fehlschlägt, wird der **text prompt still works**."],
      },
      {
        heading: "Was LinkToPrompt liest (und was nicht)",
        paragraphs: ["LinkToPrompt ruft **publicly available HTML** über HTTP ab. Es analysiert die Dokumentstruktur – Überschriften, Absätze, Links, Bilder mit Alternativtext und allgemeine Meta-Tags – und fasst Designsignale wie Primärfarben und Schriftfamilien zusammen, wenn sie in CSS oder Inline-Stilen erscheinen."],
      },
      {
        heading: "Schritt-für-Schritt: von der URL zur nutzbaren Klon-Eingabeaufforderung",
        paragraphs: ["Beginnen Sie mit **goal**, nicht mit der URL. Für die Neuerstellung des gesamten Produkts sind der Rebuild-Modus und ein codierorientiertes Ziel wie Cursor erforderlich. Um ChatGPT die Seite für ein Verkaufsbriefing zu erklären, ist der Kontextmodus erforderlich. Zum Kopieren des Look-and-Feel ist der Designmodus erforderlich. Das Tool passt Abschnittsüberschriften und Anweisungen in der Ausgabe für diesen Zweck an."],
      },
      {
        heading: "Auswahl von Modus und Zielwerkzeug",
        paragraphs: ["**Rebuild** betont Layoutbereiche, Komponentengrenzen und interaktive Elemente, damit ein Agent eine funktionierende Benutzeroberfläche neu erstellen kann. **Design** betont Token – Farben, Schriftskalierung, Abstände – und visuelle Hierarchie für die Arbeit im Designsystem; siehe [.](/blog/copy-website-design-system-ai)**Context** glättet die Seite in eine lesbare Erzählung, die für Analysen, Zusammenfassungen oder Produktfragen in ChatGPT und Claude geeignet ist – ausführlicher behandelt in [. Mit](/blog/website-to-prompt-chatgpt-claude)**Custom** können Sie mit Ihrer eigenen Anweisungszeile steuern."],
      },
      {
        heading: "Qualitätsprüfungen, bevor Sie auf „Senden“ klicken",
        paragraphs: ["Überprüfen Sie **critical strings**: Produktname, Preise, rechtliche Hinweise und CTA-Wortlaut. Beim Extrahieren kann Text in Bildern oder Canvas-Elementen fehlen. Ersetzen Sie diese manuell."],
      },
      {
        heading: "Wann sollte eine Neugenerierung statt einer manuellen Bearbeitung erfolgen?",
        paragraphs: ["Erneut generieren, wenn Sie den Modus oder das Zielwerkzeug ändern – dadurch werden die Rahmenabsätze oben in der Eingabeaufforderung neu geschrieben. Von Hand bearbeiten, wenn die Struktur stimmt, aber ein paar Fakten falsch sind; Das ist schneller und sorgt dafür, dass die Abschnittsgrenzen, die das Modell bereits gesehen hat, stabil bleiben."],
      },
      {
        heading: "Weitere Ratgeber",
        paragraphs: ["Benötigen Sie nach der Extraktion ein wiederverwendbares Skelett? Siehe [. Bevorzugen Sie eine Kurzbeschreibung der Produktspezifikationen? Siehe](/blog/web-app-clone-prompt-template)[. Bevorzugen Sie einen Strukturabbau vor dem Codieren? Siehe](/blog/website-to-prd-prompt)[. Eine Lovable/Bolt/v0-Vorschau in Next.js konvertieren? Siehe](/blog/reverse-engineer-website-with-ai)[. Modernisieren Sie Ihre eigene Website? Siehe](/blog/lovable-to-nextjs-prompt)[. Eine Shop-Seite neu erstellen? Siehe](/blog/redesign-website-with-ai-prompt)[. Nur ein UI-Band? Siehe](/blog/rebuild-online-store-bolt-lovable)[.](/blog/copy-ui-section-from-website-ai)"],
      },
    ],
    faq: [
      {
        question: "Wie verwandle ich eine Website in eine KI-Eingabeaufforderung?",
        answer: "Fügen Sie eine öffentliche URL in LinkToPrompt ein, wählen Sie einen Modus und ein Zieltool aus und kopieren Sie dann den strukturierten Markdown. Dieser Schritt von der Website zur Eingabeaufforderung bzw. der URL zur Eingabeaufforderung liefert Überschriften, CTAs, Layouthinweise und Kopiersignale – sowie optional einen ganzseitigen Screenshot neben dem Text.",
      },
      {
        question: "Was ist ein Website-to-Prompt- oder URL-to-Prompt-Workflow?",
        answer: "Sie fügen eine öffentliche Seiten-URL ein, LinkToPrompt ruft den HTML-Code ab und generiert einen KI-fähigen Markdown (und optional einen ganzseitigen Screenshot). Anschließend fügen Sie das eingefrorene Briefing in ChatGPT, Claude, Cursor oder ein anderes Tool ein, anstatt zu hoffen, dass das Model den Live-Link durchsuchen kann.",
      },
      {
        question: "Gibt LinkToPrompt eine Klonaufforderung und einen Screenshot aus?",
        answer: "Ja. Bei jedem Lauf wird eine KI-fähige Texteingabeaufforderung aus öffentlichem HTML erstellt. Ein ganzseitiger Screenshot ist optional und wird neben der Eingabeaufforderung angezeigt, wenn die Aufnahme erfolgreich ist. Wenn der Screenshot fehlschlägt, funktioniert die Eingabeaufforderung zum Klonen von Text weiterhin.",
      },
      {
        question: "Kann LinkToPrompt auf Seiten hinter einem Login zugreifen?",
        answer: "Nein. Es wird nur öffentliches HTML abgerufen. Wenn Inhalte erst nach der Anmeldung angezeigt werden, exportieren Sie die benötigten Inhalte manuell oder verwenden Sie eine öffentliche Staging-URL.",
      },
      {
        question: "Wird JavaScript auf der Seite ausgeführt?",
        answer: "Nein. Es analysiert die erste HTML-Antwort. Vom Kunden gerenderte Websites benötigen möglicherweise eine andere öffentliche URL oder zusätzliche Notizen von Ihnen.",
      },
      {
        question: "Werden meine URLs auf Ihren Servern gespeichert?",
        answer: "LinkToPrompt ist nicht dazu gedacht, übermittelte URLs oder generierten Eingabeaufforderungstext für einen späteren Abruf zu speichern. Behandeln Sie Ausgaben wie jeden vertraulichen Entwurf und speichern Sie sie dort, wo Sie möchten.",
      },
      {
        question: "Welchen Modus sollte ich zuerst verwenden?",
        answer: "Verwenden Sie „Kontext“, um unbekannte Seiten zu erkunden, „Design“ für die visuelle Extraktion und „Neu erstellen“, wenn Sie eine codeähnliche Struktur wünschen. Sie können den Modus wechseln und die Ausgänge vergleichen.",
      },
      {
        question: "Kann ich die Eingabeaufforderung kommerziell nutzen?",
        answer: "Die Eingabeaufforderung beschreibt den öffentlichen Inhalt einer Website eines Drittanbieters. Respektieren Sie die Marken, Urheberrechte und Nutzungsbedingungen der Website, auf die Sie verweisen. LinkToPrompt gewährt keine Rechte zum Kopieren dieser Website.",
      },
    ],
  },
  "url-to-tailwind-react-prompt": {
    title: "Website-URL zum Reagieren und Tailwind-Code (KI-Eingabeaufforderung + Screenshot)",
    description: "Verwandeln Sie jede öffentliche Website-URL in React / Next.js + Tailwind CSS mit einer AI-fähigen Eingabeaufforderung und einem optionalen ganzseitigen Screenshot – und fügen Sie sie dann in Cursor, v0, Lovable, Bolt, ChatGPT oder Claude ein.",
    readingTime: "11 Min.",
    sections: [
      {
        heading: "Kurze Antwort: URL → Reagieren + Tailwind Eingabeaufforderung (+ Screenshot)",
        paragraphs: ["Um einen **public website URL into React / ⟦B24⟧ + ⟦B30⟧ CSS** mit KI zu verwandeln, fügen Sie die URL in [(oder](https://www.linktoprompt.com/)[) ein. Sie erhalten einen KI-fähigen](/#tool)**text prompt**, der Struktur, Beschriftungen und Layout-Hinweise aus öffentlichem HTML einfriert, sowie einen **optional full-page screenshot**. Fügen Sie beide in Cursor, v0, Lovable, Bolt, ChatGPT oder Claude ein und fordern Sie einen **React + ⟦B31⟧**-Neuaufbau an – Komponenten, Utility-Klassen und Scheindaten – kein vages „Machen Sie das in Tailwind“."],
      },
      {
        heading: "Warum „Diese URL in Tailwind konvertieren“ ohne eingefrorenes Briefing fehlschlägt",
        paragraphs: ["Die meisten Codierungstools können eine Live-Seite während eines Chats nicht zuverlässig crawlen. Eine bloße URL oder „Diese Site in React + Tailwind konvertieren“ erzeugt generische Kartenraster, erfundene Statistiken und Klassennamen, die die Referenzhierarchie ignorieren. Ein LinkToPrompt-Export friert **what the public HTML actually shows** – Navigationsbeschriftungen, Abschnittsreihenfolge, Schaltflächenverben – ein, sodass Ihre Stack-Zeile („Next.js App Router, TypeScript, Tailwind CSS“) etwas Konkretes hat, auf das sie abgebildet werden kann."],
      },
      {
        heading: "Schritt-für-Schritt: öffentliche URL → Reagieren + Tailwind-Eingabeaufforderung + Screenshot",
        paragraphs: ["**1. Pick one public screen.** Bevorzugen Sie eine Marketing-, Dokumenten- oder Ziel-URL, bei der Überschriften und CTAs im anfänglichen HTML erscheinen. Schwere, vom Kunden gerenderte Granaten können dünn ausfallen."],
      },
      {
        heading: "Rebuild vs. Design-Modus für React + Tailwind",
        paragraphs: ["**Rebuild** sperrt die Abschnittsreihenfolge, verschachtelte Regionen und CTA-Strings – ideal, wenn Sie jedes Band einer React-Komponente zuordnen. **Design** inventarisiert Farben, Schriftrollen, Radius und Abstandsrhythmus – ideal, wenn Sie Tailwind-Design-Tokens oder `@theme`-Variablen definieren, bevor Sie die Benutzeroberfläche programmieren."],
      },
      {
        heading: "Koppeln Sie die Textaufforderung mit dem Screenshot in jedem Tool",
        paragraphs: ["**⟦B12⟧:** Speichern Sie `references/page-spec.md` und `references/page.png`, @-erwähnen Sie beide, erfordern Tailwind Dienstprogrammklassen (oder Token-Klassen) und benannte Komponenten. Die Akzeptanz wird anhand der Beschriftungen der Eingabeaufforderung überprüft."],
      },
      {
        heading: "Vorsichtsmaßnahmen, bevor Sie den Umbau versenden",
        paragraphs: ["Die Extraktion ist **public HTML only** – SPAs und authentifizierte Apps können zu Thin Briefs führen; Fehlende Regionen manuell hinzufügen. Immer **replace third-party copy and branding** vor jeder öffentlichen Bereitstellung. Der **screenshot is optional**; Blockieren Sie niemals bei einem Erfassungsfehler."],
      },
    ],
    faq: [
      {
        question: "Wie konvertiere ich eine Website-URL mit KI in React und Tailwind?",
        answer: "Fügen Sie eine öffentliche URL in LinkToPrompt ein, generieren Sie eine Neuaufbau- und/oder Design-Eingabeaufforderung sowie optional einen ganzseitigen Screenshot, stellen Sie Ihren Next.js + Tailwind-Stack und die Dateigrenzen voran und fügen Sie ihn dann in Cursor, v0, Lovable, Bolt ein. ChatGPT oder Claude und iterieren Sie anhand der Etiketten-Checklisten.",
      },
      {
        question: "Sollte ich „Neu erstellen“ oder „Design kopieren“ für Tailwind-Code verwenden?",
        answer: "Verwenden Sie „Neu erstellen“ für Abschnittsreihenfolge, Komponenten und CTAs. Verwenden Sie Kopieren Sie das Design für Farben, Typrollen und Abstände, die Sie den Tailwind-Thementokens zuordnen möchten. Viele Teams führen beides in einer Referenzdatei zusammen.",
      },
      {
        question: "Benötige ich den ganzseitigen Screenshot, um React + Tailwind-Code zu generieren?",
        answer: "Nein. Die Textaufforderung wird selbst aus öffentlichem HTML generiert. Der optionale Screenshot hilft bei Abstand und visueller Gewichtung. Wenn die Erfassung fehlschlägt, fahren Sie mit der Textaufforderung fort.",
      },
      {
        question: "Funktioniert dies auf einem JavaScript-lastigen SPA?",
        answer: "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur dünn extrahieren. Bevorzugen Sie eine statischere öffentliche URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie dazu aufgefordert werden.",
      },
      {
        question: "Kann ich die neu erstellte Benutzeroberfläche mit dem Branding der Referenzseite versenden?",
        answer: "Nein. Nutzen Sie den Workflow für Struktur und Hierarchie für Ihr eigenes Projekt oder zum Lernen. Ersetzen Sie Logos, Markenzeichen und unverwechselbare Markenwerte, es sei denn, Sie haben die entsprechende Erlaubnis.",
      },
    ],
  },
  "web-app-clone-prompt-template": {
    title: "Eingabeaufforderung zum Klonen von Web-Apps: Kopieren und Einfügen einer Vorlage zum Klonen einer beliebigen Site",
    description: "Eine wiederverwendbare Eingabeaufforderungsvorlage für das Klonen einer Web-App – Ziel, Layout, Komponenten, Token, Stapel, Einschränkungen – und wie man sie über eine URL mit LinkToPrompt füllt.",
    readingTime: "12 Min.",
    sections: [
      {
        heading: "Was eine „Klon-Eingabeaufforderung“ eigentlich ist",
        paragraphs: ["Ein **clone prompt** ist ein strukturierter Brief, der einem KI-Codierungstool mitteilt, was neu erstellt werden soll: das Ziel, Seiten oder Abschnitte, Layout, Komponenten, Design-Tokens, Interaktionen, Tech-Stack und harte Einschränkungen. Ohne dieses Gerüst erzeugt „diese Web-App klonen“ normalerweise ein generisches Dashboard – falsche Beschriftungen, erfundene Metriken und Standardvorgaben."],
      },
      {
        heading: "Kopieren und Einfügen: Vorlage für die Eingabeaufforderung zum Klonen einer Web-App",
        paragraphs: ["Erstellen Sie ein `clone-prompt.md` (oder fügen Sie es in den Chat ein) mit diesen **exact headings** der Reihe nach. Ersetzen Sie die Anleitung unter jeder Überschrift durch Einzelheiten von Ihrer Referenzseite. Modelle folgen stabilen Überschriften zuverlässiger als Prosa in freier Form."],
      },
      {
        heading: "Füllen Sie die Vorlage von einer echten Seite mit LinkToPrompt",
        paragraphs: ["Öffnen Sie [. Fügen Sie ein](/#tool)**public http(s) URL** an der Stelle ein, an der die wichtige Kopie im anfänglichen HTML-Code erscheint – Marketingseiten und -dokumente lassen sich normalerweise besser extrahieren als umfangreiche Client-Shells."],
      },
      {
        heading: "Passen Sie die ausgefüllte Vorlage pro Werkzeug an",
        paragraphs: ["**⟦B0⟧:** Dateigrenzen voranstellen (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Bitten Sie um einen kurzen Plan und dann um die Umsetzung. @-erwähnen Sie `clone-prompt.md` und hängen Sie den Screenshot an, wenn der Chat Bilder akzeptiert. Bevorzugen Sie chirurgische Nachuntersuchungen, die Vorlagenüberschriften zitieren. Einzelheiten: [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Urheberrecht und Marken: Erstellen Sie Ihr eigenes Design neu",
        paragraphs: ["Eine Klon-Eingabeaufforderung ist eine **learning and prototyping**-Hilfe. Urheberrechte, Markenzeichen und Handelsaufmachung gelten weiterhin für unverwechselbare Designs, Logos, Texte und Markenwerte. Versenden Sie nicht die Marken eines anderen Unternehmens, wortwörtliches Marketing oder eine zum Verwechseln ähnliche Produkt-Benutzeroberfläche, als wäre es Ihr eigenes."],
      },
      {
        heading: "Kurze Checkliste, bevor Sie im Builder auf „Generieren“ klicken",
        paragraphs: ["Bestätigen Sie, dass **Goal** in der Vorlage einen Bildschirm benennt. Bestätigen Sie, dass **Pages / sections** mit dem bereinigten LinkToPrompt-Export in der Reihenfolge übereinstimmt. Bestätigen Sie das **Constraints**-Verbot erfundener sozialer Beweise. Bestätigen Sie, dass der Tech-Stack mit dem Repo übereinstimmt, das Sie öffnen möchten."],
      },
    ],
    faq: [
      {
        question: "Was ist eine Aufforderung zum Klonen einer Web-App?",
        answer: "Es handelt sich um eine strukturierte Beschreibung – Ziel, Abschnitte, Layout, Komponenten, Design-Token, Interaktionen, Stapel und Einschränkungen –, der ein KI-Codierungstool folgen kann, um einen Bildschirm neu zu erstellen. Eine wiederverwendbare Vorlage sorgt dafür, dass diese Überschriften projektübergreifend konsistent bleiben.",
      },
      {
        question: "Wie fülle ich eine Klonaufforderung von einer Live-Website aus aus?",
        answer: "Fügen Sie eine öffentliche URL in LinkToPrompt ein, verwenden Sie den Modus „Neu erstellen“ (und optional den Entwurfsmodus), bearbeiten Sie den Export und ordnen Sie dann Abschnitte und Token der Vorlage zu. Fügen Sie Ihr eigenes Ziel, Ihren Stapel und Ihre Nicht-Ziele hinzu. Laden Sie den optionalen ganzseitigen Screenshot als visuelle Referenz herunter.",
      },
      {
        question: "Muss der Screenshot gelingen?",
        answer: "Nein. LinkToPrompt generiert die Textaufforderung auch dann, wenn der Screenshot nicht verfügbar ist. Fahren Sie mit dem bearbeiteten Text fort und notieren Sie selbst visuelle Lücken.",
      },
      {
        question: "Kann ich dieselbe Klon-Eingabeaufforderung in Cursor, v0, Lovable und Bolt verwenden?",
        answer: "Ja. Behalten Sie die gleiche ausgefüllte Vorlage als Quelle der Wahrheit bei. Passen Sie die Präambel an: Dateipfade für Cursor, getrimmte Bänder für v0, Produkt-/Bildschirmsprache für Lovable und Bolt.",
      },
      {
        question: "Ist es legal, die Benutzeroberfläche einer anderen Web-App zu klonen?",
        answer: "Öffentliche Seiten können zum Lernen und zu privaten Prototypen dienen, es gelten jedoch weiterhin Urheberrechte, Warenzeichen und Handelsaufmachungen. Bauen Sie mit Ihrem eigenen Branding neu auf und geben Sie die Identität eines anderen Unternehmens nicht als Ihre aus, es sei denn, Sie haben die Erlaubnis dazu.",
      },
    ],
  },
  "website-to-lovable-bolt-v0-prompt": {
    title: "Website zu Lovable, Bolt.new oder v0 Eingabeaufforderung (+ Screenshot)",
    description: "Verwandeln Sie jede öffentliche Website-URL in eine Lovable-, Bolt.new- oder v0-Eingabeaufforderung sowie einen optionalen ganzseitigen Screenshot – KI-fähiges Markdown für App-Shells, Landings und Shop-Seiten.",
    readingTime: "11 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Website-URL → Lovable / Bolt.new / v0 Eingabeaufforderung + Screenshot",
        paragraphs: ["Eine **website to ⟦B2⟧**-, **⟦B3⟧.new**- oder **⟦B1⟧**-Eingabeaufforderung beginnt auf die gleiche Weise: Fügen Sie eine öffentliche URL in [(oder](https://www.linktoprompt.com/)[) ein, wählen Sie](/#tool)**Rebuild** (oder **Design**), legen Sie das Zieltool fest und kopieren Sie den AI-ready-Markdown plus ein **optional full-page screenshot**. Verwenden Sie es für Landings, App-Shells, Dashboards oder Shop-Seiten – nicht nur für Storefronts. Bei der einzeiligen Frage „Diese SaaS-Landingpage klonen“ müssen Entwickler die Bezeichnungen und die Reihenfolge der Abschnitte erraten. Ein eingefrorener **website-to-prompt**-Kurztext sperrt, was der öffentliche HTML-Code tatsächlich anzeigt."],
      },
      {
        heading: "Schritt 1: Generieren Sie die Eingabeaufforderung (und optional einen Screenshot).",
        paragraphs: ["Öffnen Sie [. Fügen Sie ein](/#tool)**public http(s) URL** dort ein, wo der wichtige Text und das Layout im anfänglichen HTML erscheinen – Marketingseiten und -dokumente funktionieren normalerweise besser als stark vom Client gerenderte Shells."],
      },
      {
        heading: "Schritt 2: Was in Lovable eingefügt werden soll",
        paragraphs: ["Fügen Sie im Chat von Lovable **edited ⟦B0⟧ export** als erste Nachricht ein. Führen Sie mit einem einzeiligen Ziel: „Diesen einzelnen Bildschirm als Demo mit Scheindaten neu erstellen; keine Authentifizierung.“ Fügen Sie dann den vollständigen Markdown-Block ein."],
      },
      {
        heading: "Schritt 3: Was in Bolt eingefügt werden soll",
        paragraphs: ["Bolt funktioniert gut, wenn die Eingabeaufforderung wie **product brief** lautet: Bildschirmname, Benutzerziel, Felder und primäre Aktionen. Behalten Sie den LinkToPrompt-Neuaufbaukörper bei und stellen Sie dann zwei kurze Zeilen voran: den gewünschten Stapel und explizite Nichtziele (keine Zahlungen, keine Live-APIs, nur Scheinzeilen)."],
      },
      {
        heading: "Schritt 4: Was in v0 eingefügt werden soll",
        paragraphs: ["v0 leuchtet tendenziell bei **component-sized**-Eingabeaufforderungen. Schneiden Sie den LinkToPrompt-Export zuerst auf die Bereiche ab, die Sie interessieren – Hero, Feature Grid, Preisleiste –, anstatt einen langen, mehrseitigen Dump in einer Nachricht zusammenzufassen."],
      },
      {
        heading: "Beispielhafte Eingabeaufforderungsstruktur, der Builder folgen",
        paragraphs: ["Bevor Sie in Lovable, Bolt oder v0 einfügen, formen Sie den LinkToPrompt-Export in eine kurze Anleitung, die der Builder ausführen kann. Ein zuverlässiges Skelett sieht so aus:"],
      },
      {
        heading: "Tipps zum Iterieren, ohne die Referenz zu verlieren",
        paragraphs: ["Bewahren Sie den bereinigten Markdown in einer Datei (`reference.md`) auf, damit bei jedem Follow-up dieselbe Quelle der Wahrheit zitiert wird. Wenn der Builder abweicht, fügen Sie nur den nicht übereinstimmenden Abschnitt ein – nicht erneut das gesamte Dokument – ​​und geben Sie Akzeptanzkriterien an: „Primäres CTA-Label stimmt mit der Eingabeaufforderung überein“, „Seitenleiste enthält fünf Elemente, die im Abschnitt „Neu erstellen“ aufgeführt sind.“"],
      },
      {
        heading: "Verwandte Arbeitsabläufe",
        paragraphs: ["Dedizierte Builder-Pfade: [,](/blog/clone-website-with-lovable)[. Eine Storefront oder ein Produktraster aufbauen? Siehe](/blog/clone-website-with-⟦B3⟧)[. Stattdessen einen lokalen Makler einbinden? Siehe](/blog/rebuild-online-store-bolt-lovable)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[oder](/blog/clone-website-with-windsurf-replit-agent)[. Eine Lovable/Bolt/v0 App in den Next.js App Router exportieren? Siehe](/blog/clone-website-with-gemini)[.](/blog/lovable-to-nextjs-prompt)"],
      },
    ],
    faq: [
      {
        question: "Kann LinkToPrompt eine Bolt.new- oder Lovable AI Builder-Eingabeaufforderung von einer Website aus generieren?",
        answer: "Ja. Fügen Sie eine öffentliche URL ein, stellen Sie das Zieltool auf Lovable, Bolt oder v0 ein und kopieren Sie den AI-ready-Markdown (plus optional einen ganzseitigen Screenshot). Der gleiche bereinigte Text wird in jeden der drei Builder eingefügt.",
      },
      {
        question: "Ist dies eine Bolt.new / Lovable AI Shop Builder-Eingabeaufforderung?",
        answer: "Es kann sein. Verwenden Sie den Neuerstellungsmodus für einen öffentlichen Shop, eine Sammlung oder eine Produkt-URL und fügen Sie ihn dann in Bolt oder Lovable mit Scheinprodukten und ohne Live-Kaufabwicklung ein. Eine Checkliste speziell für den Shop finden Sie im Online-Shop-Leitfaden, der in diesem Artikel verlinkt ist.",
      },
      {
        question: "Benötige ich den Screenshot für Lovable, Bolt oder v0?",
        answer: "Nein. Die Textaufforderung wird eigenständig generiert. Der ganzseitige Screenshot ist eine optionale visuelle Grundlage. Wenn der Screenshot nicht verfügbar ist, fahren Sie mit der Textaufforderung fort und notieren Sie selbst alle visuellen Unbekannten.",
      },
      {
        question: "Wie verwandle ich eine Lovable.dev-App in eine Next.js-Konvertierungsaufforderung?",
        answer: "Generieren Sie eine Rebuild-Eingabeaufforderung aus der öffentlichen Lovable-Vorschau-URL, folgen Sie dann der Anleitung Lovable.dev bis Next.js: Fügen Sie diese Kurzbeschreibung in Cursor oder einen anderen Agenten ein und fragen Sie nach einem App-Router-Gerüst.",
      },
      {
        question: "Sollte ich für diese Tools den Rebuild- oder Design-Modus verwenden?",
        answer: "Verwenden Sie „Neu erstellen“, wenn Sie Abschnittsstruktur, CTAs und Komponentenbereiche wünschen. Verwenden Sie Design, wenn Sie hauptsächlich Farben, Schriftart und Abstände benötigen. Viele Workflows führen zuerst „Rebuild“ aus und fügen dann einen kurzen Design-Auszug für Token ein.",
      },
      {
        question: "Ruft Lovable, Bolt oder v0 die Live-Website für mich ab?",
        answer: "Verlassen Sie sich nicht darauf. Fügen Sie den LinkToPrompt-Markdown ein (und hängen Sie den Screenshot an, wenn Sie können), damit der Builder über eine eingefrorene, seitenförmige Kurzbeschreibung statt einer bloßen URL verfügt.",
      },
      {
        question: "Kann ich diesen Workflow für einen Shop oder eine Storefront-Seite verwenden?",
        answer: "Ja für eine einzelne öffentliche Produktliste, Sammlung oder Shop-Landingpage, deren Kopie im HTML erscheint. Beschränken Sie den ersten Durchgang auf einen Bildschirm, verwenden Sie Scheinprodukte und -preise aus der Eingabeaufforderung und überspringen Sie den Live-Checkout. Informationen zu den Shop-Eingabeaufforderungen Bolt und Lovable finden Sie im speziellen Online-Shop-Leitfaden.",
      },
      {
        question: "Ist das dasselbe wie das pixelgenaue Klonen eines Mitbewerbers?",
        answer: "Nein. Der Workflow bietet eine Spezifikationshilfe für den Neuaufbau mit Ihrer eigenen Produktidentität. Für unverwechselbare Designs gelten weiterhin Urheberrecht, Warenzeichen und Handelsaufmachung. Verwenden Sie Referenzen zum Lernen und Prototyping, es sei denn, Sie haben die Erlaubnis.",
      },
      {
        question: "Was wäre, wenn Bolt.new oder Lovable Testimonials oder Metriken erfinden?",
        answer: "Antworten Sie mit einer Checkliste: Löschen Sie alle Statistiken, Auszeichnungen oder Zitate, die nicht im LinkToPrompt-Text enthalten sind. Bevorzugen Sie „passen Sie die Eingabeaufforderungszeichenfolgen an“ statt „überzeugender machen“.",
      },
    ],
  },
  "website-to-prd-prompt": {
    title: "Website zu PRD: Produktspezifikationsaufforderung für KI-Builder",
    description: "Website zu PRD: Verwandeln Sie jede öffentliche Web-App-URL in eine Produktspezifikationsaufforderung plus optionalen Screenshot – Geschichten, Anforderungen und Akzeptanzkriterien für KI-Entwickler.",
    readingTime: "12 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Website zu PRD von einer öffentlichen URL",
        paragraphs: ["Ein **website to PRD**-Workflow verwandelt eine öffentliche Web-App oder Marketing-URL in eine **product-spec prompt** – Problemstellung, Benutzer, zu erledigende Aufgaben, Bildschirmanforderungen, Datenfelder und Akzeptanzkriterien – bevor Sie einen KI-Entwickler bitten, Code zu schreiben. Fügen Sie die URL in [(oder](https://www.linktoprompt.com/)[) ein, generieren Sie eine AI-fähige Texteingabeaufforderung sowie ein](/#tool)**optional full-page screenshot** und formen Sie diesen Export dann in ein PRD um, das der Builder ausführen kann. Wenn die Erfassung fehlschlägt, wird der **text prompt still works**."],
      },
      {
        heading: "Wenn eine PRD-Eingabeaufforderung eine Rebuild-Eingabeaufforderung übertrifft",
        paragraphs: ["Verwenden Sie ein **product-spec prompt**, wenn die Live-Seite eine Referenz dafür ist, *was das Produkt tut*, und kein Design, das Sie Pixel für Pixel anpassen müssen. Typische Fälle: Eingliederung des Wettbewerbs in Ihre eigene Roadmap, Umwandlung einer Marketing-Website eines Mitbewerbers in Backlog-Stories oder Briefing eines KI-Entwicklers, bevor Sie einen Stack auswählen."],
      },
      {
        heading: "Schritt 1: Seitenbrief erstellen (+ optionaler Screenshot)",
        paragraphs: ["Öffnen Sie [. Fügen Sie ein](/#tool)**public http(s) URL** ein. Wählen Sie **Rebuild**, wenn Sie Regionen, CTAs und feldähnliche Beschriftungen wünschen; Wählen Sie **Context**, wenn Sie hauptsächlich eine lesbare Erzählung für die Forschung benötigen. Stellen Sie das Zielwerkzeug auf den Builder ein, den Sie als Nächstes unterweisen möchten (Cursor, Lovable, Bolt, v0, ChatGPT, Claude oder generisch)."],
      },
      {
        heading: "Schritt 2: Formen Sie den Export in ein PRD-Gerüst um",
        paragraphs: ["Behalten Sie die Abschnitte LinkToPrompt als **evidence** bei und schreiben Sie dann den Anfang des Dokuments als Produktspezifikation um. Ein zuverlässiges Skelett sieht so aus:"],
      },
      {
        heading: "Schritt 3: Schreiben Sie Anforderungen, die KI-Entwickler ausführen können",
        paragraphs: ["Übersetzen Sie die sichtbare Benutzeroberfläche in **testable requirements**, nicht in Vibes. „Primärer CTA startet Testversion“ wird zu „Primäre Schaltflächenbezeichnung stimmt mit der Referenzzeichenfolge überein; Klick öffnet `/signup`-Stub mit Scheinerfolg.“ Formulare werden zu Feldlisten: Name, Typ, erforderlich, Validierungshinweis."],
      },
      {
        heading: "Beispiel eines PRD-Eingabeaufforderungsblocks (aus Ihrem Export ausfüllen)",
        paragraphs: ["Stellen Sie nach der Bereinigung einen kurzen Block wie den folgenden voran und fügen Sie dann den Textkörper LinkToPrompt unter einer Überschrift `## Reference page extraction` ein:"],
      },
      {
        heading: "Überprüfen Sie die Checkliste, bevor Sie sie an einen KI-Entwickler übergeben",
        paragraphs: ["Bestätigen Sie, dass sich jede Akzeptanzlinie auf etwas in der bereinigten Extraktion oder auf Ihre eigene Produktstimme bezieht – und nicht auf erratene Mitbewerbermetriken. Bestätigen Sie, dass Nicht-Ziele zweimal angezeigt werden: einmal im PRD-Header und einmal in der ersten Chat-Nachricht an den Builder."],
      },
      {
        heading: "Verwandte Arbeitsabläufe",
        paragraphs: ["Extraktionsübersicht: [. Strukturabbau:](/blog/turn-website-into-ai-prompt)[. UI-Klonpfade:](/blog/reverse-engineer-website-with-ai)[,](/blog/clone-web-app-ui-with-ai)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[,](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "Was bedeutet „Website zu PRD“?",
        answer: "Es bedeutet, eine öffentliche Website oder Web-App-URL in eine Eingabeaufforderung im Stil von Produktanforderungen umzuwandeln – Benutzer, Umfang, Anforderungen und Akzeptanzkriterien –, damit ein KI-Entwickler Ihr Produkt implementieren kann, anstatt nur anhand einer bloßen URL oder eines Screenshots zu raten.",
      },
      {
        question: "Wie unterscheidet sich eine PRD-Eingabeaufforderung von einer Rebuild-Eingabeaufforderung?",
        answer: "Eine Neuaufbauaufforderung betont Layoutbereiche, Beschriftungen und visuelle Hierarchie zum Klonen eines Bildschirms. Eine PRD-Eingabeaufforderung betont die Produktabsicht, den Umfang und die testbaren Anforderungen. Sie beginnen oft mit demselben LinkToPrompt-Export und schreiben den Anfang des Dokuments neu.",
      },
      {
        question: "Gibt LinkToPrompt automatisch eine fertige PRD aus?",
        answer: "Nein. Es generiert ein AI-fähiges Seitenbriefing aus öffentlichem HTML sowie optional einen ganzseitigen Screenshot. Sie formen dieses Briefing in PRD-Abschnitte und Akzeptanzkriterien um, bevor Sie es einem Bauunternehmer übergeben.",
      },
      {
        question: "Benötige ich den Screenshot für einen Website-to-PRD-Workflow?",
        answer: "Nein. Die Textaufforderung reicht aus, um Anforderungen zu formulieren. Hängen Sie den optionalen Screenshot an, wenn Sie eine visuelle Grundlage für Abstände und Hierarchie wünschen. Wenn die Erfassung fehlschlägt, fahren Sie mit der Textaufforderung fort.",
      },
      {
        question: "Welchen LinkToPrompt-Modus sollte ich für ein PRD verwenden?",
        answer: "Verwenden Sie Rebuild, wenn CTAs, Formulare und Abschnittsstruktur für Anforderungen wichtig sind. Verwenden Sie Kontext, wenn Sie für die Recherche hauptsächlich eine lesbare Seitenerzählung benötigen. Viele Teams führen Rebuild einmal aus und bearbeiten dann den Export in PRD-Überschriften.",
      },
      {
        question: "Kann ich dies für authentifizierte Produkt-Dashboards verwenden?",
        answer: "LinkToPrompt ruft nur öffentliches HTML ab. Für Apps, bei denen nur die Anmeldung erforderlich ist, verwenden Sie eine öffentliche Marketing- oder Dokumenten-URL oder fügen Sie die fehlenden Regionen selbst in die PRD ein.",
      },
      {
        question: "Wird die KI Metriken oder Testimonials im PRD erfinden?",
        answer: "Es könnte sein, es sei denn, Sie verbieten es. Geben Sie an, dass Statistiken, Auszeichnungen und Zitate aus der bereinigten Referenz oder Ihrer eigenen genehmigten Kopie stammen müssen – und löschen Sie alles, was während der Überprüfung erfunden wurde.",
      },
    ],
  },
  "website-to-prompt-chatgpt-claude": {
    title: "Website zu ChatGPT/Claude Eingabeaufforderung + Screenshot",
    description: "Fügen Sie eine öffentliche URL für eine ChatGPT/Claude-fähige Kontextaufforderung sowie einen optionalen ganzseitigen Screenshot ein. Kostenlos, kein Konto – Text funktioniert auch dann, wenn die Erfassung fehlschlägt.",
    readingTime: "10 Min.",
    sections: [
      {
        heading: "Kurze Antwort: Website zur Eingabe von ChatGPT und Claude",
        paragraphs: ["**Website to prompt** für ChatGPT und Claude bedeutet, dass eine öffentliche Webseite in lesbare Markdowns umgewandelt wird – Überschriften, Fließtext, Listen und Metadaten – und dann dieser **URL to prompt**-Block als Kontext eingefügt wird. LinkToPrompt bietet neben dem Text auch ein **optional full-page screenshot** an. Ein bloßer Link ist nur eine Zeichenfolge; Die meisten Chats rufen die Seite nicht für Sie ab. Verwenden Sie [oder](https://www.linktoprompt.com/)[im](/#tool)**Context**-Modus, um dieses Dokument kostenlos und ohne Konto zu erstellen. Wenn der Screenshot nicht verfügbar ist, wird der **text prompt still works**."],
      },
      {
        heading: "Ehrliche Grenzen der HTML-Extraktion",
        paragraphs: ["LinkToPrompt liest öffentlich erreichbares HTML. Es meldet Sie nicht bei Websites an, führt kein vollständiges clientseitiges Rendering durch und speichert Ihre URL oder Ausgabe nicht für eine spätere Suche auf dem Server. Diese Einschränkungen schützen die Privatsphäre, bedeuten aber, dass Sie URLs mit Bedacht auswählen müssen."],
      },
      {
        heading: "Strukturierung der Nachricht in ChatGPT",
        paragraphs: ["Setzen Sie **instructions first**, Kontext an zweiter Stelle. Beispiel für den Auftakt: „Verwenden Sie nur den unten stehenden SEITEKONTEXT. Zitieren Sie die Abschnittsüberschriften, wenn Sie antworten. Wenn Informationen fehlen, sagen Sie es.“ Fügen Sie dann die Kontextausgabe LinkToPrompt ein."],
      },
      {
        heading: "Strukturierung der Nachricht in Claude",
        paragraphs: ["Claude kommt gut mit großen Kontextfenstern zurecht – dennoch **trim boilerplate** Fußzeilen und doppelte Navigation, um Tokens für die Substanz zu sparen. Halten Sie den Anweisungsblock kurz und zwingend."],
      },
      {
        heading: "Token-Budget und Chunking-Strategie",
        paragraphs: ["Lange Richtlinienseiten und Dokumentations-Hubs können selbst in Modellen mit großen Fenstern die komfortable Kontextgröße überschreiten. **Chunk by heading**: Fügen Sie einen H2-Teilbaum pro Nachricht mit einer gemeinsamen Befehlspräambel ein, die in der ersten Nachricht gespeichert ist."],
      },
      {
        heading: "Anwendungsfälle, die gut funktionieren",
        paragraphs: ["**Competitive teardowns**: Extrahieren Sie die Positionierungsseite eines Konkurrenten, fragen Sie nach Differenzierungsaspekten, ohne dessen Roadmap zu erfinden. **Support deflection**: Wandeln Sie eine öffentliche FAQ in Kunden-E-Mail-Vorlagen um, wobei die Links erhalten bleiben. **Policy review**: Begriffsabschnitte zusammenfassen; Mehrdeutige Formulierungen ohne Rechtsberatung kennzeichnen."],
      },
      {
        heading: "Sicherheits-, Datenschutz- und Compliance-Kopie",
        paragraphs: ["Öffentlicher HTML-Code kann weiterhin E-Mails, Mitarbeiternamen oder interne Pfade in Kommentaren und Metadaten enthalten. Überfliegen Sie den Preisnachlass und redigieren Sie ihn, bevor Sie ihn an Drittanbieter von Chats senden, wenn Ihre Richtlinien dies erfordern."],
      },
      {
        heading: "Vom Kontext-Chat zur Aktion",
        paragraphs: ["Sobald die Chat-Analyse abgeschlossen ist, übertragen Sie die Schlussfolgerungen in **build prompts**. Eine Landeaktualisierung könnte im Kontext beginnen und dann für [in den Neuaufbaumodus wechseln.](/blog/rebuild-landing-page-prompt)"],
      },
    ],
    faq: [
      {
        question: "Durchsucht ChatGPT die URL, wenn ich nur den Link einfüge?",
        answer: "Eine bloße URL ist in den meisten Arbeitsabläufen kein Ersatz für Seiteninhalte. Fügen Sie den extrahierten Markdown ein oder aktivieren Sie das Durchsuchen, wenn Ihr Plan dies unterstützt, und bestätigen Sie dann, was tatsächlich abgerufen wurde.",
      },
      {
        question: "Gibt LinkToPrompt sowohl eine Eingabeaufforderung als auch einen Screenshot aus?",
        answer: "Ja. Bei jedem Lauf wird eine KI-fähige Texteingabeaufforderung aus öffentlichem HTML erstellt. Ein ganzseitiger Screenshot ist optional und wird neben der Eingabeaufforderung angezeigt, wenn die Aufnahme erfolgreich ist. Wenn der Screenshot fehlschlägt, funktioniert die Textaufforderung weiterhin für ChatGPT oder Claude.",
      },
      {
        question: "Unterscheidet sich der Kontextmodus vom Wiederherstellungsmodus?",
        answer: "Ja. Der Kontextmodus optimiert das Lesen und Analysieren im Chat. Der Wiederherstellungsmodus legt den Schwerpunkt auf Layout und Komponenten für Codierungsagenten.",
      },
      {
        question: "Kann ich mehrere Seiten in einem Chat kombinieren?",
        answer: "Generieren Sie eine Eingabeaufforderung pro URL, beschriften Sie jeden Block und weisen Sie das Modell an, die Quellen getrennt zu halten. Zusammenfassungen erst zusammenführen, wenn pro Seite Notizen vorhanden sind.",
      },
      {
        question: "Wird sich Claude die Seite in einem neuen Projekt merken?",
        answer: "Nein. Fügen Sie den Kontext erneut ein oder speichern Sie ihn in einer Datei, die Sie bei jeder Sitzung hochladen.",
      },
      {
        question: "Wie reduziere ich die Token-Nutzung?",
        answer: "Löschen Sie Navigations-, Cookie-Banner- und Kommentarbereiche aus dem Markdown. Fassen Sie sich wiederholende Blog-Archive vor dem Einfügen zusammen.",
      },
    ],
  },
};

export default translations;
