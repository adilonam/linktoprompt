import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Landing-Page-Prompt für KI-Coding-Tools",
  "description": "Landing-Page-Prompt für KI-Tools: Abschnittskarte, CTAs und Abnahmekriterien. Starten Sie von einer öffentlichen URL für die Struktur – plus optionaler Vollseiten-Screenshot.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "Kurze Antwort: Landing-Page-Prompt / Prompt für Landing-Page-Neugestaltungen",
      "paragraphs": [
        "Ein **Landing-Page-Prompt** (oder **Prompt für Landing-Page**-Neugestaltungen) gibt einem KI-Coding-Tool die Conversion-Karte vor – primärer CTA, Abschnittsreihenfolge, Beweisblöcke und Abnahmekriterien – damit es kein generisches Hero-plus-Drei-Spalten-Layout erfindet. Starten Sie bei Bedarf mit einer echten Referenz-URL: [LinkToPrompt](https://www.linktoprompt.com/en) im **Rebuild**-Modus (oder [das Homepage-Tool](/#tool)) extrahiert Abschnittsreihenfolge, Überschriften, Aufzählungen und Button-Beschriftungen aus öffentlichem HTML in einen KI-bereiten Textprompt, plus einen **optionalen Vollseiten-Screenshot**; kombinieren Sie das mit Ihren eigenen „heiligen vs. dekorativen“ Notizen. Wenn die Erfassung fehlschlägt, funktioniert der **Textprompt trotzdem**.",
        "Eine Landing Page ist keine generische Homepage. Sie hat eine **einzige primäre Aktion**, unterstützende Beweise und einen narrativen Bogen: Problem, Lösung, Glaubwürdigkeit, Einwandbehandlung, CTA. Legen Sie diesen Bogen fest, sonst füllt das Modell Lücken mit Vorlagenmustern.",
        "Brauchen Sie zuerst die **URL → v0 / Lovable / Bolt / Cursor Übergabe**? Siehe [Landing-Page-Prompt von einer URL](/blog/landing-page-prompt-from-url). Wenn Sie noch nie eine URL konvertiert haben, lesen Sie [Eine Website in einen KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt). Modernisieren Sie Ihre **eigene** veraltete Seite (IA behalten, UI auffrischen)? Siehe [Website mit KI neu gestalten](/blog/redesign-website-with-ai-prompt) – dieser Landing-Page-Artikel behandelt die Conversion-Struktur, nicht ein vollständiges Marken-Refresh. Bevorzugen Sie ein Produkt-Spezifikations-Briefing vor UI-Code? Siehe [Website zu PRD: Produkt-Spezifikations-Prompt für KI-Builder](/blog/website-to-prd-prompt). Bevorzugen Sie zuerst eine Strukturanalyse? Siehe [Wie man eine Website mit KI rückentwickelt](/blog/reverse-engineer-website-with-ai). Brauchen Sie nur den Hero- oder Pricing-Bereich – nicht die ganze Landing? Siehe [UI-Abschnitt von jeder Website mit KI kopieren](/blog/copy-ui-section-from-website-ai). Für ein wiederverwendbares Multi-Section-**Clone-Prompt**-Gerüst siehe [Web-App-Clone-Prompt: eine Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template). Bauen Sie einen Storefront statt einer Marketing-Landing neu? Siehe [Online-Shop mit Bolt oder Lovable neu aufbauen](/blog/rebuild-online-store-bolt-lovable). Konvertieren Sie eine Lovable/Bolt/v0-Vorschau in App Router? Siehe [Lovable.dev zu Next.js: KI-Prompt-Workflow](/blog/lovable-to-nextjs-prompt). Spezifikations-Disziplin: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Dieser Artikel konzentriert sich auf die Landing-Page-Neugestaltungsebene oberhalb der Extraktion."
      ]
    },
    {
      "heading": "Abschnitte inventarisieren, bevor Sie prompten",
      "paragraphs": [
        "Gehen Sie die Referenz von oben nach unten durch und benennen Sie Bereiche: Hero, Social Proof, Feature Grid, Vergleichstabelle, Pricing-Teaser, FAQ, Footer-CTA. Notieren Sie **primäre und sekundäre CTAs** mit dem genauen Button-Text aus dem extrahierten Markdown.",
        "Markieren Sie dynamische oder irreführende Elemente: rotierende Testimonials, die Sie durch Platzhalter ersetzen, Zähler, die Live-Metriken suggerieren, Einbettungen, die Stub-Komponenten benötigen. LinkToPrompt liest statisches HTML und führt keine komplexen Widgets aus; Sie müssen Ersatz beschreiben.",
        "Bestimmen Sie das responsive Verhalten in Prosa: Feature-Karten bei `md` stapeln, Sticky-Navigation ja/nein, mobile CTA-Leiste. Die Landing-Fidelity bricht zuerst auf Telefonen; sagen Sie das explizit."
      ],
      "bullets": [
        "Primärer CTA-Text und Ziel (Abschnittsanker oder Route)",
        "Sekundärer CTA und wo er erscheint",
        "Beweiselemente: Logos, Zitate, Statistiken – kennzeichnen Sie, welche Platzhalter sind",
        "Rechtliches: Datenschutzlink, Cookie-Hinweis falls in Ihrer Jurisdiktion erforderlich"
      ]
    },
    {
      "heading": "Prompt-Gerüst, das Coding-Tools verstehen",
      "paragraphs": [
        "Beginnen Sie mit **Stack und Scope**: „Next.js, Tailwind, eine Seite, kein CMS, keine Auth.“ Folgen Sie mit **Nicht-Zielen**: Blog, Docs-Suche, Internationalisierung.",
        "Fügen Sie den LinkToPrompt-Rebuild-Block unter `## Reference content` ein. Ergänzen Sie `## Layout rules`: maximale Breite, vertikaler Rhythmus der Abschnitte, Bildseitenverhältnisse für Hero und Logo-Leiste.",
        "Fügen Sie `## Acceptance criteria` als Checkboxen hinzu: „Hero H1 entspricht Referenzstring“, „Primärer CTA verwendet Verb X“, „FAQ hat N Fragen mit Akkordeon“. Kriterien verwandeln subjektives „mach es schön“ in überprüfbare Aufgaben – ausführlich in [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
        "Für visuelle Tokens ohne CSS-Abtippen fügen Sie einen kurzen Design-Modus-Auszug an oder sehen Sie [Designsystem einer Website mit KI kopieren](/blog/copy-website-design-system-ai) für einen wiederverwendbaren Token-Absatz."
      ]
    },
    {
      "heading": "Hero-, Beweis- und Einwandblöcke",
      "paragraphs": [
        "Hero-Abschnitte enthalten **Headline, Subhead, primären CTA und visuellen Anker**. Im Prompt wiederholen Sie jeden String und beschreiben den Typ des visuellen Ankers: Produkt-Screenshot, Illustration oder abstrakter Farbverlauf – nicht nur „Bild rechts“.",
        "Social-Proof-Bereiche mischen oft Logos, Sternebewertungen und Zitate. Geben Sie an, welche Elemente Platzhalter sind, die Sie später ersetzen. Statische Extraktion listet oft Alt-Texte ohne Bild-URLs; notieren Sie Dimensionen oder Seitenverhältnis für das Layout.",
        "Einwandbehandlung kann in FAQ, Vergleichstabelle oder Garantie-Leiste liegen. Verknüpfen Sie jeden Einwand mit einer Abschnitts-ID, damit Folgeänderungen den richtigen Bereich treffen.",
        "Pricing-Teaser auf Landing Pages verlinken manchmal auf eine separate `/pricing`-Route. Entscheiden Sie im Scope, ob Pricing auf der Seite ist oder ein Stub-Link; sonst fügen Agenten imaginäre Stufen inline ein."
      ],
      "bullets": [
        "Hero: H1, Subhead, CTA-Beschriftungen, visueller Typ",
        "Beweis: Logo-Anzahl, Zitat-Slots, Bewertungs-UI ja/nein",
        "Einwände: zugeordnet zu FAQ oder Feature-Zeilen",
        "Pricing: On-Page-Tabelle vs. externer Link"
      ]
    },
    {
      "heading": "Copy-Fidelity vs. Original-Branding",
      "paragraphs": [
        "Sie möchten vielleicht **Struktur ohne Copy-Plagiat**. Legen Sie diese Regel fest: „Abschnittsreihenfolge und Komponententypen beibehalten; Fließtext in unserer Stimme neu schreiben; Platzhalter-Produktname Acme behalten.“ Modelle kopieren sonst Sätze von Wettbewerbern.",
        "Bei eigenem Site-Refresh erlauben Sie wörtliche Wiederverwendung von rechtlichen und Pricing-Texten, markieren aber alles, was Live-Abrechnung nachverfolgen muss.",
        "Wenn Sie Copy zuerst im Chat analysieren, nutzen Sie den Kontextmodus und [Website-zu-Prompt für ChatGPT und Claude](/blog/website-to-prompt-chatgpt-claude), um den Ton vor dem Coden zu skizzieren."
      ]
    },
    {
      "heading": "Häufige Fehler und Lösungen",
      "paragraphs": [
        "**Aufgeblähter Scope**: Das Modell fügt Anmeldeflüsse und Dashboards hinzu. Wiederholen Sie den Ein-Seiten-Scope bei jedem Follow-up, bis es passt.",
        "**Geschrumpfte FAQ**: Extraktion hat Akkordeon-Elemente verpasst, weil sie nur JS waren. Fügen Sie FAQ-Text manuell unter dem Referenzblock ein.",
        "**Generischer Hero**: Fügen Sie Einschränkungen zur Hintergrundgestaltung hinzu (Gradientenwinkel, Bildposition) aus Design-Output oder kurzer visueller Notiz – verlassen Sie sich nicht auf „modern und sauber“.",
        "**Kaputte mobile Navigation**: Fordern Sie eine dedizierte Abnahmezeile an: „Hamburger öffnet Vollbildmenü mit denselben fünf Links wie Desktop.“",
        "Wenn die Referenz eine App-Innenseite statt Marketing ist, wechseln Sie zu [Wie man eine Web-App-UI mit KI klont](/blog/clone-web-app-ui-with-ai) für Komponenten-Framework."
      ]
    },
    {
      "heading": "Performance- und Analytics-Platzhalter",
      "paragraphs": [
        "Landing-Neugestaltungen brauchen oft **Analytics-Hooks** und leichte Performance-Defaults. Geben Sie an, ob Datenattribute für Event-Tracking ohne Vendor-Anbindung hinzugefügt oder Analytics in v1 ganz weggelassen werden sollen.",
        "Bildstrategie beeinflusst LCP: Hero-Bild-Priorität, Lazy Loading für Logos unterhalb der Falz, explizite Breite und Höhe zur Reduzierung von Layout-Verschiebungen. Fordern Sie diese in Abnahmekriterien, wenn Lighthouse wichtig ist, nicht nur das Aussehen.",
        "Font-Loading kann die wahrgenommene Markenübereinstimmung verändern. Wenn Design-Extraktion Webfonts nannte, fügen Sie `font-display`-Strategie und Fallbacks im Stack-Abschnitt des Prompts hinzu.",
        "Cookie-Banner und Consent-UIs variieren je nach Region. Wenn ein Banner extrahiert wurde, geben Sie an, ob ein statischer Platzhalter reproduziert oder Consent-UI bis zur Rechtsprüfung weggelassen wird."
      ]
    },
    {
      "heading": "Übergabe, Review und Iteration",
      "paragraphs": [
        "Überprüfen Sie im Browser anhand der **Conversion-Karte**, nicht per Pixel-Diff gegen einen Wettbewerber. Prüfen Sie Fokus-Reihenfolge, Überschriften-Hierarchie und ob der primäre CTA ohne Scrollen auf gängigen Laptop-Viewports erreichbar ist.",
        "Erstellen Sie ein kurzes Loom-Video oder Screenshots für Stakeholder; bewahren Sie die Prompt-Datei in der Versionskontrolle mit URL und Abrufdatum im Kommentar-Header auf.",
        "Iterationsmeldungen sollten sich auf **Abnahmekriterien-IDs** beziehen („AC-3 FAQ Akkordeon“) statt die ganze Spezifikation neu zu öffnen.",
        "Rebuild-Prompts sind lebendige Dokumente. Wenn die Live-Seite sich ändert, generieren Sie neu mit LinkToPrompt und mergen Sie Diffs gezielt, statt widersprüchliche Anweisungen zu stapeln. Schärfen Sie Stop-Bedingungen mit [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools) oder geben Sie denselben Brief im [GitHub Copilot Agent-Modus](/blog/clone-website-with-github-copilot) weiter."
      ]
    }
  ],
  "faq": [
    {
      "question": "Was ist ein Landing-Page-Prompt (oder Prompt für Landing-Page-Neugestaltungen)?",
      "answer": "Es ist ein strukturierter Brief für KI-Coding-Tools, der Conversion-Abschnitte, primäre und sekundäre CTAs, Beweisblöcke und Abnahmekriterien abbildet – oft gestartet von einer öffentlichen URL über LinkToPrompt Rebuild-Modus plus optionalem Vollseiten-Screenshot."
    },
    {
      "question": "Sollte ich Rebuild oder Design-Modus für eine Landing Page verwenden?",
      "answer": "Rebuild für Abschnittsstruktur und CTAs; Design für Farben, Schriftarten und Abstände. Die meisten Rebuild-Projekte verwenden beide Outputs zusammengeführt in einem Prompt."
    },
    {
      "question": "Gibt LinkToPrompt einen Landing-Page-Prompt und einen Screenshot aus?",
      "answer": "Ja. Der Rebuild-Modus liefert einen KI-bereiten Textprompt aus öffentlichem HTML, und ein optionaler Vollseiten-Screenshot erscheint daneben, wenn die Erfassung gelingt. Wenn der Screenshot fehlschlägt, funktioniert der Textprompt trotzdem."
    },
    {
      "question": "Kann LinkToPrompt Preistabellen extrahieren?",
      "answer": "Es extrahiert sichtbaren HTML-Text. Komplexe interaktive Preise können unvollständig sein; fügen Sie Tabellensätze manuell ein, wenn das ursprüngliche HTML spärlich ist."
    },
    {
      "question": "Wie promptet man für SEO-Metadaten?",
      "answer": "Fordern Sie Titel, Beschreibung und og-Tags in den Abnahmekriterien an. Ziehen Sie Anfangswerte aus extrahierten Meta-Tags, wenn vorhanden."
    },
    {
      "question": "Was, wenn die Referenz Animationen verwendet?",
      "answer": "Beschreiben Sie Bewegung in Worten (Fade-in beim Scrollen, Dauer) oder verschieben Sie Animationen auf eine zweite Iteration nach statischem Layout."
    },
    {
      "question": "Brauche ich eine Komponentenbibliothek?",
      "answer": "Geben Sie eine im Stack-Abschnitt an. Nicht spezifizierte Prompts verwenden oft populäre React-Kits, die möglicherweise nicht zu Ihrem Produktions-Setup passen."
    }
  ]
};

export default translation;
