import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Kostenlose Website-Vorschaubilder & Homepage-Screenshots",
  "description": "Kostenlose Website-Vorschaubilder oder Homepage-Screenshots von jeder öffentlichen URL – Browser-Tools oder LinkToPrompt für das Bild plus einen KI-bereiten Textprompt.",
  "readingTime": "10 Min.",
  "sections": [
    {
      "heading": "TL;DR: Wie erfasse ich kostenlos ein Website-Vorschaubild oder einen Homepage-Screenshot?",
      "paragraphs": [
        "**TL;DR —** Für eine kostenlose **Website-Vorschaubild-Erfassung**, **Homepage-Screenshot** oder ein „**Screenshot meiner Website**“ Vollseitenbild: Verwenden Sie Chrome DevTools „Capture full size screenshot“, Firefox „Take Screenshot → Save full page“ oder fügen Sie eine öffentliche URL in [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool) ein für ein optionales Vollseitenbild **plus** einen KI-bereiten Textprompt – keine Erweiterung, keine Anmeldung. Die Erfassung von LinkToPrompt ist eine vollständige scrollbare Seitenreferenz (ein großes Chat-Vorschaubild), kein winziger OG-Zuschnitt. Wenn die Erfassung fehlschlägt, funktioniert der **Textprompt trotzdem**.",
        "Kombinieren Sie Erfassungen mit [Screenshot-only vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt), [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild) oder Agent-Workflows für [Cursor](/blog/clone-website-with-cursor) und [ChatGPT / Claude](/blog/website-to-prompt-chatgpt-claude). Weitere Anleitungen: [Blog](/blog)."
      ]
    },
    {
      "heading": "Was ist der Unterschied zwischen einem Website-Vorschaubild und einem Homepage-Screenshot?",
      "paragraphs": [
        "Ein **Homepage-Screenshot** ist einfach eine Vollseiten- (oder Viewport-)Erfassung Ihrer Startseiten-URL. Ein **Website-Vorschaubild** in Rebuild-Chats bedeutet normalerweise dasselbe Vollseiten-PNG, das als große visuelle Referenz verwendet wird – nicht eine zugeschnittene Social-Preview-Karte. Das optionale Bild von LinkToPrompt ist genau dieser Vollseitenstil eines Vorschaubilds.",
        "Browser-Tools und LinkToPrompt funktionieren beide auf Seiten, die Sie erreichen können. Nur **öffentliche** http(s)-URLs funktionieren in LinkToPrompt; Login-Walls, localhost und private Dashboards benötigen eine Erfassung im eigenen angemeldeten Browser."
      ],
      "bullets": [
        "Homepage-Screenshot = Erfassung der Startseiten-URL (Vollseite oder Viewport)",
        "Chat-Vorschaubild = Vollseiten-PNG als visuelle Referenz neben einem Prompt",
        "Nicht dasselbe wie ein winziger OG-/Social-Zuschnitt",
        "Nur öffentliche URLs für LinkToPrompt; für angemeldete Seiten den Browser verwenden"
      ]
    },
    {
      "heading": "Wie mache ich kostenlos einen Screenshot meiner Website im Browser?",
      "paragraphs": [
        "**Chrome / Chromium / Edge:** Öffnen Sie die DevTools (F12 oder Strg/Cmd+Shift+I), öffnen Sie das Befehlsmenü (Strg/Cmd+Shift+P), tippen Sie „screenshot“ und wählen Sie **Capture full size screenshot**. Chrome speichert ein PNG der vollständig scrollbaren Seite – nicht nur des sichtbaren Viewports.",
        "**Firefox:** Verwenden Sie **Take Screenshot → Save full page** aus dem Seitenmenü oder dem aktivierten Screenshot-Werkzeug in der Symbolleiste.",
        "Browser-Tools sind ideal, wenn Sie den Tab bereits geöffnet haben (einschließlich vieler angemeldeter Ansichten auf Ihrem Gerät) und nur ein PNG benötigen. Sie erzeugen **nicht** von sich aus einen strukturierten KI-Prompt."
      ],
      "bullets": [
        "Am besten für: Seiten, die Sie selbst öffnen können, einschließlich vieler angemeldeter Ansichten",
        "Ausgabe: nur Bild",
        "Einschränkung: kein URL→Prompt-Text; Sie beschreiben oder hängen das Bild selbst an"
      ]
    },
    {
      "heading": "Kann ich ein Website-Vorschaubild von einer URL ohne Erweiterung erfassen?",
      "paragraphs": [
        "Ja. Fügen Sie einen öffentlichen http(s)-Link in [/#tool](/#tool) ein, lassen Sie **Include optional screenshot** aktiviert und generieren Sie. LinkToPrompt fordert eine Vollseiten-Erfassung über seinen Server-Screenshot-Proxy an und zeigt das Bild neben dem generierten KI-Prompt an, sodass Sie es herunterladen können.",
        "Im selben Durchlauf erhalten Sie einen KI-bereiten Markdown-Prompt (Rebuild, Design, Context oder Custom), der auf Ihr Ziel-Tool abgestimmt ist. Das unterscheidet es von einer reinen Screenshot-Seite: Sie erhalten **beides**, eine visuelle Referenz und strukturierten Text. Warum das Paar wichtig ist: [Screenshot to prompt](/blog/screenshot-to-prompt-website-rebuild).",
        "Ehrliche Grenzen: JavaScript-lastige Apps können eine dünne HTML-Extraktion liefern, auch wenn der Screenshot gut aussieht. Screenshots können fehlschlagen; wenn das passiert, funktioniert **der Textprompt trotzdem**. LinkToPrompt speichert keine URLs, Prompts oder Screenshots serverseitig und sendet den Screenshot nicht an OpenAI."
      ]
    },
    {
      "heading": "Wie sind die Schritte für URL → Vollseiten-Screenshot + KI-Prompt?",
      "paragraphs": [
        "1. Öffnen Sie [LinkToPrompt](https://www.linktoprompt.com/en#tool) – kein Konto erforderlich.",
        "2. Fügen Sie eine **öffentliche** Website-URL ein (Marketingseite, Docs, Landingpage).",
        "3. Wählen Sie einen Modus (Rebuild für UI-Klone, Design für Tokens, Context für Analyse) und ein Ziel-Tool.",
        "4. Lassen Sie das optionale Screenshot-Kontrollkästchen aktiviert und generieren Sie.",
        "5. Kopieren oder laden Sie den Textprompt herunter; laden Sie den Vollseiten-Screenshot herunter, wenn er erscheint.",
        "6. Fügen Sie in ChatGPT, Claude, Cursor, v0, Lovable oder Bolt den Prompt ein und hängen Sie das Bild im selben Schritt an, wenn das Produkt Vision unterstützt. Sagen Sie dem Modell, den Text für exakte Labels und Struktur zu verwenden und das Bild für Abstände und visuelles Gewicht.",
        "Chat-first-Analyse: [Website to prompt for ChatGPT and Claude](/blog/website-to-prompt-chatgpt-claude). Coding-Checkliste: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Wann sollte ich den Browser vs. LinkToPrompt für einen Homepage-Screenshot verwenden?",
      "paragraphs": [
        "Verwenden Sie **Browser DevTools / Firefox Vollseiten-Speicherung**, wenn Sie den Tab bereits geöffnet haben – besonders für authentifizierte Ansichten, die nur Sie sehen können – oder wenn Sie nur ein PNG und sonst nichts benötigen.",
        "Verwenden Sie **LinkToPrompt**, wenn Sie einen kostenlosen **Website-Screenshot von URL** plus einen wiederverwendbaren KI-Prompt in einem Schritt möchten, ohne Erweiterung – ideal für öffentliche Referenzseiten, die Sie neu aufbauen, neu gestalten oder analysieren.",
        "Überspringen Sie beide für Seiten, auf die Sie nicht öffentlich zugreifen können und die Sie nicht selbst öffnen können. Kein kostenloses Screenshot-Tool kann rechtmäßig eine Authentifizierung für Sie umgehen. Grundlagen der Extraktion: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Wie mache ich kostenlos eine Website-Vorschaubild-Erfassung?",
      "answer": "Verwenden Sie Chrome DevTools „Capture full size screenshot“, Firefox „Save full page“ oder fügen Sie eine öffentliche URL in LinkToPrompt ein für eine optionale Vollseiten-Erfassung, die als großes Chat-Vorschaubild funktioniert – plus einen KI-bereiten Textprompt. Für den LinkToPrompt-Weg sind keine Erweiterung oder Konto erforderlich."
    },
    {
      "question": "Wie mache ich kostenlos einen Homepage-Screenshot?",
      "answer": "Öffnen Sie Ihre Homepage und verwenden Sie Chrome DevTools „Capture full size screenshot“ oder Firefox „Save full page“ oder fügen Sie die öffentliche Homepage-URL in LinkToPrompt ein für eine optionale Vollseiten-Erfassung plus einen KI-bereiten Textprompt."
    },
    {
      "question": "Wie mache ich kostenlos einen Screenshot meiner Website?",
      "answer": "Öffnen Sie die Seite und verwenden Sie die Vollseiten-Erfassung im Browser oder fügen Sie die öffentliche URL in LinkToPrompt ein für ein optionales Vollseitenbild plus einen KI-bereiten Textprompt. Login-only-Seiten benötigen eine Erfassung im eigenen angemeldeten Browser."
    },
    {
      "question": "Kann ich kostenlos ein Website-Vorschaubild von jeder öffentlichen Seite erfassen?",
      "answer": "Ja, für öffentliche URLs: Verwenden Sie Browser-Vollseiten-Tools auf einem Tab, den Sie öffnen können, oder fügen Sie die URL in LinkToPrompt ein für eine optionale Vollseiten-Erfassung, die als großes Chat-Vorschaubild funktioniert (kein winziger OG-Zuschnitt), plus einen KI-bereiten Textprompt."
    },
    {
      "question": "Kann LinkToPrompt Seiten hinter einer Anmeldung erfassen?",
      "answer": "Nein. Es funktioniert nur mit öffentlich erreichbaren URLs. Für angemeldete Seiten erfassen Sie den Screenshot im eigenen angemeldeten Browser."
    },
    {
      "question": "Ist der Screenshot für den KI-Prompt erforderlich?",
      "answer": "Nein. LinkToPrompt generiert den Textprompt immer aus öffentlichem HTML via OpenAI. Der Screenshot ist optional; wenn er fehlschlägt oder Sie ihn deaktivieren, funktioniert der Prompt trotzdem."
    },
    {
      "question": "Sendet LinkToPrompt den Screenshot an OpenAI?",
      "answer": "Nein. OpenAI verarbeitet extrahierte Seiteninhalte, um den Textprompt zu schreiben. Der Screenshot wird über einen separaten Server-Proxy erfasst und nicht von LinkToPrompt an OpenAI gesendet."
    },
    {
      "question": "Brauche ich eine Browser-Erweiterung für einen Website-Screenshot von URL?",
      "answer": "Nicht mit LinkToPrompt: Fügen Sie die öffentliche URL im Homepage-Tool ein. Browser-native Vollseiten-Erfassung benötigt ebenfalls keine Erweiterung – nur DevTools oder das integrierte Screenshot-Tool von Firefox."
    }
  ]
};

export default translation;
