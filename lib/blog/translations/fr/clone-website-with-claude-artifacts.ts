import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de clonage de site web pour Claude Artifacts (+ capture)",
  "description": "Prompt de clonage de site web pour Claude Artifacts : collez une URL publique dans LinkToPrompt pour obtenir du texte IA plus une capture d'écran pleine page en option.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR : qu'est-ce qu'un prompt de clonage de site web pour Claude Artifacts ?",
      "paragraphs": [
        "**TL;DR —** Un **prompt de clonage de site web** (ou **prompt pour cloner un site**) est un brief structuré qui fige l'ordre des sections, les CTA et les signaux de design d'une page publique afin qu'un outil IA puisse reconstruire **un écran** pour votre produit. Pour **Claude Artifacts**, collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), générez un prompt texte prêt pour l'IA plus une **capture d'écran pleine page en option**, modifiez stack/non-objectifs, puis collez dans un chat Claude capable d'ouvrir un Artifact. Gratuit, sans connexion. Si la capture échoue, **le prompt texte fonctionne toujours**.",
        "Ce guide est la **passation URL → Claude Artifacts**. Les agents de dépôt qui modifient les fichiers sur place sont différents : [Claude Code](/blog/clone-website-with-claude-code), [Cursor](/blog/clone-website-with-cursor). Squelette réutilisable à remplir (non spécifique Artifacts) : [Modèle de prompt de clonage d'application web](/blog/web-app-clone-prompt-template). Collage constructeur pour v0/Lovable/Bolt : [Site web vers Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Pourquoi un prompt de clonage figé bat « clone ce site web » dans Claude ?",
      "paragraphs": [
        "Une simple demande « clone ce site web » plus une URL laisse souvent Claude deviner les libellés, inventer des cartes ou attendre une navigation qui ne renvoie peut-être pas le HTML attendu. Un **prompt de clonage** LinkToPrompt fige ce que le **HTML public** montre réellement—libellés de nav, ordre des titres, verbes des boutons—pour que l'Artifact corresponde à la structure au lieu d'inventer une landing générique.",
        "LinkToPrompt récupère du HTML public (avec contrôles SSRF), façonne un brief prêt pour l'IA avec OpenAI et peut afficher une capture pleine page optionnelle à côté du texte. La capture est **pour vous**, à joindre dans Claude quand le chat accepte les images ; LinkToPrompt **n'envoie pas** les captures à OpenAI. La génération du prompt n'attend pas le succès de la capture.",
        "Limites honnêtes : les SPA très JavaScript peuvent être peu extraites ; les URL login-only et localhost sont hors scope ; URL, prompts et captures ne sont pas stockés côté serveur. Parcours produit : [Comment ça marche](/how-it-works)."
      ],
      "bullets": [
        "Markdown édité = source de vérité pour libellés et ordre des sections",
        "Capture pleine page optionnelle = espacement et poids visuel",
        "Un écran public par premier passage Artifact",
        "Le prompt texte fonctionne si la capture échoue"
      ]
    },
    {
      "heading": "Comment générer un prompt pour cloner un site web dans LinkToPrompt ?",
      "paragraphs": [
        "1. Ouvrez [LinkToPrompt](https://www.linktoprompt.com/en#tool)—sans compte.",
        "2. Collez une URL http(s) **publique** où la structure apparaît dans le HTML initial (pages marketing et docs fonctionnent mieux que les shells client lourds).",
        "3. Choisissez **Rebuild this web app** pour les régions et CTA ; ajoutez **Copy the design** si vous avez besoin des rôles couleur/typo/espacement. Cible **Claude** ou **generic**.",
        "4. Gardez la capture optionnelle si vous prévoyez de joindre une image dans Claude.",
        "5. Générez puis éditez : nom produit, verbes CTA principaux, stack (« React fichier unique + Tailwind pour un Artifact » ou votre stack Artifact préférée) et non-objectifs (« pas d'auth, données fictives uniquement, pas de stats ou témoignages inventés »).",
        "6. Copiez le markdown nettoyé. Téléchargez la capture quand elle apparaît."
      ]
    },
    {
      "heading": "Comment coller le prompt de clonage dans Claude Artifacts ?",
      "paragraphs": [
        "Démarrez un chat Claude capable de créer un **Artifact** (panneau d'aperçu interactif). Mettez les **instructions en premier**, puis le markdown LinkToPrompt sous un titre clair comme `## Reference spec`. Demandez à Claude d'ouvrir un seul Artifact pour **un écran**—pas une app multi-routes au premier passage.",
        "Quand le chat accepte les images, joignez la capture pleine page dans le **même tour** que la première demande de build. Dites à Claude : le markdown prime pour les chaînes et l'ordre des sections ; l'image prime pour l'espacement et le poids visuel. Si l'image manque, continuez en texte et notez vous-même les inconnues visuelles.",
        "Les relances doivent être chirurgicales—« faire correspondre la chaîne H1 de la spec », « resserrer l'écart du hero pour coller à la capture »—pas « refaire toute la page ». Quand vous dépassez Artifacts et avez besoin d'un dépôt, déplacez le même brief vers [Cursor](/blog/clone-website-with-cursor) ou [Claude Code](/blog/clone-website-with-claude-code)."
      ],
      "bullets": [
        "Instructions + non-objectifs au-dessus de l'export collé",
        "Un Artifact = un écran (ou une bande principale)",
        "Joindre la capture si disponible ; ne pas bloquer dessus",
        "Contrôles d'acceptation liés aux libellés du prompt"
      ]
    },
    {
      "heading": "Que doit contenir chaque prompt de clonage de site web (checklist prête à copier) ?",
      "paragraphs": [
        "**Objectif** — Une phrase : quel écran vous reconstruisez et pourquoi (exemple : reconstruire la page tarifs publique en démo Artifact statique avec données fictives pour mon produit).",
        "**Pages / sections (dans l'ordre)** — Liste numérotée de l'export LinkToPrompt nettoyé : libellés header/nav ; hero (titre, sous-texte, CTA) ; chaque bande de contenu ; colonnes de pied utiles.",
        "**Mise en page & stack** — Viewport cible, largeur de contenu et la stack compatible Artifact (par ex. un composant React unique avec classes Tailwind). Nommez les non-objectifs à côté.",
        "**Jetons de design** — Rôles hex primaire/accent, rôles typographiques, notes de rayon du mode Design ou votre marque—pas de violets inventés par défaut.",
        "**Contraintes** — Respecter l'ordre des sections et les libellés CTA de ce brief ; ne pas inventer tarifs, témoignages, notes ou métriques ; votre branding uniquement ; terminer par trois à cinq cases d'acceptation.",
        "Besoin d'un squelette plus long avec titres d'interactions ? [Modèle de prompt de clonage d'application web](/blog/web-app-clone-prompt-template). Conditions d'arrêt : [Prompt engineering pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Comment Claude Artifacts se compare-t-il à v0, Lovable, Bolt et Cursor ?",
      "paragraphs": [
        "Le **prompt de clonage de site web** LinkToPrompt est partagé. Ce qui change, c'est **où vous collez et ce que vous demandez ensuite**. Le tableau ne liste que des faits de processus—pas de classements ni de taux de succès inventés."
      ],
      "table": {
        "headers": [
          "Outil",
          "Quoi coller en premier",
          "Habitude capture",
          "Première demande de suivi"
        ],
        "rows": [
          [
            "Claude Artifacts",
            "Stack + non-objectifs + bloc Rebuild écourté ; demander un Artifact",
            "Joindre quand le chat accepte les images",
            "Un écran ; peaufiner les libellés avant d'élargir le scope"
          ],
          [
            "v0",
            "Ligne stack courte + bandes écourtées (hero → preuve → CTA)",
            "Joindre si disponible",
            "Un écran landing ; exporter vers votre app ensuite"
          ],
          [
            "Lovable / Bolt",
            "Langage produit + carte des sections ; désactiver modèles auth/db inutilisés",
            "Joindre si disponible ; texte seul acceptable",
            "Page marketing unique ; données fictives uniquement"
          ],
          [
            "Cursor",
            "Enregistrer `references/page-spec.md` (+ PNG) et @-mentionner les deux",
            "Normatif pour l'espacement ; markdown pour les chaînes",
            "Mapper les bandes aux fichiers ; planifier puis implémenter"
          ]
        ]
      }
    },
    {
      "heading": "Quels guides connexes lire ensuite ?",
      "paragraphs": [
        "Claude en terminal/dépôt : [Cloner un site web avec Claude Code](/blog/clone-website-with-claude-code). Analyse en chat sans Artifact : [Site web vers prompt pour ChatGPT & Claude](/blog/website-to-prompt-chatgpt-claude). Clone UI multi-outils : [Clone d'app web : copier toute UI avec l'IA](/blog/clone-web-app-ui-with-ai). Une seule bande : [Copier toute UI](/blog/copy-ui-section-from-website-ai).",
        "Commencez sur [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Plus sur le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Qu'est-ce qu'un prompt de clonage de site web (ou prompt pour cloner un site) ?",
      "answer": "C'est un brief structuré—souvent démarré depuis une URL publique via LinkToPrompt—qui fige l'ordre des sections, les CTA et les signaux de design pour qu'un outil IA reconstruise un écran pour votre produit. Pour Claude Artifacts, vous collez ce brief dans un chat Claude et demandez un aperçu Artifact unique."
    },
    {
      "question": "Comment créer un prompt de clonage pour Claude Artifacts ?",
      "answer": "Collez une URL publique dans LinkToPrompt, générez un prompt Rebuild (et Design en option) plus une capture pleine page optionnelle, éditez stack et non-objectifs, puis collez dans un chat Claude capable d'ouvrir un Artifact. Joignez la capture quand le chat accepte les images. Si la capture échoue, continuez avec le prompt texte."
    },
    {
      "question": "Est-ce la même chose que Claude Code ou le modèle de clone d'app web ?",
      "answer": "Non. Ce guide est le chemin de collage URL → Claude Artifacts. Claude Code modifie des fichiers dans un dépôt. Le modèle de prompt de clonage d'app web est un squelette réutilisable utilisable sur plusieurs outils, y compris Artifacts."
    },
    {
      "question": "LinkToPrompt fournit-il à la fois un prompt de clonage et une capture ?",
      "answer": "Oui. Chaque exécution produit un prompt texte prêt pour l'IA à partir du HTML public. Une capture pleine page est optionnelle et s'affiche à côté du prompt quand la capture réussit. Si la capture échoue, le prompt texte de clonage fonctionne toujours."
    },
    {
      "question": "Puis-je utiliser le même prompt de clonage dans v0, Lovable, Bolt et Cursor ?",
      "answer": "Oui. Partez de la même export LinkToPrompt, puis ajustez le collage : un Artifact pour Claude, blocs écourtés pour v0/Lovable/Bolt, ou mentions @ markdown en dépôt pour Cursor. Gardez les mêmes non-objectifs sur tous les outils."
    },
    {
      "question": "Cela fonctionne-t-il sur un site très JavaScript ?",
      "answer": "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de page ; les SPA peuvent être peu extraites. Préférez une URL publique plus statique ou collez manuellement les libellés manquants avant de prompter Claude Artifacts."
    },
    {
      "question": "Est-il acceptable de livrer le branding d'un autre site à partir du prompt de clonage ?",
      "answer": "Non. Utilisez le flux pour reconstruire mise en page et structure pour votre projet ou pour apprendre. Remplacez logos, marques et actifs de marque distinctifs sauf permission."
    }
  ]
};

export default translation;