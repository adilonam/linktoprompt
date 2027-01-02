import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Cloner un site Web avec Replit Agent (+ capture d'écran)",
  "description": "Clonez un site Web avec Replit Agent : collez une URL publique dans LinkToPrompt pour une invite IA et une capture d'écran facultative d'une page entière, puis reconstruisez dans Replit. Gratuit, pas de connexion.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR : URL → invite + capture d'écran → Replit Agent",
      "paragraphs": [
        "**Short answer:** Dans **clone a website with Replit Agent**, collez n'importe quelle URL publique dans [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), copiez l'invite de texte prête pour l'IA et la capture d'écran facultative d'une page entière, puis collez ce bref dans Replit Agent à l'intérieur de votre projet Replit et itérer. Gratuit, pas de connexion sur LinkToPrompt. Si la capture d'écran échoue, le **text prompt still works**.",
        "LinkToPrompt récupère **public HTML**, crée l'invite de texte avec OpenAI et peut afficher une capture d'écran pleine page à partir de son API de capture d'écran. Les captures d'écran sont **not** envoyées à OpenAI par LinkToPrompt. Replit Agent est l'assistant d'IA dans l'espace de travail de Replit qui peut vous aider à modifier les fichiers de projet : les noms exacts des panneaux et les fonctionnalités du plan changent au fil du temps, alors consultez les documents de [Replit’s docs](https://docs.replit.com/)Replit pour votre compte.",
        "Vous voulez Windsurf Cascade dans le même article ? Voir le guide combiné [Cloner un site web avec Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Vous préférez le fichier Cursor @-mentions ? Voir [Cloner un site Web avec Cursor](/blog/clone-website-with-cursor). Vous préférez Claude Code ? Voir [Cloner un site Web avec Claude Code](/blog/clone-website-with-claude-code)."
      ]
    },
    {
      "heading": "À quoi sert Replit Agent dans ce workflow ?",
      "paragraphs": [
        "Replit est un environnement de codage basé sur un navigateur dans lequel vous pouvez créer des applications et itérer sans configuration locale. **Replit Agent** (lorsqu'il est disponible sur votre plan) fonctionne dans cet espace de travail : vous décrivez un objectif et l'agent aide à modifier les fichiers de projet vers cet objectif.",
        "Pour un **reference site you do not own**, ne comptez pas sur un simple tour de discussion « cloner cette URL ». Générez d'abord un brief LinkToPrompt à partir du HTML public, puis collez la démarque gelée dans Replit Agent afin que les étiquettes, l'ordre des sections et les verbes CTA restent ancrés.",
        "Décrivez Replit Agent uniquement en termes généraux : les fonctionnalités et les étiquettes de l'interface utilisateur varient selon le plan et les mises à jour du produit. Vérifiez l'accès et les limites actuels de l'agent dans la propre documentation de Replit avant de promettre une fonctionnalité spécifique."
      ],
      "bullets": [
        "Espace de travail hébergé : modifiez et exécutez le code dans Replit",
        "L'agent aide à mettre en œuvre à partir d'un brief écrit",
        "LinkToPrompt fournit la démarque de référence fondée",
        "Capture d'écran facultative d'une page entière pour le poids visuel"
      ]
    },
    {
      "heading": "Droits d’auteur et marques : reconstruire des modèles, pas des actifs de marque",
      "paragraphs": [
        "Utilisez un site de référence pour **learn layout and information architecture** (ordre des sections, hiérarchie, modèles d'interaction) pour votre propre produit ou pour l'apprentissage. N’expédiez pas les logos, marques commerciales, illustrations exclusives ou allégations marketing d’une autre entreprise comme s’il s’agissait des vôtres.",
        "En pratique : remplacez les noms de marques et les CTA de produits par votre copie ; garder les actifs tiers hors de la production ; utilisez des données fictives au lieu de supprimer du contenu privé ou authentifié. LinkToPrompt ne lit que **public HTML** et n'accorde pas le droit de réutiliser le site de référence.",
        "Respectez les conditions générales de Replit et les conditions générales du site de référence. Reconstruisez pour l'apprentissage ou pour les sites que vous possédez ; ne considérez pas ce flux de travail comme une autorisation de copier un concurrent pixel pour pixel."
      ],
      "bullets": [
        "Reconstruisez la mise en page et l'IA pour votre projet ou votre apprentissage",
        "Échangez votre image de marque, votre copie et vos images avant de publier",
        "Ignorer les pages payantes, de connexion uniquement ou non publiques",
        "Une URL publique par premier passage Replit Agent"
      ]
    },
    {
      "heading": "Pas à pas : coller l'URL → invite (+ capture d'écran) → Replit Agent",
      "paragraphs": [
        "**1. Pick one public screen.** Choisissez une page marketing, une page de documentation ou une simple URL de destination où les titres et les CTA apparaissent dans le code HTML initial. Les shells lourds rendus par le client peuvent s'extraire finement car LinkToPrompt n'exécute pas complètement la page JavaScript.",
        "**2. Generate in LinkToPrompt.** Ouvrez [/#tool](/#tool). Mode : **Rebuild this web app** pour les régions et les CTA, ou **Copy the design** pour les couleurs et le type. Cible : **Generic**, **ChatGPT** ou **Claude** (tous produisent des slips prêts à coller). Gardez la capture d'écran facultative activée si vous prévoyez de joindre une image dans Replit.",
        "**3. Edit the markdown.** Corrigez les noms de produits, supprimez les pieds de page/lignes juridiques bruyants, ajoutez des contraintes de pile qui correspondent à votre projet Replit (« React + Vite », « Next.js App Router », « HTML/CSS uniquement ») et listez **non-goals** (pas d'authentification, données fictives uniquement).",
        "**4. Save the screenshot when it appears.** Téléchargez l'image pleine page. Si la capture échoue, continuez avec l'invite de texte : la génération de l'invite ne dépend pas de la capture d'écran.",
        "**5. Brief Replit Agent.** Dans votre projet Replit, ouvrez Agent (ou le chat de style agent pour votre espace de travail). Collez la démarque nettoyée. Si la session accepte des images, joignez la capture d'écran dans le même tour. Demandez un plan court qui mappe les régions aux fichiers, puis implémentez un écran."
      ],
      "bullets": [
        "La démarque modifiée surpasse un collage de discussion unique que vous ne pouvez pas réutiliser",
        "Les non-objectifs explicites empêchent les backends et les flux de paiement surprises",
        "Contrôles d'acceptation liés à des chaînes dans l'invite",
        "Capture d'écran facultative ; le texte est le principal livrable"
      ]
    },
    {
      "heading": "Le bref copier-coller Replit Agent peut suivre",
      "paragraphs": [
        "Collez ce bloc après votre export LinkToPrompt nettoyé (ou fusionnez l'export sous « Spécification de référence »). Ajustez la ligne de pile pour qu'elle corresponde à votre modèle Replit.",
        "**Goal** — Reconstruisez l'écran de référence unique en tant que démo Replit avec des données fictives pour mon produit. Faites correspondre l'ordre des sections et les étiquettes CTA principales de la spécification de référence. N'inventez pas de prix, de témoignages, de notes, de mesures ou de récompenses.",
        "**Reference spec** — Collez ici la démarque LinkToPrompt Rebuild (et le jeton de conception facultatif). Traitez-le comme normatif pour les étiquettes et la hiérarchie.",
        "**Visual reference** — Si une capture d'écran pleine page est jointe, utilisez-la uniquement pour l'espacement, l'alignement et le poids visuel. Préférez les chaînes de texte de la démarque lorsqu'elles ne sont pas d'accord avec les suppositions OCR.",
        "**Replit notes** — Travaillez dans la pile existante de ce projet. Créez des fichiers ciblés pour les sections ; gardez le premier passage sur un seul écran. Préférez les données fictives et le contenu statique.",
        "**Non-goals** — Aucune authentification, aucun fournisseur de paiement en direct, aucune copie de logos tiers ou de mots-symboles de marque dans l'interface utilisateur.",
        "**Process** — (1) Décrire les fichiers et les sections, (2) mettre en œuvre la structure et la copie, (3) aligner l'espacement sur la capture d'écran si présente, (4) arrêter et résumer les incohérences par rapport à la liste d'acceptation.",
        "**Acceptance checklist** — Les étiquettes de navigation principales correspondent aux spécifications ; le héros H1 et le CTA principal correspondent aux spécifications ; nombre de sections et correspondance d'ordre ; pas de statistiques ou de témoignages inventés ; propre marque uniquement.",
        "Pour un squelette à remplir plus long, utilisez [Invite de clonage d'application Web : un modèle copier-coller](/blog/web-app-clone-prompt-template). Pour les conditions d'arrêt, voir [Ingénierie d'invite pour les outils de codage AI](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Conseils pour itérer dans Replit Agent sans perdre la référence",
      "paragraphs": [
        "Séparez les passes **structure** des passes **visual**. Premiers titres de correspondance, CTA et nombre de cartes jusqu'à la démarque ; puis ajustez l'espacement et la couleur par rapport à la capture d'écran. Mélanger les deux dans chaque message invite à réécrire la mise en page de travail.",
        "Conservez une source de vérité : le fichier LinkToPrompt édité dans le projet Replit (par exemple `references/page-spec.md`). Lorsque l'agent dérive, collez uniquement la section qui ne correspond pas et citez les critères d'acceptation : « L'étiquette CTA principale correspond à l'invite », « La grille de fonctionnalités est composée de trois cartes, pas de quatre ».",
        "Si l'agent ne peut pas joindre d'images dans votre session, copiez deux ou trois notes visuelles de la capture d'écran dans des puces sous l'en-tête « Notes visuelles » dans la démarque. Un texte seul suffit pour commencer.",
        "Limites honnêtes du produit : LinkToPrompt lit uniquement le HTML public ; n'exécute pas entièrement les pages contenant beaucoup de JavaScript ; ne stocke pas les URL, les invites ou les captures d'écran côté serveur ; OpenAI traite le contenu extrait pour l'invite de texte ; les captures d'écran ne sont pas envoyées à OpenAI par LinkToPrompt."
      ],
      "bullets": [
        "Un écran par génération lorsque cela est possible",
        "Planifier → mettre en œuvre → listes de contrôle des différences",
        "La structure d’abord, le polissage ensuite",
        "Vérifiez les faits à partir de l'invite avant de publier une copie"
      ]
    },
    {
      "heading": "Flux de travail associés",
      "paragraphs": [
        "Vous comparez les agents de style IDE ? Voir [Cloner un site Web avec Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Cloner un site Web avec Cursor](/blog/clone-website-with-cursor), [Cloner un site Web avec Claude Code](/blog/clone-website-with-claude-code) et [Clonez un site Web avec GitHub Copilot](/blog/clone-website-with-github-copilot).",
        "Vous préférez les créateurs de chat au lieu d'un espace de travail Replit ? Voir [Transformer n'importe quel site Web en une invite Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt) ou [Cloner un site Web avec Base44](/blog/clone-website-with-base44).",
        "Recommencez à tout moment à partir de [l'outil de la page d'accueil](/#tool) ou parcourez le [Blog](/blog) pour plus de guides d'invite de site Web."
      ]
    }
  ],
  "faq": [
    {
      "question": "Comment cloner un site Web avec Replit Agent en utilisant une URL ?",
      "answer": "Collez une URL publique dans LinkToPrompt, choisissez Reconstruire ou Copier la conception, copiez l'invite Markdown (et une capture d'écran pleine page facultative), collez-la dans Replit Agent dans votre projet Replit, puis itérez section par section avec les réponses de la liste de contrôle."
    },
    {
      "question": "Replit Agent peut-il simplement ouvrir l'URL en direct à la place ?",
      "answer": "Vous pouvez coller une URL dans le chat, mais les agents ont toujours besoin d'une description de page fiable. LinkToPrompt transforme une URL publique en un brief de démarque modifié (et une capture d'écran facultative) que vous pouvez réutiliser au fil des sessions."
    },
    {
      "question": "La capture d'écran doit-elle réussir ?",
      "answer": "Non. LinkToPrompt génère l'invite de texte même lorsque la capture d'écran n'est pas disponible. Joignez l'image lorsque vous l'avez ; sinon, continuez avec le texte et notez vous-même les lacunes visuelles."
    },
    {
      "question": "Quel mode LinkToPrompt dois-je utiliser pour Replit Agent ?",
      "answer": "Utilisez Rebuild pour la structure et les CTA ; Conception des jetons et de la hiérarchie visuelle. De nombreux workflows exécutent les deux et fusionnent les sections avant de les coller dans Replit Agent."
    },
    {
      "question": "Est-ce que LinkToPrompt est gratuit et ai-je besoin d'un compte ?",
      "answer": "LinkToPrompt est gratuit à utiliser dans le navigateur sans connexion. Il ne stocke pas les URL, les invites ou les captures d'écran côté serveur. Replit a ses propres exigences en matière de compte et de forfait : consultez la documentation de Replit pour connaître la disponibilité des agents sur votre forfait."
    },
    {
      "question": "Est-ce la même chose que copier la marque d’un autre site ?",
      "answer": "Non. Utilisez le flux de travail pour reconstruire la mise en page et la structure de votre propre projet ou pour l'apprentissage. Remplacez les logos, les marques déposées et les éléments distinctifs de la marque, sauf si vous en avez l'autorisation."
    },
    {
      "question": "Est-ce que cela fonctionnera sur un SPA lourd en JavaScript ?",
      "answer": "LinkToPrompt lit le HTML public et n'exécute pas entièrement la page JavaScript, les SPA peuvent donc l'extraire finement. Préférez une URL de marketing ou de documentation statique, ou ajoutez manuellement les régions manquantes avant de briefer Replit Agent."
    }
  ]
};

export default translation;
