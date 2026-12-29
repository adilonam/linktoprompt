import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de URL para HTML e CSS: transforme qualquer site em código estático limpo (+ captura)",
  "description": "Converta qualquer URL pública de site em um prompt de IA de HTML e CSS limpo mais uma captura de tela de página inteira opcional—marcação semântica, propriedades personalizadas CSS e layout responsivo para ChatGPT, Claude, Cursor ou qualquer agente de código.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Resposta curta: URL → prompt de HTML e CSS limpo (+ captura)",
      "paragraphs": [
        "Para transformar uma **URL pública de site em HTML e CSS limpos** com IA, cole a URL no [LinkToPrompt](https://www.linktoprompt.com/) (ou [a ferramenta da página inicial](/#tool)). Você recebe um **prompt de texto** pronto para IA que congela estrutura, rótulos e pistas de layout do HTML público, mais uma **captura de tela de página inteira opcional**. Cole ambos no ChatGPT, Claude, Cursor ou qualquer agente de código e peça **HTML semântico + CSS simples**—não uma pilha de framework—a menos que queira deliberadamente.",
        "Use **Reconstruir este web app** quando precisar da ordem das seções, landmarks e CTAs. Use **Copiar o design** quando precisar sobretudo de cores, papéis tipográficos e espaçamento para expressar como propriedades personalizadas CSS. Se a captura não estiver disponível, o **prompt de texto ainda funciona**.",
        "Prefere React + Tailwind? Veja [URL de site para React e Tailwind](/blog/url-to-tailwind-react-prompt). Migrar pré-visualização de builder para o App Router? Veja [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt). Fundamentos de extração: [Transformar um site em prompt de IA](/blog/turn-website-into-ai-prompt). Tokens de design: [Copiar cores e fontes de site com IA](/blog/copy-website-design-system-ai). Pareamento visual: [Captura para prompt em reconstruções web](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Por que «converter este site em HTML/CSS» falha sem um brief congelado",
      "paragraphs": [
        "A maioria dos modelos de chat não consegue rastrear uma página ao vivo no meio da conversa de forma confiável. Uma URL solta ou «clone esta página em HTML e CSS» produz grids de cartões genéricos, estatísticas inventadas e marcação que ignora a hierarquia de referência. Uma exportação do LinkToPrompt congela **o que o HTML público realmente mostra**—rótulos de navegação, ordem dos títulos, verbos dos botões—para que sua linha de stack («um arquivo HTML + um arquivo CSS, sem framework») tenha algo concreto para mapear.",
        "A captura de página inteira opcional ancora o peso visual: denso vs arejado, largura fixa vs fluida, recorte do hero. Combine texto (rótulos e hierarquia) com a imagem (espaçamento e aparência). Como o LinkToPrompt funciona de ponta a ponta: [Como funciona](/how-it-works).",
        "Limites honestos: o LinkToPrompt lê **apenas HTML público** e não executa totalmente apps pesados em JavaScript; não armazena URLs, prompts ou capturas no servidor; a OpenAI processa o conteúdo extraído para o prompt de texto; capturas não são enviadas à OpenAI pelo LinkToPrompt."
      ],
      "bullets": [
        "Uma URL pública / uma tela por primeira passagem HTML e CSS",
        "Markdown do LinkToPrompt editado como evidência; seu stack por cima",
        "Captura de página inteira opcional para espaçamento e peso visual",
        "Substitua logotipos, marcas registradas e branding distinto de terceiros antes de publicar"
      ]
    },
    {
      "heading": "Passo a passo: URL pública → prompt HTML e CSS + captura",
      "paragraphs": [
        "**1. Escolha uma tela pública.** Prefira URL de marketing, documentação ou landing onde títulos e CTAs apareçam no HTML inicial. Shells fortemente renderizados no cliente podem extrair pouco.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Reconstruir este web app** para regiões e CTAs e/ou **Copiar o design** para papéis de cor/tipo que expressará como variáveis CSS. Destino: **ChatGPT**, **Claude**, **Cursor** ou **generic**. Mantenha a captura opcional ativada.",
        "**3. Edite em um brief de HTML e CSS estático.** Antepõe linhas de stack: «Um único `index.html` + `styles.css`. Landmarks semânticos (`header`, `main`, `nav`, `section`, `footer`). Propriedades personalizadas CSS para cores e tipografia. CSS Grid / Flexbox responsivo. Sem React, sem Tailwind salvo se eu pedir.» Liste **não objetivos** (sem autenticação, apenas texto simulado). Baixe a captura quando aparecer.",
        "**4. Cole na sua ferramenta de IA.** Anexe a captura quando a ferramenta aceitar imagens. Peça primeiro um esboço curto de landmarks, depois marcação e CSS. Itere com checklists («string H1 coincide com o prompt», «verbo do CTA principal inalterado», «`--color-primary` usado em vez de hex bruto nos componentes») em vez de «deixe mais bonito»."
      ]
    },
    {
      "heading": "Modelos de prompt prontos para colar em HTML e CSS",
      "paragraphs": [
        "Depois de gerar e limpar a exportação do LinkToPrompt, antepõe um destes cabeçalhos de stack para o modelo permanecer em HTML/CSS simples:"
      ],
      "bullets": [
        "Página estática única: «Reconstrua esta tela como HTML5 semântico + um arquivo CSS externo. Use propriedades personalizadas CSS para cores, tipografia, raios e espaçamento. Layout com Flexbox e CSS Grid. Media queries mobile-first. Sem frameworks, sem estilos inline exceto onde inevitável.»",
        "Tokens de design primeiro: «Do bloco modo Design abaixo, produza uma tabela de propriedades personalizadas `:root` (cores claro/escuro se houver, rampa tipográfica, escala de espaçamento, raios). Depois implemente as seções Rebuild usando apenas essas variáveis.»",
        "Recorte de seção: «Implemente apenas o hero (ou nav / pricing / footer) como fragmento HTML autocontido + CSS com escopo. Corresponda às strings de rótulo do prompt. Deixe outras regiões como comentários HTML.»",
        "Passagem de QA: «Compare com o prompt de referência: mesma ordem de landmarks, mesmo verbo do CTA principal, sem depoimentos ou métricas inventados. Liste divergências antes de alterar CSS.»"
      ]
    },
    {
      "heading": "HTML semântico + propriedades personalizadas CSS + grid responsivo",
      "paragraphs": [
        "Peça **landmarks primeiro**: `header` / `nav`, `main` com `section`s ordenadas e `footer`. Os títulos devem seguir um esboço real (`h1` uma vez, depois `h2`/`h3`) alinhado à ordem de seções do LinkToPrompt—not um monte de `div`s com nomes de classe que parecem semânticos.",
        "Mapeie a saída do modo Design para **propriedades personalizadas CSS**: `--color-primary`, `--color-on-primary`, `--color-surface`, `--font-display`, `--font-body`, `--space-section`, `--radius-md`. O bloco de design system do LinkToPrompt costuma incluir visão geral (personalidade da marca, audiência, estilo), tokens de cor claro/escuro, papéis tipográficos, layout/espaçamento, elevação, formas, motion, voz e notas de componentes—use como fonte da verdade para `:root` e referencie variáveis nas regras dos componentes.",
        "Para layout, prefira **uma receita grid ou flex por faixa** (hero dividido, grid de recursos, linha de preços) em vez de posicionamento absoluto. Exija um plano de breakpoints mobile-first (ex.: coluna única → multi-coluna em `48rem`) e declare que imagens decorativas são placeholders com `alt` significativo ou `alt=\"\"` quando decorativas.",
        "Profundidade de tokens e fidelidade: [Copiar cores e fontes de site com IA](/blog/copy-website-design-system-ai). Verificações visuais de espaçamento: [Captura para prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Quando usar HTML/CSS simples vs Tailwind/React",
      "paragraphs": [
        "**Escolha HTML e CSS simples** quando quiser entregável estático portátil, exemplo didático, esboço de layout próximo de e-mail, protótipo de handoff sem bundler ou baseline limpa antes de introduzir framework. O brief do LinkToPrompt é o mesmo; só muda o cabeçalho de stack.",
        "**Escolha React + Tailwind** quando precisar de componentes reutilizáveis, roteamento App Router, tokens de design system em config de tema ou handoff para fluxos Cursor/v0/Lovable/Bolt que esperam JSX. Use o guia complementar [Prompt de URL para React e Tailwind](/blog/url-to-tailwind-react-prompt) e mantenha as mesmas exportações de captura + Rebuild/Design.",
        "Muitas equipes geram **uma vez** no LinkToPrompt e depois ramificam: HTML/CSS para spike estático, React/Tailwind para o repositório de produto. Não rode dois threads de chat contraditórios na URL ao vivo—reutilize o markdown congelado."
      ]
    },
    {
      "heading": "Combine o prompt de texto com a captura",
      "paragraphs": [
        "**ChatGPT / Claude:** Cole o markdown limpo; anexe a captura de página inteira se o chat aceitar imagens. Peça esboço de landmarks → HTML → CSS e proíba estatísticas ou depoimentos inventados.",
        "**Cursor:** Salve `references/page-spec.md` e `references/page.png`, mencione ambos com @, exija HTML semântico + variáveis CSS e critérios de aceitação nos rótulos do prompt.",
        "**Qualquer agente:** Comece com «apenas HTML e CSS estáticos» na primeira linha. Se mudar depois para Tailwind/React, abra novo thread a partir do mesmo arquivo LinkToPrompt em vez de mutar os arquivos estáticos no lugar.",
        "Fluxo do produto de ponta a ponta: [Como funciona](/how-it-works). Abra [LinkToPrompt](https://www.linktoprompt.com/) ou [/#tool](/#tool) para gerar um prompt HTML e CSS agora."
      ]
    },
    {
      "heading": "Ressalvas antes de publicar",
      "paragraphs": [
        "A extração é **apenas HTML público**—SPAs e apps autenticados podem gerar briefs magros; adicione regiões faltantes manualmente. Sempre **substitua texto e branding de terceiros** antes de qualquer deploy público. A **captura é opcional**; nunca bloqueie por falha de captura.",
        "Não invente depoimentos, métricas ou prêmios. Prefira regenerar a partir do LinkToPrompt quando a referência ao vivo mudar em vez de empilhar turnos de chat contraditórios. Relacionado: [Transformar site em prompt de IA](/blog/turn-website-into-ai-prompt), [Copiar design system de site](/blog/copy-website-design-system-ai), [Caminho React e Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Como converter uma URL de site em HTML e CSS limpos com IA?",
      "answer": "Cole uma URL pública no LinkToPrompt, gere um prompt Rebuild e/ou Design mais captura de página inteira opcional, antepõe um stack de HTML + CSS estático (landmarks semânticos, propriedades personalizadas CSS, Grid/Flexbox responsivo), depois cole no ChatGPT, Claude, Cursor ou outro agente de código e itere com checklists de rótulos."
    },
    {
      "question": "O que é um prompt de URL para HTML e CSS?",
      "answer": "É um brief congelado e editável derivado do HTML de uma página pública—estrutura, rótulos e pistas de design—mais captura de página inteira opcional, escrito para que uma IA reconstrua a tela como HTML semântico e CSS simples em vez de adivinhar a partir de um link solto."
    },
    {
      "question": "Devo usar Reconstruir ou Copiar o design para HTML/CSS?",
      "answer": "Use Reconstruir para ordem de seções, landmarks e CTAs. Use Copiar o design para cores, papéis tipográficos, espaçamento e tokens relacionados que mapeará para propriedades personalizadas CSS. Muitas equipes fundem ambos em um único arquivo de referência."
    },
    {
      "question": "Quando usar HTML/CSS simples em vez de React e Tailwind?",
      "answer": "Use HTML/CSS simples para protótipos estáticos, exemplos didáticos ou handoffs sem framework. Use React + Tailwind quando precisar de componentes, roteamento ou fluxos de builders que esperam JSX. A mesma exportação do LinkToPrompt pode alimentar qualquer caminho com cabeçalho de stack diferente."
    },
    {
      "question": "Preciso da captura de página inteira para gerar HTML e CSS?",
      "answer": "Não. O prompt de texto é gerado apenas a partir do HTML público. A captura opcional ajuda com espaçamento e peso visual. Se a captura falhar, continue com o prompt de texto."
    },
    {
      "question": "Isso funcionará em uma SPA pesada em JavaScript?",
      "answer": "O LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco. Prefira URL pública mais estática ou adicione regiões faltantes manualmente antes de promover."
    },
    {
      "question": "Posso publicar a página reconstruída com o branding do site de referência?",
      "answer": "Não. Use o fluxo para estrutura e hierarquia no seu próprio projeto ou para aprender. Substitua logotipos, marcas registradas e ativos de marca distintos salvo permissão."
    },
    {
      "question": "O LinkToPrompt armazena minha URL ou o prompt HTML/CSS gerado?",
      "answer": "Não. O LinkToPrompt é projetado para não armazenar URLs, prompts ou capturas no servidor. Salve o markdown e qualquer captura no seu próprio projeto."
    }
  ]
};

export default translation;