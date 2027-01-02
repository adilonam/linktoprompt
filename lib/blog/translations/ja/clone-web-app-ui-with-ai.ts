import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "AI を使用して Web サイトの URL から任意の UI をコピー",
  "description": "パブリック URL から Web アプリのクローン プロンプトに任意の UI をコピーして、Cursor、v0、Lovable、Bolt を指定できます。さらに、オプションでページ全体のスクリーンショットもコピーできます。無料、ログイン不要。",
  "readingTime": "12分",
  "sections": [
    {
      "heading": "TL;DR: ウェブアプリクローン / ウェブサイトクローニングプロンプトとは？",
      "paragraphs": [
        "**TL;DR —** AIによる**ウェブアプリクローン**（または**ウェブサイトクローニングプロンプト**）は、公開URLを固定された再構築ブリーフ（オプションの**フルページスクリーンショット**付き）に変換し、それをCursor、GitHub Copilot、v0、Lovable、またはBoltに貼り付けることから始まります。[LinkToPrompt](https://www.linktoprompt.com/en)または[/#tool](/#tool)を**Rebuild**モードで使用します。「このアプリのように見せて」という漠然とした指示は、モデルが一般的なカードを生成してしまうため失敗します。代わりに、**URLからプロンプト**は構造、階層、ラベルを固定します。キャプチャが失敗した場合でも、**テキストプロンプトは機能します**。",
        "貼り付ける前に、スタック、非目標、ラベルを編集してください。オプションのスクリーンショットをダウンロードし、ビルダーが画像を受け入れる場合は両方を添付してください。ブランド概要：[LinkToPromptとは？](/blog/what-is-linktoprompt)。",
        "静的なHTMLとCSSがお好みですか？[URLからHTMLとCSSプロンプト](/blog/url-to-html-css-prompt)をご覧ください。トークンのみが必要ですか？[AIでウェブサイトの色とデザインシステムをコピー](/blog/copy-website-design-system-ai)をご覧ください。セクションごとの切り出し：[AIで任意のウェブサイトからUIセクションをコピー](/blog/copy-ui-section-from-website-ai)。ランディングコンバージョンマップ：[URLからランディングページプロンプト](/blog/landing-page-prompt-from-url)。"
      ],
      "bullets": [
        "公開URLを1つ貼り付け → 再構築プロンプト + オプションのフルページスクリーンショット",
        "AIツールに貼り付ける前に、ラベル、非目標、スタックを編集する",
        "まず階層を合わせ、次に色と影を調整する",
        "公開デプロイの前にサードパーティのブランディングを置き換える"
      ]
    },
    {
      "heading": "プロンプトの前に参照をどのように準備しますか？",
      "paragraphs": [
        "まず**単一の画面**を選んでください：ダッシュボードのホーム、設定パネル、またはオンボーディングステップなど、製品全体ではありません。LinkToPromptは公開HTMLを読み取り、JSが多用されたシェルを完全に実行しないため、重要なコピーと構造が初期ドキュメントに表示されるURLを選択してください。",
        "生成後、プロンプトを編集します：重複するナビゲーション項目を削除し、製品名を修正し、オプションの領域をマークします。ビューポートのメモとスタック（「React + Tailwind」、「プレーンHTML/CSS」、または使用するフレームワーク）を追加します。**非目標**を明示的にリストアップします：認証なし、ライブAPIなし、モックデータを使用。",
        "完全な再構築深度なしで視覚的な忠実性を得るには、[AIでウェブサイトのデザインシステムをコピー](/blog/copy-website-design-system-ai)から短いトークンブロックを貼り付けます。"
      ],
      "bullets": [
        "プロンプトの反復ごとに1画面",
        "プロンプトで指定されたモックデータフィクスチャ",
        "明示的な非目標（認証、請求、管理者）",
        "編集されたMarkdown、生のツール出力ではない"
      ]
    },
    {
      "heading": "AIツールによってウェブサイトクローニングプロンプトはどのように変わりますか？",
      "paragraphs": [
        "**Cursor:** ファイルの境界を定義します（`components/sidebar.tsx`、`app/(dashboard)/page.tsx`、`lib/mock-data.ts`）。LinkToPromptの再構築ブロックを`reference spec`として貼り付けます。洗練する前に階層を合わせます。詳細なチェックリスト：[Cursorでウェブサイトをクローン](/blog/clone-website-with-cursor)。",
        "**v0:** ヒーロー、特徴グリッド、1つのウィジェットに絞り込み、デザインシステムを上部に配置し、スクリーンショットを添付します。専用パス：[v0でウェブサイトをクローン](/blog/clone-website-with-v0)。",
        "**Lovable / Bolt:** HTMLから製品言語（ユーザーストーリー、フィールド、「Screen: Settings」領域）を入力します。データベースの範囲を狭めます。比較：[ウェブサイトからLovable、Boltまたはv0へ](/blog/website-to-lovable-bolt-v0-prompt)。",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini:** 同じ固定されたMarkdown + スクリーンショットのパターンです。関連ワークフローの下にあるツール固有のガイドを参照してください。"
      ]
    },
    {
      "heading": "HTML領域をコンポーネントにどのようにマッピングしますか？",
      "paragraphs": [
        "再構築出力を**領域リスト**として読み取ります：ヘッダー、主要ランドマーク、サイドバー、繰り返しカード、フォームクラスター。コンポーネントはDOMの深さではなく、機能（`PricingCard`）に基づいて命名します。各ボタンを意図（送信、ナビゲート、モーダルを開く）にマッピングします。",
        "領域ごとのデータ依存関係を記述します：「特徴グリッド項目はモックデータからの`{ title, description, iconName }[]`です。」QAのためにどの文字列が参照と完全に一致する必要があるかを指定します。"
      ],
      "bullets": [
        "参照上の視覚的な帯域ごとに1つのコンポーネント",
        "データ駆動型セクションの最初のプロンプトでのPropsインターフェース",
        "静的HTMLでは見えない要素の動作メモ",
        "QA上重要なラベルの文字列忠実度リスト"
      ]
    },
    {
      "heading": "クローンが完了したと判断する前に何をチェックすべきですか？",
      "paragraphs": [
        "**情報アーキテクチャ**を比較します：同じ主要ナビゲーション数、セクション順序、見出しレベル。作成された**ビジネスロジック**（価格帯、偽の指標、コンプライアンスバッジ）に注意し、意図的に架空の免責事項を追加した場合を除き、それらを削除します。",
        "[AIコーディングツールのプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)で停止条件を明確にします。無料キャプチャ：[無料ウェブサイトサムネイル＆ホームページスクリーンショット](/blog/full-page-website-screenshot-free)。App Routerへの引き渡し：[HTMLからNext.jsへの変換プロンプト](/blog/url-to-nextjs-prompt)。"
      ]
    },
    {
      "heading": "ウェブアプリクローンと組み合わせる関連ワークフローはどれですか？",
      "paragraphs": [
        "静的パス：[URLからHTMLとCSSプロンプト](/blog/url-to-html-css-prompt)。トークン：[ウェブサイトデザインシステムをコピー](/blog/copy-website-design-system-ai)。テンプレート：[ウェブアプリクローンプロンプトテンプレート](/blog/web-app-clone-prompt-template)。まずリバースエンジニアリング：[AIでウェブサイトをリバースエンジニアリング](/blog/reverse-engineer-website-with-ai)。",
        "ツールパス：[v0](/blog/clone-website-with-v0)、[Cursor](/blog/clone-website-with-cursor)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[Claude Code](/blog/clone-website-with-claude-code)、[WindsurfまたはReplit Agent](/blog/clone-website-with-windsurf-replit-agent)、[Gemini](/blog/clone-website-with-gemini)、[LovableからNext.jsへ](/blog/lovable-to-nextjs-prompt)。詳細は[ブログ](/blog)で。"
      ]
    }
  ],
  "faq": [
    {
      "question": "ここで「ウェブアプリクローン」または「ウェブサイトクローニングプロンプト」とは何を意味しますか？",
      "answer": "公開URLを再構築プロンプトとオプションのフルページスクリーンショットに変換し、その固定されたブリーフをCursor、Copilot、v0、Lovable、またはBoltに貼り付けることを意味します。モデルにライブサイトを自力で閲覧させることではありません。"
    },
    {
      "question": "AIとフルページスクリーンショットを使って、どんなUIでもコピーするにはどうすればよいですか？",
      "answer": "公開URLをLinkToPromptのRebuildモードに貼り付け、表示されたらオプションのフルページスクリーンショットをダウンロードし、スタックと非目標をMarkdownに編集してから、両方をAIコーディングツールに貼り付けます。キャプチャが失敗した場合は、テキストプロンプトで続行します。"
    },
    {
      "question": "AIを使って公開ウェブアプリからどんなUIでもコピーできますか？",
      "answer": "公開URLから構造化された再構築プロンプトを生成し、それを仕様補助として使用できます。LinkToPromptは公開HTMLのみを読み取ります。特徴的なブランディング、ロゴ、保護されたアセットは、権利がない限り、ご自身で置き換える必要があります。"
    },
    {
      "question": "他のサイトのUIをクローンすることは合法ですか？",
      "answer": "公開HTMLは、学習やプロトタイピングのためにレイアウトを記述するのに役立ちます。著作権、商標、トレードドレスは、特徴的なデザインに引き続き適用されます。許可がない限り、クローンは練習のために個人的に使用するか、オリジナルのブランディングで使用してください。"
    },
    {
      "question": "JSが多用されたアプリの抽出がうまくいかないのはなぜですか？",
      "answer": "LinkToPromptはブラウザの完全なJavaScript環境を実行しません。静的なマーケティングURL、ドキュメントページを使用するか、不足している領域を手動でコピーして追加してください。"
    },
    {
      "question": "ウェブアプリクローンにはRebuildモードとDesignモードのどちらを使用すべきですか？",
      "answer": "コンポーネント構造と画面領域にはRebuildモードを、トークンと視覚的階層にはDesignモードを使用します。多くのチームは両方を実行し、セクションを1つのマスタープロンプトに統合します。"
    },
    {
      "question": "Reactの代わりにプレーンなHTMLとCSSにクローンできますか？",
      "answer": "はい。静的なHTMLとCSSスタックヘッダーを使用して、同じLinkToPromptエクスポートを使用できます。コピー＆ペーストテンプレートについては、URLからHTMLとCSSプロンプトガイドをご覧ください。"
    },
    {
      "question": "LinkToPromptはプロンプトとスクリーンショットの両方を提供しますか？",
      "answer": "はい。すべての実行で、公開HTMLからAI対応のテキストプロンプトが生成されます。フルページスクリーンショットはオプションであり、キャプチャが成功した場合にプロンプトの横に表示されます。スクリーンショットが失敗した場合でも、テキストプロンプトは機能します。"
    }
  ]
};

export default translation;
