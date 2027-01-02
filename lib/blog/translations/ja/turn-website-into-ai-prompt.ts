import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "あらゆる Web サイトを AI プロンプトに変える (無料)",
  description: "パブリック URL を貼り付けると、すぐに使用できる AI プロンプトと、オプションで全ページのスクリーンショットが表示されます。無料、ログイン不要 - キャプチャが失敗した場合でもテキスト プロンプトは機能します。",
  "readingTime": "11分",
  "sections": [
    {
      "heading": "TL;DR：あらゆるウェブサイトをAIプロンプトに変換（＋オプションの全ページスクリーンショット）",
      "paragraphs": [
        "**TL;DR —** あらゆるウェブサイトをAIプロンプトに変換するには、公開URLを[LinkToPrompt](https://www.linktoprompt.com/)（または[ホームページのツール](/#tool)）に貼り付け、モードとターゲットツールを選択すると、構造化されたAI対応のマークダウンと**オプションの全ページスクリーンショット**が得られます。無料でログイン不要。キャプチャに失敗しても**テキストプロンプトは機能します**。ChatGPT、Claude、Cursor、Bolt、Lovable、v0などのツールでエクスポートを活用してください。LinkToPromptが初めての方は[LinkToPromptとは？](/blog/what-is-linktoprompt)をご覧ください。 チャット優先の貼り付け手順：[ChatGPTとClaude向けウェブサイトからプロンプト](/blog/website-to-prompt-chatgpt-claude)。",
        "AIモデルにウェブページを理解させたいとき、スクリーンショットを貼り付けたり、目に見えるテキストを手動でコピーしたくなるのが普通です。しかしスクリーンショットは構造を失います：見出しやボタンラベル、フォームフィールドがピクセル化され、モデルは推測しなければなりません。ブラウザからのコピー＆ペーストは階層がなく断片的で、不要なナビゲーション部分も含まれがちです。まずはURLからプロンプトテキストを生成する方法を推奨します。比較は[スクリーンショットのみ vs URLからのプロンプト](/blog/screenshot-to-code-vs-url-to-prompt)をご覧ください。",
        "ビルダー用のペーストパス：[Website to Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)。ローカルエージェント用：[Cursorでウェブサイトをクローン](/blog/clone-website-with-cursor)。マルチツールUI再構築：[Webアプリクローン：AIで任意のUIをコピー](/blog/clone-web-app-ui-with-ai)。Figma／ワイヤーフレームの引き渡し：[Website URL to Figma prompt](/blog/website-to-figma-prompt)。",
        "さらに3つのプレイブックが同じエクスポートを再利用します：[Bolt.newでウェブサイトをクローン](/blog/clone-website-with-bolt)、[v0でウェブサイトをクローン](/blog/clone-website-with-v0)、[GitHub Copilotエージェントモード](/blog/clone-website-with-github-copilot)。ビルダープレビューをApp Routerに移行？[Lovable.devからNext.jsへ](/blog/lovable-to-nextjs-prompt)をご覧ください。仕様チェックリスト：[AIコーディングツールのためのプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。ビジュアルペアリング：[スクリーンショットからプロンプトへ](/blog/screenshot-to-prompt-website-rebuild)。その他多数は[ブログ](/blog)でご覧いただけます。"
      ]
    },
    {
      "heading": "LinkToPromptは何を読み取り、何をスキップするのか？",
      "paragraphs": [
        "LinkToPromptはHTTP経由で**公開されているHTML**を取得します。文書構造（見出し、段落、リンク、altテキスト付き画像、一般的なメタタグ）を解析し、CSSやインラインスタイルに現れる主要色やフォントファミリーなどのデザイン信号を要約します。",
        "JavaScriptをフルブラウザのように実行することは**ありません**。クライアント側でほぼ全てをレンダリングするシングルページアプリは内容が乏しくなる場合があります。ペイウォールのあるページ、ログイン必須のダッシュボード、localhostのURLは対象外です。また、サービスはURLや生成されたプロンプトを保存しません。各実行はセッション視点で一時的です。",
        "これらの制限を事前に知っておくと時間を節約できます。抽出テキストが空っぽに見えたら、ログインせずプライベートウィンドウで同じURLを開いてみてください。依然として薄い場合は、認証が必要なアプリシェルの代わりに自身のメモや静的なマーケティングURLを補足してください。"
      ],
      "bullets": [
        "うまく動作する例：マーケティングサイト、ブログ、ドキュメント、シンプルなランディングページ",
        "結果がまちまち：クライアントレンダリングが重いアプリは公開ランディングやドキュメントURLを試す",
        "対象外：認証が必要なページやHTML以外のレスポンス"
      ]
    },
    {
      "heading": "URLを使って使えるクローンプロンプトにするには？",
      "paragraphs": [
        "まずはURLではなく**目的**から始めましょう。製品全体を再構築するならRebuildモードとCursorのようなコーディング向けターゲットが必要です。ChatGPTに営業資料用にページを説明するならContextモード。見た目や雰囲気をコピーしたいならDesignモード。ツールは出力のセクション見出しや指示を目的に合わせて調整します。",
        "URLを貼り付けて生成。マークダウンをスキャンしてヒーローコピーの欠落、誤ったナビゲーションラベル、重複したフッターリンクをチェック。送信前に出力内の該当行を直接編集しましょう。小さな修正はモデルへの曖昧なフォローアップより効果的です。",
        "メッセージの冒頭に短いブロックで制約を追加：技術スタック、「価格は創作しない」、レスポンシブのブレークポイント、アクセシビリティ要件など。抽出されたページは**存在するもの**を示し、制約はモデルが**どう使うか**を示します。",
        "コーディングツールには生成プロンプトにリポジトリやフレームワークのメモ（「Next.js App Router, Tailwind」など）を添えます。チャットツールではドラフト前にモデルに前提確認を依頼。UIパターンをクローンする場合は[AIでWebアプリUIをクローンする方法](/blog/clone-web-app-ui-with-ai)でツール別の表現を確認してください。"
      ]
    },
    {
      "heading": "どのモードとターゲットツールを選ぶべき？",
      "paragraphs": [
        "**Rebuild**はレイアウト領域、コンポーネント境界、インタラクティブ要素を強調し、エージェントが動作するインターフェースを再現できるようにします。**Design**はトークン（色、タイプスケール、間隔）や視覚的階層を重視し、デザインシステム作業向けです。[AIでウェブサイトのデザインシステムをコピー](/blog/copy-website-design-system-ai)も参照。**Context**はページを読みやすいナラティブに平坦化し、ChatGPTやClaudeでの分析、要約、製品質問に適しています。[ChatGPTとClaude向けのウェブサイト→プロンプト](/blog/website-to-prompt-chatgpt-claude)で詳細解説。**Custom**は独自の指示文で操作可能。",
        "ターゲットツールのプリセットはトーンを調整します：Cursorのプロンプトはファイルやコンポーネントに言及し、v0、Lovable、BoltはUI生成寄り、genericは中立的です。最終テキストは編集可能で、プリセットは出発点であり制約ではありません。ビルダー用のペースト手順は[Lovable、Bolt、v0向けのプロンプト変換方法](/blog/website-to-lovable-bolt-v0-prompt)をご覧ください。"
      ],
      "bullets": [
        "Rebuild → 参照ページから新しいコードベースや機能の同等性を目指す",
        "Design → 既存サイトからスタイルガイドやTailwindテーマを抽出",
        "Context → ライブコピーから調査、批評、コンテンツ書き換え",
        "Custom → アクセシビリティ監査の概要や競合分析など特殊用途"
      ]
    },
    {
      "heading": "送信前にどんな品質チェックをすべき？",
      "paragraphs": [
        "**重要な文字列**を確認：製品名、価格、法的免責事項、CTAの文言。画像やキャンバス内のテキストは抽出漏れがあるため手動で置き換えましょう。",
        "ノイズを減らす：メガメニューや繰り返しの多いブログのサイドバーはトークンを無駄に消費します。不要なセクションは削除、または前置きでモデルにナビゲーションやフッターを無視させてください。",
        "**リンクとアセット**をチェック：ブランド忠実度に重要な画像と装飾的なストック画像を区別。フォントが間違っている場合は正しいGoogle FontsやAdobeキット名を追記。",
        "再現予定のランディングページなら、[ランディングページ再構築のためのプロンプト作成方法](/blog/rebuild-landing-page-prompt)と組み合わせて、構造やコンバージョン要素を明確に保ちましょう。"
      ]
    },
    {
      "heading": "再生成と手動編集はいつ使い分ける？",
      "paragraphs": [
        "モードやターゲットツールを変更したときは再生成しましょう。プロンプト上部のフレーミング段落が書き換えられます。構造は正しいが一部の事実が誤っている場合は手動編集が速く、モデルがすでに認識したセクション境界を安定させます。",
        "コーディングエージェントで反復設計する場合は、クリーンなプロンプトをリポジトリ内のファイル（例：`reference-page.md`）として保存し、編集差分を管理しましょう。エージェントは繰り返しチャットに貼るよりファイルコンテキストを扱いやすいです。",
        "抽出後もプロンプトの質は重要です。[AIコーディングツールのためのプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)のチェックリストを使い、受け入れ基準、ファイル境界、テスト手順を追加してモデルの逸脱を防ぎましょう。",
        "ウェブサイトをプロンプトに変えるのは魔法ではなく、意図を持った構造的コピーです。LinkToPromptは面倒な取得と解析を誠実に処理し、判断、制約、AIに取らせたい次のアクションはあなたが提供します。"
      ]
    },
    {
      "heading": "さらに詳しいガイド",
      "paragraphs": [
        "抽出後に再利用可能なスケルトンが欲しい？[Webアプリクローンプロンプト：コピペテンプレート](/blog/web-app-clone-prompt-template)をご覧ください。製品仕様の概要が欲しい？[Website to PRD：AIビルダー向け製品仕様プロンプト](/blog/website-to-prd-prompt)。コーディング前に構造を分解したい？[AIでウェブサイトをリバースエンジニアリングする方法](/blog/reverse-engineer-website-with-ai)。Lovable/Bolt/v0のプレビューをNext.jsに変換？[Lovable.devからNext.jsへ：AIプロンプトワークフロー](/blog/lovable-to-nextjs-prompt)。自分のサイトをモダナイズ？[AIでウェブサイトを再設計](/blog/redesign-website-with-ai-prompt)。ショップページを再構築？[BoltやLovableでオンラインストアを再構築](/blog/rebuild-online-store-bolt-lovable)。UIバンド1つだけ？[ウェブサイトから任意のUIをコピー](/blog/copy-ui-section-from-website-ai)。画像のみとHTMLブリーフの比較？[スクリーンショットのみ vs URLからのプロンプト](/blog/screenshot-to-code-vs-url-to-prompt)。Figmaワイヤーフレーム：[Website URL to Figma prompt](/blog/website-to-figma-prompt)。",
        "エージェントへの引き渡し：[Bolt.new](/blog/clone-website-with-bolt)、[Lovable](/blog/clone-website-with-lovable)、[v0](/blog/clone-website-with-v0)、[Cursor](/blog/clone-website-with-cursor)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[Claude Code](/blog/clone-website-with-claude-code)、[WindsurfまたはReplit Agent](/blog/clone-website-with-windsurf-replit-agent)、[Gemini / Google AI Studio](/blog/clone-website-with-gemini)、[任意のUIをコピー](/blog/clone-web-app-ui-with-ai)。無料キャプチャ：[Screenshot my website](/blog/full-page-website-screenshot-free)。仕様管理：[AIコーディングツールのためのプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。ブログの全インデックスは[ブログ](/blog)でご覧いただけます。"
      ]
    }
  ],
  "faq": [
    {
      "question": "ウェブサイトをAIプロンプトに変換するには？",
      "answer": "公開URLをLinkToPromptに貼り付け、モードとターゲットツールを選択し、構造化されたマークダウンをコピーします。そのウェブサイト→プロンプト／リンク→プロンプトのステップで見出し、CTA、レイアウトの手がかり、コピーの信号が得られ、オプションで全ページスクリーンショットもテキスト横に表示されます。無料でログイン不要です。"
    },
    {
      "question": "ウェブサイト→プロンプトやリンク→プロンプトジェネレーターとは？",
      "answer": "公開ページのURLを貼り付けると、LinkToPromptがHTMLを取得し、AI対応のマークダウン（とオプションの全ページスクリーンショット）を生成します。その凍結された概要をChatGPT、Claude、Cursorなどのツールに貼り付け、モデルがライブリンクを閲覧できることを期待する代わりに使います。"
    },
    {
      "question": "LinkToPromptはクローンプロンプトとスクリーンショットを提供しますか？",
      "answer": "はい。毎回、公開HTMLからAI対応のテキストプロンプトを生成します。全ページスクリーンショットはオプションで、キャプチャ成功時にプロンプト横に表示されます。スクリーンショットが失敗してもテキストのクローンプロンプトは機能します。"
    },
    {
      "question": "LinkToPromptはログインが必要なページにアクセスできますか？",
      "answer": "いいえ。公開HTMLのみを取得します。サインイン後にのみ表示されるコンテンツは手動で必要な部分をエクスポートするか、公開ステージングURLを使ってください。"
    },
    {
      "question": "ページ上のJavaScriptは実行しますか？",
      "answer": "いいえ。初期HTMLレスポンスを解析します。クライアントレンダリングが多いサイトは別の公開URLや追加のメモが必要になる場合があります。"
    },
    {
      "question": "URLはサーバーに保存されますか？",
      "answer": "LinkToPromptは提出されたURLや生成されたプロンプトテキストを後で取得するために保存しない設計です。出力は機密ドラフトとして扱い、ご自身の管理下に保存してください。"
    },
    {
      "question": "最初にどのモードを使うべき？",
      "answer": "未知のページを調査するならContext、視覚的抽出ならDesign、コードに近い構造が欲しいならRebuildを使います。モードを切り替えて出力を比較可能です。"
    },
    {
      "question": "プロンプトは商用利用できますか？",
      "answer": "プロンプトは第三者サイトの公開コンテンツを記述しています。参照するサイトの商標権、著作権、利用規約を尊重してください。LinkToPromptはサイトのコピー権を付与しません。"
    },
    {
      "question": "LinkToPromptとは？",
      "answer": "LinkToPromptは任意の公開ウェブサイトURLをAI対応のテキストプロンプトとオプションの全ページスクリーンショットに変換する無料ウェブツールです。ログイン不要で、URL、プロンプト、スクリーンショットをサーバー側に保存しません。"
    }
  ]
};

export default translation;
