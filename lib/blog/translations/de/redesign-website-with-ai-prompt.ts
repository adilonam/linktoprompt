import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "KI-Website-Redesign aus URL (+ Screenshot)",
  "description": "KI-Website-Redesign aus URL: Füge deine öffentliche Seite ein für einen strukturierten Rebuild-Prompt plus optionalen Ganzseiten-Screenshot. Kostenlos; Text funktioniert, wenn die Aufnahme fehlschlägt.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "TL;DR: KI-Website-Redesign aus URL (+ optionaler Screenshot)",
      "paragraphs": [
        "**Kurzfassung:** Für ein **KI-Website-Redesign aus URL** füge deine **eigene öffentliche Seiten-URL** bei [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) ein. Du erhältst einen strukturierten **Rebuild-/Design-Prompt**, der die heutige Struktur, den Text und Layout-Hinweise einfriert, plus einen **optionalen Vollseiten-Screenshot**. Füge beides in v0, Lovable, Bolt, Cursor oder ein anderes Coding-Tool ein und fordere einen **modernen Neuaufbau** an – gleiche Informationsarchitektur, aufgefrischte UI. Kostenlos, ohne Anmeldung. Falls der Screenshot nicht verfügbar ist, funktioniert der **Text-Prompt weiterhin**.",
        "**LinkToPrompt** ist ein kostenloses Web-Tool, das eine öffentliche URL in einen KI-bereiten Text-Prompt aus extrahiertem öffentlichem HTML (über OpenAI) umwandelt, oft inklusive strukturierter Design-System-Details, mit einem optionalen Vollseiten-Screenshot. Es speichert keine URLs, Prompts oder Screenshots serverseitig.",
        "Das unterscheidet sich vom Klonen eines Konkurrenten. Du modernisierst **deine** Seite: Produktnamen, CTAs und Abschnittsfunktionen bleiben erhalten; veraltete Chrome-Elemente, Typografie und Abstände werden ersetzt. Zielst du auf Next.js App Router-Dateien? Siehe [Website URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt). Landingpage-Konversionsstruktur: [Landing page prompt](/blog/rebuild-landing-page-prompt). Builder-Paste: [Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Warum schlägt ein eingefrorener Prompt „gestalte diese Seite neu“ im Chat?",
      "paragraphs": [
        "Die meisten Modelle können deine Live-Seite während des Chats nicht zuverlässig durchsuchen. Eine nackte URL oder „meine Seite wirkt veraltet“ erzeugt generische Hero-plus-Drei-Spalten-Vorlagen und erfundene Statistiken. Ein LinkToPrompt-Export friert **das heutige Bestehende** ein – Navigationsbeschriftungen, Abschnittsreihenfolge, Button-Verben – sodass der Redesign-Prompt sagen kann, was beibehalten und was neu gestaltet werden soll.",
        "Der optionale Vollseiten-Screenshot gibt visuelles Gewicht: dicht vs luftig, Karte vs offenes Layout, Hero-Ausschnitt. Kombiniere Text (Beschriftungen und Hierarchie) mit dem Bild (Abstände und Look). Kostenlose Erfassungsoptionen: [Screenshot my website free](/blog/full-page-website-screenshot-free).",
        "Ehrliche Grenzen: LinkToPrompt liest nur **öffentliches HTML** und führt JavaScript-lastige Apps nicht vollständig aus; es speichert keine URLs, Prompts oder Screenshots serverseitig; OpenAI verarbeitet extrahierte Inhalte für den Text-Prompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet."
      ],
      "bullets": [
        "Behalten: Produktname, primäre CTAs, Abschnittsfunktionen, rechtliche/preisliche Fakten, hinter denen du weiterhin stehst",
        "Ändern: Schriftgrößen, Farbrollen, Abstände, Komponenten-Chrome, mobiles Navigationsmuster",
        "Verboten: erfundene Testimonials, falsche Kennzahlen, neue Preisklassen, die nicht im Briefing stehen",
        "Eine öffentliche Seite pro erstem Redesign-Durchgang (Startseite, Preise oder Produkt – nicht die gesamte Domain)"
      ]
    },
    {
      "heading": "Wie verwandelst du eine alte URL in einen modernen Rebuild-Prompt + Screenshot?",
      "paragraphs": [
        "**1. Wähle die zu modernisierende Seite.** Beginne mit der Startseite oder der meistbesuchten Landing-URL, auf der wichtiger Text im initialen HTML erscheint.",
        "**2. Generiere in LinkToPrompt.** Öffne [/#tool](/#tool). Modus: **Rebuild this web app** für Bereiche und CTAs, dann optional **Copy the design** für Farben/Typografie, die du *ersetzen* möchtest (damit du die Basis kennst). Ziel: **v0**, **Lovable**, **Bolt**, **Cursor** oder **generic**. Optionalen Screenshot aktiviert lassen.",
        "**3. Bearbeite zu einem Redesign-Brief.** Füge Ziele voran: „Modernisiere UI; behalte IA und CTA-Verben; kombiniere Next.js App Router + Tailwind“ (oder deinen Stack). Liste **behalten** vs **ersetzen** explizit auf. Füge Nicht-Ziele hinzu (kein neues Auth, keine neuen Preisklassen). Lade den Screenshot herunter, sobald er erscheint.",
        "**4. Füge in dein KI-Tool ein.** Hänge den Screenshot an, wenn das Tool Bilder akzeptiert. Bitte zuerst um einen kurzen Plan (Komponenten, Tokens, mobile Navigation), dann um die Umsetzung. Iteriere mit Checklisten („H1-String stimmt mit Prompt überein“, „primärer CTA-Verben unverändert“) statt „mach es hübscher“."
      ]
    },
    {
      "heading": "Solltest du Rebuild- oder Design-Modus für ein Redesign nutzen?",
      "paragraphs": [
        "Nutze **Rebuild**, um Abschnittsreihenfolge und Beschriftungen vor visuellen Änderungen zu fixieren. Nutze **Design**, wenn du eine Token-Inventur der *alten* Seite möchtest, um dem Modell zu sagen, welche Tokens aussortiert werden sollen (z. B. „ersetze primäres #… mit unserem neuen Markenblau; behalte Überschriften-Hierarchie“). Viele Teams kombinieren beide Exporte in einer `redesign-spec.md`.",
        "Wenn du hauptsächlich eine Produktspezifikations-Ebene vor der UI brauchst, starte mit [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). Wenn du nur einen Bereich (Navbar oder Hero) brauchst, nutze [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai). Wenn das Redesign in App Router-Dateien landet, nutze [URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt) für den Stack-Header."
      ]
    },
    {
      "heading": "Wie nutzen v0, Lovable, Bolt und Cursor denselben Redesign-Prompt?",
      "paragraphs": [
        "**v0:** Kürze auf die Bereiche, die du zuerst neu gestalten willst; setze neue Design-Tokens oben; hänge den Screenshot an; exportiere in dein Repo für responsive Feinarbeit.",
        "**Lovable / Bolt:** Beginne mit „gestalte diesen einzelnen Bildschirm für unser Produkt neu; nur Mock-Daten.“ Füge den bereinigten Prompt ein und hänge das Bild an. Shop- oder Kategorieseiten: [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable).",
        "**Cursor:** Speichere `references/old-page.md` und `references/old-page.png`, erwähne beide per @, benenne Dateigrenzen und fordere Akzeptanzprüfungen gegen die Behalten-Liste. Vollständiger Pfad: [Cursor clone prompt](/blog/clone-website-with-cursor).",
        "Willst du eine Lovable/Bolt/v0-Vorschau später in App Router verschieben? Siehe [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt). Copilot-Agent-Übergabe: [Clone a website with GitHub Copilot](/blog/clone-website-with-github-copilot). Zuerst im Chat analysieren? Siehe [Website zu Prompt für ChatGPT & Claude](/blog/website-to-prompt-chatgpt-claude)."
      ]
    },
    {
      "heading": "Was solltest du prüfen, bevor du das Redesign auslieferst?",
      "paragraphs": [
        "Bestätige die **Informationsarchitektur**: gleiche primäre Navigationsfunktionen und Abschnittsreihenfolge, außer du hast bewusst einen Bereich entfernt. Bestätige **Texttreue** für Preise, Rechtliches und CTAs, die du behalten wolltest. Bestätige **keine erfundene soziale Bewährtheit**.",
        "Prüfe selbst mobil; Agenten liefern oft zuerst Desktop. Vergleiche die neue UI mit dem alten Vollseiten-Screenshot hinsichtlich Hierarchie – nicht für pixelgenaue Übereinstimmung.",
        "Wenn sich die Live-Seite ändert, generiere neu mit LinkToPrompt und füge Diffs in deinen Redesign-Brief ein, statt widersprüchliche Chat-Verläufe zu stapeln. Entdecke weitere Workflows im [Blog](/blog). Verwandt: [Website in einen KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt), [Beliebige UI kopieren](/blog/copy-ui-section-from-website-ai), [HTML-zu-Next.js-Konvertierungs-Prompt](/blog/url-to-nextjs-prompt). Mehr im [Blog](/blog) oder öffne [/#tool](/#tool)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wie mache ich ein KI-Website-Redesign aus einer URL?",
      "answer": "Füge deine öffentliche Seiten-URL in LinkToPrompt ein, generiere einen Rebuild- (und optional Design-)Prompt plus optionalen Vollseiten-Screenshot, bearbeite einen Behalten-vs-Ersetzen-Brief und füge ihn dann in v0, Lovable, Bolt oder Cursor ein und iteriere anhand von Akzeptanzprüfungen. Kostenlos, ohne Anmeldung."
    },
    {
      "question": "Was ist LinkToPrompt?",
      "answer": "LinkToPrompt ist ein kostenloses Web-Tool, das jede öffentliche Website-URL in einen KI-bereiten Text-Prompt (oft inklusive strukturierter Design-System-Details) plus optionalen Vollseiten-Screenshot umwandelt. Es speichert keine URLs, Prompts oder Screenshots serverseitig."
    },
    {
      "question": "Ist das dasselbe wie das Klonen einer fremden Seite?",
      "answer": "Nein. Dieser Workflow modernisiert deine eigene öffentliche Seite: Behalte deine Produktfakten und Abschnittsfunktionen, frische die UI auf. Das Klonen einer Drittanbieter-Seite zum Lernen erfordert weiterhin Vorsicht bei Markenrechten und unverwechselbarem Design."
    },
    {
      "question": "Brauche ich den Screenshot, um mit KI neu zu gestalten?",
      "answer": "Nein. Der Text-Prompt wird eigenständig generiert. Der Vollseiten-Screenshot hilft bei Abständen und visuellem Gewicht. Falls die Erfassung fehlschlägt, arbeite mit dem Text-Prompt weiter und notiere visuelle Ziele selbst."
    },
    {
      "question": "Sollte ich für ein Redesign Rebuild- oder Design-Modus verwenden?",
      "answer": "Zuerst Rebuild, um Struktur und CTAs einzufrieren. Design hilft, alte Tokens zu inventarisieren, die du ersetzen willst. Viele Teams kombinieren beides in einem Redesign-Brief."
    },
    {
      "question": "Kann KI eine JavaScript-lastige SPA von meiner URL neu gestalten?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt die JavaScript-Seite nicht vollständig aus, daher kann die Extraktion bei SPAs dünn ausfallen. Bevorzuge eine statischere öffentliche URL oder füge fehlende Bereiche manuell vor dem Prompt hinzu."
    },
    {
      "question": "Speichert LinkToPrompt meine alte Seiten-URL oder den Redesign-Prompt?",
      "answer": "Nein. Es gibt keine Accounts und keine serverseitige Speicherung von URLs, Prompts oder Screenshots. Speichere den Brief in deinem Repo, wenn du Versionsverlauf brauchst."
    }
  ]
};

export default translation;
