import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Miniatura de Site Gratuita e Captura de Tela da Página Inicial",
  "description": "Captura gratuita de miniatura de site ou captura de tela da página inicial a partir de qualquer URL público — ferramentas do navegador ou LinkToPrompt para a imagem, além de um prompt de texto pronto para IA.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR: como capturar uma miniatura de site ou uma captura de tela da página inicial gratuitamente?",
      "paragraphs": [
        "**TL;DR —** Para uma **captura de miniatura de site** gratuita, **captura de tela da página inicial**, ou imagem de página inteira “**capturar tela do meu site**”: use o “Capture full size screenshot” do Chrome DevTools, “Take Screenshot → Save full page” do Firefox, ou cole um URL público no [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool) para uma imagem opcional de página inteira **mais** um prompt de texto pronto para IA — sem extensão, sem cadastro. A captura do LinkToPrompt é uma referência de página inteira rolável (uma miniatura de chat grande), não um pequeno corte OG. Se a captura falhar, o **prompt de texto ainda funciona**.",
        "Combine as capturas com [Somente captura de tela vs URL para prompt](/blog/screenshot-to-code-vs-url-to-prompt), [Captura de tela para prompt para reconstruções de sites](/blog/screenshot-to-prompt-website-rebuild), ou fluxos de trabalho de agente para [Cursor](/blog/clone-website-with-cursor) e [ChatGPT / Claude](/blog/website-to-prompt-chatgpt-claude). Mais guias: [Blog](/blog)."
      ]
    },
    {
      "heading": "Qual a diferença entre uma captura de miniatura de site e uma captura de tela da página inicial?",
      "paragraphs": [
        "Uma **captura de tela da página inicial** é simplesmente uma captura de página inteira (ou da viewport) do seu URL inicial. Uma **captura de miniatura de site** em chats de reconstrução geralmente significa o mesmo PNG de página inteira usado como uma grande referência visual — não um cartão de pré-visualização social cortado. A imagem opcional do LinkToPrompt é esse estilo de miniatura de página inteira.",
        "Ferramentas do navegador e LinkToPrompt funcionam em páginas que você pode acessar. Apenas URLs http(s) **públicos** funcionam no LinkToPrompt; páginas de login, localhost e painéis privados precisam de uma captura no seu próprio navegador logado."
      ],
      "bullets": [
        "Captura de tela da página inicial = captura do URL inicial (página inteira ou viewport)",
        "Miniatura de chat = PNG de página inteira usado como referência visual ao lado de um prompt",
        "Não é o mesmo que um pequeno corte OG/social",
        "Apenas URLs públicos para LinkToPrompt; use seu navegador para páginas logadas"
      ]
    },
    {
      "heading": "Como faço para capturar a tela do meu site gratuitamente no navegador?",
      "paragraphs": [
        "**Chrome / Chromium / Edge:** Abra o DevTools (F12 ou Ctrl/Cmd+Shift+I), abra o Menu de Comandos (Ctrl/Cmd+Shift+P), digite “screenshot” e escolha **Capture full size screenshot**. O Chrome salva um PNG da página inteira rolável — não apenas da viewport visível.",
        "**Firefox:** Use **Take Screenshot → Save full page** no menu da página ou na ferramenta de captura de tela da barra de ferramentas quando ativada.",
        "As ferramentas do navegador são ideais quando você já tem a aba aberta (incluindo muitas visualizações logadas no seu dispositivo) e precisa apenas de um PNG. Elas **não** produzem um prompt de IA estruturado por si mesmas."
      ],
      "bullets": [
        "Melhor para: páginas que você pode abrir, incluindo muitas visualizações logadas",
        "Saída: apenas imagem",
        "Limitação: sem texto URL→prompt; você descreve ou anexa a imagem por conta própria"
      ]
    },
    {
      "heading": "Posso capturar uma miniatura de site de um URL sem uma extensão?",
      "paragraphs": [
        "Sim. Cole um link http(s) público em [/#tool](/#tool), deixe **Incluir captura de tela opcional** ativado e gere. O LinkToPrompt solicita uma captura de página inteira através de seu proxy de captura de tela do servidor e mostra a imagem ao lado do prompt de IA gerado para que você possa baixá-la.",
        "Na mesma execução, você obtém um prompt markdown pronto para IA (reconstrução, design, contexto ou personalizado) ajustado para sua ferramenta de destino. Essa é a diferença de um site de captura de tela puro: você sai com **ambos** uma referência visual e texto estruturado. Por que a dupla importa: [Captura de tela para prompt](/blog/screenshot-to-prompt-website-rebuild).",
        "Limites honestos: aplicativos com muito JavaScript podem resultar em extração de HTML limitada, mesmo quando a captura de tela parece boa. As capturas de tela podem falhar; quando isso acontece, **o prompt de texto ainda funciona**. O LinkToPrompt não armazena URLs, prompts ou capturas de tela no lado do servidor, e não envia a captura de tela para a OpenAI."
      ]
    },
    {
      "heading": "Quais são os passos para URL → captura de tela de página inteira + prompt de IA?",
      "paragraphs": [
        "1. Abra [LinkToPrompt](https://www.linktoprompt.com/en#tool) — sem necessidade de conta.",
        "2. Cole um URL de site **público** (página de marketing, documentação, landing page).",
        "3. Escolha um modo (Rebuild para clones de UI, Design para tokens, Context para análise) e uma ferramenta de destino.",
        "4. Mantenha a caixa de seleção de captura de tela opcional marcada e, em seguida, gere.",
        "5. Copie ou baixe o prompt de texto; baixe a captura de tela de página inteira quando ela aparecer.",
        "6. No ChatGPT, Claude, Cursor, v0, Lovable ou Bolt, cole o prompt e anexe a imagem na mesma vez, quando o produto suportar visão. Diga ao modelo para usar o texto para rótulos e estrutura exatos, e a imagem para espaçamento e peso visual.",
        "Análise focada no chat: [Site para prompt para ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude). Lista de verificação de codificação: [Engenharia de prompt para ferramentas de codificação de IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Quando devo usar o navegador vs LinkToPrompt para uma captura de tela da página inicial?",
      "paragraphs": [
        "Use **DevTools do navegador / salvamento de página inteira do Firefox** quando você já tem a aba aberta — especialmente para visualizações autenticadas que só você pode ver — ou quando você precisa de um PNG e nada mais.",
        "Use **LinkToPrompt** quando você quiser uma **captura de tela de site a partir de URL** gratuita mais um prompt de IA reutilizável em uma única etapa, sem uma extensão — ideal para sites de referência públicos que você está reconstruindo, redesenhando ou analisando.",
        "Ignore ambos para páginas que você não pode acessar publicamente e não pode abrir por conta própria. Nenhuma ferramenta de captura de tela gratuita pode legalmente ignorar a autenticação para você. Noções básicas de extração: [Transforme um site em um prompt de IA](/blog/turn-website-into-ai-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Como faço para capturar uma miniatura de site gratuitamente?",
      "answer": "Use o “Capture full size screenshot” do Chrome DevTools, “Save full page” do Firefox, ou cole um URL público no LinkToPrompt para uma captura opcional de página inteira que funciona como uma miniatura de chat grande — além de um prompt de texto pronto para IA. Sem extensão ou conta para o caminho do LinkToPrompt."
    },
    {
      "question": "Como faço para capturar a tela da página inicial gratuitamente?",
      "answer": "Abra sua página inicial e use o “Capture full size screenshot” do Chrome DevTools ou “Save full page” do Firefox, ou cole o URL público da página inicial no LinkToPrompt para uma captura opcional de página inteira mais um prompt de texto pronto para IA."
    },
    {
      "question": "Como faço para capturar a tela do meu site gratuitamente?",
      "answer": "Abra a página e use a captura de página inteira do navegador, ou cole o URL público no LinkToPrompt para uma imagem opcional de página inteira mais um prompt de texto pronto para IA. Páginas que exigem login precisam de uma captura no seu próprio navegador logado."
    },
    {
      "question": "Posso capturar uma miniatura de site de qualquer site público gratuitamente?",
      "answer": "Sim, para URLs públicos: use as ferramentas de página inteira do navegador em uma aba que você pode abrir, ou cole o URL no LinkToPrompt para uma captura opcional de página inteira que funciona como uma miniatura de chat grande (não um pequeno corte OG), além de um prompt de texto pronto para IA."
    },
    {
      "question": "O LinkToPrompt pode capturar telas de páginas protegidas por login?",
      "answer": "Não. Ele funciona apenas com URLs publicamente acessíveis. Para páginas logadas, capture a tela no seu próprio navegador enquanto estiver logado."
    },
    {
      "question": "A captura de tela é necessária para o prompt de IA?",
      "answer": "Não. O LinkToPrompt sempre gera o prompt de texto a partir do HTML público via OpenAI. A captura de tela é opcional; se falhar ou você a desativar, o prompt ainda funciona."
    },
    {
      "question": "O LinkToPrompt envia a captura de tela para a OpenAI?",
      "answer": "Não. A OpenAI processa o conteúdo da página extraído para escrever o prompt de texto. A captura de tela é feita através de um proxy de servidor separado e não é enviada para a OpenAI pelo LinkToPrompt."
    },
    {
      "question": "Preciso de uma extensão de navegador para uma captura de tela de site a partir de um URL?",
      "answer": "Não com o LinkToPrompt: cole o URL público na ferramenta da página inicial. A captura de página inteira nativa do navegador também não precisa de extensão — apenas o DevTools ou a ferramenta de captura de tela integrada do Firefox."
    }
  ]
};

export default translation;
