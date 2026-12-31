import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de Conversão Bolt.new para Next.js",
  "description": "Prompt de conversão Bolt.new para Next.js: cole uma URL pública de pré-visualização do Bolt no LinkToPrompt para obter Markdown pronto para IA + captura de tela opcional, depois gere o App Router.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: o que é um prompt de conversão Bolt.new para Next.js?",
      "paragraphs": [
        "**TL;DR —** Um **prompt de conversão Bolt.new para Next.js** começa colando sua **URL pública de pré-visualização do Bolt** no [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)). Você recebe um resumo em Markdown pronto para IA da página visível mais uma **captura de tela opcional de página inteira**. Edite uma linha de stack para Next.js App Router, depois cole no Cursor, Claude Code ou Copilot para gerar `app/layout.tsx` / `app/page.tsx`. Gratuito, sem login. Se a captura falhar, o **prompt de texto ainda funciona**.",
        "Isso **não** é um exportador de código-fonte do Bolt. LinkToPrompt lê o **HTML público**, cria o resumo com OpenAI e deixa a geração de código para seu agente. Irmão focado em Lovable: [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt). Reconstrução App Router para qualquer URL (não migração de builder): [Prompt de conversão HTML para Next.js](/blog/url-to-nextjs-prompt). Caminho Bolt para colar dentro do builder: [Clonar um site com Bolt.new](/blog/clone-website-with-bolt)."
      ]
    },
    {
      "heading": "Quando você deve migrar uma pré-visualização Bolt.new para Next.js App Router?",
      "paragraphs": [
        "Bolt é ótimo para protótipos rápidos de UI. Times frequentemente querem um **repositório que eles possuam** em seguida: rotas App Router, componentes compartilhados, CI e controle de deploy no Vercel ou outro lugar. Botões de exportação e opções de “baixar código” variam por builder e plano; um **prompt congelado em formato de página** ainda ajuda mesmo quando você já tem alguns arquivos gerados.",
        "Use este caminho quando você se importa em **combinar a pré-visualização Bolt ao vivo** — ordem das seções, rótulos, CTAs e pistas de layout — dentro de uma base de código Next.js nova ou existente. Pule se a demo deve ficar apenas dentro do Bolt."
      ],
      "bullets": [
        "Você tem uma URL pública de pré-visualização Bolt.new (ou builder similar)",
        "Você quer Next.js App Router + TypeScript + Tailwind como stack alvo",
        "Você vai editar o prompt antes de pedir para um agente escrever os arquivos",
        "Você aceita que backends, autenticação e lógica JS oculta estão fora do escopo"
      ]
    },
    {
      "heading": "Como transformar uma URL Bolt.new em um prompt de conversão Next.js?",
      "paragraphs": [
        "**1. Publique ou abra a pré-visualização.** Use uma URL pública http(s) onde o texto importante apareça sem login. Workspaces privados e localhost estão fora do escopo do LinkToPrompt.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool), cole a URL da pré-visualização Bolt, escolha **Rebuild this web app**, defina a ferramenta alvo para **Cursor** (ou **generic**), e mantenha a captura de tela opcional ativada se planeja anexar uma imagem. Gere, depois revise para textos principais faltando, rótulos de navegação errados ou rodapés ruidosos.",
        "**3. Edite para Next.js App Router.** Acrescente um bloco curto de stack nomeando `app/layout.tsx`, `app/page.tsx`, Server Components por padrão, Client Components apenas para interatividade, Metadata API, TypeScript e Tailwind. Liste **não objetivos**: sem autenticação, apenas dados mock, sem estatísticas ou depoimentos inventados.",
        "**4. Gere no seu agente.** No Cursor, Claude Code ou GitHub Copilot em modo agente, abra um repositório App Router vazio (ou existente). Cole o prompt limpo e anexe a captura de tela quando a ferramenta aceitar imagens. Peça um plano primeiro — rotas, componentes, mocks — depois a implementação.",
        "**5. Itere com diffs de checklist.** Compare rótulos de navegação e verbos de CTA com o prompt. Responda com divergências (“Grade de recursos tem três cards, não quatro”) em vez de “aproximar mais”. Estruture primeiro; polimento visual depois, comparando com a captura de tela."
      ],
      "bullets": [
        "Uma tela Bolt ou landing por primeira passagem App Router",
        "Markdown editado no repositório (por exemplo `reference/bolt-preview.md`)",
        "Captura de tela opcional; prompt de texto é obrigatório",
        "Critérios de aceitação antes das passagens de polimento"
      ]
    },
    {
      "heading": "Como é um template de prompt Bolt.new → Next.js copiável?",
      "paragraphs": [
        "Depois de gerar e aparar a exportação do LinkToPrompt, cole um cabeçalho assim acima das seções de reconstrução, depois mencione o arquivo no seu agente:"
      ],
      "bullets": [
        "Objetivo: Reconstruir esta pré-visualização pública Bolt como Next.js App Router + Tailwind; apenas dados mock",
        "Stack: TypeScript; `app/layout.tsx` (fontes, CSS global, chrome); `app/page.tsx` para esta tela; Server Components por padrão; `'use client'` apenas para menus/formulários/diálogos; Metadata API para título/descrição deste resumo",
        "Não objetivos: autenticação, pagamentos, APIs reais, CMS, animação pixel-perfect, depoimentos ou métricas inventadas",
        "Referência: cole as bandas Rebuild do LinkToPrompt (nav, hero, seções, CTAs, footer) sob `## Reference spec`",
        "Tokens: papéis de cor primária/secundária e famílias de fontes se presentes; caso contrário, note desconhecidos",
        "Aceitação: ordem das seções corresponde; strings de H1 e CTA primário correspondem; sem estatísticas inventadas"
      ]
    },
    {
      "heading": "Como Bolt → Next.js difere de Lovable → Next.js ou HTML → Next.js?",
      "paragraphs": [
        "A exportação do LinkToPrompt é o mesmo tipo de resumo congelado. A diferença é **de qual URL você parte** e como você enquadra a migração. Apenas fatos do processo — sem rankings."
      ],
      "table": {
        "headers": [
          "Guia",
          "URL típica de origem",
          "Pedido principal",
          "Post relacionado"
        ],
        "rows": [
          [
            "Bolt.new → Next.js",
            "URL pública de pré-visualização / deploy Bolt",
            "Migrar pré-visualização do builder para repositório App Router que você possua",
            "Este guia"
          ],
          [
            "Lovable.dev → Next.js",
            "URL pública de pré-visualização Lovable",
            "Mesmo padrão de migração; redação focada em Lovable",
            "Lovable.dev para Next.js"
          ],
          [
            "HTML → Next.js (qualquer URL)",
            "Qualquer URL pública de marketing/docs",
            "Resumo de reconstrução App Router a partir de HTML público (não específico de builder)",
            "Prompt de conversão HTML para Next.js"
          ],
          [
            "Clonar dentro do Bolt",
            "URL de site concorrente ou referência",
            "Ficar no Bolt.new e reconstruir seções lá",
            "Clonar um site com Bolt.new"
          ]
        ]
      }
    },
    {
      "heading": "Quais são os limites honestos deste fluxo de conversão?",
      "paragraphs": [
        "LinkToPrompt descreve a **página pública visível**. Ele **não** exporta código-fonte do projeto Bolt, ações de servidor, esquemas de banco de dados ou configuração proprietária do builder. Ele **não** executa totalmente shells pesados em JavaScript; SPAs podem extrair pouco — prefira uma URL de marketing ou docs, ou adicione regiões faltantes manualmente.",
        "A captura de tela opcional de página inteira é apenas um suporte visual. Capturas de tela **não** são enviadas para OpenAI pelo LinkToPrompt; OpenAI processa o conteúdo HTML extraído para o prompt de texto. LinkToPrompt não armazena URLs, prompts ou capturas de tela no servidor.",
        "Direitos autorais, marcas registradas e identidade visual ainda se aplicam. Reconstrua com sua própria identidade de produto, a menos que tenha direitos sobre a UI e textos de referência."
      ]
    },
    {
      "heading": "Quais fluxos relacionados combinam com um prompt Bolt para Next.js?",
      "paragraphs": [
        "Comece em [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Irmão Lovable: [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt). App Router para qualquer URL: [HTML para Next.js](/blog/url-to-nextjs-prompt). Fique no Bolt: [Clonar com Bolt.new](/blog/clone-website-with-bolt). Hábitos Cursor: [Clonar com Cursor](/blog/clone-website-with-cursor). Condições de parada de especificação: [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools). Mais no [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "O que é um prompt de conversão Bolt.new para Next.js?",
      "answer": "É um resumo em Markdown pronto para IA de uma página pública de pré-visualização Bolt — gerado ao colar a URL ao vivo no LinkToPrompt — mais uma captura de tela opcional de página inteira. Você cola esse resumo no Cursor ou outro agente e pede para gerar Next.js App Router + Tailwind. Não é um download do código-fonte privado do Bolt."
    },
    {
      "question": "Como obtenho um prompt de conversão Bolt para Next.js?",
      "answer": "Publique ou abra a URL pública de pré-visualização Bolt, cole no LinkToPrompt com modo Rebuild, copie o Markdown, acrescente uma linha de stack Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client, Metadata API), depois cole no Cursor, Claude Code ou Copilot e peça um plano antes dos arquivos."
    },
    {
      "question": "O LinkToPrompt pode exportar meu código-fonte Bolt.new?",
      "answer": "Não. Ele busca o HTML público e gera um prompt de texto pronto para IA (mais uma captura de tela opcional). Seu agente de codificação usa esse resumo para gerar Next.js — ele não recebe os arquivos privados do projeto do builder."
    },
    {
      "question": "A captura de tela precisa funcionar para converter Bolt para Next.js?",
      "answer": "Não. O prompt de texto é gerado sozinho. Anexe a captura de tela de página inteira quando disponível para ajudar no espaçamento e peso visual; se a captura falhar, continue com o markdown e anote as lacunas visuais você mesmo."
    },
    {
      "question": "Como isso difere dos guias Lovable para Next.js ou HTML para Next.js?",
      "answer": "Este guia parte de uma URL de pré-visualização Bolt.new e tem como alvo a migração App Router. O guia Lovable é focado em Lovable com a mesma ideia. O guia HTML para Next.js é para qualquer URL pública quando você não está migrando uma pré-visualização específica de builder."
    },
    {
      "question": "Isso vai recriar autenticação, bancos de dados ou rotas API do Bolt?",
      "answer": "Não. O prompt descreve o que está visível na página pública. Liste não objetivos (sem autenticação, apenas dados mock) para que o agente não invente um backend incompleto. Integre dados reais em uma passagem posterior."
    },
    {
      "question": "Isso funciona para pré-visualizações Lovable e v0 também?",
      "answer": "Sim. Qualquer URL pública de pré-visualização pode ser colada da mesma forma. Prefira o guia específico Lovable quando sua redação e palavras-chave forem focadas em Lovable; use este guia quando Bolt.new for a origem."
    }
  ]
};

export default translation;
