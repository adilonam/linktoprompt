import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Nur Screenshot vs. URL-zu-Prompt für KI-Neuaufbauten",
  description:
    "Nur Screenshot vs. URL-zu-Prompt für KI-Site-Neuaufbauten: was jeweils erfasst wird, wann du sie kombinierst und wie LinkToPrompt öffentliches HTML in ein Text-Briefing einfriert.",
  readingTime: "10 Min.",
  sections: [
    {
      heading:
        "TL;DR: Neuaufbauten nur mit Screenshot raten Labels; URL-zu-Prompt friert den Text ein",
      paragraphs: [
        "**TL;DR —** Eine **nur mit Screenshot** gestellte „Screenshot zu Code“-Anfrage lässt das Modell Pixel per OCR lesen und Struktur erfinden. Ein **URL-zu-Prompt**-Export von [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) friert öffentliches HTML in ein KI-fertiges Text-Briefing ein—Überschriften, CTAs, Abschnittsreihenfolge—plus einen **optionalen Vollseiten-Screenshot**. Kostenlos, kein Login. Schlägt die Aufnahme fehl, funktioniert der **Text-Prompt weiterhin**. Kombiniere beides, wenn möglich; behandle keines als Lizenz, Marken-Assets anderer zu kopieren.",
        "Dieser Leitfaden vergleicht die beiden Ansätze ehrlich—ohne Rankings, Benchmarks oder erfundene Erfolgsraten. Für den Kombinations-Workflow siehe [Screenshot zu Prompt](/blog/screenshot-to-prompt-website-rebuild). Zu Extraktions-Grundlagen siehe [Verwandle eine Website in einen KI-Prompt](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Was soll ein Neuaufbau nur mit Screenshot vom Modell?",
      paragraphs: [
        "Beim reinen Screenshot-Pfad hängst du ein Bild an (Vollseiten-Capture, zugeschnittenes Band oder Handy-Screenshot) und bittest Cursor, v0, Lovable, Bolt, ChatGPT oder Claude, die UI neu zu bauen. Vision-Modelle können Layoutdichte, Farbgewicht und ungefähre Hierarchie ableiten.",
        "Sie **raten** dennoch exakte Button-Labels, Nav-Reihenfolge, Formularfeldnamen und Preisstrings, wenn OCR unscharf ist oder Text klein ist. Modelle erfinden oft Kartenanzahlen, Badges und Testimonials, die nie auf der Seite standen. Das ist der Hauptfehlermodus von Screenshot-zu-Code ohne Text-Quelle der Wahrheit.",
      ],
      bullets: [
        "Stark bei visuellem Gewicht, Spacing-Gefühl und Gesamtkomposition",
        "Schwach bei exakten Strings, Landmark-Reihenfolge und wiederholten Listeneinträgen",
        "Leicht, dekoratives Chrome zu übernehmen, das das Produkt nicht braucht",
        "Keine eingebauten Stack-Vorgaben, außer du schreibst sie selbst",
      ],
    },
    {
      heading: "Was erfasst stattdessen ein URL-zu-Prompt-Export?",
      paragraphs: [
        "LinkToPrompt lädt **öffentliches HTML** (mit SSRF-Prüfungen), extrahiert nützliche Seitensignale und nutzt OpenAI, um einen ausgereiften Text-Prompt für deinen Modus (Neuaufbau, Design, Kontext oder Benutzerdefiniert) und dein Ziel-Tool zu formen. Der Export belegt, was das Dokument wirklich offenlegt—keine Live-Browser-Sitzung.",
        "Optional kann derselbe Lauf einen **Vollseiten-Screenshot** neben dem Prompt zum Download anzeigen. LinkToPrompt sendet **dieses Bild nicht** an OpenAI; nur extrahierter Inhalt speist den Text-Prompt. Screenshots sind optional; die Textgenerierung wartet nicht auf Erfolg der Aufnahme.",
        "Ehrliche Grenzen: JS-lastige Apps extrahieren sich ggf. dünn; Login-only- und localhost-URLs sind ausgeschlossen; URLs, Prompts und Screenshots werden serverseitig nicht gespeichert. Produktablauf: [So funktioniert's](/how-it-works).",
      ],
      bullets: [
        "Stark bei Labels, Überschriften-Hierarchie, CTAs und Abschnittsreihenfolge aus öffentlichem HTML",
        "Allein schwächer bei feinem Spacing, Kontrast und visueller Dichte",
        "Bearbeitbares Markdown, das du vor dem Einfügen in einen Agenten kürzen kannst",
        "Optionaler Screenshot als visueller Begleiter—keine Pflichtabhängigkeit",
      ],
    },
    {
      heading: "Nur Screenshot vs. URL-zu-Prompt: Fakten im Vergleich",
      paragraphs: [
        "Nutze die Tabelle als Architektur-Checkliste—nicht als Punktekarte. Wähle nach dem, was deine Referenzseite im öffentlichen HTML offenlegt und ob dein KI-Tool Bilder im selben Turn akzeptiert.",
      ],
      table: {
        headers: [
          "Frage",
          "Nur Screenshot",
          "URL-zu-Prompt (LinkToPrompt-Text)",
          "Beides zusammen",
        ],
        rows: [
          [
            "Quelle der Wahrheit für Copy",
            "OCR / Modell-Raten",
            "Extrahierte öffentliche HTML-Strings",
            "Text gewinnt bei Strings; Bild beim Look",
          ],
          [
            "Quelle der Wahrheit für Layout-Gefühl",
            "Pixel",
            "Layout-Hinweise im Markdown (oft unvollständig)",
            "Bild für Dichte; Text für Regionen",
          ],
          [
            "Funktioniert, wenn Bildaufnahme fehlschlägt",
            "Nein—Bild ist die Eingabe",
            "Ja—Text-Prompt funktioniert weiter",
            "Auf nur Text zurückfallen",
          ],
          [
            "Beste erste Anfrage",
            "„Entsprich diesem Bild; nur Mock-Daten“",
            "„Folge diesem Markdown; nur Mock-Daten“",
            "„Strings aus Markdown; Spacing aus Bild“",
          ],
          [
            "Typisches Risiko",
            "Erfundene Labels und falsche Statistiken",
            "Fehlende JS-gerenderte Regionen",
            "Beide Artefakte gleichzeitig überziehen",
          ],
        ],
      },
    },
    {
      heading: "Wann solltest du zuerst URL-zu-Prompt bevorzugen?",
      paragraphs: [
        "Bevorzuge URL-zu-Prompt, wenn **Marketing-Copy und Struktur im initialen HTML** stehen—Docs, Landingpages, einfache Marketing-Sites. Du willst eingefrorene Nav-Labels, H1/H2-Reihenfolge und CTA-Verben vor visuellem Feinschliff.",
        "Bevorzuge es auch, wenn dein Coding-Agent **text-first** ist (viele IDE-Agenten arbeiten am besten mit einer Repo-Markdown-Datei, die du @-erwähnen kannst). Speichere den bereinigten Export als `reference/page.md`, ergänze Stack und Nicht-Ziele, iteriere dann mit Label-Checklisten statt „näher dran“.",
        "Stack-spezifische Übergaben: [URL zu Next.js App Router](/blog/url-to-nextjs-prompt), [URL zu React & Tailwind](/blog/url-to-tailwind-react-prompt), [URL zu HTML & CSS](/blog/url-to-html-css-prompt), [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Wann reicht ein Screenshot—oder ist er besser als Lead-Artefakt?",
      paragraphs: [
        "Führe mit einem Screenshot, wenn öffentliches HTML dünn ist, die **gerenderte Marketingseite aber noch ein klares Layout** zeigt, das du in einem Vollseiten-Capture siehst. Notiere fehlende Strings selbst, bevor du promptest—erfinde keine Konkurrenzpreise oder Testimonials.",
        "Screenshots helfen auch nach einem soliden Text-Briefing, wenn Spacing, Kartendichte oder Hero-Crop noch falsch wirken. Das ist Kombination, nicht nur Screenshot: Markdown bleibt String-Quelle der Wahrheit. Kostenlose Capture-Optionen: [Kostenloser Vollseiten-Website-Screenshot](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Wie führst du den ehrlichen Hybrid-Workflow aus?",
      paragraphs: [
        "1. Füge eine öffentliche http(s)-URL in [LinkToPrompt](https://www.linktoprompt.com/en) ein. Wähle **Diese Web-App neu aufbauen** (oder **Design kopieren** für Tokens). Lasse den optionalen Screenshot an, wenn du ein Bild anhängen willst.",
        "2. Bearbeite das Markdown: Produktnamen korrigieren, lautes Chrome löschen, Stack ergänzen („Next.js App Router, TypeScript, Tailwind“) und Nicht-Ziele („keine Auth, nur Mock-Daten, keine erfundenen Stats“).",
        "3. Lade den Screenshot herunter, sobald er erscheint. Im selben Agent-Turn Text einfügen und Bild anhängen. Sag explizit: Text für Strings und Abschnittsreihenfolge; Bild für Spacing und visuelles Gewicht.",
        "4. Akzeptiere einen Screen oder ein UI-Band pro erstem Durchlauf. Abschnittsbezogene Anfragen: [Beliebige UI-Section kopieren](/blog/copy-ui-section-from-website-ai). Spezifikationsdisziplin: [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Verwandte Leitfäden",
      paragraphs: [
        "Start bei [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool). Kombinations-Deep-Dive: [Screenshot zu Prompt](/blog/screenshot-to-prompt-website-rebuild). Extraktion: [Verwandle eine Website in einen KI-Prompt](/blog/turn-website-into-ai-prompt). Markenüberblick: [Was ist LinkToPrompt?](/blog/what-is-linktoprompt). Mehr im [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Ist Screenshot-zu-Code besser als URL-zu-Prompt?",
      answer:
        "Keines ist allgemein besser. Nur Screenshot ist stärker beim visuellen Gefühl und schwächer bei exakten Labels. URL-zu-Prompt friert öffentliche HTML-Strings und Struktur ein. Viele Neuaufbaute funktionieren am besten, wenn du beides kombinierst und dem Text beim Copy den Vorrang gibst.",
    },
    {
      question: "Braucht LinkToPrompt einen Screenshot für den Text-Prompt?",
      answer:
        "Nein. Der KI-fertige Text-Prompt wird unabhängig aus öffentlichem HTML erzeugt. Ein Vollseiten-Screenshot ist optional. Schlägt die Aufnahme fehl, funktioniert der Text-Prompt weiterhin.",
    },
    {
      question: "Sendet LinkToPrompt Screenshots an OpenAI?",
      answer:
        "Nein. OpenAI verarbeitet extrahierten Seiteninhalt, um den Text-Prompt zu erzeugen. Screenshots werden über einen separaten Server-Proxy für Anzeige und Download erfasst und von LinkToPrompt nicht an OpenAI gesendet.",
    },
    {
      question: "Wann sollte ich nur Screenshot nutzen?",
      answer:
        "Wenn du nur ein Bild hast oder öffentliches HTML zu dünn ist, um nützliche Struktur zu extrahieren, die gerenderte Seite aber visuell noch klar ist. Liste kritische Labels manuell auf, bevor du promptest, damit das Modell sie nicht erfindet.",
    },
    {
      question: "Was ist URL-zu-Prompt mit LinkToPrompt?",
      answer:
        "Du fügst eine öffentliche URL ein; LinkToPrompt lädt öffentliches HTML und erzeugt einen KI-fertigen Text-Prompt (oft mit Design-System-Signalen, wenn vorhanden), plus einen optionalen Vollseiten-Screenshot. Kostenlos, kein Login, und es speichert URLs, Prompts oder Screenshots nicht serverseitig.",
    },
    {
      question: "Kann ich ein ganzes Produkt aus einem Screenshot oder einem Prompt neu bauen?",
      answer:
        "Behandle den ersten Durchlauf als einen Screen oder ein UI-Band. Ganz Produkte brauchen mehrere Referenzen, eigene Marken-Assets und explizite Nicht-Ziele. LinkToPrompt gewährt keine Rechte, Marken oder markantes Branding eines anderen Unternehmens zu kopieren.",
    },
  ],
};

export default translation;