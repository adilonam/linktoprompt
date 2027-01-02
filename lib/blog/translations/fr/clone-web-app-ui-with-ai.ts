import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Copiez n'importe quelle interface utilisateur avec l'IA à partir d'une URL de site Web",
  "description": "Copiez n'importe quelle interface utilisateur à partir d'une URL publique dans une invite de clonage d'application Web pour Cursor, v0, Lovable ou Bolt, ainsi qu'une capture d'écran pleine page facultative. Gratuit, pas de connexion.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR : qu'est-ce qu'un prompt de clonage d'application web / de site web ?",
      "paragraphs": [
        "TL;DR — Un **clone d'application web** avec l'IA (ou un **prompt de clonage de site web**) commence par transformer une URL publique en un brief de reconstruction figé — plus une **capture d'écran pleine page** optionnelle — puis en le collant dans Cursor, GitHub Copilot, v0, Lovable ou Bolt. Utilisez [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool) en mode **Rebuild**. Un vague « faites-le ressembler à cette application » échoue car les modèles inventent des cartes génériques ; une **URL vers un prompt** fige plutôt la structure, la hiérarchie et les étiquettes. Si la capture échoue, le **prompt textuel fonctionne toujours**.",
        "Modifiez la pile technologique, les non-objectifs et les étiquettes avant de coller. Téléchargez la capture d'écran optionnelle et joignez les deux lorsque le constructeur accepte les images. Aperçu de la marque : [Qu'est-ce que LinkToPrompt ?](/blog/what-is-linktoprompt).",
        "Vous préférez le HTML et le CSS statiques ? Voir [Prompt URL vers HTML & CSS](/blog/url-to-html-css-prompt). Besoin uniquement de tokens ? Voir [Copier les couleurs et les tokens de design d'un site web avec l'IA](/blog/copy-website-design-system-ai). Extractions par section : [Copier une section d'interface utilisateur de n'importe quel site web avec l'IA](/blog/copy-ui-section-from-website-ai). Carte de conversion de page d'atterrissage : [Prompt de page d'atterrissage à partir d'une URL](/blog/landing-page-prompt-from-url)."
      ],
      "bullets": [
        "Coller une URL publique → Prompt de reconstruction + capture d'écran pleine page optionnelle",
        "Modifier les étiquettes, les non-objectifs et la pile technologique avant de coller dans un outil d'IA",
        "Faire correspondre la hiérarchie d'abord ; peaufiner les couleurs et les ombres ensuite",
        "Remplacer la marque tierce avant tout déploiement public"
      ]
    },
    {
      "heading": "Comment préparer la référence avant de générer le prompt ?",
      "paragraphs": [
        "Choisissez d'abord un **seul écran** : page d'accueil du tableau de bord, panneau de paramètres ou étape d'intégration — pas un produit entier. LinkToPrompt lit le HTML public et n'exécute pas entièrement les shells lourds en JS, alors choisissez une URL où le contenu et la structure critiques apparaissent dans le document initial.",
        "Après la génération, modifiez le prompt : supprimez les éléments de navigation en double, corrigez la dénomination du produit et marquez les régions optionnelles. Ajoutez des notes sur la fenêtre d'affichage et la pile technologique (« React + Tailwind », « HTML/CSS simple » ou votre framework). Listez explicitement les **non-objectifs** : pas d'authentification, pas d'API en direct, utilisez des données fictives.",
        "Pour une fidélité visuelle sans une reconstruction complète, collez un court bloc de tokens de [Copier le système de design d'un site web avec l'IA](/blog/copy-website-design-system-ai)."
      ],
      "bullets": [
        "Un écran par itération de prompt",
        "Fixtures de données fictives nommées dans le prompt",
        "Non-objectifs explicites (authentification, facturation, administration)",
        "Markdown édité, pas la sortie brute de l'outil"
      ]
    },
    {
      "heading": "Comment le prompt de clonage de site web change-t-il selon l'outil d'IA ?",
      "paragraphs": [
        "**Cursor :** Définissez les limites des fichiers (`components/sidebar.tsx`, `app/(dashboard)/page.tsx`, `lib/mock-data.ts`). Collez le bloc de reconstruction LinkToPrompt comme `reference spec`. Faites correspondre la hiérarchie avant de peaufiner. Liste de contrôle complète : [Cloner un site web avec Cursor](/blog/clone-website-with-cursor).",
        "**v0 :** Réduisez au héros, à la grille de fonctionnalités et à un widget ; placez les tokens de design en haut ; joignez la capture d'écran. Chemin dédié : [Cloner un site web avec v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt :** Alimentez le langage produit — user stories, champs et régions « Screen: Settings » du HTML. Limitez étroitement les bases de données. Comparaison côte à côte : [Site web vers Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini :** Même modèle de markdown figé + capture d'écran ; voir les guides spécifiques aux outils sous Workflows associés."
      ]
    },
    {
      "heading": "Comment mapper les régions HTML aux composants ?",
      "paragraphs": [
        "Lisez la sortie de reconstruction comme une **liste de régions** : en-tête, points de repère principaux, barre latérale, cartes répétées, groupes de formulaires. Nommez les composants d'après leur fonction (`PricingCard`), et non leur profondeur DOM. Mappez chaque bouton à une intention : soumettre, naviguer, ouvrir une modale.",
        "Indiquez les dépendances de données par région : « Les éléments de la grille de fonctionnalités sont `{ title, description, iconName }[]` provenant de données fictives. » Spécifiez quelles chaînes doivent correspondre exactement à la référence pour l'assurance qualité."
      ],
      "bullets": [
        "Un composant par bande visuelle sur la référence",
        "Interface de props dans le premier prompt pour les sections basées sur les données",
        "Notes de comportement pour les éléments non visibles en HTML statique",
        "Liste de fidélité des chaînes pour les étiquettes critiques pour l'assurance qualité"
      ]
    },
    {
      "heading": "Que vérifier avant de considérer le clone comme terminé ?",
      "paragraphs": [
        "Comparez l'**architecture de l'information** : même nombre d'éléments de navigation principale, ordre des sections et niveaux de titres. Surveillez la **logique métier** inventée — niveaux de prix, fausses métriques, badges de conformité — et supprimez-les à moins que vous n'ayez ajouté des avertissements fictifs intentionnellement.",
        "Affinez les conditions d'arrêt avec [L'ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Captures gratuites : [Miniature de site web et capture d'écran de page d'accueil gratuites](/blog/full-page-website-screenshot-free). Transfert App Router : [Prompt de conversion HTML vers Next.js](/blog/url-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Quels workflows associés s'associent à un clone d'application web ?",
      "paragraphs": [
        "Chemin statique : [Prompt URL vers HTML & CSS](/blog/url-to-html-css-prompt). Tokens : [Copier le système de design d'un site web](/blog/copy-website-design-system-ai). Modèle : [Modèle de prompt de clonage d'application web](/blog/web-app-clone-prompt-template). Rétro-ingénierie d'abord : [Rétro-ingénierie d'un site web avec l'IA](/blog/reverse-engineer-website-with-ai).",
        "Chemins d'outils : [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini), [Lovable vers Next.js](/blog/lovable-to-nextjs-prompt). Plus sur le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Que signifie « clone d'application web » ou « prompt de clonage de site web » ici ?",
      "answer": "Cela signifie transformer une URL publique en un prompt de reconstruction plus une capture d'écran pleine page optionnelle, puis coller ce brief figé dans Cursor, Copilot, v0, Lovable ou Bolt — et non demander au modèle de naviguer sur le site en direct sans aide."
    },
    {
      "question": "Comment copier n'importe quelle interface utilisateur avec l'IA et une capture d'écran pleine page ?",
      "answer": "Collez l'URL publique dans LinkToPrompt en mode Rebuild, téléchargez la capture d'écran pleine page optionnelle lorsqu'elle apparaît, modifiez la pile technologique et les non-objectifs dans le markdown, puis collez les deux dans votre outil de codage IA. Si la capture échoue, continuez avec le prompt textuel."
    },
    {
      "question": "Puis-je copier n'importe quelle interface utilisateur d'une application web publique avec l'IA ?",
      "answer": "Vous pouvez générer un prompt de reconstruction structuré à partir d'une URL publique et l'utiliser comme aide à la spécification. LinkToPrompt ne lit que le HTML public ; les marques distinctives, les logos et les actifs protégés nécessitent toujours vos propres remplacements, sauf si vous avez les droits."
    },
    {
      "question": "Est-il légal de cloner l'interface utilisateur d'un autre site ?",
      "answer": "Le HTML public vous aide à décrire la mise en page pour l'apprentissage et le prototypage. Le droit d'auteur, la marque déposée et l'habillage commercial s'appliquent toujours aux designs distinctifs. Utilisez les clones en privé pour la pratique ou avec une marque originale, sauf si vous avez la permission."
    },
    {
      "question": "Pourquoi mon application lourde en JS s'extrait-elle mal ?",
      "answer": "LinkToPrompt n'exécute pas l'environnement JavaScript complet du navigateur. Utilisez une URL marketing statique, une page de documentation, ou ajoutez du contenu manuellement pour les régions manquantes."
    },
    {
      "question": "Dois-je utiliser le mode Rebuild ou Design pour un clone d'application web ?",
      "answer": "Rebuild pour la structure des composants et les régions d'écran ; Design pour les tokens et la hiérarchie visuelle. De nombreuses équipes exécutent les deux et fusionnent les sections en un seul prompt maître."
    },
    {
      "question": "Puis-je cloner vers du HTML et CSS simple au lieu de React ?",
      "answer": "Oui. Utilisez la même exportation LinkToPrompt avec un en-tête de pile HTML & CSS statique. Consultez le guide du prompt URL vers HTML & CSS pour des modèles de copier-coller."
    },
    {
      "question": "LinkToPrompt fournit-il à la fois un prompt et une capture d'écran ?",
      "answer": "Oui. Chaque exécution produit un prompt textuel prêt pour l'IA à partir du HTML public. Une capture d'écran pleine page est optionnelle et affichée à côté du prompt lorsque la capture réussit. Si la capture d'écran échoue, le prompt textuel fonctionne toujours."
    }
  ]
};

export default translation;
