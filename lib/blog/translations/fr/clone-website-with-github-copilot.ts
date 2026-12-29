import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Comment cloner un site web avec GitHub Copilot (mode Agent)",
  "description": "Clonez un site web avec le mode agent de GitHub Copilot dans VS Code : collez une URL dans LinkToPrompt, copiez le prompt (+ capture d'écran optionnelle), puis itérez dans Copilot.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Réponse courte : URL vers prompt, puis mode agent Copilot",
      "paragraphs": [
        "Pour **cloner un site web avec GitHub Copilot (mode agent)** en utilisant un flux de travail URL-vers-prompt : collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [l'outil de la page d'accueil](/#tool)), copiez le prompt textuel prêt pour l'IA généré et la capture d'écran pleine page optionnelle, puis donnez ces artefacts à Copilot en **mode agent** dans VS Code et itérez. Une simple discussion « clone ce site » laisse l'agent deviner les étiquettes et la mise en page ; un brief figé le maintient ancré.",
        "LinkToPrompt récupère le HTML public, construit le prompt textuel avec OpenAI et peut afficher une capture d'écran pleine page via son API de capture d'écran. Les captures d'écran ne sont **pas** envoyées à OpenAI par LinkToPrompt. La capture d'écran est optionnelle — si la capture échoue, le **prompt textuel fonctionne toujours**.",
        "Ce guide se concentre sur le mode agent de GitHub Copilot dans VS Code. Pour les mentions de fichiers @-Cursor, consultez [Prompt de clonage Cursor](/blog/clone-website-with-cursor). Pour Claude Code, consultez [Comment cloner un site web avec Claude Code](/blog/clone-website-with-claude-code). Pour Windsurf ou Replit Agent, consultez [Cloner un site web avec Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Pour Gemini / Google AI Studio, consultez [Cloner un site web avec Gemini](/blog/clone-website-with-gemini). Pour un squelette réutilisable, consultez [Prompt de clonage d'application web : un modèle copier-coller](/blog/web-app-clone-prompt-template). Liste de contrôle des spécifications : [Ingénierie de prompt pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Lovable/Bolt/v0 → App Router : [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt). Moderniser votre propre site ? Voir [Refonte de votre site web avec l'IA](/blog/redesign-website-with-ai-prompt). Bases de l'extraction : [Transformer un site web en prompt IA](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Droits d'auteur et marques déposées : reconstruire des modèles, pas des actifs de marque",
      "paragraphs": [
        "Utilisez un site de référence pour **apprendre la mise en page et l'architecture de l'information** — ordre des sections, hiérarchie, modèles d'interaction — pour votre propre produit. Ne livrez pas les logos, marques déposées, illustrations propriétaires ou affirmations marketing textuelles d'une autre entreprise comme s'ils étaient les vôtres.",
        "En pratique : remplacez les noms de marque et les CTA de produits par votre propre contenu ; gardez les actifs tiers hors production ; utilisez des données fictives au lieu de récupérer du contenu privé ou authentifié. LinkToPrompt ne lit que le **HTML public** et n'accorde pas de droits de réutilisation du site de référence.",
        "Si vous vous entraînez, reconstruisez un écran à la fois et documentez ce que vous avez modifié. Cette habitude empêche également les agents de passer en mode « clonage parfait au pixel près » lorsque vous n'aviez besoin que d'une composition de départ."
      ],
      "bullets": [
        "Reconstruire la mise en page et l'IA pour votre projet ou apprentissage",
        "Intégrer votre marque, votre texte et vos images avant la livraison",
        "Ignorer les pages payantes, réservées aux membres ou non publiques",
        "Une URL publique par première passe de l'agent"
      ]
    },
    {
      "heading": "Étape par étape : coller l'URL → prompt (+ capture d'écran) → Copilot",
      "paragraphs": [
        "**1. Choisissez un écran public.** Sélectionnez une page marketing, une page de documentation ou une URL de destination simple où les titres et les CTA apparaissent dans le HTML initial. Les shells fortement rendus côté client peuvent être extraits de manière incomplète car LinkToPrompt n'exécute pas entièrement le JavaScript de la page.",
        "**2. Générez dans LinkToPrompt.** Ouvrez [/#tool](/#tool). Mode : **Reconstruire cette application web** pour les régions et les CTA, ou **Copier le design** pour les couleurs et la typographie. Cible : **Cursor** ou **Générique** (les deux fonctionnent comme des briefs orientés code). Gardez la capture d'écran optionnelle activée si vous prévoyez de joindre une image dans le chat.",
        "**3. Modifiez le Markdown.** Corrigez les noms de produits, supprimez les lignes de pied de page/légales superflues, ajoutez des contraintes de pile (« Next.js App Router, TypeScript, Tailwind ») et listez les **non-objectifs** (pas d'authentification, données fictives uniquement). Enregistrez-le comme un fichier dans le dépôt — par exemple `references/page-spec.md`.",
        "**4. Enregistrez la capture d'écran lorsqu'elle apparaît.** Téléchargez l'image pleine page (par exemple `references/page.png`). Si la capture échoue, continuez avec le prompt textuel et notez vous-même les éléments visuels inconnus — la génération du prompt ne dépend pas de la capture d'écran.",
        "**5. Briefez Copilot en mode agent.** Dans VS Code, ouvrez Copilot Chat, basculez le menu déroulant du mode sur **Agent**, attachez ou référencez avec `#` le Markdown nettoyé (et l'image si votre configuration accepte les images), demandez un plan court qui mappe les régions aux fichiers, puis implémentez. La structure d'abord, le polissage ensuite."
      ],
      "bullets": [
        "Le Markdown édité dans Git est préférable à un copier-coller de chat ponctuel",
        "Des non-objectifs explicites évitent les backends surprises",
        "Vérifications d'acceptation liées aux chaînes de caractères dans le prompt",
        "Capture d'écran optionnelle ; le texte est le livrable principal"
      ]
    },
    {
      "heading": "Mode agent GitHub Copilot : comment exécuter la boucle",
      "paragraphs": [
        "Dans VS Code, ouvrez la vue Copilot Chat et sélectionnez **Agent** dans le menu déroulant agents/mode (les étiquettes peuvent changer ; consultez la documentation actuelle de GitHub Copilot si votre interface utilisateur diffère). Le mode agent est conçu pour un travail en plusieurs étapes : il peut rechercher dans l'espace de travail, proposer des modifications de fichiers et exécuter des commandes de terminal que vous approuvez jusqu'à ce que la tâche soit terminée ou que vous la redirigiez.",
        "Préférez placer le brief dans le dépôt afin que Copilot puisse lire un chemin stable. Attachez `references/page-spec.md` avec `#file` / Ajouter des fichiers, ou faites glisser le fichier dans le chat. Dites à Copilot que le Markdown est normatif pour les **étiquettes et l'ordre des sections** ; la capture d'écran (si jointe) est normative pour l'**espacement et le poids visuel** ; interdisez l'invention de témoignages, de métriques ou de prix non présents dans le texte.",
        "Commencez par une demande de plan uniquement lorsque vous voulez garder le contrôle : lisez la référence, listez les composants et les fichiers, ne codez pas encore. Confirmez le plan, puis demandez-lui de l'implémenter. Les suivis doivent être chirurgicaux — « faire correspondre la chaîne H1 dans la spécification », « réduire l'espace du héros pour correspondre à la capture d'écran » — et non « refaire toute la page ».",
        "Pendant que l'agent s'exécute, vous pouvez le guider avec un suivi, approuver ou rejeter des commandes de terminal, et annuler les modifications que vous ne souhaitez pas. Traitez le mode agent comme interactif : itérez plutôt que d'attendre une première passe parfaite.",
        "Décrivez Copilot uniquement en termes généraux comme l'assistant de codage IA de GitHub avec un chat de style agent dans l'IDE. Les noms exacts des panneaux, les sélecteurs de modèles et la prise en charge des pièces jointes d'images varient selon la version et le plan — fiez-vous à la documentation produit actuelle pour les étiquettes des boutons."
      ]
    },
    {
      "heading": "Conseils pour une bonne boucle d'itération",
      "paragraphs": [
        "Séparez les passes de **structure** des passes **visuelles**. Faites d'abord correspondre les titres, les CTA et le nombre de cartes au Markdown ; puis ajustez l'espacement et la couleur par rapport à la capture d'écran. Mélanger les deux dans chaque message invite à des réécritures de la mise en page fonctionnelle.",
        "Gardez une seule source de vérité : le fichier LinkToPrompt édité. Lorsque l'agent dévie, collez uniquement la section non concordante et citez les critères d'acceptation — « L'étiquette du CTA principal correspond au prompt », « La barre latérale contient cinq éléments listés dans la section de reconstruction ».",
        "Les conditions d'arrêt sont importantes. Définissez ce qui est terminé avant de commencer : les étiquettes de navigation correspondent, le H1 du héros correspond, l'ordre des sections correspond, pas de statistiques inventées. Développez cette liste de contrôle avec [Ingénierie de prompt pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools).",
        "Limites honnêtes du produit : LinkToPrompt ne lit que le HTML public ; n'exécute pas entièrement les pages lourdes en JavaScript ; ne stocke pas les URL, les prompts ou les captures d'écran côté serveur ; OpenAI traite le contenu extrait pour le prompt textuel ; les captures d'écran ne sont pas envoyées à OpenAI par LinkToPrompt."
      ],
      "bullets": [
        "Un écran par génération si possible",
        "Plan → implémentation → différences de liste de contrôle",
        "Structure d'abord, polissage ensuite",
        "Vérifier les faits du prompt avant de livrer le contenu"
      ]
    },
    {
      "heading": "Flux de travail associés",
      "paragraphs": [
        "Préférez les habitudes de @-mention spécifiques à Cursor ? Voir [Comment cloner un site web avec Cursor](/blog/clone-website-with-cursor). Préférez Claude Code ou Windsurf ? Voir [Comment cloner un site web avec Claude Code](/blog/clone-website-with-claude-code) et [Cloner un site web avec Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Préférez Gemini ? Voir [Cloner un site web avec Gemini](/blog/clone-website-with-gemini).",
        "Vous construisez plutôt avec Lovable, Bolt ou v0 ? Voir [Transformer un site web en prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Vous voulez un squelette à remplir avant tout agent ? Voir [Prompt de clonage d'application web : un modèle copier-coller](/blog/web-app-clone-prompt-template). Conditions d'arrêt : [Ingénierie de prompt pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools).",
        "Recommencez à tout moment depuis [l'outil de la page d'accueil](/#tool) ou parcourez le [Blog](/blog) pour plus de guides de site web vers prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "Copilot peut-il simplement ouvrir l'URL en direct à la place ?",
      "answer": "Vous pouvez coller une URL dans le chat, mais les agents ont toujours besoin d'une description de page fiable. LinkToPrompt transforme une URL publique en un brief Markdown édité (et une capture d'écran optionnelle) que vous pouvez versionner dans Git et joindre de manière cohérente."
    },
    {
      "question": "La capture d'écran doit-elle réussir ?",
      "answer": "Non. LinkToPrompt génère le prompt textuel même lorsque la capture d'écran n'est pas disponible. Joignez l'image lorsque vous l'avez ; sinon, continuez avec le texte et notez vous-même les lacunes visuelles."
    },
    {
      "question": "Quel mode LinkToPrompt dois-je utiliser pour le mode agent de Copilot ?",
      "answer": "Utilisez Rebuild pour la structure et les CTA ; Design pour les tokens et la hiérarchie visuelle. De nombreux flux de travail exécutent les deux et fusionnent les sections en un seul fichier de référence avant de prompter Copilot."
    },
    {
      "question": "Est-ce la même chose que de copier la marque d'un autre site ?",
      "answer": "Non. Utilisez le flux de travail pour reconstruire la mise en page et la structure pour votre propre projet ou pour l'apprentissage. Remplacez les logos, les marques déposées et les actifs de marque distinctifs, sauf si vous avez l'autorisation."
    },
    {
      "question": "Cela fonctionnera-t-il sur une SPA fortement dépendante de JavaScript ?",
      "answer": "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, de sorte que les SPA peuvent être extraites de manière incomplète. Préférez une URL de marketing ou de documentation statique, ou ajoutez manuellement les régions manquantes avant de briefer Copilot."
    }
  ]
};

export default translation;
