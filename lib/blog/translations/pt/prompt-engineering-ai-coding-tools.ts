import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Engenharia de Prompt para Ferramentas de Codificação com IA",
  "description": "Resposta curta: especificações vencem vibes—escopo, stack, não objetivos e aceitação binária para Cursor, v0, Lovable, Bolt—especialmente após uma exportação do LinkToPrompt.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "Resposta curta: especificações vencem vibes para agentes de codificação",
      "paragraphs": [
        "**Resposta curta:** Engenharia de prompt para ferramentas de codificação com IA é **disciplina de especificação**—não frases inteligentes. Congele uma tela (ou uma rota), nomeie o stack, liste não objetivos e escreva critérios de aceitação binários. Prompts vagos geram demos que inventam autenticação, bancos de dados e textos. Comece de um briefing de página congelada no [LinkToPrompt](https://www.linktoprompt.com/en) quando tiver uma URL de referência, depois adicione restrições de engenharia por cima.",
        "Checklist rápido antes de colar no Cursor, v0, Lovable, Bolt, Claude Code ou Copilot:"
      ],
      "bullets": [
        "Um resultado principal voltado ao usuário (uma tela ou uma rota API)",
        "Linha de stack congelada: framework, linguagem, estilização, gerenciador de pacotes",
        "Não objetivos listados tão proeminentemente quanto objetivos (sem autenticação, sem pagamentos, dados simulados)",
        "Critérios de aceitação binários (“H1 corresponde à string S,” “CTA rola para #pricing”)",
        "Texto de referência normativo vs informativo claramente rotulado",
        "Condição de parada: não adicionar rotas ou funcionalidades além da lista de critérios de aceitação"
      ]
    },
    {
      "heading": "Onde o LinkToPrompt se encaixa no prompt",
      "paragraphs": [
        "Quando sua especificação inclui uma página de referência, gere a estrutura com [LinkToPrompt](https://www.linktoprompt.com/en) em [/#tool](/#tool) antes de adicionar requisitos de engenharia. A exportação é entrada, não o prompt completo. Prefere uma camada de especificação de produto primeiro? Veja [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). Artigos sobre [transformar um site em prompt de IA](/blog/turn-website-into-ai-prompt), [prompt clone Cursor](/blog/clone-website-with-cursor), [clonagem com GitHub Copilot](/blog/clone-website-with-github-copilot), [clonagem com Claude Code ou Windsurf](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [clonagem com Gemini](/blog/clone-website-with-gemini), [copiar qualquer UI / clone de app web](/blog/clone-web-app-ui-with-ai) e [redesenhar seu site com IA](/blog/redesign-website-with-ai-prompt) cobrem essa etapa inicial. Para um esqueleto de clone reutilizável, veja [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Para capturas gratuitas de página inteira, veja [Screenshot my website free](/blog/full-page-website-screenshot-free). Exportando uma prévia Lovable/Bolt/v0 para App Router? Veja [Lovable.dev to Next.js conversion prompt](/blog/lovable-to-nextjs-prompt).",
        "Este checklist se aplica a todas as ferramentas. Adapte o tom para o chat orientado a arquivos do Cursor, Claude Code, Windsurf Cascade, Gemini / Google AI Studio ou os loops de componentes do v0, mas mantenha o mesmo esqueleto. Mais guias estão listados no [Blog](/blog)."
      ]
    },
    {
      "heading": "Ambiente e comandos",
      "paragraphs": [
        "Especifique **gerenciador de pacotes** e comando de desenvolvimento: `pnpm dev` na porta 3000, não um ambíguo `npm start`. Agentes erram ao adivinhar e você perde tempo conciliando lockfiles.",
        "Versões do Node fixas importam para módulos nativos. Uma linha (`engines.node`) no prompt previne incompatibilidades ESM/CJS em templates antigos.",
        "Se o repositório já existe, aponte para caminhos que não devem mudar versus diretórios greenfield que o agente pode criar. Erros de limite sobrescrevem configuração de produção."
      ]
    },
    {
      "heading": "A regra do escopo de uma tela",
      "paragraphs": [
        "Limite o primeiro prompt a **uma tela ou uma rota API** mais tipos compartilhados. “Construa todo o SaaS” convida a bancos de dados fantasiosos e páginas de configurações meio implementadas.",
        "Declare o stack na primeira linha: framework, versão da linguagem, estilização e test runner se houver. Ambiguidade aqui causa retrabalho quando o agente escolhe padrões que você não usa.",
        "Liste **não objetivos** tão proeminentemente quanto objetivos: sem pagamentos, sem verificação de e-mail, sem RBAC admin. Agentes adicionam isso a menos que proibido."
      ],
      "bullets": [
        "Um resultado principal voltado ao usuário por prompt",
        "Escolhas de dependência congeladas",
        "Não objetivos enumerados",
        "Apenas dados simulados a menos que backend esteja no escopo"
      ]
    },
    {
      "heading": "Conteúdo de referência sem ambiguidade",
      "paragraphs": [
        "Cole a saída do LinkToPrompt sob um título claro. Diga ao agente quais partes são **normativas** (strings exatas de CTA, ordem de navegação) versus **informativas** (legalidades do rodapé que você substituirá).",
        "Se o site for pesado em JS e a extração for fraca, diga isso e forneça as seções faltantes manualmente. Honestidade sobre lacunas vence invenção silenciosa.",
        "Para estrutura de marketing, alinhe com práticas do [rebuild landing page prompt](/blog/rebuild-landing-page-prompt): mapa de conversão, critérios de aceitação, regras responsivas.",
        "Para tokens visuais, anexe um curto trecho de Design ou siga [copy website design system](/blog/copy-website-design-system-ai) para que cor e tipografia não fiquem soltos dos componentes."
      ]
    },
    {
      "heading": "Critérios de aceitação que desenvolvedores podem verificar",
      "paragraphs": [
        "Escreva critérios como **checagens binárias**: “Clicar em ‘Start trial’ rola para `#pricing`,” “`/api/health` retorna JSON 200,” “Sidebar mostra cinco labels que correspondem à referência.” Evite “parece polido.”",
        "Inclua checagens de **acessibilidade** quando relevantes: foco visível, labels de formulário, ordem de títulos. Agentes ignoram a11y a menos que solicitado.",
        "Adicione **condições de parada**: “Pare quando todos AC-1–AC-8 passarem; não adicione novas rotas.” Reduz escopo em threads longas.",
        "Para cópia de produto com muita pesquisa, rode o modo Contexto primeiro usando [ChatGPT and Claude page context](/blog/website-to-prompt-chatgpt-claude), depois codifique a partir das conclusões—não da memória de paráfrase do chat."
      ]
    },
    {
      "heading": "Protocolo de iteração",
      "paragraphs": [
        "Follow-ups devem referenciar **arquivos e IDs de critérios**, não reescrever toda a especificação. “Em `hero.tsx`, defina H1 para string S da referência” vence “conserte o hero.”",
        "Quando o agente se desviar, cole o menor diff que o reoriente: três restrições em bullets, não um romance.",
        "Após duas tentativas falhas no mesmo critério, divida a tarefa (passagem de layout, depois passagem de estilo) ou reduza o escopo da referência para uma seção.",
        "Mantenha o prompt mestre no git. LinkToPrompt não armazena gerações para você; controle de versão é seu rastro de auditoria."
      ]
    },
    {
      "heading": "Expectativas de tratamento de erros e logs",
      "paragraphs": [
        "Diga ao agente como falhas devem aparecer: toast, banner inline ou console silencioso só em dev. Comportamento indefinido vira diálogos `alert()` ou catches engolidos.",
        "Para rotas API no escopo, especifique códigos de status e formatos JSON de erro. “Retorne 400 com `{ error: string }`” é suficiente para v1.",
        "Política de logs importa em times: nada de PII em logs de console, flags de recurso desligadas em caminhos de produção a menos que solicitado."
      ]
    },
    {
      "heading": "Padrões de segurança a explicitar",
      "paragraphs": [
        "Se autenticação estiver fora do escopo, diga **sem cookies de sessão, sem middleware JWT**. Agentes adicionam templates NextAuth mesmo assim a menos que bloqueado.",
        "Sanitize ou rejeite inputs HTML do usuário em formulários que você pedir. XSS em formulários demo ainda é entregue em repositórios que viram produção.",
        "Quando a página de referência inclui embeds de terceiros, padrão para componentes placeholder até revisar CSP e impacto de privacidade.",
        "Segredos nunca pertencem a prompts. LinkToPrompt busca páginas públicas apenas; se vir chaves API em comentários HTML após extração, apague antes de colar em qualquer lugar."
      ]
    },
    {
      "heading": "Documentação que o próximo humano precisa",
      "paragraphs": [
        "Peça uma seção curta `README`: como rodar, onde ficam dados simulados, quais critérios de aceitação foram satisfeitos e quais foram adiados.",
        "Solicite comentários só onde regras de negócio são não óbvias—limites de taxa, flags de recurso ou desvios intencionais da referência.",
        "Se o agente gerar notas estilo ADR, mantenha-as em `docs/` com links para o hash markdown salvo do LinkToPrompt ou commit."
      ],
      "bullets": [
        "README com instruções de execução e limites de escopo",
        "Lista de lacunas conhecidas versus referência",
        "Ponteiro para prompt regenerado quando URL mudar",
        "Sem métricas fabricadas na UI demo"
      ]
    },
    {
      "heading": "Lembretes específicos para ferramentas",
      "paragraphs": [
        "**Cursor**: nomeie arquivos, solicite planos, use @-files para o markdown de referência salvo. Prefira diffs incrementais.",
        "**v0**: reduza a referência a um grupo de componentes; itere visualmente com suas capturas locais de pré-visualização.",
        "**Lovable / Bolt**: defina uma tabela mock e linhas seed; rejeite scaffolding de autenticação a menos que solicitado. Para passos prontos para colar de uma URL ao vivo, veja [website to Lovable, Bolt or v0 prompts](/blog/website-to-lovable-bolt-v0-prompt).",
        "Independentemente da ferramenta, divulgue limites da extração de URL: HTML público apenas, sites JS incompletos, URLs não armazenadas no LinkToPrompt.",
        "Engenharia de prompt não é enganar o modelo—é remover graus de liberdade para que a solução certa seja a mais fácil de gerar."
      ]
    },
    {
      "heading": "Quando regenerar a exportação do LinkToPrompt",
      "paragraphs": [
        "Regenerar quando o site público mudar texto significativo, navegação ou preços. Editar markdown desatualizado no repositório enquanto a página ao vivo mudou é como times entregam CTAs desencontrados.",
        "Regenerar ao mudar modos: a mesma URL em modo Design versus modo Rebuild responde perguntas diferentes. Não entregue um extrato Design para um agente esperando layout de arquivos.",
        "Após regenerar, faça diff contra o markdown anterior no git e atualize critérios de aceitação se contagem de seções ou labels mudou.",
        "Se a qualidade da extração caiu porque o site migrou para renderização cliente, troque para uma URL estática de docs ou marketing antes de gastar sessão de codificação em estrutura vazia."
      ]
    }
  ],
  "faq": [
    {
      "question": "Qual o tamanho ideal de um prompt de codificação?",
      "answer": "Grande o suficiente para remover ambiguidade, curto o suficiente para manter. Páginas de referência pertencem a arquivo anexo ou seção recolhida, não repetidas em toda mensagem."
    },
    {
      "question": "Devo pedir para o modelo planejar primeiro?",
      "answer": "Sim para trabalho multi-arquivo. Revise o plano contra os critérios de aceitação antes de aprovar a implementação."
    },
    {
      "question": "E se o agente ignorar os não objetivos?",
      "answer": "Reforce os não objetivos no follow-up com “não adicione X.” Delete arquivos indesejados em vez de debater no chat."
    },
    {
      "question": "Preciso de testes em todo prompt?",
      "answer": "Inclua testes quando o comportamento for fácil de regredir: roteamento, contratos API, validação de formulário. Pule para clones puramente estáticos de marketing."
    },
    {
      "question": "Posso reutilizar uma exportação LinkToPrompt em vários projetos?",
      "answer": "Sim, mas re-verifique a página ao vivo periodicamente e atualize tokens quando o site de referência mudar."
    }
  ]
};

export default translation;
