import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "用 v0 克隆网站（URL → v0 提示词 + 截图）",
  description:
    "用 v0 克隆网站：将公开 URL 粘贴到 LinkToPrompt，生成适用于 v0 的 Markdown 提示词及可选全页截图，再用 Tailwind 和 shadcn/ui 重建。",
  readingTime: "11 分钟",
  sections: [
    {
      heading: "简短回答：URL → v0 提示词（+ 截图）",
      paragraphs: [
        "要**用 v0**（Vercel 的 UI 生成器）**克隆网站**，将公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或[首页工具](/#tool)），选择模式 **Rebuild this web app** 或 **Copy the design**，将目标工具设为 **v0**，然后复制 AI 就绪的 Markdown 提示词。将该简报粘贴到 v0，并可在同一提示框中可选附上 LinkToPrompt 的全页截图以提高版式保真度。按区块迭代（navbar、hero、pricing、dashboard），使用 Tailwind + shadcn/ui，再导出或安装到 Next.js App Router 项目。",
        "一句「在 v0 里克隆这个站」会让模型猜测标签和层级。冻结的 **website to prompt** / **v0.dev website clone prompt** 简报锁定公开 HTML 实际展示的内容。LinkToPrompt **不会**把截图发给 OpenAI；若截图失败，**文本提示词仍可用**。",
        "本指南**针对 v0**。Lovable 专用流程见[用 Lovable 克隆网站](/blog/clone-website-with-lovable)。构建器对比（Bolt、Lovable、v0 用于应用/商店壳层）见[将任意网站转为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。AI 构建器落地页：[从 URL 生成落地页提示词](/blog/landing-page-prompt-from-url)。跨工具的 React + Tailwind 框架见[网站 URL 转 React 与 Tailwind 代码](/blog/url-to-tailwind-react-prompt)。将构建器预览迁入 App Router：[Lovable.dev 转 Next.js](/blog/lovable-to-nextjs-prompt)或[HTML 转 Next.js 转换提示词](/blog/url-to-nextjs-prompt)。规格停止条件：[面向 AI 编码工具的提示词工程](/blog/prompt-engineering-ai-coding-tools)。更多见[博客](/blog)。",
      ],
    },
    {
      heading:
        "为何专用 v0 流程胜过模糊的「克隆这个 URL」",
      paragraphs: [
        "v0 擅长组件级 UI，配合 Tailwind 与 shadcn/ui 默认样式。它不会在聊天中途可靠爬取实时竞品站。交给它 LinkToPrompt 导出——结构、CTA 文案与可选全页图——才能把「做成类似这样」变成有依据的重构简报。",
        "LinkToPrompt 获取**公开 HTML**，用 OpenAI 构建文本提示词，并可通过截图 API 显示全页截图。它不完整执行 JS 繁重的 SPA；不在服务端存储 URL、提示词或截图。优先选择营销、文档或落地页 URL，标题与 CTA 出现在初始 HTML 中。",
        "尊重版权与商标：为自己的产品或学习重建版式与信息架构。除非获许可，替换 Logo、独特品牌资产与逐字营销宣称。",
      ],
      bullets: [
        "首次 v0 迭代：一个公开 URL / 一屏",
        "目标工具设为 **v0** 以匹配构建器表述",
        "可用时在 v0 内附上可选全页截图",
        "任何公开部署前换成自有品牌",
      ],
    },
    {
      heading:
        "分步：粘贴 URL → v0 提示词 → 重建 → Next.js",
      paragraphs: [
        "**1. 在 LinkToPrompt 粘贴公开 URL。** 打开 [/#tool](/#tool)。选关键文案在初始 HTML 中的页面——而非仅登录的后台。",
        "**2. 选择模式与目标工具 `v0`。** **Rebuild this web app** 用于区块顺序、区域与 CTA。**Copy the design** 当你主要需要颜色、字体角色与间距。目标工具 **v0**。按需选择输出语言。",
        "**3. 复制 Markdown（与截图）。** 编辑产品名，删减嘈杂的页脚/法律行，添加技术栈说明（「Next.js App Router、TypeScript、Tailwind、shadcn/ui」）。出现全页截图时下载。截图失败则仅用文本继续。",
        "**4. 粘贴到 v0。** 将清理后的 Markdown 放入 v0 提示框。可选附上 LinkToPrompt 截图以提高视觉版式保真。先要求一屏——而非整个产品。",
        "**5. 按区块迭代。** 先 navbar，再 hero，再 pricing 或 dashboard 带。优先 Tailwind 工具类与 shadcn/ui 基元；当简报指定不同圆角、密度或 CTA 强调时在后续覆盖默认。",
        "**6. 导出/安装到 Next.js App Router。** 接受生成，导出或复制组件到仓库，在 `app/` 下接好路由。把 v0 当作版式加速器；本地做响应式与无障碍检查。",
      ],
      bullets: [
        "编辑过的 markdown 优于无法复用的一次性聊天粘贴",
        "截图可选；文本是核心交付物",
        "首轮全屏偏差时每次迭代一条带",
        "验收标准与提示词中的字符串绑定",
      ],
    },
    {
      heading:
        "在 v0 中细化 Tailwind + shadcn/ui 提示词的技巧",
      paragraphs: [
        "先写一行技术栈标题，再接 LinkToPrompt 的 Rebuild（及可选 Design）块。示例：「单屏营销页。Next.js App Router。Tailwind CSS。优先 shadcn/ui。仅模拟数据。勿编造证言、指标或奖项。」",
        "当 v0 滑向通用卡片网格时，只粘贴不匹配区块并引用验收标准——「主 CTA 文案与提示词一致」「导航含 rebuild 段列出的五项」。先结构；再对照截图调间距与颜色。",
        "导出后 React + Tailwind 文件边界见[网站 URL 转 React 与 Tailwind](/blog/url-to-tailwind-react-prompt)。停止条件与非目标见[面向 AI 编码工具的提示词工程](/blog/prompt-engineering-ai-coding-tools)。构建器预览后的 App Router 交接见[Lovable.dev 转 Next.js](/blog/lovable-to-nextjs-prompt)。",
      ],
    },
    {
      heading: "如实说明的限制",
      paragraphs: [
        "LinkToPrompt 只读取**公开 HTML**。需登录页、付费墙与 localhost 不在范围内。JS 繁重的 SPA 可能提取很少，因为页面 JS 未完整执行——优先静态营销或文档 URL，或在粘贴到 v0 前手动补全缺失区域。",
        "可选截图用于锚定间距与视觉权重；生成提示词从不需要，且 LinkToPrompt 不把截图发给 OpenAI。上线前务必替换第三方 Logo 与显著品牌元素。",
        "对比完整应用/商店壳层的构建器？见[网站转 Lovable、Bolt 与 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。更倾向 IDE 代理？见[用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。从[首页工具](/#tool)重新开始或浏览[博客](/blog)。",
      ],
    },
  ],
  faq: [
    {
      question: "如何用 URL 在 v0 中克隆网站？",
      answer:
        "将公开 URL 粘贴到 LinkToPrompt，选择 Rebuild 或 Copy the design，目标工具设为 v0，复制 Markdown 提示词（及可选全页截图），粘贴到 v0，用 Tailwind 与 shadcn/ui 迭代，再导出到 Next.js App Router 项目。",
    },
    {
      question: "什么是 v0.dev website clone prompt？",
      answer:
        "它是 AI 就绪的 Markdown 简报——来自公开 HTML 的结构、标签与版式线索——可选配全页截图。你将该冻结简报粘贴到 v0，而不是指望模型在聊天中浏览实时站点。",
    },
    {
      question: "v0 该用 Rebuild 还是 Copy the design？",
      answer:
        "Rebuild 用于区块顺序、区域与 CTA。Copy the design 用于颜色、字体与间距。许多流程两者都跑，粘贴到 v0 前合并各段。",
    },
    {
      question: "是否必须在 v0 中附上全页截图？",
      answer:
        "不必。文本提示词单独由公开 HTML 生成。截图成功时在 v0 提示框中附上有助于版式保真。若无图像，继续用文本提示词即可。",
    },
    {
      question:
        "能把网站 URL 转成 v0 的 shadcn/Tailwind 重建吗？",
      answer:
        "可以。生成面向 v0 的 LinkToPrompt 简报，让 v0 产出与提示词标签和层级一致的 Tailwind + shadcn/ui 组件，再导出到你的 Next.js App Router 仓库。发布前替换第三方品牌。",
    },
    {
      question:
        "JS 繁重的 SPA 或需登录页面能用吗？",
      answer:
        "LinkToPrompt 读公开 HTML 且不完整执行页面 JavaScript，SPA 可能提取很少。需登录页面不在范围内。优先公开营销或文档 URL，或手动补全缺失区域。",
    },
    {
      question:
        "与 Bolt / Lovable / v0 对比指南相同吗？",
      answer:
        "不同。该指南对比用于应用与商店构建的 Bolt、Lovable 与 v0。本文是专用 v0 流程：LinkToPrompt → v0 提示词（+ 截图）→ Tailwind/shadcn 迭代 → Next.js 导出。",
    },
  ],
};

export default translation;