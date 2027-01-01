import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Website mit Lovable klonen (URL → Lovable-Prompt + Screenshot)",
  description:
    "Website mit Lovable klonen: Öffentliche URL in LinkToPrompt einfügen, Lovable-fertigen Markdown-Prompt plus optionalen Full-Page-Screenshot erzeugen, dann Abschnitt für Abschnitt auf lovable.dev nachbauen.",
  readingTime: "11 Min.",
  sections: [
    {
      heading: "Kurzantwort: URL → Lovable-Prompt (+ Screenshot)",
      paragraphs: [
        "Um **eine Website mit Lovable** (lovable.dev) zu **klonen**, füge eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/) (oder [das Startseiten-Tool](/#tool)) ein, wähle den Modus **Rebuild this web app** oder **Copy the design**, setze das Ziel-Tool auf **Lovable**, und kopiere den KI-fertigen Markdown-Prompt. Füge das Briefing in Lovable ein und hänge optional im **gleichen** Chat-Turn LinkToPrompts Full-Page-Screenshot für Layout-Treue an. Iteriere Abschnitt für Abschnitt (Navbar, Hero, Pricing, Dashboard), halte Produktregeln in Lovable Knowledge, wenn das Projekt es unterstützt, und verfeinere mit Checklisten-Antworten—nicht mit vagen „mach es ähnlicher“-Bitten.",
        "Eine bloße „klon diese Seite in Lovable“-Nachricht lässt das Modell Labels und Hierarchie raten. Ein eingefrorenes **website to prompt** / **lovable.dev website clone prompt**-Briefing fixiert, was das öffentliche HTML tatsächlich zeigt. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet; schlägt die Aufnahme fehl, **funktioniert der Text-Prompt weiter**.",
        "Dieser Leitfaden ist **Lovable-spezifisch**. Für einen Side-by-Side-Vergleich der Builder (Bolt, Lovable und v0) siehe [Jede Website in einen Lovable-, Bolt- oder v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt). Für einen dedizierten v0-Weg siehe [Website mit v0 klonen](/blog/clone-website-with-v0). Lovable-Vorschau nach App Router: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt). Shop/Storefront-Shells: [Online-Shop mit Bolt oder Lovable neu aufbauen](/blog/rebuild-online-store-bolt-lovable). Mehr im [Blog](/blog).",
      ],
    },
    {
      heading:
        "Warum ein dedizierter Lovable-Workflow eine vage „klon diese URL“ schlägt",
      paragraphs: [
        "Lovable ist stark bei chatgesteuerten App- und Landing-Shells. Es crawlt nicht zuverlässig einen Live-Konkurrenten mitten im Chat. Eine LinkToPrompt-Export—Struktur, CTA-Texte und optionales Full-Page-Bild—verwandelt „mach etwas in der Art“ in ein fundiertes Rebuild-Briefing.",
        "LinkToPrompt lädt **öffentliches HTML**, baut den Text-Prompt mit OpenAI und kann einen Full-Page-Screenshot über seine Screenshot-API anzeigen. Es führt JS-lastige SPAs nicht vollständig aus; es speichert URLs, Prompts oder Screenshots nicht serverseitig. Bevorzuge Marketing-, Docs- oder Landing-URLs, bei denen Überschriften und CTAs im initialen HTML stehen.",
        "Respektiere Urheberrecht und Marken: Baue Layout und Informationsarchitektur für dein eigenes Produkt oder zum Lernen nach. Ersetze Logos, markante Brand-Assets und wörtliche Marketing-Claims, sofern du keine Erlaubnis hast.",
      ],
      bullets: [
        "Eine öffentliche URL / ein Screen pro erstem Lovable-Durchlauf",
        "Ziel-Tool auf **Lovable**, damit das Framing zum Builder passt",
        "Optionaler Full-Page-Screenshot im gleichen Chat-Turn, wenn verfügbar",
        "Eigenes Branding vor jedem öffentlichen Deploy",
      ],
    },
    {
      heading:
        "Schritt für Schritt: URL einfügen → Lovable-Prompt → nachbauen",
      paragraphs: [
        "**1. Öffentliche URL in LinkToPrompt einfügen.** Öffne [/#tool](/#tool). Nutze eine Seite, deren kritische Texte im initialen HTML stehen—kein reines Login-Dashboard.",
        "**2. Modus und Ziel-Tool `Lovable` wählen.** **Rebuild this web app** für Abschnittsreihenfolge, Regionen und CTAs. **Copy the design**, wenn du vor allem Farben, Typ-Rollen und Abstände brauchst. Ziel-Tool auf **Lovable** setzen. Ausgabesprache bei Bedarf wählen.",
        "**3. Markdown (und Screenshot) kopieren.** Produktnamen bearbeiten, laute Footer-/Legal-Zeilen kürzen, Stack-Notizen ergänzen („React + Tailwind“, „nur Mock-Daten“, „kein Auth“). Full-Page-Screenshot herunterladen, wenn er erscheint. Schlägt die Aufnahme fehl, nur mit Text weitermachen.",
        "**4. In Lovable einfügen.** Bereinigtes Markdown als erste Nachricht in Lovables Chat. Optional LinkToPrompt-Screenshot im **gleichen** Turn anhängen. Lovable bitten, die zu bauenden Abschnitte vor dem Code aufzulisten, dann bestätigen.",
        "**5. Abschnitt für Abschnitt iterieren.** Zuerst Navbar, dann Hero, dann Pricing- oder Dashboard-Bänder. Nur mit Abweichungen antworten—„Primary-CTA-Label stimmt mit dem Prompt“, „Feature-Grid hat drei Karten, nicht vier“—statt das ganze Briefing neu zu schreiben.",
        "**6. Dauerhafte Regeln in Lovable Knowledge (wenn verfügbar).** Stack-Defaults, Non-Goals und Regeln wie „keine erfundenen Testimonials oder Metriken“ im Projekt-Knowledge speichern, damit spätere Turns ohne erneutes Einfügen des ganzen Exports ausgerichtet bleiben.",
      ],
      bullets: [
        "Bearbeitetes Markdown schlägt ein einmaliges Chat-Paste, das du nicht wiederverwenden kannst",
        "Screenshot optional; Text ist das Kern-Deliverable",
        "Ein Band pro Iteration, wenn der erste Full-Screen-Durchlauf abdriftet",
        "Akzeptanzchecks an Strings im Prompt gebunden",
      ],
    },
    {
      heading: "Abschnittsweise Prompt-Tipps für Lovable",
      paragraphs: [
        "Starte mit einem Einzeiler-Ziel, dann den LinkToPrompt-Rebuild- (und optional Design-)Block. Beispiel: „Baue diesen einen Marketing-Screen als Demo mit Mock-Daten nach. React + Tailwind. Kein Auth. Keine erfundenen Testimonials, Metriken oder Awards.“",
        "Wenn Lovable zu generischen Card-Grids driftet, nur den fehlpassenden Abschnitt einfügen und Akzeptanzkriterien zitieren—„Nav hat fünf Items aus dem Rebuild-Abschnitt“, „H1 entspricht dem Prompt-String“. Struktur zuerst; Abstand und Farbe zweitens gegen den Screenshot.",
        "Für Shop- oder Collection-Seiten die Storefront-Checkliste in [Online-Shop mit Bolt oder Lovable neu aufbauen](/blog/rebuild-online-store-bolt-lovable). Für App-Router-Übergabe nach einer Lovable-Vorschau siehe [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt). Für Stop-Bedingungen und Non-Goals siehe [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Lovable Knowledge und Kontext-Tipps",
      paragraphs: [
        "Behandle Lovable Knowledge (oder persistente Projektanweisungen) als Ort für **dauerhafte Constraints**: Stack, Mock-Daten-Regeln, Markenstimme und „niemals Social Proof erfinden“. Halte den **seitenspezifischen** LinkToPrompt-Export im Chat (oder als angepinnte Datei), damit Knowledge kurz und über Screens hinweg wiederverwendbar bleibt.",
        "Startest du einen zweiten Screen desselben Produkts, erzeuge ein frisches LinkToPrompt-Briefing für diese URL und nutze dieselben Knowledge-Regeln erneut. Bitte Lovable nicht, sich eine Konkurrenz-URL zu „merken“—füge das eingefrorene Markdown erneut ein.",
        "Wenn du die Vorschau später in ein eigenes Repo verschiebst, wird dasselbe bereinigte Briefing zum Konvertierungs-Prompt in [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt). Builder Side-by-Side vergleichen? Nutze [Website zu Lovable-, Bolt- & v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
    },
    {
      heading: "Ehrliche Grenzen",
      paragraphs: [
        "LinkToPrompt liest nur **öffentliches HTML**. Auth-geschützte Seiten, Paywalls und localhost-URLs sind out of scope. JS-lastige SPAs können dünn extrahiert werden, weil Page-JS nicht voll ausgeführt wird—bevorzuge eine statische Marketing- oder Docs-URL oder ergänze fehlende Regionen manuell vor dem Einfügen in Lovable.",
        "Der optionale Screenshot verankert Abstand und visuelles Gewicht; er ist nie für die Prompt-Erzeugung nötig, und LinkToPrompt sendet Screenshots nicht an OpenAI. Ersetze immer Drittanbieter-Logos und markantes Branding vor dem Go-Live.",
        "Builder für volle App-/Shop-Shells vergleichen? Nutze [Website zu Lovable, Bolt & v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt). Lieber Base44? Siehe [Website mit Base44 klonen](/blog/clone-website-with-base44). Lieber ein dedizierter v0-Weg? Siehe [Website mit v0 klonen](/blog/clone-website-with-v0). Neu starten mit [dem Startseiten-Tool](/#tool) oder im [Blog](/blog) stöbern.",
      ],
    },
  ],
  faq: [
    {
      question: "Wie klone ich eine Website mit Lovable per URL?",
      answer:
        "Öffentliche URL in LinkToPrompt einfügen, Rebuild oder Copy the design wählen, Ziel-Tool auf Lovable setzen, Markdown-Prompt (und optionalen Full-Page-Screenshot) kopieren, in Lovable einfügen, dann Abschnitt für Abschnitt mit Checklisten-Antworten iterieren.",
    },
    {
      question: "Was ist ein lovable.dev website clone prompt?",
      answer:
        "Ein KI-fertiges Markdown-Briefing—Struktur, Labels und Layout-Hinweise aus öffentlichem HTML—optional mit Full-Page-Screenshot. Du fügst dieses eingefrorene Briefing in Lovable ein, statt zu hoffen, das Modell browse die Live-Site mitten im Chat.",
    },
    {
      question: "Soll ich Rebuild oder Copy the design für Lovable nutzen?",
      answer:
        "Rebuild für Abschnittsreihenfolge, Regionen und CTAs. Copy the design für Farben, Typo und Abstände. Viele Workflows nutzen beides und fusionieren die Abschnitte vor dem Einfügen in Lovable.",
    },
    {
      question: "Muss ich den Full-Page-Screenshot in Lovable anhängen?",
      answer:
        "Nein. Der Text-Prompt wird eigenständig aus öffentlichem HTML erzeugt. Screenshot im gleichen Lovable-Chat-Turn hilft der Layout-Treue, wenn die Aufnahme klappt. Ist das Bild nicht verfügbar, mit dem Text-Prompt weitermachen.",
    },
    {
      question:
        "Wie nutze ich Lovable Knowledge mit einem LinkToPrompt-Export?",
      answer:
        "Dauerhafte Regeln in Knowledge (Stack, Mock-Daten, keine erfundenen Testimonials). Seitenspezifisches LinkToPrompt-Markdown im Chat halten, damit jeder Screen fundiert bleibt, ohne Knowledge aufzublähen.",
    },
    {
      question:
        "Funktioniert das bei einer JS-lastigen SPA oder auth-geschützten Seite?",
      answer:
        "LinkToPrompt liest öffentliches HTML und führt Page-JavaScript nicht voll aus, daher können SPAs dünn extrahiert werden. Auth-geschützte Seiten sind out of scope. Bevorzuge eine öffentliche Marketing- oder Docs-URL oder ergänze fehlende Regionen manuell.",
    },
    {
      question:
        "Ist das dasselbe wie der Bolt / Lovable / v0-Vergleichsleitfaden?",
      answer:
        "Nein. Jener Leitfaden vergleicht Bolt, Lovable und v0 für App- und Shop-Building. Dieser Artikel ist ein dedizierter Lovable-Workflow: LinkToPrompt → Lovable-Prompt (+ Screenshot) → Abschnittsiteration → optionaler Next.js-Handoff.",
    },
  ],
};

export default translation;