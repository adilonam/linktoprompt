import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Verwandeln Sie jede Website in eine KI-Eingabeaufforderung (kostenlos)",
  "description": "Fügen Sie eine öffentliche URL ein und erhalten Sie eine gebrauchsfertige KI-Eingabeaufforderung sowie optional einen ganzseitigen Screenshot. Kostenlos, keine Anmeldung erforderlich – die Textaufforderung funktioniert weiterhin, wenn die Erfassung fehlschlägt.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "TL;DR: Verwandle jede Website in einen KI-Prompt (+ optionaler Vollseiten-Screenshot)",
      "paragraphs": [
        "**TL;DR —** Um **jede Website in einen KI-Prompt zu verwandeln**, füge eine öffentliche URL bei [LinkToPrompt](https://www.linktoprompt.com/) (oder [dem Homepage-Tool](/#tool)) ein, wähle einen Modus und ein Ziel-Tool aus und erhalte strukturiertes, KI-bereites Markdown plus einen **optionalen Vollseiten-Screenshot**. Kostenlos, kein Login. Wenn die Aufnahme fehlschlägt, funktioniert der **Textprompt weiterhin**. Nutze den Export in ChatGPT, Claude, Cursor, Bolt, Lovable, v0 und ähnlichen Tools. Neu bei der Marke? Siehe [Was ist LinkToPrompt?](/blog/what-is-linktoprompt). Chat-zuerst-Pfad: [Website zu Prompt für ChatGPT & Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Wenn du möchtest, dass ein KI-Modell eine Webseite versteht, ist der Instinkt oft, einen Screenshot einzufügen oder sichtbaren Text manuell zu kopieren. Screenshots verlieren Struktur: Überschriften, Button-Beschriftungen und Formularfelder werden zu Pixeln, über die das Modell raten muss. Kopieren und Einfügen aus dem Browser liefert Fragmente ohne Hierarchie und enthält oft Navigations-Elemente, die dich nicht interessieren. Bevorzuge zuerst URL-zu-Prompt-Text; vergleiche die Ansätze in [Nur Screenshot vs URL-zu-Prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
        "Builder-Paste-Pfade: [Website zu Lovable, Bolt oder v0 Prompt](/blog/website-to-lovable-bolt-v0-prompt). Lokaler Agent-Pfad: [Klonen einer Website mit Cursor](/blog/clone-website-with-cursor). Multi-Tool UI-Neuaufbau: [Web-App-Klon: Kopiere jede UI mit KI](/blog/clone-web-app-ui-with-ai). Figma / Wireframe-Übergabe: [Website-URL zu Figma-Prompt](/blog/website-to-figma-prompt).",
        "Drei weitere Playbooks verwenden denselben Export: [Klonen einer Website mit Bolt.new](/blog/clone-website-with-bolt); [Klonen einer Website mit v0](/blog/clone-website-with-v0); [GitHub Copilot Agent-Modus](/blog/clone-website-with-github-copilot). Möchtest du eine Builder-Vorschau in den App Router verschieben? Siehe [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt). Spezifikations-Checkliste: [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Visuelles Pairing: [Screenshot zu Prompt](/blog/screenshot-to-prompt-website-rebuild). Durchstöbere mehr im [Blog](/blog)."
      ]
    },
    {
      "heading": "Was liest LinkToPrompt aus – und was überspringt es?",
      "paragraphs": [
        "LinkToPrompt lädt **öffentlich verfügbares HTML** über HTTP. Es analysiert die Dokumentstruktur – Überschriften, Absätze, Links, Bilder mit Alt-Text und gängige Meta-Tags – und fasst Design-Signale wie Primärfarben und Schriftfamilien zusammen, wenn diese in CSS oder Inline-Stilen erscheinen.",
        "Es führt **kein** JavaScript aus, wie es ein vollständiger Browser tut. Single-Page-Apps, die fast alles clientseitig rendern, liefern möglicherweise spärlichen Inhalt. Seiten hinter einer Bezahlschranke, Login-geschützte Dashboards und localhost-URLs sind ausgeschlossen. Der Dienst speichert außerdem **weder deine URLs noch die generierten Prompts**; jeder Vorgang ist aus Sicht deiner Sitzung flüchtig.",
        "Diese Grenzen vorab zu kennen, spart Zeit. Wenn der extrahierte Text leer erscheint, öffne dieselbe URL in einem privaten Fenster ohne Login. Ist der Inhalt immer noch dünn, ergänze den Prompt mit eigenen Notizen oder einer statischen Marketing-URL statt einer authentifizierten App-Shell."
      ],
      "bullets": [
        "Funktioniert gut: Marketingseiten, Blogs, Dokumentationen, einfache Landingpages",
        "Gemischte Ergebnisse: stark client-gerenderte Apps; versuche eine öffentliche Landing- oder Dokumentations-URL",
        "Nicht anwendbar: Seiten, die Authentifizierung erfordern oder keine HTML-Antworten liefern"
      ]
    },
    {
      "heading": "Wie verwandelt man eine URL in einen nutzbaren Klon-Prompt?",
      "paragraphs": [
        "Beginne mit dem **Ziel**, nicht mit der URL. Für den kompletten Nachbau eines Produkts benötigst du den Rebuild-Modus und ein coding-orientiertes Ziel wie Cursor. Um die Seite ChatGPT für ein Verkaufsgespräch zu erklären, eignet sich der Context-Modus. Für das Kopieren von Look-and-Feel brauchst du den Design-Modus. Das Tool passt Abschnittsüberschriften und Anweisungen im Output an diese Absicht an.",
        "Füge die URL ein und generiere. Überprüfe das Markdown auf fehlenden Hero-Text, falsche Navigationsbeschriftungen oder doppelte Footer-Links. Bearbeite diese Zeilen direkt im Output, bevor du ihn weiterleitest – kleine Korrekturen sind besser als eine vage Folgeanfrage an das Modell.",
        "Füge Einschränkungen in einem kurzen Block oben in deiner Nachricht hinzu: Tech-Stack, „keine erfundenen Preise“, responsive Breakpoints oder Barrierefreiheitsanforderungen. Die extrahierte Seite liefert **was** existiert; deine Einschränkungen geben vor, **wie** das Modell es verwenden soll.",
        "Für Coding-Tools kombiniere den generierten Prompt mit einem Repo- oder Framework-Hinweis („Next.js App Router, Tailwind“). Für Chat-Tools bitte das Modell, Annahmen vor dem Entwurf zu bestätigen. Wenn du UI-Muster klonst, lies [Wie man eine Web-App-UI mit KI klont](/blog/clone-web-app-ui-with-ai) für toolspezifische Formulierungen."
      ]
    },
    {
      "heading": "Welchen Modus und welches Ziel-Tool solltest du wählen?",
      "paragraphs": [
        "**Rebuild** legt den Fokus auf Layout-Bereiche, Komponenten-Grenzen und interaktive Elemente, damit ein Agent eine funktionierende Oberfläche nachbauen kann. **Design** betont Tokens – Farben, Typografie-Skala, Abstände – und visuelle Hierarchie für Design-System-Arbeit; siehe [Kopiere ein Website-Designsystem mit KI](/blog/copy-website-design-system-ai). **Context** flacht die Seite in eine lesbare Erzählung ab, geeignet für Analysen, Zusammenfassungen oder Produktfragen in ChatGPT und Claude – ausführlicher behandelt in [Website-zu-Prompt für ChatGPT und Claude](/blog/website-to-prompt-chatgpt-claude). **Custom** erlaubt eigene Anweisungen.",
        "Ziel-Tool-Presets passen den Ton an: Cursor-Prompts erwähnen Dateien und Komponenten; v0, Lovable und Bolt tendieren zur UI-Generierung; generic bleibt neutral. Du kannst den finalen Text weiterhin bearbeiten; das Preset ist ein Ausgangspunkt, keine Zwangsjacke. Für builder-spezifische Paste-Schritte siehe [Wie man jede Website in einen Prompt für Lovable, Bolt oder v0 verwandelt](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Rebuild → neuer Codebasis oder Feature-Parität von einer Referenzseite",
        "Design → Styleguide oder Tailwind-Theme von einer bestehenden Seite",
        "Context → Recherche, Kritik oder Inhaltsüberarbeitung aus Live-Text",
        "Custom → Sonderaufgaben (Barrierefreiheits-Audit, Wettbewerber-Analyse)"
      ]
    },
    {
      "heading": "Welche Qualitätsprüfungen solltest du vor dem Absenden durchführen?",
      "paragraphs": [
        "Überprüfe **kritische Strings**: Produktname, Preise, rechtliche Hinweise und CTA-Formulierungen. Die Extraktion kann Text in Bildern oder Canvas-Elementen übersehen; ersetze diese manuell.",
        "Reduziere Rauschen: Mega-Menüs und sich wiederholende Blog-Sidebars fügen Tokens ohne Mehrwert hinzu. Lösche überflüssige Abschnitte oder bitte das Modell, Navigation/Footer in deinem Vorspann zu ignorieren.",
        "Prüfe **Links und Assets**: Notiere, welche Bilder für Markenwiedererkennung wichtig sind und welche dekorative Stockbilder sind. Wenn Schriftarten falsch sind, füge eine Zeile mit dem korrekten Google Fonts- oder Adobe-Kit-Namen hinzu.",
        "Wenn die Seite eine Landingpage ist, die du nachbauen möchtest, kombiniere diesen Workflow mit [Wie man einen Prompt schreibt, um eine Landingpage neu zu bauen](/blog/rebuild-landing-page-prompt), damit Struktur und Conversion-Elemente explizit bleiben."
      ]
    },
    {
      "heading": "Wann solltest du neu generieren statt manuell bearbeiten?",
      "paragraphs": [
        "Generiere neu, wenn du Modus oder Ziel-Tool änderst – das schreibt die einleitenden Absätze am Anfang des Prompts neu. Bearbeite manuell, wenn die Struktur stimmt, aber ein paar Fakten falsch sind; das geht schneller und erhält stabile Abschnittsgrenzen, die das Modell bereits gesehen hat.",
        "Für iteratives Design in einem Coding-Agenten speichere den bereinigten Prompt als Datei in deinem Repo (z. B. `reference-page.md`) und vergleiche Änderungen über Iterationen. Agenten verarbeiten Dateikontext besser als wiederholtes Chat-Einfügen.",
        "Die Qualität des Prompts bleibt nach der Extraktion wichtig. Nutze die Checkliste in [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools), um Akzeptanzkriterien, Dateigrenzen und Testschritte hinzuzufügen, damit das Modell nicht abschweift.",
        "Eine Website in einen Prompt zu verwandeln ist keine Magie – es ist strukturiertes Kopieren mit Absicht. LinkToPrompt übernimmt den mühsamen Fetch- und Parse-Schritt ehrlich; du lieferst Urteilskraft, Einschränkungen und die nächste Aktion, die die KI ausführen soll."
      ]
    },
    {
      "heading": "Weitere Anleitungen",
      "paragraphs": [
        "Brauchst du ein wiederverwendbares Gerüst nach der Extraktion? Siehe [Web-App-Klon-Prompt: eine Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template). Bevorzugst du ein Produkt-Spezifikations-Briefing? Siehe [Website zu PRD: Produktspezifikations-Prompt für KI-Builder](/blog/website-to-prd-prompt). Möchtest du eine Struktur-Analyse vor dem Coden? Siehe [Wie man eine Website mit KI reverse engineered](/blog/reverse-engineer-website-with-ai). Konvertierst du eine Lovable/Bolt/v0-Vorschau in Next.js? Siehe [Lovable.dev zu Next.js: KI-Prompt-Workflow](/blog/lovable-to-nextjs-prompt). Modernisierst du deine eigene Seite? Siehe [Gestalte deine Website mit KI neu](/blog/redesign-website-with-ai-prompt). Baust du eine Shop-Seite neu? Siehe [Online-Shop mit Bolt oder Lovable neu bauen](/blog/rebuild-online-store-bolt-lovable). Nur eine UI-Sektion? Siehe [Kopiere jede UI von einer Website](/blog/copy-ui-section-from-website-ai). Vergleich von Bild-Only vs HTML-Briefings? Siehe [Nur Screenshot vs URL-zu-Prompt](/blog/screenshot-to-code-vs-url-to-prompt). Figma-Wireframes: [Website-URL zu Figma-Prompt](/blog/website-to-figma-prompt).",
        "Agent-Übergaben: [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf oder Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini / Google AI Studio](/blog/clone-website-with-gemini), [kopiere jede UI](/blog/clone-web-app-ui-with-ai). Kostenlose Aufnahmen: [Screenshot meiner Website](/blog/full-page-website-screenshot-free). Spezifikations-Disziplin: [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Durchstöbere den kompletten [Blog](/blog)-Index."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wie verwandle ich eine Website in einen KI-Prompt?",
      "answer": "Füge eine öffentliche URL bei LinkToPrompt ein, wähle einen Modus und ein Ziel-Tool, und kopiere dann das strukturierte Markdown. Dieser Website-zu-Prompt- / Link-zu-Prompt-Schritt liefert Überschriften, CTAs, Layout-Hinweise und Textsignale – plus einen optionalen Vollseiten-Screenshot neben dem Text. Kostenlos, kein Login."
    },
    {
      "question": "Was ist ein Website-zu-Prompt- oder Link-zu-Prompt-Generator?",
      "answer": "Du fügst eine öffentliche Seiten-URL ein, LinkToPrompt lädt das HTML und generiert KI-bereites Markdown (und optional einen Vollseiten-Screenshot). Diesen eingefrorenen Brief fügst du dann in ChatGPT, Claude, Cursor oder ein anderes Tool ein, statt darauf zu hoffen, dass das Modell den Live-Link durchsuchen kann."
    },
    {
      "question": "Gibt LinkToPrompt einen Klon-Prompt und einen Screenshot aus?",
      "answer": "Ja. Jeder Vorgang erzeugt einen KI-bereiten Textprompt aus öffentlichem HTML. Ein Vollseiten-Screenshot ist optional und wird neben dem Prompt angezeigt, wenn die Aufnahme gelingt. Wenn der Screenshot fehlschlägt, funktioniert der Text-Klon-Prompt weiterhin."
    },
    {
      "question": "Kann LinkToPrompt auf Seiten hinter einem Login zugreifen?",
      "answer": "Nein. Es lädt nur öffentliches HTML. Wenn Inhalte erst nach dem Anmelden erscheinen, exportiere sie manuell oder nutze eine öffentliche Staging-URL."
    },
    {
      "question": "Führt es JavaScript auf der Seite aus?",
      "answer": "Nein. Es analysiert die initiale HTML-Antwort. Client-gerenderte Seiten benötigen möglicherweise eine andere öffentliche URL oder zusätzliche Notizen von dir."
    },
    {
      "question": "Werden meine URLs auf euren Servern gespeichert?",
      "answer": "LinkToPrompt ist so konzipiert, dass eingereichte URLs oder generierte Prompt-Texte nicht für eine spätere Abfrage gespeichert werden. Behandle Ausgaben wie jeden sensiblen Entwurf und speichere sie dort, wo du möchtest."
    },
    {
      "question": "Welchen Modus sollte ich zuerst verwenden?",
      "answer": "Nutze Context, um unbekannte Seiten zu erkunden, Design für visuelle Extraktion und Rebuild, wenn du eine codeähnliche Struktur möchtest. Du kannst Modi wechseln und Ausgaben vergleichen."
    },
    {
      "question": "Kann ich den Prompt kommerziell nutzen?",
      "answer": "Der Prompt beschreibt öffentliche Inhalte einer Drittanbieter-Seite. Respektiere Markenrechte, Urheberrechte und Nutzungsbedingungen der referenzierten Seite; LinkToPrompt gewährt keine Rechte zur Kopie dieser Seite."
    },
    {
      "question": "Was ist LinkToPrompt?",
      "answer": "LinkToPrompt ist ein kostenloses Web-Tool, das jede öffentliche Website-URL in einen KI-bereiten Textprompt plus optionalen Vollseiten-Screenshot verwandelt. Es ist kein Login erforderlich und URLs, Prompts oder Screenshots werden nicht serverseitig gespeichert."
    }
  ]
};

export default translation;
