import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Bolt.new zu Next.js Conversion Prompt",
  "description": "Bolt.new zu Next.js Conversion Prompt: Fügen Sie eine öffentliche Bolt-Vorschau-URL in LinkToPrompt ein, um AI-Markdown + optionalen Screenshot zu erhalten, und scaffolden Sie dann den App Router.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "TL;DR: Was ist ein Bolt.new zu Next.js Conversion Prompt?",
      "paragraphs": [
        "**TL;DR —** Ein **Bolt.new zu Next.js Conversion Prompt** beginnt damit, dass Sie Ihre **öffentliche Bolt-Vorschau-URL** in [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) einfügen. Sie erhalten eine AI-bereite Markdown-Zusammenfassung der sichtbaren Seite plus einen **optionalen Vollseiten-Screenshot**. Bearbeiten Sie eine Next.js App Router Stack-Zeile und fügen Sie sie dann in Cursor, Claude Code oder Copilot ein, um `app/layout.tsx` / `app/page.tsx` zu scaffolden. Kostenlos, keine Anmeldung. Falls die Erfassung fehlschlägt, funktioniert der **Text-Prompt trotzdem**.",
        "Dies ist **kein** Bolt-Quellcode-Exporter. LinkToPrompt liest **öffentlichen HTML-Code**, erstellt die Zusammenfassung mit OpenAI und überlässt die Code-Generierung Ihrem Agenten. Lovable-first Geschwister: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt). Any-URL App Router-Neuaufbau (keine Builder-Migration): [HTML zu Next.js Conversion Prompt](/blog/url-to-nextjs-prompt). Bolt Paste-inside-Builder-Pfad: [Klonen einer Website mit Bolt.new](/blog/clone-website-with-bolt)."
      ]
    },
    {
      "heading": "Wann sollten Sie eine Bolt.new Vorschau in den Next.js App Router migrieren?",
      "paragraphs": [
        "Bolt ist großartig für schnelle UI-Prototypen. Teams wollen oft als Nächstes ein **eigenes Repo**: App Router-Routen, gemeinsame Komponenten, CI und Deployment-Kontrolle auf Vercel oder anderswo. Export-Buttons und „Code herunterladen“-Optionen variieren je nach Builder und Plan; ein eingefrorener **seitenförmiger Prompt** hilft trotzdem, selbst wenn Sie bereits einige generierte Dateien haben.",
        "Nutzen Sie diesen Weg, wenn Ihnen wichtig ist, die **live Bolt-Vorschau genau nachzubilden** – Abschnittsreihenfolge, Labels, CTAs und Layout-Hinweise – in einem neuen oder bestehenden Next.js-Codebase. Überspringen Sie es, wenn die Demo nur in Bolt bleiben soll."
      ],
      "bullets": [
        "Sie haben eine öffentliche Bolt.new (oder ähnlichen Builder) Vorschau-URL",
        "Sie wollen Next.js App Router + TypeScript + Tailwind als Ziel-Stack",
        "Sie werden den Prompt vor dem Schreiben der Dateien durch einen Agenten bearbeiten",
        "Sie akzeptieren, dass Backends, Auth und versteckte JS-Logik nicht abgedeckt sind"
      ]
    },
    {
      "heading": "Wie wandeln Sie eine Bolt.new URL in einen Next.js Conversion Prompt um?",
      "paragraphs": [
        "**1. Veröffentlichen oder öffnen Sie die Vorschau.** Verwenden Sie eine öffentliche http(s)-URL, bei der wichtiger Text ohne Login sichtbar ist. Private Workspaces und localhost sind für LinkToPrompt nicht geeignet.",
        "**2. Generieren in LinkToPrompt.** Öffnen Sie [/#tool](/#tool), fügen Sie die Bolt-Vorschau-URL ein, wählen Sie **Rebuild this web app**, setzen Sie das Ziel-Tool auf **Cursor** (oder **generic**) und lassen Sie den optionalen Screenshot aktiviert, wenn Sie ein Bild anhängen möchten. Generieren, dann prüfen Sie auf fehlenden Hero-Text, falsche Navigationslabels oder störende Footer.",
        "**3. Für Next.js App Router bearbeiten.** Fügen Sie eine kurze Stack-Blockzeile voran, die `app/layout.tsx`, `app/page.tsx`, Server Components standardmäßig, Client Components nur für Interaktivität, Metadata API, TypeScript und Tailwind benennt. Listen Sie **Nicht-Ziele** auf: kein Auth, nur Mock-Daten, keine erfundenen Statistiken oder Testimonials.",
        "**4. Scaffolden im Agenten.** Öffnen Sie in Cursor, Claude Code oder GitHub Copilot im Agentenmodus ein leeres (oder bestehendes) App Router-Repo. Fügen Sie den bereinigten Prompt ein und hängen Sie den Screenshot an, wenn das Tool Bilder akzeptiert. Fragen Sie zuerst nach einem Plan – Routen, Komponenten, Mock-Fixtures – dann nach der Implementierung.",
        "**5. Iterieren mit Checklisten-Diffs.** Vergleichen Sie Navigationslabels und CTA-Verben mit dem Prompt. Antworten Sie mit Abweichungen („Feature-Grid hat drei Karten, nicht vier“) statt mit „mach es näher dran“. Struktur zuerst; visuelle Feinabstimmung danach anhand des Screenshots."
      ],
      "bullets": [
        "Ein Bolt-Bildschirm oder Landing pro erstem App Router-Durchlauf",
        "Bearbeitetes Markdown im Repo (z.B. `reference/bolt-preview.md`)",
        "Screenshot optional; Text-Prompt ist Pflicht",
        "Akzeptanzkriterien vor Feinschliff-Durchläufen"
      ]
    },
    {
      "heading": "Wie sieht eine kopierbare Bolt.new → Next.js Prompt-Vorlage aus?",
      "paragraphs": [
        "Nachdem Sie den LinkToPrompt-Export generiert und gekürzt haben, fügen Sie eine Kopfzeile wie diese über den Rebuild-Abschnitten ein und erwähnen Sie die Datei im Agenten mit @:"
      ],
      "bullets": [
        "Ziel: Diese öffentliche Bolt-Vorschau als Next.js App Router + Tailwind neu aufbauen; nur Mock-Daten",
        "Stack: TypeScript; `app/layout.tsx` (Fonts, globales CSS, Chrome); `app/page.tsx` für diesen Bildschirm; Server Components standardmäßig; `'use client'` nur für Menüs/Formulare/Dialoge; Metadata API für Titel/Beschreibung aus diesem Brief",
        "Nicht-Ziele: Auth, Zahlungen, echte APIs, CMS, pixelgenaue Animation, erfundene Testimonials oder Metriken",
        "Referenz: Fügen Sie die LinkToPrompt Rebuild-Bereiche (Navigation, Hero, Abschnitte, CTAs, Footer) unter `## Reference spec` ein",
        "Tokens: Primär-/Sekundärfarbenrollen und Schriftfamilien, falls vorhanden; sonst unbekannt vermerken",
        "Akzeptanz: Abschnittsreihenfolge stimmt; H1 und primäre CTA-Strings stimmen überein; keine erfundenen Statistiken"
      ]
    },
    {
      "heading": "Worin unterscheidet sich Bolt → Next.js von Lovable → Next.js oder HTML → Next.js?",
      "paragraphs": [
        "Der LinkToPrompt-Export ist dieselbe Art von eingefrorener Zusammenfassung. Der Unterschied liegt darin, **von welcher URL Sie starten** und wie Sie die Migration formulieren. Nur Fakten zum Prozess – keine Rankings."
      ],
      "table": {
        "headers": [
          "Anleitung",
          "Typische Quell-URL",
          "Primäre Anfrage",
          "Verwandter Beitrag"
        ],
        "rows": [
          [
            "Bolt.new → Next.js",
            "Öffentliche Bolt-Vorschau / Deploy-URL",
            "Builder-Vorschau in ein eigenes App Router-Repo migrieren",
            "Diese Anleitung"
          ],
          [
            "Lovable.dev → Next.js",
            "Öffentliche Lovable-Vorschau-URL",
            "Gleiches Migrationsmuster; Lovable-first Formulierung",
            "Lovable.dev zu Next.js"
          ],
          [
            "HTML → Next.js (jede URL)",
            "Jede öffentliche Marketing-/Dokumentations-URL",
            "App Router-Neuaufbau-Zusammenfassung aus öffentlichem HTML (nicht builder-spezifisch)",
            "HTML zu Next.js Conversion Prompt"
          ],
          [
            "Klonen innerhalb Bolt",
            "Wettbewerber- oder Referenzseiten-URL",
            "Bleiben in Bolt.new und bauen Abschnitte dort neu auf",
            "Klonen einer Website mit Bolt.new"
          ]
        ]
      }
    },
    {
      "heading": "Was sind die ehrlichen Grenzen dieses Conversion-Workflows?",
      "paragraphs": [
        "LinkToPrompt beschreibt die **sichtbare öffentliche Seite**. Es exportiert **nicht** den Bolt-Projektquellcode, Server-Aktionen, Datenbankschemata oder proprietäre Builder-Konfigurationen. Es führt keine JavaScript-lastigen Shells vollständig aus; SPAs werden nur dünn extrahiert – bevorzugen Sie eine Marketing- oder Dokumentations-URL oder fügen Sie fehlende Bereiche manuell hinzu.",
        "Der optionale Vollseiten-Screenshot dient nur der visuellen Orientierung. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet; OpenAI verarbeitet den extrahierten HTML-Inhalt für den Text-Prompt. LinkToPrompt speichert URLs, Prompts oder Screenshots nicht serverseitig.",
        "Urheberrechte, Marken und Trade Dress bleiben bestehen. Bauen Sie mit Ihrer eigenen Produktidentität neu auf, es sei denn, Sie haben Rechte an der Referenz-UI und dem Text."
      ]
    },
    {
      "heading": "Welche verwandten Workflows passen zu einem Bolt zu Next.js Prompt?",
      "paragraphs": [
        "Starten Sie bei [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool). Lovable-Geschwister: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt). Any-URL App Router: [HTML zu Next.js](/blog/url-to-nextjs-prompt). Bleiben in Bolt: [Klonen mit Bolt.new](/blog/clone-website-with-bolt). Cursor-Gewohnheiten: [Klonen mit Cursor](/blog/clone-website-with-cursor). Spezifikations-Abbruchbedingungen: [Prompt Engineering für AI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Mehr im [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Was ist ein Bolt.new zu Next.js Conversion Prompt?",
      "answer": "Es ist eine AI-bereite Markdown-Zusammenfassung einer öffentlichen Bolt-Vorschauseite – erzeugt durch Einfügen der Live-URL in LinkToPrompt – plus ein optionaler Vollseiten-Screenshot. Sie fügen diese Zusammenfassung in Cursor oder einen anderen Agenten ein und bitten ihn, Next.js App Router + Tailwind zu scaffolden. Es ist kein Download des privaten Bolt-Quellcodes."
    },
    {
      "question": "Wie bekomme ich einen Bolt zu Next.js Conversion Prompt?",
      "answer": "Veröffentlichen oder öffnen Sie die öffentliche Bolt-Vorschau-URL, fügen Sie sie in LinkToPrompt mit Rebuild-Modus ein, kopieren Sie das Markdown, fügen Sie eine Next.js App Router + TypeScript + Tailwind Stack-Zeile (layout.tsx, page.tsx, Server vs Client, Metadata API) voran, dann fügen Sie es in Cursor, Claude Code oder Copilot ein und bitten um einen Plan vor den Dateien."
    },
    {
      "question": "Kann LinkToPrompt meinen Bolt.new Quellcode exportieren?",
      "answer": "Nein. Es holt öffentlichen HTML-Code und generiert einen AI-bereiten Text-Prompt (plus optionalen Vollseiten-Screenshot). Ihr Coding-Agent nutzt diese Zusammenfassung, um Next.js zu scaffolden – er erhält nicht die privaten Projektdateien des Builders."
    },
    {
      "question": "Muss der Screenshot gelingen, um Bolt zu Next.js zu konvertieren?",
      "answer": "Nein. Der Text-Prompt wird unabhängig erzeugt. Fügen Sie den Vollseiten-Screenshot hinzu, wenn verfügbar, für Abstände und visuelles Gewicht; falls die Erfassung fehlschlägt, arbeiten Sie mit dem Markdown weiter und notieren visuelle Lücken selbst."
    },
    {
      "question": "Worin unterscheidet sich das von den Lovable zu Next.js oder HTML zu Next.js Anleitungen?",
      "answer": "Diese Anleitung startet von einer Bolt.new Vorschau-URL und zielt auf App Router Migration ab. Die Lovable-Anleitung ist Lovable-first mit derselben Idee. Die HTML zu Next.js Anleitung gilt für jede öffentliche Website-URL, wenn Sie keine spezifische Builder-Vorschau migrieren."
    },
    {
      "question": "Wird dadurch Auth, Datenbanken oder API-Routen von Bolt nachgebildet?",
      "answer": "Nein. Der Prompt beschreibt, was auf der öffentlichen Seite sichtbar ist. Listen Sie Nicht-Ziele auf (kein Auth, nur Mock-Daten), damit der Agent kein halbes Backend erfindet. Echte Daten werden in einem späteren Durchlauf angebunden."
    },
    {
      "question": "Funktioniert das auch für Lovable und v0 Vorschauen?",
      "answer": "Ja. Jede öffentliche Vorschau-URL kann auf dieselbe Weise eingefügt werden. Bevorzugen Sie die Lovable-spezifische Anleitung, wenn Ihre Formulierungen und Schlüsselwörter Lovable-first sind; verwenden Sie diese Anleitung, wenn Bolt.new die Quelle ist."
    }
  ]
};

export default translation;
