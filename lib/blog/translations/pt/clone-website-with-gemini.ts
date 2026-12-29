import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clonar Site com Gemini / AI Studio (+ Captura de Tela)",
  "description": "Cole qualquer URL pública para um prompt de reconstrução no Gemini & Google AI Studio, mais captura de tela opcional de página inteira—grátis, sem login. O texto ainda funciona se a captura falhar.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL pública → prompt Gemini / AI Studio + captura opcional",
      "paragraphs": [
        "**Resposta curta:** Cole qualquer URL pública de site no [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), copie o prompt de texto pronto para IA e a captura de tela opcional de página inteira, e então reconstrua uma tela no app **Gemini**, **Google AI Studio** ou **Gemini CLI**. Grátis, sem login. Uma mensagem simples “clone este site” deixa o modelo no escuro; um briefing congelado mantém rótulos e layout fundamentados. Se a captura falhar, o **prompt de texto ainda funciona**.",
        "**LinkToPrompt** é uma ferramenta web gratuita que transforma uma URL pública em um prompt de texto pronto para IA a partir do HTML público extraído (via OpenAI), com uma captura de tela opcional de página inteira para exibição/download. Não armazena URLs, prompts ou capturas no servidor, e não executa completamente SPAs pesados em JavaScript. Capturas de tela **não** são enviadas para OpenAI pelo LinkToPrompt.",
        "Prefere um agente IDE? Veja [Clonar um site com Cursor](/blog/clone-website-with-cursor). Precisa de cabeçalho para stack Next.js App Router? Veja [URL do site para prompt Next.js App Router](/blog/url-to-nextjs-prompt). Análise de chat primeiro: [Site para ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Esqueleto reutilizável: [Template de prompt para clonar app web](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Direitos autorais e marcas: reconstrua padrões, não ativos de marca",
      "paragraphs": [
        "Use um site de referência para **aprender layout e arquitetura da informação**—ordem das seções, hierarquia, padrões de interação—para seu próprio produto. Não publique logos, marcas registradas, ilustrações proprietárias ou reivindicações de marketing literais de outra empresa como se fossem suas.",
        "Na prática: substitua nomes de marcas e CTAs por sua própria cópia; mantenha ativos de terceiros fora da produção; use dados fictícios em vez de raspar conteúdo privado ou autenticado. LinkToPrompt lê apenas **HTML público** e não concede direitos para reutilizar o site de referência.",
        "Se estiver praticando, reconstrua uma tela por vez e documente o que mudou. Esse hábito também evita que o Gemini entre no modo “clone pixel-perfect” quando você só precisava de uma composição inicial."
      ],
      "bullets": [
        "Reconstrua layout e IA para seu projeto ou aprendizado",
        "Substitua branding, texto e imagens antes de publicar",
        "Ignore páginas com paywall, login ou não públicas",
        "Uma URL pública por primeira passagem no Gemini"
      ]
    },
    {
      "heading": "Passo a passo: cole URL → prompt (+ captura) → Gemini",
      "paragraphs": [
        "**1. Escolha uma tela pública.** Selecione uma página de marketing, documentação ou landing simples onde títulos e CTAs aparecem no HTML inicial. Shells pesados renderizados no cliente podem extrair pouco porque LinkToPrompt não executa totalmente o JavaScript da página.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Reconstruir este app web** para regiões e CTAs, ou **Copiar o design** para cores e tipografia. Alvo: **Genérico**, **ChatGPT** ou **Claude** (todos produzem briefs prontos para colar que o Gemini pode seguir). Mantenha a captura opcional ativada se planeja anexar imagem.",
        "**3. Edite o markdown.** Corrija nomes de produtos, remova linhas de rodapé/legal ruidosas, adicione restrições de stack (“Next.js App Router, TypeScript, Tailwind”) e liste **não-objetivos** (sem autenticação, só dados fictícios). Salve o arquivo em local seguro—notas, Drive ou seu repositório.",
        "**4. Salve a captura quando aparecer.** Baixe a imagem de página inteira. Se a captura falhar, continue com o prompt de texto e anote visualmente as lacunas—geração do prompt não depende da captura.",
        "**5. Briefing para Gemini.** No app Gemini, Google AI Studio ou Gemini CLI, cole o markdown limpo. Anexe a captura quando a interface aceitar imagens. Peça um plano curto que mapeie regiões para arquivos ou componentes, depois implemente. Estruture primeiro, refine depois."
      ],
      "bullets": [
        "Markdown editado supera colar chat único que não pode ser reutilizado",
        "Não-objetivos explícitos evitam backends surpresa",
        "Checagens de aceitação ligadas a strings no prompt",
        "Captura opcional; texto é o principal entregável"
      ]
    },
    {
      "heading": "App Gemini, Google AI Studio e Gemini CLI",
      "paragraphs": [
        "**App Gemini** — Cole a seção de reconstrução do LinkToPrompt, depois anexe a captura de tela de página inteira se seu chat suportar imagens. Comece com instruções: trate o markdown como normativo para rótulos e ordem das seções; use a imagem para espaçamento e peso visual; proíba inventar depoimentos, métricas ou preços não presentes no texto.",
        "**Google AI Studio** — Útil quando deseja um prompt estruturado mais longo, instruções estilo sistema, ou iterar no mesmo briefing em várias interações. Cole o mesmo markdown limpo sob um título claro “Especificação de referência”. Mantenha uma tela por conversa quando possível para evitar que o modelo misture páginas não relacionadas.",
        "**Gemini CLI** — Quando trabalha via terminal em projeto local, cole ou envie o markdown para o fluxo CLI que seu setup suporta, e aponte para caminhos do repositório que deseja criar ou atualizar. Flags exatas e comportamento multimodal dependem da versão CLI—confie na documentação atual do Google em vez de assumir que anexar imagem funciona igual à UI web.",
        "Em todas as interfaces, mantenha reivindicações genéricas: Gemini pode gerar código UI, sugerir limites de componentes e refinar texto quando recebe briefing fundamentado. Não invente nomes de modelo, tamanhos de janela de contexto ou recursos só de planejamento."
      ]
    },
    {
      "heading": "Briefing copy-paste que Gemini pode seguir",
      "paragraphs": [
        "Cole este bloco após sua exportação limpa do LinkToPrompt (ou mescle a exportação sob “Especificação de referência”). Ajuste stack e caminhos para combinar com seu projeto.",
        "**Objetivo** — Reconstruir a tela de referência única como demo estática com dados fictícios para meu produto. Combine ordem das seções e rótulos principais de CTA da especificação de referência. Não invente preços, depoimentos, avaliações, métricas ou prêmios.",
        "**Especificação de referência** — Cole aqui o markdown do LinkToPrompt Rebuild (e token de Design opcional). Trate como normativo para rótulos e hierarquia.",
        "**Referência visual** — Se uma captura de tela de página inteira estiver anexada, use-a apenas para espaçamento, alinhamento e peso visual. Prefira strings de texto do markdown quando discordar das suposições OCR.",
        "**Stack** — Nomeie framework, linguagem e estilização. Exemplo: Next.js App Router, TypeScript, Tailwind CSS. Para limites de arquivos do App Router, veja [URL para prompt Next.js App Router](/blog/url-to-nextjs-prompt).",
        "**Não-objetivos** — Sem autenticação, APIs ao vivo, pagamentos, ou cópia de logos ou marcas registradas de terceiros na UI.",
        "**Processo** — (1) Delinear componentes, (2) implementar estrutura e texto, (3) alinhar espaçamento à captura se presente, (4) parar e resumir divergências contra a lista de aceitação.",
        "**Checklist de aceitação** — Rótulos de navegação primária batem com a especificação; H1 do hero e CTA primário batem; contagem e ordem das seções batem; sem estatísticas ou depoimentos inventados; branding próprio apenas.",
        "Para um esqueleto mais longo para preencher, use [Template de prompt para clonar app web](/blog/web-app-clone-prompt-template). Para condições de parada, veja [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Dicas para um bom ciclo de iteração",
      "paragraphs": [
        "Separe passagens de **estrutura** das de **visual**. Primeiro combine títulos, CTAs e contagem de cards com o markdown; depois ajuste espaçamento e cor contra a captura. Misturar ambos em toda mensagem convida a reescritas de layout que já funciona.",
        "Mantenha uma fonte única da verdade: o arquivo LinkToPrompt editado. Quando Gemini divergir, cole só a seção divergente e cite critérios de aceitação—“Rótulo do CTA primário bate com o prompt,” “Sidebar tem cinco itens listados na seção de reconstrução.”",
        "Condições de parada importam. Defina o que é feito antes de começar: rótulos de navegação batem, H1 do hero bate, ordem das seções bate, sem estatísticas inventadas. Expanda essa checklist com [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools).",
        "Limites honestos do produto: LinkToPrompt lê só HTML público; não executa totalmente páginas pesadas em JavaScript; não armazena URLs, prompts ou capturas no servidor; OpenAI processa conteúdo extraído para o prompt de texto; capturas não são enviadas para OpenAI pelo LinkToPrompt."
      ],
      "bullets": [
        "Uma tela por geração quando possível",
        "Planejar → implementar → checar diferenças na checklist",
        "Estruture primeiro, refine depois",
        "Verifique fatos do prompt antes de publicar a cópia"
      ]
    },
    {
      "heading": "Fluxos relacionados",
      "paragraphs": [
        "Prefere um agente IDE em vez de chat? Veja [Clonar um site com Cursor](/blog/clone-website-with-cursor) ou [Como clonar um site com GitHub Copilot](/blog/clone-website-with-github-copilot). Prefere Claude Code ou Windsurf? Veja [Clonar um site com Claude Code](/blog/clone-website-with-claude-code).",
        "Apontando para limites de arquivos Next.js App Router? Veja [URL do site para prompt Next.js App Router](/blog/url-to-nextjs-prompt). Precisa de análise de chat antes da reconstrução? Veja [Site para prompt ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude). Construindo em Lovable, Bolt ou v0? Veja [Transforme qualquer site em prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Comece de novo a qualquer momento pelo [ferramenta da homepage](/#tool) ou navegue pelo [Blog](/blog) para mais guias de site para prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "O Gemini pode simplesmente abrir a URL ao vivo?",
      "answer": "Você pode colar uma URL no chat quando os recursos de navegação ou busca estiverem disponíveis, mas os resultados variam por produto e política. LinkToPrompt transforma uma URL pública em um briefing markdown editado (e captura opcional) que você pode reutilizar consistentemente em sessões do app Gemini, AI Studio ou CLI."
    },
    {
      "question": "A captura de tela precisa obrigatoriamente funcionar?",
      "answer": "Não. LinkToPrompt gera o prompt de texto mesmo quando a captura não está disponível. Anexe a imagem quando tiver; caso contrário, prossiga com o texto e anote as lacunas visuais você mesmo."
    },
    {
      "question": "Qual modo do LinkToPrompt devo usar para Gemini?",
      "answer": "Use Reconstruir para estrutura e CTAs; Design para tokens e hierarquia visual; Contexto quando só precisar do texto da página para análise. Muitos fluxos executam Reconstruir e Design, depois mesclam as seções antes de colar no Gemini."
    },
    {
      "question": "Google AI Studio é diferente do app Gemini para esse fluxo?",
      "answer": "Ambos aceitam um briefing LinkToPrompt colado. AI Studio é usado frequentemente para prompts estruturados mais longos e iteração; o app Gemini é conveniente para chats multimodais rápidos quando anexar imagem está disponível. O briefing e a checklist de aceitação permanecem os mesmos."
    },
    {
      "question": "Isso é o mesmo que copiar a marca de outro site?",
      "answer": "Não. Use o fluxo para reconstruir layout e estrutura para seu próprio projeto ou aprendizado. Substitua logos, marcas e ativos distintivos de marca, a menos que tenha permissão."
    },
    {
      "question": "Isso funciona em SPA pesados em JavaScript?",
      "answer": "LinkToPrompt lê HTML público e não executa totalmente JavaScript pesado da página, então SPAs podem extrair pouco. Prefira uma URL estática de marketing ou documentação, ou adicione regiões faltantes manualmente antes de briefar o Gemini."
    }
  ]
};

export default translation;
