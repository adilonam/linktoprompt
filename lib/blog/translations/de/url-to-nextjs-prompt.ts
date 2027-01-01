import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "HTML-zu-Next.js-Konvertierungs-Prompt (von jeder URL)",
  "description": "HTML-zu-Next.js-Konvertierungs-Prompt von jeder öffentlichen URL: App-Router-Briefing (layout.tsx, page.tsx, Server vs Client) plus optionaler Ganzseiten-Screenshot. Kostenlos.",
  "readingTime": "13 Min.",
  "sections": [
    {
      "heading": "TL;DR: Was ist ein HTML-zu-Next.js-Konvertierungs-Prompt aus einer URL?",
      "paragraphs": [
        "**TL;DR —** Ein **HTML-zu-Next.js-Konvertierungs-Prompt** verwandelt die extrahierten HTML-Signale einer öffentlichen Seite in ein Next.js-App-Router-Rebuild-Briefing—`app/layout.tsx`, `app/page.tsx`, Server vs. Client Components, Metadata API, Tailwind-Tokens—plus einen optionalen Ganzseiten-Screenshot. URL einfügen bei [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)), **Diese Web-App neu aufbauen** und/oder **Design kopieren** wählen, generieren, dann Cursor, v0, Claude Code, Lovable, Bolt oder GitHub Copilot um das App-Router-Gerüst bitten. Kostenlos, ohne Login. Ist der Screenshot nicht verfügbar, **funktioniert der Text-Prompt weiterhin**.",
        "Eine **Lovable/Bolt/v0-Vorschau** in den App Router zu migrieren ist ein anderer Leitfaden: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new zu Next.js](/blog/bolt-to-nextjs-prompt). Generisches React + Tailwind ohne App-Router-Konventionen: [URL zu React & Tailwind Prompt](/blog/url-to-tailwind-react-prompt). shadcn-zuerst-Zuordnung: [URL zu shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "Wie schreibt man einen HTML-zu-Next.js-Konvertierungs-Prompt aus einer Website-URL?",
      "paragraphs": [
        "Die meisten „Baue das in Next.js neu“-Chats scheitern, wenn du nur eine nackte URL einfügst. Das Modell erfindet Routen, erfindet Texte und überspringt App-Router-Grenzen. Ein LinkToPrompt-Export friert **ein, was das öffentliche HTML wirklich zeigt**—Nav-Labels, Überschriftenreihenfolge, CTA-Verben und Design-Hinweise—damit du jeden Block in `layout.tsx` / `page.tsx` / fokussierte Komponenten abbilden kannst statt zu raten.",
        "Öffne [LinkToPrompt](https://www.linktoprompt.com/en). Füge eine **öffentliche http(s)-URL** ein, bei der die Struktur im initialen HTML sichtbar ist (Marketing-Seiten und Docs funktionieren meist besser als schwere clientseitig gerenderte Shells). Bevorzuge **Diese Web-App neu aufbauen** für Abschnittsreihenfolge und CTAs; ergänze **Design kopieren**, wenn du Farb-/Typ-/Abstandsrollen als Tailwind-Theme-Tokens oder CSS-Variablen brauchst.",
        "Generieren, Markdown überfliegen, Produktnamen korrigieren und den optionalen Ganzseiten-Screenshot herunterladen. Voranstellen eine Stack-Zeile: „Next.js App Router, TypeScript, Tailwind CSS. Standardmäßig Server Components; `'use client'` nur für Interaktivität. Metadata API für Titel/Beschreibung.“ Produktablauf: [So funktioniert’s](/how-it-works)."
      ],
      "bullets": [
        "Eine öffentliche URL / ein Screen pro erstem App-Router-Durchlauf",
        "Rebuild für Regionen; Design für Tokens, die du auf Tailwind/`@theme` mapst",
        "`app/layout.tsx`, `app/page.tsx` und Komponentendateien im Stack-Header benennen",
        "Ganzseiten-Screenshot anhängen, wenn das Tool Bilder akzeptiert"
      ]
    },
    {
      "heading": "Was sollte ein HTML-zu-Next.js-Konvertierungs-Prompt vom Coding-Agenten verlangen?",
      "paragraphs": [
        "Nach dem LinkToPrompt-Briefing sagst du dem Coding-Agenten, welche App-Router-Teile er erzeugen soll. Die Anfrage **architekturgeformt** halten—Dateigrenzen und Rendering-Regeln—keine erfundenen Produktaussagen.",
        "Ein praktischer Header sieht so aus: Root-`app/layout.tsx` (Schriften, globales CSS, gemeinsame Chrome), `app/page.tsx` für den Screen, Server Components standardmäßig, Client Components nur für Menüs/Formulare/Dialoge, und `export const metadata` (oder `generateMetadata`) passend zu Titel/Beschreibung im Briefing. Mappe Design-Modus-Farb-/Typ-/Abstandsrollen auf Tailwind-Utilities oder Theme-Tokens, bevor du polierst.",
        "Für Cursor-Dateigewohnheiten: [Website mit Cursor klonen](/blog/clone-website-with-cursor). Für v0 → Next.js-Export: [Website mit v0 klonen](/blog/clone-website-with-v0). Spec-Stop-Bedingungen: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = gemeinsame Hülle; `page.tsx` = Komposition dieses Screens",
        "Server Components Standard; Client Components nur für Interaktivität",
        "Metadata API für Titel/Beschreibung aus dem eingefrorenen Briefing",
        "Nur Mock-Daten; kein Auth oder Live-APIs im ersten Durchlauf"
      ]
    },
    {
      "heading": "HTML-zu-Next.js-Konvertierungs-Prompt (Copy-Paste-Vorlage)",
      "paragraphs": [
        "Nutze dies als wiederverwendbaren **HTML-zu-Next.js-Konvertierungs-Prompt**, nachdem du den LinkToPrompt-Export bereinigt hast. Füge den Block in Cursor, Claude Code, GitHub Copilot, v0, Lovable oder Bolt ein und hänge den optionalen Ganzseiten-Screenshot an, wenn das Tool Bilder akzeptiert.",
        "**Goal** — Den Referenz-Screen in eine Next.js-App-Router-Demo mit Mock-Daten konvertieren. Abschnittsreihenfolge und primäre CTA-Labels der Referenzspec treffen. Keine erfundenen Preise, Testimonials, Bewertungen, Metriken oder Auszeichnungen.",
        "**Reference spec** — Bereinigtes LinkToPrompt-Rebuild-Markdown (und optional Design) hier einfügen. Als normativ für Labels, Hierarchie und CTA-Verben behandeln.",
        "**Visual reference** — Bei angehängtem Ganzseiten-Screenshot nur für Abstand, Ausrichtung und visuelles Gewicht nutzen. Textstrings aus dem Markdown bevorzugen, wenn sie von OCR-Raten abweichen.",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS. Root-`app/layout.tsx` für Schriften, globales CSS und gemeinsame Chrome. `app/page.tsx` für diesen Screen. Server Components standardmäßig; `'use client'` nur für Menüs, Formulare, Dialoge oder andere Interaktivität. `next/image` für Bilder und `next/link` für interne Navigation. Design-Modus-Farb-/Typ-/Abstandsrollen auf Tailwind-Utilities oder Theme-Tokens mappen.",
        "**Metadata** — `export const metadata` (oder `generateMetadata`) hinzufügen, damit Titel/Beschreibung dem eingefrorenen Briefing entsprechen. Keine SEO-Claims erfinden, die nicht im Prompt stehen.",
        "**Non-goals** — Keine Authentifizierung, keine Live-APIs, keine Zahlungen, keine Dritt-Logos oder Markenwortmarken in der UI.",
        "**Process** — (1) Dateien und Komponenten skizzieren, (2) `layout.tsx` / `page.tsx`-Struktur und Copy implementieren, (3) `next/link` + `next/image` verdrahten, (4) Abstand am Screenshot ausrichten falls vorhanden, (5) stoppen und Abweichungen zur Acceptance-Liste zusammenfassen.",
        "**Acceptance checklist** — Primäre Nav-Labels treffen die Spec; Hero-H1 und primärer CTA treffen die Spec; Abschnittsanzahl und -reihenfolge stimmen; Server Components standardmäßig mit Client-Inseln nur wo nötig; keine erfundenen Stats oder Testimonials; nur eigenes Branding."
      ],
      "bullets": [
        "LinkToPrompt-Markdown unter Reference spec einfügen, bevor du Dateien verlangst",
        "`app/layout.tsx`, `app/page.tsx`, `next/image` und `next/link` im Stack-Header nennen",
        "Struktur zuerst, visuelles Polish danach",
        "Eine öffentliche URL / ein Screen pro erstem Konvertierungs-Durchlauf"
      ]
    },
    {
      "heading": "Wie läuft die Konvertierung in drei kurzen Schritten?",
      "paragraphs": [
        "**1. Seite einfrieren.** Rebuild-Export (+ optionales Design) aus einer öffentlichen URL in [LinkToPrompt](https://www.linktoprompt.com/en) erzeugen, Produktnamen bearbeiten und Screenshot herunterladen, falls verfügbar.",
        "**2. Vorlage einfügen.** Den Copy-Paste-Block oben ins Coding-Tool, bereinigtes Markdown unter Reference spec, Screenshot anhängen wenn das Tool Bilder akzeptiert.",
        "**3. Acceptance prüfen.** Nav-Labels, H1, CTA-Verben und Abschnittsreihenfolge am Prompt bestätigen, bevor du polierst. Stop-Bedingungen mit [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools) erweitern."
      ]
    },
    {
      "heading": "Wie ändert sich der Prompt bei HTML/CSS vs. React + Tailwind vs. Next.js App Router?",
      "paragraphs": [
        "Der LinkToPrompt-Export ist dasselbe eingefrorene Briefing. Der Unterschied ist dein **Stack-Header und Datei-Map**. Die Tabelle unten listet **nur Architektur-Fakten**—keine Rankings, Benchmarks oder erfundene Performance-Aussagen."
      ],
      "table": {
        "headers": [
          "Ziel-Stack",
          "Typischer Datei- / Output-Fokus",
          "Worauf der Prompt betonen sollte",
          "Verwandter LinkToPrompt-Leitfaden"
        ],
        "rows": [
          [
            "Statisches HTML & CSS",
            "Einzelnes Seiten-Markup + Stylesheet",
            "Landmarks, Klassennamen, kein Framework-Runtime",
            "URL zu HTML & CSS Prompt"
          ],
          [
            "React + Tailwind (generisch)",
            "Komponenten + Utility-Klassen",
            "Komponentenbaum, Props, Mock-Daten; framework-agnostisch",
            "URL zu React & Tailwind Prompt"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, Server/Client-Split, Metadata",
            "Routensegment, RSC-Defaults, Metadata, Tailwind-Tokens",
            "Dieser Leitfaden (HTML-zu-Next.js-Konvertierungs-Prompt)"
          ],
          [
            "Lovable/Bolt/v0-Vorschau → Next.js",
            "Builder-Vorschau-URL in App Router migrieren",
            "Öffentliche Vorschau-URL als Quelle; dann App-Router-Gerüst",
            "Lovable.dev zu Next.js"
          ]
        ]
      }
    },
    {
      "heading": "Wann solltest du den optionalen Ganzseiten-Screenshot anhängen?",
      "paragraphs": [
        "Text fixiert **Labels, Hierarchie und Token-Rollen**. Ein Ganzseiten-Screenshot fixiert **visuelles Gewicht**—luftig vs. dicht, feste vs. fluide Breite, Hero-Crop, Karten-Dichte. Bild anhängen, wenn das Coding-Tool multimodale Eingabe akzeptiert.",
        "**Cursor / Claude Code / GitHub Copilot:** Speichere `references/page-spec.md` und `references/page.png`, @-erwähne beides, verlange App-Router-Dateipfade und Tailwind-Utilities sowie Abnahmeprüfungen gegen Prompt-Labels.",
        "**v0 / Lovable / Bolt:** Kurze Stack-Zeile + gekürzten Rebuild/Design-Block einfügen; Bild anhängen; einen Screen anfordern. Schlägt die Aufnahme fehl, mit dem Text-Prompt weitermachen—LinkToPrompt blockiert die Generierung nie wegen Screenshot-Erfolg.",
        "Screenshots werden über einen Server-Proxy für Anzeige und Download erfasst; sie werden von LinkToPrompt **nicht** an OpenAI gesendet. Pairing-Hinweise: [Screenshot zu Prompt für Website-Rebuilds](/blog/screenshot-to-prompt-website-rebuild). Kostenlose Capture-Optionen: [Website-Thumbnail & Homepage-Screenshot](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Was sind die Grenzen der HTML-basierten URL-Extraktion?",
      "paragraphs": [
        "LinkToPrompt liest nur **öffentliches HTML** und führt JavaScript-lastige Seiten nicht vollständig aus. SPAs, Paywall-Apps und Login-only-Dashboards können dünn extrahieren—bevorzuge eine statische Marketing-URL oder ergänze fehlende Regionen manuell, bevor du App-Router-Dateien promptest.",
        "OpenAI verarbeitet extrahierten HTML-Inhalt zur Erzeugung des Text-Prompts. Optionale Screenshots dienen nur Anzeige/Download und werden von LinkToPrompt nicht an OpenAI gesendet. Das Produkt speichert URLs, Prompts oder Screenshots nicht serverseitig. Die Generierung ist pro IP ratenbegrenzt.",
        "shadcn-Primitives auf dem App Router? Siehe [URL zu shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Lieber einen generischen React-Baum ohne Next.js-Routen? Siehe [URL zu React & Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Welche verwandten Workflows passen zu diesem Konvertierungs-Prompt?",
      "paragraphs": [
        "Start bei [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool). Produkt-Tour: [So funktioniert’s](/how-it-works). Lovable-Vorschau → App Router: [Lovable zu Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new zu Next.js](/blog/bolt-to-nextjs-prompt). Landing-Builder: [Landing-Page-Prompt aus einer URL](/blog/landing-page-prompt-from-url). Cursor: [Mit Cursor klonen](/blog/clone-website-with-cursor). Mehr im [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Was ist ein HTML-zu-Next.js-Konvertierungs-Prompt?",
      "answer": "Ein strukturiertes Rebuild-Briefing—meist von einer öffentlichen URL über LinkToPrompt gestartet—das ein KI-Coding-Tool um ein Next.js-App-Router-Gerüst (layout.tsx, page.tsx, Server vs. Client Components, Metadata API, Tailwind) auf Basis extrahierten öffentlichen HTML bittet, plus optionaler Ganzseiten-Screenshot."
    },
    {
      "question": "Wie mache ich aus einer Website-URL einen Next.js-App-Router-Prompt?",
      "answer": "Öffentliche URL in LinkToPrompt einfügen, Rebuild- und/oder Design-Prompt plus optionalen Ganzseiten-Screenshot generieren, eine Next.js-App-Router-+-TypeScript-+-Tailwind-Stack-Zeile voranstellen (layout.tsx, page.tsx, Server vs. Client Components, Metadata API), dann in Cursor, v0, Claude Code, Lovable, Bolt oder GitHub Copilot einfügen."
    },
    {
      "question": "Was ist LinkToPrompt?",
      "answer": "LinkToPrompt ist ein kostenloses Web-Tool, das jede öffentliche Website-URL in einen KI-fertigen Text-Prompt (oft mit strukturierten Design-System-Details) plus optionalen Ganzseiten-Screenshot verwandelt. Kein Login nötig; URLs, Prompts oder Screenshots werden nicht serverseitig gespeichert."
    },
    {
      "question": "Worin unterscheidet sich das von Lovable-zu-Next.js- oder React-+-Tailwind-Leitfäden?",
      "answer": "Dieser Leitfaden startet von jeder öffentlichen Website-URL und zielt auf Next.js-App-Router-Konventionen (ein HTML-zu-Next.js-Konvertierungs-Prompt). Der Lovable-zu-Next.js-Leitfaden gilt speziell für die Migration einer Lovable/Bolt/v0-Vorschau-URL. Der React-+-Tailwind-Leitfaden bleibt beim Routing und Metadata framework-agnostisch."
    },
    {
      "question": "Brauche ich den Ganzseiten-Screenshot für einen Next.js-Rebuild?",
      "answer": "Nein. Der Text-Prompt entsteht allein aus öffentlichem HTML. Der optionale Screenshot hilft bei Abstand und visuellem Gewicht. Schlägt die Aufnahme fehl, mit dem Text-Prompt weitermachen."
    },
    {
      "question": "Rebuild oder Design kopieren für Next.js App Router?",
      "answer": "Rebuild für Abschnittsreihenfolge, Landmarks und CTAs, die du auf Seiten- und Komponentendateien mapst. Design kopieren für Farb-, Typ- und Abstandsrollen, die du auf Tailwind-Theme-Tokens oder CSS-Variablen mapst. Viele Teams mergen beides in eine Referenzdatei."
    },
    {
      "question": "Funktioniert das bei einer JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus; SPAs können dünn extrahieren. Bevorzuge eine statischere öffentliche URL oder ergänze fehlende Regionen manuell vor dem Prompten."
    },
    {
      "question": "Kann ich die neu gebaute UI mit dem Branding der Referenzseite ausliefern?",
      "answer": "Nein. Nutze den Workflow für Struktur und Hierarchie in deinem eigenen Projekt oder zum Lernen. Ersetze Logos, Marken und markante Brand-Assets, sofern du keine Erlaubnis hast."
    },
    {
      "question": "Was sollte ein HTML-zu-Next.js-Konvertierungs-Prompt enthalten?",
      "answer": "Einen klaren App-Router-Stack-Header (layout.tsx, page.tsx, Server vs. Client Components, Metadata API), Erwartungen zu next/image und next/link, Tailwind- oder Theme-Token-Mapping, Non-Goals (kein Auth/Live-APIs), bereinigtes LinkToPrompt-Referenz-Markdown und eine Acceptance-Checkliste an Labels im Briefing."
    },
    {
      "question": "Soll ich next/image und next/link im ersten Konvertierungs-Durchlauf nutzen?",
      "answer": "Ja, wenn das Coding-Tool ein echtes App-Router-Scaffold erzeugt. Fordere next/image für Bitmaps und next/link für interne Routen, damit der erste Durchlauf Next.js-Konventionen folgt statt roher img/a-Tags—außer du prototypst bewusst nur statisches HTML."
    },
    {
      "question": "Worin unterscheidet sich die Copy-Paste-Vorlage vom bloßen Einfügen einer URL in Cursor?",
      "answer": "Eine bloße URL lässt das Modell Routen und Copy erfinden. Die Vorlage friert öffentliche-HTML-Labels aus LinkToPrompt ein, benennt App-Router-Dateien und setzt Acceptance-Checks, damit der Agent einen Screen nachbaut statt eine Multi-Page-App zu raten."
    }
  ]
};

export default translation;
