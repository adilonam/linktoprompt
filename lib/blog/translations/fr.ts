import type { BlogLocaleTranslations } from "./types";

const translations: BlogLocaleTranslations = {
  "clone-web-app-ui-with-ai": {
    title: "Clone d'application Web : copiez n'importe quelle interface utilisateur avec l'IA (invite + capture d'écran)",
    description: "Clonez l'interface utilisateur d'une application Web avec l'IA : transformez une URL publique en une invite de reconstruction et une capture d'écran facultative d'une page entière, puis collez-la dans Cursor, Copilot, v0, Lovable ou Bolt. Le texte fonctionne si la capture échoue.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Réponse courte : cloner/copier une application Web n'importe quelle interface utilisateur à partir d'une URL",
        paragraphs: ["Un **web app clone** qui vous permet **copy any UI with AI** commence par transformer une URL publique en un brief de reconstruction, puis en collant cette spécification gelée dans Cursor, GitHub Copilot, v0, Lovable ou Bolt. Un vague « faire ressembler cette application » échoue parce que les modèles inventent des cartes et des mises en page génériques ; un **URL to prompt** plus une capture d'écran facultative pleine page donne à la place la structure, la hiérarchie, les étiquettes et les bases visuelles."],
      },
      {
        heading: "Préparez la référence avant de demander",
        paragraphs: ["Choisissez d'abord un **single screen** : accueil du tableau de bord, panneau de paramètres ou étape d'intégration, et non un produit entier. LinkToPrompt lit le HTML public et n'exécute pas entièrement les shells lourds en JS, choisissez donc une URL où la copie et la structure critiques apparaissent dans le document initial."],
      },
      {
        heading: "Cursor : fichiers, composants et différences",
        paragraphs: ["Cursor fonctionne mieux lorsque l'invite définit **file boundaries**. Demandez `components/sidebar.tsx`, `app/(dashboard)/page.tsx` et un `lib/mock-data.ts` dans le premier message. Collez la section de reconstruction LinkToPrompt en tant que bloc clôturé étiqueté `reference spec`."],
      },
      {
        heading: "v0 : génération rapide d'interface utilisateur à partir de la structure",
        paragraphs: ["v0 favorise la sortie **component-level**. Découpez l'invite de reconstruction avec le héros, la grille de fonctionnalités et un widget interactif. Placez les jetons de conception en haut (hexagone principal, police, rayon de bordure). v0 inventera toujours l'espacement, sauf si vous citez « grille 8px » ou copiez les lignes de jetons depuis le mode Conception."],
      },
      {
        heading: "Lovable et Bolt : coques full-stack",
        paragraphs: ["Lovable et Bolt veulent **product language** : user stories, modèles de données et écrans. Alimentez la sortie LinkToPrompt en tant que « Écran : Paramètres » avec les champs énumérés à partir du code HTML. Associez chaque champ aux indications de type et de validation que vous déduisez (e-mail, obligatoire, longueur maximale)."],
      },
      {
        heading: "Mappage des régions HTML aux composants",
        paragraphs: ["Lisez le résultat de reconstruction LinkToPrompt sous la forme d'un **region list** : en-tête, points de repère principaux, à côté, modèles de cartes répétés et groupes de formulaires. Dessinez un diagramme en boîte rapide sur papier ou dans Excalidraw avant de demander : les agents reflètent votre décomposition."],
      },
      {
        heading: "Liste de contrôle de révision partagée entre les outils",
        paragraphs: ["Comparez **information architecture** : même nombre d'entrées de navigation principales, même ordre de section, mêmes niveaux de titre. L'échelle de typographie et les rôles de couleur viennent en deuxième position, mais restent importants pour les clones crédibles."],
      },
      {
        heading: "Flux de travail associés",
        paragraphs: ["Vous préférez un démontage de la structure avant le codage ? Voir [. Besoin d'un squelette à remplir ? Voir](/blog/reverse-engineer-website-with-ai)[.](/blog/web-app-clone-prompt-template)"],
      },
    ],
    faq: [
      {
        question: "Que signifie ici « cloner une application Web » ou « copier n'importe quelle interface utilisateur » avec l'IA ?",
        answer: "Cela signifie transformer une URL publique en une invite de reconstruction plus une capture d'écran facultative d'une page complète, puis coller ce bref figé dans Cursor, Copilot, v0, Lovable ou Bolt — sans demander au modèle de parcourir le site en direct sans aide.",
      },
      {
        question: "Puis-je copier n’importe quelle interface utilisateur à partir d’une application Web publique avec IA ?",
        answer: "Vous pouvez générer une invite de reconstruction structurée à partir d'une URL publique et l'utiliser comme aide à la spécification. LinkToPrompt lit uniquement le HTML public ; les marques distinctives, les logos et les actifs protégés nécessitent toujours vos propres remplacements, sauf si vous avez des droits.",
      },
      {
        question: "Est-il légal de cloner l’interface utilisateur d’un autre site ?",
        answer: "Le HTML public vous aide à décrire la mise en page pour l'apprentissage et le prototypage. Le droit d'auteur, la marque déposée et l'habillage commercial s'appliquent toujours aux dessins distinctifs. Utilisez des clones en privé pour vous entraîner ou avec la marque originale, sauf si vous avez la permission.",
      },
      {
        question: "Pourquoi mon application lourde en JS s'extrait-elle mal ?",
        answer: "LinkToPrompt n'exécute pas l'environnement JavaScript complet du navigateur. Utilisez une URL marketing statique, une page de documentation ou ajoutez une copie manuelle pour les régions manquantes.",
      },
      {
        question: "Quel outil est le plus rapide pour une copie au pixel près ?",
        answer: "Aucun ne garantit la perfection des pixels. v0 est rapide pour les composants ; Cursor est plus fort pour les dépôts intégrés. Attendez-vous à un polissage manuel pour l’espacement et le comportement réactif.",
      },
      {
        question: "Dois-je utiliser le mode Reconstruction ou Conception ?",
        answer: "Reconstruire pour la structure des composants et les régions d'écran ; Conception des jetons et de la hiérarchie visuelle. De nombreuses équipes exécutent les deux et fusionnent les sections en une seule invite principale.",
      },
      {
        question: "Comment puis-je éviter les refactors infinis de l’IA ?",
        answer: "Verrouillez d'abord la structure, puis les ajustements visuels. Définissez les critères définis (correspondance des étiquettes de navigation, correspondances du texte CTA du héros) avant de demander des ajustements de couleur ou d'ombre.",
      },
      {
        question: "LinkToPrompt donne-t-il à la fois une invite et une capture d'écran ?",
        answer: "Oui. Chaque exécution produit une invite de texte prête pour l'IA à partir du HTML public. Une capture d'écran pleine page est facultative et affichée à côté de l'invite lorsque la capture réussit. Si la capture d'écran échoue, l'invite de texte fonctionne toujours.",
      },
    ],
  },
  "clone-website-with-claude-code": {
    title: "Cloner un site Web avec le code Claude (invite URL + capture d'écran)",
    description: "Clonez un site Web avec le code Claude : transformez une URL publique en une invite IA + une capture d'écran complète en option, puis reconstruisez la mise en page de votre propre projet dans le dépôt.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Pourquoi Claude Le code a besoin d'un brief de page figée",
        paragraphs: ["Demander à Claude Code de « cloner ce site Web » à partir d'une simple URL échoue souvent : l'agent peut ne pas récupérer la page en direct comme prévu, ou il invente une mise en page et une copie. Un chemin plus clair est **URL → structured prompt (+ optional full-page screenshot) → ⟦B10⟧ Code**, de sorte que le modèle obtient des étiquettes figées, l'ordre des sections et des repères visuels avant de modifier votre dépôt."],
      },
      {
        heading: "Droits d'auteur et portée : reconstruire la mise en page, pas les actifs de la marque",
        paragraphs: ["Traitez la référence comme **inspiration for structure** (ordre des sections, hiérarchie et modèles d'interaction) pour votre propre produit. N’expédiez pas les logos, marques commerciales, illustrations exclusives ou allégations marketing d’une autre entreprise comme s’il s’agissait des vôtres."],
      },
      {
        heading: "Étape par étape : URL d'invite + capture d'écran pour le code Claude",
        paragraphs: ["**1. Pick one public screen.** Choisissez une page marketing, une page de documentation ou une simple URL de destination où les titres et les CTA apparaissent dans le code HTML initial. Les shells lourds rendus par le client peuvent s'extraire finement car LinkToPrompt n'exécute pas entièrement le JavaScript de la page."],
      },
      {
        heading: "Modèle d'invite copier-coller pour le code Claude",
        paragraphs: ["Collez ce bloc après votre export LinkToPrompt nettoyé (ou fusionnez l'export sous l'en-tête « Spécification de référence »). Ajustez les chemins et la pile en fonction de votre dépôt."],
      },
      {
        heading: "Claude Code : comment briefer l'agent",
        paragraphs: ["Ouvrez votre projet dans Claude Code. Préférez mettre `references/page-spec.md` (et `references/page.png` lorsqu'ils sont disponibles) dans le dépôt afin de pouvoir pointer l'agent vers des chemins stables au lieu de recoller à chaque tour."],
      },
      {
        heading: "Passez en revue la liste de contrôle avant d'appeler la reconstruction terminée",
        paragraphs: ["Comparez d'abord **information architecture** : mêmes étiquettes de navigation principales, même ordre de section, mêmes niveaux de titre que l'invite nettoyée. Vérifiez ensuite la hiérarchie visuelle par rapport à la capture d'écran sur une largeur de bureau que vous avez nommée dans le brief."],
      },
    ],
    faq: [
      {
        question: "Le code Claude peut-il simplement ouvrir l'URL en direct à la place ?",
        answer: "Vous pouvez coller une URL dans le chat, mais les agents ont toujours besoin d'une description de page fiable. LinkToPrompt transforme une URL publique en un brief de démarque modifié (et une capture d'écran facultative) que vous pouvez versionner dans git et réutiliser au fil des sessions.",
      },
      {
        question: "La capture d'écran doit-elle réussir ?",
        answer: "Non. LinkToPrompt génère l'invite de texte même lorsque la capture d'écran n'est pas disponible. Joignez l'image lorsque vous l'avez ; sinon, continuez avec le texte et notez vous-même les lacunes visuelles.",
      },
      {
        question: "Quel mode LinkToPrompt dois-je utiliser avec le code Claude ?",
        answer: "Utilisez Rebuild pour la structure et les CTA ; Conception des jetons et de la hiérarchie visuelle. De nombreuses équipes exécutent les deux et fusionnent les sections dans un seul fichier de référence avant de demander le code Claude.",
      },
      {
        question: "Cela fonctionnera-t-il sur un SPA utilisant beaucoup de JavaScript ?",
        answer: "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, les SPA peuvent donc l'extraire finement. Préférez une URL de marketing ou de documentation statique, ou ajoutez manuellement les régions manquantes avant d'informer l'agent.",
      },
      {
        question: "Est-il acceptable de copier la marque d’un autre site ?",
        answer: "Non. Utilisez le flux de travail pour reconstruire la mise en page et la structure de votre propre projet ou pour l'apprentissage. Remplacez les logos, les marques déposées et les éléments distinctifs de la marque par les vôtres, sauf si vous en avez l'autorisation.",
      },
    ],
  },
  "clone-website-with-cursor": {
    title: "Cloner un site Web avec Cursor (URL gratuite → Invite + Capture d'écran)",
    description: "URL vers invite gratuite pour Cursor : collez un site Web public, obtenez une démarque prête pour l'IA ainsi qu'une capture d'écran complète en option, enregistrez les deux dans le dépôt, puis reconstruisez un écran avec des critères d'acceptation clairs.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Réponse courte : URL gratuite → invite Cursor (+ capture d'écran pleine page)",
        paragraphs: ["Pour **clone a website with ⟦B1⟧** (reconstruction de l'interface utilisateur – pas `git clone`), collez une URL publique dans [/](https://www.linktoprompt.com/)[, choisissez](/#tool)**Rebuild** (ou **Design**), définissez la cible sur **⟦B2⟧** et générez un brief **free URL-to-prompt** plus un **optional full-page screenshot**. Enregistrez les deux dans le dépôt, @-mentionnez-les et reconstruisez un écran avec des critères d'acceptation clairs. Demander à Cursor de « cloner ce site Web » à partir d'une simple URL échoue généralement : l'agent comble les lacunes avec des mises en page génériques."],
      },
      {
        heading: "Ce que vous obtenez d'une URL publique",
        paragraphs: ["LinkToPrompt récupère le HTML public (avec vérifications SSRF), extrait les signaux tels que le titre, les balises méta/OG, les titres, les liens de navigation, les boutons, les formulaires, le texte visible dans un budget, les modifications d'image, les couleurs et les polices liées, puis demande à OpenAI de façonner une invite raffinée pour votre mode et votre outil cible."],
      },
      {
        heading: "Étape par étape : URL vers l'invite Cursor + capture d'écran",
        paragraphs: ["**1. Pick one screen.** Choisissez une seule page publique (héros de destination, prix ou paramètres), et non un produit entier. Ouvrez [et collez l'URL.](/#tool)"],
      },
      {
        heading: "Comment briefer Cursor pour que le clone reste sur les rails",
        paragraphs: ["Nommez **file boundaries** à l'avance : `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Collez ou attachez @ la section de reconstruction LinkToPrompt en tant que `reference spec` clôturé. Dites à Cursor que la démarque est normative pour **labels and section order** ; la capture d'écran (si elle est jointe) est normative pour **spacing, alignment, and visual weight** et interdit d'inventer des témoignages, des mesures ou des prix non présents dans le texte."],
      },
      {
        heading: "Mode Rebuild vs Design dans un thread Cursor",
        paragraphs: ["Exécutez **Rebuild** lorsque vous avez besoin de régions de composants et d'une copie CTA. Exécutez **Design** lorsque la première passe semble structurellement correcte mais que les couleurs, les rôles de type ou l'espacement semblent incorrects, puis collez un court bloc de jeton dans le même fil de discussion Cursor. De nombreuses équipes fusionnent les deux exportations en un seul `page-spec.md` avant de demander du code."],
      },
      {
        heading: "Passez en revue la liste de contrôle avant d'appeler le clone terminé",
        paragraphs: ["Comparez **information architecture** : mêmes étiquettes de navigation principales, même ordre de section, mêmes niveaux de titre que l'invite nettoyée. Vérifiez ensuite la hiérarchie visuelle par rapport à la capture d'écran sur une largeur de bureau que vous avez nommée dans le brief."],
      },
      {
        heading: "Flux de travail associés",
        paragraphs: ["Vous préférez d'autres agents? Voir [,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[ou](/blog/clone-website-with-windsurf-replit-agent)[. Construire en Lovable, Bolt ou v0 ? Voir](/blog/clone-website-with-gemini)[. Déplacer un aperçu Lovable/Bolt/v0 dans App Router ? Voir](/blog/website-to-lovable-bolt-⟦B3⟧-prompt)[. Moderniser votre propre site ? Voir](/blog/lovable-to-nextjs-prompt)[.](/blog/redesign-website-with-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "Comment cloner un site Web avec Cursor (vs cloner un dépôt git) ?",
        answer: "Cloner un site Web dans Cursor signifie reconstruire une page publique à partir d'une invite structurée et non exécuter git clone. Générez un bref URL vers l'invite (et une capture d'écran facultative) avec LinkToPrompt, enregistrez-le dans votre dépôt, @-mentionnez-le et demandez à Cursor d'implémenter un écran avec des critères d'acceptation clairs.",
      },
      {
        question: "Qu'est-ce qu'une invite de clonage Cursor ou une invite de clonage de site Web ?",
        answer: "Il s'agit d'un résumé de démarque figé et prêt pour l'IA (plus une capture d'écran complète en option) qui décrit les étiquettes, les sections et la mise en page d'une page publique afin que Cursor puisse copier/reconstruire l'écran sans deviner à partir d'une simple URL.",
      },
      {
        question: "Cursor peut-il ouvrir l'URL en direct au lieu d'utiliser LinkToPrompt ?",
        answer: "Vous pouvez coller une URL dans le chat, mais Cursor a toujours besoin d'une description de page fiable. LinkToPrompt transforme une URL publique en un brief de démarque modifié (et une capture d'écran facultative) que vous pouvez versionner dans git et @-mention de manière cohérente.",
      },
      {
        question: "La capture d'écran doit-elle réussir pour le workflow Cursor ?",
        answer: "Non. LinkToPrompt génère l'invite de texte même lorsque la capture d'écran n'est pas disponible. Joignez l'image lorsque vous l'avez ; sinon, continuez avec le texte et notez vous-même les lacunes visuelles.",
      },
      {
        question: "Quel mode LinkToPrompt dois-je utiliser pour le clonage dans Cursor ?",
        answer: "Utilisez Rebuild pour la structure et les CTA ; Conception des jetons et de la hiérarchie visuelle. De nombreuses équipes exécutent les deux et fusionnent les sections dans un seul fichier de référence avant de demander Cursor.",
      },
      {
        question: "Cela fonctionnera-t-il sur un SPA utilisant beaucoup de JavaScript ?",
        answer: "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, les SPA peuvent donc l'extraire finement. Préférez une URL de marketing ou de documentation statique, ou ajoutez manuellement les régions manquantes avant de briefer Cursor.",
      },
      {
        question: "Est-il légal de cloner le design d'un autre site dans Cursor ?",
        answer: "L'utilisation d'une page publique comme spécification d'apprentissage ou de prototypage est courante, mais les droits d'auteur, les marques déposées et l'habillage commercial s'appliquent toujours. Reconstruisez avec votre propre marque, sauf si vous avez l'autorisation de réutiliser des conceptions ou des actifs distinctifs.",
      },
      {
        question: "Est-ce que LinkToPrompt donne à la fois une invite et une capture d'écran pour Cursor ?",
        answer: "Oui. Vous obtenez une invite de texte prête pour l'IA à partir du code HTML public et une capture d'écran facultative d'une page complète à télécharger. Si la capture d'écran n'est pas disponible, l'invite de texte fonctionne toujours pour les workflows @-mention dans Cursor.",
      },
    ],
  },
  "clone-website-with-gemini": {
    title: "Cloner un site Web avec Gemini / Google AI Studio",
    description: "Clonez un site Web avec Gemini : collez une URL dans LinkToPrompt, copiez l'invite AI et la capture d'écran facultative d'une page complète, puis reconstruisez dans Gemini ou AI Studio.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Réponse courte : URL à inviter, puis Gemini",
        paragraphs: ["Pour **clone a website with ⟦B1⟧** (ou Google AI Studio / Gemini CLI) à l'aide d'un flux de travail URL-invite : collez une URL publique dans [(ou](https://www.linktoprompt.com/)[), copiez l'invite de texte générée pour l'IA et la capture d'écran facultative d'une page entière, puis donnez les deux à Gemini et demandez-lui de reconstruire un écran pour votre propre produit. Un simple message « cloner ce site » laisse le modèle deviner les étiquettes et la mise en page ; un dossier gelé le maintient au sol.](/#tool)"],
      },
      {
        heading: "Droits d’auteur et marques : reconstruire les modèles, pas les actifs de la marque",
        paragraphs: ["Utilisez un site de référence pour **learn layout and information architecture** (ordre des sections, hiérarchie, modèles d'interaction) pour votre propre produit. N’expédiez pas les logos, marques commerciales, illustrations exclusives ou allégations marketing d’une autre entreprise comme s’il s’agissait des vôtres."],
      },
      {
        heading: "Étape par étape : coller l'URL → invite (+ capture d'écran) → Gemini",
        paragraphs: ["**1. Pick one public screen.** Choisissez une page marketing, une page de documentation ou une simple URL de destination où les titres et les CTA apparaissent dans le code HTML initial. Les shells lourds rendus par le client peuvent s'extraire finement car LinkToPrompt n'exécute pas entièrement le JavaScript de la page."],
      },
      {
        heading: "Application Gemini, Google AI Studio et Gemini CLI",
        paragraphs: ["**⟦B1⟧ app** — Collez la section de reconstruction LinkToPrompt, puis joignez la capture d'écran pleine page si votre discussion prend en charge les images. Dirigez avec des instructions : traitez la démarque comme normative pour les étiquettes et l'ordre des sections ; utilisez l'image pour l'espacement et le poids visuel ; interdire d'inventer des témoignages, des mesures ou des prix qui ne figurent pas dans le texte."],
      },
      {
        heading: "Le brief copier-coller Gemini peut suivre",
        paragraphs: ["Collez ce bloc après votre export LinkToPrompt nettoyé (ou fusionnez l'export sous « Spécification de référence »). Ajustez la pile et les chemins en fonction de votre projet."],
      },
      {
        heading: "Conseils pour une bonne boucle d'itération",
        paragraphs: ["Séparez les passes **structure** des passes **visual**. Premiers titres de correspondance, CTA et nombre de cartes jusqu'à la démarque ; puis ajustez l'espacement et la couleur par rapport à la capture d'écran. Mélanger les deux dans chaque message invite à réécrire la mise en page de travail."],
      },
      {
        heading: "Flux de travail associés",
        paragraphs: ["Vous préférez un agent IDE plutôt qu'un chat ? Voir [ou](/blog/clone-website-with-cursor)[. Vous préférez le code Claude ou Windsurf ? Voir](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "Gemini peut-il simplement ouvrir l'URL en direct à la place ?",
        answer: "Vous pouvez coller une URL dans le chat lorsque des fonctionnalités de navigation ou de récupération sont disponibles, mais les résultats varient selon le produit et la politique. LinkToPrompt transforme une URL publique en un brief de démarque modifié (et une capture d'écran facultative) que vous pouvez réutiliser de manière cohérente dans l'application Gemini, AI Studio ou les sessions CLI.",
      },
      {
        question: "La capture d'écran doit-elle réussir ?",
        answer: "Non. LinkToPrompt génère l'invite de texte même lorsque la capture d'écran n'est pas disponible. Joignez l'image lorsque vous l'avez ; sinon, continuez avec le texte et notez vous-même les lacunes visuelles.",
      },
      {
        question: "Quel mode LinkToPrompt dois-je utiliser pour Gemini ?",
        answer: "Utilisez Rebuild pour la structure et les CTA ; Conception des jetons et de la hiérarchie visuelle ; Contexte lorsque vous n'avez besoin que du texte de la page pour l'analyse. De nombreux flux de travail exécutent Rebuild et Design, puis fusionnent les sections avant de les coller dans Gemini.",
      },
      {
        question: "L'application Google AI Studio est-elle différente de l'application Gemini pour ce flux de travail ?",
        answer: "Les deux peuvent accepter un brief LinkToPrompt collé. AI Studio est souvent utilisé pour des invites et des itérations structurées plus longues ; l'application Gemini est pratique pour les discussions multimodales rapides lorsque la pièce jointe d'image est disponible. Le brief et la liste de contrôle d’acceptation restent les mêmes.",
      },
      {
        question: "Est-ce la même chose que copier la marque d’un autre site ?",
        answer: "Non. Utilisez le flux de travail pour reconstruire la mise en page et la structure de votre propre projet ou pour l'apprentissage. Remplacez les logos, les marques déposées et les éléments distinctifs de la marque, sauf si vous en avez l'autorisation.",
      },
      {
        question: "Cela fonctionnera-t-il sur un SPA utilisant beaucoup de JavaScript ?",
        answer: "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, les SPA peuvent donc l'extraire finement. Préférez une URL de marketing ou de documentation statique, ou ajoutez manuellement les régions manquantes avant de briefer Gemini.",
      },
    ],
  },
  "clone-website-with-github-copilot": {
    title: "Comment cloner un site Web avec GitHub Copilot (mode agent)",
    description: "Clonez un site Web avec le mode agent GitHub Copilot dans VS Code : collez une URL dans LinkToPrompt, copiez l'invite (+ capture d'écran facultative), puis itérez dans Copilot.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Réponse courte : URL à inviter, puis mode agent Copilot",
        paragraphs: ["Pour **clone a website with ⟦B3⟧ ⟦B1⟧ (agent mode)** à l'aide d'un flux de travail URL vers invite : collez une URL publique dans [(ou](https://www.linktoprompt.com/)[), copiez l'invite de texte générée prête pour l'IA et la capture d'écran facultative d'une page entière, puis donnez ces artefacts à Copilot dans](/#tool)**agent mode** dans VS Code et itérez. Un simple chat « cloner ce site » laisse l'agent deviner les étiquettes et la mise en page ; un dossier gelé le maintient au sol."],
      },
      {
        heading: "Droits d’auteur et marques : reconstruire les modèles, pas les actifs de la marque",
        paragraphs: ["Utilisez un site de référence pour **learn layout and information architecture** (ordre des sections, hiérarchie, modèles d'interaction) pour votre propre produit. N’expédiez pas les logos, marques commerciales, illustrations exclusives ou allégations marketing d’une autre entreprise comme s’il s’agissait des vôtres."],
      },
      {
        heading: "Étape par étape : coller l'URL → invite (+ capture d'écran) → Copilot",
        paragraphs: ["**1. Pick one public screen.** Choisissez une page marketing, une page de documentation ou une simple URL de destination où les titres et les CTA apparaissent dans le code HTML initial. Les shells lourds rendus par le client peuvent s'extraire finement car LinkToPrompt n'exécute pas entièrement le JavaScript de la page."],
      },
      {
        heading: "GitHub Copilot mode agent : comment exécuter la boucle",
        paragraphs: ["Dans VS Code, ouvrez la vue Chat Copilot et sélectionnez **Agent** dans la liste déroulante agents/mode (les étiquettes peuvent changer ; vérifiez les documents GitHub Copilot actuels si votre interface utilisateur diffère). Le mode Agent est conçu pour un travail en plusieurs étapes : il peut rechercher dans l'espace de travail, proposer des modifications de fichiers et exécuter les commandes de terminal que vous approuvez jusqu'à ce que la tâche soit terminée ou que vous la redirigiez."],
      },
      {
        heading: "Conseils pour une bonne boucle d'itération",
        paragraphs: ["Séparez les passes **structure** des passes **visual**. Premiers titres de correspondance, CTA et nombre de cartes jusqu'à la démarque ; puis ajustez l'espacement et la couleur par rapport à la capture d'écran. Mélanger les deux dans chaque message invite à réécrire la mise en page de travail."],
      },
      {
        heading: "Flux de travail associés",
        paragraphs: ["Vous préférez les habitudes de @-mention spécifiques au Cursor ? Voir [. Vous préférez le code Claude ou Windsurf ? Voir](/blog/clone-website-with-cursor)[et](/blog/clone-website-with-claude-code)[. Vous préférez Gemini ? Voir](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "Copilot peut-il simplement ouvrir l'URL en direct à la place ?",
        answer: "Vous pouvez coller une URL dans le chat, mais les agents ont toujours besoin d'une description de page fiable. LinkToPrompt transforme une URL publique en un brief de démarque modifié (et une capture d'écran facultative) que vous pouvez versionner dans git et joindre de manière cohérente.",
      },
      {
        question: "La capture d'écran doit-elle réussir ?",
        answer: "Non. LinkToPrompt génère l'invite de texte même lorsque la capture d'écran n'est pas disponible. Joignez l'image lorsque vous l'avez ; sinon, continuez avec le texte et notez vous-même les lacunes visuelles.",
      },
      {
        question: "Quel mode LinkToPrompt dois-je utiliser pour le mode agent Copilot ?",
        answer: "Utilisez Rebuild pour la structure et les CTA ; Conception des jetons et de la hiérarchie visuelle. De nombreux flux de travail exécutent les deux et fusionnent les sections dans un seul fichier de référence avant de demander Copilot.",
      },
      {
        question: "Est-ce la même chose que copier la marque d’un autre site ?",
        answer: "Non. Utilisez le flux de travail pour reconstruire la mise en page et la structure de votre propre projet ou pour l'apprentissage. Remplacez les logos, les marques déposées et les éléments distinctifs de la marque, sauf si vous en avez l'autorisation.",
      },
      {
        question: "Cela fonctionnera-t-il sur un SPA utilisant beaucoup de JavaScript ?",
        answer: "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, les SPA peuvent donc l'extraire finement. Préférez une URL de marketing ou de documentation statique, ou ajoutez manuellement les régions manquantes avant de briefer Copilot.",
      },
    ],
  },
  "clone-website-with-lovable": {
    title: "Cloner un site Web avec Lovable (URL → Invite Lovable + Capture d'écran)",
    description: "Clonez un site Web avec Lovable : collez une URL publique dans LinkToPrompt, générez une invite Markdown prête pour Lovable plus une capture d'écran facultative d'une page complète, puis reconstruisez section par section dans lovable.dev.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Réponse courte : URL → invite Lovable (+ capture d'écran)",
        paragraphs: ["Pour **clone a website with ⟦B2⟧** (lovable.dev), collez une URL publique dans [(ou](https://www.linktoprompt.com/)[), choisissez le mode](/#tool)**Rebuild this web app** ou **Copy the design**, définissez l'outil cible sur **⟦B3⟧**, puis copiez l'invite Markdown prête pour l'IA. Collez ce brief dans Lovable et joignez éventuellement la capture d'écran pleine page de LinkToPrompt dans le même tour de discussion pour la fidélité de la mise en page. Parcourez section par section (barre de navigation, héros, tarification, tableau de bord), conservez les règles du produit dans Lovable Knowledge lorsque le projet le prend en charge, puis affinez avec des réponses de liste de contrôle – et non de vagues demandes de « rapprochez-vous »."],
      },
      {
        heading: "Pourquoi un workflow dédié Lovable bat un vague « cloner cette URL »",
        paragraphs: ["Lovable est fort dans les applications basées sur le chat et les shells d'atterrissage. Il n’analyse pas de manière fiable un concurrent en direct en cours de discussion. En lui soumettant une exportation LinkToPrompt (structure, chaînes CTA et image pleine page facultative), « créer quelque chose comme ça » se transforme en un brief de reconstruction fondé."],
      },
      {
        heading: "Étape par étape : coller l'URL → invite Lovable → reconstruire",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Ouvrez [. Utilisez une page dont la copie critique se trouve dans le HTML initial, et non un tableau de bord de connexion uniquement.](/#tool)"],
      },
      {
        heading: "Conseils d'invite section par section pour Lovable",
        paragraphs: ["Dirigez avec un objectif sur une ligne, puis le bloc LinkToPrompt Reconstruire (et conception facultative). Exemple : \"Reconstruisez cet écran marketing unique sous forme de démo avec des données fictives. Réagissez + Tailwind. Pas d'authentification. N'inventez pas de témoignages, de mesures ou de récompenses. \""],
      },
      {
        heading: "Lovable Conseils de connaissances et de contexte",
        paragraphs: ["Traitez la connaissance Lovable (ou toute instruction de projet persistante) comme le lieu pour **durable constraints** : pile, règles de données fictives, voix de la marque et « ne jamais inventer de preuve sociale ». Conservez l'exportation **page-specific** LinkToPrompt dans le chat (ou dans un fichier épinglé) afin que Knowledge reste courte et réutilisable sur tous les écrans."],
      },
      {
        heading: "Limites honnêtes",
        paragraphs: ["LinkToPrompt lit **public HTML only**. Les pages authentifiées, les paywalls et les URL localhost sont hors de portée. Les SPA lourds en JavaScript peuvent être extraits de manière fine car la page JS n'est pas entièrement exécutée : préférez une URL de marketing ou de documentation statique, ou ajoutez manuellement les régions manquantes avant de les coller dans Lovable."],
      },
    ],
    faq: [
      {
        question: "Comment cloner un site Web avec Lovable en utilisant une URL ?",
        answer: "Collez une URL publique dans LinkToPrompt, choisissez Reconstruire ou Copier la conception, définissez l'outil cible sur Lovable, copiez l'invite Markdown (et la capture d'écran facultative d'une page entière), collez-la dans Lovable, puis itérez section par section avec les réponses de la liste de contrôle.",
      },
      {
        question: "Qu'est-ce qu'une invite de clonage de site Web adorable.dev ?",
        answer: "Il s'agit d'un brief Markdown prêt pour l'IA (structure, étiquettes et éléments de mise en page à partir du HTML public), éventuellement associé à une capture d'écran pleine page. Vous collez ce brief figé dans Lovable au lieu d'espérer que le modèle puisse parcourir le site en direct en cours de discussion.",
      },
      {
        question: "Dois-je utiliser Reconstruire ou Copier la conception pour Lovable ?",
        answer: "Utilisez Reconstruire pour l’ordre des sections, les régions et les CTA. Utilisez Copiez le design pour les couleurs, le type et l’espacement. De nombreux workflows exécutent les deux et fusionnent les sections avant de les coller dans Lovable.",
      },
      {
        question: "Dois-je joindre la capture d'écran pleine page dans Lovable ?",
        answer: "Non. L'invite de texte est générée elle-même à partir du code HTML public. Joindre la capture d'écran dans le même tour de discussion Lovable améliore la fidélité de la mise en page lorsque la capture réussit. Si l'image n'est pas disponible, continuez avec l'invite de texte.",
      },
      {
        question: "Comment dois-je utiliser Lovable Knowledge avec une exportation LinkToPrompt ?",
        answer: "Mettez des règles durables dans la Connaissance (pile, données fictives, pas de témoignages inventés). Conservez la démarque LinkToPrompt spécifique à la page dans le chat afin que chaque écran reste ancré sans gonfler les connaissances.",
      },
      {
        question: "Cela fonctionnera-t-il sur un SPA utilisant beaucoup de JavaScript ou sur une page authentifiée ?",
        answer: "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, les SPA peuvent donc l'extraire finement. Les pages authentifiées sont hors de portée. Préférez une URL de marketing ou de documentation publique, ou ajoutez manuellement les régions manquantes.",
      },
      {
        question: "Est-ce la même chose que le guide de comparaison Bolt / Lovable / v0 ?",
        answer: "Non. Ce guide compare Bolt, Lovable et v0 pour la création d'applications et de boutiques. Cet article est un workflow Lovable dédié : LinkToPrompt → invite Lovable (+ capture d'écran) → itération de section → transfert Next.js facultatif.",
      },
    ],
  },
  "clone-website-with-v0": {
    title: "Cloner un site Web avec v0 (URL → Invite v0 + Capture d'écran)",
    description: "Clonez un site Web avec v0 : collez une URL publique dans LinkToPrompt, générez une invite Markdown prête pour v0 plus une capture d'écran facultative d'une page entière, puis reconstruisez avec Tailwind et shadcn/ui.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Réponse courte : URL → invite v0 (+ capture d'écran)",
        paragraphs: ["Pour **clone a website with ⟦B2⟧** (le générateur d'interface utilisateur de Vercel), collez une URL publique dans [(ou](https://www.linktoprompt.com/)[), choisissez le mode](/#tool)**Rebuild this web app** ou **Copy the design**, définissez l'outil cible sur **⟦B3⟧**, puis copiez l'invite Markdown prête pour l'IA. Collez ce résumé dans v0 et joignez éventuellement la capture d'écran pleine page de LinkToPrompt dans la même boîte de dialogue pour plus de fidélité à la mise en page. Parcourez section par section (barre de navigation, héros, tarification, tableau de bord) avec Tailwind + shadcn/ui, puis exportez ou installez dans un projet Next.js App Router."],
      },
      {
        heading: "Pourquoi un workflow dédié v0 bat un vague « cloner cette URL »",
        paragraphs: ["v0 est puissant pour une interface utilisateur de la taille d'un composant avec les valeurs par défaut Tailwind et shadcn/ui. Il n’analyse pas de manière fiable un concurrent en direct en cours de discussion. En lui soumettant une exportation LinkToPrompt (structure, chaînes CTA et image pleine page facultative), « créer quelque chose comme ça » se transforme en un brief de reconstruction fondé."],
      },
      {
        heading: "Étape par étape : coller l'URL → invite v0 → reconstruire → Next.js",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Ouvrez [. Utilisez une page dont la copie critique se trouve dans le HTML initial, et non un tableau de bord de connexion uniquement.](/#tool)"],
      },
      {
        heading: "Conseils d'affinement rapide pour Tailwind + shadcn/ui dans v0",
        paragraphs: ["Commencez par un en-tête de pile sur une ligne, puis le bloc LinkToPrompt Rebuild (et Design en option). Exemple : \"Écran marketing unique. Next.js Routeur d'application. Tailwind CSS. Préférez shadcn/ui. Données simulées uniquement. N'inventez pas de témoignages, de mesures ou de récompenses. \""],
      },
      {
        heading: "Limites honnêtes",
        paragraphs: ["LinkToPrompt lit **public HTML only**. Les pages authentifiées, les paywalls et les URL localhost sont hors de portée. Les SPA lourds en JavaScript peuvent être extraits de manière fine car la page JS n'est pas entièrement exécutée : préférez une URL de marketing ou de documentation statique, ou ajoutez manuellement les régions manquantes avant de les coller dans v0."],
      },
    ],
    faq: [
      {
        question: "Comment cloner un site Web avec v0 en utilisant une URL ?",
        answer: "Collez une URL publique dans LinkToPrompt, choisissez Reconstruire ou Copier la conception, définissez l'outil cible sur v0, copiez l'invite Markdown (et une capture d'écran pleine page facultative), collez-la dans v0, itérez avec Tailwind et shadcn/ui, puis exportez dans un projet de routeur d'application Next.js.",
      },
      {
        question: "Qu'est-ce qu'une invite de clonage de site Web v0.dev ?",
        answer: "Il s'agit d'un brief Markdown prêt pour l'IA (structure, étiquettes et éléments de mise en page à partir du HTML public), éventuellement associé à une capture d'écran pleine page. Vous collez ce brief figé dans v0 au lieu d'espérer que le modèle puisse parcourir le site en direct en cours de discussion.",
      },
      {
        question: "Dois-je utiliser Reconstruire ou Copier la conception pour v0 ?",
        answer: "Utilisez Reconstruire pour l’ordre des sections, les régions et les CTA. Utilisez Copiez le design pour les couleurs, le type et l’espacement. De nombreux workflows exécutent les deux et fusionnent les sections avant de les coller dans v0.",
      },
      {
        question: "Dois-je joindre la capture d'écran pleine page dans v0 ?",
        answer: "Non. L'invite de texte est générée elle-même à partir du code HTML public. Joindre la capture d'écran dans la zone d'invite de v0 contribue à la fidélité de la mise en page lorsque la capture réussit. Si l'image n'est pas disponible, continuez avec l'invite de texte.",
      },
      {
        question: "Puis-je transformer l'URL d'un site Web en une reconstruction v0 shadcn/Tailwind ?",
        answer: "Oui. Générez un brief LinkToPrompt ciblé sur v0, demandez à v0 les composants Tailwind + shadcn/ui qui correspondent aux étiquettes et à la hiérarchie de l'invite, puis exportez-les dans votre référentiel Next.js App Router. Remplacez la marque tierce avant d’expédier.",
      },
      {
        question: "Cela fonctionnera-t-il sur un SPA utilisant beaucoup de JavaScript ou sur une page authentifiée ?",
        answer: "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, les SPA peuvent donc l'extraire finement. Les pages authentifiées sont hors de portée. Préférez une URL de marketing ou de documentation publique, ou ajoutez manuellement les régions manquantes.",
      },
      {
        question: "Est-ce la même chose que le guide de comparaison Bolt / Lovable / v0 ?",
        answer: "Non. Ce guide compare Bolt, Lovable et v0 pour la création d'applications et de boutiques. Cet article est un workflow v0 dédié : LinkToPrompt → Invite v0 (+ capture d'écran) → Itération Tailwind/shadcn → Exportation Next.js.",
      },
    ],
  },
  "clone-website-with-windsurf-replit-agent": {
    title: "Cloner un site Web avec l'agent Windsurf ou Replit",
    description: "Clonez un site Web avec Windsurf Cascade ou Replit Agent : collez une URL dans LinkToPrompt, copiez l'invite (+ capture d'écran facultative), puis itérez dans l'agent.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Réponse courte : URL à inviter, puis Windsurf ou Replit Agent",
        paragraphs: ["Pour **clone a website with ⟦B1⟧ or ⟦B3⟧ Agent** en utilisant un flux de travail URL vers invite : collez une URL publique dans [(ou](https://www.linktoprompt.com/)[), copiez l'invite de texte générée prête pour l'IA et la capture d'écran facultative d'une page entière, puis collez ces artefacts dans le chat Cascade de Windsurf ou dans l'agent Replit et itérez. Un simple message « cloner ce site » laisse les agents deviner les étiquettes et la mise en page ; un mémoire gelé les maintient au sol.](/#tool)"],
      },
      {
        heading: "Droits d’auteur et marques : reconstruire les modèles, pas les actifs de la marque",
        paragraphs: ["Utilisez un site de référence pour **learn layout and information architecture** (ordre des sections, hiérarchie, modèles d'interaction) pour votre propre produit. N’expédiez pas les logos, marques commerciales, illustrations exclusives ou allégations marketing d’une autre entreprise comme s’il s’agissait des vôtres."],
      },
      {
        heading: "Pas à pas : coller l'URL → invite (+ capture d'écran) → agent",
        paragraphs: ["**1. Pick one public screen.** Choisissez une page marketing, une page de documentation ou une simple URL de destination où les titres et les CTA apparaissent dans le code HTML initial. Les shells lourds rendus par le client peuvent s'extraire finement car LinkToPrompt n'exécute pas entièrement le JavaScript de la page."],
      },
      {
        heading: "Windsurf Cascade : comment exécuter la boucle",
        paragraphs: ["Dans Windsurf, ouvrez votre projet et utilisez Cascade avec la démarque nettoyée (et la capture d'écran facultative). Préférez mettre le brief dans le dépôt, par exemple `references/page-spec.md`, afin que Cascade puisse lire un chemin stable au lieu d'un long recollage à chaque tour."],
      },
      {
        heading: "Replit Agent : comment exécuter la boucle",
        paragraphs: ["Dans un projet Replit, ouvrez l'agent (ou le chat de style agent pour votre espace de travail) et collez l'exportation LinkToPrompt nettoyée comme premier brief. Dirigez avec une pile et des non-objectifs qui correspondent à la façon dont vous souhaitez que l'application Replit soit structurée : langage, cadres et « données fictives uniquement »."],
      },
      {
        heading: "Conseils pour une bonne boucle d'itération",
        paragraphs: ["Séparez les passes **structure** des passes **visual**. Premiers titres de correspondance, CTA et nombre de cartes jusqu'à la démarque ; puis ajustez l'espacement et la couleur par rapport à la capture d'écran. Mélanger les deux dans chaque message invite à réécrire la mise en page de travail."],
      },
      {
        heading: "Flux de travail associés",
        paragraphs: ["Besoin d'habitudes de @-mention spécifiques à Cursor ? Voir [. Vous préférez GitHub Copilot dans VS Code ? Voir](/blog/clone-website-with-cursor)[. Vous préférez le code Claude avec un chemin Windsurf partagé ? Voir](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "L'agent Windsurf ou Replit peut-il simplement ouvrir l'URL en direct à la place ?",
        answer: "Vous pouvez coller une URL dans le chat, mais les agents ont toujours besoin d'une description de page fiable. LinkToPrompt transforme une URL publique en un brief de démarque modifié (et une capture d'écran facultative) que vous pouvez réutiliser au fil des sessions.",
      },
      {
        question: "La capture d'écran doit-elle réussir ?",
        answer: "Non. LinkToPrompt génère l'invite de texte même lorsque la capture d'écran n'est pas disponible. Joignez l'image lorsque vous l'avez ; sinon, continuez avec le texte et notez vous-même les lacunes visuelles.",
      },
      {
        question: "Quel mode LinkToPrompt dois-je utiliser pour l'agent Windsurf ou Replit ?",
        answer: "Utilisez Rebuild pour la structure et les CTA ; Conception des jetons et de la hiérarchie visuelle. De nombreux flux de travail exécutent les deux et fusionnent les sections dans un seul fichier de référence avant d'inviter l'agent.",
      },
      {
        question: "Est-ce la même chose que copier la marque d’un autre site ?",
        answer: "Non. Utilisez le flux de travail pour reconstruire la mise en page et la structure de votre propre projet ou pour l'apprentissage. Remplacez les logos, les marques déposées et les éléments distinctifs de la marque, sauf si vous en avez l'autorisation.",
      },
      {
        question: "Cela fonctionnera-t-il sur un SPA utilisant beaucoup de JavaScript ?",
        answer: "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, les SPA peuvent donc l'extraire finement. Préférez une URL de marketing ou de documentation statique, ou ajoutez manuellement les régions manquantes avant d'informer l'agent.",
      },
    ],
  },
  "copy-ui-section-from-website-ai": {
    title: "Copiez n'importe quelle section d'interface utilisateur à partir d'un site Web avec IA (invite + capture d'écran)",
    description: "Copiez n'importe quelle interface utilisateur/copiez une section d'interface utilisateur à partir d'un site Web doté de l'IA : collez une URL publique pour une barre de navigation, un héros, une tarification ou une invite de pied de page, ainsi qu'une capture d'écran facultative d'une page entière – pour Cursor, v0, Lovable ou Bolt.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Réponse courte : copiez une section de l'interface utilisateur, pas la page entière",
        paragraphs: ["Pour **copy UI from a website with AI** sans reconstruire la page entière, étendez le travail à **one section** : barre de navigation, héros, tableau de prix, pied de page, grille de fonctionnalités ou accordéon FAQ. Collez une URL publique dans [(ou](https://www.linktoprompt.com/)[), générez un](/#tool)**text prompt** prêt pour l'IA plus un **optional full-page screenshot**, puis indiquez à Cursor, v0, Lovable ou Bolt quelle bande implémenter et quoi ignorer. Si la capture échoue, le **text prompt still works**."],
      },
      {
        heading: "Pourquoi les invites au niveau des sections battent les dumps « copier n'importe quelle interface utilisateur »",
        paragraphs: ["Une vague demande « copier n’importe quelle interface utilisateur » produit souvent une page complète de cartes inventées. Une invite de section nomme le **region**, répertorie **labels and structure** de l'exportation LinkToPrompt et indique **non-goals** (pas de pied de page, pas d'authentification, pas de deuxième bande CTA)."],
      },
      {
        heading: "Étape 1 : Générez le résumé de la page, puis découpez une bande",
        paragraphs: ["Ouvrez [. Collez un](/#tool)**public http(s) URL**. Utilisez **Rebuild** lorsque vous avez besoin d'un ordre de région, de CTA et d'étiquettes de type champ ; utilisez **Design** lorsque vous avez principalement besoin de rôles de couleur/type pour le même groupe. Choisissez l'outil cible dans lequel vous allez coller ensuite."],
      },
      {
        heading: "Barre de navigation/en-tête : que mettre dans l'invite",
        paragraphs: ["Listez **logo treatment** (mot-symbole texte vs espace réservé à l'image), **primary nav labels in order**, **utility links** (Connexion, Docs) et **primary CTA** texte. Dites si le bar est collant et si le mobile utilise un tiroir à hamburgers."],
      },
      {
        heading: "Héros : titre, sous-titre, CTA, ancre visuelle",
        paragraphs: ["Reformulez **H1, subhead, primary CTA, secondary CTA** à partir de l’exportation nettoyée. Décrivez le type d'ancre visuelle (photo du produit, illustration, panneau abstrait) et non « belle image à droite »."],
      },
      {
        heading: "Tableau de prix et pied de page : les listes structurées battent les vibrations",
        paragraphs: ["**Pricing:** Énumérez les noms des plans, les chaînes de prix comme indiqué (ou marquez comme espaces réservés à réécrire), les lignes de fonctionnalités et quel plan est mis en surbrillance. Interdisez les remises inventées, les badges « les plus populaires » ou les faux décomptes d’avis à moins qu’ils n’apparaissent dans votre invite modifiée."],
      },
      {
        heading: "Coller les modèles pour Cursor, v0, Lovable et Bolt",
        paragraphs: ["**⟦B0⟧:** Enregistrez la section découpée sous `docs/reference-header.md` (ou hero/pricing/footer), @-mentionnez-la et demandez une limite de fichier. Répétez avec les listes de contrôle d'étiquettes, pas « rendez-le plus joli ». Habitudes spécifiques aux Cursor : [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Flux de travail associés",
        paragraphs: ["Besoin de tout l’écran au lieu d’une seule bande ? Voir [ou le remplissage](/blog/clone-web-app-ui-with-ai)[. Vous préférez une spécification de produit avant l'interface utilisateur ? Voir](/blog/web-app-clone-prompt-template)[.](/blog/website-to-prd-prompt)"],
      },
    ],
    faq: [
      {
        question: "Comment copier l'interface utilisateur d'un site Web avec IA sans cloner la page entière ?",
        answer: "Générez une exportation LinkToPrompt à partir de l'URL publique, supprimez chaque section que vous n'êtes pas en train de reconstruire et collez le bref coupé dans Cursor, v0, Lovable ou Bolt avec une instruction explicite « implémenter uniquement cette bande ». Joignez la capture d'écran facultative d'une page complète pour une mise à la terre visuelle lorsqu'elle est disponible.",
      },
      {
        question: "Puis-je copier une barre de navigation, un héros, un tableau de prix ou un pied de page séparément ?",
        answer: "Oui. Traitez chacun comme sa propre passe rapide avec ses propres critères d'acceptation. Mélanger plusieurs bandes dans un premier message recrée généralement un brouillon d’une page entière et ralentit la révision.",
      },
      {
        question: "LinkToPrompt donne-t-il à la fois une invite et une capture d'écran pour une section ?",
        answer: "LinkToPrompt renvoie toujours une invite de texte prête pour l'IA à partir du code HTML public pour la page que vous collez. Une capture d'écran pleine page est facultative et affichée à côté de l'invite lorsque la capture réussit : vous découpez ensuite une section de cette paire. Si la capture d'écran échoue, l'invite de texte fonctionne toujours.",
      },
      {
        question: "Est-ce la même chose que « copier n’importe quelle interface utilisateur » pour une application Web entière ?",
        answer: "Non. Les clones d'application complète ou plein écran sont traités dans le guide de clonage d'application Web. Cet article concerne un composant ou une bande de page à la fois, vous obtenez donc une section réutilisable au lieu d'une mise en page entière.",
      },
      {
        question: "Que se passe-t-il si la section est absente de l'extrait HTML ?",
        answer: "Les sections contenant beaucoup de JavaScript peuvent ne pas apparaître dans le code HTML initial. Préférez une URL publique plus statique ou répertoriez manuellement les étiquettes visibles de la capture d'écran avant d'inviter l'outil de codage.",
      },
      {
        question: "LinkToPrompt est-il gratuit pour ce flux de travail ?",
        answer: "Oui. Vous pouvez coller une URL publique sur l'outil de page d'accueil sans compte. Des limites de débit s'appliquent par IP ; le produit ne stocke pas vos URL, invites ou captures d'écran côté serveur.",
      },
    ],
  },
  "copy-website-design-system-ai": {
    title: "Copiez les couleurs et les polices du site Web avec l'IA (+ capture d'écran)",
    description: "Extrayez les couleurs, les polices et l'espacement de n'importe quelle URL publique dans une invite de conception AI, ainsi qu'une capture d'écran pleine page facultative pour Tailwind ou des agents de codage.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Réponse courte : copiez les couleurs, les polices et l'espacement du site Web à partir d'une URL",
        paragraphs: ["Pour **copy a website’s design system with AI**, collez une URL publique dans [(ou](https://www.linktoprompt.com/)[) en mode](/#tool)**Design**. Vous obtenez une invite prête pour l'IA qui capture **roles** (couleur de l'action principale, texte en sourdine, élévation de la surface, échelle de caractères et rythme d'espacement) ainsi qu'un **optional full-page screenshot** pour la mise à la terre visuelle. Les captures d'écran à elles seules cachent ces rôles derrière l'éclairage et la compression ; l'invite de texte gèle les jetons candidats que vous pouvez modifier avant que Tailwind ou qu'un agent de codage ne les implémente."],
      },
      {
        heading: "Des indices extraits à une table de jetons",
        paragraphs: ["Ouvrez le démarque du mode Conception et triez les valeurs dans **semantic names** : `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Renommez les codes hexadécimaux que vous ne reconnaissez pas en rôles par la façon dont ils sont utilisés dans le HTML (boutons vs paragraphes)."],
      },
      {
        heading: "Invite Tailwind et variables CSS",
        paragraphs: ["Demandez à l'agent de générer des extensions de thème `tailwind.config` et un `globals.css` avec des variables `:root` **sourced from the token table**. Exiger que les utilitaires fassent référence à des variables, et non à des littéraux hexadécimaux dispersés."],
      },
      {
        heading: "Typographie et iconographie",
        paragraphs: ["Si la page charge des polices via les balises de lien Google Fonts, l'extracteur peut répertorier les noms de famille. **Confirm licensing** avant expédition des mêmes familles en production ; remplacez les alternatives ouvertes dans l'invite si nécessaire."],
      },
      {
        heading: "États : survol, focus, désactivé, erreur",
        paragraphs: ["La perception de la marque vit dans le **interaction states**. Le code HTML initial ne peut afficher que les boutons et entrées par défaut. Étendez l'invite avec les états requis : assombrissement du survol, couleur et décalage de la bague de mise au point, opacité désactivée, bordure d'erreur et style de texte du message."],
      },
      {
        heading: "Composants sans copier l'habillage commercial",
        paragraphs: ["Une invite du système de conception doit séparer **patterns** de **branded skin**. Demandez des noms de composants neutres (`MarketingHero`, `PricingTable`) et les couleurs de votre propre marque dans le tableau des jetons, sauf si vous avez le droit de cloner la marque de référence."],
      },
      {
        heading: "Surfaces sombres et dégradés marketing",
        paragraphs: ["Les pages de destination SaaS utilisent souvent **mesh gradients and glass panels** qui n'apparaissent pas sous forme de simples valeurs hexadécimales. Décrivez-les dans l'invite sous forme de dégradés linéaires superposés avec des angles, ou joignez une capture d'écran pour une implémentation humaine tandis que les jetons couvrent des rôles solides."],
      },
      {
        heading: "Entretien et dérive",
        paragraphs: ["Les sites Web changent souvent de CSS. Enregistrez l'URL et la date dans l'en-tête de votre fichier de jeton. Régénérez la sortie du mode Conception lorsque la référence est actualisée et que l'hexadécimal et la police changent."],
      },
    ],
    faq: [
      {
        question: "Le mode Conception voit-il le CSS calculé à partir des thèmes JavaScript ?",
        answer: "Non. Il fonctionne à partir du code HTML initial et des styles disponibles sans exécution complète du navigateur. Les thèmes complexes peuvent nécessiter l’ajout manuel de notes DevTools à l’invite.",
      },
      {
        question: "LinkToPrompt donne-t-il à la fois une invite de conception et une capture d'écran ?",
        answer: "Oui. Le mode Conception produit une invite de texte prête pour l'IA à partir du code HTML public, et une capture d'écran facultative d'une page complète apparaît à côté lorsque la capture réussit. Si la capture d'écran échoue, l'invite de texte fonctionne toujours.",
      },
      {
        question: "Puis-je coller des jetons dans les plugins Figma via l'IA ?",
        answer: "Oui, sous forme de texte. Demandez aux modèles de discussion de formater les jetons sous forme de tableaux compatibles JSON ou Figma Variables à partir de votre sortie de conception nettoyée.",
      },
      {
        question: "Les couleurs extraites correspondront-elles exactement à la production ?",
        answer: "Peu probable. L'anticrénelage, les superpositions d'images et les feuilles de style manquantes provoquent une dérive. Utilisez l'extraction comme point de départ et vérifiez les couleurs d'arrière-plan cibles.",
      },
      {
        question: "Dois-je combiner les modes Conception et Reconstruction ?",
        answer: "Pour la reproduction en pleine page, oui. Aspect des poignées design ; Reconstruire la structure de la section des poignées.",
      },
      {
        question: "Est-ce que LinkToPrompt enregistre mes invites de conception ?",
        answer: "Il est conçu pour ne pas stocker d'URL ou de résultats générés côté serveur. Enregistrez les jetons dans votre dépôt ou votre outil de conception.",
      },
    ],
  },
  "full-page-website-screenshot-free": {
    title: "Capture d'écran d'une page Web complète et capture de vignettes (gratuites)",
    description: "Capture d'écran gratuite d'une page entière d'un site Web ou capture d'une miniature d'un site Web à partir de n'importe quelle URL publique : outils de navigateur ou LinkToPrompt pour l'image plus une invite de texte prête pour l'IA (pas d'extension ni de compte).",
    readingTime: "10 min",
    sections: [
      {
        heading: "Réponse courte : capture d'écran d'une page complète du site Web/capture de miniatures du site Web gratuite",
        paragraphs: ["Besoin d'un **full-page website screenshot**, d'un moyen gratuit vers **screenshot my website** ou d'un **website thumbnail capture** ? Utilisez les outils intégrés de votre navigateur (Chrome DevTools « Capturer une capture d'écran en taille réelle » ou Firefox « Prendre une capture d'écran → Enregistrer la page complète »), ou collez une URL publique dans [/](https://www.linktoprompt.com/)[pour une image pleine page facultative](/#tool)**plus** une invite de texte prête pour l'IA — pas d'extension de navigateur ni d'inscription. La capture de LinkToPrompt est une référence pleine page (utile comme grande vignette pour reconstruire les discussions), et non un petit recadrage d'image OG."],
      },
      {
        heading: "Capturez gratuitement une capture d'écran pleine page ou une miniature de n'importe quel site Web",
        paragraphs: ["Pour **capture a full-page screenshot** (ou un grand **website thumbnail**) de **any public website** gratuitement, vous avez deux chemins honnêtes. Ouvrez la page vous-même et utilisez la capture pleine page Chrome/Firefox, ou collez l'URL dans LinkToPrompt avec la capture d'écran facultative activée et téléchargez l'image à côté de l'invite IA générée."],
      },
      {
        heading: "Options natives du navigateur (aucun LinkToPrompt requis)",
        paragraphs: ["Si vous n'avez besoin que d'une image d'une page que vous pouvez déjà ouvrir, utilisez le navigateur. Ces chemins fonctionnent hors ligne pour l'étape de capture et n'envoient pas la page via LinkToPrompt."],
      },
      {
        heading: "Capture d'écran du site Web à partir de l'URL avec LinkToPrompt",
        paragraphs: ["Lorsque vous souhaitez un **website screenshot from a URL** sans installer d'extension, collez un lien http(s) public dans [, laissez](/#tool)**Include optional screenshot** activé et générez. LinkToPrompt demande une capture d'une page entière via le proxy de capture d'écran de son serveur et affiche l'image à côté de l'invite générée afin que vous puissiez la télécharger."],
      },
      {
        heading: "Étape par étape : URL gratuite → capture d'écran pleine page + invite",
        paragraphs: ["1. Ouvrez [dans votre navigateur – sans compte.](https://www.linktoprompt.com/#tool)"],
      },
      {
        heading: "Pourquoi associer la capture d'écran à une invite de texte aide les outils d'IA",
        paragraphs: ["Une image pleine page à elle seule oblige les modèles à deviner les étiquettes des boutons, la hiérarchie des titres et les champs de formulaire à partir des pixels. Une invite de texte à elle seule est forte en termes d'ordre de copie et de section, mais plus faible en termes de densité, d'espaces et de poids visuel. Ensemble, l'invite est la source de vérité pour **words and structure**, et la capture d'écran est la source de vérité pour **look**."],
      },
      {
        heading: "Quand utiliser le navigateur vs LinkToPrompt",
        paragraphs: ["Utilisez **browser DevTools / Firefox full-page save** lorsque l'onglet est déjà ouvert, en particulier pour les vues authentifiées que vous seul pouvez voir, ou lorsque vous avez besoin d'un PNG et de rien d'autre."],
      },
    ],
    faq: [
      {
        question: "Comment puis-je prendre gratuitement une capture d’écran d’une page entière d’un site Web ?",
        answer: "Utilisez Chrome DevTools « Capturer une capture d'écran en taille réelle », Firefox « Prendre une capture d'écran → Enregistrer la page complète » ou collez une URL publique dans LinkToPrompt pour télécharger une capture d'écran facultative d'une page entière : aucune extension ou compte requis pour le chemin LinkToPrompt.",
      },
      {
        question: "Comment puis-je capturer mon site Web gratuitement ?",
        answer: "Ouvrez la page et utilisez la capture pleine page du navigateur, ou collez l'URL publique dans LinkToPrompt pour une image pleine page facultative ainsi qu'une invite de texte prête pour l'IA. Les pages de connexion uniquement nécessitent une capture dans votre propre navigateur connecté.",
      },
      {
        question: "Puis-je capturer gratuitement une miniature de n’importe quel site public ?",
        answer: "Oui pour les URL publiques : utilisez les outils pleine page du navigateur sur un onglet que vous pouvez ouvrir, ou collez l'URL dans LinkToPrompt pour une capture facultative de pleine page qui fonctionne comme une grande vignette de discussion (pas un petit recadrage OG), plus une invite de texte prête pour l'IA.",
      },
      {
        question: "Puis-je capturer une miniature de site Web avec LinkToPrompt ?",
        answer: "LinkToPrompt renvoie une capture d'écran facultative d'une page entière de l'URL publique que vous collez. Cette image fonctionne comme une grande vignette visuelle dans les discussions de reconstruction ; ce n’est pas une petite culture à visée sociale. Associez-le à l’invite texte prête pour l’IA de la même exécution.",
      },
      {
        question: "LinkToPrompt peut-il capturer les pages derrière une connexion ?",
        answer: "Non, cela ne fonctionne qu'avec des URL accessibles au public. Pour les pages connectées, capturez la capture d'écran dans votre propre navigateur lorsque vous êtes connecté.",
      },
      {
        question: "La capture d'écran est-elle requise pour l'invite AI ?",
        answer: "Non. LinkToPrompt génère toujours l'invite de texte à partir du HTML public via OpenAI. La capture d'écran est facultative ; s'il échoue ou si vous le désactivez, l'invite fonctionne toujours.",
      },
      {
        question: "LinkToPrompt envoie-t-il la capture d'écran à OpenAI ?",
        answer: "Non. OpenAI traite le contenu de la page extrait pour écrire l'invite de texte. La capture d'écran est capturée via un serveur proxy distinct et n'est pas envoyée à OpenAI par LinkToPrompt.",
      },
      {
        question: "Ai-je besoin d’une extension de navigateur pour une capture d’écran d’un site Web à partir d’une URL ?",
        answer: "Pas avec LinkToPrompt : collez l'URL publique sur l'outil de page d'accueil. La capture pleine page native du navigateur ne nécessite également aucune extension : uniquement DevTools ou l'outil de capture d'écran intégré de Firefox.",
      },
    ],
  },
  "lovable-to-nextjs-prompt": {
    title: "Lovable.dev à Next.js : flux de travail d'invite IA",
    description: "Convertissez une application Lovable, Bolt ou v0 en Next.js : collez l'URL en direct pour une invite IA ainsi qu'une capture d'écran pleine page facultative, puis échafaudez le routeur d'application dans Cursor.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Réponse courte : Lovable (ou Bolt/v0) à Next.js via une invite d'URL",
        paragraphs: ["Pour **convert a ⟦B4⟧ app to ⟦B6⟧** — ou le même flux pour Bolt et v0 — collez le **deployed public URL** dans [(ou](https://www.linktoprompt.com/)[). Vous obtenez un](/#tool)**text prompt** prêt pour l'IA qui décrit la page visible, plus un **optional full-page screenshot**. Collez ensuite cette invite dans Cursor, Claude Code ou un autre agent de codage et demandez-lui d'échafauder un projet **⟦B7⟧ App Router** avec Tailwind."],
      },
      {
        heading: "Quand ce flux de travail aide",
        paragraphs: ["Les équipes réalisent souvent des prototypes dans Lovable, Bolt ou v0, puis souhaitent un **repo they own** : routes de routeur d'application, composants partagés, CI et déploiement du contrôle sur Vercel ou ailleurs. Les boutons d'exportation et les options de « code de téléchargement » varient selon le constructeur et le plan ; un **page-shaped prompt** gelé est toujours utile même si vous avez déjà des fichiers générés."],
      },
      {
        heading: "Étape par étape : de l'URL déployée à l'échafaudage Next.js",
        paragraphs: ["**1. Publish or open the preview.** Utilisez une URL http(s) publique(s) où la copie importante apparaît sans connexion. Les espaces de travail privés et localhost sont hors de portée de LinkToPrompt."],
      },
      {
        heading: "Exemple de structure d'invite (après LinkToPrompt)",
        paragraphs: ["Après avoir généré et découpé l'exportation, essayez d'obtenir un brief que votre agent peut @-mentionner sous forme de fichier unique. Une forme pratique :"],
      },
      {
        heading: "Garder les composants et Tailwind sains d'esprit",
        paragraphs: ["Demandez à l'agent de **map regions to components** avant de lancer un seul énorme `page.tsx`. L'en-tête, le héros, la grille de fonctionnalités, les prix, la FAQ et le pied de page méritent chacun un fichier. Les boutons et cartes partagés appartiennent à `components/ui` ou similaire."],
      },
      {
        heading: "Des limites honnêtes",
        paragraphs: ["LinkToPrompt décrit le **visible public page**. Il exporte **not** la source du projet Lovable/Bolt/v0, les actions du serveur, les schémas de base de données ou la configuration du constructeur propriétaire. Il **not** exécute entièrement des shells lourds en JavaScript ; Les SPA peuvent extraire finement : préférez une URL de marketing ou de documentation, ou ajoutez manuellement les régions manquantes."],
      },
      {
        heading: "Flux de travail associés",
        paragraphs: ["Démarrez la conversion à partir de [. Pour les étapes de collage du constructeur, voir](/#tool)[. Pour le clonage d'interface utilisateur multi-outils, voir](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[.](/blog/clone-web-app-ui-with-ai)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt peut-il exporter mon code source Lovable ou Bolt ?",
        answer: "Non. Il récupère le HTML public et génère une invite de texte prête pour l'IA (plus une capture d'écran facultative d'une page entière). Votre agent de codage utilise ce brief pour échafauder Next.js : il ne reçoit pas les fichiers de projet privés du constructeur.",
      },
      {
        question: "La capture d'écran doit-elle réussir à être convertie en Next.js ?",
        answer: "Non. L’invite de texte est générée seule. Joignez la capture d'écran pleine page lorsqu'elle est disponible pour l'espacement et le poids visuel ; si la capture échoue, continuez la démarque et notez vous-même les lacunes visuelles.",
      },
      {
        question: "Quel mode LinkToPrompt dois-je utiliser ?",
        answer: "Utilisez Rebuild pour la structure des sections, les CTA et les régions de composants destinés à Next.js. Utilisez Design lorsque vous avez principalement besoin de couleurs, de caractères et d’espacement. De nombreuses conversions exécutent d'abord Rebuild, puis collent un court extrait de conception pour les jetons.",
      },
      {
        question: "Cela va-t-il recréer l'authentification, les bases de données ou les routes API à partir de Lovable ?",
        answer: "Non. L'invite décrit ce qui est visible sur la page publique. Répertoriez les non-objectifs (pas d'authentification, données fictives uniquement) afin que l'agent n'invente pas un demi-backend. Câblez des données réelles lors d’une passe ultérieure.",
      },
      {
        question: "Cela fonctionne-t-il également pour les aperçus Bolt.new et v0 ?",
        answer: "Oui. Toute URL d'aperçu public peut être collée de la même manière. Définissez votre pile cible sur Next.js App Router dans l'invite modifiée, quel que soit le constructeur qui a hébergé l'aperçu.",
      },
    ],
  },
  "prompt-engineering-ai-coding-tools": {
    title: "Ingénierie rapide pour les outils de codage d'IA",
    description: "Une liste de contrôle pratique pour les spécifications que Cursor, v0, Lovable et Bolt peuvent exécuter, en particulier lorsque votre point de départ est une exportation LinkToPrompt.",
    readingTime: "13 min",
    sections: [
      {
        heading: "Les spécifications surpassent les vibrations pour les agents de codage",
        paragraphs: ["Les agents de codage optimisent pour **plausible code**, et non pour l'intention de votre produit. Une vague invite donne une démo fonctionnelle qui prend à contre-pied l'authentification, la modélisation des données et la dénomination. L'ingénierie rapide pour les outils de codage est principalement **specification discipline** : portée, contraintes, tests d'acceptation et non-objectifs explicites."],
      },
      {
        heading: "Environnement et commandes",
        paragraphs: ["Spécifiez **package manager** et la commande dev : `pnpm dev` sur le port 3000, pas un `npm start` ambigu. Les agents se trompent et vous perdez du temps à rapprocher les fichiers de verrouillage."],
      },
      {
        heading: "La règle de la portée d'un écran",
        paragraphs: ["Limitez la première invite à **one screen or one API route** plus les types partagés. « Construire l'intégralité du SaaS » invite à des bases de données fantastiques et à des pages de paramètres à moitié implémentées."],
      },
      {
        heading: "Contenu de référence sans ambiguïté",
        paragraphs: ["Collez la sortie LinkToPrompt sous un en-tête clair. Dites à l'agent quelles parties sont **normative** (chaînes CTA exactes, ordre de navigation) et **informational** (pied de page juridique que vous remplacerez)."],
      },
      {
        heading: "Critères d'acceptation que les développeurs peuvent vérifier",
        paragraphs: ["Écrivez les critères sous la forme **binary checks** : « Cliquer sur « Démarrer l'essai » fait défiler jusqu'à `#pricing` », « `/api/health` renvoie 200 JSON », « La barre latérale affiche cinq étiquettes correspondant à la référence. » Évitez de « se sentir poli »."],
      },
      {
        heading: "Protocole d'itération",
        paragraphs: ["Les suivis doivent faire référence à **files and criteria IDs**, et non réécrire l'intégralité de la spécification. \"Dans `hero.tsx`, définissez H1 sur la chaîne S à partir de la référence\" bat \"réparez le héros\"."],
      },
      {
        heading: "Attentes en matière de gestion des erreurs et de journalisation",
        paragraphs: ["Indiquez à l'agent comment les échecs doivent apparaître : toast, bannière en ligne ou console silencieuse en développement uniquement. Un comportement non défini devient des dialogues `alert()` ou des captures avalées."],
      },
      {
        heading: "Les valeurs par défaut de sécurité sont épelées",
        paragraphs: ["Si l'authentification est hors de portée, dites **no session cookies, no JWT middleware**. Les agents ajoutent quand même des modèles NextAuth, sauf s'ils sont bloqués."],
      },
      {
        heading: "Documenter les prochains besoins humains",
        paragraphs: ["Demandez une courte section `README` : comment exécuter, où se trouvent les données fictives, quels critères d'acceptation ont été satisfaits et lesquels ont été différés."],
      },
      {
        heading: "Rappels spécifiques à l'outil",
        paragraphs: ["**⟦B5⟧** : nommez les fichiers, demandez des plans, utilisez @-files pour la démarque de référence enregistrée. Préférez les différences incrémentielles."],
      },
      {
        heading: "Quand régénérer l'export LinkToPrompt",
        paragraphs: ["Régénérez lorsque le site public modifie de manière significative la copie, la navigation ou les prix. La modification des démarques obsolètes dans le dépôt pendant que la page en direct avance est la façon dont les équipes envoient des CTA qui ne correspondent pas."],
      },
    ],
    faq: [
      {
        question: "Quelle doit être la longueur d’une invite de codage ?",
        answer: "Assez long pour lever l’ambiguïté, assez court pour maintenir. Les pages de référence appartiennent à un fichier joint ou à une section réduite et ne sont pas répétées à chaque message.",
      },
      {
        question: "Dois-je demander au modèle de planifier en premier ?",
        answer: "Oui pour le travail multi-fichiers. Examinez le plan par rapport aux critères d’acceptation avant d’approuver la mise en œuvre.",
      },
      {
        question: "Que se passe-t-il si l'agent ignore les non-objectifs ?",
        answer: "Reformulez les non-objectifs dans le suivi avec « ne pas ajouter de X ». Supprimez les fichiers indésirables plutôt que d’en débattre dans le chat.",
      },
      {
        question: "Ai-je besoin de tests à chaque invite ?",
        answer: "Incluez des tests lorsque le comportement est facile à régresser : routage, contrats API, validation de formulaire. Évitez les clones marketing purement statiques.",
      },
      {
        question: "Puis-je réutiliser une exportation LinkToPrompt dans plusieurs projets ?",
        answer: "Oui, mais revérifiez périodiquement la page en direct et actualisez les jetons lorsque le site de référence change.",
      },
    ],
  },
  "rebuild-landing-page-prompt": {
    title: "Invite de page de destination pour les outils de codage d'IA",
    description: "Invite de page de destination pour les outils d'IA : carte de section, CTA et contrôles d'acceptation. Commencez à partir d’une URL publique pour la structure, plus une capture d’écran facultative d’une page complète.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Réponse courte : invite de page de destination/invite pour les reconstructions de page de destination",
        paragraphs: ["Une reconstruction **landing page prompt** (ou **prompt for landing page**) indique à un outil de codage d'IA la carte de conversion (CTA principal, ordre des sections, blocs de preuve et contrôles d'acceptation) de sorte qu'il n'invente pas une disposition générique de héros plus trois colonnes. Partez d'une véritable URL de référence lorsque vous avez besoin d'une extraction : [en mode](https://www.linktoprompt.com/)**Rebuild** (ou [) extrait l'ordre des sections, les titres, les puces et les étiquettes de boutons du HTML public dans une invite de texte prête pour l'IA, plus un](/#tool)**optional full-page screenshot** ; associez-le à vos propres notes « sacrées ou décoratives ». Si la capture échoue, le **text prompt still works**."],
      },
      {
        heading: "Inventaire des sections avant de vous inviter",
        paragraphs: ["Parcourez la référence de haut en bas et étiquetez les bandes : héros, preuve sociale, grille de fonctionnalités, tableau de comparaison, teaser de prix, FAQ, CTA de pied de page. Notez **primary and secondary CTAs** avec le texte exact du bouton de la démarque extraite."],
      },
      {
        heading: "Squelette d'invite que les outils de codage comprennent",
        paragraphs: ["Ouvrir avec **stack and scope** : \"Next.js, Tailwind, une page, pas de CMS, pas d'authentification.\" Suivez avec **non-goals** : blog, recherche de documents, internationalisation."],
      },
      {
        heading: "Blocs de héros, de preuve et d'objection",
        paragraphs: ["Les sections de héros portent **headline, subhead, primary CTA, and visual anchor**. Dans l'invite, reformulez chaque chaîne et décrivez le type d'ancre visuelle : capture d'écran du produit, illustration ou dégradé abstrait, pas seulement « image à droite »."],
      },
      {
        heading: "Fidélité de copie par rapport à la marque originale",
        paragraphs: ["Vous voudrez peut-être **structure without plagiarizing copy**. Énoncez cette règle : \"Faites correspondre l'ordre des sections et les types de composants ; réécrivez le corps du texte avec notre voix ; conservez le nom de produit Acme.\" Sinon, les modèles collent les phrases des concurrents."],
      },
      {
        heading: "Modes de défaillance courants et correctifs",
        paragraphs: ["**Inflated scope** : le modèle ajoute des flux d'inscription et des tableaux de bord. Reformulez la portée d’une seule page dans chaque suivi jusqu’à ce que ce soit terminé."],
      },
      {
        heading: "Espaces réservés pour les performances et les analyses",
        paragraphs: ["Les reconstructions d'atterrissage nécessitent souvent **analytics hooks** et des paramètres de performances légers par défaut. Spécifiez s'il faut ajouter des attributs de données pour le suivi des événements sans contacter un fournisseur ou ignorer entièrement les analyses dans la version v1."],
      },
      {
        heading: "Transfert, révision et itération",
        paragraphs: ["Examinez dans le navigateur par rapport au **conversion map**, pas de différence de pixels par rapport à un concurrent. Vérifiez l'ordre de mise au point, la hiérarchie des titres et si le CTA principal est accessible sans faire défiler les fenêtres d'affichage courantes des ordinateurs portables."],
      },
    ],
    faq: [
      {
        question: "Qu'est-ce qu'une invite de page de destination (ou une invite pour la reconstruction de page de destination) ?",
        answer: "Il s'agit d'un mémoire structuré pour les outils de codage d'IA qui mappe les sections de conversion, les CTA primaires et secondaires, les blocs de preuve et les contrôles d'acceptation, souvent lancés à partir d'une URL publique via le mode Reconstruction LinkToPrompt plus une capture d'écran facultative d'une page entière.",
      },
      {
        question: "Dois-je utiliser le mode Reconstruction ou Conception pour une page de destination ?",
        answer: "Reconstruire pour la structure des sections et les CTA ; Conception des couleurs, des polices et de l'espacement. La plupart des projets de reconstruction utilisent les deux sorties fusionnées en une seule invite.",
      },
      {
        question: "LinkToPrompt donne-t-il une invite de page de destination et une capture d'écran ?",
        answer: "Oui. Le mode Reconstruction renvoie une invite de texte prête pour l'IA à partir du code HTML public, et une capture d'écran facultative d'une page complète apparaît à côté lorsque la capture réussit. Si la capture d'écran échoue, l'invite de texte fonctionne toujours.",
      },
      {
        question: "LinkToPrompt peut-il extraire des tableaux de prix ?",
        answer: "Il extrait le texte HTML visible. Une tarification interactive complexe peut être incomplète ; collez manuellement les lignes du tableau si le code HTML initial est clairsemé.",
      },
      {
        question: "Comment puis-je demander des métadonnées SEO ?",
        answer: "Demandez le titre, la description et les balises og dans les critères d'acceptation. Extrayez les valeurs initiales des balises méta extraites lorsqu’elles sont présentes.",
      },
      {
        question: "Et si la référence utilise des animations ?",
        answer: "Décrivez le mouvement avec des mots (fondu au défilement, durée) ou reportez l'animation à une deuxième itération après le passage de la mise en page statique.",
      },
      {
        question: "Ai-je besoin d’une bibliothèque de composants ?",
        answer: "Indiquez-en un dans la ligne de pile. Les invites non spécifiées sont souvent par défaut des kits React populaires qui peuvent ne pas correspondre à votre configuration de production.",
      },
    ],
  },
  "rebuild-online-store-bolt-lovable": {
    title: "Reconstruire une boutique en ligne avec Bolt ou Lovable (invite URL + capture d'écran)",
    description: "Transformez n'importe quelle boutique publique ou page de produit en une invite de création de boutique IA Bolt.new ou Lovable plus une capture d'écran facultative d'une page complète, puis reconstruisez avec des données de catalogue fictives.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Réponse courte : URL de la page de la boutique → invite Bolt/Lovable + capture d'écran",
        paragraphs: ["Pour reconstruire une page **online store** ou une page de boutique e-commerce avec **⟦B3⟧.new** ou **⟦B1⟧**, collez un produit public, une collection ou une URL de vitrine dans [(ou](https://www.linktoprompt.com/)[). Vous obtenez un](/#tool)**text prompt** prêt pour l'IA qui fige les étiquettes, l'ordre des sections et les indices de carte de produit, plus un **optional full-page screenshot**. Collez les deux dans Bolt ou Lovable en tant que brief de création de boutique – ne vous fiez pas à un simple chat « cloner ce magasin »."],
      },
      {
        heading: "Ce qu'une invite de reconstruction de magasin doit capturer",
        paragraphs: ["Les vitrines échouent dans les constructeurs d’IA lorsque le modèle invente une disposition générique « trois fiches produits + faux témoignages ». Un bon brief de magasin nomme le **regions** que vous avez réellement vu : barre d'annonce, en-tête/navigation, bannière de héros ou de catégorie, grille de produits (colonnes et champs de carte), filtres/tri de l'interface utilisateur si présent, bande de confiance, liens de pied de page et CTA principaux (« Ajouter au panier », « Collection de boutique »)."],
      },
      {
        heading: "Pas à pas : LinkToPrompt → Bolt ou Lovable",
        paragraphs: ["**1. Pick a public shop URL.** Préférez une vitrine marketing, une page de collection ou une page produit où les titres et les prix apparaissent dans le HTML initial. Les paniers de connexion uniquement et les caisses SPA lourdes sont souvent extraites de façon mince – voir [.](/how-it-works)"],
      },
      {
        heading: "Exemple de structure d'invite (Bolt.new / Lovable shop builder)",
        paragraphs: ["Façonnez l'exportation LinkToPrompt en un bref que les constructeurs peuvent exécuter. Utilisez ce squelette lorsque les gens recherchent un **bolt.new lovable ai shop builder prompt** :"],
      },
      {
        heading: "Bolt vs Lovable pour les démos en vitrine",
        paragraphs: ["**⟦B1⟧** répond souvent bien lorsque l'invite se lit comme une description de produit : nom d'écran, tâche utilisateur (\"parcourir la collection et ouvrir un produit\"), champs et actions principales. Ajoutez la pile et les non-objectifs, puis le corps LinkToPrompt. Après la première génération, comparez les chaînes de navigation et de prix à l'invite."],
      },
      {
        heading: "Limites honnêtes pour les pages de commerce électronique",
        paragraphs: ["De nombreux magasins modernes hydratent les grilles de produits en JavaScript. LinkToPrompt peut renvoyer une coque fine même lorsque la capture d'écran semble complète. Lorsque cela se produit, conservez la capture d'écran pour la mise en page et collez manuellement les titres/prix des produits que vous pouvez voir dans l'invite avant de l'envoyer à Bolt ou Lovable."],
      },
      {
        heading: "Flux de travail associés",
        paragraphs: ["Chemin de collage général du constructeur : [. Clonage de l'interface utilisateur entre les outils :](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[. Bases de l'URL :](/blog/clone-web-app-ui-with-ai)[.](/blog/turn-website-into-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt peut-il créer une invite de création de boutique Bolt.new ou Lovable à partir d'une URL de magasin ?",
        answer: "Oui. Collez l'URL d'une boutique publique, d'une collection ou d'un produit, choisissez Reconstruire, définissez la cible sur Bolt ou Lovable et copiez la démarque prête pour l'IA. Une capture d’écran facultative d’une page complète peut être placée à côté de l’invite de mise à la terre visuelle.",
      },
      {
        question: "Ai-je besoin de la capture d'écran pour reconstruire une vitrine dans Bolt ou Lovable ?",
        answer: "Non. L’invite de texte est générée indépendamment. Utilisez la capture d'écran lorsque la capture réussit et que le constructeur accepte les images ; en cas d'échec, continuez avec l'invite textuelle et notez vous-même les lacunes visuelles.",
      },
      {
        question: "Est-ce que cela va reconstruire l’intégralité de mon backend e-commerce ?",
        answer: "Non. Étendez le premier passage à un écran visible avec des données de catalogue fictives. Les systèmes de paiements réels, d'inventaire, de taxes et de commandes sont hors de portée d'un brief d'interface utilisateur URL-à-invite.",
      },
      {
        question: "Que se passe-t-il si la grille de produits est vide dans l'invite extraite ?",
        answer: "De nombreux magasins proposent des produits avec JavaScript côté client. Préférez une URL où les titres des produits apparaissent dans le HTML initial, ou collez manuellement les lignes de produits visibles dans l'invite avant de l'envoyer à Bolt ou Lovable.",
      },
      {
        question: "Est-il acceptable de cloner le design du magasin d’un concurrent ?",
        answer: "Utilisez les pages publiques comme référence d'apprentissage ou de prototypage, puis reconstruisez-les avec votre propre image de marque, votre copie et vos images. Les droits d'auteur, les marques déposées et l'habillage commercial s'appliquent toujours. LinkToPrompt n'accorde pas de droits sur les sites que vous récupérez.",
      },
      {
        question: "Par où commencer dans l'application ?",
        answer: "Ouvrez l'outil de page d'accueil sur linktopprompt.com, collez l'URL de la boutique publique, générez l'invite (et une capture d'écran facultative), modifiez la démarque, puis collez-la dans Bolt ou Lovable.",
      },
    ],
  },
  "redesign-website-with-ai-prompt": {
    title: "Repensez votre site Web avec l'IA : ancienne URL → Invite de reconstruction moderne",
    description: "Repensez votre site Web avec l'IA : collez l'URL publique de votre ancien site dans LinkToPrompt pour une invite de reconstruction/conception prête pour l'IA ainsi qu'une capture d'écran complète en option, puis modernisez-la dans v0, Lovable, Bolt ou Cursor.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Réponse courte : repensez votre site Web avec l'IA à partir de votre propre URL",
        paragraphs: ["Pour **redesign your website with AI**, collez votre **own public URL** dans [(ou](https://www.linktoprompt.com/)[). Vous obtenez un](/#tool)**text prompt** prêt pour l'IA qui capture les éléments de structure, de copie et de mise en page d'aujourd'hui, ainsi qu'un **optional full-page screenshot**. Collez ensuite les deux dans v0, Lovable, Bolt, Cursor ou un autre outil de codage et demandez un **modern rebuild** – même architecture d'information, interface utilisateur actualisée – et non un vague « donnez-lui un aspect moderne »."],
      },
      {
        heading: "Pourquoi une invite gelée est préférable à « repenser ce site » dans le chat",
        paragraphs: ["La plupart des modèles ne peuvent pas parcourir de manière fiable votre site en direct en cours de discussion. Une simple URL ou « mon site semble daté » produit des modèles génériques de héros plus trois colonnes et des statistiques inventées. Une exportation LinkToPrompt gèle **what exists today** (étiquettes de navigation, ordre des sections, verbes des boutons) afin que l'invite de refonte puisse indiquer ce qu'il faut conserver ou ce qu'il faut restyler."],
      },
      {
        heading: "Étape par étape : ancienne URL → invite de reconstruction moderne + capture d'écran",
        paragraphs: ["**1. Pick the page to modernize.** Commencez par la page d'accueil ou l'URL de destination le plus fréquentée où une copie importante apparaît dans le code HTML initial."],
      },
      {
        heading: "Mode Rebuild vs Design pour une refonte",
        paragraphs: ["Utilisez **Rebuild** pour verrouiller l'ordre des sections et les étiquettes avant tout changement visuel. Utilisez **Design** lorsque vous souhaitez un inventaire de jetons de l'*ancien* site afin de pouvoir indiquer au modèle les jetons à retirer (par exemple, « remplacez le numéro principal… par notre nouvelle marque bleue ; continuez à diriger la hiérarchie »). De nombreuses équipes fusionnent les deux exportations en un seul `redesign-spec.md`."],
      },
      {
        heading: "Notes spécifiques à l'outil : v0, Lovable, Bolt, Cursor",
        paragraphs: ["**⟦B14⟧:** Coupez les bandes que vous allez relooker en premier ; placez les nouveaux jetons de conception en haut ; joindre la capture d'écran ; exportez dans votre dépôt pour un polissage réactif."],
      },
      {
        heading: "Examinez la liste de contrôle avant d’expédier la refonte",
        paragraphs: ["Confirmez **information architecture** : mêmes tâches de navigation principales et ordre des sections, sauf si vous coupez intentionnellement une bande. Confirmez **copy fidelity** pour les prix, les aspects juridiques et les CTA que vous vouliez conserver. Confirmez **no invented social proof**."],
      },
    ],
    faq: [
      {
        question: "Comment repenser mon site Web avec l'IA en utilisant LinkToPrompt ?",
        answer: "Collez l'URL de votre page publique dans LinkToPrompt, générez une invite de reconstruction (et de conception facultative) ainsi qu'une capture d'écran facultative d'une page entière, modifiez un brief de conservation ou de remplacement, puis collez-la dans v0, Lovable, Bolt ou Cursor et effectuez une itération contre les contrôles d'acceptation.",
      },
      {
        question: "Est-ce la même chose que cloner le site de quelqu’un d’autre ?",
        answer: "Non. Ce flux de travail modernise votre propre page publique : conservez les informations sur vos produits et les tâches de section, actualisez l'interface utilisateur. Le clonage d'un site tiers à des fins d'apprentissage nécessite toujours de prêter attention aux marques déposées et au design distinctif.",
      },
      {
        question: "Ai-je besoin de la capture d'écran pour effectuer une refonte avec l'IA ?",
        answer: "Non. L’invite de texte est générée seule. La capture d'écran pleine page aide à l'espacement et au poids visuel. Si la capture échoue, continuez avec l'invite textuelle et notez vous-même les objectifs visuels.",
      },
      {
        question: "Dois-je utiliser le mode Reconstruction ou Conception pour une refonte ?",
        answer: "Reconstruisez d'abord pour geler la structure et les CTA. La conception aide à inventorier les anciens jetons que vous envisagez de remplacer. De nombreuses équipes fusionnent les deux dans un seul dossier de refonte.",
      },
      {
        question: "L'IA peut-elle repenser un SPA utilisant beaucoup de JavaScript à partir de mon URL ?",
        answer: "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, les SPA peuvent donc l'extraire finement. Préférez une URL publique plus statique ou ajoutez manuellement les régions manquantes avant de demander.",
      },
      {
        question: "Est-ce que LinkToPrompt stocke l'URL de mon ancien site ou l'invite de refonte ?",
        answer: "Non. Il n'y a pas de compte ni de magasin d'URL, d'invites ou de captures d'écran côté serveur. Enregistrez le brief dans votre dépôt si vous avez besoin de l'historique des versions.",
      },
    ],
  },
  "reverse-engineer-website-with-ai": {
    title: "Rétro-ingénierie d'un site Web avec l'IA (invite + capture d'écran)",
    description: "Faites de l'ingénierie inverse sur n'importe quel site public avec l'IA : déconstruisez la mise en page, les composants et les CTA dans un mémoire, puis obtenez une invite de reconstruction + une capture d'écran facultative d'une page complète pour Cursor, v0 ou Claude.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Réponse courte : procéder à une ingénierie inverse de la structure, puis demander une reconstruction",
        paragraphs: ["Pour **reverse engineer a website with AI**, traitez la page en direct comme une référence à **analyze**, et non comme un fichier à voler. Divisez la page publique en sections de mise en page, hiérarchie des composants, navigation, indices de typographie/espacement et CTA ; notez cette répartition ; puis convertissez-le en une invite de reconstruction ou de conception pour ChatGPT, Claude, Cursor, v0, Lovable, Bolt ou un agent de codage générique."],
      },
      {
        heading: "Ce que devrait signifier la « conception de sites Web par ingénierie inverse »",
        paragraphs: ["L'ingénierie inverse utile est **structural literacy** : quelles bandes s'empilent sur la page, quelles pièces de l'interface utilisateur se répètent, comment la navigation et les CTA attirent l'attention et quels rôles de type/espacement rendent la hiérarchie lisible. Il ne s’agit pas d’extraire des actifs, de cloner des logos ou d’expédier une marque similaire."],
      },
      {
        heading: "Pas à pas avec les modes LinkToPrompt",
        paragraphs: ["Ouvrez [, collez l'URL http(s) publique et choisissez un mode qui correspond au travail :](/#tool)"],
      },
      {
        heading: "Copier-coller : modèle d'invite d'analyse d'ingénierie inverse",
        paragraphs: ["Utilisez ce modèle dans le chat ou enregistrez-le sous `reverse-engineer.md`. Remplissez les espaces vides de l'exportation LinkToPrompt (et de la capture d'écran facultative). Gardez les titres stables : les modèles les suivent de manière plus fiable que la prose de forme libre."],
      },
      {
        heading: "De la panne écrite à l'invite de reconstruction",
        paragraphs: ["Une fois le modèle rempli, fusionnez le **written teardown** avec le **⟦B0⟧ export** : conservez l'ordre des sections de l'export lorsqu'il correspond à la page en direct, et conservez les noms de vos composants lorsqu'ils sont plus clairs pour votre pile."],
      },
      {
        heading: "Respecter les droits d'auteur et les marques",
        paragraphs: ["L'ingénierie inverse pour **learning and prototyping** est différente de la copie d'une marque. Les droits d'auteur, les marques déposées et l'habillage commercial s'appliquent toujours aux designs, logos et textes marketing distinctifs. N’expédiez pas les marques d’une autre entreprise ou une interface utilisateur similaire au point de prêter à confusion comme si c’était la vôtre."],
      },
      {
        heading: "Essayez le démontage sur une vraie URL",
        paragraphs: ["Ouvrez [, collez une URL de référence publique, exécutez](/#tool)**Page as context** ou **Rebuild this web app**, téléchargez la capture d'écran facultative lorsqu'elle apparaît et remplissez le modèle d'analyse avant de demander du code à un modèle. Bases de l'extraction : [. Jetons de conception :](/blog/turn-website-into-ai-prompt)[. Image + texte :](/blog/copy-website-design-system-ai)[. Liste de contrôle des spécifications :](/blog/screenshot-to-prompt-website-rebuild)[. React + transfert Tailwind :](/blog/prompt-engineering-ai-coding-tools)[. Transferts d'agent :](/blog/url-to-tailwind-react-prompt)[,](/blog/clone-website-with-github-copilot)[. Écrans de boutique :](/blog/lovable-to-nextjs-prompt)[.](/blog/rebuild-online-store-bolt-lovable)"],
      },
    ],
    faq: [
      {
        question: "Comment puis-je procéder à l'ingénierie inverse d'un site Web avec l'IA sans copier la marque ?",
        answer: "Déconstruisez la mise en page, les composants, la navigation et les CTA en un brief écrit, puis reconstruisez avec votre propre nom, logo, couleurs et copie. Utilisez la référence pour la structure et la hiérarchie, et non pour expédier des marques tierces ou des marques similaires.",
      },
      {
        question: "Quel mode LinkToPrompt est le meilleur pour l'ingénierie inverse ?",
        answer: "Utilisez la page comme contexte pour un démontage écrit, reconstruisez cette application Web lorsque vous avez besoin d'une structure de sections et de composants pour les outils de codage, et copiez la conception lorsque vous avez principalement besoin de jetons et d'une hiérarchie visuelle. La personnalisation fonctionne pour une question d’analyse ciblée.",
      },
      {
        question: "Ai-je besoin de la capture d’écran pleine page pour procéder à l’ingénierie inverse d’une page ?",
        answer: "Non. L’invite de texte AI du HTML public suffit pour démarrer. La capture d'écran facultative aide à l'espacement, à l'alignement et au poids visuel. Si la capture échoue, l'invite textuelle fonctionne toujours : notez vous-même les inconnues visuelles.",
      },
      {
        question: "Puis-je déconstruire un site Web en composants avec IA pour Cursor ou v0 ?",
        answer: "Oui. Remplissez une hiérarchie de composants à partir de l'export LinkToPrompt (ou du modèle d'analyse), puis collez ce résumé dans Cursor, v0, Lovable, Bolt, ChatGPT ou Claude. Demandez d’abord la structure, puis le vernis visuel.",
      },
      {
        question: "Cela fonctionnera-t-il sur une application Web contenant beaucoup de JavaScript ?",
        answer: "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, les SPA peuvent donc extraire finement. Préférez une URL de marketing ou de documentation publique, ou ajoutez manuellement les régions manquantes dans votre modèle d'analyse.",
      },
      {
        question: "L’ingénierie inverse du site d’un concurrent est-elle autorisée ?",
        answer: "L’étude de pages publiques à des fins d’apprentissage ou de prototypage est courante, mais les droits d’auteur, les marques déposées et les conditions du site s’appliquent toujours. Ne reproduisez pas d’actifs de marque distinctifs et n’expédiez pas une interface utilisateur de produit similaire pouvant prêter à confusion sans autorisation.",
      },
    ],
  },
  "screenshot-to-prompt-website-rebuild": {
    title: "Capture d'écran pour inviter : associez une capture pleine page avec du texte AI",
    description: "Capture d'écran pour inviter : associez une capture de site Web pleine page à l'exportation de texte AI de LinkToPrompt dans ChatGPT, Claude, Cursor, v0, Lovable ou Bolt : l'invite fonctionne toujours si l'image échoue.",
    readingTime: "10 min",
    sections: [
      {
        heading: "Les invites textuelles et les captures d'écran répondent à différentes questions",
        paragraphs: ["Lorsque vous reconstruisez un site Web avec l'IA, un **text prompt** indique au modèle ce que dit la page et comment elle est structurée. Un **full-page screenshot** montre à quoi ressemblent réellement ces éléments : espacement, alignement, contraste et poids visuel que les résumés HTML aplatissent souvent."],
      },
      {
        heading: "Ce que LinkToPrompt génère à partir d'une URL",
        paragraphs: ["Vous collez un **public http(s) URL**. LinkToPrompt récupère la page HTML (avec protections SSRF), extrait les signaux utiles et utilise OpenAI pour produire une invite raffinée adaptée à votre mode (reconstruction, conception, contexte ou personnalisé) et à votre outil cible."],
      },
      {
        heading: "Pourquoi la paire bat l'un ou l'autre seul",
        paragraphs: ["Une capture d'écran à elle seule force le modèle à **OCR and guess** : les étiquettes des boutons, la hiérarchie des titres et les champs du formulaire deviennent des pixels. Les modèles inventent souvent des systèmes d'espacement ou manquent des modèles de cartes répétés. Une invite de texte à elle seule est forte sur les chaînes et l'ordre des sections, mais plus faible sur la densité, les espaces, et « cette bande semble plus lourde que celle-là »."],
      },
      {
        heading: "Étape par étape : URL d'invite + capture d'écran",
        paragraphs: ["Ouvrez [, collez l'URL de référence publique, choisissez](/#tool)**Rebuild** (ou Design si vous avez principalement besoin de jetons), choisissez votre outil cible et laissez la capture d'écran facultative activée. Générer."],
      },
      {
        heading: "Comment attacher les deux dans chaque générateur d'IA",
        paragraphs: ["**⟦B9⟧ and ⟦B12⟧:** Collez l'invite, puis téléchargez ou collez la capture d'écran téléchargée dans le même message. Les discussions compatibles avec la vision utilisent l'image pour la mise en page tandis que le texte conserve les étiquettes exactes. LinkToPrompt fait apparaître cette pointe lorsque ChatGPT ou Claude est sélectionné comme cible."],
      },
      {
        heading: "Quand la capture d’écran est le plus utile et quand elle ne l’est pas",
        paragraphs: ["Les captures d'écran sont utiles lorsque la page est **visually dense** : calques qui se chevauchent, grilles inhabituelles, échelles de caractères serrées ou couleurs de marque que l'extraction ne capture que partiellement. Ils sont également utiles lorsque le code HTML public est mince, mais que la page marketing rendue présente toujours une mise en page claire que vous pouvez voir dans la capture."],
      },
    ],
    faq: [
      {
        question: "Que signifie « capture d'écran pour inviter » avec LinkToPrompt ?",
        answer: "Cela signifie utiliser une capture d'écran pleine page avec une invite de texte générée à partir d'une URL publique. LinkToPrompt crée l'invite de texte à partir du code HTML récupéré via OpenAI et peut afficher une capture d'écran facultative à côté que vous pouvez télécharger et joindre dans un générateur d'IA.",
      },
      {
        question: "La capture d'écran est-elle requise pour que l'invite de texte fonctionne ?",
        answer: "Non. L’invite de texte est générée indépendamment. Si le backend de capture d’écran n’est pas disponible ou si vous désactivez l’option, vous recevez toujours l’invite prête pour l’IA.",
      },
      {
        question: "Est-ce que LinkToPrompt envoie la capture d'écran à OpenAI ?",
        answer: "Non. OpenAI traite le contenu de la page extrait pour générer l'invite de texte. La capture d'écran est capturée via un serveur proxy distinct et n'est pas envoyée à OpenAI par LinkToPrompt.",
      },
      {
        question: "Puis-je reconstruire un site à partir d’une seule capture d’écran ?",
        answer: "Vous pouvez essayer, mais les modèles lisent souvent mal les étiquettes et inventent la structure. L'association de la capture d'écran avec une exportation de texte URL vers invite donne des chaînes, un ordre de section et des contraintes plus clairs.",
      },
      {
        question: "Quel mode dois-je utiliser pour une capture d'écran d'un site Web afin de coder le flux de travail d'invite ?",
        answer: "Utilisez Rebuild lorsque vous souhaitez des zones de mise en page et des repères interactifs pour les outils de codage. Utilisez Design lorsque les jetons et la hiérarchie visuelle sont les plus importants. De nombreuses personnes génèrent Rebuild, puis ajoutent un court extrait de conception avant de joindre la capture d'écran.",
      },
    ],
  },
  "turn-website-into-ai-prompt": {
    title: "Site Web à inviter : transformez n'importe quel site en invite d'IA + capture d'écran",
    description: "Site Web pour inviter/transformer un site Web en invite IA : collez une URL publique pour une démarque structurée ainsi qu'une capture d'écran facultative d'une page entière – pour ChatGPT, Claude, Cursor, v0, et plus encore. Le texte fonctionne toujours si la capture échoue.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Réponse courte : transformez un site Web en une invite d'IA (URL → invite)",
        paragraphs: ["Voici **how to turn a website into an AI prompt** : collez une URL publique dans [(ou](https://www.linktoprompt.com/)[). Cette étape](/#tool)**website to prompt** / **URL to prompt** produit une démarque structurée et prête pour l'IA (titre, sections, CTA et indices de mise en page) afin que vous puissiez reconstruire ou analyser la page sans vider le HTML brut. Choisissez un mode et un outil cible, puis copiez l'invite. Vous obtenez également un **optional full-page screenshot** à côté du texte ; si la capture échoue, le **text prompt still works**."],
      },
      {
        heading: "Ce que LinkToPrompt lit (et ce qu'il ne lit pas)",
        paragraphs: ["LinkToPrompt récupère **publicly available HTML** via HTTP. Il analyse la structure du document (titres, paragraphes, liens, images avec texte alternatif et balises méta courantes) et résume les signaux de conception tels que les couleurs primaires et les familles de polices lorsqu'ils apparaissent dans des styles CSS ou en ligne."],
      },
      {
        heading: "Étape par étape : de l'URL à l'invite de clonage utilisable",
        paragraphs: ["Commencez par le **goal**, pas l'URL. La reconstruction de l'ensemble du produit nécessite le mode Rebuild et une cible orientée codage comme Cursor. Expliquer la page à ChatGPT pour un brief de vente nécessite le mode Contexte. La copie de l'apparence nécessite le mode Conception. L’outil adapte les titres de section et les instructions dans la sortie à cette intention."],
      },
      {
        heading: "Choix du mode et de l'outil cible",
        paragraphs: ["**Rebuild** met l'accent sur les régions de présentation, les limites des composants et les éléments interactifs afin qu'un agent puisse recréer une interface de travail. **Design** met l'accent sur les jetons (couleurs, échelle de caractères, espacement) et la hiérarchie visuelle pour le travail du système de conception ; voir [.](/blog/copy-website-design-system-ai)**Context** aplatit la page en un récit lisible adapté à l'analyse, aux résumés ou aux questions sur les produits dans ChatGPT et Claude – traités plus en détail dans [.](/blog/website-to-prompt-chatgpt-claude)**Custom** vous permet de diriger avec votre propre ligne d'instructions."],
      },
      {
        heading: "Contrôles de qualité avant d'appuyer sur envoyer",
        paragraphs: ["Vérifiez **critical strings** : nom du produit, prix, mentions légales et libellé du CTA. L'extraction peut manquer du texte à l'intérieur des images ou des éléments du canevas ; remplacez-les manuellement."],
      },
      {
        heading: "Quand régénérer ou modifier manuellement",
        paragraphs: ["Régénérez lorsque vous changez de mode ou d'outil cible, qui réécrit les paragraphes de cadrage en haut de l'invite. Modifiez manuellement lorsque la structure est correcte mais que quelques faits sont faux ; cela est plus rapide et maintient les limites de section stables du modèle déjà vu."],
      },
      {
        heading: "Plus de guides",
        paragraphs: ["Besoin d'un squelette réutilisable après extraction ? Voir [. Vous préférez un briefing sur les spécifications du produit ? Voir](/blog/web-app-clone-prompt-template)[. Vous préférez un démontage de la structure avant le codage ? Voir](/blog/website-to-prd-prompt)[. Conversion d'un aperçu Lovable/Bolt/v0 en Next.js ? Voir](/blog/reverse-engineer-website-with-ai)[. Moderniser votre propre site ? Voir](/blog/lovable-to-nextjs-prompt)[. Reconstruire une page de boutique ? Voir](/blog/redesign-website-with-ai-prompt)[. Une seule bande d’interface utilisateur ? Voir](/blog/rebuild-online-store-bolt-lovable)[.](/blog/copy-ui-section-from-website-ai)"],
      },
    ],
    faq: [
      {
        question: "Comment transformer un site Web en invite d'IA ?",
        answer: "Collez une URL publique dans LinkToPrompt, choisissez un mode et un outil cible, puis copiez la démarque structurée. Cette étape de site Web à invite/URL à invite produit des titres, des CTA, des indices de mise en page et des signaux de copie, ainsi qu'une capture d'écran facultative d'une page entière à côté du texte.",
      },
      {
        question: "Qu'est-ce qu'un flux de travail de site Web à invite ou d'URL à invite ?",
        answer: "Vous collez l'URL d'une page publique, LinkToPrompt récupère le code HTML et génère une démarque prête pour l'IA (et une capture d'écran facultative d'une page entière). Vous collez ensuite ce brief figé dans ChatGPT, Claude, Cursor ou un autre outil au lieu d'espérer que le modèle puisse parcourir le lien en direct.",
      },
      {
        question: "Est-ce que LinkToPrompt donne une invite de clonage et une capture d'écran ?",
        answer: "Oui. Chaque exécution produit une invite de texte prête pour l'IA à partir du HTML public. Une capture d'écran pleine page est facultative et affichée à côté de l'invite lorsque la capture réussit. Si la capture d'écran échoue, l'invite de clonage de texte fonctionne toujours.",
      },
      {
        question: "LinkToPrompt peut-il accéder aux pages derrière une connexion ?",
        answer: "Non, il récupère uniquement le HTML public. Si le contenu apparaît uniquement après la connexion, exportez manuellement ce dont vous avez besoin ou utilisez une URL intermédiaire publique.",
      },
      {
        question: "Est-ce qu'il exécute JavaScript sur la page ?",
        answer: "Non, il analyse la réponse HTML initiale. Les sites rendus par les clients peuvent nécessiter une URL publique différente ou des notes supplémentaires de votre part.",
      },
      {
        question: "Mes URL sont-elles enregistrées sur vos serveurs ?",
        answer: "LinkToPrompt est conçu pour ne pas stocker les URL soumises ou le texte d'invite généré pour une récupération ultérieure. Traitez les sorties comme n’importe quel brouillon sensible et stockez-les là où vous préférez.",
      },
      {
        question: "Quel mode dois-je utiliser en premier ?",
        answer: "Utilisez Contexte pour explorer des pages inconnues, Concevoir pour une extraction visuelle et Reconstruire lorsque vous souhaitez une structure semblable à du code. Vous pouvez changer de mode et comparer les sorties.",
      },
      {
        question: "Puis-je utiliser l'invite à des fins commerciales ?",
        answer: "L’invite décrit le contenu public d’un site tiers. Respecter les marques déposées, les droits d'auteur et les conditions d'utilisation du site que vous référencez ; LinkToPrompt n'accorde pas le droit de copier ce site.",
      },
    ],
  },
  "url-to-tailwind-react-prompt": {
    title: "URL du site Web pour réagir et code Tailwind (invite AI + capture d'écran)",
    description: "Transformez n'importe quelle URL de site Web public en CSS React / Next.js + Tailwind avec une invite prête pour l'IA et une capture d'écran facultative d'une page complète, puis collez-la dans Cursor, v0, Lovable, Bolt, ChatGPT ou Claude.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Réponse courte : URL → React + invite Tailwind (+ capture d'écran)",
        paragraphs: ["Pour transformer un **public website URL into React / ⟦B24⟧ + ⟦B30⟧ CSS** avec AI, collez l'URL dans [(ou](https://www.linktoprompt.com/)[). Vous obtenez un](/#tool)**text prompt** prêt pour l'IA qui fige la structure, les étiquettes et les éléments de mise en page du HTML public, plus un **optional full-page screenshot**. Collez les deux dans Cursor, v0, Lovable, Bolt, ChatGPT ou Claude et demandez une reconstruction **React + ⟦B31⟧** (composants, classes utilitaires et données fictives) et non un vague « faites ceci dans Tailwind »."],
      },
      {
        heading: "Pourquoi « convertir cette URL en Tailwind » échoue sans un brief gelé",
        paragraphs: ["La plupart des outils de codage ne peuvent pas explorer de manière fiable une page en direct en cours de discussion. Une simple URL ou « convertir ce site en React + Tailwind » produit des grilles de cartes génériques, des statistiques inventées et des noms de classe qui ignorent la hiérarchie de référence. Une exportation LinkToPrompt gèle **what the public HTML actually shows** — étiquettes de navigation, ordre des sections, verbes de boutons — afin que votre ligne de pile (« Next.js App Router, TypeScript, Tailwind CSS ») ait quelque chose de concret sur lequel mapper."],
      },
      {
        heading: "Étape par étape : URL publique → React + invite Tailwind + capture d'écran",
        paragraphs: ["**1. Pick one public screen.** Préférez une URL marketing, documentaire ou de destination où les titres et les CTA apparaissent dans le code HTML initial. Les coquilles lourdes rendues par le client peuvent s'extraire en fine couche."],
      },
      {
        heading: "Mode Reconstruction vs Conception pour React + Tailwind",
        paragraphs: ["**Rebuild** verrouille l'ordre des sections, les régions imbriquées et les chaînes CTA, idéal lorsque vous mappez chaque bande à un composant React. **Design** inventorie les couleurs, les rôles de police, le rayon et le rythme d'espacement - idéal lorsque vous définirez des jetons de thème Tailwind ou des variables `@theme` avant de coder l'interface utilisateur."],
      },
      {
        heading: "Associez l'invite de texte à la capture d'écran dans chaque outil",
        paragraphs: ["**⟦B12⟧:** Enregistrez `references/page-spec.md` et `references/page.png`, @-mentionnez les deux, nécessitent des classes utilitaires Tailwind (ou classes de jetons) et des composants nommés. L'acceptation est vérifiée par rapport aux étiquettes de l'invite."],
      },
      {
        heading: "Mises en garde avant d'expédier la reconstruction",
        paragraphs: ["L'extraction est **public HTML only** : les SPA et les applications authentifiées peuvent produire des mémoires minces ; ajoutez les régions manquantes manuellement. Toujours **replace third-party copy and branding** avant tout déploiement public. Le **screenshot is optional**; ne bloquez jamais en cas d'échec de capture."],
      },
    ],
    faq: [
      {
        question: "Comment convertir l'URL d'un site Web en React et Tailwind avec l'IA ?",
        answer: "Collez une URL publique dans LinkToPrompt, générez une invite de reconstruction et/ou de conception ainsi qu'une capture d'écran pleine page facultative, ajoutez votre pile Next.js + Tailwind et les limites de vos fichiers, puis collez-la dans Cursor, v0, Lovable, Bolt, ChatGPT ou Claude et parcourez les listes de contrôle d'étiquettes.",
      },
      {
        question: "Dois-je utiliser Reconstruire ou Copier la conception pour le code Tailwind ?",
        answer: "Utilisez Rebuild pour l’ordre des sections, les composants et les CTA. Utilisez Copiez le design pour les couleurs, les rôles de type et l'espacement que vous mapperez aux jetons de thème Tailwind. De nombreuses équipes fusionnent les deux dans un seul fichier de référence.",
      },
      {
        question: "Ai-je besoin de la capture d'écran pleine page pour générer le code React + Tailwind ?",
        answer: "Non. L'invite de texte est générée elle-même à partir du code HTML public. La capture d'écran facultative aide à l'espacement et au poids visuel. Si la capture échoue, continuez avec l'invite de texte.",
      },
      {
        question: "Cela fonctionnera-t-il sur un SPA utilisant beaucoup de JavaScript ?",
        answer: "LinkToPrompt lit le HTML public et n'exécute pas entièrement le JavaScript de la page, les SPA peuvent donc l'extraire finement. Préférez une URL publique plus statique ou ajoutez manuellement les régions manquantes avant de demander.",
      },
      {
        question: "Puis-je expédier l’interface utilisateur reconstruite avec la marque du site de référence ?",
        answer: "Non. Utilisez le workflow pour la structure et la hiérarchie de votre propre projet ou pour l'apprentissage. Remplacez les logos, les marques déposées et les éléments distinctifs de la marque, sauf si vous en avez l'autorisation.",
      },
    ],
  },
  "web-app-clone-prompt-template": {
    title: "Invite de clonage d'application Web : copier-coller un modèle pour cloner n'importe quel site",
    description: "Un modèle d'invite de clonage d'application Web réutilisable (objectif, mise en page, composants, jetons, pile, contraintes) et comment le remplir à partir d'une URL avec LinkToPrompt.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Qu'est-ce qu'une « invite de clonage » ?",
        paragraphs: ["Un **clone prompt** est un brief structuré qui indique à un outil de codage d'IA ce qu'il faut reconstruire : l'objectif, les pages ou sections, la mise en page, les composants, les jetons de conception, les interactions, la pile technologique et les contraintes strictes. Sans ce squelette, « cloner cette application Web » produit généralement un tableau de bord générique : de mauvaises étiquettes, des métriques inventées et des valeurs par défaut de carte violette."],
      },
      {
        heading: "Copier-coller : modèle d'invite de clonage d'application Web",
        paragraphs: ["Créez un `clone-prompt.md` (ou collez-le dans le chat) avec ces **exact headings** dans l'ordre. Remplacez les instructions sous chaque titre par les détails de votre page de référence. Les modèles suivent des titres stables de manière plus fiable que la prose de forme libre."],
      },
      {
        heading: "Remplissez le modèle à partir d'une vraie page avec LinkToPrompt",
        paragraphs: ["Ouvrez [. Collez un](/#tool)**public http(s) URL** à l'endroit où la copie importante apparaît dans le code HTML initial : les pages et les documents marketing extraient généralement mieux que les lourds shells réservés aux clients."],
      },
      {
        heading: "Adapter le modèle rempli par outil",
        paragraphs: ["**⟦B0⟧:** Ajouter les limites du fichier (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Demandez un plan court, puis mise en œuvre. @-mentionnez `clone-prompt.md` et joignez la capture d'écran lorsque le chat accepte les images. Préférez les suivis chirurgicaux citant des titres de modèles. Détails : [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Droits d'auteur et marques : reconstruisez votre propre design",
        paragraphs: ["Une invite de clonage est une aide **learning and prototyping**. Les droits d'auteur, les marques déposées et l'habillage commercial s'appliquent toujours aux designs, logos, copies et actifs de marque distinctifs. N'expédiez pas les marques d'une autre entreprise, le marketing mot pour mot ou une interface utilisateur de produit similaire qui prête à confusion comme s'il s'agissait de la vôtre."],
      },
      {
        heading: "Liste de contrôle rapide avant de cliquer sur Générer dans le générateur",
        paragraphs: ["Confirmez les noms **Goal** du modèle sur un écran. Confirmez que **Pages / sections** correspond à l'exportation LinkToPrompt nettoyée dans l'ordre. Confirmez que l’interdiction du **Constraints** a inventé la preuve sociale. Confirmez que la pile technologique correspond au dépôt que vous ouvrirez."],
      },
    ],
    faq: [
      {
        question: "Qu'est-ce qu'une invite de clonage d'application Web ?",
        answer: "Il s'agit d'un brief structuré (objectif, sections, mise en page, composants, jetons de conception, interactions, pile et contraintes) qu'un outil de codage d'IA peut suivre pour reconstruire un écran. Un modèle réutilisable maintient ces titres cohérents d’un projet à l’autre.",
      },
      {
        question: "Comment remplir une invite de clonage à partir d'un site Web en direct ?",
        answer: "Collez une URL publique dans LinkToPrompt, utilisez le mode Reconstruction (et éventuellement Conception), modifiez l'exportation, puis mappez les sections et les jetons dans le modèle. Ajoutez votre propre objectif, votre pile et vos non-objectifs. Téléchargez la capture d'écran facultative d'une page complète pour référence visuelle.",
      },
      {
        question: "La capture d'écran doit-elle réussir ?",
        answer: "Non. LinkToPrompt génère l'invite de texte même lorsque la capture d'écran n'est pas disponible. Continuez avec le texte édité et notez vous-même les lacunes visuelles.",
      },
      {
        question: "Puis-je utiliser la même invite de clonage dans Cursor, v0, Lovable et Bolt ?",
        answer: "Oui. Conservez le même modèle rempli comme source de vérité. Adaptez le préambule : chemins de fichiers pour Cursor, bandes tronquées pour v0, langue produit/écran pour Lovable et Bolt.",
      },
      {
        question: "Est-il légal de cloner l’interface utilisateur d’une autre application Web ?",
        answer: "Les pages publiques peuvent éclairer l'apprentissage et les prototypes privés, mais les droits d'auteur, les marques déposées et l'habillage commercial s'appliquent toujours. Reconstruisez avec votre propre marque et ne faites pas passer l’identité d’une autre entreprise pour la vôtre, sauf si vous en avez la permission.",
      },
    ],
  },
  "website-to-lovable-bolt-v0-prompt": {
    title: "Site Web vers Lovable, Bolt.new ou v0 Invite (+ capture d'écran)",
    description: "Transformez n'importe quelle URL de site Web public en une invite Lovable, Bolt.new ou v0 plus une capture d'écran facultative d'une page entière : une démarque prête pour l'IA pour les shells d'applications, les pages de destination et les pages de boutique.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Réponse courte : URL du site Web → invite Lovable / Bolt.new / v0 + capture d'écran",
        paragraphs: ["Une invite **website to ⟦B2⟧**, **⟦B3⟧.new** ou **⟦B1⟧** commence de la même manière : collez une URL publique dans [(ou](https://www.linktoprompt.com/)[), choisissez](/#tool)**Rebuild** (ou **Design**), définissez l'outil cible et copiez la démarque prête pour l'IA plus un **optional full-page screenshot**. Utilisez-le pour les pages de destination, les shells d'applications, les tableaux de bord ou les pages de boutique, et pas seulement pour les vitrines. Une demande d'une seule ligne « cloner cette page de destination SaaS » laisse les constructeurs deviner les étiquettes et l'ordre des sections ; un brief **website-to-prompt** gelé verrouille ce que le HTML public montre réellement."],
      },
      {
        heading: "Étape 1 : générez l'invite (et une capture d'écran facultative)",
        paragraphs: ["Ouvrez [. Collez un](/#tool)**public http(s) URL** à l'endroit où la copie et la mise en page importantes apparaissent dans le code HTML initial : les pages et les documents marketing fonctionnent généralement mieux que les shells fortement rendus par le client."],
      },
      {
        heading: "Étape 2 : Que coller dans Lovable",
        paragraphs: ["Dans le chat de Lovable, collez le **edited ⟦B0⟧ export** comme premier message. Dirigez avec un objectif en une seule ligne : « Reconstruisez cet écran unique sous forme de démonstration avec des données fictives ; pas d’authentification. » Collez ensuite le bloc de démarque complet."],
      },
      {
        heading: "Étape 3 : Que coller dans Bolt",
        paragraphs: ["Bolt fonctionne bien lorsque l'invite se lit comme un **product brief** : nom d'écran, objectif de l'utilisateur, champs et actions principales. Conservez le corps de reconstruction LinkToPrompt, puis ajoutez deux lignes courtes : la pile souhaitée et les non-objectifs explicites (pas de paiements, pas d'API en direct, lignes fictives uniquement)."],
      },
      {
        heading: "Étape 4 : Que coller dans v0",
        paragraphs: ["v0 a tendance à briller sur les invites **component-sized**. Réduisez l'exportation LinkToPrompt vers les groupes qui vous intéressent en premier (héros, grille de fonctionnalités, bande de prix) plutôt que de vider un long vidage de plusieurs pages dans un seul message."],
      },
      {
        heading: "Exemple de structure d'invite que les constructeurs suivent",
        paragraphs: ["Avant de coller dans Lovable, Bolt ou v0, façonnez l'exportation LinkToPrompt en un bref résumé que le constructeur peut exécuter. Un squelette fiable ressemble à ceci :"],
      },
      {
        heading: "Conseils pour itérer sans perdre la référence",
        paragraphs: ["Conservez la démarque nettoyée dans un fichier (`reference.md`) afin que chaque suivi cite la même source de vérité. Lorsque le constructeur dérive, collez uniquement la section qui ne correspond pas (pas à nouveau l'intégralité du document) et citez les critères d'acceptation : « L'étiquette CTA principale correspond à l'invite », « La barre latérale contient cinq éléments répertoriés dans la section de reconstruction. »"],
      },
      {
        heading: "Flux de travail associés",
        paragraphs: ["Chemins de construction dédiés : [,](/blog/clone-website-with-lovable)[. Construire une vitrine ou une grille de produits ? Voir](/blog/clone-website-with-⟦B3⟧)[. Faire plutôt appel à un agent local ? Voir](/blog/rebuild-online-store-bolt-lovable)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[ou](/blog/clone-website-with-windsurf-replit-agent)[. Vous exportez une application Lovable/Bolt/v0 vers un routeur d'application Next.js ? Voir](/blog/clone-website-with-gemini)[.](/blog/lovable-to-nextjs-prompt)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt peut-il générer une invite de création d'IA Bolt.new ou Lovable à partir d'un site Web ?",
        answer: "Oui. Collez une URL publique, définissez l'outil cible sur Lovable, Bolt ou v0 et copiez la démarque prête pour l'IA (plus une capture d'écran pleine page facultative). Le même texte nettoyé est collé dans l'un des trois générateurs.",
      },
      {
        question: "S'agit-il d'une invite de création de boutique IA Bolt.new / Lovable ?",
        answer: "C’est possible. Utilisez le mode Reconstruire sur une boutique publique, une collection ou une URL de produit, puis collez-le dans Bolt ou Lovable avec des produits fictifs et sans paiement en direct. Pour une liste de contrôle axée sur la boutique, consultez le guide de la boutique en ligne lié dans cet article.",
      },
      {
        question: "Ai-je besoin de la capture d'écran pour Lovable, Bolt ou v0 ?",
        answer: "Non. L’invite de texte est générée seule. La capture d’écran pleine page est une mise à la terre visuelle facultative. Si la capture d'écran n'est pas disponible, continuez avec l'invite de texte et notez vous-même toute inconnue visuelle.",
      },
      {
        question: "Comment transformer une application Lovable.dev en une invite de conversion Next.js ?",
        answer: "Générez une invite de reconstruction à partir de l'URL d'aperçu publique Lovable, puis suivez le guide Lovable.dev à Next.js : collez ce bref dans Cursor ou un autre agent et demandez un échafaudage de routeur d'application.",
      },
      {
        question: "Dois-je utiliser le mode Reconstruction ou Conception pour ces outils ?",
        answer: "Utilisez Reconstruire lorsque vous souhaitez une structure de section, des CTA et des régions de composants. Utilisez Design lorsque vous avez principalement besoin de couleurs, de caractères et d’espacement. De nombreux workflows exécutent d'abord Rebuild, puis collent un court extrait de conception pour les jetons.",
      },
      {
        question: "Est-ce que Lovable, Bolt ou v0 récupéreront le site Web en direct pour moi ?",
        answer: "Ne comptez pas là-dessus. Collez la démarque LinkToPrompt (et joignez la capture d'écran lorsque vous le pouvez) afin que le constructeur dispose d'un brief figé en forme de page au lieu d'une URL nue.",
      },
      {
        question: "Puis-je utiliser ce flux de travail pour une page de boutique ou de vitrine ?",
        answer: "Oui pour une seule liste de produits publique, une collection ou une page de destination de boutique dont la copie apparaît dans le code HTML. Passez le premier passage à un seul écran, utilisez des produits et des prix fictifs à partir de l'invite et ignorez le paiement en direct. Consultez le guide dédié de la boutique en ligne pour les invites de magasin Bolt et Lovable.",
      },
      {
        question: "Est-ce la même chose que cloner un concurrent au pixel près ?",
        answer: "Non. Le workflow fournit une aide à la spécification pour la reconstruction avec votre propre identité de produit. Le droit d'auteur, la marque déposée et l'habillage commercial s'appliquent toujours aux dessins distinctifs. Utilisez des références pour l’apprentissage et le prototypage, sauf si vous en avez la permission.",
      },
      {
        question: "Et si Bolt.new ou Lovable inventait des témoignages ou des métriques ?",
        answer: "Répondez avec une liste de contrôle : supprimez toutes les statistiques, récompenses ou citations qui ne figurent pas dans le texte LinkToPrompt. Préférez « faire correspondre les chaînes d’invite » à « le rendre plus convaincant ».",
      },
    ],
  },
  "website-to-prd-prompt": {
    title: "Site Web vers PRD : invite de spécifications de produit pour les constructeurs d'IA",
    description: "Site Web vers PRD : transformez n'importe quelle URL d'application Web publique en une invite de spécifications de produit avec une capture d'écran facultative : des histoires, des exigences et des critères d'acceptation pour les créateurs d'IA.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Réponse courte : site Web vers PRD à partir d'une URL publique",
        paragraphs: ["Un workflow **website to PRD** transforme une application Web publique ou une URL marketing en un **product-spec prompt** (énoncé du problème, utilisateurs, tâches à effectuer, exigences d'écran, champs de données et critères d'acceptation) avant de demander à un constructeur d'IA d'écrire du code. Collez l'URL dans [(ou](https://www.linktoprompt.com/)[), générez une invite de texte prête pour l'IA plus un](/#tool)**optional full-page screenshot**, puis remodelez cette exportation dans un PRD que le constructeur peut exécuter. Si la capture échoue, le **text prompt still works**."],
      },
      {
        heading: "Lorsqu'une invite PRD bat une invite de reconstruction",
        paragraphs: ["Utilisez un **product-spec prompt** lorsque la page en direct est une référence pour *ce que fait le produit*, et non un design que vous devez faire correspondre pixel pour pixel. Cas typiques : démontage concurrentiel de votre propre feuille de route, transformation d'un site marketing concurrent en histoires de backlog ou briefing d'un constructeur d'IA avant de choisir une pile."],
      },
      {
        heading: "Étape 1 : Générez le résumé de la page (+ capture d'écran facultative)",
        paragraphs: ["Ouvrez [. Collez un](/#tool)**public http(s) URL**. Choisissez **Rebuild** lorsque vous souhaitez des régions, des CTA et des étiquettes de type champ ; choisissez **Context** lorsque vous avez principalement besoin d'un récit lisible pour la recherche. Définissez l'outil cible sur le constructeur que vous présenterez ensuite (Cursor, Lovable, Bolt, v0, ChatGPT, Claude ou générique)."],
      },
      {
        heading: "Étape 2 : Remodeler l'exportation dans un squelette PRD",
        paragraphs: ["Conservez les sections LinkToPrompt sous la forme **evidence**, puis réécrivez le haut du document en tant que spécification de produit. Un squelette fiable ressemble à ceci :"],
      },
      {
        heading: "Étape 3 : Rédiger les exigences que les constructeurs d'IA peuvent exécuter",
        paragraphs: ["Traduisez l'interface utilisateur visible en **testable requirements**, pas en vibrations. \"Le CTA principal démarre l'essai\" devient \"L'étiquette du bouton principal correspond à la chaîne de référence ; un clic ouvre le stub `/signup` avec un succès simulé.\" Les formulaires deviennent des listes de champs : nom, type, obligatoire, indice de validation."],
      },
      {
        heading: "Exemple de bloc d'invite PRD (à remplir à partir de votre exportation)",
        paragraphs: ["Après le nettoyage, ajoutez un court bloc comme celui-ci, puis collez le corps LinkToPrompt sous un en-tête `## Reference page extraction` :"],
      },
      {
        heading: "Passez en revue la liste de contrôle avant de la confier à un constructeur d'IA",
        paragraphs: ["Confirmez que chaque ligne d'acceptation correspond à quelque chose dans l'extraction nettoyée ou à la voix de votre propre produit, et non aux mesures devinées des concurrents. Confirmez que les non-objectifs apparaissent deux fois : une fois dans l'en-tête PRD et une fois dans le premier message de discussion adressé au constructeur."],
      },
      {
        heading: "Flux de travail associés",
        paragraphs: ["Aperçu de l'extraction : [. Démontage de la structure :](/blog/turn-website-into-ai-prompt)[. Chemins de clonage de l'interface utilisateur :](/blog/reverse-engineer-website-with-ai)[,](/blog/clone-web-app-ui-with-ai)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[,](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "Que signifie « site Web vers PRD » ?",
        answer: "Cela signifie transformer l'URL d'un site Web public ou d'une application Web en une invite de type exigences de produit (utilisateurs, portée, exigences et critères d'acceptation) afin qu'un constructeur d'IA puisse implémenter votre produit plutôt que de deviner à partir d'une simple URL ou d'une capture d'écran.",
      },
      {
        question: "En quoi une invite PRD est-elle différente d’une invite de reconstruction ?",
        answer: "Une invite de reconstruction met l'accent sur les zones de présentation, les étiquettes et la hiérarchie visuelle pour le clonage d'un écran. Une invite PRD met l'accent sur l'intention, la portée et les exigences testables du produit. Vous partez souvent du même export LinkToPrompt et réécrivez le haut du document.",
      },
      {
        question: "LinkToPrompt génère-t-il automatiquement un PRD terminé ?",
        answer: "Non. Il génère un résumé de page prêt pour l'IA à partir du HTML public ainsi qu'une capture d'écran facultative d'une page complète. Vous remodelez ce dossier en sections PRD et en critères d'acceptation avant de le remettre à un constructeur.",
      },
      {
        question: "Ai-je besoin de la capture d’écran pour un flux de travail de site Web vers PRD ?",
        answer: "Non. L’invite textuelle suffit à rédiger les exigences. Joignez la capture d'écran facultative lorsque vous souhaitez une base visuelle pour l'espacement et la hiérarchie. Si la capture échoue, continuez avec l'invite de texte.",
      },
      {
        question: "Quel mode LinkToPrompt dois-je utiliser pour un PRD ?",
        answer: "Utilisez Rebuild lorsque les CTA, les formulaires et la structure des sections sont importants pour les exigences. Utilisez Contexte lorsque vous avez principalement besoin d'un récit de page lisible pour la recherche. De nombreuses équipes exécutent Rebuild une fois, puis modifient l'exportation dans les en-têtes PRD.",
      },
      {
        question: "Puis-je l'utiliser pour les tableaux de bord de produits authentifiés ?",
        answer: "LinkToPrompt récupère uniquement le HTML public. Pour les applications de connexion uniquement, utilisez une URL de marketing ou de documentation publique, ou collez vous-même les régions manquantes dans le PRD.",
      },
      {
        question: "L’IA va-t-elle inventer des métriques ou des témoignages dans le PRD ?",
        answer: "C’est possible, à moins que vous ne l’interdisiez. Indiquez que les statistiques, les récompenses et les citations doivent provenir de la référence nettoyée ou de votre propre copie approuvée et supprimez tout ce qui a été inventé lors de l'examen.",
      },
    ],
  },
  "website-to-prompt-chatgpt-claude": {
    title: "Site Web vers ChatGPT/Claude Invite + Capture d'écran",
    description: "Collez une URL publique pour une invite contextuelle prête pour ChatGPT/Claude ainsi qu'une capture d'écran facultative d'une page entière. Gratuit, sans compte : le texte fonctionne même si la capture échoue.",
    readingTime: "10 min",
    sections: [
      {
        heading: "Réponse courte : site Web pour demander ChatGPT et Claude",
        paragraphs: ["**Website to prompt** pour ChatGPT et Claude signifie convertir une page Web publique en démarques lisibles (titres, corps du texte, listes et métadonnées), puis coller ce bloc **URL to prompt** comme contexte. LinkToPrompt propose également un **optional full-page screenshot** à côté du texte. Un lien nu n’est qu’une chaîne ; la plupart des discussions ne récupèrent pas la page pour vous. Utilisez [ou](https://www.linktoprompt.com/)[en mode](/#tool)**Context** pour produire ce document gratuitement, sans compte. Si la capture d'écran n'est pas disponible, le **text prompt still works**."],
      },
      {
        heading: "Limites honnêtes de l'extraction HTML",
        paragraphs: ["LinkToPrompt lit le HTML accessible au public. Il ne vous connecte pas aux sites, n'exécute pas de rendu complet côté client et ne conserve pas votre URL ni votre sortie sur le serveur pour une recherche ultérieure. Ces contraintes protègent la confidentialité mais signifient que vous devez choisir judicieusement les URL."],
      },
      {
        heading: "Structurer le message en ChatGPT",
        paragraphs: ["Mettez **instructions first**, contexte en second. Exemple d'ouverture : \"Utilisez uniquement le CONTEXTE DE LA PAGE ci-dessous. Citez les titres de section lorsque vous répondez. Si des informations manquent, dites-le.\" Collez ensuite la sortie contextuelle LinkToPrompt."],
      },
      {
        heading: "Structurer le message en Claude",
        paragraphs: ["Claude gère bien les grandes fenêtres contextuelles - toujours les pieds de page **trim boilerplate** et la navigation en double pour enregistrer les jetons pour la substance. Gardez le bloc d’instructions court et impératif."],
      },
      {
        heading: "Budget symbolique et stratégie de segmentation",
        paragraphs: ["Les longues pages de stratégie et les centres de documentation peuvent dépasser la taille du contexte, même dans les modèles à grande fenêtre. **Chunk by heading** : collez un sous-arbre H2 par message avec un préambule d'instruction partagé enregistré dans le premier message."],
      },
      {
        heading: "Des cas d'utilisation qui fonctionnent bien",
        paragraphs: ["**Competitive teardowns** : extraire la page de positionnement d'un rival, demander des angles de différenciation sans inventer sa feuille de route. **Support deflection** : transformez une FAQ publique en modèles d'e-mails clients avec des liens préservés. **Policy review** : résumer les sections de termes ; signaler un langage ambigu sans avis juridique."],
      },
      {
        heading: "Copie de sécurité, de confidentialité et de conformité",
        paragraphs: ["Le HTML public peut toujours contenir des e-mails, des noms d'employés ou des chemins internes dans les commentaires et les métadonnées. Parcourez la démarque et rédigez-la avant de l'envoyer à des fournisseurs de chat tiers si votre politique l'exige."],
      },
      {
        heading: "Du chat contextuel à l’action",
        paragraphs: ["Une fois l'analyse du chat effectuée, promouvez les conclusions dans **build prompts**. Une actualisation d'atterrissage peut démarrer en contexte, puis passer en mode Reconstruction pour [.](/blog/rebuild-landing-page-prompt)"],
      },
    ],
    faq: [
      {
        question: "Est-ce que ChatGPT parcourt l'URL si je colle uniquement le lien ?",
        answer: "Une simple URL ne remplace pas le contenu de la page dans la plupart des flux de travail. Collez la démarque extraite ou activez la navigation si votre forfait le prend en charge, puis confirmez ce qui a été réellement récupéré.",
      },
      {
        question: "LinkToPrompt donne-t-il à la fois une invite et une capture d'écran ?",
        answer: "Oui. Chaque exécution produit une invite de texte prête pour l'IA à partir du HTML public. Une capture d'écran pleine page est facultative et affichée à côté de l'invite lorsque la capture réussit. Si la capture d'écran échoue, l'invite de texte fonctionne toujours pour ChatGPT ou Claude.",
      },
      {
        question: "Le mode Contexte est-il différent du mode Reconstruction ?",
        answer: "Oui. Le mode contextuel optimise la lecture et l'analyse dans le chat. Le mode Reconstruction met l'accent sur la disposition et les composants pour les agents de codage.",
      },
      {
        question: "Puis-je combiner plusieurs pages dans une seule discussion ?",
        answer: "Générez une invite par URL, étiquetez chaque bloc et demandez au modèle de séparer les sources. Fusionnez les résumés uniquement après l'existence de notes par page.",
      },
      {
        question: "Est-ce que Claude se souviendra de la page dans un nouveau projet ?",
        answer: "Non. Recollez le contexte ou stockez-le dans un fichier que vous téléchargez à chaque session.",
      },
      {
        question: "Comment réduire l’utilisation des jetons ?",
        answer: "Supprimez la navigation, les bannières de cookies et les sections de commentaires de la démarque. Résumez les archives de blog répétitives avant de les coller.",
      },
    ],
  },
};

export default translations;
