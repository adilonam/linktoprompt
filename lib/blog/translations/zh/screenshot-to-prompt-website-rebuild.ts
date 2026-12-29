import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "截图转提示词：将整页截图与 AI 文本配对",
  "description": "截图转提示词：将整页网站截图与 LinkToPrompt 的 AI 文本导出配对，支持 ChatGPT、Claude、Cursor、v0、Lovable 或 Bolt——即使图片失败，提示词依然有效。",
  "readingTime": "10 分钟",
  "sections": [
    {
      "heading": "文本提示词和截图回答不同的问题",
      "paragraphs": [
        "当你用 AI 重建网站时，**文本提示词**告诉模型页面内容和结构。**整页截图**则展示这些元素实际的视觉效果：间距、对齐、对比度和视觉权重，这些是 HTML 摘要通常无法体现的。",
        "将两者结合是“截图转提示词”和“网站截图转代码提示词”工作流程的实用方案。将公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com) 或使用[首页工具](/#tool)，你将获得基于页面公开 HTML 的 AI 准备文本提示词，以及可选的整页截图，下载后可在同一聊天或构建会话中附加。",
        "在选择仅图片还是优先 HTML 的简报时，可参考诚实对比 [仅截图 vs URL 转提示词](/blog/screenshot-to-code-vs-url-to-prompt)。关于免费截图选项——包括 Chrome/Firefox 内置功能与 URL 工作流——请见 [免费截图我的网站：整页截图 + AI 提示词](/blog/full-page-website-screenshot-free)。如果只想克隆一个导航栏、主视觉或定价区块，参考 [从网站复制任意 UI](/blog/copy-ui-section-from-website-ai)。本指南解释了每种产物的用途，LinkToPrompt 如何生成它们，以及如何将两者交给 ChatGPT、Claude、Cursor、v0、Lovable 或 Bolt，且不需凭空编造缺失细节。"
      ]
    },
    {
      "heading": "LinkToPrompt 从 URL 生成的内容",
      "paragraphs": [
        "你粘贴一个**公开 http(s) URL**。LinkToPrompt 会抓取页面 HTML（带有 SSRF 保护），提取有用信号，并利用 OpenAI 生成针对你的模式（重建、设计、上下文或自定义）和目标工具调优的精炼提示词。",
        "同时，当“包含可选截图”开启时，应用通过其服务器截图代理（由 saas-backend 截图 API 支持）请求整页截图。该图片显示在提示词旁边，可供下载。截图**不会**由 LinkToPrompt 发送给 OpenAI；只有提取的页面内容用于生成文本提示词。",
        "如果截图失败或不可用，**文本提示词依然有效**。生成过程不依赖截图。这种分离很重要：URL 转提示词是核心路径；截图是可选的视觉辅助。"
      ],
      "bullets": [
        "文本提示词：来自公开 HTML 的结构、文案、CTA 和布局线索",
        "截图：可选的整页预览，用于视觉定位",
        "无服务器端 URL、提示词或截图历史记录",
        "JavaScript 密集型应用可能提取有限；截图仍可帮助填补你手动标注的视觉空白"
      ]
    },
    {
      "heading": "为何两者结合胜过单独使用",
      "paragraphs": [
        "单独截图迫使模型进行**OCR 和猜测**：按钮标签、标题层级和表单字段都变成像素。模型常常编造间距系统或遗漏重复的卡片模式。单独文本提示词在字符串和区块顺序上表现强，但在密度、空白和“这个区块比那个更重”的感觉上较弱。",
        "结合使用时，文本提示词是**文字和结构的真实来源**，截图是**视觉效果的真实来源**。让模型遵循提示词中的 markdown 标签和区块顺序，并根据截图匹配视觉层级——不要凭空编造提示词中不存在的文案。",
        "想要更深入的提取流程但不依赖视觉角度，请参见 [如何将任意网站转为 AI 提示词](/blog/turn-website-into-ai-prompt)。在拥有两种产物后，针对编码工具的框架请参考 [如何用 AI 克隆网页应用 UI](/blog/clone-web-app-ui-with-ai)。"
      ]
    },
    {
      "heading": "逐步操作：URL 转提示词 + 截图",
      "paragraphs": [
        "打开 [/#tool](/#tool)，粘贴公开参考 URL，选择**重建**（如果主要需要令牌则选设计），选择目标工具，保持可选截图开启。生成。",
        "先浏览 markdown：修正产品名，删除嘈杂的导航/页脚，添加技术栈限制（“Next.js App Router，Tailwind”）。截图 JPEG 出现后下载。",
        "在你的 AI 构建器中粘贴编辑后的提示词，然后在产品支持图片的情况下，在**同一轮**消息中附加或粘贴截图。明确告诉模型：“用文本获取准确字符串和结构；用图片获取间距、对齐和视觉权重。不要编造价格或用户评价。”",
        "着陆页重建可在此组合基础上加上转化映射——见 [如何写好提示词重建着陆页](/blog/rebuild-landing-page-prompt)。"
      ],
      "bullets": [
        "附加图片前先编辑文本提示词",
        "每次会话尽量只用一张参考截图",
        "在文本块中声明非目标（无认证，仅模拟数据）",
        "截图缺失时，继续用文本并自行标注视觉未知"
      ]
    },
    {
      "heading": "如何在各 AI 构建器中同时附加两者",
      "paragraphs": [
        "**ChatGPT 和 Claude：** 粘贴提示词，然后在同一消息中上传或粘贴下载的截图。具备视觉能力的聊天会用图片处理布局，文本保持标签准确。选择 ChatGPT 或 Claude 作为目标时，LinkToPrompt 会提示此操作。",
        "**Cursor：** 将清理后的提示词保存为仓库文件（例如 `reference-page.md`），将截图放入 `references/` 文件夹。在代理消息中提及两者（`@reference-page.md` 加图片）。先请求结构，再针对截图进行视觉润色。想要 Cursor 优先的端到端流程，请见 [如何用 Cursor 克隆网站](/blog/clone-website-with-cursor)。",
        "**v0、Lovable 和 Bolt：** 将重建或设计提示词粘贴到构建器聊天中，然后如果界面支持图片，附加截图。如果你的计划中构建器仅支持文本，仍使用文本提示词，并在简短的项目符号列表中描述一两个截图中的视觉线索（最大内容宽度、卡片间距感、主视觉裁剪）。构建器逐个粘贴清单见 [从任意网站生成 Lovable、Bolt & v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。将完成的预览移入 Next.js？见 [Lovable.dev 到 Next.js：AI 提示词工作流](/blog/lovable-to-nextjs-prompt)。",
        "跨工具，优先使用同时引用两者的**验收标准**：“H1 与提示词字符串匹配”，“主视觉堆叠与桌面截图一致”。此类清单风格在 [AI 编码工具的提示词工程](/blog/prompt-engineering-ai-coding-tools) 中有扩展。喜欢先拆解结构再附图？见 [如何用 AI 逆向工程网站](/blog/reverse-engineer-website-with-ai)。"
      ]
    },
    {
      "heading": "截图最有用和不太有用的情况",
      "paragraphs": [
        "当页面**视觉密集**时，截图很有帮助：重叠层、非典型网格、紧凑字体比例或提取只能部分捕捉的品牌色彩。它们也有助于公开 HTML 薄弱但渲染后的营销页面仍清晰可见布局的情况。",
        "对于长文档页面，模型主要需要标题和正文，或截图失败时，截图帮助较少。此时依赖文本提示词并添加个人备注。LinkToPrompt 仅读取公开 HTML，不完全运行 JavaScript 密集型应用，因此两种产物都不是完美的实时浏览器克隆。",
        "切勿将截图视为复制独特品牌或受保护资产的许可。两者组合是**规范辅助**，用于用你自己的产品身份重建，除非你拥有参考的使用权。更多代理交接内容见[博客](/blog)，包括 [GitHub Copilot](/blog/clone-website-with-github-copilot)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "LinkToPrompt 中“截图转提示词”是什么意思？",
      "answer": "它指的是将整页截图与从公开 URL 生成的文本提示词一起使用。LinkToPrompt 通过抓取 HTML 并调用 OpenAI 创建文本提示词，同时可显示可选截图供你下载并在 AI 构建器中附加。"
    },
    {
      "question": "文本提示词工作是否必须依赖截图？",
      "answer": "不必。文本提示词是独立生成的。如果截图后端不可用或你关闭该选项，仍然会获得 AI 准备的提示词。"
    },
    {
      "question": "LinkToPrompt 会将截图发送给 OpenAI 吗？",
      "answer": "不会。OpenAI 只处理提取的页面内容来生成文本提示词。截图通过独立服务器代理捕获，LinkToPrompt 不会将其发送给 OpenAI。"
    },
    {
      "question": "我能仅凭截图重建网站吗？",
      "answer": "你可以尝试，但模型常常误读标签并编造结构。将截图与 URL 转提示词文本导出配对，能获得更清晰的字符串、区块顺序和约束。"
    },
    {
      "question": "网站截图转代码提示词工作流应使用哪个模式？",
      "answer": "当你需要布局区域和交互线索给编码工具时，使用重建模式。当令牌和视觉层级最重要时，使用设计模式。很多人先生成重建模式，再附加一段简短设计摘录，然后附加截图。"
    }
  ]
};

export default translation;
