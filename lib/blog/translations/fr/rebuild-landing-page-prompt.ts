import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de page d'atterrissage pour les outils de codage IA",
  "description": "Prompt de page d'atterrissage pour les outils IA : carte des sections, CTA et vérifications d'acceptation. Commencez à partir d'une URL publique pour la structure, plus une capture d'écran pleine page facultative.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Réponse courte : prompt de page d'atterrissage / prompt pour la refonte de pages d'atterrissage",
      "paragraphs": [
        "Un **prompt de page d'atterrissage** (ou **prompt pour la refonte de pages d'atterrissage**) indique à un outil de codage IA la carte de conversion — CTA principal, ordre des sections, blocs de preuve et vérifications d'acceptation — afin qu'il n'invente pas une mise en page générique avec un héros et trois colonnes. Commencez à partir d'une URL de référence réelle lorsque vous avez besoin d'extraction : [LinkToPrompt](https://www.linktoprompt.com/en) en mode **Rebuild** (ou [l'outil de la page d'accueil](/#tool)) extrait l'ordre des sections, les titres, les puces et les libellés des boutons du HTML public pour en faire un prompt textuel prêt pour l'IA, plus une **capture d'écran pleine page facultative** ; associez cela à vos propres notes « sacré vs décoratif ». Si la capture échoue, le **prompt textuel fonctionne toujours**.",
        "Une page d'atterrissage n'est pas une page d'accueil générique. Elle a une **seule action principale**, des preuves à l'appui et un arc narratif : problème, solution, crédibilité, gestion des objections, CTA. Explicitez cet arc, sinon le modèle comblera les lacunes avec des modèles de gabarits.",
        "Besoin d'abord du **transfert URL → v0 / Lovable / Bolt / Cursor** ? Voir [Prompt de page d'atterrissage à partir d'une URL](/blog/landing-page-prompt-from-url). Si vous n'avez jamais converti une URL auparavant, lisez [Transformer un site web en prompt IA](/blog/turn-website-into-ai-prompt). Moderniser votre **propre** site obsolète (conserver l'architecture de l'information, rafraîchir l'interface utilisateur) ? Voir [Refaire la conception de votre site web avec l'IA](/blog/redesign-website-with-ai-prompt) — cet article sur les pages d'atterrissage concerne la structure de conversion, pas un rafraîchissement complet de la marque. Vous préférez un brief de spécification produit avant le code UI ? Voir [Site web vers PRD : prompt de spécification produit pour les constructeurs IA](/blog/website-to-prd-prompt). Vous préférez d'abord une déconstruction de la structure ? Voir [Comment faire de l'ingénierie inverse sur un site web avec l'IA](/blog/reverse-engineer-website-with-ai). Vous n'avez besoin que du héros ou de la section de prix — pas de la page d'atterrissage complète ? Voir [Copier une section d'interface utilisateur de n'importe quel site web avec l'IA](/blog/copy-ui-section-from-website-ai). Pour un squelette de **prompt de clonage** multi-sections réutilisable, voir [Prompt de clonage d'application web : un modèle copier-coller](/blog/web-app-clone-prompt-template). Reconstruire une vitrine au lieu d'une page d'atterrissage marketing ? Voir [Reconstruire une boutique en ligne avec Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Convertir un aperçu Lovable/Bolt/v0 en App Router ? Voir [Lovable.dev vers Next.js : flux de travail de prompt IA](/blog/lovable-to-nextjs-prompt). Discipline des spécifications : [Ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Cet article se concentre sur la couche de reconstruction de la page d'atterrissage au-dessus de l'extraction."
      ]
    },
    {
      "heading": "Inventoriez les sections avant de prompter",
      "paragraphs": [
        "Parcourez la référence de haut en bas et étiquetez les blocs : héros, preuve sociale, grille de fonctionnalités, tableau comparatif, aperçu des prix, FAQ, CTA de pied de page. Notez les **CTA principaux et secondaires** avec le texte exact des boutons extrait du markdown.",
        "Marquez les éléments dynamiques ou trompeurs : témoignages rotatifs que vous remplacerez par des espaces réservés, compteurs qui impliquent des métriques en direct, intégrations qui nécessitent des composants factices. LinkToPrompt lit le HTML statique et n'exécute pas de widgets riches ; vous devez décrire les remplacements.",
        "Décidez du comportement réactif en prose : empiler les cartes de fonctionnalités à `md`, navigation fixe oui/non, barre de CTA mobile. La fidélité de la page d'atterrissage se dégrade d'abord sur les téléphones ; indiquez-le explicitement."
      ],
      "bullets": [
        "Texte et cible du CTA principal (ancre de section ou route)",
        "CTA secondaire et où il apparaît",
        "Éléments de preuve : logos, citations, statistiques — indiquez lesquels sont des espaces réservés",
        "Mentions légales : lien vers la politique de confidentialité, note sur les cookies si requis dans votre juridiction"
      ]
    },
    {
      "heading": "Squelette de prompt que les outils de codage comprennent",
      "paragraphs": [
        "Commencez par la **pile technologique et la portée** : « Next.js, Tailwind, une page, pas de CMS, pas d'authentification. » Poursuivez avec les **non-objectifs** : blog, recherche de documentation, internationalisation.",
        "Insérez le bloc de reconstruction LinkToPrompt sous `## Contenu de référence`. Ajoutez `## Règles de mise en page` : largeur maximale, rythme vertical des sections, rapports d'aspect des images pour le héros et la bande de logos.",
        "Ajoutez `## Critères d'acceptation` sous forme de cases à cocher : « Le H1 du héros correspond à la chaîne de référence », « Le CTA principal utilise le verbe X », « La FAQ contient N questions avec accordéon. » Les critères transforment le subjectif « rendez-le joli » en tâches révisables — développé dans [Ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools).",
        "Pour les jetons visuels sans retaper le CSS, ajoutez un court extrait du mode Design ou consultez [Copier le système de design d'un site web avec l'IA](/blog/copy-website-design-system-ai) pour un paragraphe de jetons que vous pouvez réutiliser."
      ]
    },
    {
      "heading": "Blocs héros, preuve et objection",
      "paragraphs": [
        "Les sections héros comportent un **titre, un sous-titre, un CTA principal et une ancre visuelle**. Dans le prompt, reformulez chaque chaîne et décrivez le type d'ancre visuelle : capture d'écran du produit, illustration ou dégradé abstrait — pas seulement « image à droite ».",
        "Les bandes de preuve sociale peuvent mélanger des logos, des évaluations par étoiles et des citations. Spécifiez quels éléments utilisent des actifs de substitution que vous remplacerez plus tard. L'extraction statique liste souvent le texte alternatif sans URL d'image ; notez les dimensions ou le rapport d'aspect pour la mise en page.",
        "La gestion des objections peut se trouver dans la FAQ, un tableau comparatif ou une bande de garantie. Liez chaque objection à un identifiant de section afin que les modifications ultérieures ciblent le bon bloc.",
        "Les aperçus de prix sur les pages d'atterrissage renvoient parfois à une route `/pricing` distincte. Décidez dans la portée si les prix sont sur la page ou un lien factice ; sinon, les agents inséreront des niveaux imaginaires."
      ],
      "bullets": [
        "Héros : H1, sous-titre, libellés CTA, type visuel",
        "Preuve : nombre de logos, emplacements de citations, UI d'évaluation oui/non",
        "Objections : mappées à la FAQ ou aux lignes de fonctionnalités",
        "Prix : tableau sur la page versus lien externe"
      ]
    },
    {
      "heading": "Fidélité du contenu versus image de marque originale",
      "paragraphs": [
        "Vous voudrez peut-être une **structure sans plagier le contenu**. Énoncez cette règle : « Respecter l'ordre des sections et les types de composants ; réécrire le corps du texte dans notre ton ; conserver le nom de produit générique Acme. » Sinon, les modèles colleront des phrases de concurrents.",
        "Pour la refonte de votre propre site, autorisez la réutilisation textuelle des lignes légales et de prix, mais signalez tout ce qui doit suivre la facturation en direct.",
        "Lorsque vous analysez d'abord le contenu dans le chat, utilisez le mode Contexte et [Site web vers prompt pour ChatGPT et Claude](/blog/website-to-prompt-chatgpt-claude) pour définir le ton avant de coder."
      ]
    },
    {
      "heading": "Modes de défaillance courants et correctifs",
      "paragraphs": [
        "**Portée gonflée** : le modèle ajoute des flux d'inscription et des tableaux de bord. Réaffirmez la portée d'une seule page à chaque suivi jusqu'à ce que ce soit terminé.",
        "**FAQ réduite** : l'extraction a manqué des éléments d'accordéon car ils étaient uniquement en JS. Collez le texte de la FAQ manuellement sous le bloc de référence.",
        "**Héros générique** : ajoutez des contraintes sur le traitement de l'arrière-plan (angle du dégradé, position de l'image) à partir de la sortie Design ou d'une courte note visuelle — ne vous fiez pas à « moderne et épuré ».",
        "**Navigation mobile cassée** : demandez une ligne d'acceptation dédiée : « Le hamburger ouvre un menu plein écran listant les mêmes cinq liens que sur le bureau. »",
        "Si la référence est une page interne d'application plutôt que marketing, passez à [Comment cloner une interface utilisateur d'application web avec l'IA](/blog/clone-web-app-ui-with-ai) pour le cadrage des composants."
      ]
    },
    {
      "heading": "Espaces réservés pour la performance et l'analyse",
      "paragraphs": [
        "Les refontes de pages d'atterrissage nécessitent souvent des **crochets d'analyse** et des valeurs par défaut de performance légères. Spécifiez s'il faut ajouter des attributs de données pour le suivi des événements sans connecter un fournisseur, ou ignorer complètement l'analyse dans la v1.",
        "La stratégie d'image affecte le LCP : priorité de l'image du héros, chargement paresseux pour les logos sous la ligne de flottaison, largeur et hauteur explicites pour réduire le décalage de mise en page. Demandez-les dans les critères d'acceptation lorsque vous vous souciez de Lighthouse, pas seulement de l'apparence.",
        "Le chargement des polices peut modifier la perception de la correspondance de la marque. Si l'extraction Design a nommé des polices web, incluez la stratégie `font-display` et les solutions de repli dans la section de la pile du prompt.",
        "Les bannières de cookies et les interfaces utilisateur de consentement varient selon les régions. Si l'extraction incluait une bannière, indiquez s'il faut reproduire un espace réservé statique ou omettre l'interface utilisateur de consentement jusqu'à examen juridique."
      ]
    },
    {
      "heading": "Transfert, révision et itération",
      "paragraphs": [
        "Examinez dans le navigateur par rapport à la **carte de conversion**, et non par une comparaison pixel par pixel avec un concurrent. Vérifiez l'ordre de tabulation, la hiérarchie des titres et si le CTA principal est accessible sans défilement sur les viewports courants des ordinateurs portables.",
        "Capturez un court Loom ou des captures d'écran pour les parties prenantes ; conservez le fichier de prompt sous contrôle de version avec l'URL et la date de récupération dans un en-tête de commentaire.",
        "Les messages d'itération doivent faire référence aux **ID des critères d'acceptation** (« AC-3 FAQ accordéon ») plutôt que de rouvrir toute la spécification.",
        "Les prompts de reconstruction sont des documents vivants. Lorsque le site en direct change, régénérez à partir de LinkToPrompt et fusionnez délibérément les différences au lieu d'empiler des instructions contradictoires. Affinez les conditions d'arrêt avec [Ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools), ou transmettez le même brief en [mode agent GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Qu'est-ce qu'un prompt de page d'atterrissage (ou prompt pour la refonte de pages d'atterrissage) ?",
      "answer": "C'est un brief structuré pour les outils de codage IA qui cartographie les sections de conversion, les CTA principaux et secondaires, les blocs de preuve et les vérifications d'acceptation — souvent démarré à partir d'une URL publique via le mode Rebuild de LinkToPrompt, plus une capture d'écran pleine page facultative."
    },
    {
      "question": "Dois-je utiliser le mode Rebuild ou Design pour une page d'atterrissage ?",
      "answer": "Rebuild pour la structure des sections et les CTA ; Design pour les couleurs, les polices et l'espacement. La plupart des projets de refonte utilisent les deux sorties fusionnées en un seul prompt."
    },
    {
      "question": "LinkToPrompt fournit-il un prompt de page d'atterrissage et une capture d'écran ?",
      "answer": "Oui. Le mode Rebuild renvoie un prompt textuel prêt pour l'IA à partir du HTML public, et une capture d'écran pleine page facultative apparaît à côté lorsque la capture réussit. Si la capture d'écran échoue, le prompt textuel fonctionne toujours."
    },
    {
      "question": "LinkToPrompt peut-il extraire des tableaux de prix ?",
      "answer": "Il extrait le texte HTML visible. Les prix interactifs complexes peuvent être incomplets ; collez les lignes du tableau manuellement si le HTML initial est clairsemé."
    },
    {
      "question": "Comment prompter pour les métadonnées SEO ?",
      "answer": "Demandez le titre, la description et les balises og dans les critères d'acceptation. Extrayez les valeurs initiales des balises meta extraites si elles sont présentes."
    },
    {
      "question": "Que faire si la référence utilise des animations ?",
      "answer": "Décrivez le mouvement avec des mots (fondu à l'apparition au défilement, durée) ou reportez l'animation à une deuxième itération après que la mise en page statique soit validée."
    },
    {
      "question": "Ai-je besoin d'une bibliothèque de composants ?",
      "answer": "Indiquez-en une dans la ligne de la pile. Les prompts non spécifiés par défaut utilisent souvent des kits React populaires qui pourraient ne pas correspondre à votre configuration de production."
    }
  ]
};

export default translation;
