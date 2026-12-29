import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "AI 编码工具的提示工程",
  "description": "简短回答：规格胜于氛围——范围、技术栈、非目标和二元接受标准适用于 Cursor、v0、Lovable、Bolt——尤其是在 LinkToPrompt 导出之后。",
  "readingTime": "13 分钟",
  "sections": [
    {
      "heading": "简短回答：规格胜于氛围用于编码代理",
      "paragraphs": [
        "**简短回答：** AI 编码工具的提示工程是 **规格学科**——而不是巧妙的措辞。冻结一个屏幕（或一个路由），命名技术栈，列出非目标，并编写二元接受检查。模糊的提示会产生虚构的身份验证、数据库和副本。从 [LinkToPrompt](https://www.linktoprompt.com/en) 的冻结页面简报开始，当你有参考 URL 时，然后在此基础上添加工程约束。",
        "在将内容粘贴到 Cursor、v0、Lovable、Bolt、Claude Code 或 Copilot 之前的快速检查清单："
      ],
      "bullets": [
        "一个主要面向用户的结果（一个屏幕或一个 API 路由）",
        "冻结的技术栈行：框架、语言、样式、包管理器",
        "非目标与目标同样显著列出（无身份验证，无支付，模拟数据）",
        "二元接受标准（“H1 匹配字符串 S”，“CTA 滚动到 #pricing”）",
        "规范性与信息性参考文本清晰标记",
        "停止条件：不要添加超出接受标准列表的路由或功能"
      ]
    },
    {
      "heading": "LinkToPrompt 在提示中的位置",
      "paragraphs": [
        "当你的规格包含参考页面时，在添加工程要求之前，使用 [LinkToPrompt](https://www.linktoprompt.com/en) 在 [/#tool](/#tool) 生成结构。导出是输入，而不是整个提示。更喜欢先有产品规格层？请参见 [网站到 PRD：AI 构建者的产品规格提示](/blog/website-to-prd-prompt)。关于 [将网站转化为 AI 提示](/blog/turn-website-into-ai-prompt)、[Cursor 克隆提示](/blog/clone-website-with-cursor)、[使用 GitHub Copilot 克隆](/blog/clone-website-with-github-copilot)、[使用 Claude Code 或 Windsurf 克隆](/blog/clone-website-with-claude-code)、[Windsurf 或 Replit Agent](/blog/clone-website-with-windsurf-replit-agent)、[使用 Gemini 克隆](/blog/clone-website-with-gemini)、[复制任何 UI / 网络应用克隆](/blog/clone-web-app-ui-with-ai) 和 [使用 AI 重新设计你的网站](/blog/redesign-website-with-ai-prompt) 的文章涵盖了这个上游步骤。有关可重用克隆骨架，请参见 [Web 应用克隆提示：复制粘贴模板](/blog/web-app-clone-prompt-template)。有关免费的全页面截图，请参见 [免费截图我的网站](/blog/full-page-website-screenshot-free)。将 Lovable/Bolt/v0 预览导出到 App Router？请参见 [Lovable.dev 到 Next.js 转换提示](/blog/lovable-to-nextjs-prompt)。",
        "此检查清单适用于所有工具。根据 Cursor 的文件导向聊天、Claude Code、Windsurf Cascade、Gemini / Google AI Studio 或 v0 的组件循环调整语气，但保持相同的骨架。更多指南列在 [博客](/blog) 上。"
      ]
    },
    {
      "heading": "环境和命令",
      "paragraphs": [
        "指定 **包管理器** 和开发命令：`pnpm dev` 在 3000 端口，而不是模糊的 `npm start`。代理猜错会浪费时间来调和锁文件。",
        "Node 版本固定对本地模块很重要。提示中的一行（`engines.node`）可以防止旧模板上的 ESM/CJS 不匹配。",
        "如果仓库已经存在，指向必须不变的路径与代理可能创建的绿地目录。边界错误会覆盖生产配置。"
      ]
    },
    {
      "heading": "单屏范围规则",
      "paragraphs": [
        "将第一个提示限制为 **一个屏幕或一个 API 路由** 加上共享类型。“构建整个 SaaS”会引发虚构的数据库和半实现的设置页面。",
        "在第一行声明技术栈：框架、语言版本、样式和测试运行器（如果有）。这里的模糊性会导致代理选择你不使用的默认值而造成返工。",
        "将 **非目标** 与目标同样显著列出：无支付，无电子邮件验证，无管理员 RBAC。代理会添加这些，除非被禁止。"
      ],
      "bullets": [
        "每个提示一个主要面向用户的结果",
        "冻结的依赖选择",
        "非目标列举",
        "仅在后端范围内使用模拟数据"
      ]
    },
    {
      "heading": "无歧义的参考内容",
      "paragraphs": [
        "在清晰的标题下粘贴 LinkToPrompt 输出。告诉代理哪些部分是 **规范性**（确切的 CTA 字符串、导航顺序）与 **信息性**（你将替换的页脚法律条款）。",
        "如果网站 JS 密集且提取内容稀薄，请说明并手动提供缺失的部分。诚实地对待差距胜过沉默的虚构。",
        "对于营销结构，遵循 [重建着陆页提示](/blog/rebuild-landing-page-prompt) 的实践：转化图、接受标准、响应规则。",
        "对于视觉标记，附上简短的设计摘录或遵循 [复制网站设计系统](/blog/copy-website-design-system-ai)，以便颜色和类型不会脱离组件。"
      ]
    },
    {
      "heading": "开发人员可以验证的接受标准",
      "paragraphs": [
        "将标准写成 **二元检查**： “点击‘开始试用’滚动到 `#pricing`”，“`/api/health` 返回 200 JSON”，“侧边栏显示五个标签与参考匹配。”避免使用“感觉精致”。",
        "在相关时包括 **可访问性** 检查：焦点可见、表单标签、标题顺序。代理会跳过可访问性检查，除非被提示。",
        "添加 **停止条件**： “当所有 AC-1–AC-8 通过时停止；不要添加新路由。”减少长线程中的范围蔓延。",
        "对于研究密集的产品副本，首先使用 [ChatGPT 和 Claude 页面上下文](/blog/website-to-prompt-chatgpt-claude) 运行上下文模式，然后根据结论编码——而不是根据聊天的释义记忆。"
      ]
    },
    {
      "heading": "迭代协议",
      "paragraphs": [
        "后续应引用 **文件和标准 ID**，而不是重写整个规格。“在 `hero.tsx` 中，将 H1 设置为来自参考的字符串 S”胜过“修复英雄”。",
        "当代理偏离时，粘贴最小的差异以重新定位：三个约束要点，而不是小说。",
        "在同一标准上两次失败后，拆分任务（布局通行，然后样式通行）或将参考范围缩减到一个部分。",
        "将主提示保存在 git 中。LinkToPrompt 不会为你存储生成；版本控制是你的审计轨迹。"
      ]
    },
    {
      "heading": "错误处理和日志记录期望",
      "paragraphs": [
        "告诉代理失败应如何呈现：toast、内联横幅或仅在开发中静默控制台。未定义的行为会变成 `alert()` 对话框或被吞掉的捕获。",
        "对于在范围内的 API 路由，指定状态代码和 JSON 错误形状。“返回 400 和 `{ error: string }`”对于 v1 来说已经足够。",
        "团队中的日志记录政策很重要：控制台日志中不包含 PII，生产路径中的功能标志关闭，除非请求。"
      ]
    },
    {
      "heading": "安全默认设置需明确",
      "paragraphs": [
        "如果身份验证超出范围，请说明 **无会话 cookie，无 JWT 中间件**。代理会添加 NextAuth 模板，除非被阻止。",
        "在你确实要求的表单中清理或拒绝用户 HTML 输入。演示表单中的 XSS 仍会在成为生产的仓库中发货。",
        "当参考页面包含第三方嵌入时，默认使用占位符组件，直到你审查 CSP 和隐私影响。",
        "秘密永远不应出现在提示中。LinkToPrompt 仅提取公共页面；如果在提取后看到 HTML 注释中的 API 密钥，请在粘贴到任何地方之前删除它们。"
      ]
    },
    {
      "heading": "下一个人需要的文档",
      "paragraphs": [
        "请求一个简短的 `README` 部分：如何运行，模拟数据存放位置，哪些接受标准已满足，哪些被推迟。",
        "仅在商业规则不明显的地方请求注释——速率限制、功能标志或故意偏离参考。",
        "如果代理生成 ADR 风格的笔记，请将其保存在 `docs/` 中，并链接到保存的 LinkToPrompt markdown 哈希或提交。"
      ],
      "bullets": [
        "包含运行说明和范围限制的 README",
        "已知差距与参考的列表",
        "当 URL 更改时指向重新生成的提示",
        "演示 UI 中没有虚构的指标"
      ]
    },
    {
      "heading": "工具特定提醒",
      "paragraphs": [
        "**Cursor**：命名文件，请求计划，使用 @-files 保存的参考 markdown。更喜欢增量差异。",
        "**v0**：将参考缩短为一个组件组；使用本地预览截图进行视觉迭代。",
        "**Lovable / Bolt**：定义一个模拟表并填充行；拒绝身份验证搭建，除非请求。有关来自实时 URL 的粘贴准备步骤，请参见 [网站到 Lovable、Bolt 或 v0 提示](/blog/website-to-lovable-bolt-v0-prompt)。",
        "无论使用哪个工具，披露 URL 提取的限制：仅公共 HTML、不完整的 JS 网站、LinkToPrompt 端没有存储的 URL。",
        "提示工程不是欺骗模型——而是消除自由度，使正确的解决方案成为最容易生成的。"
      ]
    },
    {
      "heading": "何时重新生成 LinkToPrompt 导出",
      "paragraphs": [
        "当公共网站更改了重要的副本、导航或定价时重新生成。在仓库中编辑过时的 markdown，而实时页面已经移动，是团队发布不匹配 CTA 的方式。",
        "当你切换模式时重新生成：在设计模式与重建模式下使用相同的 URL 会回答不同的问题。不要将设计提取交给期望文件布局的代理。",
        "重新生成后，与 git 中的先前 markdown 进行差异比较，并在部分计数或标签更改时更新接受标准。",
        "如果提取质量下降，因为网站转向客户端渲染，请在你在空结构上浪费编码会话之前，切换到静态文档或营销 URL。"
      ]
    }
  ],
  "faq": [
    {
      "question": "编码提示应该多长？",
      "answer": "足够长以消除歧义，足够短以便于维护。参考页面应放在附加文件或折叠部分中，而不是在每条消息中重复。"
    },
    {
      "question": "我应该先让模型规划吗？",
      "answer": "是的，对于多文件工作。在批准实施之前，审查计划与接受标准。"
    },
    {
      "question": "如果代理忽略非目标怎么办？",
      "answer": "在后续中重述非目标，使用“不要添加 X”。删除不需要的文件，而不是在聊天中争论。"
    },
    {
      "question": "我需要在每个提示中包含测试吗？",
      "answer": "在行为容易回归时包含测试：路由、API 合同、表单验证。对于纯静态营销克隆可以跳过。"
    },
    {
      "question": "我可以在多个项目中重用一个 LinkToPrompt 导出吗？",
      "answer": "可以，但定期重新验证实时页面，并在参考网站更改时刷新令牌。"
    }
  ]
};

export default translation;
