import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Bolt.newからNext.jsへの変換プロンプト",
  "description": "Bolt.newからNext.jsへの変換プロンプト：公開されたBoltプレビューURLをLinkToPromptに貼り付けてAI Markdown + オプションのスクリーンショットを取得し、App Routerをスキャフォールドします。",
  "readingTime": "11分",
  "sections": [
    {
      "heading": "TL;DR: Bolt.newからNext.jsへの変換プロンプトとは？",
      "paragraphs": [
        "**TL;DR —** **Bolt.newからNext.jsへの変換プロンプト**は、あなたの**公開BoltプレビューURL**を[LinkToPrompt](https://www.linktoprompt.com/en)（または[/#tool](/#tool)）に貼り付けることから始まります。可視ページのAI準備済みMarkdownブリーフと**オプションのフルページスクリーンショット**が得られます。Next.jsのApp Routerスタックラインを編集し、Cursor、Claude Code、またはCopilotに貼り付けて`app/layout.tsx` / `app/page.tsx`をスキャフォールドします。無料で、ログイン不要です。キャプチャが失敗しても、**テキストプロンプトは機能します**。",
        "これは**Boltソースエクスポーター**ではありません。LinkToPromptは**公開HTML**を読み取り、OpenAIでブリーフを構築し、コード生成はあなたのエージェントに任せます。Lovableファーストの兄弟：[Lovable.devからNext.js](/blog/lovable-to-nextjs-prompt)。任意のURLのApp Router再構築（ビルダー移行ではありません）：[HTMLからNext.jsへの変換プロンプト](/blog/url-to-nextjs-prompt)。Boltのビルダー内ペーストパス：[Bolt.newでウェブサイトをクローン](/blog/clone-website-with-bolt)。"
      ]
    },
    {
      "heading": "Bolt.newプレビューをNext.js App Routerに移行するのはいつですか？",
      "paragraphs": [
        "Boltは迅速なUIプロトタイプに最適です。チームは次に**所有するリポジトリ**を望むことがよくあります：App Routerルート、共有コンポーネント、CI、Vercelまたは他の場所でのデプロイ制御。エクスポートボタンや「コードをダウンロード」オプションはビルダーやプランによって異なりますが、凍結された**ページ型プロンプト**は、すでにいくつかの生成ファイルがある場合でも役立ちます。",
        "新しいまたは既存のNext.jsコードベース内で**ライブBoltプレビューを一致させること**を重視する場合は、このパスを使用してください。デモがBolt内に留まるべき場合はスキップしてください。"
      ],
      "bullets": [
        "公開されたBolt.new（または類似のビルダー）プレビューURLがあります",
        "Next.js App Router + TypeScript + Tailwindをターゲットスタックとして望んでいます",
        "エージェントにファイルを書かせる前にプロンプトを編集します",
        "バックエンド、認証、隠れたJSロジックは範囲外であることを受け入れます"
      ]
    },
    {
      "heading": "Bolt.new URLをNext.js変換プロンプトにするにはどうすればよいですか？",
      "paragraphs": [
        "**1. プレビューを公開または開く。** ログインなしで重要なコピーが表示される公開http(s) URLを使用します。プライベートワークスペースやlocalhostはLinkToPromptの範囲外です。",
        "**2. LinkToPromptで生成する。** [/#tool](/#tool)を開き、BoltプレビューURLを貼り付け、**このウェブアプリを再構築**を選択し、ターゲットツールを**Cursor**（または**generic**）に設定し、画像を添付する予定がある場合はオプションのスクリーンショットを有効にします。生成後、欠落しているヒーローコピー、誤ったナビゲーションラベル、またはノイズの多いフッターを確認します。",
        "**3. Next.js App Router用に編集する。** `app/layout.tsx`、`app/page.tsx`、デフォルトのサーバーコンポーネント、インタラクティビティ用のクライアントコンポーネント、メタデータAPI、TypeScript、Tailwindを名前付けする短いスタックブロックを前置きします。**非目標**をリストします：認証なし、モックデータのみ、発明された統計や証言なし。",
        "**4. エージェントでスキャフォールドする。** Cursor、Claude Code、またはGitHub Copilotエージェントモードで、空の（または既存の）App Routerリポジトリを開きます。クリーンなプロンプトを貼り付け、ツールが画像を受け入れるときにスクリーンショットを添付します。まず計画を尋ねます—ルート、コンポーネント、モックフィクスチャ—その後実装します。",
        "**5. チェックリストの差分で反復する。** ナビゲーションラベルとCTA動詞をプロンプトと比較します。「機能グリッドは4つではなく3つのカードです」といった不一致で返答し、「もっと近づけて」とは言わないでください。構造を最初に、視覚的な仕上げをスクリーンショットに対して二番目にします。"
      ],
      "bullets": [
        "最初のApp Routerパスごとに1つのBolt画面またはランディング",
        "リポジトリ内で編集されたMarkdown（例えば`reference/bolt-preview.md`）",
        "スクリーンショットはオプション；テキストプロンプトは必須",
        "ポリッシュパスの前の受け入れ基準"
      ]
    },
    {
      "heading": "コピー可能なBolt.new → Next.jsプロンプトテンプレートはどのようなものですか？",
      "paragraphs": [
        "LinkToPromptエクスポートを生成してトリムした後、再構築セクションの上にこのようなヘッダーを貼り付けてから、エージェントでファイルを@-メンションします："
      ],
      "bullets": [
        "目標：この公開BoltプレビューをNext.js App Router + Tailwindとして再構築；モックデータのみ",
        "スタック：TypeScript；`app/layout.tsx`（フォント、グローバルCSS、クローム）；この画面のための`app/page.tsx`；デフォルトでサーバーコンポーネント；メニュー/フォーム/ダイアログ用にのみ`'use client'`；このブリーフからのタイトル/説明のためのメタデータAPI",
        "非目標：認証、支払い、実際のAPI、CMS、ピクセルパーフェクトなアニメーション、発明された証言やメトリクス",
        "参照：`## Reference spec`の下にLinkToPrompt再構築バンド（ナビ、ヒーロー、セクション、CTA、フッター）を貼り付ける",
        "トークン：存在する場合は主要/副次的な色の役割とフォントファミリー；そうでない場合は不明な点を記載",
        "受け入れ：セクションの順序が一致；H1と主要CTA文字列が一致；発明された統計なし"
      ]
    },
    {
      "heading": "Bolt → Next.jsはLovable → Next.jsやHTML → Next.jsとどう違いますか？",
      "paragraphs": [
        "LinkToPromptエクスポートは同じ種類の凍結されたブリーフです。違いは**どのURLから始めるか**と移行の枠組みです。プロセスの事実のみ—ランキングはありません。"
      ],
      "table": {
        "headers": [
          "ガイド",
          "典型的なソースURL",
          "主な要求",
          "関連投稿"
        ],
        "rows": [
          [
            "Bolt.new → Next.js",
            "公開Boltプレビュー/デプロイURL",
            "ビルダープレビューをあなたが所有するApp Routerリポジトリに移行する",
            "このガイド"
          ],
          [
            "Lovable.dev → Next.js",
            "公開LovableプレビューURL",
            "同じ移行パターン；Lovableファーストの文言",
            "Lovable.devからNext.js"
          ],
          [
            "HTML → Next.js（任意のURL）",
            "任意の公開マーケティング/ドキュメントURL",
            "公開HTMLからのApp Router再構築ブリーフ（ビルダー特有ではない）",
            "HTMLからNext.jsへの変換プロンプト"
          ],
          [
            "Bolt内でクローン",
            "競合または参照サイトURL",
            "Bolt.newに留まり、そこでセクションを再構築する",
            "Bolt.newでウェブサイトをクローン"
          ]
        ]
      }
    },
    {
      "heading": "この変換ワークフローの正直な限界は何ですか？",
      "paragraphs": [
        "LinkToPromptは**可視の公開ページ**を記述します。Boltプロジェクトソース、サーバーアクション、データベーススキーマ、または独自のビルダー設定をエクスポートすることはありません。JavaScriptが多く含まれるシェルを完全に実行することはありません；SPAは薄く抽出されるかもしれません—マーケティングまたはドキュメントURLを優先するか、手動で欠落した領域を追加してください。",
        "オプションのフルページスクリーンショットは視覚的な基盤のみです。スクリーンショットは**LinkToPromptによってOpenAIに送信されません**；OpenAIはテキストプロンプトのために抽出されたHTMLコンテンツを処理します。LinkToPromptはURL、プロンプト、またはスクリーンショットをサーバー側に保存しません。",
        "著作権、商標、トレードドレスは依然として適用されます。参照UIとコピーに対する権利がない限り、自分の製品アイデンティティで再構築してください。"
      ]
    },
    {
      "heading": "BoltからNext.jsプロンプトに関連するワークフローは何ですか？",
      "paragraphs": [
        "[LinkToPrompt](https://www.linktoprompt.com/en)または[/#tool](/#tool)から始めます。Lovableの兄弟：[Lovable.devからNext.js](/blog/lovable-to-nextjs-prompt)。任意のURLのApp Router：[HTMLからNext.js](/blog/url-tonextjs-prompt)。Boltに留まる：[Bolt.newでクローン](/blog/clone-website-with-bolt)。Cursorの習慣：[Cursorでクローン](/blog/clone-website-with-cursor)。仕様停止条件：[AIコーディングツールのためのプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。詳細は[ブログ](/blog)を参照。"
      ]
    }
  ],
  "faq": [
    {
      "question": "Bolt.newからNext.jsへの変換プロンプトとは何ですか？",
      "answer": "それは、公開BoltプレビューページのAI準備済みMarkdownブリーフです—ライブURLをLinkToPromptに貼り付けることで生成され、オプションのフルページスクリーンショットが付属します。そのブリーフをCursorまたは他のエージェントに貼り付けて、Next.js App Router + Tailwindをスキャフォールドするように依頼します。Boltのプライベートソースのダウンロードではありません。"
    },
    {
      "question": "BoltからNext.jsへの変換プロンプトを取得するにはどうすればよいですか？",
      "answer": "公開されたBoltプレビューURLを公開または開き、LinkToPromptにRebuildモードで貼り付け、Markdownをコピーし、Next.js App Router + TypeScript + Tailwindスタックライン（layout.tsx、page.tsx、サーバー対クライアント、メタデータAPI）を前置きしてから、Cursor、Claude Code、またはCopilotに貼り付けてファイルの前に計画を尋ねます。"
    },
    {
      "question": "LinkToPromptは私のBolt.newソースコードをエクスポートできますか？",
      "answer": "いいえ。公開HTMLを取得し、AI準備済みテキストプロンプト（オプションのフルページスクリーンショット付き）を生成します。あなたのコーディングエージェントはそのブリーフを使用してNext.jsをスキャフォールドします—ビルダーのプライベートプロジェクトファイルは受け取りません。"
    },
    {
      "question": "スクリーンショットが成功しなくてもBoltをNext.jsに変換できますか？",
      "answer": "いいえ。テキストプロンプトは独自に生成されます。スペーシングと視覚的な重みのために利用可能な場合はフルページスクリーンショットを添付します；キャプチャが失敗した場合は、Markdownを続けて視覚的なギャップを自分で記録してください。"
    },
    {
      "question": "これはLovableからNext.jsやHTMLからNext.jsのガイドとどう違いますか？",
      "answer": "このガイドはBolt.newプレビューURLから始まり、App Router移行をターゲットにしています。LovableガイドはLovableファーストで同じアイデアです。HTMLからNext.jsへのガイドは、特定のビルダープレビューを移行していない場合の任意の公開ウェブサイトURL用です。"
    },
    {
      "question": "これでBoltからの認証、データベース、またはAPIルートを再現できますか？",
      "answer": "いいえ。プロンプトは公開ページで可視のものを記述します。非目標をリスト（認証なし、モックデータのみ）して、エージェントが半分のバックエンドを発明しないようにします。実際のデータは後のパスで配線してください。"
    },
    {
      "question": "これはLovableやv0プレビューにも適用できますか？",
      "answer": "はい。任意の公開プレビュURLは同じように貼り付けることができます。Lovableファーストの文言やキーワードがある場合はLovable特有のガイドを優先し、Bolt.newがソースである場合はこのガイドを使用してください。"
    }
  ]
};

export default translation;
