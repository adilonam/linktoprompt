import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "用 Base44 克隆网站（+ 截图）",
  description:
    "用 Base44 克隆网站：将公开 URL 粘贴到 LinkToPrompt，获取适合 Base44 的提示词 + 可选整页截图，然后在 Base44 的 AI 聊天中重建。免费，无需登录。",
  readingTime: "11 分钟",
  sections: [
    {
      heading: "摘要：公开 URL → Base44 提示词 + 可选截图",
      paragraphs: [
        "**简短回答：** 要 **用 Base44 克隆网站**，将任意公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)），复制 AI 就绪的文本提示词和可选整页截图，再把该简报粘贴到 [Base44](https://base44.com/) 并在 AI 聊天中迭代。LinkToPrompt 免费、无需登录。若截图失败，**文本提示词仍可用**。",
        "**Base44** 是用于构建网站、应用和 AI 智能体的无代码 AI 平台：用通俗语言描述需求，Base44 会生成设计、布局、页面与功能，并内置托管以便发布到线上 URL。LinkToPrompt 冻结 **公开** 参考页实际展示的内容，避免 Base44 仅凭一句「克隆这个站」去猜。",
        "更倾向 Lovable、Bolt 或 v0？见 [用 Lovable 克隆网站](/blog/clone-website-with-lovable)、[用 Bolt.new 克隆网站](/blog/clone-website-with-bolt)，或并排对比 [网站转 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。IDE 智能体：[用 Cursor 克隆网站](/blog/clone-website-with-cursor)。",
      ],
    },
    {
      heading: "Base44 在此流程中的作用",
      paragraphs: [
        "Base44 的网站构建器面向聊天驱动创建：描述业务、页面与调性；生成可用站点；再在对话中调整区块、文案、颜色与表单。官方文档也支持从提示词、计划模式、Figma 画框或你拥有的现有 URL 起步。",
        "对于你**不控制的竞品或参考页**，不要指望 Base44 在聊天中准确发明标签。请先从公开 HTML 生成 LinkToPrompt 简报，再将冻结的 Markdown 粘贴到 Base44，使区块顺序与 CTA 动词有据可依。",
        "准备就绪后在 Base44 托管上发布（其平台包含免费 `.base44.app` 地址）。自定义域名与套餐细节见其自有文档——在承诺具体套餐功能前请先核实。",
      ],
      bullets: [
        "通俗提示词 → Base44 中完整网站外壳",
        "在 AI 聊天中迭代设计、文案与表单",
        "LinkToPrompt 提供有据的参考简报",
        "可选整页截图以增强视觉权重",
      ],
    },
    {
      heading: "版权与商标：重建模式，而非品牌资产",
      paragraphs: [
        "用参考站 **学习版式与信息架构**——区块顺序、层级、交互模式——服务于自有产品或学习。不要将其他公司的标识、商标、专有插图或逐字营销表述当作自己的发布。",
        "实践中：替换品牌名与产品 CTA 为自有文案；生产环境勿用第三方资产；用模拟数据代替抓取私有或需登录内容。LinkToPrompt 仅读取 **公开 HTML**，不授予复用参考站的权利。",
        "遵守 Base44 条款与参考站服务条款。为学习或自有站点重建；勿将此流程视为像素级复制竞品的许可。",
      ],
      bullets: [
        "为项目或学习重建版式与 IA",
        "发布前换上自有品牌、文案与图片",
        "跳过付费墙、仅登录或非公开页面",
        "首次 Base44 通过程：一个公开 URL",
      ],
    },
    {
      heading: "分步：粘贴 URL → 提示词（+ 截图）→ Base44",
      paragraphs: [
        "**1. 选一屏公开页面。** 营销页、文档页或简单落地页，标题与 CTA 出现在初始 HTML 中。重度客户端渲染外壳可能提取很薄，因为 LinkToPrompt 不会完整执行页面 JavaScript。",
        "**2. 在 LinkToPrompt 生成。** 打开 [/#tool](/#tool)。模式：**重建此 Web 应用**（区域与 CTA），或 **复制设计**（颜色与字体）。目标：**Generic**、**ChatGPT** 或 **Claude**（均可产出 Base44 可跟随的可粘贴简报）。若计划附图，请保持可选截图开启。",
        "**3. 编辑 Markdown。** 修正产品名、删减嘈杂的页脚/法律行，添加约束（「单页营销」「仅模拟联系表单」），并列出 **非目标**（无 auth、无实时支付）。将简报保存在可靠位置。",
        "**4. 截图出现时保存。** 下载整页图。若捕获失败，仅用文本继续——提示词生成不依赖截图。",
        "**5. 向 Base44 简报。** 在 Base44 从提示词开始（或继续现有项目聊天）。粘贴清理后的 Markdown。若会话支持图片，在同一轮附上截图。请 Base44 按简报重建 **一屏**，匹配区块顺序与 CTA 标签，再在聊天中打磨。",
      ],
      bullets: [
        "编辑过的 markdown 优于无法复用的一次性聊天粘贴",
        "明确非目标可避免意外后端与结账流程",
        "验收检查绑定提示词中的字符串",
        "截图可选；核心是文本",
      ],
    },
    {
      heading: "Base44 可跟随的复制粘贴简报",
      paragraphs: [
        "在清理后的 LinkToPrompt 导出后粘贴此块（或将导出合并到「参考规范」下）。按产品调整目标。",
        "**目标** — 将单个参考屏重建为带模拟数据的 Base44 网站演示。匹配参考规范中的区块顺序与主要 CTA 标签。不要编造价格、推荐、评分、指标或奖项。",
        "**参考规范** — 在此粘贴 LinkToPrompt Rebuild（及可选 Design token）Markdown。将其视为标签与层级的规范。",
        "**视觉参考** — 若附有整页截图，仅用于间距、对齐与视觉权重。OCR 与 Markdown 文本冲突时优先文本字符串。",
        "**Base44 说明** — 先构建精简的多区块页面；仅在我要求时添加 About/Contact 或额外页面。仅当参考展示联系或线索表单时才优先使用。导航标签与简报保持一致。",
        "**非目标** — 无认证、无实时支付提供商、勿将第三方标识或注册商标文字复制进 UI。",
        "**流程** — (1) 列出区块，(2) 实现结构与文案，(3) 若有截图则对齐间距，(4) 停止并总结与验收清单的不符项。",
        "**验收清单** — 主导航标签匹配规范；主视觉 H1 与主要 CTA 匹配；区块数量与顺序匹配；无虚构统计或推荐；仅使用自有品牌。",
        "更长填充骨架见 [Web 应用克隆提示：复制粘贴模板](/blog/web-app-clone-prompt-template)。停止条件见 [面向 AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "在 Base44 迭代时不丢参考的技巧",
      paragraphs: [
        "将 **结构** 迭代与 **视觉** 迭代分开。先让标题、CTA 与卡片数量与 Markdown 一致；再对照截图调整间距与颜色。每条消息混合两者容易重写已可用的版式。",
        "保持唯一事实源：编辑后的 LinkToPrompt 文件。Base44 偏离时，只粘贴不匹配区块并引用验收标准——「主 CTA 标签与提示词一致」「功能网格是三张卡不是四张」。",
        "首次构建后，Base44 可在聊天中重塑设计、文案、区块与表单。用这一优势做打磨——而非重新「发现」参考页标签。",
        "坦诚的产品限制：LinkToPrompt 仅读公开 HTML；不会完整运行重度 JavaScript 页面；不在服务端存储 URL、提示词或截图；OpenAI 处理提取内容以生成文本提示词；LinkToPrompt 不把截图发给 OpenAI。",
      ],
      bullets: [
        "尽可能每次生成一屏",
        "计划 → 实现 → 对照清单找差异",
        "先结构，后打磨",
        "发布文案前核对提示词中的事实",
      ],
    },
    {
      heading: "相关流程",
      paragraphs: [
        "对比聊天构建器？见 [将任意网站转为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)、[用 Lovable 克隆网站](/blog/clone-website-with-lovable) 与 [用 Bolt.new 克隆网站](/blog/clone-website-with-bolt)。",
        "构建器预览后需要 App Router 文件边界？见 [网站 URL 转 Next.js App Router 提示](/blog/url-to-nextjs-prompt)。更倾向 IDE 智能体？见 [用 Cursor 克隆](/blog/clone-website-with-cursor) 或 [Gemini / Google AI Studio](/blog/clone-website-with-gemini)。",
        "随时从 [首页工具](/#tool) 重新开始，或在 [博客](/blog) 浏览更多网站转提示词指南。",
      ],
    },
  ],
  faq: [
    {
      question: "如何用 URL 在 Base44 克隆网站？",
      answer:
        "在 LinkToPrompt 粘贴公开 URL，选择重建或复制设计，复制 Markdown 提示词（及可选整页截图），粘贴到 Base44 的提示词或 AI 聊天，再用清单式回复按区块迭代。",
    },
    {
      question: "Base44 能否自行从现有 URL 开始？",
      answer:
        "Base44 文档说明可从你拥有的现有 URL 起步并 refine。对于你不控制的公开参考页，请先生成 LinkToPrompt 简报，粘贴到 Base44 时标签与区块顺序才有依据。",
    },
    {
      question: "截图必须成功吗？",
      answer:
        "不必。截图不可用时 LinkToPrompt 仍会生成文本提示词。有图则附上；否则仅用文本并自行标注视觉缺口。",
    },
    {
      question: "Base44 应使用哪种 LinkToPrompt 模式？",
      answer:
        "重建用于结构与 CTA；设计用于 token 与视觉层级。许多流程会两者都跑，合并区块后再粘贴到 Base44。",
    },
    {
      question: "LinkToPrompt 免费吗？需要账号吗？",
      answer:
        "LinkToPrompt 在浏览器中免费使用、无需登录。不在服务端存储 URL、提示词或截图。Base44 有各自的账号与套餐要求——请查看 base44.com。",
    },
    {
      question: "这与复制他人品牌是一回事吗？",
      answer:
        "不是。用此流程为自有项目或学习重建版式与结构。除非获准，请替换标识、商标与鲜明品牌资产。",
    },
    {
      question: "对重度 JavaScript SPA 有效吗？",
      answer:
        "LinkToPrompt 读取公开 HTML 且不会完整执行页面 JavaScript，SPA 可能提取很薄。请优先静态营销或文档 URL，或在向 Base44 简报前手动补全缺失区域。",
    },
  ],
};

export default translation;