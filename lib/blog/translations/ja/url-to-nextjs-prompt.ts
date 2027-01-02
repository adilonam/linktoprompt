import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "HTML から Next.js への変換プロンプト (無料)",
  "description": "任意のパブリック URL (App Router ファイル、サーバーとクライアント、メタデータ) から HTML から Next.js への変換プロンプトを取得し、さらにオプションで全ページのスクリーンショットを取得します。無料ツール。",
  "readingTime": "13分",
  "sections": [
    {
      "heading": "TL;DR: URL から HTML から Next.js への変換プロンプトとは何ですか?",
      "paragraphs": [
        "**TL;DR —** **HTML to Next.js conversion prompt** は、公開ページから抽出された HTML シグナルを Next.js App Router 再構築ブリーフ—`app/layout.tsx`、`app/page.tsx`、サーバー対Client Components、Metadata API、Tailwind トークンに加え、オプションのフルページに変換します。スクリーンショット。 URL を [LinkToPrompt](https://www.linktoprompt.com/en) (または [/#tool](/#tool)) に貼り付け、**Rebuild this web app** および/または **Copy the design** を選択し、生成してから、Cursor、v0、Claude Code、 App Router 足場の場合は、Lovable、Bolt、または GitHub Copilot。無料、ログイン不要。スクリーンショットが利用できない場合は、**text prompt still works**。",
        "**Lovable/Bolt/v0 preview** を App Router に移行する場合は、別のガイドになります: [Lovable.dev から Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new から Next.js](/blog/bolt-to-nextjs-prompt)。 App Router 規則なしの汎用 React + Tailwind: [React への URL と Tailwind プロンプト](/blog/url-to-tailwind-react-prompt)。 shadcn-最初のマッピング: [URL から shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)。"
      ]
    },
    {
      "heading": "Web サイトの URL から HTML から Next.js への変換プロンプトを作成するにはどうすればよいですか?",
      "paragraphs": [
        "ほとんどの「Next.js でこれを再構築する」チャットは、裸の URL を貼り付けるだけでは失敗します。モデルはルートを発明し、コピーを発明し、App Router 境界をスキップします。 LinkToPrompt エクスポートでは、**what the public HTML actually shows** (ナビゲーション ラベル、見出し順序、CTA 動詞、デザイン キュー) がフリーズされるため、推測する代わりに、各バンドを `layout.tsx` / `page.tsx` / 焦点を絞ったコンポーネントにマッピングできます。",
        "[LinkToPrompt](https://www.linktoprompt.com/en) を開きます。最初の HTML の構造が表示される場所に **public http(s) URL** を貼り付けます (マーケティング ページやドキュメントは、通常、クライアントでレンダリングされる重いシェルよりも適切に機能します)。セクションの順序と CTA には **Rebuild this web app** を優先します。色/タイプ/間隔の役割をTailwindテーマトークンまたはCSS変数として表現する必要がある場合は、**Copy the design**を追加します。",
        "マークダウンを生成し、ざっと目を通し、製品名を修正し、オプションで全ページのスクリーンショットをダウンロードします。スタック行を先頭に追加します: 「Next.js App Router、TypeScript、Tailwind CSS。デフォルトでは Server Components を優先します。`'use client'` はインタラクティブ性のみを追加します。タイトル/説明には Metadata API を使用します。」製品の流れ: [仕組み](/how-it-works)。"
      ],
      "bullets": [
        "最初の App Router パスごとに 1 つのパブリック URL / 1 つの画面",
        "リージョン用に再構築します。 Tailwind/`@theme` にマッピングするトークンの設計",
        "スタックヘッダー内の`app/layout.tsx`、`app/page.tsx`、およびコンポーネントファイルに名前を付けます",
        "ツールが画像を受け入れる場合は、ページ全体のスクリーンショットを添付してください"
      ]
    },
    {
      "heading": "HTML から Next.js への変換プロンプトはコーディング エージェントに何を要求する必要がありますか?",
      "paragraphs": [
        "LinkToPrompt の概要を取得したら、どの App Router 部分を作成するかをコーディング エージェントに指示します。 **architecture-shaped** (ファイル境界とレンダリング ルール) は製品の主張ではなく、質問に留めてください。",
        "実際のヘッダーは次のようになります: ルート `app/layout.tsx` (フォント、グローバル CSS、共有 Chrome)、画面用の `app/page.tsx`、デフォルトで Server Components、メニュー/フォーム/ダイアログのみの Client Components、ブリーフ内のページ タイトル/説明に合わせて配置された `export const metadata` (または `generateMetadata`)。洗練する前に、デザインモードの色/タイプ/間隔の役割を Tailwind ユーティリティまたはテーマ トークンにマップします。",
        "Cursor ファイル習慣の場合: [Cursor](/blog/clone-website-with-cursor) を使用して Web サイトのクローンを作成します。 v0 → Next.js エクスポートの場合: [v0](/blog/clone-website-with-v0) で Web サイトのクローンを作成します。仕様停止条件: [AI コーディング ツールのプロンプト エンジニアリング](/blog/prompt-engineering-ai-coding-tools)。"
      ],
      "bullets": [
        "`layout.tsx` = 共有シェル。 `page.tsx` = この画面の構成",
        "Server Components デフォルト; Client Components インタラクティブ性のみ",
        "Metadata API 凍結された概要のタイトル/説明",
        "モックデータのみ。最初のパスでは認証もライブ API もありません"
      ]
    },
    {
      "heading": "HTML から Next.js への変換プロンプト (テンプレートをコピーして貼り付け)",
      "paragraphs": [
        "LinkToPrompt エクスポートをクリーンアップした後、これを再利用可能な **HTML to Next.js conversion prompt** として使用します。ブロックを Cursor、Claude Code、GitHub Copilot、v0、Lovable、または Bolt に貼り付け、ツールが画像を受け入れるときにオプションのフルページのスクリーンショットを添付します。",
        "**Goal** — リファレンス画面をモックデータを含む Next.js App Router デモに変換します。参照仕様のセクション順序とプライマリ CTA ラベルを一致させます。価格設定、お客様の声、評価、指標、賞などをでっち上げないでください。",
        "**Reference spec** — クリーンアップされた LinkToPrompt リビルド (およびオプションのデザイン) マークダウンをここに貼り付けます。これをラベル、階層、CTA 動詞の規範として扱います。",
        "**Visual reference** — ページ全体のスクリーンショットが添付されている場合は、間隔、配置、視覚的な重みを調整するためにのみ使用してください。 OCR の推測と一致しない場合は、マークダウンのテキスト文字列を優先します。",
        "**Stack** — Next.js App Router、TypeScript、Tailwind CSS。フォント、グローバル CSS、共有クロムのルート `app/layout.tsx`。この画面では`app/page.tsx`。デフォルトでは Server Components を優先します。 `'use client'` は、メニュー、フォーム、ダイアログ、またはその他の対話機能の場合にのみ追加します。画像には `next/image` を使用し、内部ナビゲーションには `next/link` を使用します。デザインモードの色/タイプ/間隔の役割を Tailwind ユーティリティまたはテーマ トークンにマップします。",
        "**Metadata** — タイトル/説明が凍結された概要と一致するように、`export const metadata` (または `generateMetadata`) を追加します。プロンプトにない SEO の主張をでっち上げないでください。",
        "**Non-goals** — 認証なし、ライブ API なし、支払いなし、サードパーティのロゴや商標ワードマークの UI へのコピーなし。",
        "**Process** — (1) ファイルとコンポーネントのアウトラインを作成する、(2) `layout.tsx` / `page.tsx` 構造を実装してコピーする、(3) `next/link` + `next/image` を配線する、(4) 存在する場合はスクリーンショットに間隔を揃える、(5) 受け入れリストとの不一致を停止して要約する。",
        "**Acceptance checklist** — プライマリ ナビゲーション ラベルは仕様に一致します。ヒーロー H1 とプライマリ CTA は仕様に一致します。セクション数と順序の一致。 Server Components はデフォルトで必要な場合にのみクライアント アイランドを使用します。でっち上げられた統計や証言はありません。自社ブランドのみ。"
      ],
      "bullets": [
        "ファイルを要求する前に、リファレンス仕様の下に LinkToPrompt マークダウンを貼り付けます",
        "スタックヘッダーに `app/layout.tsx`、`app/page.tsx`、`next/image`、`next/link` という名前を付けます。",
        "構造が第一、ビジュアルの磨きが二番目",
        "最初のコンバージョン パスごとに 1 つの公開 URL / 1 つの画面"
      ]
    },
    {
      "heading": "3 つの短いステップで変換を実行するにはどうすればよいでしょうか?",
      "paragraphs": [
        "**1. Freeze the page.** [LinkToPrompt](https://www.linktoprompt.com/en) のパブリック URL からリビルド (+ オプションのデザイン) エクスポートを生成し、製品名を編集し、可能な場合はスクリーンショットをダウンロードします。",
        "**2. Paste the template.** 上記のコピー＆ペーストブロックをコーディングツールに挿入し、クリーンアップされたマークダウンを「参照仕様」の下に挿入し、ツールが画像を受け入れるときにスクリーンショットを添付します。",
        "**3. Check acceptance.** ポリッシュパスの前に、プロンプトに対してナビラベル、H1、CTA動詞、セクションの順序を確認します。 [AIコーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)で停止条件を拡張します。"
      ]
    },
    {
      "heading": "HTML から Next.js への変換プロンプト vs Lovable.dev から Next.js — どちらのガイドですか?",
      "paragraphs": [
        "**HTML to Next.js conversion prompt** を検索した場合は、このページが正しい出発点です。**any public website URL** を [LinkToPrompt](https://www.linktoprompt.com/en) (または [/#tool](/#tool)) に貼り付け、パブリック HTML を再構築ブリーフ (+ オプションのフルページのスクリーンショット) にフリーズしてから、コーディング エージェントに App Router を依頼します。足場 (`layout.tsx`、`page.tsx`、サーバー vs Client Components、Metadata API)。",
        "**Lovable.dev to Next.js conversion prompt** (または Bolt/v0 プレビュー → App Router パス) を検索した場合は、代わりに専用の移行ガイドを使用してください: [Lovable.dev から Next.js](/blog/lovable-to-nextjs-prompt) および [Bolt.new からNext.js](/blog/bolt-to-nextjs-prompt)。これらは、すでに公開されている **builder preview URL** から始まります。このガイドは、Lovable/Bolt/v0 エクスポートではない、通常の公開マーケティング/ドキュメント/製品 URL から始まります。",
        "どちらの場合も、LinkToPrompt は **public HTML** のみを読み取り、OpenAI でテキスト プロンプトを構築し、**not** が OpenAI に送信されるオプションのスクリーンショットを表示できます。まずはビルダー内に留まりますか？ [Web サイトから Lovable、Bolt または v0 プロンプト](/blog/website-to-lovable-bolt-v0-prompt) を参照してください。"
      ],
      "bullets": [
        "任意のパブリック HTML URL → この HTML から Next.js への変換プロンプト ガイド",
        "Lovable/Bolt/v0 プレビュー URL → Lovable または Bolt ～ Next.js ガイド",
        "どちらの方法でも同じ LinkToPrompt ツール: URL を貼り付け → プロンプト (+ オプションのスクリーンショット)",
        "無料、ログイン不要。スクリーンショットのキャプチャが失敗した場合でもテキスト プロンプトは機能します"
      ]
    },
    {
      "heading": "HTML/CSS vs React + Tailwind vs Next.js App Router はプロンプトをどのように変更しますか?",
      "paragraphs": [
        "LinkToPrompt エクスポートは、同じ凍結されたブリーフです。違いはあなたの**stack header and file map**です。以下の表は、**architecture facts only** を示しています。ランキング、ベンチマーク、または創作されたパフォーマンスに関する主張はありません。"
      ],
      "table": {
        "headers": [
          "ターゲットスタック",
          "一般的なファイル/出力の焦点",
          "プロンプトで強調すべきこと",
          "関連する LinkToPrompt ガイド"
        ],
        "rows": [
          [
            "静的HTMLとCSS",
            "単一ページのマークアップ + スタイルシート",
            "ランドマーク、クラス命名、フレームワーク ランタイムなし",
            "HTML および CSS プロンプトへの URL"
          ],
          [
            "反応 + Tailwind (汎用)",
            "コンポーネント + ユーティリティ クラス",
            "コンポーネントツリー、プロップ、モックデータ。フレームワークに依存しない",
            "React と Tailwind プロンプトへの URL"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`、`app/page.tsx`、サーバー/クライアント分割、メタデータ",
            "ルートセグメント、RSCデフォルト、メタデータ、Tailwindトークン",
            "このガイド (HTML から Next.js への変換プロンプト)"
          ],
          [
            "Lovable/Bolt/v0 プレビュー → Next.js",
            "ビルダー プレビュー URL を App Router に移行する",
            "ソースとしてのパブリック プレビュー URL。次に App Router 足場",
            "Lovable.dev ～ Next.js"
          ]
        ]
      }
    },
    {
      "heading": "オプションの全ページのスクリーンショットをいつ添付する必要がありますか?",
      "paragraphs": [
        "テキストロック**labels, hierarchy, and token roles**。フルページのスクリーンショットは、**visual weight** — エアリーと高密度、固定と流動的な幅、ヒーロー クロップ、カード密度をロックします。コーディング ツールがマルチモーダル入力を受け入れる場合は、画像を添付します。",
        "**Cursor / Claude Code / GitHub Copilot:** `references/page-spec.md` と `references/page.png` を保存し、両方を @ メンションします。App Router ファイル パスと Tailwind ユーティリティ、およびプロンプト ラベルに対する受け入れチェックが必要です。",
        "**v0 / Lovable / Bolt:** 短いスタック ライン + トリミングされたリビルド/デザイン ブロックを貼り付けます。画像を添付します。 1 つの画面を要求します。キャプチャが失敗した場合は、テキスト プロンプトを続行します。LinkToPrompt は、スクリーンショットの成功時に生成をブロックしません。",
        "スクリーンショットは、表示およびダウンロードのためにサーバー プロキシを通じてキャプチャされます。それらは **not** が LinkToPrompt によって OpenAI に送信されます。ペアリングのメモ: [Web サイトの再構築を促すスクリーンショット](/blog/screenshot-to-prompt-website-rebuild)。無料のキャプチャ オプション: [ウェブサイトのサムネイルとホームページのスクリーンショット](/blog/full-page-website-screenshot-free)。"
      ]
    },
    {
      "heading": "HTML ベースの URL 抽出の制限は何ですか?",
      "paragraphs": [
        "LinkToPrompt reads **public HTML** only and does not fully run JavaScript-heavy pages. SPA、ペイウォール アプリ、およびログイン専用ダッシュボードは、薄く抽出する可能性があります。静的なマーケティング URL を優先するか、App Router ファイルの入力を求める前に欠落しているリージョンを手動で追加します。",
        "OpenAI は、抽出された HTML コンテンツを処理してテキスト プロンプトを生成します。オプションのスクリーンショットは表示/ダウンロード専用であり、LinkToPrompt によってOpenAI に送信されることはありません。この製品は、URL、プロンプト、またはスクリーンショットをサーバー側に保存しません。生成は IP ごとにレート制限されます。",
        "App Router の上に shadcn プリミティブが必要ですか? [URL から shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt) を参照してください。 Next.js ルートに名前を付けずに汎用の React ツリーを使用したいですか? [反応する URL と Tailwind](/blog/url-to-tailwind-react-prompt) を参照してください。"
      ]
    },
    {
      "heading": "この変換プロンプトと組み合わせられる関連ワークフローはどれですか?",
      "paragraphs": [
        "[LinkToPrompt](https://www.linktoprompt.com/en) または [/#tool](/#tool) から開始します。製品ツアー: [仕組み](/how-it-works)。ビルダープレビュー → App Router: [Lovable から Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new から Next.js](/blog/bolt-to-nextjs-prompt)。ランディング ビルダー: [URL からのランディング ページ プロンプト](/blog/landing-page-prompt-from-url)。 Cursor: [Cursor](/blog/clone-website-with-cursor) でクローンを作成します。詳細については、[ブログ](/blog)をご覧ください。"
      ]
    }
  ],
  "faq": [
    {
      "question": "HTML から Next.js への変換プロンプトとは何ですか?",
      "answer": "これは、構造化された再構築ブリーフであり、通常は LinkToPrompt 経由でパブリック URL から開始され、抽出されたパブリック HTML に基づいて AI コーディング ツールに Next.js App Router スキャフォールド (layout.tsx、page.tsx、サーバー対 Client Components、Metadata API、Tailwind) と、オプションのフルページ スクリーンショットを要求します。"
    },
    {
      "question": "Web サイトの URL を Next.js App Router プロンプトにするにはどうすればよいですか?",
      "answer": "Paste a public URL into LinkToPrompt, generate a Rebuild and/or Design prompt plus an optional full-page screenshot, prepend a Next.js App Router + TypeScript + Tailwind stack line (layout.tsx, page.tsx, Server vs Client Components, Metadata API) を入力し、Cursor、v0、Claude Code、Lovable、Bolt、または GitHub Copilot に貼り付けます。"
    },
    {
      "question": "LinkToPromptとは何ですか?",
      "answer": "LinkToPrompt は、公開 Web サイトの URL を AI 対応のテキスト プロンプト (多くの場合、構造化設計システムの詳細を含む) に変換し、さらにオプションでページ全体のスクリーンショットを作成する無料の Web ツールです。ログインは必要なく、URL、プロンプト、スクリーンショットはサーバー側に保存されません。"
    },
    {
      "question": "これは、Lovable から Next.js または React + Tailwind ガイドとどう違うのですか?",
      "answer": "このガイドは、公開 Web サイトの URL から始まり、Next.js App Router の規則 (HTML から Next.js への変換プロンプト) を対象としています。 Lovable から Next.js へのガイドは、Lovable/Bolt/v0 プレビュー URL の移行に特化しています。 React + Tailwind ガイドは、ルーティングとメタデータに関してフレームワークに依存しません。"
    },
    {
      "question": "Lovable.dev から Next.js への変換プロンプトを検索しました。これは正しいページですか?",
      "answer": "公開 Web サイトの URL から HTML から Next.js への変換プロンプトを表示するには、このページを使用します。すでに公開されている Lovable.dev (または Bolt/v0) プレビュー URL の場合は、代わりに専用の Lovable ～ Next.js または Bolt ～ Next.js ガイドを使用してください。どちらのワークフローも、ホームページ ツールの LinkToPrompt で開始されます。"
    },
    {
      "question": "Next.js の再構築にはページ全体のスクリーンショットが必要ですか?",
      "answer": "いいえ。テキスト プロンプトはパブリック HTML から独自に生成されます。オプションのスクリーンショットは、間隔と視覚的な重み付けに役立ちます。キャプチャが失敗した場合は、テキスト プロンプトを続行します。"
    },
    {
      "question": "Next.js App Router のデザインはリビルドまたはコピーを使用する必要がありますか?",
      "answer": "ページおよびコンポーネント ファイルにマップするセクションの順序、ランドマーク、CTA には再構築を使用します。 Tailwind テーマ トークンまたは CSS 変数にマップする色、タイプ、間隔の役割のデザインをコピーします。多くのチームは両方を 1 つの参照ファイルにマージします。"
    },
    {
      "question": "これは、JavaScript の負荷が高い SPA でも機能しますか?",
      "answer": "LinkToPrompt はパブリック HTML を読み取り、ページ JavaScript を完全には実行しないため、SPA は薄く抽出する可能性があります。より静的なパブリック URL を選択するか、プロンプトが表示される前に欠落しているリージョンを手動で追加してください。"
    },
    {
      "question": "再構築された UI を参照サイトのブランディングとともに出荷できますか?",
      "answer": "いいえ。ワークフローは、独自のプロジェクトまたは学習の構造と階層に使用します。許可がない限り、ロゴ、商標、および独特のブランド資産を置き換えることはできません。"
    },
    {
      "question": "HTML から Next.js への変換プロンプトには何を含めるべきですか?",
      "answer": "明確な App Router スタック ヘッダー (layout.tsx、page.tsx、サーバーと Client Components、Metadata API)、next/image および next/link の期待値、Tailwind またはテーマとトークンのマッピング、非目標 (認証/ライブ API なし)、クリーンな LinkToPrompt 参照マークダウン、およびその概要内のラベルに関連付けられた受け入れチェックリスト。"
    },
    {
      "question": "最初の変換パスでは next/image と next/link を使用する必要がありますか?",
      "answer": "コーディング ツールが実際の App Router スキャフォールドを生成している場合は、はい。ビットマップ アセットの場合は next/image を要求し、内部ルートの場合は next/link を要求します。これにより、最初のパスは生の img/a タグではなく Next.js 規則に従います (意図的に静的 HTML のみのプロトタイピングを行っている場合を除く)。"
    },
    {
      "question": "テンプレートをコピー＆ペーストするのは、単に URL を Cursor に貼り付けるのとどう違うのですか?",
      "answer": "裸の URL では、ルートを作成してコピーするモデルが残ります。このテンプレートは、LinkToPrompt からのパブリック HTML ラベルを凍結し、App Router ファイルに名前を付け、受け入れチェックを設定して、エージェントが複数ページのアプリを推測するのではなく 1 つの画面を再構築するようにします。"
    }
  ]
};

export default translation;
