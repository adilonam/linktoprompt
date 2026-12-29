import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL vers Markdown et prompt de contexte IA (+ capture)",
  description:
    "Transformez toute URL publique en Markdown et contexte IA pour ChatGPT, Claude ou Cursor—plus une capture pleine page optionnelle. Gratuit, sans connexion.",
  readingTime: "10 min",
  sections: [
    {
      heading: "En bref : URL publique → contexte Markdown IA + capture optionnelle",
      paragraphs: [
        "**En bref :** Collez toute URL publique dans [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), choisissez **Page comme contexte**, générez, puis **Télécharger en Markdown**. Vous obtenez un contexte propre, prêt pour les LLM, pour ChatGPT, Claude ou Cursor—plus une capture pleine page optionnelle. Gratuit, sans connexion. Si la capture échoue, le **prompt texte fonctionne toujours**.",
        "**LinkToPrompt** est un outil web gratuit qui transforme une URL publique en prompt texte prêt pour l’IA à partir du HTML public extrait (via OpenAI), avec une capture pleine page optionnelle à afficher ou télécharger. Il ne stocke pas URLs, prompts ni captures côté serveur et n’exécute pas entièrement les SPA lourdes en JavaScript.",
        "Astuces de collage pour le chat : [Site web vers prompt ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Vue d’ensemble URL→prompt : [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt). Spécification produit d’abord : [Site web vers prompt PRD](/blog/website-to-prd-prompt).",
      ],
    },
    {
      heading: "Comment transformer une URL de site en contexte Markdown IA ?",
      paragraphs: [
        "Ouvrez [LinkToPrompt](https://www.linktoprompt.com/en). Collez une **URL publique http(s)** où le copy important apparaît dans le HTML initial—docs, articles et pages marketing produit fonctionnent en général mieux que les shells rendus côté client.",
        "Réglez le mode sur **Page comme contexte** quand vous voulez analyse, résumé, comparaison ou Q&R ancrées—pas une reconstruction d’UI. Choisissez l’outil cible (**ChatGPT**, **Claude**, **Cursor** ou **generic**) et une langue de sortie. Laissez la capture optionnelle activée si vous prévoyez d’attacher une référence visuelle.",
        "Générez, parcourez le markdown pour sections manquantes ou pieds de page bruyants, puis **Télécharger en Markdown** (ou copier). Collez dans ChatGPT, Claude ou Cursor avec une courte ligne de tâche : « Utiliser uniquement ce contexte de page ; citer les titres ; indiquer quand une information manque. » Joignez la capture quand le chat accepte les images.",
      ],
      bullets: [
        "Une URL publique par premier passage Contexte",
        "Mode : Page comme contexte (pas Reconstruire/Design sauf si vous codez ensuite)",
        "Télécharger en Markdown pour un fichier de référence réutilisable",
        "Capture optionnelle ; le prompt texte est le livrable principal",
      ],
    },
    {
      heading:
        "Page comme contexte vs Copier le design vs Reconstruire cette web app ?",
      paragraphs: [
        "LinkToPrompt propose quatre modes. Le tableau ci-dessous liste des **différences de processus vérifiables**—ce que chaque mode optimise—pas des classements de qualité ni des benchmarks inventés.",
      ],
      table: {
        headers: [
          "Mode",
          "Idéal pour",
          "Focus typique de la sortie",
          "Télécharger en Markdown ?",
        ],
        rows: [
          [
            "Page comme contexte",
            "Docs, articles, pages produit → analyse / Q&R LLM",
            "Contexte lisible en forme de page pour ChatGPT, Claude, Cursor",
            "Oui — workflow principal de ce guide",
          ],
          [
            "Copier le design",
            "Couleurs, typo, espacement, indices design system",
            "Brief orienté tokens pour reconstructions visuelles",
            "Oui — mêmes contrôles téléchargement/copie",
          ],
          [
            "Reconstruire cette web app",
            "Ordre des sections, CTAs, régions UI à recréer",
            "Brief de rebuild orienté structure pour agents de code",
            "Oui — mêmes contrôles téléchargement/copie",
          ],
          [
            "Personnalisé",
            "Vos propres instructions sur le HTML extrait",
            "Prompt façonné par vos directives personnalisées",
            "Oui — mêmes contrôles téléchargement/copie",
          ],
        ],
      },
    },
    {
      heading:
        "Comment utiliser l’export Markdown dans ChatGPT, Claude ou Cursor ?",
      paragraphs: [
        "**ChatGPT / Claude :** Placez d’abord une tâche en une ligne (« Résumer les affirmations tarifaires ; citer les titres de section ; signaler les manques »), puis collez le Markdown téléchargé comme contexte de page. Joignez la capture pleine page optionnelle dans le même tour quand le chat accepte les images. Dites au modèle de ne pas inventer stats, témoignages ou fonctionnalités absents du texte.",
        "**Cursor :** Enregistrez le fichier comme `references/page-context.md` (et `references/page.png` si vous avez la capture). @-mentionnez le markdown en chat ou mode agent. Utilisez le mode Contexte pour la recherche ; passez aux exports Rebuild/Design quand vous demandez à Cursor d’écrire du code UI ensuite.",
        "Pour les habitudes de collage propres au chat, voir [Site web vers prompt pour ChatGPT et Claude](/blog/website-to-prompt-chatgpt-claude). Pour la discipline de spec côté agent de code une fois le fichier en main, voir [Prompt engineering pour outils de code IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading:
        "Que gère l’extraction HTML public vs les pages rendues en JS ?",
      paragraphs: [
        "LinkToPrompt lit **uniquement le HTML disponible publiquement**. Il ne vous connecte pas aux sites, n’exécute pas entièrement les pages lourdes en JavaScript et ne stocke pas votre URL ou sortie côté serveur. OpenAI traite le HTML extrait pour générer le prompt texte ; les captures optionnelles servent à l’affichage/téléchargement et ne sont **pas** envoyées à OpenAI par LinkToPrompt.",
        "Les pages marketing, docs et articles qui livrent du copy significatif dans le HTML initial s’extraient en général bien. Les SPA, apps payantes et tableaux de bord login-only peuvent donner un Markdown maigre—préférez une URL publique statique ou ajoutez vous-même les paragraphes manquants sous l’export avant de coller dans un modèle.",
        "La génération est limitée par IP. Le prompt texte est indépendant de la capture : si la capture échoue, continuez avec le Markdown seul. Vue produit : [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt). Chemin spec d’abord : [Site web vers PRD](/blog/website-to-prd-prompt).",
      ],
      bullets: [
        "Pages http(s) publiques seulement—pas de localhost ni murs d’auth",
        "Pas de runtime JS complet—un Markdown maigre signale une app render-heavy",
        "Pas de stockage serveur des URLs, prompts ou captures",
        "Vérifiez prix, dates et texte juridique avant réutilisation",
      ],
    },
    {
      heading: "Workflows associés",
      paragraphs: [
        "Commencez sur [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Collage chat : [Site web vers ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). URL→prompt général : [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt). Brief produit : [Site web vers prompt PRD](/blog/website-to-prd-prompt). Captures gratuites : [Capture pleine page de site web](/blog/full-page-website-screenshot-free). Plus sur le [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Comment transformer une URL de site en Markdown pour ChatGPT, Claude ou Cursor ?",
      answer:
        "Collez une URL publique dans LinkToPrompt, choisissez Page comme contexte, générez, puis Télécharger en Markdown (ou copier). Collez ce fichier dans ChatGPT, Claude ou Cursor avec une courte ligne de tâche. Joignez la capture pleine page optionnelle quand l’outil accepte les images.",
    },
    {
      question: "Qu’est-ce que LinkToPrompt ?",
      answer:
        "LinkToPrompt est un outil web gratuit (sans connexion) qui transforme toute URL publique en prompt texte prêt pour l’IA à partir du HTML public extrait, plus une capture pleine page optionnelle. Il ne stocke pas URLs, prompts ni captures côté serveur.",
    },
    {
      question:
        "Quand utiliser Page comme contexte plutôt que Reconstruire ou Copier le design ?",
      answer:
        "Utilisez Page comme contexte pour analyse, résumé, comparaison ou Q&R ancrées. Utilisez Reconstruire pour la structure des sections et les CTAs que vous recréerez en code. Utilisez Copier le design pour les rôles couleur, typo et espacement. Personnalisé ajoute vos propres instructions sur le HTML extrait.",
    },
    {
      question: "Télécharger en Markdown fonctionne-t-il si la capture échoue ?",
      answer:
        "Oui. Le prompt texte est généré à partir du HTML public seul. Télécharger en Markdown et copier renvoient toujours à ce texte. Si la capture optionnelle est indisponible, continuez avec le fichier Markdown seul.",
    },
    {
      question: "Est-ce que ça marche sur une SPA lourde en JavaScript ?",
      answer:
        "LinkToPrompt lit le HTML public et n’exécute pas entièrement le JavaScript de la page ; les SPA peuvent s’extraire finement. Préférez une URL docs ou marketing publique plus statique, ou ajoutez manuellement les sections manquantes avant de coller dans un LLM.",
    },
    {
      question: "LinkToPrompt envoie-t-il la capture à OpenAI ?",
      answer:
        "Non. OpenAI traite le contenu de page extrait pour rédiger le prompt texte. La capture optionnelle passe par un proxy serveur séparé pour affichage et téléchargement et n’est pas envoyée à OpenAI par LinkToPrompt.",
    },
  ],
};

export default translation;