import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Website to PRD: Prompt de Especificação de Produto para Construtores de IA",
  "description": "Website to PRD: transforme qualquer URL pública de aplicativo web em um prompt de especificação de produto com captura de tela opcional — histórias, requisitos e critérios de aceitação para construtores de IA.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Resposta curta: website to PRD a partir de uma URL pública",
      "paragraphs": [
        "Um fluxo de trabalho **website to PRD** transforma uma URL pública de aplicativo web ou marketing em um **prompt de especificação de produto** — declaração do problema, usuários, jobs-to-be-done, requisitos de tela, campos de dados e critérios de aceitação — antes de pedir a um construtor de IA para escrever código. Cole a URL no [LinkToPrompt](https://www.linktoprompt.com/) (ou na [ferramenta da página inicial](/#tool)), gere um prompt de texto pronto para IA mais uma **captura de tela opcional de página inteira**, e então reformule essa exportação em um PRD que o construtor possa executar. Se a captura falhar, o **prompt de texto ainda funciona**.",
        "Isso não é o mesmo que um briefing para reconstrução pixel a pixel. Guias de reconstrução congelam rótulos e layout para clonagem de UI; um PRD congela a **intenção do produto** — para quem é, o que deve funcionar e o que está fora do escopo — para que Cursor, Claude, Copilot, Lovable, Bolt ou v0 não inventem funcionalidades apenas a partir de uma captura de tela bonita.",
        "Comece com o básico da extração em [Como transformar um website em um prompt de IA](/blog/turn-website-into-ai-prompt). Prefere uma desmontagem da estrutura antes dos requisitos? Veja [Como reverter a engenharia de um website com IA](/blog/reverse-engineer-website-with-ai). Quando estiver pronto para codificar a UI, continue com [Clone de app web: copie qualquer UI com IA](/blog/clone-web-app-ui-with-ai), [Como clonar um website com Cursor](/blog/clone-website-with-cursor) ou [Website para prompt Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt). Disciplina de especificação após o PRD: [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Quando um prompt PRD supera um prompt de reconstrução",
      "paragraphs": [
        "Use um **prompt de especificação de produto** quando a página ao vivo for uma referência para *o que o produto faz*, não um design que você deve replicar pixel a pixel. Casos típicos: desmontagem competitiva para seu próprio roadmap, transformar um site de marketing de concorrente em histórias de backlog, ou briefing para um construtor de IA antes de escolher uma stack.",
        "Mantenha um prompt de reconstrução ou exportação de design quando a fidelidade do layout, CTAs e hierarquia visual for o objetivo — esses caminhos são abordados em [prompt para landing page para ferramentas de codificação IA](/blog/rebuild-landing-page-prompt) e [copiar cores e fontes de website com IA](/blog/copy-website-design-system-ai).",
        "Limites honestos do produto ainda se aplicam: LinkToPrompt lê apenas **HTML público**, não executa completamente apps pesados em JavaScript, e não armazena URLs, prompts ou capturas de tela no servidor. Prefira uma URL pública de marketing, preços ou documentação onde o texto apareça no documento inicial."
      ],
      "bullets": [
        "PRD primeiro: escopo incerto, muitos stakeholders ou reconstrução greenfield na sua marca",
        "Reconstrução primeiro: uma tela, combinar ordem de seções e rótulos de perto",
        "Design primeiro: tokens e papéis visuais sem linguagem completa de produto",
        "Sempre edite a exportação do LinkToPrompt antes de chamar de PRD"
      ]
    },
    {
      "heading": "Passo 1: Gere o briefing da página (+ captura de tela opcional)",
      "paragraphs": [
        "Abra [/#tool](/#tool). Cole uma **URL pública http(s)**. Escolha **Rebuild** quando quiser regiões, CTAs e rótulos parecidos com campos; escolha **Context** quando precisar principalmente de narrativa legível para pesquisa. Defina a ferramenta alvo para o construtor que você vai briefar em seguida (Cursor, Lovable, Bolt, v0, ChatGPT, Claude ou genérico).",
        "Gere, então revise o markdown: corrija nomes de produto, exclua linhas de rodapé/legal ruidosas e note regiões faltantes que foram renderizadas no cliente. Baixe a captura de tela opcional de página inteira quando aparecer — anexe-a depois como base visual, não como substituto dos requisitos. Capturas de tela não são enviadas para OpenAI pelo LinkToPrompt.",
        "Para um tour do produto fetch → extract → generate, veja [Como funciona](/how-it-works). Para alternativas gratuitas de captura, veja [Captura de tela gratuita de página inteira de website a partir de qualquer URL](/blog/full-page-website-screenshot-free)."
      ],
      "bullets": [
        "Uma URL / uma tela principal por primeira passagem do PRD",
        "Markdown editado é a fonte da verdade; o site ao vivo pode mudar amanhã",
        "Captura de tela opcional; prompt de texto é obrigatório para o esqueleto do PRD"
      ]
    },
    {
      "heading": "Passo 2: Reformule a exportação em um esqueleto de PRD",
      "paragraphs": [
        "Mantenha as seções do LinkToPrompt como **evidência**, depois reescreva o topo do documento como uma especificação de produto. Um esqueleto confiável se parece com isto:"
      ],
      "bullets": [
        "Problema: um parágrafo sobre a dor do usuário que a página implica",
        "Usuários & jobs: quem chega aqui e o que tenta concluir",
        "Dentro do escopo / fora do escopo: telas, autenticação, pagamentos, administração — seja explícito",
        "Requisitos funcionais: comportamentos numerados inferidos de CTAs, formulários e navegação",
        "Conteúdo & dados: campos, listas, estados vazios, apenas mocks",
        "Não funcionais: stack, acessibilidade, breakpoints responsivos que importam",
        "Critérios de aceitação: checklist vinculada ao prompt (sem métricas inventadas)",
        "Referência: markdown limpo do LinkToPrompt + nota opcional de anexo de captura de tela"
      ]
    },
    {
      "heading": "Passo 3: Escreva requisitos que construtores de IA possam executar",
      "paragraphs": [
        "Traduza a UI visível em **requisitos testáveis**, não impressões. “CTA primário inicia teste” vira “Rótulo do botão primário corresponde à string de referência; clique abre stub `/signup` com mock de sucesso.” Formulários viram listas de campos: nome, tipo, obrigatório, dica de validação.",
        "Proíba provas sociais inventadas: se a referência mostra depoimentos ou estatísticas que você não vai entregar, marque-os como **placeholders para substituir** ou **omitir na v1**. Nunca peça ao modelo para inventar avaliações, contagem de usuários ou prêmios.",
        "Nomeie arquivos ou limites de rotas quando o destino for um agente de codificação: `app/page.tsx`, `components/hero.tsx`, `lib/mock-data.ts`. Ferramentas focadas no construtor (Lovable, Bolt, v0) preferem linguagem de produto e nomes de tela em vez de caminhos de arquivo — veja [Website para prompt Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Para agentes IDE, salve o PRD como `docs/prd-reference.md` e mencione-o com @ no [Cursor](/blog/clone-website-with-cursor) ou [modo agente GitHub Copilot](/blog/clone-website-with-github-copilot). Exportando uma prévia final para App Router depois? Veja [Lovable.dev para Next.js: fluxo de prompt IA](/blog/lovable-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Bloco de prompt PRD de exemplo (preencha a partir da sua exportação)",
      "paragraphs": [
        "Após a limpeza, adicione um bloco curto como o seguinte, depois cole o corpo do LinkToPrompt sob um título `## Reference page extraction`:"
      ],
      "bullets": [
        "Objetivo: reconstruir esta única tela pública como nossa demo de produto com dados mock",
        "Usuários: visitante de primeira vez avaliando a oferta; job = entender valor e acionar o CTA primário",
        "Fora do escopo: autenticação, faturamento, APIs ao vivo, administração, navegação multipágina além dos links listados",
        "Stack: Next.js App Router, TypeScript, Tailwind (ou padrão do seu construtor)",
        "Aceitação: H1 e CTA primário correspondem às strings de referência; ordem das seções corresponde; sem estatísticas inventadas",
        "Visual: use a captura de tela opcional para espaçamento/peso apenas quando anexada"
      ]
    },
    {
      "heading": "Checklist de revisão antes de entregar para um construtor de IA",
      "paragraphs": [
        "Confirme que cada linha de aceitação corresponde a algo na extração limpa ou na sua própria voz de produto — não a métricas supostas de concorrentes. Confirme que não objetivos aparecem duas vezes: uma no cabeçalho do PRD e outra na primeira mensagem do chat para o construtor.",
        "Se a página for principalmente uma landing de conversão, mescle a estrutura de conversão do [Prompt para landing page para ferramentas de codificação IA](/blog/rebuild-landing-page-prompt). Se ainda precisar de um esqueleto de clone para preencher após o PRD, use [Prompt de clone de app web: um template copy-paste](/blog/web-app-clone-prompt-template).",
        "Condições de parada pertencem ao mesmo arquivo: o que significa “feito”, o que não refatorar e quais testes ou verificações manuais executar. Expanda essa camada com [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Fluxos de trabalho relacionados",
      "paragraphs": [
        "Visão geral da extração: [Como transformar um website em um prompt de IA](/blog/turn-website-into-ai-prompt). Desmontagem da estrutura: [Reverter engenharia de um website com IA](/blog/reverse-engineer-website-with-ai). Caminhos para clone de UI: [Clone de app web](/blog/clone-web-app-ui-with-ai), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini).",
        "Construtores: [Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt), [Lovable para Next.js](/blog/lovable-to-nextjs-prompt). Contexto de chat: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Capturas gratuitas: [Captura de tela de página inteira de website](/blog/full-page-website-screenshot-free). Navegue pelo [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "O que significa “website to PRD”?",
      "answer": "Significa transformar uma URL pública de website ou aplicativo web em um prompt no estilo de requisitos de produto — usuários, escopo, requisitos e critérios de aceitação — para que um construtor de IA possa implementar seu produto em vez de adivinhar apenas a partir de uma URL ou captura de tela."
    },
    {
      "question": "Como um prompt PRD é diferente de um prompt de reconstrução?",
      "answer": "Um prompt de reconstrução enfatiza regiões de layout, rótulos e hierarquia visual para clonar uma tela. Um prompt PRD enfatiza intenção do produto, escopo e requisitos testáveis. Frequentemente você começa da mesma exportação LinkToPrompt e reescreve o topo do documento."
    },
    {
      "question": "O LinkToPrompt gera um PRD final automaticamente?",
      "answer": "Não. Ele gera um briefing de página pronto para IA a partir do HTML público mais uma captura de tela opcional de página inteira. Você reformula esse briefing em seções de PRD e critérios de aceitação antes de entregar para um construtor."
    },
    {
      "question": "Preciso da captura de tela para o fluxo website-to-PRD?",
      "answer": "Não. O prompt de texto é suficiente para rascunhar requisitos. Anexe a captura de tela opcional quando quiser base visual para espaçamento e hierarquia. Se a captura falhar, continue com o prompt de texto."
    },
    {
      "question": "Qual modo do LinkToPrompt devo usar para um PRD?",
      "answer": "Use Rebuild quando CTAs, formulários e estrutura de seções importarem para os requisitos. Use Context quando precisar principalmente de narrativa legível da página para pesquisa. Muitas equipes executam Rebuild uma vez e depois editam a exportação em cabeçalhos de PRD."
    },
    {
      "question": "Posso usar isso para dashboards de produto autenticados?",
      "answer": "LinkToPrompt só busca HTML público. Para apps que exigem login, use uma URL pública de marketing ou documentação, ou cole as regiões faltantes no PRD você mesmo."
    },
    {
      "question": "A IA vai inventar métricas ou depoimentos no PRD?",
      "answer": "Pode inventar, a menos que você proíba. Declare que estatísticas, prêmios e citações devem vir da referência limpa ou do seu próprio texto aprovado — e delete tudo que for inventado durante a revisão."
    }
  ]
};

export default translation;
