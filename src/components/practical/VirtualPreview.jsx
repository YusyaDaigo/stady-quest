import { useEffect, useMemo, useRef, useState } from 'react';
import { buildVirtualPreview, htmlPaths, PREVIEW_MESSAGE } from './virtualPreview.js';

export default function VirtualPreview({ state, starterFiles, entryFile }) {
  const [selected, setSelected] = useState(entryFile);
  const frame = useRef(null);
  const pages = useMemo(() => htmlPaths(state), [state]);
  const page = pages.includes(selected) ? selected : pages.includes(entryFile) ? entryFile : pages[0];
  const preview = useMemo(() => page ? buildVirtualPreview(state, starterFiles, page) : null, [state, starterFiles, page]);
  useEffect(() => {
    function navigate(event) {
      if (event.source !== frame.current?.contentWindow || event.origin !== 'null' || event.data?.type !== PREVIEW_MESSAGE || event.data.token !== preview?.token || !pages.includes(event.data.path)) return;
      setSelected(event.data.path);
    }
    window.addEventListener('message', navigate);
    return () => window.removeEventListener('message', navigate);
  }, [preview, pages]);
  if (!preview) return <p>表示できるHTMLファイルがありません。</p>;
  return <section aria-label="仮想プレビュー" style={{minWidth:0,textAlign:'left'}}>
    <h3>プレビュー</h3><label>表示ページ <select aria-label="表示ページ" value={page} onChange={e=>setSelected(e.target.value)}>{pages.map(p=><option key={p}>{p}</option>)}</select></label>
    <iframe ref={frame} title="仮想HTMLプレビュー" sandbox="allow-scripts" referrerPolicy="no-referrer" srcDoc={preview.html} style={{display:'block',width:'100%',minHeight:340,border:'1px solid #888',background:'white',marginTop:8}} />
    {preview.missing.length>0 && <details><summary>参照できないファイル（{preview.missing.length}件）</summary><ul>{preview.missing.map((m,i)=><li key={i}>{m}</li>)}</ul></details>}
    <p>支給された画像と仮想フォルダ内のHTML・CSSのみ対応しています。</p>
  </section>;
}
