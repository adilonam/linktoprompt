import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "موجّه تحويل HTML إلى Next.js (من أي URL)",
  "description": "موجّه تحويل HTML إلى Next.js من أي URL عام: ملخص App Router (layout.tsx وpage.tsx وServer vs Client) ولقطة شاشة كاملة اختيارية. مجانًا.",
  "readingTime": "13 دقيقة",
  "sections": [
    {
      "heading": "ملخص سريع: ما هو موجّه تحويل HTML إلى Next.js من رابط؟",
      "paragraphs": [
        "**ملخص سريع —** **موجّه تحويل HTML إلى Next.js** يحوّل إشارات HTML المستخرجة من صفحة عامة إلى ملخص إعادة بناء لـ Next.js App Router—`app/layout.tsx` و`app/page.tsx` وServer مقابل Client Components وMetadata API ورموز Tailwind—مع لقطة شاشة كاملة اختيارية. الصق الرابط في [LinkToPrompt](https://www.linktoprompt.com/en) (أو [/#tool](/#tool))، اختر **إعادة بناء تطبيق الويب هذا** و/أو **نسخ التصميم**، أنشئ الموجّه، ثم اطلب من Cursor أو v0 أو Claude Code أو Lovable أو Bolt أو GitHub Copilot هيكل App Router. مجانًا، دون تسجيل دخول. إذا تعذّرت اللقطة، **يبقى الموجّه النصي يعمل**.",
        "نقل **معاينة Lovable/Bolt/v0** إلى App Router دليل مختلف: [Lovable.dev إلى Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new إلى Next.js](/blog/bolt-to-nextjs-prompt). React + Tailwind عام دون اصطلاحات App Router: [رابط URL إلى موجّه React & Tailwind](/blog/url-to-tailwind-react-prompt). تعيين shadcn أولًا: [رابط URL إلى shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "كيف تكتب موجّه تحويل HTML إلى Next.js من رابط موقع؟",
      "paragraphs": [
        "تفشل معظم محادثات «أعد بناء هذا في Next.js» عند لصق رابط عاري فقط. النموذج يختلق المسارات والنصوص ويتجاهل حدود App Router. تصدير LinkToPrompt يجمّد **ما يعرضه HTML العام فعليًا**—تسميات التنقل وترتيب العناوين وأفعال CTA وإشارات التصميم—حتى تربط كل مقطع بـ `layout.tsx` / `page.tsx` / مكوّنات مركّزة بدل التخمين.",
        "افتح [LinkToPrompt](https://www.linktoprompt.com/en). الصق **رابط http(s) عام** تظهر فيه البنية في HTML الأولي (صفحات التسويق والوثائق غالبًا أفضل من أغلفة ثقيلة تُعرَض بالعميل). فضّل **إعادة بناء تطبيق الويب هذا** لترتيب الأقسام وCTA؛ أضف **نسخ التصميم** عند حاجتك لأدوار اللون/الخط/التباعد كرموز ثيم Tailwind أو متغيرات CSS.",
        "أنشئ، راجع Markdown، صحّح أسماء المنتجات، وحمّل لقطة الشاشة الكاملة الاختيارية. ابدأ بسطر المكدس: «Next.js App Router وTypeScript وTailwind CSS. Server Components افتراضيًا؛ أضف `'use client'` للتفاعل فقط. Metadata API للعنوان/الوصف.» مسار المنتج: [كيف يعمل](/how-it-works)."
      ],
      "bullets": [
        "رابط عام واحد / شاشة واحدة لكل مرور App Router أول",
        "Rebuild للمناطق؛ Design للرموز التي تربطها بـ Tailwind/`@theme`",
        "سمِّ `app/layout.tsx` و`app/page.tsx` وملفات المكوّنات في رأس المكدس",
        "أرفق لقطة الشاشة الكاملة عندما يقبل الأداة الصور"
      ]
    },
    {
      "heading": "ماذا يجب أن يطلب موجّه التحويل من وكيل البرمجة؟",
      "paragraphs": [
        "بعد ملخص LinkToPrompt، أخبر وكيل البرمجة بأجزاء App Router المطلوبة. اجعل الطلب **بشكل معماري**—حدود الملفات وقواعد العرض—لا ادعاءات منتج مختلقة.",
        "رأس عملي: جذر `app/layout.tsx` (خطوط، CSS عام، chrome مشترك)، `app/page.tsx` للشاشة، Server Components افتراضيًا، Client Components للقوائم/النماذج/الحوارات فقط، و`export const metadata` (أو `generateMetadata`) متوافقًا مع العنوان/الوصف في الملخص. اربط أدوار اللون/الخط/التباعد في وضع Design بأدوات Tailwind أو رموز الثيم قبل الصقل.",
        "عادات ملفات Cursor: [استنساخ موقع مع Cursor](/blog/clone-website-with-cursor). تصدير v0 → Next.js: [استنساخ موقع مع v0](/blog/clone-website-with-v0). شروط إيقاف المواصفات: [هندسة الموجّهات لأدوات البرمجة بالذكاء الاصطناعي](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = غلاف مشترك؛ `page.tsx` = تركيب هذه الشاشة",
        "Server Components افتراضيًا؛ Client Components للتفاعل فقط",
        "Metadata API للعنوان/الوصف من الملخص المجمّد",
        "بيانات وهمية فقط؛ بلا مصادقة أو APIs حية في المرور الأول"
      ]
    },
    {
      "heading": "موجّه تحويل HTML إلى Next.js (قالب جاهز للصق)",
      "paragraphs": [
        "استخدم هذا كـ **موجّه تحويل HTML إلى Next.js** قابل لإعادة الاستخدام بعد تنظيف تصدير LinkToPrompt. الصق الكتلة في Cursor أو Claude Code أو GitHub Copilot أو v0 أو Lovable أو Bolt، ثم أرفق لقطة الشاشة الكاملة الاختيارية عندما تقبل الأداة الصور.",
        "**الهدف** — حوّل الشاشة المرجعية إلى عرض Next.js App Router مع بيانات وهمية. طابق ترتيب الأقسام وتسميات CTA الأساسية من مواصفة المرجع. لا تخترع أسعارًا أو شهادات أو تقييمات أو مقاييس أو جوائز.",
        "**مواصفة المرجع** — الصق هنا markdown LinkToPrompt Rebuild (وDesign اختياري) المنظّف. اعتبرها معيارية للتسميات والتسلسل الهرمي وأفعال CTA.",
        "**مرجع بصري** — إن أُرفقت لقطة شاشة كاملة، استخدمها للتباعد والمحاذاة والوزن البصري فقط. فضّل النصوص من markdown عند اختلافها عن تخمينات OCR.",
        "**المكدس** — Next.js App Router وTypeScript وTailwind CSS. جذر `app/layout.tsx` للخطوط وCSS العام وchrome المشترك. `app/page.tsx` لهذه الشاشة. Server Components افتراضيًا؛ أضف `'use client'` للقوائم والنماذج والحوارات أو تفاعل آخر فقط. استخدم `next/image` للصور و`next/link` للتنقل الداخلي. اربط أدوار اللون/الخط/التباعد في وضع Design بأدوات Tailwind أو رموز الثيم.",
        "**Metadata** — أضف `export const metadata` (أو `generateMetadata`) ليطابق العنوان/الوصف الملخص المجمّد. لا تخترع ادعاءات SEO غير موجودة في الموجّه.",
        "**غير الأهداف** — بلا مصادقة، بلا APIs حية، بلا دفعات، بلا نسخ شعارات أطراف ثالثة أو علامات لفظية مسجّلة في الواجهة.",
        "**العملية** — (1) حدّد الملفات والمكوّنات، (2) نفّذ بنية `layout.tsx` / `page.tsx` والنص، (3) اربط `next/link` + `next/image`، (4) طابق التباعد مع اللقطة إن وُجدت، (5) توقّف ولخّص الفروقات مقابل قائمة القبول.",
        "**قائمة القبول** — تسميات التنقل الأساسية تطابق المواصفة؛ H1 البطل وCTA الأساسي يطابقان المواصفة؛ عدد وترتيب الأقسام يطابقان؛ Server Components افتراضيًا مع جزر Client فقط حيث يلزم؛ بلا إحصاءات أو شهادات مختلقة؛ علامتك فقط."
      ],
      "bullets": [
        "الصق markdown LinkToPrompt تحت مواصفة المرجع قبل طلب الملفات",
        "سمِّ `app/layout.tsx` و`app/page.tsx` و`next/image` و`next/link` في رأس المكدس",
        "البنية أولًا، الصقل البصري ثانيًا",
        "رابط عام واحد / شاشة واحدة لكل مرور تحويل أول"
      ]
    },
    {
      "heading": "كيف تنفّذ التحويل في ثلاث خطوات قصيرة؟",
      "paragraphs": [
        "**1. جمّد الصفحة.** أنشئ تصدير Rebuild (+ Design اختياري) من رابط عام في [LinkToPrompt](https://www.linktoprompt.com/en)، صحّح أسماء المنتجات، وحمّل اللقطة إن وُجدت.",
        "**2. الصق القالب.** ضع كتلة النسخ أعلاه في أداة البرمجة، أدخل markdown المنظّف تحت مواصفة المرجع، وأرفق اللقطة عندما تقبل الأداة الصور.",
        "**3. تحقق من القبول.** أكّد تسميات التنقل وH1 وأفعال CTA وترتيب الأقسام مقابل الموجّه قبل أي مرور صقل. وسّع شروط التوقف مع [هندسة الموجّهات لأدوات البرمجة بالذكاء الاصطناعي](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "كيف يتغيّر الموجّه بين HTML/CSS وReact + Tailwind وNext.js App Router؟",
      "paragraphs": [
        "تصدير LinkToPrompt هو نفس الملخص المجمّد. الفرق في **رأس المكدس وخريطة الملفات**. الجدول أدناه **حقائق معمارية فقط**—بلا ترتيب أو معايير أو ادعاءات أداء مختلقة."
      ],
      "table": {
        "headers": [
          "المكدس المستهدف",
          "تركيز الملف / المخرجات المعتاد",
          "ما يجب أن يؤكّد عليه الموجّه",
          "دليل LinkToPrompt ذو الصلة"
        ],
        "rows": [
          [
            "HTML وCSS ثابت",
            "ترميز صفحة واحدة + ورقة أنماط",
            "معالم، تسمية الفئات، بلا وقت تشغيل إطار عمل",
            "رابط URL إلى موجّه HTML & CSS"
          ],
          [
            "React + Tailwind (عام)",
            "مكوّنات + فئات مساعدة",
            "شجرة مكوّنات وprops وبيانات وهمية؛ محايد للإطار",
            "رابط URL إلى موجّه React & Tailwind"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx` و`app/page.tsx` وفصل Server/Client وMetadata",
            "قطعة المسار وافتراضيات RSC وmetadata ورموز Tailwind",
            "هذا الدليل (موجّه تحويل HTML إلى Next.js)"
          ],
          [
            "معاينة Lovable/Bolt/v0 → Next.js",
            "نقل رابط معاينة باني إلى App Router",
            "رابط معاينة عام كمصدر؛ ثم هيكل App Router",
            "Lovable.dev إلى Next.js"
          ]
        ]
      }
    },
    {
      "heading": "متى ترفق لقطة الشاشة الكاملة الاختيارية؟",
      "paragraphs": [
        "النص يثبّت **التسميات والتسلسل وأدوار الرموز**. لقطة الشاشة الكاملة تثبّت **الوزن البصري**—فسيح مقابل كثيف، عرض ثابت مقابل مرن، قص البطل، كثافة البطاقات. أرفق الصورة عندما يقبل أداة البرمجة إدخالًا متعدد الوسائط.",
        "**Cursor / Claude Code / GitHub Copilot:** احفظ `references/page-spec.md` و`references/page.png`، أشر إليهما بـ @، واطلب مسارات App Router وأدوات Tailwind وفحوص قبول مقابل تسميات الموجّه.",
        "**v0 / Lovable / Bolt:** الصق سطر مكدس قصيرًا + كتلة Rebuild/Design مختصرة؛ أرفق الصورة؛ اطلب شاشة واحدة. إن فشل الالتقاط، تابع بالموجّه النصي—LinkToPrompt لا يوقف التوليد بسبب نجاح اللقطة.",
        "تُلتقط لقطات الشاشة عبر وكيل خادم للعرض والتنزيل؛ LinkToPrompt **لا** يرسلها إلى OpenAI. مواد مرتبطة: [لقطة شاشة إلى موجّه لإعادة بناء المواقع](/blog/screenshot-to-prompt-website-rebuild). خيارات مجانية: [صورة مصغّرة للموقع ولقطة الصفحة الرئيسية](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "ما حدود استخراج الرابط المبني على HTML؟",
      "paragraphs": [
        "LinkToPrompt يقرأ **HTML عامًا** فقط ولا ينفّذ صفحات ثقيلة بـ JavaScript بالكامل. قد تستخرج SPA وتطبيقات مدفوعة ولوحات تسجيل دخول فقط بشكل ضعيف—فضّل رابط تسويق ثابت أو أضف المناطق الناقصة يدويًا قبل طلب ملفات App Router.",
        "OpenAI يعالج HTML المستخرج لتوليد الموجّه النصي. اللقطات الاختيارية للعرض/التنزيل فقط ولا يرسلها LinkToPrompt إلى OpenAI. المنتج لا يخزّن الروابط أو الموجّهات أو اللقطات على الخادم. التوليد محدود المعدل لكل IP.",
        "تحتاج بدائيات shadcn فوق App Router؟ انظر [رابط URL إلى shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). تفضّل شجرة React عامة دون تسمية مسارات Next.js؟ انظر [رابط URL إلى React & Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "أي مسارات عمل مرتبطة تناسب موجّه التحويل هذا؟",
      "paragraphs": [
        "ابدأ من [LinkToPrompt](https://www.linktoprompt.com/en) أو [/#tool](/#tool). جولة المنتج: [كيف يعمل](/how-it-works). معاينة Lovable → App Router: [Lovable إلى Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new إلى Next.js](/blog/bolt-to-nextjs-prompt). بناة صفحات هبوط: [موجّه صفحة هبوط من رابط](/blog/landing-page-prompt-from-url). Cursor: [استنساخ مع Cursor](/blog/clone-website-with-cursor). المزيد في [المدونة](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "ما هو موجّه تحويل HTML إلى Next.js؟",
      "answer": "ملخص إعادة بناء منظّم—غالبًا من رابط عام عبر LinkToPrompt—يطلب من أداة برمجة بالذكاء الاصطناعي هيكل Next.js App Router (layout.tsx وpage.tsx وServer مقابل Client Components وMetadata API وTailwind) بناءً على HTML عام مستخرج، مع لقطة شاشة كاملة اختيارية."
    },
    {
      "question": "كيف أحوّل رابط موقع إلى موجّه Next.js App Router؟",
      "answer": "الصق رابطًا عامًا في LinkToPrompt، أنشئ موجّه Rebuild و/أو Design مع لقطة كاملة اختيارية، أضف سطر مكدس Next.js App Router + TypeScript + Tailwind (layout.tsx وpage.tsx وServer مقابل Client Components وMetadata API)، ثم الصق في Cursor أو v0 أو Claude Code أو Lovable أو Bolt أو GitHub Copilot."
    },
    {
      "question": "ما هو LinkToPrompt؟",
      "answer": "LinkToPrompt أداة ويب مجانية تحوّل أي رابط موقع عام إلى موجّه نصي جاهز للذكاء الاصطناعي (غالبًا مع تفاصيل نظام تصميم منظّمة) مع لقطة شاشة كاملة اختيارية. لا يلزم تسجيل دخول؛ ولا يخزّن الروابط أو الموجّهات أو اللقطات على الخادم."
    },
    {
      "question": "كيف يختلف هذا عن أدلة Lovable إلى Next.js أو React + Tailwind؟",
      "answer": "هذا الدليل يبدأ من أي رابط موقع عام ويستهدف اصطلاحات Next.js App Router (موجّه تحويل HTML إلى Next.js). دليل Lovable إلى Next.js مخصّص لنقل رابط معاينة Lovable/Bolt/v0. دليل React + Tailwind يبقى محايدًا للإطار في التوجيه وMetadata."
    },
    {
      "question": "هل أحتاج لقطة الشاشة الكاملة لإعادة بناء Next.js؟",
      "answer": "لا. يُولَّد الموجّه النصي من HTML العام وحده. اللقطة الاختيارية تساعد في التباعد والوزن البصري. إن فشل الالتقاط، تابع بالموجّه النصي."
    },
    {
      "question": "Rebuild أم نسخ التصميم لـ Next.js App Router؟",
      "answer": "Rebuild لترتيب الأقسام والمعالم وCTA التي تربطها بملفات الصفحة والمكوّن. نسخ التصميم لأدوار اللون والخط والتباعد التي تربطها برموز ثيم Tailwind أو متغيرات CSS. كثير من الفرق يدمج الاثنين في ملف مرجعي واحد."
    },
    {
      "question": "هل يعمل مع SPA ثقيلة بـ JavaScript؟",
      "answer": "LinkToPrompt يقرأ HTML عامًا ولا ينفّذ JavaScript الصفحة بالكامل؛ قد تستخرج SPA بشكل ضعيف. فضّل رابطًا عامًا أكثر ثباتًا أو أضف المناطق يدويًا قبل الموجّه."
    },
    {
      "question": "هل يمكنني شحن الواجهة المعاد بناؤها بهوية الموقع المرجعي؟",
      "answer": "لا. استخدم المسار للبنية والتسلسل الهرمي في مشروعك أو للتعلّم. استبدل الشعارات والعلامات وأصول العلامة المميّزة ما لم يكن لديك إذن."
    },
    {
      "question": "ماذا يجب أن يتضمن موجّه تحويل HTML إلى Next.js؟",
      "answer": "رأس مكدس App Router واضح (layout.tsx وpage.tsx وServer مقابل Client Components وMetadata API)، توقعات next/image وnext/link، تعيين Tailwind أو رموز الثيم، غير الأهداف (بلا auth/APIs حية)، markdown مرجع LinkToPrompt المنظّف، وقائمة قبول مرتبطة بالتسميات في ذلك الملخص."
    },
    {
      "question": "هل أستخدم next/image وnext/link في مرور التحويل الأول؟",
      "answer": "نعم عندما تولّد أداة البرمجة هيكل App Router حقيقيًا. اطلب next/image لأصول bitmap وnext/link للمسارات الداخلية ليتبع المرور الأول اصطلاحات Next.js بدل img/a عارية—ما لم تكن تبتكر HTML ثابتًا عمدًا فقط."
    },
    {
      "question": "كيف يختلف قالب النسخ عن لصق رابط فقط في Cursor؟",
      "answer": "الرابط العاري يترك النموذج يختلق المسارات والنص. القالب يجمّد تسميات HTML العام من LinkToPrompt، يسمّي ملفات App Router، ويضع فحوصات قبول ليعيد الوكيل بناء شاشة واحدة بدل تخمين تطبيق متعدد الصفحات."
    }
  ]
};

export default translation;
