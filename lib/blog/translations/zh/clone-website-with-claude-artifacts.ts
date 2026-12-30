import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Claude Artifacts 网站克隆提示词（附截图）",
  description:
    "面向 Claude Artifacts 的网站克隆提示词／克隆网站用的提示词：将公开 URL 粘贴到 LinkToPrompt，获取 AI 文本与可选全页截图。",
  readingTime: "11 分钟",
  sections: [
    {
      heading: "TL;DR：面向 Claude Artifacts 的网站克隆提示词是什么？",
      paragraphs: [
        "**TL;DR —** **网站克隆提示词**（或**克隆网站的提示词**）是一份结构化简报，固定公开页面的区块顺序、CTA 与设计线索，让 AI 工具能为**你的产品**重建**一屏**界面。对 **Claude Artifacts**：将公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)），生成 AI 就绪文本提示词与**可选全页截图**，编辑技术栈／非目标，再粘贴到可打开 Artifact 的 Claude 对话。免费，无需登录。若截图失败，**文本提示词仍可用**。",
        "本指南是 **URL → Claude Artifacts** 交接。在仓库内就地改文件的代理不同：[Claude Code](/blog/clone-website-with-claude-code)、[Cursor](/blog/clone-website-with-cursor)。可复用填空骨架（非 Artifacts 专属）：[Web 应用克隆提示词模板](/blog/web-app-clone-prompt-template)。v0/Lovable/Bolt 构建器粘贴：[网站到 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。",
      ],
    },
    {
      heading: "为何冻结的克隆提示词胜过在 Claude 里说「克隆这个网站」？",
      paragraphs: [
        "仅说「克隆这个网站」再加 URL，Claude 常会猜测标签、捏造卡片，或等待可能拿不到预期 HTML 的浏览。**克隆提示词**来自 LinkToPrompt，冻结**公开 HTML** 实际呈现的内容—导航标签、标题顺序、按钮动词—让 Artifact 贴合结构，而不是捏造通用落地页。",
        "LinkToPrompt 拉取公开 HTML（含 SSRF 检查），用 OpenAI 整理 AI 简报，并可在文本旁显示可选全页截图。截图供**你**在对话支持图像时附加到 Claude；LinkToPrompt **不会**把截图发给 OpenAI。提示词生成不等待截图成功与否。",
        "坦诚限制：JavaScript 重的 SPA 可能提取较薄；仅登录或 localhost URL 不在范围；URL、提示词与截图不会在服务端存储。产品流程：[工作原理](/how-it-works)。",
      ],
      bullets: [
        "编辑后的 markdown = 标签与区块顺序的准绳",
        "可选全页截图 = 间距与视觉权重",
        "首次 Artifact 迭代每次一个公开屏幕",
        "截图失败时文本提示词仍可用",
      ],
    },
    {
      heading: "如何在 LinkToPrompt 生成克隆网站的提示词？",
      paragraphs: [
        "1. 打开 [LinkToPrompt](https://www.linktoprompt.com/en#tool)—无需账号。",
        "2. 粘贴一条**公开** http(s) URL，结构出现在初始 HTML 中（营销与文档页通常优于重客户端壳）。",
        "3. 选 **Rebuild this web app** 获取区域与 CTA；需要颜色／字体／间距角色时加 **Copy the design**。目标选 **Claude** 或 **generic**。",
        "4. 若计划在 Claude 附加图片，保持可选截图开启。",
        "5. 生成后编辑：产品名、主 CTA 动词、技术栈（「Artifact 用单文件 React + Tailwind」或你偏好的 Artifact 栈）、非目标（「无认证、仅模拟数据、不捏造统计或评价」）。",
        "6. 复制整理后的 markdown；出现截图时下载。",
      ],
    },
    {
      heading: "如何将克隆提示词粘贴到 Claude Artifacts？",
      paragraphs: [
        "在能创建 **Artifact**（交互预览面板）的 Claude 对话中，**先写说明**，再把 LinkToPrompt 的 markdown 放在如 `## Reference spec` 的标题下。要求 Claude 为**一屏**打开单个 Artifact—首次不要多路由应用。",
        "对话接受图像时，在**同一轮**首次构建请求中附加全页截图。告诉 Claude：字符串与区块顺序以 markdown 为准；间距与视觉权重以图像为准。无图则继续用文本，自行注明视觉未知项。",
        "后续应精准—「匹配 spec 中的 H1 字符串」「按截图收紧 hero 间距」—而非「重做整页」。超出 Artifacts 需要仓库时，将同一简报交给 [Cursor](/blog/clone-website-with-cursor) 或 [Claude Code](/blog/clone-website-with-claude-code)。",
      ],
      bullets: [
        "粘贴导出内容之上写说明与非目标",
        "一个 Artifact = 一屏（或一个主带）",
        "有截图就附；不要因此阻塞",
        "与提示词标签绑定的验收检查",
      ],
    },
    {
      heading: "每份网站克隆提示词应包含什么（可复制清单）？",
      paragraphs: [
        "**目标** — 一句：重建哪一屏、为何（例：将公开定价页重建为带模拟数据的静态 Artifact 演示）。",
        "**页面／区块（按序）** — 来自整理后 LinkToPrompt 导出的编号列表：页眉／导航标签；hero（标题、副文案、CTA）；各内容带；重要的页脚列。",
        "**布局与技术栈** — 视口目标、内容宽度、希望的 Artifact 友好栈（例如带 Tailwind 类的单 React 组件）。旁列非目标。",
        "**设计令牌** — 主色／强调色 hex 角色、字体角色、Design 模式或品牌的圆角说明—非捏造的紫色默认。",
        "**约束** — 匹配本简报中的区块顺序与 CTA 标签；不捏造定价、评价、星级或指标；仅用自有品牌；末尾三到五条验收勾选项。",
        "需要更长、含交互标题的填空骨架？见 [Web 应用克隆提示词模板](/blog/web-app-clone-prompt-template)。停止条件：[面向 AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "Claude Artifacts 与 v0、Lovable、Bolt、Cursor 如何比较？",
      paragraphs: [
        "LinkToPrompt 的**网站克隆提示词**共用；变化的是**粘贴位置与下一步请求**。下表仅为流程事实—无排名或捏造成功率。",
      ],
      table: {
        headers: ["工具", "首先粘贴什么", "截图习惯", "首次后续请求"],
        rows: [
          [
            "Claude Artifacts",
            "技术栈 + 非目标 + 修剪后的 Rebuild 块；要求一个 Artifact",
            "对话支持图像时附加",
            "一屏；扩大范围前先打磨标签",
          ],
          [
            "v0",
            "简短栈行 + 修剪带（hero → proof → CTA）",
            "可用时附加",
            "单张落地屏；之后导出到应用",
          ],
          [
            "Lovable / Bolt",
            "产品语言 + 区块图；禁用未用的 auth/db 模板",
            "可用时附加；仅文本也可",
            "单页营销；仅模拟数据",
          ],
          [
            "Cursor",
            "保存 `references/page-spec.md`（+PNG）并 @ 两者",
            "间距以图为准；字符串以 markdown 为准",
            "区块映射到文件；先计划后实现",
          ],
        ],
      },
    },
    {
      heading: "接下来应读哪些相关指南？",
      paragraphs: [
        "终端／仓库中的 Claude：[用 Claude Code 克隆网站](/blog/clone-website-with-claude-code)。无 Artifact 的对话分析：[ChatGPT 与 Claude 的网站转提示词](/blog/website-to-prompt-chatgpt-claude)。多工具 UI 克隆：[Web 应用克隆：用 AI 复制任意 UI](/blog/clone-web-app-ui-with-ai)。只要一个带：[复制任意 UI](/blog/copy-ui-section-from-website-ai)。",
        "在 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 开始生成。更多见[博客](/blog)。",
      ],
    },
  ],
  faq: [
    {
      question: "什么是网站克隆提示词（或克隆网站的提示词）？",
      answer:
        "通常由公开 URL 经 LinkToPrompt 起步的结构化简报，固定区块顺序、CTA 与设计线索，让 AI 为你的产品重建一屏。对 Claude Artifacts，将该简报粘贴到 Claude 对话并要求单个 Artifact 预览。",
    },
    {
      question: "如何为 Claude Artifacts 制作克隆提示词？",
      answer:
        "将公开 URL 粘贴到 LinkToPrompt，生成 Rebuild（及可选 Design）提示词与可选全页截图，编辑技术栈与非目标，再粘贴到可打开 Artifact 的 Claude 对话。对话接受图像时附加截图；失败则用文本继续。",
    },
    {
      question: "这与 Claude Code 或 Web 应用克隆模板相同吗？",
      answer:
        "否。本指南是 URL → Claude Artifacts 粘贴路径。Claude Code 编辑仓库文件。Web 应用克隆提示词模板是可跨工具（含 Artifacts）复用的填空骨架。",
    },
    {
      question: "LinkToPrompt 是否同时提供克隆提示词和截图？",
      answer:
        "是。每次运行都会从公开 HTML 生成 AI 就绪文本提示词。全页截图为可选，捕获成功时显示在提示词旁。截图失败时文本克隆提示词仍可用。",
    },
    {
      question: "同一网站克隆提示词能否用于 v0、Lovable、Bolt、Cursor？",
      answer:
        "可以。从同一 LinkToPrompt 导出起步，再调整粘贴方式：Claude 一个 Artifact，v0/Lovable/Bolt 修剪块，Cursor 在仓库 @ markdown。各工具保持相同非目标。",
    },
    {
      question: "JavaScript 很重的网站能用吗？",
      answer:
        "LinkToPrompt 读取公开 HTML，不会完整执行页面 JavaScript，SPA 可能提取较薄。优先更静的公开 URL，或在提示 Claude Artifacts 前手动补上缺失标签。",
    },
    {
      question: "能否直接用克隆提示词上线他人站点品牌？",
      answer:
        "不能。用此流程为你的项目重建布局与结构或用于学习。除非有许可，请替换标志、商标与显著品牌资产。",
    },
  ],
};

export default translation;