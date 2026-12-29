import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Landing-Page-Prompt aus einer URL (KI-Builder)",
  description:
    "Schreiben Sie einen Landing-Page-Prompt aus einer echten Referenz-URL für v0, Lovable, Bolt oder Cursor—plus optional einen Vollseiten-Screenshot. Kostenlos, ohne Anmeldung.",
  readingTime: "10 Min.",
  sections: [
    {
      heading: "TL;DR: Wie schreibt man einen Landing-Page-Prompt aus einer URL?",
      paragraphs: [
        "**TL;DR —** Ein **Landing-Page-Prompt** (oder **prompt for landing page** für Rebuilds) funktioniert am besten, wenn er von einer **echten öffentlichen Referenz-URL** ausgeht, nicht von einer vagen Bitte „mach eine moderne Landing Page“. URL in [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool) im Modus **Rebuild** einfügen, ein KI-fertiges Textbriefing plus **optionalen Vollseiten-Screenshot** erzeugen, Stack/Nicht-Ziele/CTAs bearbeiten, dann in **v0, Lovable, Bolt oder Cursor** einfügen. Kostenlos, ohne Anmeldung. Wenn die Aufnahme fehlschlägt, **funktioniert der Text-Prompt weiter**.",
        "Dieser Leitfaden ist die **URL → Builder-Übergabe**. Für ein tieferes Gerüst aus Conversion-Map und Akzeptanzkriterien (Hero, Proof, FAQ, Stop-Bedingungen) siehe [Landing-Page-Prompt für KI-Coding-Tools](/blog/rebuild-landing-page-prompt). Grundlagen der Extraktion: [Website in einen KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Warum einen Landing-Page-Prompt von einer echten Referenz-URL starten?",
      paragraphs: [
        "Bloße „prompt for landing page“-Anfragen laden zu Template-Layouts ein: generischer Hero, drei Feature-Karten, erfundene Testimonials. Eine öffentliche URL fixiert **Abschnittsreihenfolge, Überschriften, CTA-Verben und Proof-Block-Formen** aus HTML, das Sie tatsächlich sehen.",
        "LinkToPrompt lädt öffentliches HTML (mit SSRF-Prüfungen), extrahiert nützliche Seitensignale und nutzt OpenAI, um einen ausgereiften Rebuild-Prompt für Ihr Ziel-Tool zu formen. Der optionale Screenshot ist ein visueller Begleiter für Abstände und Dichte—er wird von LinkToPrompt **nicht** an OpenAI gesendet, und die Textgenerierung wartet nicht auf den Erfolg der Aufnahme.",
        "Ehrliche Grenzen: JavaScript-lastige Seiten können dünn extrahiert werden; nur-für-Login- und localhost-URLs sind nicht im Scope; URLs, Prompts und Screenshots werden serverseitig nicht gespeichert. Produktablauf: [So funktioniert es](/how-it-works).",
      ],
      bullets: [
        "Referenz-URL → feste Labels und Abschnittsreihenfolge",
        "Optionaler Vollseiten-Screenshot für visuelles Gewicht",
        "Branding und Nicht-Ziele bearbeiten, bevor Sie in einen Builder einfügen",
        "Text-Prompt funktioniert weiter, wenn der Screenshot fehlschlägt",
      ],
    },
    {
      heading: "Wie erzeugen Sie den Landing-Page-Prompt in LinkToPrompt?",
      paragraphs: [
        "1. [LinkToPrompt](https://www.linktoprompt.com/en#tool) öffnen—ohne Konto.",
        "2. Eine **öffentliche** Marketing- oder Landing-URL einfügen, bei der der Text im initialen HTML erscheint.",
        "3. **Rebuild this web app** wählen (**Copy the design** hinzufügen, wenn Sie Token-Rollen brauchen). Ziel **v0**, **Lovable**, **Bolt**, **Cursor** oder **generic**.",
        "4. Optionalen Screenshot aktiviert lassen, wenn Ihr Builder Bilder akzeptiert.",
        "5. Generieren, dann bearbeiten: primärer CTA-Text, welche Proof-Blöcke Platzhalter sind, Stack („Next.js + Tailwind“ oder Builder-Standard) und Nicht-Ziele („einzelne Seite, kein Auth, nur Mock-Daten, keine erfundenen Stats“).",
        "6. Bereinigtes Markdown in den Builder einfügen; Screenshot im gleichen Schritt anhängen, wenn verfügbar.",
      ],
    },
    {
      heading: "Wie sollten v0, Lovable, Bolt und Cursor denselben Prompt nutzen?",
      paragraphs: [
        "Der LinkToPrompt-Export ist gemeinsam. Was sich ändert, ist **wie Sie einfügen und was Sie als Nächstes fragen**. Die Tabelle listet nur Prozessfakten—keine Rankings oder erfundene Erfolgsquoten.",
      ],
      table: {
        headers: [
          "Builder",
          "Zuerst einfügen",
          "Screenshot-Gewohnheit",
          "Erste Folgefrage",
        ],
        rows: [
          [
            "v0",
            "Kurze Stack-Zeile + gekürzter Rebuild-Block (Hero → Proof → CTA)",
            "Anhängen, wenn der Chat Bilder unterstützt",
            "Ein Landing-Screen; danach in Ihre App exportieren",
          ],
          [
            "Lovable",
            "Produktsprache + Abschnittskarte; ungenutzte Auth/DB-Templates deaktivieren",
            "Anhängen wenn verfügbar; nur Text ist in Ordnung",
            "Eine Marketing-Seite; nur Mock-Daten",
          ],
          [
            "Bolt",
            "Gleiches Rebuild-Briefing; Routen/Abschnitte explizit benennen",
            "Anhängen wenn verfügbar; nur Text ist in Ordnung",
            "Ein-Seiten-Scope; keine erfundenen Preisstufen",
          ],
          [
            "Cursor",
            "`references/landing-spec.md` (+ PNG) speichern und beide @-erwähnen",
            "Normativ für Abstände; Markdown für Strings",
            "Bänder auf `app/page.tsx` + Komponenten mappen; planen dann umsetzen",
          ],
        ],
      },
    },
    {
      heading: "Was gehört in jeden Prompt für Landing-Page-Rebuilds?",
      paragraphs: [
        "Nennen Sie die **eine primäre Aktion** und sekundäre CTAs mit exaktem Button-Text aus dem Export. Listen Sie Bänder von oben nach unten: Hero, Social Proof, Feature-Grid, Vergleichs- oder Pricing-Teaser, FAQ, Footer-CTA.",
        "Markieren Sie heilig vs. dekorativ: welche Strings für QA der Referenz entsprechen müssen, welche Sie in Ihrer Markenstimme umschreiben. Verbieten Sie erfundene Testimonials, Awards und Metriken, die nicht im Textbriefing stehen.",
        "Responsive-Hinweise in Prosa (Karten bei `md` stapeln, sticky Nav ja/nein). Für eine vollständigere Conversion-Checkliste und Akzeptanzkriterien-Muster: [Landing-Page-Prompt für KI-Coding-Tools](/blog/rebuild-landing-page-prompt). Stop-Bedingungen spezifizieren: [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Primäres CTA-Verb + Ziel (Anker oder Route)",
        "Abschnittsreihenfolge wie die Referenz",
        "Platzhalterregeln für Logos, Zitate und Stats",
        "Explizite Nicht-Ziele (Auth, CMS, Mehrseiten-Navigation)",
      ],
    },
    {
      heading: "Wann sollten Sie den optionalen Vollseiten-Screenshot anhängen?",
      paragraphs: [
        "Bild anhängen, wenn Abstände, Hero-Crop oder Kartendichte wichtig sind und der Builder multimodale Eingabe akzeptiert. Markdown als Quelle der Wahrheit für **Labels und Abschnittsreihenfolge** behalten; Bild für **Look**.",
        "Wenn die Aufnahme fehlschlägt, mit dem Text-Prompt weitermachen und visuelle Unbekannte selbst notieren. Kostenlose Aufnahme-Optionen und Browser-Alternativen: [Kostenlose Website-Vorschau & Homepage-Screenshot](/blog/full-page-website-screenshot-free). Begründung für die Kombination: [Nur Screenshot vs. URL-zu-Prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
      ],
    },
    {
      heading: "Welche verwandten Leitfäden sollten Sie als Nächstes lesen?",
      paragraphs: [
        "Builder-Einfügedetails: [Website zu Lovable-, Bolt- oder v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt). Cursor-Datei-Workflow: [Website mit Cursor kopieren / klonen](/blog/clone-website-with-cursor). App-Router-Gerüst: [HTML-zu-Next.js-Konversions-Prompt](/blog/url-to-nextjs-prompt). Multi-Tool-UI-Klon: [Web-App-UI-Klon-Prompt](/blog/clone-web-app-ui-with-ai). Zuerst Chat-Analyse: [Website-zu-Prompt-Generator](/blog/website-to-prompt-chatgpt-claude).",
        "Generierung starten unter [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool). Mehr im [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Was ist ein Landing-Page-Prompt (oder prompt for landing page)?",
      answer:
        "Ein strukturiertes Briefing für KI-Builder, das Conversion-Abschnitte, primäre und sekundäre CTAs, Proof-Blöcke und Nicht-Ziele abbildet—am besten gestartet von einer öffentlichen Referenz-URL über LinkToPrompt im Rebuild-Modus plus optionalem Vollseiten-Screenshot.",
    },
    {
      question: "Wie schreibe ich einen Landing-Page-Prompt aus einer URL?",
      answer:
        "Öffentliche Landing- oder Marketing-URL in LinkToPrompt einfügen, Rebuild-Prompt (und optional Screenshot) erzeugen, Stack, CTAs und Nicht-Ziele bearbeiten, dann in v0, Lovable, Bolt oder Cursor einfügen. Wenn der Screenshot fehlschlägt, mit dem Text-Prompt weitermachen.",
    },
    {
      question: "Worin unterscheidet sich das vom Rebuild-Landing-Page-Prompt-Leitfaden?",
      answer:
        "Dieser Artikel fokussiert die URL → v0/Lovable/Bolt/Cursor-Übergabe. Der Rebuild-Landing-Page-Prompt-Leitfaden geht tiefer auf Conversion-Maps, Abschnittsinventar und Akzeptanzkriterien, nachdem Sie bereits ein Briefing haben.",
    },
    {
      question: "Liefert LinkToPrompt sowohl einen Landing-Page-Prompt als auch einen Screenshot?",
      answer:
        "Ja. Der Rebuild-Modus liefert einen KI-fertigen Text-Prompt aus öffentlichem HTML, und ein optionaler Vollseiten-Screenshot erscheint daneben, wenn die Aufnahme gelingt. Wenn der Screenshot fehlschlägt, funktioniert der Text-Prompt weiter.",
    },
    {
      question: "Welchen LinkToPrompt-Modus soll ich für eine Landing Page nutzen?",
      answer:
        "Rebuild für Abschnittsstruktur und CTAs; Copy the design hinzufügen, wenn Sie Farb-, Typo- und Abstands-Rollen brauchen. Viele Teams mergen beides zu einem Prompt vor dem Einfügen in einen Builder.",
    },
    {
      question: "Kann ich denselben Prompt in v0, Lovable, Bolt und Cursor verwenden?",
      answer:
        "Ja. Vom gleichen LinkToPrompt-Export starten, dann anpassen, wie Sie einfügen: gekürzte Blöcke für v0/Lovable/Bolt oder Markdown-@-Erwähnungen im Repo für Cursor. Einen primären CTA und dieselben Nicht-Ziele über alle Tools hinweg beibehalten.",
    },
    {
      question: "Funktioniert das bei einer JavaScript-lastigen Landing Page?",
      answer:
        "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus, daher können SPAs dünn extrahiert werden. Bevorzugen Sie eine statischere öffentliche URL oder fügen Sie fehlende FAQ-/Pricing-Zeilen manuell ein, bevor Sie prompten.",
    },
  ],
};

export default translation;