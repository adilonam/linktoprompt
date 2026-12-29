import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Website mit v0 klonen (URL → v0-Prompt + Screenshot)",
  description:
    "Website mit v0 klonen: Öffentliche URL in LinkToPrompt einfügen, v0-fertigen Markdown-Prompt plus optionalen Full-Page-Screenshot erzeugen, dann mit Tailwind und shadcn/ui neu aufbauen.",
  readingTime: "11 Min.",
  sections: [
    {
      heading: "Kurzantwort: URL → v0-Prompt (+ Screenshot)",
      paragraphs: [
        "Um **eine Website mit v0** (Vercels UI-Generator) zu **klonen**, fügen Sie eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/) (oder [das Homepage-Tool](/#tool)) ein, wählen Sie den Modus **Rebuild this web app** oder **Copy the design**, setzen Sie das Ziel-Tool auf **v0** und kopieren Sie den KI-fertigen Markdown-Prompt. Fügen Sie das Briefing in v0 ein und hängen Sie optional den Full-Page-Screenshot von LinkToPrompt im selben Prompt-Feld für Layout-Treue an. Iterieren Sie Abschnitt für Abschnitt (Navbar, Hero, Pricing, Dashboard) mit Tailwind + shadcn/ui, dann exportieren oder installieren Sie in ein Next.js-App-Router-Projekt.",
        "Eine bloße Nachricht „klone diese Seite in v0“ lässt das Modell Labels und Hierarchie raten. Ein eingefrorenes **website to prompt** / **v0.dev website clone prompt**-Briefing fixiert, was das öffentliche HTML wirklich zeigt. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet; schlägt die Aufnahme fehl, **funktioniert der Text-Prompt weiter**.",
        "Dieser Leitfaden ist **v0-spezifisch**. Für einen dedizierten Lovable-Pfad siehe [Website mit Lovable klonen](/blog/clone-website-with-lovable). Für einen Builder-Vergleich (Bolt, Lovable und v0 für App-/Shop-Shells) siehe [Jede Website in einen Lovable-, Bolt- oder v0-Prompt verwandeln](/blog/website-to-lovable-bolt-v0-prompt). Landing Pages für KI-Builder: [Landing-Page-Prompt aus einer URL](/blog/landing-page-prompt-from-url). Für React + Tailwind über Tools hinweg: [Website-URL zu React- & Tailwind-Code](/blog/url-to-tailwind-react-prompt). Builder-Vorschau in den App Router übernehmen: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt) oder [HTML-zu-Next.js-Konvertierungs-Prompt](/blog/url-to-nextjs-prompt). Spezifikations-Stoppbedingungen: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Mehr im [Blog](/blog).",
      ],
    },
    {
      heading:
        "Warum ein dedizierter v0-Workflow einem vagen „klone diese URL“ überlegen ist",
      paragraphs: [
        "v0 ist stark bei komponentengroßer UI mit Tailwind und shadcn/ui-Defaults. Es crawlt keinen Live-Wettbewerber zuverlässig mitten im Chat. Ein LinkToPrompt-Export—Struktur, CTA-Texte und optionales Full-Page-Bild—macht aus „mach so etwas“ ein fundiertes Rebuild-Briefing.",
        "LinkToPrompt lädt **öffentliches HTML**, baut den Text-Prompt mit OpenAI und kann einen Full-Page-Screenshot über seine Screenshot-API anzeigen. Es führt JS-lastige SPAs nicht vollständig aus; es speichert URLs, Prompts oder Screenshots nicht serverseitig. Bevorzugen Sie Marketing-, Docs- oder Landing-URLs, bei denen Überschriften und CTAs im initialen HTML stehen.",
        "Respektieren Sie Urheberrecht und Marken: Bauen Sie Layout und Informationsarchitektur für Ihr eigenes Produkt oder zum Lernen neu. Ersetzen Sie Logos, markante Markenassets und wörtliche Marketing-Claims, sofern Sie keine Erlaubnis haben.",
      ],
      bullets: [
        "Eine öffentliche URL / ein Screen pro erstem v0-Durchlauf",
        "Ziel-Tool auf **v0**, damit das Framing zum Builder passt",
        "Optionaler Full-Page-Screenshot in v0 anhängen, wenn verfügbar",
        "Eigenes Branding vor jedem öffentlichen Deploy",
      ],
    },
    {
      heading:
        "Schritt für Schritt: URL einfügen → v0-Prompt → Rebuild → Next.js",
      paragraphs: [
        "**1. Öffentliche URL in LinkToPrompt einfügen.** Öffnen Sie [/#tool](/#tool). Nutzen Sie eine Seite, deren wichtiger Copy im initialen HTML steht—kein reines Login-Dashboard.",
        "**2. Modus und Ziel-Tool `v0` wählen.** **Rebuild this web app** für Abschnittsreihenfolge, Regionen und CTAs. **Copy the design**, wenn Sie vor allem Farben, Typ-Rollen und Abstände brauchen. Ziel-Tool auf **v0** setzen. Ausgabesprache bei Bedarf wählen.",
        "**3. Markdown (und Screenshot) kopieren.** Produktnamen bearbeiten, laute Footer-/Legal-Zeilen kürzen, Stack-Notizen ergänzen („Next.js App Router, TypeScript, Tailwind, shadcn/ui“). Full-Page-Screenshot herunterladen, wenn er erscheint. Bei Fehlschlag nur mit Text weitermachen.",
        "**4. In v0 einfügen.** Bereinigtes Markdown in v0s Prompt-Feld. Optional LinkToPrompt-Screenshot für visuelle Layout-Treue anhängen. Zuerst einen Screen—nicht das ganze Produkt.",
        "**5. Abschnitt für Abschnitt iterieren.** Navbar, dann Hero, dann Pricing- oder Dashboard-Bänder. Tailwind-Utilities und shadcn/ui-Primitives bevorzugen; Defaults in Follow-ups überschreiben, wenn das Briefing anderen Radius, Dichte oder CTA-Akzent verlangt.",
        "**6. Export / Install in Next.js App Router.** Generierung annehmen, Komponenten exportieren oder ins Repo kopieren, Routen unter `app/` verdrahten. v0 als Layout-Beschleuniger nutzen; responsive und A11y-Checks lokal ausführen.",
      ],
      bullets: [
        "Bearbeitetes Markdown schlägt ein einmaliges Chat-Paste, das Sie nicht wiederverwenden können",
        "Screenshot optional; Text ist das Kern-Deliverable",
        "Ein Band pro Iteration, wenn der erste Full-Screen-Lauf abdriftet",
        "Abnahmekriterien an Strings im Prompt gekoppelt",
      ],
    },
    {
      heading:
        "Prompt-Verfeinerung für Tailwind + shadcn/ui in v0",
      paragraphs: [
        "Mit einer einzeiligen Stack-Überschrift beginnen, dann den LinkToPrompt-Rebuild-Block (optional Design). Beispiel: „Einzelner Marketing-Screen. Next.js App Router. Tailwind CSS. shadcn/ui bevorzugen. Nur Mock-Daten. Keine erfundenen Testimonials, Metriken oder Awards.“",
        "Wenn v0 zu generischen Card-Grids tendiert, nur den abweichenden Abschnitt einfügen und Abnahmekriterien zitieren—“Primary-CTA-Label entspricht dem Prompt”, „Nav hat fünf Einträge wie im Rebuild-Abschnitt“. Struktur zuerst; Abstand und Farbe zweitens gegen den Screenshot.",
        "Für React + Tailwind Dateigrenzen nach Export: [Website-URL zu React- & Tailwind-Code](/blog/url-to-tailwind-react-prompt). Für Stoppbedingungen und Non-Goals: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Für App-Router-Übergabe nach Builder-Vorschau: [Lovable.dev zu Next.js](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Ehrliche Grenzen",
      paragraphs: [
        "LinkToPrompt liest nur **öffentliches HTML**. Auth-geschützte Seiten, Paywalls und localhost-URLs sind out of scope. JS-lastige SPAs liefern oft wenig, weil Seiten-JS nicht voll ausgeführt wird—statische Marketing- oder Docs-URL bevorzugen oder fehlende Regionen manuell ergänzen, bevor Sie in v0 einfügen.",
        "Der optionale Screenshot verankert Abstand und visuelles Gewicht; er ist nie für die Prompt-Generierung nötig, und LinkToPrompt sendet Screenshots nicht an OpenAI. Drittanbieter-Logos und markantes Branding immer ersetzen vor dem Go-Live.",
        "Builder für volle App-/Shop-Shells vergleichen? [Website zu Lovable-, Bolt- & v0-Prompt](/blog/website-to-lovable-bolt-v0-prompt). IDE-Agent bevorzugt? [Website mit GitHub Copilot klonen](/blog/clone-website-with-github-copilot). Neu starten von [dem Homepage-Tool](/#tool) oder im [Blog](/blog) stöbern.",
      ],
    },
  ],
  faq: [
    {
      question: "Wie klone ich eine Website mit v0 über eine URL?",
      answer:
        "Öffentliche URL in LinkToPrompt einfügen, Rebuild oder Copy the design wählen, Ziel-Tool v0 setzen, Markdown-Prompt (und optionalen Full-Page-Screenshot) kopieren, in v0 einfügen, mit Tailwind und shadcn/ui iterieren, dann in ein Next.js-App-Router-Projekt exportieren.",
    },
    {
      question: "Was ist ein v0.dev website clone prompt?",
      answer:
        "Ein KI-fertiges Markdown-Briefing—Struktur, Labels und Layout-Hinweise aus öffentlichem HTML—optional mit Full-Page-Screenshot. Sie fügen dieses eingefrorene Briefing in v0 ein, statt zu hoffen, das Modell surft die Live-Site mitten im Chat.",
    },
    {
      question: "Rebuild oder Copy the design für v0?",
      answer:
        "Rebuild für Abschnittsreihenfolge, Regionen und CTAs. Copy the design für Farben, Typo und Abstände. Viele Workflows nutzen beides und mergen die Abschnitte vor dem Einfügen in v0.",
    },
    {
      question: "Muss ich den Full-Page-Screenshot in v0 anhängen?",
      answer:
        "Nein. Der Text-Prompt entsteht allein aus öffentlichem HTML. Screenshot in v0s Prompt-Feld hilft der Layout-Treue bei erfolgreicher Aufnahme. Fehlt das Bild, mit dem Text-Prompt weitermachen.",
    },
    {
      question:
        "Kann ich eine Website-URL in einen v0-shadcn/Tailwind-Rebuild verwandeln?",
      answer:
        "Ja. v0-zielgerichtetes LinkToPrompt-Briefing erzeugen, v0 um Tailwind + shadcn/ui-Komponenten bitten, die zu Labels und Hierarchie im Prompt passen, dann in Ihr Next.js-App-Router-Repo exportieren. Drittmarken-Branding vor dem Ship ersetzen.",
    },
    {
      question:
        "Funktioniert das bei einer JS-lastigen SPA oder auth-geschützten Seite?",
      answer:
        "LinkToPrompt liest öffentliches HTML und führt Seiten-JavaScript nicht voll aus, daher können SPAs dünn extrahiert werden. Auth-geschützte Seiten sind out of scope. Öffentliche Marketing- oder Docs-URL bevorzugen oder fehlende Regionen manuell ergänzen.",
    },
    {
      question:
        "Ist das dasselbe wie der Bolt-/Lovable-/v0-Vergleichsleitfaden?",
      answer:
        "Nein. Jener Leitfaden vergleicht Bolt, Lovable und v0 für App- und Shop-Bau. Dieser Artikel ist ein dedizierter v0-Workflow: LinkToPrompt → v0-Prompt (+ Screenshot) → Tailwind/shadcn-Iteration → Next.js-Export.",
    },
  ],
};

export default translation;