import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Web-App-Klon-Prompt: Copy-Paste-Vorlage zum Klonen jeder Website",
  "description": "Eine wiederverwendbare Web-App-Klon-Prompt-Vorlage—Ziel, Layout, Komponenten, Tokens, Stack, Constraints—plus wie du sie aus einer URL mit LinkToPrompt ausfüllst.",
  "readingTime": "12 Min.",
  "sections": [
    {
      "heading": "Was ein „Clone Prompt“ wirklich ist",
      "paragraphs": [
        "Ein **Clone Prompt** ist ein strukturiertes Briefing, das einem KI-Coding-Tool sagt, was neu aufgebaut werden soll: Ziel, Seiten oder Abschnitte, Layout, Komponenten, Design-Tokens, Interaktionen, Tech-Stack und harte Constraints. Ohne dieses Gerüst liefert „klon diese Web-App“ meist ein generisches Dashboard—falsche Labels, erfundene Metriken und violette Karten-Defaults.",
        "Dieser Leitfaden gibt dir eine **Copy-Paste-Vorlage für Web-App-Klon-Prompts**, die du für jede öffentliche Referenzseite wiederverwenden kannst. Fülle die Lücken von einer echten Seite mit [LinkToPrompt](https://www.linktoprompt.com/) (oder [dem Homepage-Tool](/#tool)): öffentliche URL einfügen, KI-fertigen Text-Prompt erzeugen und optional einen Full-Page-Screenshot herunterladen. Passe dieselbe ausgefüllte Vorlage dann für Cursor, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt, ChatGPT oder Claude an.",
        "Sie unterscheidet sich bewusst von unseren tool-spezifischen Playbooks. Für Cursor-Dateigrenzen und @-Mentions siehe [Website mit Cursor klonen](/blog/clone-website-with-cursor). Für GitHub Copilot Agent-Modus siehe [Website mit GitHub Copilot klonen](/blog/clone-website-with-github-copilot). Für Claude Code oder Windsurf siehe [Website mit Claude Code klonen](/blog/clone-website-with-claude-code). Für Windsurf oder Replit Agent siehe [Website mit Windsurf oder Replit Agent klonen](/blog/clone-website-with-windsurf-replit-agent). Für Multi-Tool-UI-Iteration siehe [Web-App-Klon-Prompt: beliebige UI mit KI kopieren](/blog/clone-web-app-ui-with-ai). Erst Struktur zerlegen, dann Lücken füllen? Siehe [Website mit KI reverse-engineeren](/blog/reverse-engineer-website-with-ai). Lovable/Bolt/v0-Vorschau nach Next.js? Siehe [Lovable.dev zu Next.js: KI-Prompt-Workflow](/blog/lovable-to-nextjs-prompt). Kombiniere die ausgefüllte Vorlage mit [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools) und stöbere im [Blog](/blog)."
      ]
    },
    {
      "heading": "Copy-Paste: Web-App-Klon-Prompt-Vorlage",
      "paragraphs": [
        "Lege `clone-prompt.md` an (oder füge in den Chat ein) mit diesen **exakten Überschriften** in dieser Reihenfolge. Ersetze die Hinweise unter jeder Überschrift durch Details von deiner Referenzseite. Modelle folgen stabilen Überschriften zuverlässiger als freier Prosa.",
        "**Goal** — Ein Satz: welchen Screen du neu baust und warum (Beispiel: öffentliche Pricing-Seite als statische Next.js-Demo mit Mock-Daten neu bauen).",
        "**Pages / sections (in order)** — Nummerierte Liste von oben nach unten: Header-/Nav-Labels; Hero (Headline, Subcopy, primäre und sekundäre CTAs); jede Content-Bande; relevante Footer-Spalten.",
        "**Layout** — Ziel-Viewport (z. B. desktop-first bei 1280px), Grid oder maximale Content-Breite, visuelle Hierarchie (primär vs. sekundär) und Spacing-Rhythmus (z. B. 8px-Basis).",
        "**Components** — Benenne jeden Baustein mit Props oder Feldern, Varianten, wiederholte Karten-/Listenformen sowie Formularfelder mit Validierungshinweisen und Submit-Labels.",
        "**Design tokens** — Primär- und Akzent-Hex-Werte, Oberflächenfarben, Schriftfamilien nach Rolle (display / body / mono), Radius, Ränder und Schatten-Notizen.",
        "**Interactions** — Nur was du brauchst (Hover, Modal, Accordion, Tabs). Non-Goals daneben (kein Auth, keine Live-API, keine Payments).",
        "**Tech stack** — Framework, Sprache, Styling und Paketmanager für die Ausgabe.",
        "**Constraints** — Abschnittsreihenfolge und CTA-Labels aus diesem Briefing einhalten; keine erfundenen Preise, Testimonials, Bewertungen oder Metriken; nur Mock-Daten mit benannten Fixtures; eigene Branding—keine fremden Marken ausliefern; mit drei bis fünf abhakbaren Acceptance-Checkboxen enden.",
        "Leere Abschnitte laden Halluzinationen ein. Ist ein Token oder eine Interaktion unbekannt, schreib „unknown — leave simple“ statt die Überschrift zu löschen."
      ],
      "bullets": [
        "Zuerst das Ziel: ein Screen oder ein Flow pro Klon-Durchlauf",
        "Abschnitte in Scroll-Reihenfolge schlagen vages „mach es ähnlich“",
        "Tokens und Stack als kurze Zeilen, die das Modell in Theme-Dateien übernehmen kann",
        "Constraints und Acceptance-Kriterien stoppen endlose Refactors"
      ]
    },
    {
      "heading": "Vorlage von einer echten Seite mit LinkToPrompt ausfüllen",
      "paragraphs": [
        "Öffne [/#tool](/#tool). Füge eine **öffentliche http(s)-URL** ein, wo wichtiger Copy im initialen HTML steht—Marketing-Seiten und Docs extrahieren meist besser als schwere rein clientseitige Shells.",
        "Wähle **Rebuild this web app**, wenn du Abschnittsreihenfolge, CTAs und Komponenten-Regionen brauchst. Starte **Copy the design** auf derselben URL für Farben, Typo und Spacing. Setze das Ziel-Tool auf den Builder, in den du einfügst (Cursor, v0, Lovable, Bolt, ChatGPT, Claude oder generic). Lass den optionalen Full-Page-Screenshot an, wenn du eine visuelle Referenz anhängen willst.",
        "Generieren, dann das Markdown **bearbeiten**, bevor es dein Template-Fill wird: Produktnamen korrigieren, Mega-Menü-Rauschen streichen, Regionen markieren, die du überspringst. Mappe Rebuild-Output auf **Pages / sections**, **Layout**, **Components** und **Interactions**. Mappe Design-Output auf **Design tokens**. **Goal**, **Tech stack** und **Constraints** schreibst du selbst—der Extraktor kennt deine Repo-Regeln nicht.",
        "Lade den Screenshot bei Erfolg herunter und lege ihn neben `clone-prompt.md`. LinkToPrompt erzeugt den Text-Prompt mit OpenAI aus öffentlichem HTML; der Screenshot ist optionale visuelle Grundlage und wird von LinkToPrompt nicht an OpenAI gesendet. Schlägt die Aufnahme fehl, **funktioniert der Text-Prompt weiter**—visuelle Lücken manuell füllen. Gratis-Capture-Optionen: [Kostenloser Full-Page-Website-Screenshot von jeder URL](/blog/full-page-website-screenshot-free); warum das Paar zählt: [Screenshot zu Prompt für Website-Rebuilds](/blog/screenshot-to-prompt-website-rebuild)."
      ],
      "bullets": [
        "Eine öffentliche Referenz-URL pro erstem Klon-Durchlauf",
        "Rebuild für Struktur; Design für Tokens; per Hand in die Vorlage mergen",
        "Von Menschen geschriebenes Ziel, Stack und Non-Goals",
        "Screenshot optional; bearbeiteter Text ist Source of Truth für Labels"
      ]
    },
    {
      "heading": "Ausgefüllte Vorlage pro Tool anpassen",
      "paragraphs": [
        "**Cursor:** Dateigrenzen voranstellen (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Kurzen Plan, dann Implementierung. `clone-prompt.md` @-erwähnen und Screenshot anhängen, wenn der Chat Bilder nimmt. Chirurgische Follow-ups, die Template-Überschriften zitieren. Details: [Website mit Cursor klonen](/blog/clone-website-with-cursor).",
        "**v0:** Auf die Bänder einer Generierung kürzen (Hero + ein Grid). **Design tokens** oben halten. v0 als Layout-Beschleuniger; Export ins Repo für Responsive und A11y.",
        "**Lovable / Bolt:** Produkt-Sprache aus **Goal** und **Components** (Screen-Name, Felder, Mock-Zeilen). Volle ausgefüllte Vorlage einfügen, Screenshot wenn erlaubt, Auth/Payments in **Constraints** deaktivieren. Paste-Schritte: [Website zu Lovable, Bolt oder v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**ChatGPT / Claude:** Vorlage zuerst als Analyse- oder Rewrite-Kontext („IA zusammenfassen“, „alternatives Layout entwerfen“), bevor Code kommt. LinkToPrompt Context-Exports passen gut; siehe [Website zu Prompt für ChatGPT und Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Über alle Tools: **Struktur-Pässe** von **Visuell-Pässen** trennen—zuerst Abschnittsreihenfolge und CTA-Strings, dann Spacing und Farbe am Screenshot. Stop-Bedingungen mit [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools) schärfen."
      ]
    },
    {
      "heading": "Urheberrecht und Marken: baue dein eigenes Design",
      "paragraphs": [
        "Ein Clone Prompt ist Hilfe zum **Lernen und Prototypen**. Urheberrecht, Marken und Trade Dress gelten weiter für markante Designs, Logos, Copy und Marken-Assets. Liefere nicht die Marken, Marketing wortwörtlich oder eine verwechselbar ähnliche Produkt-UI einer anderen Firma als deine aus.",
        "Praktische Regel: Referenz für Layout und Komponenten-Zerlegung nutzen, dann **Branding ersetzen**—Name, Logo, Farben, Stimme—mit deinem eigenen vor öffentlichem oder Kunden-Release. Erfinde lieber originale Abschnittstexte, wenn die Übung „ähnliche Informationsarchitektur“ ist, nicht „diese Marke reproduzieren“.",
        "LinkToPrompt gewährt keine Rechte an den Sites, die du abrufst. Es liest nur öffentliches HTML (mit SSRF-Schutz), führt JS-lastige Seiten nicht voll aus und speichert URLs, Prompts oder Screenshots nicht serverseitig. Respektiere die Nutzungsbedingungen der Referenz-Site."
      ]
    },
    {
      "heading": "Kurz-Checkliste vor Generate im Builder",
      "paragraphs": [
        "Prüfe: **Goal** der Vorlage benennt einen Screen. **Pages / sections** stimmen in Reihenfolge mit bereinigtem LinkToPrompt-Export. **Constraints** verbieten erfundene Social Proof. Tech-Stack passt zum Repo, das du öffnest.",
        "Wirkt die Extraktion dünn, wechsle zu statischerer öffentlicher URL oder ergänze manuelle Notizen—siehe [Website in einen KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt). Dann den ausgefüllten Clone Prompt—nicht bloße URL—in dein KI-Tool einfügen. Für Bolt/Lovable-Shops: [Online-Shop mit Bolt oder Lovable neu bauen](/blog/rebuild-online-store-bolt-lovable). Copilot Agent-Modus: [Website mit GitHub Copilot klonen](/blog/clone-website-with-github-copilot). Stop-Bedingungen: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Ausgefüllte Vorlage als wiederverwendbare, diffbare Datei",
        "Screenshot daneben, wenn verfügbar",
        "Acceptance-Checkboxen ohne subjektives „sieht gut aus“",
        "Eigener Branding-Plan vor öffentlichem Ship"
      ]
    }
  ],
  "faq": [
    {
      "question": "Was ist ein Web-App-Klon-Prompt?",
      "answer": "Ein strukturiertes Briefing—Ziel, Abschnitte, Layout, Komponenten, Design-Tokens, Interaktionen, Stack und Constraints—, dem ein KI-Coding-Tool folgen kann, um einen Screen neu zu bauen. Eine wiederverwendbare Vorlage hält diese Überschriften projektübergreifend konsistent."
    },
    {
      "question": "Wie fülle ich einen Clone Prompt von einer Live-Website?",
      "answer": "Öffentliche URL in LinkToPrompt, Rebuild (optional Design), Export bearbeiten, Abschnitte und Tokens in die Vorlage mappen. Eigenes Ziel, Stack und Non-Goals ergänzen. Optionalen Full-Page-Screenshot für visuelle Referenz laden."
    },
    {
      "question": "Muss der Screenshot klappen?",
      "answer": "Nein. LinkToPrompt erzeugt den Text-Prompt auch ohne Screenshot. Mit bearbeitetem Text weitermachen und visuelle Lücken selbst notieren."
    },
    {
      "question": "Kann ich denselben Clone Prompt in Cursor, v0, Lovable und Bolt nutzen?",
      "answer": "Ja. Dieselbe ausgefüllte Vorlage als Source of Truth. Preamble anpassen: Dateipfade für Cursor, gekürzte Bänder für v0, Produkt-/Screen-Sprache für Lovable und Bolt."
    },
    {
      "question": "Ist es legal, die UI einer anderen Web-App zu klonen?",
      "answer": "Öffentliche Seiten können Lernen und private Prototypen informieren; Urheberrecht, Marken und Trade Dress gelten trotzdem. Mit eigenem Branding neu bauen und die Identität einer anderen Firma nicht als deine ausgeben, ohne Erlaubnis."
    }
  ]
};

export default translation;