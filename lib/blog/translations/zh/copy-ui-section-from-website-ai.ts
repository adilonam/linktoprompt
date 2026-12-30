import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "用 AI 从网站复制任意 UI（+ 截图）",
  description:
    "从网站复制任意 UI：粘贴公开 URL 获取区块 AI 提示词及可选全页截图。免费；截图失败时文本仍可用。",
  "readingTime": "11 分钟",
  "sections": [
    {
      "heading": "TL;DR：复制任何 UI / 在线复制 UI 部分——提示 + 可选截图",
      "paragraphs": [
        "**TL;DR —** 要**复制任何 UI**或**在线复制 UI 部分**而不重建整个页面，只需将公共 URL 粘贴到[LinkToPrompt](https://www.linktoprompt.com/en)（或[/#tool](/#tool)），生成 AI 准备好的文本提示和可选的整页截图，然后告诉 Cursor、v0、Lovable 或 Bolt 实现哪个区域——导航栏、主视觉、定价、页脚、功能网格或常见问题——以及忽略哪些内容。免费，无需登录。如果截图失败，**文本提示仍然有效**。 若要整页重设计，请看：[从 URL 进行 AI 网站重设计](/blog/redesign-website-with-ai-prompt)。",
        "这不同于全屏的**Web 应用克隆**或整个**着陆页重建**。那些指南会同时冻结多个区域。这里你只冻结**一个组件边界**，因此模型输出的是可复用的部分，而不是庞大的页面草稿。",
        "整页克隆参考：[Web 应用克隆：用 AI 复制任何 UI](/blog/clone-web-app-ui-with-ai)。截图与文本简报对比：[仅截图 vs URL 转提示](/blog/screenshot-to-code-vs-url-to-prompt)。shadcn/ui + Tailwind 映射：[URL 转 shadcn/ui + Tailwind 提示](/blog/url-to-shadcn-tailwind-prompt)。提取基础：[如何将网站转为 AI 提示](/blog/turn-website-into-ai-prompt)。"
      ]
    },
    {
      "heading": "为什么分区范围的提示优于模糊的“复制任何 UI”大杂烩？",
      "paragraphs": [
        "模糊的“复制任何 UI”或“在线复制界面”请求通常会生成一整页虚构的卡片。分区范围的提示会明确**区域名称**，列出来自 LinkToPrompt 导出的**标签和结构**，并说明**非目标**（无页脚、无认证、无第二个 CTA 区域）。",
        "像 v0 和 Lovable 这样的构建器对组件大小的简报响应更好。Cursor 和 Bolt 可以处理更大规格，但每次一个部分仍然更易审查且保持差异较小。",
        "诚实的产品限制：LinkToPrompt 读取**公共 HTML**，不会完全运行重度 JavaScript 应用，也不会在服务器端存储 URL、提示或截图。OpenAI 处理提取的文本内容；截图不会由 LinkToPrompt 发送给 OpenAI。"
      ],
      "bullets": [
        "每次提示只针对一个部分（导航栏**或**主视觉**或**定价，不是三者全）",
        "编辑后的 LinkToPrompt Markdown 作为证据；顶部注明你的技术栈/非目标",
        "可选的整页截图，仅用于该区域的间距/权重参考",
        "验收标准只涉及该部分的标签"
      ]
    },
    {
      "heading": "如何生成页面简报并切出一个 UI 区域？",
      "paragraphs": [
        "打开[/#tool](/#tool)。粘贴一个**公共 http(s) URL**。需要区域顺序、CTA 和类似字段标签时使用**Rebuild**，主要需要该区域的颜色/字体角色时使用**Design**。选择你接下来要粘贴的目标工具。",
        "生成后，下载出现的可选截图，然后**编辑 Markdown**：删除本次不克隆的区域。保留所选部分的标题、按钮标签和嵌套项。添加一行范围说明：“仅实现网站头部 / 粘性导航。忽略主视觉及以下内容。”",
        "如果导出内容较少因为该部分是客户端渲染，请根据截图或快速视觉检查自行标注缺失项——不要虚构竞品定价或用户评价。更多关于配对素材：[截图转提示](/blog/screenshot-to-prompt-website-rebuild)。"
      ]
    },
    {
      "heading": "导航栏 / 头部复制 UI 提示应包含什么？",
      "paragraphs": [
        "列出**Logo 处理方式**（文字标志或图片占位符）、**主导航标签顺序**、**工具链接**（登录、文档）和**主 CTA** 文本。说明导航栏是否粘性，移动端是否使用汉堡抽屉。",
        "非目标很重要：“无搜索，无语言切换，无超大菜单——仅平铺链接。”否则代理会添加你未要求的界面元素。",
        "在 Cursor 中，要求 `components/site-header.tsx`（或同等文件）和一个简短的模拟 `navItems` 数组。在 v0/Lovable/Bolt 中，将屏幕命名为“仅头部”，并将剪裁后的 LinkToPrompt 块粘贴在 `## Reference header` 标题下。"
      ],
      "bullets": [
        "导出中的精确导航标签字符串",
        "桌面与移动端行为各一句说明",
        "CTA 按钮标签及其轮廓或实心样式",
        "标签和顺序匹配后停止，随后调整间距"
      ]
    },
    {
      "heading": "如何用 AI 复制主视觉、定价表或页脚？",
      "paragraphs": [
        "**主视觉：** 重述清理后的导出中的**H1、子标题、主 CTA、次 CTA**。描述视觉锚点类型（产品图、插画、抽象面板）——不要说“右侧漂亮图片”。说明内容宽度和堆叠方式：“`lg` 下两栏，移动端堆叠；CTA 行在子标题下方。”",
        "**定价：** 列举方案名称、显示的价格字符串（或标记为占位符以便重写）、功能行，以及哪个方案被突出显示。禁止虚构折扣、“最受欢迎”徽章或虚假评价数，除非它们出现在你编辑后的提示中。",
        "**页脚：** 按标题分组链接列，注明是否有新闻订阅字段和社交图标占位符。限制列数，避免代理虚构站点地图深度。",
        "对于令牌级别的颜色/字体，附加简短的 Design 模式摘录，或参见[用 AI 复制网站颜色和字体](/blog/copy-website-design-system-ai)。完整转换着陆页参考：[AI 编码工具的着陆页提示](/blog/rebuild-landing-page-prompt)。"
      ]
    },
    {
      "heading": "如何将内容粘贴到 Cursor、v0、Lovable 或 Bolt？",
      "paragraphs": [
        "**Cursor：** 将剪裁后的部分保存为 `docs/reference-header.md`（或 hero/pricing/footer），@提及它，并请求一个文件边界。通过标签清单迭代，而不是“让它更漂亮”。Cursor 专用习惯：[如何用 Cursor 克隆网站](/blog/clone-website-with-cursor)。",
        "**v0：** 粘贴简短的技术栈行 + 单部分参考。若间距漂移，重新运行并附带截图裁剪说明。",
        "**Lovable / Bolt：** 将部分框定为命名的屏幕区域，仅带模拟数据。若只需 UI，禁用认证/计费模板。完整页面构建路径：[网站到 Lovable、Bolt & v0 提示](/blog/website-to-lovable-bolt-v0-prompt)。",
        "跨工具，添加来自[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)的停止条件，防止代理扩展到邻近部分。"
      ]
    },
    {
      "heading": "相关工作流程",
      "paragraphs": [
        "需要整屏而非单一区域？参见[Web 应用克隆：用 AI 复制任何 UI](/blog/clone-web-app-ui-with-ai)或填充式[Web 应用克隆提示模板](/blog/web-app-clone-prompt-template)。偏好 shadcn/ui 原语？参见[URL 转 shadcn/ui + Tailwind 提示](/blog/url-to-shadcn-tailwind-prompt)。偏好先有产品规格再做 UI？参见[网站到 PRD](/blog/website-to-prd-prompt)。",
        "比较仅图片与 HTML 简报：[仅截图 vs URL 转提示](/blog/screenshot-to-code-vs-url-to-prompt)。代理交接：[v0](/blog/clone-website-with-v0)、[Cursor](/blog/clone-website-with-cursor)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[Claude Code](/blog/clone-website-with-claude-code)。免费截图：[截图我的网站 / 整页捕获](/blog/full-page-website-screenshot-free)。浏览[博客](/blog)，或打开[LinkToPrompt](https://www.linktoprompt.com/en)立即生成部分提示。"
      ]
    }
  ],
  "faq": [
    {
      "question": "如何用 AI 复制网站上的任何 UI 部分？",
      "answer": "将公共 URL 粘贴到 LinkToPrompt，生成 AI 准备好的文本提示和可选的整页截图，删除所有不重建的部分，将剪裁后的简报粘贴到 Cursor、v0、Lovable 或 Bolt，并明确指示“仅实现此区域”。有截图时附上以便视觉参考。"
    },
    {
      "question": "这里的“复制 UI”或“在线复制界面”是什么意思？",
      "answer": "指的是从公共网站 URL 生成一个分区范围的 AI 提示——导航栏、主视觉、定价、页脚或类似部分——然后在你自己的技术栈中重建该区域。它不是一键像素克隆，也不赋予使用他人品牌资产的权利。"
    },
    {
      "question": "什么是 LinkToPrompt？",
      "answer": "LinkToPrompt 是一个免费网页工具，可将任何公共网站 URL 转换为 AI 准备好的文本提示（通常包含结构化设计系统细节）和可选的整页截图。无需登录，也不在服务器端存储 URL、提示或截图。"
    },
    {
      "question": "我可以单独复制导航栏、主视觉、定价表或页脚吗？",
      "answer": "可以。每个部分作为独立的提示传递，拥有自己的验收标准。首次消息中混合多个区域通常会生成整页草稿，且审查较慢。"
    },
    {
      "question": "LinkToPrompt 会同时提供部分的提示和截图吗？",
      "answer": "LinkToPrompt 始终从公共 HTML 返回 AI 准备好的文本提示。整页截图是可选的，截图成功时显示在提示旁边——你从中切出一个部分。如果截图失败，文本提示仍然有效。"
    },
    {
      "question": "这和“复制任何 UI”整套 Web 应用一样吗？",
      "answer": "不是。整套应用或全屏克隆在 Web 应用克隆指南中介绍。本文针对一次一个组件或页面区域，确保你得到一个可复用的部分，而非整个布局。"
    },
    {
      "question": "如果该部分在 HTML 提取中缺失怎么办？",
      "answer": "JavaScript 重度渲染的部分可能不会出现在初始 HTML 中。建议使用更静态的公共 URL，或在提示编码工具前手动列出截图中可见的标签。"
    },
    {
      "question": "LinkToPrompt 这个工作流程是免费的吗？",
      "answer": "是的。你可以在首页工具粘贴公共 URL，无需账户。每个 IP 有速率限制；产品不在服务器端存储你的 URL、提示或截图。"
    }
  ]
};

export default translation;
