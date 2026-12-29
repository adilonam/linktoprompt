import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website zu PRD: Produktspezifikations-Prompt für KI-Entwickler",
  "description": "Website zu PRD: Verwandle jede öffentliche Web-App-URL in einen Produktspezifikations-Prompt plus optionalen Screenshot – Stories, Anforderungen und Akzeptanzkriterien für KI-Entwickler.",
  "readingTime": "12 Min.",
  "sections": [
    {
      "heading": "Kurze Antwort: Website zu PRD von einer öffentlichen URL",
      "paragraphs": [
        "Ein **Website zu PRD**-Workflow verwandelt eine öffentliche Web-App- oder Marketing-URL in einen **Produktspezifikations-Prompt** – Problemstellung, Nutzer, Jobs-to-be-done, Bildschirmanforderungen, Datenfelder und Akzeptanzkriterien – bevor du eine KI mit dem Schreiben von Code beauftragst. Füge die URL bei [LinkToPrompt](https://www.linktoprompt.com/) (oder [dem Homepage-Tool](/#tool)) ein, generiere einen KI-bereiten Textprompt plus einen **optionalen Vollseiten-Screenshot** und forme diesen Export dann in ein PRD um, das der Entwickler umsetzen kann. Falls die Erfassung fehlschlägt, funktioniert der **Textprompt trotzdem**.",
        "Dies ist nicht dasselbe wie ein Pixel-Rebuild-Briefing. Rebuild-Guides fixieren Labels und Layout für UI-Kloning; ein PRD fixiert die **Produktabsicht** – für wen es ist, was funktionieren muss und was nicht zum Umfang gehört – damit Cursor, Claude, Copilot, Lovable, Bolt oder v0 nicht allein aus einem hübschen Screenshot Funktionen erfinden.",
        "Beginne mit den Grundlagen der Extraktion in [Wie man eine Website in einen KI-Prompt verwandelt](/blog/turn-website-into-ai-prompt). Bevorzugst du eine Strukturanalyse vor den Anforderungen? Siehe [Wie man eine Website mit KI rückentwickelt](/blog/reverse-engineer-website-with-ai). Wenn du bereit bist, die UI zu programmieren, fahre fort mit [Web-App-Klon: Kopiere jede UI mit KI](/blog/clone-web-app-ui-with-ai), [Wie man eine Website mit Cursor klont](/blog/clone-website-with-cursor) oder [Website zu Lovable, Bolt & v0 Prompt](/blog/website-to-lovable-bolt-v0-prompt). Spezifikationsdisziplin nach dem PRD: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Wann ein PRD-Prompt einem Rebuild-Prompt überlegen ist",
      "paragraphs": [
        "Verwende einen **Produktspezifikations-Prompt**, wenn die Live-Seite eine Referenz für *was das Produkt tut* ist, nicht ein Design, das du Pixel für Pixel nachbilden musst. Typische Fälle: Wettbewerbsanalyse für deine eigene Roadmap, Umwandlung einer Wettbewerber-Marketingseite in Backlog-Stories oder Briefing eines KI-Entwicklers, bevor du einen Stack auswählst.",
        "Bleibe bei einem Rebuild oder Design-Export, wenn die Genauigkeit von Layout, CTAs und visueller Hierarchie das Ziel ist – diese Wege werden in [Landing Page Prompt für KI-Coding-Tools](/blog/rebuild-landing-page-prompt) und [Website-Farben und Schriftarten mit KI kopieren](/blog/copy-website-design-system-ai) behandelt.",
        "Ehrliche Produktgrenzen gelten weiterhin: LinkToPrompt liest nur **öffentlichen HTML-Code**, führt JavaScript-lastige Apps nicht vollständig aus und speichert keine URLs, Prompts oder Screenshots serverseitig. Bevorzuge eine öffentliche Marketing-, Preis- oder Dokumentations-URL, bei der der Text im initialen Dokument erscheint."
      ],
      "bullets": [
        "PRD zuerst: unklarer Umfang, viele Stakeholder oder Greenfield-Rebuild in deiner Marke",
        "Rebuild zuerst: ein Bildschirm, Abschnittsreihenfolge und Labels genau anpassen",
        "Design zuerst: Tokens und visuelle Rollen ohne vollständige Produktsprache",
        "Bearbeite den LinkToPrompt-Export immer, bevor du ihn als PRD bezeichnest"
      ]
    },
    {
      "heading": "Schritt 1: Erstelle das Seiten-Briefing (+ optionaler Screenshot)",
      "paragraphs": [
        "Öffne [/#tool](/#tool). Füge eine **öffentliche http(s)-URL** ein. Wähle **Rebuild**, wenn du Regionen, CTAs und feldähnliche Labels möchtest; wähle **Context**, wenn du hauptsächlich lesbaren Text für die Recherche brauchst. Setze das Ziel-Tool auf den Entwickler, den du als Nächstes briefen willst (Cursor, Lovable, Bolt, v0, ChatGPT, Claude oder generisch).",
        "Generiere und überfliege dann das Markdown: Korrigiere Produktnamen, lösche störende Fußzeilen-/Rechtstexte und notiere fehlende Regionen, die clientseitig gerendert wurden. Lade den optionalen Vollseiten-Screenshot herunter, wenn er erscheint – füge ihn später als visuelle Orientierung hinzu, nicht als Ersatz für Anforderungen. Screenshots werden von LinkToPrompt nicht an OpenAI gesendet.",
        "Für eine Produkt-Tour von fetch → extract → generate siehe [Wie es funktioniert](/how-it-works). Für kostenlose Alternativen zur Erfassung siehe [Kostenloser Vollseiten-Website-Screenshot von jeder URL](/blog/full-page-website-screenshot-free)."
      ],
      "bullets": [
        "Eine URL / ein primärer Bildschirm pro erstem PRD-Durchlauf",
        "Bearbeitetes Markdown ist die Quelle der Wahrheit; die Live-Seite kann sich morgen ändern",
        "Screenshot optional; Textprompt ist für das PRD-Skelett erforderlich"
      ]
    },
    {
      "heading": "Schritt 2: Forme den Export in ein PRD-Skelett um",
      "paragraphs": [
        "Behalte die LinkToPrompt-Abschnitte als **Belege** bei und schreibe dann den oberen Teil des Dokuments als Produktspezifikation um. Ein verlässliches Skelett sieht so aus:"
      ],
      "bullets": [
        "Problem: ein Absatz zum Nutzerproblem, das die Seite impliziert",
        "Nutzer & Jobs: wer hier landet und was er zu erledigen versucht",
        "Im Umfang / außerhalb des Umfangs: Bildschirme, Authentifizierung, Zahlungen, Admin – sei explizit",
        "Funktionale Anforderungen: nummerierte Verhaltensweisen, abgeleitet von CTAs, Formularen und Navigation",
        "Inhalt & Daten: Felder, Listen, Leerstates, nur Mock-Daten",
        "Nicht-funktional: Stack, Barrierefreiheit, responsive Breakpoints, die dir wichtig sind",
        "Akzeptanzkriterien: Checklisten-Strings, die an den Prompt gebunden sind (keine erfundenen Metriken)",
        "Referenz: bereinigtes LinkToPrompt-Markdown + optionaler Screenshot-Hinweis"
      ]
    },
    {
      "heading": "Schritt 3: Schreibe Anforderungen, die KI-Entwickler umsetzen können",
      "paragraphs": [
        "Übersetze sichtbare UI in **testbare Anforderungen**, nicht in vage Eindrücke. „Primärer CTA startet Testversion“ wird zu „Primärer Button-Label entspricht dem Referenztext; Klick öffnet `/signup`-Stub mit Mock-Erfolg.“ Formulare werden zu Feldlisten: Name, Typ, Pflichtfeld, Validierungshinweis.",
        "Erfinde keine sozialen Beweise: Wenn die Referenz Testimonials oder Statistiken zeigt, die du nicht ausliefern wirst, markiere sie als **Platzhalter zum Ersetzen** oder **in Version 1 weglassen**. Bitte das Modell niemals, Bewertungen, Nutzerzahlen oder Auszeichnungen zu erfinden.",
        "Nenne Datei- oder Routen-Grenzen, wenn das Ziel ein Coding-Agent ist: `app/page.tsx`, `components/hero.tsx`, `lib/mock-data.ts`. Entwicklerorientierte Tools (Lovable, Bolt, v0) bevorzugen Produktsprache und Bildschirmnamen statt Dateipfade – siehe [Website zu Lovable, Bolt & v0 Prompt](/blog/website-to-lovable-bolt-v0-prompt).",
        "Für IDE-Agenten speichere das PRD als `docs/prd-reference.md` und verweise darauf mit @-Mention in [Cursor](/blog/clone-website-with-cursor) oder [GitHub Copilot Agent Mode](/blog/clone-website-with-github-copilot). Exportierst du später eine fertige Entwickler-Vorschau in App Router? Siehe [Lovable.dev zu Next.js: AI Prompt Workflow](/blog/lovable-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Beispiel PRD-Prompt-Block (aus deinem Export ausfüllen)",
      "paragraphs": [
        "Nach der Bereinigung füge einen kurzen Block wie den folgenden voran und füge dann den LinkToPrompt-Textkörper unter einer Überschrift `## Reference page extraction` ein:"
      ],
      "bullets": [
        "Ziel: diesen einzelnen öffentlichen Bildschirm als unser Produktdemo mit Mock-Daten nachbauen",
        "Nutzer: Erstbesucher, der das Angebot bewertet; Aufgabe = Wert verstehen und primären CTA ausführen",
        "Außerhalb des Umfangs: Authentifizierung, Abrechnung, Live-APIs, Admin, mehrseitige Navigation außer den gelisteten Links",
        "Stack: Next.js App Router, TypeScript, Tailwind (oder dein Standard-Builder)",
        "Akzeptanz: H1 und primärer CTA entsprechen den Referenztexten; Abschnittsreihenfolge stimmt; keine erfundenen Statistiken",
        "Visuell: optionalen Screenshot nur für Abstände/Gewichtung verwenden, wenn angehängt"
      ]
    },
    {
      "heading": "Checkliste vor Übergabe an einen KI-Entwickler",
      "paragraphs": [
        "Stelle sicher, dass jede Akzeptanzzeile auf etwas im bereinigten Extrakt oder deiner eigenen Produktsprache verweist – nicht auf vermutete Wettbewerbermetriken. Stelle sicher, dass Nicht-Ziele zweimal auftauchen: einmal im PRD-Kopf und einmal in der ersten Chat-Nachricht an den Entwickler.",
        "Wenn die Seite hauptsächlich eine Conversion-Landingpage ist, integriere die Conversion-Struktur aus [Landing Page Prompt für KI-Coding-Tools](/blog/rebuild-landing-page-prompt). Wenn du nach dem PRD noch ein ausfüllbares Klonskelett brauchst, nutze [Web-App-Klon-Prompt: eine Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template).",
        "Stop-Bedingungen gehören in dieselbe Datei: was „fertig“ bedeutet, was nicht refaktoriert werden soll und welche Tests oder manuellen Prüfungen durchzuführen sind. Erweitere diese Ebene mit [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Verwandte Workflows",
      "paragraphs": [
        "Extraktionsübersicht: [Wie man eine Website in einen KI-Prompt verwandelt](/blog/turn-website-into-ai-prompt). Strukturanalyse: [Wie man eine Website mit KI rückentwickelt](/blog/reverse-engineer-website-with-ai). UI-Klon-Pfade: [Web-App-Klon](/blog/clone-web-app-ui-with-ai), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf oder Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini).",
        "Entwickler: [Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt), [Lovable zu Next.js](/blog/lovable-to-nextjs-prompt). Chat-Kontext: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Kostenlose Erfassungen: [Vollseiten-Website-Screenshot](/blog/full-page-website-screenshot-free). Durchstöbere den [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Was bedeutet „Website zu PRD“?",
      "answer": "Es bedeutet, eine öffentliche Website- oder Web-App-URL in einen produktspezifikationsartigen Prompt zu verwandeln – Nutzer, Umfang, Anforderungen und Akzeptanzkriterien – damit ein KI-Entwickler dein Produkt umsetzen kann, anstatt nur aus einer nackten URL oder einem Screenshot zu raten."
    },
    {
      "question": "Worin unterscheidet sich ein PRD-Prompt von einem Rebuild-Prompt?",
      "answer": "Ein Rebuild-Prompt legt den Fokus auf Layout-Regionen, Labels und visuelle Hierarchie zum Klonen eines Bildschirms. Ein PRD-Prompt legt den Fokus auf Produktabsicht, Umfang und testbare Anforderungen. Oft startest du mit demselben LinkToPrompt-Export und schreibst den oberen Teil des Dokuments um."
    },
    {
      "question": "Erzeugt LinkToPrompt automatisch ein fertiges PRD?",
      "answer": "Nein. Es generiert ein KI-bereites Seiten-Briefing aus öffentlichem HTML plus optionalem Vollseiten-Screenshot. Du formst dieses Briefing in PRD-Abschnitte und Akzeptanzkriterien um, bevor du es an einen Entwickler übergibst."
    },
    {
      "question": "Brauche ich den Screenshot für einen Website-zu-PRD-Workflow?",
      "answer": "Nein. Der Textprompt reicht aus, um Anforderungen zu entwerfen. Füge den optionalen Screenshot hinzu, wenn du visuelle Orientierung für Abstände und Hierarchie möchtest. Falls die Erfassung fehlschlägt, arbeite mit dem Textprompt weiter."
    },
    {
      "question": "Welchen LinkToPrompt-Modus soll ich für ein PRD verwenden?",
      "answer": "Verwende Rebuild, wenn CTAs, Formulare und Abschnittsstruktur für Anforderungen wichtig sind. Verwende Context, wenn du hauptsächlich lesbaren Seitentext für Recherche brauchst. Viele Teams führen Rebuild einmal aus und bearbeiten den Export dann in PRD-Überschriften um."
    },
    {
      "question": "Kann ich das für authentifizierte Produkt-Dashboards verwenden?",
      "answer": "LinkToPrompt erfasst nur öffentliches HTML. Für Login-only-Apps verwende eine öffentliche Marketing- oder Dokumentations-URL oder füge die fehlenden Bereiche selbst ins PRD ein."
    },
    {
      "question": "Wird die KI im PRD Metriken oder Testimonials erfinden?",
      "answer": "Das könnte passieren, wenn du es nicht verbietest. Gib an, dass Statistiken, Auszeichnungen und Zitate aus der bereinigten Referenz oder deinem genehmigten Text stammen müssen – und lösche alles, was während der Überprüfung erfunden wurde."
    }
  ]
};

export default translation;
