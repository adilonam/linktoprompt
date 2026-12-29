import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "用 AI 复制网站颜色、字体和设计令牌（附截图）",
  "description": "将任何公开 URL 转换为结构化的 AI 设计系统提示——概览、明暗色彩令牌、排版、间距、层次、形状、动效——并可选附加 Tailwind 或 CSS 变量的整页截图。",
  "readingTime": "12 分钟",
  "sections": [
    {
      "heading": "简短回答：从 URL 复制网站颜色、字体和设计令牌",
      "paragraphs": [
        "要用 AI **复制网站的设计系统**，只需将公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或 [/#tool](/#tool)）的**复制设计**模式中。你将获得一个 AI 准备好的提示，包含**结构化设计系统块**——概览（品牌个性、受众、设计风格）、**明暗色彩令牌**、排版角色、布局/间距、层次、形状、动效、语调和组件说明——以及一个**可选的整页截图**用于视觉参考。仅靠截图会因光照和压缩而隐藏令牌角色；文本提示则在 Tailwind 或 CSS 变量实现前冻结可编辑的令牌候选。",
        "如果截图不可用，**文本提示依然有效**。提取基于公开 HTML 和样式线索，无需完整浏览器执行；将输出视为**令牌草稿文件**，而非站点所有者的权威品牌指南。",
        "需要静态标记而非仅令牌？请参见[URL 转 HTML & CSS 提示](/blog/url-to-html-css-prompt)。结构重建可配合[Web 应用克隆：用 AI 复制任意 UI](/blog/clone-web-app-ui-with-ai)或[着陆页提示](/blog/rebuild-landing-page-prompt)。规范清单见：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。"
      ]
    },
    {
      "heading": "LinkToPrompt 的设计模式实际输出内容",
      "paragraphs": [
        "设计模式请求模型生成一个单一的粘贴即用提示，主要是基于提取的站点信号（CSS 颜色、字体、标题、布局、文案）构建的**技术设计系统规范**。当静态 HTML 的 CSS 有限时，仍能从可用线索（主题色、品牌氛围、排版提示）推导出连贯的生产级令牌——不会虚构产品声明、统计数据或用户评价。",
        "结构化块通常包含："
      ],
      "bullets": [
        "概览——品牌个性、目标受众、设计风格",
        "颜色——简要调色板说明及明暗令牌表（主色、表面色、表面文字色、轮廓色、反色及相关角色）",
        "排版——字体搭配说明及显示、标题、正文、标签、等宽等角色，含字体族、大小、粗细、行高和字距",
        "布局与间距——容器/网格说明及间距刻度（间隙、卡片内边距、区块、页面边距）",
        "层次与深度——表面、卡片和覆盖层的阴影/层次语言",
        "形状——圆角步进（从小到大）",
        "动效——微交互令牌（时长、延迟、缓动）",
        "语调与内容策略——语气、大小写、操作标签模式",
        "组件——导航、主视觉、按钮、输入框、卡片、表单、页脚等具体样式说明"
      ]
    },
    {
      "heading": "从设计系统块到令牌表",
      "paragraphs": [
        "打开设计模式的 Markdown，将值映射为你拥有的**语义名称**：`color-primary`、`color-text-muted`、`surface-elevated`、`radius-card`、`font-display`、`font-body`。优先使用角色名称而非单纯的十六进制色值。",
        "将排版 yaml 用作**字号阶梯**的起点。如尺寸不确定，注明“仅从 h1/h2 层级推断；不虚构完整的模块化刻度”。",
        "要求模型**先实现令牌，再实现组件**——避免每个区块出现零散的边距。对于必须匹配布局的结构重建，继续使用[用 AI 克隆 Web 应用 UI](/blog/clone-web-app-ui-with-ai)或[重建着陆页提示](/blog/rebuild-landing-page-prompt)。"
      ]
    },
    {
      "heading": "提示 Tailwind、CSS 变量或纯 HTML/CSS",
      "paragraphs": [
        "让代理输出基于设计块的 `tailwind.config` / `@theme` 扩展**或** `globals.css` 中的 `:root` 表。要求工具和组件规则引用变量，而非散落的十六进制字面量。",
        "构建静态页面？将相同设计导出指向[URL 转 HTML & CSS 提示](/blog/url-to-html-css-prompt)，并要求每个颜色和排版角色使用 CSS 自定义属性。",
        "包含**对比度说明**：“主色在白底上必须满足 WCAG AA 正文文本标准；若不满足，则在令牌中加深主色。”模型很少自检对比度，除非特别要求。",
        "从任意 URL 开始，[将网站转为 AI 提示](/blog/turn-website-into-ai-prompt)解释了模式选择。构建者交接见：[网站到 Lovable、Bolt 或 v0](/blog/website-to-lovable-bolt-v0-prompt)。"
      ]
    },
    {
      "heading": "明暗表面、状态和组件",
      "paragraphs": [
        "LinkToPrompt 的颜色部分通常包含**明暗两套**角色表。若仅需 v1 明色，需明确说明；否则让代理用暗色令牌绑定 `prefers-color-scheme` 或基于类的暗色主题。",
        "品牌感知存在于**交互状态**中。用语义令牌（如 `color-danger`、`ring-danger`）扩展提示，涵盖悬停、焦点环、禁用透明度和错误样式，避免硬编码红色。",
        "区分**模式**与**品牌皮肤**：请求使用中性组件名（如 `MarketingHero`、`PricingTable`）和你自己的品牌色，除非你有权克隆参考品牌。记录你有意未复制的内容。"
      ]
    },
    {
      "heading": "将设计提示与截图配对",
      "paragraphs": [
        "当出现时，下载可选的整页截图并附加在设计 Markdown 旁。文本锁定令牌角色；图片锁定视觉重量（通透感 vs 密集感，玻璃质感 vs 扁平）。若截图失败，仅用文本提示继续。",
        "视觉重建配对见：[网站重建的截图转提示](/blog/screenshot-to-prompt-website-rebuild)。免费截图说明见：[整页网站截图免费工具](/blog/full-page-website-screenshot-free)。"
      ]
    },
    {
      "heading": "维护与漂移",
      "paragraphs": [
        "网站经常更改 CSS。在令牌文件头记录 URL 和日期。参考刷新时重新生成设计模式输出，比较十六进制颜色和字体变化。",
        "保持提示模块化：`tokens.md`、`components.md`、`pages.md`。添加[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)中的验证步骤。将令牌交给[Cursor](/blog/clone-website-with-cursor)或[GitHub Copilot](/blog/clone-website-with-github-copilot)，就像交接重建说明一样。",
        "现在打开 [LinkToPrompt](https://www.linktoprompt.com/) 或 [/#tool](/#tool) 生成设计系统提示。"
      ]
    }
  ],
  "faq": [
    {
      "question": "LinkToPrompt 生成哪些设计系统细节？",
      "answer": "设计模式生成结构化规范，通常包括概览（品牌个性、受众、设计风格）、明暗色彩令牌、排版角色、布局与间距、层次、形状、动效、语调/内容策略和组件样式说明——基于提取的公开 HTML 信号。"
    },
    {
      "question": "如何用 AI 复制网站颜色和字体？",
      "answer": "将公开 URL 粘贴到 LinkToPrompt 的复制设计模式，编辑设计系统块为你的令牌名称，可选附加整页截图，然后让 Tailwind、CSS 变量或纯 HTML/CSS 工具先实现令牌，再实现组件。"
    },
    {
      "question": "设计模式能看到 JavaScript 主题的计算 CSS 吗？",
      "answer": "不能。它基于初始 HTML 和可用样式，无需完整浏览器执行。复杂主题可能需要手动在提示中添加 DevTools 备注。"
    },
    {
      "question": "LinkToPrompt 会同时提供设计提示和截图吗？",
      "answer": "会。设计模式从公开 HTML 生成 AI 准备的文本提示，截图成功时会附加整页截图。截图失败时，文本提示依然有效。"
    },
    {
      "question": "设计提示能用于纯 HTML 和 CSS 吗？",
      "answer": "可以。将设计块映射到 CSS 自定义属性和语义 HTML。静态栈头部请参见 URL 转 HTML & CSS 提示指南，配合相同导出使用。"
    },
    {
      "question": "提取的颜色会完全匹配生产环境吗？",
      "answer": "不一定。抗锯齿、图像叠加和缺失样式表会导致漂移。将提取结果作为起点，并在目标背景上验证。"
    },
    {
      "question": "我应该结合设计模式和重建模式吗？",
      "answer": "对于完整页面复刻，建议结合使用。设计模式负责外观和令牌；重建模式负责区块结构和行动号召。"
    },
    {
      "question": "LinkToPrompt 会保存我的设计提示吗？",
      "answer": "设计上不会在服务器端存储 URL 或生成结果。请将令牌保存在你的代码库或设计工具中。"
    }
  ]
};

export default translation;
