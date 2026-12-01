import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import VirtualFileManager from '../../../src/components/practical/VirtualFileManager.jsx';
import VirtualPreview from '../../../src/components/practical/VirtualPreview.jsx';
import {createVirtualFileSystem} from '../../../src/components/practical/virtualFileSystem.js';
import {scoreVirtualSubmission} from '../../../src/components/practical/virtualScoring.js';
import {starter,rubric} from '../../../src/components/practical/scoringDemo.js';
function Demo(){const [state,setState]=useState(()=>createVirtualFileSystem(starter));const [result,setResult]=useState(null);const [version,setVersion]=useState(0);const [error,setError]=useState('');
return <main><h1>STEP85-05 複合採点 QA</h1><p>開発用の正解済みサンプルです。編集後に再採点してください。正式課題ではありません。</p><button onClick={()=>{setState(createVirtualFileSystem(starter));setResult(null);setError('');setVersion(v=>v+1);}}>初期状態に戻す</button>{' '}<button onClick={()=>{try{setResult(scoreVirtualSubmission(rubric,state,starter));setError('');}catch(e){setResult(null);setError(e.message);}}}>採点する</button>{error&&<p role="alert">採点エラー：{error}</p>}{result&&<section aria-live="polite"><h2>{result.score} / {result.maxScore} 点</h2><ul>{result.results.map(r=><li key={r.id}>{r.pass?'PASS':'FAIL'} {r.label}：{r.earned}/{r.points}</li>)}</ul></section>}<VirtualFileManager key={'m'+version} state={state} onStateChange={s=>{setState(s);setResult(null);setError('');}}/><VirtualPreview key={'p'+version} state={state} starterFiles={starter} entryFile="submit/p01/index.html"/></main>}
if(import.meta.env.DEV)createRoot(document.getElementById('root')).render(<Demo/>);
