import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "用 Lovable 克隆网站（URL → Lovable 提示词 + 截图）",
  description:
    "用 Lovable 克隆网站：在 LinkToPrompt 粘贴公开 URL，生成适用于 Lovable 的 Markdown 提示词及可选的全页截图，然后在 lovable.dev 逐段重建。",
  readingTime: "11 分钟",
  sections: [
    {
      heading: "简短回答：URL → Lovable 提示词（+ 截图）",
      paragraphs: [
        "要**用 Lovable**（lovable.dev）**克隆网站**，将公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或[首页工具](/#tool)），选择模式 **Rebuild this web app** 或 **Copy the design**，将目标工具设为 **Lovable**，然后复制 AI 可用的 Markdown 提示词。把该简报粘贴到 Lovable，并可在同一轮对话中附上 LinkToPrompt 的全页截图以提高版式还原度。按区块迭代（导航栏、主视觉、定价、仪表盘），若项目支持可将产品规则放在 Lovable Knowledge 中，用清单式回复细化——不要用模糊的「更像一点」。",
        "一句「在 Lovable 里克隆这个站」会让模型猜测标签与层级。冻结的 **website to prompt** / **lovable.dev website clone prompt** 简报锁定公开 HTML 实际展示的内容。LinkToPrompt **不会**把截图发给 OpenAI；若截图失败，**文本提示词仍可用**。",
        "本指南**专用于 Lovable**。并排比较构建工具（Bolt、Lovable、v0）见[将任意网站转为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。v0 专线路径见[用 v0 克隆网站](/blog/clone-website-with-v0)。将 Lovable 预览迁入 App Router：[Lovable.dev 转 Next.js](/blog/lovable-to-nextjs-prompt)。店铺/橱窗壳：[用 Bolt 或 Lovable 重建网店](/blog/rebuild-online-store-bolt-lovable)。更多见[博客](/blog)。",
      ],
    },
    {
      heading: "为何专用 Lovable 流程胜过含糊的「克隆这个 URL」",
      paragraphs: [
        "Lovable 擅长聊天驱动的应用与着陆页壳。它无法在对话中可靠爬取线上竞品。交出 LinkToPrompt 导出——结构、CTA 文案及可选全页图——才能把「做个类似的」变成有依据的重建简报。",
        "LinkToPrompt 获取**公开 HTML**，用 OpenAI 构建文本提示词，并可通过截图 API 显示全页截图。它不会完整运行重度 JavaScript 的 SPA；不在服务端存储 URL、提示词或截图。优先选用标题与 CTA 出现在初始 HTML 中的营销、文档或着陆 URL。",
        "尊重版权与商标：为自己的产品或学习而重建版式与信息架构。除非获许可，请替换标识、鲜明品牌资产及逐字营销表述。",
      ],
      bullets: [
        "每个首次 Lovable 流程：一个公开 URL / 一屏",
        "目标工具设为 **Lovable**，使表述与构建器一致",
        "可用时在同一轮对话中附上可选全页截图",
        "公开部署前使用自有品牌",
      ],
    },
    {
      heading: "分步：粘贴 URL → Lovable 提示词 → 重建",
      paragraphs: [
        "**1. 在 LinkToPrompt 粘贴公开 URL。** 打开 [/#tool](/#tool)。选用关键文案在初始 HTML 中的页面——而非仅登录可用的仪表盘。",
        "**2. 选择模式与目标工具 `Lovable`。** **Rebuild this web app** 用于区块顺序、区域与 CTA。**Copy the design** 当你主要需要颜色、字体角色与间距时。目标工具设为 **Lovable**。按需选择输出语言。",
        "**3. 复制 Markdown（及截图）。** 编辑产品名，删改嘈杂的页脚/法律行，添加技术栈备注（「React + Tailwind」「仅 mock 数据」「无 auth」）。出现全页截图时下载。若截图失败，仅用文本继续。",
        "**4. 粘贴到 Lovable。** 将清理后的 Markdown 作为 Lovable 对话的第一条消息。可在**同一**轮可选附上 LinkToPrompt 截图。让 Lovable 在写代码前列出将构建的区块，然后确认。",
        "**5. 按区块迭代。** 先导航栏，再主视觉，再定价或仪表盘条带。仅回复不符之处——「主 CTA 文案与提示词一致」「功能网格为三卡片而非四张」——勿重写整份简报。",
        "**6. 将持久规则放入 Lovable Knowledge（若可用）。** 在项目 Knowledge 中保存技术栈默认、非目标及「勿编造证言或指标」等规则，后续轮次保持对齐而无需再粘贴整份导出。",
      ],
      bullets: [
        "编辑过的 markdown 优于无法复用的一次性聊天粘贴",
        "截图可选；文本是核心交付物",
        "若首次全屏 pass 偏离，每次迭代一个条带",
        "验收检查与提示词中的字符串挂钩",
      ],
    },
    {
      heading: "Lovable 按区块提示的技巧",
      paragraphs: [
        "先用一行目标，再接 LinkToPrompt 的 Rebuild（及可选 Design）块。示例：「将此单一营销屏重建为带 mock 数据的演示。React + Tailwind。无 auth。勿编造证言、指标或奖项。」",
        "当 Lovable 滑向通用卡片网格时，只粘贴不符的区块并引用验收标准——「导航含 rebuild 段列出的五项」「H1 与提示词字符串一致」。先结构；再对照截图调间距与颜色。",
        "店铺或集合页优先使用[用 Bolt 或 Lovable 重建网店](/blog/rebuild-online-store-bolt-lovable)中的橱窗清单。Lovable 预览后的 App Router 交接见 [Lovable.dev 转 Next.js](/blog/lovable-to-nextjs-prompt)。停止条件与非目标见[面向 AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "Lovable Knowledge 与上下文技巧",
      paragraphs: [
        "将 Lovable Knowledge（或任何持久项目说明）视为**持久约束**之所：技术栈、mock 数据规则、品牌语气及「永不编造社会认同」。**页面专用**的 LinkToPrompt 导出留在对话（或置顶文件）中，使 Knowledge 简短且可跨屏复用。",
        "为同一产品的第二屏开始时，为该 URL 生成新的 LinkToPrompt 简报，并复用相同 Knowledge 规则。勿让 Lovable「记住」竞品 URL——再次粘贴冻结的 markdown。",
        "若日后将预览迁入自有仓库，同一份清理后的简报即 [Lovable.dev 转 Next.js](/blog/lovable-to-nextjs-prompt) 中的转换提示词。并排比较构建器？使用[网站转 Lovable、Bolt 与 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。",
      ],
    },
    {
      heading: "如实说明的限制",
      paragraphs: [
        "LinkToPrompt 仅读取**公开 HTML**。需登录页面、付费墙与 localhost URL 不在范围。重度 JS 的 SPA 可能提取很薄，因为页面 JS 未完整执行——优先静态营销或文档 URL，或在粘贴到 Lovable 前手动补全缺失区域。",
        "可选截图用于锚定间距与视觉权重；生成提示词从不需要，且 LinkToPrompt 不向 OpenAI 发送截图。上线前务必替换第三方标识与鲜明品牌元素。",
        "比较完整应用/店铺壳的构建器？使用[网站转 Lovable、Bolt 与 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。更倾向 Base44？见[用 Base44 克隆网站](/blog/clone-website-with-base44)。要 v0 专线？见[用 v0 克隆网站](/blog/clone-website-with-v0)。从[首页工具](/#tool)重新开始或浏览[博客](/blog)。",
      ],
    },
  ],
  faq: [
    {
      question: "如何用 URL 在 Lovable 中克隆网站？",
      answer:
        "将公开 URL 粘贴到 LinkToPrompt，选择 Rebuild 或 Copy the design，目标工具设为 Lovable，复制 Markdown 提示词（及可选全页截图），粘贴到 Lovable，然后用清单式回复按区块迭代。",
    },
    {
      question: "什么是 lovable.dev website clone prompt？",
      answer:
        "即 AI 可用的 Markdown 简报——来自公开 HTML 的结构、标签与版式线索——可选配全页截图。你将该冻结简报粘贴到 Lovable，而不是指望模型在对话中浏览线上站点。",
    },
    {
      question: "Lovable 应该用 Rebuild 还是 Copy the design？",
      answer:
        "Rebuild 用于区块顺序、区域与 CTA。Copy the design 用于颜色、字体与间距。许多流程会两者都用，并在粘贴到 Lovable 前合并各段。",
    },
    {
      question: "是否必须在 Lovable 中附上全页截图？",
      answer:
        "不必。文本提示词仅凭公开 HTML 即可生成。在同一轮 Lovable 对话中附上截图可在截图成功时帮助版式还原。若图片不可用，继续用文本提示词即可。",
    },
    {
      question: "如何将 Lovable Knowledge 与 LinkToPrompt 导出配合使用？",
      answer:
        "将持久规则放入 Knowledge（技术栈、mock 数据、勿编造证言）。页面专用的 LinkToPrompt markdown 留在对话中，使每屏有据可依而不臃肿 Knowledge。",
    },
    {
      question: "重度 JS 的 SPA 或需登录页面能用吗？",
      answer:
        "LinkToPrompt 读取公开 HTML 且不完整执行页面 JavaScript，因此 SPA 可能提取很薄。需登录页面不在范围。优先公开营销或文档 URL，或手动补全缺失区域。",
    },
    {
      question: "这与 Bolt / Lovable / v0 对比指南相同吗？",
      answer:
        "不同。该指南比较 Bolt、Lovable 与 v0 用于应用与店铺构建。本文是专用 Lovable 流程：LinkToPrompt → Lovable 提示词（+ 截图）→ 按段迭代 → 可选 Next.js 交接。",
    },
  ],
};

export default translation;