import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de conversão de HTML para Next.js (a partir de qualquer URL)",
  "description": "Prompt de conversão de HTML para Next.js a partir de qualquer URL público: briefing App Router (layout.tsx, page.tsx, Server vs Client) mais captura de ecrã de página inteira opcional. Grátis.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: o que é um prompt de conversão de HTML para Next.js a partir de um URL?",
      "paragraphs": [
        "**TL;DR —** Um **prompt de conversão de HTML para Next.js** transforma os sinais HTML extraídos de uma página pública num briefing de reconstrução Next.js App Router—`app/layout.tsx`, `app/page.tsx`, Server vs Client Components, Metadata API, tokens Tailwind—mais uma captura de página inteira opcional. Cole o URL em [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), escolha **Reconstruir esta aplicação web** e/ou **Copiar o design**, gere e peça ao Cursor, v0, Claude Code, Lovable, Bolt ou GitHub Copilot o esqueleto App Router. Grátis, sem login. Se a captura não estiver disponível, o **prompt de texto ainda funciona**.",
        "Migrar uma **pré-visualização Lovable/Bolt/v0** para App Router é outro guia: [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new para Next.js](/blog/bolt-to-nextjs-prompt). React + Tailwind genérico sem convenções App Router: [URL para prompt React & Tailwind](/blog/url-to-tailwind-react-prompt). Mapeamento shadcn em primeiro: [URL para shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "Como escrever um prompt de conversão de HTML para Next.js a partir do URL de um site?",
      "paragraphs": [
        "A maioria dos chats «reconstrói isto em Next.js» falha quando só cola um URL nu. O modelo inventa rotas, inventa texto e ignora limites do App Router. Uma exportação LinkToPrompt congela **o que o HTML público realmente mostra**—rótulos de navegação, ordem de títulos, verbos de CTA e pistas de design—para mapear cada faixa em `layout.tsx` / `page.tsx` / componentes focados em vez de adivinhar.",
        "Abra [LinkToPrompt](https://www.linktoprompt.com/en). Cole um **URL público http(s)** onde a estrutura aparece no HTML inicial (páginas de marketing e documentação costumam funcionar melhor que shells pesadas renderizadas no cliente). Prefira **Reconstruir esta aplicação web** para ordem de secções e CTAs; adicione **Copiar o design** quando precisar de papéis cor/tipo/espaçamento como tokens de tema Tailwind ou variáveis CSS.",
        "Gere, percorra o markdown, corrija nomes de produtos e descarregue a captura de página inteira opcional. Prefixe uma linha de stack: «Next.js App Router, TypeScript, Tailwind CSS. Server Components por defeito; `'use client'` só para interatividade. Metadata API para título/descrição.» Fluxo do produto: [Como funciona](/how-it-works)."
      ],
      "bullets": [
        "Um URL público / um ecrã por primeira passagem App Router",
        "Rebuild para regiões; Design para tokens que mapeia para Tailwind/`@theme`",
        "Nomeie `app/layout.tsx`, `app/page.tsx` e ficheiros de componentes no cabeçalho da stack",
        "Anexe a captura de página inteira quando a ferramenta aceitar imagens"
      ]
    },
    {
      "heading": "O que um prompt de conversão HTML→Next.js deve pedir ao agente de código?",
      "paragraphs": [
        "Depois do briefing LinkToPrompt, diga ao agente quais peças App Router produzir. Mantenha o pedido **em forma de arquitetura**—limites de ficheiros e regras de renderização—não afirmações de produto inventadas.",
        "Um cabeçalho prático: root `app/layout.tsx` (fontes, CSS global, chrome partilhado), `app/page.tsx` para o ecrã, Server Components por defeito, Client Components só para menus/formulários/diálogos, e `export const metadata` (ou `generateMetadata`) alinhado ao título/descrição no briefing. Mapeie papéis cor/tipo/espaçamento do modo Design para utilitários Tailwind ou tokens de tema antes de polir.",
        "Para hábitos de ficheiros Cursor: [Clonar um site com Cursor](/blog/clone-website-with-cursor). Para export v0 → Next.js: [Clonar um site com v0](/blog/clone-website-with-v0). Condições de paragem da spec: [Engenharia de prompt para ferramentas de código IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = shell partilhado; `page.tsx` = composição deste ecrã",
        "Server Components por defeito; Client Components só para interatividade",
        "Metadata API para título/descrição do briefing congelado",
        "Apenas dados mock; sem auth nem APIs live na primeira passagem"
      ]
    },
    {
      "heading": "Como o prompt muda entre HTML/CSS, React + Tailwind e Next.js App Router?",
      "paragraphs": [
        "A exportação LinkToPrompt é o mesmo briefing congelado. A diferença é o **cabeçalho de stack e mapa de ficheiros**. A tabela abaixo lista **apenas factos de arquitetura**—sem rankings, benchmarks ou alegações de desempenho inventadas."
      ],
      "table": {
        "headers": [
          "Stack alvo",
          "Foco típico ficheiro / saída",
          "O que o prompt deve enfatizar",
          "Guia LinkToPrompt relacionado"
        ],
        "rows": [
          [
            "HTML & CSS estáticos",
            "Markup de página única + folha de estilos",
            "Landmarks, nomes de classes, sem runtime de framework",
            "URL para prompt HTML & CSS"
          ],
          [
            "React + Tailwind (genérico)",
            "Componentes + classes utilitárias",
            "Árvore de componentes, props, dados mock; agnóstico de framework",
            "URL para prompt React & Tailwind"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, divisão Server/Client, Metadata",
            "Segmento de rota, defaults RSC, metadata, tokens Tailwind",
            "Este guia (prompt de conversão HTML para Next.js)"
          ],
          [
            "Pré-visualização Lovable/Bolt/v0 → Next.js",
            "Migrar URL de pré-visualização de builder para App Router",
            "URL de pré-visualização pública como fonte; depois esqueleto App Router",
            "Lovable.dev para Next.js"
          ]
        ]
      }
    },
    {
      "heading": "Quando anexar a captura de página inteira opcional?",
      "paragraphs": [
        "O texto fixa **rótulos, hierarquia e papéis de tokens**. Uma captura de página inteira fixa o **peso visual**—arejado vs denso, largura fixa vs fluida, crop do hero, densidade de cards. Anexe a imagem quando a ferramenta de código aceitar entrada multimodal.",
        "**Cursor / Claude Code / GitHub Copilot:** Guarde `references/page-spec.md` e `references/page.png`, @-mencione ambos, exija caminhos App Router e utilitários Tailwind, e verificações de aceitação contra rótulos do prompt.",
        "**v0 / Lovable / Bolt:** Cole uma linha de stack curta + bloco Rebuild/Design recortado; anexe a imagem; peça um ecrã. Se a captura falhar, continue com o prompt de texto—LinkToPrompt nunca bloqueia a geração pelo sucesso da captura.",
        "As capturas são feitas via proxy no servidor para visualização e download; **não** são enviadas à OpenAI pelo LinkToPrompt. Notas de emparelhamento: [Captura para prompt em reconstruções de sites](/blog/screenshot-to-prompt-website-rebuild). Opções gratuitas: [Miniatura de site e captura da homepage](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Quais são os limites da extração de URL baseada em HTML?",
      "paragraphs": [
        "LinkToPrompt lê apenas **HTML público** e não executa totalmente páginas muito JavaScript. SPAs, apps com paywall e dashboards só com login podem extrair pouco—prefira um URL de marketing estático ou adicione regiões em falta manualmente antes de pedir ficheiros App Router.",
        "A OpenAI processa o HTML extraído para gerar o prompt de texto. Capturas opcionais servem só para visualização/download e não são enviadas à OpenAI pelo LinkToPrompt. O produto não armazena URLs, prompts nem capturas no servidor. A geração tem limite de taxa por IP.",
        "Precisa de primitivas shadcn sobre App Router? Veja [URL para shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Prefere uma árvore React genérica sem nomear rotas Next.js? Veja [URL para React & Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Que fluxos de trabalho relacionados combinam com este prompt de conversão?",
      "paragraphs": [
        "Comece em [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Tour do produto: [Como funciona](/how-it-works). Pré-visualização Lovable → App Router: [Lovable para Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new para Next.js](/blog/bolt-to-nextjs-prompt). Builders de landing: [Prompt de landing page a partir de URL](/blog/landing-page-prompt-from-url). Cursor: [Clonar com Cursor](/blog/clone-website-with-cursor). Mais no [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "O que é um prompt de conversão de HTML para Next.js?",
      "answer": "É um briefing de reconstrução estruturado—geralmente iniciado a partir de um URL público via LinkToPrompt—que pede a uma ferramenta de código IA um esqueleto Next.js App Router (layout.tsx, page.tsx, Server vs Client Components, Metadata API, Tailwind) com base em HTML público extraído, mais captura de página inteira opcional."
    },
    {
      "question": "Como transformo o URL de um site num prompt Next.js App Router?",
      "answer": "Cole um URL público no LinkToPrompt, gere um prompt Rebuild e/ou Design mais captura de página inteira opcional, prefixe uma linha de stack Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client Components, Metadata API) e cole no Cursor, v0, Claude Code, Lovable, Bolt ou GitHub Copilot."
    },
    {
      "question": "O que é o LinkToPrompt?",
      "answer": "LinkToPrompt é uma ferramenta web gratuita que transforma qualquer URL de site público num prompt de texto pronto para IA (muitas vezes com detalhes estruturados de design system) mais captura de página inteira opcional. Não é necessário login; não armazena URLs, prompts nem capturas no servidor."
    },
    {
      "question": "Em que difere dos guias Lovable para Next.js ou React + Tailwind?",
      "answer": "Este guia começa em qualquer URL de site público e visa convenções Next.js App Router (um prompt de conversão HTML para Next.js). O guia Lovable para Next.js é para migrar um URL de pré-visualização Lovable/Bolt/v0. O guia React + Tailwind mantém-se agnóstico de framework em routing e Metadata."
    },
    {
      "question": "Preciso da captura de página inteira para uma reconstrução Next.js?",
      "answer": "Não. O prompt de texto é gerado só a partir de HTML público. A captura opcional ajuda com espaçamento e peso visual. Se a captura falhar, continue com o prompt de texto."
    },
    {
      "question": "Rebuild ou Copiar o design para Next.js App Router?",
      "answer": "Rebuild para ordem de secções, landmarks e CTAs que mapeará para ficheiros de página e componentes. Copiar o design para papéis de cor, tipo e espaçamento mapeados para tokens de tema Tailwind ou variáveis CSS. Muitas equipas fundem ambos num único ficheiro de referência."
    },
    {
      "question": "Funciona numa SPA muito JavaScript?",
      "answer": "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página; SPAs podem extrair pouco. Prefira um URL público mais estático ou adicione regiões em falta manualmente antes de pedir."
    },
    {
      "question": "Posso publicar a UI reconstruída com a marca do site de referência?",
      "answer": "Não. Use o fluxo para estrutura e hierarquia no seu projeto ou para aprender. Substitua logótipos, marcas e ativos de marca distintos salvo se tiver permissão."
    }
  ]
};

export default translation;
