import SubmissionComparison from './SubmissionComparison.jsx';
import { useState } from 'react';
import VirtualFileManager from '../../../components/practical/VirtualFileManager.jsx';
import VirtualPreview from '../../../components/practical/VirtualPreview.jsx';
import { submissionState, checkContext } from '../../../components/practical/practicalReviewModel.js';
export default function SubmissionReview({task,files,row}) {
 const [full,setFull]=useState(false);
 const [open,setOpen]=useState(false);
 const submitted=submissionState(files,task.target), state=full?files:submitted;
 const missing=files[task.target]?.kind!=='directory';
 const entry=state[task.target+'/index.html']?task.target+'/index.html':undefined;
 return <section aria-label={`${task.id} 提出内容の確認`}>
   <details onToggle={e=>setOpen(e.currentTarget.open)}><summary>提出したフォルダ・コード・プレビューを確認</summary>
     <p>提出時点の内容です。閲覧専用で、得点は変わりません。</p>
     <p>指定提出先：<strong>{task.target}/</strong></p>
     {missing&&<p role="status">指定の提出フォルダがありません。作業フォルダ全体を表示して保存先を確認してください。</p>}
     <label><input type="checkbox" checked={full} onChange={e=>setFull(e.target.checked)}/> 支給ファイルを含む作業フォルダ全体を表示</label>
     {open&&<><VirtualFileManager key={String(full)} state={state} disabled friendly onStateChange={()=>{}} />
     <VirtualPreview key={'preview'+full} state={state} starterFiles={task.starterFiles} entryFile={entry}/></>}
     <p>{full?'作業フォルダ全体の表示です。':'提出フォルダ内だけでの表示です。' } 採点時の全条件を再現するものではありません。</p>
   </details>
   <details><summary>失点した項目と確認箇所（{row.results.filter(c=>!c.pass).length}件）</summary>
     <ol>{row.results.filter(c=>!c.pass).map(c=>{const d=checkContext(task,c.id);return <li key={c.id}><strong>{c.label}（{c.earned}/{c.points}点）</strong>{d&&<ul>{d.file&&<li>確認ファイル：{d.file}</li>}{d.selector&&<li>対象：{d.selector}</li>}{d.property&&<li>CSSプロパティ：{d.property}</li>}{d.target&&<li>必要な参照先：{d.target}</li>}{d.expected!==null&&<li>指定条件：{d.expected}</li>}{d.source&&<li>維持・使用する支給ファイル：{d.source}</li>}{d.entries&&<li>必要な構成：{d.entries.join('、')}</li>}</ul>}{typeof c.actual==='string'&&<p>採点時の計測値：{c.actual}</p>}</li>})}</ol>
     <p>構造・コードの判定は確認箇所を示します。個々の不合格の原因を自動で断定するものではありません。</p>
   </details>
   <SubmissionComparison task={task} files={files}/>
   <details><summary>元の作業指示</summary><ol>{task.requirements.map((r,i)=><li key={i}>{r}</li>)}</ol></details>
 </section>;
}
