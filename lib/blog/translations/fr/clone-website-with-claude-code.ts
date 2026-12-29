import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Comment cloner un site web avec Claude Code (+ capture d’écran)",
  "description": "Comment cloner un site web avec Claude Code : collez une URL publique pour un prompt IA + capture pleine page optionnelle, enregistrez les deux dans le dépôt, reconstruisez un écran.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR : cloner un site web avec Claude Code (URL → prompt + capture)",
      "paragraphs": [
        "**TL;DR —** Pour **cloner un site web avec Claude Code**, collez une **URL publique http(s)** dans [LinkToPrompt](https://www.linktoprompt.com/) / [l’outil de la page d’accueil](/#tool), choisissez **Rebuild** (ou **Design**), définissez la cible **Claude** ou **Generic**, et générez un prompt texte prêt pour l’IA plus une **capture pleine page optionnelle**. Enregistrez les deux dans le dépôt, briefez Claude Code avec les chemins de fichiers et les non-objectifs, puis reconstruisez un écran pour votre propre produit. Demander à Claude Code de « cloner ce site » à partir d’une URL nue bloque souvent : l’agent peut ne pas récupérer la page en direct comme prévu, ou inventer mise en page et textes. Si l’image est indisponible, **le prompt texte fonctionne toujours**. Les captures ne sont **pas** envoyées à OpenAI par LinkToPrompt.",
        "Un chemin plus clair est **URL → prompt structuré (+ capture pleine page optionnelle) → Claude Code**, pour que le modèle reçoive libellés figés, ordre des sections et indices visuels avant d’éditer votre dépôt. Présentation de la marque : [Qu’est-ce que LinkToPrompt ?](/blog/what-is-linktoprompt).",
        "Ce guide est pour **Claude Code**. Pour les mentions @ de fichiers dans Cursor, voir [Cloner un site web avec Cursor](/blog/clone-website-with-cursor). Pour le mode agent GitHub Copilot, voir [Cloner un site web avec GitHub Copilot](/blog/clone-website-with-github-copilot). Pour Windsurf Cascade ou Replit Agent, voir [Cloner un site web avec Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Pour un brief stack React + Tailwind, voir [URL de site vers code React et Tailwind](/blog/url-to-tailwind-react-prompt). Pour un squelette réutilisable, voir [Prompt de clone d’app web : modèle à copier-coller](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Droit d’auteur et périmètre : reconstruire la mise en page, pas les assets de marque",
      "paragraphs": [
        "Traitez la référence comme **inspiration pour la structure**—ordre des sections, hiérarchie et schémas d’interaction—pour votre propre produit. Ne publiez pas les logos, marques, illustrations propriétaires ni affirmations marketing mot pour mot d’une autre entreprise comme s’ils étaient les vôtres.",
        "En pratique : remplacez noms de marque et textes CTA produit par les vôtres ; gardez les assets tiers hors production ; utilisez des données fictives plutôt que d’extraire du contenu privé ou authentifié. LinkToPrompt ne lit que du **HTML public** et n’accorde aucun droit de réutiliser le site de référence.",
        "Si vous apprenez les systèmes de mise en page, reconstruisez un écran à la fois et documentez ce que vous avez changé. Cette habitude évite aussi que les agents passent en mode « clone pixel-perfect » quand vous n’aviez besoin que d’une composition de départ."
      ],
      "bullets": [
        "Reconstruire mise en page et architecture de l’information pour votre projet",
        "Insérer votre branding, textes et visuels avant mise en production",
        "Ignorer pages payantes, réservées à la connexion ou non publiques",
        "Une URL publique par premier passage agent"
      ]
    },
    {
      "heading": "Étape par étape : URL vers prompt + capture pour Claude Code",
      "paragraphs": [
        "**1. Choisissez un écran public.** Page marketing, documentation ou landing simple où titres et CTA apparaissent dans le HTML initial. Les shells très rendus côté client peuvent s’extraire finement car LinkToPrompt n’exécute pas entièrement le JavaScript de la page.",
        "**2. Générez dans LinkToPrompt.** Ouvrez [/#tool](/#tool). Mode : **Rebuild this web app** pour régions et CTA, ou **Copy the design** pour couleurs et typo. Cible : **Claude** ou **Generic**. Gardez la capture optionnelle activée si vous prévoyez d’attacher une image dans Claude Code.",
        "**3. Éditez le markdown.** Corrigez les noms de produit, taillez le bruit footer/légal, ajoutez des contraintes stack (« Next.js App Router, TypeScript, Tailwind ») et listez les **non-objectifs** (pas d’auth, données fictives uniquement). Enregistrez sous `references/page-spec.md` dans votre dépôt.",
        "**4. Enregistrez la capture quand elle apparaît.** Téléchargez l’image pleine page (par ex. `references/page.png`). Si la capture échoue, continuez avec le prompt texte et notez vous-même les inconnues visuelles—la génération du prompt ne dépend pas de la capture.",
        "**5. Briefez Claude Code.** Joignez ou collez le markdown (et l’image si l’outil accepte les images). Demandez un court plan qui mappe les régions aux fichiers, puis implémentez. Structure d’abord, finition ensuite."
      ],
      "bullets": [
        "Markdown édité dans git bat un collage unique en chat",
        "Des non-objectifs explicites évitent des backends surprises",
        "Contrôles d’acceptation liés aux chaînes du prompt",
        "Capture optionnelle ; le texte est le livrable principal"
      ]
    },
    {
      "heading": "Modèle de prompt à copier-coller pour Claude Code",
      "paragraphs": [
        "Collez ce bloc après votre export LinkToPrompt nettoyé (ou fusionnez l’export sous le titre « Reference spec »). Ajustez chemins et stack à votre dépôt.",
        "**Objectif** — Reconstruire l’écran de référence unique en démo statique avec données fictives pour mon produit. Respecter l’ordre des sections et les libellés CTA principaux de la spec de référence. Ne pas inventer tarifs, témoignages, notes, métriques ni récompenses.",
        "**Spec de référence** — Collez ici le markdown LinkToPrompt Rebuild (et token Design optionnel). Traitez-le comme normatif pour libellés et hiérarchie.",
        "**Référence visuelle** — Si `references/page.png` est joint, l’utiliser uniquement pour espacement, alignement et poids visuel. Préférer les chaînes du markdown lorsqu’elles diffèrent des suppositions OCR.",
        "**Fichiers à créer ou mettre à jour** — Liste de chemins concrets (exemple : `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`). Préférer de petits composants par bande visuelle.",
        "**Stack** — Nommez framework, langage, style et gestionnaire de paquets. Exemple : Next.js App Router, TypeScript, Tailwind CSS, pnpm.",
        "**Non-objectifs** — Pas d’authentification, pas d’API live, pas de paiements, pas de copie de logos tiers ou marques déposées dans l’UI.",
        "**Processus** — (1) Esquisser composants et props, (2) implémenter structure et textes, (3) aligner l’espacement sur la capture si présente, (4) s’arrêter et résumer les écarts par rapport à la liste d’acceptation.",
        "**Liste d’acceptation** — Libellés de nav principale conformes à la spec ; H1 hero et CTA principal conformes ; nombre et ordre des sections conformes ; pas de stats ou témoignages inventés ; branding propre uniquement.",
        "Pour un squelette plus long avec titres tokens et interactions, voir [Prompt de clone d’app web : modèle à copier-coller](/blog/web-app-clone-prompt-template). Pour conditions d’arrêt ingénierie, voir [Prompt engineering pour outils de code IA](/blog/prompt-engineering-ai-coding-tools). Pour une ligne stack orientée Tailwind, voir [URL vers prompt React et Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Claude Code : comment briefer l’agent",
      "paragraphs": [
        "Ouvrez votre projet dans Claude Code. Préférez placer `references/page-spec.md` (et `references/page.png` si disponible) dans le dépôt pour pointer l’agent vers des chemins stables plutôt que de recoller à chaque tour.",
        "Commencez par un message plan uniquement : « Read `references/page-spec.md`. Propose files and component boundaries. Do not write code yet. » Confirmez le plan, puis demandez l’implémentation. Les relances doivent être chirurgicales—“match the H1 string in the spec,” “tighten the hero gap to match the screenshot”—pas « redo the whole page ».",
        "Si votre configuration Claude Code prend en charge les images, joignez la capture pleine page dans le même tour que la première demande d’implémentation. Indiquez que le markdown prime pour les textes ; l’image prime pour espacement et poids.",
        "La cible LinkToPrompt **Claude** oriente le cadrage vers des instructions adaptées au chat ; vous pouvez toujours éditer l’export. Cible **Generic** pour une formulation neutre. Dans tous les cas, vos lignes stack et non-objectifs dans le modèle comptent plus que l’étiquette du preset.",
        "Migrer plus tard une prévisualisation builder vers App Router ? Voir [Lovable.dev vers Next.js : workflow prompt IA](/blog/lovable-to-nextjs-prompt). Vous préférez le mode agent Copilot dans VS Code ou GitHub ? Voir [Cloner un site web avec GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    },
    {
      "heading": "Liste de contrôle avant de considérer la reconstruction terminée",
      "paragraphs": [
        "Comparez d’abord l’**architecture de l’information** : mêmes libellés de nav principale, même ordre des sections, mêmes niveaux de titres que dans le prompt nettoyé. Puis vérifiez la hiérarchie visuelle contre la capture à une largeur bureau nommée dans le brief.",
        "Supprimez les textes business inventés—fausses stats, récompenses ou témoignages. Le HTML public est votre source autorisée pour les chaînes de référence sauf si vous les remplacez par la voix de votre produit.",
        "Confirmez que vous ne livrez pas d’assets de marque tiers. Remplacez logos et noms déposés avant tout déploiement public.",
        "Limites honnêtes du produit : LinkToPrompt ne lit que du HTML public ; n’exécute pas entièrement les pages lourdes en JavaScript ; ne stocke pas URLs, prompts ni captures côté serveur ; OpenAI traite le contenu extrait pour le prompt texte ; les captures ne sont pas envoyées à OpenAI par LinkToPrompt. Pourquoi texte et capture se complètent : [Capture vers prompt pour reconstructions de sites](/blog/screenshot-to-prompt-website-rebuild). Plus de workflows sur le [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Claude Code peut-il simplement ouvrir l’URL en direct ?",
      "answer": "Vous pouvez coller une URL dans le chat, mais les agents ont toujours besoin d’une description fiable de la page. LinkToPrompt transforme une URL publique en brief markdown éditable (et capture optionnelle) versionnable dans git et réutilisable entre sessions."
    },
    {
      "question": "La capture d’écran doit-elle obligatoirement réussir ?",
      "answer": "Non. LinkToPrompt génère le prompt texte même si la capture est indisponible. Joignez l’image quand vous l’avez ; sinon poursuivez avec le texte et notez vous-même les lacunes visuelles."
    },
    {
      "question": "Quel mode LinkToPrompt utiliser avec Claude Code ?",
      "answer": "Rebuild pour structure et CTA ; Design pour tokens et hiérarchie visuelle. Beaucoup d’équipes exécutent les deux et fusionnent les sections en un fichier de référence avant de prompter Claude Code."
    },
    {
      "question": "Cela fonctionnera-t-il sur une SPA très chargée en JavaScript ?",
      "answer": "LinkToPrompt lit le HTML public et n’exécute pas entièrement le JavaScript de la page, donc les SPA peuvent s’extraire finement. Préférez une URL marketing ou doc plus statique, ou ajoutez manuellement les régions manquantes avant de briefer l’agent."
    },
    {
      "question": "Est-il acceptable de copier le branding d’un autre site ?",
      "answer": "Non. Utilisez le workflow pour reconstruire mise en page et structure pour votre projet ou pour apprendre. Remplacez logos, marques et assets distinctifs par les vôtres sauf permission."
    },
    {
      "question": "Comment cloner un site web avec Claude Code ?",
      "answer": "Collez une URL publique dans LinkToPrompt, générez un prompt Rebuild (ou Design) plus capture pleine page optionnelle, enregistrez les deux dans votre dépôt, puis briefez Claude Code avec stack, chemins de fichiers, non-objectifs et contrôles d’acceptation. Reconstruisez la mise en page pour votre produit—ne livrez pas le branding tiers."
    }
  ]
};

export default translation;