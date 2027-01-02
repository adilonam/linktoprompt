import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "HTML-zu-Next.js-Konvertierungsaufforderung (kostenlos)",
  "description": "Erhalten Sie eine HTML-zu-Next.js-Konvertierungsaufforderung von einer beliebigen öffentlichen URL – App Router-Dateien, Server vs. Client, Metadaten – sowie optional einen ganzseitigen Screenshot. Kostenloses Tool.",
  "readingTime": "13 Min.",
  "sections": [
    {
      "heading": "TL;DR: Was ist eine HTML-zu-Next.js-Konvertierungsaufforderung von einer URL?",
      "paragraphs": [
        "**TL;DR —** Ein **HTML to Next.js conversion prompt** wandelt die extrahierten HTML-Signale einer öffentlichen Seite in einen Next.js App Router-Rebuild-Brief um – `app/layout.tsx`, `app/page.tsx`, Server vs. Client Components, Metadata API, Tailwind-Token – plus eine optionale Ganzseite Screenshot. Fügen Sie die URL bei [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) ein, wählen Sie **Rebuild this web app** und/oder **Copy the design**, generieren Sie, fragen Sie dann Cursor, v0, Claude Code, Lovable, Bolt oder GitHub Copilot für das App Router-Gerüst. Kostenlos, kein Login. Wenn der Screenshot nicht verfügbar ist, wird der **text prompt still works**.",
        "Die Migration eines **Lovable/Bolt/v0 preview** in App Router ist ein anderer Leitfaden: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new zu Next.js](/blog/bolt-to-nextjs-prompt). Generisches React + Tailwind ohne App Router-Konventionen: [URL zu React & Tailwind Prompt](/blog/url-to-tailwind-react-prompt). shadcn-erste Zuordnung: [URL zu shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "Wie schreibt man eine HTML-zu-Next.js-Konvertierungsaufforderung von einer Website-URL aus?",
      "paragraphs": [
        "Die meisten „Dies in Next.js neu erstellen“-Chats schlagen fehl, wenn Sie nur eine nackte URL einfügen. Das Modell erfindet Routen, erfindet Kopien und überspringt App Router-Grenzen. Ein LinkToPrompt-Export friert **what the public HTML actually shows** ein – Navigationsbeschriftungen, Überschriftenreihenfolge, CTA-Verben und Designhinweise –, sodass Sie jedes Band den `layout.tsx` / `page.tsx` / fokussierten Komponenten zuordnen können, anstatt zu raten.",
        "Öffnen Sie [LinkToPrompt](https://www.linktoprompt.com/en). Fügen Sie ein **public http(s) URL** ein, wo die Struktur im ursprünglichen HTML angezeigt wird (Marketingseiten und -dokumente funktionieren normalerweise besser als umfangreiche, vom Client gerenderte Shells). Bevorzugen Sie **Rebuild this web app** für die Reihenfolge der Abschnitte und CTAs; Fügen Sie **Copy the design** hinzu, wenn Sie Farb-/Typ-/Abstandsrollen benötigen, die als Tailwind-Design-Tokens oder CSS-Variablen ausgedrückt werden sollen.",
        "Generieren Sie, überfliegen Sie den Markdown, korrigieren Sie Produktnamen und laden Sie den optionalen ganzseitigen Screenshot herunter. Stellen Sie eine Stapelzeile voran: „Next.js App Router, TypeScript, Tailwind CSS. Bevorzugen Sie standardmäßig Server Components; fügen Sie `'use client'` nur für Interaktivität hinzu. Verwenden Sie Metadata API für Titel/Beschreibung.“ Produktfluss: [Wie es funktioniert](/how-it-works)."
      ],
      "bullets": [
        "Eine öffentliche URL/ein Bildschirm pro erstem App Router-Durchgang",
        "Wiederaufbau für Regionen; Design für Token, die Sie Tailwind/`@theme` zuordnen",
        "Benennen Sie `app/layout.tsx`, `app/page.tsx` und Komponentendateien im Stack-Header",
        "Hängen Sie den ganzseitigen Screenshot an, wenn das Tool Bilder akzeptiert"
      ]
    },
    {
      "heading": "Wonach sollte eine HTML-zu-Next.js-Konvertierungsaufforderung den Codierungsagenten fragen?",
      "paragraphs": [
        "Nachdem Sie das LinkToPrompt-Briefing erhalten haben, teilen Sie dem Programmierer mit, welche App Router-Teile produziert werden sollen. Behalten Sie die Frage **architecture-shaped** bei – Dateigrenzen und Rendering-Regeln – und keine erfundenen Produktansprüche.",
        "Ein praktischer Header sieht so aus: Root `app/layout.tsx` (Schriftarten, globales CSS, Shared Chrome), `app/page.tsx` für den Bildschirm, Server Components standardmäßig, Client Components nur für Menüs/Formulare/Dialoge und `export const metadata` (oder `generateMetadata`), ausgerichtet auf den Seitentitel/die Beschreibung im Briefing. Ordnen Sie die Farb-/Typ-/Abstandsrollen im Designmodus vor dem Polieren den Tailwind-Dienstprogrammen oder Design-Tokens zu.",
        "Für Cursor-Dateigewohnheiten: [Klonen Sie eine Website mit Cursor](/blog/clone-website-with-cursor). Für v0 → Next.js-Export: [Klonen Sie eine Website mit v0](/blog/clone-website-with-v0). Spec-Stop-Bedingungen: [Prompt Engineering für AI-Codierungstools](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = gemeinsam genutzte Shell; `page.tsx` = die Zusammensetzung dieses Bildschirms",
        "Server Components Standard; Client Components nur für Interaktivität",
        "Metadata API für Titel/Beschreibung aus dem eingefrorenen Brief",
        "Nur Scheindaten; Keine Authentifizierung oder Live-APIs beim ersten Durchgang"
      ]
    },
    {
      "heading": "HTML-zu-Next.js-Konvertierungsaufforderung (Vorlage kopieren und einfügen)",
      "paragraphs": [
        "Verwenden Sie dies als wiederverwendbares **HTML to Next.js conversion prompt**, nachdem Sie den LinkToPrompt-Export bereinigt haben. Fügen Sie den Block in Cursor, Claude Code, GitHub Copilot, v0, Lovable oder Bolt ein und hängen Sie dann den optionalen ganzseitigen Screenshot an, wenn das Tool Bilder akzeptiert.",
        "**Goal** – Konvertieren Sie den Referenzbildschirm in eine Next.js App Router-Demo mit Scheindaten. Abschnittsreihenfolge und primäre CTA-Beschriftungen aus der Referenzspezifikation abgleichen. Erfinden Sie keine Preise, Erfahrungsberichte, Bewertungen, Kennzahlen oder Auszeichnungen.",
        "**Reference spec** – Fügen Sie hier den bereinigten LinkToPrompt Rebuild-Markdown (und optionalen Design-Markdown) ein. Behandeln Sie es als normativ für Bezeichnungen, Hierarchie und CTA-Verben.",
        "**Visual reference** – Wenn ein ganzseitiger Screenshot angehängt ist, verwenden Sie ihn nur für Abstand, Ausrichtung und visuelle Gewichtung. Bevorzugen Sie Textzeichenfolgen aus dem Markdown, wenn sie nicht mit den OCR-Vermutungen übereinstimmen.",
        "**Stack** – Next.js App Router, TypeScript, Tailwind CSS. Root `app/layout.tsx` für Schriftarten, globales CSS und Shared Chrome. `app/page.tsx` für diesen Bildschirm. Bevorzugen Sie standardmäßig Server Components; Fügen Sie `'use client'` nur für Menüs, Formulare, Dialoge oder andere Interaktivität hinzu. Verwenden Sie `next/image` für Bilder und `next/link` für die interne Navigation. Ordnen Sie die Farb-/Typ-/Abstandsrollen im Designmodus Tailwind-Dienstprogrammen oder Design-Tokens zu.",
        "**Metadata** – Fügen Sie `export const metadata` (oder `generateMetadata`) hinzu, damit Titel/Beschreibung mit dem eingefrorenen Brief übereinstimmen. Erfinden Sie keine SEO-Behauptungen, die nicht in der Eingabeaufforderung enthalten sind.",
        "**Non-goals** – Keine Authentifizierung, keine Live-APIs, keine Zahlungen, kein Kopieren von Logos Dritter oder markenrechtlich geschützten Wortmarken in die Benutzeroberfläche.",
        "**Process** – (1) Dateien und Komponenten skizzieren, (2) Struktur `layout.tsx` / `page.tsx` implementieren und kopieren, (3) `next/link` + `next/image` verbinden, (4) Abstände an den Screenshot anpassen, falls vorhanden, (5) Abweichungen stoppen und anhand der Akzeptanzliste zusammenfassen.",
        "**Acceptance checklist** – Primäre Navigationsbeschriftungen entsprechen der Spezifikation; Held H1 und primärer CTA stimmen mit der Spezifikation überein; Abschnittsanzahl und Reihenfolge stimmen überein; Server Components standardmäßig mit Client-Inseln nur dort, wo sie benötigt werden; keine erfundenen Statistiken oder Erfahrungsberichte; Nur eigenes Branding."
      ],
      "bullets": [
        "Fügen Sie LinkToPrompt Markdown unter Referenzspezifikation ein, bevor Sie nach Dateien fragen",
        "Benennen Sie `app/layout.tsx`, `app/page.tsx`, `next/image` und `next/link` im Stack-Header",
        "Zuerst die Struktur, dann der optische Schliff",
        "Eine öffentliche URL/ein Bildschirm pro erstem Conversion-Durchgang"
      ]
    },
    {
      "heading": "Wie führen Sie die Konvertierung in drei kurzen Schritten durch?",
      "paragraphs": [
        "**1. Freeze the page.** Generieren Sie einen Rebuild-Export (+ optionales Design) von einer öffentlichen URL in [LinkToPrompt](https://www.linktoprompt.com/en), bearbeiten Sie Produktnamen und laden Sie den Screenshot herunter, falls verfügbar.",
        "**2. Paste the template.** Fügen Sie den obigen Block zum Kopieren und Einfügen in Ihr Codierungstool ein, fügen Sie den bereinigten Markdown unter „Referenzspezifikation“ ein und hängen Sie den Screenshot an, wenn das Tool Bilder akzeptiert.",
        "**3. Check acceptance.** Bestätigen Sie Navigationsbeschriftungen, H1-, CTA-Verben und Abschnittsreihenfolge anhand der Eingabeaufforderung, bevor Sie einen Polnischdurchgang durchführen. Erweitern Sie Stoppbedingungen mit [Prompt Engineering für KI-Codierungstools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "HTML-zu-Next.js-Konvertierungsaufforderung vs. Lovable.dev zu Next.js – welche Anleitung?",
      "paragraphs": [
        "Wenn Sie nach einem **HTML to Next.js conversion prompt** gesucht haben, ist diese Seite der richtige Ausgangspunkt: Fügen Sie **any public website URL** in [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) ein, frieren Sie den öffentlichen HTML-Code in einem Rebuild-Brief ein (+ optionaler ganzseitiger Screenshot) und fragen Sie dann Ihren Programmieragenten nach einem App Router Gerüst (`layout.tsx`, `page.tsx`, Server vs. Client Components, Metadata API).",
        "Wenn Sie nach einem **Lovable.dev to Next.js conversion prompt**-Pfad (oder einem Bolt/v0-Vorschaupfad → App Router-Pfad) gesucht haben, verwenden Sie stattdessen die speziellen Migrationshandbücher: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt) und [Bolt.new zu Next.js](/blog/bolt-to-nextjs-prompt). Diese beginnen mit einem **builder preview URL**, das Sie bereits veröffentlicht haben; Dieser Leitfaden beginnt mit einer normalen öffentlichen Marketing-/Dokumenten-/Produkt-URL, die kein Lovable/Bolt/v0-Export ist.",
        "In beiden Fällen liest LinkToPrompt nur **public HTML**, erstellt die Textaufforderung mit OpenAI und kann einen optionalen Screenshot anzeigen, der **not** an OpenAI gesendet wird. Zuerst im Baukasten bleiben? Siehe [Website bis Lovable, Bolt oder v0 Eingabeaufforderung](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Jede öffentliche HTML-URL → diese Anleitung zur Konvertierung von HTML in Next.js",
        "Lovable/Bolt/v0 Vorschau-URL → Lovable oder Bolt bis Next.js Anleitungen",
        "In beiden Fällen das gleiche LinkToPrompt-Tool: URL einfügen → Eingabeaufforderung (+ optionaler Screenshot)",
        "Kostenlos, kein Login; Die Textaufforderung funktioniert weiterhin, wenn die Screenshot-Aufnahme fehlschlägt"
      ]
    },
    {
      "heading": "Wie ändert HTML/CSS vs. React + Tailwind vs. Next.js App Router die Eingabeaufforderung?",
      "paragraphs": [
        "Der LinkToPrompt-Export ist derselbe eingefrorene Brief. Der Unterschied ist Ihr **stack header and file map**. Die folgende Tabelle listet **architecture facts only** auf – keine Rankings, Benchmarks oder erfundene Leistungsansprüche."
      ],
      "table": {
        "headers": [
          "Zielstapel",
          "Typischer Datei-/Ausgabefokus",
          "Was die Eingabeaufforderung hervorheben sollte",
          "Zugehöriger LinkToPrompt-Leitfaden"
        ],
        "rows": [
          [
            "Statisches HTML und CSS",
            "Einzelseiten-Markup + Stylesheet",
            "Orientierungspunkte, Klassenbenennung, keine Framework-Laufzeit",
            "URL zur HTML- und CSS-Eingabeaufforderung"
          ],
          [
            "Reagieren + Tailwind (generisch)",
            "Komponenten + Dienstprogrammklassen",
            "Komponentenbaum, Requisiten, Scheindaten; Framework-agnostisch",
            "URL zur Reaktions- und Tailwind-Eingabeaufforderung"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, Server/Client-Aufteilung, Metadaten",
            "Routensegment, RSC-Standardeinstellungen, Metadaten, Tailwind-Tokens",
            "Diese Anleitung (HTML-zu-Next.js-Konvertierungsaufforderung)"
          ],
          [
            "Lovable/Bolt/v0 Vorschau → Next.js",
            "Migrieren Sie eine Builder-Vorschau-URL nach App Router",
            "Öffentliche Vorschau-URL als Quelle; dann App Router Gerüst",
            "Lovable.dev bis Next.js"
          ]
        ]
      }
    },
    {
      "heading": "Wann sollten Sie den optionalen ganzseitigen Screenshot anhängen?",
      "paragraphs": [
        "Textsperren **labels, hierarchy, and token roles**. Ein ganzseitiger Screenshot sperrt **visual weight** – luftige vs. dichte, feste vs. flüssige Breite, Hero-Crop, Kartendichte. Hängen Sie das Bild an, wenn das Codierungstool multimodale Eingaben akzeptiert.",
        "**Cursor / Claude Code / GitHub Copilot:** Speichern Sie `references/page-spec.md` und `references/page.png`, erwähnen Sie beide mit @, erfordern Sie App Router-Dateipfade und Tailwind-Dienstprogramme sowie Akzeptanzprüfungen anhand von Eingabeaufforderungsbezeichnungen.",
        "**v0 / Lovable / Bolt:** Fügen Sie eine Short-Stack-Linie + einen zugeschnittenen Rebuild/Design-Block ein; Hängen Sie das Bild an. Fragen Sie nach einem Bildschirm. Wenn die Aufnahme fehlschlägt, fahren Sie mit der Textaufforderung fort – LinkToPrompt blockiert niemals die Generierung bei erfolgreichem Screenshot.",
        "Screenshots werden über einen Server-Proxy zur Anzeige und zum Herunterladen erfasst; Sie werden von **not** von LinkToPrompt an OpenAI gesendet. Kopplungshinweise: [Screenshot zur Aufforderung zum Neuaufbau der Website](/blog/screenshot-to-prompt-website-rebuild). Kostenlose Aufnahmeoptionen: [Miniaturansicht der Website und Screenshot der Startseite](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Wo liegen die Grenzen der HTML-basierten URL-Extraktion?",
      "paragraphs": [
        "LinkToPrompt liest nur **public HTML** und führt JavaScript-lastige Seiten nicht vollständig aus. SPAs, Paywall-Apps und Dashboards, die nur auf die Anmeldung beschränkt sind, können nur in geringem Umfang extrahiert werden. Bevorzugen Sie eine statische Marketing-URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie zur Eingabe von App Router-Dateien aufgefordert werden.",
        "OpenAI verarbeitet extrahierten HTML-Inhalt, um die Textaufforderung zu generieren. Optionale Screenshots dienen nur der Anzeige/dem Download und werden nicht von LinkToPrompt an OpenAI gesendet. Das Produkt speichert serverseitig keine URLs, Eingabeaufforderungen oder Screenshots. Die Generierung ist pro IP ratenbegrenzt.",
        "Benötigen Sie shadcn-Grundelemente zusätzlich zu App Router? Siehe [URL zu shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Bevorzugen Sie einen generischen Reaktionsbaum ohne Benennung von Next.js-Routen? Siehe [URL zum Reagieren & Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Welche zugehörigen Workflows passen zu dieser Konvertierungsaufforderung?",
      "paragraphs": [
        "Beginnen Sie bei [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool). Produkttour: [So funktioniert es](/how-it-works). Builder-Vorschau → App Router: [Lovable bis Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new bis Next.js](/blog/bolt-to-nextjs-prompt). Landing-Builder: [Landingpage-Eingabeaufforderung von einer URL](/blog/landing-page-prompt-from-url). Cursor: [Klonen mit Cursor](/blog/clone-website-with-cursor). Mehr zum [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Was ist eine HTML-zu-Next.js-Konvertierungsaufforderung?",
      "answer": "Es handelt sich um einen strukturierten Umbauauftrag – der normalerweise von einer öffentlichen URL über LinkToPrompt gestartet wird –, der ein KI-Codierungstool nach einem Next.js App Router-Gerüst (layout.tsx, page.tsx, Server vs. Client Components, Metadata API, Tailwind) basierend auf extrahiertem öffentlichem HTML sowie einem optionalen ganzseitigen Screenshot fragt."
    },
    {
      "question": "Wie verwandle ich eine Website-URL in eine Next.js App Router-Eingabeaufforderung?",
      "answer": "Fügen Sie eine öffentliche URL in LinkToPrompt ein, generieren Sie eine Rebuild- und/oder Design-Eingabeaufforderung sowie einen optionalen ganzseitigen Screenshot, stellen Sie eine Next.js App Router + TypeScript + Tailwind-Stack-Zeile voran (layout.tsx, page.tsx, Server vs Client Components, Metadata API) und fügen Sie sie dann ein in Cursor, v0, Claude Code, Lovable, Bolt oder GitHub Copilot."
    },
    {
      "question": "Was ist LinkToPrompt?",
      "answer": "LinkToPrompt ist ein kostenloses Web-Tool, das jede öffentliche Website-URL in eine KI-fähige Textaufforderung (häufig einschließlich strukturierter Designsystemdetails) sowie optional in einen ganzseitigen Screenshot umwandelt. Es ist keine Anmeldung erforderlich und es werden keine URLs, Eingabeaufforderungen oder Screenshots serverseitig gespeichert."
    },
    {
      "question": "Wie unterscheidet sich das von den Anleitungen Lovable zu Next.js oder React + Tailwind?",
      "answer": "Dieser Leitfaden beginnt mit einer beliebigen öffentlichen Website-URL und zielt auf Next.js App Router-Konventionen ab (eine Aufforderung zur Konvertierung von HTML in Next.js). Die Anleitung Lovable zu Next.js ist speziell für die Migration einer Lovable/Bolt/v0-Vorschau-URL gedacht. Der React + Tailwind-Leitfaden bleibt Framework-unabhängig in Bezug auf Routing und Metadaten."
    },
    {
      "question": "Ich habe nach einer Aufforderung zur Konvertierung von Lovable.dev zu Next.js gesucht – ist das die richtige Seite?",
      "answer": "Verwenden Sie diese Seite für eine Aufforderung zur Konvertierung von HTML in Next.js von einer beliebigen öffentlichen Website-URL. Für eine Lovable.dev (oder Bolt/v0) Vorschau-URL, die Sie bereits veröffentlicht haben, verwenden Sie stattdessen die speziellen Anleitungen Lovable bis Next.js oder Bolt bis Next.js. Beide Workflows starten in LinkToPrompt im Homepage-Tool."
    },
    {
      "question": "Benötige ich den ganzseitigen Screenshot für einen Next.js-Neuaufbau?",
      "answer": "Nein. Die Textaufforderung wird selbst aus öffentlichem HTML generiert. Der optionale Screenshot hilft bei Abstand und visueller Gewichtung. Wenn die Erfassung fehlschlägt, fahren Sie mit der Textaufforderung fort."
    },
    {
      "question": "Sollte ich das Design für Next.js App Router neu erstellen oder kopieren verwenden?",
      "answer": "Verwenden Sie „Neu erstellen“ für die Abschnittsreihenfolge, Orientierungspunkte und CTAs, die Sie Seiten- und Komponentendateien zuordnen. Verwenden Sie „Kopieren Sie das Design“ für Farb-, Typ- und Abstandsrollen, die Sie Tailwind Design-Tokens oder CSS-Variablen zuordnen möchten. Viele Teams führen beides in einer Referenzdatei zusammen."
    },
    {
      "question": "Funktioniert dies auf einem JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seite JavaScript nicht vollständig aus, sodass SPAs möglicherweise nur dünn extrahieren. Bevorzugen Sie eine statischere öffentliche URL oder fügen Sie fehlende Regionen manuell hinzu, bevor Sie dazu aufgefordert werden."
    },
    {
      "question": "Kann ich die neu erstellte Benutzeroberfläche mit dem Branding der Referenzseite versenden?",
      "answer": "Nein. Nutzen Sie den Workflow für Struktur und Hierarchie für Ihr eigenes Projekt oder zum Lernen. Ersetzen Sie Logos, Markenzeichen und unverwechselbare Markenwerte, es sei denn, Sie haben die entsprechende Erlaubnis."
    },
    {
      "question": "Was sollte eine HTML-zu-Next.js-Konvertierungsaufforderung enthalten?",
      "answer": "Ein klarer App Router-Stack-Header (layout.tsx, page.tsx, Server vs. Client Components, Metadata API), Next/Image- und Next/Link-Erwartungen, Tailwind oder Theme-Token-Mapping, Nichtziele (keine Authentifizierungs-/Live-APIs), der bereinigte LinkToPrompt-Referenz-Markdown und eine Akzeptanz-Checkliste, die mit den Labels in diesem Brief verknüpft ist."
    },
    {
      "question": "Sollte ich im ersten Konvertierungsdurchgang next/image und next/link verwenden?",
      "answer": "Ja, wenn das Codierungstool ein echtes App Router-Gerüst generiert. Fragen Sie nach „next/image“ für Bitmap-Assets und „next/link“ für interne Routen, damit der erste Durchgang den Next.js-Konventionen statt den rohen img/a-Tags folgt – es sei denn, Sie erstellen absichtlich nur statisches HTML als Prototyp."
    },
    {
      "question": "Wie unterscheidet sich die Copy-Paste-Vorlage vom einfachen Einfügen einer URL in Cursor?",
      "answer": "Eine bloße URL überlässt es dem Modell, Routen zu erfinden und zu kopieren. Die Vorlage friert öffentliche HTML-Beschriftungen von LinkToPrompt ein, benennt App Router-Dateien und legt Akzeptanzprüfungen fest, sodass der Agent einen Bildschirm neu aufbaut, anstatt eine mehrseitige App zu erraten."
    }
  ]
};

export default translation;
