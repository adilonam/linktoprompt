import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Screenshot para Prompt: Combine uma Captura de Página Completa com Texto de IA",
  "description": "Screenshot para prompt: combine uma captura de página completa de um site com a exportação de texto de IA do LinkToPrompt no ChatGPT, Claude, Cursor, v0, Lovable ou Bolt — o prompt ainda funciona se a imagem falhar.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "Prompts de texto e screenshots respondem a perguntas diferentes",
      "paragraphs": [
        "Quando você reconstrói um site com IA, um **prompt de texto** informa ao modelo o que a página diz e como ela está estruturada. Um **screenshot de página completa** mostra como essas partes realmente se parecem juntas: espaçamento, alinhamento, contraste e peso visual que os resumos de HTML frequentemente nivelam.",
        "Emparelhar ambos é a resposta prática para os fluxos de trabalho de “screenshot para prompt” e “screenshot de site para prompt de código”. Cole uma URL pública no [LinkToPrompt](https://www.linktoprompt.com) ou use [a ferramenta da página inicial](/#tool). Você obtém um prompt de texto pronto para IA a partir do HTML público da página, além de um screenshot de página completa opcional que você pode baixar e anexar na mesma sessão de chat ou construtor.",
        "Escolhendo entre resumos apenas com imagem e HTML-first? Veja a comparação honesta [Apenas screenshot vs URL-para-prompt](/blog/screenshot-to-code-vs-url-to-prompt). Para opções de captura gratuitas — incluindo as integradas do Chrome/Firefox versus um fluxo de trabalho de URL — veja [Screenshot do meu site grátis: captura de página completa + prompt de IA](/blog/full-page-website-screenshot-free). Clonando uma barra de navegação, hero ou faixa de preço? Veja [Copiar qualquer UI de um site](/blog/copy-ui-section-from-website-ai). Este guia explica para que cada artefato serve, como o LinkToPrompt os produz e como entregá-los ao ChatGPT, Claude, Cursor, v0, Lovable ou Bolt sem inventar detalhes ausentes."
      ]
    },
    {
      "heading": "O que o LinkToPrompt gera a partir de uma URL",
      "paragraphs": [
        "Você cola uma **URL http(s) pública**. O LinkToPrompt busca o HTML da página (com proteções SSRF), extrai sinais úteis e usa o OpenAI para produzir um prompt refinado ajustado para o seu modo (reconstruir, design, contexto ou personalizado) e ferramenta de destino.",
        "Em paralelo, quando “Incluir screenshot opcional” está ativado, o aplicativo solicita um screenshot de página completa através de seu proxy de screenshot de servidor (apoiado pela API de screenshot do saas-backend). Essa imagem é mostrada ao lado do prompt e pode ser baixada. O screenshot **não** é enviado ao OpenAI pelo LinkToPrompt; apenas o conteúdo da página extraído é usado para escrever o prompt de texto.",
        "Se o screenshot falhar ou não estiver disponível, o **prompt de texto ainda funciona**. A geração não espera pela imagem. Essa separação é importante: URL-para-prompt é o caminho principal; o screenshot é um companheiro visual opcional."
      ],
      "bullets": [
        "Prompt de texto: estrutura, texto, CTAs e dicas de layout do HTML público",
        "Screenshot: prévia opcional de página completa para fundamentação visual",
        "Nenhum histórico de URLs, prompts ou screenshots no lado do servidor",
        "Aplicativos com muito JS podem extrair pouco; o screenshot ainda pode ajudar a preencher lacunas visuais que você anota manualmente"
      ]
    },
    {
      "heading": "Por que a combinação é melhor do que um sozinho",
      "paragraphs": [
        "Um screenshot sozinho força o modelo a **OCR e adivinhar**: rótulos de botões, hierarquia de títulos e campos de formulário tornam-se pixels. Os modelos frequentemente inventam sistemas de espaçamento ou perdem padrões de cartões repetidos. Um prompt de texto sozinho é forte em strings e ordem de seções, mas mais fraco em densidade, espaço em branco e “esta faixa parece mais pesada que aquela”.",
        "Juntos, o prompt de texto é a **fonte da verdade para palavras e estrutura**, e o screenshot é a **fonte da verdade para a aparência**. Peça ao modelo para seguir o markdown para rótulos e ordem de seções, e para corresponder à hierarquia visual da imagem — sem inventar texto que não esteja no prompt.",
        "Para um fluxo de trabalho de extração mais profundo sem o ângulo visual, veja [Como transformar qualquer site em um prompt de IA](/blog/turn-website-into-ai-prompt). Para enquadramento de ferramentas de codificação depois de ter ambos os artefatos, veja [Como clonar uma UI de aplicativo web com IA](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "Passo a passo: URL para prompt + screenshot",
      "paragraphs": [
        "Abra [/#tool](/#tool), cole a URL de referência pública, escolha **Rebuild** (ou Design se você precisar principalmente de tokens), selecione sua ferramenta de destino e deixe o screenshot opcional ativado. Gere.",
        "Examine o markdown primeiro: corrija nomes de produtos, exclua navegação/rodapé ruidosos e adicione restrições de pilha (“Next.js App Router, Tailwind”). Baixe o JPEG do screenshot quando ele aparecer.",
        "No seu construtor de IA, cole o prompt editado e, em seguida, anexe ou cole o screenshot na **mesma** vez, quando o produto suportar imagens. Diga explicitamente ao modelo: “Use o texto para strings e estrutura exatas; use a imagem para espaçamento, alinhamento e peso visual. Não invente preços ou depoimentos.”",
        "Reconstruções de landing pages se beneficiam de um mapa de conversão além deste par — veja [Como escrever um bom prompt para reconstruir uma landing page](/blog/rebuild-landing-page-prompt)."
      ],
      "bullets": [
        "Edite o prompt de texto antes de anexar a imagem",
        "Uma tela de referência por sessão, quando possível",
        "Declare não-objetivos (sem autenticação, apenas dados simulados) no bloco de texto",
        "Se o screenshot estiver faltando, prossiga com o texto e anote as incógnitas visuais você mesmo"
      ]
    },
    {
      "heading": "Como anexar ambos em cada construtor de IA",
      "paragraphs": [
        "**ChatGPT e Claude:** Cole o prompt e, em seguida, carregue ou cole o screenshot baixado na mesma mensagem. Chats com capacidade de visão usam a imagem para o layout, enquanto o texto mantém os rótulos exatos. O LinkToPrompt exibe esta dica quando ChatGPT ou Claude é selecionado como alvo.",
        "**Cursor:** Mantenha o prompt limpo como um arquivo de repositório (por exemplo, `reference-page.md`) e coloque o screenshot em uma pasta `references/`. Mencione ambos na mensagem do agente (`@reference-page.md` mais a imagem). Peça a estrutura primeiro, depois o polimento visual em relação ao screenshot. Para um caminho completo focado no Cursor, veja [Como clonar um site com Cursor](/blog/clone-website-with-cursor).",
        "**v0, Lovable e Bolt:** Cole o prompt de reconstrução ou design no chat do construtor e, em seguida, anexe o screenshot se a UI aceitar imagens. Se um construtor for apenas texto em seu plano, ainda use o prompt de texto e descreva uma ou duas dicas visuais do screenshot em uma breve lista de marcadores (largura máxima do conteúdo, sensação de espaçamento entre cartões, corte da imagem hero). Para uma lista de verificação de colagem construtor por construtor, veja [Lovable, Bolt & v0 prompt de qualquer site](/blog/website-to-lovable-bolt-v0-prompt). Movendo uma prévia finalizada para o Next.js? Veja [Lovable.dev para Next.js: fluxo de trabalho de prompt de IA](/blog/lovable-to-nextjs-prompt).",
        "Em todas as ferramentas, prefira **critérios de aceitação** que citem ambas as fontes: “H1 corresponde à string do prompt” e “o empilhamento do hero corresponde ao screenshot no desktop”. Esse estilo de lista de verificação é expandido em [Engenharia de prompt para ferramentas de codificação de IA](/blog/prompt-engineering-ai-coding-tools). Prefere uma análise de estrutura antes de anexar imagens? Veja [Como fazer engenharia reversa de um site com IA](/blog/reverse-engineer-website-with-ai)."
      ]
    },
    {
      "heading": "Quando o screenshot mais ajuda — e quando não ajuda",
      "paragraphs": [
        "Screenshots ajudam quando a página é **visualmente densa**: camadas sobrepostas, grades incomuns, escalas de tipografia apertadas ou cores de marca que a extração captura apenas parcialmente. Eles também ajudam quando o HTML público é escasso, mas a página de marketing renderizada ainda apresenta um layout claro que você pode ver na captura.",
        "Eles ajudam menos em páginas de documentação longas onde o modelo precisa principalmente de títulos e corpo de texto, ou quando a captura falha. Nesses casos, confie no prompt de texto e adicione suas próprias notas. O LinkToPrompt lê apenas HTML público e não executa totalmente aplicativos com muito JavaScript, então nenhum dos artefatos é um clone perfeito de navegador ao vivo.",
        "Nunca trate um screenshot como licença para copiar branding distintivo ou ativos protegidos. O par é um **auxílio de especificação** para reconstruir com sua própria identidade de produto, a menos que você tenha direitos sobre a referência. Mais transferências de agente estão no [Blog](/blog), incluindo [GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    }
  ],
  "faq": [
    {
      "question": "O que significa “screenshot para prompt” com o LinkToPrompt?",
      "answer": "Significa usar um screenshot de página completa junto com um prompt de texto gerado a partir de uma URL pública. O LinkToPrompt cria o prompt de texto a partir do HTML buscado via OpenAI e pode mostrar um screenshot opcional ao lado para você baixar e anexar em um construtor de IA."
    },
    {
      "question": "O screenshot é necessário para o prompt de texto funcionar?",
      "answer": "Não. O prompt de texto é gerado independentemente. Se o backend do screenshot estiver indisponível ou você desativar a opção, você ainda receberá o prompt pronto para IA."
    },
    {
      "question": "O LinkToPrompt envia o screenshot para o OpenAI?",
      "answer": "Não. O OpenAI processa o conteúdo da página extraído para gerar o prompt de texto. O screenshot é capturado através de um proxy de servidor separado e não é enviado ao OpenAI pelo LinkToPrompt."
    },
    {
      "question": "Posso reconstruir um site apenas a partir de um screenshot?",
      "answer": "Você pode tentar, mas os modelos frequentemente interpretam mal os rótulos e inventam a estrutura. Emparelhar o screenshot com uma exportação de texto URL-para-prompt fornece strings, ordem de seções e restrições mais claras."
    },
    {
      "question": "Qual modo devo usar para um fluxo de trabalho de screenshot de site para prompt de código?",
      "answer": "Use Rebuild quando quiser regiões de layout e dicas interativas para ferramentas de codificação. Use Design quando tokens e hierarquia visual importarem mais. Muitas pessoas geram Rebuild e, em seguida, anexam um breve trecho de Design antes de anexar o screenshot."
    }
  ]
};

export default translation;
