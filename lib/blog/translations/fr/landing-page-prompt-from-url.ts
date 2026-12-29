import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Prompt de page d’atterrissage à partir d’une URL (constructeurs IA)",
  description:
    "Rédigez un prompt de page d’atterrissage à partir d’une URL de référence réelle pour v0, Lovable, Bolt ou Cursor, plus une capture pleine page optionnelle. Gratuit, sans connexion.",
  readingTime: "10 min",
  sections: [
    {
      heading: "TL;DR : comment rédiger un prompt de page d’atterrissage à partir d’une URL ?",
      paragraphs: [
        "**TL;DR —** Un **prompt de page d’atterrissage** (ou **prompt for landing page** pour les rebuilds) fonctionne mieux s’il part d’une **vraie URL de référence publique**, pas d’une demande vague « fais une landing moderne ». Collez l’URL dans [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool) en mode **Rebuild**, générez un brief texte prêt pour l’IA plus une **capture pleine page optionnelle**, modifiez stack/non-objectifs/CTA, puis collez dans **v0, Lovable, Bolt ou Cursor**. Gratuit, sans connexion. Si la capture échoue, **le prompt texte reste utilisable**.",
        "Ce guide décrit le **passage URL → constructeur**. Pour un squelette plus poussé de carte de conversion / critères d’acceptation (hero, preuve, FAQ, conditions d’arrêt), voir [Prompt de page d’atterrissage pour outils de codage IA](/blog/rebuild-landing-page-prompt). Bases d’extraction : [Transformer un site en prompt IA](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Pourquoi partir d’une vraie URL de référence pour un prompt de landing ?",
      paragraphs: [
        "Les simples demandes « prompt for landing page » mènent à des mises en page modèles : hero générique, trois cartes fonctionnalités, témoignages inventés. Une URL publique fige **l’ordre des sections, les titres, les verbes de CTA et la forme des blocs de preuve** à partir du HTML que vous voyez réellement.",
        "LinkToPrompt récupère du HTML public (avec contrôles SSRF), extrait des signaux utiles et utilise OpenAI pour façonner un prompt de rebuild soigné pour votre outil cible. La capture optionnelle accompagne visuellement espacements et densité ; elle **n’est pas** envoyée à OpenAI par LinkToPrompt, et la génération du texte n’attend pas la réussite de la capture.",
        "Limites honnêtes : les pages très JavaScript peuvent être peu extraites ; URLs réservées à la connexion et localhost hors périmètre ; URLs, prompts et captures ne sont pas stockés côté serveur. Parcours produit : [Comment ça marche](/how-it-works).",
      ],
      bullets: [
        "URL de référence → libellés et ordre des sections figés",
        "Capture pleine page optionnelle pour le poids visuel",
        "Modifier branding et non-objectifs avant de coller dans un constructeur",
        "Le prompt texte reste utilisable si la capture échoue",
      ],
    },
    {
      heading: "Comment générer le prompt de landing dans LinkToPrompt ?",
      paragraphs: [
        "1. Ouvrez [LinkToPrompt](https://www.linktoprompt.com/en#tool)—sans compte.",
        "2. Collez une URL marketing ou landing **publique** dont le texte apparaît dans le HTML initial.",
        "3. Choisissez **Rebuild this web app** (ajoutez **Copy the design** si vous avez besoin des rôles de tokens). Cible **v0**, **Lovable**, **Bolt**, **Cursor** ou **generic**.",
        "4. Gardez la capture optionnelle si votre constructeur accepte les images.",
        "5. Générez, puis éditez : texte du CTA principal, quels blocs de preuve sont des placeholders, stack (« Next.js + Tailwind » ou défaut du constructeur) et non-objectifs (« page unique, pas d’auth, données fictives seulement, pas de stats inventées »).",
        "6. Collez le markdown nettoyé dans votre constructeur ; joignez la capture dans le même tour si disponible.",
      ],
    },
    {
      heading: "Comment v0, Lovable, Bolt et Cursor doivent-ils utiliser le même prompt ?",
      paragraphs: [
        "L’export LinkToPrompt est partagé. Ce qui change, c’est **comment vous collez et ce que vous demandez ensuite**. Le tableau ne liste que des faits de processus—pas de classements ni de taux de succès inventés.",
      ],
      table: {
        headers: [
          "Constructeur",
          "À coller en premier",
          "Habitude capture",
          "Première relance",
        ],
        rows: [
          [
            "v0",
            "Ligne stack courte + bloc Rebuild réduit (hero → preuve → CTA)",
            "Joindre si le chat accepte les images",
            "Un écran landing ; exporter vers votre app ensuite",
          ],
          [
            "Lovable",
            "Langage produit + carte des sections ; désactiver modèles auth/db inutilisés",
            "Joindre si disponible ; le texte seul suffit",
            "Une page marketing ; données fictives seulement",
          ],
          [
            "Bolt",
            "Même brief Rebuild ; nommer routes/sections explicitement",
            "Joindre si disponible ; le texte seul suffit",
            "Périmètre une page ; pas de paliers de prix inventés",
          ],
          [
            "Cursor",
            "Enregistrer `references/landing-spec.md` (+ PNG) et @-mentionner les deux",
            "Normatif pour l’espacement ; markdown pour les chaînes",
            "Mapper les bandes vers `app/page.tsx` + composants ; planifier puis implémenter",
          ],
        ],
      },
    },
    {
      heading: "Que doit contenir chaque prompt pour des rebuilds de landing ?",
      paragraphs: [
        "Indiquez **l’action principale unique** et les CTA secondaires avec le texte exact des boutons de l’export. Listez les bandes de haut en bas : hero, preuve sociale, grille de fonctionnalités, comparatif ou teaser tarifs, FAQ, CTA pied de page.",
        "Marquez sacré vs décoratif : quelles chaînes doivent correspondre à la référence pour la QA, lesquelles vous réécrirez avec votre ton de marque. Interdisez témoignages, récompenses et métriques inventés absents du brief texte.",
        "Ajoutez des notes responsive en prose (empiler les cartes à `md`, nav sticky oui/non). Pour une checklist conversion plus complète et des modèles de critères d’acceptation : [Prompt de page d’atterrissage pour outils de codage IA](/blog/rebuild-landing-page-prompt). Conditions d’arrêt : [Ingénierie de prompt pour outils de codage IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Verbe CTA principal + cible (ancre ou route)",
        "Ordre des sections comme la référence",
        "Règles de placeholder pour logos, citations et stats",
        "Non-objectifs explicites (auth, CMS, navigation multi-pages)",
      ],
    },
    {
      heading: "Quand joindre la capture pleine page optionnelle ?",
      paragraphs: [
        "Joignez l’image quand espacements, recadrage hero ou densité des cartes comptent et que le constructeur accepte l’entrée multimodale. Gardez le markdown comme source de vérité pour **libellés et ordre des sections** ; l’image pour le **look**.",
        "Si la capture échoue, continuez avec le prompt texte et notez vous-même les inconnues visuelles. Options gratuites et alternatives navigateur : [Miniature de site et capture de page d’accueil gratuites](/blog/full-page-website-screenshot-free). Logique du duo : [Capture seule vs URL vers prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
      ],
    },
    {
      heading: "Quels guides liés lire ensuite ?",
      paragraphs: [
        "Détails de collage constructeur : [Site web vers prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Workflow fichiers Cursor : [Copier / cloner un site avec Cursor](/blog/clone-website-with-cursor). Échafaudage App Router : [Prompt de conversion HTML vers Next.js](/blog/url-to-nextjs-prompt). Clone UI multi-outils : [Prompt de clone d’UI d’application web](/blog/clone-web-app-ui-with-ai). Analyse chat d’abord : [Générateur de prompt à partir d’un site](/blog/website-to-prompt-chatgpt-claude).",
        "Commencez sur [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Plus sur le [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Qu’est-ce qu’un prompt de page d’atterrissage (ou prompt for landing page) ?",
      answer:
        "Un brief structuré pour constructeurs IA qui cartographie sections de conversion, CTA primaires et secondaires, blocs de preuve et non-objectifs—mieux démarré depuis une URL de référence publique via le mode Rebuild de LinkToPrompt plus une capture pleine page optionnelle.",
    },
    {
      question: "Comment rédiger un prompt de landing à partir d’une URL ?",
      answer:
        "Collez une URL landing ou marketing publique dans LinkToPrompt, générez un prompt Rebuild (et capture optionnelle), modifiez stack, CTA et non-objectifs, puis collez dans v0, Lovable, Bolt ou Cursor. Si la capture échoue, continuez avec le prompt texte.",
    },
    {
      question: "En quoi est-ce différent du guide rebuild landing page prompt ?",
      answer:
        "Cet article se concentre sur le passage URL → v0/Lovable/Bolt/Cursor. Le guide rebuild landing page prompt approfondit cartes de conversion, inventaire des sections et critères d’acceptation une fois le brief obtenu.",
    },
    {
      question: "LinkToPrompt fournit-il à la fois un prompt landing et une capture ?",
      answer:
        "Oui. Le mode Rebuild renvoie un prompt texte prêt pour l’IA à partir du HTML public, et une capture pleine page optionnelle apparaît à côté si la prise réussit. Si la capture échoue, le prompt texte reste utilisable.",
    },
    {
      question: "Quel mode LinkToPrompt utiliser pour une landing ?",
      answer:
        "Rebuild pour structure des sections et CTA ; ajoutez Copy the design si vous avez besoin des rôles couleur, typo et espacement. Beaucoup d’équipes fusionnent les deux en un prompt avant collage dans un constructeur.",
    },
    {
      question: "Puis-je utiliser le même prompt dans v0, Lovable, Bolt et Cursor ?",
      answer:
        "Oui. Partez du même export LinkToPrompt, puis adaptez le collage : blocs réduits pour v0/Lovable/Bolt, ou @-mentions markdown dans le dépôt pour Cursor. Gardez un CTA principal et les mêmes non-objectifs sur tous les outils.",
    },
    {
      question: "Cela marchera-t-il sur une landing très JavaScript ?",
      answer:
        "LinkToPrompt lit le HTML public et n’exécute pas entièrement le JavaScript de la page, donc les SPA peuvent être peu extraites. Préférez une URL publique plus statique ou collez manuellement les lignes FAQ/tarifs manquantes avant de prompter.",
    },
  ],
};

export default translation;