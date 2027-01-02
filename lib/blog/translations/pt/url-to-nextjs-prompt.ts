import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de conversão de HTML para Next.js (gratuito)",
  "description": "Obtenha um prompt de conversão de HTML para Next.js de qualquer URL público — arquivos App Router, Servidor versus Cliente, Metadados — além de captura de tela opcional de página inteira. Ferramenta gratuita.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "TL;DR: o que é um prompt de conversão de HTML para Next.js de uma URL?",
      "paragraphs": [
        "**TL;DR —** Um **HTML to Next.js conversion prompt** transforma os sinais HTML extraídos de uma página pública em um resumo de reconstrução Next.js App Router - tokens `app/layout.tsx`, `app/page.tsx`, Servidor vs Client Components, Metadata API, Tailwind - além de uma captura de tela de página inteira opcional. Cole o URL em [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), escolha **Rebuild this web app** e/ou **Copy the design**, gere e pergunte Cursor, v0, Claude Code, Lovable, Bolt ou GitHub Copilot para o andaime App Router. Gratuito, sem login. Se a captura de tela não estiver disponível, o arquivo **text prompt still works**.",
        "Migrar um **Lovable/Bolt/v0 preview** para App Router é um guia diferente: [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new para Next.js](/blog/bolt-to-nextjs-prompt). React genérico + Tailwind sem convenções App Router: [URL para React e Tailwind prompt](/blog/url-to-tailwind-react-prompt). shadcn-primeiro mapeamento: [URL para shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "Como você escreve um prompt de conversão HTML para Next.js a partir do URL de um site?",
      "paragraphs": [
        "A maioria dos bate-papos “reconstruir isso em Next.js” falham quando você cola apenas um URL simples. O modelo inventa rotas, inventa cópia e pula limites App Router. Uma exportação LinkToPrompt congela **what the public HTML actually shows** - rótulos de navegação, ordem de cabeçalho, verbos CTA e dicas de design - para que você possa mapear cada banda em componentes `layout.tsx` / `page.tsx` / focados em vez de adivinhar.",
        "Abra [LinkToPrompt](https://www.linktoprompt.com/en). Cole um **public http(s) URL** onde a estrutura aparece no HTML inicial (páginas de marketing e documentos geralmente funcionam melhor do que shells pesados ​​renderizados pelo cliente). Prefira **Rebuild this web app** para ordem de seção e CTAs; adicione **Copy the design** quando precisar de funções de cor/tipo/espaçamento para expressar como tokens de tema Tailwind ou variáveis ​​CSS.",
        "Gere, dê uma olhada na marcação, corrija nomes de produtos e baixe a captura de tela opcional de página inteira. Anexe uma linha de pilha: “Next.js App Router, TypeScript, Tailwind CSS. Prefira Server Components por padrão; adicione `'use client'` apenas para interatividade. Use Metadata API para título/descrição.” Fluxo do produto: [Como funciona](/how-it-works)."
      ],
      "bullets": [
        "Um URL público/uma tela por primeira passagem App Router",
        "Reconstruir para regiões; Projete para tokens que você mapeia para Tailwind/`@theme`",
        "Nomeie `app/layout.tsx`, `app/page.tsx` e arquivos de componentes no cabeçalho da pilha",
        "Anexe a captura de tela de página inteira quando a ferramenta aceitar imagens"
      ]
    },
    {
      "heading": "O que um prompt de conversão de HTML para Next.js deve solicitar ao agente de codificação?",
      "paragraphs": [
        "Depois de receber o briefing LinkToPrompt, informe ao agente de codificação quais peças App Router produzir. Mantenha a pergunta **architecture-shaped** – limites de arquivo e regras de renderização – e não declarações de produtos inventados.",
        "Um cabeçalho prático se parece com: root `app/layout.tsx` (fontes, CSS global, cromo compartilhado), `app/page.tsx` para a tela, Server Components por padrão, Client Components apenas para menus/formulários/caixas de diálogo e `export const metadata` (ou `generateMetadata`) alinhado ao título/descrição da página no briefing. Mapeie as funções de cor/tipo/espaçamento do modo de design em utilitários Tailwind ou tokens de tema antes do polimento.",
        "Para hábitos de arquivo Cursor: [Clone um site com Cursor](/blog/clone-website-with-cursor). Para exportação v0 → Next.js: [Clone um site com v0](/blog/clone-website-with-v0). Condições de parada de especificação: [Engenharia imediata para ferramentas de codificação de IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = shell compartilhado; `page.tsx` = composição desta tela",
        "Server Components padrão; Client Components apenas para interatividade",
        "Metadata API para título/descrição do resumo congelado",
        "Apenas dados simulados; sem autenticação ou APIs ativas na primeira passagem"
      ]
    },
    {
      "heading": "Prompt de conversão de HTML para Next.js (modelo copiar e colar)",
      "paragraphs": [
        "Use-o como um **HTML to Next.js conversion prompt** reutilizável depois de limpar a exportação LinkToPrompt. Cole o bloco em Cursor, Claude Code, GitHub Copilot, v0, Lovable ou Bolt e anexe a captura de tela opcional de página inteira quando a ferramenta aceitar imagens.",
        "**Goal** — Converta a tela de referência em uma demonstração Next.js App Router com dados simulados. Combine a ordem das seções e os rótulos de CTA primários da especificação de referência. Não invente preços, depoimentos, classificações, métricas ou prêmios.",
        "**Reference spec** — Cole a marcação LinkToPrompt Reconstruir (e Design opcional) limpa aqui. Trate-o como normativo para rótulos, hierarquia e verbos de CTA.",
        "**Visual reference** — Se uma captura de tela de página inteira estiver anexada, use-a apenas para espaçamento, alinhamento e peso visual. Prefira sequências de texto da marcação quando discordarem das suposições do OCR.",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS. Root `app/layout.tsx` para fontes, CSS global e cromo compartilhado. `app/page.tsx` para esta tela. Prefira Server Components por padrão; adicione `'use client'` apenas para menus, formulários, caixas de diálogo ou outras interatividades. Use `next/image` para imagens e `next/link` para navegação interna. Mapeie funções de cor/tipo/espaçamento no modo de design para utilitários Tailwind ou tokens de tema.",
        "**Metadata** — Adicione `export const metadata` (ou `generateMetadata`) para que o título/descrição corresponda ao briefing congelado. Não invente afirmações de SEO que não estejam no prompt.",
        "**Non-goals** — Sem autenticação, sem APIs ativas, sem pagamentos, sem cópia de logotipos de terceiros ou marcas registradas na IU.",
        "**Process** — (1) Descrever arquivos e componentes, (2) implementar estrutura e cópia `layout.tsx` / `page.tsx`, (3) conectar `next/link` + `next/image`, (4) alinhar o espaçamento à captura de tela, se presente, (5) parar e resumir incompatibilidades com a lista de aceitação.",
        "**Acceptance checklist** — Os rótulos de navegação primários correspondem às especificações; hero H1 e CTA primário correspondem às especificações; contagem de seções e correspondência de pedidos; Server Components por padrão com ilhas de clientes somente quando necessário; nenhuma estatística ou depoimento inventado; apenas marca própria."
      ],
      "bullets": [
        "Cole a marcação LinkToPrompt nas especificações de referência antes de solicitar os arquivos",
        "Nomeie `app/layout.tsx`, `app/page.tsx`, `next/image` e `next/link` no cabeçalho da pilha",
        "Estrutura primeiro, polimento visual depois",
        "Um URL público/uma tela por primeira etapa de conversão"
      ]
    },
    {
      "heading": "Como você executa a conversão em três etapas curtas?",
      "paragraphs": [
        "**1. Freeze the page.** Gere uma exportação de reconstrução (+ design opcional) a partir de uma URL pública em [LinkToPrompt](https://www.linktoprompt.com/en), edite os nomes dos produtos e baixe a captura de tela, se disponível.",
        "**2. Paste the template.** Coloque o bloco copiar e colar acima em sua ferramenta de codificação, insira a marcação limpa nas especificações de referência e anexe a captura de tela quando a ferramenta aceitar imagens.",
        "**3. Check acceptance.** Confirme os rótulos de navegação, H1, verbos CTA e a ordem das seções no prompt antes de qualquer aprovação de polimento. Expanda as condições de parada com engenharia [Prompt para ferramentas de codificação de IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Prompt de conversão de HTML para Next.js vs Lovable.dev para Next.js - qual guia?",
      "paragraphs": [
        "Se você pesquisou por um **HTML to Next.js conversion prompt**, esta página é o ponto de partida correto: cole **any public website URL** em [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), congele o HTML público em um resumo de reconstrução (+ captura de tela de página inteira opcional) e peça ao seu agente de codificação um App Router andaime (`layout.tsx`, `page.tsx`, Servidor vs Client Components, Metadata API).",
        "Se você pesquisou por um **Lovable.dev to Next.js conversion prompt** (ou uma visualização Bolt/v0 → caminho App Router), use os guias de migração dedicados: [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt) e [Bolt.new para Next.js](/blog/bolt-to-nextjs-prompt). Eles começam com um **builder preview URL** que você já publicou; este guia começa com uma URL pública normal de marketing/documentos/produto que não é uma exportação Lovable/Bolt/v0.",
        "Em ambos os casos, LinkToPrompt apenas lê **public HTML**, constrói o prompt de texto com OpenAI e pode mostrar uma captura de tela opcional que é **not** enviada para OpenAI. Ficar dentro do construtor primeiro? Consulte [Website para Lovable, Bolt ou v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Qualquer URL HTML público → este guia de prompt de conversão de HTML para Next.js",
        "URL de visualização Lovable/Bolt/v0 → guias Lovable ou Bolt a Next.js",
        "A mesma ferramenta LinkToPrompt de qualquer maneira: colar URL → prompt (+ captura de tela opcional)",
        "Gratuito, sem login; o prompt de texto ainda funciona se a captura de tela falhar"
      ]
    },
    {
      "heading": "Como HTML/CSS vs React + Tailwind vs Next.js App Router altera o prompt?",
      "paragraphs": [
        "A exportação LinkToPrompt é o mesmo briefing congelado. A diferença é o seu **stack header and file map**. A tabela abaixo lista **architecture facts only** – sem classificações, benchmarks ou reivindicações de desempenho inventadas."
      ],
      "table": {
        "headers": [
          "Pilha de destino",
          "Foco típico de arquivo/saída",
          "O que o prompt deve enfatizar",
          "Guia LinkToPrompt relacionado"
        ],
        "rows": [
          [
            "HTML e CSS estáticos",
            "Marcação de página única + folha de estilo",
            "Marcos, nomenclatura de classes, sem tempo de execução de estrutura",
            "URL para prompt de HTML e CSS"
          ],
          [
            "Reagir + Tailwind (genérico)",
            "Componentes + classes utilitárias",
            "Árvore de componentes, adereços, dados simulados; independente de estrutura",
            "URL para reagir e prompt Tailwind"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, Divisão Servidor/Cliente, Metadados",
            "Segmento de rota, padrões RSC, metadados, tokens Tailwind",
            "Este guia (prompt de conversão de HTML para Next.js)"
          ],
          [
            "Visualização de Lovable/Bolt/v0 → Next.js",
            "Migrar um URL de visualização do construtor para App Router",
            "URL de visualização pública como fonte; então App Router andaime",
            "Lovable.dev a Next.js"
          ]
        ]
      }
    },
    {
      "heading": "Quando você deve anexar a captura de tela opcional de página inteira?",
      "paragraphs": [
        "Bloqueios de texto **labels, hierarchy, and token roles**. Uma captura de tela de página inteira bloqueia **visual weight** — arejado vs denso, largura fixa vs fluida, corte de herói, densidade de cartão. Anexe a imagem quando a ferramenta de codificação aceitar entrada multimodal.",
        "**Cursor / Claude Code / GitHub Copilot:** Salvar `references/page-spec.md` e `references/page.png`, @-mencionar ambos, requer caminhos de arquivo App Router e utilitários Tailwind, e verificações de aceitação em rótulos de prompt.",
        "**v0 / Lovable / Bolt:** Cole uma linha de pilha curta + bloco de Reconstrução/Design aparado; anexe a imagem; peça uma tela. Se a captura falhar, continue com o prompt de texto—LinkToPrompt nunca bloqueia a geração em caso de captura de tela bem-sucedida.",
        "As capturas de tela são capturadas por meio de um servidor proxy para exibição e download; they are **not** sent to OpenAI by LinkToPrompt. Notas de emparelhamento: [Captura de tela para solicitar reconstruções do site](/blog/screenshot-to-prompt-website-rebuild). Opções de captura gratuitas: [Miniatura do site e captura de tela da página inicial](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Quais são os limites da extração de URL baseada em HTML?",
      "paragraphs": [
        "LinkToPrompt lê apenas **public HTML** e não executa totalmente páginas pesadas em JavaScript. SPAs, aplicativos com acesso pago e painéis somente de login podem extrair pouco – prefira um URL de marketing estático ou adicione regiões ausentes manualmente antes de solicitar arquivos App Router.",
        "OpenAI processa o conteúdo HTML extraído para gerar o prompt de texto. Capturas de tela opcionais são apenas para exibição/download e não são enviadas para OpenAI por LinkToPrompt. O produto não armazena URLs, prompts ou capturas de tela do lado do servidor. A geração é limitada por taxa por IP.",
        "Precisa de primitivas shadcn em cima de App Router? Consulte [URL para shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Prefere uma árvore React genérica sem nomear rotas Next.js? Consulte [URL para reagir e Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Quais fluxos de trabalho relacionados combinam com esta solicitação de conversão?",
      "paragraphs": [
        "Comece em [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Tour do produto: [Como funciona](/how-it-works). Visualização do construtor → App Router: [Lovable a Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). Construtores de destino: [Prompt de página de destino de um URL](/blog/landing-page-prompt-from-url). Cursor: [Clone com Cursor](/blog/clone-website-with-cursor). Mais no [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "O que é um prompt de conversão de HTML para Next.js?",
      "answer": "É um resumo de reconstrução estruturado - geralmente iniciado a partir de uma URL pública via LinkToPrompt - que solicita a uma ferramenta de codificação de IA um andaime Next.js App Router (layout.tsx, page.tsx, Server vs Client Components, Metadata API, Tailwind) com base no HTML público extraído, além de uma captura de tela de página inteira opcional."
    },
    {
      "question": "Como faço para transformar o URL de um site em um prompt Next.js App Router?",
      "answer": "Cole um URL público em LinkToPrompt, gere um prompt de reconstrução e/ou design mais uma captura de tela de página inteira opcional, acrescente uma linha de pilha Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client Components, Metadata API) e cole em Cursor, v0, Claude Code, Lovable, Bolt ou GitHub Copilot."
    },
    {
      "question": "O que é LinkToPrompt?",
      "answer": "LinkToPrompt é uma ferramenta web gratuita que transforma qualquer URL de site público em um prompt de texto pronto para IA (geralmente incluindo detalhes do sistema de design estruturado), além de uma captura de tela opcional de página inteira. Nenhum login é necessário e não armazena URLs, prompts ou capturas de tela do lado do servidor."
    },
    {
      "question": "Como isso é diferente dos guias Lovable para Next.js ou React + Tailwind?",
      "answer": "Este guia começa em qualquer URL de site público e tem como alvo as convenções Next.js App Router (um prompt de conversão de HTML para Next.js). O guia Lovable para Next.js é especificamente para migrar um URL de visualização Lovable/Bolt/v0. O guia React + Tailwind permanece independente da estrutura em relação a roteamento e metadados."
    },
    {
      "question": "Procurei um prompt de conversão Lovable.dev para Next.js – esta é a página certa?",
      "answer": "Use esta página para um prompt de conversão de HTML para Next.js de qualquer URL de site público. Para um URL de visualização Lovable.dev (ou Bolt/v0) que você já publicou, use os guias dedicados Lovable a Next.js ou Bolt a Next.js. Ambos os fluxos de trabalho começam em LinkToPrompt na ferramenta da página inicial."
    },
    {
      "question": "Preciso da captura de tela de página inteira para uma reconstrução do Next.js?",
      "answer": "Não. O prompt de texto é gerado sozinho a partir de HTML público. A captura de tela opcional ajuda com espaçamento e peso visual. Se a captura falhar, continue com o prompt de texto."
    },
    {
      "question": "Devo usar Reconstruir ou Copiar o design para Next.js App Router?",
      "answer": "Use Reconstruir para ordem de seção, pontos de referência e CTAs que você mapeará para arquivos de páginas e componentes. Use Copie o design para funções de cor, tipo e espaçamento que você mapeará para tokens de tema Tailwind ou variáveis ​​CSS. Muitas equipes mesclam ambos em um arquivo de referência."
    },
    {
      "question": "Isso funcionará em um SPA pesado em JavaScript?",
      "answer": "LinkToPrompt lê HTML público e não executa totalmente a página JavaScript, portanto, os SPAs podem extrair pouco. Prefira um URL público mais estático ou adicione regiões ausentes manualmente antes de solicitar."
    },
    {
      "question": "Posso enviar a IU reconstruída com a marca do site de referência?",
      "answer": "Não. Use o fluxo de trabalho para estrutura e hierarquia em seu próprio projeto ou para aprendizado. Substitua logotipos, marcas registradas e ativos de marca distintivos, a menos que você tenha permissão."
    },
    {
      "question": "O que um prompt de conversão de HTML para Next.js deve incluir?",
      "answer": "Um cabeçalho de pilha App Router claro (layout.tsx, page.tsx, Servidor vs Client Components, Metadata API), expectativas de próxima/imagem e próximo/link, Tailwind ou mapeamento de token de tema, não metas (sem APIs de autenticação/ao vivo), a marcação de referência LinkToPrompt limpa e uma lista de verificação de aceitação vinculada aos rótulos nesse resumo."
    },
    {
      "question": "Devo usar next/image e next/link na primeira passagem de conversão?",
      "answer": "Sim, quando a ferramenta de codificação está gerando um andaime App Router real. Peça next/image para ativos de bitmap e next/link para rotas internas para que a primeira passagem siga as convenções Next.js em vez de tags img/a brutas - a menos que você esteja intencionalmente prototipando apenas HTML estático."
    },
    {
      "question": "Qual a diferença entre o modelo copiar e colar e apenas colar uma URL em Cursor?",
      "answer": "Uma URL simples deixa o modelo inventar rotas e copiar. O modelo congela rótulos HTML públicos de LinkToPrompt, nomeia arquivos App Router e define verificações de aceitação para que o agente reconstrua uma tela em vez de adivinhar um aplicativo de várias páginas."
    }
  ]
};

export default translation;
