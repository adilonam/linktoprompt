import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de clonage d’application web : modèle copier-coller pour cloner n’importe quel site",
  "description": "Un modèle réutilisable de prompt de clonage d’application web—objectif, mise en page, composants, tokens, stack, contraintes—et comment le remplir à partir d’une URL avec LinkToPrompt.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Ce qu’est vraiment un « clone prompt »",
      "paragraphs": [
        "Un **clone prompt** est un brief structuré qui indique à un outil de codage IA quoi reconstruire : l’objectif, les pages ou sections, la mise en page, les composants, les design tokens, les interactions, la pile technique et les contraintes strictes. Sans ce squelette, « clone cette application web » produit souvent un tableau de bord générique—mauvaises étiquettes, métriques inventées et cartes violettes par défaut.",
        "Ce guide vous donne un **modèle de prompt de clonage d’application web à copier-coller** réutilisable pour toute page de référence publique. Remplissez les blancs à partir d’un vrai site avec [LinkToPrompt](https://www.linktoprompt.com/) (ou [l’outil sur la page d’accueil](/#tool)) : collez une URL publique, générez un prompt texte prêt pour l’IA et téléchargez éventuellement une capture pleine page. Adaptez ensuite le même modèle rempli pour Cursor, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt, ChatGPT ou Claude.",
        "Il diffère volontairement de nos playbooks par outil. Pour les limites de fichiers et @-mentions dans Cursor, voir [Comment cloner un site web avec Cursor](/blog/clone-website-with-cursor). Pour le mode agent GitHub Copilot, voir [Comment cloner un site web avec GitHub Copilot](/blog/clone-website-with-github-copilot). Pour Claude Code ou Windsurf, voir [Comment cloner un site web avec Claude Code](/blog/clone-website-with-claude-code). Pour Windsurf ou Replit Agent, voir [Cloner un site web avec Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Pour l’itération UI multi-outils, voir [Prompt de clonage d’application web : copier toute UI avec l’IA](/blog/clone-web-app-ui-with-ai). Vous préférez une analyse structurelle avant de remplir ? Voir [Comment reverse-engineer un site web avec l’IA](/blog/reverse-engineer-website-with-ai). Convertir un aperçu Lovable/Bolt/v0 en Next.js ? Voir [Lovable.dev vers Next.js : workflow de prompts IA](/blog/lovable-to-nextjs-prompt). Associez le modèle rempli à [Prompt engineering pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools) et parcourez le [Blog](/blog)."
      ]
    },
    {
      "heading": "Copier-coller : modèle de prompt de clonage d’application web",
      "paragraphs": [
        "Créez un `clone-prompt.md` (ou collez dans le chat) avec ces **titres exacts** dans l’ordre. Remplacez les indications sous chaque titre par des détails de votre page de référence. Les modèles suivent des titres stables plus fidèlement que la prose libre.",
        "**Goal** — Une phrase : quel écran vous reconstruisez et pourquoi (exemple : reconstruire la page tarifs publique en démo Next.js statique avec données fictives).",
        "**Pages / sections (in order)** — Liste numérotée de haut en bas : libellés header/nav ; hero (titre, sous-texte, CTA primaire et secondaire) ; chaque bande de contenu ; colonnes de pied utiles.",
        "**Layout** — Viewport cible (par ex. desktop-first à 1280px), grille ou largeur max du contenu, hiérarchie visuelle (primaire vs secondaire), rythme d’espacement (par ex. base 8px).",
        "**Components** — Nommez chaque bloc avec props ou champs, variantes, formes répétées carte/liste, champs de formulaire avec indices de validation et libellés d’envoi.",
        "**Design tokens** — Hex primaire et accent, couleurs de surface, familles de polices par rôle (display / body / mono), rayon, bordures, notes d’ombre.",
        "**Interactions** — Seulement le nécessaire (hover, modal, accordéon, onglets). Listez les non-objectifs à côté (pas d’auth, pas d’API live, pas de paiements).",
        "**Tech stack** — Framework, langage, style et gestionnaire de paquets souhaités en sortie.",
        "**Constraints** — Respecter l’ordre des sections et les libellés CTA de ce brief ; ne pas inventer tarifs, témoignages, notes ou métriques ; données fictives uniquement avec fixtures nommées ; votre propre marque—ne pas diffuser des marques tierces ; terminer par trois à cinq cases d’acceptation vérifiables.",
        "Les sections vides invitent aux hallucinations. Si un token ou une interaction est inconnu, écrivez « unknown — leave simple » au lieu de supprimer le titre."
      ],
      "bullets": [
        "Objectif d’abord : un écran ou un flux par passe de clonage",
        "Sections listées dans l’ordre du scroll battent un vague « faites pareil »",
        "Tokens et stack en lignes courtes copiables dans les fichiers de thème",
        "Contraintes et critères d’acceptation évitent les refactors sans fin"
      ]
    },
    {
      "heading": "Remplir le modèle depuis une vraie page avec LinkToPrompt",
      "paragraphs": [
        "Ouvrez [/#tool](/#tool). Collez une **URL publique http(s)** où le texte important apparaît dans le HTML initial—pages marketing et docs s’extraient souvent mieux que les shells lourds côté client.",
        "Choisissez **Rebuild this web app** pour l’ordre des sections, les CTA et les régions de composants. Lancez **Copy the design** sur la même URL pour couleurs, typo et espacement. Définissez l’outil cible sur le builder où vous collerez (Cursor, v0, Lovable, Bolt, ChatGPT, Claude ou generic). Gardez la capture pleine page optionnelle si vous joignez une référence visuelle.",
        "Générez, puis **éditez** le markdown avant qu’il ne devienne le remplissage du modèle : corrigez les noms produit, supprimez le bruit du méga-menu, marquez les régions à ignorer. Mappez la sortie Rebuild vers **Pages / sections**, **Layout**, **Components** et **Interactions**. Mappez la sortie Design vers **Design tokens**. Rédigez vous-même **Goal**, **Tech stack** et **Constraints**—l’extracteur ne connaît pas vos règles de dépôt.",
        "Téléchargez la capture quand elle apparaît et gardez-la à côté de `clone-prompt.md`. LinkToPrompt génère le prompt texte avec OpenAI à partir du HTML public ; la capture est un ancrage visuel optionnel et n’est pas envoyée à OpenAI par LinkToPrompt. Si la capture échoue, le **prompt texte fonctionne toujours**—comblez les lacunes visuelles à la main. Options gratuites : [Capture pleine page gratuite depuis toute URL](/blog/full-page-website-screenshot-free) ; pourquoi la paire compte : [Capture vers prompt pour reconstructions de sites](/blog/screenshot-to-prompt-website-rebuild)."
      ],
      "bullets": [
        "Une URL de référence publique par première passe de clonage",
        "Rebuild pour la structure ; Design pour les tokens ; fusion manuelle dans le modèle",
        "Objectif, stack et non-objectifs rédigés par vous",
        "Capture optionnelle ; le texte édité fait foi pour les libellés"
      ]
    },
    {
      "heading": "Adapter le modèle rempli par outil",
      "paragraphs": [
        "**Cursor :** Préfixez les limites de fichiers (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Demandez un court plan, puis l’implémentation. @-mentionnez `clone-prompt.md` et joignez la capture si le chat accepte les images. Suivez chirurgicalement en citant les titres du modèle. Détails : [cloner un site web avec Cursor](/blog/clone-website-with-cursor).",
        "**v0 :** Réduisez aux bandes d’une génération (hero + une grille). Gardez **Design tokens** en tête. v0 comme accélérateur de layout ; exportez vers votre dépôt pour responsive et a11y.",
        "**Lovable / Bolt :** Menez avec le langage produit de **Goal** et **Components** (nom d’écran, champs, lignes fictives). Collez le modèle rempli complet, joignez la capture si permis, désactivez auth/paiements dans **Constraints**. Étapes : [site web vers Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**ChatGPT / Claude :** Utilisez le modèle d’abord comme contexte d’analyse ou de réécriture (« résumer l’IA », « brouillon de layout alternatif original ») avant toute demande de code. Les exports mode contexte LinkToPrompt conviennent ; voir [Site web vers prompt pour ChatGPT et Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Sur tous les outils, séparez les **passes structure** des **passes visuelles** : d’abord ordre des sections et chaînes CTA, puis espacement et couleur face à la capture. Affinez les conditions d’arrêt avec [Prompt engineering pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Droits d’auteur et marques : reconstruisez votre propre design",
      "paragraphs": [
        "Un clone prompt aide à **apprendre et prototyper**. Le droit d’auteur, les marques et le trade dress s’appliquent aux designs distinctifs, logos, textes et actifs de marque. Ne publiez pas les marques, le marketing mot pour mot ni une UI produit trompeusement similaire d’une autre entreprise comme la vôtre.",
        "Règle pratique : utilisez la référence pour la mise en page et la décomposition de composants, puis **remplacez l’identité**—nom, logo, couleurs, ton—par la vôtre avant toute mise en public ou livraison client. Inventez de préférence des textes de section originaux quand l’exercice est « construire une architecture d’information similaire », pas « reproduire cette marque ».",
        "LinkToPrompt n’accorde aucun droit sur les sites que vous récupérez. Il ne lit que du HTML public (avec protections SSRF), n’exécute pas pleinement les pages lourdes en JavaScript et ne stocke pas URLs, prompts ni captures côté serveur. Respectez les conditions du site de référence."
      ]
    },
    {
      "heading": "Checklist rapide avant Generate dans le builder",
      "paragraphs": [
        "Vérifiez que le **Goal** du modèle nomme un écran. Que **Pages / sections** correspondent à l’export LinkToPrompt nettoyé dans l’ordre. Que **Constraints** interdisent la preuve sociale inventée. Que la pile technique correspond au dépôt que vous ouvrirez.",
        "Si l’extraction semble maigre, passez à une URL publique plus statique ou ajoutez des notes manuelles—voir [Transformer un site web en prompt IA](/blog/turn-website-into-ai-prompt). Collez ensuite le clone prompt rempli—pas une URL nue—dans votre outil IA. Pour boutiques Bolt/Lovable : [Reconstruire une boutique en ligne avec Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Mode agent Copilot : [Cloner un site web avec GitHub Copilot](/blog/clone-website-with-github-copilot). Conditions d’arrêt : [Prompt engineering pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Modèle rempli sauvegardé en fichier réutilisable et diffable",
        "Capture sauvegardée à côté si disponible",
        "Cases d’acceptation sans « c’est joli » subjectif",
        "Plan de marque propre avant toute mise en public"
      ]
    }
  ],
  "faq": [
    {
      "question": "Qu’est-ce qu’un prompt de clonage d’application web ?",
      "answer": "C’est un brief structuré—objectif, sections, mise en page, composants, design tokens, interactions, stack et contraintes—qu’un outil de codage IA peut suivre pour reconstruire un écran. Un modèle réutilisable garde ces titres cohérents entre projets."
    },
    {
      "question": "Comment remplir un clone prompt depuis un site en ligne ?",
      "answer": "Collez une URL publique dans LinkToPrompt, utilisez Rebuild (et optionnellement Design), éditez l’export, puis mappez sections et tokens dans le modèle. Ajoutez votre objectif, stack et non-objectifs. Téléchargez la capture pleine page optionnelle pour référence visuelle."
    },
    {
      "question": "La capture doit-elle réussir ?",
      "answer": "Non. LinkToPrompt génère le prompt texte même si la capture est indisponible. Continuez avec le texte édité et notez vous-même les lacunes visuelles."
    },
    {
      "question": "Puis-je utiliser le même clone prompt dans Cursor, v0, Lovable et Bolt ?",
      "answer": "Oui. Gardez le même modèle rempli comme source de vérité. Adaptez le préambule : chemins de fichiers pour Cursor, bandes réduites pour v0, langage produit/écran pour Lovable et Bolt."
    },
    {
      "question": "Est-il légal de cloner l’UI d’une autre application web ?",
      "answer": "Les pages publiques peuvent inspirer l’apprentissage et les prototypes privés, mais droit d’auteur, marques et trade dress s’appliquent toujours. Reconstruisez avec votre marque et ne faites pas passer l’identité d’une autre entreprise pour la vôtre sans permission."
    }
  ]
};

export default translation;