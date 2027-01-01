import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Cloner un site avec Bolt.new (+ capture)",
  "description": "Clonez un site avec Bolt.new : collez une URL publique dans LinkToPrompt pour un prompt Markdown prêt pour Bolt + capture pleine page optionnelle, puis reconstruisez dans bolt.new.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Réponse courte : URL → prompt Bolt.new (+ capture)",
      "paragraphs": [
        "Pour **cloner un site web avec Bolt.new**, collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/) (ou [l’outil de la page d’accueil](/#tool)), choisissez le mode **Reconstruire cette application web** ou **Copier le design**, définissez l’outil cible sur **Bolt**, puis copiez le prompt Markdown prêt pour l’IA. Collez ce brief dans Bolt.new et, optionnellement, joignez la capture pleine page LinkToPrompt dans le même tour de chat pour la fidélité de mise en page. Itérez section par section (en-tête/navigation, héros, fonctionnalités, grille tarifs ou boutique, pied de page), puis affinez avec des réponses type checklist—pas des demandes vagues du type « rapproche-le ».",
        "Un simple « clone ce site dans Bolt » laisse le modèle deviner labels et hiérarchie. Un brief figé **website to prompt** / **bolt.new website clone prompt** verrouille ce que le HTML public montre réellement. LinkToPrompt **n’envoie pas** les captures à OpenAI ; si la capture échoue, **le prompt texte fonctionne toujours**.",
        "Ce guide est **spécifique à Bolt.new**. Pour une comparaison côte à côte des builders (Bolt, Lovable et v0), voir [Transformer n’importe quel site en prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Pour les shells boutique, voir [Reconstruire une boutique en ligne avec Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Guides associés : [Cloner un site avec Lovable](/blog/clone-website-with-lovable) et [Cloner un site avec v0](/blog/clone-website-with-v0). Bases d’extraction : [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt). Parcourez le [Blog](/blog). Guide frère Bolt : [Bolt.new vers Next.js](/blog/bolt-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Pourquoi un workflow Bolt.new dédié bat un vague « clone cette URL »",
      "paragraphs": [
        "Bolt.new excelle à échafauder des shells d’app et de landing à partir d’un brief orienté produit. Il ne parcourt pas fiabilitement un concurrent en direct au milieu du chat. Lui remettre une export LinkToPrompt—structure, libellés de CTA et image pleine page optionnelle—transforme « fais quelque chose comme ça » en brief de reconstruction ancré.",
        "LinkToPrompt récupère du **HTML public**, construit le prompt texte avec OpenAI et peut afficher une capture pleine page via son API screenshot. Il n’exécute pas entièrement les SPA lourdes en JavaScript ; il ne stocke pas d’URLs, prompts ou captures côté serveur. Préférez des URLs marketing, docs, landing ou boutique publique où titres et CTA apparaissent dans le HTML initial.",
        "Respectez droits d’auteur et marques : reconstruisez mise en page et architecture d’information pour votre propre produit ou pour apprendre. Remplacez logos, assets de marque distinctifs et affirmations marketing mot pour mot sauf permission."
      ],
      "bullets": [
        "Une URL publique / un écran par premier passage Bolt",
        "Outil cible sur **Bolt** pour un cadrage aligné sur le builder",
        "Capture pleine page optionnelle jointe dans le même tour de chat si disponible",
        "Votre branding avant tout déploiement public"
      ]
    },
    {
      "heading": "Étape par étape : coller l’URL → prompt Bolt → reconstruire",
      "paragraphs": [
        "**1. Collez une URL publique dans LinkToPrompt.** Ouvrez [/#tool](/#tool). Choisissez une page dont le copy critique est dans le HTML initial—pas un tableau de bord réservé aux connexions.",
        "**2. Choisissez le mode et l’outil cible `Bolt`.** **Reconstruire cette application web** pour l’ordre des sections, régions et CTA. **Copier le design** quand vous avez surtout besoin des couleurs, rôles typographiques et espacements. Outil cible **Bolt**. Langue de sortie si besoin.",
        "**3. Copiez le Markdown (et la capture).** Éditez noms de produits, coupez le bruit pied/légal, ajoutez des notes de stack (« React + Tailwind », « données fictives uniquement », « pas d’auth »). Téléchargez la capture pleine page quand elle apparaît. Si la capture échoue, continuez en texte seul.",
        "**4. Collez dans Bolt.new.** Mettez le Markdown nettoyé comme premier message dans le chat builder de Bolt. Joignez optionnellement la capture LinkToPrompt dans le **même** tour. Demandez à Bolt de lister les sections qu’il construira avant d’écrire du code, puis confirmez.",
        "**5. Itérez section par section.** Reconstruisez en-tête/nav, puis héros, fonctionnalités, tarifs ou grille produits/boutique, puis pied. Répondez uniquement avec les écarts—« Le libellé du CTA principal correspond au prompt », « La grille fonctionnalités a trois cartes, pas quatre »—au lieu de réécrire tout le brief.",
        "**6. Gardez des contraintes durables dans les relances.** Répétez stack par défaut, non-objectifs et « n’invente pas de témoignages ni de métriques » si le fil dérive. Pour un second écran du même produit, générez un nouveau brief LinkToPrompt pour cette URL plutôt que de demander à Bolt de « se souvenir » d’un lien concurrent."
      ],
      "bullets": [
        "Markdown édité bat un collage unique de chat non réutilisable",
        "Capture optionnelle ; le texte est le livrable principal",
        "Une bande par itération quand le premier passage plein écran dérive",
        "Contrôles d’acceptation liés aux chaînes du prompt"
      ]
    },
    {
      "heading": "Checklist pratique de prompt pour Bolt.new",
      "paragraphs": [
        "Commencez par un objectif d’une ligne, puis le bloc Rebuild (et optionnellement Design) LinkToPrompt. Exemple : « Reconstruis cet écran marketing unique en démo avec données fictives. React + Tailwind. Pas d’auth. N’invente pas de témoignages, métriques ou récompenses. »",
        "Formez le collage comme un **brief produit** que Bolt suit bien : nom d’écran, job utilisateur, champs et actions principales. Préfixez stack et non-objectifs, puis le corps LinkToPrompt nettoyé. Placez les tokens design en haut si vous avez aussi lancé Copier le design.",
        "Quand Bolt dérive vers des grilles de cartes génériques, ne collez que la section en écart et citez les critères d’acceptation—« La nav a cinq éléments listés dans la section rebuild », « Le H1 correspond à la chaîne du prompt ». Structure d’abord ; espacement et couleur ensuite face à la capture.",
        "Pour pages boutique ou collection, préférez la checklist storefront dans [Reconstruire une boutique en ligne avec Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Pour conditions d’arrêt et non-objectifs, voir [Ingénierie de prompt pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools). Comparer les builders côte à côte ? [Site web vers prompt Lovable, Bolt et v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Objectif + stack + non-objectifs au-dessus de l’export LinkToPrompt",
        "Libellés CTA exacts du prompt—pas de copy marketing inventée",
        "Capture pour espacement/poids ; markdown pour labels et ordre",
        "Réponses checklist battent « rends-le plus premium »"
      ]
    },
    {
      "heading": "Limites honnêtes",
      "paragraphs": [
        "LinkToPrompt lit **uniquement le HTML public**. Pages protégées par auth, paywalls et URLs localhost hors scope. Les SPA lourdes en JavaScript peuvent extraire peu car le JS de page n’est pas entièrement exécuté—préférez une URL marketing, docs ou boutique publique statique, ou ajoutez les régions manquantes à la main avant de coller dans Bolt.",
        "La capture optionnelle ancre espacement et poids visuel ; elle n’est jamais requise pour générer le prompt, et LinkToPrompt n’envoie pas les captures à OpenAI. Remplacez toujours logos tiers et branding distinctif avant mise en production.",
        "Comparer les builders pour shells app/boutique complets ? [Site web vers prompt Lovable, Bolt et v0](/blog/website-to-lovable-bolt-v0-prompt). Vous préférez Base44 ? Voir [Cloner un site avec Base44](/blog/clone-website-with-base44). Vous préférez Lovable ou v0 ? Voir [Cloner un site avec Lovable](/blog/clone-website-with-lovable) ou [Cloner un site avec v0](/blog/clone-website-with-v0). Recommencez depuis [l’outil de la page d’accueil](/#tool) ou le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Comment cloner un site avec Bolt.new à partir d’une URL ?",
      "answer": "Collez une URL publique dans LinkToPrompt, choisissez Reconstruire ou Copier le design, définissez l’outil cible sur Bolt, copiez le prompt Markdown (et la capture pleine page optionnelle), collez dans Bolt.new, puis itérez section par section avec des réponses checklist."
    },
    {
      "question": "Qu’est-ce qu’un bolt.new website clone prompt ?",
      "answer": "C’est un brief Markdown prêt pour l’IA—structure, labels et indices de mise en page depuis le HTML public—éventuellement avec capture pleine page. Vous collez ce brief figé dans Bolt.new au lieu d’espérer que le modèle navigue le site en direct au milieu du chat."
    },
    {
      "question": "Dois-je utiliser Reconstruire ou Copier le design pour Bolt ?",
      "answer": "Reconstruire pour ordre des sections, régions et CTA. Copier le design pour couleurs, typographie et espacements. Beaucoup de workflows exécutent les deux et fusionnent les sections avant de coller dans Bolt.new."
    },
    {
      "question": "Dois-je joindre la capture pleine page dans Bolt.new ?",
      "answer": "Non. Le prompt texte est généré à partir du HTML public seul. Joindre la capture dans le même tour de chat Bolt aide la fidélité de mise en page quand la capture réussit. Si l’image est indisponible, continuez avec le prompt texte."
    },
    {
      "question": "Puis-je utiliser ceci pour un Bolt.new / Lovable AI shop builder prompt ?",
      "answer": "Oui pour une seule page publique boutique, collection ou produit. Outil cible Bolt, mode Reconstruire, produits fictifs uniquement, pas de checkout en direct. Pour une checklist orientée boutique, voir le guide boutique en ligne lié dans cet article."
    },
    {
      "question": "Est-ce que ça marche sur une SPA lourde en JavaScript ou page protégée par auth ?",
      "answer": "LinkToPrompt lit le HTML public et n’exécute pas entièrement le JavaScript de page, donc les SPA peuvent extraire peu. Les pages protégées par auth sont hors scope. Préférez une URL marketing, docs ou boutique publique, ou ajoutez les régions manquantes à la main."
    },
    {
      "question": "Est-ce la même chose que le guide de comparaison Bolt / Lovable / v0 ?",
      "answer": "Non. Ce guide compare Bolt, Lovable et v0 pour apps et boutiques. Cet article est un workflow Bolt.new dédié : LinkToPrompt → prompt Bolt (+ capture) → itération par sections."
    }
  ]
};

export default translation;
