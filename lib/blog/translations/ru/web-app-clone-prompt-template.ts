import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Промпт клонирования веб‑приложения: шаблон копировать‑вставить для любого сайта",
  "description": "Переиспользуемый шаблон промпта клонирования веб‑приложения—цель, вёрстка, компоненты, токены, стек, ограничения—и как заполнить его из URL с LinkToPrompt.",
  "readingTime": "12 мин",
  "sections": [
    {
      "heading": "Что на самом деле такое «clone prompt»",
      "paragraphs": [
        "**Clone prompt** — структурированный бриф для ИИ‑инструмента разработки: что пересобрать—цель, страницы или секции, layout, компоненты, design tokens, взаимодействия, tech stack и жёсткие constraints. Без этого каркаса «склонируй это веб‑приложение» обычно даёт generic dashboard—неверные подписи, выдуманные метрики и фиолетовые карточки по умолчанию.",
        "В этом руководстве — **шаблон промпта клонирования веб‑приложения для копирования и вставки**, пригодный для любой публичной референс‑страницы. Заполняйте пробелы с реального сайта через [LinkToPrompt](https://www.linktoprompt.com/) (или [инструмент на главной](/#tool)): вставьте публичный URL, сгенерируйте текстовый промпт для ИИ и при желании скачайте full‑page screenshot. Затем адаптируйте тот же заполненный шаблон под Cursor, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt, ChatGPT или Claude.",
        "Он намеренно отличается от наших playbooks под конкретные инструменты. Границы файлов и @‑mentions в Cursor — [Как клонировать сайт с Cursor](/blog/clone-website-with-cursor). Agent mode GitHub Copilot — [Как клонировать сайт с GitHub Copilot](/blog/clone-website-with-github-copilot). Claude Code или Windsurf — [Как клонировать сайт с Claude Code](/blog/clone-website-with-claude-code). Windsurf или Replit Agent — [Клонировать сайт с Windsurf или Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Итерация UI в нескольких инструментах — [Промпт клонирования веб‑приложения: копировать любой UI с ИИ](/blog/clone-web-app-ui-with-ai). Сначала разбор структуры? — [Как сделать reverse engineering сайта с ИИ](/blog/reverse-engineer-website-with-ai). Превью Lovable/Bolt/v0 в Next.js? — [Lovable.dev в Next.js: workflow промптов ИИ](/blog/lovable-to-nextjs-prompt). Сочетайте заполненный шаблон с [Prompt engineering для ИИ‑инструментов разработки](/blog/prompt-engineering-ai-coding-tools) и смотрите [Блог](/blog)."
      ]
    },
    {
      "heading": "Копировать‑вставить: шаблон промпта клонирования веб‑приложения",
      "paragraphs": [
        "Создайте `clone-prompt.md` (или вставьте в чат) с этими **точными заголовками** по порядку. Замените подсказки под каждым заголовком конкретикой референс‑страницы. Модели надёжнее следуют стабильным заголовкам, чем свободной прозе.",
        "**Goal** — Одно предложение: какой экран пересобираете и зачем (пример: пересобрать публичную страницу pricing как статическую Next.js‑демо с mock‑данными).",
        "**Pages / sections (in order)** — Нумерованный список сверху вниз: подписи header/nav; hero (заголовок, подзаголовок, primary и secondary CTA); каждая content band; важные колонки footer.",
        "**Layout** — Целевой viewport (например desktop‑first 1280px), grid или max content width, визуальная иерархия (primary vs secondary), ритм отступов (например база 8px).",
        "**Components** — Именуйте каждый блок с props или полями, вариантами, повторяющимися формами card/list, полями формы с подсказками валидации и submit‑labels.",
        "**Design tokens** — Primary и accent hex, surface colors, font families по роли (display / body / mono), radius, borders, shadow notes.",
        "**Interactions** — Только нужное (hover, modal, accordion, tabs). Рядом non‑goals (без auth, без live API, без payments).",
        "**Tech stack** — Framework, language, styling и package manager для output.",
        "**Constraints** — Совпадать с порядком секций и CTA‑labels из брифа; не выдумывать pricing, testimonials, ratings, metrics; только mock data с именованными fixtures; свой branding—не шипить чужие trademarks; завершить 3–5 acceptance checkboxes, которые можно проверить.",
        "Пустые секции провоцируют галлюцинации. Если token или interaction неизвестен, пишите «unknown — leave simple», а не удаляйте заголовок."
      ],
      "bullets": [
        "Сначала цель: один экран или один flow на проход клонирования",
        "Секции в порядке скролла лучше расплывчатого «сделай похоже»",
        "Tokens и stack короткими строками для копирования в theme files",
        "Constraints и acceptance criteria останавливают бесконечные refactors"
      ]
    },
    {
      "heading": "Заполнить шаблон с реальной страницы через LinkToPrompt",
      "paragraphs": [
        "Откройте [/#tool](/#tool). Вставьте **публичный http(s) URL**, где важный copy есть в initial HTML—маркетинговые страницы и docs обычно извлекаются лучше, чем тяжёлые client‑only shells.",
        "Выберите **Rebuild this web app**, когда нужны порядок секций, CTA и регионы компонентов. Запустите **Copy the design** на том же URL для цветов, типографики и spacing. Укажите target tool под builder, куда вставите (Cursor, v0, Lovable, Bolt, ChatGPT, Claude или generic). Оставьте optional full‑page screenshot включённым, если планируете visual reference.",
        "Сгенерируйте и **отредактируйте** markdown до заполнения шаблона: исправьте product naming, уберите mega‑menu noise, отметьте регионы, которые пропустите. Rebuild output → **Pages / sections**, **Layout**, **Components**, **Interactions**. Design output → **Design tokens**. **Goal**, **Tech stack**, **Constraints** пишете сами—экстрактор не знает правил вашего repo.",
        "Скачайте screenshot, когда появится, и держите рядом с `clone-prompt.md`. LinkToPrompt генерирует text prompt через OpenAI из публичного HTML; screenshot — optional visual grounding и не отправляется в OpenAI через LinkToPrompt. Если capture failed, **text prompt всё равно работает**—visual unknowns заполняйте вручную. Free capture options — [Бесплатный full‑page screenshot сайта с любого URL](/blog/full-page-website-screenshot-free); зачем пара — [Screenshot to prompt для rebuild сайтов](/blog/screenshot-to-prompt-website-rebuild)."
      ],
      "bullets": [
        "Один публичный reference URL на первый проход клонирования",
        "Rebuild для структуры; Design для tokens; merge в шаблон вручную",
        "Goal, stack и non‑goals от человека",
        "Screenshot optional; edited text — source of truth для labels"
      ]
    },
    {
      "heading": "Адаптировать заполненный шаблон под инструмент",
      "paragraphs": [
        "**Cursor:** В начале file boundaries (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Короткий plan, затем implementation. @‑mention `clone-prompt.md` и приложите screenshot, если чат принимает images. Хирургические follow‑ups со ссылкой на заголовки шаблона. Подробнее: [клонировать сайт с Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Обрежьте до bands одной генерации (hero + one grid). **Design tokens** сверху. v0 как layout accelerator; export в repo для responsive и a11y.",
        "**Lovable / Bolt:** Начните с продуктового языка из **Goal** и **Components** (имя экрана, поля, mock‑строки). Вставьте полностью заполненный шаблон, приложите screenshot, если разрешено, отключите auth/payments в **Constraints**. Шаги: [Сайт в Lovable, Bolt или v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**ChatGPT / Claude:** Сначала используйте шаблон как контекст анализа или переписывания («суммировать IA», «набросать оригинальную альтернативную вёрстку»), затем запрашивайте код. Экспорт LinkToPrompt в context‑mode хорошо сочетается; см. [Сайт в промпт для ChatGPT и Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Во всех инструментах разделяйте **structure passes** и **visual passes**: сначала section order и CTA strings, затем spacing и color против screenshot. Уточняйте stop conditions через [Prompt engineering для ИИ‑инструментов разработки](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Авторское право и trademarks: пересоберите свой design",
      "paragraphs": [
        "Clone prompt — помощь для **обучения и прототипирования**. Copyright, trademark и trade dress по‑прежнему применяются к distinctive designs, logos, copy и brand assets. Не публикуйте чужие marks, marketing слово в слово или confusingly similar product UI как свою.",
        "Практическое правило: используйте reference для layout и component decomposition, затем **замените branding**—name, logo, colors, voice—своим перед public или client release. Предпочитайте original section copy, когда упражнение — «построить похожую IA», а не «воспроизвести этот brand».",
        "LinkToPrompt не предоставляет прав на сайты, которые вы fetch. Читает только публичный HTML (с SSRF protections), не полностью выполняет JS‑heavy pages и не хранит URLs, prompts или screenshots на сервере. Уважайте terms reference site при решении, что rebuild."
      ]
    },
    {
      "heading": "Быстрый checklist перед Generate в builder",
      "paragraphs": [
        "Убедитесь, что **Goal** шаблона называет один screen. **Pages / sections** совпадают с очищенным LinkToPrompt export по порядку. **Constraints** запрещают invented social proof. Tech stack совпадает с repo, который откроете.",
        "Если извлечение выглядит скудным, переключитесь на более статичный публичный URL или добавьте ручные заметки—см. [Превратить сайт в промпт ИИ](/blog/turn-website-into-ai-prompt). Затем вставьте заполненный clone prompt—не голый URL—в ваш ИИ‑инструмент. Для витрин Bolt/Lovable — [Пересобрать интернет‑магазин с Bolt или Lovable](/blog/rebuild-online-store-bolt-lovable). Режим агента Copilot — [Клонировать сайт с GitHub Copilot](/blog/clone-website-with-github-copilot). Условия остановки — [Prompt engineering для ИИ‑инструментов разработки](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Заполненный шаблон сохранён как файл для повторного использования и diff",
        "Screenshot сохранён рядом, когда доступен",
        "Чекбоксы приёмки без субъективного «выглядит красиво»",
        "Свой план брендинга перед публичным релизом"
      ]
    }
  ],
  "faq": [
    {
      "question": "Что такое промпт клонирования веб‑приложения?",
      "answer": "Структурированный бриф—goal, sections, layout, components, design tokens, interactions, stack и constraints—которому может следовать ИИ‑инструмент разработки для rebuild экрана. Reusable template держит эти заголовки согласованными между проектами."
    },
    {
      "question": "Как заполнить clone prompt с live website?",
      "answer": "Вставьте публичный URL в LinkToPrompt, используйте Rebuild (и опционально Design), отредактируйте export и сопоставьте sections и tokens с шаблоном. Добавьте свой goal, stack и non‑goals. Скачайте optional full‑page screenshot для visual reference."
    },
    {
      "question": "Должен ли screenshot обязательно удаться?",
      "answer": "Нет. LinkToPrompt генерирует text prompt даже когда screenshot недоступен. Продолжайте с edited text и отмечайте visual gaps сами."
    },
    {
      "question": "Можно ли использовать один clone prompt в Cursor, v0, Lovable и Bolt?",
      "answer": "Да. Тот же filled template как source of truth. Адаптируйте preamble: file paths для Cursor, trimmed bands для v0, product/screen language для Lovable и Bolt."
    },
    {
      "question": "Законно ли клонировать UI другого веб‑приложения?",
      "answer": "Публичные страницы могут информировать обучение и private prototypes, но copyright, trademark и trade dress всё равно применяются. Rebuild со своим branding и не выдавайте чужую identity за свою без разрешения."
    }
  ]
};

export default translation;