import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website-Klon-Prompt für Claude Artifacts (+ Screenshot)",
  "description": "Website-Klon-Prompt / Prompt zum Klonen einer Website für Claude Artifacts: Öffentliche URL in LinkToPrompt einfügen für KI-Text plus optionalen Ganzseiten-Screenshot.",
  "readingTime": "11 Min.",
  "sections": [
    {
      "heading": "TL;DR: Was ist ein Website-Klon-Prompt für Claude Artifacts?",
      "paragraphs": [
        "**TL;DR —** Ein **Website-Klon-Prompt** (oder **Prompt zum Klonen einer Website**) ist ein strukturiertes Briefing, das Reihenfolge der Abschnitte, CTAs und Design-Hinweise einer öffentlichen Seite festhält, damit ein KI-Tool **einen Bildschirm** für Ihr Produkt neu aufbauen kann. Für **Claude Artifacts** fügen Sie eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) ein, erzeugen einen KI-fertigen Text-Prompt plus einen **optionalen Ganzseiten-Screenshot**, bearbeiten Stack/Non-Goals und fügen ihn in einen Claude-Chat ein, der ein Artifact öffnen kann. Kostenlos, ohne Anmeldung. Schlägt die Aufnahme fehl, **funktioniert der Text-Prompt weiter**.",
        "Diese Anleitung ist die **URL → Claude Artifacts**-Übergabe. Repo-Agenten, die Dateien vor Ort bearbeiten, sind anders: [Claude Code](/blog/clone-website-with-claude-code), [Cursor](/blog/clone-website-with-cursor). Wiederverwendbares Ausfüll-Gerüst (nicht Artifacts-spezifisch): [Web-App-Klon-Prompt-Vorlage](/blog/web-app-clone-prompt-template). Builder-Einfügen für v0/Lovable/Bolt: [Website zu Lovable, Bolt oder v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Warum schlägt ein eingefrorener Klon-Prompt „klone diese Website“ in Claude?",
      "paragraphs": [
        "Eine bloße Bitte „klone diese Website“ plus URL lässt Claude oft Labels raten, Karten erfinden oder auf Browsing warten, das möglicherweise nicht das erwartete HTML liefert. Ein **Klon-Prompt** von LinkToPrompt friert ein, was das **öffentliche HTML** wirklich zeigt—Nav-Labels, Überschriftenreihenfolge, Button-Verben—damit das Artifact zur Struktur passt statt einer generischen Landing Page.",
        "LinkToPrompt lädt öffentliches HTML (mit SSRF-Prüfungen), formt mit OpenAI ein KI-fertiges Briefing und kann optional einen Ganzseiten-Screenshot neben dem Text anzeigen. Der Screenshot ist **für Sie**, um ihn in Claude anzuhängen, wenn der Chat Bilder akzeptiert; LinkToPrompt sendet **keine** Screenshots an OpenAI. Die Prompt-Erzeugung wartet nicht auf den Erfolg der Aufnahme.",
        "Ehrliche Grenzen: JavaScript-lastige SPAs können dünn extrahiert werden; nur-Login- und Localhost-URLs sind außerhalb des Scopes; URLs, Prompts und Screenshots werden serverseitig nicht gespeichert. Produktablauf: [So funktioniert es](/how-it-works)."
      ],
      "bullets": [
        "Bearbeitetes Markdown = Quelle der Wahrheit für Labels und Abschnittsreihenfolge",
        "Optionaler Ganzseiten-Screenshot = Abstände und visuelles Gewicht",
        "Ein öffentlicher Bildschirm pro erstem Artifact-Durchlauf",
        "Text-Prompt funktioniert weiter, wenn der Screenshot fehlschlägt"
      ]
    },
    {
      "heading": "Wie erzeugen Sie einen Prompt zum Klonen einer Website in LinkToPrompt?",
      "paragraphs": [
        "1. Öffnen Sie [LinkToPrompt](https://www.linktoprompt.com/en#tool)—ohne Konto.",
        "2. Fügen Sie eine **öffentliche** http(s)-URL ein, bei der die Struktur im initialen HTML erscheint (Marketing- und Doku-Seiten funktionieren meist besser als schwere Client-Shells).",
        "3. Wählen Sie **Rebuild this web app** für Regionen und CTAs; **Copy the design** bei Bedarf für Farb-/Typ-/Abstandsrollen. Ziel **Claude** oder **generic**.",
        "4. Lassen Sie den optionalen Screenshot an, wenn Sie ein Bild in Claude anhängen wollen.",
        "5. Erzeugen, dann bearbeiten: Produktname, primäre CTA-Verben, Stack („Single-File-React + Tailwind für ein Artifact“ oder Ihr bevorzugter Artifact-Stack) und Non-Goals („kein Auth, nur Mock-Daten, keine erfundenen Stats oder Testimonials“).",
        "6. Bereinigtes Markdown kopieren. Screenshot herunterladen, wenn er erscheint."
      ]
    },
    {
      "heading": "Wie fügen Sie den Klon-Prompt in Claude Artifacts ein?",
      "paragraphs": [
        "Starten Sie einen Claude-Chat, der ein **Artifact** (interaktives Vorschau-Panel) erstellen kann. **Anweisungen zuerst**, dann das LinkToPrompt-Markdown unter einer klaren Überschrift wie `## Reference spec`. Bitten Sie Claude, ein einzelnes Artifact für **einen Bildschirm** zu öffnen—keine Multi-Route-App im ersten Durchlauf.",
        "Wenn der Chat Bilder akzeptiert, hängen Sie den Ganzseiten-Screenshot im **gleichen Turn** wie die erste Build-Anfrage an. Sagen Sie Claude: Markdown gewinnt bei Strings und Abschnittsreihenfolge; das Bild gewinnt bei Abstand und visuellem Gewicht. Fehlt das Bild, fahren Sie mit Text fort und notieren Sie visuelle Unbekannte selbst.",
        "Nachfragen sollten chirurgisch sein—„H1-String aus der Spec treffen“, „Hero-Abstand an den Screenshot anpassen“—nicht „die ganze Seite neu machen“. Wenn Sie Artifacts überwachsen und ein Repo brauchen, übernehmen Sie dasselbe Briefing in [Cursor](/blog/clone-website-with-cursor) oder [Claude Code](/blog/clone-website-with-claude-code)."
      ],
      "bullets": [
        "Anweisungen + Non-Goals über dem eingefügten Export",
        "Ein Artifact = ein Bildschirm (oder ein Hauptband)",
        "Screenshot anhängen, wenn verfügbar; nicht darauf blockieren",
        "Akzeptanzchecks an Labels im Prompt gebunden"
      ]
    },
    {
      "heading": "Was gehört in jeden Website-Klon-Prompt (kopierfertige Checkliste)?",
      "paragraphs": [
        "**Ziel** — Ein Satz: welchen Bildschirm Sie neu bauen und warum (Beispiel: öffentliche Pricing-Seite als statisches Artifact-Demo mit Mock-Daten für mein Produkt neu bauen).",
        "**Seiten / Abschnitte (in Reihenfolge)** — Nummerierte Liste aus dem bereinigten LinkToPrompt-Export: Header/Nav-Labels; Hero (Headline, Subcopy, CTAs); jedes Inhaltsband; relevante Footer-Spalten.",
        "**Layout & Stack** — Ziel-Viewport, Inhaltsbreite und der Artifact-freundliche Stack (z. B. eine React-Komponente mit Tailwind-Klassen). Non-Goals daneben benennen.",
        "**Design-Tokens** — Primär-/Akzent-Hex-Rollen, Typ-Rollen, Radius-Hinweise aus Design-Modus oder Ihrer Marke—keine erfundenen Lila-Defaults.",
        "**Einschränkungen** — Abschnittsreihenfolge und CTA-Labels aus diesem Briefing treffen; keine erfundenen Preise, Testimonials, Bewertungen oder Metriken; nur eigenes Branding; mit drei bis fünf Akzeptanz-Checkboxen enden.",
        "Längeres Ausfüll-Gerüst mit Interaktions-Überschriften? [Web-App-Klon-Prompt-Vorlage](/blog/web-app-clone-prompt-template). Stop-Bedingungen: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Wie vergleichen sich Claude Artifacts mit v0, Lovable, Bolt und Cursor?",
      "paragraphs": [
        "Der LinkToPrompt-**Website-Klon-Prompt** ist geteilt. Was sich ändert, ist **wo Sie einfügen und was Sie als Nächstes fragen**. Die Tabelle listet nur Prozessfakten—keine Rankings oder erfundene Erfolgsraten."
      ],
      "table": {
        "headers": [
          "Tool",
          "Was zuerst einfügen",
          "Screenshot-Gewohnheit",
          "Erste Follow-up-Anfrage"
        ],
        "rows": [
          [
            "Claude Artifacts",
            "Stack + Non-Goals + gekürzter Rebuild-Block; ein Artifact anfordern",
            "Anhängen, wenn der Chat Bilder unterstützt",
            "Ein Bildschirm; Labels polieren vor Scope-Erweiterung"
          ],
          [
            "v0",
            "Kurze Stack-Zeile + gekürzte Bänder (Hero → Proof → CTA)",
            "Anhängen, wenn verfügbar",
            "Ein Landing-Bildschirm; danach in Ihre App exportieren"
          ],
          [
            "Lovable / Bolt",
            "Produktsprache + Abschnittskarte; ungenutzte Auth/DB-Vorlagen deaktivieren",
            "Anhängen, wenn verfügbar; nur Text ist in Ordnung",
            "Einzelne Marketing-Seite; nur Mock-Daten"
          ],
          [
            "Cursor",
            "`references/page-spec.md` (+ PNG) speichern und beides @-erwähnen",
            "Normativ für Abstände; Markdown für Strings",
            "Bänder auf Dateien mappen; planen dann implementieren"
          ]
        ]
      }
    },
    {
      "heading": "Welche verwandten Anleitungen sollten Sie als Nächstes lesen?",
      "paragraphs": [
        "Claude im Terminal/Repo: [Website mit Claude Code klonen](/blog/clone-website-with-claude-code). Chat-Analyse ohne Artifact: [Website zu Prompt für ChatGPT & Claude](/blog/website-to-prompt-chatgpt-claude). Multi-Tool-UI-Klon: [Web-App-Klon: beliebige UI mit KI kopieren](/blog/clone-web-app-ui-with-ai). Nur ein Band: [Beliebige UI kopieren](/blog/copy-ui-section-from-website-ai).",
        "Starten Sie auf [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool). Mehr im [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Was ist ein Website-Klon-Prompt (oder Prompt zum Klonen einer Website)?",
      "answer": "Ein strukturiertes Briefing—meist von einer öffentlichen URL über LinkToPrompt gestartet—das Abschnittsreihenfolge, CTAs und Design-Hinweise festhält, damit ein KI-Tool einen Bildschirm für Ihr Produkt neu baut. Für Claude Artifacts fügen Sie dieses Briefing in einen Claude-Chat ein und bitten um eine einzelne Artifact-Vorschau."
    },
    {
      "question": "Wie erstelle ich einen Klon-Prompt für Claude Artifacts?",
      "answer": "Öffentliche URL in LinkToPrompt einfügen, Rebuild- (und optional Design-) Prompt plus optionalen Ganzseiten-Screenshot erzeugen, Stack und Non-Goals bearbeiten, dann in einen Claude-Chat einfügen, der ein Artifact öffnen kann. Screenshot anhängen, wenn der Chat Bilder akzeptiert. Schlägt der Screenshot fehl, mit dem Text-Prompt fortfahren."
    },
    {
      "question": "Ist das dasselbe wie Claude Code oder die Web-App-Klon-Vorlage?",
      "answer": "Nein. Diese Anleitung ist der URL → Claude Artifacts Einfüge-Pfad. Claude Code bearbeitet Dateien in einem Repo. Die Web-App-Klon-Prompt-Vorlage ist ein wiederverwendbares Ausfüll-Gerüst für verschiedene Tools, einschließlich Artifacts."
    },
    {
      "question": "Liefert LinkToPrompt sowohl einen Klon-Prompt als auch einen Screenshot?",
      "answer": "Ja. Jeder Lauf erzeugt einen KI-fertigen Text-Prompt aus öffentlichem HTML. Ein Ganzseiten-Screenshot ist optional und erscheint neben dem Prompt, wenn die Aufnahme gelingt. Schlägt der Screenshot fehl, funktioniert der Text-Klon-Prompt weiter."
    },
    {
      "question": "Kann ich denselben Website-Klon-Prompt in v0, Lovable, Bolt und Cursor verwenden?",
      "answer": "Ja. Starten Sie von derselben LinkToPrompt-Exportdatei und passen Sie das Einfügen an: ein Artifact für Claude, gekürzte Blöcke für v0/Lovable/Bolt oder In-Repo-Markdown-@-Erwähnungen für Cursor. Gleiche Non-Goals über alle Tools."
    },
    {
      "question": "Funktioniert das bei einer JavaScript-lastigen Website?",
      "answer": "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht vollständig aus; SPAs können dünn extrahiert werden. Bevorzugen Sie eine statischere öffentliche URL oder fügen Sie fehlende Labels manuell ein, bevor Sie Claude Artifacts prompten."
    },
    {
      "question": "Ist es in Ordnung, das Branding einer anderen Site aus dem Klon-Prompt zu shippen?",
      "answer": "Nein. Nutzen Sie den Workflow, um Layout und Struktur für Ihr eigenes Projekt oder zum Lernen neu zu bauen. Ersetzen Sie Logos, Marken und markante Brand-Assets, sofern Sie keine Erlaubnis haben."
    }
  ]
};

export default translation;