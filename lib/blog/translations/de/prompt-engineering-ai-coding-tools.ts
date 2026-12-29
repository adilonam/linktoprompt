import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt Engineering für KI-Coding-Tools",
  "description": "Kurzfassung: Spezifikationen schlagen Vibes – Umfang, Stack, Nicht-Ziele und binäre Akzeptanz für Cursor, v0, Lovable, Bolt – besonders nach einem LinkToPrompt-Export.",
  "readingTime": "13 Min.",
  "sections": [
    {
      "heading": "Kurzfassung: Spezifikationen schlagen Vibes für Coding Agents",
      "paragraphs": [
        "**Kurzfassung:** Prompt Engineering für KI-Coding-Tools ist **Spezifikationsdisziplin** – nicht clevere Formulierungen. Fixiere einen Bildschirm (oder eine Route), nenne den Stack, liste Nicht-Ziele auf und schreibe binäre Akzeptanzprüfungen. Vage Prompts erzeugen Demos, die Authentifizierung, Datenbanken und Text erfinden. Beginne mit einem fixierten Seiten-Briefing bei [LinkToPrompt](https://www.linktoprompt.com/en), wenn du eine Referenz-URL hast, und füge dann technische Vorgaben hinzu.",
        "Kurze Checkliste, bevor du in Cursor, v0, Lovable, Bolt, Claude Code oder Copilot einfügst:"
      ],
      "bullets": [
        "Ein primäres nutzerorientiertes Ergebnis (ein Bildschirm oder eine API-Route)",
        "Fixierte Stack-Zeile: Framework, Sprache, Styling, Paketmanager",
        "Nicht-Ziele genauso prominent wie Ziele auflisten (keine Auth, keine Zahlungen, Mock-Daten)",
        "Binäre Akzeptanzkriterien („H1 entspricht String S“, „CTA scrollt zu #pricing“)",
        "Normativer vs. informativer Referenztext klar gekennzeichnet",
        "Abbruchbedingung: keine Routen oder Features über die AC-Liste hinaus hinzufügen"
      ]
    },
    {
      "heading": "Wo LinkToPrompt in den Prompt passt",
      "paragraphs": [
        "Wenn deine Spezifikation eine Referenzseite enthält, generiere die Struktur mit [LinkToPrompt](https://www.linktoprompt.com/en) unter [/#tool](/#tool), bevor du technische Anforderungen hinzufügst. Der Export ist Input, nicht der gesamte Prompt. Bevorzugst du eine Produktspezifikations-Ebene zuerst? Siehe [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). Artikel zu [turn a website into an AI prompt](/blog/turn-website-into-ai-prompt), [Cursor clone prompt](/blog/clone-website-with-cursor), [cloning with GitHub Copilot](/blog/clone-website-with-github-copilot), [cloning with Claude Code or Windsurf](/blog/clone-website-with-claude-code), [Windsurf or Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [cloning with Gemini](/blog/clone-website-with-gemini), [copy any UI / web app clone](/blog/clone-web-app-ui-with-ai) und [redesign your website with AI](/blog/redesign-website-with-ai-prompt) behandeln diesen vorgelagerten Schritt. Für ein wiederverwendbares Klon-Skelett siehe [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Für kostenlose Vollseiten-Screenshots siehe [Screenshot my website free](/blog/full-page-website-screenshot-free). Exportierst du eine Lovable/Bolt/v0-Vorschau in App Router? Siehe [Lovable.dev to Next.js conversion prompt](/blog/lovable-to-nextjs-prompt).",
        "Diese Checkliste gilt für alle Tools. Passe den Ton an für Cursors dateiorientierten Chat, Claude Code, Windsurf Cascade, Gemini / Google AI Studio oder v0’s Komponenten-Loops, behalte aber dasselbe Grundgerüst bei. Weitere Anleitungen findest du im [Blog](/blog)."
      ]
    },
    {
      "heading": "Umgebung und Befehle",
      "paragraphs": [
        "Gib **Paketmanager** und Entwicklungsbefehl an: `pnpm dev` auf Port 3000, nicht ein vages `npm start`. Agents raten oft falsch und du verlierst Zeit beim Abgleichen von Lockfiles.",
        "Node-Version-Pins sind wichtig für native Module. Eine Zeile (`engines.node`) im Prompt verhindert ESM/CJS-Konflikte bei älteren Templates.",
        "Wenn das Repo bereits existiert, weise auf Pfade hin, die sich nicht ändern dürfen, im Gegensatz zu Greenfield-Verzeichnissen, die der Agent eventuell anlegt. Grenzfehler überschreiben Produktionskonfiguration."
      ]
    },
    {
      "heading": "Die Ein-Bildschirm-Umfangsregel",
      "paragraphs": [
        "Begrenze den ersten Prompt auf **einen Bildschirm oder eine API-Route** plus gemeinsame Typen. „Baue das gesamte SaaS“ lädt zu Fantasie-Datenbanken und halb implementierten Einstellungsseiten ein.",
        "Nenne den Stack in der ersten Zeile: Framework, Sprachversion, Styling und Test-Runner, falls vorhanden. Unklarheiten hier führen zu Nacharbeit, wenn der Agent Standardwerte wählt, die du nicht nutzt.",
        "Liste **Nicht-Ziele** genauso prominent wie Ziele auf: keine Zahlungen, keine E-Mail-Verifizierung, kein Admin-RBAC. Agents fügen diese sonst hinzu, sofern nicht verboten."
      ],
      "bullets": [
        "Ein primäres nutzerorientiertes Ergebnis pro Prompt",
        "Fixierte Abhängigkeitsauswahl",
        "Nicht-Ziele aufgezählt",
        "Nur Mock-Daten, sofern Backend nicht im Umfang enthalten"
      ]
    },
    {
      "heading": "Referenzinhalt ohne Mehrdeutigkeit",
      "paragraphs": [
        "Füge LinkToPrompt-Ausgabe unter einer klaren Überschrift ein. Sage dem Agenten, welche Teile **normativ** sind (exakte CTA-Strings, Navigationsreihenfolge) und welche **informativ** (Footer-Rechtstexte, die du ersetzen wirst).",
        "War die Seite JS-lastig und die Extraktion dünn, gib das an und liefere die fehlenden Abschnitte manuell nach. Ehrlichkeit über Lücken ist besser als stilles Erfinden.",
        "Für Marketing-Struktur orientiere dich an den Praktiken des [rebuild landing page prompt](/blog/rebuild-landing-page-prompt): Conversion-Map, Akzeptanzkriterien, Responsive-Regeln.",
        "Für visuelle Tokens füge einen kurzen Design-Auszug bei oder folge [copy website design system](/blog/copy-website-design-system-ai), damit Farbe und Typografie nicht frei von Komponenten schweben."
      ]
    },
    {
      "heading": "Akzeptanzkriterien, die Entwickler verifizieren können",
      "paragraphs": [
        "Formuliere Kriterien als **binäre Prüfungen**: „Klick auf ‚Start trial‘ scrollt zu `#pricing`“, „`/api/health` liefert 200 JSON“, „Sidebar zeigt fünf Labels, die der Referenz entsprechen“. Vermeide „fühlt sich poliert an“.",
        "Füge **Barrierefreiheitsprüfungen** hinzu, wenn relevant: sichtbarer Fokus, Formularbeschriftungen, Überschriftenreihenfolge. Agents überspringen a11y, wenn nicht explizit aufgefordert.",
        "Füge **Abbruchbedingungen** hinzu: „Stoppe, wenn alle AC-1–AC-8 bestanden sind; keine neuen Routen hinzufügen.“ Reduziert Scope Creep in langen Threads.",
        "Für forschungsintensive Produkttexte führe zuerst den Kontextmodus mit [ChatGPT and Claude page context](/blog/website-to-prompt-chatgpt-claude) aus, dann den Code aus den Schlussfolgerungen – nicht aus dem Chat-Paraphrasengedächtnis."
      ]
    },
    {
      "heading": "Iterationsprotokoll",
      "paragraphs": [
        "Folgeanfragen sollten sich auf **Dateien und Kriterien-IDs** beziehen, nicht die gesamte Spezifikation neu schreiben. „In `hero.tsx` setze H1 auf String S aus der Referenz“ ist besser als „fixe den Hero“.",
        "Wenn der Agent abschweift, füge den kleinsten Diff ein, der ihn wieder verankert: drei Bullet-Punkte, kein Roman.",
        "Nach zwei fehlgeschlagenen Versuchen beim selben Kriterium, teile die Aufgabe (erst Layout, dann Style) oder reduziere den Referenzumfang auf einen Abschnitt.",
        "Bewahre den Master-Prompt in Git auf. LinkToPrompt speichert keine Generierungen für dich; Versionskontrolle ist dein Audit-Trail."
      ]
    },
    {
      "heading": "Fehlerbehandlung und Logging-Erwartungen",
      "paragraphs": [
        "Sag dem Agenten, wie Fehler angezeigt werden sollen: Toast, Inline-Banner oder stille Konsole nur in der Entwicklung. Undefined Behavior wird zu `alert()`-Dialogs oder verschluckten Catches.",
        "Für API-Routen im Umfang gib Statuscodes und JSON-Fehlerformate an. „Return 400 mit `{ error: string }`“ reicht für v1.",
        "Logging-Richtlinien sind in Teams wichtig: keine PII in Konsolenlogs, Feature Flags in Produktionspfaden nur wenn gewünscht deaktivieren."
      ]
    },
    {
      "heading": "Sicherheits-Defaults explizit machen",
      "paragraphs": [
        "Wenn Auth nicht im Umfang ist, sage **keine Session-Cookies, kein JWT-Middleware**. Agents fügen NextAuth-Templates trotzdem hinzu, wenn nicht blockiert.",
        "Säubere oder lehne HTML-Eingaben von Nutzern in Formularen ab, die du abfragst. XSS in Demo-Formularen landet sonst in Repos, die Produktion werden.",
        "Wenn die Referenzseite Drittanbieter-Embeds enthält, verwende standardmäßig Platzhalter-Komponenten, bis du CSP und Datenschutz geprüft hast.",
        "Secrets gehören niemals in Prompts. LinkToPrompt holt nur öffentliche Seiten; wenn du API-Schlüssel in HTML-Kommentaren nach der Extraktion siehst, lösche sie vor dem Einfügen."
      ]
    },
    {
      "heading": "Dokumentation, die der nächste Mensch braucht",
      "paragraphs": [
        "Fordere einen kurzen `README`-Abschnitt an: wie man startet, wo Mock-Daten liegen, welche Akzeptanzkriterien erfüllt wurden und welche zurückgestellt sind.",
        "Bitte um Kommentare nur dort, wo Geschäftsregeln nicht offensichtlich sind – Rate Limits, Feature Flags oder absichtliche Abweichungen von der Referenz.",
        "Wenn der Agent ADR-ähnliche Notizen generiert, bewahre sie in `docs/` mit Links zum gespeicherten LinkToPrompt-Markdown-Hash oder Commit auf."
      ],
      "bullets": [
        "README mit Startanweisungen und Umfangsbeschränkungen",
        "Liste bekannter Lücken gegenüber der Referenz",
        "Verweis auf neu generierten Prompt bei URL-Änderungen",
        "Keine erfundenen Metriken in der Demo-UI"
      ]
    },
    {
      "heading": "Werkzeugspezifische Erinnerungen",
      "paragraphs": [
        "**Cursor**: Dateien benennen, Pläne anfordern, @-Dateien für gespeicherte Referenz-Markdowns verwenden. Bevorzuge inkrementelle Diffs.",
        "**v0**: Referenz auf eine Komponentengruppe verkürzen; visuell mit lokalen Vorschaubildern iterieren.",
        "**Lovable / Bolt**: eine Mock-Tabelle definieren und Zeilen befüllen; Auth-Scaffolding ablehnen, wenn nicht gewünscht. Für paste-bereite Schritte von einer Live-URL siehe [website to Lovable, Bolt or v0 prompts](/blog/website-to-lovable-bolt-v0-prompt).",
        "Unabhängig vom Tool: Grenzen der URL-Extraktion offenlegen: nur öffentliches HTML, unvollständige JS-Seiten, keine gespeicherten URLs auf LinkToPrompt-Seite.",
        "Prompt Engineering bedeutet nicht, das Modell auszutricksen – es bedeutet, Freiheitsgrade zu entfernen, damit die richtige Lösung am einfachsten generiert wird."
      ]
    },
    {
      "heading": "Wann den LinkToPrompt-Export neu generieren",
      "paragraphs": [
        "Neu generieren, wenn die öffentliche Seite bedeutenden Text, Navigation oder Preise ändert. Veraltetes Markdown im Repo zu bearbeiten, während die Live-Seite sich weiterentwickelt hat, führt zu inkonsistenten CTAs.",
        "Neu generieren, wenn du den Modus wechselst: dieselbe URL in Design-Modus vs. Rebuild-Modus beantwortet unterschiedliche Fragen. Gib einem Agenten keinen Design-Auszug, wenn er Dateilayout erwartet.",
        "Nach der Neuerstellung diff gegen das vorherige Markdown in Git und aktualisiere Akzeptanzkriterien, falls sich Abschnittszahlen oder Labels geändert haben.",
        "Wenn die Extraktionsqualität wegen Client-Rendering abfällt, wechsle zu einer statischen Dokumentations- oder Marketing-URL, bevor du eine Coding-Session mit leerer Struktur verschwendest."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wie lang sollte ein Coding-Prompt sein?",
      "answer": "So lang, dass Mehrdeutigkeiten beseitigt werden, aber kurz genug, um wartbar zu bleiben. Referenzseiten gehören in eine angehängte Datei oder einen eingeklappten Abschnitt, nicht in jede Nachricht."
    },
    {
      "question": "Soll ich das Modell zuerst planen lassen?",
      "answer": "Ja, bei mehrdateibezogener Arbeit. Überprüfe den Plan anhand der Akzeptanzkriterien, bevor du die Umsetzung freigibst."
    },
    {
      "question": "Was, wenn der Agent Nicht-Ziele ignoriert?",
      "answer": "Formuliere Nicht-Ziele im Follow-up mit „füge X nicht hinzu“ erneut. Lösche unerwünschte Dateien, anstatt im Chat darüber zu diskutieren."
    },
    {
      "question": "Brauche ich in jedem Prompt Tests?",
      "answer": "Füge Tests hinzu, wenn das Verhalten leicht regressionsanfällig ist: Routing, API-Verträge, Formularvalidierung. Bei rein statischen Marketing-Klonen kannst du darauf verzichten."
    },
    {
      "question": "Kann ich einen LinkToPrompt-Export für mehrere Projekte wiederverwenden?",
      "answer": "Ja, aber überprüfe die Live-Seite regelmäßig und aktualisiere Tokens, wenn sich die Referenzseite ändert."
    }
  ]
};

export default translation;
