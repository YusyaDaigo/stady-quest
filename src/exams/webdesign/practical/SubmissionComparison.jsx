import { useState, useMemo } from 'react';
import VirtualPreview from '../../../components/practical/VirtualPreview.jsx';
import { submissionState } from '../../../components/practical/practicalReviewModel.js';
import { compareSubmission, comparisonPages } from '../../../components/practical/submissionComparison.js';
const labels={same:'一致',different:'内容が異なる',missing:'未提出',extra:'模範例にない',type:'種類が異なる'};
const columns={display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%, 300px),1fr))',gap:12};
const codeStyle={whiteSpace:'pre-wrap',overflowWrap:'anywhere',maxHeight:360,overflow:'auto',padding:10,border:'1px solid #888',fontFamily:'monospace',textAlign:'left'};
function CodeSide({title,item}){return <div style={{minWidth:0}}><h4>{title}</h4>{!item?<p>ファイル・フォルダがありません。</p>:item.kind==='directory'?<p>フォルダ</p>:item.assetId?<p>支給画像：{item.assetId}</p>:<pre style={codeStyle} aria-label={title+' コード'}>{item.content}</pre>}</div>;}
function Comparison({task,files,reference}){
 const rows=useMemo(()=>compareSubmission(files,reference,task.target),[files,reference,task.target]);
 const a=useMemo(()=>submissionState(files,task.target),[files,task.target]);
 const b=useMemo(()=>submissionState(reference,task.target),[reference,task.target]);
 const pages=comparisonPages(rows);
 const [path,setPath]=useState(rows.find(r=>r.path===task.target+'/index.html')?.path??rows[0]?.path??'');
 const [page,setPage]=useState(pages.includes(task.target+'/index.html')?task.target+'/index.html':pages[0]??'');
 const row=rows.find(r=>r.path===path);
 return <div><p>模範解答は正解例の一つです。コードが異なっていても採点条件を満たす場合があります。ここでの一致・不一致は採点ではありません。</p>
 <h4>提出構成の比較</h4><ul aria-label="提出構成の差分">{rows.map(r=><li key={r.path}><button type="button" aria-pressed={r.path===path} onClick={()=>setPath(r.path)}>{r.path}：{labels[r.status]}</button></li>)}</ul>
 <label>比較ファイル <select aria-label="比較ファイル" value={path} onChange={e=>setPath(e.target.value)}>{rows.map(r=><option key={r.path} value={r.path}>{r.path}</option>)}</select></label>
 {row&&<div style={columns}><CodeSide title="自分の提出" item={row.left}/><CodeSide title="模範解答" item={row.right}/></div>}
 <h4>完成表示の比較</h4><label>比較ページ <select aria-label="比較ページ" value={page} onChange={e=>setPage(e.target.value)}>{pages.map(p=><option key={p}>{p}</option>)}</select></label>
 <div style={columns}>{[['自分の提出',a],['模範解答',b]].map(([title,state])=><section key={title} aria-label={title+' 表示'} style={{minWidth:0}}><h4>{title}</h4>{page&&state[page]?.kind==='file'?<VirtualPreview key={page} state={state} starterFiles={task.starterFiles} entryFile={page}/>:<p>比較対象のHTMLがありません。</p>}</section>)}</div><p>比較ページの選択で左右の初期ページを揃えます。ページ内のリンク遷移は左右独立です。表示幅は画面に依存し、採点時の固定幅とは異なります。</p></div>;
}
export default function SubmissionComparison({task,files}){
 const [reference,setReference]=useState(null);const [loading,setLoading]=useState(false);const [error,setError]=useState('');
 async function load(){
  if(reference||loading)return;
  if(!((import.meta.env.PROD&&import.meta.env.MODE==='production')||(import.meta.env.DEV&&import.meta.env.MODE==='webdesign-review')))return;
  setLoading(true);setError('');
  try{const {makeSolutionState}=await import('../../../../tools/qa/step85-task-integration/solutionState.js');setReference(makeSolutionState(task));}
  catch(e){setError('模範解答を読み込めませんでした。');}finally{setLoading(false);}
 }
 if(!((import.meta.env.PROD&&import.meta.env.MODE==='production')||(import.meta.env.DEV&&import.meta.env.MODE==='webdesign-review')))return null;
 return <details onToggle={e=>{if(e.currentTarget.open)void load();}}><summary>模範解答・完成見本と比較</summary>{loading&&<p role="status">読み込み中…</p>}{error&&<p role="alert">{error}<button onClick={load}>再読み込み</button></p>}{reference&&<Comparison task={task} files={files} reference={reference}/>}</details>;
}
