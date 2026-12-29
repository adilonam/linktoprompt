import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt URL vers HTML et CSS : transformer tout site en code statique propre (+ capture)",
  "description": "Convertissez toute URL publique de site web en prompt IA HTML et CSS propre plus une capture pleine page optionnelle—balisage sémantique, propriétés personnalisées CSS et mise en page responsive pour ChatGPT, Claude, Cursor ou tout agent de code.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Réponse courte : URL → prompt HTML et CSS propre (+ capture)",
      "paragraphs": [
        "Pour transformer une **URL publique de site web en HTML et CSS propres** avec l’IA, collez l’URL dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [l’outil de la page d’accueil](/#tool)). Vous obtenez un **prompt texte** prêt pour l’IA qui fige structure, libellés et indices de mise en page du HTML public, plus une **capture pleine page optionnelle**. Collez les deux dans ChatGPT, Claude, Cursor ou tout agent de code et demandez **HTML sémantique + CSS simple**—pas une pile de framework—sauf si vous le voulez délibérément.",
        "Utilisez **Reconstruire cette web app** lorsque vous avez besoin de l’ordre des sections, des landmarks et des CTA. Utilisez **Copier le design** lorsque vous avez surtout besoin des couleurs, rôles typographiques et espacements à exprimer en propriétés personnalisées CSS. Si la capture est indisponible, le **prompt texte fonctionne toujours**.",
        "Vous préférez React + Tailwind ? Voir [URL de site vers React et Tailwind](/blog/url-to-tailwind-react-prompt). Migrer un aperçu de builder vers l’App Router ? Voir [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt). Bases d’extraction : [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt). Jetons de design : [Copier couleurs et polices d’un site avec l’IA](/blog/copy-website-design-system-ai). Couplage visuel : [Capture vers prompt pour reconstructions web](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Pourquoi « convertir ce site en HTML/CSS » échoue sans brief figé",
      "paragraphs": [
        "La plupart des modèles de chat ne peuvent pas explorer une page en direct de façon fiable en cours de conversation. Une URL nue ou « clone cette page en HTML et CSS » produit des grilles de cartes génériques, des statistiques inventées et un balisage qui ignore la hiérarchie de référence. Une exportation LinkToPrompt fige **ce que le HTML public montre réellement**—libellés de navigation, ordre des titres, verbes des boutons—pour que votre ligne de stack (« un fichier HTML + un fichier CSS, sans framework ») ait quelque chose de concret à mapper.",
        "La capture pleine page optionnelle ancre le poids visuel : dense vs aéré, largeur fixe vs fluide, recadrage du hero. Associez texte (libellés et hiérarchie) et image (espacement et rendu). Fonctionnement de LinkToPrompt de bout en bout : [Comment ça marche](/how-it-works).",
        "Limites honnêtes : LinkToPrompt lit **uniquement le HTML public** et n’exécute pas pleinement les apps lourdes en JavaScript ; il ne stocke pas URLs, prompts ni captures côté serveur ; OpenAI traite le contenu extrait pour le prompt texte ; les captures ne sont pas envoyées à OpenAI par LinkToPrompt."
      ],
      "bullets": [
        "Une URL publique / un écran par premier passage HTML et CSS",
        "Markdown LinkToPrompt édité comme preuve ; votre stack par-dessus",
        "Capture pleine page optionnelle pour espacement et poids visuel",
        "Remplacez logos, marques et branding distinctif de tiers avant publication"
      ]
    },
    {
      "heading": "Étape par étape : URL publique → prompt HTML et CSS + capture",
      "paragraphs": [
        "**1. Choisissez un écran public.** Privilégiez une URL marketing, docs ou landing où titres et CTA apparaissent dans le HTML initial. Les shells fortement rendus côté client peuvent extraire peu.",
        "**2. Générez dans LinkToPrompt.** Ouvrez [/#tool](/#tool). Mode : **Reconstruire cette web app** pour régions et CTA, et/ou **Copier le design** pour les rôles couleur/typo à exprimer en variables CSS. Cible : **ChatGPT**, **Claude**, **Cursor** ou **generic**. Gardez la capture optionnelle activée.",
        "**3. Éditez en brief HTML et CSS statique.** Préfixez des lignes de stack : « Un seul `index.html` + `styles.css`. Landmarks sémantiques (`header`, `main`, `nav`, `section`, `footer`). Propriétés personnalisées CSS pour couleurs et typo. CSS Grid / Flexbox responsive. Pas de React, pas de Tailwind sauf demande. » Listez les **non-objectifs** (pas d’auth, texte factice seulement). Téléchargez la capture quand elle apparaît.",
        "**4. Collez dans votre outil IA.** Joignez la capture si l’outil accepte les images. Demandez d’abord un court plan des landmarks, puis balisage et CSS. Itérez avec des listes de contrôle (« la chaîne H1 correspond au prompt », « verbe du CTA principal inchangé », « `--color-primary` utilisé au lieu de hex brut dans les composants ») plutôt que « rends plus joli »."
      ]
    },
    {
      "heading": "Modèles de prompt copier-coller pour HTML et CSS",
      "paragraphs": [
        "Après avoir généré et nettoyé l’export LinkToPrompt, préfixez l’un de ces en-têtes de stack pour que le modèle reste en HTML/CSS simple :"
      ],
      "bullets": [
        "Page statique unique : « Reconstruis cet écran en HTML5 sémantique + un fichier CSS externe. Utilise des propriétés personnalisées CSS pour couleurs, typo, rayons et espacement. Mise en page avec Flexbox et CSS Grid. Media queries mobile-first. Pas de frameworks, pas de styles inline sauf si inévitable. »",
        "Jetons de design d’abord : « À partir du bloc mode Design ci-dessous, produis une table de propriétés personnalisées `:root` (couleurs clair/sombre si présentes, rampe typo, échelle d’espacement, rayons). Puis implémente les sections Rebuild en n’utilisant que ces variables. »",
        "Extrait de section : « Implémente uniquement le hero (ou nav / pricing / footer) en fragment HTML autonome + CSS scoped. Fais correspondre les chaînes de libellés du prompt. Laisse les autres régions en commentaires HTML. »",
        "Passe QA : « Compare au prompt de référence : même ordre de landmarks, même verbe de CTA principal, pas de témoignages ou métriques inventés. Liste les écarts avant de changer le CSS. »"
      ]
    },
    {
      "heading": "HTML sémantique + propriétés personnalisées CSS + grille responsive",
      "paragraphs": [
        "Demandez d’abord les **landmarks** : `header` / `nav`, `main` avec des `section`s ordonnées, et `footer`. Les titres doivent suivre un vrai plan (`h1` une fois, puis `h2`/`h3`) aligné sur l’ordre des sections LinkToPrompt—pas un tas de `div` aux noms de classes qui semblent sémantiques.",
        "Mappez la sortie mode Design vers des **propriétés personnalisées CSS** : `--color-primary`, `--color-on-primary`, `--color-surface`, `--font-display`, `--font-body`, `--space-section`, `--radius-md`. Le bloc design system de LinkToPrompt inclut souvent vue d’ensemble (personnalité de marque, audience, style), jetons couleur clair/sombre, rôles typo, layout/espacement, élévation, formes, motion, voix et notes de composants—source de vérité pour `:root`, puis référencez les variables dans les règles des composants.",
        "Pour la mise en page, préférez **une recette grid ou flex par bande** (hero scindé, grille de features, ligne pricing) plutôt que le positionnement absolu. Exigez un plan de breakpoints mobile-first (ex. une colonne → multi-colonnes à `48rem`) et précisez que les images décoratives sont des placeholders avec `alt` significatif ou `alt=\"\"` si décoratif.",
        "Profondeur des jetons et fidélité : [Copier couleurs et polices d’un site avec l’IA](/blog/copy-website-design-system-ai). Contrôles visuels d’espacement : [Capture vers prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Quand utiliser HTML/CSS simple vs Tailwind/React",
      "paragraphs": [
        "**Choisissez HTML et CSS simples** pour un livrable statique portable, un exemple pédagogique, une esquisse de layout proche email, un prototype de handoff sans bundler, ou une base propre avant d’introduire un framework. Le brief LinkToPrompt reste le même ; seul l’en-tête de stack change.",
        "**Choisissez React + Tailwind** pour des composants réutilisables, le routage App Router, des jetons de design system dans la config de thème, ou un handoff vers des workflows Cursor/v0/Lovable/Bolt qui attendent du JSX. Utilisez le guide associé [Prompt URL vers React et Tailwind](/blog/url-to-tailwind-react-prompt) et gardez les mêmes exports capture + Rebuild/Design.",
        "Beaucoup d’équipes génèrent **une fois** dans LinkToPrompt puis bifurquent : HTML/CSS pour un spike statique, React/Tailwind pour le dépôt produit. N’ouvrez pas deux fils de chat contradictoires sur l’URL live—réutilisez le markdown figé."
      ]
    },
    {
      "heading": "Associer le prompt texte et la capture",
      "paragraphs": [
        "**ChatGPT / Claude :** Collez le markdown nettoyé ; joignez la capture pleine page si le chat accepte les images. Demandez plan des landmarks → HTML → CSS, et interdisez stats ou témoignages inventés.",
        "**Cursor :** Enregistrez `references/page-spec.md` et `references/page.png`, mentionnez les deux avec @, exigez HTML sémantique + variables CSS et critères d’acceptation sur les libellés du prompt.",
        "**Tout agent :** Commencez par « HTML et CSS statiques uniquement » en première ligne. Si vous passez ensuite à Tailwind/React, ouvrez un nouveau fil à partir du même fichier LinkToPrompt plutôt que de modifier les fichiers statiques sur place.",
        "Flux produit de bout en bout : [Comment ça marche](/how-it-works). Ouvrez [LinkToPrompt](https://www.linktoprompt.com/) ou [/#tool](/#tool) pour générer un prompt HTML et CSS maintenant."
      ]
    },
    {
      "heading": "Mises en garde avant publication",
      "paragraphs": [
        "L’extraction est **HTML public uniquement**—SPA et apps authentifiées peuvent donner des briefs maigres ; ajoutez les régions manquantes à la main. **Remplacez toujours texte et branding tiers** avant tout déploiement public. La **capture est optionnelle** ; ne bloquez jamais sur un échec de capture.",
        "N’inventez pas témoignages, métriques ou récompenses. Préférez régénérer depuis LinkToPrompt quand la référence live change plutôt que d’empiler des tours de chat contradictoires. Voir aussi : [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt), [Copier le design system d’un site](/blog/copy-website-design-system-ai), [Piste React et Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Comment convertir une URL de site en HTML et CSS propres avec l’IA ?",
      "answer": "Collez une URL publique dans LinkToPrompt, générez un prompt Rebuild et/ou Design plus capture pleine page optionnelle, préfixez un stack HTML + CSS statique (landmarks sémantiques, propriétés personnalisées CSS, Grid/Flexbox responsive), puis collez dans ChatGPT, Claude, Cursor ou un autre agent de code et itérez avec des listes de contrôle sur les libellés."
    },
    {
      "question": "Qu’est-ce qu’un prompt URL vers HTML et CSS ?",
      "answer": "C’est un brief figé et éditable dérivé du HTML d’une page publique—structure, libellés et indices de design—plus capture pleine page optionnelle, rédigé pour qu’une IA puisse reconstruire l’écran en HTML sémantique et CSS simple au lieu de deviner à partir d’un lien nu."
    },
    {
      "question": "Dois-je utiliser Reconstruire ou Copier le design pour HTML/CSS ?",
      "answer": "Reconstruire pour l’ordre des sections, landmarks et CTA. Copier le design pour couleurs, rôles typo, espacement et jetons associés à mapper en propriétés personnalisées CSS. Beaucoup d’équipes fusionnent les deux dans un seul fichier de référence."
    },
    {
      "question": "Quand utiliser HTML/CSS simple plutôt que React et Tailwind ?",
      "answer": "HTML/CSS simple pour prototypes statiques, exemples pédagogiques ou handoffs sans framework. React + Tailwind pour composants, routage ou workflows de builders qui attendent du JSX. La même exportation LinkToPrompt peut alimenter l’un ou l’autre avec un en-tête de stack différent."
    },
    {
      "question": "Ai-je besoin de la capture pleine page pour générer HTML et CSS ?",
      "answer": "Non. Le prompt texte est généré à partir du HTML public seul. La capture optionnelle aide pour espacement et poids visuel. Si la capture échoue, continuez avec le prompt texte."
    },
    {
      "question": "Cela fonctionnera-t-il sur une SPA très chargée en JavaScript ?",
      "answer": "LinkToPrompt lit le HTML public et n’exécute pas pleinement le JavaScript de la page ; les SPA peuvent extraire peu. Privilégiez une URL publique plus statique ou ajoutez les régions manquantes avant de promper."
    },
    {
      "question": "Puis-je publier la page reconstruite avec le branding du site de référence ?",
      "answer": "Non. Utilisez le workflow pour structure et hiérarchie dans votre propre projet ou pour apprendre. Remplacez logos, marques et actifs de marque distinctifs sauf permission."
    },
    {
      "question": "LinkToPrompt stocke-t-il mon URL ou le prompt HTML/CSS généré ?",
      "answer": "Non. LinkToPrompt est conçu pour ne pas stocker URLs, prompts ni captures côté serveur. Enregistrez le markdown et les captures dans votre propre projet."
    }
  ]
};

export default translation;