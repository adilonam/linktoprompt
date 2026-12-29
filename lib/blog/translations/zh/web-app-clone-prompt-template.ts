import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Web 应用克隆提示词：复制粘贴模板，克隆任意网站",
  "description": "可复用的 Web 应用克隆提示词模板—目标、布局、组件、令牌、技术栈、约束—以及如何用 LinkToPrompt 从 URL 填写。",
  "readingTime": "12 分钟",
  "sections": [
    {
      "heading": "「clone prompt」究竟是什么",
      "paragraphs": [
        "**clone prompt** 是一份结构化简报，告诉 AI 编码工具要重建什么：目标、页面或区块、布局、组件、设计令牌、交互、技术栈和硬性约束。没有这套骨架，「克隆这个 Web 应用」往往只会生成通用仪表盘—错误标签、编造指标和默认紫色卡片。",
        "本指南提供可复用于任何公开参考页的 **可复制粘贴 Web 应用克隆提示词模板**。用 [LinkToPrompt](https://www.linktoprompt.com/)（或 [首页工具](/#tool)）从真实站点填空：粘贴公开 URL，生成 AI 就绪文本提示词，并可选择下载整页截图。再将同一份填好的模板适配 Cursor、GitHub Copilot、Claude Code、Windsurf、Replit Agent、v0、Lovable、Bolt、ChatGPT 或 Claude。",
        "这与各工具专属 playbook 有意区分。Cursor 文件边界与 @ 提及见 [如何用 Cursor 克隆网站](/blog/clone-website-with-cursor)。GitHub Copilot 代理模式见 [如何用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。Claude Code 或 Windsurf 见 [如何用 Claude Code 克隆网站](/blog/clone-website-with-claude-code)。Windsurf 或 Replit Agent 见 [用 Windsurf 或 Replit Agent 克隆网站](/blog/clone-website-with-windsurf-replit-agent)。多工具 UI 迭代见 [Web 应用克隆提示词：用 AI 复制任意 UI](/blog/clone-web-app-ui-with-ai)。先拆解结构再填空？见 [如何用 AI 逆向分析网站](/blog/reverse-engineer-website-with-ai)。将 Lovable/Bolt/v0 预览转为 Next.js？见 [Lovable.dev 转 Next.js：AI 提示词工作流](/blog/lovable-to-nextjs-prompt)。填好的模板可搭配 [面向 AI 编码工具的提示词工程](/blog/prompt-engineering-ai-coding-tools)，并浏览 [博客](/blog)。"
      ]
    },
    {
      "heading": "复制粘贴：Web 应用克隆提示词模板",
      "paragraphs": [
        "创建 `clone-prompt.md`（或粘贴到聊天），按顺序使用这些 **确切标题**。将各标题下的说明替换为参考页的具体内容。模型比自由散文更可靠地遵循稳定标题。",
        "**Goal** — 一句话：重建哪一屏以及为何（示例：将公开定价页重建为带模拟数据的静态 Next.js 演示）。",
        "**Pages / sections (in order)** — 自上而下编号列表：页眉/导航标签；首屏（标题、副文案、主/次 CTA）；各内容带；重要的页脚列。",
        "**Layout** — 目标视口（例如 1280px 桌面优先）、网格或最大内容宽度、视觉层级（主 vs 次）、间距节奏（例如 8px 基准）。",
        "**Components** — 为每个构建块命名 props 或字段、变体、重复的卡片/列表形态，以及带校验提示和提交标签的表单字段。",
        "**Design tokens** — 主色与强调色 hex、表面色、按角色划分的字体（display / body / mono）、圆角、边框与阴影说明。",
        "**Interactions** — 仅列所需（hover、modal、accordion、tabs）。并在旁列非目标（无 auth、无实时 API、无支付）。",
        "**Tech stack** — 期望输出中的框架、语言、样式与包管理器。",
        "**Constraints** — 与本简报一致的区块顺序与 CTA 标签；勿编造价格、证言、评分或指标；仅使用具名 fixture 的模拟数据；使用自有品牌—勿发布第三方商标；以 3–5 条可勾选验收项结尾。",
        "空白区块会诱发幻觉。若令牌或交互未知，写 «unknown — leave simple»，勿删标题。"
      ],
      "bullets": [
        "先定目标：每轮克隆一个屏幕或一个流程",
        "按滚动顺序列区块胜过模糊的「做得像一点」",
        "令牌与栈写成模型可抄进主题文件的短行",
        "约束与验收标准避免 endless refactor"
      ]
    },
    {
      "heading": "用 LinkToPrompt 从真实页面填写模板",
      "paragraphs": [
        "打开 [/#tool](/#tool)。粘贴 **公开 http(s) URL**，重要文案出现在初始 HTML 中—营销页与文档通常比重度纯客户端 shell 提取更好。",
        "需要区块顺序、CTA 与组件区域时选 **Rebuild this web app**。同一 URL 运行 **Copy the design** 获取颜色、字体与间距线索。将目标工具设为将要粘贴的构建器（Cursor、v0、Lovable、Bolt、ChatGPT、Claude 或 generic）。若需视觉参考，保持可选整页截图开启。",
        "生成后 **编辑** markdown，再作为模板填充：修正产品名、删除 mega-menu 噪声、标记将跳过的区域。将 Rebuild 输出映射到 **Pages / sections**、**Layout**、**Components**、**Interactions**。将 Design 输出映射到 **Design tokens**。**Goal**、**Tech stack**、**Constraints** 由你撰写—提取器不知你的仓库规则。",
        "截图出现后下载并与 `clone-prompt.md` 并列保存。LinkToPrompt 用 OpenAI 从公开 HTML 生成文本提示词；截图为可选视觉锚定，LinkToPrompt 不会将其发给 OpenAI。捕获失败时 **文本提示词仍可用**—手动填补视觉未知。免费捕获选项见 [从任意 URL 免费整页网站截图](/blog/full-page-website-screenshot-free)；配对意义见 [网站重建的截图转提示词](/blog/screenshot-to-prompt-website-rebuild)。"
      ],
      "bullets": [
        "首轮克隆每条公开参考 URL",
        "Rebuild 管结构；Design 管令牌；手动合并进模板",
        "人工撰写的目标、栈与非目标",
        "截图可选；编辑后的文本是标签的准绳"
      ]
    },
    {
      "heading": "按工具适配填好的模板",
      "paragraphs": [
        "**Cursor：** 前置文件边界（`app/page.tsx`、`components/…`、`lib/mock-data.ts`）。先要简短计划再实现。@ 提及 `clone-prompt.md`，聊天支持图片时附上截图。优先引用模板标题的精准跟进。详情：[用 Cursor 克隆网站](/blog/clone-website-with-cursor)。",
        "**v0：** 缩到单次生成想要的带（首屏 + 一个网格）。**Design tokens** 置顶。把 v0 当布局加速器；导出到仓库再打磨响应式与 a11y。",
        "**Lovable / Bolt：** 以 **Goal** 与 **Components** 的产品语言开头（屏名、字段、模拟行）。粘贴完整填好的模板，允许时附截图，在 **Constraints** 中禁用 auth/支付。粘贴步骤：[网站到 Lovable、Bolt 或 v0](/blog/website-to-lovable-bolt-v0-prompt)。",
        "**ChatGPT / Claude：** 先要代码前把模板当分析或改写上下文（「概括 IA」「起草原创替代布局」）。LinkToPrompt 上下文模式导出很合拍；见 [面向 ChatGPT 与 Claude 的网站转提示词](/blog/website-to-prompt-chatgpt-claude)。",
        "各工具间将 **结构轮次** 与 **视觉轮次** 分开：先对齐区块顺序与 CTA 字符串，再对照截图调间距与颜色。用 [面向 AI 编码工具的提示词工程](/blog/prompt-engineering-ai-coding-tools) 收紧停止条件。"
      ]
    },
    {
      "heading": "版权与商标：重建你自己的设计",
      "paragraphs": [
        "clone prompt 是 **学习与原型** 辅助。鲜明设计、标识、文案与品牌资产仍受版权、商标与商业外观保护。勿将他人商标、逐字营销或易混淆的相似产品 UI 当作自己的发布。",
        "实用规则：用参考练习布局与组件拆解，然后在任何公开或面向客户发布前 **替换品牌**—名称、标识、颜色与语调换成自己的。若练习是「构建相似信息架构」而非「复现该品牌」，优先原创区块文案。",
        "LinkToPrompt 不授予你对所抓取站点的权利。它只读取公开 HTML（含 SSRF 防护），不完全运行重度 JavaScript 页面，不在服务端存储 URL、提示词或截图。决定重建内容时请遵守参考站点条款。"
      ]
    },
    {
      "heading": "在构建器中点生成前的快速清单",
      "paragraphs": [
        "确认模板 **Goal** 指明一屏。确认 **Pages / sections** 与清理后的 LinkToPrompt 导出顺序一致。确认 **Constraints** 禁止编造社会证明。确认技术栈与将打开的仓库一致。",
        "若提取偏薄，换更静态的公开 URL 或加手动备注—见 [将网站变成 AI 提示词](/blog/turn-website-into-ai-prompt)。然后将填好的 clone prompt—而非裸 URL—粘贴进 AI 工具。Bolt/Lovable 店铺见 [用 Bolt 或 Lovable 重建网店](/blog/rebuild-online-store-bolt-lovable)。Copilot 代理见 [用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。停止条件见 [面向 AI 编码工具的提示词工程](/blog/prompt-engineering-ai-coding-tools)。"
      ],
      "bullets": [
        "填好的模板存为可复用、可 diff 的文件",
        "可用时截图保存在旁",
        "无需主观「好看」即可勾选的验收项",
        "公开发布前的自有品牌计划"
      ]
    }
  ],
  "faq": [
    {
      "question": "什么是 Web 应用克隆提示词？",
      "answer": "它是结构化简报—目标、区块、布局、组件、设计令牌、交互、栈与约束—供 AI 编码工具遵循以重建一屏。可复用模板让这些标题在各项目间保持一致。"
    },
    {
      "question": "如何从 live 网站填写 clone prompt？",
      "answer": "将公开 URL 粘贴到 LinkToPrompt，使用 Rebuild（可选 Design），编辑导出后将区块与令牌映射进模板。添加你自己的目标、栈与非目标。下载可选整页截图作视觉参考。"
    },
    {
      "question": "截图必须成功吗？",
      "answer": "不必。截图不可用时 LinkToPrompt 仍会生成文本提示词。用编辑后的文本继续，自行标注视觉缺口。"
    },
    {
      "question": "同一 clone prompt 能在 Cursor、v0、Lovable、Bolt 中使用吗？",
      "answer": "可以。以同一份填好的模板为准绳。调整前言：Cursor 用文件路径，v0 用裁剪后的带，Lovable 与 Bolt 用产品/屏幕语言。"
    },
    {
      "question": "克隆他人 Web 应用 UI 合法吗？",
      "answer": "公开页面可用于学习与私有原型，但版权、商标与商业外观仍适用。用自有品牌重建，未经许可勿冒认他人身份。"
    }
  ]
};

export default translation;