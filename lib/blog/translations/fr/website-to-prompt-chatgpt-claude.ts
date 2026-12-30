import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Générateur de lien vers prompt pour ChatGPT et Claude",
  "description": "Générateur de lien vers prompt : transformez n'importe quelle URL publique en brief prêt à coller pour ChatGPT ou Claude plus capture d'écran pleine page en option. Gratuit, sans connexion.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR : qu'est-ce qu'un générateur de site web en prompt / de lien en prompt ?",
      "paragraphs": [
        "**TL;DR —** Un **générateur de site web en prompt** (ou **de lien en prompt**) transforme l'URL d'une page publique en un markdown prêt à coller pour ChatGPT ou Claude, avec une capture d'écran pleine page optionnelle. Utilisez [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool) en mode **Contexte** (ou Rebuild/Design si vous allez coder ensuite). Gratuit, sans connexion. Si la capture d'écran n'est pas disponible, le **prompt textuel fonctionne toujours**. Aperçu de la marque : [Qu'est-ce que LinkToPrompt ?](/blog/what-is-linktoprompt).",
        "Une URL seule n'est qu'une chaîne de caractères ; la plupart des chats ne récupéreront pas la page de manière fiable pour vous. Un export de Contexte nettoyé est plus facile à fonder : demandez au modèle de citer les titres de section et de signaler quand des informations sont manquantes.",
        "Transferts de code après analyse du chat : [Transformer un site web en prompt IA](/blog/turn-website-into-ai-prompt), [Prompt de clonage d'interface utilisateur d'application web](/blog/clone-web-app-ui-with-ai), [Prompt de page d'atterrissage à partir d'une URL](/blog/landing-page-prompt-from-url), [Miniature de site web et capture d'écran de page d'accueil gratuites](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "En quoi ChatGPT et Claude diffèrent-ils lorsque vous collez un export de site web en prompt ?",
      "paragraphs": [
        "Les deux outils consomment le même export LinkToPrompt. Les différences ci-dessous sont des **caractéristiques de processus** — comment vous collez le texte et si vous joignez la capture d'écran optionnelle — et non des classements de qualité ou des benchmarks fabriqués."
      ],
      "table": {
        "headers": [
          "Caractéristique",
          "ChatGPT",
          "Claude"
        ],
        "rows": [
          [
            "Coller le prompt textuel",
            "Instructions d'abord, puis le markdown CONTEXTE DE LA PAGE",
            "Bloc de tâche court + balises optionnelles de style XML <page_context>"
          ],
          [
            "Téléchargement de capture d'écran optionnel",
            "Joindre lorsque le chat prend en charge les images ; le texte fonctionne toujours seul",
            "Joindre lorsque le chat prend en charge les images ; le texte fonctionne toujours seul"
          ],
          [
            "Meilleur premier mode LinkToPrompt",
            "Contexte pour l'analyse ; Rebuild/Design avant le codage",
            "Contexte pour l'analyse ; Rebuild/Design avant le codage"
          ],
          [
            "Habitude d'ancrage",
            "« Citer les titres de section ; signaler quand des informations sont manquantes »",
            "Même règle d'ancrage ; les délimiteurs aident à comparer plusieurs sections"
          ]
        ]
      }
    },
    {
      "heading": "Quelles sont les limites honnêtes de l'extraction HTML ?",
      "paragraphs": [
        "LinkToPrompt lit le HTML accessible publiquement. Il ne vous connecte pas aux sites, n'exécute pas le rendu complet côté client et ne conserve pas votre URL ou votre sortie sur le serveur pour une consultation ultérieure. Ces contraintes protègent la confidentialité mais signifient que vous devez choisir les URL judicieusement.",
        "Si le markdown extrait ressemble à une coquille vide, la page peut dépendre de bundles JavaScript pour le texte. Essayez l'URL d'un article imprimable, un chemin `/docs`, ou collez vous-même les paragraphes manquants sous le bloc généré.",
        "Traitez toujours les prix, les dates et les textes juridiques extraits comme des informations **ponctuelles**. Vérifiez avant de les réutiliser face aux clients. Les modèles élaboreront avec confiance sur des chiffres obsolètes à moins que vous ne leur disiez de ne citer que ce qui apparaît dans le bloc de contexte."
      ],
      "bullets": [
        "Pages publiques uniquement — pas de tableaux de bord authentifiés",
        "Pas d'exécution JS complète — une sortie éparse signale une application gourmande en rendu",
        "Pas de stockage côté serveur de vos soumissions",
        "Vérifiez les faits avant publication externe"
      ]
    },
    {
      "heading": "Comment structurer le message dans ChatGPT ?",
      "paragraphs": [
        "Mettez les **instructions en premier**, le contexte en second. Exemple d'introduction : « Utilisez uniquement le CONTEXTE DE LA PAGE ci-dessous. Citez les titres de section lorsque vous répondez. Si des informations sont manquantes, signalez-le. » Collez ensuite la sortie du Contexte LinkToPrompt.",
        "Demandez des **sorties ancrées** : des tableaux qui citent les noms de titres, des résumés par section sous forme de puces, ou une liste de questions ouvertes laissées sans réponse par la page. L'ancrage réduit les listes de fonctionnalités fabriquées, courantes dans les analyses concurrentielles génériques.",
        "Pour les pages longues, divisez le contexte sur plusieurs messages avec un plan partagé. Lorsque votre objectif passe de l'analyse à la construction, changez de mode sur LinkToPrompt ou lisez [Comment cloner l'interface utilisateur d'une application web avec l'IA](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "Comment structurer le message dans Claude ?",
      "paragraphs": [
        "Claude gère bien les grandes fenêtres de contexte — néanmoins, **élaguez les pieds de page** et les navigations dupliquées pour économiser des tokens pour le contenu. Gardez le bloc d'instructions court et impératif.",
        "Utilisez des balises de style XML si vous préférez : `<page_context>…</page_context>` enveloppant le markdown, plus `<task>…</task>` pour la tâche. Claude respecte souvent les délimiteurs lors de la comparaison de plusieurs sections.",
        "Pour les flux de travail documentaires, demandez à Claude de produire des **formats éditables** : des briefs Markdown, des titres prêts pour Notion, ou du JSON avec des clés explicites par section. Demandez que chaque affirmation inclue un fragment cité du contexte.",
        "Si vous avez besoin d'une fidélité visuelle plus tard, associez un court résumé de Contexte avec la sortie du mode Design de la même URL — voir [Copier le système de design d'un site web avec l'IA](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Comment maîtriser l'utilisation des tokens ?",
      "paragraphs": [
        "Les longues pages de politique et les centres de documentation peuvent dépasser les tailles de contexte confortables. **Découpez par titre** : collez un sous-arbre H2 par message avec un préambule d'instructions partagé enregistré dans le premier message.",
        "Préfixez chaque bloc avec `SOURCE: URL` et `SECTION: heading text` afin que les réponses ne mélangent pas les sections. Supprimez les éléments superflus avant de coller : les consentements aux cookies, les sélecteurs de langue et les barres latérales de blog aident rarement à l'analyse.",
        "Si deux pages doivent être comparées, générez deux exports de Contexte et étiquetez-les `SITE_A` et `SITE_B`. Interdisez au modèle de fusionner des affirmations entre les sites en une seule phrase sans tableau de comparaison."
      ]
    },
    {
      "heading": "Quels cas d'utilisation correspondent à un flux de travail de site web en prompt ?",
      "paragraphs": [
        "**Analyses concurrentielles** : extrayez la page de positionnement d'un rival, demandez des angles de différenciation sans inventer leur feuille de route. **Détournement de support** : transformez une FAQ publique en modèles d'e-mails clients avec les liens préservés. **Examen de politique** : résumez les sections de termes ; signalez le langage ambigu sans conseil juridique.",
        "**Opérations de contenu** : réécrivez les titres pour le ton tout en conservant les affirmations factuelles liées aux phrases sources. **Activation des ventes** : construisez des réponses aux objections à partir du texte de produit et de prix réellement présent sur le site.",
        "Mauvais ajustements : pages de statut en temps réel, vues de compte personnalisées et SPA où le contenu marketing se charge après un HTML vide. Choisissez une autre URL ou augmentez manuellement."
      ]
    },
    {
      "heading": "Comment passer du chat de contexte à un prompt de construction ?",
      "paragraphs": [
        "Une fois l'analyse du chat terminée, transformez les conclusions en **prompts de construction**. Une refonte de page d'atterrissage pourrait commencer en Contexte, puis passer en Rebuild pour un [prompt de page d'atterrissage à partir d'une URL](/blog/landing-page-prompt-from-url) ou l'analyse approfondie de la carte de conversion [Prompt de page d'atterrissage pour les outils de codage IA](/blog/rebuild-landing-page-prompt).",
        "Enregistrez le fichier de contexte finalisé avec la date de récupération dans le titre. Passez en revue les réponses de l'IA pour les **connecteurs hallucinés** — des affirmations que la page n'a jamais faites. Ouvrez [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool) pour générer un prompt ChatGPT/Claude maintenant."
      ]
    }
  ],
  "faq": [
    {
      "question": "Qu'est-ce qu'un générateur de site web en prompt ou de lien en prompt ?",
      "answer": "C'est un outil qui transforme l'URL d'un site web public en un markdown prêt à coller (et souvent une capture d'écran pleine page optionnelle) que vous pouvez insérer dans ChatGPT, Claude ou un autre chat IA comme contexte ancré — au lieu de vous fier uniquement à un simple lien."
    },
    {
      "question": "Comment transformer un site web en prompt ChatGPT ou Claude ?",
      "answer": "Collez une URL publique dans LinkToPrompt, générez un prompt Contexte (ou Rebuild/Design) plus une capture d'écran pleine page optionnelle, mettez les instructions en premier et le markdown en second, puis collez dans ChatGPT ou Claude. Joignez la capture d'écran lorsque le chat prend en charge les images."
    },
    {
      "question": "Qu'est-ce que LinkToPrompt ?",
      "answer": "LinkToPrompt est un outil web gratuit qui transforme toute URL de site web public en un prompt textuel prêt pour l'IA (incluant souvent des détails structurés de système de design) plus une capture d'écran pleine page optionnelle. Aucune connexion n'est requise, et il ne stocke pas les URL, les prompts ou les captures d'écran côté serveur."
    },
    {
      "question": "ChatGPT navigue-t-il sur l'URL si je ne colle que le lien ?",
      "answer": "Une URL seule ne remplace pas le contenu de la page dans la plupart des flux de travail. Collez le markdown extrait ou activez la navigation si votre plan le permet, puis confirmez ce qui a été réellement récupéré."
    },
    {
      "question": "LinkToPrompt fournit-il à la fois un prompt et une capture d'écran ?",
      "answer": "Oui. Chaque exécution produit un prompt textuel prêt pour l'IA à partir du HTML public. Une capture d'écran pleine page est optionnelle et affichée à côté du prompt lorsque la capture réussit. Si la capture d'écran échoue, le prompt textuel fonctionne toujours pour ChatGPT ou Claude."
    },
    {
      "question": "Le mode Contexte est-il différent du mode Rebuild ?",
      "answer": "Oui. Le mode Contexte optimise la lecture et l'analyse dans le chat. Le mode Rebuild met l'accent sur la mise en page et les composants pour les agents de codage."
    },
    {
      "question": "Puis-je combiner plusieurs pages dans un seul chat ?",
      "answer": "Générez un prompt par URL, étiquetez chaque bloc et demandez au modèle de garder les sources séparées. Ne fusionnez les résumés qu'après l'existence de notes par page."
    },
    {
      "question": "Comment réduire l'utilisation des tokens ?",
      "answer": "Supprimez la navigation, les bannières de cookies et les sections de commentaires du markdown. Résumez les archives de blog répétitives avant de coller."
    }
  ]
};

export default translation;
