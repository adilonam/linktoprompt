import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Capture d'écran vers Prompt : Associez une capture pleine page à du texte IA",
  "description": "Capture d'écran vers prompt : associez une capture de site web pleine page à l'exportation de texte IA de LinkToPrompt dans ChatGPT, Claude, Cursor, v0, Lovable ou Bolt — le prompt fonctionne toujours si l'image échoue.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "Les prompts textuels et les captures d'écran répondent à des questions différentes",
      "paragraphs": [
        "Lorsque vous reconstruisez un site web avec l'IA, un **prompt textuel** indique au modèle ce que dit la page et comment elle est structurée. Une **capture d'écran pleine page** montre comment ces éléments s'assemblent réellement : l'espacement, l'alignement, le contraste et le poids visuel que les résumés HTML ont tendance à aplanir.",
        "Associer les deux est la réponse pratique aux flux de travail « capture d'écran vers prompt » et « capture d'écran de site web vers prompt de code ». Collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com) ou utilisez [l'outil de la page d'accueil](/#tool). Vous obtenez un prompt textuel prêt pour l'IA à partir du HTML public de la page, ainsi qu'une capture d'écran pleine page facultative que vous pouvez télécharger et joindre dans la même session de chat ou de constructeur.",
        "Vous hésitez entre des briefs uniquement basés sur l'image et des briefs HTML-first ? Consultez la comparaison honnête [Capture d'écran seule vs URL-vers-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Pour les options de capture gratuites — y compris les fonctionnalités intégrées de Chrome/Firefox par rapport à un flux de travail URL — consultez [Capture d'écran de mon site web gratuite : capture pleine page + prompt IA](/blog/full-page-website-screenshot-free). Vous clonez une barre de navigation, un héros ou une section de prix ? Consultez [Copier n'importe quelle interface utilisateur d'un site web](/blog/copy-ui-section-from-website-ai). Ce guide explique à quoi sert chaque artefact, comment LinkToPrompt les produit, et comment les transmettre à ChatGPT, Claude, Cursor, v0, Lovable ou Bolt sans inventer de détails manquants."
      ]
    },
    {
      "heading": "Ce que LinkToPrompt génère à partir d'une URL",
      "paragraphs": [
        "Vous collez une **URL http(s) publique**. LinkToPrompt récupère le HTML de la page (avec des protections SSRF), extrait des signaux utiles et utilise OpenAI pour produire un prompt peaufiné, adapté à votre mode (reconstruction, design, contexte ou personnalisé) et à l'outil cible.",
        "En parallèle, lorsque l'option « Inclure une capture d'écran facultative » est activée, l'application demande une capture d'écran pleine page via son proxy de capture d'écran serveur (soutenu par l'API de capture d'écran saas-backend). Cette image est affichée à côté du prompt et peut être téléchargée. La capture d'écran n'est **pas** envoyée à OpenAI par LinkToPrompt ; seul le contenu extrait de la page est utilisé pour rédiger le prompt textuel.",
        "Si la capture d'écran échoue ou n'est pas disponible, le **prompt textuel fonctionne toujours**. La génération n'attend pas l'image. Cette séparation est importante : l'URL-vers-prompt est le chemin principal ; la capture d'écran est un compagnon visuel facultatif."
      ],
      "bullets": [
        "Prompt textuel : structure, texte, CTA et indications de mise en page à partir du HTML public",
        "Capture d'écran : aperçu pleine page facultatif pour un ancrage visuel",
        "Aucun historique côté serveur des URL, prompts ou captures d'écran",
        "Les applications lourdes en JS peuvent s'extraire de manière limitée ; la capture d'écran peut toujours aider à combler les lacunes visuelles que vous notez manuellement"
      ]
    },
    {
      "heading": "Pourquoi la paire est meilleure que l'un ou l'autre seul",
      "paragraphs": [
        "Une capture d'écran seule force le modèle à **OCRiser et deviner** : les étiquettes de boutons, la hiérarchie des titres et les champs de formulaire deviennent des pixels. Les modèles inventent souvent des systèmes d'espacement ou manquent des motifs de cartes répétés. Un prompt textuel seul est fort sur les chaînes de caractères et l'ordre des sections, mais plus faible sur la densité, l'espace blanc et l'impression qu'« cette bande est plus lourde que celle-là ».",
        "Ensemble, le prompt textuel est la **source de vérité pour les mots et la structure**, et la capture d'écran est la **source de vérité pour l'apparence**. Demandez au modèle de suivre le markdown pour les étiquettes et l'ordre des sections, et de faire correspondre la hiérarchie visuelle de l'image — sans inventer de texte qui ne figure pas dans le prompt.",
        "Pour un flux de travail d'extraction plus approfondi sans l'angle visuel, consultez [Comment transformer n'importe quel site web en prompt IA](/blog/turn-website-into-ai-prompt). Pour le cadrage des outils de codage après avoir les deux artefacts, consultez [Comment cloner une interface utilisateur d'application web avec l'IA](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "Étape par étape : URL vers prompt + capture d'écran",
      "paragraphs": [
        "Ouvrez [/#tool](/#tool), collez l'URL de référence publique, choisissez **Rebuild** (ou Design si vous avez principalement besoin de tokens), sélectionnez votre outil cible et laissez la capture d'écran facultative activée. Générez.",
        "Parcourez d'abord le markdown : corrigez les noms de produits, supprimez les éléments de navigation/pied de page superflus et ajoutez des contraintes de pile (« Next.js App Router, Tailwind »). Téléchargez la capture d'écran JPEG lorsqu'elle apparaît.",
        "Dans votre constructeur IA, collez le prompt modifié, puis joignez ou collez la capture d'écran dans la **même** interaction lorsque le produit prend en charge les images. Dites explicitement au modèle : « Utilisez le texte pour les chaînes de caractères et la structure exactes ; utilisez l'image pour l'espacement, l'alignement et le poids visuel. N'inventez pas de prix ou de témoignages. »",
        "Les reconstructions de pages de destination bénéficient d'une carte de conversion en plus de cette paire — voir [Comment écrire un bon prompt pour reconstruire une page de destination](/blog/rebuild-landing-page-prompt)."
      ],
      "bullets": [
        "Modifiez le prompt textuel avant de joindre l'image",
        "Un écran de référence par session si possible",
        "Indiquez les non-objectifs (pas d'authentification, données fictives uniquement) dans le bloc de texte",
        "Si la capture d'écran est manquante, continuez avec le texte et notez vous-même les inconnues visuelles"
      ]
    },
    {
      "heading": "Comment joindre les deux dans chaque constructeur IA",
      "paragraphs": [
        "**ChatGPT et Claude :** Collez le prompt, puis téléchargez ou collez la capture d'écran téléchargée dans le même message. Les chats compatibles avec la vision utilisent l'image pour la mise en page tandis que le texte maintient les étiquettes exactes. LinkToPrompt met en évidence cette astuce lorsque ChatGPT ou Claude est sélectionné comme cible.",
        "**Cursor :** Conservez le prompt nettoyé comme fichier de dépôt (par exemple `reference-page.md`) et déposez la capture d'écran dans un dossier `references/`. Mentionnez les deux dans le message de l'agent (`@reference-page.md` plus l'image). Demandez d'abord la structure, puis le polissage visuel par rapport à la capture d'écran. Pour un chemin de bout en bout axé sur Cursor, consultez [Comment cloner un site web avec Cursor](/blog/clone-website-with-cursor).",
        "**v0, Lovable et Bolt :** Collez le prompt de reconstruction ou de design dans le chat du constructeur, puis joignez la capture d'écran si l'interface utilisateur accepte les images. Si un constructeur est uniquement textuel dans votre plan, utilisez quand même le prompt textuel et décrivez un ou deux indices visuels de la capture d'écran dans une courte liste à puces (largeur maximale du contenu, sensation d'espacement des cartes, recadrage de l'image d'en-tête). Pour une liste de contrôle de collage constructeur par constructeur, consultez [Lovable, Bolt & v0 prompt depuis n'importe quel site web](/blog/website-to-lovable-bolt-v0-prompt). Vous déplacez un aperçu terminé vers Next.js ? Consultez [Lovable.dev vers Next.js : flux de travail de prompt IA](/blog/lovable-to-nextjs-prompt).",
        "Pour tous les outils, préférez des **critères d'acceptation** qui citent les deux sources : « Le H1 correspond à la chaîne de caractères du prompt » et « l'empilement du héros correspond à la capture d'écran sur ordinateur de bureau ». Ce style de liste de contrôle est développé dans [Ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Vous préférez une déconstruction de la structure avant de joindre des images ? Consultez [Comment faire de la rétro-ingénierie d'un site web avec l'IA](/blog/reverse-engineer-website-with-ai)."
      ]
    },
    {
      "heading": "Quand la capture d'écran est la plus utile — et quand elle ne l'est pas",
      "paragraphs": [
        "Les captures d'écran sont utiles lorsque la page est **visuellement dense** : couches superposées, grilles inhabituelles, échelles de caractères serrées ou couleurs de marque que l'extraction ne capture que partiellement. Elles sont également utiles lorsque le HTML public est mince mais que la page marketing rendue présente toujours une mise en page claire que vous pouvez voir dans la capture.",
        "Elles sont moins utiles pour les longues pages de documentation où le modèle a principalement besoin des titres et du corps du texte, ou lorsque la capture échoue. Dans ces cas, fiez-vous au prompt textuel et ajoutez vos propres notes. LinkToPrompt ne lit que le HTML public et n'exécute pas entièrement les applications lourdes en JavaScript, donc aucun des deux artefacts n'est un clone parfait d'un navigateur en direct.",
        "Ne considérez jamais une capture d'écran comme une autorisation de copier une marque distinctive ou des actifs protégés. La paire est une **aide à la spécification** pour la reconstruction avec votre propre identité de produit, sauf si vous avez les droits sur la référence. D'autres transferts d'agents sont disponibles sur le [Blog](/blog), y compris [GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Que signifie « capture d'écran vers prompt » avec LinkToPrompt ?",
      "answer": "Cela signifie utiliser une capture d'écran pleine page avec un prompt textuel généré à partir d'une URL publique. LinkToPrompt crée le prompt textuel à partir du HTML récupéré via OpenAI et peut afficher une capture d'écran facultative à côté pour que vous puissiez la télécharger et la joindre dans un constructeur IA."
    },
    {
      "question": "La capture d'écran est-elle nécessaire pour que le prompt textuel fonctionne ?",
      "answer": "Non. Le prompt textuel est généré indépendamment. Si le backend de capture d'écran est indisponible ou si vous désactivez l'option, vous obtenez toujours le prompt prêt pour l'IA."
    },
    {
      "question": "LinkToPrompt envoie-t-il la capture d'écran à OpenAI ?",
      "answer": "Non. OpenAI traite le contenu extrait de la page pour générer le prompt textuel. La capture d'écran est réalisée via un proxy serveur distinct et n'est pas envoyée à OpenAI par LinkToPrompt."
    },
    {
      "question": "Puis-je reconstruire un site à partir d'une capture d'écran seule ?",
      "answer": "Vous pouvez essayer, mais les modèles interprètent souvent mal les étiquettes et inventent la structure. Associer la capture d'écran à une exportation de texte URL-vers-prompt donne des chaînes de caractères, un ordre de section et des contraintes plus clairs."
    },
    {
      "question": "Quel mode dois-je utiliser pour un flux de travail de capture d'écran de site web vers prompt de code ?",
      "answer": "Utilisez Rebuild lorsque vous souhaitez des régions de mise en page et des indices interactifs pour les outils de codage. Utilisez Design lorsque les tokens et la hiérarchie visuelle sont les plus importants. Beaucoup de gens génèrent Rebuild, puis ajoutent un court extrait de Design avant de joindre la capture d'écran."
    }
  ]
};

export default translation;
