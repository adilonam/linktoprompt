import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Transformar site em prompt de IA + captura de página inteira",
  "description": "Cole qualquer URL público para transformar um site num prompt de IA mais captura de ecrã de página inteira opcional. Ferramenta gratuita link para prompt—sem login; o texto funciona se a captura falhar.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: transforme qualquer site em um prompt de IA (+ captura de tela opcional de página inteira)",
      "paragraphs": [
        "**TL;DR —** Para **transformar qualquer site em um prompt de IA**, cole uma URL pública no [LinkToPrompt](https://www.linktoprompt.com/) (ou na [ferramenta da página inicial](/#tool)), escolha um modo e uma ferramenta alvo, e obtenha markdown estruturado pronto para IA mais uma **captura de tela opcional de página inteira**. Gratuito, sem login. Se a captura falhar, o **prompt de texto ainda funciona**. Use a exportação no ChatGPT, Claude, Cursor, Bolt, Lovable, v0 e ferramentas similares. Novo na marca? Veja [O que é LinkToPrompt?](/blog/what-is-linktoprompt). Caminho de colagem no chat: [Site para prompt para ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Quando você quer que um modelo de IA entenda uma página web, o instinto muitas vezes é colar uma captura de tela ou copiar manualmente o texto visível. Capturas de tela perdem a estrutura: títulos, rótulos de botões e campos de formulário viram pixels que o modelo precisa adivinhar. Copiar e colar do navegador traz fragmentos sem hierarquia e muitas vezes inclui elementos de navegação que você não quer. Prefira texto de URL para prompt primeiro; compare as abordagens em [Apenas captura de tela vs URL para prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
        "Caminhos para colar no builder: [Site para prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Caminho para agente local: [Clonar um site com Cursor](/blog/clone-website-with-cursor). Reconstrução multi-ferramenta UI: [Clone de app web: copie qualquer UI com IA](/blog/clone-web-app-ui-with-ai). Entrega para Figma / wireframe: [URL do site para prompt Figma](/blog/website-to-figma-prompt).",
        "Mais três playbooks reutilizam a mesma exportação: [Clone um site com Bolt.new](/blog/clone-website-with-bolt); [Clone um site com v0](/blog/clone-website-with-v0); [Modo agente GitHub Copilot](/blog/clone-website-with-github-copilot). Movendo uma prévia do builder para App Router? Veja [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt). Checklist de especificações: [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools). Pareamento visual: [Captura de tela para prompt](/blog/screenshot-to-prompt-website-rebuild). Explore mais no [Blog](/blog)."
      ]
    },
    {
      "heading": "O que o LinkToPrompt lê — e o que ele ignora?",
      "paragraphs": [
        "LinkToPrompt busca o **HTML publicamente disponível** via HTTP. Ele analisa a estrutura do documento — títulos, parágrafos, links, imagens com texto alternativo e meta tags comuns — e resume sinais de design como cores primárias e famílias de fontes quando aparecem em CSS ou estilos inline.",
        "Ele **não** executa JavaScript como um navegador completo. Aplicativos de página única que renderizam quase tudo no cliente podem retornar conteúdo escasso. Páginas com paywall, dashboards que exigem login e URLs localhost estão fora do escopo. O serviço também **não** armazena suas URLs ou prompts gerados; cada execução é efêmera do ponto de vista da sua sessão.",
        "Conhecer esses limites antecipadamente economiza tempo. Se o texto extraído parecer vazio, abra a mesma URL em uma janela privada sem fazer login. Se ainda estiver escasso, complemente o prompt com suas próprias anotações ou uma URL estática de marketing em vez de um shell de app autenticado."
      ],
      "bullets": [
        "Funciona bem: sites de marketing, blogs, documentação, páginas simples de destino",
        "Resultados mistos: apps pesados renderizados no cliente; tente uma URL pública de landing ou docs",
        "Não se aplica: páginas que exigem autenticação ou respostas não HTML"
      ]
    },
    {
      "heading": "Como transformar uma URL em um prompt clonável utilizável?",
      "paragraphs": [
        "Comece pelo **objetivo**, não pela URL. Reconstruir o produto inteiro requer o modo Rebuild e uma ferramenta alvo orientada a código como Cursor. Explicar a página para o ChatGPT para um briefing de vendas precisa do modo Context. Copiar aparência e sensação precisa do modo Design. A ferramenta adapta os títulos das seções e instruções na saída para essa intenção.",
        "Cole a URL e gere. Revise o markdown para texto principal faltando, rótulos de navegação errados ou links duplicados no rodapé. Edite essas linhas diretamente na saída antes de enviar — pequenos ajustes são melhores que mensagens vagas para o modelo.",
        "Adicione restrições em um bloco curto no topo da sua mensagem: stack tecnológica, “não inventar preços”, pontos de quebra responsivos ou requisitos de acessibilidade. A página extraída fornece **o que** existe; suas restrições indicam **como** o modelo deve usar isso.",
        "Para ferramentas de codificação, combine o prompt gerado com uma nota de repositório ou framework (“Next.js App Router, Tailwind”). Para ferramentas de chat, peça ao modelo para confirmar suposições antes de redigir. Se estiver clonando padrões de UI, leia [Como clonar uma UI de app web com IA](/blog/clone-web-app-ui-with-ai) para frases específicas da ferramenta."
      ]
    },
    {
      "heading": "Qual modo e ferramenta alvo devo escolher?",
      "paragraphs": [
        "**Rebuild** enfatiza regiões de layout, limites de componentes e elementos interativos para que um agente possa recriar uma interface funcional. **Design** destaca tokens — cores, escala tipográfica, espaçamento — e hierarquia visual para trabalho com sistema de design; veja [Copie o sistema de design de um site com IA](/blog/copy-website-design-system-ai). **Context** achata a página em narrativa legível adequada para análise, resumos ou perguntas de produto no ChatGPT e Claude — detalhado em [Site para prompt para ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude). **Custom** permite que você guie com sua própria linha de instrução.",
        "Predefinições de ferramenta alvo ajustam o tom: prompts Cursor mencionam arquivos e componentes; v0, Lovable e Bolt tendem para geração de UI; generic permanece neutro. Você ainda pode editar o texto final; o preset é um ponto de partida, não uma gaiola. Para passos específicos de colagem no builder, veja [Como transformar qualquer site em prompt para Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Rebuild → nova base de código ou paridade de recurso a partir de uma página de referência",
        "Design → guia de estilo ou tema Tailwind a partir de um site existente",
        "Context → pesquisa, crítica ou reescrita de conteúdo a partir de texto ao vivo",
        "Custom → trabalhos específicos (esboço de auditoria de acessibilidade, análise de concorrente)"
      ]
    },
    {
      "heading": "Quais verificações de qualidade devo fazer antes de enviar?",
      "paragraphs": [
        "Verifique **strings críticas**: nome do produto, preços, avisos legais e texto do CTA. A extração pode perder texto dentro de imagens ou elementos canvas; substitua esses manualmente.",
        "Reduza ruído: mega-menus e barras laterais repetitivas de blog adicionam tokens sem valor. Apague seções extras ou peça ao modelo para ignorar navegação/rodapé no seu preâmbulo.",
        "Cheque **links e ativos**: observe quais imagens são importantes para fidelidade da marca versus decorativas. Se as fontes estiverem erradas, adicione uma linha com o nome correto do Google Fonts ou kit Adobe.",
        "Se a página for uma landing page que você planeja recriar, combine este fluxo com [Como escrever um prompt para reconstruir uma landing page](/blog/rebuild-landing-page-prompt) para que sua estrutura e elementos de conversão fiquem explícitos."
      ]
    },
    {
      "heading": "Quando devo regenerar versus editar manualmente?",
      "paragraphs": [
        "Regenerar quando mudar o modo ou a ferramenta alvo — isso reescreve os parágrafos de enquadramento no topo do prompt. Edite manualmente quando a estrutura estiver correta mas alguns fatos estiverem errados; isso é mais rápido e mantém as fronteiras de seção estáveis que o modelo já viu.",
        "Para design iterativo em um agente de codificação, salve o prompt limpo como arquivo no seu repositório (por exemplo `reference-page.md`) e compare as edições entre iterações. Agentes lidam melhor com contexto de arquivo do que colagens repetidas no chat.",
        "A qualidade do prompt ainda importa após a extração. Use a checklist em [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools) para adicionar critérios de aceitação, limites de arquivo e passos de teste para que o modelo não se perca.",
        "Transformar um site em prompt não é mágica — é copiar estruturado com intenção. LinkToPrompt cuida da etapa tediosa de buscar e analisar honestamente; você fornece julgamento, restrições e a próxima ação que quer que a IA tome."
      ]
    },
    {
      "heading": "Mais guias",
      "paragraphs": [
        "Precisa de um esqueleto reutilizável após a extração? Veja [Prompt de clone de app web: um template para copiar e colar](/blog/web-app-clone-prompt-template). Prefere um briefing de especificação de produto? Veja [Site para PRD: prompt de especificação de produto para builders IA](/blog/website-to-prd-prompt). Prefere uma desmontagem estrutural antes de codificar? Veja [Como engenharia reversa um site com IA](/blog/reverse-engineer-website-with-ai). Convertendo uma prévia Lovable/Bolt/v0 para Next.js? Veja [Lovable.dev para Next.js: fluxo de trabalho de prompt IA](/blog/lovable-to-nextjs-prompt). Modernizando seu próprio site? Veja [Redesenhe seu site com IA](/blog/redesign-website-with-ai-prompt). Reconstruindo uma página de loja? Veja [Reconstrua uma loja online com Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Apenas uma seção de UI? Veja [Copie qualquer UI de um site](/blog/copy-ui-section-from-website-ai). Comparando briefs só com imagem vs HTML? Veja [Apenas captura de tela vs URL para prompt](/blog/screenshot-to-code-vs-url-to-prompt). Wireframes Figma: [URL do site para prompt Figma](/blog/website-to-figma-prompt).",
        "Entregas para agentes: [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini / Google AI Studio](/blog/clone-website-with-gemini), [copie qualquer UI](/blog/clone-web-app-ui-with-ai). Capturas gratuitas: [Capture meu site](/blog/full-page-website-screenshot-free). Disciplina de especificação: [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools). Navegue pelo índice completo do [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Como transformo um site em um prompt de IA?",
      "answer": "Cole uma URL pública no LinkToPrompt, escolha um modo e uma ferramenta alvo, depois copie o markdown estruturado. Essa etapa site-para-prompt / link-para-prompt gera títulos, CTAs, dicas de layout e sinais de texto — além de uma captura de tela opcional de página inteira ao lado do texto. Gratuito, sem login."
    },
    {
      "question": "O que é um gerador site-para-prompt ou link-para-prompt?",
      "answer": "Você cola uma URL pública, o LinkToPrompt busca o HTML e gera markdown pronto para IA (e uma captura de tela opcional de página inteira). Você então cola esse briefing congelado no ChatGPT, Claude, Cursor ou outra ferramenta em vez de esperar que o modelo navegue no link ao vivo."
    },
    {
      "question": "O LinkToPrompt fornece um prompt de clone e uma captura de tela?",
      "answer": "Sim. Cada execução produz um prompt de texto pronto para IA a partir do HTML público. Uma captura de tela de página inteira é opcional e exibida ao lado do prompt quando a captura é bem-sucedida. Se a captura falhar, o prompt de texto para clone ainda funciona."
    },
    {
      "question": "O LinkToPrompt pode acessar páginas atrás de login?",
      "answer": "Não. Ele só recupera HTML público. Se o conteúdo aparecer apenas após login, exporte o que precisar manualmente ou use uma URL pública de staging."
    },
    {
      "question": "Ele executa JavaScript na página?",
      "answer": "Não. Ele analisa a resposta HTML inicial. Sites renderizados no cliente podem precisar de uma URL pública diferente ou notas extras suas."
    },
    {
      "question": "Minhas URLs são salvas nos seus servidores?",
      "answer": "O LinkToPrompt foi projetado para não armazenar URLs enviadas ou texto de prompt gerado para recuperação posterior. Trate as saídas como qualquer rascunho sensível e armazene onde preferir."
    },
    {
      "question": "Qual modo devo usar primeiro?",
      "answer": "Use Context para explorar páginas desconhecidas, Design para extração visual e Rebuild quando quiser estrutura parecida com código. Você pode trocar de modo e comparar saídas."
    },
    {
      "question": "Posso usar o prompt comercialmente?",
      "answer": "O prompt descreve conteúdo público de um site de terceiros. Respeite marcas registradas, direitos autorais e termos de uso do site referenciado; o LinkToPrompt não concede direitos para copiar esse site."
    },
    {
      "question": "O que é LinkToPrompt?",
      "answer": "LinkToPrompt é uma ferramenta web gratuita que transforma qualquer URL pública de site em um prompt de texto pronto para IA mais uma captura de tela opcional de página inteira. Não é necessário login, e ele não armazena URLs, prompts ou capturas de tela no servidor."
    }
  ]
};

export default translation;
