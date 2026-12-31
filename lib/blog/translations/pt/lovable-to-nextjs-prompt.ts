import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de conversão de Lovable.dev para Next.js",
  "description": "Prompt de conversão Lovable.dev para Next.js a partir de uma URL pública de preview: Markdown pronto para IA + captura de página inteira opcional, depois scaffold App Router no Cursor.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Resposta curta: prompt de conversão Lovable.dev para Next.js a partir de uma URL pública",
      "paragraphs": [
        "**Resposta curta:** Um **prompt de conversão Lovable.dev para Next.js** (mesma ideia para **prompt de conversão Lovable para Next.js**, ou Bolt/v0) começa colando a **URL pública da pré-visualização implantada** em [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)). Você obtém Markdown pronto para IA que descreve a página visível, mais uma **captura de tela de página inteira opcional**. Cole esse briefing no Cursor, Claude Code ou outro agente e peça um scaffold **Next.js App Router** + Tailwind.",
        "Isto não é um exportador do código-fonte Lovable/Bolt/v0. O LinkToPrompt lê **HTML público**, monta um briefing estruturado e deixa a geração de código ao seu agente. Se a captura não estiver disponível, o **prompt de texto ainda funciona**. Guia irmão Bolt: [Bolt.new para Next.js](/blog/bolt-to-nextjs-prompt).",
        "No sentido inverso—alimentar uma URL de concorrente ou marketing no Lovable/Bolt/v0—veja [Site para prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Para hábitos de arquivos no Cursor: [Prompt de clone no Cursor](/blog/clone-website-with-cursor). Prefere chat Gemini ou AI Studio em vez de agente no IDE? Veja [Clonar um site com Gemini](/blog/clone-website-with-gemini). Disciplina de especificação após a exportação: [Engenharia de prompts para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools). Modernizar primeiro o seu site ao vivo? Veja [Redesenhe seu site com IA](/blog/redesign-website-with-ai-prompt). Esqueleto reutilizável: [Prompt de clone de app web: modelo copiar e colar](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Quando este fluxo ajuda",
      "paragraphs": [
        "Equipes costumam prototipar no Lovable, Bolt ou v0 e depois querem um **repositório próprio**: rotas do App Router, componentes compartilhados, CI e controle de deploy na Vercel ou em outro lugar. Botões de exportação e «baixar código» variam por construtor e plano; um **prompt congelado em forma de página** ainda ajuda mesmo quando você já tem alguns arquivos gerados.",
        "Use este caminho quando importa **corresponder à pré-visualização ao vivo**—ordem das seções, rótulos, CTAs e pistas de layout—dentro de uma base Next.js nova ou existente. Pule se você só precisa de uma demo pontual que fique no construtor."
      ],
      "bullets": [
        "Você tem uma URL pública de pré-visualização Lovable/Bolt/v0",
        "Quer Next.js App Router + Tailwind como stack alvo",
        "Vai editar o prompt antes de pedir a um agente que escreva arquivos",
        "Aceita que backends, auth e lógica JS oculta ficam fora do escopo"
      ]
    },
    {
      "heading": "Passo a passo: da URL implantada ao scaffold Next.js",
      "paragraphs": [
        "**1. Publique ou abra a pré-visualização.** Use uma URL http(s) pública onde o copy importante apareça sem login. Workspaces privados e localhost estão fora do escopo do LinkToPrompt.",
        "**2. Gere o prompt.** Abra [/#tool](/#tool), cole a URL, escolha **Reconstruir este aplicativo web**, defina a ferramenta alvo como **Cursor** (ou **generic**) e mantenha a captura opcional ativa se for anexar imagem. Gere e revise o markdown por copy do hero ausente, rótulos de nav errados ou footers ruidosos.",
        "**3. Edite para Next.js.** Antepõe um bloco curto de stack: «Next.js App Router, TypeScript, Tailwind CSS. Crie `app/page.tsx` e componentes focados em `components/`. Apenas dados mock; sem auth; sem APIs ao vivo.» Mantenha nomes de componentes funcionais (`Hero`, `PricingCard`) e liste não objetivos explicitamente.",
        "**4. Scaffold no seu agente.** No Cursor ou Claude Code, crie ou abra um repositório vazio Next.js App Router. Cole o prompt limpo (e anexe a captura quando a ferramenta aceitar imagens). Peça um plano primeiro: rotas, componentes e fixtures mock—depois a implementação.",
        "**5. Itere com diffs.** Compare rótulos de nav e verbos de CTA ao prompt. Responda com discrepâncias de checklist («Grade de recursos tem três cards, não quatro») em vez de «deixe mais parecido». Estrutura primeiro; polimento visual depois contra a captura."
      ],
      "bullets": [
        "Uma tela ou landing por primeira passagem",
        "Markdown editado no repositório (por exemplo `reference/lovable-preview.md`)",
        "Captura opcional; prompt de texto é obrigatório",
        "Critérios de aceitação antes de passadas de polimento"
      ]
    },
    {
      "heading": "Estrutura de prompt de exemplo (após LinkToPrompt)",
      "paragraphs": [
        "Depois de gerar e enxugar a exportação, busque um briefing que o agente possa @-mencionar como um único arquivo. Forma prática:"
      ],
      "bullets": [
        "Objetivo: Reconstruir esta pré-visualização pública como Next.js App Router + Tailwind; apenas dados mock",
        "Stack: TypeScript, diretório app/, server components por padrão, client só onde necessário",
        "Não objetivos: auth, pagamentos, APIs reais, CMS, animação pixel-perfect",
        "Referência: cole as seções de rebuild do LinkToPrompt (nav, hero, faixas, CTAs, footer)",
        "Tokens: cores primária/secundária e famílias de fonte se presentes; senão anote desconhecidos",
        "Aceitação: ordem das seções confere; strings do H1 e CTA principal conferem; sem estatísticas inventadas"
      ]
    },
    {
      "heading": "Manter componentes e Tailwind sensatos",
      "paragraphs": [
        "Peça ao agente para **mapear regiões a componentes** antes de despejar um único `page.tsx` enorme. Header, hero, grade de recursos, pricing, FAQ e footer merecem cada um um arquivo. Botões e cards compartilhados vão em `components/ui` ou similar.",
        "Prefira **Tailwind utilitário** que espelhe pistas de espaçamento do prompt e da captura em vez de inventar um segundo design system. Se precisar de tokens extraídos com mais cuidado, rode o modo Design na mesma URL e cole só o bloco cor/tipo—veja [Copiar o design system de um site com IA](/blog/copy-website-design-system-ai).",
        "Quando o construtor usou layouts de card genéricos, nomeie props a partir das strings de referência (`title`, `description`, `ctaLabel`) para classes Tailwind ficarem ligadas a conteúdo real, não latim placeholder esquecido depois."
      ]
    },
    {
      "heading": "Limites honestos",
      "paragraphs": [
        "O LinkToPrompt descreve a **página pública visível**. **Não** exporta código-fonte do projeto Lovable/Bolt/v0, server actions, esquemas de banco ou config proprietária do construtor. **Não** executa totalmente shells pesados em JS; SPAs podem extrair pouco—prefira URL de marketing ou docs, ou adicione regiões faltantes manualmente.",
        "A captura de página inteira opcional é só ancoragem visual. Capturas **não** são enviadas à OpenAI pelo LinkToPrompt; a OpenAI processa o HTML extraído para o prompt de texto. O LinkToPrompt não armazena URLs, prompts nem capturas no servidor.",
        "Direitos autorais, marcas e trade dress ainda se aplicam. Reconstrua com sua própria identidade de produto, salvo direitos sobre a UI e o copy de referência."
      ]
    },
    {
      "heading": "Fluxos relacionados",
      "paragraphs": [
        "Comece a conversão em [a ferramenta da página inicial](/#tool). Passos de colagem focados no construtor: [Prompt Lovable, Bolt e v0 a partir de qualquer site](/blog/website-to-lovable-bolt-v0-prompt). Clone de UI multi-ferramenta: [Prompt de clone de app web: copie qualquer UI com IA](/blog/clone-web-app-ui-with-ai).",
        "Caminhos com agentes: [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Disciplina de spec: [Engenharia de prompts para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools). Análise de estrutura: [Como fazer engenharia reversa de um site com IA](/blog/reverse-engineer-website-with-ai). Navegue o [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "O que é um prompt de conversão Lovable.dev para Next.js?",
      "answer": "É um briefing em Markdown pronto para IA de uma página de pré-visualização pública Lovable (ou Bolt/v0)—gerado colando a URL ao vivo no LinkToPrompt—mais captura de página inteira opcional. Você cola esse briefing no Cursor ou outro agente e pede scaffold Next.js App Router + Tailwind. Não é download do código-fonte privado do construtor."
    },
    {
      "question": "Como obtenho um prompt de conversão Lovable para Next.js?",
      "answer": "Publique ou abra a URL de pré-visualização pública, cole no LinkToPrompt em modo Rebuild, baixe ou copie o Markdown, antepõe linha de stack Next.js App Router + TypeScript + Tailwind, cole no Cursor (ou Claude Code) e peça um plano antes dos arquivos."
    },
    {
      "question": "O LinkToPrompt pode exportar meu código-fonte Lovable ou Bolt?",
      "answer": "Não. Ele busca HTML público e gera um prompt de texto pronto para IA (mais captura de página inteira opcional). Seu agente de codificação usa esse briefing para scaffold Next.js—não recebe os arquivos privados do projeto do construtor."
    },
    {
      "question": "A captura precisa funcionar para converter para Next.js?",
      "answer": "Não. O prompt de texto é gerado sozinho. Anexe a captura de página inteira quando disponível para espaçamento e peso visual; se a captura falhar, continue com o markdown e anote você as lacunas visuais."
    },
    {
      "question": "Qual modo do LinkToPrompt devo usar?",
      "answer": "Use Rebuild para estrutura de seções, CTAs e regiões de componentes voltadas ao Next.js. Use Design quando precisar sobretudo de cores, tipo e espaçamento. Muitas conversões rodam Rebuild primeiro e depois colam um trecho curto de Design para tokens."
    },
    {
      "question": "Isso recria auth, bancos de dados ou rotas de API do Lovable?",
      "answer": "Não. O prompt descreve o que é visível na página pública. Liste não objetivos (sem auth, apenas dados mock) para o agente não inventar meio backend. Conecte dados reais numa passagem posterior."
    },
    {
      "question": "Funciona também para pré-visualizações Bolt.new e v0?",
      "answer": "Sim. Qualquer URL pública de pré-visualização pode ser colada da mesma forma. Defina Next.js App Router como stack alvo no prompt editado, independentemente de qual construtor hospedou a pré-visualização."
    }
  ]
};

export default translation;
