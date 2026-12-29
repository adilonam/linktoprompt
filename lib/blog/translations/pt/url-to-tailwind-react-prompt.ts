import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL de Site para Código React & Tailwind (Prompt de IA + Captura de Tela)",
  "description": "Transforme qualquer URL pública de site em React / Next.js + Tailwind CSS com um prompt pronto para IA mais captura de tela opcional de página inteira — depois cole no Cursor, v0, Lovable, Bolt, ChatGPT ou Claude.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Resposta curta: URL → prompt React + Tailwind (+ captura de tela)",
      "paragraphs": [
        "Para transformar uma **URL pública de site em React / Next.js + Tailwind CSS** com IA, cole a URL no [LinkToPrompt](https://www.linktoprompt.com/) (ou na [ferramenta da página inicial](/#tool)). Você recebe um **prompt de texto pronto para IA** que congela estrutura, rótulos e pistas de layout do HTML público, além de uma **captura de tela opcional de página inteira**. Cole ambos no Cursor, v0, Lovable, Bolt, ChatGPT ou Claude e peça uma reconstrução **React + Tailwind** — componentes, classes utilitárias e dados simulados — não um vago “faça isso em Tailwind.”",
        "Use **Copy the design** quando precisar principalmente de cores, funções tipográficas e ritmo de espaçamento. Use **Rebuild this web app** quando precisar da ordem das seções, CTAs e regiões de componentes. Se a captura de tela não estiver disponível, o **prompt de texto ainda funciona**.",
        "Foco em tokens de design: [Copie cores e fontes do site com IA](/blog/copy-website-design-system-ai). Entregas para builders: [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt). Disciplina de especificação: [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools). Caminho do agente Copilot: [Clone um site com GitHub Copilot](/blog/clone-website-with-github-copilot). Veja mais guias no [Blog](/blog)."
      ]
    },
    {
      "heading": "Por que “converter esta URL para Tailwind” falha sem um briefing congelado",
      "paragraphs": [
        "A maioria das ferramentas de codificação não consegue rastrear uma página ao vivo de forma confiável durante o chat. Uma URL simples ou “converter este site para React + Tailwind” gera grades genéricas de cards, estatísticas inventadas e nomes de classes que ignoram a hierarquia de referência. Uma exportação do LinkToPrompt congela **o que o HTML público realmente mostra** — rótulos de navegação, ordem das seções, verbos dos botões — para que sua stack (“Next.js App Router, TypeScript, Tailwind CSS”) tenha algo concreto para mapear.",
        "A captura de tela opcional de página inteira fundamenta o peso visual: denso vs arejado, card vs layout aberto, corte do hero. Combine texto (rótulos e hierarquia) com imagem (espaçamento e aparência). Como o LinkToPrompt funciona de ponta a ponta: [Como funciona](/how-it-works).",
        "Limites honestos: LinkToPrompt lê **apenas HTML público** e não executa totalmente apps pesados em JavaScript; não armazena URLs, prompts ou capturas de tela no servidor; OpenAI processa o conteúdo extraído para o prompt de texto; capturas de tela não são enviadas para OpenAI pelo LinkToPrompt."
      ],
      "bullets": [
        "Uma URL pública / uma tela por primeira passagem React + Tailwind",
        "Markdown editado do LinkToPrompt como evidência; sua stack no topo",
        "Captura de tela opcional de página inteira para espaçamento e peso visual",
        "Substitua logos de terceiros, marcas registradas e branding distintivo antes de publicar"
      ]
    },
    {
      "heading": "Passo a passo: URL pública → prompt React + Tailwind + captura de tela",
      "paragraphs": [
        "**1. Escolha uma tela pública.** Prefira uma URL de marketing, documentação ou landing onde títulos e CTAs aparecem no HTML inicial. Shells pesados renderizados no cliente podem extrair pouco conteúdo.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Rebuild this web app** para regiões e CTAs, e/ou **Copy the design** para cores/funções tipográficas que você expressará como tokens Tailwind ou variáveis CSS. Destino: **Cursor**, **v0**, **Lovable**, **Bolt**, **ChatGPT**, **Claude** ou **genérico**. Mantenha a captura de tela opcional ativada.",
        "**3. Edite para um briefing React + Tailwind.** Adicione linhas de stack: “Next.js App Router, TypeScript, Tailwind CSS v4 (ou sua versão), pnpm.” Nomeie limites de arquivo (`app/page.tsx`, `components/hero.tsx`). Liste **não objetivos** (sem autenticação, apenas dados simulados). Baixe a captura de tela quando aparecer.",
        "**4. Cole na sua ferramenta de IA.** Anexe a captura de tela quando a ferramenta aceitar imagens. Peça um plano curto de componentes primeiro, depois a implementação. Itere com checklists (“string H1 corresponde ao prompt,” “verbo do CTA principal inalterado,” “classes utilitárias correspondem às notas de espaçamento”) em vez de “deixe mais bonito.”"
      ]
    },
    {
      "heading": "Modo Rebuild vs Design para React + Tailwind",
      "paragraphs": [
        "**Rebuild** fixa a ordem das seções, regiões aninhadas e strings de CTA — ideal quando você mapeará cada faixa para um componente React. **Design** inventaria cores, funções tipográficas, raio e ritmo de espaçamento — ideal quando você definirá tokens de tema Tailwind ou variáveis `@theme` antes de codificar a UI.",
        "Muitas equipes mesclam ambas as exportações em um único `references/page-spec.md`: seções Rebuild sob “IA,” Design sob “Tokens,” depois um cabeçalho de stack em uma linha. Se precisar só de uma faixa (navbar ou hero), extraia primeiro com [Copie uma seção UI de qualquer site com IA](/blog/copy-ui-section-from-website-ai)."
      ]
    },
    {
      "heading": "Combine o prompt de texto com a captura de tela em cada ferramenta",
      "paragraphs": [
        "**Cursor:** Salve `references/page-spec.md` e `references/page.png`, mencione ambos, exija classes utilitárias Tailwind (ou classes de token) e componentes nomeados. Verificações de aceitação contra os rótulos do prompt.",
        "**v0:** Cole uma linha curta de stack + bloco Rebuild/Design resumido; anexe a imagem; peça uma exportação de uma tela que possa ser inserida em um repositório Next.js.",
        "**Lovable / Bolt:** Comece com “tela única, UI estilo React + Tailwind com classes utilitárias, apenas dados simulados.” Anexe a imagem quando disponível. Movendo uma prévia para App Router depois: [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt).",
        "**ChatGPT / Claude:** Cole o markdown limpo; anexe a captura de tela se o chat suportar imagens. Peça árvore de componentes + estratégia de classes Tailwind antes de despejar arquivos completos. Condições de parada da especificação: [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Avisos antes de publicar a reconstrução",
      "paragraphs": [
        "A extração é **apenas HTML público** — SPAs e apps autenticados podem gerar briefings escassos; adicione regiões faltantes manualmente. Sempre **substitua textos e branding de terceiros** antes de qualquer publicação pública. A **captura de tela é opcional**; nunca bloqueie por falha na captura.",
        "Não invente depoimentos, métricas ou prêmios. Prefira regenerar no LinkToPrompt quando a referência ao vivo mudar em vez de acumular turnos contraditórios no chat. Mais entregas de agentes: [Clone com GitHub Copilot](/blog/clone-website-with-github-copilot). Abra [LinkToPrompt](https://www.linktoprompt.com/) ou [/#tool](/#tool) para gerar um prompt React + Tailwind agora."
      ]
    }
  ],
  "faq": [
    {
      "question": "Como converto uma URL de site para React e Tailwind com IA?",
      "answer": "Cole uma URL pública no LinkToPrompt, gere um prompt Rebuild e/ou Design mais captura de tela opcional de página inteira, adicione sua stack Next.js + Tailwind e limites de arquivo, depois cole no Cursor, v0, Lovable, Bolt, ChatGPT ou Claude e itere com checklists de rótulos."
    },
    {
      "question": "Devo usar Rebuild ou Copy the design para código Tailwind?",
      "answer": "Use Rebuild para ordem de seções, componentes e CTAs. Use Copy the design para cores, funções tipográficas e espaçamento que você mapeará para tokens de tema Tailwind. Muitas equipes mesclam ambos em um arquivo de referência."
    },
    {
      "question": "Preciso da captura de tela de página inteira para gerar código React + Tailwind?",
      "answer": "Não. O prompt de texto é gerado apenas a partir do HTML público. A captura de tela opcional ajuda no espaçamento e peso visual. Se a captura falhar, continue com o prompt de texto."
    },
    {
      "question": "Isso funciona em SPA pesados em JavaScript?",
      "answer": "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco conteúdo. Prefira uma URL pública mais estática ou adicione regiões faltantes manualmente antes de gerar o prompt."
    },
    {
      "question": "Posso publicar a UI reconstruída com o branding do site de referência?",
      "answer": "Não. Use o fluxo para estrutura e hierarquia para seu próprio projeto ou aprendizado. Substitua logos, marcas registradas e ativos de branding distintivos, a menos que tenha permissão. "
    }
  ]
};

export default translation;
