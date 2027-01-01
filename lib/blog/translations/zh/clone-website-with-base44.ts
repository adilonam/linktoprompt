import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "用 Base44 克隆网站（+ 截图）",
  description:
    "用 Base44 克隆网站：在 LinkToPrompt 粘贴公开 URL，生成适用于 Base44 的提示词及可选的全页截图，然后在 Base44 的 AI 对话中重建。免费，无需登录。",
  readingTime: "11 分钟",
  sections: [
    {
      heading: "简要说明：公开 URL → Base44 提示词 + 可选截图",
      paragraphs: [
        "**简短回答：**要**用 Base44 克隆网站**，将任意公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)），复制 AI 可用的文本提示词及可选的全页截图，将该简报粘贴到 [Base44](https://base44.com/) 并在 AI 对话中迭代。LinkToPrompt 免费、无需登录。若截图失败，**文本提示词仍可用**。",
        "**Base44** 是无代码 AI 平台，用于构建网站、应用与 AI 智能体：用自然语言描述需求，Base44 生成设计、布局、页面与功能，并内置托管以便发布到线上 URL。LinkToPrompt 冻结**公开**参考页实际展示的内容，避免 Base44 仅凭一句「克隆这个站」去猜测。",
        "更倾向 Lovable、Bolt 或 v0？参见[用 Lovable 克隆网站](/blog/clone-website-with-lovable)、[用 Bolt.new 克隆网站](/blog/clone-website-with-bolt)或并排对比[将网站转为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。IDE 智能体：[用 Cursor 克隆网站](/blog/clone-website-with-cursor)。",
      ],
    },
    {
      heading: "Base44 在此流程中的作用",
      paragraphs: [
        "Base44 的网站构建器面向对话式创建：描述业务、页面与调性；生成可用站点；再在对话中调整区块、文案、颜色与表单。官方文档也支持从提示词、计划模式、Figma 画框或你拥有的现有 URL 开始。",
        "对于你**无法控制的竞品或参考页**，不要指望仅靠 Base44 在对话中凭空想出准确标签。先用公开 HTML 生成 LinkToPrompt 简报，再将冻结的 markdown 粘贴到 Base44，使区块顺序与 CTA 动词有据可依。",
        "准备就绪后在 Base44 托管上发布（含其平台上免费的 `.base44.app` 地址）。自定义域名与套餐细节见 Base44 自有文档——在承诺特定套餐功能前请先核实。",
      ],
      bullets: [
        "自然语言提示词 → Base44 中的完整网站骨架",
        "在 AI 对话中迭代设计、文案与表单",
        "LinkToPrompt 提供有据的参考简报",
        "可选全页截图用于视觉权重",
      ],
    },
    {
      heading: "版权与商标：重建模式，而非品牌资产",
      paragraphs: [
        "用参考站**学习版式与信息架构**——区块顺序、层级、交互模式——服务于你自己的产品或学习。不要将其他公司的标识、商标、专有插图或逐字营销表述当作自己的发布。",
        "实践中：替换品牌名与产品 CTA 为你自己的文案；生产环境勿用第三方资产；用模拟数据而非抓取私密或需登录内容。LinkToPrompt 仅读取**公开 HTML**，不授予复用参考站的权利。",
        "遵守 Base44 条款与参考站服务条款。为学习或为你拥有的站点重建；勿将此流程视为像素级复制竞争对手的许可。",
      ],
      bullets: [
        "为你的项目或学习重建版式与 IA",
        "发布前换上你的品牌、文案与图像",
        "跳过付费墙、仅登录或非公开页面",
        "首次 Base44 迭代每个公开 URL 一条",
      ],
    },
    {
      heading: "分步：粘贴 URL → 提示词（+ 截图）→ Base44",
      paragraphs: [
        "**1. 选一个公开界面。** 营销页、文档页或简单着陆页，标题与 CTA 出现在初始 HTML 中。重度客户端渲染外壳可能提取较薄，因为 LinkToPrompt 不会完整执行页面 JavaScript。",
        "**2. 在 LinkToPrompt 生成。** 打开 [/#tool](/#tool)。模式：**Rebuild this web app** 用于区域与 CTA，或 **Copy the design** 用于颜色与字体。目标：**Generic**、**ChatGPT** 或 **Claude**（均可产出 Base44 可遵循的可粘贴简报）。若计划附加图片，保持可选截图开启。",
        "**3. 编辑 markdown。** 修正产品名、删繁页脚/法律行、添加约束（「单页营销」「仅模拟联系表单」）并列出**非目标**（无认证、无 live 支付）。将简报保存在可靠位置。",
        "**4. 截图出现时保存。** 下载全页图像。若捕获失败，继续用文本提示词——提示词生成不依赖截图。",
        "**5. 向 Base44 简报。** 在 Base44 从提示词开始（或继续已有项目对话）。粘贴清理后的 markdown。若会话接受图片，在同一轮附上截图。请 Base44 按简报中的区块顺序与 CTA 标签重建**一屏**，再在对话中打磨。",
      ],
      bullets: [
        "编辑过的 markdown 胜过无法复用的一次性对话粘贴",
        "明确非目标可避免意外后端与结账流程",
        "验收检查与提示词中的字符串挂钩",
        "截图可选；文本是核心交付物",
      ],
    },
    {
      heading: "Base44 可遵循的复制粘贴简报",
      paragraphs: [
        "在清理后的 LinkToPrompt 导出之后粘贴本块（或将导出合并到「参考规范」下）。按你的产品调整目标。",
        "**目标** — 将单一参考屏重建为 Base44 网站演示，为我产品使用模拟数据。匹配参考规范中的区块顺序与主要 CTA 标签。勿虚构价格、评价、评分、指标或奖项。",
        "**参考规范** — 在此粘贴 LinkToPrompt Rebuild（及可选 Design token）markdown。将其视为标签与层级的规范来源。",
        "**视觉参考** — 若附全页截图，仅用于间距、对齐与视觉权重。与 OCR 猜测冲突时优先采用 markdown 中的文本字符串。",
        "**Base44 说明** — 先建精简多区块页；仅在我要求时添加 About/Contact 或额外页面。仅当参考展示联系或线索表单时才优先添加。导航标签与简报保持一致。",
        "**非目标** — 无认证、无 live 支付提供商、不在 UI 中复制第三方标识或注册商标字样。",
        "**流程** — (1) 勾勒区块，(2) 实现结构与文案，(3) 若有截图则对齐间距，(4) 停止并对照验收列表总结偏差。",
        "**验收清单** — 主导航标签与规范一致；主视觉 H1 与主 CTA 与规范一致；区块数量与顺序一致；无虚构数据或评价；仅使用自有品牌。",
        "更长填空骨架见[Web 应用克隆提示词：复制粘贴模板](/blog/web-app-clone-prompt-template)。停止条件见[面向 AI 编码工具的提示词工程](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "在 Base44 迭代时不丢失参考的贴士",
      paragraphs: [
        "区分**结构**轮次与**视觉**轮次。先让标题、CTA 与卡片数量对齐 markdown；再按截图调整间距与颜色。每条消息混做两者易引发重写已可用的版式。",
        "保持单一真相来源：编辑后的 LinkToPrompt 文件。当 Base44 漂移时，只粘贴不匹配区块并引用验收标准——「主 CTA 标签与提示词一致」「功能网格为三卡而非四卡」。",
        "首次构建后 Base44 可在对话中重塑设计、文案、区块与表单。将此优势用于打磨——而非重新「发现」参考页标签。",
        "产品限制如实说明：LinkToPrompt 仅读公开 HTML；不完整执行 JavaScript 重的页面；不在服务端存储 URL、提示词或截图；OpenAI 处理提取内容以生成文本提示词；LinkToPrompt 不向 OpenAI 发送截图。",
      ],
      bullets: [
        "尽可能每轮生成一屏",
        "计划 → 实现 → 清单差异",
        "结构优先，打磨其次",
        "发布文案前核实提示词中的事实",
      ],
    },
    {
      heading: "相关工作流",
      paragraphs: [
        "对比对话式构建器？见[将任意网站转为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)、[用 Lovable 克隆网站](/blog/clone-website-with-lovable)与[用 Bolt.new 克隆网站](/blog/clone-website-with-bolt)。",
        "构建器预览后需要 App Router 文件边界？见[网站 URL 转 Next.js App Router 提示词](/blog/url-to-nextjs-prompt)。更倾向 IDE 智能体？见[用 Cursor 克隆网站](/blog/clone-website-with-cursor)或 [Gemini / Google AI Studio](/blog/clone-website-with-gemini)。",
        "随时从[首页工具](/#tool)重新开始，或在[博客](/blog)浏览更多网站转提示词指南。",
      ],
    },
  ],
  faq: [
    {
      question: "如何用 URL 通过 Base44 克隆网站？",
      answer:
        "将公开 URL 粘贴到 LinkToPrompt，选择 Rebuild 或 Copy the design，复制 Markdown 提示词（及可选全页截图），粘贴到 Base44 的提示词或 AI 对话，再按区块用清单式回复迭代。",
    },
    {
      question: "Base44 能否自行从现有 URL 开始？",
      answer:
        "Base44 文档说明可从你拥有的现有 URL 开始并精炼。对于你无法控制的公开参考页，先生成 LinkToPrompt 简报，以便粘贴到 Base44 时标签与区块顺序仍有依据。",
    },
    {
      question: "截图必须成功吗？",
      answer:
        "不必。即使截图不可用，LinkToPrompt 仍会生成文本提示词。有图则附上；否则继续用文本并自行标注视觉缺口。",
    },
    {
      question: "Base44 应使用 LinkToPrompt 哪种模式？",
      answer:
        "Rebuild 用于结构与 CTA；Design 用于 token 与视觉层级。许多流程两者都跑，合并区块后再粘贴到 Base44。",
    },
    {
      question: "LinkToPrompt 是否免费、需要账号吗？",
      answer:
        "LinkToPrompt 在浏览器中免费使用、无需登录。不在服务端存储 URL、提示词或截图。Base44 有各自的账号与套餐要求——请在 base44.com 查看。",
    },
    {
      question: "这与复制他人站点品牌是一回事吗？",
      answer:
        "不是。用此流程为你自己的项目或学习重建版式与结构。除非获许可，请替换标识、商标与鲜明品牌资产。",
    },
    {
      question: "对 JavaScript 重的 SPA 有效吗？",
      answer:
        "LinkToPrompt 读取公开 HTML 且不完整执行页面 JavaScript，SPA 可能提取较薄。优先静态营销或文档 URL，或在向 Base44 简报前手动补全缺失区域。",
    },
  ],
};

export default translation;