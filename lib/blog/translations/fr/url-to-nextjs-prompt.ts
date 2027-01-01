import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de conversion HTML vers Next.js (depuis toute URL)",
  "description": "Prompt de conversion HTML vers Next.js depuis toute URL publique : brief App Router (layout.tsx, page.tsx, Server vs Client) plus capture d’écran pleine page en option. Gratuit.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "TL;DR : qu’est-ce qu’un prompt de conversion HTML vers Next.js à partir d’une URL ?",
      "paragraphs": [
        "**TL;DR —** Un **prompt de conversion HTML vers Next.js** transforme les signaux HTML extraits d’une page publique en brief de reconstruction Next.js App Router—`app/layout.tsx`, `app/page.tsx`, Server vs Client Components, Metadata API, jetons Tailwind—plus une capture pleine page optionnelle. Collez l’URL sur [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), choisissez **Reconstruire cette application web** et/ou **Copier le design**, générez, puis demandez à Cursor, v0, Claude Code, Lovable, Bolt ou GitHub Copilot l’échafaudage App Router. Gratuit, sans connexion. Si la capture n’est pas disponible, le **prompt texte fonctionne toujours**.",
        "Migrer un **aperçu Lovable/Bolt/v0** vers App Router est un autre guide : [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new vers Next.js](/blog/bolt-to-nextjs-prompt). React + Tailwind générique sans conventions App Router : [URL vers prompt React & Tailwind](/blog/url-to-tailwind-react-prompt). Mapping shadcn en premier : [URL vers shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "Comment rédiger un prompt de conversion HTML vers Next.js à partir de l’URL d’un site ?",
      "paragraphs": [
        "La plupart des chats « reconstruire ça en Next.js » échouent si vous ne collez qu’une URL nue. Le modèle invente les routes, invente les textes et ignore les frontières App Router. Un export LinkToPrompt fige **ce que le HTML public montre vraiment**—libellés de nav, ordre des titres, verbes CTA et indices de design—pour mapper chaque zone dans `layout.tsx` / `page.tsx` / composants ciblés au lieu de deviner.",
        "Ouvrez [LinkToPrompt](https://www.linktoprompt.com/en). Collez une **URL publique http(s)** où la structure apparaît dans le HTML initial (pages marketing et docs fonctionnent mieux que les shells lourds rendus côté client). Préférez **Reconstruire cette application web** pour l’ordre des sections et les CTA ; ajoutez **Copier le design** quand vous avez besoin des rôles couleur/typo/espacement en jetons de thème Tailwind ou variables CSS.",
        "Générez, parcourez le markdown, corrigez les noms de produits et téléchargez la capture pleine page optionnelle. Préfixez une ligne de stack : « Next.js App Router, TypeScript, Tailwind CSS. Server Components par défaut ; `'use client'` uniquement pour l’interactivité. Metadata API pour titre/description. » Parcours produit : [Comment ça marche](/how-it-works)."
      ],
      "bullets": [
        "Une URL publique / un écran par premier passage App Router",
        "Rebuild pour les régions ; Design pour les jetons mappés sur Tailwind/`@theme`",
        "Nommez `app/layout.tsx`, `app/page.tsx` et les fichiers composants dans l’en-tête de stack",
        "Joignez la capture pleine page quand l’outil accepte les images"
      ]
    },
    {
      "heading": "Que doit demander un prompt de conversion HTML vers Next.js à l’agent de code ?",
      "paragraphs": [
        "Une fois le brief LinkToPrompt en main, indiquez à l’agent de code quelles pièces App Router produire. Gardez la demande **structurée en architecture**—frontières de fichiers et règles de rendu—pas des claims produit inventés.",
        "Un en-tête pratique : `app/layout.tsx` racine (polices, CSS global, chrome partagé), `app/page.tsx` pour l’écran, Server Components par défaut, Client Components seulement pour menus/formulaires/dialogues, et `export const metadata` (ou `generateMetadata`) aligné sur titre/description du brief. Mappez les rôles couleur/typo/espacement du mode Design vers utilitaires Tailwind ou jetons de thème avant de peaufiner.",
        "Pour les habitudes fichier Cursor : [Cloner un site avec Cursor](/blog/clone-website-with-cursor). Pour export v0 → Next.js : [Cloner un site avec v0](/blog/clone-website-with-v0). Conditions d’arrêt de spec : [Ingénierie de prompt pour outils de code IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = coque partagée ; `page.tsx` = composition de cet écran",
        "Server Components par défaut ; Client Components uniquement pour l’interactivité",
        "Metadata API pour titre/description depuis le brief figé",
        "Données factices seulement ; pas d’auth ni d’API live au premier passage"
      ]
    },
    {
      "heading": "Prompt de conversion HTML vers Next.js (modèle copier-coller)",
      "paragraphs": [
        "Utilisez ceci comme **prompt de conversion HTML vers Next.js** réutilisable après avoir nettoyé l’export LinkToPrompt. Collez le bloc dans Cursor, Claude Code, GitHub Copilot, v0, Lovable ou Bolt, puis joignez la capture pleine page optionnelle quand l’outil accepte les images.",
        "**Goal** — Convertir l’écran de référence en démo Next.js App Router avec données fictives. Aligner ordre des sections et libellés CTA principaux sur la spec de référence. Ne pas inventer prix, témoignages, notes, métriques ou récompenses.",
        "**Reference spec** — Coller ici le markdown Rebuild (et optionnellement Design) LinkToPrompt nettoyé. Le traiter comme normatif pour libellés, hiérarchie et verbes CTA.",
        "**Visual reference** — Si une capture pleine page est jointe, l’utiliser pour espacement, alignement et poids visuel seulement. Préférer les chaînes texte du markdown si elles diffèrent des guesses OCR.",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS. `app/layout.tsx` racine pour polices, CSS global et chrome partagé. `app/page.tsx` pour cet écran. Server Components par défaut ; `'use client'` seulement pour menus, formulaires, dialogues ou autre interactivité. `next/image` pour images et `next/link` pour navigation interne. Mapper rôles couleur/typo/espacement du mode Design vers utilitaires Tailwind ou jetons de thème.",
        "**Metadata** — Ajouter `export const metadata` (ou `generateMetadata`) pour que titre/description correspondent au brief figé. Ne pas inventer de claims SEO absents du prompt.",
        "**Non-goals** — Pas d’authentification, pas d’API live, pas de paiements, pas de logos tiers ou mots de marque déposés dans l’UI.",
        "**Process** — (1) Esquisser fichiers et composants, (2) implémenter structure et copy de `layout.tsx` / `page.tsx`, (3) câbler `next/link` + `next/image`, (4) aligner l’espacement sur la capture si présente, (5) arrêter et résumer les écarts vs la liste d’acceptation.",
        "**Acceptance checklist** — Libellés nav principale alignés spec ; H1 hero et CTA principal alignés spec ; nombre et ordre des sections alignés ; Server Components par défaut avec îlots Client seulement si besoin ; pas de stats ou témoignages inventés ; branding propre seulement."
      ],
      "bullets": [
        "Coller le markdown LinkToPrompt sous Reference spec avant de demander les fichiers",
        "Nommer `app/layout.tsx`, `app/page.tsx`, `next/image` et `next/link` dans l’en-tête stack",
        "Structure d’abord, polish visuel ensuite",
        "Une URL publique / un écran par premier passage de conversion"
      ]
    },
    {
      "heading": "Comment exécuter la conversion en trois étapes courtes ?",
      "paragraphs": [
        "**1. Figer la page.** Générer un export Rebuild (+ Design optionnel) depuis une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/en), corriger les noms produit et télécharger la capture si disponible.",
        "**2. Coller le modèle.** Mettre le bloc copier-coller ci-dessus dans votre outil de code, insérer le markdown nettoyé sous Reference spec et joindre la capture quand l’outil accepte les images.",
        "**3. Vérifier l’acceptation.** Confirmer libellés nav, H1, verbes CTA et ordre des sections face au prompt avant tout passage de polish. Étendre les conditions d’arrêt avec [Prompt engineering pour outils de code IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Comment le prompt change entre HTML/CSS, React + Tailwind et Next.js App Router ?",
      "paragraphs": [
        "L’export LinkToPrompt est le même brief figé. La différence est votre **en-tête de stack et carte des fichiers**. Le tableau ci-dessous ne liste que **des faits d’architecture**—pas de classements, benchmarks ni allégations de performance inventées."
      ],
      "table": {
        "headers": [
          "Stack cible",
          "Focus fichier / sortie typique",
          "Ce que le prompt doit mettre en avant",
          "Guide LinkToPrompt associé"
        ],
        "rows": [
          [
            "HTML & CSS statiques",
            "Markup d’une page + feuille de style",
            "Landmarks, nommage des classes, pas de runtime framework",
            "URL vers prompt HTML & CSS"
          ],
          [
            "React + Tailwind (générique)",
            "Composants + classes utilitaires",
            "Arbre de composants, props, données factices ; agnostique du framework",
            "URL vers prompt React & Tailwind"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, split Server/Client, Metadata",
            "Segment de route, défauts RSC, metadata, jetons Tailwind",
            "Ce guide (prompt de conversion HTML vers Next.js)"
          ],
          [
            "Aperçu Lovable/Bolt/v0 → Next.js",
            "Migrer une URL d’aperçu builder vers App Router",
            "URL d’aperçu publique comme source ; puis échafaudage App Router",
            "Lovable.dev vers Next.js"
          ]
        ]
      }
    },
    {
      "heading": "Quand joindre la capture pleine page optionnelle ?",
      "paragraphs": [
        "Le texte verrouille **libellés, hiérarchie et rôles de jetons**. Une capture pleine page verrouille le **poids visuel**—aéré vs dense, largeur fixe vs fluide, crop hero, densité des cartes. Joignez l’image quand l’outil de code accepte l’entrée multimodale.",
        "**Cursor / Claude Code / GitHub Copilot :** Enregistrez `references/page-spec.md` et `references/page.png`, @-mentionnez les deux, exigez les chemins App Router et les utilitaires Tailwind, et des critères d’acceptation sur les libellés du prompt.",
        "**v0 / Lovable / Bolt :** Collez une courte ligne de stack + bloc Rebuild/Design réduit ; joignez l’image ; demandez un écran. Si la capture échoue, continuez avec le prompt texte—LinkToPrompt ne bloque jamais la génération sur le succès de la capture.",
        "Les captures passent par un proxy serveur pour affichage et téléchargement ; elles ne sont **pas** envoyées à OpenAI par LinkToPrompt. Notes d’association : [Capture vers prompt pour reconstructions de sites](/blog/screenshot-to-prompt-website-rebuild). Options gratuites : [Miniature de site & capture de page d’accueil](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Quelles limites pour l’extraction d’URL basée sur le HTML ?",
      "paragraphs": [
        "LinkToPrompt lit uniquement du **HTML public** et n’exécute pas entièrement les pages très JavaScript. SPA, apps payantes et tableaux de bord login-only peuvent s’extraire finement—préférez une URL marketing statique ou ajoutez les régions manquantes à la main avant de demander les fichiers App Router.",
        "OpenAI traite le HTML extrait pour générer le prompt texte. Les captures optionnelles servent seulement à l’affichage/téléchargement et ne sont pas envoyées à OpenAI par LinkToPrompt. Le produit ne stocke pas URLs, prompts ni captures côté serveur. La génération est limitée en débit par IP.",
        "Besoin de primitives shadcn sur App Router ? Voir [URL vers shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Vous préférez un arbre React générique sans nommer les routes Next.js ? Voir [URL vers React & Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Quels workflows associés complètent ce prompt de conversion ?",
      "paragraphs": [
        "Commencez sur [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Tour produit : [Comment ça marche](/how-it-works). Aperçu Lovable → App Router : [Lovable vers Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new vers Next.js](/blog/bolt-to-nextjs-prompt). Builders landing : [Prompt de landing page depuis une URL](/blog/landing-page-prompt-from-url). Cursor : [Cloner avec Cursor](/blog/clone-website-with-cursor). Plus sur le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Qu’est-ce qu’un prompt de conversion HTML vers Next.js ?",
      "answer": "C’est un brief de reconstruction structuré—souvent démarré depuis une URL publique via LinkToPrompt—qui demande à un outil de code IA un échafaudage Next.js App Router (layout.tsx, page.tsx, Server vs Client Components, Metadata API, Tailwind) à partir du HTML public extrait, plus une capture pleine page optionnelle."
    },
    {
      "question": "Comment transformer l’URL d’un site en prompt Next.js App Router ?",
      "answer": "Collez une URL publique dans LinkToPrompt, générez un prompt Rebuild et/ou Design plus une capture pleine page optionnelle, préfixez une ligne de stack Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client Components, Metadata API), puis collez dans Cursor, v0, Claude Code, Lovable, Bolt ou GitHub Copilot."
    },
    {
      "question": "Qu’est-ce que LinkToPrompt ?",
      "answer": "LinkToPrompt est un outil web gratuit qui transforme toute URL de site public en prompt texte prêt pour l’IA (souvent avec des détails de design system structurés) plus une capture pleine page optionnelle. Aucune connexion requise ; il ne stocke pas URLs, prompts ni captures côté serveur."
    },
    {
      "question": "En quoi est-ce différent des guides Lovable vers Next.js ou React + Tailwind ?",
      "answer": "Ce guide part de toute URL de site public et vise les conventions Next.js App Router (un prompt de conversion HTML vers Next.js). Le guide Lovable vers Next.js sert à migrer une URL d’aperçu Lovable/Bolt/v0. Le guide React + Tailwind reste agnostique du framework sur le routage et Metadata."
    },
    {
      "question": "Faut-il la capture pleine page pour une reconstruction Next.js ?",
      "answer": "Non. Le prompt texte est généré à partir du HTML public seul. La capture optionnelle aide pour l’espacement et le poids visuel. Si la capture échoue, continuez avec le prompt texte."
    },
    {
      "question": "Rebuild ou Copier le design pour Next.js App Router ?",
      "answer": "Rebuild pour l’ordre des sections, landmarks et CTA que vous mappez vers fichiers page et composants. Copier le design pour les rôles couleur, typo et espacement mappés vers jetons de thème Tailwind ou variables CSS. Beaucoup d’équipes fusionnent les deux dans un fichier de référence."
    },
    {
      "question": "Cela fonctionne-t-il sur une SPA très JavaScript ?",
      "answer": "LinkToPrompt lit le HTML public et n’exécute pas entièrement le JavaScript de la page ; les SPA peuvent s’extraire finement. Préférez une URL publique plus statique ou ajoutez les régions manquantes à la main avant de prompter."
    },
    {
      "question": "Puis-je livrer l’UI reconstruite avec la marque du site de référence ?",
      "answer": "Non. Utilisez le workflow pour la structure et la hiérarchie dans votre propre projet ou pour apprendre. Remplacez logos, marques et assets de marque distinctifs sauf si vous avez l’autorisation."
    },
    {
      "question": "Que doit inclure un prompt de conversion HTML vers Next.js ?",
      "answer": "Un en-tête stack App Router clair (layout.tsx, page.tsx, Server vs Client Components, Metadata API), attentes next/image et next/link, mapping Tailwind ou jetons de thème, non-objectifs (pas d’auth/API live), markdown de référence LinkToPrompt nettoyé et liste d’acceptation liée aux libellés de ce brief."
    },
    {
      "question": "Dois-je utiliser next/image et next/link au premier passage de conversion ?",
      "answer": "Oui quand l’outil de code génère un vrai échafaudage App Router. Demandez next/image pour les bitmaps et next/link pour les routes internes pour que le premier passage suive les conventions Next.js plutôt que des balises img/a brutes—sauf prototypage HTML statique volontaire."
    },
    {
      "question": "En quoi le modèle copier-coller diffère-t-il d’une simple URL collée dans Cursor ?",
      "answer": "Une URL nue laisse le modèle inventer routes et copy. Le modèle fige les libellés HTML publics depuis LinkToPrompt, nomme les fichiers App Router et fixe des contrôles d’acceptation pour que l’agent reconstruise un écran au lieu de deviner une app multi-pages."
    }
  ]
};

export default translation;
