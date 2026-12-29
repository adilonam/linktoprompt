import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "从 URL 生成落地页提示词（AI 构建器）",
  description:
    "基于真实参考 URL，为 v0、Lovable、Bolt 或 Cursor 编写落地页提示词，并可附带整页截图。免费，无需登录。",
  readingTime: "10 分钟",
  sections: [
    {
      heading: "TL;DR：如何从 URL 编写落地页提示词？",
      paragraphs: [
        "**TL;DR —** **落地页提示词**（或用于重建的 **prompt for landing page**）最好从**真实公开参考 URL** 出发，而不是含糊的「做一个现代落地页」。将 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 的 **Rebuild** 模式，生成 AI 就绪的文本摘要加**可选整页截图**，编辑技术栈/非目标/CTA，再粘贴到 **v0、Lovable、Bolt 或 Cursor**。免费，无需登录。若截图失败，**文本提示词仍可用**.",
        "本指南讲的是 **URL → 构建器交接**。若要更深入的转化地图/验收标准骨架（hero、背书、FAQ、停止条件），见 [面向 AI 编码工具的落地页提示词](/blog/rebuild-landing-page-prompt)。提取基础：[将网站变成 AI 提示词](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "为何从真实参考 URL 开始写落地页提示词？",
      paragraphs: [
        "单纯的「prompt for landing page」容易变成模板布局：通用 hero、三张功能卡、虚构证言。公开 URL 能根据你实际看到的 HTML 固定**区块顺序、标题、CTA 动词和背书区块形态**.",
        "LinkToPrompt 获取公开 HTML（含 SSRF 检查），提取有用页面信号，并用 OpenAI 为你的目标工具生成精炼的重建提示词。可选截图用于间距与密度——LinkToPrompt **不会**把它发给 OpenAI，文本生成也不等待截图是否成功.",
        "如实说明限制：JavaScript 较多的页面可能提取较少；仅登录和 localhost URL 不在范围；URL、提示词和截图不会在服务端存储。产品流程：[工作原理](/how-it-works).",
      ],
      bullets: [
        "参考 URL → 固定文案与区块顺序",
        "可选整页截图体现视觉权重",
        "粘贴到构建器前编辑品牌与非目标",
        "截图失败时文本提示词仍可用",
      ],
    },
    {
      heading: "如何在 LinkToPrompt 中生成落地页提示词？",
      paragraphs: [
        "1. 打开 [LinkToPrompt](https://www.linktoprompt.com/en#tool)—无需账号。",
        "2. 粘贴一条**公开**营销或落地页 URL，文案出现在初始 HTML 中。",
        "3. 选择 **Rebuild this web app**（需要 token 角色时添加 **Copy the design**）。目标选 **v0**、**Lovable**、**Bolt**、**Cursor** 或 **generic**.",
        "4. 若构建器支持图片，保持可选截图开启。",
        "5. 生成后编辑：主 CTA 文案、哪些背书块为占位、技术栈（「Next.js + Tailwind」或构建器默认）、非目标（「单页、无认证、仅模拟数据、不虚构统计」）。",
        "6. 将整理后的 markdown 粘贴到构建器；有截图时在同轮附上。",
      ],
    },
    {
      heading: "v0、Lovable、Bolt 和 Cursor 应如何使用同一提示词？",
      paragraphs: [
        "LinkToPrompt 导出内容相同。变化的是**如何粘贴以及下一步问什么**。下表仅列流程事实——无排名或虚构成功率.",
      ],
      table: {
        headers: [
          "构建器",
          "先粘贴什么",
          "截图习惯",
          "首次跟进提问",
        ],
        rows: [
          [
            "v0",
            "简短技术栈行 + 精简 Rebuild 块（hero → 背书 → CTA）",
            "聊天支持图片时附上",
            "一个落地屏；之后再导出到你的应用",
          ],
          [
            "Lovable",
            "产品语言 + 区块地图；关闭未用的 auth/db 模板",
            "有则附上；仅文本也可",
            "单页营销；仅模拟数据",
          ],
          [
            "Bolt",
            "同一 Rebuild 摘要；明确命名路由/区块",
            "有则附上；仅文本也可",
            "单页范围；不虚构价格档位",
          ],
          [
            "Cursor",
            "保存 `references/landing-spec.md`（+ PNG）并 @ 提及两者",
            "间距以图为准；字符串用 markdown",
            "将带状区块映射到 `app/page.tsx` + 组件；先计划再实现",
          ],
        ],
      },
    },
    {
      heading: "每次落地页重建提示词应包含什么？",
      paragraphs: [
        "写明**唯一主行动**及次要 CTA，按钮文案与导出完全一致。自上而下列出带状区块：hero、社会证明、功能网格、对比或价格预告、FAQ、页脚 CTA.",
        "区分神圣与装饰：哪些字符串必须与参考一致以便 QA，哪些用品牌语气改写。禁止文本摘要中未出现的虚构证言、奖项和指标.",
        "用散文写响应式说明（`md` 处堆叠卡片、是否 sticky 导航）。更完整的转化清单与验收模式：[面向 AI 编码工具的落地页提示词](/blog/rebuild-landing-page-prompt)。明确停止条件：[面向 AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "主 CTA 动词 + 目标（锚点或路由）",
        "与参考一致的区块顺序",
        "徽标、引用、统计的占位规则",
        "明确非目标（认证、CMS、多页导航）",
      ],
    },
    {
      heading: "何时附上可选整页截图？",
      paragraphs: [
        "当间距、hero 裁切或卡片密度重要且构建器接受多模态输入时附上图片。**文案与区块顺序**以 markdown 为准；**外观**用图片.",
        "截图失败则继续用文本提示词，自行记录视觉未知项。免费截图与浏览器替代：[免费网站缩略图与首页截图](/blog/full-page-website-screenshot-free)。搭配理由：[仅截图 vs URL 转提示词](/blog/screenshot-to-code-vs-url-to-prompt).",
      ],
    },
    {
      heading: "接下来应读哪些相关指南？",
      paragraphs: [
        "构建器粘贴细节：[网站到 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。Cursor 文件流程：[用 Cursor 复制/克隆网站](/blog/clone-website-with-cursor)。App Router 脚手架：[HTML 转 Next.js 转换提示词](/blog/url-to-nextjs-prompt)。多工具 UI 克隆：[Web 应用 UI 克隆提示词](/blog/clone-web-app-ui-with-ai)。先做聊天分析：[网站转提示词生成器](/blog/website-to-prompt-chatgpt-claude).",
        "在 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 开始生成。更多见[博客](/blog)。",
      ],
    },
  ],
  faq: [
    {
      question: "什么是落地页提示词（prompt for landing page）？",
      answer:
        "面向 AI 构建器的结构化摘要，映射转化区块、主副 CTA、背书块与非目标——最好通过 LinkToPrompt Rebuild 模式从公开参考 URL 开始，并可选整页截图.",
    },
    {
      question: "如何从 URL 编写落地页提示词？",
      answer:
        "将公开落地或营销 URL 粘贴到 LinkToPrompt，生成 Rebuild 提示词（及可选截图），编辑技术栈、CTA 与非目标，再粘贴到 v0、Lovable、Bolt 或 Cursor。截图失败则继续用文本提示词.",
    },
    {
      question: "与 rebuild landing page prompt 指南有何不同？",
      answer:
        "本文聚焦 URL → v0/Lovable/Bolt/Cursor 交接。rebuild landing page prompt 指南在已有摘要后更深入讲解转化地图、区块清单与验收标准.",
    },
    {
      question: "LinkToPrompt 会同时提供落地页提示词和截图吗？",
      answer:
        "会。Rebuild 模式从公开 HTML 返回 AI 就绪文本提示词；截图成功时旁边显示可选整页截图。截图失败时文本提示词仍可用.",
    },
    {
      question: "落地页应使用 LinkToPrompt 哪种模式？",
      answer:
        "Rebuild 用于区块结构与 CTA；需要颜色、字体与间距角色时添加 Copy the design。许多团队在粘贴到构建器前将两者合并为一个提示词.",
    },
    {
      question: "能否在 v0、Lovable、Bolt 和 Cursor 中使用同一提示词？",
      answer:
        "可以。从同一 LinkToPrompt 导出开始，再调整粘贴方式：v0/Lovable/Bolt 用精简块，Cursor 用仓库内 markdown @ 提及。保持单一主 CTA 与各工具相同的非目标.",
    },
    {
      question: "JavaScript 较多的落地页能用吗？",
      answer:
        "LinkToPrompt 读取公开 HTML，不会完整执行页面 JavaScript，SPA 可能提取较少。优先选更静态的公开 URL，或在提示前手动补上缺失的 FAQ/价格行.",
    },
  ],
};

export default translation;