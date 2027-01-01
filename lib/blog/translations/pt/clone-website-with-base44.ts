import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Clone um site com Base44 (+ captura)",
  description:
    "Clone um site com Base44: cole uma URL pública no LinkToPrompt para um prompt pronto para Base44 + captura de página inteira opcional e reconstrua no chat de IA do Base44. Grátis, sem login.",
  readingTime: "11 min",
  sections: [
    {
      heading: "Resumo: URL pública → prompt Base44 + captura opcional",
      paragraphs: [
        "**Resposta curta:** Para **clonar um site com Base44**, cole qualquer URL pública no [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), copie o prompt de texto pronto para IA e a captura de página inteira opcional e cole esse briefing no [Base44](https://base44.com/) e itere no chat de IA. Grátis, sem login no LinkToPrompt. Se a captura falhar, **o prompt de texto ainda funciona**.",
        "O **Base44** é uma plataforma no-code com IA para construir sites, apps e agentes de IA: você descreve o que quer em linguagem simples, e o Base44 gera design, layout, páginas e funcionalidade, com hospedagem integrada para publicar em uma URL ao vivo. O LinkToPrompt congela o que uma página de referência **pública** realmente mostra, para o Base44 não adivinhar a partir de um mero «clone este site».",
        "Prefere Lovable, Bolt ou v0? Veja [Clonar um site com Lovable](/blog/clone-website-with-lovable), [Clonar um site com Bolt.new](/blog/clone-website-with-bolt) ou o comparativo [Site para prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Agentes de IDE: [Clonar um site com Cursor](/blog/clone-website-with-cursor).",
      ],
    },
    {
      heading: "Para que o Base44 serve neste fluxo?",
      paragraphs: [
        "O construtor de sites do Base44 é pensado para criação orientada por chat: descreva o negócio, as páginas e o tom; gere um site funcional; depois reforme seções, copy, cores e formulários na conversa. A documentação oficial também descreve começar a partir de um prompt, modo plano, um frame Figma ou uma URL existente que você possui.",
        "Para uma página de **concorrente ou referência** que você não controla, não conte só com o Base44 para inventar rótulos precisos no meio do chat. Gere primeiro um briefing LinkToPrompt a partir do HTML público e cole esse markdown congelado no Base44, para ordem de seções e verbos de CTA permanecerem fundamentados.",
        "Publique quando estiver pronto na hospedagem do Base44 (incluindo um endereço `.base44.app` gratuito na plataforma deles). Domínios personalizados e detalhes de plano estão na documentação do Base44—confira lá antes de prometer um recurso de plano específico.",
      ],
      bullets: [
        "Prompts em linguagem simples → shells completos de site no Base44",
        "Itere design, copy e formulários no chat de IA",
        "LinkToPrompt fornece o briefing de referência fundamentado",
        "Captura de página inteira opcional para peso visual",
      ],
    },
    {
      heading: "Direitos autorais e marcas: reconstrua padrões, não ativos de marca",
      paragraphs: [
        "Use um site de referência para **aprender layout e arquitetura da informação**—ordem de seções, hierarquia, padrões de interação—para seu próprio produto ou para aprender. Não publique logos, marcas registradas, ilustrações proprietárias ou afirmações de marketing literais de outra empresa como se fossem suas.",
        "Na prática: substitua nomes de marca e CTAs de produto pelo seu copy; mantenha ativos de terceiros fora da produção; use dados mock em vez de extrair conteúdo privado ou autenticado. O LinkToPrompt só lê **HTML público** e não concede direitos de reutilizar o site de referência.",
        "Respeite os termos do Base44 e os termos de serviço do site de referência. Reconstrua para aprender ou para sites que você possui; não trate este fluxo como permissão para copiar um concorrente pixel a pixel.",
      ],
      bullets: [
        "Reconstrua layout e IA para seu projeto ou aprendizado",
        "Troque branding, copy e imagens antes de publicar",
        "Evite páginas com paywall, só login ou não públicas",
        "Um URL público por primeira passagem no Base44",
      ],
    },
    {
      heading: "Passo a passo: colar URL → prompt (+ captura) → Base44",
      paragraphs: [
        "**1. Escolha uma tela pública.** Escolha uma página de marketing, de documentação ou uma landing simples em que títulos e CTAs apareçam no HTML inicial. Shells pesados renderizados no cliente podem extrair pouco, porque o LinkToPrompt não executa totalmente o JavaScript da página.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Reconstruir este aplicativo web** para regiões e CTAs, ou **Copiar o design** para cores e tipografia. Destino: **Generic**, **ChatGPT** ou **Claude** (todos produzem briefings prontos para colar que o Base44 pode seguir). Mantenha a captura opcional ativada se você planeja anexar uma imagem.",
        "**3. Edite o markdown.** Corrija nomes de produto, corte linhas barulhentas de rodapé/legal, adicione restrições («página de marketing única», «formulário de contato mock apenas») e liste **não objetivos** (sem auth, sem pagamentos ao vivo). Guarde o briefing em algum lugar durável.",
        "**4. Salve a captura quando aparecer.** Baixe a imagem de página inteira. Se a captura falhar, continue com o prompt de texto—a geração do prompt não depende da captura.",
        "**5. Brief o Base44.** No Base44, comece a partir de um prompt (ou continue o chat de um projeto existente). Cole o markdown limpo. Se a sessão aceitar imagens, anexe a captura no mesmo turno. Peça ao Base44 para reconstruir **uma tela** que coincida com a ordem de seções e os rótulos de CTA do briefing e itere no chat para polir.",
      ],
      bullets: [
        "Markdown editado supera um colar único de chat que não dá para reutilizar",
        "Não objetivos explícitos evitam backends e fluxos de checkout surpresa",
        "Checagens de aceitação ligadas a strings no prompt",
        "Captura opcional; o texto é o entregável principal",
      ],
    },
    {
      heading: "Briefing para copiar e colar que o Base44 pode seguir",
      paragraphs: [
        "Cole este bloco após sua exportação LinkToPrompt limpa (ou mescle a exportação sob «Especificação de referência»). Ajuste os objetivos ao seu produto.",
        "**Objetivo** — Reconstruir a tela de referência única como demo de site Base44 com dados fictícios para meu produto. Combine ordem das seções e rótulos principais de CTA da especificação de referência. Não invente preços, depoimentos, avaliações, métricas ou prêmios.",
        "**Especificação de referência** — Cole aqui o markdown do LinkToPrompt Rebuild (e token de Design opcional). Trate como normativo para rótulos e hierarquia.",
        "**Referência visual** — Se uma captura de página inteira estiver anexada, use-a apenas para espaçamento, alinhamento e peso visual. Prefira strings de texto do markdown quando discordar das suposições OCR.",
        "**Notas Base44** — Construa primeiro uma página enxuta com várias seções; adicione Sobre/Contato ou páginas extras só quando eu pedir. Prefira formulário de contato ou lead apenas se a referência mostrar um. Mantenha rótulos de navegação alinhados ao briefing.",
        "**Não objetivos** — Sem autenticação, sem provedores de pagamento ao vivo, sem copiar logos de terceiros ou marcas registradas na UI.",
        "**Processo** — (1) Delinear seções, (2) implementar estrutura e copy, (3) alinhar espaçamento à captura se presente, (4) parar e resumir divergências contra a lista de aceitação.",
        "**Checklist de aceitação** — Rótulos de navegação primária batem com a especificação; H1 do hero e CTA primário batem; contagem e ordem das seções batem; sem estatísticas ou depoimentos inventados; branding próprio apenas.",
        "Para um esqueleto mais longo para preencher, use [Prompt de clone de web app: um modelo para copiar e colar](/blog/web-app-clone-prompt-template). Para condições de parada, veja [Engenharia de prompt para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Dicas para iterar no Base44 sem perder a referência",
      paragraphs: [
        "Separe passagens de **estrutura** das passagens **visuais**. Primeiro alinhe títulos, CTAs e contagens de cards ao markdown; depois ajuste espaçamento e cor contra a captura. Misturar ambos em cada mensagem convida a reescrever o layout que já funciona.",
        "Mantenha uma única fonte da verdade: o arquivo LinkToPrompt editado. Quando o Base44 desviar, cole só a seção divergente e cite critérios de aceitação—«O rótulo do CTA principal coincide com o prompt», «A grade de recursos tem três cards, não quatro».",
        "O Base44 pode reformar design, copy, seções e formulários no chat após a primeira construção. Use essa força para polir—não para redescobrir os rótulos da página de referência.",
        "Limites honestos do produto: o LinkToPrompt lê apenas HTML público; não executa totalmente páginas pesadas em JavaScript; não armazena URLs, prompts ou capturas no servidor; a OpenAI processa o conteúdo extraído para o prompt de texto; o LinkToPrompt não envia capturas para a OpenAI.",
      ],
      bullets: [
        "Uma tela por geração quando possível",
        "Plano → implementar → diferenças do checklist",
        "Estrutura primeiro, polimento depois",
        "Verifique fatos no prompt antes de publicar copy",
      ],
    },
    {
      heading: "Fluxos relacionados",
      paragraphs: [
        "Comparando construtores de chat? Veja [Transforme qualquer site em prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt), [Clonar um site com Lovable](/blog/clone-website-with-lovable) e [Clonar um site com Bolt.new](/blog/clone-website-with-bolt).",
        "Precisa de limites de arquivos do App Router após uma prévia no construtor? Veja [URL de site para prompt Next.js App Router](/blog/url-to-nextjs-prompt). Prefere agente de IDE? Veja [Clonar um site com Cursor](/blog/clone-website-with-cursor) ou [Gemini / Google AI Studio](/blog/clone-website-with-gemini).",
        "Comece de novo a qualquer momento em [a ferramenta da página inicial](/#tool) ou navegue no [Blog](/blog) para mais guias de site para prompt.",
      ],
    },
  ],
  faq: [
    {
      question: "Como clono um site com Base44 usando um URL?",
      answer:
        "Cole um URL público no LinkToPrompt, escolha Reconstruir ou Copiar o design, copie o prompt Markdown (e a captura de página inteira opcional), cole no prompt ou chat de IA do Base44 e itere seção por seção com respostas em checklist.",
    },
    {
      question: "O Base44 pode começar a partir de um URL existente sozinho?",
      answer:
        "O Base44 documenta um caminho para começar a partir de um URL existente que você possui e refiná-lo. Para uma página de referência pública que você não controla, gere primeiro um briefing LinkToPrompt para que rótulos e ordem de seções permaneçam fundamentados ao colar no Base44.",
    },
    {
      question: "A captura precisa ter sucesso?",
      answer:
        "Não. O LinkToPrompt gera o prompt de texto mesmo quando a captura não está disponível. Anexe a imagem quando tiver; caso contrário, prossiga com texto e anote lacunas visuais você mesmo.",
    },
    {
      question: "Qual modo do LinkToPrompt devo usar para o Base44?",
      answer:
        "Use Reconstruir para estrutura e CTAs; Design para tokens e hierarquia visual. Muitos fluxos executam ambos e mesclam as seções antes de colar no Base44.",
    },
    {
      question: "O LinkToPrompt é grátis e preciso de conta?",
      answer:
        "O LinkToPrompt é grátis no navegador, sem login. Não armazena URLs, prompts ou capturas no servidor. O Base44 tem seus próprios requisitos de conta e plano—confira em base44.com.",
    },
    {
      question: "Isso é o mesmo que copiar a marca de outro site?",
      answer:
        "Não. Use o fluxo para reconstruir layout e estrutura para seu próprio projeto ou para aprender. Substitua logos, marcas registradas e ativos de marca distintivos, a menos que tenha permissão.",
    },
    {
      question: "Isso funciona em uma SPA pesada em JavaScript?",
      answer:
        "O LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco. Prefira um URL estático de marketing ou documentação, ou adicione regiões faltantes manualmente antes de briefar o Base44.",
    },
  ],
};

export default translation;