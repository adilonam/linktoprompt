import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Miniature de site web et capture d'écran de page d'accueil gratuites",
  "description": "Capture gratuite de miniature de site web ou de capture d'écran de page d'accueil à partir de n'importe quelle URL publique — outils de navigateur ou LinkToPrompt pour l'image plus une invite textuelle prête pour l'IA.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR : comment capturer gratuitement une miniature de site web ou une capture d'écran de page d'accueil ?",
      "paragraphs": [
        "**TL;DR —** Pour une **capture de miniature de site web**, une **capture d'écran de page d'accueil** ou une image pleine page « **capturer mon site web** » gratuite : utilisez Chrome DevTools « Capture full size screenshot », Firefox « Take Screenshot → Save full page », ou collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool) pour une image pleine page optionnelle **plus** une invite textuelle prête pour l'IA — sans extension, sans inscription. La capture de LinkToPrompt est une référence de page entière défilable (une grande miniature de chat), pas une petite vignette OG. Si la capture échoue, l'**invite textuelle fonctionne toujours**.",
        "Associez les captures avec [Capture d'écran seule vs URL vers invite](/blog/screenshot-to-code-vs-url-to-prompt), [Capture d'écran vers invite pour les refontes de sites web](/blog/screenshot-to-prompt-website-rebuild), ou les flux de travail d'agent pour [Cursor](/blog/clone-website-with-cursor) et [ChatGPT / Claude](/blog/website-to-prompt-chatgpt-claude). Plus de guides : [Blog](/blog)."
      ]
    },
    {
      "heading": "Quelle est la différence entre une capture de miniature de site web et une capture d'écran de page d'accueil ?",
      "paragraphs": [
        "Une **capture d'écran de page d'accueil** est simplement une capture pleine page (ou de la fenêtre d'affichage) de votre URL d'accueil. Une **capture de miniature de site web** dans les chats de refonte signifie généralement le même PNG pleine page utilisé comme une grande référence visuelle — pas une carte de prévisualisation sociale recadrée. L'image optionnelle de LinkToPrompt est ce style de miniature pleine page.",
        "Les outils de navigateur et LinkToPrompt fonctionnent tous deux sur les pages que vous pouvez atteindre. Seules les URL http(s) **publiques** fonctionnent dans LinkToPrompt ; les pages de connexion, localhost et les tableaux de bord privés nécessitent une capture dans votre propre navigateur connecté."
      ],
      "bullets": [
        "Capture d'écran de page d'accueil = capture de l'URL d'accueil (pleine page ou fenêtre d'affichage)",
        "Miniature de chat = PNG pleine page utilisé comme référence visuelle à côté d'une invite",
        "Pas la même chose qu'une petite vignette OG/sociale",
        "URL publiques uniquement pour LinkToPrompt ; utilisez votre navigateur pour les pages connectées"
      ]
    },
    {
      "heading": "Comment faire une capture d'écran de mon site web gratuitement dans le navigateur ?",
      "paragraphs": [
        "**Chrome / Chromium / Edge :** Ouvrez les DevTools (F12 ou Ctrl/Cmd+Shift+I), ouvrez le menu Commande (Ctrl/Cmd+Shift+P), tapez « screenshot », et choisissez **Capture full size screenshot**. Chrome enregistre un PNG de la page entière défilable — pas seulement la fenêtre d'affichage visible.",
        "**Firefox :** Utilisez **Take Screenshot → Save full page** depuis le menu de la page ou l'outil de capture d'écran de la barre d'outils lorsqu'il est activé.",
        "Les outils de navigateur sont idéaux lorsque vous avez déjà l'onglet ouvert (y compris de nombreuses vues connectées sur votre appareil) et que vous n'avez besoin que d'un PNG. Ils ne produisent **pas** d'invite IA structurée par eux-mêmes."
      ],
      "bullets": [
        "Idéal pour : les pages que vous pouvez ouvrir vous-même, y compris de nombreuses vues connectées",
        "Sortie : image uniquement",
        "Limitation : pas de texte URL→invite ; vous décrivez ou joignez l'image vous-même"
      ]
    },
    {
      "heading": "Puis-je capturer une miniature de site web à partir d'une URL sans extension ?",
      "paragraphs": [
        "Oui. Collez un lien http(s) public dans [/#tool](/#tool), laissez **Inclure la capture d'écran optionnelle** activé, et générez. LinkToPrompt demande une capture pleine page via son proxy de capture d'écran de serveur et affiche l'image à côté de l'invite IA générée afin que vous puissiez la télécharger.",
        "Dans la même exécution, vous obtenez une invite Markdown prête pour l'IA (refonte, conception, contexte ou personnalisée) adaptée à votre outil cible. C'est la différence avec un site de capture d'écran pur : vous repartez avec **à la fois** une référence visuelle et un texte structuré. Pourquoi la paire est importante : [Capture d'écran vers invite](/blog/screenshot-to-prompt-website-rebuild).",
        "Limites honnêtes : les applications riches en JavaScript peuvent donner une extraction HTML mince même lorsque la capture d'écran semble correcte. Les captures d'écran peuvent échouer ; lorsque cela se produit, l'**invite textuelle fonctionne toujours**. LinkToPrompt ne stocke pas les URL, les invites ou les captures d'écran côté serveur, et n'envoie pas la capture d'écran à OpenAI."
      ]
    },
    {
      "heading": "Quelles sont les étapes pour URL → capture d'écran pleine page + invite IA ?",
      "paragraphs": [
        "1. Ouvrez [LinkToPrompt](https://www.linktoprompt.com/en#tool) — pas de compte.",
        "2. Collez une URL de site web **publique** (page marketing, documentation, page de destination).",
        "3. Choisissez un mode (Rebuild pour les clones d'interface utilisateur, Design pour les jetons, Context pour l'analyse) et un outil cible.",
        "4. Laissez la case à cocher de la capture d'écran optionnelle activée, puis générez.",
        "5. Copiez ou téléchargez l'invite textuelle ; téléchargez la capture d'écran pleine page lorsqu'elle apparaît.",
        "6. Dans ChatGPT, Claude, Cursor, v0, Lovable ou Bolt, collez l'invite et joignez l'image dans le même tour lorsque le produit prend en charge la vision. Dites au modèle d'utiliser le texte pour les étiquettes et la structure exactes, et l'image pour l'espacement et le poids visuel.",
        "Analyse axée sur le chat : [Site web vers invite pour ChatGPT et Claude](/blog/website-to-prompt-chatgpt-claude). Liste de contrôle de codage : [Ingénierie d'invite pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Quand dois-je utiliser le navigateur ou LinkToPrompt pour une capture d'écran de page d'accueil ?",
      "paragraphs": [
        "Utilisez les **DevTools du navigateur / la sauvegarde pleine page de Firefox** lorsque vous avez déjà l'onglet ouvert — en particulier pour les vues authentifiées que vous seul pouvez voir — ou lorsque vous avez besoin d'un PNG et de rien d'autre.",
        "Utilisez **LinkToPrompt** lorsque vous souhaitez une **capture d'écran de site web à partir d'une URL** gratuite plus une invite IA réutilisable en une seule étape, sans extension — idéal pour les sites de référence publics que vous reconstruisez, redessinez ou analysez.",
        "Ignorez les deux pour les pages auxquelles vous ne pouvez pas accéder publiquement et que vous ne pouvez pas ouvrir vous-même. Aucun outil de capture d'écran gratuit ne peut légalement contourner l'authentification pour vous. Bases de l'extraction : [Transformer un site web en invite IA](/blog/turn-website-into-ai-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Comment faire une capture de miniature de site web gratuitement ?",
      "answer": "Utilisez Chrome DevTools « Capture full size screenshot », Firefox « Save full page », ou collez une URL publique dans LinkToPrompt pour une capture pleine page optionnelle qui fonctionne comme une grande miniature de chat — plus une invite textuelle prête pour l'IA. Aucune extension ou compte n'est nécessaire pour la voie LinkToPrompt."
    },
    {
      "question": "Comment faire une capture d'écran de page d'accueil gratuitement ?",
      "answer": "Ouvrez votre page d'accueil et utilisez Chrome DevTools « Capture full size screenshot » ou Firefox « Save full page », ou collez l'URL publique de la page d'accueil dans LinkToPrompt pour une capture pleine page optionnelle plus une invite textuelle prête pour l'IA."
    },
    {
      "question": "Comment faire une capture d'écran de mon site web gratuitement ?",
      "answer": "Ouvrez la page et utilisez la capture pleine page du navigateur, ou collez l'URL publique dans LinkToPrompt pour une image pleine page optionnelle plus une invite textuelle prête pour l'IA. Les pages nécessitant une connexion doivent être capturées dans votre propre navigateur connecté."
    },
    {
      "question": "Puis-je capturer gratuitement une miniature de n'importe quel site public ?",
      "answer": "Oui pour les URL publiques : utilisez les outils pleine page du navigateur sur un onglet que vous pouvez ouvrir, ou collez l'URL dans LinkToPrompt pour une capture pleine page optionnelle qui fonctionne comme une grande miniature de chat (pas une petite vignette OG), plus une invite textuelle prête pour l'IA."
    },
    {
      "question": "LinkToPrompt peut-il faire des captures d'écran de pages derrière une connexion ?",
      "answer": "Non. Cela ne fonctionne qu'avec des URL accessibles publiquement. Pour les pages connectées, capturez la capture d'écran dans votre propre navigateur pendant que vous êtes connecté."
    },
    {
      "question": "La capture d'écran est-elle requise pour l'invite IA ?",
      "answer": "Non. LinkToPrompt génère toujours l'invite textuelle à partir du HTML public via OpenAI. La capture d'écran est optionnelle ; si elle échoue ou si vous la désactivez, l'invite fonctionne toujours."
    },
    {
      "question": "LinkToPrompt envoie-t-il la capture d'écran à OpenAI ?",
      "answer": "Non. OpenAI traite le contenu de la page extrait pour rédiger l'invite textuelle. La capture d'écran est réalisée via un proxy de serveur séparé et n'est pas envoyée à OpenAI par LinkToPrompt."
    },
    {
      "question": "Ai-je besoin d'une extension de navigateur pour une capture d'écran de site web à partir d'une URL ?",
      "answer": "Pas avec LinkToPrompt : collez l'URL publique sur l'outil de la page d'accueil. La capture pleine page native du navigateur n'a pas non plus besoin d'extension — seulement les DevTools ou l'outil de capture d'écran intégré de Firefox."
    }
  ]
};

export default translation;
