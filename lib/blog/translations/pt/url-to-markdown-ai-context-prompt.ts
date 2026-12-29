import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL para Markdown e prompt de contexto de IA (+ captura)",
  description:
    "Transforme qualquer URL pública de site em Markdown limpo e contexto de IA para ChatGPT, Claude ou Cursor—mais captura de página inteira opcional. Grátis, sem login.",
  readingTime: "10 min",
  sections: [
    {
      heading: "Resposta curta: URL pública → contexto de IA em Markdown + captura opcional",
      paragraphs: [
        "**Resposta curta:** Cole qualquer URL pública de site no [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), escolha **Página como contexto**, gere e depois **Baixar como Markdown**. Você obtém contexto limpo, pronto para LLM, para ChatGPT, Claude ou Cursor—mais captura de página inteira opcional. Grátis, sem login. Se a captura falhar, o **prompt de texto ainda funciona**.",
        "O **LinkToPrompt** é uma ferramenta web gratuita que transforma uma URL pública num prompt de texto pronto para IA a partir do HTML público extraído (via OpenAI), com captura de página inteira opcional para exibição/download. Não armazena URLs, prompts ou capturas no servidor e não executa completamente SPAs pesados em JavaScript.",
        "Dicas de colagem para chat: [Site para prompt ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Visão geral URL→prompt: [Transformar um site em prompt de IA](/blog/turn-website-into-ai-prompt). Spec de produto primeiro: [Site para prompt PRD](/blog/website-to-prd-prompt).",
      ],
    },
    {
      heading: "Como transformar a URL de um site em contexto de IA em Markdown?",
      paragraphs: [
        "Abra o [LinkToPrompt](https://www.linktoprompt.com/en). Cole uma **URL http(s) pública** onde o copy importante aparece no HTML inicial—docs, artigos e páginas de marketing de produto costumam funcionar melhor que shells pesados renderizados no cliente.",
        "Defina o modo **Página como contexto** quando quiser análise, resumo, comparação ou Q&A fundamentado—não um rebuild de UI. Escolha ferramenta alvo (**ChatGPT**, **Claude**, **Cursor** ou **generic**) e idioma de saída. Mantenha a captura opcional ativada se planeja anexar referência visual.",
        "Gere, revise o markdown para seções ausentes ou rodapés ruidosos e depois **Baixar como Markdown** (ou copie). Cole no ChatGPT, Claude ou Cursor com uma linha de tarefa curta: «Use apenas este contexto de página; cite títulos; diga quando a informação estiver ausente.» Anexe a captura quando o chat aceitar imagens.",
      ],
      bullets: [
        "Uma URL pública por primeira passagem em Context",
        "Modo: Página como contexto (não Rebuild/Design a menos que vá codar em seguida)",
        "Baixar como Markdown para um arquivo de referência reutilizável",
        "Captura opcional; prompt de texto é a entrega principal",
      ],
    },
    {
      heading: "Página como contexto vs Copiar o design vs Reconstruir este app web?",
      paragraphs: [
        "O LinkToPrompt oferece quatro modos. A tabela abaixo lista **diferenças de processo verificáveis**—o que cada modo otimiza—não rankings de qualidade nem benchmarks inventados.",
      ],
      table: {
        headers: [
          "Modo",
          "Melhor para",
          "Foco típico da saída",
          "Baixar como Markdown?",
        ],
        rows: [
          [
            "Página como contexto",
            "Docs, artigos, páginas de produto → análise / Q&A em LLM",
            "Contexto legível em forma de página para ChatGPT, Claude, Cursor",
            "Sim — fluxo principal deste guia",
          ],
          [
            "Copiar o design",
            "Cores, tipografia, espaçamento, pistas de design system",
            "Brief orientado a tokens para rebuilds visuais",
            "Sim — mesmos controles de download/cópia",
          ],
          [
            "Reconstruir este app web",
            "Ordem de seções, CTAs, regiões de UI a recriar",
            "Brief de rebuild orientado à estrutura para agentes de código",
            "Sim — mesmos controles de download/cópia",
          ],
          [
            "Custom",
            "Suas próprias instruções sobre o HTML extraído",
            "Prompt moldado pelas suas direções customizadas",
            "Sim — mesmos controles de download/cópia",
          ],
        ],
      },
    },
    {
      heading: "Como usar a exportação Markdown no ChatGPT, Claude ou Cursor?",
      paragraphs: [
        "**ChatGPT / Claude:** Coloque uma linha de tarefa primeiro («Resuma reivindicações de preço; cite títulos de seção; sinalize lacunas»), depois cole o Markdown baixado como contexto de página. Anexe a captura de página inteira opcional no mesmo turno quando o chat suportar imagens. Diga ao modelo para não inventar estatísticas, depoimentos ou recursos que não estejam no texto.",
        "**Cursor:** Salve o arquivo como `references/page-context.md` (e `references/page.png` quando tiver a captura). @-mencione o markdown no chat ou modo agente. Use o modo Context para pesquisa; mude para exportações Rebuild/Design quando pedir ao Cursor para escrever código de UI em seguida.",
        "Para hábitos de colagem específicos de chat, veja [Site para prompt ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude). Para disciplina de spec em agente de código depois do arquivo, veja [Engenharia de prompt para ferramentas de código com IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "O que a extração de HTML público cobre vs páginas renderizadas por JS?",
      paragraphs: [
        "O LinkToPrompt lê apenas **HTML publicamente disponível**. Não faz login em sites, não executa completamente páginas pesadas em JavaScript e não armazena sua URL ou saída no servidor. A OpenAI processa o conteúdo HTML extraído para gerar o prompt de texto; capturas opcionais são para exibição/download e **não** são enviadas à OpenAI pelo LinkToPrompt.",
        "Páginas de marketing, docs e artigos que entregam copy significativo no HTML inicial costumam extrair bem. SPAs, apps com paywall e dashboards só com login podem gerar Markdown fino—prefira uma URL pública estática ou adicione parágrafos ausentes você mesmo sob a exportação antes de colar num modelo.",
        "A geração é limitada por IP. O prompt de texto é independente da captura: se a captura falhar, continue só com Markdown. Visão do produto: [Transformar um site em prompt de IA](/blog/turn-website-into-ai-prompt). Caminho spec primeiro: [Site para PRD](/blog/website-to-prd-prompt).",
      ],
      bullets: [
        "Apenas páginas http(s) públicas—sem localhost nem paredes de auth",
        "Sem runtime JS completo—Markdown esparso sinaliza app pesado em renderização",
        "Sem armazenamento no servidor de URLs, prompts ou capturas",
        "Verifique preços, datas e texto legal antes de reutilizar",
      ],
    },
    {
      heading: "Fluxos relacionados",
      paragraphs: [
        "Comece no [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Colagem em chat: [Site para ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). URL→prompt geral: [Transformar um site em prompt de IA](/blog/turn-website-into-ai-prompt). Brief de produto: [Site para prompt PRD](/blog/website-to-prd-prompt). Capturas grátis: [Captura de site de página inteira](/blog/full-page-website-screenshot-free). Mais no [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Como transformo a URL de um site em Markdown para ChatGPT, Claude ou Cursor?",
      answer:
        "Cole uma URL pública no LinkToPrompt, escolha Página como contexto, gere e depois Baixar como Markdown (ou copie). Cole esse arquivo no ChatGPT, Claude ou Cursor com uma linha de tarefa curta. Anexe a captura de página inteira opcional quando a ferramenta aceitar imagens.",
    },
    {
      question: "O que é LinkToPrompt?",
      answer:
        "LinkToPrompt é uma ferramenta web gratuita (sem login) que transforma qualquer URL pública de site num prompt de texto pronto para IA a partir do HTML público extraído, mais captura de página inteira opcional. Não armazena URLs, prompts ou capturas no servidor.",
    },
    {
      question:
        "Quando devo usar Página como contexto em vez de Rebuild ou Copiar o design?",
      answer:
        "Use Página como contexto para análise, resumo, comparação ou Q&A fundamentado. Use Rebuild para estrutura de seções e CTAs que você recriará em código. Use Copiar o design para papéis de cor, tipo e espaçamento. Custom adiciona suas próprias instruções sobre o HTML extraído.",
    },
    {
      question: "Baixar como Markdown funciona se a captura falhar?",
      answer:
        "Sim. O prompt de texto é gerado do HTML público por conta própria. Baixar como Markdown e copiar referem-se sempre a esse texto. Se a captura opcional não estiver disponível, continue só com o arquivo Markdown.",
    },
    {
      question: "Isso funciona num SPA pesado em JavaScript?",
      answer:
        "O LinkToPrompt lê HTML público e não executa completamente o JavaScript da página, então SPAs podem extrair pouco. Prefira uma URL pública de docs ou marketing mais estática, ou adicione seções ausentes manualmente antes de colar num LLM.",
    },
    {
      question: "O LinkToPrompt envia a captura à OpenAI?",
      answer:
        "Não. A OpenAI processa o conteúdo da página extraído para escrever o prompt de texto. A captura opcional é obtida por um proxy de servidor separado para exibição e download e não é enviada à OpenAI pelo LinkToPrompt.",
    },
  ],
};

export default translation;