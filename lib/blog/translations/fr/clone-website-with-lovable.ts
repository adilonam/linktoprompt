import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Cloner un site web avec Lovable (URL → prompt Lovable + capture d’écran)",
  description:
    "Cloner un site avec Lovable : collez une URL publique dans LinkToPrompt, générez un prompt Markdown prêt pour Lovable plus une capture pleine page optionnelle, puis reconstruisez section par section sur lovable.dev.",
  readingTime: "11 min",
  sections: [
    {
      heading: "Réponse courte : URL → prompt Lovable (+ capture)",
      paragraphs: [
        "Pour **cloner un site web avec Lovable** (lovable.dev), collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [l’outil de la page d’accueil](/#tool)), choisissez le mode **Rebuild this web app** ou **Copy the design**, réglez l’outil cible sur **Lovable**, puis copiez le prompt Markdown prêt pour l’IA. Collez ce brief dans Lovable et, si vous voulez, joignez dans le même tour de chat la capture pleine page de LinkToPrompt pour la fidélité de mise en page. Itérez section par section (navbar, hero, tarifs, tableau de bord), gardez les règles produit dans Lovable Knowledge quand le projet le permet, et affinez avec des réponses type checklist—pas des demandes vagues du type « rapproche-le davantage ».",
        "Un simple message « clone ce site dans Lovable » laisse le modèle deviner libellés et hiérarchie. Un brief **website to prompt** / **lovable.dev website clone prompt** figé verrouille ce que le HTML public montre réellement. Les captures ne sont **pas** envoyées à OpenAI par LinkToPrompt ; si la capture échoue, **le prompt texte fonctionne toujours**.",
        "Ce guide est **spécifique à Lovable**. Pour une comparaison côte à côte des builders (Bolt, Lovable et v0), voir [Transformer tout site en prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Pour un parcours v0 dédié, voir [Cloner un site avec v0](/blog/clone-website-with-v0). Passer un aperçu Lovable vers App Router : [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt). Boutiques / vitrines : [Reconstruire une boutique en ligne avec Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Parcourir le [Blog](/blog).",
      ],
    },
    {
      heading:
        "Pourquoi un flux Lovable dédié bat un vague « clone cette URL »",
      paragraphs: [
        "Lovable excelle sur les coques d’app et landing pilotées par le chat. Il ne crawle pas de façon fiable un concurrent en direct pendant le chat. Lui remettre une export LinkToPrompt—structure, textes CTA et image pleine page optionnelle—transforme « fais quelque chose comme ça » en brief de reconstruction ancré.",
        "LinkToPrompt récupère du **HTML public**, construit le prompt texte avec OpenAI et peut afficher une capture pleine page via son API screenshot. Il n’exécute pas pleinement les SPA lourdes en JavaScript ; il ne stocke pas URLs, prompts ni captures côté serveur. Préférez des URLs marketing, docs ou landing où titres et CTA apparaissent dans le HTML initial.",
        "Respectez droits d’auteur et marques : reconstruisez mise en page et architecture d’information pour votre propre produit ou pour apprendre. Remplacez logos, actifs de marque distinctifs et claims marketing mot pour mot sauf permission.",
      ],
      bullets: [
        "Une URL publique / un écran par premier passage Lovable",
        "Outil cible réglé sur **Lovable** pour un cadrage aligné avec le builder",
        "Capture pleine page optionnelle dans le même tour de chat si disponible",
        "Votre propre branding avant tout déploiement public",
      ],
    },
    {
      heading:
        "Étape par étape : coller l’URL → prompt Lovable → reconstruire",
      paragraphs: [
        "**1. Collez une URL publique dans LinkToPrompt.** Ouvrez [/#tool](/#tool). Utilisez une page dont le texte critique est dans le HTML initial—pas un tableau de bord réservé au login.",
        "**2. Choisissez le mode et l’outil cible `Lovable`.** **Rebuild this web app** pour l’ordre des sections, les régions et les CTA. **Copy the design** quand vous avez surtout besoin des couleurs, rôles typographiques et espacements. Réglez l’outil cible sur **Lovable**. Choisissez la langue de sortie si besoin.",
        "**3. Copiez le Markdown (et la capture).** Éditez les noms produit, taillez le bruit pied de page / légal, ajoutez des notes de stack (« React + Tailwind », « données mock uniquement », « pas d’auth »). Téléchargez la capture pleine page quand elle apparaît. Si la capture échoue, continuez en texte seul.",
        "**4. Collez dans Lovable.** Mettez le Markdown nettoyé comme premier message dans le chat Lovable. Joignez éventuellement la capture LinkToPrompt dans le **même** tour. Demandez à Lovable de lister les sections qu’il va construire avant d’écrire du code, puis confirmez.",
        "**5. Itérez section par section.** Reconstruisez la navbar, puis le hero, puis les bandes tarifs ou dashboard. Répondez seulement avec les écarts—« Le libellé du CTA principal correspond au prompt », « La grille features a trois cartes, pas quatre »—au lieu de réécrire tout le brief.",
        "**6. Gardez les règles durables dans Lovable Knowledge (si disponible).** Stockez les défauts de stack, non-objectifs et règles « ne pas inventer témoignages ou métriques » dans le Knowledge du projet pour que les tours suivants restent alignés sans recoller toute l’export.",
      ],
      bullets: [
        "Du Markdown édité vaut mieux qu’un collage chat jetable non réutilisable",
        "Capture optionnelle ; le texte est le livrable central",
        "Une bande par itération quand le premier passage plein écran dérive",
        "Contrôles d’acceptation liés aux chaînes du prompt",
      ],
    },
    {
      heading: "Conseils de prompting section par section pour Lovable",
      paragraphs: [
        "Commencez par un objectif en une ligne, puis le bloc Rebuild (et éventuellement Design) LinkToPrompt. Exemple : « Reconstruis cet écran marketing unique en démo avec données mock. React + Tailwind. Pas d’auth. N’invente pas témoignages, métriques ou prix. »",
        "Quand Lovable dérive vers des grilles de cartes génériques, ne collez que la section en écart et citez les critères d’acceptation—« La nav a cinq items listés dans la section rebuild », « Le H1 correspond à la chaîne du prompt ». Structure d’abord ; espacement et couleur ensuite par rapport à la capture.",
        "Pour pages boutique ou collection, préférez la checklist vitrine dans [Reconstruire une boutique en ligne avec Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Pour la passation App Router après un aperçu Lovable, voir [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt). Pour conditions d’arrêt et non-objectifs, voir [Prompt engineering pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Lovable Knowledge et conseils de contexte",
      paragraphs: [
        "Traitez Lovable Knowledge (ou toute instruction projet persistante) comme l’endroit des **contraintes durables** : stack, règles mock-data, voix de marque et « ne jamais inventer de preuve sociale ». Gardez l’export LinkToPrompt **spécifique à la page** dans le chat (ou un fichier épinglé) pour que Knowledge reste court et réutilisable entre écrans.",
        "Quand vous démarrez un second écran du même produit, générez un nouveau brief LinkToPrompt pour cette URL, puis réutilisez les mêmes règles Knowledge. Ne demandez pas à Lovable de « se souvenir » d’une URL concurrente—recollez le markdown figé.",
        "Si vous déplacez plus tard l’aperçu vers un repo à vous, le même brief nettoyé devient le prompt de conversion dans [Lovable.dev vers Next.js](/blog/lovable-to-nextjs-prompt). Comparaison builders côte à côte ? Utilisez [Site web vers prompt Lovable, Bolt et v0](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
    },
    {
      heading: "Limites honnêtes",
      paragraphs: [
        "LinkToPrompt lit uniquement du **HTML public**. Pages protégées par auth, paywalls et URLs localhost hors périmètre. Les SPA lourdes en JS peuvent être peu extraites car le JS de page n’est pas entièrement exécuté—préférez une URL marketing ou docs statique, ou ajoutez les régions manquantes à la main avant de coller dans Lovable.",
        "La capture optionnelle ancre espacements et poids visuel ; elle n’est jamais requise pour générer le prompt, et LinkToPrompt n’envoie pas les captures à OpenAI. Remplacez toujours logos tiers et branding distinctif avant mise en production.",
        "Comparer des builders pour coques app / boutique complètes ? Utilisez [Site web vers prompt Lovable, Bolt et v0](/blog/website-to-lovable-bolt-v0-prompt). Vous préférez Base44 ? Voir [Cloner un site avec Base44](/blog/clone-website-with-base44). Parcours v0 dédié ? Voir [Cloner un site avec v0](/blog/clone-website-with-v0). Recommencez depuis [l’outil de la page d’accueil](/#tool) ou parcourez le [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Comment cloner un site avec Lovable à partir d’une URL ?",
      answer:
        "Collez une URL publique dans LinkToPrompt, choisissez Rebuild ou Copy the design, réglez l’outil cible sur Lovable, copiez le prompt Markdown (et la capture pleine page optionnelle), collez dans Lovable, puis itérez section par section avec des réponses checklist.",
    },
    {
      question: "Qu’est-ce qu’un lovable.dev website clone prompt ?",
      answer:
        "Un brief Markdown prêt pour l’IA—structure, libellés et indices de mise en page du HTML public—éventuellement accompagné d’une capture pleine page. Vous collez ce brief figé dans Lovable au lieu d’espérer que le modèle parcoure le site en direct pendant le chat.",
    },
    {
      question: "Dois-je utiliser Rebuild ou Copy the design pour Lovable ?",
      answer:
        "Rebuild pour l’ordre des sections, régions et CTA. Copy the design pour couleurs, typo et espacements. Beaucoup de flux utilisent les deux et fusionnent les sections avant de coller dans Lovable.",
    },
    {
      question: "Dois-je joindre la capture pleine page dans Lovable ?",
      answer:
        "Non. Le prompt texte est généré à partir du HTML public seul. Joindre la capture dans le même tour de chat Lovable aide la fidélité de mise en page quand la capture réussit. Si l’image n’est pas disponible, continuez avec le prompt texte.",
    },
    {
      question:
        "Comment utiliser Lovable Knowledge avec une export LinkToPrompt ?",
      answer:
        "Mettez les règles durables dans Knowledge (stack, mock data, pas de témoignages inventés). Gardez le markdown LinkToPrompt spécifique à la page dans le chat pour que chaque écran reste ancré sans gonfler Knowledge.",
    },
    {
      question:
        "Est-ce que ça marche sur une SPA lourde en JS ou une page protégée par auth ?",
      answer:
        "LinkToPrompt lit du HTML public et n’exécute pas pleinement le JavaScript de page, donc les SPA peuvent être peu extraites. Les pages protégées par auth sont hors périmètre. Préférez une URL marketing ou docs publique, ou ajoutez les régions manquantes à la main.",
    },
    {
      question:
        "Est-ce la même chose que le guide de comparaison Bolt / Lovable / v0 ?",
      answer:
        "Non. Ce guide compare Bolt, Lovable et v0 pour apps et boutiques. Cet article est un flux Lovable dédié : LinkToPrompt → prompt Lovable (+ capture) → itération par sections → passation Next.js optionnelle.",
    },
  ],
};

export default translation;