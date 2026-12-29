import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Cursor Copy : cloner un site web avec un prompt",
  description:
    "Cursor copy / cloner un site : collez une URL publique pour un prompt de rebuild gratuit plus capture optionnelle, enregistrez les deux dans le repo et reconstruisez un écran.",
  readingTime: "11 min",
  sections: [
    {
      heading:
        "TL;DR : comment cloner un site web avec Cursor (cursor copy) ?",
      paragraphs: [
        "**TL;DR —** **Cursor copy** / **cloner un site web avec Cursor**, c’est reconstruire l’UI à partir d’un prompt structuré—pas un `git clone` de dépôt. Collez une URL publique dans [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool), choisissez **Rebuild** (ou **Design**), ciblez **Cursor**, et générez un brief URL-vers-prompt gratuit plus une **capture pleine page optionnelle**. Enregistrez les deux dans le repo, @-mentionnez-les, et reconstruisez un écran avec des critères d’acceptation clairs. Demander à Cursor de « cloner ce site » depuis une URL nue échoue souvent—l’agent comble avec des layouts génériques. Si l’image est indisponible, le **prompt texte fonctionne toujours**.",
        "Vous obtenez un prompt texte prêt pour l’IA depuis du HTML public via OpenAI, plus une capture pleine page optionnelle à télécharger. LinkToPrompt **n’envoie pas** la capture à OpenAI. Vue d’ensemble : [Qu’est-ce que LinkToPrompt ?](/blog/what-is-linktoprompt).",
        "Playbook UI multi-outils : [Prompt de clone d’app web](/blog/clone-web-app-ui-with-ai). Collage Lovable/Bolt/v0 : [Site web vers prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Passation landing : [Prompt de landing depuis une URL](/blog/landing-page-prompt-from-url).",
      ],
    },
    {
      heading: "Que obtenez-vous d’une URL publique pour Cursor ?",
      paragraphs: [
        "LinkToPrompt récupère le HTML public (contrôles SSRF), extrait titre, meta/OG, titres, liens de nav, boutons, formulaires, texte visible dans un budget, alts d’images, couleurs et polices liées, puis demande à OpenAI de façonner un prompt poli pour votre mode et outil cible.",
        "Modes utiles pour le clonage : **Rebuild this web app** pour régions, composants et CTAs ; **Copy the design** pour couleurs, typo et indices d’espacement ; **Page as context** pour des notes de recherche plutôt qu’un brief de rebuild ; **Custom** quand vous ajoutez votre propre objectif.",
        "Limites honnêtes : l’app ne lit que le HTML public et n’exécute pas pleinement les pages très JS ; elle ne stocke pas URLs, prompts ni captures côté serveur. Préférez des URLs marketing ou docs où la structure apparaît dans le document initial. Tour produit : [Comment ça marche](/how-it-works).",
      ],
      bullets: [
        "Prompt texte : libellés, hiérarchie et indices de layout depuis le HTML public",
        "Capture pleine page optionnelle : compagnon visuel pour espacement et poids",
        "Outil cible Cursor pour un cadrage adapté aux agents orientés fichiers",
        "Pas de compte ; génération limitée par IP",
      ],
    },
    {
      heading:
        "Quelles étapes de l’URL au prompt de clone Cursor ?",
      paragraphs: [
        "**1. Choisissez un écran.** Une seule page publique—hero landing, tarifs ou réglages—pas tout le produit. Ouvrez [/#tool](/#tool) et collez l’URL.",
        "**2. Configurez la génération.** Mode : Rebuild (structure) ou Design (tokens). Cible : **Cursor**. Gardez la capture optionnelle si vous prévoyez une référence visuelle dans le chat agent.",
        "**3. Éditez le markdown.** Corrigez les noms produit, taillez pied de page / mentions légales bruyantes, ajoutez des contraintes de stack (« Next.js App Router, TypeScript, Tailwind ») et listez les **non-objectifs** (pas d’auth, données mock seulement). Sauvez par ex. `references/page-spec.md` dans le repo.",
        "**4. Sauvez la capture.** Téléchargez l’image pleine page quand elle apparaît (ex. `references/page.png`). Si la capture échoue, continuez avec le prompt texte et notez vous-même les inconnues visuelles.",
        "**5. Briefez Cursor.** Dans Agent/Chat, @-mentionnez le markdown (et l’image si votre Cursor accepte les images). Demandez un plan court qui mappe les régions aux fichiers, puis implémentez. Structure d’abord, finitions ensuite.",
      ],
      bullets: [
        "Une URL de référence par première session Cursor",
        "Markdown édité dans git, pas un collage jetable",
        "Non-objectifs et stack explicites dans le même message que la spec",
        "Contrôles d’acceptation liés aux chaînes du prompt et au layout de la capture",
      ],
    },
    {
      heading:
        "Comment briefer Cursor pour garder le clone sur les rails ?",
      paragraphs: [
        "Nommez les **frontières de fichiers** d’entrée : `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Collez ou @-attachez la section rebuild LinkToPrompt comme `reference spec` en bloc. Dites à Cursor que le markdown est normatif pour **libellés et ordre des sections** ; la capture (si jointe) l’est pour **espacement, alignement et poids visuel**—et interdisez d’inventer témoignages, métriques ou prix absents du texte.",
        "Demandez un plan avant les gros diffs : liste des composants, props pour bandes data-driven, fixtures mock alignées sur les chaînes de référence. Puis validez l’implémentation. Les suites doivent être chirurgicales (« aligner le H1 sur la chaîne dans `page-spec.md` ») plutôt que « refaire la page ».",
        "Gardez les artefacts de référence dans le repo pour que les sessions suivantes @-mentionnent les mêmes fichiers. LinkToPrompt ne conserve pas l’historique des générations—git fait audit.",
        "Structure conversion landing : [Prompt landing depuis une URL](/blog/landing-page-prompt-from-url) et [prompts rebuild landing](/blog/rebuild-landing-page-prompt). Discipline de spec : [Prompt engineering pour outils de code IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Quand utiliser Rebuild vs Design dans Cursor ?",
      paragraphs: [
        "**Rebuild** quand vous avez besoin de régions composants et de copy CTA. **Design** quand la structure du premier passage convient mais couleurs, rôles typo ou espacement non—puis un court bloc de tokens dans le même fil Cursor. Beaucoup d’équipes fusionnent les deux exports dans un `page-spec.md` avant de demander le code.",
        "Si vous vou surtout des notes de recherche pour ChatGPT ou Claude plutôt qu’un plan de fichiers, mode Context et [Générateur site web vers prompt](/blog/website-to-prompt-chatgpt-claude)—puis ramenez les conclusions comme contraintes dans Cursor.",
        "Cibler les fichiers App Router ensuite ? Voir [Prompt conversion HTML vers Next.js](/blog/url-to-nextjs-prompt).",
      ],
    },
    {
      heading:
        "Que vérifier avant de considérer le clone Cursor terminé ?",
      paragraphs: [
        "Comparez l’**architecture d’information** : mêmes libellés de nav principale, même ordre de sections, mêmes niveaux de titres que le prompt nettoyé. Puis la hiérarchie visuelle face à la capture à une largeur desktop nommée dans le brief.",
        "Supprimez le copy métier inventé—fausses stats, prix, témoignages. Vérifiez vous-même le responsive ; les agents livrent souvent desktop-first.",
        "Plus de workflows sur le [Blog](/blog), ou retour sur [LinkToPrompt](https://www.linktoprompt.com/en) quand la page de référence live change et qu’il faut un nouvel export. Captures gratuites : [Miniature et capture homepage](/blog/full-page-website-screenshot-free).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Comment cloner un site avec Cursor (vs cloner un dépôt git) ?",
      answer:
        "Cloner un site dans Cursor, c’est reconstruire une page publique depuis un prompt structuré—not `git clone`. Générez un brief URL-vers-prompt (et capture optionnelle) avec LinkToPrompt, sauvez-le dans le repo, @-mentionnez-le, et demandez à Cursor d’implémenter un écran avec des critères d’acceptation clairs.",
    },
    {
      question:
        "Que signifient « cursor copy » ou un prompt de clonage de site ?",
      answer:
        "Un brief markdown figé, prêt pour l’IA (plus capture pleine page optionnelle) décrivant libellés, sections et layout d’une page publique pour que Cursor copie/reconstruise l’écran sans deviner depuis une URL nue.",
    },
    {
      question:
        "Cursor peut-il ouvrir l’URL live au lieu de LinkToPrompt ?",
      answer:
        "Vous pouvez coller une URL dans le chat, mais Cursor a toujours besoin d’une description fiable. LinkToPrompt transforme une URL publique en brief markdown éditable (et capture optionnelle) versionnable dans git et @-mentionnable de façon cohérente.",
    },
    {
      question:
        "La capture doit-elle réussir pour le workflow Cursor ?",
      answer:
        "Non. LinkToPrompt génère le prompt texte même sans capture. Joignez l’image quand vous l’avez ; sinon continuez en texte et notez les lacunes visuelles vous-même.",
    },
    {
      question:
        "Quel mode LinkToPrompt pour cloner dans Cursor ?",
      answer:
        "Rebuild pour structure et CTAs ; Design pour tokens et hiérarchie visuelle. Beaucoup d’équipes font les deux et fusionnent les sections dans un fichier de référence avant de prompter Cursor.",
    },
    {
      question: "Cela marche-t-il sur une SPA très JavaScript ?",
      answer:
        "LinkToPrompt lit le HTML public et n’exécute pas pleinement le JS de page ; les SPAs peuvent être peu extraites. Préférez une URL marketing ou docs statique, ou ajoutez manuellement les régions manquantes avant de briefer Cursor.",
    },
    {
      question:
        "Est-ce légal de cloner le design d’un autre site dans Cursor ?",
      answer:
        "Utiliser une page publique comme spec d’apprentissage ou de prototypage est courant, mais droit d’auteur, marque et trade dress s’appliquent. Reconstruisez avec votre propre marque sauf permission de réutiliser designs ou assets distinctifs.",
    },
    {
      question:
        "LinkToPrompt fournit-il prompt et capture pour Cursor ?",
      answer:
        "Oui. Prompt texte prêt pour l’IA depuis HTML public et capture pleine page optionnelle à télécharger. Sans capture, le prompt texte reste utilisable pour les workflows @-mention dans Cursor.",
    },
  ],
};

export default translation;