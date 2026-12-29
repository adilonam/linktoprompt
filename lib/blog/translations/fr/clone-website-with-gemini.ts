import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Cloner un site web avec Gemini / AI Studio (+ Capture d'écran)",
  "description": "Collez n'importe quelle URL publique pour obtenir une invite de reconstruction Gemini & Google AI Studio, plus une capture d'écran pleine page facultative—gratuit, sans connexion. Le texte fonctionne même si la capture échoue.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR : URL publique → Invite Gemini / AI Studio + capture d'écran facultative",
      "paragraphs": [
        "**En bref :** Collez n'importe quelle URL de site web public dans [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), copiez l'invite textuelle prête pour l'IA et la capture d'écran pleine page facultative, puis reconstruisez un écran dans l'application **Gemini**, **Google AI Studio**, ou **Gemini CLI**. Gratuit, sans connexion. Un simple message « cloner ce site » laisse le modèle deviner ; un brief figé maintient les étiquettes et la mise en page ancrées. Si la capture d'écran échoue, l'**invite textuelle fonctionne toujours**.",
        "**LinkToPrompt** est un outil web gratuit qui transforme une URL publique en une invite textuelle prête pour l'IA à partir du HTML public extrait (via OpenAI), avec une capture d'écran pleine page facultative pour l'affichage/le téléchargement. Il ne stocke pas les URL, les invites ou les captures d'écran côté serveur, et il n'exécute pas entièrement les SPA lourdes en JavaScript. Les captures d'écran ne sont **pas** envoyées à OpenAI par LinkToPrompt.",
        "Vous préférez un agent IDE ? Voir [Cloner un site web avec Cursor](/blog/clone-website-with-cursor). Besoin d'un en-tête de pile Next.js App Router ? Voir [URL de site web vers l'invite Next.js App Router](/blog/url-to-nextjs-prompt). Analyse de chat d'abord : [Site web vers ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Squelette réutilisable : [Modèle d'invite de clonage d'application web](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Droits d'auteur et marques déposées : reconstruire des modèles, pas des actifs de marque",
      "paragraphs": [
        "Utilisez un site de référence pour **apprendre la mise en page et l'architecture de l'information**—l'ordre des sections, la hiérarchie, les modèles d'interaction—pour votre propre produit. N'expédiez pas les logos, marques déposées, illustrations propriétaires ou affirmations marketing textuelles d'une autre entreprise comme s'ils étaient les vôtres.",
        "En pratique : remplacez les noms de marque et les CTA de produits par votre propre contenu ; gardez les actifs tiers hors de production ; utilisez des données fictives au lieu de récupérer du contenu privé ou authentifié. LinkToPrompt ne lit que le **HTML public** et n'accorde pas de droits de réutilisation du site de référence.",
        "Si vous vous entraînez, reconstruisez un écran à la fois et documentez ce que vous avez modifié. Cette habitude empêche également Gemini de passer en mode « clone parfait au pixel près » alors que vous n'aviez besoin que d'une composition de départ."
      ],
      "bullets": [
        "Reconstruire la mise en page et l'architecture de l'information pour votre projet ou apprentissage",
        "Intégrez votre image de marque, votre texte et vos images avant la livraison",
        "Ignorez les pages payantes, réservées aux membres ou non publiques",
        "Une URL publique par première passe Gemini"
      ]
    },
    {
      "heading": "Étape par étape : coller l'URL → invite (+ capture d'écran) → Gemini",
      "paragraphs": [
        "**1. Choisissez un écran public.** Sélectionnez une page marketing, une page de documentation ou une URL de destination simple où les titres et les CTA apparaissent dans le HTML initial. Les shells lourds rendus côté client peuvent être extraits de manière incomplète car LinkToPrompt n'exécute pas entièrement le JavaScript de la page.",
        "**2. Générez dans LinkToPrompt.** Ouvrez [/#tool](/#tool). Mode : **Reconstruire cette application web** pour les régions et les CTA, ou **Copier le design** pour les couleurs et la typographie. Cible : **Générique**, **ChatGPT**, ou **Claude** (tous produisent des briefs prêts à être collés que Gemini peut suivre). Gardez la capture d'écran facultative activée si vous prévoyez de joindre une image.",
        "**3. Modifiez le markdown.** Corrigez les noms de produits, supprimez les lignes de pied de page/légales superflues, ajoutez des contraintes de pile (« Next.js App Router, TypeScript, Tailwind »), et listez les **non-objectifs** (pas d'authentification, données fictives uniquement). Enregistrez le fichier dans un endroit durable—notes, Drive ou votre dépôt.",
        "**4. Enregistrez la capture d'écran lorsqu'elle apparaît.** Téléchargez l'image pleine page. Si la capture échoue, continuez avec l'invite textuelle et notez vous-même les éléments visuels inconnus—la génération de l'invite ne dépend pas de la capture d'écran.",
        "**5. Briefez Gemini.** Dans l'application Gemini, Google AI Studio ou Gemini CLI, collez le markdown nettoyé. Joignez la capture d'écran lorsque l'interface accepte les images. Demandez un plan court qui associe les régions aux fichiers ou composants, puis implémentez. La structure d'abord, le polissage ensuite."
      ],
      "bullets": [
        "Le markdown édité est préférable à un collage de chat unique que vous ne pouvez pas réutiliser",
        "Des non-objectifs explicites évitent les backends surprises",
        "Vérifications d'acceptation liées aux chaînes de caractères dans l'invite",
        "Capture d'écran facultative ; le texte est le livrable principal"
      ]
    },
    {
      "heading": "Application Gemini, Google AI Studio et Gemini CLI",
      "paragraphs": [
        "**Application Gemini** — Collez la section de reconstruction LinkToPrompt, puis joignez la capture d'écran pleine page si votre chat prend en charge les images. Commencez par des instructions : traitez le markdown comme normatif pour les étiquettes et l'ordre des sections ; utilisez l'image pour l'espacement et le poids visuel ; interdisez d'inventer des témoignages, des métriques ou des prix non présents dans le texte.",
        "**Google AI Studio** — Utile lorsque vous souhaitez une invite structurée plus longue, des instructions de style système, ou pour itérer sur le même brief à travers plusieurs tours. Collez le même markdown nettoyé sous un titre clair « Spécification de référence ». Gardez un écran par conversation lorsque c'est possible afin que le modèle ne fusionne pas des pages sans rapport.",
        "**Gemini CLI** — Lorsque vous travaillez depuis un terminal sur un projet local, collez ou transférez le markdown dans le workflow CLI pris en charge par votre configuration, et pointez vers les chemins de dépôt que vous souhaitez créer ou mettre à jour. Les drapeaux exacts et le comportement multimodal dépendent de la version de la CLI—fiez-vous à la documentation Google actuelle plutôt que de supposer que l'attachement d'images fonctionne de la même manière que l'interface utilisateur web.",
        "Sur toutes les interfaces, gardez les affirmations génériques : Gemini peut rédiger du code d'interface utilisateur, suggérer des limites de composants et affiner le texte lorsqu'on lui donne un brief fondé. N'inventez pas de noms de modèles, de tailles de fenêtre contextuelle ou de fonctionnalités uniquement planifiées."
      ]
    },
    {
      "heading": "Brief à copier-coller que Gemini peut suivre",
      "paragraphs": [
        "Collez ce bloc après votre exportation LinkToPrompt nettoyée (ou fusionnez l'exportation sous « Spécification de référence »). Ajustez la pile et les chemins pour qu'ils correspondent à votre projet.",
        "**Objectif** — Reconstruire l'écran de référence unique en tant que démo statique avec des données fictives pour mon produit. Faites correspondre l'ordre des sections et les étiquettes CTA primaires de la spécification de référence. N'inventez pas de prix, de témoignages, d'évaluations, de métriques ou de récompenses.",
        "**Spécification de référence** — Collez ici le markdown de reconstruction LinkToPrompt (et le jeton de design facultatif). Traitez-le comme normatif pour les étiquettes et la hiérarchie.",
        "**Référence visuelle** — Si une capture d'écran pleine page est jointe, utilisez-la uniquement pour l'espacement, l'alignement et le poids visuel. Préférez les chaînes de texte du markdown lorsqu'elles sont en désaccord avec les suppositions de l'OCR.",
        "**Pile technologique** — Nommez le framework, le langage et le style. Exemple : Next.js App Router, TypeScript, Tailwind CSS. Pour les limites de fichiers de l'App Router, voir [URL vers l'invite Next.js App Router](/blog/url-to-nextjs-prompt).",
        "**Non-objectifs** — Pas d'authentification, pas d'API en direct, pas de paiements, pas de copie de logos tiers ou de marques déposées dans l'interface utilisateur.",
        "**Processus** — (1) Esquisser les composants, (2) implémenter la structure et le texte, (3) aligner l'espacement sur la capture d'écran si présente, (4) arrêter et résumer les écarts par rapport à la liste d'acceptation.",
        "**Liste de contrôle d'acceptation** — Les étiquettes de navigation principale correspondent à la spécification ; le H1 du héros et le CTA principal correspondent à la spécification ; le nombre et l'ordre des sections correspondent ; pas de statistiques ou de témoignages inventés ; uniquement votre propre image de marque.",
        "Pour un squelette à remplir plus long, utilisez [Clonage d'application web : un modèle d'invite à copier-coller](/blog/web-app-clone-prompt-template). Pour les conditions d'arrêt, voir [Ingénierie des invites pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Conseils pour une bonne boucle d'itération",
      "paragraphs": [
        "Séparez les passes de **structure** des passes **visuelles**. Faites d'abord correspondre les titres, les CTA et le nombre de cartes au markdown ; puis ajustez l'espacement et la couleur par rapport à la capture d'écran. Mélanger les deux dans chaque message invite à des réécritures de la mise en page fonctionnelle.",
        "Gardez une seule source de vérité : le fichier LinkToPrompt édité. Lorsque Gemini dévie, collez uniquement la section non concordante et citez les critères d'acceptation—« L'étiquette du CTA principal correspond à l'invite », « La barre latérale contient cinq éléments listés dans la section de reconstruction ».",
        "Les conditions d'arrêt sont importantes. Définissez ce qui est terminé avant de commencer : les étiquettes de navigation correspondent, le H1 du héros correspond, l'ordre des sections correspond, pas de statistiques inventées. Développez cette liste de contrôle avec [Ingénierie des invites pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools).",
        "Limites honnêtes du produit : LinkToPrompt ne lit que le HTML public ; n'exécute pas entièrement les pages lourdes en JavaScript ; ne stocke pas les URL, les invites ou les captures d'écran côté serveur ; OpenAI traite le contenu extrait pour l'invite textuelle ; les captures d'écran ne sont pas envoyées à OpenAI par LinkToPrompt."
      ],
      "bullets": [
        "Un écran par génération lorsque c'est possible",
        "Planifier → implémenter → différences de liste de contrôle",
        "Structure d'abord, polissage ensuite",
        "Vérifiez les faits de l'invite avant de livrer le texte"
      ]
    },
    {
      "heading": "Workflows associés",
      "paragraphs": [
        "Vous préférez un agent IDE plutôt qu'un chat ? Voir [Cloner un site web avec Cursor](/blog/clone-website-with-cursor) ou [Comment cloner un site web avec GitHub Copilot](/blog/clone-website-with-github-copilot). Vous préférez Claude Code ou Windsurf ? Voir [Cloner un site web avec Claude Code](/blog/clone-website-with-claude-code).",
        "Vous ciblez les limites de fichiers de Next.js App Router ? Voir [URL de site web vers l'invite Next.js App Router](/blog/url-to-nextjs-prompt). Besoin d'une analyse de chat avant la reconstruction ? Voir [Site web vers invite pour ChatGPT et Claude](/blog/website-to-prompt-chatgpt-claude). Vous construisez avec Lovable, Bolt ou v0 ? Voir [Transformer n'importe quel site web en une invite Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Recommencez à tout moment depuis [l'outil de la page d'accueil](/#tool) ou parcourez le [Blog](/blog) pour plus de guides site web vers invite."
      ]
    }
  ],
  "faq": [
    {
      "question": "Gemini peut-il simplement ouvrir l'URL en direct à la place ?",
      "answer": "Vous pouvez coller une URL dans le chat lorsque les fonctionnalités de navigation ou de récupération sont disponibles, mais les résultats varient selon le produit et la politique. LinkToPrompt transforme une URL publique en un brief markdown édité (et une capture d'écran facultative) que vous pouvez réutiliser de manière cohérente dans l'application Gemini, AI Studio ou les sessions CLI."
    },
    {
      "question": "La capture d'écran doit-elle réussir ?",
      "answer": "Non. LinkToPrompt génère l'invite textuelle même lorsque la capture d'écran n'est pas disponible. Joignez l'image lorsque vous l'avez ; sinon, continuez avec le texte et notez vous-même les lacunes visuelles."
    },
    {
      "question": "Quel mode LinkToPrompt dois-je utiliser pour Gemini ?",
      "answer": "Utilisez Rebuild pour la structure et les CTA ; Design pour les jetons et la hiérarchie visuelle ; Context lorsque vous n'avez besoin que du texte de la page pour l'analyse. De nombreux workflows exécutent Rebuild et Design, puis fusionnent les sections avant de les coller dans Gemini."
    },
    {
      "question": "Google AI Studio est-il différent de l'application Gemini pour ce workflow ?",
      "answer": "Les deux peuvent accepter un brief LinkToPrompt collé. AI Studio est souvent utilisé pour des invites structurées plus longues et l'itération ; l'application Gemini est pratique pour des chats multimodaux rapides lorsque l'attachement d'images est disponible. Le brief et la liste de contrôle d'acceptation restent les mêmes."
    },
    {
      "question": "Est-ce la même chose que de copier l'image de marque d'un autre site ?",
      "answer": "Non. Utilisez le workflow pour reconstruire la mise en page et la structure pour votre propre projet ou pour l'apprentissage. Remplacez les logos, les marques déposées et les actifs de marque distinctifs, sauf si vous avez la permission."
    },
    {
      "question": "Cela fonctionnera-t-il sur une SPA lourde en JavaScript ?",
      "answer": "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, de sorte que les SPA peuvent être extraites de manière incomplète. Préférez une URL de marketing ou de documentation statique, ou ajoutez manuellement les régions manquantes avant de briefer Gemini."
    }
  ]
};

export default translation;
