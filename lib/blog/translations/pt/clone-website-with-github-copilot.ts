import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "GitHub Copilot: clone um site a partir de uma URL",
  "description": "Clone um site com GitHub Copilot no modo agente: cole uma URL no LinkToPrompt para um prompt de IA + captura de página inteira opcional e itere no VS Code.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Resposta curta: URL para prompt, depois modo agente do Copilot",
      "paragraphs": [
        "Para **clonar um site com GitHub Copilot (modo agente)** usando um fluxo de trabalho de URL para prompt: cole uma URL pública no [LinkToPrompt](https://www.linktoprompt.com/) (ou [a ferramenta da página inicial](/#tool)), copie o prompt de texto pronto para IA gerado e a captura de tela de página inteira opcional, e então forneça esses artefatos ao Copilot no **modo agente** no VS Code e itere. Um chat simples de “clonar este site” deixa o agente adivinhando rótulos e layout; um resumo fixo o mantém focado.",
        "O LinkToPrompt busca HTML público, constrói o prompt de texto com OpenAI e pode mostrar uma captura de tela de página inteira de sua API de captura de tela. As capturas de tela **não** são enviadas para a OpenAI pelo LinkToPrompt. A captura de tela é opcional — se a captura falhar, o **prompt de texto ainda funciona**.",
        "Este guia foca no modo agente do GitHub Copilot no VS Code. Para menções @ de arquivo do Cursor, veja [Prompt de clone do Cursor](/blog/clone-website-with-cursor). Para Claude Code, veja [Como clonar um site com Claude Code](/blog/clone-website-with-claude-code). Para Windsurf ou Replit Agent, veja [Clonar um site com Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Para Gemini / Google AI Studio, veja [Clonar um site com Gemini](/blog/clone-website-with-gemini). Para um esqueleto reutilizável, veja [Prompt de clone de aplicativo web: um modelo de copiar e colar](/blog/web-app-clone-prompt-template). Lista de verificação de especificações: [Engenharia de prompt para ferramentas de codificação de IA](/blog/prompt-engineering-ai-coding-tools). Lovable/Bolt/v0 → App Router: [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new para Next.js](/blog/bolt-to-nextjs-prompt). Modernizando seu próprio site? Veja [Redesenhe seu site com IA](/blog/redesign-website-with-ai-prompt). Noções básicas de extração: [Transforme um site em um prompt de IA](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Direitos autorais e marcas registradas: reconstrua padrões, não ativos de marca",
      "paragraphs": [
        "Use um site de referência para **aprender layout e arquitetura da informação** — ordem das seções, hierarquia, padrões de interação — para seu próprio produto. Não distribua logotipos, marcas registradas, ilustrações proprietárias ou declarações de marketing literais de outra empresa como se fossem suas.",
        "Na prática: substitua nomes de marcas e CTAs de produtos por seu próprio texto; mantenha ativos de terceiros fora da produção; use dados simulados em vez de raspar conteúdo privado ou autenticado. O LinkToPrompt lê apenas **HTML público** e não concede direitos para reutilizar o site de referência.",
        "Se você estiver praticando, reconstrua uma tela por vez e documente o que você mudou. Esse hábito também impede que os agentes entrem no modo de “clone pixel-perfect” quando você só precisava de uma composição inicial."
      ],
      "bullets": [
        "Reconstrua o layout e a IA para seu projeto ou aprendizado",
        "Troque por sua marca, texto e imagens antes de lançar",
        "Pule páginas pagas, apenas para login ou não públicas",
        "Uma URL pública por primeira passagem do agente"
      ]
    },
    {
      "heading": "Passo a passo: colar URL → prompt (+ captura de tela) → Copilot",
      "paragraphs": [
        "**1. Escolha uma tela pública.** Escolha uma página de marketing, página de documentação ou URL de destino simples onde títulos e CTAs apareçam no HTML inicial. Shells pesados renderizados pelo cliente podem extrair pouco porque o LinkToPrompt não executa totalmente o JavaScript da página.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Reconstruir este aplicativo web** para regiões e CTAs, ou **Copiar o design** para cores e tipo. Alvo: **Cursor** ou **Genérico** (ambos funcionam como resumos orientados à codificação). Mantenha a captura de tela opcional ativada se você planeja anexar uma imagem no chat.",
        "**3. Edite o markdown.** Corrija nomes de produtos, corte linhas de rodapé/legais ruidosas, adicione restrições de pilha (“Next.js App Router, TypeScript, Tailwind”) e liste **não-objetivos** (sem autenticação, apenas dados simulados). Salve como um arquivo no repositório — por exemplo, `references/page-spec.md`.",
        "**4. Salve a captura de tela quando ela aparecer.** Baixe a imagem de página inteira (por exemplo, `references/page.png`). Se a captura falhar, continue com o prompt de texto e anote você mesmo as incógnitas visuais — a geração do prompt não depende da captura de tela.",
        "**5. Dê o briefing ao Copilot no modo agente.** No VS Code, abra o Copilot Chat, mude o menu suspenso de modo para **Agent**, anexe ou referencie com `#` o markdown limpo (e a imagem quando sua configuração aceitar imagens), peça um plano curto que mapeie regiões para arquivos e, em seguida, implemente. Estrutura primeiro, polimento depois."
      ],
      "bullets": [
        "Markdown editado no git supera um colar de chat único",
        "Não-objetivos explícitos evitam backends surpresa",
        "Verificações de aceitação vinculadas a strings no prompt",
        "Captura de tela opcional; texto é o principal entregável"
      ]
    },
    {
      "heading": "Modo agente do GitHub Copilot: como executar o loop",
      "paragraphs": [
        "No VS Code, abra a visualização do Copilot Chat e selecione **Agent** no menu suspenso de agentes/modo (os rótulos podem mudar; verifique a documentação atual do GitHub Copilot se sua interface for diferente). O modo agente é construído para trabalho em várias etapas: ele pode pesquisar o espaço de trabalho, propor edições de arquivo e executar comandos de terminal que você aprova até que a tarefa seja concluída ou você a redirecione.",
        "Prefira colocar o briefing no repositório para que o Copilot possa ler um caminho estável. Anexe `references/page-spec.md` com `#file` / Adicionar Arquivos, ou arraste o arquivo para o chat. Diga ao Copilot que o markdown é normativo para **rótulos e ordem das seções**; a captura de tela (se anexada) é normativa para **espaçamento e peso visual**; proíba a invenção de depoimentos, métricas ou preços não presentes no texto.",
        "Comece com um pedido apenas de plano quando quiser controle: leia a referência, liste componentes e arquivos, não escreva código ainda. Confirme o plano e, em seguida, peça para implementá-lo. Os acompanhamentos devem ser cirúrgicos — “corresponder à string H1 na especificação”, “apertar a lacuna do herói para corresponder à captura de tela” — não “refazer a página inteira”.",
        "Enquanto o agente é executado, você pode direcionar com um acompanhamento, aprovar ou rejeitar comandos de terminal e desfazer edições que você não deseja. Trate o modo agente como interativo: itere em vez de esperar uma primeira passagem perfeita.",
        "Descreva o Copilot apenas em termos gerais como o assistente de codificação de IA do GitHub com um chat estilo agente no IDE. Nomes exatos de painéis, seletores de modelo e suporte a anexos de imagem variam por versão e plano — confie na documentação atual do produto para os rótulos dos botões."
      ]
    },
    {
      "heading": "Dicas para um bom loop de iteração",
      "paragraphs": [
        "Separe as passagens de **estrutura** das passagens **visuais**. Primeiro, combine títulos, CTAs e contagens de cartões com o markdown; depois, ajuste o espaçamento e a cor em relação à captura de tela. Misturar ambos em cada mensagem convida a reescritas de layout que já funcionam.",
        "Mantenha uma única fonte de verdade: o arquivo LinkToPrompt editado. Quando o agente se desviar, cole apenas a seção incompatível e cite os critérios de aceitação — “O rótulo do CTA primário corresponde ao prompt”, “A barra lateral tem cinco itens listados na seção de reconstrução”.",
        "As condições de parada importam. Defina o que está pronto antes de começar: rótulos de navegação correspondem, H1 do herói corresponde, ordem das seções corresponde, sem estatísticas inventadas. Expanda essa lista de verificação com [Engenharia de prompt para ferramentas de codificação de IA](/blog/prompt-engineering-ai-coding-tools).",
        "Limites honestos do produto: o LinkToPrompt lê apenas HTML público; não executa totalmente páginas com muito JavaScript; não armazena URLs, prompts ou capturas de tela no servidor; a OpenAI processa o conteúdo extraído para o prompt de texto; as capturas de tela não são enviadas para a OpenAI pelo LinkToPrompt."
      ],
      "bullets": [
        "Uma tela por geração, quando possível",
        "Plano → implementar → diferenças da lista de verificação",
        "Estrutura primeiro, polimento depois",
        "Verifique os fatos do prompt antes de enviar o texto"
      ]
    },
    {
      "heading": "Fluxos de trabalho relacionados",
      "paragraphs": [
        "Prefere hábitos de menção @ específicos do Cursor? Veja [Como clonar um site com Cursor](/blog/clone-website-with-cursor). Prefere Claude Code ou Windsurf? Veja [Como clonar um site com Claude Code](/blog/clone-website-with-claude-code) e [Clonar um site com Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Prefere Gemini? Veja [Clonar um site com Gemini](/blog/clone-website-with-gemini).",
        "Construindo em Lovable, Bolt ou v0 em vez disso? Veja [Transforme um site em um prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Quer um esqueleto preenchível antes de qualquer agente? Veja [Prompt de clone de aplicativo web: um modelo de copiar e colar](/blog/web-app-clone-prompt-template). Condições de parada: [Engenharia de prompt para ferramentas de codificação de IA](/blog/prompt-engineering-ai-coding-tools).",
        "Comece novamente a qualquer momento a partir da [ferramenta da página inicial](/#tool) ou navegue pelo [Blog](/blog) para mais guias de site para prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "O Copilot pode simplesmente abrir a URL ao vivo em vez disso?",
      "answer": "Você pode colar uma URL no chat, mas os agentes ainda precisam de uma descrição de página confiável. O LinkToPrompt transforma uma URL pública em um resumo de markdown editado (e captura de tela opcional) que você pode versionar no git e anexar consistentemente."
    },
    {
      "question": "A captura de tela precisa ser bem-sucedida?",
      "answer": "Não. O LinkToPrompt gera o prompt de texto mesmo quando a captura de tela não está disponível. Anexe a imagem quando a tiver; caso contrário, prossiga com o texto e anote você mesmo as lacunas visuais."
    },
    {
      "question": "Qual modo do LinkToPrompt devo usar para o modo agente do Copilot?",
      "answer": "Use Rebuild para estrutura e CTAs; Design para tokens e hierarquia visual. Muitos fluxos de trabalho executam ambos e mesclam as seções em um único arquivo de referência antes de solicitar ao Copilot."
    },
    {
      "question": "Isso é o mesmo que copiar a marca de outro site?",
      "answer": "Não. Use o fluxo de trabalho para reconstruir o layout e a estrutura para seu próprio projeto ou para aprendizado. Substitua logotipos, marcas registradas e ativos de marca distintivos, a menos que você tenha permissão."
    },
    {
      "question": "Isso funcionará em um SPA com muito JavaScript?",
      "answer": "O LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco. Prefira uma URL estática de marketing ou documentação, ou adicione regiões ausentes manualmente antes de dar o briefing ao Copilot."
    }
  ]
};

export default translation;
