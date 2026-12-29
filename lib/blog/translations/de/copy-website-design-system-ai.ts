import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website-Farben, Schriftarten & Design-Tokens mit KI kopieren (+ Screenshot)",
  "description": "Verwandle jede öffentliche URL in einen strukturierten KI-Design-System-Prompt – Übersicht, helle/dunkle Farb-Tokens, Typografie, Abstände, Ebenen, Formen, Bewegung – plus optionaler Vollseiten-Screenshot für Tailwind oder CSS-Variablen.",
  "readingTime": "12 Min.",
  "sections": [
    {
      "heading": "Kurze Antwort: Website-Farben, Schriftarten und Design-Tokens von einer URL kopieren",
      "paragraphs": [
        "Um **das Designsystem einer Website mit KI zu kopieren**, füge eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/) (oder [/#tool](/#tool)) im Modus **Design kopieren** ein. Du erhältst einen KI-bereiten Prompt mit einem **strukturierten Design-System-Block** – Übersicht (Markenpersönlichkeit, Zielgruppe, Designstil), **helle und dunkle Farb-Tokens**, Typografie-Rollen, Layout/Abstände, Ebenen, Formen, Bewegung, Stimme und Komponentenhinweise – plus einen **optionalen Vollseiten-Screenshot** zur visuellen Orientierung. Screenshots allein verbergen Token-Rollen hinter Beleuchtung und Kompression; der Text-Prompt friert editierbare Token-Kandidaten ein, bevor Tailwind- oder CSS-Variablen sie umsetzen.",
        "Wenn der Screenshot nicht verfügbar ist, funktioniert der **Text-Prompt trotzdem**. Die Extraktion liest öffentliches HTML und Stilhinweise, die ohne vollständige Browserausführung verfügbar sind; behandle die Ausgabe als **Entwurf einer Token-Datei**, nicht als autoritative Markenrichtlinien des Website-Betreibers.",
        "Benötigst du statisches Markup statt nur Tokens? Siehe [URL zu HTML- & CSS-Prompt](/blog/url-to-html-css-prompt). Für Struktur-Rebuilds kombiniere mit [Web-App-Klon: UI mit KI kopieren](/blog/clone-web-app-ui-with-ai) oder [Landing-Page-Prompts](/blog/rebuild-landing-page-prompt). Spezifikations-Checkliste: [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Was der Design-Modus von LinkToPrompt tatsächlich ausgibt",
      "paragraphs": [
        "Der Design-Modus fordert das Modell zu einem einzigen, einfügbaren Prompt auf, der vor allem eine **technische Design-System-Spezifikation** ist, basierend auf extrahierten Site-Signalen (CSS-Farben, Schriftarten, Überschriften, Layout, Text). Wenn statisches HTML nur begrenztes CSS enthält, leitet es dennoch kohärente, produktionsreife Tokens aus verfügbaren Hinweisen ab – Theme-Farbe, Markenstimmung, Typografie-Hinweise – ohne erfundene Produktversprechen, Statistiken oder Testimonials.",
        "Der strukturierte Block enthält typischerweise:"
      ],
      "bullets": [
        "Übersicht – Markenpersönlichkeit, Zielgruppe, Designstil",
        "Farben – kurze Palettenhinweise plus helle und dunkle Token-Tabellen (primär, Oberflächen, auf Oberfläche, Umriss, invertiert und verwandte Rollen)",
        "Typografie – Schriftpaarungs-Hinweise plus Rollen wie Display, Überschrift, Titel, Fließtext, Label und Mono-Größen mit Familie, Größe, Gewicht, Zeilenhöhe und Buchstabenabstand",
        "Layout & Abstände – Container/Grid-Hinweise plus Abstandsskala (Abstände, Karten-Padding, Sektion, Seitenrand)",
        "Ebenen & Tiefe – Schatten-/Ebenen-Sprache für Oberflächen, Karten und Overlays",
        "Formen – Radius-Stufen (sm bis voll)",
        "Bewegung – Mikro-Interaktions-Tokens (Dauer, Verzögerung, Easing)",
        "Stimme & Content-Strategie – Tonfall, Großschreibung, Aktions-Label-Muster",
        "Komponenten – Navigation, Hero, Buttons, Eingaben, Karten, Formulare, Footer und Ähnliches mit konkreten Stilhinweisen"
      ]
    },
    {
      "heading": "Vom Design-System-Block zur Token-Tabelle",
      "paragraphs": [
        "Öffne das Design-Modus-Markdown und ordne Werte in **semantische Namen** ein, die du besitzt: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Bevorzuge Rollennamen gegenüber reinen Hex-Werten.",
        "Nutze das Typografie-YAML als Ausgangspunkt für eine **Typ-Rampe**. Wenn eine Größe unsicher ist, vermerke „nur aus h1/h2-Hierarchie ableiten; keine vollständige modulare Skala erfinden.“",
        "Bitte das Modell, **erst Tokens, dann Komponenten zu implementieren** – verhindert Einzelmargen bei jeder Sektion. Für strukturelle Rebuilds, die Layout exakt nachbilden müssen, fahre fort mit [Web-App-UI mit KI klonen](/blog/clone-web-app-ui-with-ai) oder [Landing-Page-Prompts neu aufbauen](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "Tailwind, CSS-Variablen oder reines HTML/CSS ansteuern",
      "paragraphs": [
        "Bitte den Agenten, `tailwind.config` / `@theme` Erweiterungen **oder** eine `globals.css` `:root`-Tabelle **aus dem Design-Block** auszugeben. Erfordere, dass Utilities und Komponenten-Regeln Variablen referenzieren, nicht verstreute Hex-Literale.",
        "Baust du eine statische Seite? Richte denselben Design-Export auf [URL zu HTML- & CSS-Prompt](/blog/url-to-html-css-prompt) und verlange CSS-Custom-Properties für jede Farb- und Typografie-Rolle.",
        "Füge **Kontrast-Hinweise** ein: „Primär auf Weiß muss WCAG AA für Fließtext erfüllen; falls nicht, primär in Tokens abdunkeln.“ Modelle prüfen Kontrast selten selbst, wenn nicht explizit verlangt.",
        "Beim Start von beliebiger URL erklärt [Website in KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt) die Modus-Auswahl. Builder-Übergaben: [Website zu Lovable, Bolt oder v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Helle/dunkle Oberflächen, Zustände und Komponenten",
      "paragraphs": [
        "Der Farbabschnitt von LinkToPrompt enthält üblicherweise **sowohl helle als auch dunkle** Rollentabellen. Wenn du für v1 nur hell brauchst, sag das explizit; ansonsten bitte den Agenten, `prefers-color-scheme` oder ein klassenbasiertes dunkles Theme aus den dunklen Tokens zu verdrahten.",
        "Markenwahrnehmung lebt in **Interaktionszuständen**. Erweitere den Prompt um Hover-, Fokus-Ring-, deaktivierte Opazität- und Fehler-Stile mit semantischen Tokens (`color-danger`, `ring-danger`) statt hartkodierter Rottöne.",
        "Trenne **Muster** von **Marken-Skin**: fordere neutrale Komponentennamen (`MarketingHero`, `PricingTable`) und deine eigenen Markenfarben an, sofern du keine Rechte hast, die Referenzmarke zu klonen. Dokumentiere, was du bewusst nicht kopiert hast."
      ]
    },
    {
      "heading": "Design-Prompt mit Screenshot kombinieren",
      "paragraphs": [
        "Lade den optionalen Vollseiten-Screenshot herunter, wenn er erscheint, und füge ihn neben das Design-Markdown an. Text fixiert Token-Rollen; das Bild fixiert die visuelle Gewichtung (luftig vs. dicht, Glas vs. flach). Wenn die Aufnahme fehlschlägt, fahre nur mit dem Text-Prompt fort.",
        "Visuelle Rebuild-Kombination: [Screenshot zu Prompt für Website-Rebuilds](/blog/screenshot-to-prompt-website-rebuild). Kostenlose Aufnahme-Hinweise: [Vollseiten-Website-Screenshot](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Wartung und Drift",
      "paragraphs": [
        "Websites ändern CSS häufig. Notiere URL und Datum im Header deiner Token-Datei. Erzeuge den Design-Modus-Ausgabe neu, wenn die Referenz aktualisiert wird, und vergleiche Hex- und Schriftänderungen.",
        "Halte Prompts modular: `tokens.md`, `components.md`, `pages.md`. Füge Verifikationsschritte aus [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools) hinzu. Übergebe Tokens an [Cursor](/blog/clone-website-with-cursor) oder [GitHub Copilot](/blog/clone-website-with-github-copilot) genauso wie ein Rebuild-Briefing.",
        "Öffne [LinkToPrompt](https://www.linktoprompt.com/) oder [/#tool](/#tool), um jetzt einen Design-System-Prompt zu generieren."
      ]
    }
  ],
  "faq": [
    {
      "question": "Welche Design-System-Details generiert LinkToPrompt?",
      "answer": "Der Design-Modus erzeugt eine strukturierte Spezifikation, die üblicherweise Übersicht (Markenpersönlichkeit, Zielgruppe, Designstil), helle und dunkle Farb-Tokens, Typografie-Rollen, Layout und Abstände, Ebenen, Formen, Bewegung, Stimme/Content-Strategie und Komponenten-Stilhinweise umfasst – basierend auf extrahierten öffentlichen HTML-Signalen."
    },
    {
      "question": "Wie kopiere ich Website-Farben und Schriftarten mit KI?",
      "answer": "Füge eine öffentliche URL in LinkToPrompt im Modus Design kopieren ein, bearbeite den Design-System-Block in deine Token-Namen, füge optional den Vollseiten-Screenshot an und fordere dann Tailwind, CSS-Variablen oder reines HTML/CSS-Tooling auf, zuerst Tokens und dann Komponenten zu implementieren."
    },
    {
      "question": "Sieht der Design-Modus berechnetes CSS aus JavaScript-Themes?",
      "answer": "Nein. Er arbeitet mit dem initialen HTML und den Stilen, die ohne vollständige Browserausführung verfügbar sind. Komplexe Themes benötigen möglicherweise manuelle DevTools-Hinweise im Prompt."
    },
    {
      "question": "Gibt LinkToPrompt sowohl einen Design-Prompt als auch einen Screenshot aus?",
      "answer": "Ja. Der Design-Modus erzeugt einen KI-bereiten Text-Prompt aus öffentlichem HTML, und ein optionaler Vollseiten-Screenshot erscheint daneben, wenn die Aufnahme gelingt. Scheitert der Screenshot, funktioniert der Text-Prompt trotzdem."
    },
    {
      "question": "Kann ich den Design-Prompt für reines HTML und CSS verwenden?",
      "answer": "Ja. Ordne den Design-Block CSS-Custom-Properties und semantischem HTML zu. Siehe die Anleitung URL zu HTML- & CSS-Prompt für einen statischen Stack-Header, der mit demselben Export kombiniert wird."
    },
    {
      "question": "Werden extrahierte Farben exakt der Produktion entsprechen?",
      "answer": "Nicht immer. Anti-Aliasing, Bildüberlagerungen und fehlende Stylesheets verursachen Abweichungen. Nutze die Extraktion als Ausgangspunkt und überprüfe auf deinen Zielhintergründen."
    },
    {
      "question": "Sollte ich Design- und Rebuild-Modi kombinieren?",
      "answer": "Für die vollständige Seitenreproduktion ja. Design kümmert sich um Look und Tokens; Rebuild um Abschnittsstruktur und CTAs."
    },
    {
      "question": "Speichert LinkToPrompt meine Design-Prompts?",
      "answer": "Es ist so konzipiert, dass URLs oder generierte Ergebnisse nicht serverseitig gespeichert werden. Speichere Tokens in deinem Repository oder Design-Tool."
    }
  ]
};

export default translation;
