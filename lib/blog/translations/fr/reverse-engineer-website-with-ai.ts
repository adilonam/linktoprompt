import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Rétroconcevoir un site web avec l’IA (prompt + capture d’écran)",
  description:
    "Rétroconcevez tout site public avec l’IA : prompt de démontage/reconstruction plus capture pleine page optionnelle—gratuit, sans connexion—pour Cursor, Bolt, v0, Lovable ou Claude.",
  readingTime: "12 min",
  sections: [
    {
      heading:
        "TL;DR : URL publique → brief de démontage + prompt de rebuild + capture optionnelle",
      paragraphs: [
        "**LinkToPrompt** est un outil web gratuit (sans connexion) qui transforme toute URL de site public en prompt texte prêt pour l’IA—souvent avec des détails structurés du design system—plus une capture pleine page optionnelle. Pour **rétroconcevoir un site web avec l’IA**, traitez la page en direct comme une référence à **analyser**, pas à voler : collez l’URL sur [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool), décomposez mise en page, composants et CTA, puis reconstruisez dans Cursor, Bolt, v0, Lovable ou Claude. Si la capture échoue, le **prompt texte fonctionne toujours**.",
        "Associez ce parcours à [Prompt de clonage de site : URL gratuite vers prompt IA + capture](/blog/turn-website-into-ai-prompt), [Capture d’écran vers prompt pour rebuilds de sites](/blog/screenshot-to-prompt-website-rebuild), [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt) et [Clone d’app web : copier toute UI avec l’IA](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Ce que « reverse engineer website design » devrait signifier",
      paragraphs: [
        "Une rétroconception utile, c’est la **lecture structurelle** : quelles bandes s’empilent sur la page, quels morceaux d’UI se répètent, comment la nav et les CTA orientent l’attention, et quels rôles typo/espacement rendent la hiérarchie lisible. Ce n’est pas arracher des assets, cloner des logos ou livrer une marque sosie.",
        "Commencez par un écran public—marketing, tarifs ou docs—où le texte apparaît dans le HTML initial. LinkToPrompt ne lit que du HTML public et n’exécute pas pleinement les apps lourdes en JavaScript ; préférez une URL statique quand les SPA extraient peu. Rédigez d’abord le démontage en langage simple (sections → composants → tokens → interactions) ; les modèles inventent des cartes génériques pour « fais comme ce site », mais suivent un brief figé avec sections ordonnées. Rebuilds code après démontage : [Clone d’app web avec l’IA : URL vers prompt de rebuild](/blog/clone-web-app-ui-with-ai).",
      ],
      bullets: [
        "Une URL publique / un écran par passe d’analyse",
        "Structure et libellés avant le polish visuel",
        "Branding propre avant toute livraison publique ou client",
        "Un brief édité bat un message chat nu « clone ça »",
      ],
    },
    {
      heading: "Étape par étape avec les modes LinkToPrompt",
      paragraphs: [
        "Ouvrez [/#tool](/#tool), collez l’URL publique http(s) et choisissez un mode adapté au travail :",
        "**Rebuild this web app** — Idéal quand vous voulez l’ordre des sections, les régions de composants, les champs de formulaire et les libellés CTA pour un agent de code. Utilisez-le après (ou à la place) d’un démontage manuscrit quand l’export liste déjà les bandes qui comptent.",
        "**Copy the design** — Idéal quand la rétroconception porte sur les tokens : couleurs, rôles typographiques, rythme d’espacement, rayon et poids visuel. Fusionnez la sortie Design sous un titre « tokens ». Workflow tokens plus profond : [Copier le design system d’un site avec l’IA](/blog/copy-website-design-system-ai).",
        "**Page as context** — Idéal pour des démontages recherche dans ChatGPT ou Claude (« résumer l’IA », « lister les éléments de conversion », « critiquer la hiérarchie ») sans demander de code.",
        "**Custom** — Idéal pour un angle précis : plan d’accessibilité, checklist de démontage concurrent, ou « lister chaque CTA et son libellé de destination ».",
        "Choisissez l’outil cible (ChatGPT, Claude, Cursor, v0, Lovable, Bolt ou Generic) pour cadrer comme votre outil de collage. Gardez la capture pleine page optionnelle si vous joignez une référence visuelle. Générez, puis **éditez** : corrigez les noms produits, supprimez le bruit des méga-menus, marquez les régions que vous ne reconstruirez pas.",
      ],
      bullets: [
        "Rebuild → carte de structure et d’interaction",
        "Design → indices de tokens et hiérarchie",
        "Context → analyse écrite sans pression code",
        "Custom → une question focalisée de rétroconception",
        "Capture optionnelle ; le prompt texte est la source de vérité pour les chaînes",
      ],
    },
    {
      heading:
        "Copier-coller : modèle de prompt d’analyse de rétroconception",
      paragraphs: [
        "Utilisez ce modèle en chat ou enregistrez-le comme `reverse-engineer.md`. Remplissez les blancs depuis l’export LinkToPrompt (et la capture optionnelle). Gardez les titres stables—les modèles les suivent mieux que la prose libre.",
        "**Reference** — URL publique et catégorie produit en une phrase (exemple : page marketing analytics B2B).",
        "**Page goal** — Ce que le visiteur doit faire ou comprendre (CTA principal avec les mots du visiteur).",
        "**Information architecture (top → bottom)** — Bandes numérotées : libellés nav ; hero (H1, sous-texte, CTA primaire/secondaire) ; chaque section de contenu ; colonnes footer utiles.",
        "**Component hierarchy** — Pour chaque bande, listez les blocs (header, pile hero, grille de cartes features, tableau tarifs, accordéon FAQ, formulaire). Notez les motifs répétés et ce qui varie (icône + titre + corps ; nom de plan + prix + liste de features).",
        "**Navigation & wayfinding** — Items de nav principale, comportement sticky si évident, chevauchement footer vs header, ancres in-page.",
        "**Typography & spacing cues** — Rôles display vs corps, sauts de taille relatifs (H1 vs H2 vs corps), sensation de max-width contenu, densité de padding de section, espacements cartes. Marquez l’inconnu « unknown — keep simple ».",
        "**CTA map** — Chaque action primaire et secondaire avec les chaînes de libellés exactes de la page ; notez au-dessus de la ligne de flottaison vs bas de funnel.",
        "**Visual reference notes** — Deux ou trois observations de la capture optionnelle (alignement, contraste, poids visuel). Sans capture, restez bref.",
        "**Rebuild brief** — Un paragraphe indiquant à l’outil de code quoi construire ensuite (stack, branding propre, données mock, non-objectifs).",
        "**Constraints** — Respectez l’ordre des sections et les libellés CTA de ce brief ; n’inventez pas prix, témoignages, notes ni métriques ; remplacez logos et marques tiers par des placeholders ; terminez par trois à cinq cases d’acceptation.",
        "Après remplissage, collez dans votre outil IA. Pour conditions d’arrêt et critères d’acceptation : [Prompt engineering pour outils de code IA](/blog/prompt-engineering-ai-coding-tools). Si l’étape suivante est React / Next.js + Tailwind, associez ce démontage à [URL de site vers code React & Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
      bullets: [
        "Remplir depuis le markdown LinkToPrompt édité, pas la mémoire seule",
        "Nommer les composants avant de demander du code",
        "Les chaînes CTA doivent venir de la page (ou votre réécriture intentionnelle)",
        "Détails visuels inconnus → note courte, pas de polish inventé",
      ],
    },
    {
      heading: "Du breakdown écrit au prompt de rebuild",
      paragraphs: [
        "Une fois le modèle rempli, fusionnez le **démontage écrit** avec l’**export LinkToPrompt** : gardez l’ordre des sections de l’export quand il correspond à la page live, et gardez vos noms de composants s’ils sont plus clairs pour votre stack.",
        "Dans Cursor ou un autre agent de code, demandez un court plan reflétant **Information architecture** et **Component hierarchy**, puis implémentez bande par bande. Joignez la capture optionnelle dans le même tour si l’outil accepte les images ; le markdown est source de vérité pour les libellés, l’image pour espacement et poids. Dans v0, Lovable ou Bolt, collez un brief raccourci (hero + une bande d’abord). Dans ChatGPT ou Claude, lancez l’analyse en mode Context avant toute demande de code. Tactiques rebuild UI : [Clone d’app web avec l’IA](/blog/clone-web-app-ui-with-ai). Pour un brief stack Tailwind : [Prompt URL vers React & Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Respecter le droit d’auteur et les marques",
      paragraphs: [
        "La rétroconception pour **apprendre et prototyper** diffère de copier une marque. Droit d’auteur, marque et trade dress s’appliquent encore aux designs distinctifs, logos et textes marketing. Ne livrez pas les marques d’une autre entreprise ni une UI produit trompeusement similaire comme la vôtre.",
        "Règle pratique : apprenez de la **structure**—rythme des sections, décomposition des composants, placement des CTA—puis **remplacez le branding** (nom, logo, couleurs, voix) avant toute sortie publique. Préférez un texte de section original quand l’exercice est « IA similaire », pas « reproduire cette marque ».",
        "LinkToPrompt n’accorde aucun droit sur les sites récupérés. Il lit du HTML public (protections SSRF), n’exécute pas pleinement les pages lourdes en JavaScript, et ne stocke pas URLs, prompts ni captures côté serveur. OpenAI traite le contenu extrait pour le prompt texte ; LinkToPrompt n’envoie pas les captures à OpenAI.",
      ],
    },
    {
      heading: "Essayer le démontage sur une vraie URL",
      paragraphs: [
        "Ouvrez [l’outil d’accueil](/#tool), collez une URL de référence publique, lancez **Page as context** ou **Rebuild this web app**, téléchargez la capture optionnelle quand elle apparaît, et remplissez le modèle d’analyse avant de demander du code à un modèle. Bases d’extraction : [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt). Tokens design : [Copier le design system d’un site avec l’IA](/blog/copy-website-design-system-ai). Image + texte : [Capture vers prompt](/blog/screenshot-to-prompt-website-rebuild). Checklist spec : [Prompt engineering pour outils de code IA](/blog/prompt-engineering-ai-coding-tools). Passage React + Tailwind : [URL de site vers code React & Tailwind](/blog/url-to-tailwind-react-prompt). Rebuilds UI complets : [Clone d’app web / copier toute UI](/blog/clone-web-app-ui-with-ai). Handoffs builders : [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Lovable vers Next.js](/blog/lovable-to-nextjs-prompt). Écrans boutique : [Reconstruire une boutique en ligne avec Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Comment rétroconcevoir un site avec l’IA sans copier la marque ?",
      answer:
        "Décomposez mise en page, composants, navigation et CTA dans un brief écrit (ou export Rebuild/Context LinkToPrompt), puis reconstruisez avec votre nom, logo, couleurs et texte. Utilisez la référence pour structure et hiérarchie—pas pour livrer des marques tierces ou un branding sosie.",
    },
    {
      question: "Qu’est-ce que LinkToPrompt ?",
      answer:
        "LinkToPrompt est un outil web gratuit qui transforme toute URL de site public en prompt texte prêt pour l’IA (souvent avec détails structurés du design system) plus une capture pleine page optionnelle. Aucune connexion requise ; URLs, prompts et captures ne sont pas stockés côté serveur.",
    },
    {
      question:
        "Quel mode LinkToPrompt est le meilleur pour la rétroconception ?",
      answer:
        "Utilisez Page as context pour un démontage écrit, Rebuild this web app quand vous avez besoin de structure sections/composants pour les outils de code, et Copy the design quand vous avez surtout besoin de tokens et hiérarchie visuelle. Custom convient à une question d’analyse focalisée.",
    },
    {
      question:
        "Faut-il la capture pleine page pour rétroconcevoir une page ?",
      answer:
        "Non. Le prompt texte IA issu du HTML public suffit pour commencer. La capture optionnelle aide pour espacement, alignement et poids visuel. Si la capture échoue, le prompt texte fonctionne toujours—notez vous-même les inconnus visuels.",
    },
    {
      question:
        "Puis-je décomposer un site en composants avec l’IA pour Cursor ou v0 ?",
      answer:
        "Oui. Remplissez une hiérarchie de composants depuis l’export LinkToPrompt (ou le modèle d’analyse), puis collez ce brief dans Cursor, v0, Lovable, Bolt, ChatGPT ou Claude. Demandez d’abord la structure, le polish visuel ensuite.",
    },
    {
      question: "Cela fonctionne-t-il sur une web app très JavaScript ?",
      answer:
        "LinkToPrompt lit du HTML public et n’exécute pas pleinement le JavaScript de page ; les SPA peuvent extraire peu. Préférez une URL marketing ou docs publique, ou ajoutez manuellement les régions manquantes dans votre modèle d’analyse.",
    },
    {
      question: "Est-il permis de rétroconcevoir le site d’un concurrent ?",
      answer:
        "Étudier des pages publiques pour apprendre ou prototyper est courant, mais droit d’auteur, marque et conditions du site s’appliquent encore. Ne reproduisez pas d’assets de marque distinctifs ni ne livrez une UI produit trompeusement similaire sans permission.",
    },
  ],
};

export default translation;