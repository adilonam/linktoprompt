import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Ingénierie de prompt pour les outils de codage IA",
  "description": "Réponse courte : les spécifications l'emportent sur les intuitions — portée, pile technologique, non-objectifs et acceptation binaire pour Cursor, v0, Lovable, Bolt — surtout après une exportation LinkToPrompt.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "Réponse courte : les spécifications l'emportent sur les intuitions pour les agents de codage",
      "paragraphs": [
        "**Réponse courte :** L'ingénierie de prompt pour les outils de codage IA est une question de **discipline de spécification** — pas de formulation astucieuse. Figez un écran (ou une route), nommez la pile technologique, listez les non-objectifs et rédigez des vérifications d'acceptation binaires. Des prompts vagues produisent des démos qui inventent l'authentification, les bases de données et le contenu. Commencez par un brief de page figé sur [LinkToPrompt](https://www.linktoprompt.com/en) lorsque vous avez une URL de référence, puis ajoutez des contraintes d'ingénierie par-dessus.",
        "Liste de contrôle rapide avant de coller dans Cursor, v0, Lovable, Bolt, Claude Code ou Copilot :"
      ],
      "bullets": [
        "Un résultat principal visible par l'utilisateur (un écran ou une route API)",
        "Ligne de pile technologique figée : framework, langage, style, gestionnaire de paquets",
        "Non-objectifs listés aussi clairement que les objectifs (pas d'authentification, pas de paiements, données fictives)",
        "Critères d'acceptation binaires (\"H1 correspond à la chaîne S\", \"Le CTA défile vers #pricing\")",
        "Texte de référence normatif vs informatif clairement étiqueté",
        "Condition d'arrêt : ne pas ajouter de routes ou de fonctionnalités au-delà de la liste des critères d'acceptation"
      ]
    },
    {
      "heading": "Où LinkToPrompt s'intègre dans le prompt",
      "paragraphs": [
        "Lorsque votre spécification inclut une page de référence, générez la structure avec [LinkToPrompt](https://www.linktoprompt.com/en) à [/#tool](/#tool) avant d'ajouter les exigences d'ingénierie. L'exportation est une entrée, pas l'intégralité du prompt. Vous préférez d'abord une couche de spécification produit ? Voir [Site web vers PRD : prompt de spécification produit pour les constructeurs IA](/blog/website-to-prd-prompt). Les articles sur [transformer un site web en prompt IA](/blog/turn-website-into-ai-prompt), [prompt de clonage Cursor](/blog/clone-website-with-cursor), [clonage avec GitHub Copilot](/blog/clone-website-with-github-copilot), [clonage avec Claude Code ou Windsurf](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [clonage avec Gemini](/blog/clone-website-with-gemini), [cloner n'importe quelle interface utilisateur / application web](/blog/clone-web-app-ui-with-ai), et [redessiner votre site web avec l'IA](/blog/redesign-website-with-ai-prompt) couvrent cette étape en amont. Pour un squelette de clonage réutilisable, voir [Prompt de clonage d'application web : un modèle copier-coller](/blog/web-app-clone-prompt-template). Pour des captures pleine page gratuites, voir [Capture d'écran gratuite de mon site web](/blog/full-page-website-screenshot-free). Vous exportez un aperçu Lovable/Bolt/v0 vers App Router ? Voir [Prompt de conversion Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt).",
        "Cette liste de contrôle s'applique à tous les outils. Adaptez le ton pour le chat orienté fichiers de Cursor, Claude Code, Windsurf Cascade, Gemini / Google AI Studio, ou les boucles de composants de v0, mais conservez le même squelette. D'autres guides sont listés sur le [Blog](/blog)."
      ]
    },
    {
      "heading": "Environnement et commandes",
      "paragraphs": [
        "Spécifiez le **gestionnaire de paquets** et la commande de développement : `pnpm dev` sur le port 3000, et non un `npm start` ambigu. Les agents devinent mal et vous perdez du temps à réconcilier les fichiers de verrouillage.",
        "Les versions de Node sont importantes pour les modules natifs. Une ligne (`engines.node`) dans le prompt empêche les incompatibilités ESM/CJS sur les anciens modèles.",
        "Si le dépôt existe déjà, indiquez les chemins qui ne doivent pas changer par rapport aux répertoires vierges que l'agent peut créer. Les erreurs de limites écrasent la configuration de production."
      ]
    },
    {
      "heading": "La règle de portée d'un seul écran",
      "paragraphs": [
        "Limitez le premier prompt à **un écran ou une route API** plus les types partagés. « Construire l'intégralité du SaaS » invite à des bases de données fantaisistes et à des pages de paramètres à moitié implémentées.",
        "Indiquez la pile technologique sur la première ligne : framework, version du langage, style et exécuteur de tests, le cas échéant. Toute ambiguïté ici entraîne des retouches lorsque l'agent choisit des valeurs par défaut que vous n'utilisez pas.",
        "Listez les **non-objectifs** aussi clairement que les objectifs : pas de paiements, pas de vérification d'e-mail, pas de RBAC administrateur. Les agents les ajoutent à moins d'être interdits."
      ],
      "bullets": [
        "Un résultat principal visible par l'utilisateur par prompt",
        "Choix de dépendances figés",
        "Non-objectifs énumérés",
        "Données fictives uniquement, sauf si le backend est inclus dans la portée"
      ]
    },
    {
      "heading": "Contenu de référence sans ambiguïté",
      "paragraphs": [
        "Collez la sortie de LinkToPrompt sous un titre clair. Dites à l'agent quelles parties sont **normatives** (chaînes de CTA exactes, ordre de navigation) et quelles sont **informatives** (mentions légales du pied de page que vous remplacerez).",
        "Si le site était très JavaScript et que l'extraction est mince, dites-le et fournissez manuellement les sections manquantes. L'honnêteté sur les lacunes vaut mieux que l'invention silencieuse.",
        "Pour la structure marketing, alignez-vous sur les pratiques de [prompt de reconstruction de page d'atterrissage](/blog/rebuild-landing-page-prompt) : carte de conversion, critères d'acceptation, règles de réactivité.",
        "Pour les jetons visuels, joignez un court extrait de Design ou suivez [copier le système de conception de site web](/blog/copy-website-design-system-ai) afin que la couleur et le type ne flottent pas librement des composants."
      ]
    },
    {
      "heading": "Critères d'acceptation vérifiables par les développeurs",
      "paragraphs": [
        "Rédigez les critères sous forme de **vérifications binaires** : « Cliquer sur 'Démarrer l'essai' défile vers `#pricing` », « `/api/health` renvoie 200 JSON », « La barre latérale affiche cinq étiquettes correspondant à la référence. » Évitez « semble peaufiné. »",
        "Incluez des vérifications d'**accessibilité** lorsque cela est pertinent : focus visible, étiquettes de formulaire, ordre des titres. Les agents ignorent l'accessibilité à moins d'être invités.",
        "Ajoutez des **conditions d'arrêt** : « Arrêtez lorsque tous les AC-1 à AC-8 sont passés ; n'ajoutez pas de nouvelles routes. » Cela réduit la dérive de la portée dans les longs fils de discussion.",
        "Pour le contenu produit nécessitant beaucoup de recherche, exécutez d'abord le mode Contexte en utilisant [ChatGPT et Claude page context](/blog/website-to-prompt-chatgpt-claude), puis codez à partir des conclusions — et non à partir de la mémoire de paraphrase du chat."
      ]
    },
    {
      "heading": "Protocole d'itération",
      "paragraphs": [
        "Les suivis doivent faire référence aux **fichiers et aux ID de critères**, et non réécrire l'intégralité de la spécification. « Dans `hero.tsx`, définissez H1 sur la chaîne S de la référence » est plus efficace que « corrigez le héros. »",
        "Lorsque l'agent dérive, collez la plus petite différence qui le recadre : trois contraintes à puces, pas un roman.",
        "Après deux tentatives infructueuses sur le même critère, divisez la tâche (passe de mise en page, puis passe de style) ou réduisez la portée de la référence à une seule section.",
        "Gardez le prompt maître dans git. LinkToPrompt ne stocke pas les générations pour vous ; le contrôle de version est votre piste d'audit."
      ]
    },
    {
      "heading": "Attentes en matière de gestion des erreurs et de journalisation",
      "paragraphs": [
        "Indiquez à l'agent comment les échecs doivent apparaître : toast, bannière en ligne ou console silencieuse uniquement en développement. Un comportement indéfini devient des boîtes de dialogue `alert()` ou des captures avalées.",
        "Pour les routes API incluses dans la portée, spécifiez les codes d'état et les formes d'erreur JSON. « Retourner 400 avec `{ error: string }` » est suffisant pour la v1.",
        "La politique de journalisation est importante dans les équipes : pas d'informations personnelles identifiables (PII) dans les journaux de console, indicateurs de fonctionnalité désactivés dans les chemins de production sauf demande contraire."
      ]
    },
    {
      "heading": "Paramètres de sécurité par défaut à expliciter",
      "paragraphs": [
        "Si l'authentification est hors de portée, dites **pas de cookies de session, pas de middleware JWT**. Les agents ajoutent de toute façon des modèles NextAuth à moins d'être bloqués.",
        "Nettoyez ou rejetez les entrées HTML de l'utilisateur dans les formulaires que vous demandez. Les XSS dans les formulaires de démonstration se retrouvent toujours dans les dépôts qui passent en production.",
        "Lorsque la page de référence inclut des intégrations tierces, utilisez par défaut des composants de remplacement jusqu'à ce que vous examiniez la CSP et l'impact sur la confidentialité.",
        "Les secrets n'appartiennent jamais aux prompts. LinkToPrompt ne récupère que les pages publiques ; si vous voyez des clés API dans les commentaires HTML après l'extraction, supprimez-les avant de les coller n'importe où."
      ]
    },
    {
      "heading": "Documentation dont le prochain humain aura besoin",
      "paragraphs": [
        "Demandez une courte section `README` : comment exécuter, où se trouvent les données fictives, quels critères d'acceptation ont été satisfaits et lesquels ont été reportés.",
        "Demandez des commentaires uniquement là où les règles métier ne sont pas évidentes — limites de débit, indicateurs de fonctionnalité ou écarts intentionnels par rapport à la référence.",
        "Si l'agent génère des notes de style ADR, conservez-les dans `docs/` avec des liens vers le hachage markdown LinkToPrompt enregistré ou le commit."
      ],
      "bullets": [
        "README avec instructions d'exécution et limites de portée",
        "Liste des lacunes connues par rapport à la référence",
        "Pointeur vers le prompt régénéré lorsque l'URL change",
        "Pas de métriques fabriquées dans l'interface utilisateur de démonstration"
      ]
    },
    {
      "heading": "Rappels spécifiques aux outils",
      "paragraphs": [
        "**Cursor** : nommez les fichiers, demandez des plans, utilisez les @-fichiers pour le markdown de référence enregistré. Préférez les différences incrémentielles.",
        "**v0** : raccourcissez la référence à un groupe de composants ; itérez visuellement avec vos captures d'écran d'aperçu local.",
        "**Lovable / Bolt** : définissez une table fictive et des lignes d'amorçage ; rejetez l'échafaudage d'authentification sauf demande. Pour des étapes prêtes à être collées à partir d'une URL en direct, voir [site web vers les prompts Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Quel que soit l'outil, divulguez les limites de l'extraction d'URL : HTML public uniquement, sites JS incomplets, aucune URL stockée du côté de LinkToPrompt.",
        "L'ingénierie de prompt ne consiste pas à tromper le modèle — il s'agit de supprimer des degrés de liberté afin que la bonne solution soit la plus facile à générer."
      ]
    },
    {
      "heading": "Quand régénérer l'exportation LinkToPrompt",
      "paragraphs": [
        "Régénérez lorsque le site public modifie un contenu, une navigation ou des prix significatifs. Modifier du markdown obsolète dans le dépôt alors que la page en direct a évolué est la façon dont les équipes livrent des CTA incohérents.",
        "Régénérez lorsque vous changez de mode : la même URL en mode Design versus en mode Rebuild répond à des questions différentes. Ne donnez pas un extrait de Design à un agent s'attendant à une mise en page de fichier.",
        "Après la régénération, comparez avec le markdown précédent dans git et mettez à jour les critères d'acceptation si le nombre de sections ou les étiquettes ont changé.",
        "Si la qualité de l'extraction a diminué parce que le site est passé au rendu côté client, passez à une URL de documentation statique ou de marketing avant de gaspiller une session de codage sur une structure vide."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quelle doit être la longueur d'un prompt de codage ?",
      "answer": "Assez long pour supprimer l'ambiguïté, assez court pour être maintenu. Les pages de référence appartiennent à un fichier joint ou à une section réduite, et ne doivent pas être répétées à chaque message."
    },
    {
      "question": "Dois-je demander au modèle de planifier d'abord ?",
      "answer": "Oui pour le travail multi-fichiers. Examinez le plan par rapport aux critères d'acceptation avant d'approuver l'implémentation."
    },
    {
      "question": "Que se passe-t-il si l'agent ignore les non-objectifs ?",
      "answer": "Reformulez les non-objectifs dans le suivi avec « ne pas ajouter X ». Supprimez les fichiers indésirables plutôt que de débattre dans le chat."
    },
    {
      "question": "Ai-je besoin de tests dans chaque prompt ?",
      "answer": "Incluez des tests lorsque le comportement est facile à régresser : routage, contrats API, validation de formulaire. Sautez-les pour les clones marketing purement statiques."
    },
    {
      "question": "Puis-je réutiliser une exportation LinkToPrompt sur plusieurs projets ?",
      "answer": "Oui, mais revérifiez périodiquement la page en direct et actualisez les jetons lorsque le site de référence change."
    }
  ]
};

export default translation;
