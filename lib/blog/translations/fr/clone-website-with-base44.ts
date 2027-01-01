import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Cloner un site web avec Base44 (+ capture)",
  description:
    "Cloner un site avec Base44 : collez une URL publique dans LinkToPrompt pour un prompt prêt pour Base44 plus une capture pleine page optionnelle, puis reconstruisez dans le chat IA de Base44. Gratuit, sans connexion.",
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR : URL publique → prompt Base44 + capture optionnelle",
      paragraphs: [
        "**Réponse courte :** Pour **cloner un site web avec Base44**, collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), copiez le prompt texte prêt pour l’IA et la capture pleine page optionnelle, puis collez ce brief dans [Base44](https://base44.com/) et itérez dans le chat IA. Gratuit, sans connexion sur LinkToPrompt. Si la capture échoue, **le prompt texte fonctionne toujours**.",
        "**Base44** est une plateforme no-code IA pour sites web, apps et agents IA : vous décrivez en langage clair, Base44 génère design, mise en page, pages et fonctionnalités, avec hébergement intégré pour publier sur une URL en ligne. LinkToPrompt fige ce qu’affiche réellement une page de référence **publique** pour que Base44 ne devine pas à partir d’une simple ligne « clone ce site ».",
        "Vous préférez Lovable, Bolt ou v0 ? Voir [Cloner un site avec Lovable](/blog/clone-website-with-lovable), [Cloner un site avec Bolt.new](/blog/clone-website-with-bolt) ou la comparaison [Site web vers prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Agents IDE : [Cloner un site avec Cursor](/blog/clone-website-with-cursor).",
      ],
    },
    {
      heading: "À quoi sert Base44 dans ce workflow ?",
      paragraphs: [
        "Le constructeur de sites Base44 est pensé pour la création par chat : décrire l’activité, les pages et le ton ; générer un site fonctionnel ; puis remodeler sections, textes, couleurs et formulaires en conversation. La doc officielle décrit aussi démarrer depuis un prompt, le mode plan, une frame Figma ou une URL existante que vous possédez.",
        "Pour une page **concurrent ou référence** que vous ne contrôlez pas, ne comptez pas sur Base44 seul pour inventer des libellés précis en cours de chat. Générez d’abord un brief LinkToPrompt depuis le HTML public, puis collez ce markdown figé dans Base44 pour que l’ordre des sections et les verbes CTA restent ancrés.",
        "Publiez quand c’est prêt sur l’hébergement Base44 (y compris une adresse `.base44.app` gratuite sur leur plateforme). Domaines personnalisés et détails de plan sont dans la doc Base44 — vérifiez avant de promettre une fonctionnalité de plan précise.",
      ],
      bullets: [
        "Prompts en langage clair → coques de site complètes dans Base44",
        "Itérer design, textes et formulaires dans le chat IA",
        "LinkToPrompt fournit le brief de référence ancré",
        "Capture pleine page optionnelle pour le poids visuel",
      ],
    },
    {
      heading: "Droit d’auteur et marques : reconstruire des patterns, pas des actifs de marque",
      paragraphs: [
        "Utilisez un site de référence pour **apprendre la mise en page et l’architecture d’information** — ordre des sections, hiérarchie, patterns d’interaction — pour votre produit ou pour apprendre. Ne diffusez pas les logos, marques, illustrations propriétaires ou claims marketing textuels d’une autre entreprise comme les vôtres.",
        "En pratique : remplacez noms de marque et CTAs produit par vos textes ; excluez les actifs tiers en production ; utilisez des données fictives plutôt que scraper du contenu privé ou authentifié. LinkToPrompt ne lit que le **HTML public** et n’accorde aucun droit de réutiliser le site de référence.",
        "Respectez les conditions Base44 et celles du site de référence. Reconstruisez pour apprendre ou pour des sites que vous possédez ; ne traitez pas ce workflow comme une permission de copier un concurrent pixel par pixel.",
      ],
      bullets: [
        "Reconstruire mise en page et IA pour votre projet ou l’apprentissage",
        "Remplacer branding, textes et visuels avant publication",
        "Éviter pages paywall, login-only ou non publiques",
        "Une URL publique par premier passage Base44",
      ],
    },
    {
      heading: "Étape par étape : coller URL → prompt (+ capture) → Base44",
      paragraphs: [
        "**1. Choisir un écran public.** Page marketing, docs ou landing simple où titres et CTAs apparaissent dans le HTML initial. Les shells très rendus côté client peuvent extraire peu car LinkToPrompt n’exécute pas entièrement le JavaScript de page.",
        "**2. Générer dans LinkToPrompt.** Ouvrir [/#tool](/#tool). Mode : **Rebuild this web app** pour régions et CTAs, ou **Copy the design** pour couleurs et typo. Cible : **Generic**, **ChatGPT** ou **Claude** (tous produisent des briefs prêts à coller pour Base44). Garder la capture optionnelle si vous prévoyez une image.",
        "**3. Éditer le markdown.** Corriger les noms produit, couper le bruit footer/légal, ajouter des contraintes (« une seule page marketing », « formulaire contact fictif seulement ») et lister les **non-objectifs** (pas d’auth, pas de paiements live). Sauvegarder le brief durablement.",
        "**4. Sauvegarder la capture quand elle apparaît.** Télécharger l’image pleine page. Si la capture échoue, continuer avec le prompt texte — la génération du prompt ne dépend pas de la capture.",
        "**5. Briefer Base44.** Dans Base44, partir d’un prompt (ou continuer un chat projet existant). Coller le markdown nettoyé. Si la session accepte les images, joindre la capture dans le même tour. Demander à Base44 de reconstruire **un écran** aligné sur l’ordre des sections et les libellés CTA du brief, puis itérer en chat pour polir.",
      ],
      bullets: [
        "Markdown édité bat un collage chat unique non réutilisable",
        "Non-objectifs explicites évitent backends et checkouts surprises",
        "Contrôles d’acceptation liés aux chaînes du prompt",
        "Capture optionnelle ; le texte est le livrable principal",
      ],
    },
    {
      heading: "Brief copier-coller que Base44 peut suivre",
      paragraphs: [
        "Collez ce bloc après votre export LinkToPrompt nettoyé (ou fusionnez l’export sous « Reference spec »). Ajustez les objectifs à votre produit.",
        "**Goal** — Reconstruire l’écran de référence unique comme démo site Base44 avec données fictives pour mon produit. Aligner ordre des sections et libellés CTA principaux sur la spec de référence. Ne pas inventer prix, témoignages, notes, métriques ou récompenses.",
        "**Reference spec** — Coller ici le markdown Rebuild (et optionnellement Design token) LinkToPrompt. Le traiter comme normatif pour libellés et hiérarchie.",
        "**Visual reference** — Si une capture pleine page est jointe, l’utiliser pour espacement, alignement et poids visuel seulement. Préférer les chaînes texte du markdown si elles diffèrent des guesses OCR.",
        "**Base44 notes** — Construire d’abord une page multi-sections légère ; ajouter About/Contact ou pages extra seulement sur demande. Formulaire contact ou lead seulement si la référence en montre un. Garder les libellés de nav alignés au brief.",
        "**Non-goals** — Pas d’authentification, pas de fournisseurs de paiement live, pas de logos tiers ou mots de marque déposés dans l’UI.",
        "**Process** — (1) Esquisser les sections, (2) implémenter structure et copy, (3) aligner l’espacement sur la capture si présente, (4) arrêter et résumer les écarts vs la liste d’acceptation.",
        "**Acceptance checklist** — Libellés nav principale alignés spec ; H1 hero et CTA principal alignés spec ; nombre et ordre des sections alignés ; pas de stats ou témoignages inventés ; branding propre seulement.",
        "Pour un squelette plus long : [Prompt clone web app : modèle copier-coller](/blog/web-app-clone-prompt-template). Pour conditions d’arrêt : [Prompt engineering pour outils de code IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Conseils pour itérer dans Base44 sans perdre la référence",
      paragraphs: [
        "Séparer passes **structure** et **visuel**. D’abord aligner titres, CTAs et nombre de cartes sur le markdown ; puis ajuster espacement et couleur sur la capture. Mélanger les deux à chaque message invite à réécrire une mise en page qui fonctionne.",
        "Une seule source de vérité : le fichier LinkToPrompt édité. Quand Base44 dérive, coller seulement la section en écart et citer les critères d’acceptation — « Libellé CTA principal correspond au prompt », « Grille fonctionnalités = trois cartes, pas quatre ».",
        "Base44 peut remodeler design, copy, sections et formulaires en chat après le premier build. Utilisez cette force pour polir — pas pour redécouvrir les libellés de la page de référence.",
        "Limites honnêtes du produit : LinkToPrompt lit uniquement le HTML public ; n’exécute pas entièrement les pages JS lourdes ; ne stocke pas URLs, prompts ou captures côté serveur ; OpenAI traite le contenu extrait pour le prompt texte ; LinkToPrompt n’envoie pas les captures à OpenAI.",
      ],
      bullets: [
        "Un écran par génération quand possible",
        "Plan → implémenter → diffs checklist",
        "Structure d’abord, polish ensuite",
        "Vérifier les faits du prompt avant de publier le copy",
      ],
    },
    {
      heading: "Workflows associés",
      paragraphs: [
        "Comparer les builders chat ? Voir [Transformer tout site en prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt), [Cloner un site avec Lovable](/blog/clone-website-with-lovable) et [Cloner un site avec Bolt.new](/blog/clone-website-with-bolt).",
        "Besoin des limites de fichiers App Router après preview builder ? Voir [URL de site vers prompt Next.js App Router](/blog/url-to-nextjs-prompt). Plutôt un agent IDE ? Voir [Cloner un site avec Cursor](/blog/clone-website-with-cursor) ou [Gemini / Google AI Studio](/blog/clone-website-with-gemini).",
        "Recommencez depuis [l’outil de la page d’accueil](/#tool) ou parcourez le [Blog](/blog) pour plus de guides site vers prompt.",
      ],
    },
  ],
  faq: [
    {
      question: "Comment cloner un site web avec Base44 à partir d’une URL ?",
      answer:
        "Collez une URL publique dans LinkToPrompt, choisissez Rebuild ou Copy the design, copiez le prompt Markdown (et capture pleine page optionnelle), collez dans le prompt ou chat IA de Base44, puis itérez section par section avec des réponses checklist.",
    },
    {
      question: "Base44 peut-il démarrer seul depuis une URL existante ?",
      answer:
        "Base44 documente un chemin pour partir d’une URL existante que vous possédez et l’affiner. Pour une page de référence publique que vous ne contrôlez pas, générez d’abord un brief LinkToPrompt pour que libellés et ordre des sections restent ancrés en collant dans Base44.",
    },
    {
      question: "La capture doit-elle réussir ?",
      answer:
        "Non. LinkToPrompt génère le prompt texte même si la capture est indisponible. Joignez l’image quand vous l’avez ; sinon continuez avec le texte et notez vous-même les écarts visuels.",
    },
    {
      question: "Quel mode LinkToPrompt utiliser pour Base44 ?",
      answer:
        "Rebuild pour structure et CTAs ; Design pour tokens et hiérarchie visuelle. Beaucoup de workflows font les deux et fusionnent les sections avant de coller dans Base44.",
    },
    {
      question: "LinkToPrompt est-il gratuit et faut-il un compte ?",
      answer:
        "LinkToPrompt est gratuit dans le navigateur sans connexion. Il ne stocke pas URLs, prompts ou captures côté serveur. Base44 a ses propres exigences de compte et de plan — voir base44.com.",
    },
    {
      question: "Est-ce la même chose que copier le branding d’un autre site ?",
      answer:
        "Non. Utilisez le workflow pour reconstruire mise en page et structure pour votre projet ou pour apprendre. Remplacez logos, marques et actifs de marque distinctifs sauf permission.",
    },
    {
      question: "Cela fonctionne-t-il sur une SPA très JavaScript ?",
      answer:
        "LinkToPrompt lit le HTML public et n’exécute pas entièrement le JavaScript de page, donc les SPAs peuvent extraire peu. Préférez une URL marketing ou docs statique, ou ajoutez les régions manquantes à la main avant de briefer Base44.",
    },
  ],
};

export default translation;