import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL de site web vers prompt Figma : spec UI + capture (gratuit)",
  "description": "Transformez toute URL publique de site web en un prompt structuré pour Figma Make et design UI plus une capture pleine page—gratuit, sans connexion, prêt à coller dans Figma.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR : URL publique → prompt UI prêt pour Figma + capture pleine page",
      "paragraphs": [
        "**LinkToPrompt** est un outil web gratuit qui transforme toute URL publique de site web en un prompt structuré de design system plus une capture pleine page optionnelle—prêt à coller dans Figma Make, Figma AI ou un workflow wireframe UI. Collez l’URL sur [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), choisissez **Copier le design** et/ou **Reconstruire cette web app**, générez, puis collez le markdown et attachez la capture dans Figma. Aucune connexion requise ; si la capture n’est pas disponible, le **prompt texte fonctionne toujours**.",
        "Besoin de tokens sans passage Figma ? Voir [Copier le design system d’un site web avec l’IA](/blog/copy-website-design-system-ai). Une seule section ? Voir [Copier une section UI de n’importe quel site avec l’IA](/blog/copy-ui-section-from-website-ai). Rebuilds d’app complets : [Clone d’app web : copier toute UI avec l’IA](/blog/clone-web-app-ui-with-ai). Bases du couplage visuel : [Capture d’écran vers prompt pour rebuilds de sites](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Comment transformer une URL de site web en prompt Figma ?",
      "paragraphs": [
        "La plupart des sessions Figma AI / Make échouent quand vous ne collez qu’une URL nue ou une capture recadrée. Le modèle invente la mise en page, invente les libellés et dérive de la hiérarchie de référence. Une export LinkToPrompt fige **ce que le HTML public montre réellement**—libellés de nav, ordre des titres, verbes CTA et indices de design system—pour que Figma ait un brief typé plutôt qu’une supposition.",
        "Ouvrez [LinkToPrompt](https://www.linktoprompt.com/en). Collez une **URL publique http(s)** où la structure apparaît dans le HTML initial (pages marketing et docs fonctionnent souvent mieux que des shells lourds côté client). Préférez **Copier le design** pour l’aperçu, les tokens couleur clair/sombre, la typo, le layout et les composants ; ajoutez **Reconstruire cette web app** quand vous avez aussi besoin de l’ordre des sections et des CTAs pour un wireframe ou un frame haute fidélité.",
        "Générez, parcourez le markdown, corrigez les noms produits et téléchargez la capture pleine page optionnelle. Collez les deux dans Figma Make / Figma AI avec une ligne d’objectif (« wireframe cet écran marketing ; conserver les chaînes de libellés ; pas de stats inventées »). Flux produit de bout en bout : [Comment ça marche](/how-it-works)."
      ],
      "bullets": [
        "Une URL publique / un écran par premier passage Figma",
        "Mode Design pour les tokens ; Rebuild pour régions et CTAs",
        "Éditez le markdown avant de coller dans Figma",
        "Attachez la capture pleine page quand Figma accepte les images"
      ]
    },
    {
      "heading": "Quels détails de design system LinkToPrompt extrait-il ?",
      "paragraphs": [
        "En mode **Copier le design**, LinkToPrompt demande à OpenAI de façonner un prompt prêt à coller ancré dans le HTML public extrait et les signaux de style. Le bloc design system structuré comprend souvent :"
      ],
      "bullets": [
        "Aperçu — personnalité de marque, audience et indices de style",
        "Couleurs — rôles de tokens clair et sombre (primary, surfaces, on-surface, outline et associés)",
        "Typographie — rôles display/headline/body/label avec famille, taille, graisse et notes de line-height",
        "Layout et espacement — sensation de conteneur, gouttières, rythme des sections",
        "Élévation, formes, motion et voice — ombres, rayons, langage de micro-interactions, motifs de libellés d’action",
        "Composants — nav, hero, boutons, inputs, cartes, formulaires, footer et similaires avec notes de style concrètes"
      ]
    },
    {
      "heading": "Pourquoi associer une capture pleine page à un prompt texte dans Figma ?",
      "paragraphs": [
        "Le texte fixe **libellés, hiérarchie et rôles de tokens**. Une capture pleine page fixe le **poids visuel**—aéré vs dense, largeur fixe vs fluide, crop du hero, densité des cartes. Les outils Figma Make / AI qui acceptent les images utilisent mieux les deux que l’un seul.",
        "LinkToPrompt capture la capture optionnelle via un proxy serveur pour affichage et téléchargement. Les captures **ne sont pas** envoyées à OpenAI par LinkToPrompt. La génération du prompt ne dépend pas du succès de la capture—si l’image échoue, continuez avec le brief texte et notez vous-même les inconnues visuelles.",
        "Notes de couplage plus détaillées : [Capture vers prompt pour rebuilds de sites](/blog/screenshot-to-prompt-website-rebuild). Contexte capture gratuite : [Capture pleine page de site web](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Inspection manuelle vs capture seule vs LinkToPrompt",
      "paragraphs": [
        "Utilisez cette comparaison de workflows pour choisir comment briefer Figma Make, Figma AI ou un agent wireframe. Les traits ci-dessous sont des différences de processus vérifiables—pas des affirmations de performance."
      ],
      "table": {
        "headers": [
          "Trait",
          "Inspection manuelle",
          "Capture seule",
          "LinkToPrompt (prompt URL + capture pleine page)"
        ],
        "rows": [
          [
            "Source des libellés et hiérarchie",
            "Notes tapées à la main depuis DevTools / œil",
            "Le modèle doit OCR ou deviner depuis les pixels",
            "Markdown structuré depuis HTML public"
          ],
          [
            "Tokens design system",
            "Échantillonnage manuel couleur/police",
            "Inférés depuis pixels compressés",
            "Aperçu structuré, couleurs clair/sombre, typo, layout, composants"
          ],
          [
            "Ancrage visuel",
            "Captures personnelles optionnelles",
            "Image seule",
            "Capture pleine page optionnelle à côté du prompt texte"
          ],
          [
            "Comptes / stockage",
            "Les outils que vous utilisez",
            "Les outils que vous utilisez",
            "Gratuit, sans connexion ; URL/prompts/captures non stockés côté serveur"
          ],
          [
            "Si la capture échoue",
            "N/A",
            "Plus de brief",
            "Le prompt texte fonctionne seul"
          ]
        ]
      }
    },
    {
      "heading": "Workflow pas à pas : URL vers Figma Make / outil design IA",
      "paragraphs": [
        "**1. Choisissez un écran public.** Préférez une URL landing, tarifs ou docs où titres et CTAs apparaissent sans connexion.",
        "**2. Générez dans LinkToPrompt.** Ouvrez [/#tool](/#tool) ou [la page d’accueil de l’app](https://www.linktoprompt.com/en). Mode : **Copier le design** (tokens) et/ou **Reconstruire cette web app** (régions). Cible : **generic**, **ChatGPT** ou **Claude**—puis adaptez la ligne de stack pour Figma. Gardez la capture optionnelle activée.",
        "**3. Éditez en brief Figma.** Préfixez : « Figma Make / Figma AI : créer un wireframe puis un frame haute fidélité. Faire correspondre les chaînes de libellés du prompt. Utiliser le bloc design system pour couleurs, typo et espacement. Ne pas inventer témoignages, métriques ou awards. » Téléchargez la capture quand elle apparaît.",
        "**4. Collez dans Figma.** Attachez l’image quand la session accepte les images. Demandez outline → wireframe → frame stylé. Itérez avec des checklists (« H1 correspond », « verbe CTA principal inchangé », « rôles de tokens du bloc Design ») plutôt que « rends-le plus joli ».",
        "**5. Remplacez le branding tiers** avant toute remise client ou partage public. Utilisez la référence pour structure et hiérarchie de votre propre produit sauf permission de réutiliser des assets distinctifs."
      ]
    },
    {
      "heading": "Quelles sont les limites de l’extraction d’URL basée sur HTML ?",
      "paragraphs": [
        "LinkToPrompt lit **uniquement le HTML public** et n’exécute pas entièrement les pages très JavaScript. SPAs, apps paywall et tableaux de bord login-only peuvent s’extraire finement—préférez une URL marketing statique ou ajoutez les régions manquantes manuellement avant de prompter Figma.",
        "OpenAI traite le contenu HTML extrait pour générer le prompt texte. Les captures optionnelles servent uniquement à l’affichage/téléchargement et ne sont pas envoyées à OpenAI par LinkToPrompt. Le produit ne stocke pas URL, prompts ou captures côté serveur. La génération est limitée en débit par IP.",
        "Pour des rebuilds code plutôt que des frames Figma, continuez avec [Cloner l’UI d’une app web avec l’IA](/blog/clone-web-app-ui-with-ai) ou [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt). Découpes de section : [Copier une section UI](/blog/copy-ui-section-from-website-ai). Profondeur tokens seulement : [Copier le design system du site](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Workflows associés",
      "paragraphs": [
        "Commencez sur [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Tokens design : [Copier couleurs et tokens design d’un site](/blog/copy-website-design-system-ai). Une bande : [Copier une section UI de n’importe quel site avec l’IA](/blog/copy-ui-section-from-website-ai). Rebuild app : [Clone app web / copier toute UI](/blog/clone-web-app-ui-with-ai). Couplage capture : [Capture vers prompt](/blog/screenshot-to-prompt-website-rebuild). Plus sur le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Comment transformer une URL de site en prompt Figma Make ou Figma AI ?",
      "answer": "Collez une URL publique dans LinkToPrompt, générez un prompt Design et/ou Rebuild plus une capture pleine page optionnelle, éditez avec une courte ligne de stack orientée Figma, puis collez le markdown et attachez la capture dans Figma Make ou Figma AI."
    },
    {
      "question": "Qu’est-ce que LinkToPrompt ?",
      "answer": "LinkToPrompt est un outil web gratuit qui transforme toute URL publique en prompt texte prêt pour l’IA (souvent avec des détails structurés de design system) plus une capture pleine page optionnelle. Aucune connexion requise ; URL, prompts et captures ne sont pas stockés côté serveur."
    },
    {
      "question": "Ai-je besoin de la capture pleine page pour un workflow Figma ?",
      "answer": "Non. Le prompt texte est généré depuis le HTML public seul. La capture optionnelle aide pour l’espacement et le poids visuel dans Figma. Si la capture échoue, continuez avec le prompt texte."
    },
    {
      "question": "Quels détails de design system apparaissent dans le prompt ?",
      "answer": "Le mode Design inclut souvent aperçu, tokens couleur clair/sombre, typographie, layout/espacement, élévation, formes, motion, voice et notes de composants ancrées dans les signaux extraits du site—pas d’affirmations produit ni témoignages inventés."
    },
    {
      "question": "Est-ce que ça marche sur une SPA très JavaScript ?",
      "answer": "LinkToPrompt lit le HTML public et n’exécute pas entièrement le JavaScript de la page, donc les SPAs peuvent s’extraire finement. Préférez une URL publique plus statique ou ajoutez les régions manquantes manuellement avant de prompter Figma."
    }
  ]
};

export default translation;