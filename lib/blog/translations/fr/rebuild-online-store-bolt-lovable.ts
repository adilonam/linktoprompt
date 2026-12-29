import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Reconstruire une boutique en ligne avec Bolt ou Lovable (prompt URL + capture)",
  description:
    "Transformez toute boutique publique ou page produit en prompt IA pour Bolt.new ou Lovable, plus une capture pleine page optionnelle—puis reconstruisez avec des données catalogue fictives.",
  readingTime: "12 min",
  sections: [
    {
      heading:
        "Réponse courte : URL boutique → prompt Bolt/Lovable + capture",
      paragraphs: [
        "Pour reconstruire une **boutique en ligne** ou une page e-commerce avec **Bolt.new** ou **Lovable**, collez une URL publique produit, collection ou vitrine dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [l’outil de la page d’accueil](/#tool)). Vous obtenez un **prompt texte** prêt pour l’IA qui fige les libellés, l’ordre des sections et les signaux des cartes produit, plus une **capture pleine page optionnelle**. Collez les deux dans Bolt ou Lovable comme brief de constructeur de boutique—ne comptez pas sur un simple chat « clone cette boutique ».",
        "LinkToPrompt lit uniquement du **HTML public** et n’exécute pas complètement les vitrines très chargées en JavaScript. Si la capture est indisponible, le **prompt texte fonctionne toujours**. Ce guide vise **un écran boutique** (accueil, collection ou fiche produit)—pas un backend de paiement complet.",
        "Pour les étapes générales d’import Lovable/Bolt/v0 sur n’importe quel site, voir [Transformer tout site en prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Pour la structure de conversion landing, voir [Prompt pour reconstruire une landing page](/blog/rebuild-landing-page-prompt). Pour les conditions d’arrêt, voir [Ingénierie de prompt pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Ce qu’un prompt de reconstruction boutique doit capturer",
      paragraphs: [
        "Les vitrines échouent dans les builders IA quand le modèle invente une mise en page générique « trois cartes produit + faux témoignages ». Un bon brief boutique nomme les **régions** vues : barre d’annonce, en-tête/nav, hero ou bannière catégorie, grille produits (colonnes et champs de carte), UI filtres/tri si présente, bandeau confiance, liens pied de page et CTA principaux (« Ajouter au panier », « Voir la collection »).",
        "Les cartes produit ont besoin en général de : titre, prix (ou fourchette), alt image ou note placeholder, texte de badge (« Promo », « Nouveau ») et actions secondaires. Les PDP : galerie, description, titre, prix, sélecteurs de variantes (taille/couleur) en libellés seulement, contrôle quantité, bouton d’achat principal et onglets sous le pli (description, livraison, avis) avec règles honnêtes pour « copie d’avis fictive ».",
        "Indiquez les **non-objectifs** tôt : pas de passerelle de paiement réelle, pas de sync stock, pas d’admin, SKU fictifs seulement. Cela évite que Bolt et Lovable scaffoldent une demi-plateforme commerce non demandée.",
      ],
      bullets: [
        "Une URL publique par premier passage (accueil, PLP ou PDP—pas tout le catalogue)",
        "Produits et prix fictifs tirés uniquement du texte du prompt",
        "Non-objectifs explicites : APIs checkout, taxes, calculateurs de livraison",
        "Pas de notes, compteurs d’avis ou claims « bestseller » inventés",
      ],
    },
    {
      heading: "Étape par étape : LinkToPrompt → Bolt ou Lovable",
      paragraphs: [
        "**1. Choisir une URL boutique publique.** Préférez une vitrine marketing, page collection ou produit où titres et prix apparaissent dans le HTML initial. Paniers login-only et checkouts SPA lourds s’extraient souvent peu—voir [Comment ça marche](/how-it-works).",
        "**2. Générer dans LinkToPrompt.** Ouvrez [/#tool](/#tool), collez l’URL, choisissez **Rebuild this web app**, réglez l’outil cible sur **Bolt** ou **Lovable** et gardez la capture optionnelle si vous prévoyez une image. Générez, puis éditez : corrigez les marques, coupez le bruit légal/pied, listez les lignes produits fictives importantes.",
        "**3. Télécharger la capture.** Si la capture réussit, enregistrez l’image pleine page à côté de votre markdown. Les captures **ne sont pas** envoyées à OpenAI par LinkToPrompt ; OpenAI ne traite que le HTML extrait pour le prompt texte. En cas d’échec, continuez avec le texte seul.",
        "**4. Coller dans Bolt ou Lovable.** Commencez par un objectif d’une ligne (« Reconstruire cette page collection en boutique démo avec données fictives ; pas de checkout »). Collez le markdown nettoyé. Attachez la capture au même tour si le builder accepte les images. Demandez un court plan de sections avant le code.",
        "**5. Itérer avec des checklists.** Comparez libellés nav, ordre des champs carte et verbes CTA au prompt. Répondez aux écarts seulement—« grille 3 colonnes pas 4 », « chaîne prix doit correspondre au prompt »—pas « rends-le plus premium ».",
      ],
      bullets: [
        "Outil cible Bolt ou Lovable avant génération",
        "Le markdown édité fait foi, pas l’URL concurrente en direct en milieu de chat",
        "Capture optionnelle ; prompt texte requis",
        "Un écran jusqu’à structure OK, puis polish visuel",
      ],
    },
    {
      heading:
        "Structure de prompt exemple (constructeur boutique Bolt.new / Lovable)",
      paragraphs: [
        "Façonnez l’export LinkToPrompt en brief exécutable. Utilisez ce squelette quand on cherche un **bolt.new lovable ai shop builder prompt** :",
      ],
      bullets: [
        "Objectif : Reconstruire cet écran vitrine/collection/produit unique en boutique démo",
        "Stack : React + Tailwind (ou défaut builder) ; données fictives seulement ; pas d’auth ; pas de fournisseur de paiement",
        "Non-objectifs : stock live, Stripe/PayPal, e-mails commande, admin multi-boutique",
        "Référence : coller le markdown rebuild LinkToPrompt nettoyé sous « Page structure »",
        "Catalogue : lister N produits fictifs avec titre, prix, courte description du prompt",
        "Visuel : attacher la capture pleine page optionnelle ; le texte gagne sur les libellés, l’image sur les espacements",
        "Acceptation : ordre des sections OK ; champs carte OK ; pas de témoignages, notes ou récompenses inventés",
      ],
    },
    {
      heading: "Bolt vs Lovable pour démos vitrine",
      paragraphs: [
        "**Bolt** répond souvent bien quand le prompt ressemble à un brief produit : nom d’écran, job utilisateur (« parcourir collection et ouvrir un produit »), champs et actions principales. Préfixez stack et non-objectifs, puis corps LinkToPrompt. Après la première génération, comparez nav et chaînes de prix au prompt.",
        "**Lovable** fonctionne pareil en chat : collez d’abord l’export édité, attachez la capture si possible et interdisez d’inventer la preuve sociale. Cadrez serré—accueil boutique ou une PDP—avant de demander tiroirs panier ou UI checkout multi-étapes.",
        "Pour la preview dans un repo Next.js App Router à vous ensuite : [Lovable.dev vers Next.js : workflow prompt IA](/blog/lovable-to-nextjs-prompt). Pour Cursor ou Copilot plutôt qu’un builder hébergé : [Cloner un site avec Cursor](/blog/clone-website-with-cursor) et [Cloner un site avec GitHub Copilot](/blog/clone-website-with-github-copilot).",
      ],
    },
    {
      heading: "Limites honnêtes pour pages e-commerce",
      paragraphs: [
        "Beaucoup de boutiques hydratent les grilles en JavaScript. LinkToPrompt peut renvoyer une coquille fine même si la capture paraît complète. Gardez la capture pour la mise en page et collez manuellement titres/prix visibles dans le prompt avant d’envoyer à Bolt ou Lovable.",
        "LinkToPrompt ne stocke pas URLs, prompts ni captures côté serveur. Traitez l’export comme brouillon : remplacez le branding concurrent par le vôtre avant tout usage client. Droits d’auteur, marques et trade dress s’appliquent toujours aux designs et assets distinctifs.",
        "Ne demandez jamais au modèle d’inventer métriques de conversion, scores d’avis ou badges de rareté absents du texte public. Alternatives gratuites de capture : [Capture pleine page gratuite depuis toute URL](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Workflows associés",
      paragraphs: [
        "Parcours général builder : [Transformer tout site en prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Clonage UI : [Cloner une UI d’app web avec l’IA](/blog/clone-web-app-ui-with-ai). Bases URL : [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt).",
        "Checklist spec : [Ingénierie de prompt pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Squelette réutilisable : [Modèle de prompt clone d’app web](/blog/web-app-clone-prompt-template). Parcourir le [Blog](/blog), ou ouvrir [LinkToPrompt](https://www.linktoprompt.com/) pour générer votre prompt boutique.",
      ],
    },
  ],
  faq: [
    {
      question:
        "LinkToPrompt peut-il créer un prompt constructeur boutique Bolt.new ou Lovable depuis une URL boutique ?",
      answer:
        "Oui. Collez une URL boutique, collection ou produit publique, choisissez Rebuild, cible Bolt ou Lovable, copiez le markdown prêt pour l’IA. Une capture pleine page optionnelle peut accompagner le prompt pour l’ancrage visuel.",
    },
    {
      question:
        "Faut-il la capture pour reconstruire une vitrine dans Bolt ou Lovable ?",
      answer:
        "Non. Le prompt texte est généré indépendamment. Utilisez la capture si elle réussit et que le builder accepte les images ; sinon continuez avec le texte et notez vous-même les lacunes visuelles.",
    },
    {
      question: "Cela reconstruit-il tout mon backend e-commerce ?",
      answer:
        "Non. Limitez le premier passage à un écran visible avec données catalogue fictives. Paiements réels, stock, taxes et commandes sont hors scope d’un brief UI URL-vers-prompt.",
    },
    {
      question:
        "Et si la grille produits est vide dans le prompt extrait ?",
      answer:
        "Beaucoup de boutiques rendent les produits en JavaScript côté client. Préférez une URL où les titres apparaissent dans le HTML initial, ou collez manuellement les lignes visibles dans le prompt avant Bolt ou Lovable.",
    },
    {
      question:
        "Est-il acceptable de cloner le design boutique d’un concurrent ?",
      answer:
        "Utilisez les pages publiques comme référence d’apprentissage ou de prototype, puis reconstruisez avec votre branding, copy et visuels. Droits d’auteur, marques et trade dress restent applicables. LinkToPrompt n’accorde aucun droit sur les sites récupérés.",
    },
    {
      question: "Par où commencer dans l’app ?",
      answer:
        "Ouvrez l’outil sur la page d’accueil linktoprompt.com, collez l’URL boutique publique, générez prompt (et capture optionnelle), éditez le markdown, puis collez dans Bolt ou Lovable.",
    },
  ],
};

export default translation;