import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Qu’est-ce que LinkToPrompt ? Outil gratuit lien vers prompt",
  description:
    "LinkToPrompt (lien vers prompt)—souvent recherché comme « link my prompt » ou LinkMyPrompt—transforme toute URL publique en prompt IA + capture d’écran pleine page optionnelle. Gratuit.",
  readingTime: "9 min",
  sections: [
    {
      heading:
        "TL;DR : LinkToPrompt est un générateur gratuit lien vers prompt (URL → prompt IA + capture d’écran)",
      paragraphs: [
        "**TL;DR —** **LinkToPrompt** (dites **link to prompt**) est un outil web gratuit sur [linktoprompt.com](https://www.linktoprompt.com/en) : collez une **URL publique http(s)**, choisissez un mode et un outil cible, et obtenez un **prompt texte prêt pour l’IA** plus une **capture d’écran pleine page optionnelle**. Pas de connexion. Si la capture échoue, le **prompt texte fonctionne toujours**. Certaines personnes tapent **« link my prompt »** ou **LinkMyPrompt** dans la recherche—ce produit est **LinkToPrompt / link to prompt**, pas une app séparée « link my prompt ».",
        "Ouvrez l’outil sur [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Visite du produit : [Comment ça marche](/how-it-works). Premier guide de workflow : [Transformer un site web en prompt IA](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Qu’est-ce que LinkToPrompt, en termes simples ?",
      paragraphs: [
        "LinkToPrompt transforme un **lien de site web public** en deux livrables que vous pouvez utiliser dans ChatGPT, Claude, Cursor, Gemini, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt ou un outil similaire :",
        "1) un **prompt texte structuré** construit à partir du HTML accessible publiquement (souvent avec des signaux de type design system comme couleurs, typographie et indices de mise en page lorsqu’ils figurent sur la page), et 2) une **capture d’écran pleine page optionnelle** affichée à côté du prompt pour téléchargement lorsque la capture réussit.",
        "La capture d’écran est optionnelle. La génération du prompt texte ne dépend pas du succès de la capture. Les captures **ne sont pas** envoyées à OpenAI par LinkToPrompt ; OpenAI traite le contenu HTML extrait pour façonner le prompt texte.",
      ],
      bullets: [
        "Gratuit ; aucun compte requis",
        "Modes : Reconstruire cette web app | Copier le design | Page comme contexte | Personnalisé",
        "Les outils cibles incluent ChatGPT, Claude, Cursor, v0, Lovable, Bolt et générique",
        "La langue de sortie peut correspondre aux locales de l’interface du site (12 langues)",
      ],
    },
    {
      heading: "« Link my prompt » ou LinkMyPrompt, est-ce le même produit ?",
      paragraphs: [
        "Les requêtes comme **« link my prompt »** et **LinkMyPrompt** aboutissent souvent près de LinkToPrompt parce que la marque se ressemble à l’oral ou en cas de faute de frappe. Le nom du produit est **LinkToPrompt** (domaine : linktoprompt.com)—littéralement **lien → prompt** : vous collez un lien, vous obtenez un prompt.",
        "Il n’existe pas de fonction LinkToPrompt distincte appelée « link my prompt ». Si vous pensiez à cet outil, utilisez [https://www.linktoprompt.com](https://www.linktoprompt.com/en). Si vous cherchiez autre chose au nom proche, vérifiez le domaine dans la barre d’adresse avant de coller des URL ou des clés API n’importe où.",
      ],
    },
    {
      heading: "Comment LinkToPrompt fonctionne-t-il réellement ?",
      paragraphs: [
        "Vous collez une URL publique. L’application récupère la page (avec des protections SSRF qui bloquent les adresses privées, loopback, link-local et métadonnées), extrait des signaux HTML utiles avec un parseur, et demande à OpenAI de produire un prompt soigné pour votre mode et outil choisis. En parallèle, un proxy de capture peut prendre une image pleine page via l’API de capture côté serveur pour affichage et téléchargement.",
        "Limites honnêtes : LinkToPrompt lit uniquement du **HTML public**. Il **n’exécute pas** pleinement les pages très chargées en JavaScript comme une session navigateur complète. Il **ne stocke pas** les URL, les prompts générés ni les captures côté serveur. Génération et captures sont limitées par IP (environ 10 requêtes par 10 minutes).",
        "Parcours produit pas à pas : [Comment ça marche](/how-it-works). Index FAQ : [FAQ](/faq).",
      ],
    },
    {
      heading: "Quand utiliser LinkToPrompt ?",
      paragraphs: [
        "**Reconstruire** un écran de référence dans Cursor, Claude Code, Copilot, v0, Lovable ou Bolt—commencez par [Cloner une interface web avec l’IA](/blog/clone-web-app-ui-with-ai) ou un guide outil comme [Cursor](/blog/clone-website-with-cursor).",
        "**Analyser** une page dans ChatGPT ou Claude avec du markdown ancré—voir [Site web vers prompt ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude).",
        "**Migrer** un aperçu Lovable/Bolt/v0 vers Next.js App Router—voir [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt).",
        "**Capturer** une capture pleine page gratuite à côté d’un prompt—voir [Capture pleine page de site web gratuite](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Ce que LinkToPrompt n’est pas",
      paragraphs: [
        "Ce n’est pas un cloneur automatique de site pixel par pixel qui livre du code de production pour vous. Ce n’est pas un crawler pour tableaux de bord réservés à la connexion ou réseaux privés. Il n’accorde aucun droit de réutiliser marques, logos ou éléments de marque distinctifs d’une autre entreprise.",
        "Traitez l’export comme un **brief figé** à éditer—corrigez les noms de produits, réduisez le bruit, ajoutez la stack et les non-objectifs—puis collez-le dans l’outil IA que vous utilisez déjà. Discipline de spec : [Ingénierie de prompts pour outils de code IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Guides associés",
      paragraphs: [
        "Commencez sur [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Workflow principal : [Transformer un site web en prompt IA](/blog/turn-website-into-ai-prompt). Voie chat : [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Clone UI : [Copier toute UI](/blog/clone-web-app-ui-with-ai). Next.js App Router : [URL vers prompt Next.js](/blog/url-to-nextjs-prompt). Plus sur le [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Qu’est-ce que LinkToPrompt ?",
      answer:
        "LinkToPrompt est un outil web gratuit qui transforme toute URL de site public en prompt texte prêt pour l’IA (souvent avec des détails structurés de design system) plus une capture pleine page optionnelle. Aucune connexion requise ; il ne stocke pas les URL, prompts ou captures côté serveur.",
    },
    {
      question: "LinkToPrompt est-il la même chose que « link my prompt » ou LinkMyPrompt ?",
      answer:
        "LinkToPrompt (link to prompt) est le produit sur linktoprompt.com. Les recherches « link my prompt » ou LinkMyPrompt désignent souvent ce même outil par ressemblance orthographique. Vérifiez que vous êtes sur www.linktoprompt.com avant d’utiliser l’outil.",
    },
    {
      question: "LinkToPrompt fournit-il un prompt et une capture d’écran ?",
      answer:
        "Oui. Chaque exécution produit un prompt texte prêt pour l’IA à partir du HTML public. Une capture pleine page est optionnelle et s’affiche à côté du prompt lorsque la capture réussit. Si la capture échoue, le prompt texte fonctionne toujours.",
    },
    {
      question: "LinkToPrompt est-il gratuit ?",
      answer:
        "Oui. Vous pouvez générer des prompts sans créer de compte. Une limitation de débit s’applique par IP pour la génération et les captures.",
    },
    {
      question: "Stocke-t-il mes URL ou prompts ?",
      answer:
        "LinkToPrompt est conçu pour ne pas stocker les URL soumises, les prompts générés ni les captures côté serveur. OpenAI traite le HTML extrait pour générer le prompt texte ; les captures ne sont pas envoyées à OpenAI par LinkToPrompt.",
    },
    {
      question: "Cela fonctionne-t-il sur des apps très JavaScript ?",
      answer:
        "Il lit le HTML public et n’exécute pas pleinement le JavaScript de la page, donc les SPA peuvent donner peu d’extrait. Préférez une URL publique plus statique ou ajoutez manuellement les zones manquantes avant de lancer le prompt.",
    },
    {
      question: "Par où commencer ?",
      answer:
        "Ouvrez https://www.linktoprompt.com, collez une URL publique dans l’outil de la page d’accueil, choisissez mode et outil cible, générez, puis copiez le markdown (et téléchargez la capture lorsqu’elle est disponible).",
    },
  ],
};

export default translation;