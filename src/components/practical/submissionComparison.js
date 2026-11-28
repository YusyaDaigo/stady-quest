import { submissionState } from './practicalReviewModel.js';
// Compare only the required submission tree. Never mutate either snapshot.
export function compareSubmission(actual, reference, target) {
  const a=submissionState(actual,target), b=submissionState(reference,target);
  const inside=p=>p===target||p.startsWith(target+'/');
  return Object.keys({...a,...b}).filter(inside).sort().map(path=>{
    const left=a[path],right=b[path];
    let status;
    if(!left)status='missing';
    else if(!right)status='extra';
    else if(left.kind!==right.kind)status='type';
    else if(left.kind==='directory')status='same';
    else status=left.content===right.content&&left.assetId===right.assetId?'same':'different';
    return {path,status,left:left??null,right:right??null};
  });
}
export function comparisonPages(rows){
  return rows.filter(r=>/\.html?$/i.test(r.path)&&(r.left?.kind==='file'||r.right?.kind==='file')).map(r=>r.path);
}
