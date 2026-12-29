import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL 转 HTML 和 CSS 提示：将任意网站变为干净的静态代码（+ 截图）",
  "description": "将任意公开网站 URL 转为干净的 HTML 和 CSS AI 提示，并可选全页截图——语义化标记、CSS 自定义属性与响应式布局，适用于 ChatGPT、Claude、Cursor 或任何编码智能体。",
  "readingTime": "11 分钟",
  "sections": [
    {
      "heading": "简短回答：URL → 干净的 HTML 和 CSS 提示（+ 截图）",
      "paragraphs": [
        "要用 AI 将**公开网站 URL 转为干净的 HTML 和 CSS**，把 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或[首页工具](/#tool)）。你会得到一份冻结公开 HTML 中结构、标签与布局线索的**文本提示**，以及**可选的全页截图**。将两者粘贴到 ChatGPT、Claude、Cursor 或任何编码智能体，并要求**语义化 HTML + 纯 CSS**——而非框架技术栈——除非你刻意需要框架。",
        "需要区块顺序、地标和 CTA 时使用**重建此 Web 应用**。主要需要颜色、字体角色和间距并表达为 CSS 自定义属性时，使用**复制设计**。若截图不可用，**文本提示仍可使用**。",
        "更倾向 React + Tailwind？见[网站 URL 转 React 和 Tailwind](/blog/url-to-tailwind-react-prompt)。将构建器预览迁入 App Router？见[Lovable.dev 转 Next.js](/blog/lovable-to-nextjs-prompt)。提取基础：[将网站转为 AI 提示](/blog/turn-website-into-ai-prompt)。设计令牌：[用 AI 复制网站颜色与字体](/blog/copy-website-design-system-ai)。视觉配对：[网站重建的截图转提示](/blog/screenshot-to-prompt-website-rebuild)。"
      ]
    },
    {
      "heading": "为何没有冻结简报时「把这个站转成 HTML/CSS」会失败",
      "paragraphs": [
        "多数聊天模型无法在对话中途可靠抓取实时页面。仅粘贴 URL 或「用 HTML 和 CSS 克隆此页」会得到通用卡片网格、编造的数据统计，以及忽略参考层级的标记。LinkToPrompt 导出会冻结**公开 HTML 实际展示的内容**——导航标签、标题顺序、按钮动词——让你的技术栈说明（「一个 HTML 文件 + 一个 CSS 文件，无框架」）有具体映射对象。",
        "可选全页截图为视觉权重定锚：紧凑或疏朗、固定或流式宽度、主视觉裁切。将文字（标签与层级）与图像（间距与外观）配对。LinkToPrompt 端到端流程：[工作原理](/how-it-works)。",
        "如实说明限制：LinkToPrompt 仅读取**公开 HTML**，不会完整运行重度 JavaScript 应用；不会在服务端存储 URL、提示或截图；OpenAI 为文本提示处理提取内容；LinkToPrompt 不会将截图发送给 OpenAI。"
      ],
      "bullets": [
        "首次 HTML 和 CSS 迭代：一个公开 URL / 一个屏幕",
        "将编辑后的 LinkToPrompt markdown 作为依据；技术栈叠在上面",
        "可选全页截图用于间距与视觉权重",
        "上线前替换第三方 logo、商标与显著品牌元素"
      ]
    },
    {
      "heading": "分步：公开 URL → HTML 和 CSS 提示 + 截图",
      "paragraphs": [
        "**1. 选一个公开屏幕。** 优先选择营销页、文档或落地页 URL，标题和 CTA 出现在初始 HTML 中。重度客户端渲染外壳可能提取很薄。",
        "**2. 在 LinkToPrompt 生成。** 打开 [/#tool](/#tool)。模式：**重建此 Web 应用**（区域与 CTA）和/或**复制设计**（将表达为 CSS 变量的颜色/字体角色）。目标：**ChatGPT**、**Claude**、**Cursor** 或 **generic**。保持可选截图开启。",
        "**3. 编辑为静态 HTML 和 CSS 简报。** 前置技术栈行：「单个 `index.html` + `styles.css`。语义地标（`header`、`main`、`nav`、`section`、`footer`）。颜色与字体的 CSS 自定义属性。响应式 CSS Grid / Flexbox。除非我要求，否则不要 React、不要 Tailwind。」列出**非目标**（无鉴权、仅模拟文案）。截图出现后下载。",
        "**4. 粘贴到你的 AI 工具。** 若工具支持图像则附上截图。先要求简短地标大纲，再要标记与 CSS。用清单迭代（「H1 字符串与提示一致」「主 CTA 动词未改」「组件中使用 `--color-primary` 而非原始 hex」），而非「弄好看点」。"
      ]
    },
    {
      "heading": "HTML 和 CSS 可复制粘贴提示模板",
      "paragraphs": [
        "生成并清理 LinkToPrompt 导出后，在开头加上以下技术栈标题之一，让模型停留在纯 HTML/CSS："
      ],
      "bullets": [
        "静态单页：「将此屏幕重建为语义化 HTML5 + 一个外部 CSS 文件。用 CSS 自定义属性表示颜色、字体、圆角与间距。用 Flexbox 和 CSS Grid 布局。移动优先媒体查询。无框架，除不可避免处外无内联样式。」",
        "设计令牌优先：「根据下方设计模式块，输出 `:root` 自定义属性表（若有明/暗色、字体阶梯、间距刻度、圆角）。然后仅用这些变量实现重建区块。」",
        "截取区块：「仅实现 hero（或 nav / pricing / footer）为自包含 HTML 片段 + 作用域 CSS。标签字符串与提示一致。其他区域保留为 HTML 注释。」",
        "QA 轮次：「对照参考提示：地标顺序相同、主 CTA 动词相同、无编造证言或指标。修改 CSS 前先列出不匹配项。」"
      ]
    },
    {
      "heading": "语义化 HTML + CSS 自定义属性 + 响应式网格",
      "paragraphs": [
        "先要求**地标**：`header` / `nav`、带有序 `section` 的 `main` 和 `footer`。标题应遵循真实大纲（`h1` 一次，然后 `h2`/`h3`），与 LinkToPrompt 区块顺序一致——而非一堆类名看似语义化的 `div`。",
        "将设计模式输出映射到 **CSS 自定义属性**：`--color-primary`、`--color-on-primary`、`--color-surface`、`--font-display`、`--font-body`、`--space-section`、`--radius-md`。LinkToPrompt 设计系统块通常包含概览（品牌个性、受众、风格）、明/暗色令牌、字体角色、布局/间距、 elevation、形状、动效、语气与组件说明——作为 `:root` 的权威来源，再在组件规则中引用变量。",
        "布局上每个带宽优先**一种 grid 或 flex 方案**（hero 分栏、特性网格、定价行），避免绝对定位。要求移动优先断点计划（例如单列 → `48rem` 多列），并说明装饰图为占位符，有意义的 `alt` 或装饰性 `alt=\"\"`。",
        "令牌深度与保真说明：[用 AI 复制网站颜色与字体](/blog/copy-website-design-system-ai)。间距视觉核对：[截图转提示](/blog/screenshot-to-prompt-website-rebuild)。"
      ]
    },
    {
      "heading": "何时用纯 HTML/CSS 与 Tailwind/React",
      "paragraphs": [
        "**选纯 HTML 和 CSS** 当你需要可移植的静态交付物、教学示例、接近邮件的布局草图、无打包器的设计交接原型，或在引入框架前的干净基线。LinkToPrompt 简报相同；只改技术栈标题。",
        "**选 React + Tailwind** 当你需要可复用组件、App Router 路由、主题配置中的设计系统令牌，或交接给期望 JSX 的 Cursor/v0/Lovable/Bolt 流程。使用配套指南[URL 转 React 和 Tailwind 提示](/blog/url-to-tailwind-react-prompt)，并保留相同的截图 + 重建/设计导出。",
        "许多团队**在 LinkToPrompt 生成一次**后分叉：静态 spike 用 HTML/CSS，产品仓库用 React/Tailwind。不要针对实时 URL 开两个矛盾的聊天线程——复用冻结的 markdown。"
      ]
    },
    {
      "heading": "将文本提示与截图配对",
      "paragraphs": [
        "**ChatGPT / Claude：** 粘贴清理后的 markdown；若聊天支持图像则附上全页截图。要求地标大纲 → HTML → CSS，并禁止编造统计或证言。",
        "**Cursor：** 保存 `references/page-spec.md` 与 `references/page.png`，@ 提及两者，要求语义化 HTML + CSS 变量，并按提示标签做验收检查。",
        "**任意智能体：** 首行写「仅静态 HTML 和 CSS」。若之后切换到 Tailwind/React，从同一 LinkToPrompt 文件开新线程，而非就地改动静态文件。",
        "产品端到端流程：[工作原理](/how-it-works)。打开 [LinkToPrompt](https://www.linktoprompt.com/) 或 [/#tool](/#tool) 立即生成 HTML 和 CSS 提示。"
      ]
    },
    {
      "heading": "上线前注意事项",
      "paragraphs": [
        "提取**仅限公开 HTML**——SPA 与需登录应用可能得到薄弱简报；手动补全缺失区域。任何公开发布前务必**替换第三方文案与品牌**。**截图为可选**；勿因抓取失败而阻塞。",
        "不要编造证言、指标或奖项。参考页变更时优先从 LinkToPrompt 重新生成，而非堆叠矛盾的聊天轮次。相关：[将网站转为 AI 提示](/blog/turn-website-into-ai-prompt)、[复制网站设计系统](/blog/copy-website-design-system-ai)、[React 和 Tailwind 路径](/blog/url-to-tailwind-react-prompt)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "如何用 AI 将网站 URL 转为干净的 HTML 和 CSS？",
      "answer": "将公开 URL 粘贴到 LinkToPrompt，生成重建和/或设计提示及可选全页截图，前置静态 HTML + CSS 技术栈（语义地标、CSS 自定义属性、响应式 Grid/Flexbox），然后粘贴到 ChatGPT、Claude、Cursor 或其他编码智能体，并按标签清单迭代。"
    },
    {
      "question": "什么是 URL 转 HTML 和 CSS 提示？",
      "answer": "它是由公开页面 HTML 衍生的可编辑冻结简报——结构、标签与设计线索——加上可选全页截图，便于 AI 以语义化 HTML 和纯 CSS 重建屏幕，而非凭裸链接猜测。"
    },
    {
      "question": "HTML/CSS 该用重建还是复制设计？",
      "answer": "重建用于区块顺序、地标与 CTA。复制设计用于颜色、字体角色、间距及将映射为 CSS 自定义属性的相关令牌。许多团队将两者合并到一个参考文件。"
    },
    {
      "question": "何时用纯 HTML/CSS 而非 React 和 Tailwind？",
      "answer": "纯 HTML/CSS 适用于静态原型、教学示例或无框架交接。React + Tailwind 适用于组件、路由或期望 JSX 的构建器流程。同一 LinkToPrompt 导出可用不同技术栈标题支持任一路径。"
    },
    {
      "question": "生成 HTML 和 CSS 是否必须全页截图？",
      "answer": "不必。文本提示仅由公开 HTML 生成。可选截图有助于间距与视觉权重。若抓取失败，继续用文本提示即可。"
    },
    {
      "question": "在重度 JavaScript 的 SPA 上是否有效？",
      "answer": "LinkToPrompt 读取公开 HTML 且不会完整执行页面 JavaScript，SPA 可能提取很薄。优先更静态的公开 URL，或在提示前手动补全缺失区域。"
    },
    {
      "question": "能否用参考站品牌发布重建页面？",
      "answer": "不能。将该流程用于你自己项目的结构层级或学习。除非获许可，否则替换 logo、商标与显著品牌资产。"
    },
    {
      "question": "LinkToPrompt 会存储我的 URL 或生成的 HTML/CSS 提示吗？",
      "answer": "不会。LinkToPrompt 设计上不在服务端存储 URL、提示或截图。请在你自己的项目中保存 markdown 与截图。"
    }
  ]
};

export default translation;