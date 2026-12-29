import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URLからMarkdownとAIコンテキストプロンプト（+スクリーンショット）",
  description:
    "公開ウェブサイトのURLを、ChatGPT、Claude、Cursor向けのきれいなMarkdownとAIコンテキストに変換—オプションの全ページスクリーンショット付き。無料、ログイン不要。",
  readingTime: "10分",
  sections: [
    {
      heading: "短い答え：公開URL → Markdown AIコンテキスト + オプションスクリーンショット",
      paragraphs: [
        "**短い答え：** 公開ウェブサイトのURLを[LinkToPrompt](https://www.linktoprompt.com/en)（または [/#tool](/#tool)）に貼り、**ページをコンテキストとして**を選び、生成し、**Markdownとしてダウンロード**。ChatGPT、Claude、Cursor向けのきれいでLLM向けコンテキストと、オプションの全ページスクリーンショットが得られます。無料、ログイン不要。スクリーンショットに失敗しても**テキストプロンプトは使えます**。",
        "**LinkToPrompt**は公開URLを、抽出した公開HTML（OpenAI経由）からAI向けテキストプロンプトに変える無料Webツールです。表示・ダウンロード用のオプション全ページスクリーンショット付き。URL、プロンプト、スクリーンショットはサーバーに保存せず、JavaScript多めのSPAを完全には実行しません。",
        "チャット貼り付けのヒント：[ウェブサイトからChatGPT/Claudeプロンプト](/blog/website-to-prompt-chatgpt-claude)。URL→プロンプト概観：[ウェブサイトをAIプロンプトに変換](/blog/turn-website-into-ai-prompt)。製品仕様優先：[ウェブサイトからPRDプロンプト](/blog/website-to-prd-prompt)。",
      ],
    },
    {
      heading: "ウェブサイトURLをMarkdown AIコンテキストにするには？",
      paragraphs: [
        "[LinkToPrompt](https://www.linktoprompt.com/en)を開く。重要なコピーが初期HTMLに現れる**公開 http(s) URL**を貼る—ドキュメント、記事、製品マーケページは、クライアント描画のシェルより向きです。",
        "分析、要約、比較、根拠のあるQ&Aをしたいとき—UI再構築ではない—はモードを**ページをコンテキストとして**に。ターゲットツール（**ChatGPT**、**Claude**、**Cursor**、**generic**）と出力言語を選ぶ。視覚参照を付けるならオプションスクリーンショットはオンに。",
        "生成し、欠けたセクションやうるさいフッターがないかMarkdownを確認し、**Markdownとしてダウンロード**（またはコピー）。ChatGPT、Claude、Cursorに短いタスク行で貼る：「このページコンテキストのみを使う；見出しを引用；情報が欠けているときは述べる」。チャットが画像を受け付けるときはスクリーンショットを添付。",
      ],
      bullets: [
        "最初のコンテキストパスは公開URL1つ",
        "モード：ページをコンテキストとして（このあとコーディングしない限り再構築/デザインではない）",
        "Markdownとしてダウンロードで再利用可能な参照ファイル",
        "スクリーンショットはオプション；コア成果物はテキストプロンプト",
      ],
    },
    {
      heading: "ページをコンテキストとして vs デザインをコピー vs このウェブアプリを再構築？",
      paragraphs: [
        "LinkToPromptは4モードを提供します。下の表は**検証可能なプロセス差**—各モードが何に最適化されるか—であり、品質ランキングや捏造ベンチマークではありません。",
      ],
      table: {
        headers: [
          "モード",
          "最適な用途",
          "典型的な出力の焦点",
          "Markdownとしてダウンロード？",
        ],
        rows: [
          [
            "ページをコンテキストとして",
            "ドキュメント、記事、製品ページ → LLM分析 / Q&A",
            "ChatGPT、Claude、Cursor向けの読みやすいページ型コンテキスト",
            "はい — 本ガイドの主ワークフロー",
          ],
          [
            "デザインをコピー",
            "色、タイポ、余白、デザインシステムの手がかり",
            "視覚再構築向けトークン指向ブリーフ",
            "はい — 同じダウンロード/コピー操作",
          ],
          [
            "このウェブアプリを再構築",
            "セクション順、CTA、再現するUI領域",
            "コーディングエージェント向け構造指向再構築ブリーフ",
            "はい — 同じダウンロード/コピー操作",
          ],
          [
            "カスタム",
            "抽出HTMLの上に自分の指示",
            "カスタム指示で形作られたプロンプト",
            "はい — 同じダウンロード/コピー操作",
          ],
        ],
      },
    },
    {
      heading: "MarkdownエクスポートをChatGPT、Claude、Cursorで使うには？",
      paragraphs: [
        "**ChatGPT / Claude：** 1行タスクを先に（「価格表現を要約；セクション見出しを引用；ギャップを示す」）、次にダウンロードしたMarkdownをページコンテキストとして貼る。チャットが画像をサポートするときは同じターンでオプション全ページスクリーンショットを添付。テキストにない統計、お客様の声、機能を捏造しないよう指示。",
        "**Cursor：** `references/page-context.md`（スクリーンショットがあれば `references/page.png`）として保存。チャットまたはエージェントモードでMarkdownを@-mention。調査はコンテキストモード；次にCursorにUIコードを書かせるときは再構築/デザインエクスポートに切り替え。",
        "チャット向け貼り付け習慣：[ChatGPTとClaude向けウェブサイトからプロンプト](/blog/website-to-prompt-chatgpt-claude)。ファイル取得後のコーディングエージェント仕様：[AIコーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "公開HTML抽出が扱うもの vs JS描画ページ",
      paragraphs: [
        "LinkToPromptは**公開利用可能なHTMLのみ**を読みます。サイトにログインせず、JavaScript多めのページを完全には実行せず、URLや出力をサーバーに保存しません。OpenAIは抽出HTMLを処理してテキストプロンプトを生成します。オプションスクリーンショットは表示・ダウンロード用で、LinkToPromptからOpenAIには**送られません**。",
        "初期HTMLに意味のあるコピーがあるマーケページ、ドキュメント、記事は通常よく抽出されます。SPA、ペイウォールアプリ、ログイン専用ダッシュボードは薄いMarkdownになりがち—静的な公開URLを優先するか、モデルに貼る前にエクスポート下で欠けた段落を自分で足す。",
        "生成はIPごとにレート制限。テキストプロンプトはスクリーンショットと独立。キャプチャ失敗時はMarkdownのみで続行。製品概要：[ウェブサイトをAIプロンプトに変換](/blog/turn-website-into-ai-prompt)。仕様優先：[ウェブサイトからPRD](/blog/website-to-prd-prompt)。",
      ],
      bullets: [
        "公開 http(s) ページのみ—localhostや認証壁なし",
        "フルJSランタイムなし—薄いMarkdownは描画重視アプリのシグナル",
        "URL、プロンプト、スクリーンショットのサーバー保存なし",
        "再利用前に価格、日付、法的文言を確認",
      ],
    },
    {
      heading: "関連ワークフロー",
      paragraphs: [
        "[LinkToPrompt](https://www.linktoprompt.com/en)または[/#tool](/#tool)から開始。チャット貼り付け：[ウェブサイトからChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude)。一般URL→プロンプト：[ウェブサイトをAIプロンプトに変換](/blog/turn-website-into-ai-prompt)。製品ブリーフ：[ウェブサイトからPRDプロンプト](/blog/website-to-prd-prompt)。無料キャプチャ：[無料の全ページウェブサイトスクリーンショット](/blog/full-page-website-screenshot-free)。詳細は[ブログ](/blog)。",
      ],
    },
  ],
  faq: [
    {
      question:
        "ウェブサイトURLをChatGPT、Claude、Cursor用Markdownにするには？",
      answer:
        "公開URLをLinkToPromptに貼り、ページをコンテキストとしてを選び、生成し、Markdownとしてダウンロード（またはコピー）。短いタスク行とともにChatGPT、Claude、Cursorに貼る。ツールが画像を受け付けるときはオプション全ページスクリーンショットを添付。",
    },
    {
      question: "LinkToPromptとは？",
      answer:
        "LinkToPromptは公開ウェブサイトURLを抽出公開HTMLからAI向けテキストプロンプトに変える無料Webツール（ログイン不要）で、オプション全ページスクリーンショット付き。URL、プロンプト、スクリーンショットはサーバーに保存しません。",
    },
    {
      question:
        "再構築やデザインをコピーの代わりにページをコンテキストとして使うのはいつ？",
      answer:
        "分析、要約、比較、根拠あるQ&Aにはページをコンテキストとして。コードで再現するセクション構造とCTAには再構築。色、タイポ、余白の役割にはデザインをコピー。カスタムは抽出HTMLの上に自分の指示を足します。",
    },
    {
      question: "スクリーンショット失敗時もMarkdownとしてダウンロードは使えるか？",
      answer:
        "はい。テキストプロンプトは公開HTMLだけから生成されます。Markdownとしてダウンロードとコピーは常にそのテキストを指します。オプションスクリーンショットが無いときはMarkdownファイルのみで続行。",
    },
    {
      question: "JavaScript多めのSPAでも動くか？",
      answer:
        "LinkToPromptは公開HTMLを読みページJavaScriptを完全実行しないため、SPAは薄く抽出されることがあります。より静的な公開ドキュメントやマーケURLを優先するか、LLMに貼る前に欠けたセクションを手動で足してください。",
    },
    {
      question: "LinkToPromptはスクリーンショットをOpenAIに送るか？",
      answer:
        "いいえ。OpenAIは抽出ページコンテンツを処理してテキストプロンプトを書きます。オプションスクリーンショットは別サーバープロキシで表示・ダウンロード用に取得され、LinkToPromptからOpenAIには送られません。",
    },
  ],
};

export default translation;