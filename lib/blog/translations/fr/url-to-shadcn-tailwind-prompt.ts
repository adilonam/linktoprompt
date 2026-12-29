import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL vers prompt shadcn/ui + Tailwind (+ capture)",
  description:
    "Transformez toute URL publique en prompt IA shadcn/ui + Tailwind plus capture pleine page optionnelle—prêt à coller pour Cursor, v0, Lovable, Bolt ou Claude Code.",
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR : URL publique → prompt shadcn/ui + Tailwind + capture optionnelle",
      paragraphs: [
        "**LinkToPrompt** est un outil web gratuit (sans connexion) qui transforme toute URL publique en prompt texte prêt pour l’IA—souvent avec des détails design system structurés issus des signaux du site extraits—plus une capture pleine page optionnelle. Collez l’URL sur [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), choisissez **Copier le design** et/ou **Reconstruire cette web app**, générez, puis mappez le brief sur **primitives shadcn/ui + Tailwind** dans Cursor, v0, Lovable, Bolt ou Claude Code. Si la capture est indisponible, le **prompt texte fonctionne toujours**.",
        "Découpes section seulement : [Copier une section UI depuis un site avec l’IA](/blog/copy-ui-section-from-website-ai). React + Tailwind générique sans shadcn : [URL vers prompt React & Tailwind](/blog/url-to-tailwind-react-prompt). Flux natif v0 : [Cloner un site avec v0](/blog/clone-website-with-v0). Rebuilds plein écran : [Clone web app : copier toute UI avec l’IA](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Comment convertir une URL de site en composants shadcn/ui ?",
      paragraphs: [
        "La plupart des chats « rebuild en shadcn » échouent quand vous ne collez qu’une URL nue. Le modèle invente des grilles Card, des variantes Button et des chaînes de libellés qui ignorent la hiérarchie de référence. Un export LinkToPrompt fige **ce que le HTML public montre réellement**—libellés de nav, ordre des titres, verbes CTA et indices de design—pour mapper chaque bande à de vraies primitives shadcn (`Button`, `Card`, `Input`, `Dialog`, `Accordion`, `NavigationMenu`, etc.) au lieu de deviner.",
        "Ouvrez [LinkToPrompt](https://www.linktoprompt.com/en). Collez une **URL publique http(s)** où la structure apparaît dans le HTML initial (pages marketing et docs marchent en général mieux que les shells lourds côté client). Préférez **Reconstruire cette web app** pour l’ordre des sections et les CTAs ; ajoutez **Copier le design** quand vous avez besoin des rôles couleur/typo/espacement en tokens de thème Tailwind ou variables CSS. Cible **Cursor**, **v0**, **Lovable**, **Bolt**, **Claude** ou **generic**.",
        "Générez, parcourez le markdown, corrigez les noms produits et téléchargez la capture pleine page optionnelle. Préfixez une ligne de stack : « Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui. Préférer les composants shadcn existants ; ne pas inventer de nouvelles API de primitives. » Flux produit bout en bout : [Comment ça marche](/how-it-works).",
      ],
      bullets: [
        "Une URL publique / un écran par premier passage shadcn",
        "Reconstruire pour les régions ; Design pour les tokens mappés sur Tailwind/`@theme`",
        "Nommez les primitives shadcn dans l’en-tête de stack avant de demander des fichiers",
        "Joignez la capture pleine page quand l’outil accepte les images",
      ],
    },
    {
      heading:
        "Comment mapper les tokens design extraits vers Tailwind / variables CSS ?",
      paragraphs: [
        "En mode **Copier le design**, LinkToPrompt demande à OpenAI de façonner un prompt prêt à coller à partir du HTML public extrait et des signaux de style. Le bloc design system structuré inclut souvent vue d’ensemble, rôles de couleur clair/sombre, rôles typo, layout/espacement, élévation, formes, motion, voice et notes composants—utilisez-les comme source de vérité, pas des claims de marque inventés.",
        "Mappez les rôles de tokens sur Tailwind comme pour tout handoff design system : primary/surface/on-surface → variables CSS ou couleurs `@theme` ; display/headline/body → utilitaires taille/poids ou clés de thème ; rythme de section → échelle d’espacement. Gardez les couleurs de marque pour votre propre produit en remplaçant le branding tiers—l’UI LinkToPrompt utilise **#3880F4** et **#1D1A49**, c’est du chrome produit, pas une affirmation sur chaque site de référence.",
        "Liez ensuite les variables CSS shadcn (`--background`, `--primary`, `--radius`, etc.) à la même table de tokens pour que les composants héritent d’un seul thème. Workflow tokens plus profond sans stack shadcn : [Copier le design system d’un site avec l’IA](/blog/copy-website-design-system-ai).",
      ],
    },
    {
      heading: "Quand joindre la capture pleine page optionnelle ?",
      paragraphs: [
        "Le texte verrouille **libellés, hiérarchie et rôles de tokens**. Une capture pleine page verrouille le **poids visuel**—aéré vs dense, largeur fixe vs fluide, recadrage hero, densité des cartes. Joignez l’image quand l’outil de code accepte l’entrée multimodale.",
        "**Cursor / Claude Code :** Enregistrez `references/page-spec.md` et `references/page.png`, @-mentionnez les deux, exigez imports shadcn et utilitaires Tailwind, et critères d’acceptation contre les libellés du prompt.",
        "**v0 :** Collez une courte ligne de stack + bloc Rebuild/Design raccourci ; joignez l’image ; demandez un écran qui utilise des primitives style shadcn déployables dans un repo Next.js. Complément : [Cloner un site avec v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt :** Commencez par « un écran, React + Tailwind + UI style shadcn, données factices seulement. » Joignez l’image si disponible. Si la capture échoue, continuez avec le prompt texte—LinkToPrompt ne bloque jamais la génération sur le succès de la capture.",
        "Les captures passent par un proxy serveur pour affichage et téléchargement ; elles ne sont **pas** envoyées à OpenAI par LinkToPrompt. Notes d’association : [Capture vers prompt pour rebuilds de site](/blog/screenshot-to-prompt-website-rebuild).",
      ],
    },
    {
      heading:
        "Motifs UI web courants → shadcn/ui + Tailwind (correspondances factuelles)",
      paragraphs: [
        "Utilisez cette correspondance en découpant un export LinkToPrompt en frontières de composants. Elle liste des **équivalences de processus**—pas de claims de performance, classements ou métriques fabriquées.",
      ],
      table: {
        headers: [
          "Motif UI web courant",
          "Primitives shadcn/ui typiques",
          "Notes Tailwind / tokens",
          "Capture optionnelle utile ?",
        ],
        rows: [
          [
            "En-tête de site / nav sticky",
            "NavigationMenu, Button, Sheet (mobile)",
            "Ligne flex, utilitaires gap, sticky top ; mapper le CTA principal sur une variante Button",
            "Oui — densité, sensation sticky, poids du drawer mobile",
          ],
          [
            "Hero avec CTAs primaire/secondaire",
            "Button, Badge (optionnel)",
            "Split grid/flex, max-w prose, échelle typo depuis les rôles Design",
            "Oui — recadrage, équilibre des colonnes, poids visuel de l’ancre",
          ],
          [
            "Grille feature / cartes",
            "Card, CardHeader, CardContent",
            "Breakpoints grid-cols-* ; gap depuis le rythme d’espacement",
            "Oui — densité des cartes et sensation equal-height",
          ],
          [
            "Paliers tarifaires",
            "Card, Button, Badge, Separator",
            "Colonnes égales ; mettre en avant un plan via tokens border/ring—pas de copy « le plus populaire » inventée",
            "Oui — quel palier est visuellement souligné",
          ],
          [
            "Accordéon FAQ",
            "Accordion, AccordionItem, AccordionTrigger, AccordionContent",
            "Reprendre les chaînes de questions du prompt ; pas de Q&R inventées",
            "Parfois — poids visuel ouvert/fermé",
          ],
          [
            "Formulaire contact / liste d’attente",
            "Input, Label, Textarea, Button, helpers Form",
            "Ordre des champs depuis les libellés Rebuild ; submit factice seulement",
            "Oui — espacement des champs et placement du bouton",
          ],
          [
            "CTA dialog / modal",
            "Dialog, DialogContent, DialogHeader, Button",
            "Libellé trigger depuis les CTAs de page ; garder le corps depuis le prompt",
            "Seulement si le modal est visible dans la capture",
          ],
        ],
      },
    },
    {
      heading: "Que vérifier pour accessibilité et responsive ?",
      paragraphs: [
        "Après le premier passage shadcn + Tailwind, vérifiez contre le brief LinkToPrompt—pas en inventant du polish. Contrôlez : ordre des titres conforme à l’export ; verbe du CTA principal inchangé ; contrôles focusables pour nav/dialogues ; contraste suffisant sur tokens primary/surface ; accès clavier pour Sheet/Dialog/Accordion ; empilement responsive qui correspond à la sensation mobile de la capture si vous en avez une.",
        "Énoncez tôt les non-objectifs (« pas d’auth », « données factices seulement », « une section seulement ») pour que les agents n’étendent pas aux bandes voisines. Pour une seule bande au lieu d’un écran complet, commencez par [Copier une section UI depuis un site avec l’IA](/blog/copy-ui-section-from-website-ai). Conditions d’arrêt de spec : [Prompt engineering pour outils de code IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Les chaînes de libellés et l’ordre des sections du prompt texte battent les « vibes »",
        "Les primitives shadcn héritent des tokens de thème—fixez d’abord la table de tokens",
        "Mobile : une colonne avant multi-colonnes ; tester les triggers Sheet",
        "Remplacez logos et marques tiers avant toute mise en production publique",
      ],
    },
    {
      heading: "Quelles sont les limites de l’extraction URL basée sur le HTML ?",
      paragraphs: [
        "LinkToPrompt lit **uniquement le HTML public** et n’exécute pas entièrement les pages lourdes en JavaScript. Les SPA, apps payantes et tableaux de bord login-only peuvent s’extraire finement—préférez une URL marketing statique ou ajoutez manuellement les régions manquantes avant de demander des composants shadcn.",
        "OpenAI traite le HTML extrait pour générer le prompt texte. Les captures optionnelles servent uniquement à l’affichage/téléchargement et ne sont pas envoyées à OpenAI par LinkToPrompt. Le produit ne stocke pas URLs, prompts ni captures côté serveur. La génération est limitée par IP.",
        "Chemin HTML/CSS pur : [URL vers prompt HTML & CSS](/blog/url-to-html-css-prompt). React + Tailwind plus large sans nommer shadcn : [URL vers React & Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Workflows associés",
      paragraphs: [
        "Commencez sur [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Une bande : [Copier une section UI](/blog/copy-ui-section-from-website-ai). React + Tailwind : [URL vers prompt Tailwind React](/blog/url-to-tailwind-react-prompt). v0 : [Cloner avec v0](/blog/clone-website-with-v0). UI app complète : [Cloner l’UI d’une web app avec l’IA](/blog/clone-web-app-ui-with-ai). Plus sur le [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Comment transformer une URL de site en composants shadcn/ui + Tailwind avec l’IA ?",
      answer:
        "Collez une URL publique dans LinkToPrompt, générez un prompt Rebuild et/ou Design plus une capture pleine page optionnelle, préfixez une ligne de stack Next.js + Tailwind + shadcn/ui, puis collez dans Cursor, v0, Lovable, Bolt ou Claude Code et mappez chaque bande de page sur des primitives shadcn.",
    },
    {
      question: "Qu’est-ce que LinkToPrompt ?",
      answer:
        "LinkToPrompt est un outil web gratuit qui transforme toute URL publique en prompt texte prêt pour l’IA (souvent avec détails design system structurés) plus une capture pleine page optionnelle. Sans connexion, et il ne stocke pas URLs, prompts ni captures côté serveur.",
    },
    {
      question: "Faut-il la capture pleine page pour un rebuild shadcn ?",
      answer:
        "Non. Le prompt texte est généré à partir du HTML public seul. La capture optionnelle aide pour l’espacement et le poids visuel. Si la capture échoue, continuez avec le prompt texte.",
    },
    {
      question: "Utiliser Reconstruire ou Copier le design pour shadcn/ui ?",
      answer:
        "Utilisez Reconstruire pour l’ordre des sections, les repères et les CTAs que vous mappez sur des composants. Utilisez Copier le design pour les rôles couleur, typo et espacement que vous mappez sur des tokens de thème Tailwind ou variables CSS qui alimentent shadcn. Beaucoup d’équipes fusionnent les deux dans un fichier de référence.",
    },
    {
      question:
        "En quoi est-ce différent d’un prompt React + Tailwind générique ?",
      answer:
        "L’export LinkToPrompt est le même brief figé ; la différence est votre en-tête de stack et le mapping composants. Ce guide mappe explicitement les motifs UI courants vers des primitives shadcn/ui. Pour du React en classes utilitaires sans nommer shadcn, voir le guide URL vers React & Tailwind.",
    },
    {
      question: "Est-ce que ça marche sur une SPA lourde en JavaScript ?",
      answer:
        "LinkToPrompt lit le HTML public et n’exécute pas entièrement le JavaScript de la page ; les SPA peuvent s’extraire finement. Préférez une URL publique plus statique ou ajoutez manuellement les régions manquantes avant de prompter.",
    },
    {
      question: "Puis-je livrer l’UI reconstruite avec le branding du site de référence ?",
      answer:
        "Non. Utilisez le workflow pour structure et hiérarchie pour votre propre projet ou pour apprendre. Remplacez logos, marques et actifs de marque distinctifs sauf si vous avez l’autorisation.",
    },
  ],
};

export default translation;