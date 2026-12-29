import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "用 AI 逆向分析网站（提示词 + 截图）",
  description:
    "用 AI 对任何公开站点做逆向分析：拆解/重建提示词 + 可选整页截图—免费、无需登录—适用于 Cursor、Bolt、v0、Lovable 或 Claude。",
  readingTime: "12 分钟",
  sections: [
    {
      heading: "TL;DR：公开 URL → 拆解简报 + 重建提示词 + 可选截图",
      paragraphs: [
        "**LinkToPrompt** 是一款免费 Web 工具（无需登录），可将任何公开网站 URL 转为面向 AI 的文本提示词—通常包含结构化的设计系统细节—以及可选的整页截图。要**用 AI 逆向分析网站**，请把线上页面当作**分析**参考，而非抄袭：在 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 粘贴 URL，拆解布局、组件与 CTA，然后在 Cursor、Bolt、v0、Lovable 或 Claude 中重建。若截图失败，**文本提示词仍可用**。",
        "可将此路径与 [网站克隆提示词：免费 URL 转 AI 提示词 + 截图](/blog/turn-website-into-ai-prompt)、[网站重建的截图转提示词](/blog/screenshot-to-prompt-website-rebuild)、[Lovable.dev 转 Next.js](/blog/lovable-to-nextjs-prompt)、[Web 应用克隆：用 AI 复制任意 UI](/blog/clone-web-app-ui-with-ai) 结合使用。",
      ],
    },
    {
      heading: "「reverse engineer website design」应指什么",
      paragraphs: [
        "有用的逆向分析是**结构阅读能力**：页面上哪些带状区块堆叠、哪些 UI 片段重复、导航与 CTA 如何引导注意力、字号与间距角色如何支撑层级可读。不是扒资源、克隆 Logo 或发布仿冒品牌。",
        "从单一公开屏幕开始—营销、定价或文档—文案出现在初始 HTML 中。LinkToPrompt 只读取公开 HTML，不会完整运行重度 JavaScript 应用，SPA 提取较薄时优先静态 URL。先用平实语言写拆解（区块 → 组件 → token → 交互）；模型会对「做成那个站」编出通用卡片，但会遵循带有序区块的冻结简报。拆解后的编码重建：[用 AI 克隆 Web 应用：URL 转重建提示词](/blog/clone-web-app-ui-with-ai)。",
      ],
      bullets: [
        "每次分析：一个公开 URL / 一个屏幕",
        "先结构与标签，再视觉打磨",
        "任何公开或客户交付前先换自有品牌",
        "编辑过的简报胜过一句「克隆这个」",
      ],
    },
    {
      heading: "LinkToPrompt 模式逐步操作",
      paragraphs: [
        "打开 [/#tool](/#tool)，粘贴公开 http(s) URL，选择匹配任务的模式：",
        "**Rebuild this web app** — 需要区块顺序、组件区域、表单字段与 CTA 标签给编码代理时最佳。可在手写拆解之后（或代替）使用，当导出已列出你关心的带状区块时。",
        "**Copy the design** — 逆向重点在 token：颜色、字体角色、间距节奏、圆角与视觉重量时最佳。将 Design 输出合并到分析中的「tokens」标题下。更深 token 流程：[用 AI 复制网站设计系统](/blog/copy-website-design-system-ai)。",
        "**Page as context** — 适合在 ChatGPT 或 Claude 做研究型拆解（「总结 IA」「列出转化元素」「 critique 层级」）且暂不要求代码。",
        "**Custom** — 需要特定视角时最佳：无障碍大纲、竞品拆解清单或「列出每个 CTA 及其目标标签」。",
        "选择目标工具（ChatGPT、Claude、Cursor、v0、Lovable、Bolt 或 Generic），使表述与粘贴场景一致。若会附视觉参考，保持可选整页截图开启。生成后**编辑**：修正产品名、删 mega-menu 噪音、标记不重建的区域。",
      ],
      bullets: [
        "Rebuild → 结构与交互图",
        "Design → token 与层级线索",
        "Context → 书面分析、无代码压力",
        "Custom → 单一聚焦的逆向问题",
        "截图可选；字符串以文本提示词为准",
      ],
    },
    {
      heading: "复制粘贴：逆向分析提示词模板",
      paragraphs: [
        "在聊天中使用或保存为 `reverse-engineer.md`。用 LinkToPrompt 导出（及可选截图）填空。保持标题稳定—模型比自由散文更可靠地跟随。",
        "**Reference** — 公开 URL 与一句话产品类别（例：B2B 分析营销页）。",
        "**Page goal** — 访客应做什么或理解什么（用访客语言描述主 CTA）。",
        "**Information architecture (top → bottom)** — 编号带状区块：导航标签；hero（H1、副文案、主/次 CTA）；各内容区；重要页脚列。",
        "**Component hierarchy** — 每带列出构建块（header、hero 栈、功能卡网格、定价表、FAQ 手风琴、表单）。注明重复模式与变化（图标+标题+正文；方案名+价格+功能列表）。",
        "**Navigation & wayfinding** — 主导航项、明显时的 sticky 行为、页脚与页眉重叠、页内锚点。",
        "**Typography & spacing cues** — 展示 vs 正文角色、相对字号跳变（H1 vs H2 vs 正文）、内容最大宽度感受、区块 padding 密度、卡片间距。未知标为「unknown — keep simple」。",
        "**CTA map** — 每个主/次动作附页面上的精确标签字符串；注明首屏上方 vs 下游漏斗位置。",
        "**Visual reference notes** — 可选截图的两三条观察（对齐、对比、视觉重量）。无截图则简短。",
        "**Rebuild brief** — 一段话告诉编码工具下一步建什么（技术栈、自有品牌、mock 数据、非目标）。",
        "**Constraints** — 匹配本简报的区块顺序与 CTA 标签；勿编造价格、证言、评分或指标；第三方 Logo 与商标用占位符；以三至五个验收勾选项结束。",
        "填完后粘贴到 AI 工具。停止条件与验收标准见 [面向 AI 编码工具的提示词工程](/blog/prompt-engineering-ai-coding-tools)。若下一步是 React / Next.js + Tailwind 实现，将此拆解与 [网站 URL 转 React 与 Tailwind 代码](/blog/url-to-tailwind-react-prompt) 结合。",
      ],
      bullets: [
        "从编辑过的 LinkToPrompt markdown 填写，勿仅凭记忆",
        "要代码前先命名组件",
        "CTA 字符串须来自页面（或你的有意改写）",
        "未知视觉细节 → 短注，勿编造打磨",
      ],
    },
    {
      heading: "从书面拆解到重建提示词",
      paragraphs: [
        "模板填完后，合并**书面拆解**与 **LinkToPrompt 导出**：与线上一致时保留导出区块顺序；对你的技术栈更清晰时保留你的组件名。",
        "在 Cursor 或其他编码代理中，要求短计划映射 **Information architecture** 与 **Component hierarchy**，再逐带实现。工具支持图像时在同轮附上可选截图；markdown 为标签准绳，图像管间距与重量。在 v0、Lovable 或 Bolt 粘贴精简简报（先 hero + 一带）。在 ChatGPT 或 Claude 先跑 Context 模式分析再要代码。UI 重建策略：[用 AI 克隆 Web 应用](/blog/clone-web-app-ui-with-ai)。Tailwind 向栈简报见 [URL 转 React 与 Tailwind 提示词](/blog/url-to-tailwind-react-prompt)。",
      ],
    },
    {
      heading: "尊重版权与商标",
      paragraphs: [
        "为**学习与原型**而逆向不同于复制品牌。版权、商标与商业外观仍适用于独特设计、Logo 与营销文案。勿将他人标识或易混淆的相似 UI 当作自己的产品发布。",
        "实用规则：从**结构**学习—区块节奏、组件分解、CTA 位置—再在公开发布前**替换品牌**（名称、Logo、颜色、语气）。练习是「类似 IA」而非「复现该品牌」时，优先原创区块文案。",
        "LinkToPrompt 不授予你所抓取站点的权利。它读取公开 HTML（含 SSRF 防护），不完整执行重度 JavaScript 页面，不在服务端存储 URL、提示词或截图。OpenAI 处理提取内容以生成文本提示词；LinkToPrompt 不向 OpenAI 发送截图。",
      ],
    },
    {
      heading: "在真实 URL 上试拆解",
      paragraphs: [
        "打开[首页工具](/#tool)，粘贴公开参考 URL，运行 **Page as context** 或 **Rebuild this web app**，出现则下载可选截图，在向任何模型要代码前填写分析模板。提取基础：[将网站转为 AI 提示词](/blog/turn-website-into-ai-prompt)。设计 token：[用 AI 复制网站设计系统](/blog/copy-website-design-system-ai)。图像+文本：[截图转提示词](/blog/screenshot-to-prompt-website-rebuild)。规格清单：[面向 AI 编码工具的提示词工程](/blog/prompt-engineering-ai-coding-tools)。React + Tailwind 交接：[网站 URL 转 React 与 Tailwind 代码](/blog/url-to-tailwind-react-prompt)。完整 UI 重建：[Web 应用克隆 / 复制任意 UI](/blog/clone-web-app-ui-with-ai)。构建器交接：[Bolt.new](/blog/clone-website-with-bolt)、[Lovable](/blog/clone-website-with-lovable)、[v0](/blog/clone-website-with-v0)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[Lovable 转 Next.js](/blog/lovable-to-nextjs-prompt)。店铺界面：[用 Bolt 或 Lovable 重建网店](/blog/rebuild-online-store-bolt-lovable)。",
      ],
    },
  ],
  faq: [
    {
      question: "如何在不复制品牌的情况下用 AI 逆向分析网站？",
      answer:
        "将布局、组件、导航与 CTA 拆解为书面简报（或 LinkToPrompt 的 Rebuild/Context 导出），再用自己的名称、Logo、颜色与文案重建。参考用于结构与层级—不用于发布第三方商标或仿冒品牌。",
    },
    {
      question: "什么是 LinkToPrompt？",
      answer:
        "LinkToPrompt 是一款免费 Web 工具，将任何公开网站 URL 转为面向 AI 的文本提示词（常含结构化设计系统细节）及可选整页截图。无需登录；不在服务端存储 URL、提示词或截图。",
    },
    {
      question: "哪种 LinkToPrompt 模式最适合逆向分析？",
      answer:
        "书面拆解用 Page as context；编码工具需要区块与组件结构时用 Rebuild this web app；主要需要 token 与视觉层级时用 Copy the design。Custom 适合单一聚焦分析问题。",
    },
    {
      question: "逆向分析页面是否必须整页截图？",
      answer:
        "不必。公开 HTML 的 AI 文本提示词足以开始。可选截图有助于间距、对齐与视觉重量。截图失败时文本提示词仍可用—请自行标注视觉未知项。",
    },
    {
      question: "能否用 AI 将网站拆解为组件给 Cursor 或 v0？",
      answer:
        "可以。从 LinkToPrompt 导出（或分析模板）填写组件层级，再将简报粘贴到 Cursor、v0、Lovable、Bolt、ChatGPT 或 Claude。先要结构，再要视觉打磨。",
    },
    {
      question: "重度 JavaScript 的 Web 应用能用吗？",
      answer:
        "LinkToPrompt 读取公开 HTML 且不完整执行页面 JavaScript，SPA 可能提取较薄。优先公开营销或文档 URL，或在分析模板中手动补全缺失区域。",
    },
    {
      question: "逆向分析竞品网站是否允许？",
      answer:
        "为学习或原型研究公开页面很常见，但版权、商标与站点条款仍适用。勿复制独特品牌资产，未经许可勿发布易混淆的相似产品 UI。",
    },
  ],
};

export default translation;