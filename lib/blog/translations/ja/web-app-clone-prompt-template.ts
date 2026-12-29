import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Webアプリ複製プロンプト：任意のサイトを複製するコピペテンプレート",
  "description": "再利用可能な Web アプリ複製プロンプトテンプレート—ゴール、レイアウト、コンポーネント、トークン、スタック、制約—と LinkToPrompt で URL から埋める方法。",
  "readingTime": "12分",
  "sections": [
    {
      "heading": "「clone prompt」とは実際に何か",
      "paragraphs": [
        "**clone prompt** は、AI コーディングツールに何を再構築するかを伝える構造化ブリーフです。ゴール、ページやセクション、レイアウト、コンポーネント、デザイントークン、インタラクション、技術スタック、厳しい制約を含みます。この骨組みがないと「この Web アプリを複製して」は汎用ダッシュボードになりがち—ラベル違い、でっち上げメトリクス、紫カードのデフォルトです。",
        "本ガイドは、公開参照ページに使える **コピペ用 Web アプリ複製プロンプトテンプレート** を提供します。[LinkToPrompt](https://www.linktoprompt.com/)（または [ホームのツール](/#tool)）で実サイトから空白を埋めます。公開 URL を貼り、AI 向けテキストプロンプトを生成し、必要ならフルページのスクリーンショットをダウンロード。同じ埋め済みテンプレートを Cursor、GitHub Copilot、Claude Code、Windsurf、Replit Agent、v0、Lovable、Bolt、ChatGPT、Claude 向けに調整します。",
        "ツール別プレイブックとは意図的に別物です。Cursor のファイル境界と @ メンションは [Cursor でウェブサイトを複製する](/blog/clone-website-with-cursor)。GitHub Copilot エージェントモードは [GitHub Copilot でウェブサイトを複製する](/blog/clone-website-with-github-copilot)。Claude Code または Windsurf は [Claude Code でウェブサイトを複製する](/blog/clone-website-with-claude-code)。Windsurf または Replit Agent は [Windsurf または Replit Agent でウェブサイトを複製する](/blog/clone-website-with-windsurf-replit-agent)。マルチツール UI 反復は [Web アプリ複製プロンプト：AI で任意の UI をコピー](/blog/clone-web-app-ui-with-ai)。埋める前に構造分解？ [AI でウェブサイトをリバースエンジニアリングする](/blog/reverse-engineer-website-with-ai)。Lovable/Bolt/v0 プレビューを Next.js に？ [Lovable.dev から Next.js：AI プロンプトワークフロー](/blog/lovable-to-nextjs-prompt)。埋め済みテンプレートは [AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools) と組み合わせ、[ブログ](/blog) も参照。"
      ]
    },
    {
      "heading": "コピペ：Web アプリ複製プロンプトテンプレート",
      "paragraphs": [
        "`clone-prompt.md` を作成（またはチャットに貼付）し、次の **見出しをこの順で** 含めます。各見出し下のガイダンスを参照ページの具体に置き換えます。モデルは自由文より安定した見出しに従いやすいです。",
        "**Goal** — 一文：どの画面をなぜ再構築するか（例：公開料金ページをモックデータ付き静的 Next.js デモとして再構築）。",
        "**Pages / sections (in order)** — 上から下への番号付きリスト：ヘッダー/ナブラベル；ヒーロー（見出し、サブコピー、プライマリ/セカンダリ CTA）；各コンテンツ帯；重要なフッター列。",
        "**Layout** — ターゲット viewport（例：1280px の desktop-first）、グリッドまたは最大コンテンツ幅、視覚階層（プライマリ対セカンダリ）、スペーシングリズム（例：8px ベース）。",
        "**Components** — props またはフィールド、バリアント、繰り返しカード/リスト形状、バリデーションヒントと送信ラベル付きフォームフィールドで各ブロックに名前。",
        "**Design tokens** — プライマリ/アクセントの hex、サーフェス色、役割別フォント（display / body / mono）、角丸、ボーダー、シャドウメモ。",
        "**Interactions** — 必要なものだけ（hover、modal、accordion、tabs）。横に非目標（auth なし、ライブ API なし、決済なし）。",
        "**Tech stack** — 出力に欲しいフレームワーク、言語、スタイリング、パッケージマネージャー。",
        "**Constraints** — 本ブリーフのセクション順と CTA ラベルに一致；価格・ testimonial・評価・メトリクスを捏造しない；名前付き fixture のモックデータのみ；独自ブランディング—第三者商標を出荷しない；検証可能な受け入れチェックボックス 3〜5 個で締める。",
        "空セクションは幻覚を招きます。トークンやインタラクションが不明なら見出しを消さず «unknown — leave simple» と書く。"
      ],
      "bullets": [
        "最初にゴール：複製パスあたり 1 画面または 1 フロー",
        "スクロール順のセクション一覧は曖昧な「似せて」より強い",
        "トークンとスタックはテーマファイルにコピーできる短い行で",
        "制約と受け入れ基準が終わらないリファクタを止める"
      ]
    },
    {
      "heading": "LinkToPrompt で実ページからテンプレートを埋める",
      "paragraphs": [
        "[/#tool](/#tool) を開く。重要なコピーが初期 HTML にある **公開 http(s) URL** を貼る—マーケページやドキュメントは重いクライアント専用シェルより抽出しやすいことが多いです。",
        "セクション順、CTA、コンポーネント領域が必要なら **Rebuild this web app** を選択。色・タイポ・スペーシングには同じ URL で **Copy the design** を実行。貼り付け先ビルダーに合わせてターゲットツールを設定（Cursor、v0、Lovable、Bolt、ChatGPT、Claude、または generic）。視覚参照を添付するならオプションのフルページスクリーンショットを有効のままに。",
        "生成後、テンプレート埋め込みの前に markdown を **編集**：商品名修正、メガメニューノイズ削除、スキップ領域をマーク。Rebuild 出力を **Pages / sections**、**Layout**、**Components**、**Interactions** にマップ。Design 出力を **Design tokens** にマップ。**Goal**、**Tech stack**、**Constraints** は自分で書く—抽出器はリポジトリルールを知らない。",
        "表示されたらスクリーンショットをダウンロードし `clone-prompt.md` の横に置く。LinkToPrompt は公開 HTML から OpenAI でテキストプロンプトを生成。スクリーンショットは任意の視覚的根拠で、LinkToPrompt は OpenAI に送りません。キャプチャ失敗時も **テキストプロンプトは有効**—視覚の空白は手動で。無料キャプチャ比較は [任意 URL から無料フルページスクリーンショット](/blog/full-page-website-screenshot-free)；ペアの意味は [サイト再構築向けスクリーンショットからプロンプトへ](/blog/screenshot-to-prompt-website-rebuild)。"
      ],
      "bullets": [
        "初回複製パスは公開参照 URL 1 つ",
        "構造は Rebuild、トークンは Design、テンプレートへ手動マージ",
        "人間が書くゴール、スタック、非目標",
        "スクリーンショットは任意；編集済みテキストがラベルの正"
      ]
    },
    {
      "heading": "ツールごとに埋め済みテンプレートを調整",
      "paragraphs": [
        "**Cursor:** ファイル境界を先頭に（`app/page.tsx`、`components/…`、`lib/mock-data.ts`）。短い計画、その後実装。`clone-prompt.md` を @ メンションし、チャットが画像を受け付けるならスクリーンショット添付。テンプレート見出しを引用する外科的フォローアップ。詳細：[Cursor でウェブサイトを複製](/blog/clone-website-with-cursor)。",
        "**v0:** 1 世代に欲しい帯に絞る（ヒーロー + グリッド 1 つ）。**Design tokens** を上部に。v0 はレイアウト加速；responsive と a11y はリポへエクスポート後に磨く。",
        "**Lovable / Bolt:** **Goal** と **Components** のプロダクト言語から（画面名、フィールド、モック行）。埋め済みテンプレート全文を貼り、許可ならスクリーンショット、**Constraints** で auth/決済オフ。貼り付け手順：[Lovable、Bolt、v0 向けウェブサイト](/blog/website-to-lovable-bolt-v0-prompt)。",
        "**ChatGPT / Claude:** コード依頼の前にテンプレートを分析/書き換えコンテキストに（「IA を要約」「独自の代替レイアウト案」）。LinkToPrompt のコンテキストモード出力と相性良し；[ChatGPT と Claude 向けウェブサイトからプロンプト](/blog/website-to-prompt-chatgpt-claude)。",
        "全ツールで **構造パス** と **視覚パス** を分離：まずセクション順と CTA 文字列、次にスクリーンショット対のスペーシングと色。停止条件は [AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools) で研ぐ。"
      ]
    },
    {
      "heading": "著作権と商標：自分のデザインを再構築する",
      "paragraphs": [
        "clone prompt は **学習とプロトタイピング** の補助です。特徴的なデザイン、ロゴ、コピー、ブランド資産には著作権・商標・トレードドレスが適用されます。他社の商標、逐語のマーケ文案、紛らわしく類似した製品 UI を自社のように出荷しないでください。",
        "実務ルール：参照でレイアウトとコンポーネント分解を練習し、公開またはクライアント向けリリース前に **ブランディングを差し替え**—名前、ロゴ、色、トーンを自社のものに。演習が「似た情報設計を作る」であって「このブランドを再現する」でないときは、オリジナルのセクション文を発明する方がよい。",
        "LinkToPrompt は取得サイトの権利を付与しません。公開 HTML のみ読み（SSRF 保護あり）、JavaScript 重度ページは完全実行せず、URL・プロンプト・スクリーンショットをサーバーに保存しません。再構築内容を決める際は参照サイトの利用条件を尊重してください。"
      ]
    },
    {
      "heading": "ビルダーで生成する前のクイックチェックリスト",
      "paragraphs": [
        "テンプレートの **Goal** が 1 画面を名指ししているか。**Pages / sections** が整理済み LinkToPrompt 出力と順序一致か。**Constraints** が捏造ソーシャルプルーフを禁止しているか。技術スタックが開くリポと一致するか。",
        "抽出が薄ければ、より静的な公開 URL に切り替えるか手動メモを追加—[ウェブサイトを AI プロンプトに変換](/blog/turn-website-into-ai-prompt)。その後、裸の URL ではなく埋め済み clone prompt を AI ツールに貼る。Bolt/Lovable ストアフロントは [Bolt または Lovable でオンラインストアを再構築](/blog/rebuild-online-store-bolt-lovable)。Copilot エージェントは [GitHub Copilot でウェブサイトを複製](/blog/clone-website-with-github-copilot)。停止条件は [AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。"
      ],
      "bullets": [
        "再利用・diff 可能なファイルとして保存した埋め済みテンプレート",
        "利用可能なら横に保存したスクリーンショット",
        "主観的「きれい」なしでチェックできる受け入れボックス",
        "公開前の自社ブランディング計画"
      ]
    }
  ],
  "faq": [
    {
      "question": "Web アプリ複製プロンプトとは？",
      "answer": "ゴール、セクション、レイアウト、コンポーネント、デザイントークン、インタラクション、スタック、制約を含む構造化ブリーフで、AI コーディングツールが画面再構築に従えます。再利用テンプレートで見出しをプロジェクト間で一貫させます。"
    },
    {
      "question": "ライブサイトから clone prompt を埋めるには？",
      "answer": "公開 URL を LinkToPrompt に貼り、Rebuild（任意で Design）を使い、エクスポートを編集してセクションとトークンをテンプレートにマップ。自分のゴール、スタック、非目標を追加。任意のフルページスクリーンショットを視覚参照用にダウンロード。"
    },
    {
      "question": "スクリーンショットは成功必須？",
      "answer": "いいえ。スクリーンショットがなくても LinkToPrompt はテキストプロンプトを生成します。編集済みテキストで続け、視覚のギャップは自分でメモ。"
    },
    {
      "question": "同じ clone prompt を Cursor、v0、Lovable、Bolt で使える？",
      "answer": "はい。同じ埋め済みテンプレートを正とする。前置きを調整：Cursor はファイルパス、v0 は短くした帯、Lovable/Bolt はプロダクト/画面言語。"
    },
    {
      "question": "他社 Web アプリ UI の複製は合法？",
      "answer": "公開ページは学習と非公開プロトタイプの参考になりますが、著作権・商標・トレードドレスは適用されます。自社ブランドで再構築し、許可なく他社のアイデンティティを自分のように見せないでください。"
    }
  ]
};

export default translation;