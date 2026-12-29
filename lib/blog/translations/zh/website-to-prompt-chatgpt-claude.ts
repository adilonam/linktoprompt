import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "网站到提示生成器（ChatGPT & Claude）",
  "description": "网站到提示/链接到提示生成器：将公共 URL 转换为 ChatGPT 或 Claude 可粘贴的简要内容，并可选择性地生成完整页面截图。免费。",
  "readingTime": "10 分钟",
  "sections": [
    {
      "heading": "TL;DR：什么是网站到提示/链接到提示生成器？",
      "paragraphs": [
        "**TL;DR —** 一个 **网站到提示**（或 **链接到提示生成器**）将公共页面 URL 转换为适合 ChatGPT 或 Claude 的可粘贴 markdown——并可选择性地生成完整页面截图。在 **Context** 模式下使用 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool)（或在下次编码时使用 Rebuild/Design）。免费，无需登录。如果截图不可用，**文本提示仍然有效**。品牌概述：[什么是 LinkToPrompt?](/blog/what-is-linktoprompt)。",
        "一个裸露的 URL 只是一个字符串；大多数聊天无法可靠地为您获取页面。清理过的 Context 导出更容易为模型提供基础：指示模型引用章节标题，并在信息缺失时说明。",
        "聊天分析后的编码交接：[将网站转变为 AI 提示](/blog/turn-website-into-ai-prompt)，[Web 应用克隆提示](/blog/clone-web-app-ui-with-ai)，[从 URL 获取的着陆页提示](/blog/landing-page-prompt-from-url)，[免费网站缩略图和主页截图](/blog/full-page-website-screenshot-free)。"
      ]
    },
    {
      "heading": "当您粘贴网站到提示导出时，ChatGPT 和 Claude 有何不同？",
      "paragraphs": [
        "这两种工具都使用相同的 LinkToPrompt 导出。以下差异是 **过程特征**——您粘贴文本的方式以及是否附加可选截图——而不是质量排名或虚构基准。"
      ],
      "table": {
        "headers": [
          "特征",
          "ChatGPT",
          "Claude"
        ],
        "rows": [
          [
            "文本提示粘贴",
            "首先是指令，然后是页面上下文 markdown",
            "短任务块 + 可选的 XML 风格 <page_context> 标签"
          ],
          [
            "可选截图上传",
            "在聊天支持图像时附加；文本仍然可以单独使用",
            "在聊天支持图像时附加；文本仍然可以单独使用"
          ],
          [
            "最佳的 LinkToPrompt 模式",
            "用于分析的上下文；编码前的 Rebuild/Design",
            "用于分析的上下文；编码前的 Rebuild/Design"
          ],
          [
            "基础习惯",
            "“引用章节标题；在信息缺失时说明”",
            "相同的基础规则；分隔符有助于多章节比较"
          ]
        ]
      }
    },
    {
      "heading": "HTML 提取的诚实限制是什么？",
      "paragraphs": [
        "LinkToPrompt 读取公共可访问的 HTML。它不会让您登录网站，不会执行完整的客户端渲染，也不会在服务器上保留您的 URL 或输出以供后续查找。这些限制保护隐私，但意味着您必须明智地选择 URL。",
        "如果提取的 markdown 看起来像一个空壳，页面可能依赖于 JavaScript 包来获取文本。尝试一个适合打印的文章 URL，一个 `/docs` 路径，或者在生成的块下自己粘贴缺失的段落。",
        "始终将提取的定价、日期和法律文本视为 **时间点**。在面向客户的重用之前进行验证。模型会自信地详细说明过时的数字，除非您告诉它们仅引用上下文块中出现的内容。"
      ],
      "bullets": [
        "仅限公共页面——不支持经过身份验证的仪表板",
        "没有完整的 JS 运行时——稀疏输出信号表示渲染密集型应用",
        "没有服务器端存储您的提交",
        "在外部发布之前验证事实"
      ]
    },
    {
      "heading": "您应该如何在 ChatGPT 中构建消息？",
      "paragraphs": [
        "将 **指令放在首位**，上下文放在第二位。示例开场白：“仅使用下面的页面上下文。回答时引用章节标题。如果信息缺失，请说明。”然后粘贴 LinkToPrompt 上下文输出。",
        "请求 **有依据的输出**：引用标题名称的表格、每个章节的要点总结，或页面留下的未回答问题列表。基础可以减少在通用竞争对手分析中常见的虚构功能列表。",
        "对于长页面，将上下文分割到多个消息中，并共享大纲。当您的目标从分析转向构建时，在 LinkToPrompt 上切换模式或阅读 [如何使用 AI 克隆 Web 应用 UI](/blog/clone-web-app-ui-with-ai)。"
      ]
    },
    {
      "heading": "您应该如何在 Claude 中构建消息？",
      "paragraphs": [
        "Claude 能很好地处理大上下文窗口——仍然，**修剪模板** 页脚和重复导航以节省用于实质内容的令牌。保持指令块简短且命令式。",
        "如果您愿意，可以使用 XML 风格标签：`<page_context>…</page_context>` 包裹 markdown，以及 `<task>…</task>` 用于任务。Claude 在比较多个章节时通常会尊重分隔符。",
        "对于文档工作流程，请求 Claude 输出 **可编辑格式**：Markdown 简报、Notion 准备好的标题，或每个章节都有明确键的 JSON。请求每个声明都包含上下文中的引用片段。",
        "如果您需要后续的视觉保真度，请将简短的上下文摘要与来自同一 URL 的设计模式输出配对——请参见 [使用 AI 复制网站设计系统](/blog/copy-website-design-system-ai)。"
      ]
    },
    {
      "heading": "您如何控制令牌使用？",
      "paragraphs": [
        "长政策页面和文档中心可能超过舒适的上下文大小。**按标题分块**：每条消息粘贴一个 H2 子树，并在第一条消息中保存共享指令前言。",
        "在每个块前添加 `SOURCE: URL` 和 `SECTION: heading text`，以便答案不会混淆章节。在粘贴之前删除边框：cookie 同意、语言切换器和博客侧边栏通常对分析没有帮助。",
        "如果必须比较两个页面，生成两个上下文导出并将其标记为 `SITE_A` 和 `SITE_B`。禁止模型在没有比较表的情况下在一句话中合并跨站点的声明。"
      ]
    },
    {
      "heading": "哪些用例适合网站到提示工作流程？",
      "paragraphs": [
        "**竞争分析**：提取竞争对手的定位页面，询问差异化角度，而不虚构他们的路线图。**支持转移**：将公共 FAQ 转换为保留链接的客户电子邮件模板。**政策审查**：总结条款部分；标记模糊语言而不提供法律建议。",
        "**内容运营**：在保持与源句子相关的事实声明的同时，重写标题以调整语气。**销售赋能**：根据网站上实际的产品和定价文案构建异议处理器。",
        "不适合的情况：实时状态页面、个性化帐户视图和在空 HTML 后加载营销文案的单页应用。选择另一个 URL 或手动增强。"
      ]
    },
    {
      "heading": "您如何从上下文聊天转向构建提示？",
      "paragraphs": [
        "一旦聊天分析完成，将结论提升为 **构建提示**。着陆页刷新可能从上下文开始，然后转到 Rebuild 以获取 [从 URL 获取的着陆页提示](/blog/landing-page-prompt-from-url) 或转换地图深度探讨 [AI 编码工具的着陆页提示](/blog/rebuild-landing-page-prompt)。",
        "将最终的上下文文件保存为标题中包含提取日期。检查 AI 答复中的 **虚构连接器**——页面从未做出的声明。现在打开 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 生成 ChatGPT/Claude 提示。"
      ]
    }
  ],
  "faq": [
    {
      "question": "什么是网站到提示或链接到提示生成器？",
      "answer": "它是一个工具，将公共网站 URL 转换为可粘贴的 markdown（通常还包括可选的完整页面截图），您可以将其放入 ChatGPT、Claude 或其他 AI 聊天中作为有依据的上下文——而不是仅仅依赖一个裸链接。"
    },
    {
      "question": "我如何将网站转变为 ChatGPT 或 Claude 提示？",
      "answer": "将公共 URL 粘贴到 LinkToPrompt，生成上下文（或 Rebuild/Design）提示以及可选的完整页面截图，将指令放在首位，markdown 放在第二位，然后粘贴到 ChatGPT 或 Claude 中。当聊天支持图像时附加截图。"
    },
    {
      "question": "什么是 LinkToPrompt？",
      "answer": "LinkToPrompt 是一个免费的网络工具，可以将任何公共网站 URL 转换为 AI 准备好的文本提示（通常包括结构化设计系统细节）以及可选的完整页面截图。无需登录，也不在服务器端存储 URL、提示或截图。"
    },
    {
      "question": "如果我只粘贴链接，ChatGPT 会浏览 URL 吗？",
      "answer": "在大多数工作流程中，裸露的 URL 不能替代页面内容。粘贴提取的 markdown 或启用浏览功能（如果您的计划支持），然后确认实际检索到的内容。"
    },
    {
      "question": "LinkToPrompt 是否同时提供提示和截图？",
      "answer": "是的。每次运行都会从公共 HTML 生成一个 AI 准备好的文本提示。完整页面截图是可选的，并在捕获成功时显示在提示旁边。如果截图失败，文本提示仍然可以用于 ChatGPT 或 Claude。"
    },
    {
      "question": "上下文模式与重建模式有何不同？",
      "answer": "是的。上下文模式优化用于聊天中的阅读和分析。重建模式强调布局和组件，以便于编码代理。"
    },
    {
      "question": "我可以在一个聊天中合并多个页面吗？",
      "answer": "为每个 URL 生成一个提示，标记每个块，并指示模型保持来源分开。仅在每页笔记存在后合并摘要。"
    },
    {
      "question": "我如何减少令牌使用？",
      "answer": "从 markdown 中删除导航、cookie 横幅和评论部分。在粘贴之前总结重复的博客档案。"
    }
  ]
};

export default translation;
