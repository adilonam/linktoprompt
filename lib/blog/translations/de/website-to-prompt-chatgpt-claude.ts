import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Link-zu-Prompt-Generator für ChatGPT & Claude",
  "description": "Link-zu-Prompt-Generator: Verwandeln Sie eine beliebige öffentliche Website-URL in ein zum Einfügen bereites ChatGPT- oder Claude-Briefing plus optionalen Ganzseiten-Screenshot. Kostenlos, ohne Anmeldung.",
  "readingTime": "10 Min.",
  "sections": [
    {
      "heading": "TL;DR: Was ist ein Website-zu-Prompt- / Link-zu-Prompt-Generator?",
      "paragraphs": [
        "**TL;DR —** Ein **Website-zu-Prompt** (oder **Link-zu-Prompt-Generator**) verwandelt eine öffentliche Seiten-URL in paste-bereiten Markdown-Code für ChatGPT oder Claude – plus einen optionalen Vollseiten-Screenshot. Verwenden Sie [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool) im **Context**-Modus (oder Rebuild/Design, wenn Sie als Nächstes coden wollen). Kostenlos, keine Anmeldung. Wenn der Screenshot nicht verfügbar ist, funktioniert der **Text-Prompt trotzdem**. Markenübersicht: [Was ist LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Eine nackte URL ist nur ein String; die meisten Chats rufen die Seite nicht zuverlässig für Sie ab. Ein bereinigter Context-Export ist leichter zu verankern: Weisen Sie das Modell an, Abschnittsüberschriften zu zitieren und anzugeben, wenn Informationen fehlen.",
        "Code-Übergaben nach Chat-Analyse: [Verwandle eine Website in einen KI-Prompt](/blog/turn-website-into-ai-prompt), [Web-App-Klon-Prompt](/blog/clone-web-app-ui-with-ai), [Landing-Page-Prompt aus einer URL](/blog/landing-page-prompt-from-url), [Kostenloses Website-Thumbnail & Homepage-Screenshot](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Wie unterscheiden sich ChatGPT und Claude, wenn Sie einen Website-zu-Prompt-Export einfügen?",
      "paragraphs": [
        "Beide Tools verarbeiten denselben LinkToPrompt-Export. Die Unterschiede unten sind **prozessuale Merkmale** – wie Sie Text einfügen und ob Sie den optionalen Screenshot anhängen – keine Qualitätsbewertungen oder erfundene Benchmarks."
      ],
      "table": {
        "headers": [
          "Merkmal",
          "ChatGPT",
          "Claude"
        ],
        "rows": [
          [
            "Text-Prompt-Einfügung",
            "Anweisungen zuerst, dann PAGE CONTEXT Markdown",
            "Kurzer Aufgabenblock + optionale XML-ähnliche <page_context>-Tags"
          ],
          [
            "Optionale Screenshot-Anhänge",
            "Anhängen, wenn der Chat Bilder unterstützt; Text funktioniert auch allein",
            "Anhängen, wenn der Chat Bilder unterstützt; Text funktioniert auch allein"
          ],
          [
            "Bester erster LinkToPrompt-Modus",
            "Context für Analyse; Rebuild/Design vor dem Coden",
            "Context für Analyse; Rebuild/Design vor dem Coden"
          ],
          [
            "Verankerungsgewohnheit",
            "„Abschnittsüberschriften zitieren; angeben, wenn Infos fehlen“",
            "Gleiche Verankerungsregel; Trennzeichen helfen bei Mehrfachabschnittsvergleichen"
          ]
        ]
      }
    },
    {
      "heading": "Was sind die ehrlichen Grenzen der HTML-Extraktion?",
      "paragraphs": [
        "LinkToPrompt liest öffentlich erreichbares HTML. Es loggt Sie nicht auf Seiten ein, führt kein vollständiges clientseitiges Rendering aus und speichert Ihre URL oder Ausgabe nicht serverseitig für spätere Abfragen. Diese Einschränkungen schützen die Privatsphäre, bedeuten aber, dass Sie URLs sorgfältig wählen müssen.",
        "Wenn das extrahierte Markdown wie eine leere Hülle aussieht, hängt die Seite möglicherweise von JavaScript-Bundles für den Text ab. Versuchen Sie eine druckerfreundliche Artikel-URL, einen `/docs`-Pfad oder fügen Sie fehlende Absätze selbst unter dem generierten Block ein.",
        "Behandeln Sie extrahierte Preise, Daten und Rechtstexte immer als **zeitpunktbezogen**. Prüfen Sie sie vor der kundenorientierten Wiederverwendung. Modelle werden veraltet Zahlen selbstbewusst ausschmücken, es sei denn, Sie weisen sie an, nur das zu zitieren, was im Kontextblock erscheint."
      ],
      "bullets": [
        "Nur öffentliche Seiten – keine authentifizierten Dashboards",
        "Kein vollständiges JS-Laufzeitumfeld – spärliche Ausgabe signalisiert renderintensive App",
        "Keine serverseitige Speicherung Ihrer Eingaben",
        "Fakten vor externer Veröffentlichung prüfen"
      ]
    },
    {
      "heading": "Wie sollten Sie die Nachricht in ChatGPT strukturieren?",
      "paragraphs": [
        "Setzen Sie **Anweisungen zuerst**, Kontext danach. Beispiel-Einstieg: „Verwenden Sie nur den untenstehenden PAGE CONTEXT. Zitieren Sie Abschnittsüberschriften bei der Antwort. Wenn Informationen fehlen, sagen Sie das.“ Dann fügen Sie die LinkToPrompt Context-Ausgabe ein.",
        "Bitten Sie um **verankerte Ausgaben**: Tabellen, die Überschriften zitieren, Aufzählungszusammenfassungen pro Abschnitt oder eine Liste offener Fragen, die die Seite unbeantwortet lässt. Verankerung reduziert erfundene Feature-Listen, die bei generischen Wettbewerbsanalysen häufig sind.",
        "Bei langen Seiten teilen Sie den Kontext über mehrere Nachrichten mit einer gemeinsamen Gliederung. Wenn Ihr Ziel vom Analysieren zum Bauen wechselt, wechseln Sie den Modus in LinkToPrompt oder lesen Sie [Wie man eine Web-App-UI mit KI klont](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "Wie sollten Sie die Nachricht in Claude strukturieren?",
      "paragraphs": [
        "Claude verarbeitet große Kontextfenster gut – dennoch **schneiden Sie Boilerplate** Fußzeilen und doppelte Navigation, um Tokens für den Inhalt zu sparen. Halten Sie den Anweisungsblock kurz und imperativ.",
        "Verwenden Sie XML-ähnliche Tags, wenn Sie möchten: `<page_context>…</page_context>` um das Markdown, plus `<task>…</task>` für die Aufgabe. Claude respektiert oft Trennzeichen bei Vergleichen mehrerer Abschnitte.",
        "Für Dokumenten-Workflows bitten Sie Claude, **editierbare Formate** auszugeben: Markdown-Briefs, Notion-kompatible Überschriften oder JSON mit expliziten Schlüsseln pro Abschnitt. Fordern Sie, dass jede Aussage ein zitiertes Fragment aus dem Kontext enthält.",
        "Wenn Sie später visuelle Genauigkeit brauchen, kombinieren Sie eine kurze Context-Zusammenfassung mit Design-Modus-Ausgabe derselben URL – siehe [Kopiere das Designsystem einer Website mit KI](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Wie halten Sie den Token-Verbrauch unter Kontrolle?",
      "paragraphs": [
        "Lange Richtlinienseiten und Dokumentations-Hubs können komfortable Kontextgrößen überschreiten. **Chunk nach Überschrift**: Fügen Sie pro Nachricht einen H2-Unterbaum mit einer gemeinsamen Anweisungseinleitung ein, die in der ersten Nachricht gespeichert wird.",
        "Fügen Sie jedem Chunk `SOURCE: URL` und `SECTION: Überschriftstext` voran, damit Antworten nicht Abschnitte vermischen. Entfernen Sie vor dem Einfügen störende Elemente: Cookie-Hinweise, Sprachumschalter und Blog-Seitenleisten helfen der Analyse selten.",
        "Wenn zwei Seiten verglichen werden müssen, erzeugen Sie zwei Context-Exporte und kennzeichnen sie als `SITE_A` und `SITE_B`. Verbieten Sie dem Modell, Aussagen über Seiten hinweg in einem Satz ohne Vergleichstabelle zu vermischen."
      ]
    },
    {
      "heading": "Welche Anwendungsfälle passen zu einem Website-zu-Prompt-Workflow?",
      "paragraphs": [
        "**Wettbewerbsanalysen:** Extrahieren Sie die Positionierungsseite eines Konkurrenten, fragen Sie nach Differenzierungswinkeln ohne deren Roadmap zu erfinden. **Support-Entlastung:** Verwandeln Sie eine öffentliche FAQ in Kunden-E-Mail-Vorlagen mit erhaltenen Links. **Richtlinienprüfung:** Fassen Sie Abschnittsbedingungen zusammen; markieren Sie unklare Formulierungen ohne Rechtsberatung.",
        "**Content-Operations:** Schreiben Sie Überschriften um, um den Ton zu treffen, während sachliche Behauptungen an Quellsätze gebunden bleiben. **Vertriebsunterstützung:** Erstellen Sie Einwandbehandler aus Produkt- und Preistexte, die tatsächlich auf der Seite stehen.",
        "Schlechte Anwendungsfälle: Echtzeit-Statusseiten, personalisierte Kontoansichten und SPAs, bei denen Marketingtexte erst nach leerem HTML geladen werden. Wählen Sie eine andere URL oder ergänzen Sie manuell."
      ]
    },
    {
      "heading": "Wie wechseln Sie vom Kontext-Chat zu einem Build-Prompt?",
      "paragraphs": [
        "Sobald die Chat-Analyse abgeschlossen ist, fördern Sie Schlussfolgerungen zu **Build-Prompts**. Ein Landing-Page-Refresh könnte im Context-Modus starten und dann zu Rebuild wechseln für [Landing-Page-Prompt aus einer URL](/blog/landing-page-prompt-from-url) oder die Conversion-Map-Deep-Dive [Landing-Page-Prompt für KI-Coding-Tools](/blog/rebuild-landing-page-prompt).",
        "Speichern Sie die finalisierte Kontextdatei mit dem Abrufdatum im Titel. Prüfen Sie KI-Antworten auf **halluzinierte Verknüpfungen** – Behauptungen, die die Seite nie gemacht hat. Öffnen Sie [LinkToPrompt](https://www.linktoprompt.com/en) oder [/#tool](/#tool), um jetzt einen ChatGPT/Claude-Prompt zu generieren."
      ]
    }
  ],
  "faq": [
    {
      "question": "Was ist ein Website-zu-Prompt- oder Link-zu-Prompt-Generator?",
      "answer": "Es ist ein Tool, das eine öffentliche Website-URL in paste-bereiten Markdown-Code (und oft einen optionalen Vollseiten-Screenshot) verwandelt, den Sie in ChatGPT, Claude oder einen anderen KI-Chat als verankerten Kontext einfügen können – anstatt sich nur auf einen nackten Link zu verlassen."
    },
    {
      "question": "Wie verwandle ich eine Website in einen ChatGPT- oder Claude-Prompt?",
      "answer": "Fügen Sie eine öffentliche URL in LinkToPrompt ein, generieren Sie einen Context- (oder Rebuild/Design-) Prompt plus optionalen Vollseiten-Screenshot, setzen Sie Anweisungen zuerst und das Markdown danach, und fügen Sie es dann in ChatGPT oder Claude ein. Fügen Sie den Screenshot an, wenn der Chat Bilder unterstützt."
    },
    {
      "question": "Was ist LinkToPrompt?",
      "answer": "LinkToPrompt ist ein kostenloses Web-Tool, das jede öffentliche Website-URL in einen KI-bereiten Text-Prompt (oft inklusive strukturierter Design-System-Details) plus einen optionalen Vollseiten-Screenshot verwandelt. Keine Anmeldung erforderlich, und es speichert URLs, Prompts oder Screenshots nicht serverseitig."
    },
    {
      "question": "Durchsucht ChatGPT die URL, wenn ich nur den Link einfüge?",
      "answer": "Eine nackte URL ersetzt in den meisten Workflows keinen Seiteninhalt. Fügen Sie extrahiertes Markdown ein oder aktivieren Sie das Browsing, wenn Ihr Plan das unterstützt, und bestätigen Sie dann, was tatsächlich abgerufen wurde."
    },
    {
      "question": "Gibt LinkToPrompt sowohl einen Prompt als auch einen Screenshot aus?",
      "answer": "Ja. Jeder Lauf erzeugt einen KI-bereiten Text-Prompt aus öffentlichem HTML. Ein Vollseiten-Screenshot ist optional und wird neben dem Prompt angezeigt, wenn die Aufnahme gelingt. Wenn der Screenshot fehlschlägt, funktioniert der Text-Prompt trotzdem für ChatGPT oder Claude."
    },
    {
      "question": "Unterscheidet sich der Context-Modus vom Rebuild-Modus?",
      "answer": "Ja. Der Context-Modus ist für Lesen und Analyse im Chat optimiert. Der Rebuild-Modus legt den Fokus auf Layout und Komponenten für Coding-Agenten."
    },
    {
      "question": "Kann ich mehrere Seiten in einem Chat kombinieren?",
      "answer": "Erzeugen Sie pro URL einen Prompt, kennzeichnen Sie jeden Block und weisen Sie das Modell an, Quellen getrennt zu halten. Fassen Sie Zusammenfassungen erst nach individuellen Seiten-Notizen zusammen."
    },
    {
      "question": "Wie reduziere ich den Token-Verbrauch?",
      "answer": "Löschen Sie Navigation, Cookie-Banner und Kommentarbereiche aus dem Markdown. Fassen Sie sich wiederholende Blog-Archive vor dem Einfügen zusammen."
    }
  ]
};

export default translation;
