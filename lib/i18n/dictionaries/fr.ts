import type { Dictionary } from "../types";

const fr: Dictionary = {
  meta: {
    title:
      "LinkToPrompt – Transformez tout lien web en prompt IA + capture d’écran pleine page",
    titleTemplate: "%s | LinkToPrompt — Prompt + capture",
    description:
      "LinkToPrompt (Link to Prompt) transforme tout lien web en prompt texte prêt pour l’IA et une capture d’écran pleine page—pour ChatGPT, Claude, Cursor, v0, Lovable ou Bolt.",
    keywords: [
      "link to prompt",
      "LinkToPrompt",
      "linktoprompt",
      "lien vers prompt",
      "site web en prompt",
      "transformer site web en prompt IA",
      "capture d’écran site web",
      "générateur de prompts IA",
      "cloner site web avec IA",
      "cloner site web avec Cursor",
      "cloner site web avec Gemini",
      "prompt ChatGPT",
      "prompt Claude",
      "prompt Cursor",
      "prompt Gemini",
      "prompt v0",
      "Lovable",
      "Bolt",
    ],
  },
  nav: {
    howItWorks: "Comment ça marche",
    blog: "Blog",
    faq: "FAQ",
    about: "À propos",
    tryItFree: "Essayer gratuitement",
    primaryAria: "Principal",
    language: "Langue",
  },
  footer: {
    tagline:
      "Transformez toute URL publique en prompt texte prêt pour l’IA et, en option, une capture d’écran pleine page pour ChatGPT, Claude, Cursor, Copilot, v0, Lovable, Bolt, et plus.",
    product: "Produit",
    learn: "Apprendre",
    company: "Entreprise",
    tryTool: "Essayer l’outil",
    howItWorks: "Comment ça marche",
    faq: "FAQ",
    blog: "Blog",
    about: "À propos",
    privacy: "Confidentialité",
    terms: "Conditions",
    copyright: "© 2026 LinkToPrompt. Tous droits réservés.",
    privacyNote:
      "Lit uniquement le HTML public. Pas de comptes. Aucune URL ni aucun résultat stockés.",
    guideLinks: {
      websiteToPrd: "Site web vers prompt PRD",
      lovableToNextjs: "Prompt Lovable vers Next.js",
      promptEngineering: "Ingénierie de prompts",
      cloneCopilot: "Cloner avec GitHub Copilot",
      websiteToAi: "Site web vers prompt IA",
      lovableBoltV0: "Prompt Lovable, Bolt et v0",
      cloneCursor: "Cloner un site avec Cursor",
    },
  },
  home: {
    brand: "LinkToPrompt",
    headline: "Transformez tout lien web en prompt IA",
    subhead:
      "Collez une URL publique dans Link to Prompt, choisissez reconstruire, design, contexte ou personnalisé — puis copiez un prompt texte prêt pour l’IA et, en option, une capture pleine page dans ChatGPT, Claude, Cursor, v0, Lovable ou Bolt.",
    ctaTry: "Essayer gratuitement",
    ctaHow: "Comment ça marche",
    ctaBlog: "Guides du blog",
    featureList: [
      "Convertir toute URL publique en prompt prêt pour l’IA",
      "Capturer une capture d’écran pleine page du site",
      "Modes : reconstruire, design, contexte, personnalisé",
      "Cibles : ChatGPT, Claude, Cursor, v0, Lovable, Bolt",
    ],
  },
  howSection: {
    eyebrow: "Comment ça marche",
    title: "Trois étapes du lien au prompt",
    subtitle:
      "Aucun compte requis. Rien n’est stocké côté serveur — votre URL et le prompt généré restent dans la requête.",
    fullGuide: "Guide complet",
    stepLabel: "Étape {n}",
    steps: [
      {
        title: "Collez une URL publique",
        body: "Saisissez un lien de site ou d’application web. LinkToPrompt récupère le HTML public et extrait structure, textes et signaux de design.",
      },
      {
        title: "Choisissez un mode et un outil",
        body: "Reconstruire, copier le design, utiliser la page comme contexte ou décrire un objectif personnalisé. Adaptez le prompt pour ChatGPT, Claude, Cursor, v0 et plus.",
      },
      {
        title: "Copiez un prompt abouti",
        body: "Obtenez un prompt prêt à coller avec compteurs, téléchargement et liens optionnels Ouvrir dans ChatGPT / Claude si le prompt est assez court.",
      },
    ],
  },
  useCases: {
    eyebrow: "Cas d’usage",
    title: "Pour les créateurs, designers et lecteurs curieux",
    subtitle:
      "Un outil, quatre modes — le même lien peut devenir un brief de reconstruction, un design system ou le contexte d’une page.",
    items: [
      {
        title: "Reconstruire une app de référence",
        body: "Transformez une page produit en ligne en brief de développement détaillé pour Cursor, v0, Lovable ou Bolt — pages, composants et critères d’acceptation inclus.",
      },
      {
        title: "Emprunter un design system",
        body: "Extrayez mise en page, typographie, couleurs et styles de composants dans un prompt design utilisable par toute IA orientée interface.",
      },
      {
        title: "Poser des questions sur une page",
        body: "Générez un pack de contexte propre qui résume la page pour que ChatGPT ou Claude répondent d’après ce qui s’y trouve réellement.",
      },
      {
        title: "Adapter un modèle à votre produit",
        body: "En mode Personnalisé, dites ce que vous voulez — par ex. une landing boulangerie inspirée d’un hero SaaS — et obtenez un prompt sur mesure.",
      },
    ],
  },
  faqSection: {
    eyebrow: "FAQ",
    title: "Questions, réponses",
    introBefore: "Vous préférez la liste complète ? Consultez la",
    faqPage: "page FAQ",
    introMid: ", lisez",
    howItWorks: "comment ça marche",
    introOr: ", ou parcourez le",
    blog: "blog",
    introEnd: ".",
    items: [
      {
        question: "Que fait LinkToPrompt ?",
        answer:
          "LinkToPrompt récupère le HTML public d’une URL que vous fournissez, extrait les signaux utiles de la page et génère un prompt IA abouti à coller dans des outils comme ChatGPT, Claude, Cursor, v0, Lovable ou Bolt.",
      },
      {
        question: "Exécute-t-il le JavaScript de la page ?",
        answer:
          "Non. Il lit le HTML disponible publiquement. Les apps très dynamiques peuvent renvoyer peu de contenu. LinkToPrompt génère alors le meilleur prompt possible à partir du titre, des balises meta et du HTML statique trouvé.",
      },
      {
        question: "Stockez-vous mes URL ou prompts ?",
        answer:
          "Non. Pas de comptes ni de base de données. Les URL, prompts générés et captures optionnelles sont traités pour la requête et ne sont pas stockés côté serveur par LinkToPrompt. OpenAI traite le contenu de la page pour générer le prompt (pas la capture d’écran).",
      },
      {
        question: "Capturez-vous une capture d’écran de la page ?",
        answer:
          "Oui, sur demande. Lorsque vous générez un prompt avec captures activées, LinkToPrompt peut capturer la page publique et l’afficher à côté du prompt. L’image n’est pas stockée par LinkToPrompt et n’est pas envoyée à OpenAI. Si les captures sont indisponibles, le prompt fonctionne quand même.",
      },
      {
        question: "Quels modes sont disponibles ?",
        answer:
          "Reconstruire cette web app, Copier le design, Page comme contexte et Personnalisé. Vous pouvez aussi choisir l’outil cible et la langue de sortie.",
      },
      {
        question: "LinkToPrompt est-il gratuit à essayer ?",
        answer:
          "Oui — vous pouvez utiliser l’outil sur la page d’accueil sans créer de compte. Une limite basique par IP aide à garder le service équitable.",
      },
    ],
  },
  guidesSection: {
    eyebrow: "Guides populaires",
    title: "Apprenez les flux site web vers prompt",
    viewAll: "Voir tous les articles",
    readGuide: "Lire le guide",
  },
  tool: {
    heading: "Collez un lien. Obtenez un prompt IA.",
    subheading:
      "Choisissez un mode, un outil cible et une langue — puis copiez le résultat dans votre IA préférée.",
    urlLabel: "URL du site ou de l’application web",
    urlPlaceholder: "exemple.com ou https://exemple.com",
    modeLabel: "Mode",
    modeAria: "Mode de prompt",
    modes: {
      rebuild: "Reconstruire cette web app",
      design: "Copier le design",
      context: "Page comme contexte",
      custom: "Personnalisé",
    },
    customGoalLabel: "Votre objectif",
    customGoalPlaceholder:
      'p. ex. « Écris une landing comme celle-ci pour ma boulangerie »',
    targetToolLabel: "Outil cible",
    outputLanguageLabel: "Langue de sortie",
    languages: {
      en: "Anglais",
      es: "Espagnol",
      de: "Allemand",
      ja: "Japonais",
      fr: "Français",
      pt: "Portugais",
      ru: "Russe",
      it: "Italien",
      zh: "Chinois",
      nl: "Néerlandais",
      ar: "Arabe",
      hi: "Hindi",
    },
    includeScreenshotTitle: "Inclure une capture optionnelle",
    includeScreenshotBody:
      "Affichez un aperçu de la page publique à côté de votre prompt. La génération n’attend jamais cela, et l’image n’est pas envoyée à OpenAI. Si l’aperçu échoue, vous obtenez quand même le prompt texte.",
    chatAttachTip:
      "Astuce : après génération, téléchargez la capture et collez-la ou joignez-la dans {tool} avec le prompt pour de meilleurs résultats visuels.",
    generate: "Générer le prompt",
    generating: "Génération…",
    invalidUrl:
      "Saisissez une URL valide (p. ex. exemple.com ou https://exemple.com).",
    generationFailed: "Échec de la génération.",
    somethingWrong: "Une erreur s’est produite.",
    generatedPrompt: "Prompt généré",
    charsWords: "{chars} caractères · {words} mots",
    streaming: "Diffusion du prompt…",
    promptPlaceholder: "Le prompt apparaîtra ici.",
    copy: "Copier",
    copied: "Copié",
    downloadMd: "Télécharger .md",
    openChatgpt: "Ouvrir dans ChatGPT",
    openClaude: "Ouvrir dans Claude",
    attachHint:
      "Joignez la capture téléchargée dans le chat avec le prompt copié pour un contexte visuel plus fort.",
    screenshot: "Capture d’écran",
    capturing: "Capture de la page…",
    screenshotAlt: "Capture du site analysé",
    openLarger: "Ouvrir en grand",
    previewUnavailable: "Aperçu indisponible",
    screenshotAfterGenerate: "La capture apparaîtra après génération.",
    enableScreenshot:
      "Activez « Inclure la capture avec le prompt » pour obtenir un aperçu.",
    download: "Télécharger",
    openTab: "Ouvrir l’onglet",
    lightboxAria: "Visionneuse de capture",
    closeScreenshot: "Fermer la capture",
    enlargedAlt: "Capture d’écran agrandie du site",
    screenshotsNotConfigured: "Les captures ne sont pas configurées",
    screenshotUnavailable: "Capture indisponible",
  },
  blog: {
    eyebrow: "Blog",
    title: "Guides pour les flux site web vers prompt",
    description:
      "Articles pratiques sur les prompts IA et captures pleine page—reconstructions, design systems, reverse engineering, contexte de page et outils comme Cursor, GitHub Copilot, Lovable, Bolt et v0. Commencez par",
    home: "Accueil",
    readArticle: "Lire l’article",
    rss: "RSS",
    startTool: "l’outil de la page d’accueil",
    orRead: ", lisez",
    howItWorks: "comment ça marche",
    orSubscribe: ", ou abonnez-vous via",
    metaTitle: "Blog : guides site web vers prompt et capture pleine page",
    metaDescription:
      "Parcourez les guides LinkToPrompt : transformez toute URL publique en prompt IA et capture pleine page optionnelle—reconstructions, design, reverse engineering, Cursor, Copilot, v0, Lovable et Bolt.",
    collectionName: "Blog LinkToPrompt",
    collectionDescription:
      "Guides sur les flux URL vers prompt et captures pleine page pour ChatGPT, Claude, Cursor et générateurs d’apps IA.",
    updated: "Mis à jour",
    read: "lecture",
    faqHeading: "FAQ",
    tryTitle: "Essayer LinkToPrompt",
    tryBody:
      "Collez une URL et générez un prompt reconstruction, design, contexte ou personnalisé en quelques secondes.",
    openTool: "Ouvrir l’outil",
    related: "Guides associés",
    breadcrumbAria: "Fil d’Ariane",
  },
  about: {
    metaTitle: "À propos",
    metaDescription:
      "À propos de LinkToPrompt — un outil ciblé qui transforme des pages web publiques en prompts IA prêts à l’emploi.",
    eyebrow: "À propos",
    title: "À propos de LinkToPrompt",
    paragraphs: [
      "LinkToPrompt vous aide à transformer tout lien public ou application web en prompt IA prêt à l’emploi. Collez une URL, choisissez ce que vous voulez — reconstruire, copier le design, utiliser la page comme contexte ou décrire un objectif personnalisé — et obtenez un prompt abouti pour ChatGPT, Claude, Cursor, v0, Lovable, Bolt et outils similaires.",
      "Le produit est volontairement simple : pas de comptes, pas de base de données, pas de stockage côté serveur des URL ou résultats générés. Il lit le HTML disponible publiquement, extrait des signaux utiles et demande à OpenAI de rédiger le prompt. Les pages très dynamiques peuvent donner peu de contenu ; vous verrez alors un avis et obtiendrez le meilleur prompt possible à partir de ce qui a été trouvé.",
      "Nous n’inventons pas de statistiques, témoignages, notes ou récompenses dans le texte produit ou les conseils générés. L’honnêteté sur les limites fait partie du produit.",
      "Contact : {email} (boîte placeholder).",
    ],
    tryLink: "Essayer LinkToPrompt",
  },
  faqPage: {
    metaTitle: "FAQ",
    metaDescription:
      "Questions fréquentes sur LinkToPrompt — récupération, confidentialité, modes, limites et outils IA.",
    eyebrow: "FAQ",
    title: "Questions fréquentes",
    intro:
      "Des réponses claires sur ce que LinkToPrompt fait — et ce qu’il ne fait pas.",
    extra: [
      {
        question: "Puis-je utiliser les prompts avec Cursor, v0, Lovable ou Bolt ?",
        answer:
          "Oui. Choisissez l’outil cible correspondant pour que le style du prompt convienne à cet environnement, ou Generic pour un prompt indépendant de l’outil.",
      },
      {
        question: "Et si un site bloque le scraping ?",
        answer:
          "Certains sites bloquent les requêtes automatisées ou servent des coquilles HTML presque vides. LinkToPrompt génère quand même le meilleur prompt possible à partir de ce qui était disponible.",
      },
      {
        question: "Qui traite le contenu de la page ?",
        answer:
          "OpenAI traite le contenu extrait pour générer le prompt. Les captures optionnelles passent par un service dédié à l’affichage uniquement et ne sont pas envoyées à OpenAI. LinkToPrompt ne conserve pas de stockage côté serveur des URL, prompts ou captures.",
      },
      {
        question: "Quelles langues de sortie sont prises en charge ?",
        answer:
          "Anglais (par défaut), espagnol, allemand, japonais, français, portugais, russe, italien, chinois, néerlandais, arabe et hindi.",
      },
    ],
    stillCurious: "Encore des questions ? Lisez",
    about: "À propos",
    or: "ou",
    tryTool: "essayez l’outil",
  },
  howPage: {
    metaTitle:
      "Comment fonctionne LinkToPrompt : collez une URL → prompt + capture",
    metaDescription:
      "LinkToPrompt étape par étape : collez une URL publique, obtenez un prompt texte prêt pour l’IA plus une capture pleine page optionnelle. Gratuit ; le prompt fonctionne si la capture échoue.",
    eyebrow: "Guide",
    title:
      "Comment fonctionne LinkToPrompt : collez une URL → prompt IA + capture",
    intro:
      "Collez une URL publique : LinkToPrompt récupère la page, construit un prompt texte prêt pour l’IA avec OpenAI et peut afficher une capture pleine page optionnelle à côté—vous repartez avec un prompt et une référence visuelle. La capture est optionnelle ; en cas d’échec, le prompt texte fonctionne toujours. Il n’exécute pas le JavaScript de la page et ne stocke pas vos URL ni résultats.",
    steps: [
      {
        title: "Collez une URL publique",
        body: "Saisissez un lien http(s) de site ou d’application web. LinkToPrompt valide l’URL, se protège contre le SSRF et récupère le HTML public en vérifiant les redirections à chaque saut.",
      },
      {
        title: "Extraire les signaux de la page",
        body: "Cheerio analyse titre, balises meta et OG, titres, liens de navigation, boutons, formulaires, texte visible (dans un budget de tokens), textes alternatifs d’images, couleurs et polices liées.",
      },
      {
        title: "Choisir mode, outil et langue",
        body: "Reconstruire, Copier le design, Page comme contexte ou Personnalisé. Ciblez ChatGPT, Claude, Cursor, v0, Lovable, Bolt ou Generic — et choisissez la langue de sortie.",
      },
      {
        title: "Générer le prompt et la capture optionnelle",
        body: "OpenAI transforme l’extraction en prompt abouti. Copiez-le, téléchargez le Markdown ou ouvrez-le dans ChatGPT/Claude s’il est assez court pour une URL. Capture pleine page optionnelle pour affichage et téléchargement ; l’image n’est pas envoyée à OpenAI, et le prompt texte fonctionne si la capture est indisponible.",
      },
    ],
    faqs: [
      {
        question: "LinkToPrompt fournit-il un prompt IA et une capture ?",
        answer:
          "Oui. Chaque exécution produit un prompt texte prêt pour l’IA à partir du HTML public. Une capture pleine page est optionnelle et s’affiche à côté du prompt si la capture réussit. Si elle échoue, le prompt texte fonctionne toujours.",
      },
      {
        question: "Comment une URL collée devient-elle un prompt IA ?",
        answer:
          "LinkToPrompt valide l’URL publique, récupère le HTML avec contrôles SSRF, extrait les signaux (titre, titres, CTA, texte, couleurs, polices), puis OpenAI façonne un prompt abouti pour votre mode et outil choisis. Une capture pleine page optionnelle est capturée séparément pour l’affichage.",
      },
      {
        question: "Link to Prompt stocke-t-il mon URL ou mon prompt ?",
        answer:
          "Non. Pas de comptes ni de base de données. Les URL, prompts générés et captures optionnelles sont traités pour la requête et ne sont pas stockés côté serveur par LinkToPrompt.",
      },
      {
        question: "Et si la capture pleine page échoue ?",
        answer:
          "Le prompt texte IA fonctionne toujours. La capture est optionnelle et indépendante de la génération du prompt.",
      },
      {
        question: "Exécute-t-il le JavaScript de la page ?",
        answer:
          "Non. LinkToPrompt lit le HTML disponible publiquement. Les apps très dynamiques peuvent renvoyer peu de contenu ; l’outil génère quand même le meilleur prompt possible à partir de ce qui était disponible.",
      },
      {
        question: "Qui traite le contenu de la page ?",
        answer:
          "OpenAI traite le HTML extrait pour générer le prompt. Les captures optionnelles passent par un service dédié à l’affichage uniquement et ne sont pas envoyées à OpenAI par LinkToPrompt.",
      },
    ],
    howToName:
      "Comment transformer un site web en prompt IA avec Link to Prompt",
    howToDescription:
      "Collez une URL publique dans LinkToPrompt pour extraire les signaux de page, générer un prompt prêt pour l’IA et, en option, capturer une capture pleine page.",
  },
  privacy: {
    metaTitle: "Politique de confidentialité",
    metaDescription:
      "Politique de confidentialité de LinkToPrompt — ce que nous traitons, ce que nous ne stockons pas et comment OpenAI est utilisé.",
    eyebrow: "Mentions légales",
    title: "Politique de confidentialité",
    lastUpdated: "Dernière mise à jour : 3 décembre 2026",
    intro:
      "LinkToPrompt (« nous ») fournit un outil web qui transforme une URL publique en prompt IA. Cette politique explique quelles informations sont traitées lorsque vous utilisez https://www.linktoprompt.com.",
    sections: [
      {
        heading: "Informations que nous traitons",
        bullets: [
          "URL et options que vous envoyez — l’URL de la page, le mode, l’outil cible, la langue et l’objectif personnalisé optionnel sont envoyés à notre API pour générer un prompt.",
          "Contenu de la page — nous récupérons le HTML disponible publiquement à partir de l’URL fournie (avec protections SSRF) et extrayons des signaux tels que titre, balises meta, titres et texte visible.",
          "Capture optionnelle — si vous en demandez une, nous faisons capturer la page publique par un service pour afficher un aperçu à côté de votre prompt. LinkToPrompt ne stocke pas cette image.",
          "Données techniques — des métadonnées de requête standard comme l’adresse IP peuvent servir temporairement à une limite de débit en mémoire. Nous ne gérons pas de comptes utilisateur.",
        ],
      },
      {
        heading: "Ce que nous ne stockons pas",
        paragraphs: [
          "Il n’y a pas de base produit avec comptes, URL enregistrées, prompts générés ou captures. Les données de requête sont traitées pour honorer votre génération ou capture et ne sont pas conservées comme historique utilisateur.",
        ],
      },
      {
        heading: "Traitement OpenAI",
        paragraphs: [
          "Le contenu extrait et vos options sont envoyés à OpenAI pour générer le prompt, avec le modèle configuré (par défaut gpt-4o-mini). LinkToPrompt n’envoie pas les captures à OpenAI. OpenAI traite le contenu selon ses propres conditions. N’envoyez pas d’URL ou d’objectifs contenant des secrets que vous n’êtes pas autorisé à partager.",
        ],
      },
      {
        heading: "Cookies et analytique",
        paragraphs: [
          "L’outil principal ne nécessite pas de cookie de compte. LinkToPrompt utilise Google Tag Manager (conteneur {gtmId}) pour charger l’analytique et les balises associées. Google peut déposer des cookies ou collecter des données d’usage (pages vues, localisation approximative dérivée de l’IP) selon ses politiques. Les hébergeurs peuvent aussi conserver des journaux techniques standard pour exploiter et sécuriser le site.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: ["Questions : {email}."],
      },
    ],
  },
  terms: {
    metaTitle: "Conditions d’utilisation",
    metaDescription:
      "Conditions d’utilisation de LinkToPrompt — usage acceptable, limitations et clause de non-responsabilité.",
    eyebrow: "Mentions légales",
    title: "Conditions d’utilisation",
    lastUpdated: "Dernière mise à jour : 3 décembre 2026",
    intro:
      "En utilisant LinkToPrompt sur https://www.linktoprompt.com, vous acceptez ces conditions.",
    sections: [
      {
        heading: "Le service",
        paragraphs: [
          "LinkToPrompt génère des prompts IA à partir du HTML disponible publiquement pour une URL que vous fournissez. Il n’exécute pas entièrement les pages très dynamiques, ne garantit pas une fidélité parfaite à l’app en ligne et ne stocke pas vos URL ou résultats comme historique hébergé.",
        ],
      },
      {
        heading: "Usage acceptable",
        bullets: [
          "N’envoyez que des URL que vous êtes autorisé à consulter et analyser.",
          "N’abusez pas du service, ne contournez pas les limites de débit et ne sondez pas les réseaux internes.",
          "N’utilisez pas les prompts générés pour porter atteinte aux droits d’autrui ou violer la loi applicable.",
        ],
      },
      {
        heading: "Sortie IA",
        paragraphs: [
          "Les prompts sont générés avec des modèles OpenAI à partir du contenu extrait. Les sorties peuvent être incomplètes ou inexactes. Vous êtes responsable de les examiner et de les utiliser de façon appropriée.",
        ],
      },
      {
        heading: "Clause de non-responsabilité",
        paragraphs: [
          "Le service est fourni « tel quel » sans garantie d’aucune sorte. Dans toute la mesure permise par la loi, LinkToPrompt n’est pas responsable des dommages indirects ou consécutifs liés à l’utilisation du service.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: ["{email}"],
      },
    ],
  },
};

export default fr;