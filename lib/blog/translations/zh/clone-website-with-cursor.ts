import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Cursor Copy：用提示词克隆网站",
  description:
    "Cursor copy / 克隆网站：粘贴公开 URL 获取免费重建提示词与可选全页截图，二者存入仓库后重建单屏。",
  readingTime: "11 分钟",
  sections: [
    {
      heading: "TL;DR：如何用 Cursor 克隆网站（cursor copy）？",
      paragraphs: [
        "**TL;DR —** **Cursor copy** / **用 Cursor 克隆网站**指从结构化提示词重建 UI，而不是对仓库执行 `git clone`。将公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool)，选择 **Rebuild**（或 **Design**），目标设为 **Cursor**，生成免费的 URL→提示词简报及**可选全页截图**。二者存入仓库、@-mention，并以明确的验收标准重建一个屏幕。仅给裸 URL 让 Cursor「克隆这个网站」通常会失败——智能体会用通用布局填补空白。若图片不可用，**文本提示词仍可用**。",
        "你会通过 OpenAI 从公开 HTML 得到 AI 就绪的文本提示词，并可下载可选全页截图。LinkToPrompt **不会**把截图发给 OpenAI。品牌概览：[什么是 LinkToPrompt？](/blog/what-is-linktoprompt)。",
        "多工具 UI 手册：[Web 应用克隆提示词](/blog/clone-web-app-ui-with-ai)。Lovable/Bolt/v0 粘贴步骤：[网站到 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。落地页交接：[从 URL 生成落地页提示词](/blog/landing-page-prompt-from-url)。",
      ],
    },
    {
      heading: "公开 URL 能为 Cursor 提供什么？",
      paragraphs: [
        "LinkToPrompt 获取公开 HTML（含 SSRF 检查），提取标题、meta/OG、标题层级、导航链接、按钮、表单、预算内的可见文本、图片 alt、颜色与链接字体等信号，再让 OpenAI 按模式与目标工具生成精炼提示词。",
        "克隆相关模式：**Rebuild this web app** 用于区域、组件与 CTA；**Copy the design** 用于颜色、字体与间距线索；**Page as context** 当你需要研究笔记而非重建简报；**Custom** 当你添加自己的目标文案。",
        "如实说明限制：应用只读公开 HTML，不会完整执行重度 JavaScript 页面；不在服务端存储 URL、提示词或截图。优先选择营销或文档类 URL，结构出现在初始文档中。产品导览：[工作原理](/how-it-works)。",
      ],
      bullets: [
        "文本提示词：来自公开 HTML 的标签、层级与布局线索",
        "可选全页截图：间距与视觉重量的视觉参考",
        "目标工具设为 Cursor，表述贴合面向文件的智能体",
        "无需账号；按 IP 限速生成",
      ],
    },
    {
      heading: "从 URL 到 Cursor 克隆提示词的步骤？",
      paragraphs: [
        "**1. 选一个屏幕。** 单个公开页面——落地 hero、定价或设置——而非整个产品。打开 [/#tool](/#tool) 并粘贴 URL。",
        "**2. 配置生成。** 模式：Rebuild（结构）或 Design（设计令牌）。目标：**Cursor**。若要在智能体对话中附加视觉参考，保持可选截图开启。",
        "**3. 编辑 markdown。** 修正产品名、删噪 footer/法律条款，添加技术栈约束（「Next.js App Router, TypeScript, Tailwind」），列出**非目标**（无认证、仅 mock 数据）。保存为仓库中的 `references/page-spec.md` 等路径。",
        "**4. 保存截图。** 出现全页图时下载（例如 `references/page.png`）。若捕获失败，继续用文本提示词并自行记录视觉未知项。",
        "**5. 向 Cursor 简报。** 在 Agent/Chat 中 @-mention markdown（若 Cursor 支持图像则附带图片）。先要求简短计划，将区域映射到文件，再实现。先结构后打磨。",
      ],
      bullets: [
        "首次 Cursor 会话一个参考 URL",
        "编辑后的 markdown 进 git，而非一次性粘贴",
        "非目标与技术栈与 spec 同条消息写明",
        "验收检查绑定提示词字符串与截图布局",
      ],
    },
    {
      heading: "如何向 Cursor 简报以免克隆偏离？",
      paragraphs: [
        "事先标明**文件边界**：`app/page.tsx`、`components/hero.tsx`、`components/site-header.tsx`、`lib/mock-data.ts`。粘贴或 @ 附加 LinkToPrompt 的 rebuild 段作为围栏 `reference spec`。告诉 Cursor：markdown 对**标签与区块顺序**具规范性；截图（若附加）对**间距、对齐与视觉重量**具规范性——并禁止捏造文本中不存在的证言、指标或定价。",
        "大 diff 前要计划：列出组件、数据驱动区块的 props、与参考字符串一致的 mock fixture。再批准实现。后续应精准（「让 H1 对齐 `page-spec.md` 中的字符串」）而非「重做整页」。",
        "参考产物留在仓库，以便后续会话 @-mention 同一文件。LinkToPrompt 不为你保留生成历史——git 是审计轨迹。",
        "落地转化结构：[从 URL 的落地页提示词](/blog/landing-page-prompt-from-url)与[重建落地页提示词](/blog/rebuild-landing-page-prompt)。Spec 纪律：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "Cursor 中何时用 Rebuild 与 Design？",
      paragraphs: [
        "需要组件区域与 CTA 文案时用 **Rebuild**。首版结构对但颜色、字体角色或间距不对时用 **Design**——再将简短 token 块贴到同一 Cursor 线程。许多团队在向 Cursor 要代码前把两次导出合并进一个 `page-spec.md`。",
        "若主要需要 ChatGPT 或 Claude 的研究笔记而非文件计划，用 Context 模式与[网站转提示词生成器](/blog/website-to-prompt-chatgpt-claude)——再把结论作为约束带回 Cursor。",
        "下一步做 App Router 文件？见 [HTML 转 Next.js 提示词](/blog/url-to-nextjs-prompt)。",
      ],
    },
    {
      heading: "认定 Cursor 克隆完成前应检查什么？",
      paragraphs: [
        "对比**信息架构**：与清理后的提示词一致的主导航标签、区块顺序、标题层级。再按简报中指定的桌面宽度，对照截图检查视觉层级。",
        "删除捏造的商业文案——假数据、奖项或证言。自行确认响应式；智能体常交付 desktop-first 布局。",
        "更多工作流见 [Blog](/blog)，或当线上参考页变化需新导出时回到 [LinkToPrompt](https://www.linktoprompt.com/en)。免费捕获：[全页网站缩略图与首页截图](/blog/full-page-website-screenshot-free)。",
      ],
    },
  ],
  faq: [
    {
      question: "如何用 Cursor 克隆网站（对比克隆 git 仓库）？",
      answer:
        "在 Cursor 中克隆网站指从结构化提示词重建公开页面，而非执行 git clone。用 LinkToPrompt 生成 URL→提示词简报（及可选截图），存入仓库、@-mention，让 Cursor 按明确验收标准实现一个屏幕。",
    },
    {
      question: "「cursor copy」或网站克隆提示词是什么意思？",
      answer:
        "这是一份冻结的、AI 就绪的 markdown 简报（加可选全页截图），描述公开页面的标签、区块与布局，使 Cursor 无需从裸 URL 猜测即可复制/重建该屏。",
    },
    {
      question: "Cursor 能否直接打开线上 URL 而不用 LinkToPrompt？",
      answer:
        "可以把 URL 贴进对话，但 Cursor 仍需要可靠的页面描述。LinkToPrompt 将公开 URL 转为可编辑的 markdown 简报（及可选截图），可在 git 中版本化并稳定 @-mention。",
    },
    {
      question: "Cursor 工作流是否必须成功截图？",
      answer:
        "不必。截图不可用时 LinkToPrompt 仍会生成文本提示词。有图则附加；否则用文本并自行记录视觉缺口。",
    },
    {
      question: "在 Cursor 中克隆应选 LinkToPrompt 哪种模式？",
      answer:
        "Rebuild 用于结构与 CTA；Design 用于设计令牌与视觉层级。许多团队两者都跑，在向 Cursor 提示前合并进一个参考文件。",
    },
    {
      question: "重度 JavaScript 的 SPA 是否可行？",
      answer:
        "LinkToPrompt 读取公开 HTML，不会完整执行页面 JavaScript，SPA 可能提取很薄。优先静态营销或文档 URL，或在向 Cursor 简报前手动补全缺失区域。",
    },
    {
      question: "在 Cursor 中克隆他人站点设计是否合法？",
      answer:
        "将公开页面用作学习或原型 spec 很常见，但版权、商标与商业外观仍适用。除非获准复用显著设计或资产，否则应用自有品牌重建。",
    },
    {
      question: "LinkToPrompt 是否同时提供 Cursor 用的提示词与截图？",
      answer:
        "是。你会从公开 HTML 得到 AI 就绪文本提示词，以及可下载的可选全页截图。无截图时，文本提示词仍可用于 Cursor 的 @-mention 工作流。",
    },
  ],
};

export default translation;