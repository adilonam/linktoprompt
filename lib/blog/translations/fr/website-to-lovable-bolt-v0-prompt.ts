import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Invite Lovable, Bolt et v0 depuis n'importe quel site Web",
  "description": "Transformez n'importe quel site Web public en une invite de reconstruction Lovable, Bolt.new ou v0 avec une capture d'écran facultative d'une page entière, puis collez-la dans le générateur. Gratuit, pas de connexion.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR : URL de site web → prompt Lovable / Bolt.new / v0 + capture d’écran",
      "paragraphs": [
        "**TL;DR —** Un **site web vers Lovable**, **Bolt.new** ou **v0** prompt commence de la même manière : collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [l’outil sur la page d’accueil](/#tool)), choisissez **Rebuild** (ou **Design**), définissez l’outil cible, et copiez le markdown prêt pour l’IA plus une **capture d’écran pleine page optionnelle**. Utilisez-le pour des pages d’atterrissage, des shells d’app, des tableaux de bord ou des pages de boutique. Une demande en une ligne « cloner cette page d’atterrissage SaaS » laisse les constructeurs deviner ; un brief figé **site web vers prompt** verrouille ce que le HTML public affiche réellement. Si l’image est indisponible, le **prompt texte fonctionne toujours**.",
        "Gardez la capture d’écran pleine page optionnelle activée et téléchargez-la pour la joindre à côté du texte lorsque le constructeur accepte les images — ou capturez avec les outils du navigateur comme dans [capture d’écran gratuite de mon site web](/blog/full-page-website-screenshot-free).",
        "Vous préférez une remise de design/maquette dans Figma plutôt qu’un constructeur de code ? Voir [URL de site web vers prompt Figma](/blog/website-to-figma-prompt). Guide UI multi-outils plus large : [Cloner une UI d’application web avec l’IA](/blog/clone-web-app-ui-with-ai). Remise d’URL centrée sur la landing : [Prompt de page d’atterrissage depuis une URL](/blog/landing-page-prompt-from-url).",
        "Convertir un aperçu Lovable, Bolt ou v0 existant en un repo Next.js App Router ? Utilisez le guide dédié [Lovable.dev vers Next.js conversion prompt](/blog/lovable-to-nextjs-prompt) — pas cet article sur le collage dans un constructeur.",
        "Approfondissements spécifiques aux outils : [Cloner un site web avec Bolt.new](/blog/clone-website-with-bolt) ; [Cloner un site web avec Lovable](/blog/clone-website-with-lovable) ; [Cloner un site web avec v0](/blog/clone-website-with-v0). Spécifications produit d’abord : [Site web vers PRD](/blog/website-to-prd-prompt). Pages boutique : [Reconstruire une boutique en ligne avec Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Une bande : [Copier une section UI](/blog/copy-ui-section-from-website-ai). Parcours Cursor : [Cloner un site web avec Cursor](/blog/clone-website-with-cursor). Plus sur le [Blog](/blog)."
      ]
    },
    {
      "heading": "Étape 1 : Générer le prompt (et la capture d’écran optionnelle)",
      "paragraphs": [
        "Ouvrez [/#tool](/#tool). Collez une **URL publique http(s)** où le texte important et la mise en page apparaissent dans le HTML initial — les pages marketing et la documentation fonctionnent généralement mieux que les shells fortement rendus côté client.",
        "Choisissez le mode **Rebuild this web app** quand vous voulez la structure, les régions et les CTA. Choisissez **Copy the design** quand vous avez surtout besoin des couleurs, typographie et espacements. Définissez l’outil cible sur **Lovable**, **Bolt** ou **v0** pour que le texte d’encadrement corresponde à ce constructeur. Laissez la capture d’écran optionnelle activée si vous prévoyez d’attacher une référence visuelle.",
        "Générez, puis parcourez le markdown : corrigez les noms de produit, supprimez les bruits de pied de page/légaux, et ajoutez une ligne stack si nécessaire (« React + Tailwind », « garder la mise en page desktop-first »). Téléchargez la capture d’écran lorsqu’elle apparaît. Si l’image échoue, le **prompt texte fonctionne toujours** — la génération ne dépend pas de la capture d’écran."
      ],
      "bullets": [
        "Une URL publique de référence par premier passage",
        "Outil cible réglé sur Lovable, Bolt ou v0 avant génération",
        "Éditez le markdown avant de le coller dans un constructeur",
        "Capture d’écran optionnelle ; le prompt texte est la livraison principale"
      ]
    },
    {
      "heading": "Étape 2 : Que coller dans Lovable",
      "paragraphs": [
        "Dans le chat de Lovable, collez l’**export LinkToPrompt édité** comme premier message. Commencez par un objectif en une ligne : « Reconstruire cet écran unique en démo avec des données factices ; pas d’authentification. » Puis collez le bloc markdown complet.",
        "Si Lovable accepte les images dans votre session, joignez la capture d’écran pleine page téléchargée dans le **même** tour. Dites-lui : utilisez le texte pour les chaînes exactes et l’ordre des sections ; utilisez l’image pour l’espacement et le poids visuel ; n’inventez pas de prix, témoignages ou métriques qui ne sont pas dans le prompt.",
        "Ciblez la première demande strictement : une page d’atterrissage ou un écran d’app. Demandez à Lovable de lister les sections qu’il va construire avant d’écrire le code, puis confirmez. Suivez avec des différences (« Le H1 du Hero doit correspondre à la chaîne du prompt », « La grille de fonctionnalités est trois cartes, pas quatre ») plutôt que « rends-le plus proche »."
      ]
    },
    {
      "heading": "Étape 3 : Que coller dans Bolt",
      "paragraphs": [
        "Bolt fonctionne bien quand le prompt ressemble à un **brief produit** : nom de l’écran, objectif utilisateur, champs et actions principales. Gardez le corps de reconstruction LinkToPrompt, puis ajoutez en tête deux lignes courtes : la stack souhaitée et les non-objectifs explicites (pas de paiements, pas d’API live, uniquement des lignes factices).",
        "Collez le prompt nettoyé dans le chat du constructeur Bolt. Joignez la capture d’écran quand l’interface accepte les images ; sinon copiez deux notes visuelles issues de la capture en puces (largeur de contenu ressentie, densité des cartes, recadrage du hero).",
        "Après la première génération, comparez les libellés de navigation et les verbes CTA au prompt. Répondez avec une checklist des incohérences plutôt qu’une réécriture complète. Pour le polissage des tokens de design, générez un court extrait en mode Design depuis la même URL et collez uniquement la section tokens — voir [Copier le système de design d’un site avec l’IA](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Étape 4 : Que coller dans v0",
      "paragraphs": [
        "v0 brille plutôt sur des prompts de taille composant. Taillez l’export LinkToPrompt aux bandes qui vous intéressent d’abord — hero, grille de fonctionnalités, bandeau tarifaire — plutôt que de déverser un long dump multi-pages dans un seul message.",
        "Placez les tokens de design en haut (hex couleur primaire si présent, famille de polices, rayon de bordure). Collez dans v0, joignez la capture d’écran si disponible, et demandez une page React unique ou un groupe de composants qui respecte l’ordre des sections dans le texte.",
        "Considérez v0 comme un accélérateur de mise en page : exportez le code dans votre repo, puis corrigez localement les écarts responsives et l’accessibilité. Itérez avec des captures d’écran de prévisualisation locale plus le prompt original — pas en demandant à v0 d’« ouvrir » l’URL live du concurrent en plein thread."
      ]
    },
    {
      "heading": "Structure d’exemple de prompt que suivent les constructeurs",
      "paragraphs": [
        "Avant de coller dans Lovable, Bolt ou v0, façonnez l’export LinkToPrompt en un brief court que le constructeur peut exécuter. Un squelette fiable ressemble à ceci :"
      ],
      "bullets": [
        "Objectif : une phrase (« Reconstruire cet écran marketing unique en démo avec des données factices »)",
        "Stack : React + Tailwind (ou ce que le constructeur utilise par défaut), pas d’auth, pas d’API live",
        "Non-objectifs : paiements, admin, navigation multi-pages au-delà de ce que liste le prompt",
        "Référence : markdown LinkToPrompt nettoyé (sections, CTA, libellés)",
        "Visuel : joindre la capture d’écran pleine page optionnelle quand l’UI accepte les images",
        "Acceptation : H1 correspond, verbes CTA correspondent, ordre des sections correspond, pas de stats inventées"
      ]
    },
    {
      "heading": "Conseils pour itérer sans perdre la référence",
      "paragraphs": [
        "Gardez le markdown nettoyé dans un fichier (`reference.md`) pour que chaque suivi cite la même source de vérité. Quand le constructeur dévie, collez seulement la section en désaccord — pas tout le document à nouveau — et citez les critères d’acceptation : « Le libellé CTA principal correspond au prompt », « La barre latérale liste cinq éléments dans la section reconstruction ».",
        "Séparez les passes **structurelles** des passes **visuelles**. D’abord faites correspondre titres, CTA et nombre de cartes ; puis ajustez espacements et couleurs par rapport à la capture d’écran. Mélanger les deux dans chaque message invite le modèle à réécrire une mise en page fonctionnelle.",
        "Limites honnêtes : LinkToPrompt lit le HTML public et ne lance pas complètement les apps lourdes en JavaScript ; il ne stocke pas vos URLs, prompts ou captures côté serveur ; OpenAI traite le contenu extrait pour le prompt texte, et les captures ne sont pas envoyées à OpenAI par LinkToPrompt. Pour une checklist d’ingénierie générale après collage, utilisez [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Un écran par génération quand possible",
        "Structure d’abord, polissage ensuite",
        "Les réponses checklist valent mieux que « rends-le mieux » vague",
        "Vérifiez les faits du prompt avant de livrer le texte"
      ]
    },
    {
      "heading": "Flux de travail associés",
      "paragraphs": [
        "Parcours dédiés aux constructeurs : [Cloner un site web avec Bolt.new](/blog/clone-website-with-bolt), [Cloner un site web avec Lovable](/blog/clone-website-with-lovable), [Cloner un site web avec v0](/blog/clone-website-with-v0), [Cloner un site web avec Base44](/blog/clone-website-with-base44). Construire une vitrine ou une grille produit ? Voir [Reconstruire une boutique en ligne avec Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Construire dans un agent local à la place ? Voir [Comment cloner un site web avec Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), ou [Gemini / Google AI Studio](/blog/clone-website-with-gemini). Exporter une app Lovable/Bolt/v0 vers Next.js App Router ? Voir [Lovable.dev vers Next.js : workflow prompt IA](/blog/lovable-to-nextjs-prompt).",
        "Parcours Figma / maquette : [URL de site web vers prompt Figma](/blog/website-to-figma-prompt). Clone UI multi-outils : [Copier n’importe quelle UI avec l’IA](/blog/clone-web-app-ui-with-ai). Squelette réutilisable : [Template de prompt clone d’app web](/blog/web-app-clone-prompt-template). Checklist de spécifications : [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Captures gratuites : [Capture d’écran pleine page de site web](/blog/full-page-website-screenshot-free). Parcourez le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "LinkToPrompt peut-il générer un prompt constructeur IA Bolt.new ou Lovable à partir d’un site web ?",
      "answer": "Oui. Collez une URL publique, définissez l’outil cible sur Lovable, Bolt ou v0, et copiez le markdown prêt pour l’IA (plus une capture d’écran pleine page optionnelle). Le même texte nettoyé se colle dans n’importe lequel des trois constructeurs."
    },
    {
      "question": "Est-ce un prompt constructeur IA boutique Bolt.new / Lovable ?",
      "answer": "Cela peut l’être. Utilisez le mode Rebuild sur une URL publique de boutique, collection ou produit, puis collez dans Bolt ou Lovable avec des produits factices et sans paiement en direct. Pour une checklist centrée boutique, voir le guide boutique en ligne lié dans cet article."
    },
    {
      "question": "Ai-je besoin de la capture d’écran pour Lovable, Bolt ou v0 ?",
      "answer": "Non. Le prompt texte est généré seul. La capture d’écran pleine page est un ancrage visuel optionnel. Si la capture est indisponible, continuez avec le prompt texte et notez vous-même les inconnues visuelles."
    },
    {
      "question": "Comment transformer une app Lovable.dev en prompt de conversion Next.js ?",
      "answer": "Ce flux se trouve dans le guide Lovable.dev vers Next.js conversion prompt : générez un brief Rebuild depuis l’URL publique d’aperçu, puis collez-le dans Cursor (ou un autre agent) et demandez un squelette App Router. Cet article couvre le collage dans Lovable, Bolt ou v0 — pas le chemin d’export Next.js."
    },
    {
      "question": "Dois-je utiliser le mode Rebuild ou Design pour ces outils ?",
      "answer": "Utilisez Rebuild quand vous voulez la structure des sections, les CTA et les régions de composants. Utilisez Design quand vous avez surtout besoin des couleurs, typographie et espacements. Beaucoup de workflows lancent Rebuild d’abord, puis collent un court extrait Design pour les tokens."
    },
    {
      "question": "Lovable, Bolt ou v0 vont-ils récupérer le site live pour moi ?",
      "answer": "Ne comptez pas là-dessus. Collez le markdown LinkToPrompt (et joignez la capture d’écran quand vous pouvez) pour que le constructeur ait un brief figé en forme de page plutôt qu’une URL nue."
    },
    {
      "question": "Puis-je utiliser ce workflow pour une page boutique ou vitrine ?",
      "answer": "Oui pour une liste produit publique unique, une collection ou une page d’atterrissage boutique où le texte apparaît dans le HTML. Ciblez le premier passage sur un écran, utilisez des produits et prix factices du prompt, et évitez le paiement live. Voir le guide boutique en ligne dédié pour les prompts Bolt et Lovable."
    },
    {
      "question": "Est-ce la même chose que cloner un concurrent pixel par pixel ?",
      "answer": "Non. Le workflow fournit une aide à la spécification pour reconstruire avec votre propre identité produit. Le droit d’auteur, la marque et le trade dress s’appliquent toujours aux designs distinctifs. Utilisez les références pour apprendre et prototyper sauf si vous avez la permission."
    },
    {
      "question": "Que faire si Bolt.new ou Lovable invente des témoignages ou métriques ?",
      "answer": "Répondez avec une checklist : supprimez toutes stats, récompenses ou citations qui ne sont pas dans le texte LinkToPrompt. Préférez « correspondre aux chaînes du prompt » plutôt que « rendre plus persuasif ». "
    }
  ]
};

export default translation;
