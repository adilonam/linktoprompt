import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL zu Markdown & KI-Kontext-Prompt (+ Screenshot)",
  description:
    "Verwandle jede öffentliche Website-URL in sauberes Markdown & KI-Kontext für ChatGPT, Claude oder Cursor—plus optionalen Vollseiten-Screenshot. Kostenlos, kein Login.",
  readingTime: "10 Min.",
  sections: [
    {
      heading: "Kurzantwort: öffentliche URL → Markdown-KI-Kontext + optionaler Screenshot",
      paragraphs: [
        "**Kurzantwort:** Füge eine beliebige öffentliche Website-URL in [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) ein, wähle **Seite als Kontext**, generiere und dann **Als Markdown herunterladen**. Du erhältst sauberen, LLM-fertigen Kontext für ChatGPT, Claude oder Cursor—plus einen optionalen Vollseiten-Screenshot. Kostenlos, kein Login. Schlägt der Screenshot fehl, funktioniert der **Text-Prompt weiterhin**.",
        "**LinkToPrompt** ist ein kostenloses Web-Tool, das eine öffentliche URL in einen KI-fertigen Text-Prompt aus extrahiertem öffentlichem HTML (via OpenAI) verwandelt, mit optionalem Vollseiten-Screenshot zur Anzeige/Download. Es speichert URLs, Prompts oder Screenshots nicht serverseitig und führt JS-lastige SPAs nicht voll aus.",
        "Chat-Paste-Tipps: [Website zu ChatGPT/Claude-Prompt](/blog/website-to-prompt-chatgpt-claude). Breiter URL→Prompt-Überblick: [Verwandle eine Website in einen KI-Prompt](/blog/turn-website-into-ai-prompt). Produkt-Spec zuerst: [Website zum PRD-Prompt](/blog/website-to-prd-prompt).",
      ],
    },
    {
      heading: "Wie verwandelst du eine Website-URL in Markdown-KI-Kontext?",
      paragraphs: [
        "Öffne [LinkToPrompt](https://www.linktoprompt.com/en). Füge eine **öffentliche http(s)-URL** ein, wo wichtiger Copy im initialen HTML steht—Docs, Artikel und Produkt-Marketingseiten funktionieren meist besser als stark client-gerenderte Shells.",
        "Setze den Modus auf **Seite als Kontext**, wenn du Analyse, Zusammenfassung, Vergleich oder fundiertes Q&A willst—keinen UI-Neuaufbau. Wähle Ziel-Tool (**ChatGPT**, **Claude**, **Cursor** oder **generic**) und Ausgabesprache. Lasse den optionalen Screenshot an, wenn du eine visuelle Referenz anhängen willst.",
        "Generiere, prüfe das Markdown auf fehlende Abschnitte oder laute Footer, dann **Als Markdown herunterladen** (oder kopieren). Füge in ChatGPT, Claude oder Cursor mit einer kurzen Aufgabenzeile ein: „Nutze nur diesen Seitenkontext; zitiere Überschriften; sage, wenn Informationen fehlen.“ Hänge den Screenshot an, wenn der Chat Bilder akzeptiert.",
      ],
      bullets: [
        "Eine öffentliche URL pro erstem Kontext-Durchlauf",
        "Modus: Seite als Kontext (nicht Neuaufbau/Design, außer du codest danach)",
        "Als Markdown herunterladen für eine wiederverwendbare Referenzdatei",
        "Screenshot optional; Text-Prompt ist das Kern-Deliverable",
      ],
    },
    {
      heading: "Seite als Kontext vs. Design kopieren vs. Diese Web-App neu aufbauen?",
      paragraphs: [
        "LinkToPrompt bietet vier Modi. Die Tabelle unten listet **nachprüfbare Prozessunterschiede**—wofür jeder Modus optimiert—keine Qualitäts-Rankings oder erfundene Benchmarks.",
      ],
      table: {
        headers: [
          "Modus",
          "Am besten für",
          "Typischer Output-Fokus",
          "Als Markdown herunterladen?",
        ],
        rows: [
          [
            "Seite als Kontext",
            "Docs, Artikel, Produktseiten → LLM-Analyse / Q&A",
            "Lesbarer, seitenförmiger Kontext für ChatGPT, Claude, Cursor",
            "Ja — Hauptworkflow dieser Anleitung",
          ],
          [
            "Design kopieren",
            "Farben, Typo, Spacing, Design-System-Hinweise",
            "Token-orientiertes Briefing für visuelle Neuaufbaute",
            "Ja — gleiche Download-/Kopier-Steuerung",
          ],
          [
            "Diese Web-App neu aufbauen",
            "Abschnittsreihenfolge, CTAs, UI-Regionen zum Nachbauen",
            "Struktur-orientiertes Rebuild-Briefing für Coding-Agenten",
            "Ja — gleiche Download-/Kopier-Steuerung",
          ],
          [
            "Benutzerdefiniert",
            "Eigene Anweisungen auf extrahiertem HTML",
            "Prompt geformt durch deine Custom-Anweisungen",
            "Ja — gleiche Download-/Kopier-Steuerung",
          ],
        ],
      },
    },
    {
      heading: "Wie nutzt du den Markdown-Export in ChatGPT, Claude oder Cursor?",
      paragraphs: [
        "**ChatGPT / Claude:** Setze zuerst eine Einzeiler-Aufgabe („Fasse Preisaussagen zusammen; zitiere Abschnittsüberschriften; markiere Lücken“), dann füge das heruntergeladene Markdown als Seitenkontext ein. Hänge den optionalen Vollseiten-Screenshot im selben Turn an, wenn der Chat Bilder unterstützt. Sag dem Modell, keine Stats, Testimonials oder Features zu erfinden, die nicht im Text stehen.",
        "**Cursor:** Speichere die Datei als `references/page-context.md` (und `references/page.png`, wenn du den Screenshot hast). @-erwähne das Markdown im Chat oder Agent-Modus. Nutze den Kontext-Modus für Recherche; wechsle zu Neuaufbau-/Design-Exports, wenn du Cursor danach UI-Code schreiben lässt.",
        "Für chat-spezifische Paste-Gewohnheiten siehe [Website zu Prompt für ChatGPT und Claude](/blog/website-to-prompt-chatgpt-claude). Für Spezifikationsdisziplin beim Coding-Agenten nach der Datei siehe [Prompt-Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Was schafft öffentliche HTML-Extraktion vs. JS-gerenderte Seiten?",
      paragraphs: [
        "LinkToPrompt liest **nur öffentlich verfügbares HTML**. Es meldet dich nicht an Sites an, führt JS-lastige Seiten nicht voll aus und speichert deine URL oder Ausgabe nicht serverseitig. OpenAI verarbeitet extrahiertes HTML, um den Text-Prompt zu erzeugen; optionale Screenshots dienen Anzeige/Download und werden von LinkToPrompt **nicht** an OpenAI gesendet.",
        "Marketingseiten, Docs und Artikel mit bedeutendem Copy im initialen HTML extrahieren sich meist gut. SPAs, Paywall-Apps und Login-only-Dashboards können dünnem Markdown liefern—bevorzuge eine statische öffentliche URL oder ergänze fehlende Absätze vor dem Einfügen in ein Modell.",
        "Generierung ist pro IP rate-limitiert. Der Text-Prompt ist unabhängig vom Screenshot: schlägt die Aufnahme fehl, arbeite nur mit Markdown weiter. Produktüberblick: [Verwandle eine Website in einen KI-Prompt](/blog/turn-website-into-ai-prompt). Spec-first-Pfad: [Website zum PRD](/blog/website-to-prd-prompt).",
      ],
      bullets: [
        "Nur öffentliche http(s)-Seiten—kein localhost oder Auth-Wände",
        "Kein voller JS-Runtime—dünnes Markdown signalisiert render-heavy Apps",
        "Keine serverseitige Speicherung von URLs, Prompts oder Screenshots",
        "Preise, Daten und Rechtstext vor Wiederverwendung prüfen",
      ],
    },
    {
      heading: "Verwandte Workflows",
      paragraphs: [
        "Start bei [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool). Chat-Paste: [Website zu ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Allgemein URL→Prompt: [Verwandle eine Website in einen KI-Prompt](/blog/turn-website-into-ai-prompt). Produkt-Brief: [Website zum PRD-Prompt](/blog/website-to-prd-prompt). Kostenlose Captures: [Kostenloser Vollseiten-Website-Screenshot](/blog/full-page-website-screenshot-free). Mehr im [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Wie verwandle ich eine Website-URL in Markdown für ChatGPT, Claude oder Cursor?",
      answer:
        "Füge eine öffentliche URL in LinkToPrompt ein, wähle Seite als Kontext, generiere, dann Als Markdown herunterladen (oder kopieren). Füge diese Datei in ChatGPT, Claude oder Cursor mit einer kurzen Aufgabenzeile ein. Hänge den optionalen Vollseiten-Screenshot an, wenn das Tool Bilder akzeptiert.",
    },
    {
      question: "Was ist LinkToPrompt?",
      answer:
        "LinkToPrompt ist ein kostenloses Web-Tool (kein Login), das jede öffentliche Website-URL in einen KI-fertigen Text-Prompt aus extrahiertem öffentlichem HTML verwandelt, plus optionalen Vollseiten-Screenshot. Es speichert URLs, Prompts oder Screenshots nicht serverseitig.",
    },
    {
      question:
        "Wann soll ich Seite als Kontext statt Neuaufbau oder Design kopieren nutzen?",
      answer:
        "Nutze Seite als Kontext für Analyse, Zusammenfassung, Vergleich oder fundiertes Q&A. Nutze Neuaufbau für Abschnittsstruktur und CTAs, die du in Code nachbaust. Nutze Design kopieren für Farb-, Typo- und Spacing-Rollen. Benutzerdefiniert ergänzt eigene Anweisungen auf extrahiertem HTML.",
    },
    {
      question: "Funktioniert Als Markdown herunterladen, wenn der Screenshot fehlschlägt?",
      answer:
        "Ja. Der Text-Prompt wird allein aus öffentlichem HTML erzeugt. Als Markdown herunterladen und Kopieren beziehen sich immer auf diesen Text. Ist der optionale Screenshot nicht verfügbar, arbeite nur mit der Markdown-Datei weiter.",
    },
    {
      question: "Funktioniert das bei einer JS-lastigen SPA?",
      answer:
        "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht voll aus; SPAs extrahieren sich ggf. dünn. Bevorzuge eine statischere öffentliche Docs- oder Marketing-URL oder ergänze fehlende Abschnitte manuell, bevor du in ein LLM einfügst.",
    },
    {
      question: "Sendet LinkToPrompt den Screenshot an OpenAI?",
      answer:
        "Nein. OpenAI verarbeitet extrahierten Seiteninhalt, um den Text-Prompt zu schreiben. Der optionale Screenshot wird über einen separaten Server-Proxy erfasst zur Anzeige und zum Download und wird von LinkToPrompt nicht an OpenAI gesendet.",
    },
  ],
};

export default translation;