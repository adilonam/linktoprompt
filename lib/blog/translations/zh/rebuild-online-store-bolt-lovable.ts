import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "用 Bolt 或 Lovable 重建在线商店（URL 提示词 + 截图）",
  description:
    "将任意公开商店或商品页转为 Bolt.new 或 Lovable 的 AI 商店构建提示词，并可选附带整页截图——再用模拟目录数据重建。",
  readingTime: "12 分钟",
  sections: [
    {
      heading: "简短结论：商店 URL → Bolt/Lovable 提示词 + 截图",
      paragraphs: [
        "要用 **Bolt.new** 或 **Lovable** 重建**在线商店**或电商页面，将公开的产品、系列或店面 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或[首页工具](/#tool)）。你会得到可交给 AI 的**文本提示词**（固定标签、区块顺序和商品卡片线索），以及**可选的整页截图**。将两者一并粘贴到 Bolt 或 Lovable 作为商店构建简报——不要只靠一句「克隆这家店」的聊天。",
        "LinkToPrompt 只读取**公开 HTML**，不会完整运行重度 JavaScript 的店面。若截图不可用，**文本提示词仍可用**。本指南针对**单一商店界面**（首页、系列或 PDP），不是完整支付后端。",
        "任意站点的 Lovable/Bolt/v0 粘贴步骤见 [将任意网站转为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。落地页转化结构见 [落地页重建提示词](/blog/rebuild-landing-page-prompt)。停止条件见 [面向 AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "商店重建提示词必须捕捉什么",
      paragraphs: [
        "当模型臆造「三张商品卡 + 假 testimonial」的通用版式时，AI 构建器里的店面常会失败。好的商店简报要写明你实际看到的**区域**：公告栏、页头/导航、主视觉或类目横幅、商品网格（列数与卡片字段）、筛选/排序 UI（如有）、信任条、页脚链接和主要 CTA（「加入购物车」「浏览系列」）。",
        "商品卡通常需要：标题、价格（或区间）、图片 alt 或占位说明、徽章文案（「特惠」「新品」）和次要操作。PDP 需要：图库、描述、标题、价格、变体选择（尺码/颜色）仅作标签、数量控件、主购买按钮，以及折叠下方的标签页（描述、配送、评价），并写明诚实的「模拟评价文案」规则。",
        "尽早写明**非目标**：无真实支付网关、无库存同步、无后台、仅模拟 SKU。这样 Bolt 和 Lovable 不会搭出你没要求的一半电商平台。",
      ],
      bullets: [
        "首轮每次一个公开 URL（首页、PLP 或 PDP——不是整个目录）",
        "模拟商品与价格仅来自提示词正文",
        "明确非目标：结账 API、税费、运费计算器",
        "不编造评分、评价数量或「畅销」说法",
      ],
    },
    {
      heading: "分步：LinkToPrompt → Bolt 或 Lovable",
      paragraphs: [
        "**1. 选一个公开商店 URL。** 优先营销店面、系列页或商品页，且标题与价格在初始 HTML 中可见。仅登录可用的购物车和重型 SPA 结账往往提取很薄——见 [工作原理](/how-it-works)。",
        "**2. 在 LinkToPrompt 生成。** 打开 [/#tool](/#tool)，粘贴 URL，选 **Rebuild this web app**，目标工具设为 **Bolt** 或 **Lovable**，若打算附图为可选截图保持开启。生成后编辑：修正品牌名、删法务/页脚噪音、列出你关心的模拟商品行。",
        "**3. 下载截图。** 捕获成功时，将整页图与 markdown 一并保存。截图**不会**由 LinkToPrompt 发给 OpenAI；OpenAI 仅用提取的 HTML 生成文本提示词。失败则仅用文本继续。",
        "**4. 粘贴到 Bolt 或 Lovable。** 以一行目标开头（「将此系列页重建为带模拟数据的演示商店；无结账」）。粘贴清理后的 markdown。若构建器接受图片，同一轮附上截图。先索要简短区块计划再写代码。",
        "**5. 用清单迭代。** 对照提示词比较导航标签、卡片字段顺序和 CTA 动词。只回复不匹配处——「网格是 3 列不是 4」「价格字符串须与提示词一致」——不要说「做得更高级」。",
      ],
      bullets: [
        "生成前将目标工具设为 Bolt 或 Lovable",
        "编辑后的 markdown 是唯一准绳，不是聊天中途的竞品 live URL",
        "截图可选；文本提示词必需",
        "结构一致前只做一屏，再打磨视觉",
      ],
    },
    {
      heading: "示例提示词结构（Bolt.new / Lovable 商店构建器）",
      paragraphs: [
        "将 LinkToPrompt 导出整理成可执行的简报。当有人搜索 **bolt.new lovable ai shop builder prompt** 时使用此骨架：",
      ],
      bullets: [
        "目标：将此单一店面/系列/商品屏重建为演示商店",
        "技术栈：React + Tailwind（或构建器默认）；仅模拟数据；无 auth；无支付提供商",
        "非目标：实时库存、Stripe/PayPal、订单邮件、多店后台",
        "参考：在「Page structure」下粘贴清理后的 LinkToPrompt rebuild markdown",
        "目录：列出 N 个模拟商品，含标题、价格及提示词中的短描述",
        "视觉：附可选整页截图；标签以文本为准，间距以图为准",
        "验收：区块顺序一致；卡片字段一致；无编造 testimonial、评分或奖项",
      ],
    },
    {
      heading: "店面演示：Bolt 与 Lovable",
      paragraphs: [
        "**Bolt** 在提示词像产品简报时往往表现好：界面名、用户任务（「浏览系列并打开商品」）、字段和主要操作。先写技术栈与非目标，再贴 LinkToPrompt 正文。首次生成后，将导航与价格字符串与提示词 diff。",
        "**Lovable** 在聊天中类似：先贴编辑后的导出，尽可能附截图，并禁止编造社会证明。范围收紧——一个商店首页或一个 PDP——再要购物车抽屉或多步结账 UI。",
        "若之后要把预览放进自有的 Next.js App Router 仓库，见 [Lovable.dev 到 Next.js：AI 提示词工作流](/blog/lovable-to-nextjs-prompt)。若用 Cursor 或 Copilot 而非托管构建器，见 [用 Cursor 克隆网站](/blog/clone-website-with-cursor) 与 [用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。",
      ],
    },
    {
      heading: "电商页面的诚实局限",
      paragraphs: [
        "许多现代商店用 JavaScript 注水商品网格。即使截图看似完整，LinkToPrompt 也可能只返回很薄的壳。此时保留截图作版式参考，在发给 Bolt 或 Lovable 前手动把可见的商品标题/价格写入提示词。",
        "LinkToPrompt 不在服务端存储 URL、提示词或截图。将导出当作草稿：面向客户前用你自己的品牌替换竞品品牌。版权、商标与 trade dress 仍适用于独特店面设计与素材。",
        "切勿让模型编造公开页正文中没有的转化指标、评价分数或稀缺徽章。免费截图替代方案见 [从任意 URL 免费整页网站截图](/blog/full-page-website-screenshot-free)。",
      ],
    },
    {
      heading: "相关工作流",
      paragraphs: [
        "通用构建器粘贴路径：[将任意网站转为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。跨工具 UI 克隆：[用 AI 克隆 Web 应用 UI](/blog/clone-web-app-ui-with-ai)。URL 基础：[将网站转为 AI 提示词](/blog/turn-website-into-ai-prompt)。",
        "规格清单：[面向 AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。可复用骨架：[Web 应用克隆提示词模板](/blog/web-app-clone-prompt-template)。浏览 [博客](/blog)，或打开 [LinkToPrompt](https://www.linktoprompt.com/) 立即生成商店提示词。",
      ],
    },
  ],
  faq: [
    {
      question:
        "LinkToPrompt 能否从商店 URL 生成 Bolt.new 或 Lovable 的商店构建提示词？",
      answer:
        "可以。粘贴公开的商店、系列或商品 URL，选择 Rebuild，目标设为 Bolt 或 Lovable，复制可交给 AI 的 markdown。可选整页截图可与提示词并列作视觉锚定。",
    },
    {
      question:
        "在 Bolt 或 Lovable 重建店面是否必须有截图？",
      answer:
        "不必。文本提示词独立生成。捕获成功且构建器接受图片时使用截图；失败则继续用文本，自行记录视觉缺口。",
    },
    {
      question: "这会重建我的整个电商后端吗？",
      answer:
        "不会。首轮限定为一个可见界面加模拟目录数据。真实支付、库存、税费和订单系统超出 URL 转提示词 UI 简报的范围。",
    },
    {
      question: "若提取的提示词里商品网格为空怎么办？",
      answer:
        "许多商店用客户端 JavaScript 渲染商品。优先选初始 HTML 中能看到商品标题的 URL，或在发给 Bolt 或 Lovable 前手动把可见商品行写入提示词。",
    },
    {
      question: "克隆竞品商店设计可以吗？",
      answer:
        "可将公开页面作学习或原型参考，再用你自己的品牌、文案与图片重建。版权、商标与 trade dress 仍然适用。LinkToPrompt 不授予你对所抓取站点的权利。",
    },
    {
      question: "在应用中从哪里开始？",
      answer:
        "打开 linktoprompt.com 首页工具，粘贴公开商店 URL，生成提示词（及可选截图），编辑 markdown，再粘贴到 Bolt 或 Lovable。",
    },
  ],
};

export default translation;