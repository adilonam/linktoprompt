import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Transformez n'importe quel site Web en une invite d'IA (gratuite)",
  "description": "Collez une URL publique et obtenez une invite d'IA prête à l'emploi ainsi qu'une capture d'écran facultative d'une page complète. Gratuit, sans connexion : l'invite de texte fonctionne toujours si la capture échoue.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR : transformer n'importe quel site web en prompt IA (+ capture d'écran pleine page optionnelle)",
      "paragraphs": [
        "**TL;DR —** Pour **transformer n'importe quel site web en prompt IA**, collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [l'outil de la page d'accueil](/#tool)), choisissez un mode et un outil cible, et obtenez un markdown structuré prêt pour l'IA, plus une **capture d'écran pleine page optionnelle**. Gratuit, sans connexion. Si la capture échoue, le **prompt texte fonctionne toujours**. Utilisez l'exportation dans ChatGPT, Claude, Cursor, Bolt, Lovable, v0, et des outils similaires. Nouveau sur la marque ? Voir [Qu'est-ce que LinkToPrompt ?](/blog/what-is-linktoprompt). Parcours collage chat d’abord : [Site web vers prompt pour ChatGPT et Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Lorsque vous souhaitez qu'un modèle d'IA comprenne une page web, l'instinct est souvent de coller une capture d'écran ou de copier manuellement le texte visible. Les captures d'écran perdent leur structure : les titres, les étiquettes de boutons et les champs de formulaire deviennent des pixels que le modèle doit deviner. Le copier-coller depuis le navigateur vous donne des fragments sans hiérarchie et inclut souvent des éléments de navigation dont vous n'avez pas besoin. Préférez d'abord le texte URL-vers-prompt ; comparez les approches dans [Capture d'écran uniquement vs URL-vers-prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
        "Chemins de collage pour les constructeurs : [Site web vers prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Chemin d'agent local : [Cloner un site web avec Cursor](/blog/clone-website-with-cursor). Reconstruction d'interface utilisateur multi-outils : [Clonage d'application web : copier n'importe quelle interface utilisateur avec l'IA](/blog/clone-web-app-ui-with-ai). Transfert Figma / wireframe : [URL de site web vers prompt Figma](/blog/website-to-figma-prompt).",
        "Trois autres guides réutilisent la même exportation : [Cloner un site web avec Bolt.new](/blog/clone-website-with-bolt) ; [Cloner un site web avec v0](/blog/clone-website-with-v0) ; [Mode agent GitHub Copilot](/blog/clone-website-with-github-copilot). Déplacer un aperçu de constructeur vers App Router ? Voir [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt). Liste de contrôle des spécifications : [Ingénierie de prompt pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Appariement visuel : [Capture d'écran vers prompt](/blog/screenshot-to-prompt-website-rebuild). Parcourez plus sur le [Blog](/blog)."
      ]
    },
    {
      "heading": "Que lit LinkToPrompt — et que saute-t-il ?",
      "paragraphs": [
        "LinkToPrompt récupère le **HTML publiquement disponible** via HTTP. Il analyse la structure du document — titres, paragraphes, liens, images avec texte alternatif et balises méta courantes — et résume les signaux de conception tels que les couleurs primaires et les familles de polices lorsqu'ils apparaissent dans le CSS ou les styles en ligne.",
        "Il n'exécute **pas** JavaScript comme le ferait un navigateur complet. Les applications monopages qui rendent presque tout côté client peuvent renvoyer un contenu clairsemé. Les pages payantes, les tableaux de bord nécessitant une connexion et les URL localhost sont hors de portée. Le service ne stocke **pas** non plus vos URL ou les prompts générés ; chaque exécution est éphémère du point de vue de votre session.",
        "Connaître ces limites à l'avance permet de gagner du temps. Si le texte extrait semble vide, ouvrez la même URL dans une fenêtre privée sans vous connecter. Si le contenu est toujours maigre, complétez le prompt avec vos propres notes ou une URL marketing statique au lieu d'une interface d'application authentifiée."
      ],
      "bullets": [
        "Fonctionne bien : sites marketing, blogs, documentation, pages de destination simples",
        "Résultats mitigés : applications fortement rendues côté client ; essayez une URL de page de destination ou de documentation publique",
        "Ne s'applique pas : pages nécessitant une authentification ou des réponses non-HTML"
      ]
    },
    {
      "heading": "Comment transformer une URL en un prompt de clonage utilisable ?",
      "paragraphs": [
        "Commencez par l'**objectif**, pas par l'URL. Reconstruire l'ensemble du produit nécessite le mode Rebuild et une cible orientée code comme Cursor. Expliquer la page à ChatGPT pour un brief commercial nécessite le mode Context. Copier l'apparence et la convivialité nécessite le mode Design. L'outil adapte les titres de section et les instructions dans la sortie à cette intention.",
        "Collez l'URL et générez. Parcourez le markdown pour détecter les textes d'accroche manquants, les mauvaises étiquettes de navigation ou les liens de pied de page dupliqués. Modifiez ces lignes directement dans la sortie avant de l'envoyer — de petites corrections valent mieux qu'un message de suivi vague au modèle.",
        "Ajoutez des contraintes dans un court bloc en haut de votre message : pile technologique, « ne pas inventer de prix », points de rupture responsives ou exigences d'accessibilité. La page extraite donne **ce qui** existe ; vos contraintes donnent **comment** le modèle doit l'utiliser.",
        "Pour les outils de codage, associez le prompt généré à un dépôt ou une note de framework (« Next.js App Router, Tailwind »). Pour les outils de chat, demandez au modèle de confirmer les hypothèses avant de rédiger. Si vous clonez des modèles d'interface utilisateur, lisez [Comment cloner une interface utilisateur d'application web avec l'IA](/blog/clone-web-app-ui-with-ai) pour une formulation spécifique à l'outil."
      ]
    },
    {
      "heading": "Quel mode et quel outil cible choisir ?",
      "paragraphs": [
        "**Rebuild** met l'accent sur les régions de mise en page, les limites des composants et les éléments interactifs afin qu'un agent puisse recréer une interface fonctionnelle. **Design** met l'accent sur les tokens — couleurs, échelle typographique, espacement — et la hiérarchie visuelle pour le travail de système de conception ; voir [Copier le système de conception d'un site web avec l'IA](/blog/copy-website-design-system-ai). **Context** aplatit la page en un récit lisible adapté à l'analyse, aux résumés ou aux questions sur le produit dans ChatGPT et Claude — couvert plus en détail dans [Site web vers prompt pour ChatGPT et Claude](/blog/website-to-prompt-chatgpt-claude). **Custom** vous permet de diriger avec votre propre ligne d'instruction.",
        "Les préréglages d'outils cibles ajustent le ton : les prompts Cursor mentionnent les fichiers et les composants ; v0, Lovable et Bolt s'orientent vers la génération d'interface utilisateur ; le générique reste neutre. Vous pouvez toujours modifier le texte final ; le préréglage est un point de départ, pas une cage. Pour les étapes de collage spécifiques aux constructeurs, voir [Comment transformer n'importe quel site web en prompt pour Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Rebuild → nouvelle base de code ou parité fonctionnelle à partir d'une page de référence",
        "Design → guide de style ou thème Tailwind à partir d'un site existant",
        "Context → recherche, critique ou réécriture de contenu à partir d'une copie en direct",
        "Custom → tâches diverses (plan d'audit d'accessibilité, analyse concurrentielle)"
      ]
    },
    {
      "heading": "Quelles vérifications de qualité effectuer avant d'envoyer ?",
      "paragraphs": [
        "Vérifiez les **chaînes critiques** : nom du produit, prix, mentions légales et formulation des CTA. L'extraction peut manquer du texte à l'intérieur des images ou des éléments canvas ; remplacez-les manuellement.",
        "Réduisez le bruit : les méga-menus et les barres latérales de blog répétitives ajoutent des tokens sans valeur. Supprimez les sections supplémentaires ou demandez au modèle d'ignorer la navigation/le pied de page dans votre préambule.",
        "Vérifiez les **liens et les actifs** : notez quelles images sont importantes pour la fidélité de la marque par rapport aux images de stock décoratives. Si les polices sont incorrectes, ajoutez une ligne avec le nom correct de Google Fonts ou du kit Adobe.",
        "Si la page est une page de destination que vous prévoyez de recréer, combinez ce flux de travail avec [Comment écrire un prompt pour reconstruire une page de destination](/blog/rebuild-landing-page-prompt) afin que votre structure et vos éléments de conversion restent explicites."
      ]
    },
    {
      "heading": "Quand faut-il régénérer plutôt que modifier manuellement ?",
      "paragraphs": [
        "Régénérez lorsque vous changez de mode ou d'outil cible — cela réécrit les paragraphes d'encadrement en haut du prompt. Modifiez manuellement lorsque la structure est correcte mais que quelques faits sont erronés ; c'est plus rapide et cela maintient des limites de section stables que le modèle a déjà vues.",
        "Pour la conception itérative dans un agent de codage, enregistrez le prompt nettoyé sous forme de fichier dans votre dépôt (par exemple `reference-page.md`) et comparez les modifications entre les itérations. Les agents gèrent mieux le contexte des fichiers que les collages répétés de chat.",
        "La qualité du prompt reste importante après l'extraction. Utilisez la liste de contrôle dans [Ingénierie de prompt pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools) pour ajouter des critères d'acceptation, des limites de fichiers et des étapes de test afin que le modèle ne s'égare pas.",
        "Transformer un site web en prompt n'est pas de la magie — c'est une copie structurée avec intention. LinkToPrompt gère honnêtement l'étape fastidieuse de récupération et d'analyse ; vous fournissez le jugement, les contraintes et la prochaine action que vous souhaitez que l'IA entreprenne."
      ]
    },
    {
      "heading": "Plus de guides",
      "paragraphs": [
        "Besoin d'un squelette réutilisable après l'extraction ? Voir [Prompt de clonage d'application web : un modèle copier-coller](/blog/web-app-clone-prompt-template). Préférez un brief de spécification produit ? Voir [Site web vers PRD : prompt de spécification produit pour les constructeurs IA](/blog/website-to-prd-prompt). Préférez une déconstruction de structure avant le codage ? Voir [Comment faire de la rétro-ingénierie d'un site web avec l'IA](/blog/reverse-engineer-website-with-ai). Convertir un aperçu Lovable/Bolt/v0 en Next.js ? Voir [Lovable.dev vers Next.js : flux de travail de prompt IA](/blog/lovable-to-nextjs-prompt). Moderniser votre propre site ? Voir [Refonte de votre site web avec l'IA](/blog/redesign-website-with-ai-prompt). Reconstruire une page de boutique ? Voir [Reconstruire une boutique en ligne avec Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Une seule bande d'interface utilisateur ? Voir [Copier n'importe quelle interface utilisateur d'un site web](/blog/copy-ui-section-from-website-ai). Comparer les briefs image-seule vs HTML ? Voir [Capture d'écran uniquement vs URL-vers-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Wireframes Figma : [URL de site web vers prompt Figma](/blog/website-to-figma-prompt).",
        "Transferts d'agents : [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini / Google AI Studio](/blog/clone-website-with-gemini), [copier n'importe quelle interface utilisateur](/blog/clone-web-app-ui-with-ai). Captures gratuites : [Capture d'écran de mon site web](/blog/full-page-website-screenshot-free). Discipline des spécifications : [Ingénierie de prompt pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Parcourir l'index complet du [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Comment transformer un site web en prompt IA ?",
      "answer": "Collez une URL publique dans LinkToPrompt, choisissez un mode et un outil cible, puis copiez le markdown structuré. Cette étape de conversion site web en prompt / lien en prompt génère des titres, des CTA, des indices de mise en page et des signaux de copie — plus une capture d'écran pleine page optionnelle à côté du texte. Gratuit, sans connexion."
    },
    {
      "question": "Qu'est-ce qu'un générateur de site web en prompt ou de lien en prompt ?",
      "answer": "Vous collez l'URL d'une page publique, LinkToPrompt récupère le HTML et génère un markdown prêt pour l'IA (et une capture d'écran pleine page optionnelle). Vous collez ensuite ce brief figé dans ChatGPT, Claude, Cursor ou un autre outil au lieu d'espérer que le modèle puisse naviguer sur le lien en direct."
    },
    {
      "question": "LinkToPrompt fournit-il un prompt de clonage et une capture d'écran ?",
      "answer": "Oui. Chaque exécution produit un prompt texte prêt pour l'IA à partir du HTML public. Une capture d'écran pleine page est optionnelle et affichée à côté du prompt lorsque la capture réussit. Si la capture d'écran échoue, le prompt texte de clonage fonctionne toujours."
    },
    {
      "question": "LinkToPrompt peut-il accéder aux pages derrière une connexion ?",
      "answer": "Non. Il ne récupère que le HTML public. Si le contenu n'apparaît qu'après connexion, exportez ce dont vous avez besoin manuellement ou utilisez une URL de staging publique."
    },
    {
      "question": "Exécute-t-il JavaScript sur la page ?",
      "answer": "Non. Il analyse la réponse HTML initiale. Les sites rendus côté client peuvent nécessiter une URL publique différente ou des notes supplémentaires de votre part."
    },
    {
      "question": "Mes URL sont-elles enregistrées sur vos serveurs ?",
      "answer": "LinkToPrompt est conçu pour ne pas stocker les URL soumises ou le texte de prompt généré pour une récupération ultérieure. Traitez les sorties comme n'importe quel brouillon sensible et stockez-les où vous le souhaitez."
    },
    {
      "question": "Quel mode dois-je utiliser en premier ?",
      "answer": "Utilisez Context pour explorer des pages inconnues, Design pour l'extraction visuelle, et Rebuild lorsque vous souhaitez une structure de type code. Vous pouvez changer de mode et comparer les sorties."
    },
    {
      "question": "Puis-je utiliser le prompt à des fins commerciales ?",
      "answer": "Le prompt décrit le contenu public d'un site tiers. Respectez les marques déposées, les droits d'auteur et les conditions d'utilisation du site que vous référencez ; LinkToPrompt n'accorde pas le droit de copier ce site."
    },
    {
      "question": "Qu'est-ce que LinkToPrompt ?",
      "answer": "LinkToPrompt est un outil web gratuit qui transforme n'importe quelle URL de site web public en un prompt texte prêt pour l'IA, plus une capture d'écran pleine page optionnelle. Aucune connexion n'est requise, et il ne stocke pas les URL, les prompts ou les captures d'écran côté serveur."
    }
  ]
};

export default translation;
