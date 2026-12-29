import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Web App Clone Prompt: AIで任意のUIをコピー",
  "description": "Webアプリクローン / ウェブサイトクローンプロンプト：公開URLを再構築の概要とオプションのスクリーンショットに変換し、Cursor、v0、Lovable、またはBolt用に提供します。無料。",
  "readingTime": "12分",
  "sections": [
    {
      "heading": "TL;DR: Webアプリクローン / ウェブサイトクローンプロンプトとは？",
      "paragraphs": [
        "**TL;DR —** AIを使った**Webアプリクローン**（または**ウェブサイトクローンプロンプト**）は、公開URLを凍結された再構築の概要に変換し、オプションの**フルページスクリーンショット**を追加し、それをCursor、GitHub Copilot、v0、Lovable、またはBoltに貼り付けることから始まります。[LinkToPrompt](https://www.linktoprompt.com/en)または**Rebuild**モードで[/#tool](/#tool)を使用します。「このアプリのように見せて」という曖昧な指示は、モデルが一般的なカードを作成するため失敗しますが、**URLからプロンプト**を生成することで、構造、階層、ラベルが凍結されます。キャプチャが失敗した場合でも、**テキストプロンプトは機能します**。",
        "貼り付ける前に、スタック、非目標、およびラベルを編集してください。オプションのスクリーンショットをダウンロードし、ビルダーが画像を受け入れるときに両方を添付します。ブランド概要：[LinkToPromptとは？](/blog/what-is-linktoprompt)。",
        "静的HTMLとCSSを好みますか？[URLからHTML & CSSプロンプト](/blog/url-to-html-css-prompt)を参照してください。トークンのみが必要ですか？[AIでウェブサイトの色とデザイントークンをコピー](/blog/copy-website-design-system-ai)を参照してください。セクションスコープの除外：[AIで任意のウェブサイトからUIセクションをコピー](/blog/copy-ui-section-from-website-ai)。ランディングコンバージョンマップ：[URLからランディングページプロンプト](/blog/landing-page-prompt-from-url)。"
      ],
      "bullets": [
        "1つの公開URLを貼り付け → 再構築プロンプト + オプションのフルページスクリーンショット",
        "AIツールに貼り付ける前にラベル、非目標、スタックを編集",
        "最初に階層を一致させ、次に色と影を磨く",
        "公開デプロイの前にサードパーティのブランディングを置き換える"
      ]
    },
    {
      "heading": "プロンプトを準備する前にリファレンスをどう整えますか？",
      "paragraphs": [
        "最初に**単一の画面**を選択します：ダッシュボードのホーム、設定パネル、またはオンボーディングステップ—製品全体ではありません。LinkToPromptは公開HTMLを読み取り、JSが重いシェルを完全に実行しないため、重要なコピーと構造が初期文書に表示されるURLを選択してください。",
        "生成後、プロンプトを編集します：重複するナビアイテムを削除し、製品名を修正し、オプションの領域にマークを付けます。ビューポートのメモとスタック（「React + Tailwind」、「プレーンHTML/CSS」、またはあなたのフレームワーク）を追加します。**非目標**を明示的にリストします：認証なし、ライブAPIなし、モックデータを使用します。",
        "完全な再構築の深さなしで視覚的忠実度を保つために、[AIでウェブサイトのデザインシステムをコピー](/blog/copy-website-design-system-ai)から短いトークンブロックを貼り付けます。"
      ],
      "bullets": [
        "プロンプトの各反復につき1つの画面",
        "プロンプトに名前が付けられたモックデータフィクスチャ",
        "明示的な非目標（認証、請求、管理）",
        "生のツール出力ではなく編集されたマークダウン"
      ]
    },
    {
      "heading": "ウェブサイトクローンプロンプトはAIツールによってどう変わりますか？",
      "paragraphs": [
        "**Cursor:** ファイルの境界を定義します（`components/sidebar.tsx`、`app/(dashboard)/page.tsx`、`lib/mock-data.ts`）。LinkToPromptの再構築ブロックを`reference spec`として貼り付けます。磨く前に階層を一致させます。詳細なチェックリスト：[Cursorでウェブサイトをクローンする](/blog/clone-website-with-cursor)。",
        "**v0:** ヒーロー、機能グリッド、1つのウィジェットにトリミングし、デザイントークンを上部に配置し、スクリーンショットを添付します。専用パス：[v0でウェブサイトをクローンする](/blog/clone-website-with-v0)。",
        "**Lovable / Bolt:** 製品の言語—ユーザーストーリー、フィールド、HTMLからの「画面：設定」領域を提供します。データベースのスコープを狭くします。並列：[ウェブサイトをLovable、Boltまたはv0に](/blog/website-to-lovable-bolt-v0-prompt)。",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini:** 同じ凍結されたマークダウン + スクリーンショットパターン；関連ワークフローの下にあるツール固有のガイドを参照してください。"
      ],
      "bullets": []
    },
    {
      "heading": "HTML領域をコンポーネントにどうマッピングしますか？",
      "paragraphs": [
        "再構築出力を**領域リスト**として読み取ります：ヘッダー、主要なランドマーク、サイド、繰り返しカード、フォームクラスター。コンポーネントは機能に基づいて命名します（`PricingCard`）、DOMの深さではありません。各ボタンを意図にマッピングします：送信、ナビゲート、モーダルを開く。",
        "領域ごとのデータ依存関係を状態として記述します：「機能グリッドアイテムは`{ title, description, iconName }[]`のモックデータからです。」QAのために、どの文字列が参照と完全に一致する必要があるかを指定します。"
      ],
      "bullets": [
        "参照の視覚バンドごとに1つのコンポーネント",
        "データ駆動セクションのための最初のプロンプトでのプロップインターフェース",
        "静的HTMLでは表示されない要素の動作メモ",
        "QAクリティカルなラベルのための文字列忠実度リスト"
      ]
    },
    {
      "heading": "クローンを完了する前に何を確認すべきですか？",
      "paragraphs": [
        "**情報アーキテクチャ**を比較します：同じ主要ナビの数、セクションの順序、見出しのレベル。発明された**ビジネスロジック**—価格帯、偽の指標、コンプライアンスバッジ—に注意し、意図的にフィクションの免責事項を追加していない限り、それらを削除します。",
        "[AIコーディングツールのためのプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)で停止条件を明確にします。無料キャプチャ：[無料のウェブサイトサムネイル & ホームページスクリーンショット](/blog/full-page-website-screenshot-free)。App Routerの引き渡し：[HTMLからNext.jsへの変換プロンプト](/blog/url-to-nextjs-prompt)。"
      ],
      "bullets": []
    },
    {
      "heading": "Webアプリクローンに関連するワークフローは？",
      "paragraphs": [
        "静的パス：[URLからHTML & CSSプロンプト](/blog/url-to-html-css-prompt)。トークン：[ウェブサイトデザインシステムをコピー](/blog/copy-website-design-system-ai)。テンプレート：[Webアプリクローンプロンプトテンプレート](/blog/web-app-clone-prompt-template)。まず逆エンジニアリング：[AIでウェブサイトを逆エンジニアリング](/blog/reverse-engineer-website-with-ai)。",
        "ツールパス：[v0](/blog/clone-website-with-v0)、[Cursor](/blog/clone-website-with-cursor)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[Claude Code](/blog/clone-website-with-claude-code)、[WindsurfまたはReplit Agent](/blog/clone-website-with-windsurf-replit-agent)、[Gemini](/blog/clone-website-with-gemini)、[LovableからNext.jsへ](/blog/lovable-to-nextjs-prompt)。詳細は[ブログ](/blog)を参照。"
      ],
      "bullets": []
    }
  ],
  "faq": [
    {
      "question": "ここでの「Webアプリクローン」または「ウェブサイトクローンプロンプト」とは何ですか？",
      "answer": "公開URLを再構築プロンプトとオプションのフルページスクリーンショットに変換し、その凍結された概要をCursor、Copilot、v0、Lovable、またはBoltに貼り付けることを意味します。モデルにライブサイトを無援でブラウズさせることを求めるわけではありません。"
    },
    {
      "question": "AIとフルページスクリーンショットで任意のUIをコピーするにはどうすればよいですか？",
      "answer": "公開URLをLinkToPromptのRebuildモードに貼り付け、表示されたらオプションのフルページスクリーンショットをダウンロードし、スタックと非目標をマークダウンに編集してから、両方をAIコーディングツールに貼り付けます。キャプチャが失敗した場合は、テキストプロンプトで続行します。"
    },
    {
      "question": "AIを使って公開ウェブアプリから任意のUIをコピーできますか？",
      "answer": "公開URLから構造化された再構築プロンプトを生成し、それを仕様の補助として使用できます。LinkToPromptは公開HTMLのみを読み取ります。独自の置き換えが必要な独特のブランディング、ロゴ、および保護された資産は、権利がない限り必要です。"
    },
    {
      "question": "他のサイトのUIをクローンすることは合法ですか？",
      "answer": "公開HTMLは、学習やプロトタイピングのためのレイアウトを記述するのに役立ちます。著作権、商標、トレードドレスは、独特のデザインに依然として適用されます。許可がない限り、クローンをプライベートで練習するか、オリジナルのブランディングで使用してください。"
    },
    {
      "question": "なぜ私のJS重のアプリがうまく抽出されないのですか？",
      "answer": "LinkToPromptは完全なブラウザJavaScript環境を実行しません。静的なマーケティングURL、ドキュメントページを使用するか、欠落している領域のために手動でコピーを追加してください。"
    },
    {
      "question": "WebアプリクローンにはRebuildモードとDesignモードのどちらを使用すべきですか？",
      "answer": "コンポーネント構造と画面領域にはRebuildを、トークンと視覚的階層にはDesignを使用します。多くのチームが両方を実行し、セクションを1つのマスタープロンプトに統合します。"
    },
    {
      "question": "Reactの代わりにプレーンHTMLとCSSにクローンできますか？",
      "answer": "はい。同じLinkToPromptのエクスポートを静的HTML & CSSスタックヘッダーで使用します。コピー＆ペーストテンプレートについては、URLからHTML & CSSプロンプトガイドを参照してください。"
    },
    {
      "question": "LinkToPromptはプロンプトとスクリーンショットの両方を提供しますか？",
      "answer": "はい。すべての実行は公開HTMLからAI準備済みのテキストプロンプトを生成します。フルページのスクリーンショットはオプションで、キャプチャが成功した場合にプロンプトの横に表示されます。スクリーンショットが失敗した場合でも、テキストプロンプトは機能します。"
    }
  ]
};

export default translation;
