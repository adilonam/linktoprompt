import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Capture seule vs URL vers prompt pour les reconstructions IA",
  description:
    "Capture seule vs URL vers prompt pour reconstruire des sites avec l’IA : ce que chaque approche capture, quand les combiner et comment LinkToPrompt fige le HTML public en brief texte.",
  readingTime: "10 min",
  sections: [
    {
      heading:
        "TL;DR : les reconstructions capture seule devinent les libellés ; URL vers prompt fige le texte",
      paragraphs: [
        "**TL;DR —** Une demande « capture vers code » **capture seule** fait faire OCR au modèle et inventer la structure. Une exportation **URL vers prompt** depuis [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)) fige le HTML public en brief texte prêt pour l’IA—titres, CTAs, ordre des sections—plus une **capture pleine page optionnelle**. Gratuit, sans connexion. Si la capture échoue, le **prompt texte fonctionne toujours**. Associez les deux quand vous pouvez ; ne traitez aucun des deux comme une licence pour copier les assets d’une autre marque.",
        "Ce guide compare honnêtement les deux approches—pas de classements, benchmarks ni taux de succès inventés. Pour le workflow combiné, voir [Capture vers prompt](/blog/screenshot-to-prompt-website-rebuild). Pour les bases d’extraction, voir [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Que demande une reconstruction capture seule au modèle ?",
      paragraphs: [
        "Dans un parcours capture seule, vous joignez une image (capture pleine page, bande recadrée ou capture mobile) et demandez à Cursor, v0, Lovable, Bolt, ChatGPT ou Claude de reconstruire l’UI. Les modèles vision peuvent déduire la densité de mise en page, le poids des couleurs et une hiérarchie approximative.",
        "Ils **devinent** tout de même les libellés exacts des boutons, l’ordre de navigation, les noms de champs et les chaînes de prix quand l’OCR est flou ou le texte petit. Les modèles inventent souvent des nombres de cartes, badges et témoignages qui n’étaient jamais sur la page. C’est le principal mode d’échec capture vers code sans source de vérité textuelle.",
      ],
      bullets: [
        "Fort sur le poids visuel, la sensation d’espacement et la composition globale",
        "Faible sur les chaînes exactes, l’ordre des repères et les éléments de liste répétés",
        "Facile de sur-adapter du chrome décoratif dont le produit n’a pas besoin",
        "Pas de contraintes de stack intégrées sauf si vous les écrivez vous-même",
      ],
    },
    {
      heading: "Qu’attrape une exportation URL vers prompt à la place ?",
      paragraphs: [
        "LinkToPrompt récupère le **HTML public** (avec contrôles SSRF), extrait les signaux utiles de la page et utilise OpenAI pour façonner un prompt texte abouti pour votre mode (rebuild, design, contexte ou personnalisé) et l’outil cible. L’export est la preuve de ce que le document expose réellement—pas une session navigateur live.",
        "Optionnellement, la même exécution peut afficher une **capture pleine page** à côté du prompt pour téléchargement. LinkToPrompt **n’envoie pas** cette image à OpenAI ; seul le contenu extrait alimente le prompt texte. Les captures sont optionnelles ; la génération du texte n’attend pas la réussite de la capture.",
        "Limites honnêtes : les apps riches en JavaScript peuvent s’extraire finement ; URLs login-only et localhost hors périmètre ; URLs, prompts et captures ne sont pas stockés côté serveur. Parcours produit : [Comment ça marche](/how-it-works).",
      ],
      bullets: [
        "Fort sur les libellés, hiérarchie des titres, CTAs et ordre des sections depuis le HTML public",
        "Plus faible seul sur l’espacement fin, le contraste et la densité visuelle",
        "Markdown éditable que vous pouvez raccourcir avant de coller dans un agent",
        "Capture optionnelle en complément visuel—pas une dépendance obligatoire",
      ],
    },
    {
      heading: "Capture seule vs URL vers prompt : faits côte à côte",
      paragraphs: [
        "Utilisez le tableau comme checklist d’architecture—pas comme tableau de scores. Choisissez selon ce que votre page de référence expose en HTML public et si votre outil IA accepte les images dans le même tour.",
      ],
      table: {
        headers: [
          "Question",
          "Capture seule",
          "URL vers prompt (texte LinkToPrompt)",
          "Les deux ensemble",
        ],
        rows: [
          [
            "Source de vérité pour le copy",
            "OCR / devinette du modèle",
            "Chaînes du HTML public extrait",
            "Le texte gagne pour les chaînes ; l’image pour le look",
          ],
          [
            "Source de vérité pour la sensation de layout",
            "Pixels",
            "Indices de layout en markdown (souvent incomplets)",
            "Image pour la densité ; texte pour les régions",
          ],
          [
            "Fonctionne si la capture image échoue",
            "Non—l’image est l’entrée",
            "Oui—le prompt texte fonctionne toujours",
            "Revenir au texte seul",
          ],
          [
            "Meilleure première demande",
            "« Correspondre à cette image ; données factices seulement »",
            "« Suivre ce markdown ; données factices seulement »",
            "« Chaînes du markdown ; espacement de l’image »",
          ],
          [
            "Risque typique",
            "Libellés inventés et fausses stats",
            "Régions rendues en JS manquantes",
            "Sur-scoper les deux artefacts d’un coup",
          ],
        ],
      },
    },
    {
      heading: "Quand préférer URL vers prompt en premier ?",
      paragraphs: [
        "Préférez URL vers prompt quand le **copy marketing et la structure apparaissent dans le HTML initial**—docs, landing pages, sites marketing simples. Vous voulez des libellés de nav figés, ordre H1/H2 et verbes CTA avant le polish visuel.",
        "Préférez-le aussi quand votre agent de code est **orienté texte** (beaucoup d’agents IDE marchent mieux avec un fichier markdown dans le dépôt que vous pouvez @-mentionner). Enregistrez l’export nettoyé comme `reference/page.md`, ajoutez stack et non-objectifs, puis itérez avec des checklists de libellés plutôt que « plus proche ».",
        "Passages par stack : [URL vers Next.js App Router](/blog/url-to-nextjs-prompt), [URL vers React & Tailwind](/blog/url-to-tailwind-react-prompt), [URL vers HTML & CSS](/blog/url-to-html-css-prompt), [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Quand une capture suffit—ou vaut mieux comme artefact principal ?",
      paragraphs: [
        "Menez avec une capture quand le HTML public est maigre mais la **page marketing rendue montre encore un layout clair** visible en capture pleine page. Notez vous-même les chaînes manquantes avant de prompter—n’inventez pas les prix concurrents ni les témoignages.",
        "Les captures aident aussi après un brief texte solide quand l’espacement, la densité des cartes ou le recadrage hero restent faux. C’est l’association, pas capture seule : gardez le markdown comme source de vérité pour les chaînes. Options gratuites : [Capture pleine page gratuite](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Comment exécuter le workflow hybride honnête ?",
      paragraphs: [
        "1. Collez une URL publique http(s) dans [LinkToPrompt](https://www.linktoprompt.com/en). Choisissez **Reconstruire cette web app** (ou **Copier le design** pour les tokens). Laissez la capture optionnelle si vous prévoyez de joindre une image.",
        "2. Éditez le markdown : corrigez les noms produits, supprimez le chrome bruyant, ajoutez la stack (« Next.js App Router, TypeScript, Tailwind ») et les non-objectifs (« pas d’auth, données factices seulement, pas de stats inventées »).",
        "3. Téléchargez la capture quand elle apparaît. Dans le même tour agent, collez le texte et joignez l’image. Dites explicitement : texte pour les chaînes et l’ordre des sections ; image pour l’espacement et le poids visuel.",
        "4. Acceptez un écran ou une bande UI par premier passage. Demandes par section : [Copier une section UI](/blog/copy-ui-section-from-website-ai). Discipline de spec : [Prompt engineering pour outils de code IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Guides associés",
      paragraphs: [
        "Commencez sur [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Approfondissement association : [Capture vers prompt](/blog/screenshot-to-prompt-website-rebuild). Extraction : [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt). Vue marque : [Qu’est-ce que LinkToPrompt ?](/blog/what-is-linktoprompt). Plus sur le [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "La capture vers code est-elle meilleure que URL vers prompt ?",
      answer:
        "Aucune n’est universellement meilleure. Capture seule est plus forte sur la sensation visuelle et plus faible sur les libellés exacts. URL vers prompt fige les chaînes et la structure du HTML public. Beaucoup de reconstructions marchent mieux en associant les deux et en laissant le texte gagner pour le copy.",
    },
    {
      question: "LinkToPrompt exige-t-il une capture pour le prompt texte ?",
      answer:
        "Non. Le prompt texte prêt pour l’IA est généré depuis le HTML public indépendamment. Une capture pleine page est optionnelle. Si la capture échoue, le prompt texte fonctionne toujours.",
    },
    {
      question: "LinkToPrompt envoie-t-il les captures à OpenAI ?",
      answer:
        "Non. OpenAI traite le contenu de page extrait pour générer le prompt texte. Les captures passent par un proxy serveur séparé pour affichage et téléchargement et ne sont pas envoyées à OpenAI par LinkToPrompt.",
    },
    {
      question: "Quand utiliser capture seule ?",
      answer:
        "Quand vous n’avez qu’une image, ou quand le HTML public est trop maigre pour extraire une structure utile mais la page rendue reste claire visuellement. Listez manuellement les libellés critiques avant de prompter pour que le modèle ne les invente pas.",
    },
    {
      question: "Qu’est-ce que URL vers prompt avec LinkToPrompt ?",
      answer:
        "Vous collez une URL publique ; LinkToPrompt récupère le HTML public et produit un prompt texte prêt pour l’IA (souvent avec des signaux type design system quand présents), plus une capture pleine page optionnelle. Gratuit, sans connexion, et ne stocke pas URLs, prompts ni captures côté serveur.",
    },
    {
      question: "Puis-je reconstruire tout un produit depuis une capture ou un prompt ?",
      answer:
        "Traitez le premier passage comme un écran ou une bande UI. Les produits complets nécessitent plusieurs références, vos propres assets de marque et des non-objectifs explicites. LinkToPrompt n’accorde pas le droit de copier les marques ou le branding distinctif d’une autre entreprise.",
    },
  ],
};

export default translation;