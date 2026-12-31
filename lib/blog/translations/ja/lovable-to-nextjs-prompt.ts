import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Lovable.dev から Next.js への変換プロンプト",
  "description": "公開プレビューURLからのLovable.dev→Next.js変換プロンプト：AI向けMarkdown＋任意のフルページスクリーンショット、その後CursorでApp Routerスキャフォールド。",
  "readingTime": "12 分",
  "sections": [
    {
      "heading": "短い答え：公開 URL からの Lovable.dev → Next.js 変換プロンプト",
      "paragraphs": [
        "**短い答え：** **Lovable.dev から Next.js への変換プロンプト**（**Lovable から Next.js への変換プロンプト**や Bolt/v0 も同じ考え方）は、**デプロイ済みの公開プレビュー URL** を [LinkToPrompt](https://www.linktoprompt.com/en)（または [/#tool](/#tool)）に貼り付くことから始まります。表示されているページを説明する AI 向け Markdown と、**任意のフルページスクリーンショット**が得られます。そのブリーフを Cursor、Claude Code、または別のエージェントに貼り、**Next.js App Router** + Tailwind のスキャフォールドを依頼します。",
        "Lovable/Bolt/v0 のソースをエクスポートするツールではありません。LinkToPrompt は **公開 HTML** を読み、構造化ブリーフを作り、コード生成はエージェントに任せます。スクリーンショットが取れなくても **テキストプロンプトは使えます**。 Bolt向け姉妹記事: [Bolt.new から Next.js](/blog/bolt-to-nextjs-prompt)。",
        "逆方向—競合やマーケティング URL を Lovable/Bolt/v0 に入れる場合は [Website to Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)。Cursor のファイル運用は [Cursor clone prompt](/blog/clone-website-with-cursor)。IDE エージェントより Gemini チャットや AI Studio？ [Clone a website with Gemini](/blog/clone-website-with-gemini)。エクスポート後の仕様の厳密さ：[Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)。まず自社の本番サイトを刷新？ [Redesign your website with AI](/blog/redesign-website-with-ai-prompt)。再利用できる骨組み：[Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template)。"
      ]
    },
    {
      "heading": "このワークフローが役立つとき",
      "paragraphs": [
        "チームは Lovable、Bolt、v0 でプロトタイプし、その後 **自分たちのリポジトリ**—App Router ルート、共有コンポーネント、CI、Vercel などでのデプロイ制御—が欲しくなることが多いです。エクスポートボタンや「コードをダウンロード」はビルダーとプランで異なりますが、凍結した **ページ形状のプロンプト** は、すでに生成ファイルがある場合でも役立ちます。",
        "**ライブプレビューに合わせたい**—セクション順、ラベル、CTA、レイアウトの手がかり—新規または既存の Next.js コードベース内で重視するならこの経路を使います。ビルダー内の一度きりのデモだけなら不要です。"
      ],
      "bullets": [
        "公開の Lovable/Bolt/v0 プレビュー URL がある",
        "Next.js App Router + Tailwind をターゲットスタックにしたい",
        "エージェントにファイルを書かせる前にプロンプトを編集する",
        "バックエンド、認証、隠れた JS ロジックは対象外と受け入れる"
      ]
    },
    {
      "heading": "手順：デプロイ URL から Next.js スキャフォールドへ",
      "paragraphs": [
        "**1. プレビューを公開または開く。** ログインなしで重要なコピーが見える公開 http(s) URL を使います。プライベートワークスペースと localhost は LinkToPrompt の対象外です。",
        "**2. プロンプトを生成。** [/#tool](/#tool) を開き、URL を貼り、**Rebuild this web app** を選び、ターゲットツールを **Cursor**（または **generic**）にし、画像を付けるなら任意スクリーンショットを有効にします。生成後、ヒーローコピー欠落、誤ったナブラベル、ノイズの多いフッターを markdown で確認します。",
        "**3. Next.js 向けに編集。** 短いスタックブロックを先頭に：「Next.js App Router、TypeScript、Tailwind CSS。`app/page.tsx` と `components/` 配下の焦点コンポーネントを作成。モックデータのみ。認証なし。ライブ API なし。」コンポーネント名は機能的に（`Hero`、`PricingCard`）し、非目標を明示します。",
        "**4. エージェントでスキャフォールド。** Cursor または Claude Code で空の Next.js App Router リポを作成または開き、整理したプロンプトを貼り（画像対応ならスクリーンショットを添付）。まず計画：ルート、コンポーネント、モックフィクスチャ—その後実装。",
        "**5. 差分で反復。** ナブラベルと CTA の動詞をプロンプトと比較。「もっと近く」ではなくチェックリストの不一致（「機能グリッドは 4 枚ではなく 3 枚のカード」）で返信。構造優先。スクリーンショットとの視覚調整はその後。"
      ],
      "bullets": [
        "初回は 1 画面またはランディング",
        "リポ内に編集済み markdown（例 `reference/lovable-preview.md`）",
        "スクリーンショットは任意。テキストプロンプトは必須",
        "仕上げ前に受け入れ基準を決める"
      ]
    },
    {
      "heading": "プロンプト構造の例（LinkToPrompt 後）",
      "paragraphs": [
        "生成してトリムしたあと、エージェントが 1 ファイルとして @ 参照できるブリーフを目指します。実用的な形："
      ],
      "bullets": [
        "目標：この公開プレビューを Next.js App Router + Tailwind で再構築。モックデータのみ",
        "スタック：TypeScript、`app/` ディレクトリ、デフォルトは server components、必要時のみ client",
        "非目標：認証、決済、実 API、CMS、ピクセル完全一致のアニメーション",
        "参照：LinkToPrompt の rebuild セクションを貼る（nav、hero、帯、CTA、footer）",
        "トークン：あれば主色・副色とフォントファミリー。なければ不明を記載",
        "受け入れ：セクション順一致。H1 と主要 CTA 文字列一致。架空の統計なし"
      ]
    },
    {
      "heading": "コンポーネントと Tailwind を健全に保つ",
      "paragraphs": [
        "巨大な `page.tsx` 1 本の前に **領域をコンポーネントにマップ** するようエージェントに頼みます。Header、hero、機能グリッド、pricing、FAQ、footer はそれぞれファイルに。共有ボタンやカードは `components/ui` などへ。",
        "第 2 のデザインシステムを作るより、プロンプトとスクリーンショットのスペーシング手がかりを反映する **ユーティリティ Tailwind** を優先。トークンを丁寧に取りたいなら同じ URL で Design モードを実行し、色・タイポブロックだけ貼る—[Copy a website’s design system with AI](/blog/copy-website-design-system-ai)。",
        "ビルダーが汎用カードレイアウトなら、参照文字列から props 名（`title`、`description`、`ctaLabel`）にし、Tailwind クラスがプレースホルダーラテンではなく実コンテンツに紐づくようにします。"
      ]
    },
    {
      "heading": "正直な限界",
      "paragraphs": [
        "LinkToPrompt は **表示される公開ページ** を説明します。**Lovable/Bolt/v0 プロジェクトのソース**、server actions、DB スキーマ、ビルダー独自設定は **エクスポートしません**。**JS 大量のシェルは完全には実行しません**；SPA は薄く抽出されることがあります—マーケティングや docs URL を優先するか、不足領域を手で足します。",
        "任意のフルページスクリーンショットは視覚的な接地のみ。スクリーンショットは LinkToPrompt から OpenAI に **送られません**；OpenAI は抽出 HTML でテキストプロンプトを処理します。LinkToPrompt は URL、プロンプト、スクリーンショットをサーバーに保存しません。",
        "著作権、商標、トレードドレスは引き続き適用されます。参照 UI とコピーの権利がない限り、自社のプロダクトアイデンティティで再構築してください。"
      ]
    },
    {
      "heading": "関連ワークフロー",
      "paragraphs": [
        "変換は [the homepage tool](/#tool) から。[Lovable, Bolt & v0 prompt from any website](/blog/website-to-lovable-bolt-v0-prompt) でビルダー向け貼り付け手順。マルチツール UI クローン：[Web app clone prompt: copy any UI with AI](/blog/clone-web-app-ui-with-ai)。",
        "エージェント経路：[Cursor](/blog/clone-website-with-cursor)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[Claude Code](/blog/clone-website-with-claude-code)。仕様：[Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)。構造分解：[How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai)。[Blog](/blog) を参照。"
      ]
    }
  ],
  "faq": [
    {
      "question": "Lovable.dev から Next.js への変換プロンプトとは？",
      "answer": "公開 Lovable（または Bolt/v0）プレビューページの AI 向け Markdown ブリーフ—ライブ URL を LinkToPrompt に貼って生成—と任意のフルページスクリーンショットです。そのブリーフを Cursor などに貼り、Next.js App Router + Tailwind のスキャフォールドを依頼します。ビルダーの非公開ソースのダウンロードではありません。"
    },
    {
      "question": "Lovable から Next.js の変換プロンプトをどう得る？",
      "answer": "公開プレビュー URL を公開または開き、LinkToPrompt で Rebuild モードに貼り、Markdown をコピーまたはダウンロードし、Next.js App Router + TypeScript + Tailwind のスタック行を先頭に付け、Cursor（または Claude Code）に貼ってファイルの前に計画を依頼します。"
    },
    {
      "question": "LinkToPrompt は Lovable や Bolt のソースをエクスポートできる？",
      "answer": "いいえ。公開 HTML を取得し AI 向けテキストプロンプト（＋任意のフルページスクリーンショット）を生成します。コーディングエージェントはそのブリーフで Next.js を組み立て—ビルダーの非公開プロジェクトファイルは受け取りません。"
    },
    {
      "question": "Next.js に変換するにはスクリーンショット成功が必須？",
      "answer": "いいえ。テキストプロンプトは単独で生成されます。間隔や視覚的重み用にフルページスクリーンショットを付けられれば付けます。取得失敗時は markdown で続行し、視覚ギャップは自分で記録します。"
    },
    {
      "question": "どの LinkToPrompt モードを使う？",
      "answer": "Next.js 向けのセクション構造、CTA、コンポーネント領域には Rebuild。色・タイポ・スペーシングが主なら Design。多くの変換は Rebuild 後に Design の短い抜粋でトークンを足します。"
    },
    {
      "question": "Lovable の認証・DB・API ルートも再現する？",
      "answer": "いいえ。公開ページに見えるものだけです。非目標（認証なし、モックのみ）を列挙し、エージェントが半端なバックエンドを作らないようにします。実データは後続パスで接続します。"
    },
    {
      "question": "Bolt.new や v0 のプレビューでも使える？",
      "answer": "はい。公開プレビュー URL は同じ手順で貼れます。どのビルダーがホストしていても、編集プロンプトでターゲットスタックを Next.js App Router に指定します。"
    }
  ]
};

export default translation;
