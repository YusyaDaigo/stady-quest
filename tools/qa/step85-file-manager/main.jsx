import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import VirtualFileManager from '../../../src/components/practical/VirtualFileManager.jsx';
import { createVirtualFileSystem } from '../../../src/components/practical/virtualFileSystem.js';
const starter = [
  { path: 'home.htm', language: 'html', editable: true, content: '<!doctype html>\n<html lang="ja">\n<head><link rel="stylesheet" href="layout.css"></head>\n<body><h1>操作確認</h1><a href="guide.htm">案内</a></body>\n</html>' },
  { path: 'guide.htm', language: 'html', editable: true, content: '<h1>案内</h1><a href="home.htm">戻る</a>' },
  { path: 'layout.css', language: 'css', editable: true, content: 'body { color: #333; }' },
  { path: 'notes.txt', language: 'txt', editable: true, content: '操作確認用メモ' },
];
function Demo() {
  const [state, setState] = useState(() => createVirtualFileSystem(starter));
  const [version, setVersion] = useState(0);
  return <main><h1>STEP85-03：ファイル管理 UI 確認</h1><p>独立した開発用画面です。正式課題・採点・プレビューには接続していません。</p><button onClick={() => { setState(createVirtualFileSystem(starter)); setVersion(v => v + 1); }}>初期状態に戻す</button><VirtualFileManager key={version} state={state} onStateChange={setState} /><h3>現在のパス（QA用）</h3><pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(Object.keys(state).sort(), null, 2)}</pre></main>;
}
if (import.meta.env.DEV) createRoot(document.getElementById('root')).render(<Demo />);
