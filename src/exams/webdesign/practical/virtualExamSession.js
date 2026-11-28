import { createVirtualFileSystem } from '../../../components/practical/virtualFileSystem.js';

export const examModes = Object.freeze({practice: Object.freeze({count:1, seconds:720}), mock: Object.freeze({count:5, seconds:3600})});
export function createExamSession(mode, tasks, chosen, now) {
  const config = examModes[mode];
  const ids = new Set(chosen);
  if (!config || !Number.isFinite(now) || ids.size !== config.count || chosen.length !== config.count || new Set(tasks.map(t=>t.id)).size !== tasks.length) throw Error('Invalid exam selection');
  const selected = tasks.filter(t => ids.has(t.id));
  if (selected.length !== config.count) throw Error('Unknown task');
  return Object.freeze({mode, tasks:Object.freeze(selected), files:Object.freeze(Object.fromEntries(selected.map(t=>[t.id,createVirtualFileSystem(t.starterFiles)]))), deadline:now+config.seconds*1000, reason:null});
}
export function remainingTime(session, now) {return Math.max(0,Math.ceil((session.deadline-now)/1000));}
export function updateExamFiles(session, id, next, now) {
  if(session.reason || now>=session.deadline || !Object.hasOwn(session.files,id)) return session;
  return Object.freeze({...session,files:Object.freeze({...session.files,[id]:next})});
}
export function freezeExam(session, now) {
  if(session.reason)return session;
  return Object.freeze({...session,reason:now>=session.deadline?'time_limit':'manual'});
}
export async function gradeExam(session, grade, signal) {
  if(!session.reason)throw Error('Submit before scoring');
  const rows=[];
  for(const task of session.tasks){
    if(signal?.aborted)throw Error('Scoring cancelled');
    const result=await grade(task,session.files[task.id],{signal});
    if(signal?.aborted)throw Error('Scoring cancelled');
    if(!Number.isFinite(result.score)||result.score<0||result.score>100||result.maxScore!==100||!Array.isArray(result.results))throw Error('Invalid scoring result');
    rows.push({taskId:task.id,title:task.title,...result});
  }
  const score=rows.reduce((n,r)=>n+r.score,0), maxScore=rows.length*100;
  return {reason:session.reason,score,maxScore,percentage:Math.round(score/maxScore*100),rows};
}
