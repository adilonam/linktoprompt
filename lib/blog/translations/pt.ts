import type { BlogLocaleTranslations } from "./types";

const translations: BlogLocaleTranslations = {
  "clone-web-app-ui-with-ai": {
    title: "Clone de aplicativo da Web: copie qualquer UI com IA (prompt + captura de tela)",
    description: "Clone uma interface de usuário de aplicativo da web com IA: transforme um URL público em um prompt de reconstrução, além de uma captura de tela de página inteira opcional e cole em Cursor, Copilot, v0, Lovable ou Bolt. O texto funciona se a captura falhar.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Resposta curta: clonar/copiar aplicativo da web qualquer UI de um URL",
        paragraphs: ["Um **web app clone** que permite **copy any UI with AI** começa transformando uma URL pública em um resumo de reconstrução e, em seguida, colando essa especificação congelada em Cursor, GitHub Copilot, v0, Lovable ou Bolt. Um vago “fazer com que se pareça com este aplicativo” falha porque os modelos inventam cartões e layouts genéricos; em vez disso, um **URL to prompt** mais uma captura de tela opcional de página inteira fornece estrutura, hierarquia, rótulos e base visual."],
      },
      {
        heading: "Prepare a referência antes de solicitar",
        paragraphs: ["Escolha primeiro um **single screen**: página inicial do painel, painel de configurações ou etapa de integração – não um produto inteiro. LinkToPrompt lê HTML público e não executa totalmente shells pesados ​​em JS, então escolha uma URL onde a cópia e a estrutura críticas apareçam no documento inicial."],
      },
      {
        heading: "Cursor: arquivos, componentes e diferenças",
        paragraphs: ["Cursor funciona melhor quando o prompt define **file boundaries**. Peça `components/sidebar.tsx`, `app/(dashboard)/page.tsx` e `lib/mock-data.ts` na primeira mensagem. Cole a seção de reconstrução LinkToPrompt como um bloco cercado denominado `reference spec`."],
      },
      {
        heading: "v0: geração rápida de UI a partir da estrutura",
        paragraphs: ["v0 favorece a saída **component-level**. Corte o prompt de reconstrução para o herói, grade de recursos e um widget interativo. Coloque tokens de design no topo (hex principal, fonte, raio da borda). v0 ainda inventará o espaçamento, a menos que você cite “grade de 8px” ou copie linhas simbólicas do modo Design."],
      },
      {
        heading: "Lovable e Bolt: shells full-stack",
        paragraphs: ["Lovable e Bolt desejam **product language**: histórias de usuários, modelos de dados e telas. Alimente a saída LinkToPrompt como “Tela: Configurações” com campos enumerados do HTML. Combine cada campo com dicas de tipo e validação que você infere (e-mail, obrigatório, comprimento máximo)."],
      },
      {
        heading: "Mapeando regiões HTML para componentes",
        paragraphs: ["Leia a saída da reconstrução LinkToPrompt como um **region list**: cabeçalho, pontos de referência principais, lado, padrões de cartão repetidos e agrupamentos de formulários. Desenhe um diagrama de caixa rápido no papel ou no Excalidraw antes de solicitar – os agentes refletem sua decomposição."],
      },
      {
        heading: "Revise a lista de verificação compartilhada entre ferramentas",
        paragraphs: ["Compare **information architecture**: mesmo número de entradas de navegação primárias, mesma ordem de seção, mesmos níveis de título. A escala da tipografia e os papéis das cores vêm em segundo lugar, mas ainda são importantes para clones verossímeis."],
      },
      {
        heading: "Fluxos de trabalho relacionados",
        paragraphs: ["Prefere uma desmontagem da estrutura antes da codificação? Consulte [. Precisa de um esqueleto de preenchimento? Consulte](/blog/reverse-engineer-website-with-ai)[.](/blog/web-app-clone-prompt-template)"],
      },
    ],
    faq: [
      {
        question: "O que significa “clone de aplicativo da web” ou “copiar qualquer UI” com IA aqui?",
        answer: "Significa transformar um URL público em um prompt de reconstrução, além de uma captura de tela de página inteira opcional e, em seguida, colar esse resumo congelado em Cursor, Copilot, v0, Lovable ou Bolt – sem pedir ao modelo para navegar no site ativo sem ajuda.",
      },
      {
        question: "Posso copiar qualquer UI de um aplicativo web público com IA?",
        answer: "Você pode gerar um prompt de reconstrução estruturado a partir de uma URL pública e usá-lo como auxílio de especificação. LinkToPrompt lê apenas HTML público; marcas, logotipos e ativos protegidos distintos ainda exigem suas próprias substituições, a menos que você tenha direitos.",
      },
      {
        question: "É legal clonar a IU de outro site?",
        answer: "O HTML público ajuda a descrever o layout para aprendizagem e prototipagem. Direitos autorais, marca registrada e imagem comercial ainda se aplicam a designs distintos. Use clones de forma privada para praticar ou com marca original, a menos que você tenha permissão.",
      },
      {
        question: "Por que meu aplicativo pesado em JS extrai mal?",
        answer: "LinkToPrompt não executa o ambiente JavaScript completo do navegador. Use um URL de marketing estático, uma página de documentos ou adicione uma cópia manual para regiões ausentes.",
      },
      {
        question: "Qual ferramenta é mais rápida para uma cópia perfeita em pixels?",
        answer: "Nenhum garante a perfeição dos pixels. v0 é rápido para componentes; Cursor é mais forte para repositórios integrados. Espere polimento manual para espaçamento e comportamento responsivo.",
      },
      {
        question: "Devo usar o modo Reconstruir ou Design?",
        answer: "Reconstruir para estrutura de componentes e regiões de tela; Design para tokens e hierarquia visual. Muitas equipes executam ambos e mesclam as seções em um prompt mestre.",
      },
      {
        question: "Como evito refatoradores infinitos de IA?",
        answer: "Bloqueie primeiro a estrutura e depois os ajustes visuais. Defina critérios concluídos (correspondência de rótulos de navegação, correspondências de texto de CTA principal) antes de solicitar ajustes de cor ou sombra.",
      },
      {
        question: "LinkToPrompt fornece um prompt e uma captura de tela?",
        answer: "Sim. Cada execução produz um prompt de texto pronto para IA a partir de HTML público. Uma captura de tela de página inteira é opcional e mostrada ao lado do prompt quando a captura é bem-sucedida. Se a captura de tela falhar, o prompt de texto ainda funcionará.",
      },
    ],
  },
  "clone-website-with-claude-code": {
    title: "Clonar um site com código Claude (prompt de URL + captura de tela)",
    description: "Clone um site com código Claude: transforme um URL público em um prompt de IA + captura de tela de página inteira opcional e, em seguida, reconstrua o layout para seu próprio projeto no repositório.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Por que o código Claude precisa de um resumo da página congelada",
        paragraphs: ["Pedir ao código Claude para “clonar este site” a partir de uma URL simples geralmente trava: o agente pode não buscar a página ativa da maneira que você espera ou inventa o layout e a cópia. Um caminho mais claro é **URL → structured prompt (+ optional full-page screenshot) → ⟦B1⟧ Code**, para que o modelo obtenha rótulos congelados, ordem de seção e dicas visuais antes de editar seu repositório."],
      },
      {
        heading: "Direitos autorais e escopo: reconstruir o layout, não os ativos da marca",
        paragraphs: ["Trate a referência como **inspiration for structure** – ordem de seção, hierarquia e padrões de interação – para seu próprio produto. Não envie logotipos, marcas registradas, ilustrações proprietárias ou declarações de marketing literais de outra empresa como se fossem seus."],
      },
      {
        heading: "Passo a passo: URL para prompt + captura de tela do código Claude",
        paragraphs: ["**1. Pick one public screen.** Escolha uma página de marketing, página de documentos ou URL de destino simples onde os títulos e CTAs aparecem no HTML inicial. Shells pesados ​​renderizados pelo cliente podem extrair pouco porque LinkToPrompt não executa totalmente o JavaScript da página."],
      },
      {
        heading: "Modelo de prompt de copiar e colar para código Claude",
        paragraphs: ["Cole este bloco após a exportação LinkToPrompt limpa (ou mescle a exportação sob o título “Especificações de referência”). Ajuste os caminhos e a pilha para corresponder ao seu repositório."],
      },
      {
        heading: "Claude Código: como informar o agente",
        paragraphs: ["Abra seu projeto no código Claude. Prefira colocar `references/page-spec.md` (e `references/page.png` quando disponível) no repositório para que você possa apontar o agente para caminhos estáveis ​​em vez de colar novamente a cada turno."],
      },
      {
        heading: "Revise a lista de verificação antes de concluir a reconstrução",
        paragraphs: ["Compare **information architecture** primeiro: mesmos rótulos de navegação primários, mesma ordem de seção, mesmos níveis de cabeçalho do prompt limpo. Em seguida, compare a hierarquia visual com a captura de tela na largura da área de trabalho que você nomeou no briefing."],
      },
    ],
    faq: [
      {
        question: "O código Claude pode simplesmente abrir o URL ativo?",
        answer: "Você pode colar um URL no chat, mas os agentes ainda precisam de uma descrição de página confiável. LinkToPrompt transforma um URL público em um resumo de redução editado (e uma captura de tela opcional) que você pode versionar no git e reutilizar nas sessões.",
      },
      {
        question: "A captura de tela precisa ser bem-sucedida?",
        answer: "Não. LinkToPrompt gera o prompt de texto mesmo quando a captura de tela não está disponível. Anexe a imagem quando tiver; caso contrário, prossiga com o texto e observe você mesmo as lacunas visuais.",
      },
      {
        question: "Qual modo LinkToPrompt devo usar com o código Claude?",
        answer: "Use Rebuild para estrutura e CTAs; Design para tokens e hierarquia visual. Muitas equipes executam ambos e mesclam as seções em um arquivo de referência antes de solicitar o código Claude.",
      },
      {
        question: "Isso funcionará em um SPA com muito JavaScript?",
        answer: "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, portanto, os SPAs podem extrair pouco. Prefira um URL estático de marketing ou de documentos ou adicione regiões ausentes manualmente antes de informar o agente.",
      },
      {
        question: "Posso copiar a marca de outro site?",
        answer: "Não. Use o fluxo de trabalho para reconstruir o layout e a estrutura do seu próprio projeto ou para aprendizado. Substitua logotipos, marcas registradas e ativos de marca distintos pelos seus, a menos que você tenha permissão.",
      },
    ],
  },
  "clone-website-with-cursor": {
    title: "Clonar um site com Cursor (URL grátis → Prompt + Captura de tela)",
    description: "URL gratuito para prompt para Cursor: cole um site público, obtenha descontos prontos para IA, além de uma captura de tela de página inteira opcional, salve ambos no repositório e, em seguida, reconstrua uma tela com critérios de aceitação claros.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Resposta curta: URL gratuito → prompt Cursor (+ captura de tela de página inteira)",
        paragraphs: ["Para **clone a website with ⟦B1⟧** (reconstrução da interface do usuário - não `git clone`), cole um URL público em [/](https://www.linktoprompt.com/)[, escolha](/#tool)**Rebuild** (ou **Design**), defina o destino como **⟦B2⟧** e gere um briefing **free URL-to-prompt** mais um **optional full-page screenshot**. Salve ambos no repositório, mencione-os com @ e reconstrua uma tela com critérios de aceitação claros. Pedir ao Cursor para “clonar este site” a partir de uma URL simples geralmente falha – o agente preenche lacunas com layouts genéricos."],
      },
      {
        heading: "O que você obtém de um URL público",
        paragraphs: ["LinkToPrompt busca HTML público (com verificações SSRF), extrai sinais como título, meta tags/OG, cabeçalhos, links de navegação, botões, formulários, texto visível dentro de um orçamento, alts de imagem, cores e fontes vinculadas e, em seguida, pede ao OpenAI para moldar um prompt sofisticado para seu modo e ferramenta de destino."],
      },
      {
        heading: "Passo a passo: URL para prompt Cursor + captura de tela",
        paragraphs: ["**1. Pick one screen.** Escolha uma única página pública – landing hero, preços ou configurações – e não um produto inteiro. Abra [e cole o URL.](/#tool)"],
      },
      {
        heading: "Como informar Cursor para que o clone permaneça nos trilhos",
        paragraphs: ["Nomeie **file boundaries** antecipadamente: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Cole ou anexe a seção de reconstrução LinkToPrompt como um `reference spec` cercado. Diga a Cursor que a redução é normativa para **labels and section order**; a captura de tela (se anexada) é normativa para **spacing, alignment, and visual weight** – e proíbe a invenção de depoimentos, métricas ou preços não presentes no texto."],
      },
      {
        heading: "Modo Reconstruir vs Design dentro de um thread Cursor",
        paragraphs: ["Execute **Rebuild** quando precisar de regiões de componentes e cópia do CTA. Execute **Design** quando a primeira passagem parecer estruturalmente correta, mas as cores, as funções de tipo ou o espaçamento parecerem inadequados - em seguida, cole um pequeno bloco de token no mesmo thread Cursor. Muitas equipes mesclam ambas as exportações em uma `page-spec.md` antes de solicitar o código."],
      },
      {
        heading: "Revise a lista de verificação antes de encerrar o clone",
        paragraphs: ["Compare **information architecture**: mesmos rótulos de navegação primários, mesma ordem de seção, mesmos níveis de cabeçalho do prompt limpo. Em seguida, compare a hierarquia visual com a captura de tela na largura da área de trabalho que você nomeou no briefing."],
      },
      {
        heading: "Fluxos de trabalho relacionados",
        paragraphs: ["Prefere outros agentes? Consulte [,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[ou](/blog/clone-website-with-windsurf-replit-agent)[. Construindo em Lovable, Bolt ou v0? Consulte](/blog/clone-website-with-gemini)[. Movendo uma visualização Lovable/Bolt/v0 para o App Router? Consulte](/blog/website-to-lovable-bolt-⟦B3⟧-prompt)[. Modernizando seu próprio site? Consulte](/blog/lovable-to-nextjs-prompt)[.](/blog/redesign-website-with-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "Como faço para clonar um site com Cursor (em vez de clonar um repositório git)?",
        answer: "Clonar um site em Cursor significa reconstruir uma página pública a partir de um prompt estruturado – não executar git clone. Gere um resumo de URL para prompt (e captura de tela opcional) com LinkToPrompt, salve-o em seu repositório, mencione-o com @ e peça a Cursor para implementar uma tela com critérios de aceitação claros.",
      },
      {
        question: "O que é um prompt de clonagem Cursor ou um prompt de clonagem de site?",
        answer: "É um resumo de markdown congelado e pronto para IA (além de uma captura de tela de página inteira opcional) que descreve os rótulos, seções e layout de uma página pública para que Cursor possa copiar/reconstruir a tela sem adivinhar a partir de um URL simples.",
      },
      {
        question: "Cursor pode abrir o URL ativo em vez de usar LinkToPrompt?",
        answer: "Você pode colar uma URL no chat, mas Cursor ainda precisa de uma descrição de página confiável. LinkToPrompt transforma um URL público em um resumo de redução editado (e uma captura de tela opcional) que você pode versionar no git e mencionar com @ de forma consistente.",
      },
      {
        question: "A captura de tela precisa ser bem-sucedida para o fluxo de trabalho Cursor?",
        answer: "Não. LinkToPrompt gera o prompt de texto mesmo quando a captura de tela não está disponível. Anexe a imagem quando tiver; caso contrário, prossiga com o texto e observe você mesmo as lacunas visuais.",
      },
      {
        question: "Qual modo LinkToPrompt devo usar para clonagem em Cursor?",
        answer: "Use Rebuild para estrutura e CTAs; Design para tokens e hierarquia visual. Muitas equipes executam ambos e mesclam as seções em um arquivo de referência antes de solicitar Cursor.",
      },
      {
        question: "Isso funcionará em um SPA com muito JavaScript?",
        answer: "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, portanto, os SPAs podem extrair pouco. Prefira um URL estático de marketing ou de documentos, ou adicione regiões ausentes manualmente antes de informar Cursor.",
      },
      {
        question: "É legal clonar o design de outro site em Cursor?",
        answer: "Usar uma página pública como especificação de aprendizado ou prototipagem é comum, mas direitos autorais, marca registrada e imagem comercial ainda se aplicam. Reconstrua com sua própria marca, a menos que você tenha permissão para reutilizar designs ou ativos distintos.",
      },
      {
        question: "LinkToPrompt fornece um prompt e uma captura de tela para Cursor?",
        answer: "Sim. Você recebe um prompt de texto pronto para IA em HTML público e uma captura de tela de página inteira opcional para download. Se a captura de tela não estiver disponível, o prompt de texto ainda funcionará para fluxos de trabalho com @menção em Cursor.",
      },
    ],
  },
  "clone-website-with-gemini": {
    title: "Clonar um site com Gemini / Google AI Studio",
    description: "Clone um site com Gemini: cole um URL em LinkToPrompt, copie o prompt do AI e a captura de tela de página inteira opcional e reconstrua em Gemini ou AI Studio.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Resposta curta: URL para solicitar, então Gemini",
        paragraphs: ["Para **clone a website with ⟦B1⟧** (ou Google AI Studio / Gemini CLI) usando um fluxo de trabalho de URL para prompt: cole um URL público em [(ou](https://www.linktoprompt.com/)[), copie o prompt de texto pronto para IA gerado e a captura de tela de página inteira opcional e, em seguida, forneça ambos para Gemini e peça para ele reconstruir uma tela para seu próprio produto. Uma simples mensagem “clonar este site” deixa o modelo adivinhando os rótulos e o layout; um resumo congelado o mantém aterrado.](/#tool)"],
      },
      {
        heading: "Direitos autorais e marcas registradas: reconstruir padrões, não ativos de marca",
        paragraphs: ["Use um site de referência para **learn layout and information architecture** – ordem das seções, hierarquia, padrões de interação – para seu próprio produto. Não envie logotipos, marcas registradas, ilustrações proprietárias ou declarações de marketing literais de outra empresa como se fossem seus."],
      },
      {
        heading: "Passo a passo: colar URL → prompt (+ captura de tela) → Gemini",
        paragraphs: ["**1. Pick one public screen.** Escolha uma página de marketing, página de documentos ou URL de destino simples onde os títulos e CTAs aparecem no HTML inicial. Shells pesados ​​renderizados pelo cliente podem extrair pouco porque LinkToPrompt não executa totalmente o JavaScript da página."],
      },
      {
        heading: "Aplicativo Gemini, Google AI Studio e Gemini CLI",
        paragraphs: ["**⟦B1⟧ app** — Cole a seção de reconstrução LinkToPrompt e anexe a captura de tela da página inteira se o seu bate-papo suportar imagens. Lidere com instruções: trate a redução como normativa para rótulos e ordem de seção; use a imagem para espaçamento e peso visual; proibir a invenção de depoimentos, métricas ou preços que não estejam no texto."],
      },
      {
        heading: "O resumo de copiar e colar Gemini pode seguir",
        paragraphs: ["Cole este bloco após a exportação LinkToPrompt limpa (ou mescle a exportação em “Especificações de referência”). Ajuste a pilha e os caminhos para corresponder ao seu projeto."],
      },
      {
        heading: "Dicas para um bom loop de iteração",
        paragraphs: ["Separe os passes **structure** dos passes **visual**. Títulos da primeira partida, CTAs e contagem de cartas até a redução; em seguida, ajuste o espaçamento e a cor em relação à captura de tela. Misturar ambos em cada mensagem convida a reescrever o layout de trabalho."],
      },
      {
        heading: "Fluxos de trabalho relacionados",
        paragraphs: ["Prefere um agente IDE em vez de chat? Consulte [ou](/blog/clone-website-with-cursor)[. Prefere código Claude ou Windsurf? Consulte](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "Gemini pode simplesmente abrir o URL ativo?",
        answer: "Você pode colar um URL no bate-papo quando os recursos de navegação ou busca estiverem disponíveis, mas os resultados variam de acordo com o produto e a política. LinkToPrompt transforma um URL público em um resumo de redução editado (e uma captura de tela opcional) que você pode reutilizar de forma consistente no aplicativo Gemini, no AI Studio ou em sessões CLI.",
      },
      {
        question: "A captura de tela precisa ser bem-sucedida?",
        answer: "Não. LinkToPrompt gera o prompt de texto mesmo quando a captura de tela não está disponível. Anexe a imagem quando tiver; caso contrário, prossiga com o texto e observe você mesmo as lacunas visuais.",
      },
      {
        question: "Qual modo LinkToPrompt devo usar para Gemini?",
        answer: "Use Rebuild para estrutura e CTAs; Design para tokens e hierarquia visual; Contexto quando você só precisa do texto da página para análise. Muitos fluxos de trabalho executam Reconstruir e Design e depois mesclam as seções antes de colar em Gemini.",
      },
      {
        question: "O Google AI Studio é diferente do aplicativo Gemini para este fluxo de trabalho?",
        answer: "Ambos podem aceitar um resumo LinkToPrompt colado. O AI Studio é frequentemente usado para iterações e prompts estruturados mais longos; o aplicativo Gemini é conveniente para bate-papos multimodais rápidos quando o anexo de imagem está disponível. A lista de verificação breve e de aceitação permanece a mesma.",
      },
      {
        question: "Isso é o mesmo que copiar a marca de outro site?",
        answer: "Não. Use o fluxo de trabalho para reconstruir o layout e a estrutura do seu próprio projeto ou para aprendizado. Substitua logotipos, marcas registradas e ativos de marca distintivos, a menos que você tenha permissão.",
      },
      {
        question: "Isso funcionará em um SPA com muito JavaScript?",
        answer: "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, portanto, os SPAs podem extrair pouco. Prefira um URL estático de marketing ou de documentos, ou adicione regiões ausentes manualmente antes de informar Gemini.",
      },
    ],
  },
  "clone-website-with-github-copilot": {
    title: "Como clonar um site com GitHub Copilot (modo agente)",
    description: "Clone um site com modo de agente GitHub Copilot no VS Code: cole um URL em LinkToPrompt, copie o prompt (+ captura de tela opcional) e itere em Copilot.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Resposta curta: URL para prompt e, em seguida, Copilot modo de agente",
        paragraphs: ["Para **clone a website with ⟦B3⟧ ⟦B1⟧ (agent mode)** usando um fluxo de trabalho de URL para prompt: cole um URL público em [(ou](https://www.linktoprompt.com/)[), copie o prompt de texto pronto para IA gerado e a captura de tela de página inteira opcional e, em seguida, forneça esses artefatos para Copilot em](/#tool)**agent mode** no VS Code e itere. Um simples bate-papo “clonar este site” deixa o agente adivinhando os rótulos e o layout; um resumo congelado o mantém aterrado."],
      },
      {
        heading: "Direitos autorais e marcas registradas: reconstruir padrões, não ativos de marca",
        paragraphs: ["Use um site de referência para **learn layout and information architecture** – ordem das seções, hierarquia, padrões de interação – para seu próprio produto. Não envie logotipos, marcas registradas, ilustrações proprietárias ou declarações de marketing literais de outra empresa como se fossem seus."],
      },
      {
        heading: "Passo a passo: colar URL → prompt (+ captura de tela) → Copilot",
        paragraphs: ["**1. Pick one public screen.** Escolha uma página de marketing, página de documentos ou URL de destino simples onde os títulos e CTAs aparecem no HTML inicial. Shells pesados ​​renderizados pelo cliente podem extrair pouco porque LinkToPrompt não executa totalmente o JavaScript da página."],
      },
      {
        heading: "GitHub Copilot modo agente: como executar o loop",
        paragraphs: ["No VS Code, abra a visualização de bate-papo Copilot e selecione **Agent** no menu suspenso agentes/modo (os rótulos podem mudar; verifique os documentos GitHub Copilot atuais se sua UI for diferente). O modo Agente foi desenvolvido para trabalho em várias etapas: ele pode pesquisar o espaço de trabalho, propor edições de arquivos e executar comandos de terminal que você aprovar até que a tarefa seja concluída ou você a redirecione."],
      },
      {
        heading: "Dicas para um bom loop de iteração",
        paragraphs: ["Separe os passes **structure** dos passes **visual**. Títulos da primeira partida, CTAs e contagem de cartas até a redução; em seguida, ajuste o espaçamento e a cor em relação à captura de tela. Misturar ambos em cada mensagem convida a reescrever o layout de trabalho."],
      },
      {
        heading: "Fluxos de trabalho relacionados",
        paragraphs: ["Prefere hábitos de @menção específicos de Cursor? Consulte [. Prefere código Claude ou Windsurf? Consulte](/blog/clone-website-with-cursor)[e](/blog/clone-website-with-claude-code)[. Prefere Gemini? Consulte](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "Copilot pode simplesmente abrir o URL ativo?",
        answer: "Você pode colar um URL no chat, mas os agentes ainda precisam de uma descrição de página confiável. LinkToPrompt transforma um URL público em um resumo de redução editado (e uma captura de tela opcional) que você pode versionar no git e anexar de forma consistente.",
      },
      {
        question: "A captura de tela precisa ser bem-sucedida?",
        answer: "Não. LinkToPrompt gera o prompt de texto mesmo quando a captura de tela não está disponível. Anexe a imagem quando tiver; caso contrário, prossiga com o texto e observe você mesmo as lacunas visuais.",
      },
      {
        question: "Qual modo LinkToPrompt devo usar para o modo de agente Copilot?",
        answer: "Use Rebuild para estrutura e CTAs; Design para tokens e hierarquia visual. Muitos fluxos de trabalho executam ambos e mesclam as seções em um arquivo de referência antes de solicitar Copilot.",
      },
      {
        question: "Isso é o mesmo que copiar a marca de outro site?",
        answer: "Não. Use o fluxo de trabalho para reconstruir o layout e a estrutura do seu próprio projeto ou para aprendizado. Substitua logotipos, marcas registradas e ativos de marca distintivos, a menos que você tenha permissão.",
      },
      {
        question: "Isso funcionará em um SPA com muito JavaScript?",
        answer: "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, portanto, os SPAs podem extrair pouco. Prefira um URL estático de marketing ou de documentos, ou adicione regiões ausentes manualmente antes de informar Copilot.",
      },
    ],
  },
  "clone-website-with-lovable": {
    title: "Clone um site com Lovable (URL → Lovable Prompt + captura de tela)",
    description: "Clone um site com Lovable: cole um URL público em LinkToPrompt, gere um prompt Markdown pronto para Lovable mais uma captura de tela de página inteira opcional e, em seguida, reconstrua seção por seção em lovable.dev.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Resposta curta: URL → prompt Lovable (+ captura de tela)",
        paragraphs: ["Para **clone a website with ⟦B2⟧** (lovable.dev), cole um URL público em [(ou](https://www.linktoprompt.com/)[), escolha o modo](/#tool)**Rebuild this web app** ou **Copy the design**, defina a ferramenta de destino como **⟦B3⟧** e copie o prompt do Markdown pronto para IA. Cole esse resumo em Lovable e, opcionalmente, anexe a captura de tela de página inteira de LinkToPrompt no mesmo turno do bate-papo para fidelidade do layout. Itere seção por seção (barra de navegação, herói, preços, painel), mantenha as regras do produto no conhecimento Lovable quando o projeto o suportar e, em seguida, refine com respostas de lista de verificação - e não com perguntas vagas do tipo “chegue mais perto”."],
      },
      {
        heading: "Por que um fluxo de trabalho Lovable dedicado é melhor do que um vago “clonar este URL”",
        paragraphs: ["Lovable é forte em aplicativos orientados por chat e shells de destino. Ele não rastreia de forma confiável um concorrente ao vivo no meio do chat. Entregar uma exportação LinkToPrompt - estrutura, sequências de CTA e imagem de página inteira opcional - transforma “fazer algo assim” em um resumo de reconstrução fundamentado."],
      },
      {
        heading: "Passo a passo: colar URL → prompt Lovable → reconstruir",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Abra [. Use uma página onde a cópia crítica esteja no HTML inicial – não um painel somente de login.](/#tool)"],
      },
      {
        heading: "Dicas seção por seção para Lovable",
        paragraphs: ["Comece com um objetivo de uma linha e, em seguida, o bloco LinkToPrompt Reconstruir (e Design opcional). Exemplo: “Reconstrua esta única tela de marketing como uma demonstração com dados simulados. Reaja + Tailwind. Sem autenticação. Não invente depoimentos, métricas ou prêmios.”"],
      },
      {
        heading: "Lovable Dicas de conhecimento e contexto",
        paragraphs: ["Trate o conhecimento Lovable (ou quaisquer instruções persistentes do projeto) como o lugar para **durable constraints**: pilha, regras de dados simulados, voz da marca e “nunca invente a prova social”. Mantenha a exportação **page-specific** LinkToPrompt no bate-papo (ou em um arquivo fixado) para que o Knowledge permaneça curto e reutilizável em todas as telas."],
      },
      {
        heading: "Limitações honestas",
        paragraphs: ["LinkToPrompt lê **public HTML only**. Páginas autenticadas, paywalls e URLs de host local estão fora do escopo. SPAs com muito JavaScript podem extrair pouco porque a página JS não é totalmente executada - prefira um marketing estático ou URL de documentos ou adicione regiões ausentes manualmente antes de colar em Lovable."],
      },
    ],
    faq: [
      {
        question: "Como faço para clonar um site com Lovable usando uma URL?",
        answer: "Cole um URL público em LinkToPrompt, escolha Reconstruir ou Copiar o design, defina a ferramenta de destino como Lovable, copie o prompt do Markdown (e a captura de tela de página inteira opcional), cole em Lovable e itere seção por seção com respostas da lista de verificação.",
      },
      {
        question: "O que é um prompt de clonagem de site lovable.dev?",
        answer: "É um resumo do Markdown pronto para IA – estrutura, rótulos e dicas de layout de HTML público – opcionalmente combinado com uma captura de tela de página inteira. Você cola esse resumo congelado em Lovable em vez de esperar que a modelo possa navegar no site ao vivo no meio do bate-papo.",
      },
      {
        question: "Devo usar Reconstruir ou Copiar o design para Lovable?",
        answer: "Use Reconstruir para ordem de seção, regiões e CTAs. Use Copie o design para cores, tipo e espaçamento. Muitos fluxos de trabalho executam ambos e mesclam as seções antes de colar em Lovable.",
      },
      {
        question: "Preciso anexar a captura de tela de página inteira em Lovable?",
        answer: "Não. O prompt de texto é gerado sozinho a partir de HTML público. Anexar a captura de tela no mesmo turno de bate-papo Lovable ajuda na fidelidade do layout quando a captura é bem-sucedida. Se a imagem não estiver disponível, continue com o prompt de texto.",
      },
      {
        question: "Como devo usar o conhecimento Lovable com uma exportação LinkToPrompt?",
        answer: "Coloque regras duráveis ​​no Conhecimento (pilha, dados simulados, sem depoimentos inventados). Mantenha a marcação LinkToPrompt específica da página no bate-papo para que cada tela permaneça firme sem aumentar o conhecimento.",
      },
      {
        question: "Isso funcionará em um SPA com muito JavaScript ou em uma página autenticada?",
        answer: "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, portanto, os SPAs podem extrair pouco. As páginas autenticadas estão fora do escopo. Prefira um URL público de marketing ou de documentos ou adicione regiões ausentes manualmente.",
      },
      {
        question: "É o mesmo que o guia de comparação Bolt / Lovable / v0?",
        answer: "Não. Esse guia compara Bolt, Lovable e v0 para construção de aplicativos e lojas. Este artigo é um fluxo de trabalho Lovable dedicado: LinkToPrompt → prompt Lovable (+ captura de tela) → iteração da seção → transferência Next.js opcional.",
      },
    ],
  },
  "clone-website-with-v0": {
    title: "Clone um site com v0 (URL → v0 Prompt + captura de tela)",
    description: "Clone um site com v0: cole um URL público em LinkToPrompt, gere um prompt Markdown pronto para v0 mais uma captura de tela de página inteira opcional e, em seguida, reconstrua com Tailwind e shadcn/ui.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Resposta curta: URL → prompt v0 (+ captura de tela)",
        paragraphs: ["Para **clone a website with ⟦B2⟧** (gerador de UI de Vercel), cole um URL público em [(ou](https://www.linktoprompt.com/)[), escolha o modo](/#tool)**Rebuild this web app** ou **Copy the design**, defina a ferramenta de destino como **⟦B3⟧** e copie o prompt do Markdown pronto para IA. Cole esse resumo em v0 e, opcionalmente, anexe a captura de tela de página inteira de LinkToPrompt na mesma caixa de prompt para fidelidade do layout. Itere seção por seção (barra de navegação, herói, preços, painel) com Tailwind + shadcn/ui e, em seguida, exporte ou instale em um projeto Next.js App Router."],
      },
      {
        heading: "Por que um fluxo de trabalho v0 dedicado é melhor do que um vago “clonar este URL”",
        paragraphs: ["v0 é forte em UI de tamanho de componente com padrões Tailwind e shadcn/ui. Ele não rastreia de forma confiável um concorrente ao vivo no meio do chat. Entregar uma exportação LinkToPrompt - estrutura, sequências de CTA e imagem de página inteira opcional - transforma “fazer algo assim” em um resumo de reconstrução fundamentado."],
      },
      {
        heading: "Passo a passo: colar URL → prompt v0 → reconstruir → Next.js",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Abra [. Use uma página onde a cópia crítica esteja no HTML inicial – não um painel somente de login.](/#tool)"],
      },
      {
        heading: "Dicas de refinamento imediato para Tailwind + shadcn/ui em v0",
        paragraphs: ["Comece com um cabeçalho de pilha de uma linha e, em seguida, o bloco LinkToPrompt Reconstruir (e Design opcional). Exemplo: “Tela de marketing única. Next.js Roteador de aplicativo. Tailwind CSS. Prefira shadcn/ui. Apenas dados simulados. Não invente depoimentos, métricas ou prêmios.”"],
      },
      {
        heading: "Limitações honestas",
        paragraphs: ["LinkToPrompt lê **public HTML only**. Páginas autenticadas, paywalls e URLs de host local estão fora do escopo. SPAs com muito JavaScript podem extrair pouco porque a página JS não é totalmente executada - prefira um marketing estático ou URL de documentos ou adicione regiões ausentes manualmente antes de colar em v0."],
      },
    ],
    faq: [
      {
        question: "Como faço para clonar um site com v0 usando uma URL?",
        answer: "Cole um URL público em LinkToPrompt, escolha Reconstruir ou Copiar o design, defina a ferramenta de destino como v0, copie o prompt Markdown (e captura de tela de página inteira opcional), cole em v0, itere com Tailwind e shadcn/ui e exporte para um projeto Next.js App Router.",
      },
      {
        question: "O que é um prompt de clone do site v0.dev?",
        answer: "É um resumo do Markdown pronto para IA – estrutura, rótulos e dicas de layout de HTML público – opcionalmente combinado com uma captura de tela de página inteira. Você cola esse resumo congelado em v0 em vez de esperar que a modelo possa navegar no site ao vivo no meio do bate-papo.",
      },
      {
        question: "Devo usar Reconstruir ou Copiar o design para v0?",
        answer: "Use Reconstruir para ordem de seção, regiões e CTAs. Use Copie o design para cores, tipo e espaçamento. Muitos fluxos de trabalho executam ambos e mesclam as seções antes de colar em v0.",
      },
      {
        question: "Preciso anexar a captura de tela de página inteira em v0?",
        answer: "Não. O prompt de texto é gerado sozinho a partir de HTML público. Anexar a captura de tela dentro da caixa de prompt de v0 ajuda a fidelidade do layout quando a captura é bem-sucedida. Se a imagem não estiver disponível, continue com o prompt de texto.",
      },
      {
        question: "Posso transformar o URL de um site em uma reconstrução v0 shadcn/Tailwind?",
        answer: "Sim. Gere um briefing LinkToPrompt direcionado a v0, peça a v0 os componentes Tailwind + shadcn/ui que correspondam aos rótulos e hierarquia do prompt e, em seguida, exporte para seu repositório Next.js App Router. Substitua a marca de terceiros antes de enviar.",
      },
      {
        question: "Isso funcionará em um SPA com muito JavaScript ou em uma página autenticada?",
        answer: "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, portanto, os SPAs podem extrair pouco. As páginas autenticadas estão fora do escopo. Prefira um URL público de marketing ou de documentos ou adicione regiões ausentes manualmente.",
      },
      {
        question: "É o mesmo que o guia de comparação Bolt / Lovable / v0?",
        answer: "Não. Esse guia compara Bolt, Lovable e v0 para construção de aplicativos e lojas. Este artigo é um fluxo de trabalho v0 dedicado: LinkToPrompt → prompt v0 (+ captura de tela) → iteração Tailwind/shadcn → exportação Next.js.",
      },
    ],
  },
  "clone-website-with-windsurf-replit-agent": {
    title: "Clonar um site com agente Windsurf ou Replit",
    description: "Clone um site com Windsurf Cascade ou Replit Agent: cole um URL em LinkToPrompt, copie o prompt (+ captura de tela opcional) e repita no agente.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Resposta curta: URL para solicitar, então Windsurf ou Replit Agente",
        paragraphs: ["Para **clone a website with ⟦B1⟧ or ⟦B3⟧ Agent** usando um fluxo de trabalho de URL para prompt: cole um URL público em [(ou](https://www.linktoprompt.com/)[), copie o prompt de texto pronto para IA gerado e a captura de tela de página inteira opcional e, em seguida, cole esses artefatos no bate-papo Cascade de Windsurf ou no Agente Replit e itere. Uma simples mensagem “clonar este site” deixa os agentes adivinhando os rótulos e o layout; um briefing congelado os mantém no chão.](/#tool)"],
      },
      {
        heading: "Direitos autorais e marcas registradas: reconstruir padrões, não ativos de marca",
        paragraphs: ["Use um site de referência para **learn layout and information architecture** – ordem das seções, hierarquia, padrões de interação – para seu próprio produto. Não envie logotipos, marcas registradas, ilustrações proprietárias ou declarações de marketing literais de outra empresa como se fossem seus."],
      },
      {
        heading: "Passo a passo: colar URL → prompt (+ captura de tela) → agente",
        paragraphs: ["**1. Pick one public screen.** Escolha uma página de marketing, página de documentos ou URL de destino simples onde os títulos e CTAs aparecem no HTML inicial. Shells pesados ​​renderizados pelo cliente podem extrair pouco porque LinkToPrompt não executa totalmente o JavaScript da página."],
      },
      {
        heading: "Windsurf Cascade: como executar o loop",
        paragraphs: ["Em Windsurf, abra seu projeto e use Cascade com o markdown limpo (e captura de tela opcional). Prefira colocar o brief no repo - por exemplo `references/page-spec.md` - para que o Cascade possa ler um caminho estável em vez de uma longa colagem a cada turno."],
      },
      {
        heading: "Replit Agente: como executar o loop",
        paragraphs: ["Em um projeto Replit, abra o Agente (ou chat estilo agente para seu espaço de trabalho) e cole a exportação LinkToPrompt limpa como o primeiro resumo. Lidere com pilha e não objetivos que correspondam a como você deseja que o aplicativo Replit seja estruturado - linguagem, estruturas e “apenas dados simulados”."],
      },
      {
        heading: "Dicas para um bom loop de iteração",
        paragraphs: ["Separe os passes **structure** dos passes **visual**. Títulos da primeira partida, CTAs e contagem de cartas até a redução; em seguida, ajuste o espaçamento e a cor em relação à captura de tela. Misturar ambos em cada mensagem convida a reescrever o layout de trabalho."],
      },
      {
        heading: "Fluxos de trabalho relacionados",
        paragraphs: ["Precisa de hábitos de @menção específicos para Cursor? Consulte [. Prefere GitHub Copilot no VS Code? Consulte](/blog/clone-website-with-cursor)[. Prefere código Claude com um caminho Windsurf compartilhado? Consulte](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "O agente Windsurf ou Replit pode simplesmente abrir o URL ativo?",
        answer: "Você pode colar um URL no chat, mas os agentes ainda precisam de uma descrição de página confiável. LinkToPrompt transforma um URL público em um resumo de redução editado (e uma captura de tela opcional) que você pode reutilizar entre sessões.",
      },
      {
        question: "A captura de tela precisa ser bem-sucedida?",
        answer: "Não. LinkToPrompt gera o prompt de texto mesmo quando a captura de tela não está disponível. Anexe a imagem quando tiver; caso contrário, prossiga com o texto e observe você mesmo as lacunas visuais.",
      },
      {
        question: "Qual modo LinkToPrompt devo usar para o Agente Windsurf ou Replit?",
        answer: "Use Rebuild para estrutura e CTAs; Design para tokens e hierarquia visual. Muitos fluxos de trabalho executam ambos e mesclam as seções em um arquivo de referência antes de avisar o agente.",
      },
      {
        question: "Isso é o mesmo que copiar a marca de outro site?",
        answer: "Não. Use o fluxo de trabalho para reconstruir o layout e a estrutura do seu próprio projeto ou para aprendizado. Substitua logotipos, marcas registradas e ativos de marca distintivos, a menos que você tenha permissão.",
      },
      {
        question: "Isso funcionará em um SPA com muito JavaScript?",
        answer: "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, portanto, os SPAs podem extrair pouco. Prefira um URL estático de marketing ou de documentos ou adicione regiões ausentes manualmente antes de informar o agente.",
      },
    ],
  },
  "copy-ui-section-from-website-ai": {
    title: "Copie qualquer seção da interface do usuário de um site com IA (prompt + captura de tela)",
    description: "Copie qualquer UI / copie uma seção de UI de um site com IA: cole um URL público para uma barra de navegação, herói, preço ou prompt de rodapé, além de captura de tela de página inteira opcional - para Cursor, v0, Lovable ou Bolt.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Resposta curta: copie uma seção da IU, não a página inteira",
        paragraphs: ["Para **copy UI from a website with AI** sem reconstruir a página inteira, defina o escopo do trabalho para **one section** - barra de navegação, herói, tabela de preços, rodapé, grade de recursos ou acordeão de perguntas frequentes. Cole um URL público em [(ou](https://www.linktoprompt.com/)[), gere um](/#tool)**text prompt** pronto para IA mais um **optional full-page screenshot** e diga a Cursor, v0, Lovable ou Bolt qual banda implementar e o que ignorar. Se a captura falhar, o **text prompt still works**."],
      },
      {
        heading: "Por que os prompts com escopo de seção superam os dumps “copiar qualquer UI”",
        paragraphs: ["Uma pergunta vaga “copie qualquer UI” geralmente produz uma página inteira de cartões inventados. Um prompt com escopo de seção nomeia **region**, lista **labels and structure** da exportação LinkToPrompt e declara **non-goals** (sem rodapé, sem autenticação, sem segunda banda de CTA)."],
      },
      {
        heading: "Etapa 1: gere o resumo da página e, em seguida, crie uma faixa",
        paragraphs: ["Abra [. Cole um](/#tool)**public http(s) URL**. Use **Rebuild** quando precisar de ordem de região, CTAs e rótulos semelhantes a campos; use **Design** quando precisar principalmente de funções de cor/tipo para a mesma banda. Escolha a ferramenta de destino na qual você irá colar a seguir."],
      },
      {
        heading: "Barra de navegação/cabeçalho: o que colocar no prompt",
        paragraphs: ["Lista **logo treatment** (marca nominativa de texto versus espaço reservado para imagem), **primary nav labels in order**, **utility links** (Login, Documentos) e texto **primary CTA**. Diga se a barra está pegajosa e se o celular usa gaveta de hambúrguer."],
      },
      {
        heading: "Herói: título, subtítulo, CTAs, âncora visual",
        paragraphs: ["Reafirme **H1, subhead, primary CTA, secondary CTA** da exportação limpa. Descreva o tipo de âncora visual (foto do produto, ilustração, painel abstrato) - não “bela imagem à direita”."],
      },
      {
        heading: "Tabela de preços e rodapé: listas estruturadas superam as vibrações",
        paragraphs: ["**Pricing:** Enumerar nomes de planos, sequências de preços conforme mostrado (ou marcar como espaços reservados para reescrever), linhas de recursos e qual plano está destacado. Proibir descontos inventados, emblemas de “mais populares” ou contagens de avaliações falsas, a menos que apareçam em seu prompt editado."],
      },
      {
        heading: "Colar padrões para Cursor, v0, Lovable e Bolt",
        paragraphs: ["**⟦B0⟧:** Salve a seção cortada como `docs/reference-header.md` (ou herói/preço/rodapé), mencione-a com @ e solicite um limite de arquivo. Repita com listas de verificação de rótulos, não “torne-o mais bonito”. Hábitos específicos de Cursor: [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Fluxos de trabalho relacionados",
        paragraphs: ["Precisa da tela inteira em vez de uma banda? Veja [ou o preenchimento](/blog/clone-web-app-ui-with-ai)[. Prefere uma especificação de produto antes da IU? Consulte](/blog/web-app-clone-prompt-template)[.](/blog/website-to-prd-prompt)"],
      },
    ],
    faq: [
      {
        question: "Como copio a UI de um site com IA sem clonar a página inteira?",
        answer: "Gere uma exportação LinkToPrompt a partir da URL pública, exclua todas as seções que você não está reconstruindo e cole o resumo cortado em Cursor, v0, Lovable ou Bolt com uma instrução explícita “implementar apenas esta banda”. Anexe a captura de tela opcional de página inteira para fundamentação visual, quando disponível.",
      },
      {
        question: "Posso copiar uma barra de navegação, um herói, uma tabela de preços ou um rodapé separadamente?",
        answer: "Sim. Trate cada um como seu próprio passe imediato com seus próprios critérios de aceitação. Misturar várias bandas em uma primeira mensagem geralmente recria um rascunho de página inteira e retarda a revisão.",
      },
      {
        question: "LinkToPrompt fornece um prompt e uma captura de tela para uma seção?",
        answer: "LinkToPrompt sempre retorna um prompt de texto pronto para IA de HTML público para a página que você cola. Uma captura de tela de página inteira é opcional e mostrada ao lado do prompt quando a captura é bem-sucedida – você então corta uma seção desse par. Se a captura de tela falhar, o prompt de texto ainda funcionará.",
      },
      {
        question: "Isso é o mesmo que “copiar qualquer UI” para um aplicativo da web inteiro?",
        answer: "Não. Os clones de aplicativos completos ou de tela inteira são abordados no guia de clonagem de aplicativos da web. Este artigo é para um componente ou faixa de páginas por vez, para que você obtenha uma seção reutilizável em vez de um layout inteiro.",
      },
      {
        question: "E se a seção estiver faltando na extração HTML?",
        answer: "Seções com muito JavaScript podem não aparecer no HTML inicial. Prefira um URL público mais estático ou liste manualmente os rótulos visíveis na captura de tela antes de solicitar a ferramenta de codificação.",
      },
      {
        question: "LinkToPrompt é gratuito para este fluxo de trabalho?",
        answer: "Sim. Você pode colar um URL público na ferramenta da página inicial sem uma conta. Os limites de taxa se aplicam por IP; o produto não armazena seus URLs, prompts ou capturas de tela no servidor.",
      },
    ],
  },
  "copy-website-design-system-ai": {
    title: "Copie cores e fontes do site com IA (+ captura de tela)",
    description: "Extraia cores, fontes e espaçamento de qualquer URL público em um prompt de design de IA, além de captura de tela de página inteira opcional para Tailwind ou agentes de codificação.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Resposta curta: copie cores, fontes e espaçamento do site de um URL",
        paragraphs: ["Para **copy a website’s design system with AI**, cole uma URL pública em [(ou](https://www.linktoprompt.com/)[) no modo](/#tool)**Design**. Você recebe um prompt pronto para IA que captura **roles** – cor de ação primária, texto silenciado, elevação de superfície, escala de tipo e ritmo de espaçamento – além de um **optional full-page screenshot** para embasamento visual. As capturas de tela por si só escondem essas funções por trás da iluminação e da compressão; o prompt de texto congela candidatos de token que você pode editar antes de Tailwind ou de um agente de codificação implementá-los."],
      },
      {
        heading: "Das dicas extraídas para uma tabela de tokens",
        paragraphs: ["Abra a marcação do modo Design e classifique os valores em **semantic names**: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Renomeie códigos hexadecimais que você não reconhece em funções pela forma como são usados ​​no HTML (botões versus parágrafos)."],
      },
      {
        heading: "Solicitando Tailwind e variáveis ​​CSS",
        paragraphs: ["Peça ao agente para gerar extensões de tema `tailwind.config` e um `globals.css` com variáveis ​​`:root` **sourced from the token table**. Exija que os utilitários façam referência a variáveis, e não a literais hexadecimais dispersos."],
      },
      {
        heading: "Tipografia e iconografia",
        paragraphs: ["Se a página carregar fontes por meio de tags de link do Google Fonts, o extrator poderá listar nomes de família. **Confirm licensing** antes de embarcar as mesmas famílias em produção; substitua alternativas abertas no prompt, se necessário."],
      },
      {
        heading: "Estados: pairar, foco, desativado, erro",
        paragraphs: ["A percepção da marca reside em **interaction states**. O HTML inicial pode mostrar apenas botões e entradas padrão. Estenda o prompt com os estados necessários: escurecimento do foco, cor e deslocamento do anel de foco, opacidade desabilitada, borda de erro e estilo de texto da mensagem."],
      },
      {
        heading: "Componentes sem copiar imagem comercial",
        paragraphs: ["Um prompt do sistema de design deve separar **patterns** de **branded skin**. Solicite nomes de componentes neutros (`MarketingHero`, `PricingTable`) e as cores de sua própria marca na tabela de tokens, a menos que você tenha direitos para clonar a marca de referência."],
      },
      {
        heading: "Superfícies escuras e gradientes de marketing",
        paragraphs: ["As páginas de destino SaaS geralmente usam **mesh gradients and glass panels** que não aparecem como valores hexadecimais simples. Descreva-os no prompt como gradientes lineares em camadas com ângulos ou anexe uma captura de tela para implementação humana enquanto os tokens cobrem funções sólidas."],
      },
      {
        heading: "Manutenção e deriva",
        paragraphs: ["Os sites mudam de CSS com frequência. Registre o URL e a data no cabeçalho do arquivo de token. Gere novamente a saída do modo Design quando a referência for atualizada e o hexadecimal e a fonte forem alterados."],
      },
    ],
    faq: [
      {
        question: "O modo Design vê CSS computado a partir de temas JavaScript?",
        answer: "Não. Funciona a partir do HTML inicial e dos estilos disponíveis sem a execução completa do navegador. Temas complexos podem precisar de notas manuais do DevTools adicionadas ao prompt.",
      },
      {
        question: "LinkToPrompt fornece um prompt de design e uma captura de tela?",
        answer: "Sim. O modo de design produz um prompt de texto pronto para IA a partir de HTML público, e uma captura de tela opcional de página inteira aparece ao lado dele quando a captura é bem-sucedida. Se a captura de tela falhar, o prompt de texto ainda funcionará.",
      },
      {
        question: "Posso colar tokens em plug-ins Figma via IA?",
        answer: "Sim, como texto. Peça aos modelos de bate-papo para formatar tokens como tabelas compatíveis com JSON ou variáveis ​​Figma a partir de sua saída de design limpa.",
      },
      {
        question: "As cores extraídas corresponderão exatamente à produção?",
        answer: "Improvável. Anti-aliasing, sobreposições de imagens e folhas de estilo ausentes causam desvios. Use a extração como ponto de partida e verifique as cores de fundo desejadas.",
      },
      {
        question: "Devo combinar os modos Design e Reconstrução?",
        answer: "Para reprodução de página inteira, sim. O design das alças parece; Reconstruir controla a estrutura da seção.",
      },
      {
        question: "LinkToPrompt salva meus prompts de design?",
        answer: "Ele foi projetado para não armazenar URLs ou resultados gerados no servidor. Salve tokens em seu repositório ou ferramenta de design.",
      },
    ],
  },
  "full-page-website-screenshot-free": {
    title: "Captura de tela de página inteira do site e captura de miniaturas (grátis)",
    description: "Captura de tela gratuita de página inteira do site ou captura de miniatura do site a partir de qualquer URL público - ferramentas do navegador ou LinkToPrompt para a imagem, além de um prompt de texto pronto para IA (sem extensão ou conta).",
    readingTime: "10 min",
    sections: [
      {
        heading: "Resposta curta: captura de tela de página inteira do site / captura de miniaturas do site gratuitamente",
        paragraphs: ["Precisa de um **full-page website screenshot**, um caminho gratuito para **screenshot my website** ou um **website thumbnail capture**? Use as ferramentas integradas do seu navegador (Chrome DevTools “Capturar captura de tela em tamanho real” ou Firefox “Fazer captura de tela → Salvar página inteira”) ou cole um URL público em [/](https://www.linktoprompt.com/)[para obter uma imagem de página inteira opcional](/#tool)**plus** e um prompt de texto pronto para IA – sem extensão de navegador e sem inscrição. A captura de LinkToPrompt é uma referência de página inteira (útil como uma miniatura grande para reconstruir chats), não um pequeno recorte de imagem OG."],
      },
      {
        heading: "Capture uma captura de tela de página inteira ou miniatura de qualquer site gratuitamente",
        paragraphs: ["Para **capture a full-page screenshot** (ou um grande **website thumbnail**) de **any public website** de graça, você tem dois caminhos honestos. Abra a página você mesmo e use a captura de página inteira do Chrome/Firefox ou cole o URL em LinkToPrompt com a captura de tela opcional habilitada e baixe a imagem ao lado do prompt de IA gerado."],
      },
      {
        heading: "Opções nativas do navegador (não é necessário LinkToPrompt)",
        paragraphs: ["Se você precisar apenas da imagem de uma página que já pode abrir, use o navegador. Esses caminhos funcionam offline para a etapa de captura e não enviam a página através de LinkToPrompt."],
      },
      {
        heading: "Captura de tela do site do URL com LinkToPrompt",
        paragraphs: ["Quando você quiser um **website screenshot from a URL** sem instalar uma extensão, cole um link http(s) público em [, deixe](/#tool)**Include optional screenshot** ativado e gere. LinkToPrompt solicita uma captura de página inteira através do proxy de captura de tela do servidor e mostra a imagem ao lado do prompt gerado para que você possa baixá-la."],
      },
      {
        heading: "Passo a passo: URL grátis → captura de tela de página inteira + prompt",
        paragraphs: ["1. Abra [no seu navegador – sem conta.](https://www.linktoprompt.com/#tool)"],
      },
      {
        heading: "Por que emparelhar a captura de tela com um prompt de texto ajuda as ferramentas de IA",
        paragraphs: ["Uma imagem de página inteira por si só força os modelos a adivinhar rótulos de botões, hierarquia de títulos e campos de formulário a partir de pixels. Um prompt de texto por si só é forte em termos de cópia e ordem de seção, mas é mais fraco em densidade, espaços em branco e peso visual. Juntos, o prompt é a fonte da verdade para **words and structure**, e a captura de tela é a fonte da verdade para **look**."],
      },
      {
        heading: "Quando usar o navegador vs LinkToPrompt",
        paragraphs: ["Use **browser DevTools / Firefox full-page save** quando a aba já estiver aberta, especialmente para visualizações autenticadas que só você pode ver, ou quando precisar de um PNG e nada mais."],
      },
    ],
    faq: [
      {
        question: "Como faço uma captura de tela de página inteira de um site gratuitamente?",
        answer: "Use o Chrome DevTools “Capturar captura de tela em tamanho real”, Firefox “Fazer captura de tela → Salvar página inteira” ou cole um URL público em LinkToPrompt para baixar uma captura de tela de página inteira opcional – nenhuma extensão ou conta necessária para o caminho LinkToPrompt.",
      },
      {
        question: "Como faço uma captura de tela do meu site gratuitamente?",
        answer: "Abra a página e use a captura de página inteira do navegador ou cole o URL público em LinkToPrompt para obter uma imagem de página inteira opcional mais um prompt de texto pronto para IA. As páginas somente de login precisam ser capturadas em seu próprio navegador conectado.",
      },
      {
        question: "Posso capturar uma miniatura de qualquer site público gratuitamente?",
        answer: "Sim para URLs públicos: use ferramentas de página inteira do navegador em uma guia que você possa abrir ou cole o URL em LinkToPrompt para uma captura opcional de página inteira que funciona como uma miniatura grande de bate-papo (não um pequeno recorte OG), além de um prompt de texto pronto para IA.",
      },
      {
        question: "Posso capturar a miniatura de um site com LinkToPrompt?",
        answer: "LinkToPrompt retorna uma captura de tela opcional de página inteira do URL público que você cola. Essa imagem funciona como uma grande miniatura visual em chats reconstruídos; não é uma pequena colheita de visualização social. Combine-o com o prompt de texto pronto para IA da mesma execução.",
      },
      {
        question: "LinkToPrompt pode fazer capturas de tela de páginas atrás de um login?",
        answer: "Não. Funciona apenas com URLs acessíveis publicamente. Para páginas logadas, capture a captura de tela em seu próprio navegador enquanto estiver conectado.",
      },
      {
        question: "A captura de tela é necessária para o prompt da IA?",
        answer: "Não. LinkToPrompt sempre gera o prompt de texto de HTML público via OpenAI. A captura de tela é opcional; se falhar ou você desligá-lo, o prompt ainda funcionará.",
      },
      {
        question: "LinkToPrompt envia a captura de tela para OpenAI?",
        answer: "Não. A OpenAI processa o conteúdo extraído da página para escrever o prompt de texto. A captura de tela é capturada por meio de um proxy de servidor separado e não é enviada ao OpenAI por LinkToPrompt.",
      },
      {
        question: "Preciso de uma extensão de navegador para uma captura de tela do URL do site?",
        answer: "Não com LinkToPrompt: cole o URL público na ferramenta da página inicial. A captura de página inteira nativa do navegador também não precisa de extensão – apenas DevTools ou a ferramenta de captura de tela integrada do Firefox.",
      },
    ],
  },
  "lovable-to-nextjs-prompt": {
    title: "Lovable.dev para Next.js: Fluxo de trabalho de prompt de IA",
    description: "Converta um aplicativo Lovable, Bolt ou v0 em Next.js: cole o URL ativo para um prompt de IA mais uma captura de tela de página inteira opcional e, em seguida, crie o App Router em Cursor.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Resposta curta: Lovable (ou Bolt/v0) para Next.js por meio de um prompt de URL",
        paragraphs: ["Para **convert a ⟦B4⟧ app to ⟦B6⟧** — ou o mesmo fluxo para Bolt e v0 — cole o **deployed public URL** em [(ou](https://www.linktoprompt.com/)[). Você obtém um](/#tool)**text prompt** pronto para IA que descreve a página visível, além de um **optional full-page screenshot**. Em seguida, cole esse prompt no código Cursor, Claude ou outro agente de codificação e peça para ele criar o scaffold de um projeto **⟦B7⟧ App Router** com Tailwind."],
      },
      {
        heading: "Quando este fluxo de trabalho ajuda",
        paragraphs: ["As equipes geralmente fazem protótipos em Lovable, Bolt ou v0 e, em seguida, desejam um **repo they own**: rotas de roteador de aplicativo, componentes compartilhados, CI e controle de implantação em Vercel ou em outro lugar. Os botões de exportação e as opções de “código de download” variam de acordo com o construtor e o plano; um **page-shaped prompt** congelado ainda ajuda mesmo quando você já possui alguns arquivos gerados."],
      },
      {
        heading: "Passo a passo: do URL implantado ao andaime Next.js",
        paragraphs: ["**1. Publish or open the preview.** Use uma URL http(s) pública onde a cópia importante aparece sem login. Espaços de trabalho privados e localhost estão fora do escopo de LinkToPrompt."],
      },
      {
        heading: "Exemplo de estrutura de prompt (após LinkToPrompt)",
        paragraphs: ["Depois de gerar e cortar a exportação, procure um resumo que seu agente possa @mencionar como um único arquivo. Uma forma prática:"],
      },
      {
        heading: "Mantendo componentes e Tailwind sãos",
        paragraphs: ["Peça ao agente para **map regions to components** antes de descartar um único `page.tsx` enorme. Cabeçalho, herói, grade de recursos, preços, perguntas frequentes e rodapé merecem, cada um, um arquivo. Botões e cartões compartilhados pertencem a `components/ui` ou similar."],
      },
      {
        heading: "Limites honestos",
        paragraphs: ["LinkToPrompt descreve o **visible public page**. Ele **not** exporta Lovable/Bolt/v0 fonte do projeto, ações do servidor, esquemas de banco de dados ou configuração do construtor proprietário. Ele **not** executa totalmente shells pesados ​​em JavaScript; Os SPAs podem extrair pouco – preferir um URL de marketing ou de documentos, ou adicionar regiões ausentes manualmente."],
      },
      {
        heading: "Fluxos de trabalho relacionados",
        paragraphs: ["Inicie a conversão em [. Para as etapas de colagem do construtor, consulte](/#tool)[. Para clonagem de UI com múltiplas ferramentas, consulte](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[.](/blog/clone-web-app-ui-with-ai)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt pode exportar meu código-fonte Lovable ou Bolt?",
        answer: "Não. Ele busca HTML público e gera um prompt de texto pronto para IA (além de uma captura de tela de página inteira opcional). Seu agente de codificação usa esse briefing para criar o scaffold Next.js — ele não recebe os arquivos de projeto privados do construtor.",
      },
      {
        question: "A captura de tela precisa ser bem-sucedida para ser convertida para Next.js?",
        answer: "Não. O prompt de texto é gerado por si só. Anexe a captura de tela de página inteira quando disponível para espaçamento e peso visual; se a captura falhar, continue com a redução e observe você mesmo as lacunas visuais.",
      },
      {
        question: "Qual modo LinkToPrompt devo usar?",
        answer: "Use Reconstruir para estrutura de seção, CTAs e regiões de componentes destinadas a Next.js. Use Design quando precisar principalmente de cores, tipo e espaçamento. Muitas conversões executam o Rebuild primeiro e, em seguida, colam um pequeno trecho do Design para tokens.",
      },
      {
        question: "Isso recriará autenticação, bancos de dados ou rotas de API de Lovable?",
        answer: "Não. O prompt descreve o que está visível na página pública. Liste não metas (sem autenticação, apenas dados simulados) para que o agente não invente meio back-end. Conecte dados reais em uma passagem posterior.",
      },
      {
        question: "Isso funciona para visualizações Bolt.new e v0 também?",
        answer: "Sim. Qualquer URL de visualização pública pode ser colado da mesma maneira. Defina sua pilha de destino como Next.js App Router no prompt editado, independentemente de qual construtor hospedou a visualização.",
      },
    ],
  },
  "prompt-engineering-ai-coding-tools": {
    title: "Engenharia imediata para ferramentas de codificação de IA",
    description: "Uma lista de verificação prática para especificações que Cursor, v0, Lovable e Bolt podem executar - especialmente quando seu ponto de partida é uma exportação LinkToPrompt.",
    readingTime: "13 min",
    sections: [
      {
        heading: "As especificações superam as vibrações dos agentes de codificação",
        paragraphs: ["Os agentes de codificação otimizam para **plausible code**, não para a intenção do seu produto. Um prompt vago produz uma demonstração funcional que confunde autenticação, modelagem de dados e nomenclatura. A engenharia imediata para ferramentas de codificação é principalmente **specification discipline**: escopo, restrições, testes de aceitação e não objetivos explícitos."],
      },
      {
        heading: "Ambiente e comandos",
        paragraphs: ["Especifique **package manager** e o comando dev: `pnpm dev` na porta 3000, não um `npm start` ambíguo. Os agentes adivinham errado e você perde tempo reconciliando arquivos de bloqueio."],
      },
      {
        heading: "A regra de escopo de uma tela",
        paragraphs: ["Limite o primeiro prompt a **one screen or one API route** mais tipos compartilhados. “Construa todo o SaaS” convida bancos de dados fantásticos e páginas de configurações parcialmente implementadas."],
      },
      {
        heading: "Conteúdo de referência sem ambigüidade",
        paragraphs: ["Cole a saída LinkToPrompt sob um título claro. Diga ao agente quais partes são **normative** (sequências exatas de CTA, ordem de navegação) versus **informational** (rodapé legal que você substituirá)."],
      },
      {
        heading: "Os desenvolvedores de critérios de aceitação podem verificar",
        paragraphs: ["Escreva os critérios como **binary checks**: “Clicar em 'Iniciar teste' rola para `#pricing`,” “`/api/health` retorna 200 JSON,” “A barra lateral mostra cinco rótulos que correspondem à referência.” Evite “parece polido”."],
      },
      {
        heading: "Protocolo de iteração",
        paragraphs: ["Os acompanhamentos devem fazer referência a **files and criteria IDs**, e não reescrever toda a especificação. “Em `hero.tsx`, defina H1 para a corda S da referência” é melhor do que “consertar o herói”."],
      },
      {
        heading: "Tratamento de erros e expectativas de registro",
        paragraphs: ["Diga ao agente como as falhas devem surgir: brinde, banner in-line ou console silencioso somente no dev. Comportamento indefinido torna-se diálogos `alert()` ou capturas engolidas."],
      },
      {
        heading: "Padrões de segurança para explicar",
        paragraphs: ["Se a autenticação estiver fora do escopo, diga **no session cookies, no JWT middleware**. Os agentes adicionam modelos NextAuth de qualquer maneira, a menos que sejam bloqueados."],
      },
      {
        heading: "Documente as próximas necessidades humanas",
        paragraphs: ["Peça uma breve seção `README`: como executar, onde residem os dados simulados, quais critérios de aceitação foram atendidos e quais foram adiados."],
      },
      {
        heading: "Lembretes específicos da ferramenta",
        paragraphs: ["**⟦B0⟧**: nomeie arquivos, solicite planos, use @-files para a marcação de referência salva. Prefira diferenças incrementais."],
      },
      {
        heading: "Quando regenerar a exportação LinkToPrompt",
        paragraphs: ["Gere novamente quando o site público alterar texto, navegação ou preços significativos. Editar a redução obsoleta no repositório enquanto a página ativa avança é como as equipes enviam CTAs incompatíveis."],
      },
    ],
    faq: [
      {
        question: "Qual deve ser a duração de um prompt de codificação?",
        answer: "Longo o suficiente para remover a ambigüidade, curto o suficiente para mantê-la. As páginas de referência pertencem a um arquivo anexado ou seção recolhida, não repetidas em todas as mensagens.",
      },
      {
        question: "Devo pedir ao modelo para planejar primeiro?",
        answer: "Sim, para trabalho com vários arquivos. Revise o plano em relação aos critérios de aceitação antes de aprovar a implementação.",
      },
      {
        question: "E se o agente ignorar os não objetivos?",
        answer: "Reafirme as não metas no acompanhamento com “não adicione X”. Exclua arquivos indesejados em vez de debater no bate-papo.",
      },
      {
        question: "Preciso de testes em cada prompt?",
        answer: "Inclua testes quando o comportamento for fácil de regredir: roteamento, contratos de API, validação de formulário. Pule para clones de marketing estático puro.",
      },
      {
        question: "Posso reutilizar uma exportação LinkToPrompt entre projetos?",
        answer: "Sim, mas verifique novamente a página ativa periodicamente e atualize os tokens quando o site de referência mudar.",
      },
    ],
  },
  "rebuild-landing-page-prompt": {
    title: "Prompt de página de destino para ferramentas de codificação de IA",
    description: "Solicitação da página de destino para ferramentas de IA: mapa de seção, CTAs e verificações de aceitação. Comece com uma URL pública para estrutura, além de uma captura de tela de página inteira opcional.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Resposta curta: prompt da página de destino/solicitação para reconstruções da página de destino",
        paragraphs: ["Uma reconstrução **landing page prompt** (ou **prompt for landing page**) informa a uma ferramenta de codificação de IA o mapa de conversão – CTA primário, ordem de seção, blocos de prova e verificações de aceitação – para que não invente um layout genérico de herói mais três colunas. Comece com uma URL de referência real quando precisar de extração: [no modo](https://www.linktoprompt.com/)**Rebuild** (ou [) extrai a ordem das seções, títulos, marcadores e rótulos de botões do HTML público para um prompt de texto pronto para IA, além de um](/#tool)**optional full-page screenshot**; combine isso com suas próprias notas “sagradas versus decorativas”. Se a captura falhar, o **text prompt still works**."],
      },
      {
        heading: "Seções de inventário antes de você solicitar",
        paragraphs: ["Percorra a referência de cima a baixo e rotule as bandas: herói, prova social, grade de recursos, tabela de comparação, teaser de preços, FAQ, CTA de rodapé. Nota **primary and secondary CTAs** com o texto exato do botão da redução extraída."],
      },
      {
        heading: "Esqueleto de prompt que as ferramentas de codificação entendem",
        paragraphs: ["Abra com **stack and scope**: “Next.js, Tailwind, uma página, sem CMS, sem autenticação.” Siga com **non-goals**: blog, pesquisa de documentos, internacionalização."],
      },
      {
        heading: "Blocos de herói, prova e objeção",
        paragraphs: ["As seções de herói carregam **headline, subhead, primary CTA, and visual anchor**. No prompt, reformule cada string e descreva o tipo de âncora visual: captura de tela do produto, ilustração ou gradiente abstrato – não apenas “imagem à direita”."],
      },
      {
        heading: "Fidelidade de cópia versus marca original",
        paragraphs: ["Você pode querer **structure without plagiarizing copy**. Estabeleça essa regra: “Corresponder à ordem das seções e aos tipos de componentes; reescrever o texto do corpo em nossa voz; manter o nome do produto no espaço reservado Acme.” Caso contrário, os modelos colam frases dos concorrentes."],
      },
      {
        heading: "Modos de falha e correções comuns",
        paragraphs: ["**Inflated scope**: o modelo adiciona fluxos de inscrição e dashboards. Reafirme o escopo de página única em cada acompanhamento até terminar."],
      },
      {
        heading: "Espaços reservados de desempenho e análise",
        paragraphs: ["As reconstruções de pouso geralmente precisam de **analytics hooks** e padrões de desempenho leves. Especifique se deseja adicionar atributos de dados para rastreamento de eventos sem conectar um fornecedor ou ignorar totalmente a análise na v1."],
      },
      {
        heading: "Transferência, revisão e iteração",
        paragraphs: ["Revise no navegador em relação ao **conversion map**, não à diferença de pixel em relação a um concorrente. Verifique a ordem de foco, a hierarquia de títulos e se o CTA principal pode ser acessado sem rolar nas janelas de visualização comuns de laptops."],
      },
    ],
    faq: [
      {
        question: "O que é um prompt de página de destino (ou prompt para recriações de página de destino)?",
        answer: "É um resumo estruturado para ferramentas de codificação de IA que mapeia seções de conversão, CTAs primários e secundários, blocos de prova e verificações de aceitação – geralmente iniciados a partir de um URL público por meio do modo LinkToPrompt Reconstruir, além de uma captura de tela de página inteira opcional.",
      },
      {
        question: "Devo usar o modo Reconstruir ou Design para uma página de destino?",
        answer: "Reconstruir para estrutura de seção e CTAs; Projete cores, fontes e espaçamento. A maioria dos projetos de reconstrução usa ambas as saídas mescladas em um único prompt.",
      },
      {
        question: "LinkToPrompt fornece um prompt da página de destino e uma captura de tela?",
        answer: "Sim. O modo de reconstrução retorna um prompt de texto pronto para IA de HTML público e uma captura de tela de página inteira opcional aparece ao lado dele quando a captura é bem-sucedida. Se a captura de tela falhar, o prompt de texto ainda funcionará.",
      },
      {
        question: "LinkToPrompt pode extrair tabelas de preços?",
        answer: "Extrai texto HTML visível. A precificação interativa complexa pode estar incompleta; cole as linhas da tabela manualmente se o HTML inicial for esparso.",
      },
      {
        question: "Como solicito metadados de SEO?",
        answer: "Peça título, descrição e tags og nos critérios de aceitação. Extraia valores iniciais de metatags extraídas, quando presentes.",
      },
      {
        question: "E se a referência usar animações?",
        answer: "Descreva o movimento em palavras (fade-in na rolagem, duração) ou adie a animação para uma segunda iteração após a passagem do layout estático.",
      },
      {
        question: "Eu preciso de uma biblioteca de componentes?",
        answer: "Indique um na linha da pilha. Prompts não especificados geralmente são padronizados para kits React populares que podem não corresponder à sua configuração de produção.",
      },
    ],
  },
  "rebuild-online-store-bolt-lovable": {
    title: "Reconstrua uma loja online com Bolt ou Lovable (prompt de URL + captura de tela)",
    description: "Transforme qualquer loja pública ou página de produto em um prompt do construtor de loja de IA Bolt.new ou Lovable, além de uma captura de tela de página inteira opcional e, em seguida, reconstrua com dados de catálogo simulados.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Resposta curta: URL da página da loja → prompt Bolt/Lovable + captura de tela",
        paragraphs: ["Para reconstruir uma página de loja **online store** ou de comércio eletrônico com **⟦B3⟧.new** ou **⟦B1⟧**, cole um produto público, coleção ou URL de loja em [(ou](https://www.linktoprompt.com/)[). Você obtém um](/#tool)**text prompt** pronto para IA que congela rótulos, ordem de seção e dicas de cartão de produto, além de um **optional full-page screenshot**. Cole ambos em Bolt ou Lovable como o briefing do construtor de loja – não confie em um simples bate-papo “clonar esta loja”."],
      },
      {
        heading: "O que um prompt de reconstrução de loja deve capturar",
        paragraphs: ["As vitrines falham nos construtores de IA quando o modelo inventa um layout genérico de “três cartões de produtos + depoimentos falsos”. Um bom resumo da loja nomeia o **regions** que você realmente viu: barra de anúncio, cabeçalho/navegação, herói ou banner de categoria, grade de produto (colunas e campos de cartão), filtros/classificação da interface do usuário, se presente, faixa de confiança, links de rodapé e CTAs primários (“Adicionar ao carrinho”, “Coleção da loja”)."],
      },
      {
        heading: "Passo a passo: LinkToPrompt → Bolt ou Lovable",
        paragraphs: ["**1. Pick a public shop URL.** Prefira uma vitrine de marketing, página de coleção ou página de produto onde títulos e preços apareçam no HTML inicial. Carrinhos somente de login e checkouts pesados ​​de SPA geralmente são escassos - consulte [.](/how-it-works)"],
      },
      {
        heading: "Exemplo de estrutura de prompt (Bolt.new / Lovable construtor de loja)",
        paragraphs: ["Molde a exportação LinkToPrompt em um resumo que os construtores possam executar. Use este esqueleto quando as pessoas procurarem por um **bolt.new lovable ai shop builder prompt**:"],
      },
      {
        heading: "Bolt vs Lovable para demonstrações na loja",
        paragraphs: ["**⟦B1⟧** geralmente responde bem quando o prompt parece um resumo do produto: nome de tela, trabalho do usuário (“navegar na coleção e abrir um produto”), campos e ações primárias. Anexe a pilha e os não objetivos, depois o corpo LinkToPrompt. Após a primeira geração, compare as strings de navegação e preço com o prompt."],
      },
      {
        heading: "Limites honestos para páginas de comércio eletrônico",
        paragraphs: ["Muitas lojas modernas hidratam grades de produtos em JavaScript. LinkToPrompt pode retornar uma casca fina mesmo quando a captura de tela parece completa. Quando isso acontecer, mantenha a captura de tela do layout e cole manualmente os títulos/preços dos produtos que você pode ver no prompt antes de enviá-lo para Bolt ou Lovable."],
      },
      {
        heading: "Fluxos de trabalho relacionados",
        paragraphs: ["Caminho geral de colagem do construtor: [. Clonagem de UI entre ferramentas:](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[. Noções básicas de URL:](/blog/clone-web-app-ui-with-ai)[.](/blog/turn-website-into-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt pode criar um prompt de construtor de loja Bolt.new ou Lovable a partir de um URL de loja?",
        answer: "Sim. Cole uma loja pública, coleção ou URL de produto, escolha Reconstruir, defina o destino como Bolt ou Lovable e copie o markdown pronto para IA. Uma captura de tela opcional de página inteira pode ficar ao lado do prompt para fundamentação visual.",
      },
      {
        question: "Preciso da captura de tela para reconstruir uma vitrine em Bolt ou Lovable?",
        answer: "Não. O prompt de texto é gerado de forma independente. Use a captura de tela quando a captura for bem-sucedida e o construtor aceitar imagens; se falhar, continue com o prompt de texto e observe você mesmo as lacunas visuais.",
      },
      {
        question: "Isso reconstruirá todo o meu back-end de comércio eletrônico?",
        answer: "Não. Defina o escopo da primeira passagem para uma tela visível com dados de catálogo simulados. Pagamentos reais, estoque, impostos e sistemas de pedidos estão fora do escopo de um resumo da interface do usuário de URL para prompt.",
      },
      {
        question: "E se a grade do produto estiver vazia no prompt extraído?",
        answer: "Muitas lojas renderizam produtos com JavaScript do lado do cliente. Prefira um URL onde os títulos dos produtos apareçam no HTML inicial ou cole as linhas visíveis do produto no prompt manualmente antes de enviá-lo para Bolt ou Lovable.",
      },
      {
        question: "É correto clonar o design da loja de um concorrente?",
        answer: "Use páginas públicas como referência de aprendizado ou prototipagem e, em seguida, reconstrua com sua própria marca, texto e imagens. Direitos autorais, marca registrada e imagem comercial ainda se aplicam. LinkToPrompt não concede direitos aos sites que você busca.",
      },
      {
        question: "Por onde começo no aplicativo?",
        answer: "Abra a ferramenta da página inicial em linktoprompt.com, cole o URL da loja pública, gere o prompt (e a captura de tela opcional), edite o markdown e cole em Bolt ou Lovable.",
      },
    ],
  },
  "redesign-website-with-ai-prompt": {
    title: "Redesenhe seu site com IA: URL antigo → Prompt de reconstrução moderna",
    description: "Redesenhe seu site com IA: cole o URL público do seu site antigo em LinkToPrompt para obter um prompt de reconstrução/design pronto para IA, além de uma captura de tela de página inteira opcional - e depois modernize em v0, Lovable, Bolt ou Cursor.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Resposta curta: redesenhe seu site com IA a partir de seu próprio URL",
        paragraphs: ["Para **redesign your website with AI**, cole seu **own public URL** em [(ou](https://www.linktoprompt.com/)[). Você obtém um](/#tool)**text prompt** pronto para IA que captura as dicas atuais de estrutura, cópia e layout, além de um **optional full-page screenshot**. Em seguida, cole ambos em v0, Lovable, Bolt, Cursor ou outra ferramenta de codificação e peça um **modern rebuild** - mesma arquitetura de informações, interface de usuário atualizada - e não um vago “faça com que pareça moderno”."],
      },
      {
        heading: "Por que um prompt congelado é melhor do que “redesenhar este site” no bate-papo",
        paragraphs: ["A maioria dos modelos não consegue navegar com segurança em seu site ao vivo no meio do chat. Um URL simples ou “meu site parece desatualizado” produz modelos genéricos de heróis mais três colunas e estatísticas inventadas. Uma exportação LinkToPrompt congela **what exists today** — rótulos de navegação, ordem de seção, verbos de botão — para que o prompt de redesenho possa dizer o que manter versus o que remodelar."],
      },
      {
        heading: "Passo a passo: URL antigo → prompt de reconstrução moderna + captura de tela",
        paragraphs: ["**1. Pick the page to modernize.** Comece com a página inicial ou o URL de destino de maior tráfego, onde uma cópia importante aparece no HTML inicial."],
      },
      {
        heading: "Modo Reconstruir vs Design para um redesenho",
        paragraphs: ["Use **Rebuild** para bloquear a ordem das seções e os rótulos antes de qualquer alteração visual. Use **Design** quando desejar um inventário de tokens do site *antigo* para que você possa instruir o modelo quais tokens devem ser retirados (por exemplo, “substituir # primário… por nossa nova marca azul; manter o cabeçalho na hierarquia”). Muitas equipes mesclam ambas as exportações em uma `redesign-spec.md`."],
      },
      {
        heading: "Notas específicas da ferramenta: v0, Lovable, Bolt, Cursor",
        paragraphs: ["**⟦B0⟧:** Corte as faixas que você irá remodelar primeiro; coloque novos tokens de design no topo; anexe a captura de tela; exporte para o seu repositório para um polimento responsivo."],
      },
      {
        heading: "Revise a lista de verificação antes de enviar o redesenho",
        paragraphs: ["Confirme **information architecture**: mesmos trabalhos de navegação primários e ordem de seção, a menos que você corte uma faixa intencionalmente. Confirme **copy fidelity** para preços, questões legais e CTAs que você pretende manter. Confirme **no invented social proof**."],
      },
    ],
    faq: [
      {
        question: "Como faço para redesenhar meu site com IA usando LinkToPrompt?",
        answer: "Cole o URL da sua página pública em LinkToPrompt, gere um prompt de reconstrução (e design opcional) além de uma captura de tela de página inteira opcional, edite um resumo manter-vs-substituir e, em seguida, cole em v0, Lovable, Bolt ou Cursor e repita as verificações de aceitação.",
      },
      {
        question: "Isso é o mesmo que clonar o site de outra pessoa?",
        answer: "Não. Este fluxo de trabalho moderniza sua própria página pública: mantenha os fatos do produto e trabalhos de seção, atualize a interface do usuário. Clonar site de terceiros para aprendizagem ainda exige cuidados com marcas e design diferenciado.",
      },
      {
        question: "Preciso da captura de tela para redesenhar com IA?",
        answer: "Não. O prompt de texto é gerado por si só. A captura de tela de página inteira ajuda com espaçamento e peso visual. Se a captura falhar, continue com o prompt de texto e anote você mesmo os objetivos visuais.",
      },
      {
        question: "Devo usar o modo Reconstruir ou Design para um redesenho?",
        answer: "Reconstrua primeiro para congelar a estrutura e os CTAs. O design ajuda a inventariar tokens antigos que você planeja substituir. Muitas equipes fundem ambos em um resumo de redesenho.",
      },
      {
        question: "A IA pode redesenhar um SPA com muito JavaScript a partir do meu URL?",
        answer: "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, portanto, os SPAs podem extrair pouco. Prefira um URL público mais estático ou adicione regiões ausentes manualmente antes de solicitar.",
      },
      {
        question: "LinkToPrompt armazena o URL do meu site antigo ou o prompt de redesenho?",
        answer: "Não. Não há contas nem armazenamento de URLs, prompts ou capturas de tela no servidor. Salve o resumo em seu repositório se precisar do histórico de versões.",
      },
    ],
  },
  "reverse-engineer-website-with-ai": {
    title: "Faça engenharia reversa de um site com IA (prompt + captura de tela)",
    description: "Faça engenharia reversa de qualquer site público com IA: desconstrua layout, componentes e CTAs em um resumo e, em seguida, obtenha um prompt de reconstrução + captura de tela de página inteira opcional para Cursor, v0 ou Claude.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Resposta curta: faça engenharia reversa da estrutura e, em seguida, solicite uma reconstrução",
        paragraphs: ["Para **reverse engineer a website with AI**, trate a página ativa como uma referência a **analyze**—não como um arquivo para roubar. Divida a página pública em seções de layout, hierarquia de componentes, navegação, dicas de tipografia/espaçamento e CTAs; escreva esse detalhamento; em seguida, converta-o em um prompt de reconstrução ou design para ChatGPT, Claude, Cursor, v0, Lovable, Bolt ou um agente de codificação genérico."],
      },
      {
        heading: "O que “design de site de engenharia reversa” deve significar",
        paragraphs: ["A engenharia reversa útil é **structural literacy**: quais faixas são empilhadas na página, quais partes da interface do usuário se repetem, como a navegação e os CTAs direcionam a atenção e quais funções de tipo/espaçamento tornam a hierarquia legível. Não se trata de extrair ativos, clonar logotipos ou enviar uma marca semelhante."],
      },
      {
        heading: "Passo a passo com modos LinkToPrompt",
        paragraphs: ["Abra [, cole o URL http(s) público e escolha um modo que corresponda ao trabalho:](/#tool)"],
      },
      {
        heading: "Copiar e colar: modelo de prompt de análise de engenharia reversa",
        paragraphs: ["Use este modelo no chat ou salve-o como `reverse-engineer.md`. Preencha os espaços em branco da exportação LinkToPrompt (e da captura de tela opcional). Mantenha os títulos estáveis ​​– os modelos os seguem de forma mais confiável do que a prosa de formato livre."],
      },
      {
        heading: "Da análise escrita ao prompt de reconstrução",
        paragraphs: ["Depois que o modelo estiver preenchido, mescle **written teardown** com **⟦B0⟧ export**: mantenha a ordem da seção de exportação quando ela corresponder à página ativa e mantenha os nomes dos componentes quando estiverem mais claros para sua pilha."],
      },
      {
        heading: "Respeite direitos autorais e marcas registradas",
        paragraphs: ["A engenharia reversa para **learning and prototyping** é diferente de copiar uma marca. Direitos autorais, marca registrada e imagem comercial ainda se aplicam a designs, logotipos e textos de marketing distintos. Não envie marcas de outra empresa ou uma interface de usuário confusamente semelhante como se fosse sua."],
      },
      {
        heading: "Experimente a desmontagem em um URL real",
        paragraphs: ["Abra [, cole um URL de referência pública, execute](/#tool)**Page as context** ou **Rebuild this web app**, baixe a captura de tela opcional quando ela aparecer e preencha o modelo de análise antes de solicitar código a qualquer modelo. Noções básicas de extração: [. Tokens de design:](/blog/turn-website-into-ai-prompt)[. Imagem + texto:](/blog/copy-website-design-system-ai)[. Lista de verificação de especificações:](/blog/screenshot-to-prompt-website-rebuild)[. Reagir + transferência Tailwind:](/blog/prompt-engineering-ai-coding-tools)[. Transferências de agente:](/blog/url-to-tailwind-react-prompt)[,](/blog/clone-website-with-github-copilot)[. Telas da loja:](/blog/lovable-to-nextjs-prompt)[.](/blog/rebuild-online-store-bolt-lovable)"],
      },
    ],
    faq: [
      {
        question: "Como faço engenharia reversa de um site com IA sem copiar a marca?",
        answer: "Desconstrua o layout, os componentes, a navegação e os CTAs em um resumo escrito e, em seguida, reconstrua com seu próprio nome, logotipo, cores e texto. Use a referência para estrutura e hierarquia, não para enviar marcas registradas de terceiros ou marcas semelhantes.",
      },
      {
        question: "Qual modo LinkToPrompt é melhor para engenharia reversa?",
        answer: "Use a página como contexto para uma desmontagem escrita, reconstrua este aplicativo da web quando precisar de seção e estrutura de componentes para ferramentas de codificação e copie o design quando precisar principalmente de tokens e hierarquia visual. Personalizado funciona para uma questão de análise focada.",
      },
      {
        question: "Preciso da captura de tela de página inteira para fazer engenharia reversa de uma página?",
        answer: "Não. O prompt de texto AI do HTML público é suficiente para começar. A captura de tela opcional ajuda com espaçamento, alinhamento e peso visual. Se a captura falhar, o prompt de texto ainda funciona – observe você mesmo as incógnitas visuais.",
      },
      {
        question: "Posso desconstruir um site em componentes com IA para Cursor ou v0?",
        answer: "Sim. Preencha uma hierarquia de componentes da exportação LinkToPrompt (ou do modelo de análise) e cole esse resumo em Cursor, v0, Lovable, Bolt, ChatGPT ou Claude. Peça primeiro a estrutura e depois o polimento visual.",
      },
      {
        question: "Isso funcionará em um aplicativo da web com muito JavaScript?",
        answer: "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, portanto, os SPAs podem extrair pouco. Prefira um URL público de marketing ou de documentos ou adicione regiões ausentes manualmente em seu modelo de análise.",
      },
      {
        question: "A engenharia reversa do site de um concorrente é permitida?",
        answer: "Estudar páginas públicas para aprendizado ou prototipagem é comum, mas direitos autorais, marca registrada e os termos do site ainda se aplicam. Não reproduza ativos de marca distintos nem envie uma IU de produto semelhante e confusa sem permissão.",
      },
    ],
  },
  "screenshot-to-prompt-website-rebuild": {
    title: "Captura de tela para prompt: emparelhe uma captura de página inteira com texto AI",
    description: "Captura de tela para prompt: emparelhe uma captura de site de página inteira com a exportação de texto AI de LinkToPrompt em ChatGPT, Claude, Cursor, v0, Lovable ou Bolt – o prompt ainda funciona se a imagem falhar.",
    readingTime: "10 min",
    sections: [
      {
        heading: "Prompts de texto e capturas de tela respondem a perguntas diferentes",
        paragraphs: ["Quando você reconstrói um site com IA, um **text prompt** informa ao modelo o que a página diz e como ela está estruturada. Um **full-page screenshot** mostra como essas peças realmente ficam juntas: espaçamento, alinhamento, contraste e peso visual que os resumos HTML geralmente nivelam."],
      },
      {
        heading: "O que LinkToPrompt gera a partir de uma URL",
        paragraphs: ["Você cola um **public http(s) URL**. LinkToPrompt busca o HTML da página (com proteções SSRF), extrai sinais úteis e usa OpenAI para produzir um prompt sofisticado ajustado para seu modo (reconstruir, projetar, contexto ou customizar) e ferramenta de destino."],
      },
      {
        heading: "Por que o par vence sozinho",
        paragraphs: ["Uma captura de tela por si só força o modelo a **OCR and guess**: rótulos de botões, hierarquia de títulos e campos de formulário tornam-se pixels. Os modelos muitas vezes inventam sistemas de espaçamento ou perdem padrões repetidos de cartões. Um prompt de texto sozinho é forte em cordas e ordem de seção, mas mais fraco em densidade, espaços em branco e “esta banda parece mais pesada que aquela”."],
      },
      {
        heading: "Passo a passo: URL para prompt + captura de tela",
        paragraphs: ["Abra [, cole o URL de referência pública, escolha](/#tool)**Rebuild** (ou Design se você precisar principalmente de tokens), escolha sua ferramenta de destino e deixe a captura de tela opcional habilitada. Gerar."],
      },
      {
        heading: "Como anexar ambos em cada construtor de IA",
        paragraphs: ["**⟦B1⟧ and ⟦B3⟧:** Cole o prompt e carregue ou cole a captura de tela baixada na mesma mensagem. Os bate-papos com capacidade de visão usam a imagem para o layout, enquanto o texto mantém os rótulos exatos. LinkToPrompt apresenta esta dica quando ChatGPT ou Claude é selecionado como alvo."],
      },
      {
        heading: "Quando a captura de tela ajuda mais – e quando não ajuda",
        paragraphs: ["As capturas de tela ajudam quando a página é **visually dense**: camadas sobrepostas, grades incomuns, escalas de texto estreitas ou cores de marca que a extração captura apenas parcialmente. Eles também ajudam quando o HTML público é limitado, mas a página de marketing renderizada ainda apresenta um layout claro que você pode ver na captura."],
      },
    ],
    faq: [
      {
        question: "O que significa “captura de tela para prompt” com LinkToPrompt?",
        answer: "Significa usar uma captura de tela de página inteira junto com um prompt de texto gerado a partir de um URL público. LinkToPrompt cria o prompt de texto a partir do HTML obtido via OpenAI e pode mostrar uma captura de tela opcional ao lado dele para você baixar e anexar em um construtor de IA.",
      },
      {
        question: "A captura de tela é necessária para que o prompt de texto funcione?",
        answer: "Não. O prompt de texto é gerado de forma independente. Se o back-end da captura de tela não estiver disponível ou você desativar a opção, ainda receberá o prompt pronto para IA.",
      },
      {
        question: "LinkToPrompt envia a captura de tela para OpenAI?",
        answer: "Não. A OpenAI processa o conteúdo extraído da página para gerar o prompt de texto. A captura de tela é capturada por meio de um proxy de servidor separado e não é enviada ao OpenAI por LinkToPrompt.",
      },
      {
        question: "Posso reconstruir um site apenas com uma captura de tela?",
        answer: "Você pode tentar, mas os modelos muitas vezes interpretam mal os rótulos e inventam estruturas. Emparelhar a captura de tela com uma exportação de texto de URL para prompt fornece strings, ordem de seção e restrições mais claras.",
      },
      {
        question: "Qual modo devo usar para uma captura de tela do site para codificar o fluxo de trabalho do prompt?",
        answer: "Use Reconstruir quando desejar regiões de layout e dicas interativas para ferramentas de codificação. Use Design quando os tokens e a hierarquia visual forem mais importantes. Muitas pessoas geram o Rebuild e anexam um pequeno trecho do Design antes de anexar a captura de tela.",
      },
    ],
  },
  "turn-website-into-ai-prompt": {
    title: "Site para prompt: transforme qualquer site em um prompt de IA + captura de tela",
    description: "Site para solicitar/transformar um site em um prompt de IA: cole um URL público para marcação estruturada, além de uma captura de tela de página inteira opcional - para ChatGPT, Claude, Cursor, v0 e muito mais. O texto ainda funciona se a captura falhar.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Resposta curta: transforme um site em um prompt de IA (URL → prompt)",
        paragraphs: ["Aqui está **how to turn a website into an AI prompt**: cole uma URL pública em [(ou](https://www.linktoprompt.com/)[). Essa etapa](/#tool)**website to prompt** / **URL to prompt** produz descontos estruturados e prontos para IA - título, seções, CTAs e dicas de layout - para que você possa reconstruir ou analisar a página sem descartar HTML bruto. Escolha um modo e uma ferramenta de destino e copie o prompt. Você também recebe um **optional full-page screenshot** ao lado do texto; se a captura falhar, o **text prompt still works**."],
      },
      {
        heading: "O que LinkToPrompt lê (e o que não lê)",
        paragraphs: ["LinkToPrompt busca **publicly available HTML** por HTTP. Ele analisa a estrutura do documento – títulos, parágrafos, links, imagens com texto alternativo e metatags comuns – e resume sinais de design, como cores primárias e famílias de fontes, quando aparecem em CSS ou estilos embutidos."],
      },
      {
        heading: "Passo a passo: do URL ao prompt de clone utilizável",
        paragraphs: ["Comece com **goal**, não com o URL. A reconstrução de todo o produto precisa do modo Reconstruir e de um alvo orientado a codificação como Cursor. Explicar a página para ChatGPT para um resumo de vendas precisa do modo Contexto. A aparência da cópia precisa do modo Design. A ferramenta adapta os títulos das seções e as instruções na saída para essa intenção."],
      },
      {
        heading: "Escolhendo o modo e a ferramenta de destino",
        paragraphs: ["**Rebuild** enfatiza regiões de layout, limites de componentes e elementos interativos para que um agente possa recriar uma interface funcional. **Design** enfatiza tokens – cores, escala de tipo, espaçamento – e hierarquia visual para o trabalho do sistema de design; veja [.](/blog/copy-website-design-system-ai)**Context** nivela a página em uma narrativa legível adequada para análises, resumos ou perguntas sobre produtos em ChatGPT e Claude—abordados com mais detalhes em [.](/blog/website-to-prompt-chatgpt-claude)**Custom** permite dirigir com sua própria linha de instrução."],
      },
      {
        heading: "Verificações de qualidade antes de enviar",
        paragraphs: ["Verifique **critical strings**: nome do produto, preço, isenções de responsabilidade legal e texto do CTA. A extração pode perder texto dentro de imagens ou elementos de tela; substitua-os manualmente."],
      },
      {
        heading: "Quando regenerar versus editar manualmente",
        paragraphs: ["Gere novamente quando você altera o modo ou a ferramenta de destino – isso reescreve os parágrafos de enquadramento na parte superior do prompt. Edite manualmente quando a estrutura estiver correta, mas alguns fatos estiverem errados; isso é mais rápido e mantém os limites da seção estáveis ​​que o modelo já viu."],
      },
      {
        heading: "Mais guias",
        paragraphs: ["Precisa de um esqueleto reutilizável após a extração? Consulte [. Prefere um resumo das especificações do produto? Consulte](/blog/web-app-clone-prompt-template)[. Prefere uma desmontagem da estrutura antes da codificação? Consulte](/blog/website-to-prd-prompt)[. Convertendo uma visualização Lovable/Bolt/v0 em Next.js? Consulte](/blog/reverse-engineer-website-with-ai)[. Modernizando seu próprio site? Consulte](/blog/lovable-to-nextjs-prompt)[. Reconstruindo uma página de loja? Consulte](/blog/redesign-website-with-ai-prompt)[. Apenas uma banda UI? Consulte](/blog/rebuild-online-store-bolt-lovable)[.](/blog/copy-ui-section-from-website-ai)"],
      },
    ],
    faq: [
      {
        question: "Como faço para transformar um site em um prompt de IA?",
        answer: "Cole um URL público em LinkToPrompt, escolha um modo e uma ferramenta de destino e copie o markdown estruturado. Essa etapa de site para prompt / URL para prompt produz títulos, CTAs, dicas de layout e sinais de cópia - além de uma captura de tela opcional de página inteira ao lado do texto.",
      },
      {
        question: "O que é um fluxo de trabalho de website para prompt ou URL para prompt?",
        answer: "Você cola o URL de uma página pública, LinkToPrompt busca o HTML e gera um markdown pronto para IA (e uma captura de tela opcional de página inteira). Em seguida, você cola esse resumo congelado em ChatGPT, Claude, Cursor ou outra ferramenta, em vez de esperar que o modelo possa navegar no link ativo.",
      },
      {
        question: "LinkToPrompt fornece um prompt de clonagem e uma captura de tela?",
        answer: "Sim. Cada execução produz um prompt de texto pronto para IA a partir de HTML público. Uma captura de tela de página inteira é opcional e mostrada ao lado do prompt quando a captura é bem-sucedida. Se a captura de tela falhar, o prompt de clonagem de texto ainda funcionará.",
      },
      {
        question: "LinkToPrompt pode acessar páginas atrás de um login?",
        answer: "Não. Ele apenas recupera HTML público. Se o conteúdo aparecer somente após o login, exporte o que você precisa manualmente ou use um URL de teste público.",
      },
      {
        question: "Ele executa JavaScript na página?",
        answer: "Não. Ele analisa a resposta HTML inicial. Sites renderizados pelo cliente podem precisar de um URL público diferente ou de notas extras suas.",
      },
      {
        question: "Meus URLs são salvos em seus servidores?",
        answer: "LinkToPrompt foi projetado para não armazenar URLs enviados ou texto de prompt gerado para recuperação posterior. Trate os resultados como qualquer rascunho confidencial e armazene-os onde preferir.",
      },
      {
        question: "Qual modo devo usar primeiro?",
        answer: "Use Contexto para explorar páginas desconhecidas, Design para extração visual e Reconstrua quando desejar uma estrutura semelhante a código. Você pode alternar modos e comparar resultados.",
      },
      {
        question: "Posso usar o prompt comercialmente?",
        answer: "O prompt descreve o conteúdo público de um site de terceiros. Respeite marcas registradas, direitos autorais e termos de uso do site que você referencia; LinkToPrompt não concede direitos para copiar esse site.",
      },
    ],
  },
  "url-to-tailwind-react-prompt": {
    title: "URL do site para reagir e código Tailwind (prompt de IA + captura de tela)",
    description: "Transforme qualquer URL de site público em React / Next.js + Tailwind CSS com um prompt pronto para IA mais captura de tela de página inteira opcional - e cole em Cursor, v0, Lovable, Bolt, ChatGPT ou Claude.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Resposta curta: URL → React + prompt Tailwind (+ captura de tela)",
        paragraphs: ["Para transformar um **public website URL into React / ⟦B7⟧ + ⟦B8⟧ CSS** com IA, cole o URL em [(ou](https://www.linktoprompt.com/)[). Você obtém um](/#tool)**text prompt** pronto para IA que congela estruturas, rótulos e dicas de layout de HTML público, além de um **optional full-page screenshot**. Cole ambos em Cursor, v0, Lovable, Bolt, ChatGPT ou Claude e solicite uma reconstrução de **React + ⟦B9⟧** - componentes, classes de utilitários e dados simulados - não um vago “faça isso em Tailwind”."],
      },
      {
        heading: "Por que “converter este URL para Tailwind” falha sem um resumo congelado",
        paragraphs: ["A maioria das ferramentas de codificação não consegue rastrear de forma confiável uma página ativa no meio do chat. Uma URL simples ou “converter este site para React + Tailwind” produz grades de cartões genéricas, estatísticas inventadas e nomes de classes que ignoram a hierarquia de referência. Uma exportação LinkToPrompt congela **what the public HTML actually shows** — rótulos de navegação, ordem de seção, verbos de botão — para que sua linha de pilha (“Next.js App Router, TypeScript, Tailwind CSS”) tenha algo concreto para mapear."],
      },
      {
        heading: "Passo a passo: URL pública → React + prompt Tailwind + captura de tela",
        paragraphs: ["**1. Pick one public screen.** Prefira um marketing, documentos ou URL de destino onde os títulos e CTAs apareçam no HTML inicial. Shells pesados ​​renderizados pelo cliente podem extrair pouco."],
      },
      {
        heading: "Modo Reconstruir vs Design para React + Tailwind",
        paragraphs: ["**Rebuild** bloqueia a ordem das seções, regiões aninhadas e strings CTA – ideal quando você mapeia cada banda para um componente React. **Design** inventaria cores, funções de fonte, raio e ritmo de espaçamento - ideal quando você definirá tokens de tema Tailwind ou variáveis ​​`@theme` antes de codificar a IU."],
      },
      {
        heading: "Combine o prompt de texto com a captura de tela em cada ferramenta",
        paragraphs: ["**⟦B0⟧:** Salve `references/page-spec.md` e `references/page.png`, mencione ambos com @, requer classes utilitárias Tailwind (ou classes de token) e componentes nomeados. A aceitação verifica os rótulos do prompt."],
      },
      {
        heading: "Advertências antes de enviar a reconstrução",
        paragraphs: ["A extração é **public HTML only**—SPAs e aplicativos autenticados podem gerar resumos finos; adicione regiões ausentes manualmente. Sempre **replace third-party copy and branding** antes de qualquer implantação pública. O **screenshot is optional**; nunca bloqueie em caso de falha de captura."],
      },
    ],
    faq: [
      {
        question: "Como faço para converter o URL de um site para React e Tailwind com IA?",
        answer: "Cole um URL público em LinkToPrompt, gere um prompt de reconstrução e/ou design, além de uma captura de tela de página inteira opcional, acrescente sua pilha Next.js + Tailwind e limites de arquivo e, em seguida, cole em Cursor, v0, Lovable, Bolt, ChatGPT ou Claude e itere com listas de verificação de rótulos.",
      },
      {
        question: "Devo usar Reconstruir ou Copiar o design para o código Tailwind?",
        answer: "Use Reconstruir para ordem de seção, componentes e CTAs. Use Copie o design para cores, funções de tipo e espaçamento que você mapeará para tokens de tema Tailwind. Muitas equipes mesclam ambos em um arquivo de referência.",
      },
      {
        question: "Preciso da captura de tela de página inteira para gerar o código React + Tailwind?",
        answer: "Não. O prompt de texto é gerado sozinho a partir de HTML público. A captura de tela opcional ajuda com espaçamento e peso visual. Se a captura falhar, continue com o prompt de texto.",
      },
      {
        question: "Isso funcionará em um SPA com muito JavaScript?",
        answer: "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, portanto, os SPAs podem extrair pouco. Prefira um URL público mais estático ou adicione regiões ausentes manualmente antes de solicitar.",
      },
      {
        question: "Posso enviar a IU reconstruída com a marca do site de referência?",
        answer: "Não. Use o fluxo de trabalho para estrutura e hierarquia em seu próprio projeto ou para aprendizado. Substitua logotipos, marcas registradas e ativos de marca distintivos, a menos que você tenha permissão.",
      },
    ],
  },
  "web-app-clone-prompt-template": {
    title: "Prompt de clonagem de aplicativo da Web: modelo de copiar e colar para clonar qualquer site",
    description: "Um modelo de prompt de clone de aplicativo da web reutilizável – meta, layout, componentes, tokens, pilha, restrições – além de como preenchê-lo a partir de uma URL com LinkToPrompt.",
    readingTime: "12 min",
    sections: [
      {
        heading: "O que realmente é um “prompt de clone”",
        paragraphs: ["Um **clone prompt** é um resumo estruturado que informa a uma ferramenta de codificação de IA o que reconstruir: o objetivo, páginas ou seções, layout, componentes, tokens de design, interações, pilha de tecnologia e restrições rígidas. Sem esse esqueleto, “clonar este aplicativo web” geralmente produz um painel genérico – rótulos errados, métricas inventadas e padrões de cartão roxo."],
      },
      {
        heading: "Copiar e colar: modelo de prompt de clone de aplicativo da web",
        paragraphs: ["Crie um `clone-prompt.md` (ou cole no chat) com estes **exact headings** em ordem. Substitua as orientações em cada título pelas especificações da sua página de referência. Os modelos seguem títulos estáveis ​​de forma mais confiável do que a prosa de formato livre."],
      },
      {
        heading: "Preencha o modelo de uma página real com LinkToPrompt",
        paragraphs: ["Abra [. Cole um](/#tool)**public http(s) URL** onde a cópia importante aparece no HTML inicial – páginas de marketing e documentos geralmente extraem melhor do que shells pesados ​​somente para clientes."],
      },
      {
        heading: "Adapte o modelo preenchido por ferramenta",
        paragraphs: ["**⟦B0⟧:** Anexar limites de arquivo (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Peça um plano curto e depois a implementação. @-mencione `clone-prompt.md` e anexe a captura de tela quando o chat aceitar imagens. Prefira acompanhamentos cirúrgicos que citem títulos de modelos. Detalhes: [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Direitos autorais e marcas registradas: reconstrua seu próprio design",
        paragraphs: ["Um prompt de clone é uma ajuda **learning and prototyping**. Direitos autorais, marca registrada e imagem comercial ainda se aplicam a designs, logotipos, cópias e ativos de marca distintos. Não envie marcas de outra empresa, marketing palavra por palavra ou uma interface de produto semelhante que confunda como se fosse seu."],
      },
      {
        heading: "Lista de verificação rápida antes de clicar em gerar no construtor",
        paragraphs: ["Confirme os nomes **Goal** do modelo em uma tela. Confirme que **Pages / sections** corresponde à exportação LinkToPrompt limpa em ordem. Confirme a proibição **Constraints** da prova social inventada. Confirme se a pilha de tecnologia corresponde ao repositório que você abrirá."],
      },
    ],
    faq: [
      {
        question: "O que é um prompt de clonagem de aplicativo da web?",
        answer: "É um resumo estruturado – meta, seções, layout, componentes, tokens de design, interações, pilha e restrições – que uma ferramenta de codificação de IA pode seguir para reconstruir uma tela. Um modelo reutilizável mantém esses títulos consistentes em todos os projetos.",
      },
      {
        question: "Como preencho um prompt de clonagem de um site ativo?",
        answer: "Cole um URL público em LinkToPrompt, use o modo Reconstruir (e opcionalmente Design), edite a exportação e mapeie seções e tokens no modelo. Adicione seu próprio objetivo, pilha e não objetivos. Baixe a captura de tela opcional de página inteira para referência visual.",
      },
      {
        question: "A captura de tela precisa ser bem-sucedida?",
        answer: "Não. LinkToPrompt gera o prompt de texto mesmo quando a captura de tela não está disponível. Continue com o texto editado e observe você mesmo as lacunas visuais.",
      },
      {
        question: "Posso usar o mesmo prompt de clone em Cursor, v0, Lovable e Bolt?",
        answer: "Sim. Mantenha o mesmo modelo preenchido como fonte da verdade. Adapte o preâmbulo: caminhos de arquivo para Cursor, faixas cortadas para v0, idioma do produto/tela para Lovable e Bolt.",
      },
      {
        question: "É legal clonar a IU de outro aplicativo da web?",
        answer: "As páginas públicas podem informar o aprendizado e os protótipos privados, mas os direitos autorais, a marca registrada e a imagem comercial ainda se aplicam. Reconstrua com sua própria marca e não faça passar a identidade de outra empresa como sua, a menos que tenha permissão.",
      },
    ],
  },
  "website-to-lovable-bolt-v0-prompt": {
    title: "Site para Lovable, Bolt.new ou v0 Prompt (+ captura de tela)",
    description: "Transforme qualquer URL de site público em um prompt Lovable, Bolt.new ou v0, além de uma captura de tela de página inteira opcional – marcação pronta para IA para shells de aplicativos, páginas de destino e páginas de loja.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Resposta curta: URL do site → Lovable / Bolt.new / v0 prompt + captura de tela",
        paragraphs: ["Um prompt **website to ⟦B2⟧**, **⟦B3⟧.new** ou **⟦B1⟧** começa da mesma maneira: cole um URL público em [(ou](https://www.linktoprompt.com/)[), escolha](/#tool)**Rebuild** (ou **Design**), defina a ferramenta de destino e copie o markdown pronto para IA mais um **optional full-page screenshot**. Use-o para landings, shells de aplicativos, painéis ou páginas de loja – não apenas para vitrines. Uma pergunta de uma linha “clonar esta página de destino SaaS” deixa os construtores adivinhando os rótulos e a ordem das seções; um breve **website-to-prompt** congelado bloqueia o que o HTML público realmente mostra."],
      },
      {
        heading: "Etapa 1: gere o prompt (e a captura de tela opcional)",
        paragraphs: ["Abra [. Cole um](/#tool)**public http(s) URL** onde a cópia e o layout importantes aparecem no HTML inicial – páginas de marketing e documentos geralmente funcionam melhor do que shells altamente renderizados pelo cliente."],
      },
      {
        heading: "Etapa 2: O que colar em Lovable",
        paragraphs: ["No chat de Lovable, cole **edited ⟦B0⟧ export** como a primeira mensagem. Lidere com um objetivo de uma linha: “Reconstruir esta tela única como uma demonstração com dados simulados; sem autenticação.” Em seguida, cole o bloco de marcação completo."],
      },
      {
        heading: "Etapa 3: O que colar em Bolt",
        paragraphs: ["Bolt funciona bem quando o prompt é semelhante a **product brief**: nome de tela, objetivo do usuário, campos e ações primárias. Mantenha o corpo de reconstrução LinkToPrompt e, em seguida, acrescente duas linhas curtas: a pilha desejada e não metas explícitas (sem pagamentos, sem APIs ativas, apenas linhas simuladas)."],
      },
      {
        heading: "Etapa 4: O que colar em v0",
        paragraphs: ["v0 tende a brilhar nos prompts **component-sized**. Corte a exportação LinkToPrompt para as bandas de seu interesse primeiro - herói, grade de recursos, faixa de preços - em vez de despejar um longo despejo de várias páginas em uma mensagem."],
      },
      {
        heading: "Exemplo de estrutura de prompt que os construtores seguem",
        paragraphs: ["Antes de colar em Lovable, Bolt ou v0, molde a exportação LinkToPrompt em um breve resumo que o construtor possa executar. Um esqueleto confiável se parece com isto:"],
      },
      {
        heading: "Dicas para iterar sem perder a referência",
        paragraphs: ["Mantenha a marcação limpa em um arquivo (`reference.md`) para que cada acompanhamento cite a mesma fonte da verdade. Quando o construtor se desviar, cole apenas a seção incompatível - não o documento inteiro novamente - e cite os critérios de aceitação: “O rótulo do CTA principal corresponde ao prompt”, “A barra lateral tem cinco itens listados na seção de reconstrução”."],
      },
      {
        heading: "Fluxos de trabalho relacionados",
        paragraphs: ["Caminhos de construtor dedicados: [,](/blog/clone-website-with-lovable)[. Construindo uma vitrine ou grade de produtos? Consulte](/blog/clone-website-with-⟦B3⟧)[. Em vez disso, contratar um agente local? Consulte](/blog/rebuild-online-store-bolt-lovable)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[ou](/blog/clone-website-with-windsurf-replit-agent)[. Exportando um aplicativo Lovable/Bolt/v0 para o Next.js App Router? Consulte](/blog/clone-website-with-gemini)[.](/blog/lovable-to-nextjs-prompt)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt pode gerar um prompt do construtor Bolt.new ou Lovable AI de um site?",
        answer: "Sim. Cole um URL público, defina a ferramenta de destino como Lovable, Bolt ou v0 e copie a marcação pronta para IA (mais uma captura de tela opcional de página inteira). O mesmo texto limpo é colado em qualquer um dos três construtores.",
      },
      {
        question: "Este é um prompt do construtor de loja de IA Bolt.new / Lovable?",
        answer: "Pode ser. Use o modo Reconstruir em uma loja pública, coleção ou URL de produto e cole em Bolt ou Lovable com produtos simulados e sem checkout ao vivo. Para obter uma lista de verificação focada na loja, consulte o guia da loja online vinculado neste artigo.",
      },
      {
        question: "Preciso da captura de tela de Lovable, Bolt ou v0?",
        answer: "Não. O prompt de texto é gerado por si só. A captura de tela de página inteira é uma base visual opcional. Se a captura de tela não estiver disponível, continue com o prompt de texto e anote você mesmo quaisquer incógnitas visuais.",
      },
      {
        question: "Como faço para transformar um aplicativo Lovable.dev em um prompt de conversão Next.js?",
        answer: "Gere um prompt de reconstrução a partir do URL de visualização público Lovable e siga o guia Lovable.dev para Next.js: cole esse resumo em Cursor ou outro agente e solicite um andaime do App Router.",
      },
      {
        question: "Devo usar o modo Reconstruir ou Design para essas ferramentas?",
        answer: "Use Reconstruir quando desejar estrutura de seção, CTAs e regiões de componentes. Use Design quando precisar principalmente de cores, tipo e espaçamento. Muitos fluxos de trabalho executam o Rebuild primeiro e depois colam um pequeno trecho de Design para tokens.",
      },
      {
        question: "Lovable, Bolt ou v0 buscará o site ativo para mim?",
        answer: "Não confie nisso. Cole a marcação LinkToPrompt (e anexe a captura de tela quando puder) para que o construtor tenha um resumo em formato de página congelado em vez de um URL vazio.",
      },
      {
        question: "Posso usar esse fluxo de trabalho para uma loja ou página de loja?",
        answer: "Sim para uma única listagem pública de produtos, coleção ou página de destino de loja onde a cópia aparece no HTML. Abra a primeira passagem para uma tela, use produtos e preços simulados no prompt e pule a finalização da compra ao vivo. Consulte o guia da loja online dedicado para instruções de compra Bolt e Lovable.",
      },
      {
        question: "Isso é o mesmo que clonar um pixel perfeito de um concorrente?",
        answer: "Não. O fluxo de trabalho fornece uma ajuda de especificação para reconstrução com a identidade do seu próprio produto. Direitos autorais, marca registrada e imagem comercial ainda se aplicam a designs distintos. Use referências para aprendizado e prototipagem, a menos que tenha permissão.",
      },
      {
        question: "E se Bolt.new ou Lovable inventar depoimentos ou métricas?",
        answer: "Responda com uma lista de verificação: exclua quaisquer estatísticas, prêmios ou citações que não estejam no texto LinkToPrompt. Prefira “corresponder às sequências de prompt” em vez de “torná-lo mais persuasivo”.",
      },
    ],
  },
  "website-to-prd-prompt": {
    title: "Site para PRD: Prompt de especificações de produto para construtores de IA",
    description: "Site para PRD: transforme qualquer URL de aplicativo da web público em um prompt de especificações do produto, além de capturas de tela opcionais – histórias, requisitos e critérios de aceitação para criadores de IA.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Resposta curta: site para PRD a partir de um URL público",
        paragraphs: ["Um fluxo de trabalho **website to PRD** transforma um aplicativo da web público ou URL de marketing em um **product-spec prompt** – declaração do problema, usuários, tarefas a serem realizadas, requisitos de tela, campos de dados e critérios de aceitação – antes de você pedir a um construtor de IA para escrever o código. Cole o URL em [(ou](https://www.linktoprompt.com/)[), gere um prompt de texto pronto para IA mais um](/#tool)**optional full-page screenshot** e, em seguida, remodele essa exportação em um PRD que o construtor possa executar. Se a captura falhar, o **text prompt still works**."],
      },
      {
        heading: "Quando um prompt PRD supera um prompt de reconstrução",
        paragraphs: ["Use um **product-spec prompt** quando a página ativa for uma referência para *o que o produto faz*, não um design que você deve corresponder pixel por pixel. Casos típicos: desmembramento competitivo em seu próprio roteiro, transformação de um site de marketing concorrente em histórias de pendências ou instruções a um construtor de IA antes de escolher uma pilha."],
      },
      {
        heading: "Etapa 1: gerar o resumo da página (+ captura de tela opcional)",
        paragraphs: ["Abra [. Cole um](/#tool)**public http(s) URL**. Escolha **Rebuild** quando desejar regiões, CTAs e rótulos semelhantes a campos; escolha **Context** quando precisar principalmente de uma narrativa legível para pesquisa. Defina a ferramenta de destino para o construtor que você irá informar a seguir (Cursor, Lovable, Bolt, v0, ChatGPT, Claude ou genérico)."],
      },
      {
        heading: "Etapa 2: remodelar a exportação em um esqueleto PRD",
        paragraphs: ["Mantenha as seções LinkToPrompt como **evidence** e reescreva a parte superior do documento como uma especificação do produto. Um esqueleto confiável se parece com isto:"],
      },
      {
        heading: "Etapa 3: Escreva os requisitos que os construtores de IA podem executar",
        paragraphs: ["Traduza a UI visível em **testable requirements**, não em vibrações. “CTA principal inicia teste” torna-se “O rótulo do botão principal corresponde à string de referência; o clique abre o stub `/signup` com sucesso simulado”. Os formulários tornam-se listas de campos: nome, tipo, obrigatório, dica de validação."],
      },
      {
        heading: "Exemplo de bloco de prompt PRD (preenchimento de sua exportação)",
        paragraphs: ["Após a limpeza, acrescente um pequeno bloco como o seguinte e cole o corpo LinkToPrompt sob o título `## Reference page extraction`:"],
      },
      {
        heading: "Revise a lista de verificação antes de passar para um construtor de IA",
        paragraphs: ["Confirme que cada linha de aceitação está mapeada para algo na extração limpa ou para a voz do seu próprio produto - não para métricas adivinhadas do concorrente. Confirme que as não metas aparecem duas vezes: uma vez no cabeçalho do PRD e uma vez na primeira mensagem de bate-papo para o construtor."],
      },
      {
        heading: "Fluxos de trabalho relacionados",
        paragraphs: ["Visão geral da extração: [. Desmontagem da estrutura:](/blog/turn-website-into-ai-prompt)[. Caminhos de clone da IU:](/blog/reverse-engineer-website-with-ai)[,](/blog/clone-web-app-ui-with-ai)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[,](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "O que significa “site para PRD”?",
        answer: "Significa transformar um site público ou URL de aplicativo da web em um prompt de estilo de requisitos de produto - usuários, escopo, requisitos e critérios de aceitação - para que um construtor de IA possa implementar seu produto em vez de adivinhar apenas com um URL simples ou uma captura de tela.",
      },
      {
        question: "Qual a diferença entre um prompt PRD e um prompt de reconstrução?",
        answer: "Um prompt de reconstrução enfatiza regiões de layout, rótulos e hierarquia visual para clonar uma tela. Um prompt PRD enfatiza a intenção do produto, o escopo e os requisitos testáveis. Freqüentemente, você começa com a mesma exportação LinkToPrompt e reescreve a parte superior do documento.",
      },
      {
        question: "LinkToPrompt gera um PRD finalizado automaticamente?",
        answer: "Não. Ele gera um resumo da página pronto para IA a partir de HTML público, além de uma captura de tela opcional de página inteira. Você remodela esse briefing em seções PRD e critérios de aceitação antes de entregá-lo a um construtor.",
      },
      {
        question: "Preciso da captura de tela para um fluxo de trabalho de site para PRD?",
        answer: "Não. O prompt de texto é suficiente para redigir os requisitos. Anexe a captura de tela opcional quando desejar uma base visual para espaçamento e hierarquia. Se a captura falhar, continue com o prompt de texto.",
      },
      {
        question: "Qual modo LinkToPrompt devo usar para um PRD?",
        answer: "Use Reconstruir quando CTAs, formulários e estrutura de seção forem importantes para os requisitos. Use Contexto quando precisar principalmente de uma narrativa de página legível para pesquisa. Muitas equipes executam o Rebuild uma vez e depois editam a exportação em títulos PRD.",
      },
      {
        question: "Posso usar isso para painéis de produtos autenticados?",
        answer: "LinkToPrompt busca apenas HTML público. Para aplicativos somente de login, use um URL público de marketing ou de documentos ou cole você mesmo as regiões ausentes no PRD.",
      },
      {
        question: "A IA inventará métricas ou depoimentos no PRD?",
        answer: "Pode ser, a menos que você proíba. Declare que estatísticas, prêmios e citações devem vir da referência limpa ou de sua própria cópia aprovada - e exclua tudo o que for inventado durante a revisão.",
      },
    ],
  },
  "website-to-prompt-chatgpt-claude": {
    title: "Site para ChatGPT/Claude Prompt + Captura de tela",
    description: "Cole um URL público para um prompt de contexto pronto para ChatGPT/Claude, além de uma captura de tela opcional de página inteira. Gratuito, sem conta – o texto funciona mesmo se a captura falhar.",
    readingTime: "10 min",
    sections: [
      {
        heading: "Resposta curta: site para solicitar ChatGPT e Claude",
        paragraphs: ["**Website to prompt** para ChatGPT e Claude significa converter uma página da web pública em markdown legível - títulos, texto do corpo, listas e metadados - e depois colar esse bloco **URL to prompt** como contexto. LinkToPrompt também oferece um **optional full-page screenshot** ao lado do texto. Um link simples é apenas uma string; a maioria dos bate-papos não busca a página para você. Use [ou](https://www.linktoprompt.com/)[no modo](/#tool)**Context** para produzir esse documento gratuitamente, sem conta. Se a captura de tela não estiver disponível, o arquivo **text prompt still works**."],
      },
      {
        heading: "Limites honestos de extração de HTML",
        paragraphs: ["LinkToPrompt lê HTML acessível publicamente. Ele não faz login em sites, não executa renderização completa no lado do cliente e não retém sua URL ou saída no servidor para pesquisa posterior. Essas restrições protegem a privacidade, mas significam que você deve escolher URLs com sabedoria."],
      },
      {
        heading: "Estruturando a mensagem em ChatGPT",
        paragraphs: ["Coloque **instructions first**, contexto em segundo lugar. Exemplo de abertura: \"Use apenas o CONTEXTO DA PÁGINA abaixo. Cite os títulos das seções ao responder. Se houver informações faltando, diga-o.\" Em seguida, cole a saída do contexto LinkToPrompt."],
      },
      {
        heading: "Estruturando a mensagem em Claude",
        paragraphs: ["Claude lida bem com grandes janelas de contexto - ainda, rodapés **trim boilerplate** e navegação duplicada para salvar tokens para substância. Mantenha o bloco de instruções curto e imperativo."],
      },
      {
        heading: "Orçamento de token e estratégia de chunking",
        paragraphs: ["Longas páginas de políticas e centros de documentação podem exceder tamanhos de contexto confortáveis, mesmo em modelos de janelas grandes. **Chunk by heading**: cole uma subárvore H2 por mensagem com um preâmbulo de instrução compartilhado salvo na primeira mensagem."],
      },
      {
        heading: "Casos de uso que funcionam bem",
        paragraphs: ["**Competitive teardowns**: extrair a página de posicionamento de um rival, pedir ângulos de diferenciação sem inventar seu roadmap. **Support deflection**: transforme um FAQ público em modelos de e-mail do cliente com links preservados. **Policy review**: resumir seções de termos; sinalizar linguagem ambígua sem aconselhamento jurídico."],
      },
      {
        heading: "Cópia de segurança, privacidade e conformidade",
        paragraphs: ["O HTML público ainda pode conter e-mails, nomes de funcionários ou caminhos internos em comentários e metadados. Dê uma olhada na marcação e edite antes de enviar para provedores de bate-papo terceirizados, se sua política exigir isso."],
      },
      {
        heading: "Do bate-papo contextual à ação",
        paragraphs: ["Assim que a análise do chat for concluída, promova as conclusões em **build prompts**. Uma atualização de destino pode começar em Contexto e depois passar para o modo Reconstruir para [.](/blog/rebuild-landing-page-prompt)"],
      },
    ],
    faq: [
      {
        question: "ChatGPT navega no URL se eu apenas colar o link?",
        answer: "Um URL simples não substitui o conteúdo da página na maioria dos fluxos de trabalho. Cole o markdown extraído ou ative a navegação se o seu plano suportar e confirme o que realmente foi recuperado.",
      },
      {
        question: "LinkToPrompt fornece um prompt e uma captura de tela?",
        answer: "Sim. Cada execução produz um prompt de texto pronto para IA a partir de HTML público. Uma captura de tela de página inteira é opcional e mostrada ao lado do prompt quando a captura é bem-sucedida. Se a captura de tela falhar, o prompt de texto ainda funcionará para ChatGPT ou Claude.",
      },
      {
        question: "O modo Contexto é diferente do modo Reconstruir?",
        answer: "Sim. O modo de contexto otimiza a leitura e análise no chat. O modo de reconstrução enfatiza o layout e os componentes dos agentes de codificação.",
      },
      {
        question: "Posso combinar várias páginas em um chat?",
        answer: "Gere um prompt por URL, rotule cada bloco e instrua o modelo a manter as fontes separadas. Mesclar resumos somente depois que existirem notas por página.",
      },
      {
        question: "Claude lembrará da página em um novo projeto?",
        answer: "Não. Cole novamente o contexto ou armazene-o em um arquivo que você carrega em cada sessão.",
      },
      {
        question: "Como posso reduzir o uso de tokens?",
        answer: "Exclua navegação, banners de cookies e seções de comentários da marcação. Resuma os arquivos repetitivos do blog antes de colar.",
      },
    ],
  },
};

export default translations;
