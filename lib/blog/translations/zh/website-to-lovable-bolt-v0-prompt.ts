import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "网站到 Lovable、Bolt 或 v0 提示词（+ 截图）",
  "description": "将任意公开网站 URL 转为 Lovable、Bolt.new 或 v0 重建提示词，并可选附整页截图——粘贴到构建器即可。免费，无需登录。",
  "readingTime": "11 分钟",
  "sections": [
    {
      "heading": "TL;DR: 网站 URL → Lovable / Bolt.new / v0 提示 + 截图",
      "paragraphs": [
        "**TL;DR —** 一个 **网站到 Lovable**、**Bolt.new** 或 **v0** 的提示开始方式相同：将公共 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或 [主页工具](/#tool)），选择 **重建**（或 **设计**），设置目标工具，然后复制 AI 准备好的 markdown 以及 **可选的全页截图**。可用于着陆页、应用外壳、仪表板或商店页面。一句“克隆这个 SaaS 着陆页”的请求让构建者猜测；一个冻结的 **网站到提示** 简报锁定了公共 HTML 实际显示的内容。如果图像不可用，**文本提示仍然有效**。",
        "保持可选的全页截图并下载，以便在构建器接受图像时附加在文本旁边——或者使用浏览器工具捕获，如 [免费截图我的网站](/blog/full-page-website-screenshot-free)。",
        "更喜欢在 Figma 中进行设计/线框交接，而不是代码构建器？请参见 [网站 URL 到 Figma 提示](/blog/website-to-figma-prompt)。更广泛的多工具 UI 手册：[使用 AI 克隆网页应用 UI](/blog/clone-web-app-ui-with-ai)。着陆页专注的 URL 交接：[从 URL 获取着陆页提示](/blog/landing-page-prompt-from-url)。",
        "将现有的 Lovable、Bolt 或 v0 预览转换为 Next.js App Router 仓库？请使用专门的 [Lovable.dev 到 Next.js 转换提示](/blog/lovable-to-nextjs-prompt) 指南——而不是这篇构建器粘贴文章。",
        "工具特定的深入探讨：[使用 Bolt.new 克隆网站](/blog/clone-website-with-bolt)；[使用 Lovable 克隆网站](/blog/clone-website-with-lovable)；[使用 v0 克隆网站](/blog/clone-website-with-v0)。产品规格优先：[网站到 PRD](/blog/website-to-prd-prompt)。商店页面：[使用 Bolt 或 Lovable 重建在线商店](/blog/rebuild-online-store-bolt-lovable)。一个乐队：[复制 UI 部分](/blog/copy-ui-section-from-website-ai)。Cursor 路径：[使用 Cursor 克隆网站](/blog/clone-website-with-cursor)。更多内容请访问 [博客](/blog)。"
      ]
    },
    {
      "heading": "步骤 1：生成提示（和可选截图）",
      "paragraphs": [
        "打开 [/#tool](/#tool)。粘贴一个 **公共 http(s) URL**，其中重要的文案和布局出现在初始 HTML 中——营销页面和文档通常比重渲染的外壳效果更好。",
        "当您想要结构、区域和 CTA 时，选择模式 **重建这个网页应用**。当您主要需要颜色、字体和间距提示时，选择 **复制设计**。将目标工具设置为 **Lovable**、**Bolt** 或 **v0**，以便框架文本与该构建器匹配。如果您计划附加视觉参考，请保持可选截图启用。",
        "生成后，浏览 markdown：修正产品名称，删除嘈杂的页脚/法律信息，并在需要时添加一行堆栈（“React + Tailwind”，“保持布局桌面优先”）。当截图出现时下载它。如果图像失败，**文本提示仍然有效**——生成不依赖于截图。"
      ],
      "bullets": [
        "每次传递一个公共参考 URL",
        "在生成之前将目标工具设置为 Lovable、Bolt 或 v0",
        "在粘贴到构建器之前编辑 markdown",
        "截图是可选的；文本提示是核心交付物"
      ]
    },
    {
      "heading": "步骤 2：粘贴到 Lovable 中的内容",
      "paragraphs": [
        "在 Lovable 的聊天中，将 **编辑后的 LinkToPrompt 导出** 粘贴为第一条消息。以一句话目标开头：“将这个单屏重建为带有模拟数据的演示；不需要身份验证。”然后粘贴完整的 markdown 块。",
        "如果 Lovable 在您的会话中接受图像，请在 **同一** 回合中附加下载的全页截图。告诉它：使用文本作为确切字符串和部分顺序；使用图像作为间距和视觉权重；不要编造定价、推荐或提示中没有的指标。",
        "将第一次请求的范围缩小：一个着陆页或一个应用屏幕。请 Lovable 在编写代码之前列出它将构建的部分，然后确认。跟进差异（“Hero H1 必须与提示字符串匹配”，“功能网格是三张卡片，而不是四张”），而不是“让它更接近”。"
      ]
    },
    {
      "heading": "步骤 3：粘贴到 Bolt 中的内容",
      "paragraphs": [
        "当提示看起来像 **产品简报** 时，Bolt 工作得很好：屏幕名称、用户目标、字段和主要操作。保留 LinkToPrompt 重建主体，然后在前面添加两行简短的内容：您想要的堆栈和明确的非目标（无支付，无实时 API，仅模拟行）。",
        "将清理后的提示粘贴到 Bolt 的构建器聊天中。当 UI 允许图像时附加截图；否则，将捕获中的两个视觉笔记复制到要点中（内容宽度感觉、卡片密度、英雄裁剪）。",
        "在第一次生成后，将导航标签和 CTA 动词与提示进行比较。回复时提供不匹配的检查清单，而不是完全重写。为了设计令牌的润色，从同一 URL 生成一个简短的设计模式摘录，并仅粘贴令牌部分——请参见 [使用 AI 复制网站的设计系统](/blog/copy-website-design-system-ai)。"
      ]
    },
    {
      "heading": "步骤 4：粘贴到 v0 中的内容",
      "paragraphs": [
        "v0 通常在 **组件大小** 的提示上表现出色。首先将 LinkToPrompt 导出修剪到您关心的部分——英雄、功能网格、定价条——而不是将长的多页内容一次性粘贴到一条消息中。",
        "将设计令牌放在顶部（如果存在，主颜色十六进制、字体系列、边框半径）。粘贴到 v0 中，如果可用，附加截图，并请求一个与文本中部分顺序匹配的单个 React 页面或组件组。",
        "将 v0 视为布局加速器：将代码导出到您的仓库，然后在本地修复响应间隙和可访问性。使用本地预览截图和原始提示进行迭代——而不是在讨论中要求 v0 “打开” 竞争对手的实时 URL。"
      ]
    },
    {
      "heading": "构建者遵循的示例提示结构",
      "paragraphs": [
        "在您粘贴到 Lovable、Bolt 或 v0 之前，将 LinkToPrompt 导出整理成构建者可以执行的简短简报。一个可靠的框架看起来像这样："
      ],
      "bullets": [
        "目标：一句话（“将这个单一营销屏幕重建为带有模拟数据的演示”）",
        "堆栈：React + Tailwind（或构建器默认的其他内容），无身份验证，无实时 API",
        "非目标：支付、管理、超出提示列表的多页面导航",
        "参考：清理后的 LinkToPrompt markdown（部分、CTA、标签）",
        "视觉：在 UI 接受图像时附加可选的全页截图",
        "接受标准：H1 匹配，CTA 动词匹配，部分顺序匹配，无编造统计数据"
      ]
    },
    {
      "heading": "在不失去参考的情况下迭代的技巧",
      "paragraphs": [
        "将清理后的 markdown 保存在文件中 (`reference.md`)，以便每次后续引用相同的真实来源。当构建器偏离时，仅粘贴不匹配的部分——而不是再次粘贴整个文档——并引用接受标准：“主要 CTA 标签与提示匹配”，“侧边栏在重建部分列出五个项目。”",
        "将 **结构** 传递与 **视觉** 传递分开。首先匹配标题、CTA 和卡片数量；然后根据截图调整间距和颜色。在每条消息中混合这两者会邀请模型重写有效布局。",
        "诚实的限制：LinkToPrompt 读取公共 HTML，无法完全运行 JavaScript 重的应用程序；它不会在服务器端存储您的 URL、提示或截图；OpenAI 处理提取的内容以生成文本提示，而截图不会通过 LinkToPrompt 发送给 OpenAI。有关粘贴后的通用工程检查清单，请使用 [AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。"
      ],
      "bullets": [
        "每次生成一个屏幕（如果可能）",
        "先结构，再润色",
        "检查清单回复胜过模糊的“让它更好”",
        "在发布副本之前验证提示中的事实"
      ]
    },
    {
      "heading": "相关工作流程",
      "paragraphs": [
        "专用构建器路径：[使用 Bolt.new 克隆网站](/blog/clone-website-with-bolt)，[使用 Lovable 克隆网站](/blog/clone-website-with-lovable)，[使用 v0 克隆网站](/blog/clone-website-with-v0)，[使用 Base44 克隆网站](/blog/clone-website-with-base44)。构建一个商店或产品网格？请参见 [使用 Bolt 或 Lovable 重建在线商店](/blog/rebuild-online-store-bolt-lovable)。在本地代理中构建？请参见 [如何使用 Cursor 克隆网站](/blog/clone-website-with-cursor)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[Claude Code](/blog/clone-website-with-claude-code)、[Windsurf 或 Replit Agent](/blog/clone-website-with-windsurf-replit-agent) 或 [Gemini / Google AI Studio](/blog/clone-website-with-gemini)。将 Lovable/Bolt/v0 应用导出到 Next.js App Router？请参见 [Lovable.dev 到 Next.js：AI 提示工作流程](/blog/lovable-to-nextjs-prompt)。",
        "Figma / 线框路径：[网站 URL 到 Figma 提示](/blog/website-to-figma-prompt)。多工具 UI 克隆：[使用 AI 复制任何 UI](/blog/clone-web-app-ui-with-ai)。可重用框架：[网页应用克隆提示模板](/blog/web-app-clone-prompt-template)。规格检查清单：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。免费捕获：[全页网站截图](/blog/full-page-website-screenshot-free)。浏览 [博客](/blog)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "LinkToPrompt 能从网站生成 Bolt.new 或 Lovable AI 构建器提示吗？",
      "answer": "可以。粘贴一个公共 URL，将目标工具设置为 Lovable、Bolt 或 v0，然后复制 AI 准备好的 markdown（加上可选的全页截图）。相同的清理文本可以粘贴到任一三种构建器中。"
    },
    {
      "question": "这是 Bolt.new / Lovable AI 商店构建器提示吗？",
      "answer": "可以。对公共商店、集合或产品 URL 使用重建模式，然后将其粘贴到 Bolt 或 Lovable 中，使用模拟产品且不进行实时结账。有关商店专注的检查清单，请参见本文链接的在线商店指南。"
    },
    {
      "question": "我需要截图用于 Lovable、Bolt 或 v0 吗？",
      "answer": "不需要。文本提示可以单独生成。全页截图是可选的视觉基础。如果截图不可用，请继续使用文本提示，并自行记录任何视觉未知。"
    },
    {
      "question": "我如何将 Lovable.dev 应用转换为 Next.js 转换提示？",
      "answer": "该流程在 Lovable.dev 到 Next.js 转换提示指南中：从公共预览 URL 生成重建简报，然后将其粘贴到 Cursor（或其他代理）中，并请求一个 App Router 骨架。本文涵盖粘贴到 Lovable、Bolt 或 v0 的内容——而不是 Next.js 导出路径。"
    },
    {
      "question": "我应该对这些工具使用重建模式还是设计模式？",
      "answer": "当您想要部分结构、CTA 和组件区域时使用重建。当您主要需要颜色、字体和间距时使用设计。许多工作流程首先运行重建，然后粘贴短的设计摘录以获取令牌。"
    },
    {
      "question": "Lovable、Bolt 或 v0 会为我获取实时网站吗？",
      "answer": "不要依赖这一点。粘贴 LinkToPrompt markdown（并在可以时附加截图），以便构建器拥有一个冻结的页面形状简报，而不是一个裸露的 URL。"
    },
    {
      "question": "我可以将此工作流程用于商店或店面页面吗？",
      "answer": "可以，适用于单个公共产品列表、集合或商店着陆页，其中文案出现在 HTML 中。将第一次传递的范围限制为一个屏幕，使用提示中的模拟产品和价格，并跳过实时结账。有关 Bolt 和 Lovable 商店提示的专用在线商店指南，请参见。"
    },
    {
      "question": "这与克隆竞争对手的像素完美相同吗？",
      "answer": "不。这一工作流程为使用您自己的产品身份重建提供了规范帮助。版权、商标和商业外观仍适用于独特设计。除非您获得许可，否则请使用参考进行学习和原型设计。"
    },
    {
      "question": "如果 Bolt.new 或 Lovable 编造推荐或指标怎么办？",
      "answer": "回复时提供检查清单：删除 LinkToPrompt 文本中没有的任何统计数据、奖项或引用。更倾向于“匹配提示字符串”而不是“让它更具说服力”。"
    }
  ]
};

export default translation;
