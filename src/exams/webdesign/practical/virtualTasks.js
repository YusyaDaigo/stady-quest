// Local integration candidates only. Not official exam questions.
export const virtualTasks = [
  {
    "id": "P01",
    "title": "工房サイトのファイル整理",
    "skill": "ファイル構成・相対パス",
    "timeLimitSeconds": 720,
    "reviewStatus": "pending_review",
    "target": "submit/p01",
    "entryFile": "starter/home.htm",
    "requirements": [
      "提出先に css と pages の2フォルダを作成する。",
      "home.htm を index.html に変更し、guide.htm を pages/guide.html として配置する。",
      "layout.css を css/site.css として配置する。",
      "両ページが css/site.css を正しく参照するように相対パスを修正する。",
      "トップから見学案内へ、見学案内からトップへ移動できるようリンクを修正する。",
      "notes.txt は提出対象外。両ページで元の見出し・本文を維持する。"
    ],
    "starterFiles": [
      {
        "path": "starter/guide.htm",
        "language": "html",
        "editable": true,
        "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>見学案内</title><link rel=\"stylesheet\" href=\"layout.css\"></head><body>\n<main><h1>見学案内</h1><p>土曜日 10:00–16:00</p><a href=\"index.html\">トップへ戻る</a></main>\n</body></html>\n"
      },
      {
        "path": "starter/home.htm",
        "language": "html",
        "editable": true,
        "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>風の工房</title><link rel=\"stylesheet\" href=\"layout.css\"></head><body>\n<header><h1>風の工房</h1></header><main><p>手づくりの道具を展示しています。</p><a href=\"pages/guide.html\">見学案内</a></main>\n</body></html>\n"
      },
      {
        "path": "starter/layout.css",
        "language": "css",
        "editable": true,
        "content": "body { font-family: sans-serif; color: #24313a; background: #f7f8f9; }\nmain { padding: 16px; }\nh1 { color: #245b53; }\n"
      },
      {
        "path": "starter/notes.txt",
        "language": "txt",
        "editable": true,
        "content": "作業メモ：このファイルは提出不要。\n"
      }
    ],
    "checks": [
      {
        "id": "P01-s1",
        "label": "提出フォルダ",
        "type": "directory",
        "points": 5,
        "path": "submit/p01"
      },
      {
        "id": "P01-s2",
        "label": "index.html の提出",
        "type": "file",
        "points": 5,
        "path": "submit/p01/index.html"
      },
      {
        "id": "P01-s3",
        "label": "pages/guide.html の提出",
        "type": "file",
        "points": 5,
        "path": "submit/p01/pages/guide.html"
      },
      {
        "id": "P01-s4",
        "label": "css/site.css の提出",
        "type": "file",
        "points": 5,
        "path": "submit/p01/css/site.css"
      },
      {
        "id": "P01-s5",
        "label": "指定フォルダ2個",
        "type": "directories",
        "points": 5,
        "paths": [
          "submit/p01/css",
          "submit/p01/pages"
        ]
      },
      {
        "id": "P01-s6",
        "label": "提出構成・不要ファイルなし",
        "type": "exactTree",
        "points": 5,
        "entries": [
          "submit/p01/index.html",
          "submit/p01/pages/guide.html",
          "submit/p01/css/site.css",
          "submit/p01/css",
          "submit/p01/pages"
        ]
      },
      {
        "id": "P01-s7",
        "label": "index.html のCSS参照",
        "type": "stylesheet",
        "points": 15,
        "path": "submit/p01/index.html",
        "target": "submit/p01/css/site.css"
      },
      {
        "id": "P01-s8",
        "label": "pages/guide.html のCSS参照",
        "type": "stylesheet",
        "points": 15,
        "path": "submit/p01/pages/guide.html",
        "target": "submit/p01/css/site.css"
      },
      {
        "id": "P01-s9",
        "label": "index.html main a のリンク",
        "type": "htmlLink",
        "points": 15,
        "path": "submit/p01/index.html",
        "selector": "main a",
        "target": "submit/p01/pages/guide.html"
      },
      {
        "id": "P01-s10",
        "label": "pages/guide.html main a のリンク",
        "type": "htmlLink",
        "points": 15,
        "path": "submit/p01/pages/guide.html",
        "selector": "main a",
        "target": "submit/p01/index.html"
      },
      {
        "id": "P01-s11",
        "label": "h1 の内容",
        "type": "htmlText",
        "points": 2,
        "path": "submit/p01/index.html",
        "selector": "h1",
        "expected": "風の工房"
      },
      {
        "id": "P01-s12",
        "label": "main p の内容",
        "type": "htmlText",
        "points": 3,
        "path": "submit/p01/index.html",
        "selector": "main p",
        "expected": "手づくりの道具を展示しています。"
      },
      {
        "id": "P01-s13",
        "label": "h1 の内容",
        "type": "htmlText",
        "points": 2,
        "path": "submit/p01/pages/guide.html",
        "selector": "h1",
        "expected": "見学案内"
      },
      {
        "id": "P01-s14",
        "label": "main p の内容",
        "type": "htmlText",
        "points": 3,
        "path": "submit/p01/pages/guide.html",
        "selector": "main p",
        "expected": "土曜日 10:00–16:00"
      }
    ],
    "layouts": []
  },
  {
    "id": "P02",
    "title": "星見の会・4ページのナビゲーション修正",
    "skill": "ページ間リンク・タイトル",
    "timeLimitSeconds": 720,
    "reviewStatus": "pending_review",
    "target": "submit/p02",
    "entryFile": "starter/index.html",
    "requirements": [
      "4つのHTMLを提出フォルダに配置し、style.cssも保存する。",
      "すべてのページのナビゲーションで「ホーム」「日程」「集合場所」「質問」が、それぞれ index.html、schedule.html、access.html、faq.html に移動するよう修正する。",
      "各ページのtitle要素とmain内のh1要素を、順に「星見の会」「開催日程」「集合場所」「よくある質問」にする。",
      "既存のナビゲーション表示順・本文を維持し、style.css は内容を変更せずそのままコピーする。"
    ],
    "starterFiles": [
      {
        "path": "starter/access.html",
        "language": "html",
        "editable": true,
        "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>星見の会</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<nav><a href=\"#\">ホーム</a> <a href=\"#\">日程</a> <a href=\"#\">集合場所</a> <a href=\"#\">質問</a></nav><main><h1>見出し未設定</h1><p>中央公園の入口に集合します。</p></main>\n</body></html>\n"
      },
      {
        "path": "starter/faq.html",
        "language": "html",
        "editable": true,
        "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>星見の会</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<nav><a href=\"#\">ホーム</a> <a href=\"#\">日程</a> <a href=\"#\">集合場所</a> <a href=\"#\">質問</a></nav><main><h1>見出し未設定</h1><p>雨天の場合は中止します。</p></main>\n</body></html>\n"
      },
      {
        "path": "starter/index.html",
        "language": "html",
        "editable": true,
        "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>星見の会</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<nav><a href=\"#\">ホーム</a> <a href=\"#\">日程</a> <a href=\"#\">集合場所</a> <a href=\"#\">質問</a></nav><main><h1>見出し未設定</h1><p>地域の観察会を開催します。</p></main>\n</body></html>\n"
      },
      {
        "path": "starter/schedule.html",
        "language": "html",
        "editable": true,
        "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>星見の会</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<nav><a href=\"#\">ホーム</a> <a href=\"#\">日程</a> <a href=\"#\">集合場所</a> <a href=\"#\">質問</a></nav><main><h1>見出し未設定</h1><p>毎月第2土曜日に開催します。</p></main>\n</body></html>\n"
      },
      {
        "path": "starter/style.css",
        "language": "css",
        "editable": true,
        "content": "body { font-family: sans-serif; color: #24313a; background: #f7f8f9; }\nmain { padding: 16px; }\nnav a { margin-right: 12px; }\n"
      }
    ],
    "checks": [
      {
        "id": "P02-s1",
        "label": "index.html の提出",
        "type": "file",
        "points": 2,
        "path": "submit/p02/index.html"
      },
      {
        "id": "P02-s2",
        "label": "schedule.html の提出",
        "type": "file",
        "points": 2,
        "path": "submit/p02/schedule.html"
      },
      {
        "id": "P02-s3",
        "label": "access.html の提出",
        "type": "file",
        "points": 2,
        "path": "submit/p02/access.html"
      },
      {
        "id": "P02-s4",
        "label": "faq.html の提出",
        "type": "file",
        "points": 2,
        "path": "submit/p02/faq.html"
      },
      {
        "id": "P02-s5",
        "label": "style.css の提出",
        "type": "file",
        "points": 2,
        "path": "submit/p02/style.css"
      },
      {
        "id": "P02-s6",
        "label": "提出構成・不要ファイルなし",
        "type": "exactTree",
        "points": 2,
        "entries": [
          "submit/p02/index.html",
          "submit/p02/schedule.html",
          "submit/p02/access.html",
          "submit/p02/faq.html",
          "submit/p02/style.css"
        ]
      },
      {
        "id": "P02-s7",
        "label": "index.html nav a:nth-of-type(1) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/index.html",
        "selector": "nav a:nth-of-type(1)",
        "target": "submit/p02/index.html"
      },
      {
        "id": "P02-s8",
        "label": "index.html nav a:nth-of-type(2) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/index.html",
        "selector": "nav a:nth-of-type(2)",
        "target": "submit/p02/schedule.html"
      },
      {
        "id": "P02-s9",
        "label": "index.html nav a:nth-of-type(3) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/index.html",
        "selector": "nav a:nth-of-type(3)",
        "target": "submit/p02/access.html"
      },
      {
        "id": "P02-s10",
        "label": "index.html nav a:nth-of-type(4) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/index.html",
        "selector": "nav a:nth-of-type(4)",
        "target": "submit/p02/faq.html"
      },
      {
        "id": "P02-s11",
        "label": "title の内容",
        "type": "htmlText",
        "points": 4,
        "path": "submit/p02/index.html",
        "selector": "title",
        "expected": "星見の会"
      },
      {
        "id": "P02-s12",
        "label": "main h1 の内容",
        "type": "htmlText",
        "points": 4,
        "path": "submit/p02/index.html",
        "selector": "main h1",
        "expected": "星見の会"
      },
      {
        "id": "P02-s13",
        "label": "index.html 本文・ナビ順・CSS参照維持",
        "type": "navPreserve",
        "points": 1,
        "path": "submit/p02/index.html",
        "source": "starter/index.html",
        "labels": [
          "ホーム",
          "日程",
          "集合場所",
          "質問"
        ],
        "target": "submit/p02/style.css"
      },
      {
        "id": "P02-s14",
        "label": "schedule.html nav a:nth-of-type(1) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/schedule.html",
        "selector": "nav a:nth-of-type(1)",
        "target": "submit/p02/index.html"
      },
      {
        "id": "P02-s15",
        "label": "schedule.html nav a:nth-of-type(2) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/schedule.html",
        "selector": "nav a:nth-of-type(2)",
        "target": "submit/p02/schedule.html"
      },
      {
        "id": "P02-s16",
        "label": "schedule.html nav a:nth-of-type(3) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/schedule.html",
        "selector": "nav a:nth-of-type(3)",
        "target": "submit/p02/access.html"
      },
      {
        "id": "P02-s17",
        "label": "schedule.html nav a:nth-of-type(4) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/schedule.html",
        "selector": "nav a:nth-of-type(4)",
        "target": "submit/p02/faq.html"
      },
      {
        "id": "P02-s18",
        "label": "title の内容",
        "type": "htmlText",
        "points": 4,
        "path": "submit/p02/schedule.html",
        "selector": "title",
        "expected": "開催日程"
      },
      {
        "id": "P02-s19",
        "label": "main h1 の内容",
        "type": "htmlText",
        "points": 4,
        "path": "submit/p02/schedule.html",
        "selector": "main h1",
        "expected": "開催日程"
      },
      {
        "id": "P02-s20",
        "label": "schedule.html 本文・ナビ順・CSS参照維持",
        "type": "navPreserve",
        "points": 1,
        "path": "submit/p02/schedule.html",
        "source": "starter/schedule.html",
        "labels": [
          "ホーム",
          "日程",
          "集合場所",
          "質問"
        ],
        "target": "submit/p02/style.css"
      },
      {
        "id": "P02-s21",
        "label": "access.html nav a:nth-of-type(1) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/access.html",
        "selector": "nav a:nth-of-type(1)",
        "target": "submit/p02/index.html"
      },
      {
        "id": "P02-s22",
        "label": "access.html nav a:nth-of-type(2) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/access.html",
        "selector": "nav a:nth-of-type(2)",
        "target": "submit/p02/schedule.html"
      },
      {
        "id": "P02-s23",
        "label": "access.html nav a:nth-of-type(3) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/access.html",
        "selector": "nav a:nth-of-type(3)",
        "target": "submit/p02/access.html"
      },
      {
        "id": "P02-s24",
        "label": "access.html nav a:nth-of-type(4) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/access.html",
        "selector": "nav a:nth-of-type(4)",
        "target": "submit/p02/faq.html"
      },
      {
        "id": "P02-s25",
        "label": "title の内容",
        "type": "htmlText",
        "points": 4,
        "path": "submit/p02/access.html",
        "selector": "title",
        "expected": "集合場所"
      },
      {
        "id": "P02-s26",
        "label": "main h1 の内容",
        "type": "htmlText",
        "points": 4,
        "path": "submit/p02/access.html",
        "selector": "main h1",
        "expected": "集合場所"
      },
      {
        "id": "P02-s27",
        "label": "access.html 本文・ナビ順・CSS参照維持",
        "type": "navPreserve",
        "points": 1,
        "path": "submit/p02/access.html",
        "source": "starter/access.html",
        "labels": [
          "ホーム",
          "日程",
          "集合場所",
          "質問"
        ],
        "target": "submit/p02/style.css"
      },
      {
        "id": "P02-s28",
        "label": "faq.html nav a:nth-of-type(1) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/faq.html",
        "selector": "nav a:nth-of-type(1)",
        "target": "submit/p02/index.html"
      },
      {
        "id": "P02-s29",
        "label": "faq.html nav a:nth-of-type(2) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/faq.html",
        "selector": "nav a:nth-of-type(2)",
        "target": "submit/p02/schedule.html"
      },
      {
        "id": "P02-s30",
        "label": "faq.html nav a:nth-of-type(3) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/faq.html",
        "selector": "nav a:nth-of-type(3)",
        "target": "submit/p02/access.html"
      },
      {
        "id": "P02-s31",
        "label": "faq.html nav a:nth-of-type(4) のリンク",
        "type": "htmlLink",
        "points": 3,
        "path": "submit/p02/faq.html",
        "selector": "nav a:nth-of-type(4)",
        "target": "submit/p02/faq.html"
      },
      {
        "id": "P02-s32",
        "label": "title の内容",
        "type": "htmlText",
        "points": 4,
        "path": "submit/p02/faq.html",
        "selector": "title",
        "expected": "よくある質問"
      },
      {
        "id": "P02-s33",
        "label": "main h1 の内容",
        "type": "htmlText",
        "points": 4,
        "path": "submit/p02/faq.html",
        "selector": "main h1",
        "expected": "よくある質問"
      },
      {
        "id": "P02-s34",
        "label": "faq.html 本文・ナビ順・CSS参照維持",
        "type": "navPreserve",
        "points": 1,
        "path": "submit/p02/faq.html",
        "source": "starter/faq.html",
        "labels": [
          "ホーム",
          "日程",
          "集合場所",
          "質問"
        ],
        "target": "submit/p02/style.css"
      },
      {
        "id": "P02-s35",
        "label": "style.css の内容維持",
        "type": "sameFile",
        "points": 4,
        "path": "submit/p02/style.css",
        "source": "starter/style.css"
      }
    ],
    "layouts": []
  },
  {
    "id": "P03",
    "title": "図書室サイトのレイアウト修正",
    "skill": "CSSによる水平中央配置",
    "timeLimitSeconds": 720,
    "reviewStatus": "pending_review",
    "target": "submit/p03",
    "entryFile": "starter/index.html",
    "requirements": [
      "index.html と style.css を提出先に保存する。HTML本文の構造は変更しない。",
      "幅1000pxの画面で #layout を幅680pxのまま水平中央にする。",
      "左右の余白は均等、上下24pxの外余白を維持する。",
      "幅400pxの画面では左右16pxずつの余白を確保し、横方向のスクロールを発生させない。",
      "フッターの文字列を中央揃えにする。本文とHTML構造を維持する。",
      "幅1000pxと400pxの両方で上下24pxの外余白を維持する。幅1000pxで body、#layout、header の元の背景色を維持する。"
    ],
    "starterFiles": [
      {
        "path": "starter/index.html",
        "language": "html",
        "editable": true,
        "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>街の図書室</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<div id=\"layout\"><header><h1>街の図書室</h1></header><main><h2>利用案内</h2><p>閲覧席を自由にご利用ください。</p></main><footer>街の図書室</footer></div>\n</body></html>\n"
      },
      {
        "path": "starter/style.css",
        "language": "css",
        "editable": true,
        "content": "body { margin: 0; background: #eceff1; font-family: sans-serif; }\n#layout { width: 680px; margin: 24px 0; background: white; }\nheader, main, footer { padding: 20px; }\nheader { background: #d8e6eb; }\n"
      }
    ],
    "checks": [
      {
        "id": "P03-s1",
        "label": "index.html の提出",
        "type": "file",
        "points": 2,
        "path": "submit/p03/index.html"
      },
      {
        "id": "P03-s2",
        "label": "style.css の提出",
        "type": "file",
        "points": 2,
        "path": "submit/p03/style.css"
      },
      {
        "id": "P03-s3",
        "label": "index.html のCSS参照",
        "type": "stylesheet",
        "points": 4,
        "path": "submit/p03/index.html",
        "target": "submit/p03/style.css"
      },
      {
        "id": "P03-s4",
        "label": "提出構成・不要ファイルなし",
        "type": "exactTree",
        "points": 2,
        "entries": [
          "submit/p03/index.html",
          "submit/p03/style.css"
        ]
      },
      {
        "id": "P03-s7",
        "label": "index.html の既存構造・本文維持",
        "type": "preserveMarkup",
        "points": 2,
        "path": "submit/p03/index.html",
        "source": "starter/index.html",
        "selectors": [
          "header",
          "main",
          "footer"
        ]
      }
    ],
    "layouts": [
      {
        "page": "submit/p03/index.html",
        "width": 1000,
        "height": 600,
        "checks": [
          {
            "id": "P03-l1-1",
            "label": "#layout width",
            "type": "width",
            "points": 15,
            "selector": "#layout",
            "expected": 680,
            "tolerance": 1
          },
          {
            "id": "P03-l1-2",
            "label": "#layout 中央配置",
            "type": "centerX",
            "points": 20,
            "selector": "#layout",
            "tolerance": 1
          },
          {
            "id": "P03-l1-3",
            "label": "footer text-align",
            "type": "style",
            "points": 10,
            "selector": "footer",
            "property": "text-align",
            "expected": "center"
          },
          {
            "id": "P03-s5",
            "label": "#layout margin-top",
            "type": "style",
            "points": 3,
            "selector": "#layout",
            "property": "margin-top",
            "expected": "24px"
          },
          {
            "id": "P03-s6",
            "label": "#layout margin-bottom",
            "type": "style",
            "points": 3,
            "selector": "#layout",
            "property": "margin-bottom",
            "expected": "24px"
          },
          {
            "id": "P03-s8",
            "label": "body background-color",
            "type": "style",
            "points": 1,
            "selector": "body",
            "property": "background-color",
            "expected": "rgb(236, 239, 241)"
          },
          {
            "id": "P03-s9",
            "label": "#layout background-color",
            "type": "style",
            "points": 1,
            "selector": "#layout",
            "property": "background-color",
            "expected": "rgb(255, 255, 255)"
          },
          {
            "id": "P03-s10",
            "label": "header background-color",
            "type": "style",
            "points": 1,
            "selector": "header",
            "property": "background-color",
            "expected": "rgb(216, 230, 235)"
          }
        ]
      },
      {
        "page": "submit/p03/index.html",
        "width": 400,
        "height": 600,
        "checks": [
          {
            "id": "P03-l2-1",
            "label": "#layout width",
            "type": "width",
            "points": 10,
            "selector": "#layout",
            "expected": 368,
            "tolerance": 1
          },
          {
            "id": "P03-l2-2",
            "label": "#layout 中央配置",
            "type": "centerX",
            "points": 10,
            "selector": "#layout",
            "tolerance": 1
          },
          {
            "id": "P03-l2-3",
            "label": "横スクロールなし",
            "type": "noOverflowX",
            "points": 10,
            "tolerance": 1
          },
          {
            "id": "P03-s5-mobile",
            "label": "#layout margin-top (400px)",
            "type": "style",
            "points": 2,
            "selector": "#layout",
            "property": "margin-top",
            "expected": "24px"
          },
          {
            "id": "P03-s6-mobile",
            "label": "#layout margin-bottom (400px)",
            "type": "style",
            "points": 2,
            "selector": "#layout",
            "property": "margin-bottom",
            "expected": "24px"
          }
        ]
      }
    ]
  },
  {
    "id": "P04",
    "title": "マルシェサイトの配色修正",
    "skill": "CSSセレクター・色指定",
    "timeLimitSeconds": 720,
    "reviewStatus": "pending_review",
    "target": "submit/p04",
    "entryFile": "starter/index.html",
    "requirements": [
      "index.html と style.css を提出先へ保存する。HTMLの構造は変更しない。",
      "h1の背景を #264653、文字を #ffffff にする。",
      "main内のすべてのh2の文字色を #315b46 にする。",
      "main内のリンクは通常時 #174c8c の文字色で下線付き、フォーカス時（Tabキーなどで選択された状態）は #923b19 の文字色とする。",
      "body と footer の元の背景色、body の外余白0、h1 の内余白12px、header・main・footer の内余白18px、本文とHTML構造を維持する。"
    ],
    "starterFiles": [
      {
        "path": "starter/index.html",
        "language": "html",
        "editable": true,
        "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>北浜マルシェ</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<header><h1>北浜マルシェ</h1></header><main><h2>出店者募集</h2><p>地域の品物を紹介します。</p><p><a href=\"#details\">詳細を見る</a></p><h2 id=\"details\">開催情報</h2><p>日曜日に開催します。</p></main><footer>北浜マルシェ事務局</footer>\n</body></html>\n"
      },
      {
        "path": "starter/style.css",
        "language": "css",
        "editable": true,
        "content": "body { font-family: sans-serif; margin: 0; color: #222222; background: #ffffff; }\nheader, main, footer { padding: 18px; }\nh1 { background: #cccccc; color: #333333; padding: 12px; }\nmain h2 { color: #333333; }\na { color: #555555; }\nfooter { background: #eeeeee; }\n"
      }
    ],
    "checks": [
      {
        "id": "P04-s1",
        "label": "index.html の提出",
        "type": "file",
        "points": 2,
        "path": "submit/p04/index.html"
      },
      {
        "id": "P04-s2",
        "label": "style.css の提出",
        "type": "file",
        "points": 2,
        "path": "submit/p04/style.css"
      },
      {
        "id": "P04-s3",
        "label": "index.html のCSS参照",
        "type": "stylesheet",
        "points": 4,
        "path": "submit/p04/index.html",
        "target": "submit/p04/style.css"
      },
      {
        "id": "P04-s4",
        "label": "提出構成・不要ファイルなし",
        "type": "exactTree",
        "points": 2,
        "entries": [
          "submit/p04/index.html",
          "submit/p04/style.css"
        ]
      },
      {
        "id": "P04-s7",
        "label": "index.html の既存構造・本文維持",
        "type": "preserveMarkup",
        "points": 4,
        "path": "submit/p04/index.html",
        "source": "starter/index.html",
        "selectors": [
          "header",
          "main",
          "footer"
        ]
      }
    ],
    "layouts": [
      {
        "page": "submit/p04/index.html",
        "width": 960,
        "height": 600,
        "checks": [
          {
            "id": "P04-l1-1",
            "label": "h1 background-color",
            "type": "style",
            "points": 12,
            "selector": "h1",
            "property": "background-color",
            "expected": "rgb(38, 70, 83)"
          },
          {
            "id": "P04-l1-2",
            "label": "h1 color",
            "type": "style",
            "points": 15,
            "selector": "h1",
            "property": "color",
            "expected": "rgb(255, 255, 255)"
          },
          {
            "id": "P04-l1-3",
            "label": "main h2:first-of-type color",
            "type": "style",
            "points": 10,
            "selector": "main h2:first-of-type",
            "property": "color",
            "expected": "rgb(49, 91, 70)"
          },
          {
            "id": "P04-l1-4",
            "label": "main h2#details color",
            "type": "style",
            "points": 10,
            "selector": "main h2#details",
            "property": "color",
            "expected": "rgb(49, 91, 70)"
          },
          {
            "id": "P04-l1-5",
            "label": "main a color",
            "type": "style",
            "points": 10,
            "selector": "main a",
            "property": "color",
            "expected": "rgb(23, 76, 140)"
          },
          {
            "id": "P04-s5",
            "label": "main a text-decoration-line",
            "type": "style",
            "points": 10,
            "selector": "main a",
            "property": "text-decoration-line",
            "expected": "underline"
          },
          {
            "id": "P04-s6",
            "label": "main a フォーカス時 color",
            "type": "style",
            "points": 10,
            "selector": "main a",
            "property": "color",
            "expected": "rgb(146, 59, 25)",
            "state": "focus"
          },
          {
            "id": "P04-s8",
            "label": "body background-color",
            "type": "style",
            "points": 2,
            "selector": "body",
            "property": "background-color",
            "expected": "rgb(255, 255, 255)"
          },
          {
            "id": "P04-s9",
            "label": "footer background-color",
            "type": "style",
            "points": 2,
            "selector": "footer",
            "property": "background-color",
            "expected": "rgb(238, 238, 238)"
          },
          {
            "id": "P04-s10",
            "label": "h1 padding",
            "type": "style",
            "points": 1,
            "selector": "h1",
            "property": "padding",
            "expected": "12px"
          },
          {
            "id": "P04-s11",
            "label": "body margin",
            "type": "style",
            "points": 1,
            "selector": "body",
            "property": "margin",
            "expected": "0px"
          },
          {
            "id": "P04-padding-header",
            "label": "header padding",
            "type": "style",
            "points": 1,
            "selector": "header",
            "property": "padding",
            "expected": "18px"
          },
          {
            "id": "P04-padding-main",
            "label": "main padding",
            "type": "style",
            "points": 1,
            "selector": "main",
            "property": "padding",
            "expected": "18px"
          },
          {
            "id": "P04-padding-footer",
            "label": "footer padding",
            "type": "style",
            "points": 1,
            "selector": "footer",
            "property": "padding",
            "expected": "18px"
          }
        ]
      }
    ]
  },
  {
    "id": "P05",
    "title": "海辺の案内所・背景素材の適用",
    "skill": "CSS背景画像・素材配置",
    "timeLimitSeconds": 720,
    "reviewStatus": "pending_review",
    "target": "submit/p05",
    "entryFile": "starter/index.html",
    "requirements": [
      "提出先に css と images を作成する。style.css を css/style.css として保存する。",
      "支給タイル coast-tile.png を images に保存する。",
      "index.html のCSS参照を修正する。",
      "#wrap に支給背景画像を設定し、横方向だけ繰り返し、左下を起点とする。",
      "幅960pxの画面で #wrap の元の背景色・幅640px・水平中央配置・上下外余白24px・内余白24px・最小高さ360pxを維持する。HTML本文を維持する。"
    ],
    "starterFiles": [
      {
        "path": "starter/index.html",
        "language": "html",
        "editable": true,
        "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>海辺の案内所</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<div id=\"wrap\"><header><h1>海辺の案内所</h1></header><main><p>散策ルートをご案内します。</p></main></div>\n</body></html>\n"
      },
      {
        "path": "starter/style.css",
        "language": "css",
        "editable": true,
        "content": "body { margin: 0; font-family: sans-serif; }\n#wrap { width: 640px; min-height: 360px; margin: 24px auto; padding: 24px; box-sizing: border-box; background-color: #eaf4f7; }\nheader { padding: 12px; }\n"
      },
      {
        "path": "starter/images/coast-tile.png",
        "language": "image",
        "editable": false,
        "content": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAALklEQVR42mN49eU7SYhhVMPg0KCS1w5EyEIQEVziDMQoQhYn3Um1O4+RhAahBgCkn4MfD80qdwAAAABJRU5ErkJggg=="
      }
    ],
    "checks": [
      {
        "id": "P05-s1",
        "label": "index.html の提出",
        "type": "file",
        "points": 3,
        "path": "submit/p05/index.html"
      },
      {
        "id": "P05-s2",
        "label": "css/style.css の提出",
        "type": "file",
        "points": 4,
        "path": "submit/p05/css/style.css"
      },
      {
        "id": "P05-s3",
        "label": "images/coast-tile.png の提出",
        "type": "file",
        "points": 3,
        "path": "submit/p05/images/coast-tile.png"
      },
      {
        "id": "P05-s4",
        "label": "提出構成・不要ファイルなし",
        "type": "exactTree",
        "points": 5,
        "entries": [
          "submit/p05/index.html",
          "submit/p05/css",
          "submit/p05/css/style.css",
          "submit/p05/images",
          "submit/p05/images/coast-tile.png"
        ]
      },
      {
        "id": "P05-s5",
        "label": "支給素材の一致",
        "type": "asset",
        "points": 20,
        "path": "submit/p05/images/coast-tile.png",
        "assetId": "starter/images/coast-tile.png"
      },
      {
        "id": "P05-s6",
        "label": "index.html のCSS参照",
        "type": "stylesheet",
        "points": 10,
        "path": "submit/p05/index.html",
        "target": "submit/p05/css/style.css"
      },
      {
        "id": "P05-s7",
        "label": "index.html の既存構造・本文維持",
        "type": "preserveMarkup",
        "points": 3,
        "path": "submit/p05/index.html",
        "source": "starter/index.html",
        "selectors": [
          "header",
          "main"
        ]
      }
    ],
    "layouts": [
      {
        "page": "submit/p05/index.html",
        "width": 960,
        "height": 600,
        "checks": [
          {
            "id": "P05-l1-1",
            "label": "支給背景画像",
            "type": "backgroundImage",
            "points": 17,
            "selector": "#wrap",
            "target": "submit/p05/images/coast-tile.png"
          },
          {
            "id": "P05-l1-2",
            "label": "#wrap background-repeat",
            "type": "style",
            "points": 15,
            "selector": "#wrap",
            "property": "background-repeat",
            "expected": "repeat-x"
          },
          {
            "id": "P05-l1-3",
            "label": "#wrap background-position",
            "type": "style",
            "points": 10,
            "selector": "#wrap",
            "property": "background-position",
            "expected": "0% 100%"
          },
          {
            "id": "P05-l1-4",
            "label": "#wrap background-color",
            "type": "style",
            "points": 3,
            "selector": "#wrap",
            "property": "background-color",
            "expected": "rgb(234, 244, 247)"
          },
          {
            "id": "P05-l1-5",
            "label": "#wrap width",
            "type": "width",
            "points": 2,
            "selector": "#wrap",
            "expected": 640,
            "tolerance": 1
          },
          {
            "id": "P05-s8",
            "label": "#wrap margin-top",
            "type": "style",
            "points": 1,
            "selector": "#wrap",
            "property": "margin-top",
            "expected": "24px"
          },
          {
            "id": "P05-s9",
            "label": "#wrap margin-bottom",
            "type": "style",
            "points": 1,
            "selector": "#wrap",
            "property": "margin-bottom",
            "expected": "24px"
          },
          {
            "id": "P05-center",
            "label": "#wrap 水平中央",
            "type": "centerX",
            "points": 1,
            "selector": "#wrap",
            "tolerance": 1
          },
          {
            "id": "P05-padding",
            "label": "#wrap padding",
            "type": "style",
            "points": 1,
            "selector": "#wrap",
            "property": "padding",
            "expected": "24px"
          },
          {
            "id": "P05-min-height",
            "label": "#wrap min-height",
            "type": "style",
            "points": 1,
            "selector": "#wrap",
            "property": "min-height",
            "expected": "360px"
          }
        ]
      }
    ]
  },
  {
    "id": "P06",
    "title": "観察クラブ・案内文のマークアップ",
    "skill": "意味構造・見出し・リスト",
    "timeLimitSeconds": 720,
    "reviewStatus": "pending_review",
    "target": "submit/p06",
    "entryFile": "starter/index.html",
    "requirements": [
      "index.html と style.css を提出先に保存する。",
      "mainの旧案内文を削除し、配布された content.txt の全文を順序どおりに記述する。",
      "「観察会のご案内」をh1、説明文をp、「当日の流れ」「持ち物」をh2にする。",
      "当日の流れは番号付きリスト、持ち物は番号なしリストで表す。各リスト項目にはliを使用する。",
      "header、footerを維持し、style.css は内容を変更せずそのままコピーする。content.txtは提出不要。"
    ],
    "starterFiles": [
      {
        "path": "starter/content.txt",
        "language": "txt",
        "editable": true,
        "content": "観察会のご案内\n身近な自然を記録する活動です。\n当日の流れ\n集合受付\n観察と記録\n振り返り\n持ち物\n筆記用具\n飲み物\n帽子\n"
      },
      {
        "path": "starter/index.html",
        "language": "html",
        "editable": true,
        "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>まちの観察クラブ</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<header><p>まちの観察クラブ</p></header><main><p>旧案内文：ここを差し替えてください。</p></main><footer>観察クラブ</footer>\n</body></html>\n"
      },
      {
        "path": "starter/style.css",
        "language": "css",
        "editable": true,
        "content": "body { font-family: sans-serif; color: #24313a; background: #f7f8f9; }\nmain { padding: 16px; }\n"
      }
    ],
    "checks": [
      {
        "id": "P06-s1",
        "label": "index.html の提出",
        "type": "file",
        "points": 2,
        "path": "submit/p06/index.html"
      },
      {
        "id": "P06-s2",
        "label": "style.css の提出",
        "type": "file",
        "points": 2,
        "path": "submit/p06/style.css"
      },
      {
        "id": "P06-s3",
        "label": "index.html のCSS参照",
        "type": "stylesheet",
        "points": 4,
        "path": "submit/p06/index.html",
        "target": "submit/p06/style.css"
      },
      {
        "id": "P06-s4",
        "label": "提出構成・不要ファイルなし",
        "type": "exactTree",
        "points": 2,
        "entries": [
          "submit/p06/index.html",
          "submit/p06/style.css"
        ]
      },
      {
        "id": "P06-s5",
        "label": "旧案内文の削除",
        "type": "noText",
        "points": 5,
        "path": "submit/p06/index.html",
        "selector": "main",
        "expected": "旧案内文"
      },
      {
        "id": "P06-s6",
        "label": "main内の要素順序",
        "type": "sequence",
        "points": 5,
        "path": "submit/p06/index.html",
        "selector": "main",
        "expected": [
          "h1",
          "p",
          "h2",
          "ol",
          "h2",
          "ul"
        ]
      },
      {
        "id": "P06-s7",
        "label": "main > h1 の内容",
        "type": "htmlText",
        "points": 10,
        "path": "submit/p06/index.html",
        "selector": "main > h1",
        "expected": "観察会のご案内"
      },
      {
        "id": "P06-s8",
        "label": "main > p の内容",
        "type": "htmlText",
        "points": 10,
        "path": "submit/p06/index.html",
        "selector": "main > p",
        "expected": "身近な自然を記録する活動です。"
      },
      {
        "id": "P06-s9",
        "label": "main > h2:first-of-type の内容",
        "type": "htmlText",
        "points": 10,
        "path": "submit/p06/index.html",
        "selector": "main > h2:first-of-type",
        "expected": "当日の流れ"
      },
      {
        "id": "P06-s10",
        "label": "main > h2:nth-of-type(2) の内容",
        "type": "htmlText",
        "points": 10,
        "path": "submit/p06/index.html",
        "selector": "main > h2:nth-of-type(2)",
        "expected": "持ち物"
      },
      {
        "id": "P06-s11",
        "label": "番号付きリスト",
        "type": "htmlList",
        "points": 15,
        "path": "submit/p06/index.html",
        "selector": "main > ol",
        "expected": [
          "集合受付",
          "観察と記録",
          "振り返り"
        ]
      },
      {
        "id": "P06-s12",
        "label": "番号なしリスト",
        "type": "htmlList",
        "points": 15,
        "path": "submit/p06/index.html",
        "selector": "main > ul",
        "expected": [
          "筆記用具",
          "飲み物",
          "帽子"
        ]
      },
      {
        "id": "P06-s13",
        "label": "index.html の既存構造・本文維持",
        "type": "preserveMarkup",
        "points": 5,
        "path": "submit/p06/index.html",
        "source": "starter/index.html",
        "selectors": [
          "header",
          "footer"
        ]
      },
      {
        "id": "P06-s14",
        "label": "style.css の内容維持",
        "type": "sameFile",
        "points": 5,
        "path": "submit/p06/style.css",
        "source": "starter/style.css"
      }
    ],
    "layouts": []
  }
];
