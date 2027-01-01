import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Website mit Base44 klonen (+ Screenshot)",
  description:
    "Website mit Base44 klonen: Öffentliche URL in LinkToPrompt einfügen für einen Base44-fertigen Prompt plus optionalen Vollseiten-Screenshot, dann in Base44s KI-Chat nachbauen. Kostenlos, kein Login.",
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: öffentliche URL → Base44-Prompt + optionaler Screenshot",
      paragraphs: [
        "**Kurzantwort:** Um **eine Website mit Base44 zu klonen**, füge eine beliebige öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/en) (oder [/#tool](/#tool)) ein, kopiere den KI-fertigen Textprompt und den optionalen Vollseiten-Screenshot, füge das Briefing dann in [Base44](https://base44.com/) ein und iteriere im KI-Chat. Kostenlos, kein Login bei LinkToPrompt. Schlägt der Screenshot fehl, **funktioniert der Textprompt weiter**.",
        "**Base44** ist eine No-Code-KI-Plattform für Websites, Apps und KI-Agenten: Du beschreibst in natürlicher Sprache, was du willst, und Base44 erzeugt Design, Layout, Seiten und Funktionalität – mit integriertem Hosting für eine Live-URL. LinkToPrompt friert ein, was eine **öffentliche** Referenzseite tatsächlich zeigt, damit Base44 nicht bei einer bloßen Zeile „klon diesen Auftritt“ rät.",
        "Lieber Lovable, Bolt oder v0? Siehe [Website mit Lovable klonen](/blog/clone-website-with-lovable), [Website mit Bolt.new klonen](/blog/clone-website-with-bolt) oder den Vergleich [Website zu Lovable-, Bolt- oder v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt). IDE-Agenten: [Website mit Cursor klonen](/blog/clone-website-with-cursor).",
      ],
    },
    {
      heading: "Wofür ist Base44 in diesem Workflow nützlich?",
      paragraphs: [
        "Base44s Website-Builder ist für chatgesteuerte Erstellung gedacht: Geschäft, Seiten und Ton beschreiben; funktionierende Site erzeugen; dann Abschnitte, Texte, Farben und Formulare im Gespräch anpassen. Offizielle Docs beschreiben auch Start aus Prompt, Plan-Modus, einem Figma-Frame oder einer eigenen bestehenden URL.",
        "Für eine **Konkurrenz- oder Referenzseite**, die du nicht kontrollierst, verlasse dich nicht allein auf Base44, um Labels mitten im Chat zu erfinden. Erzeuge zuerst ein LinkToPrompt-Briefing aus dem öffentlichen HTML und füge dann dieses eingefrorene Markdown in Base44 ein, damit Abschnittsreihenfolge und CTA-Verben verankert bleiben.",
        "Veröffentliche auf Base44s Hosting (inkl. kostenloser `.base44.app`-Adresse auf der Plattform). Custom Domains und Plan-Details stehen in Base44s Docs – prüfe dort, bevor du ein bestimmtes Plan-Feature zusagst.",
      ],
      bullets: [
        "Prompts in natürlicher Sprache → vollständige Website-Shells in Base44",
        "Design, Texte und Formulare im KI-Chat iterieren",
        "LinkToPrompt liefert das verankerte Referenz-Briefing",
        "Optionaler Vollseiten-Screenshot für visuelles Gewicht",
      ],
    },
    {
      heading: "Urheberrecht und Marken: Muster nachbauen, keine Marken-Assets",
      paragraphs: [
        "Nutze eine Referenzsite, um **Layout und Informationsarchitektur** zu lernen – Abschnittsreihenfolge, Hierarchie, Interaktionsmuster – für dein Produkt oder zum Lernen. Versende keine Logos, Marken, proprietären Illustrationen oder wörtlichen Marketing-Claims eines anderen Unternehmens als deine eigenen.",
        "In der Praxis: Ersetze Markennamen und Produkt-CTAs durch deine Texte; halte Dritt-Assets aus Production fern; nutze Mock-Daten statt privaten oder authentifizierten Inhalts zu scrapen. LinkToPrompt liest nur **öffentliches HTML** und gewährt keine Rechte zur Wiederverwendung der Referenzsite.",
        "Respektiere Base44s AGB und die der Referenzsite. Baue zum Lernen oder für Sites nach, die dir gehören; behandle diesen Workflow nicht als Erlaubnis, einen Wettbewerber Pixel für Pixel zu kopieren.",
      ],
      bullets: [
        "Layout und IA für dein Projekt oder zum Lernen nachbauen",
        "Eigenes Branding, Texte und Bilder vor Veröffentlichung einsetzen",
        "Paywall-, Login-only- oder nicht-öffentliche Seiten meiden",
        "Eine öffentliche URL pro erstem Base44-Durchlauf",
      ],
    },
    {
      heading: "Schritt für Schritt: URL einfügen → Prompt (+ Screenshot) → Base44",
      paragraphs: [
        "**1. Einen öffentlichen Screen wählen.** Marketingseite, Docs oder einfache Landing, wo Überschriften und CTAs im initialen HTML stehen. Stark client-gerenderte Shells extrahieren oft dünn, weil LinkToPrompt Seiten-JavaScript nicht voll ausführt.",
        "**2. In LinkToPrompt erzeugen.** Öffne [/#tool](/#tool). Modus: **Rebuild this web app** für Regionen und CTAs oder **Copy the design** für Farben und Typo. Ziel: **Generic**, **ChatGPT** oder **Claude** (alle liefern einfügefertige Briefings für Base44). Optionalen Screenshot aktiv lassen, wenn du ein Bild anhängen willst.",
        "**3. Markdown bearbeiten.** Produktnamen korrigieren, laute Footer-/Legal-Zeilen kürzen, Constraints hinzufügen („eine Marketingseite“, „nur Mock-Kontaktformular“) und **Non-Goals** listen (kein Auth, keine Live-Zahlungen). Briefing dauerhaft speichern.",
        "**4. Screenshot speichern, wenn er erscheint.** Vollseitenbild herunterladen. Schlägt die Aufnahme fehl, mit Textprompt weitermachen – die Prompterzeugung hängt nicht vom Screenshot ab.",
        "**5. Base44 briefen.** In Base44 aus einem Prompt starten (oder bestehenden Projekt-Chat fortsetzen). Bereinigtes Markdown einfügen. Wenn die Session Bilder akzeptiert, Screenshot im selben Turn anhängen. Base44 bitten, **einen Screen** nach Abschnittsreihenfolge und CTA-Labels aus dem Briefing nachzubauen, dann im Chat polieren.",
      ],
      bullets: [
        "Bearbeitetes Markdown schlägt einmaligen Chat-Paste, den du nicht wiederverwenden kannst",
        "Explizite Non-Goals verhindern überraschende Backends und Checkout-Flows",
        "Acceptance-Checks an Strings im Prompt geknüpft",
        "Screenshot optional; Text ist das Kern-Deliverable",
      ],
    },
    {
      heading: "Copy-Paste-Briefing, dem Base44 folgen kann",
      paragraphs: [
        "Diesen Block nach deinem bereinigten LinkToPrompt-Export einfügen (oder Export unter „Reference spec“ zusammenführen). Ziele an dein Produkt anpassen.",
        "**Goal** — Den einzelnen Referenz-Screen als Base44-Website-Demo mit Mock-Daten für mein Produkt nachbauen. Abschnittsreihenfolge und primäre CTA-Labels der Referenzspec treffen. Keine erfundenen Preise, Testimonials, Bewertungen, Metriken oder Auszeichnungen.",
        "**Reference spec** — LinkToPrompt-Rebuild-Markdown (und optional Design token) hier einfügen. Als normativ für Labels und Hierarchie behandeln.",
        "**Visual reference** — Bei angehängtem Vollseiten-Screenshot nur für Abstand, Ausrichtung und visuelles Gewicht nutzen. Textstrings aus dem Markdown bevorzugen, wenn sie mit OCR-Raten abweichen.",
        "**Base44 notes** — Zuerst schlanke Multi-Section-Page bauen; About/Contact oder Extra-Seiten nur auf Anfrage. Kontakt- oder Lead-Form nur, wenn die Referenz eines zeigt. Nav-Labels am Briefing ausrichten.",
        "**Non-goals** — Keine Authentifizierung, keine Live-Zahlungsanbieter, keine Dritt-Logos oder Markenwortmarken in der UI.",
        "**Process** — (1) Abschnitte skizzieren, (2) Struktur und Copy implementieren, (3) Abstand zum Screenshot ausrichten falls vorhanden, (4) stoppen und Abweichungen zur Acceptance-Liste zusammenfassen.",
        "**Acceptance checklist** — Primäre Nav-Labels treffen die Spec; Hero-H1 und primärer CTA treffen die Spec; Abschnittsanzahl und -reihenfolge stimmen; keine erfundenen Stats oder Testimonials; nur eigenes Branding.",
        "Für längeres Fill-in-Skelett: [Web-App-Klon-Prompt: Copy-Paste-Vorlage](/blog/web-app-clone-prompt-template). Für Stop-Bedingungen: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Tipps zum Iterieren in Base44 ohne die Referenz zu verlieren",
      paragraphs: [
        "**Struktur**- und **Visuell**-Passes trennen. Zuerst Überschriften, CTAs und Kartenanzahl am Markdown ausrichten; dann Abstand und Farbe am Screenshot. Beides in jeder Nachricht zu mischen lädt zu Rewrites funktionierenden Layouts ein.",
        "Eine Quelle der Wahrheit: die bearbeitete LinkToPrompt-Datei. Wenn Base44 abdriftet, nur den fehlenden Abschnitt einfügen und Acceptance nennen – „Primäres CTA-Label entspricht dem Prompt“, „Feature-Grid hat drei Karten, nicht vier“.",
        "Base44 kann nach dem ersten Build Design, Copy, Abschnitte und Formulare im Chat umformen. Nutze das zum Polieren – nicht zum Neuentdecken der Labels der Referenzseite.",
        "Ehrliche Produktgrenzen: LinkToPrompt liest nur öffentliches HTML; führt JS-lastige Seiten nicht voll aus; speichert URLs, Prompts oder Screenshots nicht serverseitig; OpenAI verarbeitet extrahierten Inhalt für den Textprompt; LinkToPrompt sendet Screenshots nicht an OpenAI.",
      ],
      bullets: [
        "Wenn möglich ein Screen pro Generierung",
        "Plan → implementieren → Checklist-Diffs",
        "Struktur zuerst, Polish danach",
        "Fakten aus dem Prompt prüfen, bevor Copy live geht",
      ],
    },
    {
      heading: "Verwandte Workflows",
      paragraphs: [
        "Chat-Builder vergleichen? Siehe [Jede Website in einen Lovable-, Bolt- oder v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt), [Website mit Lovable klonen](/blog/clone-website-with-lovable) und [Website mit Bolt.new klonen](/blog/clone-website-with-bolt).",
        "App-Router-Dateigrenzen nach Builder-Preview? Siehe [Website-URL zu Next.js App Router Prompt](/blog/url-to-nextjs-prompt). Lieber IDE-Agent? Siehe [Website mit Cursor klonen](/blog/clone-website-with-cursor) oder [Gemini / Google AI Studio](/blog/clone-website-with-gemini).",
        "Jederzeit neu von [Homepage-Tool](/#tool) oder im [Blog](/blog) weitere Website-zu-Prompt-Guides.",
      ],
    },
  ],
  faq: [
    {
      question: "Wie klone ich eine Website mit Base44 per URL?",
      answer:
        "Öffentliche URL in LinkToPrompt einfügen, Rebuild oder Copy the design wählen, Markdown-Prompt (und optionalen Vollseiten-Screenshot) kopieren, in Base44s Prompt oder KI-Chat einfügen, dann Abschnitt für Abschnitt mit Checklist-Antworten iterieren.",
    },
    {
      question: "Kann Base44 von selbst aus einer bestehenden URL starten?",
      answer:
        "Base44 dokumentiert einen Weg, aus einer eigenen bestehenden URL zu starten und zu verfeinern. Für eine öffentliche Referenzseite, die du nicht kontrollierst, zuerst ein LinkToPrompt-Briefing erzeugen, damit Labels und Abschnittsreihenfolge beim Einfügen in Base44 verankert bleiben.",
    },
    {
      question: "Muss der Screenshot gelingen?",
      answer:
        "Nein. LinkToPrompt erzeugt den Textprompt auch ohne Screenshot. Bild anhängen, wenn vorhanden; sonst mit Text weitermachen und visuelle Lücken selbst notieren.",
    },
    {
      question: "Welchen LinkToPrompt-Modus soll ich für Base44 nutzen?",
      answer:
        "Rebuild für Struktur und CTAs; Design für Tokens und visuelle Hierarchie. Viele Workflows laufen beides und fusionieren Abschnitte vor dem Einfügen in Base44.",
    },
    {
      question: "Ist LinkToPrompt kostenlos, brauche ich ein Konto?",
      answer:
        "LinkToPrompt ist im Browser kostenlos ohne Login. Es speichert URLs, Prompts oder Screenshots nicht serverseitig. Base44 hat eigene Konto- und Plan-Anforderungen – auf base44.com prüfen.",
    },
    {
      question: "Ist das dasselbe wie das Branding einer anderen Site zu kopieren?",
      answer:
        "Nein. Nutze den Workflow, um Layout und Struktur für dein Projekt oder zum Lernen nachzubauen. Logos, Marken und markante Brand-Assets ersetzen, außer du hast Erlaubnis.",
    },
    {
      question: "Funktioniert das bei einer JS-lastigen SPA?",
      answer:
        "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht voll aus; SPAs extrahieren oft dünn. Statische Marketing- oder Docs-URL bevorzugen oder fehlende Regionen manuell ergänzen, bevor du Base44 briefst.",
    },
  ],
};

export default translation;