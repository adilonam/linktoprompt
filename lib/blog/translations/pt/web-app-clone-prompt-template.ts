import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de clonagem de app web: modelo copiar e colar para clonar qualquer site",
  "description": "Um modelo reutilizável de prompt de clonagem de app web—objetivo, layout, componentes, tokens, stack, restrições—e como preenchê-lo a partir de uma URL com LinkToPrompt.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "O que um «clone prompt» realmente é",
      "paragraphs": [
        "Um **clone prompt** é um briefing estruturado que diz a uma ferramenta de codificação com IA o que reconstruir: objetivo, páginas ou seções, layout, componentes, design tokens, interações, stack tecnológico e restrições rígidas. Sem esse esqueleto, «clone este app web» costuma gerar um dashboard genérico—rótulos errados, métricas inventadas e cartões roxos padrão.",
        "Este guia oferece um **modelo de prompt de clonagem de app web para copiar e colar** reutilizável em qualquer página de referência pública. Preencha os espaços a partir de um site real com [LinkToPrompt](https://www.linktoprompt.com/) (ou [a ferramenta na página inicial](/#tool)): cole uma URL pública, gere um prompt de texto pronto para IA e, opcionalmente, baixe uma captura de tela de página inteira. Depois adapte o mesmo modelo preenchido para Cursor, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt, ChatGPT ou Claude.",
        "É intencionalmente diferente dos nossos playbooks por ferramenta. Para limites de arquivo e @-mentions no Cursor, veja [Como clonar um site com Cursor](/blog/clone-website-with-cursor). Para o modo agente do GitHub Copilot, veja [Como clonar um site com GitHub Copilot](/blog/clone-website-with-github-copilot). Para Claude Code ou Windsurf, veja [Como clonar um site com Claude Code](/blog/clone-website-with-claude-code). Para Windsurf ou Replit Agent, veja [Clonar um site com Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Para iteração de UI com várias ferramentas, veja [Prompt de clonagem de app web: copiar qualquer UI com IA](/blog/clone-web-app-ui-with-ai). Prefere desmontar a estrutura antes de preencher? Veja [Como fazer engenharia reversa de um site com IA](/blog/reverse-engineer-website-with-ai). Converter preview Lovable/Bolt/v0 em Next.js? Veja [Lovable.dev para Next.js: fluxo de prompts com IA](/blog/lovable-to-nextjs-prompt). Combine o modelo preenchido com [Engenharia de prompts para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools) e explore o [Blog](/blog)."
      ]
    },
    {
      "heading": "Copiar e colar: modelo de prompt de clonagem de app web",
      "paragraphs": [
        "Crie um `clone-prompt.md` (ou cole no chat) com estes **títulos exatos** em ordem. Substitua a orientação sob cada título por detalhes da sua página de referência. Modelos seguem títulos estáveis com mais confiabilidade do que prosa livre.",
        "**Goal** — Uma frase: qual tela você está reconstruindo e por quê (exemplo: reconstruir a página pública de preços como demo estática Next.js com dados fictícios).",
        "**Pages / sections (in order)** — Lista numerada de cima a baixo: rótulos de header/nav; hero (título, subtítulo, CTAs primária e secundária); cada faixa de conteúdo; colunas de rodapé que importam.",
        "**Layout** — Viewport alvo (por exemplo desktop-first em 1280px), grade ou largura máxima de conteúdo, hierarquia visual (primário vs secundário) e ritmo de espaçamento (por exemplo base de 8px).",
        "**Components** — Nomeie cada bloco com props ou campos, variantes, formas repetidas de card/lista e campos de formulário com dicas de validação e rótulos de envio.",
        "**Design tokens** — Valores hex primários e de destaque, cores de superfície, famílias de fonte por papel (display / body / mono), raio, bordas e notas de sombra.",
        "**Interactions** — Só o necessário (hover, modal, acordeão, abas). Liste não-objetivos ao lado (sem auth, sem API ao vivo, sem pagamentos).",
        "**Tech stack** — Framework, linguagem, estilo e gerenciador de pacotes desejados na saída.",
        "**Constraints** — Corresponder à ordem de seções e rótulos de CTA deste briefing; não inventar preços, depoimentos, avaliações ou métricas; apenas dados fictícios com fixtures nomeados; use sua própria marca—não distribua marcas de terceiros; termine com três a cinco checkboxes de aceitação verificáveis.",
        "Seções vazias convidam alucinações. Se um token ou interação for desconhecido, escreva «unknown — leave simple» em vez de apagar o título."
      ],
      "bullets": [
        "Objetivo primeiro: uma tela ou um fluxo por passagem de clonagem",
        "Seções listadas na ordem de rolagem vencem um vago «deixe parecido»",
        "Tokens e stack como linhas curtas que o modelo pode copiar em arquivos de tema",
        "Restrições e critérios de aceitação evitam refactors sem fim"
      ]
    },
    {
      "heading": "Preencha o modelo a partir de uma página real com LinkToPrompt",
      "paragraphs": [
        "Abra [/#tool](/#tool). Cole uma **URL pública http(s)** onde o texto importante apareça no HTML inicial—páginas de marketing e docs costumam extrair melhor que shells pesados só no cliente.",
        "Escolha **Rebuild this web app** quando precisar da ordem de seções, CTAs e regiões de componentes. Execute **Copy the design** na mesma URL para cores, tipografia e espaçamento. Defina a ferramenta alvo para o builder em que você colará (Cursor, v0, Lovable, Bolt, ChatGPT, Claude ou generic). Deixe a captura de página inteira opcional ativada se for anexar referência visual.",
        "Gere e depois **edite** o markdown antes de virar o preenchimento do modelo: corrija nomes de produto, remova ruído de mega-menu e marque regiões que vai pular. Mapeie a saída Rebuild em **Pages / sections**, **Layout**, **Components** e **Interactions**. Mapeie a saída Design em **Design tokens**. Escreva você mesmo **Goal**, **Tech stack** e **Constraints**—o extrator não conhece as regras do seu repositório.",
        "Baixe a captura quando aparecer e mantenha ao lado de `clone-prompt.md`. LinkToPrompt gera o prompt de texto com OpenAI a partir de HTML público; a captura é referência visual opcional e não é enviada à OpenAI pelo LinkToPrompt. Se a captura falhar, o **prompt de texto ainda funciona**—preencha lacunas visuais manualmente. Opções gratuitas de captura em [Captura de página inteira gratuita de qualquer URL](/blog/full-page-website-screenshot-free); por que o par importa em [Captura para prompt em reconstruções de sites](/blog/screenshot-to-prompt-website-rebuild)."
      ],
      "bullets": [
        "Uma URL de referência pública por primeira passagem de clonagem",
        "Rebuild para estrutura; Design para tokens; mescle manualmente no modelo",
        "Objetivo, stack e não-objetivos escritos por humanos",
        "Captura opcional; texto editado é a fonte da verdade para rótulos"
      ]
    },
    {
      "heading": "Adapte o modelo preenchido por ferramenta",
      "paragraphs": [
        "**Cursor:** Prefixe limites de arquivo (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Peça um plano curto e depois a implementação. @-mencione `clone-prompt.md` e anexe a captura quando o chat aceitar imagens. Prefira follow-ups cirúrgicos citando títulos do modelo. Detalhes: [clonar um site com Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Reduza às faixas de uma geração (hero + uma grade). Mantenha **Design tokens** no topo. Trate v0 como acelerador de layout; exporte para o repositório para polir responsive e a11y.",
        "**Lovable / Bolt:** Lidere com linguagem de produto de **Goal** e **Components** (nome da tela, campos, linhas fictícias). Cole o modelo completo preenchido, anexe a captura quando permitido e desative auth/pagamentos em **Constraints**. Passos: [site para Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**ChatGPT / Claude:** Use o modelo primeiro como contexto de análise ou reescrita («resumir IA», «rascunhar layout alternativo original») antes de pedir código. Exportações em modo contexto do LinkToPrompt combinam bem; veja [Site para prompt ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Em todas as ferramentas, separe **passagens de estrutura** de **passagens visuais**: primeiro ordem de seções e strings de CTA, depois espaçamento e cor contra a captura. Afine condições de parada com [Engenharia de prompts para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Direitos autorais e marcas: reconstrua seu próprio design",
      "paragraphs": [
        "Um clone prompt é ajuda para **aprender e prototipar**. Direitos autorais, marcas e trade dress ainda se aplicam a designs distintivos, logos, textos e ativos de marca. Não publique marcas, marketing palavra por palavra nem uma UI de produto confusamente similar de outra empresa como se fosse sua.",
        "Regra prática: use a referência para praticar layout e decomposição de componentes, depois **substitua a marca**—nome, logo, cores e tom—pelos seus antes de qualquer lançamento público ou para cliente. Prefira inventar cópia de seção original quando o exercício é «construir arquitetura de informação similar», não «reproduzir esta marca».",
        "LinkToPrompt não concede direitos sobre os sites que você busca. Ele só lê HTML público (com proteções SSRF), não executa totalmente páginas pesadas em JavaScript e não armazena URLs, prompts nem capturas no servidor. Respeite os termos do site de referência ao decidir o que reconstruir."
      ]
    },
    {
      "heading": "Checklist rápida antes de gerar no builder",
      "paragraphs": [
        "Confirme que o **Goal** do modelo nomeia uma tela. Confirme que **Pages / sections** correspondem à exportação LinkToPrompt limpa em ordem. Confirme que **Constraints** proíbem prova social inventada. Confirme que o stack tecnológico corresponde ao repositório que você abrirá.",
        "Se a extração parecer fraca, mude para URL pública mais estática ou adicione notas manuais—veja [Transformar um site em prompt de IA](/blog/turn-website-into-ai-prompt). Depois cole o clone prompt preenchido—não uma URL crua—na sua ferramenta de IA. Para lojas Bolt/Lovable, veja [Reconstruir loja online com Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Modo agente Copilot: [Clonar site com GitHub Copilot](/blog/clone-website-with-github-copilot). Condições de parada: [Engenharia de prompts para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Modelo preenchido salvo como arquivo reutilizável e comparável",
        "Captura salva ao lado quando disponível",
        "Checkboxes de aceitação sem subjetivo «ficou bonito»",
        "Plano de marca própria antes de lançamento público"
      ]
    }
  ],
  "faq": [
    {
      "question": "O que é um prompt de clonagem de app web?",
      "answer": "É um briefing estruturado—objetivo, seções, layout, componentes, design tokens, interações, stack e restrições—que uma ferramenta de codificação com IA pode seguir para reconstruir uma tela. Um modelo reutilizável mantém esses títulos consistentes entre projetos."
    },
    {
      "question": "Como preencho um clone prompt a partir de um site ao vivo?",
      "answer": "Cole uma URL pública no LinkToPrompt, use Rebuild (e opcionalmente Design), edite a exportação e mapeie seções e tokens no modelo. Adicione seu objetivo, stack e não-objetivos. Baixe a captura de página inteira opcional para referência visual."
    },
    {
      "question": "A captura de tela precisa funcionar?",
      "answer": "Não. LinkToPrompt gera o prompt de texto mesmo quando a captura não está disponível. Continue com o texto editado e anote lacunas visuais você mesmo."
    },
    {
      "question": "Posso usar o mesmo clone prompt no Cursor, v0, Lovable e Bolt?",
      "answer": "Sim. Mantenha o mesmo modelo preenchido como fonte da verdade. Adapte o preâmbulo: caminhos de arquivo para Cursor, faixas reduzidas para v0, linguagem de produto/tela para Lovable e Bolt."
    },
    {
      "question": "É legal clonar a UI de outro app web?",
      "answer": "Páginas públicas podem informar aprendizado e protótipos privados, mas direitos autorais, marcas e trade dress ainda se aplicam. Reconstrua com sua marca e não passe a identidade de outra empresa como sua sem permissão."
    }
  ]
};

export default translation;