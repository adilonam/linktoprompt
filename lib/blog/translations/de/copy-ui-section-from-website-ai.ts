import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Beliebige UI von einer Website mit KI kopieren (+ Screenshot)",
  "description": "Kopiere beliebige UI von einer Website: Füge eine öffentliche URL für einen Abschnitts-KI-Prompt plus optionalen Ganzseiten-Screenshot ein. Kostenlos; Text funktioniert, wenn die Aufnahme fehlschlägt.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "TL;DR: Kopiere jede UI / kopiere UI-Abschnitt online – Prompt + optionaler Screenshot",
      "paragraphs": [
        "**TL;DR —** Um **jede UI zu kopieren** oder **einen UI-Abschnitt online zu kopieren**, ohne die ganze Seite neu zu erstellen, füge eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) ein, generiere einen AI-bereiten Text-Prompt plus optionalen Vollseiten-Screenshot und sage dann Cursor, v0, Lovable oder Bolt, welchen Bereich sie umsetzen sollen – Navbar, Hero, Pricing, Footer, Feature Grid oder FAQ – und was ignoriert werden soll. Kostenlos, keine Anmeldung. Wenn die Erfassung fehlschlägt, funktioniert der **Text-Prompt trotzdem**. Lieber ein Ganzseiten-Redesign? Siehe [KI-Website-Redesign aus URL](/blog/redesign-website-with-ai-prompt).",
        "Das unterscheidet sich von einem Vollbild-**Web-App-Klon** oder einem kompletten **Landing-Page-Neubau**. Diese Anleitungen frieren viele Bereiche gleichzeitig ein. Hier frierst du **eine Komponenten-Grenze** ein, sodass das Modell ein wiederverwendbares Stück liefert statt eines weitläufigen Seitenentwurfs.",
        "Vollseiten-Klone: [Web app clone: copy any UI with AI](/blog/clone-web-app-ui-with-ai). Screenshot vs. Text-Brief: [Screenshot-only vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt). shadcn/ui + Tailwind Mapping: [URL to shadcn/ui + Tailwind prompt](/blog/url-to-shadcn-tailwind-prompt). Grundlagen der Extraktion: [How to turn a website into an AI prompt](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Warum schlagen abschnittsbezogene Prompts vage „kopiere jede UI“-Anfragen?",
      "paragraphs": [
        "Eine vage Anfrage wie „kopiere jede UI“ oder „kopiere Interface online“ erzeugt oft eine ganze Seite erfundener Karten. Ein abschnittsbezogener Prompt benennt die **Region**, listet **Labels und Struktur** aus dem LinkToPrompt-Export auf und nennt **Nicht-Ziele** (kein Footer, keine Authentifizierung, kein zweiter CTA-Bereich).",
        "Builder wie v0 und Lovable reagieren auch besser auf komponentengroße Briefings. Cursor und Bolt können größere Spezifikationen verarbeiten, aber ein Abschnitt pro Durchgang wird schneller überprüft und hält Diffs klein.",
        "Ehrliche Produktgrenzen: LinkToPrompt liest **öffentlichen HTML-Code**, führt keine JavaScript-lastigen Apps vollständig aus und speichert URLs, Prompts oder Screenshots nicht serverseitig. OpenAI verarbeitet extrahierte Inhalte für den Text-Prompt; Screenshots werden von LinkToPrompt nicht an OpenAI gesendet."
      ],
      "bullets": [
        "Ein Abschnitt pro erstem Prompt (Navbar **oder** Hero **oder** Pricing – nicht alle drei)",
        "Bearbeiteter LinkToPrompt-Markdown als Beleg; dein Stack/Nicht-Ziele oben",
        "Optionaler Vollseiten-Screenshot nur für den Abstand/Gewicht dieses Bereichs",
        "Akzeptanzkriterien, die nur die Labels dieses Abschnitts erwähnen"
      ]
    },
    {
      "heading": "Wie erzeugt man ein Seiten-Briefing und schneidet einen UI-Bereich aus?",
      "paragraphs": [
        "Öffne [/#tool](/#tool). Füge eine **öffentliche http(s)-URL** ein. Nutze **Rebuild**, wenn du Reihenfolge der Regionen, CTAs und feldähnliche Labels brauchst; nutze **Design**, wenn du hauptsächlich Farb- und Typ-Rollen für denselben Bereich brauchst. Wähle das Ziel-Tool, in das du als Nächstes einfügst.",
        "Generiere, lade den optionalen Screenshot herunter, wenn er erscheint, und **bearbeite das Markdown**: Lösche Bereiche, die du diesmal nicht klonst. Behalte die Überschriften, Button-Labels und verschachtelten Elemente des gewählten Abschnitts. Füge eine einzeilige Scope-Überschrift hinzu: „Implementiere nur die Seitenkopfzeile / sticky Nav. Ignoriere Hero und darunter.“",
        "Wenn der Export dünn ist, weil der Abschnitt clientseitig gerendert wird, notiere fehlende Elemente selbst anhand des Screenshots oder eines schnellen visuellen Checks – erfinde keine Wettbewerberpreise oder Testimonials. Mehr zum Kombinieren von Artefakten: [Screenshot to prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Was gehört in einen Navbar- / Header-Copy-UI-Prompt?",
      "paragraphs": [
        "Liste **Logo-Behandlung** (Text-Wordmark vs. Bildplatzhalter), **primäre Navigationslabels in Reihenfolge**, **Utility-Links** (Login, Docs) und **primären CTA**-Text auf. Sage, ob die Leiste sticky ist und ob mobil ein Hamburger-Menü verwendet wird.",
        "Nicht-Ziele sind wichtig: „Keine Suche. Kein Sprachumschalter. Kein Mega-Menü – nur flache Links.“ Sonst fügen Agenten Chrome hinzu, den du nie wolltest.",
        "In Cursor bitte `components/site-header.tsx` (oder Äquivalent) und ein kleines Mock-`navItems`-Array anfordern. In v0/Lovable/Bolt nenne den Screen „Header only“ und füge den gekürzten LinkToPrompt-Block unter einer `## Reference header`-Überschrift ein."
      ],
      "bullets": [
        "Exakte Navigations-Label-Strings aus dem Export",
        "Desktop- vs. Mobil-Verhalten jeweils in einem Satz",
        "CTA-Button-Label und ob es Outline oder Solid ist",
        "Stopp, wenn Labels und Reihenfolge übereinstimmen; Abstand danach polieren"
      ]
    },
    {
      "heading": "Wie kopiert man Hero, Preistabelle oder Footer mit AI?",
      "paragraphs": [
        "**Hero:** Formuliere **H1, Unterüberschrift, primären CTA, sekundären CTA** aus dem bereinigten Export neu. Beschreibe den visuellen Ankertyp (Produktfoto, Illustration, abstraktes Panel) – nicht „schönes Bild rechts“. Gib Inhaltsbreite und Stapelung an: „Zwei Spalten auf `lg`, Stapel auf Mobil; CTA-Zeile unter Unterüberschrift.“",
        "**Pricing:** Liste Plan-Namen, Preis-Strings wie gezeigt (oder markiere als Platzhalter zum Umschreiben), Feature-Zeilen und welchen Plan du hervorhebst. Erfinde keine Rabatte, „am beliebtesten“-Abzeichen oder gefälschte Bewertungszahlen, außer sie stehen im bearbeiteten Prompt.",
        "**Footer:** Gruppiere Linkspalten nach Überschrift, notiere Newsletter-Feld ja/nein und Social-Icon-Platzhalter. Begrenze die Spaltenanzahl, damit Agenten keine Sitemap-Tiefe erfinden.",
        "Für tokenbasiertes Farb-/Typ-Design füge einen kurzen Design-Modus-Auszug an oder siehe [Copy website colors and fonts with AI](/blog/copy-website-design-system-ai). Vollständige Conversion-Landings: [Landing page prompt for AI coding tools](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "Wie solltest du in Cursor, v0, Lovable oder Bolt einfügen?",
      "paragraphs": [
        "**Cursor:** Speichere den gekürzten Abschnitt als `docs/reference-header.md` (oder hero/pricing/footer), erwähne ihn per @-Mention und fordere eine Dateikomponente an. Iteriere mit Label-Checklisten, nicht mit „mach es hübscher“. Cursor-spezifische Gewohnheiten: [How to clone a website with Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Füge eine kurze Stack-Zeile + den Einzelabschnitt-Referenzblock ein. Bitte um einen Komponenten-Export. Wiederhole mit einem zugeschnittenen Hinweis aus dem Screenshot, wenn der Abstand driftet.",
        "**Lovable / Bolt:** Rahme den Abschnitt als benannte Bildschirmregion mit Mock-Daten ein. Deaktiviere Auth-/Billing-Templates, wenn du nur UI brauchst. Builder-Paste-Pfad für ganze Seiten: [Website to Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt).",
        "Füge bei allen Tools Stopp-Bedingungen aus [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools) hinzu, damit der Agent nicht in benachbarte Abschnitte expandiert."
      ]
    },
    {
      "heading": "Verwandte Workflows",
      "paragraphs": [
        "Brauchst du den ganzen Bildschirm statt eines Bereichs? Siehe [Web app clone: copy any UI with AI](/blog/clone-web-app-ui-with-ai) oder die ausfüllbare [web app clone prompt template](/blog/web-app-clone-prompt-template). Bevorzugst du shadcn/ui-Primitives? Siehe [URL to shadcn/ui + Tailwind prompt](/blog/url-to-shadcn-tailwind-prompt). Bevorzugst du ein Produkt-Spez vor UI? Siehe [Website to PRD](/blog/website-to-prd-prompt).",
        "Vergleich von Bild-Only vs. HTML-Briefs: [Screenshot-only vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Agenten-Übergaben: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Kostenlose Erfassungen: [Screenshot my website / full-page capture](/blog/full-page-website-screenshot-free). Durchstöbere den [Blog](/blog) oder öffne [LinkToPrompt](https://www.linktoprompt.com/en), um jetzt einen Abschnittsprompt zu generieren."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wie kopiere ich mit AI einen beliebigen UI-Abschnitt von einer Website?",
      "answer": "Füge eine öffentliche URL in LinkToPrompt ein, generiere einen AI-bereiten Text-Prompt plus optionalen Vollseiten-Screenshot, lösche alle Abschnitte, die du nicht neu erstellst, und füge das gekürzte Briefing mit einer expliziten Anweisung „implementiere nur diesen Bereich“ in Cursor, v0, Lovable oder Bolt ein. Füge den Screenshot zur visuellen Orientierung bei, wenn verfügbar."
    },
    {
      "question": "Was bedeutet hier „copy UI“ oder „copy interface online“?",
      "answer": "Es bedeutet, einen abschnittsbezogenen AI-Prompt aus einer öffentlichen Website-URL zu generieren – Navbar, Hero, Pricing, Footer oder Ähnliches – und diesen Bereich dann in deinem eigenen Stack neu zu erstellen. Es ist kein One-Click-Pixel-Kloner und gewährt keine Rechte an Markenassets anderer Unternehmen."
    },
    {
      "question": "Was ist LinkToPrompt?",
      "answer": "LinkToPrompt ist ein kostenloses Web-Tool, das jede öffentliche Website-URL in einen AI-bereiten Text-Prompt (oft mit strukturierten Design-System-Details) plus einen optionalen Vollseiten-Screenshot umwandelt. Keine Anmeldung erforderlich, und es speichert URLs, Prompts oder Screenshots nicht serverseitig."
    },
    {
      "question": "Kann ich Navbar, Hero, Preistabelle oder Footer separat kopieren?",
      "answer": "Ja. Behandle jeden als eigenen Prompt-Durchgang mit eigenen Akzeptanzkriterien. Das Mischen mehrerer Bereiche in einer ersten Nachricht erzeugt meist einen Vollseiten-Entwurf und verlangsamt die Überprüfung."
    },
    {
      "question": "Gibt LinkToPrompt sowohl einen Prompt als auch einen Screenshot für einen Abschnitt aus?",
      "answer": "LinkToPrompt liefert immer einen AI-bereiten Text-Prompt aus öffentlichem HTML für die eingefügte Seite. Ein Vollseiten-Screenshot ist optional und wird neben dem Prompt angezeigt, wenn die Erfassung gelingt – du schneidest dann einen Abschnitt aus diesem Paar aus. Wenn der Screenshot fehlschlägt, funktioniert der Text-Prompt trotzdem."
    },
    {
      "question": "Ist das dasselbe wie „copy any UI“ für eine ganze Web-App?",
      "answer": "Nein. Voll-App- oder Vollbild-Klone werden im Web-App-Klon-Guide behandelt. Dieser Artikel ist für eine Komponente oder Seitenbereich auf einmal, damit du einen wiederverwendbaren Abschnitt statt eines kompletten Layouts erhältst."
    },
    {
      "question": "Was, wenn der Abschnitt im HTML-Extrakt fehlt?",
      "answer": "JavaScript-lastige Abschnitte erscheinen möglicherweise nicht im initialen HTML. Bevorzuge eine statischere öffentliche URL oder liste die sichtbaren Labels manuell vom Screenshot auf, bevor du das Coding-Tool anfragst."
    },
    {
      "question": "Ist LinkToPrompt für diesen Workflow kostenlos?",
      "answer": "Ja. Du kannst eine öffentliche URL im Homepage-Tool ohne Konto einfügen. Es gelten Ratenbegrenzungen pro IP; das Produkt speichert deine URLs, Prompts oder Screenshots nicht serverseitig."
    }
  ]
};

export default translation;
