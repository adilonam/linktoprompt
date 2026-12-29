import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Screenshot zu Prompt: Kombinieren Sie eine Vollseitenaufnahme mit KI-Text",
  "description": "Screenshot zu Prompt: Kombinieren Sie eine Vollseitenaufnahme einer Website mit dem KI-Text-Export von LinkToPrompt in ChatGPT, Claude, Cursor, v0, Lovable oder Bolt – der Prompt funktioniert weiterhin, wenn das Bild fehlschlägt.",
  "readingTime": "10 Min.",
  "sections": [
    {
      "heading": "Text-Prompts und Screenshots beantworten unterschiedliche Fragen",
      "paragraphs": [
        "Wenn Sie eine Website mit KI neu erstellen, sagt ein **Text-Prompt** dem Modell, was die Seite aussagt und wie sie strukturiert ist. Ein **Vollseiten-Screenshot** zeigt, wie diese Elemente tatsächlich zusammen aussehen: Abstände, Ausrichtung, Kontrast und visuelles Gewicht, die HTML-Zusammenfassungen oft nivellieren.",
        "Die Kombination beider ist die praktische Antwort auf Workflows wie „Screenshot zu Prompt“ und „Website-Screenshot zu Code-Prompt“. Fügen Sie eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com) ein oder verwenden Sie [das Homepage-Tool](/#tool). Sie erhalten einen KI-bereiten Text-Prompt aus dem öffentlichen HTML der Seite sowie optional einen Vollseiten-Screenshot, den Sie herunterladen und in derselben Chat- oder Builder-Sitzung anhängen können.",
        "Sie sind unsicher, ob Sie nur ein Bild oder lieber HTML zuerst verwenden sollen? Sehen Sie den ehrlichen Vergleich [Screenshot-only vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Für kostenlose Aufnahmeoptionen – inklusive Chrome/Firefox-Bordmittel versus URL-Workflow – siehe [Screenshot my website free: full-page capture + AI prompt](/blog/full-page-website-screenshot-free). Möchten Sie eine einzelne Navigationsleiste, Hero-Section oder Preistabelle klonen? Siehe [Copy any UI from a website](/blog/copy-ui-section-from-website-ai). Dieser Leitfaden erklärt, wofür jedes Artefakt gut ist, wie LinkToPrompt sie erzeugt und wie Sie beide an ChatGPT, Claude, Cursor, v0, Lovable oder Bolt übergeben, ohne fehlende Details zu erfinden."
      ]
    },
    {
      "heading": "Was LinkToPrompt aus einer URL generiert",
      "paragraphs": [
        "Sie fügen eine **öffentliche http(s)-URL** ein. LinkToPrompt ruft das Seiten-HTML ab (mit SSRF-Schutz), extrahiert nützliche Signale und nutzt OpenAI, um einen ausgefeilten Prompt zu erstellen, der auf Ihren Modus (Rebuild, Design, Kontext oder benutzerdefiniert) und das Ziel-Tool abgestimmt ist.",
        "Parallel dazu, wenn „Optionalen Screenshot einschließen“ aktiviert ist, fordert die App über ihren Server-Screenshot-Proxy (gestützt durch die saas-backend Screenshot-API) einen Vollseiten-Screenshot an. Dieses Bild wird neben dem Prompt angezeigt und kann heruntergeladen werden. Der Screenshot wird von LinkToPrompt **nicht** an OpenAI gesendet; nur der extrahierte Seiteninhalt wird verwendet, um den Text-Prompt zu schreiben.",
        "Wenn der Screenshot fehlschlägt oder nicht verfügbar ist, funktioniert der **Text-Prompt weiterhin**. Die Generierung wartet nicht auf das Bild. Diese Aufteilung ist wichtig: URL-zu-Prompt ist der Kernweg; der Screenshot ist ein optionaler visueller Begleiter."
      ],
      "bullets": [
        "Text-Prompt: Struktur, Text, CTAs und Layout-Hinweise aus öffentlichem HTML",
        "Screenshot: optionaler Vollseiten-Vorschau für visuelle Orientierung",
        "Keine serverseitige Historie von URLs, Prompts oder Screenshots",
        "JS-lastige Apps können dünn extrahiert werden; der Screenshot kann dennoch helfen, visuelle Lücken zu füllen, die Sie manuell notieren"
      ]
    },
    {
      "heading": "Warum das Paar besser ist als jedes einzeln",
      "paragraphs": [
        "Ein Screenshot allein zwingt das Modell zu **OCR und Vermutungen**: Schaltflächenbeschriftungen, Überschriftenhierarchie und Formularfelder werden zu Pixeln. Modelle erfinden oft Abstands-Systeme oder übersehen wiederholte Kartenmuster. Ein Text-Prompt allein ist stark bei Zeichenketten und Abschnittsreihenfolge, aber schwächer bei Dichte, Weißraum und „dieser Bereich wirkt schwerer als jener“.",
        "Gemeinsam ist der Text-Prompt die **Wahrheitsquelle für Wörter und Struktur**, und der Screenshot die **Wahrheitsquelle für das Aussehen**. Bitten Sie das Modell, die Markdown-Struktur für Beschriftungen und Abschnittsreihenfolge zu befolgen und die visuelle Hierarchie aus dem Bild zu übernehmen – ohne Kopien zu erfinden, die nicht im Prompt stehen.",
        "Für einen tieferen Extraktions-Workflow ohne visuellen Aspekt siehe [How to turn any website into an AI prompt](/blog/turn-website-into-ai-prompt). Für die Einbettung in Coding-Tools, nachdem Sie beide Artefakte haben, siehe [How to clone a web app UI with AI](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "Schritt-für-Schritt: URL zu Prompt + Screenshot",
      "paragraphs": [
        "Öffnen Sie [/#tool](/#tool), fügen Sie die öffentliche Referenz-URL ein, wählen Sie **Rebuild** (oder Design, wenn Sie hauptsächlich Tokens benötigen), wählen Sie Ihr Ziel-Tool und lassen Sie den optionalen Screenshot aktiviert. Generieren Sie.",
        "Überfliegen Sie zuerst das Markdown: Korrigieren Sie Produktnamen, löschen Sie störende Navigation/Fußzeile und fügen Sie Stack-Beschränkungen hinzu („Next.js App Router, Tailwind“). Laden Sie den Screenshot-JPEG herunter, sobald er erscheint.",
        "Fügen Sie im KI-Builder den bearbeiteten Prompt ein und hängen Sie dann den Screenshot im **gleichen** Schritt an oder fügen Sie ihn ein, wenn das Produkt Bilder unterstützt. Sagen Sie dem Modell ausdrücklich: „Verwende den Text für exakte Zeichenketten und Struktur; verwende das Bild für Abstände, Ausrichtung und visuelles Gewicht. Erfinde keine Preise oder Testimonials.“",
        "Landing-Page-Neuerstellungen profitieren von einer Conversion-Map zusätzlich zu diesem Paar – siehe [How to write a good prompt to rebuild a landing page](/blog/rebuild-landing-page-prompt)."
      ],
      "bullets": [
        "Bearbeiten Sie den Text-Prompt, bevor Sie das Bild anhängen",
        "Pro Sitzung möglichst nur ein Referenzbild",
        "Geben Sie Nicht-Ziele (kein Auth, nur Mock-Daten) im Textblock an",
        "Wenn der Screenshot fehlt, fahren Sie mit dem Text fort und notieren Sie visuelle Unbekannte selbst"
      ]
    },
    {
      "heading": "Wie man beide in jedem KI-Builder anhängt",
      "paragraphs": [
        "**ChatGPT und Claude:** Fügen Sie den Prompt ein, laden Sie dann den heruntergeladenen Screenshot im selben Nachrichtenschritt hoch oder fügen Sie ihn ein. Vision-fähige Chats nutzen das Bild für das Layout, während der Text die Beschriftungen exakt hält. LinkToPrompt zeigt diesen Tipp an, wenn ChatGPT oder Claude als Ziel ausgewählt sind.",
        "**Cursor:** Bewahren Sie den bereinigten Prompt als Repo-Datei (z. B. `reference-page.md`) auf und legen Sie den Screenshot in einen `references/`-Ordner. Erwähnen Sie beide in der Agenten-Nachricht (`@reference-page.md` plus das Bild). Bitten Sie zuerst um Struktur, dann um visuelle Verfeinerung anhand des Screenshots. Für einen Cursor-zentrierten End-to-End-Weg siehe [How to clone a website with Cursor](/blog/clone-website-with-cursor).",
        "**v0, Lovable und Bolt:** Fügen Sie den Rebuild- oder Design-Prompt in den Builder-Chat ein, hängen Sie dann den Screenshot an, wenn die UI Bilder akzeptiert. Wenn ein Builder in Ihrem Plan nur Text unterstützt, verwenden Sie trotzdem den Text-Prompt und beschreiben Sie ein oder zwei visuelle Hinweise aus dem Screenshot in einer kurzen Aufzählung (maximale Inhaltsbreite, Kartenabstand, Hero-Bild-Zuschnitt). Für eine Builder-für-Builder-Einfüge-Checkliste siehe [Lovable, Bolt & v0 prompt from any website](/blog/website-to-lovable-bolt-v0-prompt). Möchten Sie eine fertige Vorschau in Next.js verschieben? Siehe [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt).",
        "Über alle Tools hinweg bevorzugen Sie **Akzeptanzkriterien**, die beide Quellen zitieren: „H1 entspricht dem Prompt-String“ und „Hero-Stapel entspricht dem Screenshot auf dem Desktop“. Dieser Checklisten-Stil wird erweitert in [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Bevorzugen Sie eine Strukturanalyse vor dem Anhängen von Bildern? Siehe [How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai)."
      ]
    },
    {
      "heading": "Wann der Screenshot am meisten hilft – und wann nicht",
      "paragraphs": [
        "Screenshots helfen, wenn die Seite **visuell dicht** ist: überlappende Ebenen, ungewöhnliche Raster, enge Schriftgrößen oder Markenfarben, die die Extraktion nur teilweise erfasst. Sie helfen auch, wenn das öffentliche HTML dünn ist, die gerenderte Marketingseite aber dennoch ein klares Layout zeigt, das Sie in der Aufnahme sehen können.",
        "Sie helfen weniger bei langen Dokumentationsseiten, bei denen das Modell hauptsächlich Überschriften und Fließtext benötigt, oder wenn die Aufnahme fehlschlägt. In diesen Fällen verlassen Sie sich auf den Text-Prompt und fügen eigene Notizen hinzu. LinkToPrompt liest nur öffentliches HTML und führt JavaScript-lastige Apps nicht vollständig aus, daher ist kein Artefakt eine perfekte Live-Browser-Kopie.",
        "Behandeln Sie einen Screenshot niemals als Lizenz, um markante Markenmerkmale oder geschützte Assets zu kopieren. Das Paar ist eine **Spezifikationshilfe** für den Wiederaufbau mit Ihrer eigenen Produktidentität, sofern Sie keine Rechte am Referenzmaterial besitzen. Weitere Agenten-Übergaben finden Sie im [Blog](/blog), einschließlich [GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Was bedeutet „Screenshot zu Prompt“ mit LinkToPrompt?",
      "answer": "Es bedeutet, einen Vollseiten-Screenshot zusammen mit einem Text-Prompt zu verwenden, der aus einer öffentlichen URL generiert wurde. LinkToPrompt erstellt den Text-Prompt aus abgerufenem HTML über OpenAI und kann einen optionalen Screenshot daneben anzeigen, den Sie herunterladen und in einem KI-Builder anhängen können."
    },
    {
      "question": "Ist der Screenshot erforderlich, damit der Text-Prompt funktioniert?",
      "answer": "Nein. Der Text-Prompt wird unabhängig generiert. Wenn der Screenshot-Backend nicht verfügbar ist oder Sie die Option deaktivieren, erhalten Sie trotzdem den KI-bereiten Prompt."
    },
    {
      "question": "Sendet LinkToPrompt den Screenshot an OpenAI?",
      "answer": "Nein. OpenAI verarbeitet den extrahierten Seiteninhalt, um den Text-Prompt zu generieren. Der Screenshot wird über einen separaten Server-Proxy erfasst und von LinkToPrompt nicht an OpenAI gesendet."
    },
    {
      "question": "Kann ich eine Website nur anhand eines Screenshots neu erstellen?",
      "answer": "Sie können es versuchen, aber Modelle lesen Beschriftungen oft falsch und erfinden Strukturen. Die Kombination von Screenshot mit einem URL-zu-Prompt-Text-Export liefert klarere Zeichenketten, Abschnittsreihenfolge und Vorgaben."
    },
    {
      "question": "Welchen Modus sollte ich für einen Website-Screenshot-zu-Code-Prompt-Workflow verwenden?",
      "answer": "Verwenden Sie Rebuild, wenn Sie Layoutbereiche und interaktive Hinweise für Coding-Tools möchten. Verwenden Sie Design, wenn Tokens und visuelle Hierarchie am wichtigsten sind. Viele erzeugen zuerst Rebuild und fügen dann vor dem Anhängen des Screenshots einen kurzen Design-Auszug hinzu."
    }
  ]
};

export default translation;
