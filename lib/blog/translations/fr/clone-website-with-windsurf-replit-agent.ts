import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Cloner un site web avec Windsurf ou Replit Agent",
  "description": "Clonez un site web avec Windsurf Cascade ou Replit Agent : collez une URL dans LinkToPrompt, copiez le prompt (+ capture d'écran complète facultative), puis itérez dans l'agent.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Réponse courte : URL vers prompt, puis Windsurf ou Replit Agent",
      "paragraphs": [
        "Pour **cloner un site web avec Windsurf ou Replit Agent** en utilisant un flux de travail URL-vers-prompt : collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [l'outil de la page d'accueil](/#tool)), copiez le prompt textuel prêt pour l'IA généré et la capture d'écran complète facultative, puis collez ces artefacts dans le chat Cascade de Windsurf ou Replit Agent et itérez. Un simple message « clone ce site » laisse les agents deviner les étiquettes et la mise en page ; un brief figé les maintient ancrés.",
        "LinkToPrompt récupère le HTML public, construit le prompt textuel avec OpenAI et peut afficher une capture d'écran complète via son API de capture d'écran. Les captures d'écran ne sont **pas** envoyées à OpenAI par LinkToPrompt. La capture d'écran est facultative — si la capture échoue, le **prompt textuel fonctionne toujours**.",
        "Ce guide se concentre sur Windsurf Cascade et Replit Agent. Pour les mentions @ de fichiers Cursor, consultez [Comment cloner un site web avec Cursor](/blog/clone-website-with-cursor). Pour le mode agent de GitHub Copilot, consultez [Comment cloner un site web avec GitHub Copilot](/blog/clone-website-with-github-copilot). Pour Claude Code (et un chemin de chevauchement Windsurf), consultez [Comment cloner un site web avec Claude Code](/blog/clone-website-with-claude-code). Pour Lovable, Bolt et v0, consultez [Transformer un site web en prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Pour un squelette réutilisable, consultez [Prompt de clonage d'application web : un modèle copier-coller](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Droits d'auteur et marques déposées : reconstruire des modèles, pas des actifs de marque",
      "paragraphs": [
        "Utilisez un site de référence pour **apprendre la mise en page et l'architecture de l'information** — l'ordre des sections, la hiérarchie, les modèles d'interaction — pour votre propre produit. Ne livrez pas les logos, marques déposées, illustrations propriétaires ou affirmations marketing textuelles d'une autre entreprise comme s'ils étaient les vôtres.",
        "En pratique : remplacez les noms de marque et les CTA de produits par votre propre texte ; gardez les actifs tiers hors de production ; utilisez des données fictives au lieu de récupérer du contenu privé ou authentifié. LinkToPrompt ne lit que le **HTML public** et n'accorde pas le droit de réutiliser le site de référence.",
        "Si vous vous entraînez, reconstruisez un écran à la fois et documentez ce que vous avez changé. Cette habitude empêche également les agents de passer en mode « clone parfait au pixel près » lorsque vous n'aviez besoin que d'une composition de départ."
      ],
      "bullets": [
        "Reconstruire la mise en page et l'IA pour votre projet ou votre apprentissage",
        "Intégrer votre marque, votre texte et vos images avant la livraison",
        "Ignorer les pages payantes, nécessitant une connexion ou non publiques",
        "Une URL publique par première passe d'agent"
      ]
    },
    {
      "heading": "Étape par étape : coller l'URL → prompt (+ capture d'écran) → agent",
      "paragraphs": [
        "**1. Choisissez un écran public.** Choisissez une page marketing, une page de documentation ou une URL de destination simple où les titres et les CTA apparaissent dans le HTML initial. Les shells fortement rendus côté client peuvent s'extraire de manière incomplète car LinkToPrompt n'exécute pas entièrement le JavaScript de la page.",
        "**2. Générez dans LinkToPrompt.** Ouvrez [/#tool](/#tool). Mode : **Reconstruire cette application web** pour les régions et les CTA, ou **Copier le design** pour les couleurs et le type. Cible : **Générique** (ou Claude si vous préférez un cadrage de type chat). Gardez la capture d'écran facultative activée si vous prévoyez de joindre une image à l'agent.",
        "**3. Modifiez le markdown.** Corrigez les noms de produits, supprimez les lignes de pied de page/légales bruyantes, ajoutez des contraintes de pile (« Next.js App Router, TypeScript, Tailwind » ou « application web Replit avec… »), et listez les **non-objectifs** (pas d'authentification, données fictives uniquement). Enregistrez-le en tant que fichier dans le projet lorsque l'outil prend en charge un système de fichiers d'espace de travail.",
        "**4. Enregistrez la capture d'écran lorsqu'elle apparaît.** Téléchargez l'image pleine page. Si la capture échoue, continuez avec le prompt textuel et notez vous-même les inconnues visuelles — la génération du prompt ne dépend pas de la capture d'écran.",
        "**5. Briefez Windsurf ou Replit Agent.** Collez ou joignez le prompt nettoyé (et l'image lorsque l'outil accepte les images). Demandez un plan court qui mappe les régions aux fichiers, puis implémentez. Structurez d'abord, peaufinez ensuite."
      ],
      "bullets": [
        "Le markdown édité est plus efficace qu'un simple copier-coller de chat",
        "Les non-objectifs explicites évitent les backends surprises",
        "Vérifications d'acceptation liées aux chaînes dans le prompt",
        "Capture d'écran facultative ; le texte est le livrable principal"
      ]
    },
    {
      "heading": "Windsurf Cascade : comment exécuter la boucle",
      "paragraphs": [
        "Dans Windsurf, ouvrez votre projet et utilisez Cascade avec le markdown nettoyé (et la capture d'écran facultative). Préférez placer le brief dans le dépôt — par exemple `references/page-spec.md` — afin que Cascade puisse lire un chemin stable au lieu d'un long copier-coller à chaque tour.",
        "Commencez par une demande de plan uniquement : lisez la référence, listez les composants et les fichiers, n'écrivez pas encore de code. Confirmez le plan, puis implémentez. Les suivis doivent être chirurgicaux — « faire correspondre la chaîne H1 dans la spécification », « réduire l'écart du héros pour correspondre à la capture d'écran » — et non « refaire toute la page ».",
        "Si Cascade ne peut pas joindre d'images dans votre session, copiez deux ou trois notes visuelles de la capture d'écran sous forme de puces (sensation de largeur de contenu, densité de cartes, recadrage du héros) sous un titre « Notes visuelles » dans le markdown. Le texte seul suffit pour commencer.",
        "Décrivez Windsurf uniquement comme un environnement de codage IA avec un chat de style agent (Cascade). Les fonctionnalités et les étiquettes d'interface utilisateur changent avec le temps ; fiez-vous à la documentation produit actuelle pour les noms de boutons exacts."
      ]
    },
    {
      "heading": "Replit Agent : comment exécuter la boucle",
      "paragraphs": [
        "Dans un projet Replit, ouvrez l'Agent (ou le chat de style agent pour votre espace de travail) et collez l'exportation LinkToPrompt nettoyée comme premier brief. Commencez par la pile et les non-objectifs qui correspondent à la façon dont vous souhaitez que l'application Replit soit structurée — langage, frameworks et « données fictives uniquement ».",
        "Joignez ou téléchargez la capture d'écran complète lorsque l'interface utilisateur de l'Agent accepte les images dans votre session. Dites-lui que le markdown l'emporte pour le texte et l'ordre des sections ; l'image l'emporte pour l'espacement et le poids visuel ; n'inventez pas de prix, de témoignages ou de métriques qui ne sont pas dans le prompt.",
        "Demandez un plan de section avant la génération lorsque l'Agent propose une étape de planification. Après la première passe, répondez avec une liste de contrôle des incohérences par rapport au prompt plutôt qu'un vague « rapprochez-vous ». Continuez à itérer sur un écran jusqu'à ce que les vérifications d'acceptation soient passées.",
        "Décrivez Replit Agent uniquement en termes généraux comme un assistant IA intégré à l'espace de travail qui peut modifier les fichiers de projet. Les noms de panneaux et les capacités exacts varient ; consultez la documentation actuelle de Replit pour votre plan."
      ]
    },
    {
      "heading": "Conseils pour une bonne boucle d'itération",
      "paragraphs": [
        "Séparez les passes de **structure** des passes **visuelles**. Faites d'abord correspondre les titres, les CTA et le nombre de cartes au markdown ; puis ajustez l'espacement et la couleur par rapport à la capture d'écran. Mélanger les deux dans chaque message invite à des réécritures de la mise en page fonctionnelle.",
        "Gardez une seule source de vérité : le fichier LinkToPrompt édité. Lorsque l'agent dérive, collez uniquement la section non concordante et citez les critères d'acceptation — « L'étiquette du CTA principal correspond au prompt », « La barre latérale contient cinq éléments listés dans la section de reconstruction ».",
        "Les conditions d'arrêt sont importantes. Définissez ce qui est terminé avant de commencer : les étiquettes de navigation correspondent, le H1 du héros correspond, l'ordre des sections correspond, pas de statistiques inventées. Développez cette liste de contrôle avec [Ingénierie de prompt pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools).",
        "Limites honnêtes du produit : LinkToPrompt ne lit que le HTML public ; n'exécute pas entièrement les pages lourdes en JavaScript ; ne stocke pas les URL, les prompts ou les captures d'écran côté serveur ; OpenAI traite le contenu extrait pour le prompt textuel ; les captures d'écran ne sont pas envoyées à OpenAI par LinkToPrompt."
      ],
      "bullets": [
        "Un écran par génération si possible",
        "Plan → implémenter → différences de liste de contrôle",
        "Structure d'abord, polissage ensuite",
        "Vérifier les faits du prompt avant de livrer le texte"
      ]
    },
    {
      "heading": "Flux de travail associés",
      "paragraphs": [
        "Besoin d'habitudes de @-mention spécifiques à Cursor ? Consultez [Comment cloner un site web avec Cursor](/blog/clone-website-with-cursor). Vous préférez GitHub Copilot dans VS Code ? Consultez [Comment cloner un site web avec GitHub Copilot](/blog/clone-website-with-github-copilot). Vous préférez Claude Code avec un chemin Windsurf partagé ? Consultez [Comment cloner un site web avec Claude Code](/blog/clone-website-with-claude-code).",
        "Vous construisez plutôt avec Lovable, Bolt ou v0 ? Consultez [Transformer un site web en prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Vous voulez un squelette à remplir avant tout agent ? Consultez [Prompt de clonage d'application web : un modèle copier-coller](/blog/web-app-clone-prompt-template).",
        "Recommencez à tout moment depuis [l'outil de la page d'accueil](/#tool) ou parcourez le [Blog](/blog) pour plus de guides site web-vers-prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "Windsurf ou Replit Agent peuvent-ils simplement ouvrir l'URL en direct à la place ?",
      "answer": "Vous pouvez coller une URL dans le chat, mais les agents ont toujours besoin d'une description de page fiable. LinkToPrompt transforme une URL publique en un brief markdown édité (et une capture d'écran facultative) que vous pouvez réutiliser entre les sessions."
    },
    {
      "question": "La capture d'écran doit-elle réussir ?",
      "answer": "Non. LinkToPrompt génère le prompt textuel même lorsque la capture d'écran n'est pas disponible. Joignez l'image lorsque vous l'avez ; sinon, continuez avec le texte et notez vous-même les lacunes visuelles."
    },
    {
      "question": "Quel mode LinkToPrompt dois-je utiliser pour Windsurf ou Replit Agent ?",
      "answer": "Utilisez Rebuild pour la structure et les CTA ; Design pour les tokens et la hiérarchie visuelle. De nombreux flux de travail exécutent les deux et fusionnent les sections en un seul fichier de référence avant de solliciter l'agent."
    },
    {
      "question": "Est-ce la même chose que de copier la marque d'un autre site ?",
      "answer": "Non. Utilisez le flux de travail pour reconstruire la mise en page et la structure pour votre propre projet ou pour l'apprentissage. Remplacez les logos, les marques déposées et les actifs de marque distinctifs, sauf si vous avez la permission."
    },
    {
      "question": "Cela fonctionnera-t-il sur une SPA lourde en JavaScript ?",
      "answer": "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, de sorte que les SPA peuvent s'extraire de manière incomplète. Préférez une URL marketing ou de documentation statique, ou ajoutez manuellement les régions manquantes avant de briefer l'agent."
    }
  ]
};

export default translation;
