import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Web App Clone Prompt: 使用 AI 复制任何 UI",
  "description": "Web 应用克隆/网站克隆提示：将公共 URL 转换为重建简报，并附带可选的屏幕截图，适用于 Cursor、v0、Lovable 或 Bolt。免费。",
  "readingTime": "12 分钟",
  "sections": [
    {
      "heading": "TL;DR：什么是 Web 应用克隆/网站克隆提示？",
      "paragraphs": [
        "**TL;DR —** 使用 AI 进行的 **Web 应用克隆**（或**网站克隆提示**）首先将公共 URL 转换为固定的重建简报——加上可选的**全页屏幕截图**——然后将其粘贴到 Cursor、GitHub Copilot、v0、Lovable 或 Bolt 中。在**重建**模式下使用 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool)。模糊的“让它看起来像这个应用”会失败，因为模型会发明通用的卡片；而**URL 到提示**则会固定结构、层级和标签。如果捕获失败，**文本提示仍然有效**。",
        "在粘贴之前编辑技术栈、非目标和标签。下载可选的屏幕截图，并在构建器接受图像时同时附加两者。品牌概述：[什么是 LinkToPrompt？](/blog/what-is-linktoprompt)。",
        "喜欢静态 HTML 和 CSS？请参阅 [URL 到 HTML 和 CSS 提示](/blog/url-to-html-css-prompt)。只需要令牌？请参阅 [使用 AI 复制网站颜色和设计令牌](/blog/copy-website-design-system-ai)。分段提取：[使用 AI 从任何网站复制 UI 部分](/blog/copy-ui-section-from-website-ai)。着陆页转换图：[从 URL 生成着陆页提示](/blog/landing-page-prompt-from-url)。"
      ],
      "bullets": [
        "粘贴一个公共 URL → 重建提示 + 可选的全页屏幕截图",
        "在粘贴到 AI 工具之前编辑标签、非目标和技术栈",
        "首先匹配层级；其次是颜色和阴影的润色",
        "在任何公开部署之前替换第三方品牌"
      ]
    },
    {
      "heading": "在提示之前如何准备参考资料？",
      "paragraphs": [
        "首先选择一个**单一屏幕**：仪表板主页、设置面板或引导步骤——而不是整个产品。LinkToPrompt 读取公共 HTML，不完全执行 JS 密集型外壳，因此请选择一个关键文本和结构出现在初始文档中的 URL。",
        "生成后，编辑提示：删除重复的导航项，修正产品命名，并标记可选区域。添加视口备注和技术栈（“React + Tailwind”、“纯 HTML/CSS”或您的框架）。明确列出**非目标**：无认证、无实时 API、使用模拟数据。",
        "为了在不完全重建深度的情况下实现视觉保真度，请从 [使用 AI 复制网站设计系统](/blog/copy-website-design-system-ai) 粘贴一个简短的令牌块。"
      ],
      "bullets": [
        "每次提示迭代一个屏幕",
        "提示中命名的模拟数据夹具",
        "明确的非目标（认证、计费、管理）",
        "编辑过的 Markdown，而非原始工具输出"
      ]
    },
    {
      "heading": "网站克隆提示如何根据 AI 工具而变化？",
      "paragraphs": [
        "**Cursor：** 定义文件边界（`components/sidebar.tsx`、`app/(dashboard)/page.tsx`、`lib/mock-data.ts`）。将 LinkToPrompt 重建块粘贴为 `reference spec`。在润色之前匹配层级。更完整的清单：[使用 Cursor 克隆网站](/blog/clone-website-with-cursor)。",
        "**v0：** 裁剪至英雄区、功能网格和一个小部件；将设计令牌放在顶部；附加屏幕截图。专用路径：[使用 v0 克隆网站](/blog/clone-website-with-v0)。",
        "**Lovable / Bolt：** 从 HTML 中提取产品语言——用户故事、字段和“屏幕：设置”区域。缩小数据库范围。并排比较：[网站到 Lovable、Bolt 或 v0](/blog/website-to-lovable-bolt-v0-prompt)。",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini：** 相同的固定 Markdown + 屏幕截图模式；请参阅“相关工作流程”下的工具特定指南。"
      ]
    },
    {
      "heading": "如何将 HTML 区域映射到组件？",
      "paragraphs": [
        "将重建输出视为**区域列表**：页眉、主要地标、侧边栏、重复卡片、表单集群。根据功能（`PricingCard`）而不是 DOM 深度命名组件。将每个按钮映射到一个意图：提交、导航、打开模态框。",
        "说明每个区域的数据依赖关系：“功能网格项是来自模拟数据的 `{ title, description, iconName }[]`。” 指定哪些字符串必须与参考资料完全匹配以进行质量保证。"
      ],
      "bullets": [
        "参考资料中每个视觉区域一个组件",
        "数据驱动部分的第一个提示中的 Props 接口",
        "静态 HTML 中不可见元素的行为备注",
        "质量保证关键标签的字符串保真度列表"
      ]
    },
    {
      "heading": "在宣布克隆完成之前应该检查什么？",
      "paragraphs": [
        "比较**信息架构**：相同的主导航数量、章节顺序和标题级别。注意是否存在虚构的**业务逻辑**——定价层级、虚假指标、合规徽章——并删除它们，除非您有意添加了虚构的免责声明。",
        "使用 [AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools) 明确停止条件。免费捕获：[免费网站缩略图和主页屏幕截图](/blog/full-page-website-screenshot-free)。App Router 交付：[HTML 到 Next.js 转换提示](/blog/url-to-nextjs-prompt)。"
      ]
    },
    {
      "heading": "哪些相关工作流程可以与 Web 应用克隆搭配使用？",
      "paragraphs": [
        "静态路径：[URL 到 HTML 和 CSS 提示](/blog/url-to-html-css-prompt)。令牌：[复制网站设计系统](/blog/copy-website-design-system-ai)。模板：[Web 应用克隆提示模板](/blog/web-app-clone-prompt-template)。首先进行逆向工程：[使用 AI 逆向工程网站](/blog/reverse-engineer-website-with-ai)。",
        "工具路径：[v0](/blog/clone-website-with-v0)、[Cursor](/blog/clone-website-with-cursor)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[Claude Code](/blog/clone-website-with-claude-code)、[Windsurf 或 Replit Agent](/blog/clone-website-with-windsurf-replit-agent)、[Gemini](/blog/clone-website-with-gemini)、[Lovable 到 Next.js](/blog/lovable-to-nextjs-prompt)。更多内容请访问 [博客](/blog)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "这里的“Web 应用克隆”或“网站克隆提示”是什么意思？",
      "answer": "它意味着将公共 URL 转换为重建提示，并附带可选的全页屏幕截图，然后将该固定的简报粘贴到 Cursor、Copilot、v0、Lovable 或 Bolt 中——而不是要求模型独立浏览实时网站。"
    },
    {
      "question": "如何使用 AI 和全页屏幕截图复制任何 UI？",
      "answer": "在重建模式下将公共 URL 粘贴到 LinkToPrompt 中，当可选的全页屏幕截图出现时下载它，将技术栈和非目标编辑到 Markdown 中，然后将两者粘贴到您的 AI 编码工具中。如果捕获失败，请继续使用文本提示。"
    },
    {
      "question": "我可以使用 AI 复制公共 Web 应用中的任何 UI 吗？",
      "answer": "您可以从公共 URL 生成结构化的重建提示，并将其用作规范辅助。LinkToPrompt 仅读取公共 HTML；独特的品牌、标志和受保护的资产仍然需要您自己替换，除非您拥有权利。"
    },
    {
      "question": "克隆其他网站的 UI 是否合法？",
      "answer": "公共 HTML 有助于您描述布局以供学习和原型设计。版权、商标和商业外观仍然适用于独特的设计。除非获得许可，否则请私下使用克隆进行练习或使用原始品牌。"
    },
    {
      "question": "为什么我的 JS 密集型应用提取效果不佳？",
      "answer": "LinkToPrompt 不运行完整的浏览器 JavaScript 环境。请使用静态营销 URL、文档页面，或为缺失区域添加手动复制内容。"
    },
    {
      "question": "对于 Web 应用克隆，我应该使用重建模式还是设计模式？",
      "answer": "重建模式用于组件结构和屏幕区域；设计模式用于令牌和视觉层级。许多团队会同时运行这两种模式，并将这些部分合并到一个主提示中。"
    },
    {
      "question": "我可以克隆到纯 HTML 和 CSS 而不是 React 吗？",
      "answer": "是的。使用相同的 LinkToPrompt 导出，并带有静态 HTML 和 CSS 技术栈标题。请参阅 URL 到 HTML 和 CSS 提示指南以获取复制粘贴模板。"
    },
    {
      "question": "LinkToPrompt 会同时提供提示和屏幕截图吗？",
      "answer": "是的。每次运行都会从公共 HTML 生成一个 AI 就绪的文本提示。全页屏幕截图是可选的，并在捕获成功时显示在提示旁边。如果屏幕截图失败，文本提示仍然有效。"
    }
  ]
};

export default translation;
