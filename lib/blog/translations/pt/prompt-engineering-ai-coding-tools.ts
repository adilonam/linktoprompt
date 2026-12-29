import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Engenharia de Prompt para Ferramentas de Codificação de IA",
  "description": "Resposta curta: especificações superam vibrações—escopo, stack, não-objetivos e aceitação binária para Cursor, v0, Lovable, Bolt—especialmente após uma exportação do LinkToPrompt.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "Resposta curta: especificações superam vibrações para agentes de codificação",
      "paragraphs": [
        "**Resposta curta:** A engenharia de prompt para ferramentas de codificação de IA é uma **disciplina de especificação**—não palavras engenhosas. Congele uma tela (ou uma rota), nomeie a stack, liste os não-objetivos e escreva verificações de aceitação binária. Prompts vagos geram demonstrações que inventam autenticação, bancos de dados e cópias. Comece a partir de um resumo de página congelada em [LinkToPrompt](https://www.linktoprompt.com/en) quando você tiver uma URL de referência, depois adicione restrições de engenharia por cima.",
        "Lista rápida antes de colar no Cursor, v0, Lovable, Bolt, Claude Code ou Copilot:"
      ],
      "bullets": [
        "Um resultado principal voltado para o usuário (uma tela ou uma rota de API)",
        "Linha de stack congelada: framework, linguagem, estilo, gerenciador de pacotes",
        "Não-objetivos listados de forma tão proeminente quanto os objetivos (sem autenticação, sem pagamentos, dados fictícios)",
        "Critérios de aceitação binária (“H1 corresponde à string S”, “CTA rola para #pricing”)",
        "Texto de referência normativo vs informativo rotulado claramente",
        "Condição de parada: não adicione rotas ou recursos além da lista de AC"
      ]
    },
    {
      "heading": "Onde o LinkToPrompt se encaixa no prompt",
      "paragraphs": [
        "Quando sua especificação inclui uma página de referência, gere a estrutura com [LinkToPrompt](https://www.linktoprompt.com/en) em [/#tool](/#tool) antes de adicionar requisitos de engenharia. A exportação é a entrada, não o prompt completo. Prefere uma camada de especificação de produto primeiro? Veja [Website to PRD: prompt de especificação de produto para construtores de IA](/blog/website-to-prd-prompt). Artigos sobre [transformar um site em um prompt de IA](/blog/turn-website-into-ai-prompt), [prompt de clone do Cursor](/blog/clone-website-with-cursor), [clonagem com GitHub Copilot](/blog/clone-website-with-github-copilot), [clonagem com Claude Code ou Windsurf](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [clonagem com Gemini](/blog/clone-website-with-gemini), [copiar qualquer UI / clone de aplicativo web](/blog/clone-web-app-ui-with-ai), e [redesenhar seu site com IA](/blog/redesign-website-with-ai-prompt) cobrem esse passo upstream. Para um esqueleto de clone reutilizável, veja [Web app clone prompt: um template para copiar e colar](/blog/web-app-clone-prompt-template). Para capturas de tela de página inteira gratuitas, veja [Screenshot my website free](/blog/full-page-website-screenshot-free). Exportando uma prévia do Lovable/Bolt/v0 para o App Router? Veja [Lovable.dev para Next.js prompt de conversão](/blog/lovable-to-nextjs-prompt).",
        "Esta lista de verificação se aplica a todas as ferramentas. Adapte o tom para o chat orientado a arquivos do Cursor, Claude Code, Windsurf Cascade, Gemini / Google AI Studio, ou loops de componentes do v0, mas mantenha o mesmo esqueleto. Mais guias estão listadas no [Blog](/blog)."
      ]
    },
    {
      "heading": "Ambiente e comandos",
      "paragraphs": [
        "Especifique **gerenciador de pacotes** e comando de desenvolvimento: `pnpm dev` na porta 3000, não um ambíguo `npm start`. Agentes adivinham errado e você perde tempo reconciliando arquivos de bloqueio.",
        "Os pinos da versão do Node importam para módulos nativos. Uma linha (`engines.node`) no prompt evita incompatibilidades ESM/CJS em templates mais antigos.",
        "Se o repositório já existir, aponte para caminhos que não devem mudar em comparação com diretórios greenfield que o agente pode criar. Erros de limite sobrescrevem a configuração de produção."
      ]
    },
    {
      "heading": "A regra do escopo de uma tela",
      "paragraphs": [
        "Limite o primeiro prompt a **uma tela ou uma rota de API** mais tipos compartilhados. “Construa todo o SaaS” convida a bancos de dados fantasiosos e páginas de configurações meio implementadas.",
        "Declare a stack na linha um: framework, versão da linguagem, estilo e runner de teste, se houver. Ambiguidade aqui causa retrabalho quando o agente escolhe padrões que você não usa.",
        "Liste **não-objetivos** de forma tão proeminente quanto os objetivos: sem pagamentos, sem verificação de e-mail, sem RBAC de administrador. Agentes adicionam isso a menos que seja proibido."
      ],
      "bullets": [
        "Um resultado principal voltado para o usuário por prompt",
        "Escolhas de dependência congeladas",
        "Não-objetivos enumerados",
        "Dados fictícios apenas, a menos que o backend esteja em escopo"
      ]
    },
    {
      "heading": "Conteúdo de referência sem ambiguidade",
      "paragraphs": [
        "Cole a saída do LinkToPrompt sob um título claro. Diga ao agente quais partes são **normativas** (strings exatas de CTA, ordem de navegação) versus **informativas** (legalese do rodapé que você substituirá).",
        "Se o site era pesado em JS e a extração é fina, diga isso e forneça as seções que estão faltando manualmente. Honestidade sobre lacunas supera invenções silenciosas.",
        "Para estrutura de marketing, alinhe-se com práticas de [reconstruir prompt de página de destino](/blog/rebuild-landing-page-prompt): mapa de conversão, critérios de aceitação, regras responsivas.",
        "Para tokens visuais, anexe um breve trecho de Design ou siga [copiar sistema de design de site](/blog/copy-website-design-system-ai) para que cor e tipo não flutuem livres de componentes."
      ]
    },
    {
      "heading": "Critérios de aceitação que os desenvolvedores podem verificar",
      "paragraphs": [
        "Escreva critérios como **verificações binárias**: “Clicar em ‘Iniciar teste’ rola para `#pricing`,” “`/api/health` retorna 200 JSON,” “Barra lateral mostra cinco rótulos correspondendo à referência.” Evite “parece polido.”",
        "Inclua verificações de **acessibilidade** quando relevante: foco visível, rótulos de formulário, ordem de cabeçalhos. Agentes pulam a11y a menos que solicitado.",
        "Adicione **condições de parada**: “Pare quando todos os AC-1–AC-8 passarem; não adicione novas rotas.” Reduz a expansão de escopo em longas conversas.",
        "Para cópia de produto pesada em pesquisa, execute o modo Contexto primeiro usando [ChatGPT e contexto de página do Claude](/blog/website-to-prompt-chatgpt-claude), depois codifique a partir das conclusões—não da memória de paráfrase do chat."
      ]
    },
    {
      "heading": "Protocolo de iteração",
      "paragraphs": [
        "Os acompanhamentos devem referenciar **arquivos e IDs de critérios**, não reescrever toda a especificação. “Em `hero.tsx`, defina H1 como a string S da referência” é melhor do que “corrija o herói.”",
        "Quando o agente se desvia, cole a menor diferença que o reancla: três restrições em bullet, não um romance.",
        "Após duas tentativas falhadas no mesmo critério, divida a tarefa (passagem de layout, depois passagem de estilo) ou reduza o escopo de referência para uma seção.",
        "Mantenha o prompt mestre no git. O LinkToPrompt não armazena gerações para você; o controle de versão é sua trilha de auditoria."
      ]
    },
    {
      "heading": "Tratamento de erros e expectativas de registro",
      "paragraphs": [
        "Diga ao agente como as falhas devem surgir: toast, banner inline ou console silencioso apenas em desenvolvimento. Comportamento indefinido se torna diálogos `alert()` ou capturas engolidas.",
        "Para rotas de API em escopo, especifique códigos de status e formatos de erro JSON. “Retornar 400 com `{ error: string }`” é suficiente para v1.",
        "A política de registro importa em equipes: sem PII em logs de console, flags de recursos desligadas em caminhos de produção, a menos que solicitado."
      ]
    },
    {
      "heading": "Padrões de segurança a serem especificados",
      "paragraphs": [
        "Se a autenticação estiver fora de escopo, diga **sem cookies de sessão, sem middleware JWT**. Agentes adicionam templates do NextAuth de qualquer forma, a menos que bloqueados.",
        "Sanitize ou rejeite entradas HTML de usuários em formulários que você realmente pede. XSS em formulários de demonstração ainda é enviado em repositórios que se tornam produção.",
        "Quando a página de referência incluir embeds de terceiros, padrão para componentes de espaço reservado até que você revise o CSP e o impacto na privacidade.",
        "Segredos nunca pertencem a prompts. O LinkToPrompt busca apenas páginas públicas; se você ver chaves de API em comentários HTML após a extração, exclua-as antes de colar em qualquer lugar."
      ]
    },
    {
      "heading": "Documentação que o próximo humano precisa",
      "paragraphs": [
        "Peça uma seção curta de `README`: como executar, onde os dados fictícios estão, quais critérios de aceitação foram satisfeitos e quais foram adiados.",
        "Solicite comentários apenas onde as regras de negócios não são óbvias—limites de taxa, flags de recursos ou desvios intencionais da referência.",
        "Se o agente gerar notas no estilo ADR, mantenha-as em `docs/` com links para o hash markdown salvo do LinkToPrompt ou commit."
      ],
      "bullets": [
        "README com instruções de execução e limites de escopo",
        "Lista de lacunas conhecidas em comparação com a referência",
        "Ponteiro para o prompt regenerado quando a URL mudar",
        "Sem métricas fabricadas na UI de demonstração"
      ]
    },
    {
      "heading": "Lembretes específicos da ferramenta",
      "paragraphs": [
        "**Cursor**: nomeie arquivos, solicite planos, use @-files para o markdown de referência salvo. Prefira diffs incrementais.",
        "**v0**: encurte a referência para um grupo de componentes; itere visualmente com suas capturas de tela de pré-visualização local.",
        "**Lovable / Bolt**: defina uma tabela fictícia e preencha linhas; rejeite a estrutura de autenticação a menos que solicitada. Para etapas prontas para colar de uma URL ao vivo, veja [website to Lovable, Bolt or v0 prompts](/blog/website-to-lovable-bolt-v0-prompt).",
        "Independentemente da ferramenta, divulgue os limites da extração de URL: HTML público apenas, sites JS incompletos, sem URLs armazenadas do lado do LinkToPrompt.",
        "A engenharia de prompt não é enganar o modelo—é remover graus de liberdade para que a solução certa seja a mais fácil de gerar."
      ]
    },
    {
      "heading": "Quando regenerar a exportação do LinkToPrompt",
      "paragraphs": [
        "Regenerar quando o site público mudar cópias significativas, navegação ou preços. Editar markdown desatualizado no repositório enquanto a página ao vivo avançou é como as equipes enviam CTAs incompatíveis.",
        "Regenerar quando você mudar de modos: a mesma URL no modo Design versus modo Reconstruir responde a perguntas diferentes. Não entregue um extrato de Design a um agente esperando layout de arquivo.",
        "Após a regeneração, compare com o markdown anterior no git e atualize os critérios de aceitação se as contagens de seção ou rótulos mudaram.",
        "Se a qualidade da extração caiu porque o site passou para renderização do cliente, troque para uma URL de docs ou marketing estática antes de queimar uma sessão de codificação em estrutura vazia."
      ]
    }
  ],
  "faq": [
    {
      "question": "Qual deve ser o comprimento de um prompt de codificação?",
      "answer": "Longo o suficiente para remover ambiguidade, curto o suficiente para manter. Páginas de referência pertencem a um arquivo anexado ou seção colapsada, não repetidas em cada mensagem."
    },
    {
      "question": "Devo pedir ao modelo para planejar primeiro?",
      "answer": "Sim para trabalho com múltiplos arquivos. Revise o plano em relação aos critérios de aceitação antes de aprovar a implementação."
    },
    {
      "question": "E se o agente ignorar os não-objetivos?",
      "answer": "Reafirme os não-objetivos no acompanhamento com “não adicione X.” Exclua arquivos indesejados em vez de debater no chat."
    },
    {
      "question": "Preciso de testes em cada prompt?",
      "answer": "Inclua testes quando o comportamento for fácil de reverter: roteamento, contratos de API, validação de formulário. Pule para clones de marketing puramente estáticos."
    },
    {
      "question": "Posso reutilizar uma exportação do LinkToPrompt em vários projetos?",
      "answer": "Sim, mas re-verifique a página ao vivo periodicamente e atualize tokens quando o site de referência mudar."
    }
  ]
};

export default translation;
