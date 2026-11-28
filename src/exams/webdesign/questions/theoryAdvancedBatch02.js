// Study QUEST | Web Design Grade 3 original questions — Batch 02.
// 125 original question candidates / 2026 3rd 3級 syllabus mapped.
// ★3:25, ★4:70, ★5:30. TF:49, MC:76.
// EDITORIAL REVIEW REQUIRED: pending_review. Do not publish before clearance.
import { CATEGORIES } from "./categories";

const rawQuestions = [
  {
    "difficulty": 3,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "IPv4プライベートアドレス",
    "type": "true_false",
    "question": "社内LANの端末に192.168.10.25/24を設定した。192.168.10.25は、インターネット上でそのまま一意の公開宛先として経路制御されるグローバルIPv4アドレスではない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "192.168.0.0/16はプライベートIPv4アドレスの範囲である。通常、外部インターネットとの通信にはルーターなどによるアドレス変換や適切な経路制御が必要になる。"
  },
  {
    "difficulty": 3,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "URLのクエリとフラグメント",
    "type": "multiple_choice",
    "question": "https://example.test/search?q=css#result でサーバーへ送るHTTPリクエストの対象に通常含まれるものはどれか。",
    "choices": [
      "/search?q=css#result",
      "https://example.test/search?q=css#result の文字列全部が必ず送られる",
      "/search?q=css",
      "/search#result"
    ],
    "answer": 2,
    "explanation": "通常のHTTPリクエストではパスとクエリは送信対象となるが、#から始まるフラグメントはブラウザ側で扱い、サーバーへのリクエストターゲットには含まれない。"
  },
  {
    "difficulty": 3,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "Webサーバーとメールサーバー",
    "type": "multiple_choice",
    "question": "ウェブサイトの閲覧とメール送信を行う端末で、通常の用途に最も対応する組合せはどれか。",
    "choices": [
      "Web閲覧にSMTP、メール送信にDNS",
      "Web閲覧にFTP、メール送信にICMP",
      "Web閲覧にHTTP(S)、メール送信にSMTP",
      "Web閲覧にIMAP、メール送信にHTTPS"
    ],
    "answer": 2,
    "explanation": "HTTP(S)はWebリソースの要求と応答に使い、SMTPはメールの送信・中継に使われる。IMAPは主にメールボックスへのアクセス、DNSは名前解決を担う。"
  },
  {
    "difficulty": 3,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "Wi-Fiとインターネット",
    "type": "true_false",
    "question": "端末がWi-Fiアクセスポイントと正常に接続できていれば、ルーターの上流回線が切れていてもインターネット上のWebサイトに必ずアクセスできる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "Wi-Fiは端末とアクセスポイントの無線接続手段であり、外部回線やDNS、ルーター等の正常性を保証しない。LAN内には接続できても外部サイトには到達できない場合がある。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "DNSのレコード種別",
    "type": "true_false",
    "question": "あるホスト名のIPv6アドレスをDNSで取得したい場合、AレコードがIPv6アドレスを表し、AAAAレコードがIPv4アドレスを表す。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "逆である。AはIPv4アドレス、AAAAはIPv6アドレスを表す。IPv6対応の確認ではAAAAの有無を調べる。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "DNSキャッシュとTTL",
    "type": "true_false",
    "question": "管理者がDNSのAレコードを変更した直後、一部の利用者には旧IPアドレスが返ることがある。TTLに従ってキャッシュが残ることが原因となり得る。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "DNSのキャッシュはTTLに基づき古い応答を一定期間保持する場合がある。変更直後に全利用者で同じ結果になるとは限らず、権威サーバーと再帰リゾルバーの応答も区別する。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "HTTPの安全なメソッド",
    "type": "multiple_choice",
    "question": "ニュース一覧に「記事を検索する」フォームを作りたい。検索条件をURLに残して再読み込みや共有ができるようにし、検索自体はサーバー上のデータを変更しない。HTTPメソッドと実装方針の組合せとして適切なのはどれか。",
    "choices": [
      "POSTで検索語を送信し、共有URLで同じ結果が再現できると保証する",
      "DELETEで検索語を送って、検索結果を取得する",
      "GETで検索語をクエリに載せ、取得処理として設計する",
      "PATCHで検索語を送って、読み取り専用処理であるとHTTPが保証する"
    ],
    "answer": 2,
    "explanation": "GETは安全な取得の意味論を持ち、通常のHTMLフォームではクエリに入力値を表せる。POSTを使った検索も実装できるが、入力内容を共有可能なURLに残したい条件ではGETが適する。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "HTTP 204とレスポンス本文",
    "type": "multiple_choice",
    "question": "保存APIのPOST処理後、サーバーは更新に成功したがレスポンス本文を返さない。クライアントが「成功、本文なし」と解釈し、JSON本文の読み取りを前提にしない設計にしたい。最も整合するHTTP応答はどれか。",
    "choices": [
      "304 Not Modifiedを返してPOSTの保存成功を伝える",
      "204 No Contentを返し、クライアントは本文がない成功として扱う",
      "401 Unauthorizedを返して保存成功を表す",
      "200 OKを返して空本文でもJSON文字列の解析が必ず成功すると想定する"
    ],
    "answer": 1,
    "explanation": "204は処理成功と本文なしを表す。204の本文をJSONとして無条件に解析するとエラーになり得るため、クライアント側はステータスに応じて本文解析を分ける。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "HTTP認証と認可",
    "type": "true_false",
    "question": "ログイン済みのユーザーが管理者専用ページを要求し、本人確認は済んでいるが操作権限がない。この場合、HTTPの403よりも401を使うことが認可拒否の典型的な表現である。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "403 Forbiddenは要求を理解しながら実行を拒む状況に適する。401は主に認証が必要な場合に用いられ、認証と認可を区別する必要がある。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "HTTP 307とメソッド保持",
    "type": "true_false",
    "question": "クライアントがPOSTした先からサーバーが307 Temporary Redirectを返した場合、仕様上、新しいURIへ自動的にリダイレクトする場合、POSTをGETへ変更してはならない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "307は一時的な移動先を示し、ユーザーエージェントが自動的にリダイレクトする場合に元の要求メソッドを変更してはならない。302は歴史的な実装差があり、要求メソッドの維持を明確にしたい場合は307が適する。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "HTTPSと混在コンテンツ",
    "type": "multiple_choice",
    "question": "HTTPSのページにhttp://から始まる外部JavaScriptを通常のscript要素で読み込ませようとした。近年のブラウザの保護として最も適切な説明はどれか。",
    "choices": [
      "HTTPで読み込むことがブラウザの既定で常に推奨される",
      "安全でない能動的混在コンテンツとしてブロックされ得る",
      "スクリプトは安全な通信へ必ず自動変換される",
      "ページ全体のTLS暗号化が自動的に解除される"
    ],
    "answer": 1,
    "explanation": "HTTPSページからHTTPスクリプトを読み込むと、通信の保護を壊す混在コンテンツになる。ブラウザはこのような能動的リソースを通常ブロックする。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "TLS証明書とホスト名",
    "type": "true_false",
    "question": "https://shop.example.testへ接続する際、証明書が有効期間内でも、記載された有効なホスト名が接続先と一致しなければ、通常は証明書の検証で問題となる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "TLSの証明書検証では信頼できる認証経路、期限、接続先ホスト名などを確認する。期限だけが正しくても、想定したホストの証明書でなければ安全性を確認できない。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "ルート相対URL",
    "type": "multiple_choice",
    "question": "https://site.example.test/news/2026/index.html を表示し、base要素はない。src=\"/assets/logo.svg\"が参照するURLはどれか。",
    "choices": [
      "https://site.example.test/news/2026/assets/logo.svg",
      "https://assets.site.example.test/logo.svg",
      "https://site.example.test/news/assets/logo.svg",
      "https://site.example.test/assets/logo.svg"
    ],
    "answer": 3,
    "explanation": "先頭が/のURLパスはサイトのルートを基準とする。同じホストの/assets/logo.svgを指し、現在の文書ディレクトリは基準に使わない。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "HTTP Content-Type",
    "type": "multiple_choice",
    "question": "配信サーバー上のlogo.svgを画像として扱いたいが、返却ヘッダーにはContent-Type: text/plainが付いている。ブラウザに適切な画像形式で提供するため、優先して点検すべき設定はどれか。",
    "choices": [
      "要求側のAccept-Languageをjaへ固定し画像の形式を切り替える",
      "HTTP応答のContent-TypeをSVGに適したimage/svg+xmlに設定する",
      "HTTP応答のDateを削除すればSVG形式として必ず認識される",
      "HTML文書のh1をsvgへ変更するとMIMEタイプが自動修正される"
    ],
    "answer": 1,
    "explanation": "Content-Typeは応答のメディアタイプを指定する。SVGなら通常image/svg+xmlを用いる。ファイル名の拡張子やHTML見出しだけでHTTPのメディアタイプは修正されない。"
  },
  {
    "difficulty": 4,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "キャッシュ制御no-store",
    "type": "true_false",
    "question": "個人情報を含む応答にCache-Control: no-storeを付けるのは、キャッシュによる保存を避けたい場合の対策となる。一方、通常のブラウザ履歴の記録まで必ず消去する設定ではない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "no-storeはキャッシュが要求・応答の保存を行わないよう指示するもので、履歴やサーバーログなど全ての記録を一括消去する機能ではない。"
  },
  {
    "difficulty": 5,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "サブネットのアドレス計算",
    "type": "true_false",
    "question": "192.168.8.96/27を事務所LANに割り当て、サーバーを192.168.8.126、PCを192.168.8.127に設定した。/27の範囲は32個のアドレスを含むため、この2台はどちらも一般的なホストアドレスとして割り当て可能である。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "/27は32個のアドレスを持ち、192.168.8.96がネットワークアドレス、192.168.8.127がブロードキャストアドレスである。通常のホスト範囲は192.168.8.97〜126。サーバーの.126は割当可能だがPCの.127は割当不可なので記述は誤り。97〜126の30個を使える。"
  },
  {
    "difficulty": 5,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "HTTPキャッシュ条件付き要求",
    "type": "true_false",
    "question": "画像へのGET要求で、サーバーが返した「Last-Modified: Mon, 12 Oct 2026 10:00:00 GMT」が分かっている。クライアントが「If-Modified-Since: Sun, 11 Oct 2026 10:00:00 GMT」を送った。このとき画像は条件日時よりも前に更新されているため、304 Not Modifiedを返すのが適切である。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "条件付きGETでIf-Modified-Sinceを用い、他の優先する条件がない場合、指定日時から更新されていなければ304となる。ここでは最終更新の10月12日が条件の10月11日より後であるため、通常は200で新しい表現を返す。日付の前後関係を比べる必要がある。"
  },
  {
    "difficulty": 5,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "NATとローカル到達性",
    "type": "true_false",
    "question": "家庭内のPCが192.168.1.10、Webサーバーが192.168.1.20で、双方がルーターのNATを使って外部Webサイトを閲覧できる。外部から192.168.1.20のWebサーバーへアクセスさせる際も、公開IPアドレス宛の転送やIPv6等の到達経路を検討する必要はなく、インターネット上から192.168.1.20へ直接接続すればよい。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "192.168.1.0/24はプライベートIPv4範囲であり、通常インターネットから直接ルーティングされない。外向きNATでWeb閲覧できることは、外部からの受信経路の存在を意味しない。公開IP宛のポート転送、VPN、適切な公開経路等を別途設計する必要がある。"
  },
  {
    "difficulty": 5,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "ドメイン変更時の接続診断",
    "type": "multiple_choice",
    "question": "企業のドメインのAレコードを新IPに変更した。端末Aでは旧サイト、端末Bでは新サイトが表示される。端末BではDNSで新IPが返ることを確認済み。最初の切り分けとして最も適切な手順はどれか。",
    "choices": [
      "端末Aで参照するDNSリゾルバーの応答とローカル名前解決結果を調べ、実際の接続先IPを比較する",
      "旧URLをrobots.txtで拒否し、端末Aの接続先を調べずに旧サーバーを停止する",
      "HTMLのキャッシュ削除だけを実施し、旧IPへの接続可能性は除外する",
      "権威DNSの設定だけを再確認し、端末Aの名前解決結果は調べない"
    ],
    "answer": 0,
    "explanation": "DNS変更直後の端末差は参照リゾルバーや端末のキャッシュが関係することがある。接続先IPを端末間で比較し、どこで旧アドレスが使われるかを分けて調べる。"
  },
  {
    "difficulty": 5,
    "category": "INTERNET",
    "officialSection": "I",
    "officialSectionName": "インターネット概論",
    "topic": "ポートと通信の保護",
    "type": "multiple_choice",
    "question": "管理画面はHTTPSで保護し、制作データは暗号化されたファイル転送で納品する。HTTP/1.1またはHTTP/2をTLS/TCPで利用するHTTPSの標準ポート、SSH上のSFTPの標準ポート、そしてFTP over TLS（FTPS）との違いをすべて正しく説明する組合せはどれか。",
    "choices": [
      "HTTPSはTCP 443・TLS、SFTPはTCP 21・SSH、FTPSはSFTPと同じ方式",
      "HTTPSはTCP 443・TLS、SFTPはTCP 22・SSH、FTPSはFTPをTLSで保護する別方式",
      "HTTPSはTCP 443・SSH、SFTPはTCP 22・TLS、FTPSはFTPの暗号化を伴わない方式",
      "HTTPSはTCP 80・TLS、SFTPはTCP 22・SSH、FTPSはSFTPと同じSSH方式"
    ],
    "answer": 1,
    "explanation": "HTTP/1.1またはHTTP/2を利用するHTTPSは標準でTCP 443とTLSを使う（HTTP/3はQUIC/UDPを使う）。SFTPはSSH上のファイル転送で通常TCP 22を使う。FTPSはFTPをTLSで保護する別方式で、SFTPとはプロトコルも通常の制御ポートも異なる。"
  },
  {
    "difficulty": 3,
    "category": "OPERATION",
    "officialSection": "L",
    "officialSectionName": "WWW法務",
    "topic": "著作権の発生",
    "type": "true_false",
    "question": "制作担当者が自分で描いたオリジナルのイラストをWebサイトに掲載した。一般に著作権が発生するためには、先に特許庁などへ著作権の登録申請を済ませなければならない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "著作権は通常、著作物を創作した時点で発生する無方式主義である。登録手続きは権利発生の一般的な要件ではない。"
  },
  {
    "difficulty": 3,
    "category": "OPERATION",
    "officialSection": "L",
    "officialSectionName": "WWW法務",
    "topic": "個人情報の取り扱い",
    "type": "multiple_choice",
    "question": "問い合わせフォームで氏名とメールアドレスを収集する。個人情報の安全管理に向けた基本的な運用として最も適切なのはどれか。",
    "choices": [
      "担当者全員の共通パスワードを公開メモに残す",
      "取得目的を明確にし、アクセス権限と保管期間を管理する",
      "必要性にかかわらず住所や生年月日も必須にする",
      "入力内容を誰でも閲覧できる公開ページに保存する"
    ],
    "answer": 1,
    "explanation": "個人情報の取得目的と必要範囲を整理し、アクセス制御や保管・削除の管理を行うのが基本。不要な収集や無制限な公開は漏えいのリスクを増やす。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "L",
    "officialSectionName": "WWW法務",
    "topic": "CC BY-SAライセンス",
    "type": "true_false",
    "question": "CC BY-SA 4.0のSAは非営利利用だけを認める条件を意味するため、著作者表示と継承条件を守っても商用ページでの利用は一律に禁止される。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "SAは同じまたは互換のライセンスで改変版を共有する条件である。非営利限定はNCで示され、CC BY-SA 4.0そのものは商用利用を一律に禁じない。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "L",
    "officialSectionName": "WWW法務",
    "topic": "著作者表示と権利許諾",
    "type": "true_false",
    "question": "外部サイトの写真について、著作者の氏名を画像の下に記載しただけであれば、原則として転載に必要な権利処理が全て済んだとは限らない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "クレジット表記と著作権者の許諾や適用ライセンスの遵守は別の問題である。出典表示をしただけであらゆる利用が認められるわけではない。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "L",
    "officialSectionName": "WWW法務",
    "topic": "写真の権利と被写体",
    "type": "multiple_choice",
    "question": "店舗紹介ページに通行人の顔が明瞭に写った写真を掲載する。画像を撮影したのが自社社員であっても、公開判断として最も適切なのはどれか。",
    "choices": [
      "人物の顔が判別できる場合は常に自由利用できる",
      "自社社員の撮影なら被写体に関する問題は生じない",
      "写真の著作権に加え、被写体の肖像・プライバシー等を検討する",
      "背景に他人が含まれる画像は必ず著作権が消える"
    ],
    "answer": 2,
    "explanation": "撮影者が画像の権利を持つ場合でも、写る人物の肖像やプライバシーへの配慮は別途必要になる。特に広告利用では公開目的・状況を検討する。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "L",
    "officialSectionName": "WWW法務",
    "topic": "外部ライブラリの利用条件",
    "type": "multiple_choice",
    "question": "サイト制作でMIT LicenseのUIライブラリを使い、成果物を依頼者へ納品する。ライブラリは自社制作部分と一緒に配布され得る。権利処理として適切なのはどれか。",
    "choices": [
      "成果物を有料で納品するならMITライブラリのライセンス文を全て削除すべきである",
      "ライブラリのファイル名を変更すれば著作権表示や許諾表示を保持する必要はなくなる",
      "MITと記載されていてもソースコードの再配布は常に全面禁止なので、どんな形でも納品できない",
      "納品対象に含まれるライブラリの著作権表示と許諾表示を保ち、ライセンス条件と配布形態を確認する"
    ],
    "answer": 3,
    "explanation": "MIT Licenseは商用利用や再配布を幅広く許すが、著作権表示と許諾表示の保持等の条件がある。組み込んだコードの実際の配布形態に合わせて対応する。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "L",
    "officialSectionName": "WWW法務",
    "topic": "商標と著作権",
    "type": "true_false",
    "question": "自社サイト上で他社のサービス名を文章中に説明として記載することと、他社のロゴを自社サービスの提供者であるかのように掲示することは、権利上のリスクが常に同じである。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "名称の説明的な使用と出所混同を招き得る標章の使用は状況が異なる。商標・不正競争・著作権等を用途ごとに検討する必要がある。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "L",
    "officialSectionName": "WWW法務",
    "topic": "引用と転載の区別",
    "type": "multiple_choice",
    "question": "批評記事で他者の図表を紹介したい。日本の著作権法上の「引用」を検討する場面で、一般に重要な判断要素として最も適切なのはどれか。",
    "choices": [
      "公表済みの著作物であることや正当な範囲・明瞭な区別等を確認する",
      "図表の色を変更すれば、引用の検討は不要になる",
      "記事中で最も大きく表示すれば、引用条件を満たす",
      "図表の横にURLを置けば、図表の全面転載が常に引用となる"
    ],
    "answer": 0,
    "explanation": "引用は著作権法の要件に照らして判断され、単なるURL併記や色変更では足りない。目的上の必要性、引用部分と本文の区別、適切な範囲等が問題となる。"
  },
  {
    "difficulty": 5,
    "category": "OPERATION",
    "officialSection": "L",
    "officialSectionName": "WWW法務",
    "topic": "クレジットと改変の条件",
    "type": "multiple_choice",
    "question": "依頼された商用店舗サイトに、CC BY 4.0の人物写真をトリミングして掲載する。作者名・ライセンス・変更内容は適切に表示したが、写真に写る人物の利用許諾については情報がない。公開前の判断として最も適切なのはどれか。",
    "choices": [
      "CC BY 4.0は改変を一切許さないので、トリミングした写真は必ず利用できない",
      "作者名・ライセンス・変更内容を示せば、人物の肖像の確認は不要になる",
      "CC BY 4.0の著作権条件は満たし得るが、被写体の肖像・プライバシー等は別途確認する",
      "商用利用だけを禁止するNC条件がCC BY 4.0に自動的に付くため、掲載できない"
    ],
    "answer": 2,
    "explanation": "CC BY 4.0は著作権等の対象権利について、条件付きで商用利用と改変を許す。ライセンス表示・改変表示が適切でも、人物の肖像・プライバシー等の権利が自動的に許諾されるわけではない。用途に応じ別途確認する。"
  },
  {
    "difficulty": 5,
    "category": "OPERATION",
    "officialSection": "L",
    "officialSectionName": "WWW法務",
    "topic": "個人情報とライセンスの複合判断",
    "type": "true_false",
    "question": "CC BY 4.0の人物写真を広告に使う際、作者表示・ライセンス表示・改変表示を満たしたとしても、人物の肖像等の扱いは別に確認すべきである。一方、その広告から申し込むフォームが不要な住所を収集する場合でも、画像ライセンスを守っていれば収集目的の検討は不要となる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "前半は正しいが後半が誤り。CC BY 4.0の条件を守ること、被写体の肖像・プライバシーに配慮すること、フォームで収集する個人情報の必要性を検討することは独立した論点であり、画像ライセンスの順守だけでは不要な住所収集を正当化できない。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "figure要素とキャプション",
    "type": "multiple_choice",
    "question": "調査結果の画像と「月別アクセス数」という説明文を、一まとまりの図版としてマークアップする。最も適切な構造はどれか。",
    "choices": [
      "<header><img src=\"graph.png\"><footer>月別アクセス数</footer></header>",
      "<figure><img src=\"graph.png\" alt=\"月別アクセス数のグラフ\"><figcaption>月別アクセス数</figcaption></figure>",
      "<p><figcaption>月別アクセス数</figcaption><img src=\"graph.png\"></p>",
      "<img src=\"graph.png\"><label>月別アクセス数</label>"
    ],
    "answer": 1,
    "explanation": "figureは本文から参照される図版等をまとまりとして表し、figcaptionで説明文を付けられる。画像の代替テキストも必要に応じて設定する。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "データ表の見出しセル",
    "type": "multiple_choice",
    "question": "各行が商品、各列が「商品名」「価格」の表を作る。列見出しセルを示す記述として適切なのはどれか。",
    "choices": [
      "<tr scope=\"col\">価格</tr>",
      "<caption scope=\"col\">価格</caption>",
      "<td scope=\"col\">価格</td>",
      "<th scope=\"col\">価格</th>"
    ],
    "answer": 3,
    "explanation": "表の列見出しにはth要素を用い、scope=\"col\"で列方向の見出し関係を示せる。tdは通常のデータセル。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "フォームのname属性",
    "type": "true_false",
    "question": "フォーム内のテキスト入力にid=\"customer\"だけを指定しname属性を付けなかった場合、通常のフォーム送信では、その入力値は名前と値の組として送信対象にならない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "フォームデータは基本的にnameをキーとして組み立てられる。idは要素の識別やlabelとの関連付けには使えるが、送信名を指定するものではない。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "display:noneの効果",
    "type": "multiple_choice",
    "question": "画面から一時的に不要な補足パネルを隠し、そのパネルが占めていた通常フロー上の領域も詰めたい。一般的に適切なCSS宣言はどれか。",
    "choices": [
      "display: none;",
      "opacity: 0;",
      "visibility: hidden;",
      "color: transparent;"
    ],
    "answer": 0,
    "explanation": "display:noneでは要素のボックスがレイアウトに参加しない。visibility:hiddenやopacity:0は通常、領域を残すため目的に合わない。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "子孫セレクター",
    "type": "true_false",
    "question": "HTMLが<section class=\"info\"><p>本文</p><div><p>補足</p></div></section>のとき、CSSの.info > pは「本文」と「補足」の両方のp要素を選ぶ。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": ">は直下の子要素に限定するため、「本文」のpのみが該当する。入れ子のdiv内の「補足」まで選びたいなら.info pなどの子孫セレクターを使う。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "DOM要素の検索",
    "type": "true_false",
    "question": "document.querySelector(\".card\")は、条件に一致する要素が複数あっても、通常は文書順で最初に一致した要素1件を返す。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "querySelectorは一致する最初のElementを返し、一致がなければnullになる。すべて取得したい場合はquerySelectorAllなどを用いる。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "Flexboxの配置軸",
    "type": "multiple_choice",
    "question": "横書き（writing-mode: horizontal-tb）で、display:flexかつflex-direction:rowを指定したコンテナで、子要素を横方向の中心へまとめたい。標準的な宣言はどれか。",
    "choices": [
      "vertical-align: center;",
      "font-style: center;",
      "align-self: center;",
      "justify-content: center;"
    ],
    "answer": 3,
    "explanation": "横書きで横方向を主軸とするrowのFlexboxでは、justify-contentが主軸方向の配置を決める。align-itemsは交差軸方向を扱う。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "picture要素による画像の切替",
    "type": "multiple_choice",
    "question": "幅600px以下では縦長の画像、広い画面では横長の画像を表示したい。HTMLだけで画像候補を切り替える構造として適切なのはどれか。",
    "choices": [
      "<picture src=\"landscape.jpg\"><source href=\"portrait.jpg\"></picture>",
      "<picture><source media=\"(max-width: 600px)\" srcset=\"portrait.jpg\"><img src=\"landscape.jpg\" alt=\"展示室\"></picture>",
      "<img media=\"(max-width: 600px)\" href=\"portrait.jpg\">",
      "<source media=\"(max-width: 600px)\" src=\"portrait.jpg\"><img src=\"landscape.jpg\">"
    ],
    "answer": 1,
    "explanation": "pictureのsourceでmediaとsrcsetを使い、最後のimgをフォールバックにできる。画像の意味を示すaltはimgに設定する。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "srcsetの画素密度記述子",
    "type": "true_false",
    "question": "img要素にsrcset=\"small.png 1x, large.png 2x\"を指定すると、画面密度やブラウザの選択条件と無関係に、常にlarge.pngだけがダウンロードされる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "1xと2xは画像候補の画素密度を示し、利用条件に応じてブラウザが候補を選ぶ。2x画像が毎回必ず選ばれるという意味ではない。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "フォームのファイルアップロード",
    "type": "multiple_choice",
    "question": "次のフォームで利用者が画像ファイルを選択してPOST送信する。サーバーでファイル本体を含むmultipart形式を受け取るため、form側で追加・確認すべき属性の組合せはどれか。<form action=\"/upload\" method=\"post\"><input type=\"file\" name=\"photo\"></form>",
    "choices": [
      "inputのtypeをtextへ変えればファイルのバイナリ本体が自動添付される",
      "method=\"get\"に変更するだけでmultipart送信になる",
      "enctype=\"multipart/form-data\"をformに付け、file入力のnameも維持する",
      "enctype=\"text/plain\"を付け、ファイル内容が常にmultipartとして送られると想定する"
    ],
    "answer": 2,
    "explanation": "ファイルを含む標準的なフォーム送信にはPOSTとmultipart/form-dataを使う。file入力のnameも送信項目名として必要であり、単にmethodをGETへ変えるだけでは目的を満たさない。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "multiple属性と選択",
    "type": "true_false",
    "question": "select要素にmultiple属性を指定した場合、利用者が複数の選択肢を選べるようになる。送信時に選択された複数の値が同じnameの組として現れ得る。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "multiple付きのselectでは複数選択でき、通常のフォームエンコードで同一名の複数値を表現できる。サーバー側も複数の値を受け取れる実装が必要。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "detailsとsummary",
    "type": "true_false",
    "question": "HTMLで<details><summary>配送方法</summary><p>宅配便で発送します。</p></details>と記述すると、通常、summaryの操作により詳細部分を開閉できる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "detailsは標準HTMLの開閉領域で、summaryがその見出しと操作部を提供する。JavaScriptなしでも基本的な開示操作ができる。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "新しいタブと参照元ページ",
    "type": "multiple_choice",
    "question": "外部サイトへのリンクを新しいタブで開く際、開かれたページから元ページのwindow.openerへアクセスさせない指定として適切なのはどれか。",
    "choices": [
      "inputmode=\"url\"",
      "rel=\"noopener\"",
      "rel=\"author\"",
      "download"
    ],
    "answer": 1,
    "explanation": "rel=\"noopener\"は開いた文書へのopener参照を提供しないよう指定する。現行ブラウザで暗黙のnoopenerがある場合でも、意図を明示できる。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "position:absoluteの基準",
    "type": "multiple_choice",
    "question": "outerとinnerはいずれもブロック要素で、outerにはposition:relative、直下のinnerにはposition:static; transform:translateX(0)を指定する。inner内のchildにはposition:absolute; top:0; left:0を指定し、ほかに包含ブロックを形成する条件はない。childの絶対配置に使われる包含ブロックについて、正しい説明はどれか。",
    "choices": [
      "outerのパディングボックス。innerはposition:staticなので、transformを指定しても包含ブロックを形成しない",
      "innerのパディングボックス。transformの算出値がnone以外なので、innerは絶対配置の包含ブロックを形成する",
      "outerのコンテンツボックス。innerのtransformは描画の変形だけに作用し、絶対配置の基準はouterから変わらない",
      "innerのコンテンツボックス。transformは包含ブロックを作るが、absoluteの基準は常にその要素のコンテンツ領域になる"
    ],
    "answer": 1,
    "explanation": "CSS Transforms仕様では、transformの算出値がnone以外のブロック要素は絶対配置子孫の包含ブロックを形成し、そのパディングボックスを基準とする。translateX(0)は移動量がゼロでもnoneではないため、position:staticのinnerがouterより近い包含ブロックになる。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "Flexboxのalign-items",
    "type": "true_false",
    "question": "Flexboxにwriting-mode:horizontal-tb; display:flex; flex-direction:column; align-items:center; justify-content:space-between;を設定した。align-itemsが横方向の配置に、justify-contentが縦方向の配置に関わる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "横書きのwriting-mode:horizontal-tbでは、columnの主軸が縦、交差軸が横になる。justify-contentは主軸方向、align-itemsは交差軸方向の配置に作用する。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "Gridの2列定義",
    "type": "multiple_choice",
    "question": "利用可能な内容幅が620px、列間のgapが20pxのCSS Gridコンテナに、最小幅制約のない2列を1frと2frで定義する。各列の幅として最も適切な組合せはどれか。",
    "choices": [
      "206.7pxと413.3px",
      "300pxと300px",
      "310pxと620px",
      "200pxと400px"
    ],
    "answer": 3,
    "explanation": "列幅の計算に使える幅は620−20=600px。1fr:2frの合計3frなので1frが200px、2frが400pxとなる。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "はみ出す内容の扱い",
    "type": "multiple_choice",
    "question": "幅260pxのログ表示領域で、長い1行のログを改行せず横へスクロールして確認したい。領域外への文字のはみ出しを避けつつ、ユーザーが末尾まで読める基本的な指定はどれか。",
    "choices": [
      "white-space:nowrap; overflow-x:clip;",
      "white-space:nowrap; overflow-x:auto;",
      "white-space:normal; overflow-x:visible;",
      "display:contents; overflow-x:clip;"
    ],
    "answer": 1,
    "explanation": "nowrapで行を維持し、overflow-x:autoで必要な場合に横スクロールを提供する。clipではユーザーによるスクロールが提供されず、visibleはボックスの外へ内容がはみ出す。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "max-widthと可変幅",
    "type": "multiple_choice",
    "question": "親の内容幅が320pxのスマートフォンと960pxのデスクトップの両方で、本文カードを表示する。カードの外幅をスマートフォンでは親幅以内、デスクトップでは最大720pxにし、左右にpadding:16pxを付けたい。指定として最も適切なのはどれか。",
    "choices": [
      "min-width:720px; max-width:none; padding:16px;",
      "width:720px; padding:16px; box-sizing:content-box;",
      "width:100%; max-width:720px; box-sizing:border-box; padding:16px;",
      "width:100%; max-width:720px; box-sizing:content-box; padding:16px;"
    ],
    "answer": 2,
    "explanation": "border-boxならpaddingがwidthに含まれるため、スマートフォン側でwidth:100%としても外幅を親の320pxに収めやすい。max-widthが大画面側の外幅を720pxまでに制限する。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "textContentとHTML文字列",
    "type": "multiple_choice",
    "question": "問い合わせフォームへ「<img src=x onerror=alert(1)>」という文字列が入力された。入力文字列を画面の確認欄へそのまま安全なテキストとして表示したい。最も適切な組合せはどれか。",
    "choices": [
      "表示先要素のouterHTMLへ文字列を代入し、新しいimg要素として挿入する",
      "表示先要素のinnerHTMLへ文字列を代入し、イベント属性もそのまま評価させる",
      "表示先要素のtextContentに文字列を代入し、HTMLとして解釈しない",
      "document.writeへ文字列を渡し、マークアップの解釈を期待する"
    ],
    "answer": 2,
    "explanation": "未信頼の入力を画面に文字として表示するならtextContentが適切。innerHTML等はHTMLとして解釈され、文脈によってコード注入の原因となり得る。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "直下の子要素と兄弟",
    "type": "multiple_choice",
    "question": "次の構造で「主項目」のliだけに枠線を付け、「副項目」のliには付けない。<nav><ul><li>主項目<ul><li>副項目</li></ul></li></ul></nav> CSSセレクターとして適切なのはどれか。",
    "choices": [
      "nav ul li",
      "nav li",
      "nav ul > li",
      "nav > ul > li"
    ],
    "answer": 3,
    "explanation": "nav > ul > liはnav直下のulの直下のliに限定する。nav liやnav ul liは入れ子のliにも一致し、nav ul > liもネストしたul直下のliまで選ぶ。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "イベント伝播",
    "type": "true_false",
    "question": "クリックされたbutton内のハンドラがevent.stopPropagation()を呼んでも、その呼出しだけでbuttonの既定のフォーム送信動作まで必ず取り消されるわけではない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "stopPropagationはイベント伝播を制御する。リンク遷移やフォーム送信などの既定動作を取り消すには、取消可能なイベントでpreventDefaultを使うなど別の処理が必要。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "querySelectorAllと静的NodeList",
    "type": "true_false",
    "question": "const items = document.querySelectorAll(\".item\");の後で、別の.item要素をDOMに追加した場合、取得済みのitemsはライブコレクションなので、items.lengthは必ず自動的に増える。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "querySelectorAllが返すNodeListは静的である。追加要素を含めた一覧が必要なら、再度querySelectorAllを呼び出す。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "GETフォームの送信先",
    "type": "multiple_choice",
    "question": "<form action=\"/find\" method=\"get\"><input name=\"word\" value=\"web design\"><button>検索</button></form>を通常送信するとき、URLとして最も適切なのはどれか。",
    "choices": [
      "/find#word=web design",
      "/find?value=word",
      "/find?word=web#design",
      "/find?word=web+design"
    ],
    "answer": 3,
    "explanation": "GET方式のフォームは成功した入力項目をクエリ文字列へエンコードする。application/x-www-form-urlencodedでは空白は通常+として表現される。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "単位なしline-heightの継承",
    "type": "multiple_choice",
    "question": "親divのfont-sizeは16px、line-height:1.5である。子pにはfont-size:20pxだけを指定し、line-heightは指定しない。単位なしline-heightの継承を考えると、子p自身のline-heightの使用値は何pxか。",
    "choices": [
      "24px",
      "1.5px",
      "20px",
      "30px"
    ],
    "answer": 3,
    "explanation": "単位なしline-height:1.5は数値1.5のまま継承され、子pでの使用値は子自身のfont-sizeである20pxに1.5を掛けた30pxとなる。親の16px×1.5=24pxが長さとして継承されるのではない。実際の行ボックスの高さはフォントや他の行内要素の影響を受け得るため、設問ではline-heightの使用値を問う。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "aspect-ratioと自動高さ",
    "type": "multiple_choice",
    "question": "高さを固定していない装飾用divにwidth:240px; aspect-ratio:4/3;を設定し、内容・余白・境界線がサイズを広げないとする。指定の比率によって計算される高さはどれか。",
    "choices": [
      "180px",
      "60px",
      "320px",
      "240px"
    ],
    "answer": 0,
    "explanation": "横240px・縦横比4:3なので、高さは240×3÷4=180px。高さに別の制約や内容がある場合は、その条件も考慮する必要がある。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "template要素の内容",
    "type": "multiple_choice",
    "question": "HTMLに<template id=\"row\"><li>新着商品</li></template>を置いた。初期画面にはliが現れず、ユーザー操作後にリストへ追加したい。実装方針として適切なのはどれか。",
    "choices": [
      "template内のliは初期描画時に自動的にulへ移動するので何も操作しない",
      "template.contentの複製を作り、追加先のリストへ挿入する",
      "template内のliは入力フォームの送信項目としてのみ取り出せる",
      "templateのinnerHTMLを指定せず、template要素そのものをdisplay:blockにすれば内容が通常のliとして必ず表示される"
    ],
    "answer": 1,
    "explanation": "templateの内容は通常の初期表示では描画されず、contentがDocumentFragmentとして保持される。複製してDOMへ挿入することでひな型から要素を作れる。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "JavaScript厳密等価演算子",
    "type": "true_false",
    "question": "JavaScriptでlet x=\"10\"; const y=10;を実行した。x == yはtrueになり得るがx === yはfalseとなる。さらにtypeof xは\"string\"であり、===は型の異なる値を数値へ強制変換して等しくする演算子ではない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "==は型変換を伴う場合があり\"10\"と10の比較はtrue。一方===は異なる型の値を等しいとしない。typeof xも文字列を示す。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "CSS Gridの余白と列幅計算",
    "type": "true_false",
    "question": "幅360pxでpadding左右各18px、borderなしのborder-box Gridコンテナにrepeat(3,1fr)とcolumn-gap:12pxを指定し、子要素に最小幅制約がなければ、各列の基本幅は108pxとなる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "コンテンツ幅は360-36=324px。列間ギャップは2つで24pxなので、残り300pxを3等分して各列100pxとなる。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "複合メディアクエリ",
    "type": "multiple_choice",
    "question": "画面のビューポート幅が620 CSS pxのとき、CSSに次の指定がこの順序である。\n.box{display:block;color:black;}\n@media(min-width:600px){.box{display:flex;}}\n@media(min-width:700px){.box{color:blue;}}\n要素の表示と文字色はどれか。",
    "choices": [
      "block・blue",
      "block・black",
      "flex・blue",
      "flex・black"
    ],
    "answer": 3,
    "explanation": "620pxではmin-width:600pxの条件が真でdisplay:flexになる。一方700px以上の条件は偽なのでcolor:blackが残る。適用条件を別々に評価する。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "JavaScriptの参照とコピー",
    "type": "true_false",
    "question": "JavaScriptでconst a={settings:{theme:\"light\"}}; const b={...a}; b.settings.theme=\"dark\"; const c={...b,settings:{...b.settings}}; c.settings.theme=\"blue\";と実行する。このときa.settings.themeは\"light\"、b.settings.themeは\"dark\"、c.settings.themeは\"blue\"となる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "オブジェクトスプレッドによるコピーは浅い。bとaはsettingsオブジェクトを共有するため、b.settings.themeをdarkにするとaもdarkになる。その後cはsettingsを再度スプレッドして独立させるのでcだけblueとなる。結果はa=dark、b=dark、c=blue。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "イベントの捕捉と伝播停止",
    "type": "multiple_choice",
    "question": "親divはcapture:trueのクリック処理Aと通常のクリック処理Cを持つ。子buttonには通常のクリック処理Bがあり、Bは記録後にevent.stopPropagation()を呼ぶ。buttonをクリックしたとき、処理の記録として適切なのはどれか。",
    "choices": [
      "BだけでAは実行されない",
      "A → B",
      "A → B → C",
      "B → A → C"
    ],
    "answer": 1,
    "explanation": "イベント捕捉段階で親のAが先に実行され、対象のbuttonでBが実行される。Bで伝播を止めると親へ戻るバブリング段階のCは実行されない。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "CSSカスタムプロパティの継承",
    "type": "multiple_choice",
    "question": "次のHTMLとCSSだけがある。\n<div class=\"wrap\"><p id=\"one\">A</p></div><p id=\"two\">B</p>\n:root{--tone:navy;} .wrap{--tone:teal;} p{color:var(--tone,red);}\n#oneと#twoの文字色はどうなるか。",
    "choices": [
      "#oneはteal、#twoはred",
      "#oneはteal、#twoはnavy",
      "#oneはnavy、#twoはteal",
      "#oneはred、#twoはred"
    ],
    "answer": 1,
    "explanation": "カスタムプロパティは通常継承される。.wrap内のpにはtealが、外のpにはルートのnavyが継承される。フォールバックのredは変数値が得られるため使われない。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "テキスト省略表示の条件",
    "type": "true_false",
    "question": "幅180pxの段落Aはwhite-space:nowrap; overflow:hidden; text-overflow:ellipsis;を指定し、長い1行を省略表示する。別の段落Bにtext-overflow:ellipsisだけを指定した場合、折り返しやはみ出しの条件が整わなければ同じ省略表示にはならない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "CSSのtext-overflowは内容のはみ出しをクリップする条件などと組み合わせて意味を持つ。Aは幅・折り返し禁止・クリップ・ellipsisの条件がそろう。一方Bにはoverflowの扱いや折り返し指定がなく、ellipsis単独で同じ表示になるとは限らない。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "min-widthとborder-boxの計算",
    "type": "multiple_choice",
    "question": "親の内容幅が400pxである。子divにwidth:50%; min-width:280px; padding:20px; border:2px solid; box-sizing:border-boxを指定し、他に制約はない。子のborder外端の幅はどれか。",
    "choices": [
      "280px",
      "324px",
      "244px",
      "200px"
    ],
    "answer": 0,
    "explanation": "width:50%は200pxだがmin-width:280pxが優先される。border-boxではpaddingとborderを幅に含むため、外幅は280pxである。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "base要素と相対参照",
    "type": "true_false",
    "question": "文書URLがhttps://site.example.test/view/page.htmlで、headに<base href=\"https://cdn.example.test/docs/\">がある。相対リンクhref=\"guide.html\"はhttps://cdn.example.test/docs/guide.htmlへ解決されるが、先頭が/の画像src=\"/img/logo.svg\"は必ず元文書ホストのhttps://site.example.test/img/logo.svgへ解決される。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "base要素は相対URLの基準URLを設定する。guide.htmlはhttps://cdn.example.test/docs/guide.htmlとなる。また/img/logo.svgはパスが/始まりなので、基準URLのホストを保ったhttps://cdn.example.test/img/logo.svgとなる。元文書ホストへ戻るわけではない。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "officialSection": "T",
    "officialSectionName": "ウェブデザイン技術",
    "topic": "iframeのsandbox制限",
    "type": "multiple_choice",
    "question": "親ページhttps://study.example.testが利用者のHTMLをiframeのsrcdocに表示し、sandbox=\"allow-scripts\"のみを指定した（allow-same-originなし）。子文書のスクリプトは自身のDOMを更新し、window.parent.postMessage({type:\"ready\"}, \"https://study.example.test\")で親へ通知する。親DOMへの直接アクセスも含め、適切な説明はどれか。",
    "choices": [
      "子文書のスクリプトとpostMessageは使える。srcdocは親のURLを継承するため、sandboxがあっても子から親DOMを直接読み取れる。",
      "子文書のスクリプトは自身のDOMを更新でき、指定した親オリジンへpostMessageを送れる。ただし子は不透明なオリジンとなり、親DOMを直接は読めない。",
      "子文書のスクリプトは自身のDOMを更新できるが、不透明なオリジンからpostMessageを送るには、targetOriginを必ず\"*\"にする必要がある。",
      "子文書のスクリプトはpostMessageを送れるが、allow-same-originがないと自身のDOM操作も禁止される。親DOMへの直接アクセスもできない。"
    ],
    "answer": 1,
    "explanation": "allow-scriptsによって子文書内のスクリプトは実行でき、自身のDOMも操作できる。allow-same-originを付けないsandbox文書は不透明なオリジンとなり、親DOMへ同一オリジンとして直接アクセスできない。一方、postMessageは異なるオリジン間でも利用でき、targetOriginには送信先である親のオリジンを明示できる。親は受信時に送信元やデータ内容を検証する。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "officialSection": "W",
    "officialSectionName": "ウェブ標準",
    "topic": "HTTPと標準化団体",
    "type": "multiple_choice",
    "question": "HTTPの仕様がRFC文書として公開・整備される場面と最も関係の深い組織はどれか。",
    "choices": [
      "UNESCO",
      "IETF",
      "WHO",
      "IOC"
    ],
    "answer": 1,
    "explanation": "HTTPなどインターネット技術の標準化にはIETFとRFC文書が重要な役割を持つ。標準仕様を確認するときは公式の規格文書に当たる。"
  },
  {
    "difficulty": 3,
    "category": "HTML_CSS",
    "officialSection": "W",
    "officialSectionName": "ウェブ標準",
    "topic": "ECMAScriptとブラウザAPI",
    "type": "true_false",
    "question": "ECMAScriptはJavaScriptの言語仕様に関わる標準であり、DOMのすべてのWeb APIがECMAScript仕様だけに含まれているわけではない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "ECMAScriptは言語の構文・組込みオブジェクト等を定義する。DOMなどのWeb APIはHTML・DOM等の別仕様と関連しており、区別して考える。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "W",
    "officialSectionName": "ウェブ標準",
    "topic": "HTMLバリデーションと動作確認",
    "type": "multiple_choice",
    "question": "HTMLの構文検査でエラーがないWebページを納品する。品質検証として最も適切な判断はどれか。",
    "choices": [
      "構文検査が通れば通信の暗号化も自動的に保証される",
      "構文検査が通ればどの画面幅でもレイアウト崩れは起こらない",
      "構文検査に加え、操作、表示、端末差、アクセシビリティなどを別途確認する",
      "構文検査が通ればすべての画像に適切な代替テキストが必ずある"
    ],
    "answer": 2,
    "explanation": "HTMLの構文妥当性は重要な観点だが、機能、可用性、操作性、アクセシビリティ、セキュリティなど全てを保証するわけではない。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "W",
    "officialSectionName": "ウェブ標準",
    "topic": "doctypeと互換表示",
    "type": "true_false",
    "question": "HTML文書で標準モードの表示を意図し、先頭に<!doctype html>を置いて構文検証も行った。この2点だけで、すべてのブラウザ・画面幅でレイアウトが同一になると断定できる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "DOCTYPEは互換モードの制御に関係し、構文検査はマークアップの誤り発見に役立つ。しかしブラウザ実装や画面幅の差をなくす保証ではなく、表示検証は別に必要。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "W",
    "officialSectionName": "ウェブ標準",
    "topic": "文字エンコーディング",
    "type": "multiple_choice",
    "question": "Webページの日本語が文字化けする。HTMLはUTF-8で保存したが、headに文字エンコーディング指定がなく、サーバーの応答設定も未確認である。改善の初動として最も適切なのはどれか。",
    "choices": [
      "HTMLのbody内へ<meta charset=\"utf-8\">を追加するだけで、どんなHTTP設定も上書きされると断定する",
      "フォント名を変更すれば、ファイルのバイト列やHTTP応答に関係なく必ず直る",
      "ファイル実体の符号化を確認し、<meta charset=\"utf-8\">とHTTPのContent-Type設定との整合を調べる",
      "metaのcharsetを画像のMIMEタイプimage/pngへ変更する"
    ],
    "answer": 2,
    "explanation": "文字化けの切り分けでは保存バイト列のエンコーディングと文書の符号化宣言、HTTPのContent-Type等を整合させる。meta要素だけを変更すれば常に解決するとは限らない。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "W",
    "officialSectionName": "ウェブ標準",
    "topic": "CSSの機能問い合わせ",
    "type": "true_false",
    "question": "CSSでdisplay:gridの利用可否を機能判定する場合、@media (display:grid)を用いるのが標準的な方法で、@supportsはその用途に使えない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "CSS機能のサポート判定には@supportsを使う。@mediaは画面幅などメディア特性に対する条件付き適用に使う。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "W",
    "officialSectionName": "ウェブ標準",
    "topic": "HTMLセマンティクスと標準",
    "type": "multiple_choice",
    "question": "1ページにサイト共通メニューと記事内目次があり、2つのリンク群は内容と目的が異なる。スクリーンリーダーのランドマーク一覧で両方を区別できるようにし、記事内の見出し構造も保持したい。最も適切なHTMLの実装方針はどれか。",
    "choices": [
      "2つともnavで囲み、同じaria-label=\"ナビゲーション\"を付ける。記事内の見出しにはh2を使う",
      "2つともnavで囲み、別々のaria-labelは各nav内のulに付ける。記事内の見出しにはh2を使う",
      "2つともnavで囲み、各navにaria-label=\"サイト共通メニュー\"とaria-label=\"記事内目次\"を付ける。記事内の見出しにはh2を使う",
      "2つともnavで囲み、各navに個別のaria-describedbyを付け、名前の代わりとする。記事内の見出しにはh2を使う"
    ],
    "answer": 2,
    "explanation": "navはナビゲーションのランドマークになる。内容と目的の異なる2つのnavは、それぞれのnavに異なるアクセシブルな名前を付けるとランドマーク一覧で区別できる。aria-labelやaria-labelledbyを利用できる。同じ名前では区別しにくく、内側のulに名前を付けても親のnavの名前にならない。aria-describedbyは説明を関連付ける属性で、名前を与えるaria-labelの代わりにはならない。見出しの意味はh2など適切な見出し要素で保持する。"
  },
  {
    "difficulty": 4,
    "category": "HTML_CSS",
    "officialSection": "W",
    "officialSectionName": "ウェブ標準",
    "topic": "標準仕様と実装差",
    "type": "true_false",
    "question": "あるCSS機能が標準仕様に記載されていても、すべての利用者の古いブラウザで同じように動作するとは限らない。公開前には対象環境での対応状況と代替表示を確認する必要がある。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "仕様策定とブラウザ実装・普及の時期は一致しない場合がある。標準に沿いつつ、対象端末で機能を確認し、必要ならフォールバックを設計する。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "officialSection": "W",
    "officialSectionName": "ウェブ標準",
    "topic": "HTMLとXHTMLの配信形式",
    "type": "true_false",
    "question": "同じソース文字列「<p>本文<br>改行</p>」をWebサーバーがtext/htmlで送る場合とapplication/xhtml+xmlで送る場合を比べる。どちらも<br>を整形式として扱い、同じエラー回復が働くので、配信形式によって構文上の問題は生じない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "HTMLのtext/htmlパーサーではbrは空要素として扱われる。一方application/xhtml+xmlはXMLとして解析され、<br>は閉じタグを要求するため、<br/>等のXML整形式が必要となる。同じソースでも配信メディアタイプによってパースが異なる。"
  },
  {
    "difficulty": 5,
    "category": "HTML_CSS",
    "officialSection": "W",
    "officialSectionName": "ウェブ標準",
    "topic": "標準化団体と検証の組合せ",
    "type": "multiple_choice",
    "question": "担当者が「JavaScriptの厳密等価比較」「HTTPキャッシュの意味論」「HTMLの要素構造」をそれぞれ一次仕様で確認する。参照先の組合せとして適切なのはどれか。",
    "choices": [
      "ECMA-262、IETFのHTTP関連RFC、WHATWG HTML Living Standard",
      "ECMA-262、ISO 9241-11、WHATWG HTML Living Standard",
      "WHATWG HTML、IETFのHTTP関連RFC、ECMA-262",
      "W3CのWCAG、IETFのHTTP関連RFC、ISO 9241-11"
    ],
    "answer": 0,
    "explanation": "言語の比較演算子はECMA-262、HTTPキャッシュはRFC、HTMLの要素はWHATWGのHTML Living Standardで確認する。似た標準団体名を対象分野に対応付ける必要がある。"
  },
  {
    "difficulty": 3,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "ベクターとラスターの使い分け",
    "type": "multiple_choice",
    "question": "線だけで構成された案内図をさまざまな倍率で鮮明に表示したい。画像表現の選択として適切なのはどれか。",
    "choices": [
      "必ず低解像度のJPEGだけを使う",
      "画像のファイル名にvectorと書くだけでよい",
      "SVGなどのベクター画像を検討する",
      "画像を必ずTXTに変換する"
    ],
    "answer": 2,
    "explanation": "パスなどの幾何情報を持つSVGは拡大縮小しても輪郭を保ちやすい。写真のような連続階調を含む画像にはラスター形式が向く場合もある。"
  },
  {
    "difficulty": 3,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "RGBと加法混色",
    "type": "true_false",
    "question": "画面表示に一般的に用いられるRGBの加法混色では、赤・緑・青の光の成分を強く組み合わせると明るい色を作る。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "RGBは光の三原色を混合する方式で、全成分が最大に近いと白に近づく。印刷に使われるCMYKの減法混色とは原理が異なる。"
  },
  {
    "difficulty": 3,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "画像の可逆圧縮",
    "type": "multiple_choice",
    "question": "透過が不要なスクリーンショットに含まれる小さな文字や細い線を劣化なく保ちたい。一般的な選択として適切なのはどれか。",
    "choices": [
      "JPEGの画質を最小に固定する",
      "PNGはどの設定でも画素データを必ず劣化させる",
      "PNGのような可逆圧縮形式を検討する",
      "テキストを必ずMP3に変換する"
    ],
    "answer": 2,
    "explanation": "細い線や文字を忠実に保存したい場合は可逆圧縮が有用。JPEGは通常不可逆圧縮で、画質設定によってにじみ等が生じることがある。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "HSLの色調整",
    "type": "true_false",
    "question": "CSSのhsl()指定でHを40degに固定し、Sを50%、Lを25%から75%へ変更した。色相の指定値は保持しながら明るさを調整できるが、背景とのコントラスト比まで一定になるとは限らない。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "HSLではHとLは独立した成分として指定できる。しかし色の明るさが変われば、背景との相対輝度やコントラスト比も変化する。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "背景画像の収まり",
    "type": "multiple_choice",
    "question": "横長の写真を正方形のヒーロー領域の背景に置き、余白なく全面を覆いたい。写真の一部が切り取られることは許容する。適切なCSSはどれか。",
    "choices": [
      "background-size: cover;",
      "background-repeat: repeat;",
      "background-attachment: fixed;",
      "background-size: contain;"
    ],
    "answer": 0,
    "explanation": "coverは領域全体を覆うように画像を拡大縮小するため、比率が異なる場合は一部が切り取られる。containでは全体は収まるが余白が残る場合がある。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "動画のポスター画像",
    "type": "multiple_choice",
    "question": "video要素で再生前にプレビュー画像を提示し、利用者が操作できる再生UIも必要である。HTML属性の組合せとして適切なのはどれか。",
    "choices": [
      "href=\"preview.jpg\" と controls",
      "src=\"preview.jpg\" と autoplay",
      "poster=\"preview.jpg\" と muted のみ（controlsなし）",
      "poster=\"preview.jpg\" と controls"
    ],
    "answer": 3,
    "explanation": "posterは動画再生前の画像を指定し、controlsはブラウザの再生操作UIを提供する。posterだけでは操作UIを保証しない。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "画質とファイルサイズのトレードオフ",
    "type": "true_false",
    "question": "写真をWebへ掲載するとき、画素数と圧縮品質を極端に上げれば、利用端末や通信環境に関係なく読み込み速度も必ず向上する。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "大きい画像や高画質設定は通信量を増やし、表示までの時間が長くなることがある。必要な表示サイズと画質、ファイル容量を総合的に調整する。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "画像表示領域の確保",
    "type": "multiple_choice",
    "question": "商品カードの画像はpictureで切り替える。ビューポート幅800 CSS px未満では正方形のmobile.jpg（600×600）をsourceで、800 CSS px以上では横長のdesktop.jpg（1200×600）をimgで表示する。imgにはloading=\"lazy\"を付け、CSSはwidth:100%; height:autoとする。画像の読み込み前から適切な高さを確保してCLSを抑える実装はどれか。",
    "choices": [
      "imgだけにwidth=\"1200\" height=\"600\"を指定し、sourceにはmediaとsrcsetのみを指定する。モバイル用画像の比率は読み込み後に確定させる",
      "sourceだけにwidth=\"600\" height=\"600\"を指定し、imgには寸法を付けない。デスクトップ用画像の比率は読み込み後に確定させる",
      "モバイル用sourceにwidth=\"600\" height=\"600\"、デスクトップ用imgにwidth=\"1200\" height=\"600\"を指定し、表示幅はCSSで可変にする",
      "sourceにsizes=\"100vw\"を、imgにdecoding=\"async\"を指定し、両要素のwidth/heightは省く。読み込みの制御だけで高さの変動を抑える"
    ],
    "answer": 2,
    "explanation": "pictureで画面幅に応じて縦横比の異なる画像を選ぶ場合、選択されるsourceとフォールバックのimgに、それぞれ実画像に対応するwidth/heightを指定する。ブラウザは画像取得前に各候補の比率を把握し、CSSのwidth:100%; height:autoに合わせて高さを確保できる。imgだけ、またはsourceだけの寸法指定では一方の表示条件が不足する。sizesは候補の選択用の表示幅情報、decodingはデコードのヒントであり、必要な縦横比の指定を代替しない。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "フォントの読みやすさ",
    "type": "multiple_choice",
    "question": "狭いスマートフォン画面で、長い本文の行長が極端に短くなり読みにくい。改善案として最も適切なのはどれか。",
    "choices": [
      "適切な文字サイズ・行間・余白とレスポンシブな本文幅を確認する",
      "文字間隔を常に0に固定し、折り返しを禁止する",
      "本文の文字色を背景と同色にする",
      "すべての本文を1行に固定する"
    ],
    "answer": 0,
    "explanation": "読みやすさは文字サイズ、行間、行長、余白、コントラストなどに左右される。端末幅に合わせて調整し、横スクロールや過度な詰め込みを避ける。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "動画の配信と操作",
    "type": "multiple_choice",
    "question": "製品の操作説明動画をモバイル向けページに埋め込み、利用者が再生を選べるようにし、初期表示時の通信量も抑えたい。基本的な設定として適切なのはどれか。",
    "choices": [
      "controlsを提供し、preload=\"none\"等を検討して自動再生を必要条件にしない",
      "posterを設定すると動画の先読みは常に最大になり、ユーザーに停止ボタンが自動で付く",
      "controlsを外してautoplayを必須にし、全動画を最大画質で先読みする",
      "動画の音声だけを消せば、ユーザー操作と通信量の問題は必ず解決する"
    ],
    "answer": 0,
    "explanation": "操作説明動画には再生・停止の手段が必要。preloadを抑える設定は初期通信量の軽減に役立ち得るが、ブラウザの実装やサイト要件に応じて検証する。"
  },
  {
    "difficulty": 5,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "画像の圧縮と再利用",
    "type": "multiple_choice",
    "question": "線画の社名ロゴ「青葉企画」を16px〜300pxで表示する。ヘッダーではロゴ画像だけで社名を示し、フッターでは同じロゴの直後に同じ社名を通常のテキストで表示する。両方ともリンクではない。最適化した外部SVGを共通利用するとき、鮮明さと適切な読み上げを両立する実装はどれか。",
    "choices": [
      "共通SVGをimgで再利用し、ヘッダーはalt=\"青葉企画\"、フッターもalt=\"青葉企画\"にする。フッターの社名テキストもそのまま表示する",
      "共通SVGをimgで再利用し、ヘッダーはalt=\"\"、フッターはalt=\"青葉企画\"にする。フッターの社名テキストもそのまま表示する",
      "共通SVGをimgで再利用し、ヘッダーはalt=\"青葉企画\"、フッターはalt=\"\"にする。フッターの社名テキストはaria-hidden=\"true\"で読み上げ対象から外す",
      "共通SVGをimgで再利用し、ヘッダーはalt=\"青葉企画\"、フッターはalt=\"\"にする。フッターの社名テキストは読み上げ対象のままにする"
    ],
    "answer": 3,
    "explanation": "SVGは拡大縮小に適した図形表現であり、同じ外部ファイルを複数箇所で利用できる。ロゴのみで社名を示すヘッダーではimgのaltに「青葉企画」を入れる。同じ社名が隣接する通常テキストで伝わるフッターでは、画像のaltを空にして重複を避け、社名テキスト自体は読み上げ対象に残す。"
  },
  {
    "difficulty": 5,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "画像サイズとトリミング計算",
    "type": "true_false",
    "question": "1600×900pxの写真を400×400pxの背景領域へbackground-size:cover; background-position:center;で表示する。縦横比を維持した表示幅は約711pxとなり、左右の切り取り量はそれぞれ約156pxなので、元画像の全幅が領域内へ収まる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "coverでは高さ方向の倍率400/900を採用するため表示幅は1600×400/900≈711pxとなる。center指定なら左右それぞれ(711−400)/2≈156pxを切り取る。表示幅が400pxより大きいため全幅は収まらない。計算の前半2点は正しく、最後の結論だけが誤り。"
  },
  {
    "difficulty": 5,
    "category": "DESIGN",
    "officialSection": "V",
    "officialSectionName": "ウェブビジュアルデザイン",
    "topic": "可読性と背景の複合判断",
    "type": "multiple_choice",
    "question": "通常サイズの白文字を写真上に重ねた。背景の切り取りによって、デスクトップではコントラスト4.7:1、モバイルでは3.8:1になる。WCAG 2.2のAAを目標とし、表示状態が変わっても通常文字として読めるようにする修正はどれか。",
    "choices": [
      "3.8:1は大きい文字に対するAAの3:1を超えるので、通常文字も基準達成と判断する",
      "デスクトップの4.7:1が基準を超えているので、同じ文字色ならすべての画面で合格とする",
      "背景の表示位置やオーバーレイを調整し、モバイルを含む各状態で通常文字の4.5:1以上を確認する",
      "モバイルで3.8:1になった場合は、AAではなくAAAの7:1だけを参照すればよい"
    ],
    "answer": 2,
    "explanation": "WCAG 2.2の通常文字に対するAAコントラスト比は原則4.5:1以上。デスクトップ4.7は基準を超えるがモバイル3.8は不足。背景の切り取り位置や重ねるオーバーレイも考え、各表示状態で達成できる設定を検証する。大きい文字の3:1基準とは混同しない。"
  },
  {
    "difficulty": 3,
    "category": "DESIGN",
    "officialSection": "F",
    "officialSectionName": "ウェブインフォメーションデザイン",
    "topic": "サイトマップの役割",
    "type": "multiple_choice",
    "question": "企業サイトの制作前に、会社概要・製品情報・採用情報などのページの階層関係を整理したい。最初に適した資料はどれか。",
    "choices": [
      "サイトマップ",
      "TLS証明書の秘密鍵",
      "画像のExif一覧",
      "CSSの色見本だけを並べた表"
    ],
    "answer": 0,
    "explanation": "サイトマップは情報構造とページの位置関係を整理するための資料。ワイヤーフレームは主に個々の画面の要素配置を検討する。"
  },
  {
    "difficulty": 3,
    "category": "DESIGN",
    "officialSection": "F",
    "officialSectionName": "ウェブインフォメーションデザイン",
    "topic": "パンくずナビゲーション",
    "type": "true_false",
    "question": "階層型サイトで「ホーム > 製品情報 > 製品A」のようなパンくずリストを提供すると、現在ページの階層上の位置や上位ページへの移動を把握しやすくなる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "パンくずナビゲーションは現在位置の理解と上位階層への移動に役立つ。主要なサイトナビゲーションの完全な代替ではない点にも注意する。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "F",
    "officialSectionName": "ウェブインフォメーションデザイン",
    "topic": "情報分類と利用者の言葉",
    "type": "multiple_choice",
    "question": "一般利用者向けサイトで、運営者の社内部署名をそのまま主要メニューにしている。訪問者が目的の情報を見つけづらい場合の改善として適切なのはどれか。",
    "choices": [
      "すべてのメニュー名を部署コードだけに変える",
      "重要ページのリンクを削除する",
      "利用者の目的・用語に基づいて分類名を検証する",
      "ナビゲーションをページごとに無作為に入れ替える"
    ],
    "answer": 2,
    "explanation": "情報設計では利用者の目的や理解しやすい分類語を基準に考える。内部組織に合わせたラベルが利用者の検索意図と一致するとは限らない。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "F",
    "officialSectionName": "ウェブインフォメーションデザイン",
    "topic": "段階的な情報開示",
    "type": "true_false",
    "question": "申し込み画面で、主要な必須項目を先に提示し、任意の高度な設定だけを必要時に展開できるようにする手法は、段階的な情報開示の考え方に合致する。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "段階的な開示は、利用者の主な操作を先に支えつつ、必要な場合に詳細を提供する。重要な必須情報まで隠してよいという意味ではない。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "F",
    "officialSectionName": "ウェブインフォメーションデザイン",
    "topic": "リンク文言と情報の手がかり",
    "type": "true_false",
    "question": "同じページに「詳しくはこちら」というリンクが多数あり、リンク先の内容を判断しづらい。各リンクを「配送方法を見る」「返品条件を見る」のように具体化すると、目的の情報を探しやすくなる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "リンクテキストは移動先を予測できる情報の手がかりになる。具体的なラベルは視覚的な利用者だけでなく支援技術利用者にも役立つ。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "F",
    "officialSectionName": "ウェブインフォメーションデザイン",
    "topic": "エラー予防と復旧",
    "type": "multiple_choice",
    "question": "申し込みの最終確認で、入力内容に誤りが見つかった。操作性を高める実装として最も適切なのはどれか。",
    "choices": [
      "エラーメッセージを表示せず、送信だけを繰り返す",
      "確認画面では変更操作を禁止する",
      "全入力を必ず消去して最初から入力させる",
      "既存入力を保持したまま該当項目を編集できるようにする"
    ],
    "answer": 3,
    "explanation": "誤操作からの回復を容易にすることはユーザビリティの基本。入力を保持し修正箇所を示すと、作業のやり直しを減らせる。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "F",
    "officialSectionName": "ウェブインフォメーションデザイン",
    "topic": "モバイルナビゲーション",
    "type": "multiple_choice",
    "question": "画面幅600px以下では主要メニューを開閉ボタンへ切り替えた。キーボード利用者にも開閉状態とリンクへの到達性を伝えたい。実装確認として適切なのはどれか。",
    "choices": [
      "ボタンで開閉でき、aria-expandedなどで状態を反映し、閉じたメニューのフォーカス移動も確認する",
      "divのclickイベントだけあれば、キーボード操作・開閉状態・フォーカス管理は自動で完結する",
      "幅600px以下で全リンクをDOMから削除し、ボタンだけ残す",
      "ボタンを画像に変えれば、代替テキストや状態表現を省略できる"
    ],
    "answer": 0,
    "explanation": "開閉メニューでは操作可能なボタン、開閉状態、表示・フォーカスの整合、リンクへの到達性を併せて確認する。見た目の切替だけでは不十分。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "F",
    "officialSectionName": "ウェブインフォメーションデザイン",
    "topic": "利用者テストの観察",
    "type": "multiple_choice",
    "question": "サイトの見た目は整っているが、初回利用者が注文確認画面へ進めない。問題の切り分けとして適切なのはどれか。",
    "choices": [
      "すべてのボタンの色だけを無作為に変更する",
      "代表的な利用者に注文タスクを試してもらい、迷う箇所や誤操作を観察する",
      "訪問者の操作経路を調べずメニューを削除する",
      "開発者が慣れた操作だけを繰り返し、問題なしと断定する"
    ],
    "answer": 1,
    "explanation": "利用者テストは、実際のタスク中にどこで迷うかを把握できる。開発者の慣れが利用者の行動を代表するとは限らない。"
  },
  {
    "difficulty": 5,
    "category": "DESIGN",
    "officialSection": "F",
    "officialSectionName": "ウェブインフォメーションデザイン",
    "topic": "複数ステップの入力フロー",
    "type": "multiple_choice",
    "question": "3段階のオンライン申込で、手順2から手順1へ戻ると入力が消え、手順3では送信内容を確認できない。機密値をURLへ置かず、進行状況の理解・修正・誤送信防止を同時に改善する設計はどれか。",
    "choices": [
      "入力欄の値をすべてURLクエリへ移し、戻る操作と共有リンクで状態復元する",
      "URLに機密値を載せず入力状態を保持し、手順表示と修正可能な最終確認画面を設ける",
      "手順表示を付けるが、戻ったときの入力消去と最終確認画面の欠如はそのままにする",
      "入力は保持するが、最終確認を省略し、送信後のみ編集の機会を提供する"
    ],
    "answer": 1,
    "explanation": "段階間で入力状態を安全に保持し、現在位置を示し、最終確認から修正へ戻れることが重要。機微な入力値のURLクエリ保存は共有・履歴等のリスクがある。入力の復元だけ、または進行表示だけでは三つの課題を解決できない。"
  },
  {
    "difficulty": 5,
    "category": "DESIGN",
    "officialSection": "F",
    "officialSectionName": "ウェブインフォメーションデザイン",
    "topic": "フィルター状態とURL設計",
    "type": "true_false",
    "question": "価格順で絞り込んだ商品一覧を共有する機能を作る。並び順とカテゴリをJavaScript変数にのみ保存し、URLには常に「/items」だけを表示する。別端末で同じURLを開いても、変数を共有する仕組みがないまま元と同じ絞り込み条件を自動復元できる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "JavaScriptの変数は閲覧している端末・ページの実行状態に属する。同一URLを他端末で開くだけではその変数値は伝わらない。共有するならクエリパラメータやサーバー側に保存した状態への識別子等を使い、URLと表示状態を同期させる必要がある。"
  },
  {
    "difficulty": 3,
    "category": "ACCESSIBILITY",
    "officialSection": "A",
    "officialSectionName": "アクセシビリティ・ユニバーサルデザイン",
    "topic": "画像リンクの代替テキスト",
    "type": "multiple_choice",
    "question": "虫眼鏡アイコンだけの画像をリンクにして検索ページへ移動させる。リンク先の目的を伝える実装として適切なのはどれか。",
    "choices": [
      "<a href=\"/search\"><img src=\"search.svg\" alt=\"\"></a>",
      "<a href=\"/search\"><img src=\"search.svg\"></a>",
      "<a href=\"/search\"><img src=\"search.svg\" alt=\"画像\"></a>",
      "<a href=\"/search\"><img src=\"search.svg\" alt=\"検索ページへ\"></a>"
    ],
    "answer": 3,
    "explanation": "リンクの中身が画像だけなら、画像のaltはリンクの目的を示すアクセシブルな名前として重要。装飾画像のalt空欄とは用途が異なる。"
  },
  {
    "difficulty": 3,
    "category": "ACCESSIBILITY",
    "officialSection": "A",
    "officialSectionName": "アクセシビリティ・ユニバーサルデザイン",
    "topic": "見出しと論理的構造",
    "type": "true_false",
    "question": "同じ大きさ・太字で表示した文字列でも、見出しとして意味を与えたい場合は、単にstrongとCSSだけで大きくするよりh1〜h6などの適切な見出し要素を使うことが望ましい。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "見出し要素は視覚的な装飾だけでなく文書構造を伝える。支援技術の見出し一覧などからページ構造をたどることにも役立つ。"
  },
  {
    "difficulty": 4,
    "category": "ACCESSIBILITY",
    "officialSection": "A",
    "officialSectionName": "アクセシビリティ・ユニバーサルデザイン",
    "topic": "複雑な表の見出し関係",
    "type": "multiple_choice",
    "question": "売上表には2段の列見出し「2026年」「4月」と、2段の行見出し「文具」「商品A」がある。それぞれのth要素には同じ表内で一意なidとして、順にyear2026、month04、categoryA、productAが設定されている。見出し関係が複雑でscopeだけでは十分に表しにくい場合、これら4つの見出しすべてを売上データセル「120」に明示的に関連付ける記述として最も適切なのはどれか。",
    "choices": [
      "<td headers=\"year2026 month04\">120</td>",
      "<td headers=\"categoryA productA\">120</td>",
      "<td headers=\"year2026,month04,categoryA,productA\">120</td>",
      "<td headers=\"year2026 month04 categoryA productA\">120</td>"
    ],
    "answer": 3,
    "explanation": "複数階層の見出しを持つ表では、同じtable内のth要素に一意のidを付け、関連付けるtd要素のheaders属性に、列見出しと行見出し双方のidを空白区切りで列挙できる。選択肢1・2は一部の見出ししか指定しておらず、選択肢3のカンマ区切りはid参照の区切り方として不適切。"
  },
  {
    "difficulty": 4,
    "category": "ACCESSIBILITY",
    "officialSection": "A",
    "officialSectionName": "アクセシビリティ・ユニバーサルデザイン",
    "topic": "入力エラーの情報伝達",
    "type": "multiple_choice",
    "question": "問い合わせフォームをAjaxで送信すると、メールアドレス欄と郵便番号欄に同時に入力エラーが見つかる。画面遷移はなく、各入力欄には可視の個別エラー文、aria-invalidとaria-describedbyがすでに正しく設定されている。送信直後にエラーの全体像を知らせ、キーボード操作でそれぞれの欄へ戻れるようにする追加対応として最も適切なのはどれか。",
    "choices": [
      "フォーム冒頭に件数と修正内容を示すエラー一覧を表示し、各項目を対応するinputのidへのリンクにする。tabindex=\"-1\"を付けた一覧へ表示後にfocus()を移す",
      "フォーム冒頭に件数と修正内容を示すエラー一覧を表示し、各項目を個別エラー文のidへのリンクにする。tabindex=\"-1\"を付けた一覧へ表示後にfocus()を移す",
      "フォーム冒頭に件数と修正内容を示すエラー一覧を表示し、各項目を対応するinputのidへのリンクにする。送信後もフォーカスを送信ボタンに残し、一覧への移動は利用者の探索に任せる",
      "フォーム冒頭に件数と修正内容を示すエラー一覧を表示し、各項目を対応するinputのidへのリンクにする。表示後に一覧へfocus()するが、一覧全体にaria-hidden=\"true\"を指定する"
    ],
    "answer": 0,
    "explanation": "ページ遷移のない送信エラーでは、フォーム冒頭に件数と各項目の修正内容を示す一覧を置き、各項目から対応する入力欄へリンクできると問題箇所へ移動しやすい。tabindex=\"-1\"を付けた一覧へ表示後にフォーカスを移す方法は、キーボード・支援技術の利用者へ結果を知らせる実装例である。選択肢2はエラー説明文へのリンクで入力欄へ直接移動できず、3は追加された一覧への誘導が弱い。4のaria-hidden=\"true\"は一覧をアクセシビリティツリーから隠すため不適切。なお、一覧へのフォーカス移動は有効な設計例であり、WCAGが唯一の実装方法として義務付けているわけではない。"
  },
  {
    "difficulty": 4,
    "category": "ACCESSIBILITY",
    "officialSection": "A",
    "officialSectionName": "アクセシビリティ・ユニバーサルデザイン",
    "topic": "キーボード操作とクリック対象",
    "type": "true_false",
    "question": "見た目がボタンのdivにclickハンドラだけを設定した。この要素には、通常のbutton要素が持つEnter/Space操作、フォーカス可能性、ボタンという役割がすべて自動的に備わる。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "divには通常buttonのネイティブ操作・役割がない。可能ならbutton要素を使い、カスタム要素の場合はフォーカスとキーボード操作等を別に実装する必要がある。"
  },
  {
    "difficulty": 4,
    "category": "ACCESSIBILITY",
    "officialSection": "A",
    "officialSectionName": "アクセシビリティ・ユニバーサルデザイン",
    "topic": "動画と字幕",
    "type": "multiple_choice",
    "question": "音声に重要な説明が含まれる操作動画を公開する。聞こえない利用者と、動画を見ることが難しい利用者の双方への支援を検討するとき、最も適切な組合せはどれか。",
    "choices": [
      "適切な字幕を提供し、必要に応じて内容をテキストでも説明する",
      "動画音声の音量を最大にし、文字情報の追加を全て省略する",
      "字幕ではなく背景色だけ変更し、操作説明の内容は音声に残す",
      "動画を自動再生にすれば、利用者の視覚・聴覚の違いによる問題は必ずなくなる"
    ],
    "answer": 0,
    "explanation": "字幕は発話と重要な音情報の伝達に有効。操作手順や視覚的な内容を理解できるテキスト説明等も、対象利用者やコンテンツに応じて必要になる。"
  },
  {
    "difficulty": 4,
    "category": "ACCESSIBILITY",
    "officialSection": "A",
    "officialSectionName": "アクセシビリティ・ユニバーサルデザイン",
    "topic": "フォームの入力支援",
    "type": "multiple_choice",
    "question": "問い合わせフォームで、国内形式「090-1234-5678」と国際形式「+81-90-1234-5678」の電話番号を文字列として受け付ける。可視の<label for=\"tel\">電話番号</label>と、入力中も表示される例示文<p id=\"tel-hint\">例: 090-1234-5678</p>を置き、フォームには送信ボタンがある。電話番号向けキーボードの提示、保存済み電話番号の補完、例示文の支援技術への関連付けを促すinputとして最も適切なのはどれか。",
    "choices": [
      "<input id=\"tel\" name=\"tel\" type=\"number\" inputmode=\"tel\" autocomplete=\"tel\" aria-describedby=\"tel-hint\">",
      "<input id=\"tel\" name=\"tel\" type=\"tel\" inputmode=\"tel\" autocomplete=\"off\" aria-describedby=\"tel-hint\">",
      "<input id=\"tel\" name=\"tel\" type=\"tel\" inputmode=\"numeric\" autocomplete=\"tel\" aria-describedby=\"tel-hint\">",
      "<input id=\"tel\" name=\"tel\" type=\"tel\" inputmode=\"tel\" autocomplete=\"tel\" aria-describedby=\"tel-hint\">"
    ],
    "answer": 3,
    "explanation": "電話番号は数値演算する量ではなく先頭の0、+、区切り記号などを含み得る文字列なのでtype=\"tel\"を使う。inputmode=\"tel\"は電話番号向けキーボードを提示するためのヒント、autocomplete=\"tel\"は保存された電話番号の補完を促す指定で、いずれも端末・ブラウザによる。可視の例示文のIDを入力欄のaria-describedbyから参照すると、支援技術に補足説明として関連付けられる。numberは用途が異なり、autocomplete=\"off\"は補完促進に逆行する。inputmode=\"numeric\"は電話番号向けキーボードの指定ではない。type=\"tel\"自体は入力形式の妥当性を自動で検証しない。"
  },
  {
    "difficulty": 5,
    "category": "ACCESSIBILITY",
    "officialSection": "A",
    "officialSectionName": "アクセシビリティ・ユニバーサルデザイン",
    "topic": "リンク名の優先順位",
    "type": "true_false",
    "question": "次のリンクを読み上げたときのアクセシブルな名前は、aria-labelよりも必ずimgのaltを優先して「買い物かごアイコン」になる。<a href=\"/cart\" aria-label=\"買い物かごを見る\"><img src=\"cart.svg\" alt=\"買い物かごアイコン\"></a> 正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 1,
    "explanation": "アクセシブルな名前の計算では、リンク自身のaria-labelが内容由来の名前より優先される場合がある。この例ではaria-labelの「買い物かごを見る」が使われる。imgのaltは重要な代替テキストだが、リンクの名前の優先順位とは区別して判断する。"
  },
  {
    "difficulty": 5,
    "category": "ACCESSIBILITY",
    "officialSection": "A",
    "officialSectionName": "アクセシビリティ・ユニバーサルデザイン",
    "topic": "ダイアログとフォーカス管理",
    "type": "multiple_choice",
    "question": "注文履歴の削除ボタンから確認dialogを開く。背景の操作を抑え、Tab移動をモーダルの範囲に保ち、閉じた後の作業位置も失わせないようにしたい。実装と検査の組合せとして最も適切なのはどれか。",
    "choices": [
      "dialog.show()で開けば背景が自動的に不活性化するので、フォーカスは検査しない",
      "dialog.showModal()で開き、フォーカスの開始位置・Tab操作・閉じた後の呼出し元への復元を検査する",
      "dialog内の操作要素を全てtabindex=\"-1\"にし、キーボードから操作できなくする",
      "非モーダルのdivにaria-modal=\"true\"と背景暗転を加えるだけで、背景操作とフォーカス制御の実装を完了とする"
    ],
    "answer": 1,
    "explanation": "モーダルなdialogはshowModal()などを使って開く。閉じた後のフォーカス復元や内部の操作可能要素の到達性を確認する。aria-modal属性や背景暗転だけでネイティブのモーダル性・フォーカス管理の全てが実装されるわけではない。"
  },
  {
    "difficulty": 5,
    "category": "ACCESSIBILITY",
    "officialSection": "A",
    "officialSectionName": "アクセシビリティ・ユニバーサルデザイン",
    "topic": "複数条件のアクセシビリティ判断",
    "type": "multiple_choice",
    "question": "ECサイトの注文フォームでは、メール欄にlabelとrequiredがあるが、必須の見た目は赤枠だけで示している。送信は<button type=\"submit\"><img src=\"send.svg\" alt=\"\"></button>のみで、送信時にメール形式エラーを検出する。必須を色に依存せず示し、ボタンに操作名を付け、エラーを視覚でも伝えつつ入力欄へ再フォーカスしたときも説明と関連付ける改修として最も適切なのはどれか。",
    "choices": [
      "labelに「必須」を追記し、ボタンにはaria-describedbyで「注文を送信」を関連付ける。エラー文を表示し、入力欄にaria-invalidとaria-describedbyを設定する",
      "labelに「必須」を追記し、ボタンにはaria-labelで「注文を送信」を設定する。エラーはaria-liveで告知するだけで、画面上に説明文を表示しない",
      "labelに「必須」を追記し、ボタンにはaria-labelで「注文を送信」を設定する。エラー文を画面表示し、入力欄にaria-invalidとエラー文を指すaria-describedbyを設定する",
      "labelに「必須」を追記し、ボタンにはaria-labelで「注文を送信」を設定する。エラー文を画面表示するが、aria-describedbyは入力欄ではなくform要素だけに設定する"
    ],
    "answer": 2,
    "explanation": "正答は3。必須を色以外の可視文字でも知らせ、画像だけの送信ボタンにはaria-labelなどでアクセシブルな名前を与える。検出した入力エラーは文章で表示し、入力欄へaria-invalid=\"true\"と、エラー説明要素のIDを指すaria-describedbyを付けると、再フォーカス時にも説明を関連付けられる。選択肢1のaria-describedbyは説明を与えるが名前の代替ではない。2は視覚的なエラー説明がなく、4は説明を入力欄へ関連付けていない。"
  },
  {
    "difficulty": 3,
    "category": "DESIGN",
    "officialSection": "B",
    "officialSectionName": "ウェブサイト設計・構築技術",
    "topic": "制作工程と要求整理",
    "type": "multiple_choice",
    "question": "自治体のイベント告知ページを制作する。デザインを始める前に確認すべき事項として最も適切なのはどれか。",
    "choices": [
      "対象利用者、目的、必要情報、公開期限、更新担当者",
      "ボタンの影の色だけ",
      "制作担当者の好きな画像形式だけ",
      "完成後に初めて掲載目的を決めること"
    ],
    "answer": 0,
    "explanation": "利用者・目的・コンテンツ・公開期限と運用体制を先に整理すると、構成やデザインの判断基準を作れる。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "B",
    "officialSectionName": "ウェブサイト設計・構築技術",
    "topic": "受入条件と検査",
    "type": "true_false",
    "question": "制作依頼書に「スマートフォンでお問い合わせが完了できること」とある。公開前にスマートフォンの代表的な画面幅で入力・確認・送信まで操作検証することは、受入条件の確認として適切である。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "受入条件は実際の操作で検証できる形にする。スマートフォン対応では見た目だけでなく、フォームの操作と結果まで確認する必要がある。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "B",
    "officialSectionName": "ウェブサイト設計・構築技術",
    "topic": "検証環境と公開環境",
    "type": "multiple_choice",
    "question": "改修したサイトを公開する。検証環境では機能試験が成功したが、本番では別のドメインと外部フォーム送信先を使う。安全な公開手順として適切なのはどれか。",
    "choices": [
      "検証環境で承認後、本番固有のドメイン・リンク・フォーム送信先も確認して反映する",
      "検証環境で動いたので、本番ドメインの設定確認と公開後の動作確認を省略する",
      "検証環境のフォーム送信先を本番へ無条件にコピーし、どこに送られても問題ないとする",
      "本番に未検証のコードを直接反映し、以前のバックアップは削除する"
    ],
    "answer": 0,
    "explanation": "環境固有の設定はビルドやステージングの成功とは別に確認する。フォーム送信先やドメイン、リンク等を検証し、必要なら復旧できる準備も整える。"
  },
  {
    "difficulty": 4,
    "category": "DESIGN",
    "officialSection": "B",
    "officialSectionName": "ウェブサイト設計・構築技術",
    "topic": "広告バナーの要件",
    "type": "multiple_choice",
    "question": "申込ページへ遷移する広告バナーを、PCでは横長・スマートフォンでは縦長の画像に切り替えたい。リンクは画像だけで構成され、画像には「キャンペーンに申し込む」と書かれている。画面幅に応じて画像を選びつつ、画像を認識できない利用者にもリンクの目的を伝えるHTMLとして最も適切なのはどれか。",
    "choices": [
      "<a href=\"/apply\"><picture><source media=\"(max-width: 600px)\" srcset=\"banner-mobile.webp\"><img src=\"banner-desktop.webp\" alt=\"キャンペーンに申し込む\"></picture></a>",
      "<a href=\"/apply\"><picture><source media=\"(max-width: 600px)\" src=\"banner-mobile.webp\"><img src=\"banner-desktop.webp\" alt=\"キャンペーンに申し込む\"></picture></a>",
      "<a href=\"/apply\"><picture><source media=\"(max-width: 600px)\" srcset=\"banner-mobile.webp\" alt=\"キャンペーンに申し込む\"><img src=\"banner-desktop.webp\" alt=\"\"></picture></a>",
      "<a href=\"/apply\"><picture><source media=\"(max-width: 600px)\" srcset=\"banner-mobile.webp\"><img src=\"banner-desktop.webp\" alt=\"広告バナー\"></picture></a>"
    ],
    "answer": 0,
    "explanation": "<picture>内の<source>はmediaとsrcsetで表示条件に応じた画像候補を指定し、<img>が代替画像とaltを提供する。画像だけのリンクではaltでリンクの目的を伝える。sourceのsrc属性はpictureの画像候補として使われず、sourceのaltもimgの代替テキストにはならない。"
  },
  {
    "difficulty": 5,
    "category": "DESIGN",
    "officialSection": "B",
    "officialSectionName": "ウェブサイト設計・構築技術",
    "topic": "仕様変更時の影響範囲",
    "type": "multiple_choice",
    "question": "製品紹介のURLを長期的に「/old/item.html」から「/products/item.html」へ移す。旧URLは外部からも参照されており、検索エンジンへの変更通知とサイト内リンクの保守も必要である。最も適切な移行案はどれか。",
    "choices": [
      "旧URLの検索結果だけを消すためrobots.txtで遮断し、旧URLのHTTP応答は変えない",
      "旧URLから302で一時転送し、内部リンクは旧URLのまま維持することを恒久移転の必須条件とする",
      "内部リンクは更新するが、外部からの旧URLアクセスは404のまま放置する",
      "内部リンクを新URLへ更新し、旧URLに301または308等の恒久リダイレクトを設定して試験する"
    ],
    "answer": 3,
    "explanation": "恒久的な移転では301や308等の恒久リダイレクトを使い、サイト内リンクも新URLへ変更する。検索エンジンと旧ブックマークからの訪問を考慮し、旧URLからの転送とリンク更新を両方確認する。"
  },
  {
    "difficulty": 5,
    "category": "DESIGN",
    "officialSection": "B",
    "officialSectionName": "ウェブサイト設計・構築技術",
    "topic": "サイト公開の複合チェック",
    "type": "multiple_choice",
    "question": "問い合わせ機能を本番公開する。ステージング https://stg.example.test では、JavaScriptのfetch()によるContent-Type: application/jsonのPOSTが成功した。本番 https://www.example.test から https://api.example.test/contact に送信するとCORSプリフライトで停止する。APIのOPTIONS応答はAccess-Control-Allow-Origin: https://stg.example.test、Access-Control-Allow-Methods: POST、Access-Control-Allow-Headers: Content-Typeである。本番CSPのconnect-srcはAPIを許可し、CDN画像も表示できる。修正と本番検証として最も適切なのはどれか。",
    "choices": [
      "APIのCORS設定に本番Originを追加し、OPTIONSの許可内容を確認する。実POSTはステージングで成功しているので本番での送信結果は確認しない",
      "APIのCORS設定に本番Originを追加し、OPTIONSが本番Originを許可することと実POSTを本番ブラウザで確認する。TLSやCDN画像も本番条件で検査する",
      "CORSの許可Originはステージングのままにし、本番CSPのconnect-srcとimg-srcを再設定する。本番で画像表示と送信画面を検査する",
      "APIのCORS設定に本番Originを追加してcurlでPOSTの200応答を確認する。CSPがAPIを許可済みならブラウザのプリフライト試験は省略する"
    ],
    "answer": 1,
    "explanation": "application/jsonのクロスオリジンfetch()では、通常OPTIONSプリフライトが必要になる。APIのAccess-Control-Allow-OriginがステージングOriginのままだと本番Originからの利用は許可されない。API側で本番Originを適切に許可し、OPTIONSの応答とブラウザからの実POSTを両方確認する。CSPのconnect-src許可はCORS許可の代替にならず、curl単独ではブラウザのCORS動作を検証できない。公開環境のTLSやCDN画像も別途確認する。"
  },
  {
    "difficulty": 3,
    "category": "OPERATION",
    "officialSection": "O",
    "officialSectionName": "ウェブサイト運用・管理技術",
    "topic": "バックアップの目的",
    "type": "true_false",
    "question": "運用中のWebサイトで、更新前のファイルとデータベースを復旧できる形でバックアップしておくことは、更新失敗時の復旧手段として有効である。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "サイトの変更前に復旧可能なバックアップを確保すると、誤更新や障害時に以前の状態へ戻す選択肢を持てる。取得したバックアップ自体の復元確認も重要。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "O",
    "officialSectionName": "ウェブサイト運用・管理技術",
    "topic": "ログの適切な扱い",
    "type": "multiple_choice",
    "question": "アクセスログに閲覧者のIPアドレスやリクエストURLが記録される場合がある。運用上の基本対応として最も適切なのはどれか。",
    "choices": [
      "用途と保存期間を定め、アクセスを制限し、機微な情報の記録を避ける",
      "ログを公開ディレクトリへ無制限に置く",
      "入力されたパスワードを必ずURLクエリで記録する",
      "ログに個人情報は絶対に含まれないと断定する"
    ],
    "answer": 0,
    "explanation": "ログは障害解析等に役立つが、個人情報や機微な文字列を含み得る。取得する内容と保管・閲覧権限を適切に管理する。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "O",
    "officialSectionName": "ウェブサイト運用・管理技術",
    "topic": "画像キャッシュ更新",
    "type": "multiple_choice",
    "question": "ロゴ画像をlogo.pngという同じURLのまま更新したところ、一部の端末では旧画像が表示される。更新を確実に配信する設計・切り分けとして適切なのはどれか。",
    "choices": [
      "キャッシュ応答ヘッダーやCDNの保存状況を調査し、必要なら内容に対応したファイル名・URLへ更新する",
      "画像のalt属性を空にすると、画像データのキャッシュは即座に更新される",
      "古い画像が見えている端末ではHTMLの見出しが必ず誤っているので、画像キャッシュは調べない",
      "ロゴを差し替えたらDNSレコードのTTLだけが唯一の原因なので、必ずDNSを削除する"
    ],
    "answer": 0,
    "explanation": "同じ画像URLに対するキャッシュが古い内容を保持することがある。レスポンスのCache-Control、CDN、ブラウザキャッシュを確認し、版管理されたURLへの更新も手段となる。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "O",
    "officialSectionName": "ウェブサイト運用・管理技術",
    "topic": "サイト監視と障害の把握",
    "type": "true_false",
    "question": "サイトが正常に閲覧できるかを外部から定期的にチェックし、異常時に担当者へ通知する仕組みは、サイト運用の障害検知に役立つ。正しいか、誤りか。",
    "choices": [
      "正しい",
      "誤り"
    ],
    "answer": 0,
    "explanation": "外形監視は応答可否や速度などを継続的に確認できる。ただし画面の中身まで正常である保証にはならず、必要に応じて機能監視を併用する。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "O",
    "officialSectionName": "ウェブサイト運用・管理技術",
    "topic": "リンク切れの調査",
    "type": "multiple_choice",
    "question": "ナビゲーションのリンク先を /News/2026.html へ変更したところ、本番のLinuxサーバーで404になった。実ファイルが /news/2026.html に存在し、ルーティングで大文字小文字を変換していない。対策として最も適切なのはどれか。",
    "choices": [
      "サーバーのエラーログを消去し、リンク先を確認せずに404を無視する",
      "hrefを実際の /news/2026.html に合わせ、公開ディレクトリとルーティング設定も確認する",
      "HTMLファイルのtitleだけ小文字にすればURLの404が解消する",
      "Linuxでは全パスが自動的に大文字小文字を区別しないので、画像のaltだけ直す"
    ],
    "answer": 1,
    "explanation": "一般的なLinuxのファイルシステムはパスの大文字小文字を区別する。リンクのhrefと実際の配置パスを照合し、サーバーのルーティング条件も確認する。"
  },
  {
    "difficulty": 5,
    "category": "OPERATION",
    "officialSection": "O",
    "officialSectionName": "ウェブサイト運用・管理技術",
    "topic": "障害時の優先順位",
    "type": "multiple_choice",
    "question": "ECサイトで、利用者Aに利用者Bの非公開注文履歴が表示された。原因はオリジンAPIの認可不備、CDN共有キャッシュの設定、または両方の可能性がある。注文履歴APIだけを一時停止でき、ログとCDN設定は保全できる。被害拡大の抑制と安全な再開を両立する対応として最も適切なのはどれか。",
    "choices": [
      "該当APIを一時制限し証拠を保全する。認可処理とCDNの共有キャッシュ設定を調査し、既存の機微情報キャッシュも適切に失効させ、修正後に利用者間の混在がないことを検証してから再開する",
      "該当APIを一時制限し証拠を保全する。認可処理とCDN設定を修正してCache-Control: no-storeを付ければ、過去に保存された共有キャッシュは自動で削除されると判断して再開する",
      "該当APIを一時制限し証拠を保全する。認可処理とCDN設定を見直し、Vary: Cookieを追加すれば利用者ごとの認可境界を保証できるとして再開する",
      "該当APIを一時制限し証拠を保全する。CDNの設定と既存キャッシュを是正し、CDN経由の表示が正常ならオリジンAPI側の認可検証を省いて再開する"
    ],
    "answer": 0,
    "explanation": "初動は該当APIの一時制限とログ・設定の保全で影響拡大を抑える。原因が未確定なら、オリジンAPIの利用者別認可とCDNの共有キャッシュ設定を両方検証し、既存の機微情報キャッシュを適切に失効させ、修正後に利用者間の情報混在が起こらないことを確かめてから再開する。Cache-Control: no-storeは既存キャッシュを削除せず、Vary: Cookieだけでは認可境界を保証しない。"
  },
  {
    "difficulty": 3,
    "category": "OPERATION",
    "officialSection": "S",
    "officialSectionName": "安全衛生・作業環境構築",
    "topic": "VDT作業と作業環境",
    "type": "multiple_choice",
    "question": "長時間Web制作をする作業者の身体的負担を減らす対策として適切なのはどれか。",
    "choices": [
      "画面位置・椅子・照明を調整し、休止や姿勢変更を取り入れる",
      "机上を整理せずケーブルを足元に散らす",
      "画面を極端に近づけ、休止なく作業する",
      "室内の明るさとの差を最大にして目を酷使する"
    ],
    "answer": 0,
    "explanation": "VDT作業では姿勢、視距離、照明、作業時間、休止等の環境要因を総合的に調整する。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "S",
    "officialSectionName": "安全衛生・作業環境構築",
    "topic": "作業開始前の点検",
    "type": "multiple_choice",
    "question": "制作室で作業開始前に点検したところ、定格合計1500Wの電源タップにつながる延長コードの被覆に亀裂があり、タップには飲料がかかった疑いがある。消費電力700WのPCと900Wの周辺機器を同時使用する予定で、漏電遮断器は作動していない。設備担当者は安全な場所から該当回路の電源を遮断できる。作業再開の判断として最も適切なのはどれか。",
    "choices": [
      "安全に電源を遮断して損傷コードとタップを交換する。漏電遮断器が作動していなければ、定格1500Wのタップに合計1600Wを接続して再開できると判断する",
      "安全に電源を遮断して損傷コードを交換し、水分侵入が疑われるタップも再使用せず交換または適切な点検を受ける。各電源タップ・コンセント・回路の定格を超えないよう機器の接続先を見直し、安全確認後に再開する",
      "安全に電源を遮断して損傷コードとタップを交換する。700Wと900Wの機器をタップの別々の差込口につなげば、定格1500Wの超過を防げると判断して再開する",
      "安全に電源を遮断して水分侵入が疑われるタップを交換し、機器を別系統へ振り分ける。延長コードの被覆の亀裂は絶縁テープで補修し、コードの交換を省略して再開する"
    ],
    "answer": 1,
    "explanation": "700Wと900Wの同時使用は合計1600Wで、タップの定格1500Wを超える。漏電遮断器が作動していないことは、過負荷や損傷が安全である証明にはならない。電源を安全に遮断し、被覆損傷したコードの使用を中止・交換する。水分侵入が疑われるタップも安易に再使用せず、交換または適切な点検を行う。各電源タップ・コンセント・回路の定格を守る接続構成と接続部の状態を確認してから作業を再開する。"
  },
  {
    "difficulty": 4,
    "category": "OPERATION",
    "officialSection": "S",
    "officialSectionName": "安全衛生・作業環境構築",
    "topic": "オフィスの転倒防止",
    "type": "multiple_choice",
    "question": "オフィスのLANケーブルを床用カバーで保護して通路を横断させたが、台車の車輪がカバーの端に引っ掛かるヒヤリハットが2件報告された。当日はその通路を一時閉鎖して別の安全な通路に誘導でき、翌日には通路外の壁沿い配線へ変更できる。残存リスクへの対応として最も適切なのはどれか。",
    "choices": [
      "ヒヤリハットを踏まえて当該通路を一時閉鎖し、別通路に誘導する。翌日LANケーブルを通路外へ移し、台車や歩行者の通行状態を現地確認してから再開する",
      "カバーの浮きを固定し、端部に目立つ表示を追加する。台車の通行時だけ誘導員を配置し、現在の通路を継続使用する",
      "当日は別通路へ誘導する。翌日は低背のカバーに交換して同じ通路横断を残し、台車の通行試験が通れば恒久対策とする",
      "当日は別通路へ誘導し、翌日LANケーブルを通路外へ移す。通信試験で異常がなければ、台車や歩行者の現地確認を省いて通路を再開する"
    ],
    "answer": 0,
    "explanation": "カバー端部で台車が引っ掛かるヒヤリハットが起きているため、設置済みであることだけを理由に安全とみなさず、残存リスクを評価する。当日は代替通路へ誘導し、翌日可能な通路外への再配線でつまずきの危険源を除く。再開前に台車・歩行者の通行状態を現地確認する。表示・誘導員・カバーの交換は補助策や代替策となり得るが、除去可能な危険源を残す理由にはならず、通信試験だけでは通行上の安全を確かめられない。"
  },
  {
    "difficulty": 5,
    "category": "OPERATION",
    "officialSection": "S",
    "officialSectionName": "安全衛生・作業環境構築",
    "topic": "複数の安全リスクの判断",
    "type": "multiple_choice",
    "question": "制作室で、被覆に亀裂がある電源延長コードが通路を横断し、椅子のキャスターに接触している。画面の映り込みと長時間の連続作業も判明した。納品まで3時間だが、点検済みの別室で作業を続けられる。設備担当者は該当回路を安全に遮断でき、コードの交換と通路外への配線変更は翌朝に実施できる。暫定措置と恒久対策の実施順序として最も適切なのはどれか。",
    "choices": [
      "先に制作室の照明と休止時間を調整して納品を進め、納品後に該当回路を安全に遮断する。翌朝にコード交換と通路外配線を実施し、現地を点検して制作室の使用を再開する",
      "安全に該当回路を遮断して損傷コードを使用停止し、当日は別系統の電源で制作室を使う。通路のコードをカバーで保護し、照明・休止を調整する。翌朝コード交換と通路外配線・現地点検を行う",
      "該当回路を安全に遮断し、点検済みの別室で照明と休止を調整して作業を続ける。翌朝にコード交換と通路外配線を実施し、作業記録で完了を確認すれば現地確認を省いて制作室を再開する",
      "該当回路を安全に遮断して損傷コードを使用停止し、点検済み別室で映り込みと休止を調整して作業を続ける。翌朝コード交換と通路外配線を行い、現地確認後に制作室を再開する"
    ],
    "answer": 3,
    "explanation": "被覆損傷のある通電設備は感電・火災の危険があるため、照明や納期の調整に先立ち、設備担当者が安全に該当回路を遮断して使用を止める。点検済みの代替室が利用できるなら、暫定的に通路横断を残すより、危険箇所を使わず業務を継続する。別室でも映り込みと連続作業の負担を低減する。翌朝は損傷コードを交換し、キャスターや歩行者が接触しない経路へ配線して、対策後の現地状態を確認してから制作室の利用を再開する。作業記録だけでは現場の残存リスクを確認できない。"
  }
];

export const advancedTheoryQuestionsBatch02 = rawQuestions.map((source, offset) => {
  const { category, type, ...questionData } = source;
  const sourceNumber = 76 + offset;
  return {
    id: `webdesign-3-theory-original-${String(sourceNumber).padStart(3, "0")}`,
    subject: "webdesign",
    category: CATEGORIES[category],
    sourceType: "original",
    reviewStatus: "pending_review",
    questionType: type,
    sourceNumber,
    ...questionData,
  };
});
