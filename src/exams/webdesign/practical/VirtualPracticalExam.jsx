import SubmissionReview from './SubmissionReview.jsx';
import { useEffect, useRef, useState } from 'react';
import VirtualFileManager from '../../../components/practical/VirtualFileManager.jsx';
import VirtualPreview from '../../../components/practical/VirtualPreview.jsx';
import { scoreIntegratedTask } from '../../../components/practical/taskIntegration.js';
import { virtualTasks } from './virtualTasks.js';
import { examModes, createExamSession, remainingTime, updateExamFiles, freezeExam, gradeExam } from './virtualExamSession.js';

const container={width:'94%',maxWidth:1500,margin:'0 auto 60px',textAlign:'left'};
const buttons={display:'flex',gap:8,flexWrap:'wrap',margin:'12px 0'};
export default function VirtualPracticalExam({mode,onExit}) {
  const config=examModes[mode];
  const [chosen,setChosen]=useState([]);
  const [session,setSession]=useState(null);
  const current=useRef(null);
  const active=useRef(null);
  const [index,setIndex]=useState(0);
  const [seconds,setSeconds]=useState(config?.seconds??0);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [result,setResult]=useState(null);
  function store(next){current.current=next;setSession(next);}
  function start(){if(current.current||!config)return;const s=createExamSession(mode,virtualTasks,chosen,Date.now());setSeconds(config.seconds);setIndex(0);store(s);}
  async function submit(){
    if(active.current||!current.current)return;
    const s=freezeExam(current.current,Date.now());store(s);setSeconds(remainingTime(s,Date.now()));
    const controller=new AbortController();active.current=controller;setBusy(true);setError('');
    try {const r=await gradeExam(s,scoreIntegratedTask,controller.signal);if(active.current===controller)setResult(r);}
    catch(e){if(active.current===controller)setError(e.message||'採点に失敗しました。');}
    finally{if(active.current===controller){active.current=null;setBusy(false);}}
  }
  useEffect(()=>()=>{const c=active.current;active.current=null;c?.abort();},[]);
  // Absolute deadline: renders, tab switches and timer throttling cannot extend it.
  const deadline=session?.deadline;
  const frozen=Boolean(session?.reason);
  useEffect(()=>{
    if(deadline==null||frozen)return;
    function tick(){const s=current.current;if(!s||s.reason)return;const now=Date.now();setSeconds(remainingTime(s,now));if(now>=s.deadline)void submit();}
    tick();const timer=window.setInterval(tick,250);window.addEventListener('focus',tick);document.addEventListener('visibilitychange',tick);
    return()=>{window.clearInterval(timer);window.removeEventListener('focus',tick);document.removeEventListener('visibilitychange',tick);};
  // submit uses current/active refs and stable state setters, not rendered session data.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[deadline,frozen]);
  function edit(id,next){const s=current.current;if(!s||s.reason)return;const now=Date.now();if(now>=s.deadline){void submit();return;}const updated=updateExamFiles(s,id,next,now);if(updated!==s)store(updated);}
  function exit(){if(current.current&&!result&&!window.confirm('試験を終了すると、今回の作業内容は失われます。終了しますか？'))return;const c=active.current;active.current=null;c?.abort();onExit();}
  function toggle(id){setChosen(old=>mode==='practice'?[id]:old.includes(id)?old.filter(x=>x!==id):old.length<config.count?[...old,id]:old);}
  if(!config)return <section><p>不明な実技モードです。</p><button onClick={onExit}>戻る</button></section>;
  const heading=`ウェブデザイン技能検定3級 実技 ${mode==='practice'?'練習':'模試'}`;
  if(!session)return <main style={container}><h2>{heading}</h2><p role="status">{import.meta.env.DEV ? '内部レビュー版：一般公開用とは別の開発環境です。' : 'Study QUEST独自の練習課題です。公式試験問題ではありません。'} Study QUEST独自の配点です。</p><h3>6課題から{config.count}課題を選択</h3><p>制限時間 {config.seconds/60}分。開始後はタイマーを停止できません。</p><details><summary>開始前にファイル操作の方法を確認</summary><ol><li>フォルダを選択し、ファイル作成またはフォルダ作成を押す。</li><li>保存先フォルダを選択し、名前だけを入力する。ファイル名は拡張子まで入力する。</li><li>支給ファイルを選び「コピー」または「切り取り」、移動先フォルダを選んで「貼り付け」。切り取り元は貼り付け成功時に移動する。</li><li>必要な名前変更やHTML・CSSの相対パス修正を行い、指定の提出先を確認する。</li></ol><p>ここで説明を確認してもタイマーは開始しません。</p></details><div role="group" aria-label="実技課題の選択" style={{display:'grid',gap:12}}>{virtualTasks.map(t=><label key={t.id} style={{display:'flex',gap:12,border:'1px solid #888',padding:12,borderRadius:8}}><input type={mode==='practice'?'radio':'checkbox'} name="virtual-practical-task" checked={chosen.includes(t.id)} disabled={mode==='mock'&&!chosen.includes(t.id)&&chosen.length>=config.count} onChange={()=>toggle(t.id)}/><span>{t.id}：{t.title}（{t.skill}）</span></label>)}</div><p>選択中：{chosen.length} / {config.count}</p><div style={buttons}><button disabled={chosen.length!==config.count} onClick={start}>{mode==='practice'?'選択した課題で練習を開始':'選択した5課題で模試を開始'}</button><button onClick={exit}>実技メニューへ戻る</button></div></main>;
  if(result)return <main style={container}><h2>{heading}｜結果発表</h2><p>Study QUEST独自の練習スコアです。公式の合否判定ではありません。</p>{result.reason==='time_limit'&&<p>時間切れのため自動提出しました。</p>}<h3>総合採点：{result.score} / {result.maxScore}点（{result.percentage}%）</h3>{result.rows.map(r=><section key={r.taskId} style={{border:'1px solid #888',borderRadius:8,padding:12,margin:'12px 0'}}><h3>{r.taskId} {r.title}：{r.score} / 100点</h3><ul>{r.results.map(c=><li key={c.id}>{c.pass?'○':'×'} {c.label}：{c.earned} / {c.points}点</li>)}</ul><SubmissionReview task={session.tasks.find(t=>t.id===r.taskId)} files={session.files[r.taskId]} row={r}/></section>)}<button onClick={exit}>実技メニューへ戻る</button></main>;
  const task=session.tasks[index], files=session.files[task.id];
  return <main style={container}><h2>{heading}</h2><p>{import.meta.env.DEV ? '内部レビュー版' : 'Study QUEST独自の実技課題'}</p><p role="timer">残り時間：{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,'0')}</p>{session.reason&&<p role="status">{session.reason==='time_limit'?'時間切れ・自動提出':'提出済み'}。編集は終了しました。</p>}{busy&&<p role="status">採点中…</p>}{error&&<p role="alert">採点エラー：{error}（提出内容は保持されています）</p>}<div style={buttons}>{session.tasks.length>1&&session.tasks.map((t,i)=><button key={t.id} aria-pressed={index===i} disabled={!!session.reason} onClick={()=>setIndex(i)}>{t.id}</button>)}<button disabled={busy||(!error&&!!session.reason)} onClick={()=>{if(session.reason||window.confirm('提出すると編集できなくなります。提出しますか？'))void submit();}}>{error?'同じ提出内容を再採点':mode==='mock'?'試験全体を提出':'課題を提出'}</button><button onClick={exit}>実技メニューへ戻る</button></div><h3>{task.id}：{task.title}（{index+1}/{session.tasks.length}）</h3><p>支給ファイル：starter/　提出先：{task.target}/</p><ol>{task.requirements.map((r,i)=><li key={i}>{r}</li>)}</ol><VirtualFileManager key={'m'+task.id} state={files} friendly disabled={!!session.reason} onStateChange={s=>edit(task.id,s)}/><VirtualPreview key={'p'+task.id} state={files} starterFiles={task.starterFiles} entryFile={files[task.target+'/index.html']?task.target+'/index.html':task.entryFile}/></main>;
}
