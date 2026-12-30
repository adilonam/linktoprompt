import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Copier toute UI d'un site web avec l'IA (+ capture)",
  "description": "Copiez toute UI d'un site web : collez une URL publique pour un prompt IA de section plus capture d'écran pleine page en option. Gratuit ; le texte fonctionne si la capture échoue.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR : copier n'importe quelle interface utilisateur / copier une section d'interface utilisateur en ligne — prompt + capture d'écran facultative",
      "paragraphs": [
        "**TL;DR —** Pour **copier n'importe quelle interface utilisateur** ou **copier une section d'interface utilisateur en ligne** sans reconstruire toute la page, collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), générez un prompt textuel prêt pour l'IA ainsi qu'une capture d'écran complète facultative, puis indiquez à Cursor, v0, Lovable ou Bolt quelle bande implémenter — barre de navigation, section hero, tarifs, pied de page, grille de fonctionnalités ou FAQ — et ce qu'il faut ignorer. Gratuit, sans connexion. Si la capture échoue, le **prompt textuel fonctionne toujours**. Plutôt une refonte pleine page ? Voir [Refonte de site web par IA depuis une URL](/blog/redesign-website-with-ai-prompt).",
        "Ceci est différent d'un **clone d'application web** en plein écran ou d'une **reconstruction complète de page d'atterrissage**. Ces guides figent de nombreuses régions à la fois. Ici, vous figez **une seule limite de composant**, de sorte que le modèle livre une pièce réutilisable au lieu d'un brouillon de page étendu.",
        "Clones de page complète : [Clone d'application web : copier n'importe quelle interface utilisateur avec l'IA](/blog/clone-web-app-ui-with-ai). Capture d'écran vs brief textuel : [Capture d'écran seule vs URL-vers-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Mappage shadcn/ui + Tailwind : [URL vers prompt shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Bases de l'extraction : [Comment transformer un site web en prompt IA](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Pourquoi les prompts ciblés sur une section sont-ils plus efficaces que les vagues « copier n'importe quelle interface utilisateur » ?",
      "paragraphs": [
        "Une demande vague comme « copier n'importe quelle interface utilisateur » ou « copier l'interface en ligne » produit souvent une page entière de cartes inventées. Un prompt ciblé sur une section nomme la **région**, liste les **libellés et la structure** de l'export LinkToPrompt, et énonce les **non-objectifs** (pas de pied de page, pas d'authentification, pas de deuxième bande CTA).",
        "Les constructeurs comme v0 et Lovable répondent également mieux aux briefs de taille de composant. Cursor et Bolt gèrent des spécifications plus importantes, mais une section par passe permet toujours une révision plus rapide et maintient les différences minimes.",
        "Limites honnêtes du produit : LinkToPrompt lit le **HTML public**, n'exécute pas entièrement les applications lourdes en JavaScript et ne stocke pas les URL, les prompts ou les captures d'écran côté serveur. OpenAI traite le contenu extrait pour le prompt textuel ; les captures d'écran ne sont pas envoyées à OpenAI par LinkToPrompt."
      ],
      "bullets": [
        "Une section par premier prompt (barre de navigation **ou** section hero **ou** tarifs — pas les trois)",
        "Markdown LinkToPrompt édité comme preuve ; votre stack/non-objectifs en haut",
        "Capture d'écran complète facultative pour l'espacement/le poids de cette bande uniquement",
        "Critères d'acceptation qui ne mentionnent que les libellés de cette section"
      ]
    },
    {
      "heading": "Comment générer un brief de page et découper une bande d'interface utilisateur ?",
      "paragraphs": [
        "Ouvrez [/#tool](/#tool). Collez une **URL publique http(s)**. Utilisez **Rebuild** lorsque vous avez besoin de l'ordre des régions, des CTA et des libellés de type champ ; utilisez **Design** lorsque vous avez principalement besoin des rôles de couleur/type pour la même bande. Choisissez l'outil cible dans lequel vous collerez ensuite.",
        "Générez, téléchargez la capture d'écran facultative lorsqu'elle apparaît, puis **modifiez le markdown** : supprimez les bandes que vous ne clonez pas cette fois-ci. Conservez les titres, les libellés de boutons et les éléments imbriqués de la section choisie. Ajoutez un en-tête de portée d'une ligne : « Implémentez uniquement l'en-tête du site / la navigation fixe. Ignorez la section hero et ce qui suit. »",
        "Si l'export est maigre parce que la section est rendue côté client, notez vous-même les éléments manquants à partir de la capture d'écran ou d'un rapide examen visuel — n'inventez pas de tarifs concurrents ou de témoignages. Plus sur l'appariement des artefacts : [Capture d'écran vers prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Que doit contenir un prompt de copie d'interface utilisateur pour une barre de navigation / en-tête ?",
      "paragraphs": [
        "Listez le **traitement du logo** (logo textuel vs placeholder d'image), les **libellés de navigation principaux dans l'ordre**, les **liens utilitaires** (Connexion, Docs) et le texte du **CTA principal**. Indiquez si la barre est fixe et si la version mobile utilise un tiroir hamburger.",
        "Les non-objectifs sont importants : « Pas de recherche. Pas de sélecteur de langue. Pas de méga-menu — uniquement des liens plats. » Sinon, les agents ajouteront des éléments que vous n'avez jamais demandés.",
        "Dans Cursor, demandez `components/site-header.tsx` (ou équivalent) et un petit tableau `navItems` factice. Dans v0/Lovable/Bolt, nommez l'écran « En-tête uniquement » et collez le bloc LinkToPrompt réduit sous un titre `## En-tête de référence`."
      ],
      "bullets": [
        "Chaînes de libellés de navigation exactes de l'export",
        "Comportement bureau vs mobile en une phrase chacun",
        "Libellé du bouton CTA et s'il est en contour ou plein",
        "Arrêtez-vous lorsque les libellés et l'ordre correspondent ; peaufinez l'espacement en second"
      ]
    },
    {
      "heading": "Comment copier une section hero, un tableau de prix ou un pied de page avec l'IA ?",
      "paragraphs": [
        "**Hero :** Reformulez **H1, sous-titre, CTA principal, CTA secondaire** de l'export nettoyé. Décrivez le type d'ancrage visuel (photo de produit, illustration, panneau abstrait) — pas « belle image à droite ». Indiquez la largeur du contenu et l'empilement : « Deux colonnes sur `lg`, empilement sur mobile ; ligne de CTA sous le sous-titre. »",
        "**Tarifs :** Énumérez les noms des plans, les chaînes de prix telles qu'affichées (ou marquez-les comme des placeholders à réécrire), les lignes de fonctionnalités et le plan mis en évidence. Interdisez les réductions inventées, les badges « le plus populaire » ou les faux nombres d'avis, sauf s'ils apparaissent dans votre prompt édité.",
        "**Pied de page :** Regroupez les colonnes de liens par titre, notez la présence ou non d'un champ de newsletter et les placeholders d'icônes sociales. Limitez le nombre de colonnes afin que les agents n'inventent pas de profondeur de plan de site.",
        "Pour la couleur/le type au niveau du token, ajoutez un court extrait en mode Design ou consultez [Copier les couleurs et les polices d'un site web avec l'IA](/blog/copy-website-design-system-ai). Pages d'atterrissage de conversion complète : [Prompt de page d'atterrissage pour les outils de codage IA](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "Comment coller dans Cursor, v0, Lovable ou Bolt ?",
      "paragraphs": [
        "**Cursor :** Enregistrez la section réduite sous `docs/reference-header.md` (ou hero/pricing/footer), mentionnez-la avec @ et demandez une seule limite de fichier. Itérez avec des listes de contrôle de libellés, pas « rendez-le plus joli ». Habitudes spécifiques à Cursor : [Comment cloner un site web avec Cursor](/blog/clone-website-with-cursor).",
        "**v0 :** Collez une courte ligne de stack + la référence de la section unique. Demandez un export de composant. Réexécutez avec une note recadrée de la capture d'écran si l'espacement dérive.",
        "**Lovable / Bolt :** Encadrez la section comme une région d'écran nommée avec des données fictives uniquement. Désactivez les modèles d'authentification/facturation si vous n'avez besoin que de l'interface utilisateur. Chemin de collage du constructeur pour les pages complètes : [Site web vers prompt Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Dans tous les outils, ajoutez des conditions d'arrêt de [Ingénierie de prompt pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools) afin que l'agent ne s'étende pas aux sections voisines."
      ]
    },
    {
      "heading": "Workflows associés",
      "paragraphs": [
        "Besoin de tout l'écran au lieu d'une seule bande ? Consultez [Clone d'application web : copier n'importe quelle interface utilisateur avec l'IA](/blog/clone-web-app-ui-with-ai) ou le [modèle de prompt de clone d'application web](/blog/web-app-clone-prompt-template) à remplir. Préférez-vous les primitives shadcn/ui ? Consultez [URL vers prompt shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Préférez-vous une spécification de produit avant l'interface utilisateur ? Consultez [Site web vers PRD](/blog/website-to-prd-prompt).",
        "Comparaison des briefs image-seule vs HTML : [Capture d'écran seule vs URL-vers-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Transferts d'agents : [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Captures gratuites : [Capturer mon site web / capture de page complète](/blog/full-page-website-screenshot-free). Parcourez le [Blog](/blog), ou ouvrez [LinkToPrompt](https://www.linktoprompt.com/en) pour générer un prompt de section maintenant."
      ]
    }
  ],
  "faq": [
    {
      "question": "Comment copier une section d'interface utilisateur d'un site web avec l'IA ?",
      "answer": "Collez une URL publique dans LinkToPrompt, générez un prompt textuel prêt pour l'IA ainsi qu'une capture d'écran complète facultative, supprimez toutes les sections que vous ne reconstruisez pas, et collez le brief réduit dans Cursor, v0, Lovable ou Bolt avec une instruction explicite « implémentez uniquement cette bande ». Joignez la capture d'écran pour un ancrage visuel si disponible."
    },
    {
      "question": "Que signifient « copier l'interface utilisateur » ou « copier l'interface en ligne » ici ?",
      "answer": "Cela signifie générer un prompt IA ciblé sur une section à partir d'une URL de site web public — barre de navigation, section hero, tarifs, pied de page, ou similaire — puis reconstruire cette bande dans votre propre stack. Ce n'est pas un cloneur de pixels en un clic et cela ne confère pas de droits sur les actifs de marque d'une autre entreprise."
    },
    {
      "question": "Qu'est-ce que LinkToPrompt ?",
      "answer": "LinkToPrompt est un outil web gratuit qui transforme n'importe quelle URL de site web public en un prompt textuel prêt pour l'IA (incluant souvent des détails structurés de système de design) ainsi qu'une capture d'écran complète facultative. Aucune connexion n'est requise, et il ne stocke pas les URL, les prompts ou les captures d'écran côté serveur."
    },
    {
      "question": "Puis-je copier une barre de navigation, une section hero, un tableau de prix ou un pied de page séparément ?",
      "answer": "Oui. Traitez chacun comme son propre passage de prompt avec ses propres critères d'acceptation. Mélanger plusieurs bandes dans un premier message recrée généralement un brouillon de page complète et ralentit la révision."
    },
    {
      "question": "LinkToPrompt fournit-il à la fois un prompt et une capture d'écran pour une section ?",
      "answer": "LinkToPrompt renvoie toujours un prompt textuel prêt pour l'IA à partir du HTML public pour la page que vous collez. Une capture d'écran complète est facultative et affichée à côté du prompt lorsque la capture réussit — vous découpez ensuite une section de cette paire. Si la capture d'écran échoue, le prompt textuel fonctionne toujours."
    },
    {
      "question": "Est-ce la même chose que « copier n'importe quelle interface utilisateur » pour une application web entière ?",
      "answer": "Non. Les clones d'applications complètes ou d'écrans entiers sont traités dans le guide de clonage d'applications web. Cet article concerne un composant ou une bande de page à la fois afin que vous obteniez une section réutilisable au lieu d'une mise en page entière."
    },
    {
      "question": "Que faire si la section est manquante de l'extraction HTML ?",
      "answer": "Les sections lourdes en JavaScript peuvent ne pas apparaître dans le HTML initial. Préférez une URL publique plus statique, ou listez manuellement les libellés visibles à partir de la capture d'écran avant de solliciter l'outil de codage."
    },
    {
      "question": "LinkToPrompt est-il gratuit pour ce workflow ?",
      "answer": "Oui. Vous pouvez coller une URL publique sur l'outil de la page d'accueil sans compte. Des limites de débit s'appliquent par IP ; le produit ne stocke pas vos URL, prompts ou captures d'écran côté serveur."
    }
  ]
};

export default translation;
