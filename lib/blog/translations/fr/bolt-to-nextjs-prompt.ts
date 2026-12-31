import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de conversion Bolt.new vers Next.js",
  "description": "Prompt de conversion Bolt.new vers Next.js : collez une URL de prévisualisation publique Bolt dans LinkToPrompt pour obtenir un Markdown prêt pour l'IA + une capture d'écran facultative, puis échafaudez l'App Router.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR : qu'est-ce qu'un prompt de conversion Bolt.new vers Next.js ?",
      "paragraphs": [
        "TL;DR — Un **prompt de conversion Bolt.new vers Next.js** commence par coller votre **URL de prévisualisation publique Bolt** dans [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)). Vous obtenez un bref Markdown prêt pour l'IA de la page visible, plus une **capture d'écran pleine page facultative**. Modifiez-le en ajoutant une ligne de pile Next.js App Router, puis collez-le dans Cursor, Claude Code ou Copilot pour échafauder `app/layout.tsx` / `app/page.tsx`. Gratuit, sans connexion. Si la capture échoue, le **prompt textuel fonctionne toujours**.",
        "Ceci **n'est pas** un exportateur de source Bolt. LinkToPrompt lit le **HTML public**, construit le brief avec OpenAI et laisse la génération de code à votre agent. Article similaire axé sur Lovable : [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt). Reconstruction d'App Router à partir de n'importe quelle URL (pas une migration de constructeur) : [Prompt de conversion HTML vers Next.js](/blog/url-to-nextjs-prompt). Chemin de collage Bolt à l'intérieur du constructeur : [Cloner un site web avec Bolt.new](/blog/clone-website-with-bolt)."
      ]
    },
    {
      "heading": "Quand devriez-vous migrer une prévisualisation Bolt.new vers Next.js App Router ?",
      "paragraphs": [
        "Bolt est excellent pour les prototypes d'interface utilisateur rapides. Les équipes veulent souvent un **dépôt qu'elles possèdent** ensuite : routes App Router, composants partagés, CI et contrôle de déploiement sur Vercel ou ailleurs. Les boutons d'exportation et les options de « téléchargement de code » varient selon le constructeur et le plan ; un **prompt figé en forme de page** reste utile même si vous avez déjà des fichiers générés.",
        "Utilisez ce chemin si vous souhaitez **faire correspondre la prévisualisation Bolt en direct** — ordre des sections, étiquettes, CTA et indices de mise en page — au sein d'une base de code Next.js nouvelle ou existante. Ignorez-le si la démo doit rester uniquement dans Bolt."
      ],
      "bullets": [
        "Vous avez une URL de prévisualisation publique Bolt.new (ou un constructeur similaire)",
        "Vous voulez Next.js App Router + TypeScript + Tailwind comme pile cible",
        "Vous modifierez le prompt avant de demander à un agent d'écrire des fichiers",
        "Vous acceptez que les backends, l'authentification et la logique JS cachée soient hors de portée"
      ]
    },
    {
      "heading": "Comment transformer une URL Bolt.new en prompt de conversion Next.js ?",
      "paragraphs": [
        "**1. Publiez ou ouvrez la prévisualisation.** Utilisez une URL http(s) publique où le contenu important apparaît sans connexion. Les espaces de travail privés et localhost sont hors de portée pour LinkToPrompt.",
        "**2. Générez dans LinkToPrompt.** Ouvrez [/#tool](/#tool), collez l'URL de prévisualisation Bolt, choisissez **Reconstruire cette application web**, définissez l'outil cible sur **Cursor** (ou **générique**), et gardez la capture d'écran facultative activée si vous prévoyez de joindre une image. Générez, puis parcourez rapidement pour détecter les textes d'accroche manquants, les mauvaises étiquettes de navigation ou les pieds de page bruyants.",
        "**3. Modifiez pour Next.js App Router.** Préfixez un court bloc de pile nommant `app/layout.tsx`, `app/page.tsx`, Server Components par défaut, Client Components uniquement pour l'interactivité, Metadata API, TypeScript et Tailwind. Listez les **non-objectifs** : pas d'authentification, données fictives uniquement, pas de statistiques ou de témoignages inventés.",
        "**4. Échafaudez dans votre agent.** En mode agent Cursor, Claude Code ou GitHub Copilot, ouvrez un dépôt App Router vide (ou existant). Collez le prompt nettoyé et joignez la capture d'écran lorsque l'outil accepte les images. Demandez d'abord un plan — routes, composants, données fictives — puis l'implémentation.",
        "**5. Itérez avec des différences de liste de contrôle.** Comparez les étiquettes de navigation et les verbes des CTA au prompt. Répondez avec les incohérences (« La grille de fonctionnalités a trois cartes, pas quatre ») au lieu de « rapprochez-vous ». La structure d'abord ; le polissage visuel ensuite par rapport à la capture d'écran."
      ],
      "bullets": [
        "Un écran Bolt ou une page de destination par première passe App Router",
        "Markdown édité dans le dépôt (par exemple `reference/bolt-preview.md`)",
        "Capture d'écran facultative ; le prompt textuel est requis",
        "Critères d'acceptation avant les passes de polissage"
      ]
    },
    {
      "heading": "À quoi ressemble un modèle de prompt Bolt.new → Next.js copiable ?",
      "paragraphs": [
        "Après avoir généré et épuré l'exportation LinkToPrompt, collez un en-tête comme celui-ci au-dessus des sections de reconstruction, puis mentionnez le fichier dans votre agent :"
      ],
      "bullets": [
        "Objectif : Reconstruire cette prévisualisation publique Bolt en tant que Next.js App Router + Tailwind ; données fictives uniquement",
        "Pile : TypeScript ; `app/layout.tsx` (polices, CSS global, chrome) ; `app/page.tsx` pour cet écran ; Server Components par défaut ; `'use client'` uniquement pour les menus/formulaires/dialogues ; Metadata API pour le titre/description de ce brief",
        "Non-objectifs : authentification, paiements, API réelles, CMS, animation au pixel près, témoignages ou métriques inventés",
        "Référence : collez les bandes de reconstruction LinkToPrompt (navigation, hero, sections, CTA, pied de page) sous `## Reference spec`",
        "Tokens : rôles de couleurs primaire/secondaire et familles de polices si présents ; sinon, notez les inconnues",
        "Acceptation : l'ordre des sections correspond ; les chaînes H1 et CTA primaires correspondent ; pas de statistiques inventées"
      ]
    },
    {
      "heading": "En quoi Bolt → Next.js est-il différent de Lovable → Next.js ou HTML → Next.js ?",
      "paragraphs": [
        "L'exportation LinkToPrompt est le même type de brief figé. La différence réside dans **l'URL de départ** et la manière dont vous formulez la migration. Traitez uniquement les faits — pas de classements."
      ],
      "table": {
        "headers": [
          "Guide",
          "URL source typique",
          "Demande principale",
          "Article connexe"
        ],
        "rows": [
          [
            "Bolt.new → Next.js",
            "URL de prévisualisation / déploiement publique Bolt",
            "Migrer la prévisualisation du constructeur vers un dépôt App Router que vous possédez",
            "Ce guide"
          ],
          [
            "Lovable.dev → Next.js",
            "URL de prévisualisation publique Lovable",
            "Même modèle de migration ; formulation axée sur Lovable",
            "Lovable.dev vers Next.js"
          ],
          [
            "HTML → Next.js (n'importe quelle URL)",
            "N'importe quelle URL publique de marketing/docs",
            "Brief de reconstruction App Router à partir de HTML public (non spécifique au constructeur)",
            "Prompt de conversion HTML vers Next.js"
          ],
          [
            "Cloner dans Bolt",
            "URL de site concurrent ou de référence",
            "Rester dans Bolt.new et y reconstruire des sections",
            "Cloner un site web avec Bolt.new"
          ]
        ]
      }
    },
    {
      "heading": "Quelles sont les limites honnêtes de ce flux de travail de conversion ?",
      "paragraphs": [
        "LinkToPrompt décrit la **page publique visible**. Il **n'exporte pas** la source du projet Bolt, les actions de serveur, les schémas de base de données ou la configuration propriétaire du constructeur. Il **n'exécute pas** entièrement les shells lourds en JavaScript ; les SPA peuvent être extraites de manière superficielle — préférez une URL de marketing ou de documentation, ou ajoutez les régions manquantes à la main.",
        "La capture d'écran pleine page facultative n'est qu'une base visuelle. Les captures d'écran ne sont **pas** envoyées à OpenAI par LinkToPrompt ; OpenAI traite le contenu HTML extrait pour le prompt textuel. LinkToPrompt ne stocke pas les URL, les prompts ou les captures d'écran côté serveur.",
        "Le droit d'auteur, les marques déposées et l'habillage commercial s'appliquent toujours. Reconstruisez avec votre propre identité de produit, sauf si vous avez les droits sur l'interface utilisateur et le contenu de référence."
      ]
    },
    {
      "heading": "Quels flux de travail connexes s'associent à un prompt Bolt vers Next.js ?",
      "paragraphs": [
        "Commencez par [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Article similaire axé sur Lovable : [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt). App Router pour n'importe quelle URL : [HTML vers Next.js](/blog/url-to-nextjs-prompt). Rester dans Bolt : [Cloner avec Bolt.new](/blog/clone-website-with-bolt). Habitudes de Cursor : [Cloner avec Cursor](/blog/clone-website-with-cursor). Conditions d'arrêt des spécifications : [Ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Plus sur le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Qu'est-ce qu'un prompt de conversion Bolt.new vers Next.js ?",
      "answer": "C'est un bref Markdown prêt pour l'IA d'une page de prévisualisation publique Bolt — généré en collant l'URL en direct dans LinkToPrompt — plus une capture d'écran pleine page facultative. Vous collez ce brief dans Cursor ou un autre agent et lui demandez d'échafauder Next.js App Router + Tailwind. Ce n'est pas un téléchargement de la source privée de Bolt."
    },
    {
      "question": "Comment obtenir un prompt de conversion Bolt vers Next.js ?",
      "answer": "Publiez ou ouvrez l'URL de prévisualisation publique Bolt, collez-la dans LinkToPrompt en mode Reconstruire, copiez le Markdown, préfixez une ligne de pile Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client, Metadata API), puis collez dans Cursor, Claude Code ou Copilot et demandez un plan avant les fichiers."
    },
    {
      "question": "LinkToPrompt peut-il exporter mon code source Bolt.new ?",
      "answer": "Non. Il récupère le HTML public et génère un prompt textuel prêt pour l'IA (plus une capture d'écran pleine page facultative). Votre agent de codage utilise ce brief pour échafauder Next.js — il ne reçoit pas les fichiers de projet privés du constructeur."
    },
    {
      "question": "La capture d'écran doit-elle réussir pour convertir Bolt en Next.js ?",
      "answer": "Non. Le prompt textuel est généré indépendamment. Joignez la capture d'écran pleine page lorsqu'elle est disponible pour l'espacement et le poids visuel ; si la capture échoue, continuez avec le markdown et notez vous-même les lacunes visuelles."
    },
    {
      "question": "En quoi cela diffère-t-il des guides Lovable vers Next.js ou HTML vers Next.js ?",
      "answer": "Ce guide part d'une URL de prévisualisation Bolt.new et cible la migration vers App Router. Le guide Lovable est axé sur Lovable avec la même idée. Le guide HTML vers Next.js est destiné à toute URL de site web public lorsque vous ne migrez pas une prévisualisation de constructeur spécifique."
    },
    {
      "question": "Cela recréera-t-il l'authentification, les bases de données ou les routes API de Bolt ?",
      "answer": "Non. Le prompt décrit ce qui est visible sur la page publique. Listez les non-objectifs (pas d'authentification, données fictives uniquement) afin que l'agent n'invente pas un demi-backend. Connectez les données réelles lors d'une passe ultérieure."
    },
    {
      "question": "Cela fonctionne-t-il aussi pour les prévisualisations Lovable et v0 ?",
      "answer": "Oui. Toute URL de prévisualisation publique peut être collée de la même manière. Préférez le guide spécifique à Lovable lorsque votre formulation et vos mots-clés sont axés sur Lovable ; utilisez ce guide lorsque Bolt.new est la source."
    }
  ]
};

export default translation;
