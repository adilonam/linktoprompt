import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Claude Artifacts向けウェブサイトクローンプロンプト（＋スクリーンショット）",
  description:
    "Claude Artifacts向けのウェブサイトクローンプロンプト／サイトクローン用プロンプト：公開URLをLinkToPromptに貼り付けてAIテキストと任意のフルページスクリーンショットを取得。",
  readingTime: "11分",
  sections: [
    {
      heading: "TL;DR：Claude Artifacts向けウェブサイトクローンプロンプトとは？",
      paragraphs: [
        "**TL;DR —** **ウェブサイトクローンプロンプト**（または**サイトをクローンするためのプロンプト**）は、公開ページのセクション順、CTA、デザインの手がかりを固定し、AIツールが**あなたの製品向けに1画面**を再構築できるようにする構造化ブリーフです。**Claude Artifacts**では、公開URLを [LinkToPrompt](https://www.linktoprompt.com/en)（または [/#tool](/#tool)）に貼り、AI向けテキストプロンプトと**任意のフルページスクリーンショット**を生成し、スタック／非目標を編集してから、Artifactを開けるClaudeチャットに貼り付けます。無料、ログイン不要。キャプチャに失敗しても**テキストプロンプトは使えます**。",
        "本ガイドは **URL → Claude Artifacts** の引き渡しです。リポジトリ内でファイルを編集するエージェントとは別物：[Claude Code](/blog/clone-website-with-claude-code)、[Cursor](/blog/clone-website-with-cursor)。再利用可能な記入スケルトン（Artifacts専用ではない）：[Webアプリクローンプロンプトテンプレート](/blog/web-app-clone-prompt-template)。v0/Lovable/Bolt向けビルダー貼り付け：[ウェブサイトをLovable、Bolt、v0向けプロンプトに](/blog/website-to-lovable-bolt-v0-prompt)。",
      ],
    },
    {
      heading: "凍結クローンプロンプトがClaudeで「このサイトをクローンして」より優れる理由は？",
      paragraphs: [
        "「このサイトをクローンして」というだけの依頼とURLだけでは、Claudeがラベルを推測したりカードを捏造したり、期待したHTMLを返さないブラウジングを待つことがよくあります。LinkToPromptの**クローンプロンプト**は、**公開HTML**に実際に出ているもの—ナビラベル、見出し順、ボタンの動詞—を固定するので、Artifactは汎用ランディングページを捏造せず構造に合わせられます。",
        "LinkToPromptは公開HTMLを取得（SSRFチェック付き）、OpenAIでAI向けブリーフを整形し、テキストの横に任意のフルページスクリーンショットを表示できます。スクリーンショットはチャットが画像を受け付けるとき**あなたが**Claudeに添付するためのものです。LinkToPromptはスクリーンショットをOpenAIに**送りません**。プロンプト生成はキャプチャ成功を待ちません。",
        "正直な限界：JavaScript多めのSPAは薄く抽出されることがあります。ログイン専用やlocalhostのURLは対象外。URL、プロンプト、スクリーンショットはサーバーに保存されません。製品の流れ：[仕組み](/how-it-works)。",
      ],
      bullets: [
        "編集済みmarkdown = ラベルとセクション順の正典",
        "任意のフルページスクリーンショット = 余白と視覚的重み",
        "初回Artifactパスは公開画面1枚ずつ",
        "スクリーンショットが失敗してもテキストプロンプトは有効",
      ],
    },
    {
      heading: "LinkToPromptでサイトクローン用プロンプトを生成するには？",
      paragraphs: [
        "1. [LinkToPrompt](https://www.linktoprompt.com/en#tool) を開く—アカウント不要。",
        "2. 初期HTMLに構造が含まれる**公開**のhttp(s) URLを1つ貼る（マーケやドキュメントは重いクライアントシェルより向きやすい）。",
        "3. 領域とCTAには **Rebuild this web app**；色／タイポ／余白の役割が必要なら **Copy the design** を追加。ターゲットは **Claude** または **generic**。",
        "4. Claudeで画像を添付する予定なら任意スクリーンショットはオンのまま。",
        "5. 生成後に編集：製品名、主要CTAの動詞、スタック（「Artifact用の単一ファイルReact + Tailwind」や希望のArtifactスタック）、非目標（「認証なし、モックデータのみ、捏造統計や testimonial なし」）。",
        "6. 整形したmarkdownをコピー。表示されたらスクリーンショットをダウンロード。",
      ],
    },
    {
      heading: "クローンプロンプトをClaude Artifactsに貼るには？",
      paragraphs: [
        "Artifact（インタラクティブプレビューパネル）を作成できるClaudeチャットを開きます。**指示を先**に書き、LinkToPromptのmarkdownを `## Reference spec` のような見出しの下に置きます。**1画面**用の単一Artifactを開くよう頼む—初回パスで複数ルートのアプリではない。",
        "チャットが画像を受け付けるときは、初回ビルド依頼と**同じターン**でフルページスクリーンショットを添付します。Claudeに伝える：文字列とセクション順はmarkdown優先；余白と視覚的重みは画像優先。画像がなければテキストで続け、視覚の不明点は自分でメモ。",
        "フォローアップは外科的に—「specのH1文字列に合わせる」「ヒーローの隙間をスクリーンショットに合わせて詰める」—「ページ全体をやり直し」ではない。Artifactsを超えてリポジトリが必要になったら、同じブリーフを [Cursor](/blog/clone-website-with-cursor) か [Claude Code](/blog/clone-website-with-claude-code) へ。",
      ],
      bullets: [
        "貼り付けたエクスポートの上に指示と非目標",
        "1 Artifact = 1画面（または主要帯1つ）",
        "利用可能ならスクリーンショットを添付；それに依存して止めない",
        "プロンプト内ラベルに紐づく受け入れチェック",
      ],
    },
    {
      heading: "すべてのウェブサイトクローンプロンプトに含めるべき内容（コピー用チェックリスト）は？",
      paragraphs: [
        "**目標** — 1文：どの画面を、なぜ再構築するか（例：自製品向けに公開料金ページをモックデータ付き静的Artifactデモとして再構築）。",
        "**ページ／セクション（順序どおり）** — 整形したLinkToPromptエクスポートからの番号付きリスト：ヘッダー／ナビラベル；ヒーロー（見出し、サブコピー、CTA）；各コンテンツ帯；重要なフッター列。",
        "**レイアウトとスタック** — ビューポート目標、コンテンツ幅、希望するArtifact向きスタック（例：Tailwindクラス付き単一Reactコンポーネント）。横に非目標を明記。",
        "**デザイントークン** — 主要／アクセントのhex役割、タイポ役割、Designモードやブランドからの角丸メモ—捏造の紫デフォルトではない。",
        "**制約** — このブリーフのセクション順とCTAラベルに合わせる；料金、testimonial、評価、指標を捏造しない；自ブランドのみ；最後に受け入れチェックボックス3〜5個。",
        "インタラクション見出し付きの長い記入スケルトンは [Webアプリクローンプロンプトテンプレート](/blog/web-app-clone-prompt-template)。停止条件：[AIコーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "Claude Artifactsはv0、Lovable、Bolt、Cursorとどう比べるか？",
      paragraphs: [
        "LinkToPromptの**ウェブサイトクローンプロンプト**は共通です。変わるのは**貼り付け先と次に何を頼むか**です。表は手続き上の事実のみ—ランキングや捏造の成功率はありません。",
      ],
      table: {
        headers: ["ツール", "最初に貼るもの", "スクリーンショット習慣", "最初のフォローアップ"],
        rows: [
          [
            "Claude Artifacts",
            "スタック＋非目標＋トリミングしたRebuildブロック；1 Artifactを依頼",
            "チャットが画像対応なら添付",
            "1画面；スコープ拡大前にラベルを磨く",
          ],
          [
            "v0",
            "短いスタック行＋トリミングした帯（hero → proof → CTA）",
            "利用可能なら添付",
            "ランディング画面1枚；その後アプリへエクスポート",
          ],
          [
            "Lovable / Bolt",
            "プロダクト言語＋セクションマップ；未使用のauth/dbテンプレートは無効化",
            "利用可能なら添付；テキストのみでも可",
            "マーケティングページ1枚；モックデータのみ",
          ],
          [
            "Cursor",
            "`references/page-spec.md`（＋PNG）を保存し両方を@-mention",
            "余白は画像が規範；文字列はmarkdown",
            "帯をファイルにマップ；計画してから実装",
          ],
        ],
      },
    },
    {
      heading: "次に読むべき関連ガイドは？",
      paragraphs: [
        "ターミナル／リポジトリのClaude：[Claude Codeでウェブサイトをクローン](/blog/clone-website-with-claude-code)。Artifactなしのチャット分析：[ChatGPTとClaude向けウェブサイトからプロンプト](/blog/website-to-prompt-chatgpt-claude)。マルチツールUIクローン：[Webアプリクローン：AIで任意のUIをコピー](/blog/clone-web-app-ui-with-ai)。帯だけ：[任意のUIをコピー](/blog/copy-ui-section-from-website-ai)。",
        "[LinkToPrompt](https://www.linktoprompt.com/en) または [/#tool](/#tool) で生成を開始。[ブログ](/blog)も参照。",
      ],
    },
  ],
  faq: [
    {
      question: "ウェブサイトクローンプロンプト（サイトをクローンするためのプロンプト）とは？",
      answer:
        "LinkToPromptなどで公開URLから始めることが多い構造化ブリーフで、セクション順、CTA、デザインの手がかりを固定し、AIツールが自製品向けに1画面を再構築できるようにします。Claude Artifactsでは、そのブリーフをClaudeチャットに貼り、単一Artifactプレビューを依頼します。",
    },
    {
      question: "Claude Artifacts向けのクローンプロンプトはどう作る？",
      answer:
        "公開URLをLinkToPromptに貼り、Rebuild（と任意のDesign）プロンプトと任意のフルページスクリーンショットを生成し、スタックと非目標を編集してから、Artifactを開けるClaudeチャットに貼ります。チャットが画像を受け付けるときはスクリーンショットを添付。失敗したらテキストプロンプトで続行。",
    },
    {
      question: "これはClaude CodeやWebアプリクローンテンプレートと同じ？",
      answer:
        "いいえ。本ガイドはURL → Claude Artifactsの貼り付けパスです。Claude Codeはリポジトリのファイルを編集します。Webアプリクローンプロンプトテンプレートは、Artifactsを含む複数ツールで使える再利用可能な記入スケルトンです。",
    },
    {
      question: "LinkToPromptはクローンプロンプトとスクリーンショットの両方を出す？",
      answer:
        "はい。毎回、公開HTMLからAI向けテキストプロンプトが生成されます。フルページスクリーンショットは任意で、キャプチャ成功時にプロンプトの横に表示されます。失敗してもテキストクローンプロンプトは使えます。",
    },
    {
      question: "同じウェブサイトクローンプロンプトをv0、Lovable、Bolt、Cursorで使える？",
      answer:
        "はい。同じLinkToPromptエクスポートから始め、貼り方を調整：Claudeは1 Artifact、v0/Lovable/Boltはトリミングしたブロック、Cursorはリポジトリ内markdownの@-mention。非目標はツール間で揃える。",
    },
    {
      question: "JavaScriptが重いウェブサイトでも動く？",
      answer:
        "LinkToPromptは公開HTMLを読み、ページのJavaScriptを完全には実行しないため、SPAは薄く抽出されることがあります。より静的な公開URLを使うか、Claude Artifactsに頼む前に不足ラベルを手動で貼ってください。",
    },
    {
      question: "クローンプロンプトから他サイトのブランディングをそのまま出荷してよい？",
      answer:
        "いいえ。このワークフローは自分のプロジェクト向けにレイアウトと構造を再構築するか、学習に使います。許可がない限りロゴ、商標、特徴的なブランド資産は置き換えてください。",
    },
  ],
};

export default translation;