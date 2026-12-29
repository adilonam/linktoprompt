import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Cursor Copy: Website mit einem Prompt klonen",
  description:
    "Cursor copy / Website klonen: Öffentliche URL einfügen für einen kostenlosen Rebuild-Prompt plus optionalen Screenshot, beides im Repo speichern, einen Screen neu bauen.",
  readingTime: "11 Min.",
  sections: [
    {
      heading:
        "TL;DR: Wie klont man eine Website mit Cursor (Cursor Copy)?",
      paragraphs: [
        "**TL;DR —** **Cursor copy** / **eine Website mit Cursor klonen** bedeutet einen UI-Rebuild aus einem strukturierten Prompt—nicht `git clone` eines Repos. Füge eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool) ein, wähle **Rebuild** (oder **Design**), setze das Ziel auf **Cursor** und erzeuge ein kostenloses URL-zu-Prompt-Briefing plus einen **optionalen Full-Page-Screenshot**. Speichere beides im Repo, @-erwähne sie und baue einen Screen mit klaren Abnahmekriterien neu. Cursor zu bitten, „diese Website zu klonen“, nur mit einer nackten URL scheitert meist—der Agent füllt Lücken mit generischen Layouts. Wenn das Bild fehlt, **funktioniert der Text-Prompt weiter**.",
        "Du erhältst einen KI-fertigen Text-Prompt aus öffentlichem HTML via OpenAI plus einen optionalen Full-Page-Screenshot zum Download. LinkToPrompt sendet den Screenshot **nicht** an OpenAI. Markenüberblick: [Was ist LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Multi-Tool-UI-Playbook: [Web-App-Klon-Prompt](/blog/clone-web-app-ui-with-ai). Lovable/Bolt/v0-Einfügeschritte: [Website zu Lovable-, Bolt- oder v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt). Landing-Übergabe: [Landing-Page-Prompt aus einer URL](/blog/landing-page-prompt-from-url).",
      ],
    },
    {
      heading: "Was bekommst du aus einer öffentlichen URL für Cursor?",
      paragraphs: [
        "LinkToPrompt lädt öffentliches HTML (mit SSRF-Checks), extrahiert Signale wie Titel, Meta/OG-Tags, Überschriften, Nav-Links, Buttons, Formulare, sichtbaren Text innerhalb eines Budgets, Bild-Alts, Farben und verlinkte Fonts und bittet OpenAI, einen polierten Prompt für Modus und Ziel-Tool zu formen.",
        "Für Klonen relevante Modi: **Rebuild this web app** für Regionen, Komponenten und CTAs; **Copy the design** für Farben, Typografie und Abstands-Hinweise; **Page as context**, wenn du Recherche-Notizen statt eines Rebuild-Briefings willst; **Custom**, wenn du eigenen Zieltext hinzufügst.",
        "Ehrliche Grenzen: Die App liest nur öffentliches HTML und führt JS-lastige Seiten nicht voll aus; sie speichert URLs, Prompts oder Screenshots nicht serverseitig. Bevorzuge Marketing- oder Docs-URLs, wo die Struktur im Initial-Dokument steht. Produkttour: [So funktioniert’s](/how-it-works).",
      ],
      bullets: [
        "Text-Prompt: Labels, Hierarchie und Layout-Hinweise aus öffentlichem HTML",
        "Optionaler Full-Page-Screenshot: visuelle Begleitung für Abstand und Gewicht",
        "Ziel-Tool auf Cursor, damit das Framing zu dateiorientierten Agenten passt",
        "Keine Konten; Generierung ist pro IP rate-limitiert",
      ],
    },
    {
      heading:
        "Welche Schritte führen von der URL zum Cursor-Klon-Prompt?",
      paragraphs: [
        "**1. Einen Screen wählen.** Eine einzelne öffentliche Seite—Landing-Hero, Pricing oder Settings—nicht ein ganzes Produkt. Öffne [/#tool](/#tool) und füge die URL ein.",
        "**2. Generierung konfigurieren.** Modus: Rebuild (Struktur) oder Design (Tokens). Ziel: **Cursor**. Optionalen Screenshot aktiv lassen, wenn du im Agent-Chat eine visuelle Referenz anhängen willst.",
        "**3. Markdown bearbeiten.** Produktnamen korrigieren, laute Footer-/Legal-Zeilen kürzen, Stack-Vorgaben ergänzen („Next.js App Router, TypeScript, Tailwind“) und **Non-Goals** listen (kein Auth, nur Mock-Daten). Speichern als z. B. `references/page-spec.md` im Repo.",
        "**4. Screenshot speichern.** Full-Page-Bild herunterladen, wenn es erscheint (z. B. `references/page.png`). Schlägt die Aufnahme fehl, mit Text-Prompt weitermachen und visuelle Unbekannte selbst notieren.",
        "**5. Cursor briefen.** In Agent/Chat das Markdown @-erwähnen (und das Bild, wenn dein Cursor-Setup Bilder akzeptiert). Kurzen Plan anfordern, der Regionen auf Dateien mappt, dann implementieren. Struktur zuerst, Feinschliff danach.",
      ],
      bullets: [
        "Eine Referenz-URL pro erster Cursor-Sitzung",
        "Bearbeitetes Markdown in Git, kein Einmal-Paste, das verschwindet",
        "Explizite Non-Goals und Stack in derselben Nachricht wie die Spec",
        "Abnahme-Checks an Strings im Prompt und Layout im Screenshot gekoppelt",
      ],
    },
    {
      heading:
        "Wie briefst du Cursor, damit der Klon auf Kurs bleibt?",
      paragraphs: [
        "Benenne **Dateigrenzen** vorab: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. LinkToPrompt-Rebuild-Abschnitt einfügen oder @-anhängen als eingezäunter `reference spec`. Sage Cursor, das Markdown ist normativ für **Labels und Abschnittsreihenfolge**; der Screenshot (falls angehängt) ist normativ für **Abstand, Ausrichtung und visuelles Gewicht**—und verbiete erfundene Testimonials, Metriken oder Preise, die im Text nicht stehen.",
        "Vor großen Diffs einen Plan verlangen: Komponenten listen, Props für datengetriebene Bänder, Mock-Fixtures passend zu Referenz-Strings. Dann Implementierung freigeben. Follow-ups sollten chirurgisch sein („H1 an String in `page-spec.md` anpassen“) statt „Seite neu machen“.",
        "Referenz-Artefakte im Repo halten, damit spätere Sitzungen dieselben Dateien @-erwähnen können. LinkToPrompt speichert keine Generierungs-Historie für dich—Git ist der Audit-Trail.",
        "Landing-Konversionsstruktur: [Landing-Page-Prompt aus einer URL](/blog/landing-page-prompt-from-url) und [Landing-Rebuild-Prompts](/blog/rebuild-landing-page-prompt). Spec-Disziplin: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Wann Rebuild- vs. Design-Modus in Cursor?",
      paragraphs: [
        "**Rebuild**, wenn du Komponenten-Regionen und CTA-Copy brauchst. **Design**, wenn der erste Durchlauf strukturell stimmt, Farben, Typ-Rollen oder Abstand aber nicht—dann einen kurzen Token-Block in denselben Cursor-Thread einfügen. Viele Teams mergen beide Exporte in ein `page-spec.md`, bevor sie Code anfordern.",
        "Wenn du vor allem Recherche-Notizen für ChatGPT oder Claude statt eines Dateiplans brauchst, nutze Context-Modus und [Website-zu-Prompt-Generator](/blog/website-to-prompt-chatgpt-claude)—und bring Erkenntnisse als Constraints zurück zu Cursor.",
        "Als Nächstes App-Router-Dateien? Siehe [HTML-zu-Next.js-Konversions-Prompt](/blog/url-to-nextjs-prompt).",
      ],
    },
    {
      heading:
        "Was solltest du prüfen, bevor der Cursor-Klon als fertig gilt?",
      paragraphs: [
        "Vergleiche **Informationsarchitektur**: gleiche primäre Nav-Labels, gleiche Abschnittsreihenfolge, gleiche Überschriftenebenen wie im bereinigten Prompt. Dann visuelle Hierarchie gegen den Screenshot auf einer im Brief genannten Desktop-Breite prüfen.",
        "Erfundene Business-Copy löschen—fake Stats, Awards oder Testimonials. Responsives Verhalten selbst prüfen; Agenten liefern oft Desktop-first-Layouts.",
        "Weitere Workflows im [Blog](/blog), oder zurück zu [LinkToPrompt](https://www.linktoprompt.com/en), wenn sich die Live-Referenzseite ändert und du einen frischen Export brauchst. Kostenlose Captures: [Website-Thumbnail & Homepage-Screenshot](/blog/full-page-website-screenshot-free).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Wie klone ich eine Website mit Cursor (vs. ein Git-Repo klonen)?",
      answer:
        "Eine Website in Cursor klonen heißt, eine öffentliche Seite aus einem strukturierten Prompt neu zu bauen—not `git clone`. Erzeuge mit LinkToPrompt ein URL-zu-Prompt-Briefing (und optionalen Screenshot), speichere es im Repo, @-erwähne es und bitte Cursor, einen Screen mit klaren Abnahmekriterien umzusetzen.",
    },
    {
      question:
        'Was bedeuten „Cursor copy“ oder ein Website-Klon-Prompt?',
      answer:
        "Ein eingefrorenes, KI-fertiges Markdown-Briefing (plus optionaler Full-Page-Screenshot), das Labels, Abschnitte und Layout einer öffentlichen Seite beschreibt, damit Cursor den Screen kopieren/neu bauen kann, ohne aus einer nackten URL zu raten.",
    },
    {
      question:
        "Kann Cursor die Live-URL öffnen statt LinkToPrompt zu nutzen?",
      answer:
        "Du kannst eine URL in den Chat einfügen, aber Cursor braucht trotzdem eine zuverlässige Seitenbeschreibung. LinkToPrompt macht aus einer öffentlichen URL ein bearbeitbares Markdown-Briefing (und optionalen Screenshot), das du in Git versionieren und konsistent @-erwähnen kannst.",
    },
    {
      question:
        "Muss der Screenshot für den Cursor-Workflow funktionieren?",
      answer:
        "Nein. LinkToPrompt erzeugt den Text-Prompt auch ohne Screenshot. Bild anhängen, wenn du es hast; sonst mit Text weitermachen und visuelle Lücken selbst notieren.",
    },
    {
      question:
        "Welchen LinkToPrompt-Modus für Klonen in Cursor?",
      answer:
        "Rebuild für Struktur und CTAs; Design für Tokens und visuelle Hierarchie. Viele Teams fahren beide und mergen die Abschnitte in eine Referenzdatei, bevor sie Cursor prompten.",
    },
    {
      question: "Funktioniert das bei einer JS-lastigen SPA?",
      answer:
        "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht voll aus; SPAs können dünn extrahiert werden. Bevorzuge eine statische Marketing- oder Docs-URL oder ergänze fehlende Regionen manuell, bevor du Cursor briefst.",
    },
    {
      question:
        "Ist es legal, das Design einer anderen Site in Cursor zu klonen?",
      answer:
        "Eine öffentliche Seite als Lern- oder Prototyp-Spec zu nutzen ist üblich, aber Urheberrecht, Marke und Trade Dress gelten weiter. Mit eigenem Branding neu bauen, außer du hast Erlaubnis für markante Designs oder Assets.",
    },
    {
      question:
        "Liefert LinkToPrompt Prompt und Screenshot für Cursor?",
      answer:
        "Ja. Du erhältst einen KI-fertigen Text-Prompt aus öffentlichem HTML und einen optionalen Full-Page-Screenshot zum Download. Fehlt der Screenshot, funktioniert der Text-Prompt weiter für @-Mention-Workflows in Cursor.",
    },
  ],
};

export default translation;