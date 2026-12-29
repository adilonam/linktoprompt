import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Website mit KI reverse-engineeren (Prompt + Screenshot)",
  description:
    "Reverse-engineere jede öffentliche Website mit KI: Teardown/Rebuild-Prompt plus optionaler Vollseiten-Screenshot—kostenlos, ohne Login—für Cursor, Bolt, v0, Lovable oder Claude.",
  readingTime: "12 Min.",
  sections: [
    {
      heading:
        "TL;DR: öffentliche URL → Teardown-Brief + Rebuild-Prompt + optionaler Screenshot",
      paragraphs: [
        "**LinkToPrompt** ist ein kostenloses Web-Tool (ohne Login), das jede öffentliche Website-URL in einen KI-fertigen Textprompt verwandelt—oft mit strukturierten Design-System-Details—plus optionalen Vollseiten-Screenshot. Um **eine Website mit KI zu reverse-engineeren**, behandle die Live-Seite als Referenz zum **Analysieren**, nicht zum Stehlen: URL bei [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool) einfügen, Layout, Komponenten und CTAs zerlegen, dann in Cursor, Bolt, v0, Lovable oder Claude neu aufbauen. Schlägt die Aufnahme fehl, **funktioniert der Textprompt weiter**.",
        "Kombiniere diesen Weg mit [Website-Klon-Prompt: kostenlose URL zu KI-Prompt + Screenshot](/blog/turn-website-into-ai-prompt), [Screenshot zu Prompt für Website-Rebuilds](/blog/screenshot-to-prompt-website-rebuild), [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt) und [Web-App-Klon: beliebige UI mit KI kopieren](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Was „reverse engineer website design“ bedeuten sollte",
      paragraphs: [
        "Nützliches Reverse Engineering ist **strukturelle Kompetenz**: welche Bänder sich auf der Seite stapeln, welche UI-Teile sich wiederholen, wie Navigation und CTAs Aufmerksamkeit lenken, und welche Typografie-/Abstandsrollen die Hierarchie lesbar machen. Es ist kein Ausreißen von Assets, kein Klonen von Logos und kein Versand einer Brand-Imitation.",
        "Starte mit einem öffentlichen Screen—Marketing, Pricing oder Docs—wo Copy im initialen HTML steht. LinkToPrompt liest nur öffentliches HTML und führt JavaScript-lastige Apps nicht vollständig aus; bevorzuge daher eine statische URL, wenn SPAs dünn extrahieren. Schreibe den Teardown zuerst in einfacher Sprache (Sektionen → Komponenten → Tokens → Interaktionen); Modelle erfinden generische Cards für „mach es wie die Seite“, folgen aber einem eingefrorenen Brief mit geordneten Sektionen. Coding-Rebuilds nach dem Teardown: [Web-App-Klon mit KI: URL zum Rebuild-Prompt](/blog/clone-web-app-ui-with-ai).",
      ],
      bullets: [
        "Eine öffentliche URL / ein Screen pro Analysedurchlauf",
        "Struktur und Labels vor visuellem Feinschliff",
        "Eigenes Branding vor jedem öffentlichen oder Kunden-Release",
        "Bearbeiteter Brief schlägt eine bloße „klon das“-Chat-Nachricht",
      ],
    },
    {
      heading: "Schritt für Schritt mit LinkToPrompt-Modi",
      paragraphs: [
        "Öffne [/#tool](/#tool), füge die öffentliche http(s)-URL ein und wähle einen Modus passend zur Aufgabe:",
        "**Rebuild this web app** — Am besten, wenn du Sektionsreihenfolge, Komponentenregionen, Formularfelder und CTA-Labels für einen Coding-Agenten willst. Nutze das nach (oder statt) einem handschriftlichen Teardown, wenn der Export die relevanten Bänder schon listet.",
        "**Copy the design** — Am besten, wenn Reverse Engineering um Tokens geht: Farben, Schriftrollen, Abstandsrythmus, Radius und visuelles Gewicht. Füge Design-Ausgabe unter der Überschrift „tokens“ in deine Analyse ein. Tieferer Token-Workflow: [Design-System einer Website mit KI kopieren](/blog/copy-website-design-system-ai).",
        "**Page as context** — Am besten für Research-Teardowns in ChatGPT oder Claude („IA zusammenfassen“, „Conversion-Elemente listen“, „Hierarchie kritisieren“), ohne noch Code zu verlangen.",
        "**Custom** — Am besten für einen spezifischen Blick: Accessibility-Gliederung, Wettbewerber-Teardown-Checkliste oder „jede CTA und ihr Ziel-Label listen“.",
        "Wähle ein Zieltool (ChatGPT, Claude, Cursor, v0, Lovable, Bolt oder Generic), damit das Framing zu deinem Einfügeort passt. Lasse den optionalen Vollseiten-Screenshot aktiv, wenn du eine visuelle Referenz anhängst. Generieren, dann **bearbeiten**: Produktnamen korrigieren, Mega-Menü-Rauschen löschen, Regionen markieren, die du nicht neu baust.",
      ],
      bullets: [
        "Rebuild → Struktur- und Interaktionskarte",
        "Design → Token- und Hierarchie-Hinweise",
        "Context → schriftliche Analyse ohne Code-Druck",
        "Custom → eine fokussierte Reverse-Engineering-Frage",
        "Screenshot optional; Textprompt ist Quelle der Wahrheit für Strings",
      ],
    },
    {
      heading:
        "Kopieren & Einfügen: Analyse-Prompt-Vorlage für Reverse Engineering",
      paragraphs: [
        "Nutze diese Vorlage im Chat oder speichere sie als `reverse-engineer.md`. Fülle Lücken aus dem LinkToPrompt-Export (und vom optionalen Screenshot). Halte Überschriften stabil—Modelle folgen ihnen zuverlässiger als freier Prosa.",
        "**Reference** — Öffentliche URL und ein Satz Produktkategorie (Beispiel: B2B-Analytics-Marketingseite).",
        "**Page goal** — Was der Besucher tun oder verstehen soll (primäre CTA in Besucherworten).",
        "**Information architecture (top → bottom)** — Nummerierte Bänder: Nav-Labels; Hero (H1, Subcopy, primäre/sekundäre CTAs); jede Content-Sektion; relevante Footer-Spalten.",
        "**Component hierarchy** — Pro Band Bausteine listen (Header, Hero-Stack, Feature-Card-Grid, Pricing-Tabelle, FAQ-Akkordeon, Formular). Wiederholte Muster und Variationen notieren (Icon + Titel + Body; Planname + Preis + Feature-Liste).",
        "**Navigation & wayfinding** — Primäre Nav-Items, Sticky-Verhalten wenn offensichtlich, Footer-vs-Header-Überlappung, In-Page-Anker.",
        "**Typography & spacing cues** — Display- vs Body-Rollen, relative Größensprünge (H1 vs H2 vs Body), Gefühl der Content-Max-Breite, Sektions-Padding-Dichte, Card-Abstände. Unbekanntes als „unknown — keep simple“ markieren.",
        "**CTA map** — Jede primäre und sekundäre Aktion mit exakten Label-Strings von der Seite; Above-the-fold vs Lower-Funnel platzieren.",
        "**Visual reference notes** — Zwei oder drei Beobachtungen vom optionalen Screenshot (Ausrichtung, Kontrast, visuelles Gewicht). Ohne Screenshot kurz halten.",
        "**Rebuild brief** — Ein Absatz fürs Coding-Tool, was als Nächstes zu bauen ist (Stack, eigenes Branding, Mock-Daten, Non-Goals).",
        "**Constraints** — Sektionsreihenfolge und CTA-Labels aus diesem Brief treffen; keine erfundenen Preise, Testimonials, Ratings oder Metriken; Dritt-Logos und Marken durch Platzhalter ersetzen; mit drei bis fünf Akzeptanz-Checkboxen enden.",
        "Nach dem Ausfüllen in dein KI-Tool einfügen. Für Stop-Bedingungen und Akzeptanzkriterien: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Ist der nächste Schritt React / Next.js + Tailwind, kombiniere diesen Teardown mit [Website-URL zu React & Tailwind Code](/blog/url-to-tailwind-react-prompt).",
      ],
      bullets: [
        "Aus bearbeitetem LinkToPrompt-Markdown füllen, nicht nur aus dem Gedächtnis",
        "Komponenten benennen, bevor du Code verlangst",
        "CTA-Strings müssen von der Seite kommen (oder deine bewusste Umschreibung)",
        "Unbekannte visuelle Details → kurze Notiz, kein erfundener Feinschliff",
      ],
    },
    {
      heading: "Vom schriftlichen Breakdown zum Rebuild-Prompt",
      paragraphs: [
        "Sobald die Vorlage gefüllt ist, verschmelze den **schriftlichen Teardown** mit dem **LinkToPrompt-Export**: behalte die Sektionsreihenfolge des Exports, wenn sie zur Live-Seite passt, und behalte deine Komponentennamen, wenn sie für deinen Stack klarer sind.",
        "In Cursor oder einem anderen Coding-Agenten einen kurzen Plan verlangen, der **Information architecture** und **Component hierarchy** spiegelt, dann Band für Band implementieren. Optionalen Screenshot im gleichen Turn anhängen, wenn das Tool Bilder akzeptiert; Markdown als Quelle der Wahrheit für Labels, Bild für Abstand und Gewicht. In v0, Lovable oder Bolt einen gekürzten Brief einfügen (Hero + ein Band zuerst). In ChatGPT oder Claude Context-Modus-Analyse vor jedem Code-Ask. UI-Rebuild-Taktiken: [Web-App-Klon mit KI](/blog/clone-web-app-ui-with-ai). Für einen Tailwind-fokussierten Stack-Brief: [URL zu React & Tailwind Prompt](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Urheberrecht und Marken respektieren",
      paragraphs: [
        "Reverse Engineering zum **Lernen und Prototypen** unterscheidet sich vom Kopieren einer Marke. Urheberrecht, Marke und Trade Dress gelten weiter für unverwechselbare Designs, Logos und Marketing-Copy. Versende keine fremden Marken und keine verwechselbar ähnliche UI als wäre sie deine.",
        "Praktische Regel: von **Struktur** lernen—Sektionsrhythmus, Komponentenzerlegung, CTA-Platzierung—dann **Branding ersetzen** (Name, Logo, Farben, Stimme) vor jedem öffentlichen Release. Bevorzuge originale Sektions-Copy, wenn die Übung „ähnliche IA“ ist, nicht „diese Marke reproduzieren“.",
        "LinkToPrompt gewährt keine Rechte an den abgerufenen Sites. Es liest öffentliches HTML (mit SSRF-Schutz), führt JavaScript-lastige Seiten nicht vollständig aus und speichert URLs, Prompts oder Screenshots nicht serverseitig. OpenAI verarbeitet extrahierten Inhalt für den Textprompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet.",
      ],
    },
    {
      heading: "Teardown an einer echten URL ausprobieren",
      paragraphs: [
        "Öffne [das Startseiten-Tool](/#tool), füge eine öffentliche Referenz-URL ein, führe **Page as context** oder **Rebuild this web app** aus, lade den optionalen Screenshot herunter, wenn er erscheint, und fülle die Analysevorlage, bevor du ein Modell um Code bittest. Extraktionsgrundlagen: [Website in einen KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt). Design-Tokens: [Design-System einer Website mit KI kopieren](/blog/copy-website-design-system-ai). Bild + Text: [Screenshot zu Prompt](/blog/screenshot-to-prompt-website-rebuild). Spec-Checkliste: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). React- + Tailwind-Übergabe: [Website-URL zu React & Tailwind Code](/blog/url-to-tailwind-react-prompt). Vollständige UI-Rebuilds: [Web-App-Klon / beliebige UI kopieren](/blog/clone-web-app-ui-with-ai). Builder-Handoffs: [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Lovable zu Next.js](/blog/lovable-to-nextjs-prompt). Shop-Screens: [Online-Shop mit Bolt oder Lovable neu aufbauen](/blog/rebuild-online-store-bolt-lovable).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Wie reverse-engineere ich eine Website mit KI, ohne die Marke zu kopieren?",
      answer:
        "Zerlege Layout, Komponenten, Navigation und CTAs in einen schriftlichen Brief (oder LinkToPrompt Rebuild/Context-Export) und baue mit eigenem Namen, Logo, Farben und Copy neu. Nutze die Referenz für Struktur und Hierarchie—nicht zum Versenden fremder Marken oder Lookalike-Branding.",
    },
    {
      question: "Was ist LinkToPrompt?",
      answer:
        "LinkToPrompt ist ein kostenloses Web-Tool, das jede öffentliche Website-URL in einen KI-fertigen Textprompt (oft mit strukturierten Design-System-Details) plus optionalen Vollseiten-Screenshot verwandelt. Kein Login nötig; URLs, Prompts und Screenshots werden nicht serverseitig gespeichert.",
    },
    {
      question: "Welcher LinkToPrompt-Modus ist am besten für Reverse Engineering?",
      answer:
        "Nutze Page as context für einen schriftlichen Teardown, Rebuild this web app wenn du Sektions- und Komponentenstruktur für Coding-Tools brauchst, und Copy the design wenn du vor allem Tokens und visuelle Hierarchie brauchst. Custom eignet sich für eine fokussierte Analysefrage.",
    },
    {
      question:
        "Brauche ich den Vollseiten-Screenshot, um eine Seite zu reverse-engineeren?",
      answer:
        "Nein. Der KI-Textprompt aus öffentlichem HTML reicht zum Start. Der optionale Screenshot hilft bei Abstand, Ausrichtung und visuellem Gewicht. Schlägt die Aufnahme fehl, funktioniert der Textprompt weiter—notiere visuelle Unbekannte selbst.",
    },
    {
      question:
        "Kann ich eine Website mit KI in Komponenten zerlegen für Cursor oder v0?",
      answer:
        "Ja. Fülle eine Komponentenhierarchie aus dem LinkToPrompt-Export (oder der Analysevorlage) und füge den Brief in Cursor, v0, Lovable, Bolt, ChatGPT oder Claude ein. Zuerst Struktur, dann visuellen Feinschliff verlangen.",
    },
    {
      question: "Funktioniert das bei einer JavaScript-lastigen Web-App?",
      answer:
        "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus; SPAs können dünn extrahieren. Bevorzuge eine öffentliche Marketing- oder Docs-URL oder ergänze fehlende Regionen manuell in deiner Analysevorlage.",
    },
    {
      question: "Ist es erlaubt, die Site eines Wettbewerbers zu reverse-engineeren?",
      answer:
        "Öffentliche Seiten zum Lernen oder Prototypen zu studieren ist üblich, aber Urheberrecht, Marke und die Nutzungsbedingungen der Site gelten weiter. Reproduziere keine unverwechselbaren Marken-Assets und versende keine verwechselbar ähnliche Produkt-UI ohne Erlaubnis.",
    },
  ],
};

export default translation;