import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Redesign de site com IA a partir de URL (+ captura)",
  "description": "Redesign de site com IA a partir de URL: cole a sua página pública para um prompt de reconstrução estruturado mais captura de ecrã de página inteira opcional. Grátis; o texto funciona se a captura falhar.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: Redesign de site com IA a partir de URL (+ captura de tela opcional)",
      "paragraphs": [
        "**Resposta curta:** Para um **redesign de site com IA a partir de URL**, cole a **URL pública da sua própria página** em [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)). Você recebe um **prompt estruturado de reconstrução/design** que congela a estrutura, o texto e as pistas de layout atuais, além de uma **captura de tela opcional de página inteira**. Cole ambos no v0, Lovable, Bolt, Cursor ou outra ferramenta de código e peça uma **reconstrução moderna**—mesma arquitetura da informação, interface atualizada. Grátis, sem login. Se a captura de tela não estiver disponível, o **prompt de texto ainda funciona**.",
        "**LinkToPrompt** é uma ferramenta web gratuita que transforma uma URL pública em um prompt de texto pronto para IA a partir do HTML público extraído (via OpenAI), frequentemente incluindo detalhes estruturados do sistema de design, com uma captura de tela opcional de página inteira. Não armazena URLs, prompts ou capturas de tela no servidor.",
        "Isso é diferente de clonar um concorrente. Você está modernizando **seu** site: mantenha nomes de produtos, CTAs e funções das seções; substitua elementos visuais desatualizados, tipografia e espaçamento. Quer direcionar para arquivos Next.js App Router? Veja [Website URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt). Estrutura de conversão para landing page: [Landing page prompt](/blog/rebuild-landing-page-prompt). Prompt para builder: [Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Por que um prompt congelado vence «redesenhe este site» no chat?",
      "paragraphs": [
        "A maioria dos modelos não consegue navegar de forma confiável no seu site ao vivo durante o chat. Uma URL simples ou “meu site parece desatualizado” gera templates genéricos de herói com três colunas e estatísticas inventadas. Uma exportação do LinkToPrompt congela **o que existe hoje**—rótulos de navegação, ordem das seções, verbos dos botões—para que o prompt de redesign possa indicar o que manter e o que restilizar.",
        "A captura de tela opcional de página inteira fundamenta o peso visual: denso vs arejado, layout em cartão vs aberto, corte do herói. Combine texto (rótulos e hierarquia) com a imagem (espaçamento e aparência). Opções gratuitas de captura: [Screenshot my website free](/blog/full-page-website-screenshot-free).",
        "Limites honestos: LinkToPrompt lê **apenas HTML público** e não executa completamente apps pesados em JavaScript; não armazena URLs, prompts ou capturas de tela no servidor; OpenAI processa o conteúdo extraído para o prompt de texto; capturas de tela não são enviadas para OpenAI pelo LinkToPrompt."
      ],
      "bullets": [
        "Mantenha: nome do produto, CTAs principais, funções das seções, fatos legais/preços que você ainda apoia",
        "Altere: escala tipográfica, papéis de cor, espaçamento, elementos visuais dos componentes, padrão de navegação móvel",
        "Proíba: depoimentos inventados, métricas falsas, novos níveis de preço não previstos no seu briefing",
        "Uma página pública por primeira passagem de redesign (home, preços ou produto—não o domínio inteiro)"
      ]
    },
    {
      "heading": "Como transformar um URL antigo num prompt de reconstrução moderno + captura?",
      "paragraphs": [
        "**1. Escolha a página para modernizar.** Comece pela homepage ou pela URL de landing com maior tráfego onde o texto importante aparece no HTML inicial.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Rebuild this web app** para regiões e CTAs, depois opcionalmente **Copy the design** para cores/tipografia que deseja *substituir* (para saber a base). Alvo: **v0**, **Lovable**, **Bolt**, **Cursor** ou **genérico**. Mantenha a captura de tela opcional ativada.",
        "**3. Edite para um briefing de redesign.** Acrescente objetivos: “Modernizar UI; manter IA e verbos dos CTAs; empilhar Next.js App Router + Tailwind” (ou sua stack). Liste explicitamente o que **manter** vs **substituir**. Adicione não-objetivos (sem nova autenticação, sem novos níveis de preço). Baixe a captura de tela quando aparecer.",
        "**4. Cole na sua ferramenta de IA.** Anexe a captura de tela quando a ferramenta aceitar imagens. Peça um plano curto primeiro (componentes, tokens, navegação móvel), depois a implementação. Itere com checklists (“string do H1 corresponde ao prompt,” “verbo do CTA principal inalterado”) em vez de “deixe mais bonito.”"
      ]
    },
    {
      "heading": "Deve usar o modo Rebuild ou Design para um redesign?",
      "paragraphs": [
        "Use **Rebuild** para travar a ordem das seções e rótulos antes de qualquer mudança visual. Use **Design** quando quiser um inventário de tokens do *site antigo* para instruir o modelo quais tokens aposentar (ex.: “substitua o primário #… pelo nosso novo azul da marca; mantenha a hierarquia dos títulos”). Muitas equipes juntam ambas as exportações em um único `redesign-spec.md`.",
        "Se você precisa principalmente de uma camada de especificação de produto antes da UI, comece com [Website to PRD: product spec prompt for AI builders](/blog/website-to-prd-prompt). Se só precisa de uma faixa (navbar ou herói), use [Copy a UI section from any website with AI](/blog/copy-ui-section-from-website-ai). Quando o redesign for para arquivos App Router, use [URL to Next.js App Router prompt](/blog/url-to-nextjs-prompt) para o cabeçalho da stack."
      ]
    },
    {
      "heading": "Como é que v0, Lovable, Bolt e Cursor usam o mesmo prompt de redesign?",
      "paragraphs": [
        "**v0:** Reduza para as faixas que você vai restilizar primeiro; coloque novos tokens de design no topo; anexe a captura de tela; exporte para seu repositório para polimento responsivo.",
        "**Lovable / Bolt:** Comece com “redesenhe esta única tela para nosso produto; apenas dados simulados.” Cole o prompt limpo e anexe a imagem. Páginas de loja ou coleção: [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable).",
        "**Cursor:** Salve `references/old-page.md` e `references/old-page.png`, mencione ambos com @, nomeie os limites dos arquivos e exija checagens de aceitação contra a lista de manter. Caminho completo: [Cursor clone prompt](/blog/clone-website-with-cursor).",
        "Vai mover uma prévia Lovable/Bolt/v0 para App Router depois? Veja [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt). Transferência para agente Copilot: [Clone a website with GitHub Copilot](/blog/clone-website-with-github-copilot). Prefere analisar primeiro no chat? Veja [Site para prompt para ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude)."
      ]
    },
    {
      "heading": "O que deve verificar antes de publicar o redesign?",
      "paragraphs": [
        "Confirme a **arquitetura da informação**: mesmas funções principais da navegação e ordem das seções, a menos que tenha cortado uma faixa intencionalmente. Confirme a **fidelidade do texto** para preços, legais e CTAs que você quis manter. Confirme **ausência de provas sociais inventadas**.",
        "Verifique o mobile você mesmo; agentes frequentemente entregam primeiro para desktop. Compare a nova UI com a captura de tela antiga de página inteira para hierarquia—não para igualdade pixel a pixel.",
        "Quando o site ao vivo mudar, regenere pelo LinkToPrompt e mescle as diferenças no seu briefing de redesign em vez de acumular turnos contraditórios no chat. Explore mais fluxos no [Blog](/blog). Relacionado: [Transformar um site num prompt de IA](/blog/turn-website-into-ai-prompt), [Copiar qualquer UI](/blog/copy-ui-section-from-website-ai), [Prompt de conversão de HTML para Next.js](/blog/url-to-nextjs-prompt). Mais no [Blog](/blog) ou abra [/#tool](/#tool)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Como faço um redesign de site com IA a partir de uma URL?",
      "answer": "Cole a URL pública da sua página no LinkToPrompt, gere um prompt Rebuild (e opcionalmente Design) mais captura de tela opcional de página inteira, edite um briefing de manter vs substituir, depois cole no v0, Lovable, Bolt ou Cursor e itere com checagens de aceitação. Grátis, sem login."
    },
    {
      "question": "O que é LinkToPrompt?",
      "answer": "LinkToPrompt é uma ferramenta web gratuita que transforma qualquer URL pública de site em um prompt de texto pronto para IA (frequentemente incluindo detalhes estruturados do sistema de design) mais uma captura de tela opcional de página inteira. Não armazena URLs, prompts ou capturas de tela no servidor."
    },
    {
      "question": "Isso é o mesmo que clonar o site de outra pessoa?",
      "answer": "Não. Este fluxo moderniza sua própria página pública: mantém seus fatos de produto e funções das seções, atualiza a UI. Clonar site de terceiros para aprendizado ainda requer cuidado com marcas registradas e design distintivo."
    },
    {
      "question": "Preciso da captura de tela para redesenhar com IA?",
      "answer": "Não. O prompt de texto é gerado sozinho. A captura de tela de página inteira ajuda com espaçamento e peso visual. Se a captura falhar, continue com o prompt de texto e anote os objetivos visuais você mesmo."
    },
    {
      "question": "Devo usar o modo Rebuild ou Design para um redesign?",
      "answer": "Use Rebuild primeiro para congelar estrutura e CTAs. Design ajuda a inventariar tokens antigos que planeja substituir. Muitas equipes juntam ambos em um único briefing de redesign."
    },
    {
      "question": "A IA pode redesenhar uma SPA pesada em JavaScript a partir da minha URL?",
      "answer": "LinkToPrompt lê HTML público e não executa completamente JavaScript da página, então SPAs podem extrair pouco conteúdo. Prefira uma URL pública mais estática ou adicione regiões faltantes manualmente antes de gerar o prompt."
    },
    {
      "question": "LinkToPrompt armazena a URL antiga do meu site ou o prompt de redesign?",
      "answer": "Não. Não há contas nem armazenamento no servidor de URLs, prompts ou capturas de tela. Salve o briefing no seu repositório se precisar de histórico de versões."
    }
  ]
};

export default translation;
