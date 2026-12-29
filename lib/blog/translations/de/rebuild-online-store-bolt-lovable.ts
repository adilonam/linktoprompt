import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Online-Shop mit Bolt oder Lovable neu aufbauen (URL-Prompt + Screenshot)",
  description:
    "Verwandeln Sie einen beliebigen öffentlichen Shop oder eine Produktseite in einen Bolt.new- oder Lovable-KI-Shop-Builder-Prompt plus optionalen Vollseiten-Screenshot—und bauen Sie dann mit Mock-Katalogdaten neu.",
  readingTime: "12 Min.",
  sections: [
    {
      heading: "Kurzantwort: Shop-URL → Bolt/Lovable-Prompt + Screenshot",
      paragraphs: [
        "Um einen **Online-Shop** oder eine E-Commerce-Seite mit **Bolt.new** oder **Lovable** neu aufzubauen, fügen Sie eine öffentliche Produkt-, Kollektions- oder Storefront-URL in [LinkToPrompt](https://www.linktoprompt.com/) (oder [das Homepage-Tool](/#tool)) ein. Sie erhalten einen KI-bereiten **Textprompt**, der Labels, Abschnittsreihenfolge und Produktkarten-Signale festhält, plus einen **optionalen Vollseiten-Screenshot**. Fügen Sie beides in Bolt oder Lovable als Shop-Builder-Briefing ein—verlassen Sie sich nicht auf einen bloßen „klon diesen Shop“-Chat.",
        "LinkToPrompt liest nur **öffentliches HTML** und führt JavaScript-lastige Storefronts nicht vollständig aus. Wenn der Screenshot nicht verfügbar ist, funktioniert der **Textprompt weiterhin**. Dieser Leitfaden gilt für **einen Shop-Bildschirm** (Start, Kollektion oder Produktdetail)—nicht für ein komplettes Zahlungs-Backend.",
        "Allgemeine Lovable-/Bolt-/v0-Einfügeschritte für beliebige Sites: [Jede Website in einen Lovable-, Bolt- oder v0-Prompt verwandeln](/blog/website-to-lovable-bolt-v0-prompt). Für Landing-Page-Konversionsstruktur: [Prompt für Landing-Page-Rebuilds](/blog/rebuild-landing-page-prompt). Für Abbruchbedingungen: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Was ein Shop-Rebuild-Prompt erfassen muss",
      paragraphs: [
        "Storefronts scheitern in KI-Buildern, wenn das Modell ein generisches Layout mit „drei Produktkarten + falschen Testimonials“ erfindet. Ein gutes Shop-Briefing benennt die **Regionen**, die Sie tatsächlich sahen: Ankündigungsleiste, Header/Nav, Hero oder Kategorie-Banner, Produktraster (Spalten und Kartenfelder), Filter-/Sortier-UI falls vorhanden, Vertrauensstreifen, Footer-Links und primäre CTAs („In den Warenkorb“, „Kollektion shoppen“).",
        "Produktkarten brauchen meist: Titel, Preis (oder Preisspanne), Bild-alt oder Platzhalter-Hinweis, Badge-Text („Sale“, „Neu“) und Sekundäraktionen. PDPs brauchen: Galerie, Beschreibung, Titel, Preis, Variantenauswahl (Größe/Farbe) nur als Labels, Mengensteuerung, primären Kaufbutton und Tabs unterhalb des Falzes (Beschreibung, Versand, Bewertungen) mit ehrlichen Regeln für „Mock-Review-Text“.",
        "Nennen Sie **Nicht-Ziele** früh: kein echtes Payment-Gateway, kein Inventory-Sync, kein Admin, nur Mock-SKUs. Das hält Bolt und Lovable davon ab, halb eine Commerce-Plattform zu scaffolden, die Sie nicht wollten.",
      ],
      bullets: [
        "Eine öffentliche URL pro erstem Durchlauf (Home, PLP oder PDP—nicht der ganze Katalog)",
        "Mock-Produkte und Preise nur aus dem Prompt-Text",
        "Explizite Nicht-Ziele: Checkout-APIs, Steuern, Versandrechner",
        "Keine erfundenen Bewertungen, Review-Zahlen oder „Bestseller“-Behauptungen",
      ],
    },
    {
      heading: "Schritt für Schritt: LinkToPrompt → Bolt oder Lovable",
      paragraphs: [
        "**1. Öffentliche Shop-URL wählen.** Bevorzugen Sie eine Marketing-Storefront, Kollektions- oder Produktseite, wo Titel und Preise im initialen HTML stehen. Login-only-Warenkörbe und schwere SPA-Checkouts extrahieren oft dünn—siehe [Wie es funktioniert](/how-it-works).",
        "**2. In LinkToPrompt generieren.** Öffnen Sie [/#tool](/#tool), URL einfügen, **Rebuild this web app** wählen, Zieltool **Bolt** oder **Lovable** setzen und optionalen Screenshot aktiv lassen, wenn Sie ein Bild anhängen wollen. Generieren, dann bearbeiten: Markennamen korrigieren, Footer-/Rechtsrauschen kürzen und Mock-Produktzeilen listen, die zählen.",
        "**3. Screenshot herunterladen.** Bei erfolgreicher Aufnahme das Vollseitenbild neben Ihrem Markdown speichern. Screenshots werden von LinkToPrompt **nicht** an OpenAI gesendet; OpenAI verarbeitet nur extrahiertes HTML für den Textprompt. Bei Fehlschlag nur mit Text weitermachen.",
        "**4. In Bolt oder Lovable einfügen.** Mit Einzeiler-Ziel beginnen („Diese Kollektionsseite als Demo-Shop mit Mock-Daten neu bauen; kein Checkout“). Bereinigtes Markdown einfügen. Screenshot im selben Turn anhängen, wenn der Builder Bilder akzeptiert. Kurzen Abschnittsplan vor Code verlangen.",
        "**5. Mit Checklisten iterieren.** Nav-Labels, Kartenfeldreihenfolge und CTA-Verben mit dem Prompt vergleichen. Nur mit Abweichungen antworten—„Raster ist 3 Spalten nicht 4“, „Preisstring muss dem Prompt entsprechen“—nicht „mach es premium“.",
      ],
      bullets: [
        "Zieltool vor Generieren auf Bolt oder Lovable setzen",
        "Bearbeitetes Markdown ist die Quelle der Wahrheit, nicht die Live-Konkurrenz-URL mitten im Chat",
        "Screenshot optional; Textprompt erforderlich",
        "Ein Bildschirm bis Struktur passt, dann visuelles Finish",
      ],
    },
    {
      heading:
        "Beispiel-Prompt-Struktur (Bolt.new / Lovable Shop Builder)",
      paragraphs: [
        "Formen Sie den LinkToPrompt-Export zu einem Briefing, das Builder ausführen können. Nutzen Sie dieses Gerüst, wenn Leute nach einem **bolt.new lovable ai shop builder prompt** suchen:",
      ],
      bullets: [
        "Ziel: Diesen einzelnen Storefront-/Kollektions-/Produktbildschirm als Demo-Shop neu bauen",
        "Stack: React + Tailwind (oder Builder-Standard); nur Mock-Daten; kein Auth; kein Payment-Provider",
        "Nicht-Ziele: Live-Inventar, Stripe/PayPal, Bestell-E-Mails, Multi-Store-Admin",
        "Referenz: bereinigtes LinkToPrompt-Rebuild-Markdown unter „Page structure“ einfügen",
        "Katalog: N Mock-Produkte mit Titel, Preis, Kurzbeschreibung aus dem Prompt listen",
        "Visual: optionalen Vollseiten-Screenshot anhängen; Text gewinnt bei Labels, Bild bei Abständen",
        "Abnahme: Abschnittsreihenfolge passt; Kartenfelder passen; keine erfundenen Testimonials, Ratings oder Awards",
      ],
    },
    {
      heading: "Bolt vs Lovable für Storefront-Demos",
      paragraphs: [
        "**Bolt** reagiert oft gut, wenn der Prompt wie ein Produktbriefing liest: Bildschirmname, User-Job („Kollektion browsen und Produkt öffnen“), Felder und Hauptaktionen. Stack und Nicht-Ziele voranstellen, dann LinkToPrompt-Body. Nach der ersten Generierung Nav und Preisstrings gegen den Prompt diffen.",
        "**Lovable** funktioniert ähnlich im Chat: bearbeiteten Export zuerst einfügen, Screenshot wenn möglich anhängen und Social Proof erfinden verbieten. Eng scopen—ein Shop-Home oder ein Produktdetail—bevor Sie Warenkorb-Drawer oder mehrstufige Checkout-UI verlangen.",
        "Wenn Sie die Vorschau später in einem eigenen Next.js App Router Repo wollen: [Lovable.dev zu Next.js: KI-Prompt-Workflow](/blog/lovable-to-nextjs-prompt). Für Cursor oder Copilot statt gehostetem Builder: [Website mit Cursor klonen](/blog/clone-website-with-cursor) und [Website mit GitHub Copilot klonen](/blog/clone-website-with-github-copilot).",
      ],
    },
    {
      heading: "Ehrliche Grenzen für E-Commerce-Seiten",
      paragraphs: [
        "Viele moderne Shops hydratisieren Produktraster in JavaScript. LinkToPrompt kann eine dünne Hülle zurückgeben, auch wenn der Screenshot vollständig wirkt. Dann Screenshot fürs Layout behalten und sichtbare Produktitel/Preise manuell in den Prompt einfügen, bevor Sie Bolt oder Lovable senden.",
        "LinkToPrompt speichert keine URLs, Prompts oder Screenshots serverseitig. Export als Entwurf behandeln: Konkurrenz-Branding durch eigenes ersetzen, bevor etwas kundenorientiert wird. Urheberrecht, Marken und Trade Dress gelten weiter für markante Shop-Designs und Assets.",
        "Bitten Sie das Modell nie, Konversionsmetriken, Review-Scores oder Knappheits-Badges zu erfinden, die nicht im öffentlichen Seitentext standen. Kostenlose Capture-Alternativen: [Kostenloser Vollseiten-Website-Screenshot von jeder URL](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Verwandte Workflows",
      paragraphs: [
        "Allgemeiner Builder-Pfad: [Jede Website in einen Lovable-, Bolt- oder v0-Prompt verwandeln](/blog/website-to-lovable-bolt-v0-prompt). UI-Klonen über Tools: [Web-App-UI mit KI klonen](/blog/clone-web-app-ui-with-ai). URL-Grundlagen: [Website in einen KI-Prompt verwandeln](/blog/turn-website-into-ai-prompt).",
        "Spec-Checkliste: [Prompt Engineering für KI-Coding-Tools](/blog/prompt-engineering-ai-coding-tools). Wiederverwendbares Gerüst: [Web-App-Klon-Prompt-Vorlage](/blog/web-app-clone-prompt-template). [Blog](/blog) durchstöbern oder [LinkToPrompt](https://www.linktoprompt.com/) öffnen, um jetzt Ihren Shop-Prompt zu generieren.",
      ],
    },
  ],
  faq: [
    {
      question:
        "Kann LinkToPrompt aus einer Shop-URL einen Bolt.new- oder Lovable-Shop-Builder-Prompt erstellen?",
      answer:
        "Ja. Öffentliche Shop-, Kollektions- oder Produkt-URL einfügen, Rebuild wählen, Ziel auf Bolt oder Lovable setzen und das KI-bereite Markdown kopieren. Ein optionaler Vollseiten-Screenshot kann neben dem Prompt für visuelle Verankerung liegen.",
    },
    {
      question:
        "Brauche ich den Screenshot, um eine Storefront in Bolt oder Lovable neu aufzubauen?",
      answer:
        "Nein. Der Textprompt wird unabhängig erzeugt. Screenshot nutzen, wenn Aufnahme klappt und der Builder Bilder akzeptiert; bei Fehlschlag mit Textprompt weitermachen und visuelle Lücken selbst notieren.",
    },
    {
      question: "Baut das mein gesamtes E-Commerce-Backend neu auf?",
      answer:
        "Nein. Ersten Durchlauf auf einen sichtbaren Bildschirm mit Mock-Katalogdaten begrenzen. Echte Zahlungen, Inventar, Steuern und Bestellsysteme liegen außerhalb eines URL-zu-Prompt-UI-Briefings.",
    },
    {
      question:
        "Was, wenn das Produktraster im extrahierten Prompt leer ist?",
      answer:
        "Viele Shops rendern Produkte clientseitig mit JavaScript. Bevorzugen Sie eine URL, wo Produkttitel im initialen HTML stehen, oder sichtbare Produktzeilen manuell in den Prompt einfügen, bevor Sie Bolt oder Lovable senden.",
    },
    {
      question: "Ist es in Ordnung, das Shop-Design eines Wettbewerbers zu klonen?",
      answer:
        "Öffentliche Seiten als Lern- oder Prototyping-Referenz nutzen, dann mit eigenem Branding, Copy und Bildern neu bauen. Urheberrecht, Marken und Trade Dress gelten weiter. LinkToPrompt gewährt keine Rechte an den abgerufenen Sites.",
    },
    {
      question: "Wo fange ich in der App an?",
      answer:
        "Homepage-Tool auf linktoprompt.com öffnen, öffentliche Shop-URL einfügen, Prompt (und optionalen Screenshot) generieren, Markdown bearbeiten, dann in Bolt oder Lovable einfügen.",
    },
  ],
};

export default translation;