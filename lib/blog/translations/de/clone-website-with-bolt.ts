import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website mit Bolt.new klonen (+ Screenshot)",
  "description": "Website mit Bolt.new klonen: öffentliche URL in LinkToPrompt einfügen für Bolt-tauglichen Markdown-Prompt + optionalen Vollseiten-Screenshot, dann in bolt.new neu aufbauen.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "Kurzantwort: URL → Bolt.new-Prompt (+ Screenshot)",
      "paragraphs": [
        "Um **eine Website mit Bolt.new zu klonen**, fügen Sie eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/) (oder [das Startseiten-Tool](/#tool)) ein, wählen Sie den Modus **Diese Web-App neu aufbauen** oder **Design kopieren**, setzen Sie das Ziel-Tool auf **Bolt** und kopieren Sie den KI-bereiten Markdown-Prompt. Fügen Sie das Briefing in Bolt.new ein und hängen Sie optional den Vollseiten-Screenshot von LinkToPrompt im **selben** Chat-Turn für Layout-Treue an. Iterieren Sie Abschnitt für Abschnitt (Header/Navigation, Hero, Features, Preise oder Shop-Raster, Footer) und verfeinern Sie mit Checklisten-Antworten—nicht mit vagen „mach es ähnlicher“-Bitten.",
        "Eine bloße „klon diese Seite in Bolt“-Nachricht lässt das Modell Labels und Hierarchie raten. Ein eingefrorenes **Website to prompt** / **bolt.new website clone prompt**-Briefing fixiert, was das öffentliche HTML tatsächlich zeigt. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet; schlägt die Aufnahme fehl, **funktioniert der Textprompt weiterhin**.",
        "Diese Anleitung ist **Bolt.new-spezifisch**. Für einen Builder-Vergleich nebeneinander (Bolt, Lovable und v0) siehe [Beliebige Website in einen Lovable-, Bolt- oder v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt). Für Shop-/Storefront-Shells siehe [Online-Shop mit Bolt oder Lovable neu aufbauen](/blog/rebuild-online-store-bolt-lovable). Geschwister-Guides: [Website mit Lovable klonen](/blog/clone-website-with-lovable) und [Website mit v0 klonen](/blog/clone-website-with-v0). Extraktionsgrundlagen: [Website in einen KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt). Mehr im [Blog](/blog). Bolt-Geschwister: [Bolt.new zu Next.js](/blog/bolt-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Warum ein dedizierter Bolt.new-Workflow einem vagen „klon diese URL“ überlegen ist",
      "paragraphs": [
        "Bolt.new ist stark darin, vollständige App- und Landing-Shells aus einem produktförmigen Briefing zu gerüsten. Es crawlt keinen Live-Wettbewerber zuverlässig mitten im Chat. Eine LinkToPrompt-Export—Struktur, CTA-Strings und optionales Vollseitenbild—verwandelt „mach etwas in der Art“ in ein verankertes Rebuild-Briefing.",
        "LinkToPrompt holt **öffentliches HTML**, baut den Textprompt mit OpenAI und kann einen Vollseiten-Screenshot über seine Screenshot-API anzeigen. Es führt keine JavaScript-lastigen SPAs vollständig aus; es speichert keine URLs, Prompts oder Screenshots serverseitig. Bevorzugen Sie Marketing-, Docs-, Landing- oder öffentliche Shop-URLs, bei denen Überschriften und CTAs im initialen HTML stehen.",
        "Beachten Sie Urheberrecht und Marken: Bauen Sie Layout und Informationsarchitektur für Ihr eigenes Produkt oder zum Lernen nach. Ersetzen Sie Logos, markante Markenassets und wortwörtliche Marketingaussagen, sofern Sie keine Erlaubnis haben."
      ],
      "bullets": [
        "Eine öffentliche URL / ein Bildschirm pro erstem Bolt-Durchlauf",
        "Ziel-Tool auf **Bolt**, damit das Framing zum Builder passt",
        "Optionaler Vollseiten-Screenshot im selben Chat-Turn, wenn verfügbar",
        "Eigenes Branding vor jedem öffentlichen Deploy"
      ]
    },
    {
      "heading": "Schritt für Schritt: URL einfügen → Bolt-Prompt → Rebuild",
      "paragraphs": [
        "**1. Öffentliche URL in LinkToPrompt einfügen.** Öffnen Sie [/#tool](/#tool). Wählen Sie eine Seite, bei der kritischer Copy im initialen HTML steht—kein Login-only-Dashboard.",
        "**2. Modus und Ziel-Tool `Bolt` wählen.** **Diese Web-App neu aufbauen** für Abschnittsreihenfolge, Regionen und CTAs. **Design kopieren**, wenn Sie vor allem Farben, Typ-Rollen und Abstände brauchen. Ziel-Tool auf **Bolt** setzen. Ausgabesprache bei Bedarf wählen.",
        "**3. Markdown (und Screenshot) kopieren.** Produktnamen bearbeiten, laute Footer-/Rechtzeilen kürzen, Stack-Notizen hinzufügen („React + Tailwind“, „nur Mock-Daten“, „kein Auth“). Vollseiten-Screenshot herunterladen, wenn er erscheint. Schlägt die Aufnahme fehl, nur mit Text weitermachen.",
        "**4. In Bolt.new einfügen.** Bereinigtes Markdown als erste Nachricht in Bolt’s Builder-Chat. Optional den LinkToPrompt-Screenshot im **selben** Turn anhängen. Bitten Sie Bolt, die zu bauenden Abschnitte zu listen, bevor Code geschrieben wird, und bestätigen Sie.",
        "**5. Abschnitt für Abschnitt iterieren.** Header/Nav nachbauen, dann Hero, Features, Preise oder Shop-/Produktraster, dann Footer. Nur mit Abweichungen antworten—„Primärer CTA-Label stimmt mit dem Prompt überein“, „Feature-Raster sind drei Karten, nicht vier“—statt das ganze Briefing neu zu schreiben.",
        "**6. Dauerhafte Constraints in Follow-ups halten.** Stack-Defaults, Nicht-Ziele und „keine Testimonials oder Metriken erfinden“ neu betonen, wenn der Thread driftet. Für einen zweiten Bildschirm desselben Produkts ein frisches LinkToPrompt-Briefing für diese URL erzeugen, statt Bolt zu bitten, sich an einen Wettbewerber-Link zu „erinnern“."
      ],
      "bullets": [
        "Bearbeitetes Markdown schlägt ein einmaliges Chat-Einfügen, das nicht wiederverwendbar ist",
        "Screenshot optional; Text ist das Kernergebnis",
        "Eine Band pro Iteration, wenn der erste Vollbild-Durchlauf driftet",
        "Akzeptanzprüfungen an Strings im Prompt geknüpft"
      ]
    },
    {
      "heading": "Praktische Prompt-Checkliste für Bolt.new",
      "paragraphs": [
        "Beginnen Sie mit einem Einzeiler-Ziel, dann dem LinkToPrompt-Rebuild- (und optional Design-)Block. Beispiel: „Baue diesen einzelnen Marketing-Bildschirm als Demo mit Mock-Daten nach. React + Tailwind. Kein Auth. Erfinde keine Testimonials, Metriken oder Auszeichnungen.“",
        "Formen Sie das Einfügen wie ein **Produktbriefing**, das Bolt gut folgt: Bildschirmname, User-Job, Felder und Hauptaktionen. Stack und Nicht-Ziele voranstellen, dann den bereinigten LinkToPrompt-Body. Design-Tokens nach oben, wenn Sie auch Design kopieren ausgeführt haben.",
        "Wenn Bolt zu generischen Karten-Rastern tendiert, nur den fehlpassenden Abschnitt einfügen und Akzeptanzkriterien zitieren—„Nav hat fünf Items aus dem Rebuild-Abschnitt“, „H1 stimmt mit dem Prompt-String überein“. Struktur zuerst; Abstand und Farbe zweitens gegen den Screenshot.",
        "Für Shop- oder Collection-Seiten bevorzugen Sie die Storefront-Checkliste in [Online-Shop mit Bolt oder Lovable neu aufbauen](/blog/rebuild-online-store-bolt-lovable). Für Stop-Bedingungen und Nicht-Ziele siehe [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Builder nebeneinander vergleichen? [Website zu Lovable-, Bolt- & v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Ziel + Stack + Nicht-Ziele über dem LinkToPrompt-Export",
        "Exakte CTA-Strings aus dem Prompt—kein erfundener Marketing-Text",
        "Screenshot für Abstand/Gewicht; Markdown für Labels und Reihenfolge",
        "Checklisten-Antworten schlagen „mach es premium“"
      ]
    },
    {
      "heading": "Ehrliche Grenzen",
      "paragraphs": [
        "LinkToPrompt liest **nur öffentliches HTML**. Auth-geschützte Seiten, Paywalls und localhost-URLs sind außerhalb des Scopes. JavaScript-lastige SPAs extrahieren möglicherweise dünn, weil Seiten-JS nicht voll ausgeführt wird—bevorzugen Sie eine statische Marketing-, Docs- oder öffentliche Shop-URL oder ergänzen Sie fehlende Regionen manuell vor dem Einfügen in Bolt.",
        "Der optionale Screenshot verankert Abstand und visuelles Gewicht; er ist nie für die Prompt-Erzeugung nötig, und LinkToPrompt sendet Screenshots nicht an OpenAI. Ersetzen Sie immer Drittanbieter-Logos und markante Branding vor dem Shippen.",
        "Builder für vollständige App-/Shop-Shells vergleichen? [Website zu Lovable-, Bolt- & v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt). Lieber Base44? Siehe [Website mit Base44 klonen](/blog/clone-website-with-base44). Lieber Lovable oder v0? Siehe [Website mit Lovable klonen](/blog/clone-website-with-lovable) oder [Website mit v0 klonen](/blog/clone-website-with-v0). Von vorn mit [dem Startseiten-Tool](/#tool) oder im [Blog](/blog) stöbern."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wie klone ich eine Website mit Bolt.new über eine URL?",
      "answer": "Öffentliche URL in LinkToPrompt einfügen, Rebuild oder Design kopieren wählen, Ziel-Tool auf Bolt setzen, Markdown-Prompt (und optionalen Vollseiten-Screenshot) kopieren, in Bolt.new einfügen, dann Abschnitt für Abschnitt mit Checklisten-Antworten iterieren."
    },
    {
      "question": "Was ist ein bolt.new website clone prompt?",
      "answer": "Ein KI-bereites Markdown-Briefing—Struktur, Labels und Layout-Hinweise aus öffentlichem HTML—optional mit Vollseiten-Screenshot. Sie fügen dieses eingefrorene Briefing in Bolt.new ein, statt zu hoffen, das Modell kann die Live-Seite mitten im Chat browsen."
    },
    {
      "question": "Soll ich Rebuild oder Design kopieren für Bolt verwenden?",
      "answer": "Rebuild für Abschnittsreihenfolge, Regionen und CTAs. Design kopieren für Farben, Typografie und Abstände. Viele Workflows führen beides aus und fusionieren die Abschnitte vor dem Einfügen in Bolt.new."
    },
    {
      "question": "Muss ich den Vollseiten-Screenshot in Bolt.new anhängen?",
      "answer": "Nein. Der Textprompt wird allein aus öffentlichem HTML erzeugt. Den Screenshot im selben Bolt-Chat-Turn anzuhängen hilft der Layout-Treue, wenn die Aufnahme gelingt. Ist das Bild nicht verfügbar, mit dem Textprompt weitermachen."
    },
    {
      "question": "Kann ich das für einen Bolt.new / Lovable AI shop builder prompt nutzen?",
      "answer": "Ja für eine einzelne öffentliche Shop-, Collection- oder Produktseite. Ziel-Tool auf Bolt, Rebuild-Modus, nur Mock-Produkte, kein Live-Checkout. Für eine shop-fokussierte Checkliste siehe den im Artikel verlinkten Online-Store-Guide."
    },
    {
      "question": "Funktioniert das bei einer JS-lastigen SPA oder Auth-Seite?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht voll aus, daher können SPAs dünn extrahieren. Auth-geschützte Seiten sind außerhalb des Scopes. Bevorzugen Sie eine öffentliche Marketing-, Docs- oder Shop-URL oder ergänzen Sie fehlende Regionen manuell."
    },
    {
      "question": "Ist das dasselbe wie der Bolt / Lovable / v0-Vergleichsguide?",
      "answer": "Nein. Jener Guide vergleicht Bolt, Lovable und v0 für App- und Shop-Bau. Dieser Artikel ist ein dedizierter Bolt.new-Workflow: LinkToPrompt → Bolt-Prompt (+ Screenshot) → Abschnittsiteration."
    }
  ]
};

export default translation;
