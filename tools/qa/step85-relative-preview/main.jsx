import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import VirtualFileManager from '../../../src/components/practical/VirtualFileManager.jsx';
import VirtualPreview from '../../../src/components/practical/VirtualPreview.jsx';
import { createVirtualFileSystem } from '../../../src/components/practical/virtualFileSystem.js';
const starter = [
  {path:'index.html',language:'html',editable:true,content:'<!doctype html>\n<html><head><link rel="stylesheet" href="css/site.css"></head><body><h1>工房サイト</h1><p class="sample">背景画像確認</p><a href="pages/guide.htm">見学案内</a></body></html>'},
  {path:'pages/guide.htm',language:'html',editable:true,content:'<link rel="stylesheet" href="../css/site.css"><h1>見学案内</h1><a href="../index.html">戻る</a>'},
  {path:'css/site.css',language:'css',editable:true,content:'h1 { color: #246b45; }\n.sample { background: #eee url(../images/tile.png) repeat; padding: 20px; }'},
  {path:'images/tile.png',language:'image',editable:false,content:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAOklEQVR4nGOMmpbHwMDQFFXGgAqYsIrWLetivPPhCaYoVAemaFNUGRNWURQdyKIICTRRqASmKAMDAwDzVRkd1rjiYwAAAABJRU5ErkJggg=='},
];
function Demo(){const [state,setState]=useState(()=>createVirtualFileSystem(starter));const [version,setVersion]=useState(0);return <main><h1>STEP85-04：相対パスプレビュー QA</h1><p>初期状態では緑色の見出し。CSSの移動で参照が壊れ、HTMLのhrefを修正すると復元されます。</p><button onClick={()=>{setState(createVirtualFileSystem(starter));setVersion(v=>v+1);}}>初期状態に戻す</button><VirtualFileManager key={'manager'+version} state={state} onStateChange={setState}/><VirtualPreview key={'preview'+version} state={state} starterFiles={starter} entryFile="index.html"/></main>}
if(import.meta.env.DEV)createRoot(document.getElementById('root')).render(<Demo/>);
