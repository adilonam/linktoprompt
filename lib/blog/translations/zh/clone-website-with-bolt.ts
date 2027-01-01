import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "用 Bolt.new 克隆网站（+ 截图）",
  "description": "用 Bolt.new 克隆网站：将公开 URL 粘贴到 LinkToPrompt，获取适合 Bolt 的 Markdown 提示词 + 可选整页截图，然后在 bolt.new 中重建。",
  "readingTime": "11 分钟",
  "sections": [
    {
      "heading": "简短回答：URL → Bolt.new 提示词（+ 截图）",
      "paragraphs": [
        "要 **用 Bolt.new 克隆网站**，把公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或 [首页工具](/#tool)），选择模式 **重建此 Web 应用** 或 **复制设计**，将目标工具设为 **Bolt**，然后复制 AI 就绪的 Markdown 提示词。把该简报粘贴到 Bolt.new，并可在同一轮对话中附上 LinkToPrompt 全页截图以提高版式还原度。按区块迭代（页头/导航、主视觉、功能、定价或店铺网格、页脚），用清单式回复 refine——不要泛泛地说「再像一点」。",
        "一句「在 Bolt 里克隆这个站」会让模型猜标签和层级。冻结的 **website to prompt** / **bolt.new website clone prompt** 简报锁定公开 HTML 实际展示的内容。LinkToPrompt **不会**把截图发给 OpenAI；截图失败时 **文本提示词仍可用**。",
        "本指南 **专用于 Bolt.new**。并排对比构建工具（Bolt、Lovable、v0）见 [将任意网站转为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。店铺外壳见 [用 Bolt 或 Lovable 重建在线商店](/blog/rebuild-online-store-bolt-lovable)。姊妹篇：[用 Lovable 克隆网站](/blog/clone-website-with-lovable)、[用 v0 克隆网站](/blog/clone-website-with-v0)。提取基础：[将网站转为 AI 提示词](/blog/turn-website-into-ai-prompt)。更多见 [博客](/blog)。 Bolt 姊妹篇：[Bolt.new 到 Next.js](/blog/bolt-to-nextjs-prompt)。"
      ]
    },
    {
      "heading": "为何专用 Bolt.new 流程胜过模糊的「克隆这个 URL」",
      "paragraphs": [
        "Bolt.new 擅长根据产品化简报搭建完整应用与落地页外壳。它不会在对话中可靠地爬取线上竞品。交给它 LinkToPrompt 导出——结构、CTA 文案和可选全页图——能把「做个类似的」变成有依据的重建简报。",
        "LinkToPrompt 获取 **公开 HTML**，用 OpenAI 构建文本提示词，并可通过截图 API 显示全页截图。不会完整执行重度 JavaScript 的 SPA；不在服务端存储 URL、提示词或截图。优先选择标题与 CTA 出现在初始 HTML 的营销、文档、落地页或公开店铺 URL。",
        "尊重版权与商标：为自有产品或学习而重建版式与信息架构。除非获准，请替换标识、鲜明品牌资产和逐字营销表述。"
      ],
      "bullets": [
        "每个首次 Bolt 通过程：一个公开 URL / 一屏",
        "目标工具设为 **Bolt**，使表述与构建器一致",
        "可用时在同一轮对话附上可选全页截图",
        "公开发布前使用自有品牌"
      ]
    },
    {
      "heading": "分步：粘贴 URL → Bolt 提示词 → 重建",
      "paragraphs": [
        "**1. 在 LinkToPrompt 粘贴公开 URL。** 打开 [/#tool](/#tool)。选关键文案在初始 HTML 中的页面——不要仅登录的后台。",
        "**2. 选择模式与目标工具 `Bolt`。** **重建此 Web 应用** 用于区块顺序、区域与 CTA。**复制设计** 当你主要需要颜色、字体角色与间距。目标工具 **Bolt**。需要时选择输出语言。",
        "**3. 复制 Markdown（与截图）。** 改产品名、删减嘈杂的页脚/法律行，加注技术栈（「React + Tailwind」「仅模拟数据」「无 auth」）。出现全页截图时下载。截图失败则仅用文本继续。",
        "**4. 粘贴到 Bolt.new。** 将清理后的 Markdown 作为 Bolt 构建器对话的首条消息。可选在同一轮附上 LinkToPrompt 截图。让 Bolt 在写代码前列出将建的区块并确认。",
        "**5. 按区块迭代。** 重建页头/导航，再主视觉、功能、定价或商品/店铺网格，再页脚。只回复偏差——「主 CTA 文案与提示词一致」「功能网格是三张卡不是四张」——不要重写整份简报。",
        "**6. 在后续消息中保持持久约束。** 线程跑偏时重申技术栈默认、非目标与「不要编造推荐语或指标」。同一产品的第二屏请为该 URL 重新生成 LinkToPrompt 简报，勿让 Bolt「记住」竞品链接。"
      ],
      "bullets": [
        "编辑过的 markdown 优于无法复用的一次性聊天粘贴",
        "截图可选；核心是文本",
        "首屏全盘跑偏时每次只迭代一个区块",
        "验收检查绑定提示词中的字符串"
      ]
    },
    {
      "heading": "Bolt.new 实用提示词清单",
      "paragraphs": [
        "先写一行目标，再接 LinkToPrompt 的 Rebuild（及可选 Design）块。例：「将此单一营销屏重建为带模拟数据的演示。React + Tailwind。无 auth。不要编造推荐语、指标或奖项。」",
        "把粘贴内容做成 Bolt 易跟的 **产品简报**：屏名、用户任务、字段与主要操作。前置技术栈与非目标，再接清理后的 LinkToPrompt 正文。若也运行了复制设计，把设计 token 放在靠前位置。",
        "当 Bolt 滑向通用卡片网格时，只粘贴不匹配区块并引用验收标准——「导航有五项，与 rebuild 节一致」「H1 与提示词字符串一致」。先结构；再对照截图调间距与颜色。",
        "店铺或集合页优先用 [用 Bolt 或 Lovable 重建在线商店](/blog/rebuild-online-store-bolt-lovable) 中的店铺清单。停止条件与非目标见 [面向 AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。并排对比构建器？[网站转 Lovable、Bolt 与 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。"
      ],
      "bullets": [
        "LinkToPrompt 导出之上：目标 + 技术栈 + 非目标",
        "提示词中的精确 CTA 字符串——不要编造营销文案",
        "截图管间距/视觉重量；markdown 管标签与顺序",
        "清单式回复胜过「做得更高级」"
      ]
    },
    {
      "heading": "坦诚的局限",
      "paragraphs": [
        "LinkToPrompt 仅读取 **公开 HTML**。需登录页、付费墙与 localhost URL 不在范围内。重度 JavaScript SPA 可能提取很薄——页面 JS 未完整执行——请优先静态营销、文档或公开店铺 URL，或在粘贴到 Bolt 前手动补全缺失区域。",
        "可选截图用于锚定间距与视觉重量；生成提示词从不强制需要，且 LinkToPrompt 不把截图发给 OpenAI。上线前务必替换第三方标识与鲜明品牌元素。",
        "对比完整应用/店铺外壳的构建器？[网站转 Lovable、Bolt 与 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。更倾向 Base44？见 [用 Base44 克隆网站](/blog/clone-website-with-base44)。更倾向 Lovable 或 v0？见 [用 Lovable 克隆](/blog/clone-website-with-lovable) 或 [用 v0 克隆](/blog/clone-website-with-v0)。从 [首页工具](/#tool) 或 [博客](/blog) 重新开始。"
      ]
    }
  ],
  "faq": [
    {
      "question": "如何用 URL 在 Bolt.new 克隆网站？",
      "answer": "在 LinkToPrompt 粘贴公开 URL，选择重建或复制设计，目标工具设为 Bolt，复制 Markdown 提示词（及可选全页截图），粘贴到 Bolt.new，再用清单式回复按区块迭代。"
    },
    {
      "question": "什么是 bolt.new website clone prompt？",
      "answer": "它是 AI 就绪的 Markdown 简报——来自公开 HTML 的结构、标签与版式线索——可选配全页截图。你把这份冻结简报粘贴到 Bolt.new，而不是指望模型在对话中浏览线上站点。"
    },
    {
      "question": "Bolt 该用重建还是复制设计？",
      "answer": "重建用于区块顺序、区域与 CTA。复制设计用于颜色、字体与间距。许多流程两者都跑，在粘贴到 Bolt.new 前合并各节。"
    },
    {
      "question": "是否必须在 Bolt.new 附上全页截图？",
      "answer": "不必。文本提示词仅凭公开 HTML 生成。在同一轮 Bolt 对话中附图有助于截图成功时的版式还原。图片不可用时继续用文本提示词。"
    },
    {
      "question": "能否用于 Bolt.new / Lovable AI shop builder prompt？",
      "answer": "可以，针对单个公开店铺、集合或商品页。目标工具 Bolt，重建模式，仅模拟商品，不做实时结账。店铺向清单见本文链接的在线商店指南。"
    },
    {
      "question": "重度 JavaScript SPA 或需登录页能用吗？",
      "answer": "LinkToPrompt 读公开 HTML且不完整执行页面 JavaScript，SPA 可能提取很薄。需登录页不在范围内。优先公开营销、文档或店铺 URL，或手动补充缺失区域。"
    },
    {
      "question": "这和 Bolt / Lovable / v0 对比指南一样吗？",
      "answer": "不一样。那篇对比 Bolt、Lovable、v0 做应用与店铺。本文是专用 Bolt.new 流程：LinkToPrompt → Bolt 提示词（+ 截图）→ 按区块迭代。"
    }
  ]
};

export default translation;
