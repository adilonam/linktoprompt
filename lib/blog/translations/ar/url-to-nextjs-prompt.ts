import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "مطالبة التحويل من HTML إلى Next.js (مجانًا)",
  "description": "احصل على مطالبة تحويل HTML إلى Next.js من أي عنوان URL عام - ملفات App Router، الخادم مقابل العميل، البيانات الوصفية - بالإضافة إلى لقطة شاشة اختيارية بملء الصفحة. أداة مجانية.",
  "readingTime": "13 دقيقة",
  "sections": [
    {
      "heading": "TL;DR: ما هو مطالبة التحويل من HTML إلى Next.js من عنوان URL؟",
      "paragraphs": [
        "**TL;DR —** يقوم **HTML to Next.js conversion prompt** بتحويل إشارات HTML المستخرجة من صفحة عامة إلى ملخص إعادة بناء Next.js App Router — `app/layout.tsx`، `app/page.tsx`، الخادم مقابل Client Components، Metadata API، Tailwind الرموز المميزة — بالإضافة إلى خيار اختياري لقطة شاشة لكامل الصفحة. الصق عنوان URL على [LinkToPrompt](https://www.linktoprompt.com/en) (أو [/#tool](/#tool))، اختر **Rebuild this web app** و/أو **Copy the design**، أنشئ، ثم اسأل Cursor، v0، Claude Code، Lovable أو Bolt أو GitHub Copilot للسقالة App Router. مجانا، لا يوجد تسجيل الدخول. إذا كانت لقطة الشاشة غير متاحة، فسيتم استخدام **text prompt still works**.",
        "يعد ترحيل **Lovable/Bolt/v0 preview** إلى App Router دليلًا مختلفًا: [Lovable.dev إلى Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new إلى Next.js](/blog/bolt-to-nextjs-prompt). رد فعل عام + Tailwind بدون اصطلاحات App Router: [URL للرد وTailwind موجه](/blog/url-to-tailwind-react-prompt). shadcn- التعيين الأول: [URL إلى shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "كيف تكتب مطالبة تحويل HTML إلى Next.js من عنوان URL لموقع الويب؟",
      "paragraphs": [
        "تفشل معظم محادثات \"إعادة إنشاء هذا في Next.js\" عندما تلصق عنوان URL فقط. النموذج يخترع المسارات، ويخترع النسخ، ويتخطى حدود App Router. يتم تجميد تصدير LinkToPrompt **what the public HTML actually shows** — تسميات التنقل وترتيب العناوين وأفعال CTA وإشارات التصميم — حتى تتمكن من تعيين كل نطاق إلى `layout.tsx` / `page.tsx` / مكونات مركزة بدلاً من التخمين.",
        "افتح [LinkToPrompt](https://www.linktoprompt.com/en). الصق **public http(s) URL** حيث تظهر البنية في ملف HTML الأولي (عادةً ما تعمل صفحات التسويق والمستندات بشكل أفضل من الأصداف الثقيلة التي يعرضها العميل). تفضل **Rebuild this web app** لترتيب القسم وعبارات الحث على اتخاذ إجراء؛ أضف **Copy the design** عندما تحتاج إلى أدوار اللون/النوع/التباعد للتعبير عنها كرموز مميزة للموضوع Tailwind أو متغيرات CSS.",
        "قم بإنشاء ومسح تخفيض السعر وإصلاح أسماء المنتجات وتنزيل لقطة شاشة اختيارية بملء الصفحة. ألحق سطرًا مكدسًا مسبقًا: \"Next.js App Router، TypeScript، Tailwind CSS. تفضيل Server Components بشكل افتراضي؛ أضف `'use client'` فقط للتفاعل. استخدم Metadata API للعنوان/الوصف.\" تدفق المنتج: [كيف يعمل](/how-it-works)."
      ],
      "bullets": [
        "عنوان URL عام واحد / شاشة واحدة لكل مرور App Router أول",
        "إعادة البناء للمناطق؛ تصميم للرموز المميزة التي تعينها على Tailwind/`@theme`",
        "الاسم `app/layout.tsx` و`app/page.tsx` وملفات المكونات في رأس المكدس",
        "قم بإرفاق لقطة شاشة لكامل الصفحة عندما تقبل الأداة الصور"
      ]
    },
    {
      "heading": "ما الذي يجب أن تطلبه رسالة تحويل HTML إلى Next.js من وكيل الترميز؟",
      "paragraphs": [
        "بعد حصولك على ملخص LinkToPrompt، أخبر وكيل الترميز عن القطع App Router التي يجب إنتاجها. احتفظ بالسؤال **architecture-shaped** — حدود الملفات وقواعد العرض — وليس مطالبات المنتج المبتكرة.",
        "يبدو الرأس العملي مثل: الجذر `app/layout.tsx` (الخطوط، CSS العام، الكروم المشترك)، `app/page.tsx` للشاشة، Server Components بشكل افتراضي، Client Components فقط للقوائم/النماذج/مربعات الحوار، و`export const metadata` (أو `generateMetadata`) المحاذاة لعنوان/وصف الصفحة في الملخص. تعيين أدوار اللون/النوع/التباعد في وضع التصميم إلى أدوات مساعدة Tailwind أو رموز السمة قبل التلميع.",
        "بالنسبة لعادات الملفات Cursor: [استنساخ موقع ويب باستخدام Cursor](/blog/clone-website-with-cursor). بالنسبة لتصدير v0 → Next.js: [استنساخ موقع ويب باستخدام v0](/blog/clone-website-with-v0). شروط التوقف الخاصة بالمواصفات: [هندسة سريعة لأدوات ترميز الذكاء الاصطناعي](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = الصدفة المشتركة؛ `page.tsx` = تكوين هذه الشاشة",
        "Server Components الافتراضي؛ Client Components للتفاعل فقط",
        "Metadata API للحصول على العنوان/الوصف من الملخص المجمد",
        "بيانات وهمية فقط؛ لا توجد مصادقة أو واجهات برمجة التطبيقات المباشرة في التمريرة الأولى"
      ]
    },
    {
      "heading": "مطالبة التحويل من HTML إلى Next.js (قالب نسخ ولصق)",
      "paragraphs": [
        "استخدم هذا كـ **HTML to Next.js conversion prompt** قابل لإعادة الاستخدام بعد تنظيف تصدير LinkToPrompt. الصق الكتلة في Cursor أو Claude Code أو GitHub Copilot أو v0 أو Lovable أو Bolt، ثم قم بإرفاق لقطة شاشة اختيارية بملء الصفحة عندما تقبل الأداة الصور.",
        "**Goal** — تحويل الشاشة المرجعية إلى عرض توضيحي Next.js App Router ببيانات وهمية. قم بمطابقة ترتيب الأقسام وتسميات CTA الأساسية من المواصفات المرجعية. لا تخترع التسعير أو الشهادات أو التقييمات أو المقاييس أو الجوائز.",
        "**Reference spec** — الصق علامة LinkToPrompt المُنظفة لإعادة البناء (والتصميم الاختياري) هنا. تعامل معها كمعيارية للتسميات والتسلسل الهرمي وأفعال الحث على اتخاذ إجراء.",
        "**Visual reference** — إذا تم إرفاق لقطة شاشة لصفحة كاملة، فاستخدمها للتباعد والمحاذاة والوزن المرئي فقط. تفضيل السلاسل النصية من تخفيض السعر عندما لا تتفق مع تخمينات التعرف الضوئي على الحروف.",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS. الجذر `app/layout.tsx` للخطوط وCSS العالمي والكروم المشترك. `app/page.tsx` لهذه الشاشة. تفضل Server Components بشكل افتراضي؛ أضف `'use client'` فقط للقوائم أو النماذج أو مربعات الحوار أو أشكال التفاعل الأخرى. استخدم `next/image` للصور و `next/link` للتنقل الداخلي. قم بتعيين أدوار اللون/النوع/التباعد في وضع التصميم إلى أدوات Tailwind المساعدة أو الرموز المميزة للموضوع.",
        "**Metadata** — أضف `export const metadata` (أو `generateMetadata`) حتى يتطابق العنوان/الوصف مع الملخص المجمد. لا تخترع مطالبات تحسين محركات البحث (SEO) التي ليست في الموجه.",
        "**Non-goals** — لا توجد مصادقة، ولا واجهات برمجة تطبيقات مباشرة، ولا مدفوعات، ولا نسخ شعارات الجهات الخارجية أو العلامات النصية ذات العلامات التجارية في واجهة المستخدم.",
        "**Process** — (1) ملفات ومكونات المخطط التفصيلي، (2) تنفيذ البنية والنسخ `layout.tsx` / `page.tsx`، (3) الأسلاك `next/link` + `next/image`، (4) محاذاة المسافات مع لقطة الشاشة إذا كانت موجودة، (5) إيقاف وتلخيص حالات عدم التطابق مع قائمة القبول.",
        "**Acceptance checklist** — تتوافق تسميات التنقل الأساسية مع المواصفات؛ يتطابق البطل H1 وCTA الأساسي مع المواصفات؛ عدد الأقسام ومطابقة الطلب؛ Server Components بشكل افتراضي مع جزر العميل عند الحاجة فقط؛ لا توجد إحصائيات أو شهادات مخترعة. العلامة التجارية الخاصة فقط."
      ],
      "bullets": [
        "قم بلصق علامة LinkToPrompt ضمن المواصفات المرجعية قبل أن تطلب الملفات",
        "الاسم `app/layout.tsx`، `app/page.tsx`، `next/image`، و`next/link` في رأس المكدس",
        "الهيكل أولًا، والتلميع البصري ثانيًا",
        "عنوان URL عام واحد / شاشة واحدة لكل تمريرة تحويل أولى"
      ]
    },
    {
      "heading": "كيف تقوم بإجراء التحويل في ثلاث خطوات قصيرة؟",
      "paragraphs": [
        "**1. Freeze the page.** قم بإنشاء تصدير إعادة البناء (+ تصميم اختياري) من عنوان URL عام في [LinkToPrompt](https://www.linktoprompt.com/en)، وتحرير أسماء المنتجات، وتنزيل لقطة الشاشة إذا كانت متوفرة.",
        "**2. Paste the template.** ضع كتلة النسخ واللصق أعلاه في أداة الترميز الخاصة بك، وأدخل علامة التحديد المنظفة ضمن المواصفات المرجعية، وأرفق لقطة الشاشة عندما تقبل الأداة الصور.",
        "**3. Check acceptance.** تأكيد تسميات التنقل، H1، أفعال CTA، وترتيب الأقسام مقابل الموجه قبل أي تمريرة تلميع. قم بتوسيع شروط التوقف باستخدام [هندسة سريعة لأدوات ترميز الذكاء الاصطناعي](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "مطالبة التحويل من HTML إلى Next.js مقابل Lovable.dev إلى Next.js — أي دليل؟",
      "paragraphs": [
        "إذا بحثت عن **HTML to Next.js conversion prompt**، فهذه الصفحة هي نقطة البداية الصحيحة: الصق **any public website URL** في [LinkToPrompt](https://www.linktoprompt.com/en) (أو [/#tool](/#tool))، قم بتجميد HTML العام في ملخص إعادة البناء (+ لقطة شاشة اختيارية لكامل الصفحة)، ثم اطلب من وكيل البرمجة الخاص بك إجراء App Router سقالة (`layout.tsx`، `page.tsx`، الخادم مقابل Client Components، Metadata API).",
        "إذا بحثت عن **Lovable.dev to Next.js conversion prompt** (أو معاينة Bolt/v0 → App Router المسار)، استخدم أدلة الترحيل المخصصة بدلاً من ذلك: [Lovable.dev إلى Next.js](/blog/lovable-to-nextjs-prompt) و[Bolt.new إلى Next.js](/blog/bolt-to-nextjs-prompt). تلك تبدأ من **builder preview URL** الذي نشرته بالفعل؛ يبدأ هذا الدليل من عنوان URL للتسويق/المستندات/المنتج العام العادي الذي لا يمثل تصدير Lovable/Bolt/v0.",
        "في كلتا الحالتين، يقرأ LinkToPrompt فقط **public HTML**، وينشئ المطالبة النصية باستخدام OpenAI، ويمكنه عرض لقطة شاشة اختيارية يتم إرسالها **not** إلى OpenAI. البقاء داخل البناء أولا؟ راجع [موقع الويب إلى Lovable أو Bolt أو v0 موجه](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "أي عنوان URL عام بتنسيق HTML → دليل موجه التحويل من HTML إلى Next.js",
        "Lovable/Bolt/v0 معاينة URL → Lovable أو Bolt إلى Next.js أدلة",
        "نفس أداة LinkToPrompt في كلتا الحالتين: الصق عنوان URL → المطالبة (+ لقطة شاشة اختيارية)",
        "مجاني، لا يوجد تسجيل دخول؛ لا تزال المطالبة النصية تعمل في حالة فشل التقاط لقطة الشاشة"
      ]
    },
    {
      "heading": "كيف يقوم HTML/CSS vs React + Tailwind vs Next.js App Router بتغيير المطالبة؟",
      "paragraphs": [
        "تصدير LinkToPrompt هو نفس الملخص المجمد. الفرق هو **stack header and file map** الخاص بك. يسرد الجدول أدناه **architecture facts only** — لا توجد تصنيفات أو معايير أو مطالبات أداء مخترعة."
      ],
      "table": {
        "headers": [
          "كومة الهدف",
          "التركيز على الملف/الإخراج النموذجي",
          "ما يجب أن يؤكده موجه",
          "دليل LinkToPrompt ذو صلة"
        ],
        "rows": [
          [
            "HTML وCSS ثابت",
            "ترميز صفحة واحدة + ورقة الأنماط",
            "المعالم، وتسمية الفئة، وعدم وجود وقت تشغيل الإطار",
            "عنوان URL لموجه HTML وCSS"
          ],
          [
            "رد فعل + Tailwind (عام)",
            "المكونات + فئات المرافق",
            "شجرة المكونات، والدعائم، والبيانات الوهمية؛ إطار ملحد",
            "عنوان URL للرد والمطالبة Tailwind"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`، `app/page.tsx`، تقسيم الخادم/العميل، البيانات الوصفية",
            "مقطع المسار، افتراضيات RSC، البيانات الوصفية، الرموز Tailwind",
            "هذا الدليل (مطالبة التحويل من HTML إلى Next.js)"
          ],
          [
            "Lovable/Bolt/v0 معاينة → Next.js",
            "قم بترحيل عنوان URL لمعاينة المنشئ إلى App Router",
            "عنوان URL للمعاينة العامة كمصدر؛ ثم App Router سقالة",
            "Lovable.dev إلى Next.js"
          ]
        ]
      }
    },
    {
      "heading": "متى يجب عليك إرفاق لقطة الشاشة الاختيارية للصفحة الكاملة؟",
      "paragraphs": [
        "أقفال النص **labels, hierarchy, and token roles**. لقطة شاشة بملء الصفحة تقفل **visual weight** — متجدد الهواء مقابل كثيف، ثابت مقابل عرض السوائل، اقتصاص البطل، كثافة البطاقة. قم بإرفاق الصورة عندما تقبل أداة الترميز الإدخال متعدد الوسائط.",
        "**Cursor / Claude Code / GitHub Copilot:** احفظ `references/page-spec.md` و`references/page.png`، @-اذكر كليهما، يتطلب مسارات ملفات App Router وأدوات مساعدة Tailwind، وفحص القبول مقابل التسميات السريعة.",
        "**v0 / Lovable / Bolt:** لصق خط مكدس قصير + كتلة إعادة البناء/التصميم المشذبة؛ إرفاق الصورة اطلب شاشة واحدة. إذا فشل الالتقاط، تابع المطالبة النصية — LinkToPrompt لا يمنع أبدًا إنشاء لقطة الشاشة عند نجاح لقطة الشاشة.",
        "يتم التقاط لقطات الشاشة من خلال خادم وكيل للعرض والتنزيل؛ تم إرسالهم **not** إلى OpenAI بواسطة LinkToPrompt. ملاحظات الاقتران: [لقطة شاشة للمطالبة بإعادة بناء موقع الويب](/blog/screenshot-to-prompt-website-rebuild). خيارات الالتقاط المجانية: [صورة مصغرة لموقع الويب ولقطة شاشة للصفحة الرئيسية](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "ما هي حدود استخراج URL المستند إلى HTML؟",
      "paragraphs": [
        "LinkToPrompt يقرأ **public HTML** فقط ولا يعمل بالكامل JavaScript-الصفحات الثقيلة. قد يتم استخراج SPA، والتطبيقات المحمية بنظام حظر الاشتراك غير المدفوع، ولوحات معلومات تسجيل الدخول فقط — تفضل عنوان URL ثابتًا للتسويق أو تضيف المناطق المفقودة يدويًا قبل المطالبة بملفات App Router.",
        "OpenAI يعالج محتوى HTML المستخرج لإنشاء المطالبة النصية. لقطات الشاشة الاختيارية مخصصة للعرض/التنزيل فقط ولا يتم إرسالها إلى OpenAI بواسطة LinkToPrompt. لا يقوم المنتج بتخزين عناوين URL أو المطالبات أو لقطات الشاشة من جانب الخادم. معدل الإنشاء محدود لكل IP.",
        "هل تحتاج إلى shadcn أوليات فوق App Router؟ راجع [URL إلى shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). هل تفضل شجرة React عامة دون تسمية مسارات Next.js؟ راجع [URL للرد وTailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "ما هي مسارات العمل ذات الصلة التي تقترن بمطالبة التحويل هذه؟",
      "paragraphs": [
        "ابدأ من [LinkToPrompt](https://www.linktoprompt.com/en) أو [/#tool](/#tool). جولة حول المنتج: [كيف يعمل](/how-it-works). معاينة المنشئ → App Router: [Lovable إلى Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new إلى Next.js](/blog/bolt-to-nextjs-prompt). منشئو الهبوط: [مطالبة الصفحة المقصودة من عنوان URL](/blog/landing-page-prompt-from-url). Cursor: [استنساخ باستخدام Cursor](/blog/clone-website-with-cursor). المزيد على [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "ما هي مطالبة التحويل من HTML إلى Next.js؟",
      "answer": "إنه ملخص إعادة بناء منظم - يبدأ عادةً من عنوان URL عام عبر LinkToPrompt - يطلب أداة ترميز الذكاء الاصطناعي لسقالة Next.js App Router (layout.tsx، page.tsx، Server vs Client Components، Metadata API، Tailwind) بناءً على HTML العام المستخرج، بالإضافة إلى صفحة كاملة اختيارية لقطة شاشة."
    },
    {
      "question": "كيف أقوم بتحويل عنوان URL لموقع الويب إلى موجه Next.js App Router؟",
      "answer": "الصق عنوان URL العام في LinkToPrompt، وأنشئ مطالبة إعادة الإنشاء و/أو التصميم بالإضافة إلى لقطة شاشة اختيارية بملء الصفحة، وألحق سطر المكدس Next.js App Router + TypeScript + Tailwind (layout.tsx، page.tsx، Server vs Client Components، Metadata API)، ثم الصق في Cursor، v0، Claude Code، Lovable، Bolt، أو GitHub Copilot."
    },
    {
      "question": "ما هو LinkToPrompt؟",
      "answer": "LinkToPrompt هي أداة ويب مجانية تعمل على تحويل أي عنوان URL لموقع ويب عام إلى مطالبة نصية جاهزة للذكاء الاصطناعي (غالبًا ما تتضمن تفاصيل نظام التصميم المنظم) بالإضافة إلى لقطة شاشة اختيارية بملء الصفحة. لا يلزم تسجيل الدخول، ولا يقوم بتخزين عناوين URL أو المطالبات أو لقطات الشاشة من جانب الخادم."
    },
    {
      "question": "كيف يختلف هذا من Lovable إلى Next.js أو React + Tailwind أدلة؟",
      "answer": "يبدأ هذا الدليل من أي عنوان URL لموقع ويب عام ويستهدف اصطلاحات Next.js App Router (مطالبة تحويل HTML إلى Next.js). دليل Lovable إلى Next.js مخصص خصيصًا لترحيل عنوان URL لمعاينة Lovable/Bolt/v0. يظل دليل React + Tailwind حياديًا لإطار العمل فيما يتعلق بالتوجيه والبيانات الوصفية."
    },
    {
      "question": "لقد بحثت عن مطالبة التحويل من Lovable.dev إلى Next.js — هل هذه هي الصفحة الصحيحة؟",
      "answer": "استخدم هذه الصفحة لمطالبة التحويل من HTML إلى Next.js من أي عنوان URL لموقع ويب عام. للحصول على عنوان URL لمعاينة Lovable.dev (أو Bolt/v0) الذي نشرته بالفعل، استخدم الأدلة المخصصة Lovable إلى Next.js أو Bolt إلى Next.js بدلاً من ذلك. يبدأ كلا سير العمل في LinkToPrompt في أداة الصفحة الرئيسية."
    },
    {
      "question": "هل أحتاج إلى لقطة شاشة لكامل الصفحة لإعادة بناء Next.js؟",
      "answer": "لا. يتم إنشاء المطالبة النصية من HTML العام من تلقاء نفسها. تساعد لقطة الشاشة الاختيارية في التباعد والوزن المرئي. إذا فشل الالتقاط، تابع المطالبة النصية."
    },
    {
      "question": "هل يجب علي استخدام إعادة البناء أو نسخ التصميم لـ Next.js App Router؟",
      "answer": "استخدم إعادة الإنشاء لترتيب الأقسام والمعالم وعبارات الحث على اتخاذ إجراء التي ستقوم بتعيينها إلى ملفات الصفحات والمكونات. استخدم انسخ التصميم لأدوار اللون والنوع والتباعد التي ستقوم بتعيينها إلى رموز السمة Tailwind أو متغيرات CSS. تقوم العديد من الفرق بدمج كليهما في ملف مرجعي واحد."
    },
    {
      "question": "هل سيعمل هذا على منتجع صحي JavaScript ثقيل؟",
      "answer": "LinkToPrompt يقرأ HTML العام ولا ينفذ الصفحة JavaScript بشكل كامل، لذلك قد تستخرج SPA بشكل رقيق. قم بتفضيل عنوان URL عام أكثر ثباتًا أو قم بإضافة المناطق المفقودة يدويًا قبل المطالبة."
    },
    {
      "question": "هل يمكنني شحن واجهة المستخدم المعاد بناؤها مع العلامة التجارية للموقع المرجعي؟",
      "answer": "لا، استخدم سير العمل للهيكل والتسلسل الهرمي لمشروعك الخاص أو للتعلم. استبدال الشعارات والعلامات التجارية وأصول العلامة التجارية المميزة ما لم يكن لديك إذن."
    },
    {
      "question": "ما الذي يجب أن تتضمنه مطالبة التحويل من HTML إلى Next.js؟",
      "answer": "رأس مكدس App Router واضح (layout.tsx، page.tsx، Server vs Client Components، Metadata API)، توقعات التالي/الصورة والرابط التالي، Tailwind أو تعيين الرموز المميزة للموضوع، غير الأهداف (لا توجد واجهات برمجة تطبيقات مصادقة/مباشرة)، علامة LinkToPrompt المرجعية المنظفة، وقائمة مرجعية للقبول مرتبطة بالتسميات في ذلك موجز."
    },
    {
      "question": "هل يجب علي استخدام التالي/الصورة والتالي/الرابط في تمرير التحويل الأول؟",
      "answer": "نعم عندما تقوم أداة الترميز بإنشاء سقالة App Router حقيقية. اطلب التالي/الصورة لأصول الصورة النقطية والتالي/الرابط للمسارات الداخلية بحيث يتبع المرور الأول اصطلاحات Next.js بدلاً من علامات img/a الأولية - إلا إذا كنت تقوم عن عمد بإعداد نماذج HTML ثابتة فقط."
    },
    {
      "question": "كيف يختلف قالب النسخ واللصق عن مجرد لصق عنوان URL في Cursor؟",
      "answer": "يترك عنوان URL المجرد النموذج لاختراع المسارات والنسخ. يقوم القالب بتجميد تسميات HTML العامة من LinkToPrompt، وأسماء ملفات App Router، وتعيين عمليات التحقق من القبول حتى يقوم الوكيل بإعادة بناء شاشة واحدة بدلاً من تخمين تطبيق متعدد الصفحات."
    }
  ]
};

export default translation;
