import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Site web vers PRD : Prompt de spécification produit pour les constructeurs d'IA",
  "description": "Site web vers PRD : transformez n'importe quelle URL d'application web publique en un prompt de spécification produit, avec une capture d'écran pleine page facultative — récits, exigences et critères d'acceptation pour les constructeurs d'IA.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Réponse courte : site web vers PRD à partir d'une URL publique",
      "paragraphs": [
        "Un flux de travail **site web vers PRD** transforme une application web publique ou une URL marketing en un **prompt de spécification produit** — énoncé du problème, utilisateurs, tâches à accomplir, exigences d'écran, champs de données et critères d'acceptation — avant de demander à un constructeur d'IA d'écrire du code. Collez l'URL dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [l'outil de la page d'accueil](/#tool)), générez un prompt textuel prêt pour l'IA ainsi qu'une **capture d'écran pleine page facultative**, puis reformulez cet export en un PRD que le constructeur pourra exécuter. Si la capture échoue, le **prompt textuel fonctionne toujours**.",
        "Ce n'est pas la même chose qu'un brief de reconstruction pixel par pixel. Les guides de reconstruction figent les étiquettes et la mise en page pour le clonage d'interface utilisateur ; un PRD fige l'**intention du produit** — à qui il est destiné, ce qui doit fonctionner et ce qui est hors de portée — afin que Cursor, Claude, Copilot, Lovable, Bolt ou v0 n'inventent pas de fonctionnalités à partir d'une simple capture d'écran.",
        "Commencez par les bases de l'extraction dans [Comment transformer un site web en prompt IA](/blog/turn-website-into-ai-prompt). Vous préférez une analyse de structure avant les exigences ? Voir [Comment faire de la rétro-ingénierie d'un site web avec l'IA](/blog/reverse-engineer-website-with-ai). Lorsque vous êtes prêt à coder l'interface utilisateur, continuez avec [Clonage d'application web : copier n'importe quelle interface utilisateur avec l'IA](/blog/clone-web-app-ui-with-ai), [Comment cloner un site web avec Cursor](/blog/clone-website-with-cursor), ou [Prompt de site web vers Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt). Discipline de spécification après le PRD : [Ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Quand un prompt PRD l'emporte sur un prompt de reconstruction",
      "paragraphs": [
        "Utilisez un **prompt de spécification produit** lorsque la page en direct est une référence pour *ce que le produit fait*, et non un design que vous devez reproduire pixel par pixel. Cas typiques : analyse concurrentielle pour votre propre feuille de route, transformation d'un site marketing concurrent en récits de backlog, ou briefing d'un constructeur d'IA avant de choisir une pile technologique.",
        "Restez sur une reconstruction ou un export de design lorsque la fidélité de la mise en page, des CTA et de la hiérarchie visuelle est l'objectif — ces chemins sont couverts dans [prompt de page d'atterrissage pour les outils de codage IA](/blog/rebuild-landing-page-prompt) et [copier les couleurs et polices de site web avec l'IA](/blog/copy-website-design-system-ai).",
        "Les limites honnêtes du produit s'appliquent toujours : LinkToPrompt ne lit que le **HTML public**, n'exécute pas entièrement les applications lourdes en JavaScript et ne stocke pas les URL, les prompts ou les captures d'écran côté serveur. Préférez une URL publique de marketing, de tarification ou de documentation où le contenu apparaît dans le document initial."
      ],
      "bullets": [
        "PRD d'abord : portée floue, nombreux intervenants, ou reconstruction à partir de zéro pour votre marque",
        "Reconstruction d'abord : un seul écran, correspondance étroite de l'ordre des sections et des étiquettes",
        "Design d'abord : jetons et rôles visuels sans langage produit complet",
        "Toujours modifier l'export LinkToPrompt avant de l'appeler un PRD"
      ]
    },
    {
      "heading": "Étape 1 : Générer le brief de la page (+ capture d'écran facultative)",
      "paragraphs": [
        "Ouvrez [/#tool](/#tool). Collez une **URL http(s) publique**. Choisissez **Rebuild** lorsque vous souhaitez des régions, des CTA et des étiquettes de type champ ; choisissez **Context** lorsque vous avez principalement besoin d'un récit lisible pour la recherche. Définissez l'outil cible sur le constructeur que vous allez briefer ensuite (Cursor, Lovable, Bolt, v0, ChatGPT, Claude, ou générique).",
        "Générez, puis parcourez le markdown : corrigez les noms de produits, supprimez les lignes de pied de page/légales superflues et notez les régions manquantes qui ont été rendues côté client. Téléchargez la capture d'écran pleine page facultative lorsqu'elle apparaît — joignez-la plus tard comme base visuelle, et non comme substitut aux exigences. Les captures d'écran ne sont pas envoyées à OpenAI par LinkToPrompt.",
        "Pour une visite guidée du produit (récupération → extraction → génération), consultez [Comment ça marche](/how-it-works). Pour des alternatives de capture gratuites, consultez [Capture d'écran de site web pleine page gratuite à partir de n'importe quelle URL](/blog/full-page-website-screenshot-free)."
      ],
      "bullets": [
        "Une URL / un écran principal par première passe PRD",
        "Le markdown édité est la source de vérité ; le site en direct peut changer demain",
        "Capture d'écran facultative ; le prompt textuel est requis pour le squelette du PRD"
      ]
    },
    {
      "heading": "Étape 2 : Reformuler l'export en un squelette de PRD",
      "paragraphs": [
        "Gardez les sections LinkToPrompt comme **preuves**, puis réécrivez le début du document comme une spécification produit. Un squelette fiable ressemble à ceci :"
      ],
      "bullets": [
        "Problème : un paragraphe sur la douleur utilisateur que la page implique",
        "Utilisateurs et tâches : qui arrive ici et ce qu'ils essaient d'accomplir",
        "Dans le périmètre / hors du périmètre : écrans, authentification, paiements, administration — soyez explicite",
        "Exigences fonctionnelles : comportements numérotés déduits des CTA, formulaires et navigation",
        "Contenu et données : champs, listes, états vides, uniquement des données fictives",
        "Non fonctionnel : pile technologique, accessibilité, points de rupture réactifs qui vous intéressent",
        "Critères d'acceptation : chaînes de liste de contrôle liées au prompt (pas de métriques inventées)",
        "Référence : markdown LinkToPrompt nettoyé + note de pièce jointe de capture d'écran facultative"
      ]
    },
    {
      "heading": "Étape 3 : Rédiger des exigences que les constructeurs d'IA peuvent exécuter",
      "paragraphs": [
        "Traduisez l'interface utilisateur visible en **exigences testables**, pas en impressions. « Le CTA principal lance l'essai » devient « L'étiquette du bouton principal correspond à la chaîne de référence ; le clic ouvre un stub `/signup` avec un succès simulé. » Les formulaires deviennent des listes de champs : nom, type, requis, indice de validation.",
        "Interdisez les preuves sociales inventées : si la référence montre des témoignages ou des statistiques que vous ne livrerez pas, marquez-les comme des **placeholders à remplacer** ou à **omettre dans la v1**. Ne demandez jamais au modèle d'inventer des évaluations, des nombres d'utilisateurs ou des récompenses.",
        "Nommez les fichiers ou les limites de route lorsque la destination est un agent de codage : `app/page.tsx`, `components/hero.tsx`, `lib/mock-data.ts`. Les outils axés sur le constructeur (Lovable, Bolt, v0) préfèrent le langage produit et les noms d'écran aux chemins de fichiers — voir [Prompt de site web vers Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Pour les agents d'IDE, enregistrez le PRD sous `docs/prd-reference.md` et mentionnez-le dans [Cursor](/blog/clone-website-with-cursor) ou [le mode agent de GitHub Copilot](/blog/clone-website-with-github-copilot). Vous exportez plus tard un aperçu de constructeur terminé vers App Router ? Voir [Lovable.dev vers Next.js : flux de travail de prompt IA](/blog/lovable-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Exemple de bloc de prompt PRD (à remplir à partir de votre export)",
      "paragraphs": [
        "Après le nettoyage, ajoutez un court bloc comme suit, puis collez le corps de LinkToPrompt sous un titre `## Extraction de la page de référence` :"
      ],
      "bullets": [
        "Objectif : reconstruire cet unique écran public comme notre démo produit avec des données fictives",
        "Utilisateurs : visiteur pour la première fois évaluant l'offre ; tâche = comprendre la valeur et utiliser le CTA principal",
        "Hors du périmètre : authentification, facturation, API en direct, administration, navigation multi-pages au-delà des liens listés",
        "Pile technologique : Next.js App Router, TypeScript, Tailwind (ou votre valeur par défaut de constructeur)",
        "Acceptation : H1 et CTA principal correspondent aux chaînes de référence ; l'ordre des sections correspond ; pas de statistiques inventées",
        "Visuel : utilisez la capture d'écran facultative pour l'espacement/le poids uniquement lorsqu'elle est jointe"
      ]
    },
    {
      "heading": "Liste de contrôle de révision avant de confier à un constructeur d'IA",
      "paragraphs": [
        "Confirmez que chaque ligne d'acceptation correspond à quelque chose dans l'extraction nettoyée ou à votre propre voix produit — et non à des métriques concurrentes devinées. Confirmez que les non-objectifs apparaissent deux fois : une fois dans l'en-tête du PRD et une fois dans le premier message de chat au constructeur.",
        "Si la page est principalement une page d'atterrissage de conversion, fusionnez la structure de conversion de [Prompt de page d'atterrissage pour les outils de codage IA](/blog/rebuild-landing-page-prompt). Si vous avez encore besoin d'un squelette de clone à remplir après le PRD, utilisez [Prompt de clone d'application web : un modèle copier-coller](/blog/web-app-clone-prompt-template).",
        "Les conditions d'arrêt appartiennent au même fichier : ce que signifie « terminé », ce qu'il ne faut pas refactoriser et quels tests ou vérifications manuelles exécuter. Développez cette couche avec [Ingénierie des prompts pour les outils de codage IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Flux de travail associés",
      "paragraphs": [
        "Aperçu de l'extraction : [Comment transformer un site web en prompt IA](/blog/turn-website-into-ai-prompt). Analyse de structure : [Rétro-ingénierie d'un site web avec l'IA](/blog/reverse-engineer-website-with-ai). Chemins de clonage d'interface utilisateur : [Clonage d'application web](/blog/clone-web-app-ui-with-ai), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini).",
        "Constructeurs : [Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt), [Lovable vers Next.js](/blog/lovable-to-nextjs-prompt). Contexte de chat : [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Captures gratuites : [Capture d'écran de site web pleine page](/blog/full-page-website-screenshot-free). Parcourir le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Que signifie « site web vers PRD » ?",
      "answer": "Cela signifie transformer une URL de site web ou d'application web publique en un prompt de type exigences produit — utilisateurs, portée, exigences et critères d'acceptation — afin qu'un constructeur d'IA puisse implémenter votre produit plutôt que de deviner à partir d'une simple URL ou d'une capture d'écran."
    },
    {
      "question": "En quoi un prompt PRD est-il différent d'un prompt de reconstruction ?",
      "answer": "Un prompt de reconstruction met l'accent sur les régions de mise en page, les étiquettes et la hiérarchie visuelle pour le clonage d'un écran. Un prompt PRD met l'accent sur l'intention du produit, la portée et les exigences testables. Vous partez souvent du même export LinkToPrompt et réécrivez le début du document."
    },
    {
      "question": "LinkToPrompt génère-t-il automatiquement un PRD finalisé ?",
      "answer": "Non. Il génère un brief de page prêt pour l'IA à partir du HTML public, plus une capture d'écran pleine page facultative. Vous reformulez ce brief en sections PRD et en critères d'acceptation avant de le confier à un constructeur."
    },
    {
      "question": "Ai-je besoin de la capture d'écran pour un flux de travail site web vers PRD ?",
      "answer": "Non. Le prompt textuel est suffisant pour rédiger les exigences. Joignez la capture d'écran facultative lorsque vous souhaitez une base visuelle pour l'espacement et la hiérarchie. Si la capture échoue, continuez avec le prompt textuel."
    },
    {
      "question": "Quel mode LinkToPrompt dois-je utiliser pour un PRD ?",
      "answer": "Utilisez Rebuild lorsque les CTA, les formulaires et la structure des sections sont importants pour les exigences. Utilisez Context lorsque vous avez principalement besoin d'un récit de page lisible pour la recherche. De nombreuses équipes exécutent Rebuild une fois, puis éditent l'export en titres de PRD."
    },
    {
      "question": "Puis-je utiliser cela pour des tableaux de bord de produits authentifiés ?",
      "answer": "LinkToPrompt ne récupère que le HTML public. Pour les applications nécessitant une connexion, utilisez une URL publique de marketing ou de documentation, ou collez vous-même les régions manquantes dans le PRD."
    },
    {
      "question": "L'IA inventera-t-elle des métriques ou des témoignages dans le PRD ?",
      "answer": "Elle pourrait le faire à moins que vous ne l'interdisiez. Indiquez que les statistiques, les récompenses et les citations doivent provenir de la référence nettoyée ou de votre propre copie approuvée — et supprimez tout ce qui a été inventé lors de la révision."
    }
  ]
};

export default translation;
