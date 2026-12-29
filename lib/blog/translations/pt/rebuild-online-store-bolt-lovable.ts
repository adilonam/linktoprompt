import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Reconstruir uma loja online com Bolt ou Lovable (prompt por URL + captura)",
  description:
    "Transforme qualquer loja pública ou página de produto em um prompt de IA para Bolt.new ou Lovable, mais uma captura de página inteira opcional—e reconstrua com dados de catálogo simulados.",
  readingTime: "12 min",
  sections: [
    {
      heading:
        "Resposta curta: URL da loja → prompt Bolt/Lovable + captura",
      paragraphs: [
        "Para reconstruir uma **loja online** ou página de e-commerce com **Bolt.new** ou **Lovable**, cole uma URL pública de produto, coleção ou vitrine em [LinkToPrompt](https://www.linktoprompt.com/) (ou [a ferramenta da página inicial](/#tool)). Você recebe um **prompt de texto** pronto para IA que congela rótulos, ordem de seções e sinais de cartão de produto, mais uma **captura de página inteira opcional**. Cole ambos no Bolt ou Lovable como brief do construtor de loja—não dependa de um chat vago “clone esta loja”.",
        "O LinkToPrompt lê apenas **HTML público** e não executa totalmente vitrines pesadas em JavaScript. Se a captura não estiver disponível, o **prompt de texto ainda funciona**. Este guia é para **uma tela de loja** (início, coleção ou PDP)—não um backend de pagamentos completo.",
        "Para passos gerais de colagem Lovable/Bolt/v0 em qualquer site, veja [Transformar qualquer site em prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Para estrutura de conversão de landing, veja [Prompt para reconstruir landing pages](/blog/rebuild-landing-page-prompt). Para condições de parada, veja [Engenharia de prompt para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "O que um prompt de reconstrução de loja deve capturar",
      paragraphs: [
        "Vitrines falham em construtores de IA quando o modelo inventa um layout genérico de “três cartões de produto + depoimentos falsos”. Um bom brief de loja nomeia as **regiões** que você viu: barra de anúncio, cabeçalho/nav, hero ou banner de categoria, grade de produtos (colunas e campos do cartão), UI de filtros/ordenação se houver, faixa de confiança, links do rodapé e CTAs principais (“Adicionar ao carrinho”, “Ver coleção”).",
        "Cartões de produto costumam precisar de: título, preço (ou faixa), alt da imagem ou nota de placeholder, texto de badge (“Promoção”, “Novo”) e ações secundárias. PDPs precisam de: galeria, descrição, título, preço, seletores de variante (tamanho/cor) só como rótulos, controle de quantidade, botão principal de compra e abas abaixo da dobra (descrição, envio, avaliações) com regras honestas de “texto de avaliação simulada”.",
        "Declare **não objetivos** cedo: sem gateway de pagamento real, sem sync de estoque, sem admin, apenas SKUs simulados. Isso impede Bolt e Lovable de montar metade de uma plataforma de commerce que você não pediu.",
      ],
      bullets: [
        "Uma URL pública por primeira passagem (início, PLP ou PDP—não o catálogo inteiro)",
        "Produtos e preços simulados apenas do texto do prompt",
        "Não objetivos explícitos: APIs de checkout, impostos, calculadoras de frete",
        "Sem avaliações inventadas, contagens de reviews ou claims de “bestseller”",
      ],
    },
    {
      heading: "Passo a passo: LinkToPrompt → Bolt ou Lovable",
      paragraphs: [
        "**1. Escolha uma URL de loja pública.** Prefira vitrine de marketing, página de coleção ou produto onde títulos e preços apareçam no HTML inicial. Carrinhos só com login e checkouts SPA pesados costumam extrair pouco—veja [Como funciona](/how-it-works).",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool), cole a URL, escolha **Rebuild this web app**, defina a ferramenta alvo como **Bolt** ou **Lovable** e mantenha a captura opcional se for anexar imagem. Gere, depois edite: corrija nomes de marca, corte ruído legal/rodapé e liste linhas de produtos simulados importantes.",
        "**3. Baixe a captura.** Quando a captura funcionar, salve a imagem de página inteira ao lado do markdown. Capturas **não** são enviadas à OpenAI pelo LinkToPrompt; a OpenAI só processa HTML extraído para o prompt de texto. Se falhar, continue só com texto.",
        "**4. Cole no Bolt ou Lovable.** Comece com um objetivo de uma linha (“Reconstruir esta página de coleção como loja demo com dados simulados; sem checkout”). Cole o markdown limpo. Anexe a captura no mesmo turno se o construtor aceitar imagens. Peça um plano curto de seções antes do código.",
        "**5. Itere com checklists.** Compare rótulos de nav, ordem dos campos do cartão e verbos de CTA com o prompt. Responda só com divergências—“grade é 3 colunas não 4”, “string de preço deve bater com o prompt”—não “deixe mais premium”.",
      ],
      bullets: [
        "Ferramenta alvo Bolt ou Lovable antes de gerar",
        "Markdown editado é a fonte da verdade, não a URL do concorrente no meio do chat",
        "Captura opcional; prompt de texto obrigatório",
        "Uma tela até a estrutura coincidir, depois polimento visual",
      ],
    },
    {
      heading:
        "Estrutura de prompt de exemplo (construtor de loja Bolt.new / Lovable)",
      paragraphs: [
        "Modele a exportação do LinkToPrompt em um brief executável. Use este esqueleto quando buscarem um **bolt.new lovable ai shop builder prompt**:",
      ],
      bullets: [
        "Objetivo: Reconstruir esta única tela de vitrine/coleção/produto como loja demo",
        "Stack: React + Tailwind (ou padrão do construtor); só dados simulados; sem auth; sem provedor de pagamento",
        "Não objetivos: estoque ao vivo, Stripe/PayPal, e-mails de pedido, admin multi-loja",
        "Referência: colar o markdown de rebuild do LinkToPrompt limpo em “Page structure”",
        "Catálogo: listar N produtos simulados com título, preço, descrição curta do prompt",
        "Visual: anexar captura de página inteira opcional; texto vence em rótulos, imagem em espaçamento",
        "Aceite: ordem de seções ok; campos do cartão ok; sem depoimentos, notas ou prêmios inventados",
      ],
    },
    {
      heading: "Bolt vs Lovable para demos de vitrine",
      paragraphs: [
        "**Bolt** costuma responder bem quando o prompt parece brief de produto: nome da tela, job do usuário (“navegar coleção e abrir produto”), campos e ações principais. Prefixe stack e não objetivos, depois o corpo do LinkToPrompt. Após a primeira geração, compare nav e strings de preço com o prompt.",
        "**Lovable** funciona parecido no chat: cole primeiro a exportação editada, anexe a captura quando possível e proíba inventar prova social. Escopo apertado—home da loja ou um PDP—antes de pedir gavetas de carrinho ou UI de checkout em várias etapas.",
        "Se quiser a preview depois em um repo Next.js App Router seu, use [Lovable.dev para Next.js: fluxo de prompt com IA](/blog/lovable-to-nextjs-prompt). Para Cursor ou Copilot em vez de construtor hospedado, veja [Clonar um site com Cursor](/blog/clone-website-with-cursor) e [Clonar um site com GitHub Copilot](/blog/clone-website-with-github-copilot).",
      ],
    },
    {
      heading: "Limites honestos para páginas de e-commerce",
      paragraphs: [
        "Muitas lojas modernas hidratam grades de produto em JavaScript. O LinkToPrompt pode devolver um shell fino mesmo com captura completa. Mantenha a captura para layout e cole manualmente títulos/preços visíveis no prompt antes de enviar ao Bolt ou Lovable.",
        "O LinkToPrompt não armazena URLs, prompts ou capturas no servidor. Trate a exportação como rascunho: substitua branding do concorrente pelo seu antes de algo voltado ao cliente. Direitos autorais, marcas e trade dress ainda se aplicam a designs distintos de loja.",
        "Nunca peça ao modelo para inventar métricas de conversão, notas de avaliação ou badges de escassez ausentes do texto público. Alternativas gratuitas de captura: [Captura de página inteira gratuita de qualquer URL](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Fluxos relacionados",
      paragraphs: [
        "Caminho geral de construtor: [Transformar qualquer site em prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Clonagem de UI: [Clonar UI de app web com IA](/blog/clone-web-app-ui-with-ai). Básicos de URL: [Transformar site em prompt de IA](/blog/turn-website-into-ai-prompt).",
        "Checklist de spec: [Engenharia de prompt para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools). Esqueleto reutilizável: [Modelo de prompt de clone de app web](/blog/web-app-clone-prompt-template). Navegue o [Blog](/blog) ou abra [LinkToPrompt](https://www.linktoprompt.com/) para gerar seu prompt de loja agora.",
      ],
    },
  ],
  faq: [
    {
      question:
        "O LinkToPrompt pode criar um prompt de construtor de loja Bolt.new ou Lovable a partir de uma URL de loja?",
      answer:
        "Sim. Cole URL pública de loja, coleção ou produto, escolha Rebuild, defina alvo Bolt ou Lovable e copie o markdown pronto para IA. Uma captura de página inteira opcional pode acompanhar o prompt para ancoragem visual.",
    },
    {
      question:
        "Preciso da captura para reconstruir uma vitrine no Bolt ou Lovable?",
      answer:
        "Não. O prompt de texto é gerado independentemente. Use a captura quando funcionar e o construtor aceitar imagens; se falhar, continue com o texto e anote lacunas visuais você mesmo.",
    },
    {
      question: "Isso reconstrói todo o meu backend de e-commerce?",
      answer:
        "Não. Limite a primeira passagem a uma tela visível com dados de catálogo simulados. Pagamentos reais, estoque, impostos e pedidos ficam fora do escopo de um brief de UI URL-para-prompt.",
    },
    {
      question:
        "E se a grade de produtos estiver vazia no prompt extraído?",
      answer:
        "Muitas lojas renderizam produtos com JavaScript no cliente. Prefira URL onde títulos apareçam no HTML inicial, ou cole manualmente linhas visíveis no prompt antes de enviar ao Bolt ou Lovable.",
    },
    {
      question: "É ok clonar o design da loja de um concorrente?",
      answer:
        "Use páginas públicas como referência de aprendizado ou protótipo, depois reconstrua com seu branding, copy e imagens. Direitos autorais, marcas e trade dress ainda se aplicam. O LinkToPrompt não concede direitos sobre os sites buscados.",
    },
    {
      question: "Por onde começo no app?",
      answer:
        "Abra a ferramenta na home em linktoprompt.com, cole a URL pública da loja, gere o prompt (e captura opcional), edite o markdown e cole no Bolt ou Lovable.",
    },
  ],
};

export default translation;