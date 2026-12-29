import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Cursor Copy: clonar um site com um prompt",
  description:
    "Cursor copy / clonar site: cole uma URL pública para um prompt de rebuild gratuito e captura opcional, guarde ambos no repositório e reconstrua uma tela.",
  readingTime: "11 min",
  sections: [
    {
      heading:
        "TL;DR: como clonar um site com Cursor (cursor copy)?",
      paragraphs: [
        "**TL;DR —** **Cursor copy** / **clonar um site com Cursor** significa reconstruir a UI a partir de um prompt estruturado—not `git clone` de um repositório. Cole uma URL pública em [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool), escolha **Rebuild** (ou **Design**), defina o alvo como **Cursor** e gere um brief URL-para-prompt gratuito mais uma **captura de página inteira opcional**. Guarde ambos no repositório, use @-mention e reconstrua uma tela com critérios de aceitação claros. Pedir ao Cursor para “clonar este site” só com uma URL crua costuma falhar—o agente preenche lacunas com layouts genéricos. Se a imagem não estiver disponível, o **prompt de texto continua a funcionar**.",
        "Você recebe um prompt de texto pronto para IA a partir de HTML público via OpenAI, mais uma captura de página inteira opcional para download. A captura **não** é enviada à OpenAI pelo LinkToPrompt. Visão da marca: [O que é LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Playbook de UI multi-ferramenta: [Prompt para clonar web app](/blog/clone-web-app-ui-with-ai). Passos de colar Lovable/Bolt/v0: [Site para prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Handoff de landing: [Prompt de landing a partir de URL](/blog/landing-page-prompt-from-url).",
      ],
    },
    {
      heading: "O que você obtém de uma URL pública para o Cursor?",
      paragraphs: [
        "O LinkToPrompt busca HTML público (com verificações SSRF), extrai sinais como título, meta/OG, cabeçalhos, links de navegação, botões, formulários, texto visível dentro de um orçamento, alts de imagens, cores e fontes linkadas, e pede à OpenAI que forme um prompt polido para o seu modo e ferramenta alvo.",
        "Modos que importam para clonar: **Rebuild this web app** para regiões, componentes e CTAs; **Copy the design** para cores, tipografia e pistas de espaçamento; **Page as context** quando você quer notas de pesquisa em vez de um brief de rebuild; **Custom** quando adiciona seu próprio texto de objetivo.",
        "Limites honestos: o app lê apenas HTML público e não executa totalmente páginas pesadas em JavaScript; não armazena URLs, prompts ou capturas no servidor. Prefira URLs de marketing ou docs onde a estrutura aparece no documento inicial. Tour do produto: [Como funciona](/how-it-works).",
      ],
      bullets: [
        "Prompt de texto: rótulos, hierarquia e pistas de layout do HTML público",
        "Captura de página inteira opcional: companheira visual para espaçamento e peso",
        "Ferramenta alvo Cursor para enquadramento adequado a agentes orientados a arquivos",
        "Sem contas; geração com limite de taxa por IP",
      ],
    },
    {
      heading:
        "Quais são os passos da URL ao prompt de clone no Cursor?",
      paragraphs: [
        "**1. Escolha uma tela.** Uma única página pública—hero da landing, preços ou configurações—not um produto inteiro. Abra [/#tool](/#tool) e cole a URL.",
        "**2. Configure a geração.** Modo: Rebuild (estrutura) ou Design (tokens). Alvo: **Cursor**. Mantenha a captura opcional se for anexar referência visual no chat do agente.",
        "**3. Edite o markdown.** Corrija nomes de produto, corte rodapé/legal ruidoso, adicione restrições de stack (« Next.js App Router, TypeScript, Tailwind ») e liste **não-objetivos** (sem auth, só dados mock). Salve como algo tipo `references/page-spec.md` no repositório.",
        "**4. Salve a captura.** Baixe a imagem de página inteira quando aparecer (por exemplo `references/page.png`). Se a captura falhar, siga com o prompt de texto e anote você mesmo lacunas visuais.",
        "**5. Briefe o Cursor.** Em Agent/Chat, @-mencione o markdown (e a imagem se seu Cursor aceitar imagens). Peça um plano curto que mapeie regiões para arquivos e depois implemente. Estrutura primeiro, polimento depois.",
      ],
      bullets: [
        "Uma URL de referência por primeira sessão no Cursor",
        "Markdown editado no git, não um colar descartável",
        "Não-objetivos e stack explícitos na mesma mensagem da spec",
        "Checagens de aceitação ligadas a strings no prompt e layout na captura",
      ],
    },
    {
      heading:
        "Como briefar o Cursor para o clone permanecer nos trilhos?",
      paragraphs: [
        "Nomeie **limites de arquivo** no início: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Cole ou @-anexe a seção rebuild do LinkToPrompt como `reference spec` em bloco. Diga ao Cursor que o markdown é normativo para **rótulos e ordem de seções**; a captura (se anexada) é normativa para **espaçamento, alinhamento e peso visual**—e proíba inventar depoimentos, métricas ou preços ausentes no texto.",
        "Peça um plano antes de diffs grandes: liste componentes, props para faixas orientadas a dados, fixtures mock alinhadas às strings de referência. Depois aprove a implementação. Follow-ups devem ser cirúrgicos (« alinhar H1 à string em `page-spec.md` ») em vez de « refazer a página ».",
        "Mantenha os artefatos de referência no repositório para sessões futuras @-mencionarem os mesmos arquivos. O LinkToPrompt não guarda histórico de gerações—git é a trilha de auditoria.",
        "Estrutura de conversão de landing: [Prompt de landing a partir de URL](/blog/landing-page-prompt-from-url) e [prompts de rebuild de landing](/blog/rebuild-landing-page-prompt). Disciplina de spec: [Engenharia de prompts para ferramentas de código com IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Quando usar Rebuild vs Design no Cursor?",
      paragraphs: [
        "Use **Rebuild** quando precisar de regiões de componentes e copy de CTA. Use **Design** quando a primeira passagem está estruturalmente certa mas cores, papéis tipográficos ou espaçamento não—então cole um bloco curto de tokens no mesmo thread do Cursor. Muitas equipes fundem ambas as exportações em um `page-spec.md` antes de pedir código.",
        "Se você precisa sobretudo de notas de pesquisa para ChatGPT ou Claude em vez de um plano de arquivos, use o modo Context e [Gerador de prompt a partir de site](/blog/website-to-prompt-chatgpt-claude)—e traga conclusões de volta ao Cursor como restrições.",
        "Próximo passo arquivos App Router? Veja [Prompt de conversão HTML para Next.js](/blog/url-to-nextjs-prompt).",
      ],
    },
    {
      heading:
        "O que revisar antes de considerar o clone no Cursor pronto?",
      paragraphs: [
        "Compare a **arquitetura da informação**: mesmos rótulos de nav principal, mesma ordem de seções, mesmos níveis de cabeçalho do prompt limpo. Depois verifique hierarquia visual contra a captura na largura desktop que você nomeou no brief.",
        "Remova copy de negócio inventado—estatísticas, prêmios ou depoimentos falsos. Confirme o comportamento responsivo você mesmo; agentes costumam entregar layouts desktop-first.",
        "Mais fluxos no [Blog](/blog), ou volte ao [LinkToPrompt](https://www.linktoprompt.com/en) quando a página de referência ao vivo mudar e você precisar de uma exportação nova. Capturas gratuitas: [Miniatura e captura da homepage](/blog/full-page-website-screenshot-free).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Como clonar um site com Cursor (vs clonar um repositório git)?",
      answer:
        "Clonar um site no Cursor significa reconstruir uma página pública a partir de um prompt estruturado—not `git clone`. Gere um brief URL-para-prompt (e captura opcional) com LinkToPrompt, salve no repositório, @-mencione e peça ao Cursor para implementar uma tela com critérios de aceitação claros.",
    },
    {
      question:
        "O que significam «cursor copy» ou um prompt de clonagem de site?",
      answer:
        "É um brief markdown congelado e pronto para IA (mais captura de página inteira opcional) que descreve rótulos, seções e layout de uma página pública para o Cursor copiar/reconstruir a tela sem adivinhar a partir de uma URL crua.",
    },
    {
      question:
        "O Cursor pode abrir a URL ao vivo em vez do LinkToPrompt?",
      answer:
        "Você pode colar uma URL no chat, mas o Cursor ainda precisa de uma descrição confiável da página. O LinkToPrompt transforma uma URL pública em brief markdown editável (e captura opcional) que você pode versionar no git e @-mencionar de forma consistente.",
    },
    {
      question:
        "A captura precisa funcionar para o fluxo no Cursor?",
      answer:
        "Não. O LinkToPrompt gera o prompt de texto mesmo sem captura. Anexe a imagem quando tiver; caso contrário siga com texto e anote lacunas visuais você mesmo.",
    },
    {
      question:
        "Qual modo do LinkToPrompt usar para clonar no Cursor?",
      answer:
        "Use Rebuild para estrutura e CTAs; Design para tokens e hierarquia visual. Muitas equipes executam ambos e fundem as seções em um arquivo de referência antes de promptear o Cursor.",
    },
    {
      question: "Isso funciona em uma SPA muito JavaScript?",
      answer:
        "O LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco. Prefira uma URL estática de marketing ou docs, ou adicione regiões faltantes manualmente antes de briefar o Cursor.",
    },
    {
      question:
        "É legal clonar o design de outro site no Cursor?",
      answer:
        "Usar uma página pública como spec de aprendizado ou protótipo é comum, mas direitos autorais, marca e trade dress ainda se aplicam. Reconstrua com sua própria marca a menos que tenha permissão para reutilizar designs ou ativos distintivos.",
    },
    {
      question:
        "O LinkToPrompt fornece prompt e captura para o Cursor?",
      answer:
        "Sim. Você recebe um prompt de texto pronto para IA a partir de HTML público e uma captura de página inteira opcional para download. Sem captura, o prompt de texto ainda funciona para fluxos @-mention no Cursor.",
    },
  ],
};

export default translation;