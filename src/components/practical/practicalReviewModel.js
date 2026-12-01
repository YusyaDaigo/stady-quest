import { validateVirtualPath } from './virtualFileSystem.js';
import { parentPath } from './fileManagerModel.js';
export function folderOptions(state) { return ['', ...Object.keys(state).filter(p=>state[p].kind==='directory').sort()]; }
export function destinationPath(state, folder, name) {
  if(folder!=='' && (!Object.hasOwn(state,folder)||state[folder].kind!=='directory')) throw Error('Parent is not a directory');
  if(typeof name!=='string'||!name||name.includes('/'))throw Error('Name must not contain a slash');
  return validateVirtualPath(folder?`${folder}/${name}`:name);
}
export function selectedFolder(state, selected) {return state[selected]?.kind==='directory'?selected:state[selected]?parentPath(selected):'';}
// Include ancestor directory entries for tree rendering; never synthesize a missing submission.
export function submissionState(state, target) {
  if(state[target]?.kind!=='directory')return Object.freeze({});
  return Object.freeze(Object.fromEntries(Object.entries(state).filter(([p,item])=>p===target||p.startsWith(target+'/')||(target.startsWith(p+'/')&&item.kind==='directory'))));
}
export function checkContext(task,id) {
  const layout=task.layouts.find(l=>l.checks.some(c=>c.id===id));
  const c=task.checks.find(c=>c.id===id)||layout?.checks.find(c=>c.id===id);
  if(!c)return null;
  const expected=c.type==='noText'?`含めない文字：${c.expected}`:c.expected!==undefined?Array.isArray(c.expected)?c.expected.join(' → '):String(c.expected):null;
  return {file:c.path??layout?.page??null,selector:c.selector??null,property:c.property??null,target:c.target??null,expected,source:c.source??c.assetId??null,entries:c.entries??c.paths??null};
}
