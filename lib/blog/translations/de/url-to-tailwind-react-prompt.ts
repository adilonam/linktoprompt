import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website-URL zu React- & Tailwind-Code (KI-Prompt + Screenshot)",
  "description": "Verwandle jede öffentliche Website-URL in React / Next.js + Tailwind CSS mit einem KI-bereiten Prompt plus optionalem Vollseiten-Screenshot – und füge sie dann in Cursor, v0, Lovable, Bolt, ChatGPT oder Claude ein.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "Kurze Antwort: URL → React + Tailwind Prompt (+ Screenshot)",
      "paragraphs": [
        "Um eine **öffentliche Website-URL in React / Next.js + Tailwind CSS** mit KI zu verwandeln, füge die URL in [LinkToPrompt](https://www.linktoprompt.com/) (oder [das Homepage-Tool](/#tool)) ein. Du erhältst einen KI-bereiten **Text-Prompt**, der Struktur, Beschriftungen und Layout-Hinweise aus öffentlichem HTML einfriert, plus einen **optionalen Vollseiten-Screenshot**. Füge beides in Cursor, v0, Lovable, Bolt, ChatGPT oder Claude ein und fordere einen **React + Tailwind**-Neuaufbau an – Komponenten, Utility-Klassen und Mock-Daten – nicht nur ein vages „mach das in Tailwind“.",
        "Verwende **Copy the design**, wenn du hauptsächlich Farben, Typ-Rollen und Abstands-Rhythmus brauchst. Nutze **Rebuild this web app**, wenn du Abschnittsreihenfolge, CTAs und Komponentenbereiche benötigst. Falls der Screenshot nicht verfügbar ist, funktioniert der **Text-Prompt trotzdem**.",
        "Design-Token-Fokus: [Website-Farben und Schriftarten mit KI kopieren](/blog/copy-website-design-system-ai). Übergaben an Builder: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt). Spezifikations-Disziplin: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Copilot-Agenten-Pfad: [Website mit GitHub Copilot klonen](/blog/clone-website-with-github-copilot). Weitere Anleitungen findest du im [Blog](/blog)."
      ]
    },
    {
      "heading": "Warum „diese URL in Tailwind umwandeln“ ohne festen Brief scheitert",
      "paragraphs": [
        "Die meisten Coding-Tools können eine Live-Seite während eines Chats nicht zuverlässig crawlen. Eine nackte URL oder „diese Seite in React + Tailwind umwandeln“ erzeugt generische Kartenraster, erfundene Statistiken und Klassennamen, die die Referenzhierarchie ignorieren. Ein LinkToPrompt-Export friert **ein, was das öffentliche HTML tatsächlich zeigt** – Navigationsbeschriftungen, Abschnittsreihenfolge, Button-Verben – sodass dein Stack-Line („Next.js App Router, TypeScript, Tailwind CSS“) etwas Konkretes zum Abbilden hat.",
        "Der optionale Vollseiten-Screenshot verankert das visuelle Gewicht: dicht vs. luftig, Karte vs. offenes Layout, Hero-Ausschnitt. Kombiniere Text (Beschriftungen und Hierarchie) mit dem Bild (Abstand und Look). So funktioniert LinkToPrompt von Anfang bis Ende: [Wie es funktioniert](/how-it-works).",
        "Ehrliche Grenzen: LinkToPrompt liest nur **öffentliches HTML** und führt JavaScript-lastige Apps nicht vollständig aus; es speichert URLs, Prompts oder Screenshots nicht serverseitig; OpenAI verarbeitet extrahierte Inhalte für den Text-Prompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet."
      ],
      "bullets": [
        "Eine öffentliche URL / ein Screen pro erstem React + Tailwind-Durchgang",
        "Bearbeitete LinkToPrompt-Markdown als Nachweis; dein Stack oben drauf",
        "Optionaler Vollseiten-Screenshot für Abstände und visuelles Gewicht",
        "Ersetze Drittanbieter-Logos, Marken und markante Branding-Elemente vor dem Versand"
      ]
    },
    {
      "heading": "Schritt-für-Schritt: öffentliche URL → React + Tailwind Prompt + Screenshot",
      "paragraphs": [
        "**1. Wähle einen öffentlichen Screen.** Bevorzuge eine Marketing-, Dokumentations- oder Landing-URL, bei der Überschriften und CTAs im initialen HTML erscheinen. Stark client-gerenderte Shells können dünn extrahieren.",
        "**2. Generiere in LinkToPrompt.** Öffne [/#tool](/#tool). Modus: **Rebuild this web app** für Regionen und CTAs und/oder **Copy the design** für Farb- und Typ-Rollen, die du als Tailwind-Tokens oder CSS-Variablen ausdrücken willst. Ziel: **Cursor**, **v0**, **Lovable**, **Bolt**, **ChatGPT**, **Claude** oder **generic**. Lasse den optionalen Screenshot aktiviert.",
        "**3. Bearbeite in ein React + Tailwind-Briefing.** Füge Stack-Lines voran: „Next.js App Router, TypeScript, Tailwind CSS v4 (oder deine Version), pnpm.“ Benenne Dateigrenzen (`app/page.tsx`, `components/hero.tsx`). Liste **Nicht-Ziele** auf (kein Auth, nur Mock-Daten). Lade den Screenshot herunter, wenn er erscheint.",
        "**4. Füge in dein KI-Tool ein.** Hänge den Screenshot an, wenn das Tool Bilder akzeptiert. Bitte zuerst um einen kurzen Komponentenplan, dann um die Umsetzung. Iteriere mit Checklisten („H1-String entspricht Prompt“, „primäres CTA-Verb unverändert“, „Utility-Klassen entsprechen Abstandsnotizen“) statt „mach es hübscher“."
      ]
    },
    {
      "heading": "Rebuild- vs. Design-Modus für React + Tailwind",
      "paragraphs": [
        "**Rebuild** sperrt Abschnittsreihenfolge, verschachtelte Regionen und CTA-Strings – ideal, wenn du jede Band als React-Komponente abbilden willst. **Design** inventarisiert Farben, Schriftrollen, Radius und Abstands-Rhythmus – ideal, wenn du Tailwind-Theme-Tokens oder `@theme`-Variablen vor dem UI-Coding definierst.",
        "Viele Teams verschmelzen beide Exporte in eine `references/page-spec.md`: Rebuild-Abschnitte unter „IA“, Design unter „Tokens“ und dann eine einzeilige Stack-Überschrift. Wenn du nur eine Band brauchst (Navbar oder Hero), schneide sie zuerst mit [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai) heraus."
      ]
    },
    {
      "heading": "Kombiniere den Text-Prompt mit dem Screenshot in jedem Tool",
      "paragraphs": [
        "**Cursor:** Speichere `references/page-spec.md` und `references/page.png`, erwähne beide per @-Mention, fordere Tailwind-Utility-Klassen (oder Token-Klassen) und benannte Komponenten an. Akzeptanzprüfungen gegen die Beschriftungen im Prompt.",
        "**v0:** Füge eine kurze Stack-Line + gekürzten Rebuild/Design-Block ein; hänge das Bild an; bitte um einen Screen-Export, den du in ein Next.js-Repo einfügen kannst.",
        "**Lovable / Bolt:** Beginne mit „einzelner Screen, React + Tailwind-Style Utility UI, nur Mock-Daten.“ Hänge das Bild an, wenn verfügbar. Vorschau später in App Router verschieben: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt).",
        "**ChatGPT / Claude:** Füge die bereinigte Markdown ein; hänge den Screenshot an, falls der Chat Bilder unterstützt. Bitte um Komponentenhierarchie + Tailwind-Klassenstrategie vor kompletten Datei-Dumps. Spezifikations-Stoppbedingungen: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Hinweise vor dem Versand des Neuaufbaus",
      "paragraphs": [
        "Die Extraktion erfolgt nur aus **öffentlichem HTML** – SPAs und authentifizierte Apps können dünne Briefings liefern; fehlende Regionen manuell ergänzen. Ersetze immer **Drittanbieter-Texte und Branding**, bevor du öffentlich veröffentlichst. Der **Screenshot ist optional**; blockiere nie wegen eines Capture-Fehlers.",
        "Erfinde keine Testimonials, Metriken oder Auszeichnungen. Ziehe es vor, bei Änderungen der Live-Referenz neu mit LinkToPrompt zu generieren, statt widersprüchliche Chat-Durchläufe zu stapeln. Weitere Agenten-Übergaben: [Klonen mit GitHub Copilot](/blog/clone-website-with-github-copilot). Öffne [LinkToPrompt](https://www.linktoprompt.com/) oder [/#tool](/#tool), um jetzt einen React + Tailwind Prompt zu generieren."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wie konvertiere ich eine Website-URL mit KI zu React und Tailwind?",
      "answer": "Füge eine öffentliche URL in LinkToPrompt ein, generiere einen Rebuild- und/oder Design-Prompt plus optionalen Vollseiten-Screenshot, füge deinen Next.js + Tailwind Stack und Dateigrenzen voran, dann füge es in Cursor, v0, Lovable, Bolt, ChatGPT oder Claude ein und iteriere anhand von Beschriftungs-Checklisten."
    },
    {
      "question": "Soll ich Rebuild oder Copy the design für Tailwind-Code verwenden?",
      "answer": "Nutze Rebuild für Abschnittsreihenfolge, Komponenten und CTAs. Verwende Copy the design für Farben, Typ-Rollen und Abstände, die du in Tailwind-Theme-Tokens abbildest. Viele Teams kombinieren beides in einer Referenzdatei."
    },
    {
      "question": "Brauche ich den Vollseiten-Screenshot, um React + Tailwind-Code zu generieren?",
      "answer": "Nein. Der Text-Prompt wird allein aus öffentlichem HTML generiert. Der optionale Screenshot hilft bei Abständen und visuellem Gewicht. Falls die Aufnahme fehlschlägt, fahre mit dem Text-Prompt fort."
    },
    {
      "question": "Funktioniert das bei einer JavaScript-lastigen SPA?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt die Seiten-JavaScript nicht vollständig aus, daher können SPAs dünn extrahieren. Bevorzuge eine statischere öffentliche URL oder ergänze fehlende Regionen manuell vor dem Prompting."
    },
    {
      "question": "Kann ich die neu aufgebaute UI mit dem Branding der Referenzseite ausliefern?",
      "answer": "Nein. Nutze den Workflow für Struktur und Hierarchie für dein eigenes Projekt oder zum Lernen. Ersetze Logos, Marken und markante Brand-Assets, sofern du keine Erlaubnis hast."
    }
  ]
};

export default translation;
