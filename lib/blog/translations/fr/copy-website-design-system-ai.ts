import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Copier les couleurs, les polices et les tokens de design d'un site web avec l'IA (+ Capture d'écran)",
  "description": "Transformez n'importe quelle URL publique en un prompt d'IA structuré pour système de design—aperçu, tokens de couleur clairs/foncés, typographie, espacement, élévation, formes, mouvement—plus une capture d'écran pleine page optionnelle pour Tailwind ou les variables CSS.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Réponse courte : copiez les couleurs, les polices et les tokens de design d'un site web à partir d'une URL",
      "paragraphs": [
        "Pour **copier le système de design d'un site web avec l'IA**, collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [/#tool](/#tool)) en mode **Copier le design**. Vous obtenez un prompt prêt pour l'IA avec un **bloc de système de design structuré**—aperçu (personnalité de la marque, public, style de design), **tokens de couleur clairs et foncés**, rôles typographiques, mise en page/espacement, élévation, formes, mouvement, ton, et notes de composants—plus une **capture d'écran pleine page optionnelle** pour un ancrage visuel. Les captures d'écran seules masquent les rôles des tokens derrière l'éclairage et la compression ; le prompt textuel fige les candidats tokens éditables avant que Tailwind ou les variables CSS ne les implémentent.",
        "Si la capture d'écran n'est pas disponible, le **prompt textuel fonctionne toujours**. L'extraction lit le HTML public et les indices de style disponibles sans exécution complète du navigateur ; traitez la sortie comme un **fichier de tokens brouillon**, et non comme des directives de marque faisant autorité de la part du propriétaire du site.",
        "Besoin d'un balisage statique au lieu de seulement des tokens ? Voir [URL vers prompt HTML & CSS](/blog/url-to-html-css-prompt). Pour les reconstructions de structure, associez-le à [Cloner une application web : copier n'importe quelle UI avec l'IA](/blog/clone-web-app-ui-with-ai) ou aux [prompts de page d'atterrissage](/blog/rebuild-landing-page-prompt). Liste de contrôle des spécifications : [Ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Ce que le mode Design de LinkToPrompt produit réellement",
      "paragraphs": [
        "Le mode Design demande au modèle un prompt unique prêt à être collé, qui est principalement une **spécification technique de système de design** basée sur les signaux extraits du site (couleurs CSS, polices, titres, mise en page, contenu). Lorsque le HTML statique a un CSS limité, il dérive toujours des tokens cohérents et prêts pour la production à partir des indices disponibles—couleur du thème, ambiance de la marque, indices typographiques—sans inventer de fausses allégations de produits, de statistiques ou de témoignages.",
        "Le bloc structuré inclut généralement :"
      ],
      "bullets": [
        "Aperçu — personnalité de la marque, public cible, style de design",
        "Couleurs — brèves notes de palette plus des tableaux de tokens clairs et foncés (primaire, surfaces, sur-surface, contour, inverse, et rôles associés)",
        "Typographie — notes d'association de polices plus des rôles tels que display, headline, title, body, label, et tailles mono avec famille, taille, poids, hauteur de ligne et espacement des lettres",
        "Mise en page et espacement — notes de conteneur/grille plus une échelle d'espacement (gouttières, rembourrage de carte, section, marge de page)",
        "Élévation et profondeur — langage d'ombre/élévation pour les surfaces, les cartes et les superpositions",
        "Formes — étapes de rayon (de sm à full)",
        "Mouvement — tokens de micro-interaction (durée, délai, easing)",
        "Ton et stratégie de contenu — ton, capitalisation, modèles d'étiquettes d'action",
        "Composants — nav, hero, boutons, entrées, cartes, formulaires, pied de page, et similaires avec des notes de style concrètes"
      ]
    },
    {
      "heading": "Du bloc de système de design à un tableau de tokens",
      "paragraphs": [
        "Ouvrez le markdown du mode Design et mappez les valeurs dans des **noms sémantiques** que vous possédez : `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Préférez les noms de rôle aux simples valeurs hexadécimales brutes.",
        "Utilisez le yaml de typographie comme point de départ d'une **rampe typographique**. Si une taille est incertaine, notez « inférer uniquement de la hiérarchie h1/h2 ; ne pas inventer une échelle modulaire complète ».",
        "Demandez au modèle d'**implémenter d'abord les tokens, puis les composants**—cela évite les marges ponctuelles sur chaque section. Pour les reconstructions structurelles qui doivent correspondre à la mise en page, continuez avec [Cloner une UI d'application web avec l'IA](/blog/clone-web-app-ui-with-ai) ou les [prompts de reconstruction de page d'atterrissage](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "Prompter Tailwind, les variables CSS ou du HTML/CSS simple",
      "paragraphs": [
        "Demandez à l'agent de générer des extensions `tailwind.config` / `@theme` **ou** une table `:root` dans `globals.css` **provenant du bloc Design**. Exigez que les utilitaires et les règles de composants référencent des variables, et non des littéraux hexadécimaux dispersés.",
        "Vous construisez une page statique ? Orientez la même exportation Design vers [URL vers prompt HTML & CSS](/blog/url-to-html-css-prompt) et exigez des propriétés personnalisées CSS pour chaque rôle de couleur et de type.",
        "Incluez des **notes de contraste** : « le primaire sur blanc doit respecter WCAG AA pour le texte du corps ; sinon, assombrir le primaire dans les tokens. » Les modèles vérifient rarement le contraste d'eux-mêmes, sauf si on leur demande.",
        "Lorsque vous partez de n'importe quelle URL, [Transformer un site web en prompt IA](/blog/turn-website-into-ai-prompt) explique la sélection du mode. Transferts aux constructeurs : [site web vers Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Surfaces claires/foncées, états et composants",
      "paragraphs": [
        "La section des couleurs de LinkToPrompt inclut généralement des tableaux de rôles **clairs et foncés**. Si vous n'avez besoin que du mode clair pour la v1, indiquez-le explicitement ; sinon, demandez à l'agent de câbler `prefers-color-scheme` ou un thème sombre basé sur une classe à partir des tokens foncés.",
        "La perception de la marque réside dans les **états d'interaction**. Étendez le prompt avec les styles de survol, d'anneau de focus, d'opacité désactivée et d'erreur en utilisant des tokens sémantiques (`color-danger`, `ring-danger`) plutôt que des rouges codés en dur.",
        "Séparez les **modèles** de l'**habillage de marque** : demandez des noms de composants neutres (`MarketingHero`, `PricingTable`) et vos propres couleurs de marque, sauf si vous avez le droit de cloner la marque de référence. Documentez ce que vous n'avez intentionnellement pas copié."
      ]
    },
    {
      "heading": "Associez le prompt de design à la capture d'écran",
      "paragraphs": [
        "Téléchargez la capture d'écran pleine page optionnelle lorsqu'elle apparaît et joignez-la à côté du markdown de Design. Le texte verrouille les rôles des tokens ; l'image verrouille le poids visuel (aérien vs dense, verre vs plat). Si la capture échoue, continuez avec le prompt textuel seul.",
        "Appariement de reconstruction visuelle : [Capture d'écran vers prompt pour les reconstructions de sites web](/blog/screenshot-to-prompt-website-rebuild). Notes de capture gratuites : [Capture d'écran pleine page de site web](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Maintenance et dérive",
      "paragraphs": [
        "Les sites web changent souvent de CSS. Enregistrez l'URL et la date dans l'en-tête de votre fichier de tokens. Régénérez la sortie du mode Design lorsque la référence est actualisée et comparez les changements de hex et de police.",
        "Gardez les prompts modulaires : `tokens.md`, `components.md`, `pages.md`. Ajoutez des étapes de vérification de [Ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Transmettez les tokens à [Cursor](/blog/clone-website-with-cursor) ou [GitHub Copilot](/blog/clone-website-with-github-copilot) de la même manière que vous le feriez pour un brief de reconstruction.",
        "Ouvrez [LinkToPrompt](https://www.linktoprompt.com/) ou [/#tool](/#tool) pour générer un prompt de système de design dès maintenant."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quels détails de système de design LinkToPrompt génère-t-il ?",
      "answer": "Le mode Design produit une spécification structurée qui inclut généralement un aperçu (personnalité de la marque, public, style de design), des tokens de couleur clairs et foncés, des rôles typographiques, la mise en page et l'espacement, l'élévation, les formes, le mouvement, la stratégie de ton/contenu, et des notes de style de composants—basées sur les signaux HTML publics extraits."
    },
    {
      "question": "Comment copier les couleurs et les polices d'un site web avec l'IA ?",
      "answer": "Collez une URL publique dans LinkToPrompt en mode Copier le design, modifiez le bloc de système de design avec vos noms de tokens, joignez éventuellement la capture d'écran pleine page, puis demandez à Tailwind, aux variables CSS ou aux outils HTML/CSS simples d'implémenter les tokens avant les composants."
    },
    {
      "question": "Le mode Design voit-il le CSS calculé à partir des thèmes JavaScript ?",
      "answer": "Non. Il fonctionne à partir du HTML initial et des styles disponibles sans exécution complète du navigateur. Les thèmes complexes peuvent nécessiter l'ajout de notes manuelles de DevTools au prompt."
    },
    {
      "question": "LinkToPrompt fournit-il à la fois un prompt de design et une capture d'écran ?",
      "answer": "Oui. Le mode Design produit un prompt textuel prêt pour l'IA à partir du HTML public, et une capture d'écran pleine page optionnelle apparaît à côté lorsque la capture réussit. Si la capture échoue, le prompt textuel fonctionne toujours."
    },
    {
      "question": "Puis-je utiliser le prompt de design pour du HTML et CSS simple ?",
      "answer": "Oui. Mappez le bloc Design aux propriétés personnalisées CSS et au HTML sémantique. Consultez le guide du prompt URL vers HTML & CSS pour un en-tête de pile statique qui s'associe à la même exportation."
    },
    {
      "question": "Les couleurs extraites correspondront-elles exactement à la production ?",
      "answer": "Pas toujours. L'anti-crénelage, les superpositions d'images et les feuilles de style manquantes entraînent une dérive. Utilisez l'extraction comme point de départ et vérifiez sur vos arrière-plans cibles."
    },
    {
      "question": "Dois-je combiner les modes Design et Rebuild ?",
      "answer": "Pour une reproduction de page complète, oui. Le mode Design gère l'apparence et les tokens ; le mode Rebuild gère la structure des sections et les CTA."
    },
    {
      "question": "LinkToPrompt enregistre-t-il mes prompts de design ?",
      "answer": "Il est conçu pour ne pas stocker les URL ou les résultats générés côté serveur. Enregistrez les tokens dans votre dépôt ou votre outil de design."
    }
  ]
};

export default translation;
