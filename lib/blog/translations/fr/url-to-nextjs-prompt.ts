import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Invite de conversion HTML en Next.js (gratuite)",
  "description": "Obtenez une invite de conversion HTML vers Next.js à partir de n'importe quelle URL publique (fichiers App Router, serveur contre client, métadonnées), ainsi qu'une capture d'écran facultative d'une page complète. Outil gratuit.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "TL;DR : qu'est-ce qu'une invite de conversion HTML vers Next.js à partir d'une URL ?",
      "paragraphs": [
        "**TL;DR —** Un **HTML to Next.js conversion prompt** transforme les signaux HTML extraits d'une page publique en un mémoire de reconstruction Next.js App Router — `app/layout.tsx`, `app/page.tsx`, serveur vs Client Components, Metadata API, Tailwind jetons — plus une capture d'écran facultative d'une page entière. Collez l'URL dans [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), choisissez **Rebuild this web app** et/ou **Copy the design**, générez, puis demandez Cursor, v0, Claude Code, Lovable, Bolt ou GitHub Copilot pour l'échafaudage App Router. Gratuit, pas de connexion. Si la capture d'écran n'est pas disponible, le **text prompt still works**.",
        "Migrer un **Lovable/Bolt/v0 preview** vers App Router est un guide différent : [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new vers Next.js](/blog/bolt-to-nextjs-prompt). React générique + Tailwind sans conventions App Router : [URL vers React & Tailwind invite](/blog/url-to-tailwind-react-prompt). shadcn-premier mappage : [URL vers shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "Comment écrire une invite de conversion HTML vers Next.js à partir de l'URL d'un site Web ?",
      "paragraphs": [
        "La plupart des discussions « reconstruire ceci dans Next.js » échouent lorsque vous collez uniquement une URL nue. Le modèle invente des itinéraires, invente une copie et saute les limites App Router. Une exportation LinkToPrompt gèle **what the public HTML actually shows** (étiquettes de navigation, ordre de titre, verbes CTA et indices de conception) afin que vous puissiez mapper chaque bande en composants ciblés `layout.tsx` / `page.tsx` / au lieu de deviner.",
        "Ouvrez [LinkToPrompt](https://www.linktoprompt.com/en). Collez un **public http(s) URL** là où la structure apparaît dans le HTML initial (les pages et les documents marketing fonctionnent généralement mieux que les lourds shells rendus par le client). Préférez **Rebuild this web app** pour l'ordre des sections et les CTA ; ajoutez **Copy the design** lorsque vous avez besoin de rôles de couleur/type/espacement à exprimer sous forme de jetons de thème Tailwind ou de variables CSS.",
        "Générez, parcourez la démarque, corrigez les noms de produits et téléchargez la capture d'écran facultative d'une page complète. Ajoutez une ligne de pile : \"Next.js App Router, TypeScript, Tailwind CSS. Préférez Server Components par défaut ; ajoutez `'use client'` uniquement pour l'interactivité. Utilisez le Metadata API pour le titre/la description. \" Flux de produits : [Comment ça marche](/how-it-works)."
      ],
      "bullets": [
        "Une URL publique / un écran par premier passage App Router",
        "Reconstruire pour les régions ; Conception pour les jetons que vous mappez à Tailwind/`@theme`",
        "Nommez `app/layout.tsx`, `app/page.tsx` et les fichiers de composants dans l'en-tête de la pile",
        "Joindre la capture d'écran pleine page lorsque l'outil accepte des images"
      ]
    },
    {
      "heading": "Que devrait demander une invite de conversion HTML vers Next.js à l'agent de codage ?",
      "paragraphs": [
        "Après avoir reçu le brief LinkToPrompt, indiquez à l'agent de codage quelles pièces App Router produire. Gardez la demande **architecture-shaped** (limites des fichiers et règles de rendu) et non les revendications de produits inventées.",
        "Un en-tête pratique ressemble à : racine `app/layout.tsx` (polices, CSS global, chrome partagé), `app/page.tsx` pour l'écran, Server Components par défaut, Client Components uniquement pour les menus/formulaires/boîtes de dialogue, et `export const metadata` (ou `generateMetadata`) aligné sur le titre/la description de la page dans le brief. Mappez les rôles de couleur/type/espacement du mode Conception dans des utilitaires Tailwind ou des jetons de thème avant le polissage.",
        "Pour les habitudes de fichiers Cursor : [Clonez un site Web avec Cursor](/blog/clone-website-with-cursor). Pour l'export v0 → Next.js : [Clonez un site Web avec v0](/blog/clone-website-with-v0). Conditions d'arrêt des spécifications : [Ingénierie rapide pour les outils de codage d'IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = shell partagé ; `page.tsx` = la composition de cet écran",
        "Server Components par défaut ; Client Components pour l'interactivité uniquement",
        "Metadata API pour le titre/description du brief figé",
        "Données fictives uniquement ; pas d'authentification ou d'API en direct au premier passage"
      ]
    },
    {
      "heading": "Invite de conversion HTML vers Next.js (modèle copier-coller)",
      "paragraphs": [
        "Utilisez-le comme un **HTML to Next.js conversion prompt** réutilisable après avoir nettoyé l'exportation LinkToPrompt. Collez le bloc dans Cursor, Claude Code, GitHub Copilot, v0, Lovable ou Bolt, puis joignez la capture d'écran pleine page facultative lorsque l'outil accepte les images.",
        "**Goal** — Convertissez l'écran de référence en une démo Next.js App Router avec des données fictives. Faites correspondre l'ordre des sections et les étiquettes CTA principales de la spécification de référence. N'inventez pas de prix, de témoignages, de notes, de mesures ou de récompenses.",
        "**Reference spec** — Collez ici la démarque nettoyée LinkToPrompt Rebuild (et Design en option). Traitez-le comme normatif pour les étiquettes, la hiérarchie et les verbes CTA.",
        "**Visual reference** — Si une capture d'écran pleine page est jointe, utilisez-la uniquement pour l'espacement, l'alignement et le poids visuel. Préférez les chaînes de texte de la démarque lorsqu'elles ne sont pas d'accord avec les suppositions OCR.",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS. Racine `app/layout.tsx` pour les polices, le CSS global et le chrome partagé. `app/page.tsx` pour cet écran. Préférez Server Components par défaut ; ajoutez `'use client'` uniquement pour les menus, formulaires, boîtes de dialogue ou autre interactivité. Utilisez `next/image` pour les images et `next/link` pour la navigation interne. Mappez les rôles de couleur/type/espacement du mode Conception aux utilitaires Tailwind ou aux jetons de thème.",
        "**Metadata** — Ajoutez `export const metadata` (ou `generateMetadata`) pour que le titre/description corresponde au brief figé. N'inventez pas d'affirmations SEO qui ne figurent pas dans l'invite.",
        "**Non-goals** — Pas d'authentification, pas d'API en direct, pas de paiement, pas de copie de logos tiers ou de marques verbales dans l'interface utilisateur.",
        "**Process** — (1) Décrire les fichiers et les composants, (2) implémenter la structure et la copie `layout.tsx` / `page.tsx`, (3) câbler `next/link` + `next/image`, (4) aligner l'espacement sur la capture d'écran si présente, (5) arrêter et résumer les incohérences par rapport à la liste d'acceptation.",
        "**Acceptance checklist** — Les étiquettes de navigation principales correspondent aux spécifications ; le héros H1 et le CTA principal correspondent aux spécifications ; nombre de sections et correspondance d'ordre ; Server Components par défaut avec les îlots Client uniquement là où c'est nécessaire ; pas de statistiques ou de témoignages inventés ; propre marque uniquement."
      ],
      "bullets": [
        "Collez la démarque LinkToPrompt sous Spécification de référence avant de demander des fichiers",
        "Nommez `app/layout.tsx`, `app/page.tsx`, `next/image` et `next/link` dans l'en-tête de la pile",
        "La structure d’abord, le vernis visuel ensuite",
        "Une URL publique / un écran par première passe de conversion"
      ]
    },
    {
      "heading": "Comment exécuter la conversion en trois étapes courtes ?",
      "paragraphs": [
        "**1. Freeze the page.** Générez une exportation de reconstruction (+ conception facultative) à partir d'une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/en), modifiez les noms de produits et téléchargez la capture d'écran si disponible.",
        "**2. Paste the template.** Placez le bloc copier-coller ci-dessus dans votre outil de codage, insérez la démarque nettoyée sous Spécification de référence et joignez la capture d'écran lorsque l'outil accepte les images.",
        "**3. Check acceptance.** Confirmez les étiquettes de navigation, H1, les verbes CTA et l'ordre des sections par rapport à l'invite avant toute passe de polissage. Développez les conditions d'arrêt avec [Ingénierie rapide pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Invite de conversion HTML en Next.js vs Lovable.dev en Next.js — quel guide ?",
      "paragraphs": [
        "Si vous avez recherché un **HTML to Next.js conversion prompt**, cette page est le bon point de départ : collez **any public website URL** dans [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), figez le HTML public dans un brief de reconstruction (+ capture d'écran pleine page facultative), puis demandez à votre agent de codage un App Router échafaudage (`layout.tsx`, `page.tsx`, serveur vs Client Components, Metadata API).",
        "Si vous avez recherché un chemin **Lovable.dev to Next.js conversion prompt** (ou un aperçu Bolt/v0 → App Router), utilisez plutôt les guides de migration dédiés : [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt) et [Bolt.new vers Next.js](/blog/bolt-to-nextjs-prompt). Ceux-ci partent d'un **builder preview URL** que vous avez déjà publié ; ce guide part d'une URL publique normale de marketing/documents/produit qui n'est pas une exportation Lovable/Bolt/v0.",
        "Dans les deux cas, LinkToPrompt ne lit que **public HTML**, crée l'invite de texte avec OpenAI et peut afficher une capture d'écran facultative qui est **not** envoyée à OpenAI. Rester d'abord à l'intérieur du constructeur ? Voir [Site Web vers Lovable, Bolt ou v0 invite](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Toute URL HTML publique → ce guide d'invite de conversion HTML vers Next.js",
        "Lovable/Bolt/v0 URL d'aperçu → Lovable ou Bolt à Next.js guides",
        "Même outil LinkToPrompt dans tous les cas : coller l'URL → invite (+ capture d'écran facultative)",
        "Gratuit, pas de connexion ; l'invite de texte fonctionne toujours si la capture d'écran échoue"
      ]
    },
    {
      "heading": "Comment HTML/CSS vs React + Tailwind vs Next.js App Router modifie-t-il l'invite ?",
      "paragraphs": [
        "L'export LinkToPrompt est le même brief figé. La différence est votre **stack header and file map**. Le tableau ci-dessous répertorie **architecture facts only** : aucun classement, aucune référence ou aucune allégation de performance inventée."
      ],
      "table": {
        "headers": [
          "Pile cible",
          "Focus fichier/sortie typique",
          "Ce que l'invite doit souligner",
          "Guide LinkToPrompt associé"
        ],
        "rows": [
          [
            "HTML et CSS statiques",
            "Balisage d'une seule page + feuille de style",
            "Points de repère, dénomination des classes, pas de framework d'exécution",
            "URL vers l'invite HTML et CSS"
          ],
          [
            "Réagir + Tailwind (générique)",
            "Composants + classes utilitaires",
            "Arbre de composants, accessoires, données fictives ; indépendant du framework",
            "URL vers React et invite Tailwind"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, répartition serveur/client, métadonnées",
            "Segment de route, valeurs par défaut RSC, métadonnées, jetons Tailwind",
            "Ce guide (invite de conversion HTML vers Next.js)"
          ],
          [
            "Lovable/Bolt/v0 aperçu → Next.js",
            "Migrer une URL d'aperçu de générateur vers App Router",
            "URL d'aperçu public comme source ; puis échafaudage App Router",
            "Lovable.dev à Next.js"
          ]
        ]
      }
    },
    {
      "heading": "Quand devez-vous joindre la capture d’écran facultative pleine page ?",
      "paragraphs": [
        "Verrous de texte **labels, hierarchy, and token roles**. Une capture d'écran pleine page verrouille **visual weight** : aéré ou dense, largeur fixe ou fluide, recadrage du héros, densité de la carte. Joignez l'image lorsque l'outil de codage accepte l'entrée multimodale.",
        "**Cursor / Claude Code / GitHub Copilot:** Enregistrez `references/page-spec.md` et `references/page.png`, @-mentionnez les deux, nécessitent des chemins de fichiers App Router et des utilitaires Tailwind, ainsi que des vérifications d'acceptation par rapport aux étiquettes d'invite.",
        "**v0 / Lovable / Bolt:** Collez une ligne de pile courte + un bloc Rebuild/Design coupé ; joindre l'image ; demandez un écran. Si la capture échoue, continuez avec l'invite de texte : LinkToPrompt ne bloque jamais la génération en cas de réussite de la capture d'écran.",
        "Les captures d'écran sont capturées via un serveur proxy pour être affichées et téléchargées ; ils sont **not** envoyés à OpenAI par LinkToPrompt. Notes d'appariement : [Capture d'écran pour demander la reconstruction du site Web](/blog/screenshot-to-prompt-website-rebuild). Options de capture gratuites : [Vignette du site Web et capture d'écran de la page d'accueil](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Quelles sont les limites de l’extraction d’URL basée sur HTML ?",
      "paragraphs": [
        "LinkToPrompt lit uniquement **public HTML** et n'exécute pas entièrement les pages lourdes en JavaScript. Les SPA, les applications payantes et les tableaux de bord de connexion uniquement peuvent être extraits de manière fine : préférez une URL marketing statique ou ajoutez manuellement les régions manquantes avant de demander les fichiers App Router.",
        "OpenAI traite le contenu HTML extrait pour générer l'invite de texte. Les captures d'écran facultatives sont uniquement destinées à l'affichage/téléchargement et ne sont pas envoyées à OpenAI avant LinkToPrompt. Le produit ne stocke pas les URL, les invites ou les captures d'écran côté serveur. La génération est limitée en débit par IP.",
        "Besoin de primitives shadcn au-dessus de App Router ? Voir [URL vers shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Vous préférez un arbre React générique sans nommer les routes Next.js ? Voir [URL vers React & Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Quels flux de travail associés sont associés à cette invite de conversion ?",
      "paragraphs": [
        "Commencez à [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Visite guidée du produit : [Comment ça marche](/how-it-works). Aperçu du constructeur → App Router : [Lovable à Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new à Next.js](/blog/bolt-to-nextjs-prompt). Générateurs de destinations : [Invite de page de destination à partir d'une URL](/blog/landing-page-prompt-from-url). Cursor : [Clone avec Cursor](/blog/clone-website-with-cursor). En savoir plus sur le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Qu'est-ce qu'une invite de conversion HTML vers Next.js ?",
      "answer": "Il s'agit d'un dossier de reconstruction structuré, généralement lancé à partir d'une URL publique via LinkToPrompt, qui demande à un outil de codage d'IA un échafaudage Next.js App Router (layout.tsx, page.tsx, Server vs Client Components, Metadata API, Tailwind) basé sur le HTML public extrait, plus une capture d'écran facultative d'une page entière."
    },
    {
      "question": "Comment transformer l'URL d'un site Web en une invite Next.js App Router ?",
      "answer": "Collez une URL publique dans LinkToPrompt, générez une invite de reconstruction et/ou de conception ainsi qu'une capture d'écran facultative d'une page entière, ajoutez une ligne de pile Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client Components, Metadata API), puis collez en Cursor, v0, Claude Code, Lovable, Bolt ou GitHub Copilot."
    },
    {
      "question": "Qu'est-ce que LinkToPrompt ?",
      "answer": "LinkToPrompt est un outil Web gratuit qui transforme n'importe quelle URL de site Web public en une invite de texte prête pour l'IA (comprenant souvent des détails structurés du système de conception) plus une capture d'écran facultative d'une page complète. Aucune connexion n'est requise et il ne stocke pas les URL, les invites ou les captures d'écran côté serveur."
    },
    {
      "question": "En quoi est-ce différent des guides Lovable à Next.js ou React + Tailwind ?",
      "answer": "Ce guide part de n'importe quelle URL de site Web public et cible les conventions Next.js App Router (une invite de conversion HTML vers Next.js). Le guide Lovable vers Next.js est spécifiquement destiné à la migration d'une URL d'aperçu Lovable/Bolt/v0. Le guide React + Tailwind reste indépendant du framework en matière de routage et de métadonnées."
    },
    {
      "question": "J'ai recherché une invite de conversion Lovable.dev en Next.js : est-ce la bonne page ?",
      "answer": "Utilisez cette page pour une invite de conversion HTML vers Next.js à partir de n'importe quelle URL de site Web public. Pour une URL d'aperçu Lovable.dev (ou Bolt/v0) que vous avez déjà publiée, utilisez plutôt les guides dédiés Lovable à Next.js ou Bolt à Next.js. Les deux workflows commencent par LinkToPrompt sur l'outil de la page d'accueil."
    },
    {
      "question": "Ai-je besoin de la capture d'écran pleine page pour une reconstruction Next.js ?",
      "answer": "Non. L'invite de texte est générée elle-même à partir du code HTML public. La capture d'écran facultative aide à l'espacement et au poids visuel. Si la capture échoue, continuez avec l'invite de texte."
    },
    {
      "question": "Dois-je utiliser Reconstruire ou Copier la conception pour Next.js App Router ?",
      "answer": "Utilisez Reconstruire pour l’ordre des sections, les points de repère et les CTA que vous mapperez aux fichiers de pages et de composants. Utilisez Copiez la conception pour les rôles de couleur, de type et d'espacement que vous mapperez aux jetons de thème Tailwind ou aux variables CSS. De nombreuses équipes fusionnent les deux dans un seul fichier de référence."
    },
    {
      "question": "Est-ce que cela fonctionnera sur un SPA lourd en JavaScript ?",
      "answer": "LinkToPrompt lit le HTML public et n'exécute pas entièrement la page JavaScript, les SPA peuvent donc l'extraire finement. Préférez une URL publique plus statique ou ajoutez manuellement les régions manquantes avant de demander."
    },
    {
      "question": "Puis-je expédier l’interface utilisateur reconstruite avec la marque du site de référence ?",
      "answer": "Non. Utilisez le workflow pour la structure et la hiérarchie de votre propre projet ou pour l'apprentissage. Remplacez les logos, les marques déposées et les éléments distinctifs de la marque, sauf si vous en avez l'autorisation."
    },
    {
      "question": "Que doit inclure une invite de conversion HTML vers Next.js ?",
      "answer": "Un en-tête de pile App Router clair (layout.tsx, page.tsx, Server vs Client Components, Metadata API), les attentes next/image et next/link, Tailwind ou mappage de jeton de thème, les non-objectifs (pas d'API d'authentification/live), la démarque de référence LinkToPrompt nettoyée et une liste de contrôle d'acceptation liée aux étiquettes dans ce brief."
    },
    {
      "question": "Dois-je utiliser next/image et next/link lors de la première passe de conversion ?",
      "answer": "Oui, lorsque l'outil de codage génère un véritable échafaudage App Router. Demandez next/image pour les ressources bitmap et next/link pour les routes internes afin que le premier passage suive les conventions Next.js au lieu des balises img/a brutes, à moins que vous ne prototypiez intentionnellement du HTML statique uniquement."
    },
    {
      "question": "En quoi le modèle copier-coller est-il différent du simple collage d'une URL dans Cursor ?",
      "answer": "Une simple URL laisse le modèle inventer des itinéraires et copier. Le modèle gèle les étiquettes HTML publiques de LinkToPrompt, nomme les fichiers App Router et définit des contrôles d'acceptation afin que l'agent reconstruise un écran au lieu de deviner une application multipage."
    }
  ]
};

export default translation;
