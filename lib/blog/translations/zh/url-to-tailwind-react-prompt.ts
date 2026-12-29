import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "网站 URL 转 React & Tailwind 代码（AI 提示 + 截图）",
  "description": "将任何公开网站 URL 转换为 React / Next.js + Tailwind CSS，生成 AI 准备好的提示文本及可选的全页截图——然后粘贴到 Cursor、v0、Lovable、Bolt、ChatGPT 或 Claude 中。",
  "readingTime": "11 分钟",
  "sections": [
    {
      "heading": "简短回答：URL → React + Tailwind 提示（+ 截图）",
      "paragraphs": [
        "要将**公开网站 URL 转换为 React / Next.js + Tailwind CSS**，请将 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或[首页工具](/#tool)）中。你将获得一个 AI 准备好的**文本提示**，它冻结了公共 HTML 中的结构、标签和布局线索，以及一个**可选的全页截图**。将两者粘贴到 Cursor、v0、Lovable、Bolt、ChatGPT 或 Claude 中，要求生成**React + Tailwind** 重建——包括组件、实用类和模拟数据，而不是模糊的“用 Tailwind 制作这个”。",
        "当你主要需要颜色、字体角色和间距节奏时，使用**复制设计**。当你需要区块顺序、CTA 和组件区域时，使用**重建此网页应用**。如果截图不可用，**文本提示仍然有效**。",
        "设计令牌重点：[用 AI 复制网站颜色和字体](/blog/copy-website-design-system-ai)。构建者交接：[Lovable.dev 到 Next.js](/blog/lovable-to-nextjs-prompt)。规范纪律：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。Copilot 代理路径：[用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。更多指南请浏览[博客](/blog)。"
      ]
    },
    {
      "heading": "为什么“将此 URL 转为 Tailwind”没有冻结简报会失败",
      "paragraphs": [
        "大多数编码工具无法在聊天过程中可靠地抓取实时页面。仅凭 URL 或“将此网站转为 React + Tailwind”会生成通用卡片网格、虚构的统计数据和忽略参考层级的类名。LinkToPrompt 导出冻结了**公共 HTML 实际显示的内容**——导航标签、区块顺序、按钮动词——这样你的技术栈行（“Next.js App Router, TypeScript, Tailwind CSS”）才有具体映射。",
        "可选的全页截图为视觉权重提供依据：密集与通透、卡片与开放布局、主视觉裁剪。将文本（标签和层级）与图像（间距和外观）配对。LinkToPrompt 的端到端工作原理：[工作原理](/how-it-works)。",
        "诚实的限制：LinkToPrompt 仅读取**公共 HTML**，不会完全运行重度 JavaScript 应用；不会在服务器端存储 URL、提示或截图；OpenAI 处理提取内容以生成文本提示；截图不会由 LinkToPrompt 发送给 OpenAI。"
      ],
      "bullets": [
        "每个首次 React + Tailwind 传递对应一个公开 URL / 一个屏幕",
        "编辑后的 LinkToPrompt markdown 作为证据；你的技术栈置顶",
        "可选的全页截图用于间距和视觉权重",
        "发布前请替换第三方标志、商标和独特品牌元素"
      ]
    },
    {
      "heading": "逐步操作：公开 URL → React + Tailwind 提示 + 截图",
      "paragraphs": [
        "**1. 选择一个公开屏幕。** 优先选择营销、文档或落地页 URL，其中标题和 CTA 出现在初始 HTML 中。重度客户端渲染的壳可能提取内容较少。",
        "**2. 在 LinkToPrompt 生成。** 打开 [/#tool](/#tool)。模式：选择**重建此网页应用**以获取区域和 CTA，和/或**复制设计**以获取你将表达为 Tailwind 令牌或 CSS 变量的颜色/字体角色。目标：**Cursor**、**v0**、**Lovable**、**Bolt**、**ChatGPT**、**Claude**或**通用**。保持可选截图开启。",
        "**3. 编辑成 React + Tailwind 简报。** 在前面添加技术栈行：“Next.js App Router, TypeScript, Tailwind CSS v4（或你的版本），pnpm。” 标明文件边界（`app/page.tsx`、`components/hero.tsx`）。列出**非目标**（无认证，仅模拟数据）。截图出现时下载。",
        "**4. 粘贴到你的 AI 工具。** 当工具支持图片时附加截图。先请求简短的组件方案，再请求实现。用检查清单迭代（“H1 字符串与提示匹配”、“主 CTA 动词未变”、“实用类符合间距说明”），而非“做得更漂亮”。"
      ]
    },
    {
      "heading": "React + Tailwind 的重建模式 vs 设计模式",
      "paragraphs": [
        "**重建**锁定区块顺序、嵌套区域和 CTA 字符串——适合你将每个区块映射为 React 组件时使用。**设计**列出颜色、字体角色、圆角和间距节奏——适合你在编码 UI 前定义 Tailwind 主题令牌或 `@theme` 变量时使用。",
        "许多团队将两者合并到一个 `references/page-spec.md` 文件中：重建内容放“IA”部分，设计内容放“令牌”部分，然后加一行技术栈头。若只需一个区块（导航栏或主视觉），可先用[用 AI 复制任意网站的 UI 区块](/blog/copy-ui-section-from-website-ai)切割出来。"
      ]
    },
    {
      "heading": "在各工具中配对文本提示与截图",
      "paragraphs": [
        "**Cursor：** 保存 `references/page-spec.md` 和 `references/page.png`，@提及两者，要求 Tailwind 实用类（或令牌类）和命名组件。验收时对照提示标签。",
        "**v0：** 粘贴简短技术栈行 + 精简的重建/设计块；附加图片；请求一个可直接放入 Next.js 仓库的单屏导出。",
        "**Lovable / Bolt：** 以“单屏，React + Tailwind 风格实用 UI，仅模拟数据”为主导。截图可用时附加。后续将预览移入 App Router：[Lovable.dev 到 Next.js](/blog/lovable-to-nextjs-prompt)。",
        "**ChatGPT / Claude：** 粘贴清理后的 markdown；聊天支持图片时附加截图。先请求组件树 + Tailwind 类策略，再请求完整文件。规范停止条件：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。"
      ]
    },
    {
      "heading": "发布重建前的注意事项",
      "paragraphs": [
        "提取仅限**公共 HTML**——SPA 和认证应用可能导致简报内容较少；请手动补充缺失区域。发布前务必**替换第三方文案和品牌**。**截图为可选项**；捕获失败时不要阻塞流程。",
        "不要虚构推荐语、指标或奖项。参考站点变更时，优先重新从 LinkToPrompt 生成，而非堆叠矛盾的聊天内容。更多代理交接：[用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。现在打开 [LinkToPrompt](https://www.linktoprompt.com/) 或 [/#tool](/#tool) 生成 React + Tailwind 提示。"
      ]
    }
  ],
  "faq": [
    {
      "question": "如何用 AI 将网站 URL 转换为 React 和 Tailwind？",
      "answer": "将公开 URL 粘贴到 LinkToPrompt，生成重建和/或设计提示及可选全页截图，前置你的 Next.js + Tailwind 技术栈和文件边界，然后粘贴到 Cursor、v0、Lovable、Bolt、ChatGPT 或 Claude 中，依据标签检查清单迭代。"
    },
    {
      "question": "我应该用重建还是复制设计来生成 Tailwind 代码？",
      "answer": "重建适用于区块顺序、组件和 CTA。复制设计适用于颜色、字体角色和你将映射为 Tailwind 主题令牌的间距。许多团队将两者合并到一个参考文件中。"
    },
    {
      "question": "生成 React + Tailwind 代码需要全页截图吗？",
      "answer": "不需要。文本提示仅基于公共 HTML 生成。可选截图有助于把握间距和视觉权重。截图捕获失败时，继续使用文本提示即可。"
    },
    {
      "question": "这方法适用于重度 JavaScript SPA 吗？",
      "answer": "LinkToPrompt 读取公共 HTML，不会完全执行页面 JavaScript，因此 SPA 可能提取内容较少。建议选择更静态的公开 URL，或在提示前手动补充缺失区域。"
    },
    {
      "question": "我可以带着参考站点的品牌发布重建的 UI 吗？",
      "answer": "不可以。该流程用于结构和层级参考，适合你自己的项目或学习。除非获得许可，否则请替换所有标志、商标和独特品牌资产。"
    }
  ]
};

export default translation;
