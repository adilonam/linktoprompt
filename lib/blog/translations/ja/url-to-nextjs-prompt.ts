import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "任意URLからのHTML→Next.js変換プロンプト",
  "description": "任意の公開URLからのHTML→Next.js変換プロンプト：App Routerブリーフ（layout.tsx、page.tsx、Server vs Client）と任意のフルページスクリーンショット。無料。",
  "readingTime": "13分",
  "sections": [
    {
      "heading": "TL;DR：URL からの HTML→Next.js 変換プロンプトとは？",
      "paragraphs": [
        "**TL;DR —** **HTML から Next.js への変換プロンプト**は、公開ページから抽出した HTML シグナルを Next.js App Router の再構築ブリーフ—`app/layout.tsx`、`app/page.tsx`、Server と Client Components、Metadata API、Tailwind トークン—とオプションのフルページスクリーンショットに変えます。URL を [LinkToPrompt](https://www.linktoprompt.com/en)（または [/#tool](/#tool)）に貼り、**この Web アプリを再構築** および/または **デザインをコピー** を選び、生成後、Cursor、v0、Claude Code、Lovable、Bolt、GitHub Copilot に App Router の骨組みを依頼します。無料・ログイン不要。スクリーンショットが取れなくても **テキストプロンプトは使えます**。",
        "**Lovable/Bolt/v0 のプレビュー**を App Router に移す場合は別ガイド：[Lovable.dev から Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new から Next.js](/blog/bolt-to-nextjs-prompt)。App Router 規約なしの汎用 React + Tailwind：[URL から React & Tailwind プロンプト](/blog/url-to-tailwind-react-prompt)。shadcn 優先のマッピング：[URL から shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)。"
      ]
    },
    {
      "heading": "Web サイト URL から HTML→Next.js 変換プロンプトを書くには？",
      "paragraphs": [
        "「Next.js で再構築」チャットの多くは、URL だけ貼ると失敗します。モデルがルートやコピーを勝手に作り、App Router の境界を無視します。LinkToPrompt のエクスポートは **公開 HTML が実際に示すもの**—ナビラベル、見出し順、CTA の動詞、デザインの手がかり—を固定し、推測ではなく `layout.tsx` / `page.tsx` / 焦点を絞ったコンポーネントに各帯をマップできます。",
        "[LinkToPrompt](https://www.linktoprompt.com/en) を開きます。初期 HTML に構造が現れる **公開 http(s) URL** を貼ります（マーケティングページやドキュメントは、重いクライアントレンダリングのシェルより向きやすいです）。セクション順と CTA には **この Web アプリを再構築**、色・タイポ・余白の役割を Tailwind テーマトークンや CSS 変数に落とすときは **デザインをコピー** を追加します。",
        "生成し、Markdown をざっと確認し、製品名を直し、オプションのフルページスクリーンショットをダウンロードします。先頭にスタック行：「Next.js App Router、TypeScript、Tailwind CSS。既定は Server Components。インタラクティブ部分のみ `'use client'`。タイトル/説明は Metadata API。」製品の流れ：[仕組み](/how-it-works)。"
      ],
      "bullets": [
        "1 つの公開 URL / App Router の初回は 1 画面",
        "領域は Rebuild、Tailwind/`@theme` にマップするトークンは Design",
        "スタックヘッダーで `app/layout.tsx`、`app/page.tsx`、コンポーネントファイル名を指定",
        "画像を受け付けるツールではフルページスクリーンショットを添付"
      ]
    },
    {
      "heading": "HTML→Next.js 変換プロンプトはコーディングエージェントに何を求めるべき？",
      "paragraphs": [
        "LinkToPrompt ブリーフのあと、どの App Router パーツを出すか伝えます。依頼は **アーキテクチャ形状**—ファイル境界とレンダリング規則—に留め、架空の製品主張は避けます。",
        "実用的なヘッダー例：ルート `app/layout.tsx`（フォント、グローバル CSS、共有クローム）、画面用 `app/page.tsx`、既定 Server Components、メニュー/フォーム/ダイアログだけ Client Components、`export const metadata`（または `generateMetadata`）をブリーフのタイトル/説明に合わせる。仕上げ前に Design モードの色・タイポ・余白の役割を Tailwind ユーティリティかテーマトークンにマップします。",
        "Cursor のファイル運用：[Cursor で Web サイトをクローン](/blog/clone-website-with-cursor)。v0 → Next.js エクスポート：[v0 で Web サイトをクローン](/blog/clone-website-with-v0)。仕様の停止条件：[AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。"
      ],
      "bullets": [
        "`layout.tsx` = 共有シェル、`page.tsx` = この画面の構成",
        "既定 Server Components、インタラクティブのみ Client Components",
        "固定ブリーフからタイトル/説明は Metadata API",
        "初回はモックデータのみ。認証やライブ API は不要"
      ]
    },
    {
      "heading": "HTML→Next.js 変換プロンプト（コピペ用テンプレート）",
      "paragraphs": [
        "LinkToPrompt エクスポートを清浄化した後、この **HTML→Next.js 変換プロンプト** を再利用テンプレートとして使います。ブロックを Cursor、Claude Code、GitHub Copilot、v0、Lovable、Bolt に貼り、画像を受け付ける場合はオプションのフルページスクリーンショットを添付します。",
        "**Goal** — 参照画面をモックデータ付きの Next.js App Router デモに変換。参照仕様のセクション順と主要 CTA ラベルに一致。価格、 testimonial、評価、メトリクス、受賞の捏造はしない。",
        "**Reference spec** — 清浄化した LinkToPrompt の Rebuild（およびオプションの Design）markdown をここに貼る。ラベル、階層、CTA の動詞については規範として扱う。",
        "**Visual reference** — フルページスクリーンショットが添付されている場合、間隔、配置、視覚的重みのみに使用。OCR 推測と異なる場合は markdown の文字列を優先。",
        "**Stack** — Next.js App Router、TypeScript、Tailwind CSS。ルート `app/layout.tsx` でフォント、グローバル CSS、共有 chrome。`app/page.tsx` でこの画面。デフォルトは Server Components；メニュー、フォーム、ダイアログなどのインタラクティブにだけ `'use client'`。画像は `next/image`、内部ナビは `next/link`。Design モードの色/タイポ/余白の役割を Tailwind ユーティリティまたはテーマトークンにマップ。",
        "**Metadata** — `export const metadata`（または `generateMetadata`）でタイトル/説明が固定ブリーフと一致。プロンプトにない SEO 主張は捏造しない。",
        "**Non-goals** — 認証なし、ライブ API なし、決済なし、第三者ロゴや商標ワードマークを UI にコピーしない。",
        "**Process** — (1) ファイルとコンポーネントを概説、(2) `layout.tsx` / `page.tsx` の構造とコピーを実装、(3) `next/link` + `next/image` を配線、(4) スクリーンショットがあれば間隔を合わせる、(5) 停止し受け入れリストとの差分を要約。",
        "**Acceptance checklist** — 主要ナブラベルが仕様と一致；ヒーロー H1 と主要 CTA が仕様と一致；セクション数と順序が一致；必要な場所だけ Client 島でデフォルト Server Components；捏造統計や testimonial なし；自社ブランディングのみ。"
      ],
      "bullets": [
        "ファイルを依頼する前に Reference spec の下に LinkToPrompt markdown を貼る",
        "スタック見出しで `app/layout.tsx`、`app/page.tsx`、`next/image`、`next/link` を名指し",
        "構造優先、ビジュアル仕上げは後",
        "初回変換パスは公開 URL 1 つ / 画面 1 つ"
      ]
    },
    {
      "heading": "3 つの短いステップで変換を実行するには？",
      "paragraphs": [
        "**1. ページを固定。** [LinkToPrompt](https://www.linktoprompt.com/en) で公開 URL から Rebuild（+ オプションの Design）エクスポートを生成し、製品名を編集、利用可能ならスクリーンショットをダウンロード。",
        "**2. テンプレートを貼る。** 上のコピペブロックをコーディングツールに入れ、Reference spec の下に清浄化した markdown を挿入、ツールが画像を受け付けるならスクリーンショットを添付。",
        "**3. 受け入れを確認。** 仕上げパス前にナブラベル、H1、CTA の動詞、セクション順をプロンプトと照合。[AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools) で停止条件を拡張。"
      ]
    },
    {
      "heading": "HTML/CSS と React + Tailwind と Next.js App Router でプロンプトはどう変わる？",
      "paragraphs": [
        "LinkToPrompt のエクスポートは同じ固定ブリーフです。違いは **スタックヘッダーとファイルマップ** です。下表は **アーキテクチャ上の事実のみ**—ランキング、ベンチマーク、性能の妄想は含みません。"
      ],
      "table": {
        "headers": [
          "対象スタック",
          "典型的なファイル / 出力の焦点",
          "プロンプトで強調すること",
          "関連 LinkToPrompt ガイド"
        ],
        "rows": [
          [
            "静的 HTML & CSS",
            "単一ページのマークアップ + スタイルシート",
            "ランドマーク、クラス命名、フレームワークランタイムなし",
            "URL から HTML & CSS プロンプト"
          ],
          [
            "React + Tailwind（汎用）",
            "コンポーネント + ユーティリティクラス",
            "コンポーネントツリー、props、モックデータ。フレームワーク非依存",
            "URL から React & Tailwind プロンプト"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`、`app/page.tsx`、Server/Client 分割、Metadata",
            "ルートセグメント、RSC 既定、metadata、Tailwind トークン",
            "本ガイド（HTML→Next.js 変換プロンプト）"
          ],
          [
            "Lovable/Bolt/v0 プレビュー → Next.js",
            "ビルダープレビュー URL を App Router に移行",
            "公開プレビュー URL をソースにし、その後 App Router 骨組み",
            "Lovable.dev から Next.js"
          ]
        ]
      }
    },
    {
      "heading": "オプションのフルページスクリーンショットはいつ添付する？",
      "paragraphs": [
        "テキストは **ラベル、階層、トークンの役割** を固定します。フルページスクリーンショットは **視覚的な重み**— airy か dense か、固定幅か fluid か、ヒーローの切り方、カード密度—を固定します。コーディングツールがマルチモーダル入力を受け付けるときに画像を添付します。",
        "**Cursor / Claude Code / GitHub Copilot：** `references/page-spec.md` と `references/page.png` を保存し、両方を @ 参照。App Router のパスと Tailwind ユーティリティ、プロンプトラベルに対する受け入れチェックを要求します。",
        "**v0 / Lovable / Bolt：** 短いスタック行 + 切り詰めた Rebuild/Design ブロックを貼り、画像を添付し、1 画面を依頼。キャプチャ失敗時はテキストプロンプトで続行—LinkToPrompt はスクリーンショット成功の有無で生成を止めません。",
        "スクリーンショットは表示・ダウンロード用にサーバープロキシ経由で取得されます。LinkToPrompt が OpenAI に送ることは **ありません**。組み合わせ：[Web サイト再構築向けスクリーンショット→プロンプト](/blog/screenshot-to-prompt-website-rebuild)。無料キャプチャ：[Web サイトサムネイルとホームページスクリーンショット](/blog/full-page-website-screenshot-free)。"
      ]
    },
    {
      "heading": "HTML ベースの URL 抽出の限界は？",
      "paragraphs": [
        "LinkToPrompt は **公開 HTML** のみを読み、JavaScript 依存の重いページは完全には実行しません。SPA、ペイウォールアプリ、ログイン専用ダッシュボードは薄く抽出されることがあります—静的なマーケティング URL を使うか、App Router ファイルを依頼する前に欠けた領域を手で足します。",
        "OpenAI は抽出 HTML を処理してテキストプロンプトを生成します。オプションのスクリーンショットは表示・ダウンロード用のみで、LinkToPrompt から OpenAI には送られません。製品は URL、プロンプト、スクリーンショットをサーバー側に保存しません。生成は IP ごとにレート制限されます。",
        "App Router の上に shadcn プリミティブが必要？[URL から shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)。Next.js ルートを名指ししない汎用 React ツリー？[URL から React & Tailwind](/blog/url-to-tailwind-react-prompt)。"
      ]
    },
    {
      "heading": "この変換プロンプトと相性のよい関連ワークフローは？",
      "paragraphs": [
        "[LinkToPrompt](https://www.linktoprompt.com/en) または [/#tool](/#tool) から。製品ツアー：[仕組み](/how-it-works)。Lovable プレビュー → App Router：[Lovable から Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new から Next.js](/blog/bolt-to-nextjs-prompt)。ランディングビルダー：[URL からランディングページプロンプト](/blog/landing-page-prompt-from-url)。Cursor：[Cursor でクローン](/blog/clone-website-with-cursor)。続きは [ブログ](/blog)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "HTML から Next.js への変換プロンプトとは？",
      "answer": "LinkToPrompt で公開 URL から始めることが多い、構造化された再構築ブリーフで、抽出した公開 HTML に基づき AI コーディングツールに Next.js App Router の骨組み（layout.tsx、page.tsx、Server と Client Components、Metadata API、Tailwind）とオプションのフルページスクリーンショットを求めます。"
    },
    {
      "question": "Web サイト URL を Next.js App Router プロンプトにするには？",
      "answer": "LinkToPrompt に公開 URL を貼り、Rebuild および/または Design プロンプトとオプションのフルページスクリーンショットを生成し、Next.js App Router + TypeScript + Tailwind のスタック行（layout.tsx、page.tsx、Server と Client Components、Metadata API）を先頭に付け、Cursor、v0、Claude Code、Lovable、Bolt、GitHub Copilot に貼ります。"
    },
    {
      "question": "LinkToPrompt とは？",
      "answer": "LinkToPrompt は、任意の公開 Web サイト URL を AI 向けテキストプロンプト（構造化されたデザインシステム詳細を含むことが多い）とオプションのフルページスクリーンショットに変える無料 Web ツールです。ログイン不要で、URL、プロンプト、スクリーンショットをサーバー側に保存しません。"
    },
    {
      "question": "Lovable→Next.js や React + Tailwind ガイドとの違いは？",
      "answer": "本ガイドは任意の公開 Web サイト URL から始め、Next.js App Router の規約（HTML→Next.js 変換プロンプト）を対象にします。Lovable→Next.js は Lovable/Bolt/v0 プレビュー URL の移行専用です。React + Tailwind はルーティングと Metadata についてフレームワーク非依存です。"
    },
    {
      "question": "Next.js 再構築にフルページスクリーンショットは必須？",
      "answer": "いいえ。テキストプロンプトは公開 HTML だけから生成されます。オプションのスクリーンショットは余白や視覚的重みの補助です。キャプチャに失敗したらテキストプロンプトで続けてください。"
    },
    {
      "question": "Next.js App Router では Rebuild とデザインをコピーのどちら？",
      "answer": "Rebuild はページ・コンポーネントファイルにマップするセクション順、ランドマーク、CTA 用。デザインをコピーは Tailwind テーマトークンや CSS 変数にマップする色・タイポ・余白の役割用。多くのチームは両方を 1 つの参照ファイルにまとめます。"
    },
    {
      "question": "JavaScript 重い SPA でも使える？",
      "answer": "LinkToPrompt は公開 HTML を読み、ページの JavaScript は完全には実行しないため、SPA は薄く抽出されることがあります。より静的な公開 URL を使うか、プロンプト前に欠けた領域を手で足してください。"
    },
    {
      "question": "参照サイトのブランディングのまま再構築 UI を出荷できる？",
      "answer": "いいえ。自分のプロジェクトや学習のための構造・階層に使ってください。許可がない限りロゴ、商標、特徴的なブランド資産は差し替えてください。"
    },
    {
      "question": "HTML→Next.js 変換プロンプトには何を含めるべき？",
      "answer": "明確な App Router スタック見出し（layout.tsx、page.tsx、Server と Client Components、Metadata API）、next/image と next/link の期待、Tailwind またはテーマトークンのマッピング、非目標（認証/ライブ API なし）、清浄化した LinkToPrompt 参照 markdown、そのブリーフのラベルに紐づく受け入れチェックリスト。"
    },
    {
      "question": "初回変換パスで next/image と next/link を使うべき？",
      "answer": "コーディングツールが実際の App Router スキャフォールドを生成するならはい。ビットマップには next/image、内部ルートには next/link を依頼し、生の img/a ではなく Next.js 規約に沿った初回パスに。意図的に静的 HTML のみをプロトタイプする場合を除く。"
    },
    {
      "question": "コピペテンプレートは Cursor に URL だけ貼るのと何が違う？",
      "answer": "URL だけではモデルがルートとコピーを発明する。テンプレートは LinkToPrompt から公開 HTML のラベルを固定し、App Router ファイルを名指し、受け入れチェックを設定して、マルチページアプリを推測せず 1 画面を再構築させる。"
    }
  ]
};

export default translation;
