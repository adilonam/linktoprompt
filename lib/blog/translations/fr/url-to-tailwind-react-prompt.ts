import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL de site web vers du code React & Tailwind (Prompt IA + Capture d'écran)",
  "description": "Transformez n'importe quelle URL de site web public en React / Next.js + Tailwind CSS avec un prompt prêt pour l'IA et une capture d'écran pleine page optionnelle — puis collez-le dans Cursor, v0, Lovable, Bolt, ChatGPT ou Claude.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Réponse courte : URL → Prompt React + Tailwind (+ capture d'écran)",
      "paragraphs": [
        "Pour transformer une **URL de site web public en React / Next.js + Tailwind CSS** avec l'IA, collez l'URL dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [l'outil de la page d'accueil](/#tool)). Vous obtenez un **prompt textuel** prêt pour l'IA qui fige la structure, les étiquettes et les indices de mise en page du HTML public, ainsi qu'une **capture d'écran pleine page optionnelle**. Collez les deux dans Cursor, v0, Lovable, Bolt, ChatGPT ou Claude et demandez une reconstruction **React + Tailwind** — composants, classes utilitaires et données fictives — et non un vague « fais-moi ça en Tailwind ».",
        "Utilisez **Copier le design** lorsque vous avez principalement besoin des couleurs, des rôles de typographie et du rythme d'espacement. Utilisez **Reconstruire cette application web** lorsque vous avez besoin de l'ordre des sections, des CTA et des régions de composants. Si la capture d'écran n'est pas disponible, le **prompt textuel fonctionne toujours**.",
        "Focus sur les tokens de design : [Copier les couleurs et les polices d'un site web avec l'IA](/blog/copy-website-design-system-ai). Transferts de constructeur : [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt). Discipline des spécifications : [Ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Chemin de l'agent Copilot : [Cloner un site web avec GitHub Copilot](/blog/clone-website-with-github-copilot). Parcourez d'autres guides sur le [Blog](/blog)."
      ]
    },
    {
      "heading": "Pourquoi « convertir cette URL en Tailwind » échoue sans un brief figé",
      "paragraphs": [
        "La plupart des outils de codage ne peuvent pas explorer de manière fiable une page en direct au milieu d'une conversation. Une URL nue ou « convertir ce site en React + Tailwind » produit des grilles de cartes génériques, des statistiques inventées et des noms de classes qui ignorent la hiérarchie de référence. Une exportation LinkToPrompt fige **ce que le HTML public montre réellement** — étiquettes de navigation, ordre des sections, verbes des boutons — afin que votre ligne de pile (« Next.js App Router, TypeScript, Tailwind CSS ») ait quelque chose de concret à mapper.",
        "La capture d'écran pleine page optionnelle ancre le poids visuel : dense ou aéré, carte ou mise en page ouverte, recadrage du héros. Associez le texte (étiquettes et hiérarchie) à l'image (espacement et apparence). Comment LinkToPrompt fonctionne de bout en bout : [Comment ça marche](/how-it-works).",
        "Limites honnêtes : LinkToPrompt ne lit que le **HTML public** et n'exécute pas entièrement les applications lourdes en JavaScript ; il ne stocke pas les URL, les prompts ou les captures d'écran côté serveur ; OpenAI traite le contenu extrait pour le prompt textuel ; les captures d'écran ne sont pas envoyées à OpenAI par LinkToPrompt."
      ],
      "bullets": [
        "Une URL publique / un écran par première passe React + Tailwind",
        "Markdown LinkToPrompt édité comme preuve ; votre pile au-dessus",
        "Capture d'écran pleine page optionnelle pour l'espacement et le poids visuel",
        "Remplacez les logos, marques déposées et l'image de marque distinctive de tiers avant de livrer"
      ]
    },
    {
      "heading": "Étape par étape : URL publique → Prompt React + Tailwind + capture d'écran",
      "paragraphs": [
        "**1. Choisissez un écran public.** Préférez une URL de marketing, de documentation ou de page d'atterrissage où les titres et les CTA apparaissent dans le HTML initial. Les shells lourds rendus côté client peuvent extraire peu de contenu.",
        "**2. Générez dans LinkToPrompt.** Ouvrez [/#tool](/#tool). Mode : **Reconstruire cette application web** pour les régions et les CTA, et/ou **Copier le design** pour les rôles de couleur/type que vous exprimerez comme tokens Tailwind ou variables CSS. Cible : **Cursor**, **v0**, **Lovable**, **Bolt**, **ChatGPT**, **Claude**, ou **générique**. Gardez la capture d'écran optionnelle activée.",
        "**3. Modifiez en un brief React + Tailwind.** Préfixez les lignes de pile : « Next.js App Router, TypeScript, Tailwind CSS v4 (ou votre version), pnpm. » Nommez les limites de fichiers (`app/page.tsx`, `components/hero.tsx`). Listez les **non-objectifs** (pas d'authentification, données fictives uniquement). Téléchargez la capture d'écran lorsqu'elle apparaît.",
        "**4. Collez dans votre outil IA.** Joignez la capture d'écran lorsque l'outil accepte les images. Demandez d'abord un plan de composants court, puis l'implémentation. Itérez avec des listes de contrôle (« la chaîne H1 correspond au prompt », « le verbe du CTA principal est inchangé », « les classes utilitaires correspondent aux notes d'espacement ») plutôt que « rends-le plus joli »."
      ]
    },
    {
      "heading": "Mode Reconstruire vs Design pour React + Tailwind",
      "paragraphs": [
        "**Reconstruire** fige l'ordre des sections, les régions imbriquées et les chaînes de CTA — idéal lorsque vous mapperez chaque bande à un composant React. **Design** inventorie les couleurs, les rôles de police, le rayon et le rythme d'espacement — idéal lorsque vous définirez des tokens de thème Tailwind ou des variables `@theme` avant de coder l'interface utilisateur.",
        "De nombreuses équipes fusionnent les deux exportations en un seul fichier `references/page-spec.md` : les sections Reconstruire sous « IA », Design sous « Tokens », puis un en-tête de pile d'une ligne. Si vous n'avez besoin que d'une seule bande (barre de navigation ou héros), extrayez-la d'abord avec [Copier une section d'interface utilisateur de n'importe quel site web avec l'IA](/blog/copy-ui-section-from-website-ai)."
      ]
    },
    {
      "heading": "Associez le prompt textuel à la capture d'écran dans chaque outil",
      "paragraphs": [
        "**Cursor :** Enregistrez `references/page-spec.md` et `references/page.png`, @-mentionnez les deux, exigez des classes utilitaires Tailwind (ou des classes de tokens) et des composants nommés. Vérifications d'acceptation par rapport aux étiquettes du prompt.",
        "**v0 :** Collez une courte ligne de pile + un bloc Reconstruire/Design élagué ; joignez l'image ; demandez une exportation d'écran que vous pouvez déposer dans un dépôt Next.js.",
        "**Lovable / Bolt :** Commencez par « écran unique, UI utilitaire de style React + Tailwind, données fictives uniquement. » Joignez l'image lorsqu'elle est disponible. Déplacer un aperçu dans App Router plus tard : [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt).",
        "**ChatGPT / Claude :** Collez le markdown nettoyé ; joignez la capture d'écran si le chat prend en charge les images. Demandez l'arborescence des composants + la stratégie de classes Tailwind avant les dumps de fichiers complets. Conditions d'arrêt des spécifications : [Ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Mises en garde avant de livrer la reconstruction",
      "paragraphs": [
        "L'extraction ne concerne que le **HTML public** — les SPA et les applications authentifiées peuvent donner des briefs minces ; ajoutez les régions manquantes manuellement. Remplacez toujours le **texte et l'image de marque de tiers** avant tout déploiement public. La **capture d'écran est optionnelle** ; ne bloquez jamais en cas d'échec de capture.",
        "N'inventez pas de témoignages, de métriques ou de récompenses. Préférez régénérer à partir de LinkToPrompt lorsque la référence en direct change plutôt que d'empiler des tours de chat contradictoires. Plus de transferts d'agents : [Cloner avec GitHub Copilot](/blog/clone-website-with-github-copilot). Ouvrez [LinkToPrompt](https://www.linktoprompt.com/) ou [/#tool](/#tool) pour générer un prompt React + Tailwind maintenant."
      ]
    }
  ],
  "faq": [
    {
      "question": "Comment convertir une URL de site web en React et Tailwind avec l'IA ?",
      "answer": "Collez une URL publique dans LinkToPrompt, générez un prompt Reconstruire et/ou Design ainsi qu'une capture d'écran pleine page optionnelle, préfixez votre pile Next.js + Tailwind et les limites de fichiers, puis collez dans Cursor, v0, Lovable, Bolt, ChatGPT ou Claude et itérez en utilisant des listes de contrôle d'étiquettes."
    },
    {
      "question": "Dois-je utiliser Reconstruire ou Copier le design pour le code Tailwind ?",
      "answer": "Utilisez Reconstruire pour l'ordre des sections, les composants et les CTA. Utilisez Copier le design pour les couleurs, les rôles de typographie et l'espacement que vous mapperez aux tokens de thème Tailwind. De nombreuses équipes fusionnent les deux en un seul fichier de référence."
    },
    {
      "question": "Ai-je besoin de la capture d'écran pleine page pour générer du code React + Tailwind ?",
      "answer": "Non. Le prompt textuel est généré à partir du HTML public seul. La capture d'écran optionnelle aide avec l'espacement et le poids visuel. Si la capture échoue, continuez avec le prompt textuel."
    },
    {
      "question": "Cela fonctionnera-t-il sur une SPA lourde en JavaScript ?",
      "answer": "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, de sorte que les SPA peuvent extraire peu de contenu. Préférez une URL publique plus statique ou ajoutez manuellement les régions manquantes avant de prompter."
    },
    {
      "question": "Puis-je livrer l'interface utilisateur reconstruite avec l'image de marque du site de référence ?",
      "answer": "Non. Utilisez le flux de travail pour la structure et la hiérarchie pour votre propre projet ou pour l'apprentissage. Remplacez les logos, marques déposées et éléments de marque distinctifs, sauf si vous avez l'autorisation."
    }
  ]
};

export default translation;
