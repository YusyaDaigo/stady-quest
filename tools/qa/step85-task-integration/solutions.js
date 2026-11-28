// Developer-only fixtures; never import from production entry.
export const solutions = {
  "P01": [
    {
      "path": "submit/p01/css/site.css",
      "content": "body { font-family: sans-serif; color: #24313a; background: #f7f8f9; }\nmain { padding: 16px; }\nh1 { color: #245b53; }\n"
    },
    {
      "path": "submit/p01/index.html",
      "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>風の工房</title><link rel=\"stylesheet\" href=\"css/site.css\"></head><body>\n<header><h1>風の工房</h1></header><main><p>手づくりの道具を展示しています。</p><a href=\"pages/guide.html\">見学案内</a></main>\n</body></html>\n"
    },
    {
      "path": "submit/p01/pages/guide.html",
      "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>見学案内</title><link rel=\"stylesheet\" href=\"../css/site.css\"></head><body>\n<main><h1>見学案内</h1><p>土曜日 10:00–16:00</p><a href=\"../index.html\">トップへ戻る</a></main>\n</body></html>\n"
    }
  ],
  "P02": [
    {
      "path": "submit/p02/access.html",
      "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>集合場所</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<nav><a href=\"index.html\">ホーム</a> <a href=\"schedule.html\">日程</a> <a href=\"access.html\">集合場所</a> <a href=\"faq.html\">質問</a></nav><main><h1>集合場所</h1><p>中央公園の入口に集合します。</p></main>\n</body></html>\n"
    },
    {
      "path": "submit/p02/faq.html",
      "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>よくある質問</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<nav><a href=\"index.html\">ホーム</a> <a href=\"schedule.html\">日程</a> <a href=\"access.html\">集合場所</a> <a href=\"faq.html\">質問</a></nav><main><h1>よくある質問</h1><p>雨天の場合は中止します。</p></main>\n</body></html>\n"
    },
    {
      "path": "submit/p02/index.html",
      "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>星見の会</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<nav><a href=\"index.html\">ホーム</a> <a href=\"schedule.html\">日程</a> <a href=\"access.html\">集合場所</a> <a href=\"faq.html\">質問</a></nav><main><h1>星見の会</h1><p>地域の観察会を開催します。</p></main>\n</body></html>\n"
    },
    {
      "path": "submit/p02/schedule.html",
      "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>開催日程</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<nav><a href=\"index.html\">ホーム</a> <a href=\"schedule.html\">日程</a> <a href=\"access.html\">集合場所</a> <a href=\"faq.html\">質問</a></nav><main><h1>開催日程</h1><p>毎月第2土曜日に開催します。</p></main>\n</body></html>\n"
    },
    {
      "path": "submit/p02/style.css",
      "content": "body { font-family: sans-serif; color: #24313a; background: #f7f8f9; }\nmain { padding: 16px; }\nnav a { margin-right: 12px; }\n"
    }
  ],
  "P03": [
    {
      "path": "submit/p03/index.html",
      "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>街の図書室</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<div id=\"layout\"><header><h1>街の図書室</h1></header><main><h2>利用案内</h2><p>閲覧席を自由にご利用ください。</p></main><footer>街の図書室</footer></div>\n</body></html>\n"
    },
    {
      "path": "submit/p03/style.css",
      "content": "body { margin: 0; background: #eceff1; font-family: sans-serif; }\n#layout { width: 680px; max-width: calc(100% - 32px); margin: 24px auto; background: white; }\nheader, main, footer { padding: 20px; }\nfooter { text-align: center; }\nheader { background: #d8e6eb; }\n"
    }
  ],
  "P04": [
    {
      "path": "submit/p04/index.html",
      "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>北浜マルシェ</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<header><h1>北浜マルシェ</h1></header><main><h2>出店者募集</h2><p>地域の品物を紹介します。</p><p><a href=\"#details\">詳細を見る</a></p><h2 id=\"details\">開催情報</h2><p>日曜日に開催します。</p></main><footer>北浜マルシェ事務局</footer>\n</body></html>\n"
    },
    {
      "path": "submit/p04/style.css",
      "content": "body { font-family: sans-serif; margin: 0; color: #222222; background: #ffffff; }\nheader, main, footer { padding: 18px; }\nh1 { background: #264653; color: #ffffff; padding: 12px; }\nmain h2 { color: #315b46; }\nmain a { color: #174c8c; text-decoration: underline; }\nmain a:focus { color: #923b19; }\nfooter { background: #eeeeee; }\n"
    }
  ],
  "P05": [
    {
      "path": "submit/p05/css/style.css",
      "content": "body { margin: 0; font-family: sans-serif; }\n#wrap { width: 640px; min-height: 360px; margin: 24px auto; padding: 24px; box-sizing: border-box; background-color: #eaf4f7; }\nheader { padding: 12px; }\n#wrap { background-image: url(\"../images/coast-tile.png\"); background-repeat: repeat-x; background-position: left bottom; }\n"
    },
    {
      "path": "submit/p05/index.html",
      "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>海辺の案内所</title><link rel=\"stylesheet\" href=\"css/style.css\"></head><body>\n<div id=\"wrap\"><header><h1>海辺の案内所</h1></header><main><p>散策ルートをご案内します。</p></main></div>\n</body></html>\n"
    },
    {
      "path": "submit/p05/images/coast-tile.png",
      "assetId": "starter/images/coast-tile.png"
    }
  ],
  "P06": [
    {
      "path": "submit/p06/index.html",
      "content": "<!doctype html>\n<html lang=\"ja\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>まちの観察クラブ</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<header><p>まちの観察クラブ</p></header><main><h1>観察会のご案内</h1>\n<p>身近な自然を記録する活動です。</p>\n<h2>当日の流れ</h2>\n<ol><li>集合受付</li><li>観察と記録</li><li>振り返り</li></ol>\n<h2>持ち物</h2>\n<ul><li>筆記用具</li><li>飲み物</li><li>帽子</li></ul></main><footer>観察クラブ</footer>\n</body></html>\n"
    },
    {
      "path": "submit/p06/style.css",
      "content": "body { font-family: sans-serif; color: #24313a; background: #f7f8f9; }\nmain { padding: 16px; }\n"
    }
  ]
};
