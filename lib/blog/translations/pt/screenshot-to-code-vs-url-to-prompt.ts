import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Só captura vs URL para prompt em reconstruções com IA",
  description:
    "Só captura vs URL para prompt para reconstruir sites com IA: o que cada um captura, quando combiná-los e como o LinkToPrompt congela o HTML público num brief de texto.",
  readingTime: "10 min",
  sections: [
    {
      heading:
        "TL;DR: reconstruções só com captura adivinham rótulos; URL para prompt congela o texto",
      paragraphs: [
        "**TL;DR —** Um pedido de “captura para código” **só com imagem** faz o modelo fazer OCR dos pixels e inventar estrutura. Uma exportação **URL para prompt** do [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)) congela o HTML público num brief de texto pronto para IA—títulos, CTAs, ordem das seções—mais uma **captura de tela de página inteira opcional**. Grátis, sem login. Se a captura falhar, o **prompt de texto ainda funciona**. Combine ambos quando puder; não trate nenhum como licença para copiar ativos de outra marca.",
        "Este guia compara as duas abordagens com honestidade—sem rankings, benchmarks nem taxas de sucesso inventadas. Para o fluxo de combinação, veja [Captura para prompt](/blog/screenshot-to-prompt-website-rebuild). Para o básico da extração, veja [Transformar um site em prompt de IA](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "O que um rebuild só com captura pede ao modelo?",
      paragraphs: [
        "Num caminho só com captura você anexa uma imagem (captura de página inteira, faixa recortada ou screenshot do telefone) e pede ao Cursor, v0, Lovable, Bolt, ChatGPT ou Claude para reconstruir a UI. Modelos de visão inferem densidade de layout, peso de cor e hierarquia aproximada.",
        "Mesmo assim eles **adivinham** rótulos exatos de botões, ordem de navegação, nomes de campos de formulário e strings de preço quando o OCR é impreciso ou o texto é pequeno. Os modelos frequentemente inventam contagens de cards, badges e depoimentos que nunca estiveram na página. Esse é o principal modo de falha de captura para código sem uma fonte de verdade em texto.",
      ],
      bullets: [
        "Forte em peso visual, sensação de espaçamento e composição geral",
        "Fraco em strings exatas, ordem de marcos e itens repetidos em listas",
        "Fácil superajustar chrome decorativo que o produto não precisa",
        "Sem restrições de stack integradas a menos que você as escreva",
      ],
    },
    {
      heading: "O que uma exportação URL para prompt captura em vez disso?",
      paragraphs: [
        "O LinkToPrompt busca **HTML público** (com verificações SSRF), extrai sinais úteis da página e usa OpenAI para moldar um prompt de texto polido para seu modo (rebuild, design, context ou custom) e ferramenta alvo. A exportação é evidência do que o documento realmente expõe—não uma sessão de browser ao vivo.",
        "Opcionalmente, a mesma execução pode mostrar uma **captura de página inteira** ao lado do prompt para download. O LinkToPrompt **não** envia essa imagem à OpenAI; apenas o conteúdo extraído alimenta o prompt de texto. Capturas são opcionais; a geração do texto não espera o sucesso da captura.",
        "Limites honestos: apps pesados em JavaScript podem extrair pouco; URLs só com login e localhost ficam fora do escopo; URLs, prompts e capturas não são armazenados no servidor. Fluxo do produto: [Como funciona](/how-it-works).",
      ],
      bullets: [
        "Forte em rótulos, hierarquia de títulos, CTAs e ordem de seções do HTML público",
        "Mais fraco sozinho em espaçamento fino, contraste e densidade visual",
        "Markdown editável que você pode aparar antes de colar num agente",
        "Captura opcional como companheira visual—não uma dependência obrigatória",
      ],
    },
    {
      heading: "Só captura vs URL para prompt: fatos lado a lado",
      paragraphs: [
        "Use a tabela como checklist de arquitetura—não como placar. Escolha com base no que sua página de referência expõe em HTML público e se sua ferramenta de IA aceita imagens no mesmo turno.",
      ],
      table: {
        headers: [
          "Pergunta",
          "Só captura",
          "URL para prompt (texto LinkToPrompt)",
          "Ambos juntos",
        ],
        rows: [
          [
            "Fonte de verdade para o copy",
            "OCR / palpite do modelo",
            "Strings do HTML público extraído",
            "Texto vence em strings; imagem no visual",
          ],
          [
            "Fonte de verdade para sensação de layout",
            "Pixels",
            "Pistas de layout em markdown (muitas vezes incompletas)",
            "Imagem para densidade; texto para regiões",
          ],
          [
            "Funciona se a captura de imagem falhar",
            "Não—a imagem é a entrada",
            "Sim—o prompt de texto ainda funciona",
            "Recuar para só texto",
          ],
          [
            "Melhor primeiro pedido",
            "«Igualar esta imagem; só dados fictícios»",
            "«Seguir este markdown; só dados fictícios»",
            "«Strings do markdown; espaçamento da imagem»",
          ],
          [
            "Risco típico",
            "Rótulos inventados e estatísticas falsas",
            "Regiões não renderizadas por JS ausentes",
            "Escopo excessivo de ambos os artefatos de uma vez",
          ],
        ],
      },
    },
    {
      heading: "Quando preferir URL para prompt primeiro?",
      paragraphs: [
        "Prefira URL para prompt quando o **copy de marketing e a estrutura aparecem no HTML inicial**—docs, landing pages, sites de marketing simples. Você quer rótulos de nav congelados, ordem H1/H2 e verbos de CTA antes do polimento visual.",
        "Também prefira quando seu agente de código é **orientado a texto** (muitos agentes de IDE funcionam melhor com um arquivo markdown no repositório que você pode @-mencionar). Salve a exportação limpa como `reference/page.md`, adicione stack e não-objetivos, depois itere com checklists de rótulos em vez de «mais parecido».",
        "Handoffs por stack: [URL para Next.js App Router](/blog/url-to-nextjs-prompt), [URL para React e Tailwind](/blog/url-to-tailwind-react-prompt), [URL para HTML e CSS](/blog/url-to-html-css-prompt), [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Quando uma captura basta—ou é melhor como artefato principal?",
      paragraphs: [
        "Lidere com captura quando o HTML público é fino mas a **página de marketing renderizada ainda pinta um layout claro** que você vê numa captura de página inteira. Anote você mesmo as strings que faltam antes do prompt—não invente preços de concorrentes nem depoimentos.",
        "Capturas também ajudam após um brief de texto sólido quando espaçamento, densidade de cards ou crop do hero ainda parecem errados. Isso é combinação, não só captura: mantenha o markdown como fonte de verdade de strings. Opções gratuitas de captura: [Captura de site de página inteira grátis](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Como executar o fluxo híbrido honesto?",
      paragraphs: [
        "1. Cole uma URL pública http(s) no [LinkToPrompt](https://www.linktoprompt.com/en). Escolha **Reconstruir este app web** (ou **Copiar o design** para tokens). Mantenha a captura opcional ativada se planeja anexar imagem.",
        "2. Edite o markdown: corrija nomes de produtos, remova chrome ruidoso, adicione stack («Next.js App Router, TypeScript, Tailwind») e não-objetivos («sem auth, só dados fictícios, sem estatísticas inventadas»).",
        "3. Baixe a captura quando aparecer. No mesmo turno do agente, cole o texto e anexe a imagem. Diga explicitamente: texto para strings e ordem de seções; imagem para espaçamento e peso visual.",
        "4. Aceite uma tela ou uma faixa de UI por primeira passagem. Pedidos por seção: [Copiar uma seção de UI](/blog/copy-ui-section-from-website-ai). Disciplina de spec: [Engenharia de prompt para ferramentas de código com IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Guias relacionados",
      paragraphs: [
        "Comece no [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Profundização em combinação: [Captura para prompt](/blog/screenshot-to-prompt-website-rebuild). Extração: [Transformar um site em prompt de IA](/blog/turn-website-into-ai-prompt). Visão da marca: [O que é LinkToPrompt?](/blog/what-is-linktoprompt). Mais no [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Captura para código é melhor que URL para prompt?",
      answer:
        "Nenhum é universalmente melhor. Só captura é mais forte na sensação visual e mais fraco em rótulos exatos. URL para prompt congela strings e estrutura do HTML público. Muitos rebuilds funcionam melhor quando você combina ambos e deixa o texto vencer no copy.",
    },
    {
      question: "O LinkToPrompt exige captura para o prompt de texto?",
      answer:
        "Não. O prompt de texto pronto para IA é gerado do HTML público de forma independente. Uma captura de página inteira é opcional. Se a captura falhar, o prompt de texto ainda funciona.",
    },
    {
      question: "O LinkToPrompt envia capturas à OpenAI?",
      answer:
        "Não. A OpenAI processa o conteúdo da página extraído para gerar o prompt de texto. Capturas são obtidas por um proxy de servidor separado para exibição e download e o LinkToPrompt não as envia à OpenAI.",
    },
    {
      question: "Quando devo usar só captura?",
      answer:
        "Quando você só tem uma imagem, ou quando o HTML público é fino demais para extrair estrutura útil mas a página renderizada ainda é clara visualmente. Liste manualmente rótulos críticos antes do prompt para o modelo não inventá-los.",
    },
    {
      question: "O que é URL para prompt com LinkToPrompt?",
      answer:
        "Você cola uma URL pública; o LinkToPrompt busca HTML público e produz um prompt de texto pronto para IA (muitas vezes com sinais de design system quando presentes), mais uma captura de página inteira opcional. Grátis, sem login, e não armazena URLs, prompts nem capturas no servidor.",
    },
    {
      question: "Posso reconstruir um produto inteiro com uma captura ou um prompt?",
      answer:
        "Trate a primeira passagem como uma tela ou uma faixa de UI. Produtos completos precisam de várias referências, seus próprios ativos de marca e não-objetivos explícitos. O LinkToPrompt não concede direitos para copiar marcas ou branding distintivo de outra empresa.",
    },
  ],
};

export default translation;