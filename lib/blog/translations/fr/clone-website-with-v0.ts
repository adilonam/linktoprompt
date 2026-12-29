import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Cloner un site web avec v0 (URL → prompt v0 + capture d’écran)",
  description:
    "Cloner un site avec v0 : collez une URL publique dans LinkToPrompt, générez un prompt Markdown prêt pour v0 plus une capture pleine page optionnelle, puis reconstruisez avec Tailwind et shadcn/ui.",
  readingTime: "11 min",
  sections: [
    {
      heading: "Réponse courte : URL → prompt v0 (+ capture d’écran)",
      paragraphs: [
        "Pour **cloner un site web avec v0** (générateur d’UI de Vercel), collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [l’outil de la page d’accueil](/#tool)), choisissez le mode **Rebuild this web app** ou **Copy the design**, définissez l’outil cible sur **v0**, puis copiez le prompt Markdown prêt pour l’IA. Collez ce brief dans v0 et, optionnellement, joignez la capture pleine page de LinkToPrompt dans la même zone de prompt pour la fidélité du layout. Itérez section par section (navbar, hero, pricing, dashboard) avec Tailwind + shadcn/ui, puis exportez ou installez dans un projet Next.js App Router.",
        "Un simple « clone ce site dans v0 » laisse le modèle deviner libellés et hiérarchie. Un brief figé **website to prompt** / **v0.dev website clone prompt** verrouille ce que le HTML public montre réellement. LinkToPrompt **n’envoie pas** les captures à OpenAI ; si la capture échoue, **le prompt texte fonctionne toujours**.",
        "Ce guide est **spécifique à v0**. Pour un parcours Lovable dédié, voir [Cloner un site avec Lovable](/blog/clone-website-with-lovable). Pour une comparaison des builders (Bolt, Lovable et v0 pour coques app/boutique), voir [Transformer tout site en prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Landing pages pour builders IA : [Prompt de landing page depuis une URL](/blog/landing-page-prompt-from-url). Pour le cadrage React + Tailwind entre outils : [URL de site vers code React & Tailwind](/blog/url-to-tailwind-react-prompt). Passer un aperçu builder vers App Router : [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt) ou [Prompt de conversion HTML vers Next.js](/blog/url-to-nextjs-prompt). Conditions d’arrêt de spec : [Prompt engineering pour outils de code IA](/blog/prompt-engineering-ai-coding-tools). Plus sur le [Blog](/blog).",
      ],
    },
    {
      heading:
        "Pourquoi un workflow v0 dédié bat un vague « clone cette URL »",
      paragraphs: [
        "v0 excelle sur des UI de taille composant avec Tailwind et les défauts shadcn/ui. Il ne crawle pas fiablement un concurrent en direct en milieu de chat. Lui donner un export LinkToPrompt—structure, textes CTA et image pleine page optionnelle—transforme « fais quelque chose comme ça » en brief de rebuild ancré.",
        "LinkToPrompt récupère du **HTML public**, construit le prompt texte avec OpenAI et peut afficher une capture pleine page via son API screenshot. Il n’exécute pas pleinement les SPA lourdes en JS ; il ne stocke pas URLs, prompts ni captures côté serveur. Préférez des URLs marketing, docs ou landing où titres et CTA apparaissent dans le HTML initial.",
        "Respectez droits d’auteur et marques : reconstruisez layout et architecture d’information pour votre produit ou pour apprendre. Remplacez logos, assets de marque distinctifs et claims marketing textuels sauf permission.",
      ],
      bullets: [
        "Une URL publique / un écran par premier passage v0",
        "Outil cible **v0** pour un cadrage aligné au builder",
        "Capture pleine page optionnelle jointe dans v0 quand disponible",
        "Votre branding avant tout déploiement public",
      ],
    },
    {
      heading:
        "Étape par étape : coller l’URL → prompt v0 → rebuild → Next.js",
      paragraphs: [
        "**1. Collez une URL publique dans LinkToPrompt.** Ouvrez [/#tool](/#tool). Utilisez une page dont le copy critique est dans le HTML initial—pas un dashboard login-only.",
        "**2. Choisissez mode et outil cible `v0`.** **Rebuild this web app** pour l’ordre des sections, régions et CTAs. **Copy the design** surtout pour couleurs, rôles typographiques et espacements. Outil cible **v0**. Langue de sortie si besoin.",
        "**3. Copiez le Markdown (et la capture).** Éditez noms de produits, taillez footer/légal bruyant, ajoutez notes de stack (« Next.js App Router, TypeScript, Tailwind, shadcn/ui »). Téléchargez la capture pleine page quand elle apparaît. Si échec, continuez texte seul.",
        "**4. Collez dans v0.** Markdown nettoyé dans la zone de prompt v0. Optionnel : capture LinkToPrompt pour fidélité visuelle. Demandez un écran d’abord—pas tout le produit.",
        "**5. Itérez section par section.** Navbar, puis hero, puis bandes pricing ou dashboard. Préférez utilitaires Tailwind et primitives shadcn/ui ; surchargez les défauts en follow-up si le brief impose autre rayon, densité ou accent CTA.",
        "**6. Export / install dans Next.js App Router.** Acceptez la génération, exportez ou copiez les composants dans votre repo, câblez les routes sous `app/`. Traitez v0 comme accélérateur de layout ; tests responsive et a11y en local.",
      ],
      bullets: [
        "Markdown édité bat un collage chat jetable non réutilisable",
        "Capture optionnelle ; le texte est le livrable central",
        "Une bande par itération si le premier passage plein écran dérive",
        "Critères d’acceptation liés aux chaînes du prompt",
      ],
    },
    {
      heading:
        "Conseils de raffinement de prompt pour Tailwind + shadcn/ui dans v0",
      paragraphs: [
        "Commencez par un en-tête de stack d’une ligne, puis le bloc Rebuild (et Design optionnel) LinkToPrompt. Exemple : « Écran marketing unique. Next.js App Router. Tailwind CSS. Préférer shadcn/ui. Données mock uniquement. Pas de témoignages, métriques ou prix inventés. »",
        "Quand v0 dérive vers des grilles de cartes génériques, collez seulement la section qui ne colle pas et citez les critères—« Le libellé CTA principal correspond au prompt », « La nav a cinq entrées listées dans la section rebuild ». Structure d’abord ; espacement et couleur ensuite face à la capture.",
        "Pour les frontières de fichiers React + Tailwind après export : [URL vers React & Tailwind](/blog/url-to-tailwind-react-prompt). Pour stop conditions et non-objectifs : [Prompt engineering pour outils de code IA](/blog/prompt-engineering-ai-coding-tools). Pour la passation App Router après aperçu builder : [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Limites honnêtes",
      paragraphs: [
        "LinkToPrompt lit **uniquement du HTML public**. Pages auth, paywalls et localhost hors scope. Les SPA lourdes en JS peuvent extraire peu car le JS de page n’est pas pleinement exécuté—préférez une URL marketing ou docs statique, ou ajoutez les régions manquantes avant de coller dans v0.",
        "La capture optionnelle ancre espacement et poids visuel ; elle n’est jamais requise pour générer le prompt, et LinkToPrompt n’envoie pas les captures à OpenAI. Remplacez toujours logos tiers et branding distinctif avant mise en prod.",
        "Comparer des builders pour coques app/boutique complètes ? [Site vers prompt Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt). Agent IDE ? [Cloner un site avec GitHub Copilot](/blog/clone-website-with-github-copilot). Recommencez depuis [l’outil d’accueil](/#tool) ou parcourez le [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Comment cloner un site avec v0 à partir d’une URL ?",
      answer:
        "Collez une URL publique dans LinkToPrompt, choisissez Rebuild ou Copy the design, outil cible v0, copiez le prompt Markdown (et capture pleine page optionnelle), collez dans v0, itérez avec Tailwind et shadcn/ui, puis exportez vers un projet Next.js App Router.",
    },
    {
      question: "Qu’est-ce qu’un v0.dev website clone prompt ?",
      answer:
        "Un brief Markdown prêt pour l’IA—structure, libellés et indices de layout du HTML public—optionnellement avec capture pleine page. Vous collez ce brief figé dans v0 au lieu d’espérer que le modèle navigue le site live en milieu de chat.",
    },
    {
      question: "Rebuild ou Copy the design pour v0 ?",
      answer:
        "Rebuild pour ordre des sections, régions et CTAs. Copy the design pour couleurs, typo et espacements. Beaucoup de workflows font les deux et fusionnent avant de coller dans v0.",
    },
    {
      question: "Faut-il joindre la capture pleine page dans v0 ?",
      answer:
        "Non. Le prompt texte est généré du HTML public seul. Joindre la capture dans v0 aide la fidélité du layout si la capture réussit. Si l’image manque, continuez avec le prompt texte.",
    },
    {
      question:
        "Puis-je transformer l’URL d’un site en rebuild v0 shadcn/Tailwind ?",
      answer:
        "Oui. Générez un brief LinkToPrompt ciblé v0, demandez à v0 des composants Tailwind + shadcn/ui alignés sur libellés et hiérarchie du prompt, puis exportez dans votre repo Next.js App Router. Remplacez le branding tiers avant livraison.",
    },
    {
      question:
        "Ça marche sur une SPA lourde en JS ou une page protégée par auth ?",
      answer:
        "LinkToPrompt lit du HTML public et n’exécute pas pleinement le JavaScript de page, donc les SPA peuvent extraire peu. Pages auth hors scope. Préférez une URL marketing ou docs publique, ou ajoutez les régions manquantes à la main.",
    },
    {
      question:
        "Est-ce le même guide que la comparaison Bolt / Lovable / v0 ?",
      answer:
        "Non. Ce guide compare Bolt, Lovable et v0 pour apps et boutiques. Cet article est un workflow v0 dédié : LinkToPrompt → prompt v0 (+ capture) → itération Tailwind/shadcn → export Next.js.",
    },
  ],
};

export default translation;