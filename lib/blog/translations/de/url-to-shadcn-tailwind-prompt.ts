import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL zu shadcn/ui + Tailwind-Prompt (+ Screenshot)",
  description:
    "Verwandle jede öffentliche Website-URL in einen shadcn/ui + Tailwind KI-Prompt plus optionalen Vollseiten-Screenshot—paste-fertig für Cursor, v0, Lovable, Bolt oder Claude Code.",
  readingTime: "11 Min.",
  sections: [
    {
      heading: "TL;DR: öffentliche URL → shadcn/ui + Tailwind-Prompt + optionaler Screenshot",
      paragraphs: [
        "**LinkToPrompt** ist ein kostenloses Web-Tool (kein Login), das jede öffentliche Website-URL in einen KI-fertigen Text-Prompt verwandelt—oft mit strukturierten Design-System-Details aus extrahierten Site-Signalen—plus optionalen Vollseiten-Screenshot. URL bei [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) einfügen, **Design kopieren** und/oder **Diese Web-App neu aufbauen** wählen, generieren, dann das Briefing auf **shadcn/ui-Primitives + Tailwind** in Cursor, v0, Lovable, Bolt oder Claude Code mappen. Ist der Screenshot nicht verfügbar, funktioniert der **Text-Prompt weiterhin**.",
        "Nur ein Abschnitt: [Beliebige UI-Section von einer Website mit KI kopieren](/blog/copy-ui-section-from-website-ai). Generisches React + Tailwind ohne shadcn: [URL zu React- & Tailwind-Prompt](/blog/url-to-tailwind-react-prompt). v0-nativer Flow: [Website mit v0 klonen](/blog/clone-website-with-v0). Vollbild-Neuaufbaute: [Web-App-Klon: beliebige UI mit KI kopieren](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Wie konvertierst du eine Website-URL in shadcn/ui-Komponenten?",
      paragraphs: [
        "Die meisten „bau das in shadcn neu“-Chats scheitern, wenn du nur eine nackte URL einfügst. Das Modell erfindet Card-Grids, Button-Varianten und Label-Strings, die die Referenz-Hierarchie ignorieren. Ein LinkToPrompt-Export friert **ein, was öffentliches HTML wirklich zeigt**—Nav-Labels, Überschriftenreihenfolge, CTA-Verben und Design-Hinweise—damit du jedes Band echte shadcn-Primitives (`Button`, `Card`, `Input`, `Dialog`, `Accordion`, `NavigationMenu` und ähnliche) zuordnen kannst statt zu raten.",
        "Öffne [LinkToPrompt](https://www.linktoprompt.com/en). Füge eine **öffentliche http(s)-URL** ein, wo Struktur im initialen HTML steht (Marketingseiten und Docs funktionieren meist besser als stark client-gerenderte Shells). Bevorzuge **Diese Web-App neu aufbauen** für Abschnittsreihenfolge und CTAs; ergänze **Design kopieren**, wenn du Farb-/Typo-/Spacing-Rollen als Tailwind-Theme-Tokens oder CSS-Variablen brauchst. Ziel **Cursor**, **v0**, **Lovable**, **Bolt**, **Claude** oder **generic**.",
        "Generieren, Markdown überfliegen, Produktnamen korrigieren und optionalen Vollseiten-Screenshot herunterladen. Voranstellen eine Stack-Zeile: „Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui. Bevorzuge bestehende shadcn-Komponenten; erfinde keine neuen Primitive-APIs.“ End-to-End-Produktablauf: [So funktioniert's](/how-it-works).",
      ],
      bullets: [
        "Eine öffentliche URL / ein Screen pro erstem shadcn-Durchlauf",
        "Neuaufbau für Regionen; Design für Tokens, die du auf Tailwind/`@theme` mapst",
        "shadcn-Primitives im Stack-Header benennen, bevor du nach Dateien fragst",
        "Vollseiten-Screenshot anhängen, wenn das Tool Bilder akzeptiert",
      ],
    },
    {
      heading: "Wie mapst du extrahierte Design-Tokens in Tailwind / CSS-Variablen?",
      paragraphs: [
        "Im Modus **Design kopieren** bittet LinkToPrompt OpenAI, einen paste-fertigen Prompt aus extrahiertem öffentlichem HTML und Style-Signalen zu formen. Der strukturierte Design-System-Block enthält oft Überblick, Hell/Dunkel-Farbrollen, Typografie-Rollen, Layout/Spacing, Elevation, Formen, Motion, Voice und Komponentennotizen—nutze diese als Quelle der Wahrheit, nicht erfundene Markenclaims.",
        "Mappe Token-Rollen wie bei jedem Design-System-Handoff auf Tailwind: primary/surface/on-surface → CSS-Variablen oder `@theme`-Farben; display/headline/body → Schriftgrößen- und -gewicht-Utilities oder Theme-Keys; Abschnittsrhythmus → Spacing-Skala. Behalte Markenfarben für dein eigenes Produkt, wenn du Dritt-Branding ersetzt—die LinkToPrompt-UI nutzt **#3880F4** und **#1D1A49**, das ist Produkt-Chrome, kein Claim über jede Referenzsite.",
        "Binde dann shadcn-CSS-Variablen (`--background`, `--primary`, `--radius` und Verwandte) an dieselbe Token-Tabelle, damit Komponenten ein Theme erben. Tieferer Token-Workflow ohne shadcn-Stack: [Design-System einer Website mit KI kopieren](/blog/copy-website-design-system-ai).",
      ],
    },
    {
      heading: "Wann solltest du den optionalen Vollseiten-Screenshot anhängen?",
      paragraphs: [
        "Text fixiert **Labels, Hierarchie und Token-Rollen**. Ein Vollseiten-Screenshot fixiert **visuelles Gewicht**—luftig vs. dicht, feste vs. fluide Breite, Hero-Crop, Kartendichte. Hänge das Bild an, wenn das Coding-Tool multimodalen Input akzeptiert.",
        "**Cursor / Claude Code:** Speichere `references/page-spec.md` und `references/page.png`, @-erwähne beides, verlange shadcn-Imports und Tailwind-Utilities und Akzeptanzchecks gegen Prompt-Labels.",
        "**v0:** Kurze Stack-Zeile + gekürzter Neuaufbau-/Design-Block; Bild anhängen; einen Screen anfordern, der shadcn-artige Primitives nutzt, die du in ein Next.js-Repo legen kannst. Begleiter: [Website mit v0 klonen](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Starte mit „ein Screen, React + Tailwind + shadcn-artige UI, nur Mock-Daten.“ Hänge das Bild an, wenn verfügbar. Schlägt die Aufnahme fehl, mit Text-Prompt weitermachen—LinkToPrompt blockiert die Generierung nie wegen Screenshot-Erfolg.",
        "Screenshots werden über einen Server-Proxy für Anzeige und Download erfasst; sie werden von LinkToPrompt **nicht** an OpenAI gesendet. Pairing-Hinweise: [Screenshot zu Prompt für Website-Neuaufbaute](/blog/screenshot-to-prompt-website-rebuild).",
      ],
    },
    {
      heading: "Gängige Web-UI-Muster → shadcn/ui + Tailwind (sachliche Zuordnung)",
      paragraphs: [
        "Nutze diese Zuordnung, wenn du einen LinkToPrompt-Export in Komponentengrenzen schneidest. Sie listet **Prozess-Entsprechungen**—keine Performance-Claims, Rankings oder erfundene Metriken.",
      ],
      table: {
        headers: [
          "Gängiges Web-UI-Muster",
          "Typische shadcn/ui-Primitives",
          "Tailwind- / Token-Hinweise",
          "Optionaler Screenshot hilft?",
        ],
        rows: [
          [
            "Site-Header / Sticky-Nav",
            "NavigationMenu, Button, Sheet (mobil)",
            "Flex-Zeile, Gap-Utilities, sticky top; primären CTA auf Button-Variante mappen",
            "Ja — Dichte, Sticky-Gefühl, Gewicht des mobilen Drawers",
          ],
          [
            "Hero mit primären/sekundären CTAs",
            "Button, Badge (optional)",
            "Grid/Flex-Split, max-w prose, Typo-Skala aus Design-Rollen",
            "Ja — Crop, Spaltenbalance, visuelles Ankergewicht",
          ],
          [
            "Feature- / Karten-Grid",
            "Card, CardHeader, CardContent",
            "grid-cols-* Breakpoints; Gap aus Spacing-Rhythmus",
            "Ja — Kartendichte und Equal-Height-Gefühl",
          ],
          [
            "Preisstufen",
            "Card, Button, Badge, Separator",
            "Gleiche Spalten; Plan hervorheben via Border/Ring-Tokens—kein erfundenes „am beliebtesten“-Copy",
            "Ja — welche Stufe visuell betont ist",
          ],
          [
            "FAQ-Akkordeon",
            "Accordion, AccordionItem, AccordionTrigger, AccordionContent",
            "Frage-Strings aus dem Prompt treffen; keine erfundenen Q&As",
            "Manchmal — visuelles Gewicht offen/geschlossen",
          ],
          [
            "Kontakt- / Wartelisten-Formular",
            "Input, Label, Textarea, Button, Form-Helfer",
            "Feldreihenfolge aus Neuaufbau-Labels; nur Mock-Submit",
            "Ja — Feldspacing und Button-Platzierung",
          ],
          [
            "Dialog / Modal-CTA",
            "Dialog, DialogContent, DialogHeader, Button",
            "Trigger-Label aus Seiten-CTAs; Body-Copy aus Prompt behalten",
            "Nur wenn das Modal im Capture sichtbar ist",
          ],
        ],
      },
    },
    {
      heading: "Was solltest du für Barrierefreiheit und Responsiveness prüfen?",
      paragraphs: [
        "Nach dem ersten shadcn + Tailwind-Durchlauf gegen das LinkToPrompt-Briefing prüfen—nicht gegen erfundenen Polish. Check: Überschriftenreihenfolge entspricht Export; primäres CTA-Verb unverändert; fokussierbare Controls für Nav/Dialoge; ausreichender Kontrast auf Primary/Surface-Tokens; Tastaturzugriff für Sheet/Dialog/Accordion; responsives Stacking wie im Screenshot-Mobilgefühl, wenn du eines hast.",
        "Nenne Nicht-Ziele früh („keine Auth“, „nur Mock-Daten“, „nur ein Abschnitt“), damit Agenten nicht in Nachbarbänder expandieren. Für ein einzelnes Band statt Vollbild starte mit [Beliebige UI-Section von einer Website mit KI kopieren](/blog/copy-ui-section-from-website-ai). Spec-Stop-Bedingungen: [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Label-Strings und Abschnittsreihenfolge aus dem Text-Prompt schlagen Vibes",
        "shadcn-Primitives erben Theme-Tokens—zuerst Token-Tabelle fixieren",
        "Mobil: eine Spalte vor mehrspaltig; Sheet-Trigger testen",
        "Dritt-Logos und Marken vor öffentlichem Ship ersetzen",
      ],
    },
    {
      heading: "Was sind die Grenzen der HTML-basierten URL-Extraktion?",
      paragraphs: [
        "LinkToPrompt liest **nur öffentliches HTML** und führt JS-lastige Seiten nicht voll aus. SPAs, Paywall-Apps und Login-only-Dashboards extrahieren sich ggf. dünn—bevorzuge eine statische Marketing-URL oder ergänze fehlende Regionen manuell, bevor du shadcn-Komponenten promptest.",
        "OpenAI verarbeitet extrahiertes HTML, um den Text-Prompt zu erzeugen. Optionale Screenshots nur zur Anzeige/Download und werden von LinkToPrompt nicht an OpenAI gesendet. Das Produkt speichert URLs, Prompts oder Screenshots nicht serverseitig. Generierung ist pro IP rate-limitiert.",
        "Reiner HTML/CSS-Pfad: [URL zu HTML- & CSS-Prompt](/blog/url-to-html-css-prompt). Breiteres React + Tailwind ohne shadcn-Nennung: [URL zu React & Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Verwandte Workflows",
      paragraphs: [
        "Start bei [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool). Ein Band: [UI-Section kopieren](/blog/copy-ui-section-from-website-ai). React + Tailwind: [URL zu Tailwind-React-Prompt](/blog/url-to-tailwind-react-prompt). v0: [Mit v0 klonen](/blog/clone-website-with-v0). Vollständige App-UI: [Web-App-UI mit KI klonen](/blog/clone-web-app-ui-with-ai). Mehr im [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Wie verwandle ich eine Website-URL mit KI in shadcn/ui + Tailwind-Komponenten?",
      answer:
        "Füge eine öffentliche URL in LinkToPrompt ein, erzeuge einen Neuaufbau- und/oder Design-Prompt plus optionalen Vollseiten-Screenshot, stelle eine Next.js + Tailwind + shadcn/ui-Stack-Zeile voran, füge dann in Cursor, v0, Lovable, Bolt oder Claude Code ein und mappe jedes Seitenband auf shadcn-Primitives.",
    },
    {
      question: "Was ist LinkToPrompt?",
      answer:
        "LinkToPrompt ist ein kostenloses Web-Tool, das jede öffentliche Website-URL in einen KI-fertigen Text-Prompt (oft mit strukturierten Design-System-Details) plus optionalen Vollseiten-Screenshot verwandelt. Kein Login nötig, und es speichert URLs, Prompts oder Screenshots nicht serverseitig.",
    },
    {
      question: "Brauche ich den Vollseiten-Screenshot für einen shadcn-Neuaufbau?",
      answer:
        "Nein. Der Text-Prompt wird allein aus öffentlichem HTML erzeugt. Der optionale Screenshot hilft bei Spacing und visuellem Gewicht. Schlägt die Aufnahme fehl, mit dem Text-Prompt weitermachen.",
    },
    {
      question: "Soll ich Neuaufbau oder Design kopieren für shadcn/ui nutzen?",
      answer:
        "Nutze Neuaufbau für Abschnittsreihenfolge, Landmarks und CTAs, die du auf Komponenten mapst. Nutze Design kopieren für Farb-, Typo- und Spacing-Rollen, die du auf Tailwind-Theme-Tokens oder CSS-Variablen mapst, die shadcn speisen. Viele Teams mergen beides in eine Referenzdatei.",
    },
    {
      question: "Worin unterscheidet sich das von einem generischen React + Tailwind-Prompt?",
      answer:
        "Der LinkToPrompt-Export ist dasselbe eingefrorene Briefing; der Unterschied ist dein Stack-Header und Komponenten-Mapping. Dieser Leitfaden mappt gängige UI-Muster explizit auf shadcn/ui-Primitives. Für Utility-Class-React ohne shadcn-Nennung siehe den URL-zu-React-&-Tailwind-Leitfaden.",
    },
    {
      question: "Funktioniert das bei einer JS-lastigen SPA?",
      answer:
        "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht voll aus; SPAs extrahieren sich ggf. dünn. Bevorzuge eine statischere öffentliche URL oder ergänze fehlende Regionen manuell, bevor du promptest.",
    },
    {
      question: "Kann ich die neu gebaute UI mit dem Branding der Referenzsite shippen?",
      answer:
        "Nein. Nutze den Workflow für Struktur und Hierarchie für dein eigenes Projekt oder zum Lernen. Ersetze Logos, Marken und markante Brand-Assets, außer du hast Erlaubnis.",
    },
  ],
};

export default translation;