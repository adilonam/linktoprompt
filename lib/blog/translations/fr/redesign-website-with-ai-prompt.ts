import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Refonte de site web par IA depuis une URL (+ capture)",
  "description": "Refonte de site web par IA depuis une URL : collez votre page publique pour une invite de reconstruction structurée plus capture d'écran pleine page en option. Gratuit ; le texte fonctionne si la capture échoue.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR : Refonte de site web par IA à partir d'une URL (+ capture d'écran facultative)",
      "paragraphs": [
        "En bref : Pour une **refonte de site web par IA à partir d'une URL**, collez l'**URL de votre propre page publique** dans [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)). Vous obtiendrez une **invite de reconstruction/conception** structurée qui fige la structure, le contenu et les indications de mise en page actuels, ainsi qu'une **capture d'écran pleine page facultative**. Collez les deux dans v0, Lovable, Bolt, Cursor ou un autre outil de codage et demandez une **reconstruction moderne** — même architecture de l'information, interface utilisateur rafraîchie. Gratuit, sans connexion. Si la capture d'écran n'est pas disponible, l'**invite textuelle fonctionne toujours**.",
        "**LinkToPrompt** est un outil web gratuit qui transforme une URL publique en une invite textuelle prête pour l'IA à partir du HTML public extrait (via OpenAI), incluant souvent des détails structurés de système de conception, avec une capture d'écran pleine page facultative. Il ne stocke pas les URL, les invites ou les captures d'écran côté serveur.",
        "Ceci est différent du clonage d'un concurrent. Vous modernisez **votre** site : conservez les noms de produits, les CTA et les fonctions des sections ; remplacez les éléments visuels, la typographie et l'espacement obsolètes. Vous ciblez ensuite les fichiers Next.js App Router ? Voir [URL de site web vers l'invite Next.js App Router](/blog/url-to-nextjs-prompt). Structure de conversion de page de destination : [Invite de page de destination](/blog/rebuild-landing-page-prompt). Coller dans un constructeur : [Invite Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Pourquoi une invite figée bat « refaire ce site » dans le chat ?",
      "paragraphs": [
        "La plupart des modèles ne peuvent pas naviguer de manière fiable sur votre site en direct au milieu d'une conversation. Une simple URL ou « mon site semble démodé » produit des modèles génériques de héros plus trois colonnes et des statistiques inventées. Une exportation LinkToPrompt fige **ce qui existe aujourd'hui** — libellés de navigation, ordre des sections, verbes des boutons — afin que l'invite de refonte puisse indiquer ce qu'il faut conserver par rapport à ce qu'il faut restyler.",
        "La capture d'écran pleine page facultative ancre le poids visuel : dense ou aéré, carte ou mise en page ouverte, recadrage du héros. Associez le texte (libellés et hiérarchie) à l'image (espacement et apparence). Options de capture gratuites : [Capturer mon site web gratuitement](/blog/full-page-website-screenshot-free).",
        "Limites honnêtes : LinkToPrompt ne lit que le **HTML public** et n'exécute pas entièrement les applications lourdes en JavaScript ; il ne stocke pas les URL, les invites ou les captures d'écran côté serveur ; OpenAI traite le contenu extrait pour l'invite textuelle ; les captures d'écran ne sont pas envoyées à OpenAI par LinkToPrompt."
      ],
      "bullets": [
        "Conserver : nom du produit, CTA principaux, fonctions des sections, faits juridiques/tarifs que vous maintenez",
        "Modifier : échelle typographique, rôles des couleurs, espacement, habillage des composants, modèle de navigation mobile",
        "Interdire : témoignages inventés, fausses métriques, nouveaux niveaux de prix non inclus dans votre brief",
        "Une page publique par première passe de refonte (accueil, tarifs ou produit — pas tout le domaine)"
      ]
    },
    {
      "heading": "Comment transformer une ancienne URL en invite de reconstruction moderne + capture ?",
      "paragraphs": [
        "**1. Choisissez la page à moderniser.** Commencez par la page d'accueil ou l'URL de destination la plus fréquentée où le contenu important apparaît dans le HTML initial.",
        "**2. Générez dans LinkToPrompt.** Ouvrez [/#tool](/#tool). Mode : **Reconstruire cette application web** pour les régions et les CTA, puis éventuellement **Copier le design** pour les couleurs/types que vous souhaitez *remplacer* (afin de connaître la base de référence). Cible : **v0**, **Lovable**, **Bolt**, **Cursor**, ou **générique**. Gardez la capture d'écran facultative activée.",
        "**3. Modifiez en un brief de refonte.** Préfixez les objectifs : « Moderniser l'interface utilisateur ; conserver l'IA et les verbes des CTA ; utiliser Next.js App Router + Tailwind » (ou votre pile technologique). Listez explicitement ce qu'il faut **conserver** et ce qu'il faut **remplacer**. Ajoutez les non-objectifs (pas de nouvelle authentification, pas de nouveaux niveaux de prix). Téléchargez la capture d'écran lorsqu'elle apparaît.",
        "**4. Collez dans votre outil d'IA.** Joignez la capture d'écran lorsque l'outil accepte les images. Demandez d'abord un plan court (composants, tokens, navigation mobile), puis l'implémentation. Itérez avec des listes de contrôle (« la chaîne H1 correspond à l'invite », « le verbe du CTA principal est inchangé ») plutôt que « rendre plus joli »."
      ]
    },
    {
      "heading": "Faut-il utiliser le mode Rebuild ou Design pour une refonte ?",
      "paragraphs": [
        "Utilisez **Reconstruction** pour figer l'ordre des sections et les libellés avant toute modification visuelle. Utilisez **Design** lorsque vous souhaitez un inventaire des tokens de l'*ancien* site afin de pouvoir indiquer au modèle quels tokens retirer (par exemple, « remplacer le primaire #… par notre nouveau bleu de marque ; conserver la hiérarchie des titres »). De nombreuses équipes fusionnent les deux exportations dans un seul fichier `redesign-spec.md`.",
        "Si vous avez principalement besoin d'une couche de spécification produit avant l'interface utilisateur, commencez par [Site web vers PRD : invite de spécification produit pour les constructeurs IA](/blog/website-to-prd-prompt). Si vous n'avez besoin que d'une seule bande (barre de navigation ou héros), utilisez [Copier une section d'interface utilisateur de n'importe quel site web avec l'IA](/blog/copy-ui-section-from-website-ai). Lorsque la refonte aboutit dans les fichiers App Router, utilisez [URL vers l'invite Next.js App Router](/blog/url-to-nextjs-prompt) pour l'en-tête de la pile."
      ]
    },
    {
      "heading": "Comment v0, Lovable, Bolt et Cursor utilisent-ils la même invite de refonte ?",
      "paragraphs": [
        "**v0 :** Réduisez aux bandes que vous allez restyler en premier ; placez les nouveaux tokens de design en haut ; joignez la capture d'écran ; exportez dans votre dépôt pour un polissage réactif.",
        "**Lovable / Bolt :** Commencez par « refaire cet écran unique pour notre produit ; données fictives uniquement. » Collez l'invite nettoyée et joignez l'image. Pages de boutique ou de collection : [Reconstruire une boutique en ligne avec Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable).",
        "**Cursor :** Enregistrez `references/old-page.md` et `references/old-page.png`, mentionnez les deux avec @, nommez les limites de fichiers et exigez des vérifications d'acceptation par rapport à la liste de conservation. Chemin complet : [Invite de clonage Cursor](/blog/clone-website-with-cursor).",
        "Déplacer un aperçu Lovable/Bolt/v0 vers App Router plus tard ? Voir [Lovable.dev vers Next.js : flux de travail d'invite IA](/blog/lovable-to-nextjs-prompt). Transfert d'agent Copilot : [Cloner un site web avec GitHub Copilot](/blog/clone-website-with-github-copilot). Analyser d’abord dans le chat ? Voir [Site web vers prompt pour ChatGPT et Claude](/blog/website-to-prompt-chatgpt-claude)."
      ]
    },
    {
      "heading": "Que devez-vous vérifier avant de publier la refonte ?",
      "paragraphs": [
        "Confirmez l'**architecture de l'information** : mêmes fonctions de navigation principale et ordre des sections, sauf si vous avez intentionnellement supprimé une bande. Confirmez la **fidélité du contenu** pour les tarifs, les mentions légales et les CTA que vous souhaitiez conserver. Confirmez l'**absence de preuve sociale inventée**.",
        "Vérifiez vous-même sur mobile ; les agents livrent souvent en priorité pour le bureau. Comparez la nouvelle interface utilisateur avec l'ancienne capture d'écran pleine page pour la hiérarchie — pas pour une similitude parfaite au pixel près.",
        "Lorsque le site en direct change, régénérez à partir de LinkToPrompt et fusionnez les différences dans votre brief de refonte au lieu d'empiler des tours de chat contradictoires. Parcourez d'autres flux de travail sur le [Blog](/blog). Associé : [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt), [Copier toute UI](/blog/copy-ui-section-from-website-ai), [Prompt de conversion HTML vers Next.js](/blog/url-to-nextjs-prompt). Plus sur le [Blog](/blog) ou ouvrez [/#tool](/#tool)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Comment faire une refonte de site web par IA à partir d'une URL ?",
      "answer": "Collez l'URL de votre page publique dans LinkToPrompt, générez une invite de Reconstruction (et de Design facultative) plus une capture d'écran pleine page facultative, modifiez un brief de conservation/remplacement, puis collez dans v0, Lovable, Bolt ou Cursor et itérez par rapport aux vérifications d'acceptation. Gratuit, sans connexion."
    },
    {
      "question": "Qu'est-ce que LinkToPrompt ?",
      "answer": "LinkToPrompt est un outil web gratuit qui transforme n'importe quelle URL de site web public en une invite textuelle prête pour l'IA (incluant souvent des détails structurés de système de conception) ainsi qu'une capture d'écran pleine page facultative. Il ne stocke pas les URL, les invites ou les captures d'écran côté serveur."
    },
    {
      "question": "Est-ce la même chose que de cloner le site de quelqu'un d'autre ?",
      "answer": "Non. Ce flux de travail modernise votre propre page publique : conservez les faits de votre produit et les fonctions des sections, rafraîchissez l'interface utilisateur. Cloner un site tiers à des fins d'apprentissage nécessite toujours de faire attention aux marques déposées et au design distinctif."
    },
    {
      "question": "Ai-je besoin de la capture d'écran pour refaire le design avec l'IA ?",
      "answer": "Non. L'invite textuelle est générée indépendamment. La capture d'écran pleine page aide avec l'espacement et le poids visuel. Si la capture échoue, continuez avec l'invite textuelle et notez vous-même les objectifs visuels."
    },
    {
      "question": "Dois-je utiliser le mode Reconstruction ou Design pour une refonte ?",
      "answer": "Utilisez d'abord Reconstruction pour figer la structure et les CTA. Design aide à inventorier les anciens tokens que vous prévoyez de remplacer. De nombreuses équipes fusionnent les deux dans un seul brief de refonte."
    },
    {
      "question": "L'IA peut-elle refaire le design d'une SPA lourde en JavaScript à partir de mon URL ?",
      "answer": "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, de sorte que les SPA peuvent être extraites de manière incomplète. Préférez une URL publique plus statique ou ajoutez manuellement les régions manquantes avant de générer l'invite."
    },
    {
      "question": "LinkToPrompt stocke-t-il l'URL de mon ancien site ou l'invite de refonte ?",
      "answer": "Non. Il n'y a pas de comptes et aucun stockage côté serveur des URL, des invites ou des captures d'écran. Enregistrez le brief dans votre dépôt si vous avez besoin d'un historique des versions."
    }
  ]
};

export default translation;
