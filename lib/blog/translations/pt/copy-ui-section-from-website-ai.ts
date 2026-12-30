import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Copiar qualquer UI de um site com IA (+ captura)",
  "description": "Copie qualquer UI de um site: cole um URL público para um prompt de IA de secção mais captura de ecrã de página inteira opcional. Grátis; o texto funciona se a captura falhar.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: copie qualquer UI / copie seção de UI online — prompt + captura de tela opcional",
      "paragraphs": [
        "**TL;DR —** Para **copiar qualquer UI** ou **copiar uma seção de UI online** sem reconstruir a página inteira, cole uma URL pública no [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), gere um prompt de texto pronto para IA mais captura de tela opcional de página inteira, depois diga ao Cursor, v0, Lovable ou Bolt qual faixa implementar — navbar, hero, pricing, footer, grade de recursos ou FAQ — e o que ignorar. Gratuito, sem login. Se a captura falhar, o **prompt de texto ainda funciona**. Prefere um redesenho de página inteira? Veja [Redesenho de site com IA a partir de URL](/blog/redesign-website-with-ai-prompt).",
        "Isso é diferente de um **clone de app web** em tela cheia ou uma **reconstrução completa de landing page**. Esses guias congelam várias regiões ao mesmo tempo. Aqui você congela **um limite de componente**, para que o modelo entregue uma peça reutilizável em vez de um rascunho extenso da página.",
        "Clones de página inteira: [Clone de app web: copie qualquer UI com IA](/blog/clone-web-app-ui-with-ai). Captura de tela vs resumo em texto: [Apenas captura de tela vs URL para prompt](/blog/screenshot-to-code-vs-url-to-prompt). Mapeamento shadcn/ui + Tailwind: [URL para prompt shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Noções básicas de extração: [Como transformar um site em um prompt de IA](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Por que prompts com escopo de seção superam pedidos vagos de “copiar qualquer UI”?",
      "paragraphs": [
        "Um pedido vago de “copiar qualquer UI” ou “copiar interface online” frequentemente gera uma página inteira de cartões inventados. Um prompt com escopo de seção nomeia a **região**, lista **rótulos e estrutura** da exportação do LinkToPrompt e declara **não-objetivos** (sem footer, sem autenticação, sem segunda faixa de CTA).",
        "Construtores como v0 e Lovable também respondem melhor a resumos do tamanho de um componente. Cursor e Bolt lidam com especificações maiores, mas uma seção por vez ainda revisa mais rápido e mantém os diffs pequenos.",
        "Limites honestos do produto: LinkToPrompt lê **HTML público**, não executa completamente apps pesados em JavaScript e não armazena URLs, prompts ou capturas de tela no servidor. OpenAI processa o conteúdo extraído para o prompt de texto; capturas de tela não são enviadas para OpenAI pelo LinkToPrompt."
      ],
      "bullets": [
        "Uma seção por primeiro prompt (navbar **ou** hero **ou** pricing — não os três juntos)",
        "Markdown editado do LinkToPrompt como evidência; sua stack/não-objetivos no topo",
        "Captura de tela opcional de página inteira para espaçamento/peso apenas daquela faixa",
        "Critérios de aceitação que mencionam apenas os rótulos daquela seção"
      ]
    },
    {
      "heading": "Como gerar um resumo de página e destacar uma faixa de UI?",
      "paragraphs": [
        "Abra [/#tool](/#tool). Cole uma **URL pública http(s)**. Use **Rebuild** quando precisar da ordem das regiões, CTAs e rótulos tipo campo; use **Design** quando precisar principalmente de papéis de cor/tipografia para a mesma faixa. Escolha a ferramenta alvo para a qual você vai colar em seguida.",
        "Gere, baixe a captura de tela opcional quando aparecer, depois **edite o markdown**: exclua faixas que você não está clonando nesta vez. Mantenha os títulos, rótulos de botões e itens aninhados da seção escolhida. Adicione um cabeçalho de escopo em uma linha: “Implemente apenas o cabeçalho do site / nav fixa. Ignore hero e abaixo.”",
        "Se a exportação estiver escassa porque a seção é renderizada no cliente, anote você mesmo os itens faltantes a partir da captura de tela ou de uma rápida inspeção visual — não invente preços de concorrentes ou depoimentos. Mais sobre emparelhar artefatos: [Captura de tela para prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "O que deve conter um prompt para copiar navbar / header?",
      "paragraphs": [
        "Liste o **tratamento do logo** (marca textual vs espaço reservado para imagem), **rótulos da navegação primária na ordem**, **links utilitários** (Login, Docs) e texto do **CTA primário**. Informe se a barra é fixa e se o mobile usa um menu hamburger.",
        "Não-objetivos importam: “Sem busca. Sem troca de localidade. Sem mega-menu — apenas links simples.” Caso contrário, agentes adicionam elementos que você nunca pediu.",
        "No Cursor, peça o arquivo `components/site-header.tsx` (ou equivalente) e um pequeno array mock `navItems`. No v0/Lovable/Bolt, nomeie a tela como “Apenas Header” e cole o bloco editado do LinkToPrompt sob um título `## Reference header`."
      ],
      "bullets": [
        "Strings exatas dos rótulos de navegação da exportação",
        "Comportamento desktop vs mobile em uma frase cada",
        "Rótulo do botão CTA e se é outline ou sólido",
        "Pare quando rótulos e ordem coincidirem; ajuste espaçamento depois"
      ]
    },
    {
      "heading": "Como copiar hero, tabela de preços ou footer com IA?",
      "paragraphs": [
        "**Hero:** Reescreva **H1, subtítulo, CTA primário, CTA secundário** da exportação limpa. Descreva o tipo de âncora visual (foto do produto, ilustração, painel abstrato) — não “imagem bonita à direita”. Informe largura do conteúdo e empilhamento: “Duas colunas no `lg`, empilha no mobile; linha de CTA abaixo do subtítulo.”",
        "**Pricing:** Enumere nomes dos planos, strings de preço conforme mostrado (ou marque como espaços para reescrever), linhas de recursos e qual plano está destacado. Proíba descontos inventados, selos de “mais popular” ou contagem falsa de avaliações, a menos que apareçam no prompt editado.",
        "**Footer:** Agrupe colunas de links por título, informe se há campo para newsletter, e espaços reservados para ícones sociais. Limite o número de colunas para que agentes não inventem profundidade do sitemap.",
        "Para cor/tipografia no nível de token, anexe um trecho curto do modo Design ou veja [Copiar cores e fontes do site com IA](/blog/copy-website-design-system-ai). Landings de conversão completa: [Prompt para landing page para ferramentas de codificação IA](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "Como colar no Cursor, v0, Lovable ou Bolt?",
      "paragraphs": [
        "**Cursor:** Salve a seção aparada como `docs/reference-header.md` (ou hero/pricing/footer), mencione-a com @ e peça um limite de arquivo. Itere com listas de verificação de rótulos, não “deixe mais bonito”. Há hábitos específicos do Cursor: [Como clonar um site com Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Cole uma linha curta da stack + a referência da seção única. Reexecute com uma nota recortada da captura de tela se o espaçamento variar.",
        "**Lovable / Bolt:** Estruture a seção como uma região de tela nomeada com dados mock apenas. Desative templates de autenticação/faturamento se precisar só da UI. Caminho para colar páginas completas: [Site para prompt Lovable, Bolt & v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Em todas as ferramentas, adicione condições de parada de [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools) para que o agente não expanda para seções vizinhas."
      ]
    },
    {
      "heading": "Fluxos de trabalho relacionados",
      "paragraphs": [
        "Precisa da tela inteira em vez de uma faixa? Veja [Clone de app web: copie qualquer UI com IA](/blog/clone-web-app-ui-with-ai) ou o modelo de prompt preenchível [clone de app web](/blog/web-app-clone-prompt-template). Prefere primitivas shadcn/ui? Veja [URL para prompt shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Prefere uma especificação de produto antes da UI? Veja [Site para PRD](/blog/website-to-prd-prompt).",
        "Comparando resumos só com imagem vs HTML: [Apenas captura de tela vs URL para prompt](/blog/screenshot-to-code-vs-url-to-prompt). Transferências entre agentes: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Capturas gratuitas: [Capture meu site / captura de página inteira](/blog/full-page-website-screenshot-free). Navegue pelo [Blog](/blog) ou abra o [LinkToPrompt](https://www.linktoprompt.com/en) para gerar um prompt de seção agora."
      ]
    }
  ],
  "faq": [
    {
      "question": "Como copiar qualquer seção de UI de um site com IA?",
      "answer": "Cole uma URL pública no LinkToPrompt, gere um prompt de texto pronto para IA mais captura de tela opcional de página inteira, exclua todas as seções que você não está reconstruindo e cole o resumo aparado no Cursor, v0, Lovable ou Bolt com uma instrução explícita “implemente apenas esta faixa”. Anexe a captura de tela para referência visual quando disponível."
    },
    {
      "question": "O que significa “copiar UI” ou “copiar interface online” aqui?",
      "answer": "Significa gerar um prompt de IA com escopo de seção a partir de uma URL pública de site — navbar, hero, pricing, footer ou similar — e depois reconstruir essa faixa na sua própria stack. Não é um clonador de pixels com um clique e não concede direitos sobre ativos de marca de outra empresa."
    },
    {
      "question": "O que é LinkToPrompt?",
      "answer": "LinkToPrompt é uma ferramenta web gratuita que transforma qualquer URL pública de site em um prompt de texto pronto para IA (frequentemente incluindo detalhes estruturados do sistema de design) mais uma captura de tela opcional de página inteira. Não requer login e não armazena URLs, prompts ou capturas de tela no servidor."
    },
    {
      "question": "Posso copiar navbar, hero, tabela de preços ou footer separadamente?",
      "answer": "Sim. Trate cada um como uma passagem de prompt própria com seus próprios critérios de aceitação. Misturar várias faixas em uma primeira mensagem geralmente recria um rascunho de página inteira e atrasa a revisão."
    },
    {
      "question": "LinkToPrompt fornece prompt e captura de tela para uma seção?",
      "answer": "LinkToPrompt sempre retorna um prompt de texto pronto para IA a partir do HTML público da página que você colar. A captura de tela de página inteira é opcional e exibida ao lado do prompt quando a captura é bem-sucedida — você então destaca uma seção desse par. Se a captura falhar, o prompt de texto ainda funciona."
    },
    {
      "question": "Isso é o mesmo que “copiar qualquer UI” para um app web inteiro?",
      "answer": "Não. Clones de app ou tela inteira são abordados no guia de clone de app web. Este artigo é para um componente ou faixa de página por vez, para que você obtenha uma seção reutilizável em vez de um layout inteiro."
    },
    {
      "question": "E se a seção estiver faltando na extração do HTML?",
      "answer": "Seções pesadas em JavaScript podem não aparecer no HTML inicial. Prefira uma URL pública mais estática ou liste manualmente os rótulos visíveis da captura de tela antes de enviar o prompt para a ferramenta de codificação."
    },
    {
      "question": "LinkToPrompt é gratuito para este fluxo de trabalho?",
      "answer": "Sim. Você pode colar uma URL pública na ferramenta da página inicial sem conta. Há limites de taxa por IP; o produto não armazena suas URLs, prompts ou capturas de tela no servidor."
    }
  ]
};

export default translation;
