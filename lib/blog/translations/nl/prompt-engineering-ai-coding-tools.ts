import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt Engineering voor AI Coding Tools",
  "description": "Kort antwoord: specificaties winnen van vibes—scope, stack, non-goals en binaire acceptatie voor Cursor, v0, Lovable, Bolt—vooral na een LinkToPrompt-export.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "Kort antwoord: specificaties winnen van vibes voor coding agents",
      "paragraphs": [
        "**Kort antwoord:** Prompt engineering voor AI coding tools is **specificatiediscipline**—geen slimme woordkeuze. Bevries één scherm (of één route), benoem de stack, lijst non-goals op en schrijf binaire acceptatiecontroles. Vage prompts leveren demo’s op die authenticatie, databases en copy verzinnen. Begin vanuit een bevroren pagina-brief bij [LinkToPrompt](https://www.linktoprompt.com/en) als je een referentie-URL hebt, en voeg daar engineering-constraints bovenop toe.",
        "Snelle checklist voordat je plakt in Cursor, v0, Lovable, Bolt, Claude Code of Copilot:"
      ],
      "bullets": [
        "Één primair gebruikersgericht resultaat (één scherm of één API-route)",
        "Bevroren stackregel: framework, taal, styling, package manager",
        "Non-goals net zo prominent als doelen vermeld (geen authenticatie, geen betalingen, mock data)",
        "Binaire acceptatiecriteria (“H1 komt overeen met string S,” “CTA scrollt naar #pricing”)",
        "Normatieve versus informatieve referentietekst duidelijk gelabeld",
        "Stopconditie: voeg geen routes of features toe buiten de AC-lijst"
      ]
    },
    {
      "heading": "Waar LinkToPrompt in de prompt past",
      "paragraphs": [
        "Wanneer je specificatie een referentiepagina bevat, genereer dan structuur met [LinkToPrompt](https://www.linktoprompt.com/en) via [/#tool](/#tool) voordat je engineeringvereisten toevoegt. De export is input, niet de hele prompt. Geef je de voorkeur aan een product-spec-laag eerst? Zie [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). Artikelen over [een website omzetten in een AI-prompt](/blog/turn-website-into-ai-prompt), [Cursor clone prompt](/blog/clone-website-with-cursor), [clonen met GitHub Copilot](/blog/clone-website-with-github-copilot), [clonen met Claude Code of Windsurf](/blog/clone-website-with-claude-code), [Windsurf of Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [clonen met Gemini](/blog/clone-website-with-gemini), [kopieer elke UI / web app clone](/blog/clone-web-app-ui-with-ai) en [herontwerp je website met AI](/blog/redesign-website-with-ai-prompt) behandelen die upstream stap. Voor een herbruikbaar clone-skelet, zie [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Voor gratis full-page screenshots, zie [Screenshot my website free](/blog/full-page-website-screenshot-free). Exporteer je een Lovable/Bolt/v0 preview naar App Router? Zie [Lovable.dev to Next.js conversion prompt](/blog/lovable-to-nextjs-prompt).",
        "Deze checklist geldt voor alle tools. Pas de toon aan voor Cursor’s bestandsgerichte chat, Claude Code, Windsurf Cascade, Gemini / Google AI Studio, of v0’s component loops, maar behoud hetzelfde skelet. Meer handleidingen staan op de [Blog](/blog)."
      ]
    },
    {
      "heading": "Omgeving en commando’s",
      "paragraphs": [
        "Specificeer **package manager** en dev-commando: `pnpm dev` op poort 3000, niet een vage `npm start`. Agents raden verkeerd en je verliest tijd met het reconciliëren van lockfiles.",
        "Node-versie-pins zijn belangrijk voor native modules. Eén regel (`engines.node`) in de prompt voorkomt ESM/CJS-mismatches bij oudere templates.",
        "Als de repo al bestaat, wijs dan paden aan die niet mogen veranderen versus greenfield directories die de agent mag aanmaken. Boundary-fouten overschrijven productieconfiguratie."
      ]
    },
    {
      "heading": "De one-screen scope regel",
      "paragraphs": [
        "Beperk de eerste prompt tot **één scherm of één API-route** plus gedeelde types. “Bouw de hele SaaS” nodigt uit tot fantasiedatabases en half-implementaties van instellingenpagina’s.",
        "Noem de stack in regel één: framework, taalversie, styling en test runner indien aanwezig. Onzekerheid hier veroorzaakt herwerk als de agent standaardwaarden kiest die jij niet gebruikt.",
        "Noem **non-goals** net zo prominent als doelen: geen betalingen, geen e-mailverificatie, geen admin RBAC. Agents voegen deze toe tenzij verboden."
      ],
      "bullets": [
        "Één primair gebruikersgericht resultaat per prompt",
        "Bevroren afhankelijkheidskeuzes",
        "Non-goals opgesomd",
        "Alleen mock data tenzij backend binnen scope is"
      ]
    },
    {
      "heading": "Referentie-inhoud zonder ambiguïteit",
      "paragraphs": [
        "Plak LinkToPrompt-output onder een duidelijke kop. Vertel de agent welke delen **normatief** zijn (exacte CTA-strings, navigatievolgorde) versus **informatief** (footer-juridische tekst die je vervangt).",
        "Als de site zwaar op JS leunt en extractie dun is, zeg dat dan en lever de ontbrekende delen handmatig aan. Eerlijkheid over hiaten is beter dan stille verzinsels.",
        "Voor marketingstructuur, sluit aan bij de praktijken van [rebuild landing page prompt](/blog/rebuild-landing-page-prompt): conversiekaart, acceptatiecriteria, responsive regels.",
        "Voor visuele tokens, voeg een korte Design-extract toe of volg [copy website design system](/blog/copy-website-design-system-ai) zodat kleur en typografie niet los van componenten zweven."
      ]
    },
    {
      "heading": "Acceptatiecriteria die ontwikkelaars kunnen verifiëren",
      "paragraphs": [
        "Schrijf criteria als **binaire controles**: “Klikken op ‘Start trial’ scrollt naar `#pricing`,” “`/api/health` retourneert 200 JSON,” “Sidebar toont vijf labels die overeenkomen met referentie.” Vermijd “voelt gepolijst.”",
        "Voeg **toegankelijkheidscontroles** toe waar relevant: zichtbare focus, formulierlabels, kopvolgorde. Agents slaan a11y over tenzij gevraagd.",
        "Voeg **stopcondities** toe: “Stop als alle AC-1–AC-8 slagen; voeg geen nieuwe routes toe.” Vermindert scope creep in lange threads.",
        "Voor onderzoeksintensieve productcopy, start eerst in Context-modus met [ChatGPT en Claude page context](/blog/website-to-prompt-chatgpt-claude), codeer dan vanuit de conclusies—niet vanuit chat-parafrasegeheugen."
      ]
    },
    {
      "heading": "Iteratieprotocol",
      "paragraphs": [
        "Vervolgacties moeten verwijzen naar **bestanden en criteria-ID’s**, niet de hele specificatie herschrijven. “In `hero.tsx`, zet H1 op string S uit referentie” is beter dan “fix de hero.”",
        "Als de agent afwijkt, plak dan de kleinste diff die hem hergrondeert: drie bullet-constraints, geen novelle.",
        "Na twee mislukte pogingen op hetzelfde criterium, splits de taak (eerst layout, dan stijl) of beperk de referentiescope tot één sectie.",
        "Bewaar de masterprompt in git. LinkToPrompt slaat geen generaties voor je op; versiebeheer is jouw audit trail."
      ]
    },
    {
      "heading": "Foutafhandeling en loggingverwachtingen",
      "paragraphs": [
        "Vertel de agent hoe fouten zichtbaar moeten worden: toast, inline banner, of stille console alleen in dev. Ongecontroleerd gedrag wordt `alert()`-dialogen of opgeslokte catches.",
        "Voor API-routes binnen scope, specificeer statuscodes en JSON-foutvormen. “Return 400 met `{ error: string }`” is voldoende voor v1.",
        "Loggingbeleid is belangrijk in teams: geen PII in consolelogs, featureflags uitgeschakeld in productiepaden tenzij gevraagd."
      ]
    },
    {
      "heading": "Beveiligingsstandaarden expliciet maken",
      "paragraphs": [
        "Als authenticatie buiten scope is, zeg dan **geen sessiecookies, geen JWT-middleware**. Agents voegen NextAuth-templates toch toe tenzij geblokkeerd.",
        "Sanitizeer of weiger gebruikers-HTML-inputs in formulieren die je wel vraagt. XSS in demoformulieren wordt nog steeds meegeleverd in repos die productie worden.",
        "Als de referentiepagina third-party embeds bevat, gebruik standaard placeholdercomponenten totdat je CSP en privacy-impact hebt beoordeeld.",
        "Secrets horen nooit in prompts. LinkToPrompt haalt alleen publieke pagina’s op; als je API-sleutels in HTML-comments ziet na extractie, verwijder die dan voordat je ergens plakt."
      ]
    },
    {
      "heading": "Documentatie die de volgende mens nodig heeft",
      "paragraphs": [
        "Vraag om een korte `README`-sectie: hoe te draaien, waar mock data staat, welke acceptatiecriteria voldaan zijn en welke uitgesteld.",
        "Vraag alleen om comments waar businessregels niet voor de hand liggen—rate limits, featureflags of bewuste afwijkingen van de referentie.",
        "Als de agent ADR-stijl notities genereert, bewaar die dan in `docs/` met links naar de opgeslagen LinkToPrompt markdown-hash of commit."
      ],
      "bullets": [
        "README met run-instructies en scope-limieten",
        "Lijst van bekende hiaten versus referentie",
        "Verwijzing naar opnieuw gegenereerde prompt bij URL-wijzigingen",
        "Geen verzonnen statistieken in demo-UI"
      ]
    },
    {
      "heading": "Tool-specifieke herinneringen",
      "paragraphs": [
        "**Cursor**: benoem bestanden, vraag om plannen, gebruik @-bestanden voor de opgeslagen referentie-markdown. Geef de voorkeur aan incrementele diffs.",
        "**v0**: verkort referentie tot één componentgroep; iteratief visueel met je lokale preview-screenshots.",
        "**Lovable / Bolt**: definieer één mock-tabel en seed-rijen; weiger auth-scaffolding tenzij gevraagd. Voor paste-klare stappen van een live URL, zie [website to Lovable, Bolt or v0 prompts](/blog/website-to-lovable-bolt-v0-prompt).",
        "Ongeacht de tool, geef de beperkingen van URL-extractie aan: alleen publieke HTML, onvolledige JS-sites, geen opgeslagen URL’s aan LinkToPrompt-zijde.",
        "Prompt engineering is niet het misleiden van het model—het is het wegnemen van vrijheidsgraden zodat de juiste oplossing het makkelijkst te genereren is."
      ]
    },
    {
      "heading": "Wanneer de LinkToPrompt-export opnieuw genereren",
      "paragraphs": [
        "Genereer opnieuw als de publieke site betekenisvolle copy, navigatie of prijzen wijzigt. Het bewerken van verouderde markdown in de repo terwijl de live pagina is veranderd, is hoe teams mismatchende CTA’s uitrollen.",
        "Genereer opnieuw als je van modus wisselt: dezelfde URL in Design-modus versus Rebuild-modus beantwoordt andere vragen. Geef geen Design-extract aan een agent die file layout verwacht.",
        "Na regeneratie, vergelijk met de vorige markdown in git en werk acceptatiecriteria bij als sectietellingen of labels zijn veranderd.",
        "Als de extractiekwaliteit daalt omdat de site naar client rendering is gegaan, wissel dan naar een statische docs- of marketing-URL voordat je een coding-sessie verbrandt op lege structuur."
      ]
    }
  ],
  "faq": [
    {
      "question": "Hoe lang moet een coding prompt zijn?",
      "answer": "Lang genoeg om ambiguïteit weg te nemen, kort genoeg om beheersbaar te blijven. Referentiepagina’s horen in een bijgevoegd bestand of ingeklapte sectie, niet in elk bericht herhaald."
    },
    {
      "question": "Moet ik het model eerst laten plannen?",
      "answer": "Ja, voor multi-bestand werk. Beoordeel het plan aan de hand van acceptatiecriteria voordat je implementatie goedkeurt."
    },
    {
      "question": "Wat als de agent non-goals negeert?",
      "answer": "Herhaal non-goals in de follow-up met “voeg X niet toe.” Verwijder ongewenste bestanden in plaats van te discussiëren in chat."
    },
    {
      "question": "Heb ik tests nodig in elke prompt?",
      "answer": "Voeg tests toe wanneer gedrag makkelijk kan terugvallen: routing, API-contracten, formuliervalidatie. Sla tests over voor puur statische marketingclones."
    },
    {
      "question": "Kan ik één LinkToPrompt-export hergebruiken voor meerdere projecten?",
      "answer": "Ja, maar verifieer periodiek de live pagina en vernieuw tokens wanneer de referentiesite verandert."
    }
  ]
};

export default translation;
