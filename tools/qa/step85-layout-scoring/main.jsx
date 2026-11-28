import {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import VirtualFileManager from '../../../src/components/practical/VirtualFileManager.jsx';
import VirtualPreview from '../../../src/components/practical/VirtualPreview.jsx';
import {createVirtualFileSystem} from '../../../src/components/practical/virtualFileSystem.js';
import {scoreRenderedLayout} from '../../../src/components/practical/layoutScoring.js';
import {starter,desktop,mobile,page} from '../../../src/components/practical/layoutDemo.js';
function Demo(){
 const [state,setState]=useState(()=>createVirtualFileSystem(starter));const [result,setResult]=useState(null);const [error,setError]=useState('');const [busy,setBusy]=useState(false);const [version,setVersion]=useState(0);const active=useRef(null);
 useEffect(()=>()=>active.current?.abort(),[]);
 function change(s){active.current?.abort();active.current=null;setState(s);setResult(null);setError('');setBusy(false);}
 async function grade(){active.current?.abort();const ctrl=new AbortController();active.current=ctrl;setBusy(true);setError('');setResult(null);try{const a=await scoreRenderedLayout(state,starter,desktop,{signal:ctrl.signal});const b=await scoreRenderedLayout(state,starter,mobile,{signal:ctrl.signal});if(active.current===ctrl)setResult({score:a.score+b.score,maxScore:a.maxScore+b.maxScore,results:[...a.results,...b.results]});}catch(e){if(active.current===ctrl)setError(e.message);}finally{if(active.current===ctrl){active.current=null;setBusy(false);}}}
 return <main><h1>STEP85-05B 実測採点 QA</h1><p>正解済みサンプル。採点幅は960px・375pxに固定しています。</p><button onClick={()=>{change(createVirtualFileSystem(starter));setVersion(v=>v+1);}}>初期状態に戻す</button>{' '}<button disabled={busy} onClick={grade}>{busy?'採点中…':'採点する'}</button>{error&&<p role="alert">採点エラー：{error}</p>}{result&&<section aria-live="polite"><h2>{result.score} / {result.maxScore} 点</h2><ul>{result.results.map(r=><li key={r.id}>{r.pass?'PASS':'FAIL'} {r.label}：{r.earned}/{r.points}（{r.actual}）</li>)}</ul></section>}<VirtualFileManager key={'m'+version} state={state} onStateChange={change}/><VirtualPreview key={'p'+version} state={state} starterFiles={starter} entryFile={page}/></main>;
}
if(import.meta.env.DEV)createRoot(document.getElementById('root')).render(<Demo/>);
