import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Invite de clonage d’application web : Copiez n’importe quelle interface avec l’IA",
  "description": "Invite de clonage d’application web / clonage de site web : transformez une URL publique en un brief de reconstruction plus une capture d’écran optionnelle pour Cursor, v0, Lovable ou Bolt. Gratuit.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR : qu’est-ce qu’une invite de clonage d’application web / de site web ?",
      "paragraphs": [
        "**TL;DR —** Un **clone d’application web** avec IA (ou une **invite de clonage de site web**) commence par transformer une URL publique en un brief de reconstruction figé — plus une **capture d’écran pleine page** optionnelle — puis colle cela dans Cursor, GitHub Copilot, v0, Lovable ou Bolt. Utilisez [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool) en mode **Rebuild**. Une demande vague du type « faites que ça ressemble à cette application » échoue car les modèles inventent des cartes génériques ; un **URL vers invite** fige plutôt la structure, la hiérarchie et les étiquettes. Si la capture échoue, **l’invite textuelle fonctionne toujours**.",
        "Modifiez la pile technologique, les non-objectifs et les étiquettes avant de coller. Téléchargez la capture d’écran optionnelle et joignez les deux lorsque l’outil accepte les images. Présentation de la marque : [Qu’est-ce que LinkToPrompt ?](/blog/what-is-linktoprompt).",
        "Vous préférez du HTML & CSS statique ? Consultez [Invite URL vers HTML & CSS](/blog/url-to-html-css-prompt). Besoin uniquement des tokens ? Voir [Copier les couleurs et tokens de design d’un site web avec l’IA](/blog/copy-website-design-system-ai). Exclusions par section : [Copier une section UI de n’importe quel site avec l’IA](/blog/copy-ui-section-from-website-ai). Carte de conversion de landing page : [Invite landing page à partir d’une URL](/blog/landing-page-prompt-from-url)."
      ],
      "bullets": [
        "Collez une URL publique → invite de reconstruction + capture d’écran pleine page optionnelle",
        "Modifiez les étiquettes, non-objectifs et pile avant de coller dans un outil IA",
        "Respectez d’abord la hiérarchie ; peaufinez ensuite les couleurs et ombres",
        "Remplacez le branding tiers avant tout déploiement public"
      ]
    },
    {
      "heading": "Comment préparer la référence avant de lancer l’invite ?",
      "paragraphs": [
        "Choisissez d’abord un **écran unique** : tableau de bord d’accueil, panneau de paramètres ou étape d’intégration — pas un produit entier. LinkToPrompt lit le HTML public et n’exécute pas complètement les shells lourds en JS, donc choisissez une URL où le contenu critique et la structure apparaissent dans le document initial.",
        "Après génération, éditez l’invite : supprimez les éléments de navigation en double, corrigez la nomenclature produit et marquez les régions optionnelles. Ajoutez des notes sur la fenêtre d’affichage et la pile (« React + Tailwind », « HTML/CSS simple » ou votre framework). Listez explicitement les **non-objectifs** : pas d’authentification, pas d’API live, utilisez des données factices.",
        "Pour une fidélité visuelle sans profondeur complète de reconstruction, collez un court bloc de tokens issu de [Copier le système de design d’un site web avec l’IA](/blog/copy-website-design-system-ai)."
      ],
      "bullets": [
        "Un écran par itération d’invite",
        "Fixtures de données factices nommées dans l’invite",
        "Non-objectifs explicites (authentification, facturation, admin)",
        "Markdown édité, pas de sortie brute de l’outil"
      ]
    },
    {
      "heading": "Comment l’invite de clonage de site web change-t-elle selon l’outil IA ?",
      "paragraphs": [
        "**Cursor :** Définissez les limites de fichiers (`components/sidebar.tsx`, `app/(dashboard)/page.tsx`, `lib/mock-data.ts`). Collez le bloc de reconstruction LinkToPrompt comme `reference spec`. Respectez la hiérarchie avant la finition. Checklist complète : [Cloner un site web avec Cursor](/blog/clone-website-with-cursor).",
        "**v0 :** Réduisez au héros, grille de fonctionnalités et un widget ; placez les tokens de design en haut ; joignez la capture d’écran. Chemin dédié : [Cloner un site web avec v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt :** Fournissez le langage produit — histoires utilisateurs, champs et régions « Screen: Settings » extraites du HTML. Ciblez les bases de données de façon étroite. Comparatif côte à côte : [Site web vers Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini :** Même modèle markdown figé + capture d’écran ; consultez les guides spécifiques aux outils dans les flux de travail associés."
      ]
    },
    {
      "heading": "Comment cartographier les régions HTML aux composants ?",
      "paragraphs": [
        "Lisez la sortie de reconstruction comme une **liste de régions** : en-tête, points de repère principaux, aside, cartes répétées, groupes de formulaires. Nommez les composants selon leur fonction (`PricingCard`), pas selon la profondeur DOM. Associez chaque bouton à une intention : soumettre, naviguer, ouvrir une modale.",
        "Indiquez les dépendances de données par région : « Les éléments de la grille de fonctionnalités sont `{ title, description, iconName }[]` issus des données factices. » Spécifiez quelles chaînes doivent correspondre exactement à la référence pour la QA."
      ],
      "bullets": [
        "Un composant par bande visuelle sur la référence",
        "Interface des props dans la première invite pour les sections pilotées par les données",
        "Notes de comportement pour les éléments invisibles dans le HTML statique",
        "Liste de fidélité des chaînes pour les étiquettes critiques en QA"
      ]
    },
    {
      "heading": "Que vérifier avant de considérer le clone comme terminé ?",
      "paragraphs": [
        "Comparez l’**architecture de l’information** : même nombre de nav primaire, ordre des sections et niveaux de titres. Méfiez-vous de la **logique métier** inventée — paliers tarifaires, métriques fictives, badges de conformité — et supprimez-les sauf si vous avez ajouté des mentions fictives volontairement.",
        "Affinez les conditions d’arrêt avec [Ingénierie d’invite pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Captures gratuites : [Miniature gratuite et capture d’écran homepage](/blog/full-page-website-screenshot-free). Passage App Router : [Invite conversion HTML vers Next.js](/blog/url-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Quels flux de travail associés s’accordent avec un clone d’application web ?",
      "paragraphs": [
        "Chemin statique : [Invite URL vers HTML & CSS](/blog/url-to-html-css-prompt). Tokens : [Copier le système de design d’un site web](/blog/copy-website-design-system-ai). Modèle : [Modèle d’invite de clonage d’application web](/blog/web-app-clone-prompt-template). Ingénierie inverse d’abord : [Ingénierie inverse d’un site web avec l’IA](/blog/reverse-engineer-website-with-ai).",
        "Chemins outils : [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini), [Lovable vers Next.js](/blog/lovable-to-nextjs-prompt). Plus sur le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Que signifie ici « clone d’application web » ou « invite de clonage de site web » ?",
      "answer": "Cela signifie transformer une URL publique en une invite de reconstruction plus une capture d’écran pleine page optionnelle, puis coller ce brief figé dans Cursor, Copilot, v0, Lovable ou Bolt — et non pas demander au modèle de naviguer seul sur le site en direct."
    },
    {
      "question": "Comment copier n’importe quelle interface avec l’IA et une capture d’écran pleine page ?",
      "answer": "Collez l’URL publique dans LinkToPrompt en mode Rebuild, téléchargez la capture d’écran pleine page optionnelle lorsqu’elle apparaît, éditez la pile et les non-objectifs dans le markdown, puis collez les deux dans votre outil de codage IA. Si la capture échoue, continuez avec l’invite textuelle."
    },
    {
      "question": "Puis-je copier n’importe quelle interface d’une application web publique avec l’IA ?",
      "answer": "Vous pouvez générer une invite de reconstruction structurée à partir d’une URL publique et l’utiliser comme aide à la spécification. LinkToPrompt lit uniquement le HTML public ; le branding distinctif, les logos et les actifs protégés nécessitent toujours vos propres remplacements sauf si vous en avez les droits."
    },
    {
      "question": "Est-il légal de cloner l’interface d’un autre site ?",
      "answer": "Le HTML public vous aide à décrire la mise en page pour l’apprentissage et le prototypage. Le droit d’auteur, la marque déposée et le trade dress s’appliquent toujours aux designs distinctifs. Utilisez les clones en privé pour la pratique ou avec un branding original sauf si vous avez la permission."
    },
    {
      "question": "Pourquoi mon application lourde en JS s’extrait-elle mal ?",
      "answer": "LinkToPrompt n’exécute pas l’environnement JavaScript complet du navigateur. Utilisez une URL marketing statique, une page de documentation ou ajoutez manuellement du contenu pour les régions manquantes."
    },
    {
      "question": "Dois-je utiliser Rebuild ou Design pour un clone d’application web ?",
      "answer": "Rebuild pour la structure des composants et les régions d’écran ; Design pour les tokens et la hiérarchie visuelle. Beaucoup d’équipes utilisent les deux et fusionnent les sections en une invite principale."
    },
    {
      "question": "Puis-je cloner en HTML et CSS simples au lieu de React ?",
      "answer": "Oui. Utilisez la même exportation LinkToPrompt avec un en-tête de pile HTML & CSS statique. Consultez le guide URL vers HTML & CSS pour des modèles à copier-coller."
    },
    {
      "question": "LinkToPrompt fournit-il à la fois une invite et une capture d’écran ?",
      "answer": "Oui. Chaque exécution produit une invite textuelle prête pour l’IA à partir du HTML public. Une capture d’écran pleine page est optionnelle et affichée à côté de l’invite lorsque la capture réussit. Si la capture échoue, l’invite textuelle fonctionne toujours."
    }
  ]
};

export default translation;
