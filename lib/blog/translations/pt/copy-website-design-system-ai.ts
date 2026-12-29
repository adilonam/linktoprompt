import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Copie Cores, Fontes e Tokens de Design de Sites com IA (+ Captura de Tela)",
  "description": "Transforme qualquer URL pública em um prompt estruturado de sistema de design para IA—visão geral, tokens de cores claras/escuras, tipografia, espaçamento, elevação, formas, movimento—além de uma captura de tela opcional de página inteira para Tailwind ou variáveis CSS.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Resposta curta: copie cores, fontes e tokens de design de um site a partir de uma URL",
      "paragraphs": [
        "Para **copiar o sistema de design de um site com IA**, cole uma URL pública no [LinkToPrompt](https://www.linktoprompt.com/) (ou [/#tool](/#tool)) no modo **Copiar o design**. Você recebe um prompt pronto para IA com um **bloco estruturado de sistema de design**—visão geral (personalidade da marca, público, estilo de design), **tokens de cores claras e escuras**, papéis tipográficos, layout/espaçamento, elevação, formas, movimento, voz e notas de componentes—além de uma **captura de tela opcional de página inteira** para referência visual. Capturas de tela isoladas ocultam os papéis dos tokens por trás da iluminação e compressão; o prompt em texto congela os candidatos a tokens editáveis antes que Tailwind ou variáveis CSS os implementem.",
        "Se a captura de tela não estiver disponível, o **prompt em texto ainda funciona**. A extração lê o HTML público e dicas de estilo disponíveis sem execução completa do navegador; trate a saída como um **arquivo de tokens rascunho**, não como diretrizes oficiais da marca do proprietário do site.",
        "Precisa de marcação estática em vez de apenas tokens? Veja [URL para prompt HTML & CSS](/blog/url-to-html-css-prompt). Para reconstruções estruturais, combine com [Clone de app web: copie qualquer UI com IA](/blog/clone-web-app-ui-with-ai) ou [prompts para landing pages](/blog/rebuild-landing-page-prompt). Checklist de especificações: [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "O que o modo Design do LinkToPrompt realmente gera",
      "paragraphs": [
        "O modo Design solicita ao modelo um único prompt pronto para colar que é principalmente uma **especificação técnica de sistema de design** fundamentada em sinais extraídos do site (cores CSS, fontes, títulos, layout, texto). Quando o HTML estático tem CSS limitado, ele ainda deriva tokens coerentes prontos para produção a partir das pistas disponíveis—cor do tema, humor da marca, dicas tipográficas—sem inventar alegações falsas, estatísticas ou depoimentos.",
        "O bloco estruturado normalmente inclui:"
      ],
      "bullets": [
        "Visão geral — personalidade da marca, público-alvo, estilo de design",
        "Cores — notas breves da paleta mais tabelas de tokens claros e escuros (primário, superfícies, sobre superfícies, contorno, inverso e papéis relacionados)",
        "Tipografia — notas de combinação de fontes mais papéis como display, headline, título, corpo, rótulo e tamanhos mono com família, tamanho, peso, altura da linha e espaçamento entre letras",
        "Layout e espaçamento — notas de container/grid mais uma escala de espaçamento (gutter, padding de cartão, seção, margem da página)",
        "Elevação e profundidade — linguagem de sombra/elevação para superfícies, cartões e sobreposições",
        "Formas — passos de raio (de sm até full)",
        "Movimento — tokens de micro-interação (duração, atraso, easing)",
        "Voz e estratégia de conteúdo — tom, capitalização, padrões de rótulos de ação",
        "Componentes — navegação, hero, botões, inputs, cartões, formulários, rodapé e similares com notas concretas de estilo"
      ]
    },
    {
      "heading": "Do bloco do sistema de design para uma tabela de tokens",
      "paragraphs": [
        "Abra o markdown do modo Design e mapeie os valores em **nomes semânticos** que você controla: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Prefira nomes de papéis em vez de hexadecimais puros.",
        "Use o yaml de tipografia como ponto de partida para uma **rampa tipográfica**. Se um tamanho estiver incerto, anote “inferir apenas da hierarquia h1/h2; não inventar uma escala modular completa.”",
        "Peça ao modelo para **implementar tokens primeiro, componentes depois**—evita margens pontuais em cada seção. Para reconstruções estruturais que precisam coincidir com o layout, continue com [Clone de UI de app web com IA](/blog/clone-web-app-ui-with-ai) ou [prompts para reconstrução de landing page](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "Gerando Tailwind, variáveis CSS ou HTML/CSS puro",
      "paragraphs": [
        "Peça ao agente para gerar extensões `tailwind.config` / `@theme` **ou** uma tabela `:root` em `globals.css` **originada do bloco Design**. Exija que utilitários e regras de componentes referenciem variáveis, não hexadecimais espalhados.",
        "Construindo uma página estática? Aponte a mesma exportação do Design para [URL para prompt HTML & CSS](/blog/url-to-html-css-prompt) e exija propriedades CSS customizadas para cada papel de cor e tipografia.",
        "Inclua **notas de contraste**: “primário sobre branco deve atender WCAG AA para texto do corpo; se não, escurecer o primário nos tokens.” Modelos raramente verificam contraste sozinhos, a menos que solicitado.",
        "Ao começar de qualquer URL, [Transformar um site em prompt para IA](/blog/turn-website-into-ai-prompt) explica a seleção do modo. Entregas para builders: [site para Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Superfícies claras/escuras, estados e componentes",
      "paragraphs": [
        "A seção de cores do LinkToPrompt geralmente inclui **tabelas de papéis claras e escuras**. Se você precisar apenas da versão clara para a v1, diga explicitamente; caso contrário, peça ao agente para configurar `prefers-color-scheme` ou um tema escuro baseado em classe a partir dos tokens escuros.",
        "A percepção da marca vive nos **estados de interação**. Estenda o prompt com hover, foco com anel, opacidade desabilitada e estilos de erro usando tokens semânticos (`color-danger`, `ring-danger`) em vez de vermelhos codificados.",
        "Separe **padrões** da **pele da marca**: solicite nomes neutros para componentes (`MarketingHero`, `PricingTable`) e suas próprias cores de marca, a menos que tenha direitos para clonar a marca de referência. Documente o que você intencionalmente não copiou."
      ]
    },
    {
      "heading": "Combine o prompt de design com a captura de tela",
      "paragraphs": [
        "Baixe a captura de tela opcional de página inteira quando ela aparecer e anexe-a ao lado do markdown do Design. O texto fixa os papéis dos tokens; a imagem fixa o peso visual (arejado vs denso, vidro vs plano). Se a captura falhar, continue apenas com o prompt em texto.",
        "Combinação para reconstrução visual: [Captura de tela para prompt em reconstruções de sites](/blog/screenshot-to-prompt-website-rebuild). Notas para captura gratuita: [Captura de tela de página inteira de site](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Manutenção e deriva",
      "paragraphs": [
        "Sites mudam CSS frequentemente. Registre a URL e a data no cabeçalho do seu arquivo de tokens. Regere a saída do modo Design quando a referência for atualizada e compare as mudanças de hex e fontes.",
        "Mantenha prompts modulares: `tokens.md`, `components.md`, `pages.md`. Adicione etapas de verificação de [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools). Entregue tokens para [Cursor](/blog/clone-website-with-cursor) ou [GitHub Copilot](/blog/clone-website-with-github-copilot) da mesma forma que faria com um briefing de reconstrução.",
        "Abra [LinkToPrompt](https://www.linktoprompt.com/) ou [/#tool](/#tool) para gerar um prompt de sistema de design agora."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quais detalhes do sistema de design o LinkToPrompt gera?",
      "answer": "O modo Design produz uma especificação estruturada que normalmente inclui visão geral (personalidade da marca, público, estilo de design), tokens de cores claras e escuras, papéis tipográficos, layout e espaçamento, elevação, formas, movimento, voz/estratégia de conteúdo e notas de estilo de componentes—fundamentada em sinais públicos extraídos do HTML."
    },
    {
      "question": "Como copio cores e fontes de sites com IA?",
      "answer": "Cole uma URL pública no LinkToPrompt no modo Copiar o design, edite o bloco do sistema de design para seus nomes de tokens, anexe opcionalmente a captura de tela de página inteira e depois peça para Tailwind, variáveis CSS ou ferramentas HTML/CSS puras implementarem os tokens antes dos componentes."
    },
    {
      "question": "O modo Design vê CSS computado de temas JavaScript?",
      "answer": "Não. Ele funciona a partir do HTML inicial e estilos disponíveis sem execução completa do navegador. Temas complexos podem precisar de notas manuais do DevTools adicionadas ao prompt."
    },
    {
      "question": "O LinkToPrompt fornece tanto o prompt de design quanto a captura de tela?",
      "answer": "Sim. O modo Design gera um prompt de texto pronto para IA a partir do HTML público, e uma captura de tela opcional de página inteira aparece ao lado quando a captura é bem-sucedida. Se a captura falhar, o prompt em texto ainda funciona."
    },
    {
      "question": "Posso usar o prompt de design para HTML e CSS puros?",
      "answer": "Sim. Mapeie o bloco Design para propriedades CSS customizadas e HTML semântico. Veja o guia URL para prompt HTML & CSS para um cabeçalho de stack estático que combina com a mesma exportação."
    },
    {
      "question": "As cores extraídas vão coincidir exatamente com a produção?",
      "answer": "Nem sempre. Anti-aliasing, sobreposições de imagem e folhas de estilo ausentes causam deriva. Use a extração como ponto de partida e verifique nos fundos-alvo."
    },
    {
      "question": "Devo combinar os modos Design e Rebuild?",
      "answer": "Para reprodução completa da página, sim. Design cuida da aparência e tokens; Rebuild cuida da estrutura das seções e CTAs."
    },
    {
      "question": "O LinkToPrompt salva meus prompts de design?",
      "answer": "Ele foi projetado para não armazenar URLs ou resultados gerados no servidor. Salve os tokens no seu repositório ou ferramenta de design."
    }
  ]
};

export default translation;
