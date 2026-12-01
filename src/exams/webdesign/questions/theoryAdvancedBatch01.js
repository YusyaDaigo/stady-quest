// Study QUEST | Web Design Grade 3 advanced original questions — Batch 01.
// 50 original candidates; ★3:10, ★4:28, ★5:12 (80% ★4+).
// REVIEW-ONLY. Do not merge into main, publish or monetize without editorial approval.
// Source PDFs were used for topical analysis; no verbatim exam questions were imported.
import { CATEGORIES } from "./categories";

const rawQuestions = [
  {
    "difficulty": 3,
    "category": "INTERNET",
    "topic": "URL・フラグメント識別子",
    "type": "true_false",
    "question": "同一HTML文書内に id=\"details\" を持つ要素がある場合、リンク先を \"#details\" と指定すると、その要素を移動先として参照できる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "URLの末尾に付くフラグメント識別子は、文書内の対応するidを持つ要素を指す。idの一致と一意性が重要であり、#はCSSのidセレクターだけに使う記号ではない。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "topic": "フォーム検証",
    "type": "true_false",
    "question": "type=\"text\" のinput要素にrequired属性があり、その入力値が空文字列なら、通常のブラウザの制約検証では必須入力条件を満たさない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "requiredは入力を必須にする制約で、空のテキスト入力はvalueMissingとなる。ただしフォームにnovalidateがある場合など、送信時の検証動作には例外がある。"
  },
  {
    "difficulty": 3,
    "category": "DESIGN",
    "topic": "画像形式・透明度",
    "type": "true_false",
    "question": "PNG形式は透明度を持つ画像を表現できるため、背景を透かしたアイコンを書き出す用途にも利用できる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "PNGはアルファチャンネルによる透明度をサポートする。写真向けのJPEGは一般に透過をサポートしないため、透過が必要なら形式選択に注意する。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "topic": "CSS余白の一括指定",
    "type": "multiple_choice",
    "question": "次の宣言を適用した要素の左側のmarginは何pxか。\nmargin: 10px 15px 20px;",
    "choices": [
      "10px",
      "15px",
      "20px",
      "45px"
    ],
    "answer": 1,
    "explanation": "marginの3値指定は上・左右・下の順。したがって上10px、右15px、下20px、左15pxになる。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "topic": "相対URL",
    "type": "multiple_choice",
    "question": "ブラウザで https://example.test/company/index.html を表示中で、base要素はない。href=\"pages/contact.html\" のリンクを押したときの移動先はどれか。",
    "choices": [
      "https://example.test/pages/contact.html",
      "https://example.test/company/pages/contact.html",
      "https://example.test/company/index.html/pages/contact.html",
      "https://pages.example.test/contact.html"
    ],
    "answer": 1,
    "explanation": "相対URLは現在の文書URLを基準に解決する。index.htmlがあるcompanyディレクトリを起点としてpages/contact.htmlが結合される。"
  },
  {
    "difficulty": 3,
    "category": "INTERNET",
    "topic": "HTTPリダイレクト",
    "type": "multiple_choice",
    "question": "WebサイトのURLを恒久的に変更した。旧URLにアクセスした利用者を新URLへ案内するHTTPステータスコードとして、一般的に適切なものはどれか。",
    "choices": [
      "200 OK",
      "301 Moved Permanently",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "answer": 1,
    "explanation": "301はリソースが恒久的に移動したことを示す。200は成功、404は未発見、500はサーバー内部エラーであり、恒久的移動の通知には適さない。"
  },
  {
    "difficulty": 3,
    "category": "ACCESSIBILITY",
    "topic": "装飾画像の代替テキスト",
    "type": "multiple_choice",
    "question": "見出しの横に、内容を伝えない装飾目的の星形画像を置く。画像の情報が本文で完全に足りている場合、img要素のalt属性として最も適切なのはどれか。",
    "choices": [
      "alt=\"星の写真。黄色い星形画像\"",
      "alt=\"画像\"",
      "alt=\"\"",
      "alt属性自体を必ず省略する"
    ],
    "answer": 2,
    "explanation": "意味を持たない純粋な装飾画像には空のaltを指定すると、支援技術が不要な内容を読み上げるのを避けやすい。意味のある画像には内容に応じた代替テキストが必要。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "topic": "box-sizing計算",
    "type": "multiple_choice",
    "question": "幅に影響する他のCSSがなく、次の指定をしたブロック要素のborderの外端から外端までの幅は何pxか。\nbox-sizing: border-box; width: 240px; padding: 20px; border: 2px solid black; margin: 0;",
    "choices": [
      "196px",
      "200px",
      "240px",
      "284px"
    ],
    "answer": 2,
    "explanation": "border-boxでは指定したwidthにpaddingとborderが含まれるため、外枠の幅は240px。内容領域は240−40−4=196px。"
  },
  {
    "difficulty": 3,
    "category": "OPERATION",
    "topic": "robots.txtとアクセス制御",
    "type": "true_false",
    "question": "robots.txtで特定のURLのクロールを拒否する設定をしても、そのURLへの一般利用者の直接アクセスを認証によって禁止したことにはならない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "robots.txtは主に協調的なクローラーへクロールの可否を伝える規約であり、URLを閲覧できなくするアクセス制御ではない。秘密情報には認証・認可を設ける。"
  },
  {
    "difficulty": 3,
    "category": "INTERNET",
    "topic": "ポート番号とプロトコル",
    "type": "multiple_choice",
    "question": "一般的な初期設定において、暗号化されたWeb通信（HTTPS）に標準的に使われるTCPポート番号として適切なものはどれか。",
    "choices": [
      "21",
      "22",
      "80",
      "443"
    ],
    "answer": 3,
    "explanation": "HTTPSでは通常TCP 443を用いる（HTTP/3ではUDP 443を用いる）。21はFTP制御、22はSSH、80は暗号化されていないHTTPの標準ポート。"
  },
  {
    "difficulty": 4,
    "category": "ACCESSIBILITY",
    "topic": "HTMLの文書言語属性",
    "type": "true_false",
    "question": "次のHTMLでは、本文の主な言語は日本語であり、引用された語句だけが英語である。\n<html lang=\"ja\"><body><p>サービス名は <span lang=\"en\">Open Design</span> です。</p></body></html>\nこのように文書全体と部分的な外国語句を別々のlang属性で指定することは、支援技術が言語の違いを認識する手がかりになる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "html要素のlang=\"ja\"は文書の主要言語を示し、span要素のlang=\"en\"はその一部分に別の言語を指定する。子要素には個別のlangを指定でき、音声読み上げなどで言語に応じた発音を選ぶ手がかりになる。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "topic": "HTTPSとURLログ",
    "type": "true_false",
    "question": "HTTPSで通信している限り、GET方式のURLクエリに個人情報を含めても、ブラウザ履歴やサーバーのアクセスログなどにその情報が記録される心配はない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "HTTPSは通信経路を暗号化するが、URLのクエリがブラウザ履歴、サーバーログなどに記録される可能性をなくさない。個人情報をURLに載せない設計が望ましい。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "CSS詳細度とimportant",
    "type": "true_false",
    "question": "同じ作成者スタイルシート内で同じ要素のcolorが競合した場合、IDセレクターの通常宣言は、classセレクターの!important付き宣言より必ず優先される。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "優先順位の判断では!important指定が通常宣言より前に効くため、通常のIDセレクター宣言は!important付きclass宣言に勝てない。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "CSS相対単位",
    "type": "true_false",
    "question": "ルート要素htmlのfont-sizeが20px、その子sectionのfont-sizeが30px、section内のpのfont-sizeが1.2remである。ほかのスタイル指定やブラウザによる拡大縮小はない。このpの計算後font-sizeは36pxとなる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "remは親のsection（30px）ではなく、ルートhtml要素のfont-size（20px）を基準とするため、1.2remは24px。親要素のサイズから計算すると誤る。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "JavaScriptの定数宣言",
    "type": "true_false",
    "question": "JavaScriptで const state = { count: 0 }; と宣言した後に state.count += 1; と state = { count: 2 }; を順に実行する。いずれの操作もconstで禁止されておらず、エラーなく実行できる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "constは変数の束縛先への再代入を禁止する。state.count += 1はオブジェクトのプロパティ変更なので実行できるが、state = {count:2}は再代入となりTypeErrorが発生する。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "CSS :where() と詳細度",
    "type": "true_false",
    "question": "CSSの:where(#main)に含まれる#mainは、セレクター全体の詳細度にIDセレクター1個分を加算する。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": ":where()擬似クラスは引数にIDセレクターがあっても詳細度が0になる。通常の#mainと同じ計算にはならない。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "ボタンのtype属性",
    "type": "true_false",
    "question": "次のHTMLで入力欄の値を利用者が「編集後」に変更した。JavaScriptは使用しない。\n<form id=\"f\"><input name=\"username\" value=\"初期\"></form>\n<button type=\"reset\" form=\"f\">元に戻す</button>\nボタンはform要素の外にあるため、クリックしても入力欄を初期値に戻せない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "button要素はform属性で離れたフォームをID指定して関連付けられる。type=\"reset\"を指定したボタンをクリックすれば、フォーム内の入力値が初期値にリセットされる。フォーム外でも関連付けを行えば利用可能。"
  },
  {
    "difficulty": 4,
    "category": "ACCESSIBILITY",
    "topic": "フォーム群の意味付け",
    "type": "true_false",
    "question": "申込フォームに「連絡方法」と「希望日程」の2つのラジオボタン群がある。各群を別々のfieldsetで囲み、legendで質問を示し、各選択肢をlabelと入力要素で関連付け、群ごとに別のnameを使う構成は、関連性と操作対象を伝えるために適切である。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "fieldsetは関連入力のまとまりを定義し、legendは群全体の質問を提示する。labelは個別の入力要素に対応し、異なるラジオ群には異なるnameを与えると群間で選択が衝突しない。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "非表示とレイアウト",
    "type": "true_false",
    "question": "通常フローの親divにvisibility:hiddenを設定し、その中の子spanだけにvisibility:visibleを明示的に指定した。この場合、親divはレイアウト上の領域を保ち、子spanは表示されることがある。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "visibility:hiddenは親ボックスのレイアウト領域を残す。visibilityは継承するが、子孫がvisibleを明示指定すると、その子孫の内容は表示され得る。display:noneとは異なる。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "スクリプト読み込み順",
    "type": "true_false",
    "question": "HTML文書中の外部クラシックスクリプトにdefer属性を付けた場合、そのスクリプトは通常、HTML解析完了後に実行され、DOMContentLoadedイベントの発火前に実行される。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "defer付きの外部クラシックスクリプトは解析を妨げず、DOM構築後、DOMContentLoaded前に実行される。asyncは取得完了時期で実行タイミングが変わる。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "CSSセレクター優先順位",
    "type": "multiple_choice",
    "question": "次のHTMLとCSSがあり、!important・レイヤー・インラインスタイルはない。p要素に適用される文字色はどれか。\nHTML: <div id=\"shop\" class=\"panel\"><p class=\"note\">案内</p></div>\nCSS: .panel .note {color: blue;} #shop p {color: red;} .note {color: green;}",
    "choices": [
      "blue",
      "red",
      "green",
      "継承した親要素の色"
    ],
    "answer": 1,
    "explanation": "#shop pはIDセレクターを含み詳細度が(1,0,1)。.panel .noteは(0,2,0)、.noteは(0,1,0)。同じ重要度ならIDを含むredが優先される。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "メディアクエリとソース順",
    "type": "multiple_choice",
    "question": "画面幅が680 CSS pxで、次のCSSをこの順に記述した。div.cardの背景色はどれか。\n@media (min-width: 640px) {.card {background: red;}}\n@media (max-width: 700px) {.card {background: blue;}}\n（他の背景色指定はない。）",
    "choices": [
      "red",
      "blue",
      "透明",
      "画面幅が700px未満なのでCSSが無効"
    ],
    "answer": 1,
    "explanation": "680pxでは両方のメディアクエリが成立する。詳細度・優先順位が同じため、後から宣言したblueが勝つ。"
  },
  {
    "difficulty": 4,
    "category": "ACCESSIBILITY",
    "topic": "フォームラベルの対応",
    "type": "multiple_choice",
    "question": "次の2つの入力欄がある。\n<input id=\"main-mail\" name=\"email\" type=\"email\">\n<input id=\"check-mail\" name=\"email_confirm\" type=\"email\">\n画面上に別々のラベルを表示し、それぞれ意図した入力欄と明示的に対応させる記述として適切なのはどれか。",
    "choices": [
      "<label for=\"email\">メール</label><label for=\"email_confirm\">確認</label>",
      "<label for=\"main-mail\">メール</label><label for=\"check-mail\">確認</label>",
      "<label for=\"check-mail\">メール</label><label for=\"main-mail\">確認</label>",
      "<label id=\"main-mail\">メール</label><label id=\"check-mail\">確認</label>"
    ],
    "answer": 1,
    "explanation": "明示的なlabel関連付けはfor属性に、対応するinputのid属性を指定する。nameは送信時のキーでありlabelのforに指定する値ではない。2つの入力欄では対応するidを入れ替えてはいけない。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "イベントの既定動作",
    "type": "multiple_choice",
    "question": "次のJavaScriptを、要素の構築後に実行する。リンクをクリックした結果として最も適切なのはどれか。\n<a id=\"go\" href=\"/next\">次へ</a>\ndocument.querySelector('#go').addEventListener('click', (event) => { event.preventDefault(); console.log('clicked'); });",
    "choices": [
      "/nextへ必ず遷移し、ログは出ない",
      "ログは出るが、そのクリックの既定のリンク遷移は抑止される",
      "リンクは消去される",
      "JavaScriptの構文エラーが必ず起きる"
    ],
    "answer": 1,
    "explanation": "イベントリスナーはclick時に実行され、console.logが呼ばれる。preventDefault()はキャンセル可能なclickのリンク遷移という既定動作を抑止する。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "content-boxの外幅",
    "type": "multiple_choice",
    "question": "他の幅制約がないブロック要素のCSSが次のとおり。marginを含まず、border外端から外端までの幅は何pxか。\nbox-sizing: content-box; width: 300px; padding: 10px 15px; border: 2px solid;",
    "choices": [
      "300px",
      "320px",
      "334px",
      "364px"
    ],
    "answer": 2,
    "explanation": "content-boxではwidthが内容領域。左右paddingは15px×2、左右borderは2px×2なので300+30+4=334px。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "topic": "レスポンシブの折返し",
    "type": "multiple_choice",
    "question": "幅320pxの領域に、幅220pxのカードを複数表示する。カード間は16px空け、収まらないカードは横スクロールや切り落としではなく次の行へ移したい。カード幅も維持する指定として最も適切なのはどれか。",
    "choices": [
      ".list { display:flex; flex-wrap:wrap; gap:16px; } .card { flex:0 0 220px; }",
      ".list { display:flex; flex-wrap:nowrap; gap:16px; } .card { flex:0 0 220px; }",
      ".list { display:flex; flex-wrap:wrap; gap:16px; } .card { flex:0 0 100%; }",
      ".list { display:flex; overflow-x:auto; gap:16px; } .card { flex:0 0 220px; }"
    ],
    "answer": 0,
    "explanation": "flex-wrap:wrapで折り返しを許可し、flex:0 0 220pxでカードの基準幅を220pxに固定する。gapはカード間隔。nowrapは横に並び続け、100%幅は指定幅を維持せず、overflow-x:autoはスクロール方式になる。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "topic": "Cookie属性とリスク",
    "type": "multiple_choice",
    "question": "セッションCookieに対し、JavaScriptのdocument.cookieから読み取られにくくする目的で付ける属性として、最も直接的なものはどれか。",
    "choices": [
      "Secure",
      "HttpOnly",
      "SameSite=Lax",
      "Path=/"
    ],
    "answer": 1,
    "explanation": "HttpOnlyはdocument.cookie経由の読み取りを防ぐための属性。SecureはHTTPS通信での送信に関係し、SameSiteはクロスサイト送信条件、Pathは送信先パスに関係する。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "フォームの既定送信",
    "type": "multiple_choice",
    "question": "注文フォーム内に「注文確定」と「料金の再計算」の2つのbutton要素がある。再計算ボタンはJavaScriptで画面だけ更新し、フォームの制約検証や送信を起動させたくない。再計算ボタンに指定する属性として最も適切なのはどれか。",
    "choices": [
      "formnovalidate（typeは省略）",
      "type=\"button\"",
      "formmethod=\"get\"（typeは省略）",
      "type=\"submit\" と name=\"recalculate\""
    ],
    "answer": 1,
    "explanation": "フォーム内のbuttonでtypeを省略すると通常は送信ボタンとなる。formnovalidateは制約検証を省略するだけで送信は止めない。type=\"button\"なら既定の送信動作を持たず、JavaScriptによる再計算処理に使える。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "readonlyとdisabledの違い",
    "type": "multiple_choice",
    "question": "name付きの入力欄を含むフォームが正常送信される。<input name=\"a\" value=\"X\" readonly> と <input name=\"b\" value=\"Y\" disabled> の送信データについて正しいものはどれか。",
    "choices": [
      "aもbも含まれる",
      "aのみ含まれる",
      "bのみ含まれる",
      "aもbも除外される"
    ],
    "answer": 1,
    "explanation": "readonlyは通常送信対象のままだが、disabledは送信データに含まれない。両者とも編集できないように見えても動作が異なる。"
  },
  {
    "difficulty": 4,
    "category": "ACCESSIBILITY",
    "topic": "文字コントラストの基準",
    "type": "multiple_choice",
    "question": "WCAG 2.2のレベルAAの文字コントラストについて、通常サイズ文字が4.4:1、十分に大きい文字が3.1:1で表示されている。例外条件がなく、それぞれ独立に判定するなら最も適切なのはどれか。",
    "choices": [
      "両方満たす",
      "通常サイズのみ満たす",
      "大きい文字のみ満たす",
      "どちらも満たさない"
    ],
    "answer": 2,
    "explanation": "1.4.3では通常文字が4.5:1以上、大きな文字が3:1以上。4.4は通常文字の閾値未満で、3.1は大きな文字の閾値以上となる。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "topic": "階層をまたぐ相対URL",
    "type": "multiple_choice",
    "question": "https://example.test/docs/guide/index.html にあるページから、https://example.test/assets/logo.svg を参照したい。base要素がない場合、適切な相対URLはどれか。",
    "choices": [
      "assets/logo.svg",
      "../assets/logo.svg",
      "../../assets/logo.svg",
      "../../../docs/assets/logo.svg"
    ],
    "answer": 2,
    "explanation": "文書は/docs/guide/にある。../で/docs/へ、../../でルート/へ戻り、そこからassets/logo.svgへ進む。"
  },
  {
    "difficulty": 4,
    "category": "ACCESSIBILITY",
    "topic": "キーボードフォーカス",
    "type": "multiple_choice",
    "question": "サイトのリンクにa:focus { outline:none; }が設定され、キーボード利用時に現在位置が分からない。マウス操作を妨げず、キーボードフォーカスを目立たせる改善策として最も適切なのはどれか。",
    "choices": [
      "a:focus-visible { outline:3px solid currentColor; outline-offset:3px; }",
      "a:focus-visible { outline:none; }",
      "a:focus-visible { visibility:hidden; }",
      "a:focus-visible { color:transparent; }"
    ],
    "answer": 0,
    "explanation": "focus-visibleはキーボード操作などでフォーカス表示が必要な状況に適用され、outlineは輪郭を描く。既存のoutline:noneより後に同じ重要度で指定すれば、focus-visible時の輪郭を復元できる。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "topic": "ベクター画像の選択",
    "type": "multiple_choice",
    "question": "単色のパスで描かれた企業ロゴを、通常画面と高画素密度画面の両方で輪郭を保ちつつ表示したい。画像形式の選択と適切な代替テキストを両立する組合せとして最も適切なのはどれか。",
    "choices": [
      "JPEG画像を使い、alt属性を省略する",
      "SVG画像を使い、意味を持つロゴには適切なaltを付ける",
      "BMP画像を使い、alt=\"画像\"とする",
      "GIF画像を使い、altにはファイル名だけを入れる"
    ],
    "answer": 1,
    "explanation": "単純なパス形状ならSVGは解像度に依存せず描画できる。ロゴが情報を伝えるなら、画像形式に関係なく適切な代替テキストが必要。画像の拡大品質とアクセシビリティの両条件を満たす。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "topic": "画像のトリミング",
    "type": "multiple_choice",
    "question": "300×200pxの枠へ、縦横比が異なる画像を変形せず、余白なしで表示する。枠からはみ出す部分は切り抜き、画像の上側をなるべく残したい。最も適切なCSSの組合せはどれか。",
    "choices": [
      "object-fit:fill; object-position:center top;",
      "object-fit:contain; object-position:center top;",
      "object-fit:cover; object-position:center top;",
      "object-fit:none; object-position:center center;"
    ],
    "answer": 2,
    "explanation": "object-fit:coverは画像の縦横比を維持して枠全体を覆い、必要な部分をトリミングする。object-position:center topは上側を優先した位置合わせにする。containは余白が生じ、fillは縦横比を変形する。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "topic": "証明書とサイトの信用性",
    "type": "true_false",
    "question": "HTTPS接続が正しく確立したWebサイトは、通信経路の保護が期待できるが、そのWebサイトの運営者が必ず信頼できる取引相手であることまで証明されたわけではない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "TLSは接続相手の証明書検証や通信保護を担うが、サイトの事業内容・商品・取引の正当性を保証しない。偽サイトも有効な証明書を取得し得る。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "topic": "名前解決の障害切り分け",
    "type": "multiple_choice",
    "question": "あるPCではIPアドレスを直接指定したHTTPS接続には成功するが、社内のホスト名intra.example.testでアクセスできない。診断では、同名のDNS問い合わせにNXDOMAINが返っている。最初に調査する対象として最も適切なのはどれか。",
    "choices": [
      "そのホスト名のDNSゾーン・登録レコードおよび参照先リゾルバー",
      "HTTPS証明書の有効期限だけ",
      "ブラウザのCSSキャッシュだけ",
      "Webページの内部リンクのパスだけ"
    ],
    "answer": 0,
    "explanation": "NXDOMAINは問い合わせた名前が存在しないというDNS応答を意味する。IPでの通信可否とは別に、対象のレコード、ゾーン、問い合わせ先DNSリゾルバーを先に確認する。証明書検証は名前解決後の段階。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "topic": "安全なファイル転送",
    "type": "multiple_choice",
    "question": "ホスティング先へ制作ファイルを暗号化してアップロードする。担当者から「SSHの認証を使うSFTPで、標準ポートを指定して接続」と指示された。プロトコルと標準ポートの組合せとして正しいのはどれか。",
    "choices": [
      "FTP・TCP 21番（平文）",
      "SFTP（SSH）・TCP 22番",
      "FTPS（TLS）・TCP 22番",
      "SFTP（HTTP）・TCP 443番"
    ],
    "answer": 1,
    "explanation": "SFTPはSSHの上にある独立したファイル転送プロトコルで、標準的にはTCP 22番を使う。FTPSはFTPにTLSを組み合わせる方式でSFTPとは異なる。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "topic": "他者の画像と利用許諾",
    "type": "multiple_choice",
    "question": "売上獲得を目的とする会社の広告ページに、他者がCC BY-NCで配布した写真を掲載したい。会社名と作者名を併記し、画像をトリミングする予定である。利用条件を満たすための判断として最も適切なのはどれか。",
    "choices": [
      "作者名を記載すればNC条件は解除される",
      "画像を加工すれば商用利用に該当しない",
      "商用利用を許す別素材へ変更するか、権利者から商用利用の許諾を得る",
      "ライセンスページのURLを記載すれば商用掲載してよい"
    ],
    "answer": 2,
    "explanation": "CC BY-NCは表示義務を満たしても非営利限定という条件は残る。宣伝用の商用サイトでは権利者から別途許諾を得るか、商用利用可能な素材を選ぶ必要がある。トリミングや出典記載だけではNC条件は消えない。"
  },
  {
    "difficulty": 5,
    "category": "ACCESSIBILITY",
    "topic": "Tab移動・tabindex・フォーカス表示",
    "type": "true_false",
    "question": "次のHTMLとCSSがあり、JavaScriptや他のスタイルによる変更はない。\n<a href=\"/guide\" tabindex=\"-1\">操作手順</a>\n<a href=\"/help\">ヘルプ</a>\nCSS: a { outline: none; }\n通常のキーボード操作において、最初のリンクはTabキーによる順次フォーカス移動の対象から外れるが、2番目のリンクは通常その対象に残る。outline:noneはどちらのリンクもキーボード操作対象から外す指定ではない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "tabindex=\"-1\"は順次フォーカス移動から外す（スクリプトなどからフォーカス可能な場合はある）。href付きの通常のa要素は順次フォーカス可能で、outline:noneは表示上の輪郭を消すだけ。キーボード操作性とフォーカス表示は別の観点で評価する。"
  },
  {
    "difficulty": 5,
    "category": "INTERNET",
    "topic": "ETagと条件付きGETの判定",
    "type": "true_false",
    "question": "Webサーバーが画像にETag: \"v5\"を設定し、クライアントが保存済みの同画像に対してIf-None-Match: \"v5\"を付けた条件付きGETを送る。ほかの条件はない。サーバー側の表現が変更されていなければ304 Not Modified（本文なし）で再利用を知らせられるが、変更されETagが異なれば通常は200 OKと新しい本文を送る。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "GETにIf-None-Matchを指定すると、条件に一致した保存済み表現を再利用できる場合は304で本文を省く。表現が更新されてタグが一致しない場合はGETが通常どおり評価され、一般には200応答と新しい表現が返る。304は通常の成功本文を含む200応答ではない。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "topic": "CSS継承と透明背景の見え方",
    "type": "true_false",
    "question": "次のHTML/CSSについて、他に指定はない。\n<div class=\"parent\"><span class=\"a\">A</span><span class=\"b\">B</span></div>\n.parent { color: blue; background-color: yellow; }\n.a { background-color: transparent; }\n.b { background-color: inherit; }\nA・Bの文字色はどちらもblueとなり、Aの計算後背景色はtransparent、Bの計算後背景色はyellowとなる。Aの背後には親の黄色が透けて見えることがある。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "colorは通常継承され、両spanはblueになる。background-colorは通常自動継承されないためAは指定どおりtransparent、Bは明示的なinheritにより親のyellowとなる。見た目に親の黄色が見えることと背景色が継承されたことは同じではない。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "topic": "CSSのインライン指定とimportant",
    "type": "multiple_choice",
    "question": "次のHTMLとCSSでp要素の文字色はどれか。ユーザー用スタイルはなく、両CSS規則は同じ作成者スタイルシート内にある。\nHTML: <p id=\"note\" class=\"notice\" style=\"color: red;\">重要</p>\nCSS: #note {color: green;} .notice {color: blue !important;}",
    "choices": [
      "red",
      "green",
      "blue",
      "ブラウザ既定のblack"
    ],
    "answer": 2,
    "explanation": "通常のインラインスタイルcolor:redやIDの通常宣言greenより、同じ作成者オリジンの!important付きblueが優先される。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "topic": "メディアクエリ・box-sizing・幅計算",
    "type": "multiple_choice",
    "question": "ビューポート幅が600 CSS px、他のCSSはない。次のdiv.cardのborder外端の横幅はいくつか。\n.card {box-sizing: content-box; width: 200px; padding: 10px; border: 5px solid; }\n@media (max-width: 650px) {.card {box-sizing: border-box; width: 180px; padding: 20px;}}",
    "choices": [
      "180px",
      "200px",
      "220px",
      "230px"
    ],
    "answer": 0,
    "explanation": "600pxではメディアクエリが成立し、後のbox-sizing:border-boxとwidth:180px、padding:20pxが適用される。borderは5pxのままだが、border-boxなので外枠幅は180px。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "topic": "JavaScript・フォーム既定動作",
    "type": "multiple_choice",
    "question": "DOM構築後に次のコードを実行する。ボタンを1回クリックした場合の挙動はどれか。\n<form id=\"f\"><button id=\"b\" type=\"submit\">登録</button></form>\ndocument.querySelector('#b').addEventListener('click', e => { e.preventDefault(); console.log('A'); });\ndocument.querySelector('#f').addEventListener('submit', () => console.log('B'));",
    "choices": [
      "Aだけが出力され、既定の送信動作はキャンセルされる",
      "AとBの順に出力され、フォームも必ず送信される",
      "Bだけが出力される",
      "出力されず、ページだけ移動する"
    ],
    "answer": 0,
    "explanation": "ボタンのclickイベントリスナーが動きAを出力する。そこでpreventDefault()によりsubmitボタンの既定動作がキャンセルされるため、通常はformのsubmitイベントが発火せずBは出力されない。"
  },
  {
    "difficulty": 5,
    "category": "ACCESSIBILITY",
    "topic": "複数のコントラスト要件の同時判定",
    "type": "multiple_choice",
    "question": "WCAG 2.2レベルAAの1.4.3と1.4.11だけを判定する。通常本文の文字コントラスト4.4:1、十分に大きい見出し3.2:1、入力欄の識別に必要な境界線2.9:1。例外に該当しない場合、修正の組合せとして正しいものはどれか。",
    "choices": [
      "本文だけ4.5:1以上に直す",
      "見出しだけ4.5:1以上に直す",
      "本文を4.5:1以上に、境界線を3:1以上に直す",
      "見出しを3:1未満に、境界線を2:1以上に直す"
    ],
    "answer": 2,
    "explanation": "通常本文の閾値は4.5:1、十分大きな文字は3:1、識別に必要なUIコンポーネント境界の非テキストコントラストは3:1。本文4.4と境界線2.9は未達、見出し3.2は達成。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "topic": "CSS詳細度:isの引数",
    "type": "multiple_choice",
    "question": "次のHTMLとCSSでp要素の文字色はどれか。!important、レイヤー、インラインスタイルはない。\nHTML: <div class=\"panel\"><p class=\"text\">表示</p></div>\nCSS: :is(#special, .panel) .text {color: red;} .panel .text {color: blue;} p.text {color: green;}",
    "choices": [
      "red",
      "blue",
      "green",
      "継承色のまま"
    ],
    "answer": 0,
    "explanation": ":is()の詳細度は引数リスト内の最大詳細度を使う。#specialが一致していなくても、:is(#special,.panel) .textの詳細度はIDを含む(1,1,0)となりredが勝つ。"
  },
  {
    "difficulty": 5,
    "category": "INTERNET",
    "topic": "オリジンの既定ポートと比較",
    "type": "true_false",
    "question": "次のURLを比較する。\n① https://example.test/news\n② https://example.test:443/help\n③ https://example.test:8443/entry\n④ http://example.test/news\n通常のWebオリジンの比較では、①と②は同一オリジンだが、③はポート、④はスキームが異なるため①とは別オリジンになる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "オリジンはスキーム・ホスト・ポートで決まる。HTTPSの既定ポートは443なので、ポート省略の①と明示的な443の②は同一オリジン。一方8443の③はポートが違い、HTTPの④はスキームが違うため別オリジンとなる。パスの違いはオリジン判定に影響しない。"
  },
  {
    "difficulty": 5,
    "category": "ACCESSIBILITY",
    "topic": "aria-hiddenと視覚表示・Tab移動",
    "type": "true_false",
    "question": "次のHTMLがあり、他のCSS・JavaScript・disabled属性はない。\n<button aria-hidden=\"true\" style=\"display: block;\">送信</button>\nこの指定だけでボタンは視覚的に非表示になり、通常のTabキーによる順次フォーカス移動からも必ず除外される。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "aria-hidden=\"true\"は主にアクセシビリティツリーへの露出を制御し、CSSの表示や通常のフォーカス可能性を直接変更しない。display:blockのボタンは表示されたままで、通常はTab移動も可能。フォーカス可能要素にaria-hiddenを指定すると支援技術利用者の操作を妨げるおそれがある。"
  },
  {
    "difficulty": 5,
    "category": "OPERATION",
    "topic": "Cookie属性・クロスサイトGETの振る舞い",
    "type": "multiple_choice",
    "question": "外部サイトの通常のリンク（トップレベルのGET遷移）から自サイトに来た利用者のセッションは維持したい。一方、外部サイトの画像埋め込み等のクロスサイト・サブリソース要求にはCookieを送らず、JavaScriptからの読み取りと非HTTPSでの送信も防ぎたい。一般的なCookie設定として最も適切なのはどれか。",
    "choices": [
      "HttpOnly; Secure; SameSite=Lax",
      "HttpOnly; Secure; SameSite=Strict",
      "Secure; SameSite=Lax（HttpOnlyなし）",
      "HttpOnly; SameSite=None（Secureなし）"
    ],
    "answer": 0,
    "explanation": "SameSite=Laxは通常の外部リンクによるトップレベルの安全なGET遷移では送信を許す一方、クロスサイトの画像等のサブリソース要求にはCookieを送らない。HttpOnlyはdocument.cookieなどからの読み取りを防ぎ、SecureはHTTPS送信を基本とする。Strictは外部リンクで送信されず、残りは目的の防御条件を欠く。"
  },
  {
    "difficulty": 5,
    "category": "DESIGN",
    "topic": "画素密度と画像資産",
    "type": "multiple_choice",
    "question": "画像をCSS上では幅200px・高さ100pxで表示し、devicePixelRatioが2の端末で、表示時に画像を拡大して画質を落とすのを避けたい。縦横比が同じ画像素材の実画素数として最も適切なのはどれか。",
    "choices": [
      "100×50ピクセル",
      "200×100ピクセル",
      "300×100ピクセル",
      "400×200ピクセル"
    ],
    "answer": 3,
    "explanation": "CSSの200×100pxの領域がDPR 2では概ね400×200デバイスピクセルに対応する。400×200の素材はその密度に対応し、縦横比も維持できる。実際の描画品質は画像内容や縮小処理にも依存する。"
  }
];

export const advancedTheoryQuestions = rawQuestions.map((source, offset) => {
  const { category, type, topic, ...questionData } = source;
  const sourceNumber = 26 + offset;
  return {
    id: `webdesign-3-theory-original-${String(sourceNumber).padStart(3, "0")}`,
    subject: "webdesign",
    category: CATEGORIES[category],
    topic,
    sourceType: "original",
    reviewStatus: "pending_review",
    questionType: type,
    sourceNumber,
    ...questionData,
  };
});
