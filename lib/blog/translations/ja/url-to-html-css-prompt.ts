import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URLからHTML＆CSSプロンプト：任意のサイトをクリーンな静的コードに（＋スクリーンショット）",
  "description": "公開サイトのURLを、セマンティックなマークアップ・CSSカスタムプロパティ・レスポンシブレイアウトを含むクリーンなHTML＆CSS用AIプロンプトと、任意のフルページスクリーンショットに変換。ChatGPT、Claude、Cursorなどのコーディングエージェント向け。",
  "readingTime": "11分",
  "sections": [
    {
      "heading": "短い答え：URL → クリーンなHTML＆CSSプロンプト（＋スクリーンショット）",
      "paragraphs": [
        "AIで**公開サイトURLをクリーンなHTMLとCSS**にするには、URLを[LinkToPrompt](https://www.linktoprompt.com/)（または[ホームのツール](/#tool)）に貼り付けます。公開HTMLから構造・ラベル・レイアウトの手がかりを固定した**テキストプロンプト**と、**任意のフルページスクリーンショット**が得られます。両方をChatGPT、Claude、Cursorなどに貼り付け、意図的にフレームワークを選ばない限り**セマンティックHTML＋プレーンCSS**を依頼します。",
        "セクション順・ランドマーク・CTAが必要なら**このウェブアプリを再構築**を使います。色・タイポの役割・余白をCSSカスタムプロパティで表現したいなら**デザインをコピー**を使います。スクリーンショットが取れなくても**テキストプロンプトは使えます**。",
        "React + Tailwindがよい場合は[サイトURLからReact＆Tailwindへ](/blog/url-to-tailwind-react-prompt)。ビルダープレビューをApp Routerへ移す場合は[Lovable.devからNext.jsへ](/blog/lovable-to-nextjs-prompt)。抽出の基礎：[サイトをAIプロンプトに変換](/blog/turn-website-into-ai-prompt)。デザイントークン：[AIでサイトの色とフォントをコピー](/blog/copy-website-design-system-ai)。ビジュアル併用：[リビルド用スクリーンショットからプロンプトへ](/blog/screenshot-to-prompt-website-rebuild)。"
      ]
    },
    {
      "heading": "凍結ブリーフなしだと「このサイトをHTML/CSSに」が失敗する理由",
      "paragraphs": [
        "多くのチャットモデルは会話の途中でライブページを信頼してクロールできません。URLだけや「HTMLとCSSでこのページをクローン」は汎用カードグリッド、捏造統計、参照階層を無視したマークアップになりがちです。LinkToPromptのエクスポートは**公開HTMLが実際に示すもの**—ナブラベル、見出し順、ボタン文言—を固定し、「1つのHTML＋1つのCSS、フレームワークなし」というスタック行に具体物をマップできます。",
        "任意のフルページスクリーンショットは視覚的な重さを固定します：密か疎か、固定幅か流体幅か、ヒーローの切り抜き。テキスト（ラベルと階層）と画像（余白と見た目）を組み合わせます。LinkToPromptの全体フロー：[使い方](/how-it-works)。",
        "正直な限界：LinkToPromptは**公開HTMLのみ**を読み、JavaScript重いアプリは完全には実行しません。URL・プロンプト・スクリーンショットはサーバーに保存しません。抽出内容はテキストプロンプト用にOpenAIが処理します。LinkToPromptはスクリーンショットをOpenAIに送りません。"
      ],
      "bullets": [
        "初回のHTML＆CSSパスは公開URL1つ／画面1つ",
        "編集済みLinkToPromptマークダウンを根拠に、スタックを上に載せる",
        "余白と視覚的重さ用の任意フルページスクリーンショット",
        "公開前に第三者のロゴ・商標・特徴的ブランディングを差し替える"
      ]
    },
    {
      "heading": "手順：公開URL → HTML＆CSSプロンプト＋スクリーンショット",
      "paragraphs": [
        "**1. 公開画面を1つ選ぶ。** 初期HTMLに見出しとCTAが載るマーケ・ドキュメント・ランディングURLがよい。クライアントレンダリング主体のシェルは薄く抽出されやすい。",
        "**2. LinkToPromptで生成。** [/#tool](/#tool)を開く。モード：**このウェブアプリを再構築**（領域とCTA）、必要なら**デザインをコピー**（CSS変数にする色／タイポ役割）。ターゲット：**ChatGPT**、**Claude**、**Cursor**、**generic**。任意スクリーンショットはオン。",
        "**3. 静的HTML＆CSSブリーフに編集。** スタック行を先頭に：「単一の`index.html`＋`styles.css`。セマンティックランドマーク（`header`、`main`、`nav`、`section`、`footer`）。色とタイポ用CSSカスタムプロパティ。レスポンシブCSS Grid／Flexbox。依頼しない限りReact・Tailwindなし。」**非目標**を列挙（認証なし、モックコピーのみ）。スクリーンショットが出たらダウンロード。",
        "**4. AIツールに貼る。** 画像対応ならスクリーンショットを添付。まずランドマークの短いアウトライン、その後マークアップとCSS。「H1文字列がプロンプトと一致」「主CTAの動詞は変更なし」「コンポーネントで生hexではなく`--color-primary`」などチェックリストで反復し、「もっときれいに」は避ける。"
      ]
    },
    {
      "heading": "HTML＆CSS用コピペプロンプトテンプレート",
      "paragraphs": [
        "LinkToPromptエクスポートを生成・整形したあと、次のスタック見出しのいずれかを先頭に付け、プレーンHTML/CSSに留めます："
      ],
      "bullets": [
        "静的単一ページ：「この画面をセマンティックHTML5＋外部CSS1ファイルで再構築。色・タイポ・角丸・余白はCSSカスタムプロパティ。FlexboxとCSS Gridでレイアウト。モバイルファーストのメディアクエリ。フレームワークなし、避けられない場合以外インラインスタイルなし。」",
        "デザイントークン優先：「下のDesignモードブロックから`:root`カスタムプロパティ表（明暗色、タイポランプ、余白スケール、角丸）を出力。その後Rebuildセクションはその変数のみで実装。」",
        "セクション切り出し：「ヒーロー（またはnav／pricing／footer）のみを自己完結HTML断片＋スコープCSSで実装。プロンプトのラベル文字列に一致。他領域はHTMLコメントで残す。」",
        "QAパス：「参照プロンプトと差分：ランドマーク順同じ、主CTA動詞同じ、捏造の推薦文・指標なし。CSS変更前に不一致を列挙。」"
      ]
    },
    {
      "heading": "セマンティックHTML＋CSSカスタムプロパティ＋レスポンシブグリッド",
      "paragraphs": [
        "まず**ランドマーク**：`header`／`nav`、順序付き`section`を持つ`main`、`footer`。見出しは実際のアウトライン（`h1`は1回、その後`h2`／`h3`）でLinkToPromptのセクション順に合わせる—見かけはセマンティックな`div`の山にしない。",
        "Designモード出力を**CSSカスタムプロパティ**にマップ：`--color-primary`、`--color-on-primary`、`--color-surface`、`--font-display`、`--font-body`、`--space-section`、`--radius-md`。LinkToPromptのデザインシステムブロックには概要（ブランド人格、オーディエンス、スタイル）、明暗色トークン、タイポ役割、レイアウト／余白、エレベーション、形状、モーション、トーン、コンポーネント注記が含まれることが多く、`:root`の真実の源にし、コンポーネント規則で変数を参照する。",
        "レイアウトは**バンドごとに1つのgridまたはflexレシピ**（ヒーロー分割、機能グリッド、料金行）を優先し、絶対配置は避ける。モバイルファーストのブレークポイント計画（例：単列→`48rem`で複列）を要求し、装飾画像は意味のある`alt`または装飾時`alt=\"\"`のプレースホルダーと明記する。",
        "トークンの深さと忠実度：[AIでサイトの色とフォントをコピー](/blog/copy-website-design-system-ai)。余白の視覚確認：[スクリーンショットからプロンプトへ](/blog/screenshot-to-prompt-website-rebuild)。"
      ]
    },
    {
      "heading": "プレーンHTML/CSSとTailwind/Reactの使い分け",
      "paragraphs": [
        "**プレーンHTML＆CSS**は、持ち運び可能な静的成果物、教材、メールに近いレイアウトスケッチ、バンドラーなしのデザインハンドオフ試作、フレームワーク導入前のクリーンな基準線に向く。LinkToPromptブリーフは同じで、変わるのはスタック見出しだけ。",
        "**React + Tailwind**は、再利用コンポーネント、App Routerルーティング、テーマ設定のデザインシステムトークン、JSXを想定するCursor/v0/Lovable/Boltワークフローへのハンドオフに向く。関連ガイド[URLからReact＆Tailwindプロンプトへ](/blog/url-to-tailwind-react-prompt)を使い、同じスクリーンショット＋Rebuild/Designエクスポートを維持する。",
        "多くのチームはLinkToPromptで**一度**生成し分岐：静的スパイクはHTML/CSS、プロダクトリポはReact/Tailwind。ライブURLに矛盾する2つのチャットスレッドを走らせず、凍結マークダウンを再利用する。"
      ]
    },
    {
      "heading": "テキストプロンプトとスクリーンショットを組み合わせる",
      "paragraphs": [
        "**ChatGPT／Claude：** 整形済みマークダウンを貼る。チャットが画像対応ならフルページスクリーンショットを添付。ランドマークアウトライン→HTML→CSSの順を依頼し、捏造統計・推薦文を禁止。",
        "**Cursor：** `references/page-spec.md`と`references/page.png`を保存し、両方を@参照。セマンティックHTML＋CSS変数とプロンプトラベルに対する受け入れチェックを要求。",
        "**任意のエージェント：** 1行目に「静的HTML＆CSSのみ」。後からTailwind/Reactに切り替える場合は、同じLinkToPromptファイルから新スレッドを始め、静的ファイルをその場で書き換えない。",
        "製品フロー全体：[使い方](/how-it-works)。[LinkToPrompt](https://www.linktoprompt.com/)または[/#tool](/#tool)でHTML＆CSSプロンプトを今すぐ生成。"
      ]
    },
    {
      "heading": "公開前の注意",
      "paragraphs": [
        "抽出は**公開HTMLのみ**—SPAや認証アプリは薄いブリーフになり得る。不足領域は手動で追加。公開デプロイ前に必ず**第三者のコピーとブランディングを差し替え**。**スクリーンショットは任意**；取得失敗で止めない。",
        "推薦文・指標・受賞を捏造しない。ライブ参照が変わったら矛盾するチャットターンを積むよりLinkToPromptから再生成を優先。関連：[サイトをAIプロンプトに](/blog/turn-website-into-ai-prompt)、[サイトのデザインシステムをコピー](/blog/copy-website-design-system-ai)、[React＆Tailwind経路](/blog/url-to-tailwind-react-prompt)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "AIでサイトURLをクリーンなHTMLとCSSに変換するには？",
      "answer": "公開URLをLinkToPromptに貼り、Rebuildおよび/またはDesignプロンプトと任意のフルページスクリーンショットを生成し、静的HTML＋CSSスタック（セマンティックランドマーク、CSSカスタムプロパティ、レスポンシブGrid/Flexbox）を先頭に付け、ChatGPT、Claude、Cursorなどに貼ってラベルチェックリストで反復します。"
    },
    {
      "question": "URLからHTML＆CSSプロンプトとは？",
      "answer": "公開ページのHTMLから得た凍結・編集可能ブリーフ—構造、ラベル、デザインの手がかり—に任意のフルページスクリーンショットを加え、裸のリンクから推測せずセマンティックHTMLとプレーンCSSで画面を再構築できるよう書いたものです。"
    },
    {
      "question": "HTML/CSSでは再構築とデザインコピーのどちらを使う？",
      "answer": "セクション順・ランドマーク・CTAには再構築。色・タイポ役割・余白などCSSカスタムプロパティにマップするトークンにはデザインをコピー。多くのチームは両方を1つの参照ファイルに統合します。"
    },
    {
      "question": "ReactとTailwindの代わりにプレーンHTML/CSSを使うのはいつ？",
      "answer": "静的プロトタイプ、教材、フレームワークなしのハンドオフにはプレーンHTML/CSS。コンポーネント、ルーティング、JSX想定のビルダーワークフローにはReact + Tailwind。同じLinkToPromptエクスポートをスタック見出しを変えればどちらにも使えます。"
    },
    {
      "question": "HTMLとCSS生成にフルページスクリーンショットは必要？",
      "answer": "いいえ。テキストプロンプトは公開HTMLだけから生成されます。任意のスクリーンショットは余白と視覚的重さの補助です。取得に失敗してもテキストプロンプトで続行します。"
    },
    {
      "question": "JavaScript重いSPAでも動く？",
      "answer": "LinkToPromptは公開HTMLを読みページJavaScriptは完全実行しないため、SPAは薄く抽出されがちです。より静的な公開URLを選ぶか、プロンプト前に不足領域を手動追加してください。"
    },
    {
      "question": "参照サイトのブランディングで再構築ページを公開できる？",
      "answer": "いいえ。構造と階層の学習・自プロジェクト用に使い、許可がない限りロゴ・商標・特徴的ブランド資産は差し替えてください。"
    },
    {
      "question": "LinkToPromptはURLや生成したHTML/CSSプロンプトを保存する？",
      "answer": "いいえ。URL・プロンプト・スクリーンショットをサーバーに保存しない設計です。マークダウンとスクリーンショットは自分のプロジェクトに保存してください。"
    }
  ]
};

export default translation;