import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de conversion Lovable.dev vers Next.js",
  "description": "Prompt de conversion Lovable.dev vers Next.js depuis une URL de prévisualisation publique : Markdown prêt pour l’IA + capture pleine page optionnelle, puis échafaudage App Router dans Cursor.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Réponse courte : prompt de conversion Lovable.dev vers Next.js depuis une URL publique",
      "paragraphs": [
        "**Réponse courte :** Un **prompt de conversion Lovable.dev vers Next.js** (même idée pour un **prompt de conversion Lovable vers Next.js**, ou Bolt/v0) commence par coller l’**URL publique de prévisualisation déployée** dans [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)). Vous obtenez du Markdown prêt pour l’IA qui décrit la page visible, plus une **capture d’écran pleine page optionnelle**. Collez ce briefing dans Cursor, Claude Code ou un autre agent et demandez un scaffold **Next.js App Router** + Tailwind.",
        "Ce n’est pas un exporteur du code source Lovable/Bolt/v0. LinkToPrompt lit du **HTML public**, construit un briefing structuré et laisse la génération de code à votre agent. Si la capture est indisponible, le **prompt texte fonctionne toujours**. Guide frère Bolt : [Bolt.new vers Next.js](/blog/bolt-to-nextjs-prompt).",
        "Dans l’autre sens—alimenter une URL concurrente ou marketing dans Lovable/Bolt/v0—voir [Site web vers prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Pour les habitudes de fichiers Cursor : [Prompt de clone Cursor](/blog/clone-website-with-cursor). Chat Gemini ou AI Studio plutôt qu’un agent IDE ? Voir [Cloner un site web avec Gemini](/blog/clone-website-with-gemini). Discipline de spec après export : [Prompt engineering pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Moderniser d’abord votre site en ligne ? Voir [Refondre votre site web avec l’IA](/blog/redesign-website-with-ai-prompt). Squelette réutilisable : [Prompt de clone d’app web : modèle copier-coller](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Quand ce workflow aide",
      "paragraphs": [
        "Les équipes prototypent souvent dans Lovable, Bolt ou v0, puis veulent un **dépôt qu’elles possèdent** : routes App Router, composants partagés, CI et contrôle de déploiement sur Vercel ou ailleurs. Les boutons d’export et « télécharger le code » varient selon le builder et l’offre ; un **prompt figé en forme de page** aide même si vous avez déjà des fichiers générés.",
        "Utilisez ce chemin quand vous voulez **coller à la prévisualisation live**—ordre des sections, libellés, CTAs et indices de mise en page—dans une base Next.js neuve ou existante. Passez si vous n’avez besoin que d’une démo ponctuelle dans le builder."
      ],
      "bullets": [
        "Vous avez une URL publique de prévisualisation Lovable/Bolt/v0",
        "Vous visez Next.js App Router + Tailwind comme stack",
        "Vous éditez le prompt avant de demander à un agent d’écrire les fichiers",
        "Vous acceptez que backends, auth et logique JS cachée sont hors scope"
      ]
    },
    {
      "heading": "Étape par étape : de l’URL déployée au scaffold Next.js",
      "paragraphs": [
        "**1. Publiez ou ouvrez la prévisualisation.** Utilisez une URL http(s) publique où le texte important apparaît sans connexion. Espaces privés et localhost sont hors scope pour LinkToPrompt.",
        "**2. Générez le prompt.** Ouvrez [/#tool](/#tool), collez l’URL, choisissez **Reconstruire cette application web**, outil cible **Cursor** (ou **generic**), gardez la capture optionnelle si vous prévoyez une image. Générez, puis parcourez le markdown pour copy hero manquant, mauvais libellés de nav ou footers bruyants.",
        "**3. Éditez pour Next.js.** Préfixez un court bloc stack : « Next.js App Router, TypeScript, Tailwind CSS. Créez `app/page.tsx` et des composants ciblés sous `components/`. Données mock uniquement ; pas d’auth ; pas d’API live. » Noms de composants fonctionnels (`Hero`, `PricingCard`) et non-objectifs explicites.",
        "**4. Scaffold dans votre agent.** Dans Cursor ou Claude Code, créez ou ouvrez un dépôt Next.js App Router vide. Collez le prompt nettoyé (et attachez la capture si l’outil accepte les images). Demandez d’abord un plan : routes, composants, fixtures mock—puis l’implémentation.",
        "**5. Itérez avec des diffs.** Comparez libellés de nav et verbes de CTA au prompt. Répondez avec des écarts de checklist (« La grille features a trois cartes, pas quatre ») plutôt que « rapproche-le ». Structure d’abord ; polish visuel ensuite avec la capture."
      ],
      "bullets": [
        "Un écran ou landing par premier passage",
        "Markdown édité dans le dépôt (par ex. `reference/lovable-preview.md`)",
        "Capture optionnelle ; prompt texte requis",
        "Critères d’acceptation avant passes de polish"
      ]
    },
    {
      "heading": "Structure de prompt exemple (après LinkToPrompt)",
      "paragraphs": [
        "Après génération et trim de l’export, visez un briefing que l’agent peut @-mentionner comme un seul fichier. Forme pratique :"
      ],
      "bullets": [
        "Objectif : Reconstruire cette prévisualisation publique en Next.js App Router + Tailwind ; données mock uniquement",
        "Stack : TypeScript, répertoire app/, server components par défaut, client seulement si besoin",
        "Non-objectifs : auth, paiements, vraies APIs, CMS, animation pixel-perfect",
        "Référence : collez les sections rebuild LinkToPrompt (nav, hero, bandes, CTAs, footer)",
        "Tokens : couleurs primaire/secondaire et familles de polices si présentes ; sinon noter les inconnus",
        "Acceptation : ordre des sections OK ; chaînes H1 et CTA principal OK ; pas de stats inventées"
      ]
    },
    {
      "heading": "Garder composants et Tailwind sains",
      "paragraphs": [
        "Demandez à l’agent de **mapper les régions vers des composants** avant un seul énorme `page.tsx`. Header, hero, grille de features, pricing, FAQ et footer méritent chacun un fichier. Boutons et cartes partagés dans `components/ui` ou similaire.",
        "Préférez du **Tailwind utilitaire** qui reflète l’espacement du prompt et de la capture plutôt qu’un second design system. Pour des tokens mieux extraits, lancez le mode Design sur la même URL et ne collez que le bloc couleur/typo—voir [Copier le design system d’un site avec l’IA](/blog/copy-website-design-system-ai).",
        "Si le builder utilisait des cartes génériques, nommez les props depuis les chaînes de référence (`title`, `description`, `ctaLabel`) pour que les classes Tailwind restent sur du vrai contenu, pas du latin placeholder oublié."
      ]
    },
    {
      "heading": "Limites honnêtes",
      "paragraphs": [
        "LinkToPrompt décrit la **page publique visible**. Il **n’exporte pas** le source projet Lovable/Bolt/v0, server actions, schémas de base ni config propriétaire du builder. Il **n’exécute pas** pleinement les shells JS lourds ; les SPA peuvent être minces—préférez une URL marketing ou docs, ou ajoutez les régions manquantes à la main.",
        "La capture pleine page optionnelle sert seulement d’ancrage visuel. Les captures **ne sont pas** envoyées à OpenAI par LinkToPrompt ; OpenAI traite le HTML extrait pour le prompt texte. LinkToPrompt ne stocke pas URLs, prompts ni captures côté serveur.",
        "Droits d’auteur, marques et trade dress s’appliquent toujours. Reconstruisez avec votre propre identité produit sauf droits sur l’UI et le copy de référence."
      ]
    },
    {
      "heading": "Workflows associés",
      "paragraphs": [
        "Démarrez la conversion depuis [l’outil de la page d’accueil](/#tool). Étapes paste builder : [Prompt Lovable, Bolt & v0 depuis n’importe quel site](/blog/website-to-lovable-bolt-v0-prompt). Clone UI multi-outils : [Prompt clone d’app web : copier toute UI avec l’IA](/blog/clone-web-app-ui-with-ai).",
        "Chemins agent : [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Discipline de spec : [Prompt engineering pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Démontage structure : [Reverse-engineer un site web avec l’IA](/blog/reverse-engineer-website-with-ai). Parcourir le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Qu’est-ce qu’un prompt de conversion Lovable.dev vers Next.js ?",
      "answer": "C’est un briefing Markdown prêt pour l’IA d’une page de prévisualisation publique Lovable (ou Bolt/v0)—généré en collant l’URL live dans LinkToPrompt—plus une capture pleine page optionnelle. Vous collez ce briefing dans Cursor ou un autre agent et demandez un scaffold Next.js App Router + Tailwind. Ce n’est pas un téléchargement du source privé du builder."
    },
    {
      "question": "Comment obtenir un prompt de conversion Lovable vers Next.js ?",
      "answer": "Publiez ou ouvrez l’URL de prévisualisation publique, collez-la dans LinkToPrompt en mode Rebuild, copiez ou téléchargez le Markdown, préfixez une ligne stack Next.js App Router + TypeScript + Tailwind, puis collez dans Cursor (ou Claude Code) et demandez un plan avant les fichiers."
    },
    {
      "question": "LinkToPrompt peut-il exporter mon code source Lovable ou Bolt ?",
      "answer": "Non. Il récupère du HTML public et génère un prompt texte prêt pour l’IA (plus une capture pleine page optionnelle). Votre agent de codage utilise ce briefing pour scaffold Next.js—il ne reçoit pas les fichiers projet privés du builder."
    },
    {
      "question": "La capture doit-elle réussir pour convertir vers Next.js ?",
      "answer": "Non. Le prompt texte est généré seul. Attachez la capture pleine page quand disponible pour espacement et poids visuel ; si la capture échoue, continuez avec le markdown et notez vous-même les écarts visuels."
    },
    {
      "question": "Quel mode LinkToPrompt utiliser ?",
      "answer": "Rebuild pour structure de sections, CTAs et régions de composants visant Next.js. Design quand vous avez surtout besoin de couleurs, typo et espacement. Beaucoup de conversions font Rebuild d’abord, puis un court extrait Design pour les tokens."
    },
    {
      "question": "Cela recrée-t-il auth, bases de données ou routes API de Lovable ?",
      "answer": "Non. Le prompt décrit ce qui est visible sur la page publique. Listez les non-objectifs (pas d’auth, données mock uniquement) pour que l’agent n’invente pas un demi-backend. Branchez les vraies données dans un passage ultérieur."
    },
    {
      "question": "Cela fonctionne-t-il aussi pour les prévisualisations Bolt.new et v0 ?",
      "answer": "Oui. Toute URL de prévisualisation publique se colle de la même façon. Indiquez Next.js App Router comme stack cible dans le prompt édité, quel que soit le builder qui héberge la prévisualisation."
    }
  ]
};

export default translation;
