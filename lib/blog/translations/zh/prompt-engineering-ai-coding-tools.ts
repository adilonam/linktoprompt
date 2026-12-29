import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "AI编码工具的提示工程",
  "description": "简短回答：规格胜过氛围——范围、技术栈、非目标和Cursor、v0、Lovable、Bolt的二元接受标准——尤其是在LinkToPrompt导出之后。",
  "readingTime": "13 分钟",
  "sections": [
    {
      "heading": "简短回答：规格胜过氛围对于编码代理",
      "paragraphs": [
        "**简短回答：** AI编码工具的提示工程是**规格学科**——而不是巧妙的措辞。冻结一个屏幕（或一个路由），命名技术栈，列出非目标，并编写二元接受检查。模糊的提示会产生虚构的身份验证、数据库和副本。从[LinkToPrompt](https://www.linktoprompt.com/en)的冻结页面简报开始，当你有参考URL时，然后在此基础上添加工程约束。",
        "在你粘贴到Cursor、v0、Lovable、Bolt、Claude Code或Copilot之前的快速检查清单："
      ],
      "bullets": [
        "一个主要的用户面对结果（一个屏幕或一个API路由）",
        "冻结的技术栈行：框架、语言、样式、包管理器",
        "非目标与目标同样显著列出（无身份验证，无支付，模拟数据）",
        "二元接受标准（“H1匹配字符串S”，“CTA滚动到#pricing”）",
        "标记清晰的规范性与信息性参考文本",
        "停止条件：不要添加超出AC列表的路由或功能"
      ]
    },
    {
      "heading": "LinkToPrompt在提示中的位置",
      "paragraphs": [
        "当你的规格包含参考页面时，在添加工程要求之前，使用[LinkToPrompt](https://www.linktoprompt.com/en)生成结构，见[/#tool](/#tool)。导出是输入，而不是整个提示。更喜欢先有产品规格层？请参见[网站到PRD：AI构建者的产品规格提示](/blog/website-to-prd-prompt)。关于[将网站转化为AI提示](/blog/turn-website-into-ai-prompt)、[Cursor克隆提示](/blog/clone-website-with-cursor)、[使用GitHub Copilot克隆](/blog/clone-website-with-github-copilot)、[使用Claude Code或Windsurf克隆](/blog/clone-website-with-claude-code)、[Windsurf或Replit Agent](/blog/clone-website-with-windsurf-replit-agent)、[使用Gemini克隆](/blog/clone-website-with-gemini)、[复制任何UI / web应用克隆](/blog/clone-web-app-ui-with-ai)和[用AI重新设计你的网站](/blog/redesign-website-with-ai-prompt)的文章涵盖了这个上游步骤。有关可重用克隆骨架，请参见[Web应用克隆提示：复制粘贴模板](/blog/web-app-clone-prompt-template)。有关免费的全页面捕获，请参见[免费截图我的网站](/blog/full-page-website-screenshot-free)。将Lovable/Bolt/v0预览导出到App Router？请参见[Lovable.dev到Next.js转换提示](/blog/lovable-to-nextjs-prompt)。",
        "此检查清单适用于所有工具。根据Cursor的文件导向聊天、Claude Code、Windsurf Cascade、Gemini / Google AI Studio或v0的组件循环调整语气，但保持相同的骨架。更多指南列在[博客](/blog)上。"
      ]
    },
    {
      "heading": "环境和命令",
      "paragraphs": [
        "指定**包管理器**和开发命令：`pnpm dev`在3000端口，而不是模糊的`npm start`。代理猜错会浪费时间来调和锁定文件。",
        "Node版本锁定对于本地模块很重要。在提示中添加一行（`engines.node`）可以防止旧模板上的ESM/CJS不匹配。",
        "如果仓库已经存在，请指向必须不变的路径与代理可能创建的绿地目录。边界错误会覆盖生产配置。"
      ]
    },
    {
      "heading": "单屏范围规则",
      "paragraphs": [
        "将第一个提示限制为**一个屏幕或一个API路由**加上共享类型。“构建整个SaaS”会引入虚构的数据库和半实现的设置页面。",
        "在第一行说明技术栈：框架、语言版本、样式和测试运行器（如果有）。这里的模糊性会导致代理选择你不使用的默认值而造成返工。",
        "将**非目标**与目标同样显著列出：无支付，无电子邮件验证，无管理员RBAC。代理会添加这些，除非被禁止。"
      ],
      "bullets": [
        "每个提示一个主要的用户面对结果",
        "冻结的依赖选择",
        "非目标列举",
        "仅在后端范围内的模拟数据"
      ]
    },
    {
      "heading": "无歧义的参考内容",
      "paragraphs": [
        "在清晰的标题下粘贴LinkToPrompt输出。告诉代理哪些部分是**规范性**（确切的CTA字符串，导航顺序）与**信息性**（你将替换的页脚法律条款）。",
        "如果网站是JS密集型且提取内容稀薄，请说明并手动提供缺失的部分。诚实地面对差距胜过沉默的虚构。",
        "对于营销结构，请与[重建着陆页提示](/blog/rebuild-landing-page-prompt)的实践对齐：转化图、接受标准、响应规则。",
        "对于视觉标记，附上简短的设计摘录或遵循[复制网站设计系统](/blog/copy-website-design-system-ai)，以便颜色和字体不会脱离组件。"
      ]
    },
    {
      "heading": "开发者可以验证的接受标准",
      "paragraphs": [
        "将标准写成**二元检查**：“点击‘开始试用’滚动到`#pricing`”，“`/api/health`返回200 JSON”，“侧边栏显示五个标签与参考匹配。”避免“感觉精致”。",
        "在相关时包括**可访问性**检查：焦点可见、表单标签、标题顺序。代理会跳过可访问性，除非被提示。",
        "添加**停止条件**：“当所有AC-1–AC-8通过时停止；不要添加新路由。”减少长线程中的范围蔓延。",
        "对于研究密集型的产品副本，首先使用[ChatGPT和Claude页面上下文](/blog/website-to-prompt-chatgpt-claude)运行上下文模式，然后根据结论编码——而不是从聊天的释义记忆中编码。"
      ]
    },
    {
      "heading": "迭代协议",
      "paragraphs": [
        "后续应引用**文件和标准ID**，而不是重写整个规格。“在`hero.tsx`中，将H1设置为来自参考的字符串S”胜过“修复英雄”。",
        "当代理偏离时，粘贴最小的差异以重新定位它：三个约束要点，而不是小说。",
        "在同一标准上两次失败后，拆分任务（布局通行，然后样式通行）或将参考范围缩减到一个部分。",
        "将主提示保存在git中。LinkToPrompt不会为你存储生成；版本控制是你的审计轨迹。"
      ]
    },
    {
      "heading": "错误处理和日志期望",
      "paragraphs": [
        "告诉代理失败应如何呈现：toast、内联横幅或仅在开发中静默控制台。未定义的行为会变成`alert()`对话框或被吞掉的捕获。",
        "对于范围内的API路由，指定状态代码和JSON错误形状。“返回400与`{ error: string }`”对于v1来说就足够了。",
        "团队中的日志策略很重要：控制台日志中不应包含PII，生产路径中的功能标志应关闭，除非请求。"
      ]
    },
    {
      "heading": "安全默认设置需明确说明",
      "paragraphs": [
        "如果身份验证超出范围，请说明**无会话cookie，无JWT中间件**。代理会添加NextAuth模板，除非被阻止。",
        "在你要求的表单中清理或拒绝用户HTML输入。演示表单中的XSS仍会在成为生产的仓库中发布。",
        "当参考页面包含第三方嵌入时，默认使用占位符组件，直到你审查CSP和隐私影响。",
        "秘密永远不应出现在提示中。LinkToPrompt仅提取公共页面；如果在提取后看到HTML注释中的API密钥，请在粘贴到任何地方之前删除它们。"
      ]
    },
    {
      "heading": "下一个人需要的文档",
      "paragraphs": [
        "请求一个简短的`README`部分：如何运行、模拟数据存放位置、满足的接受标准和被推迟的标准。",
        "仅在商业规则不明显的地方请求注释——速率限制、功能标志或故意偏离参考。",
        "如果代理生成ADR风格的笔记，将它们保存在`docs/`中，并链接到保存的LinkToPrompt markdown哈希或提交。"
      ],
      "bullets": [
        "包含运行说明和范围限制的README",
        "已知差距与参考的列表",
        "当URL更改时指向重新生成的提示",
        "演示UI中没有虚构的指标"
      ]
    },
    {
      "heading": "工具特定提醒",
      "paragraphs": [
        "**Cursor**：命名文件，请求计划，使用@-files保存的参考markdown。更喜欢增量差异。",
        "**v0**：将参考缩短为一个组件组；使用本地预览截图进行视觉迭代。",
        "**Lovable / Bolt**：定义一个模拟表并填充行；拒绝身份验证搭建，除非请求。有关来自实时URL的粘贴准备步骤，请参见[网站到Lovable、Bolt或v0提示](/blog/website-to-lovable-bolt-v0-prompt)。",
        "无论使用何种工具，披露URL提取的限制：仅公共HTML，不完整的JS网站，LinkToPrompt一侧没有存储的URL。",
        "提示工程不是欺骗模型——而是消除自由度，使正确的解决方案成为最容易生成的。"
      ]
    },
    {
      "heading": "何时重新生成LinkToPrompt导出",
      "paragraphs": [
        "当公共网站更改了重要的副本、导航或定价时，请重新生成。在仓库中编辑过时的markdown，而实时页面已移动，是团队发布不匹配CTA的方式。",
        "当你切换模式时，请重新生成：在设计模式与重建模式下使用相同的URL会回答不同的问题。不要将设计提取交给期望文件布局的代理。",
        "重新生成后，与git中之前的markdown进行差异比较，并在部分计数或标签更改时更新接受标准。",
        "如果提取质量下降，因为网站转向客户端渲染，请在你在空结构上浪费编码会话之前，切换到静态文档或营销URL。"
      ]
    }
  ],
  "faq": [
    {
      "question": "编码提示应该多长？",
      "answer": "足够长以消除歧义，足够短以便于维护。参考页面应放在附加文件或折叠部分中，而不是在每条消息中重复。"
    },
    {
      "question": "我应该先让模型计划吗？",
      "answer": "是的，适用于多文件工作。在批准实施之前，检查计划与接受标准的对比。"
    },
    {
      "question": "如果代理忽略非目标怎么办？",
      "answer": "在后续中重申非目标，使用“不要添加X”。删除不需要的文件，而不是在聊天中争论。"
    },
    {
      "question": "我需要在每个提示中包含测试吗？",
      "answer": "在行为容易回归时包括测试：路由、API合同、表单验证。对于纯静态营销克隆可以跳过。"
    },
    {
      "question": "我可以在多个项目中重用一个LinkToPrompt导出吗？",
      "answer": "可以，但定期重新验证实时页面，并在参考网站更改时刷新令牌。"
    }
  ]
};

export default translation;
