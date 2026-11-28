import {scoreVirtualSubmission, validateRubric} from './virtualScoring.js';
import {scoreRenderedLayout, validateLayoutRubric} from './layoutScoring.js';
import {createVirtualFileSystem,validateVirtualPath} from './virtualFileSystem.js';
import {resolveStylesheet} from './virtualPreview.js';
const custom=new Set(['directories','preserveMarkup','sameFile','navPreserve','sequence','noText']);
const within=(root,p)=>typeof p==='string'&&(p===root||p.startsWith(root+'/'));
const norm=s=>s.trim().replace(/\s+/g,' ');
function fragment(doc,content){const t=doc.createElement('template');t.innerHTML=content;return t.content;}
function signature(e){return [e.localName,[...e.attributes].map(a=>[a.name,a.value]).sort((a,b)=>a[0].localeCompare(b[0])),[...e.childNodes].flatMap(n=>n.nodeType===1?[signature(n)]:n.nodeType===3&&norm(n.textContent)?[norm(n.textContent)]:[])];}
function content(state,path){return state[path]?.kind==='file'?state[path].content:null;}
// The existing structural engine insists on a 100-point rubric. Use temporary
// positive weights to validate/obtain boolean checks, then restore original weights.
function structuralRubric(task){const checks=task.checks.filter(c=>!custom.has(c.type));return {root:task.target,checks:checks.map((c,i)=>({...c,points:i===0?101-checks.length:1}))};}
export function validateIntegratedTask(task){
 if(!task||task.reviewStatus!=='pending_review'||task.timeLimitSeconds!==720||!Array.isArray(task.checks)||!Array.isArray(task.layouts)||!Array.isArray(task.starterFiles)||!Array.isArray(task.requirements))throw Error('Invalid integrated task');
 validateVirtualPath(task.target);const state=createVirtualFileSystem(task.starterFiles);if(!state[task.entryFile])throw Error('Missing entry');
 const rub=structuralRubric(task);validateRubric(rub);
 const ids=new Set();let total=0;
 for(const c of [...task.checks,...task.layouts.flatMap(l=>l.checks)]){if(!c.id||ids.has(c.id)||!Number.isInteger(c.points)||c.points<1||c.points>100)throw Error('Invalid points or ID');ids.add(c.id);total+=c.points;}
 for(const c of task.checks.filter(c=>custom.has(c.type))){if(c.type==='directories'){if(!Array.isArray(c.paths)||!c.paths.length||c.paths.some(p=>!within(task.target,validateVirtualPath(p))))throw Error('Invalid directories');}else{if(!within(task.target,validateVirtualPath(c.path)))throw Error('Invalid path');if(c.source&&!task.starterFiles.some(f=>f.path===c.source))throw Error('Unknown source');}}
 for(const l of task.layouts){validateLayoutRubric(l);if(!within(task.target,l.page)||l.checks.some(c=>c.target&&!within(task.target,c.target)))throw Error('Layout outside submission');}
 if(total!==100)throw Error('Integrated rubric must total 100');return task;
}
function customCheck(c,task,state,doc){
 if(c.type==='directories')return c.paths.every(p=>state[p]?.kind==='directory');
 const value=content(state,c.path);if(value===null)return false;
 const original=task.starterFiles.find(f=>f.path===c.source)?.content;
 if(c.type==='sameFile')return value===original;
 const parsed=fragment(doc,value),originalDom=original===undefined?null:fragment(doc,original);
 if(c.type==='preserveMarkup')return c.selectors.every(s=>{const a=[...parsed.querySelectorAll(s)],b=[...originalDom.querySelectorAll(s)];return a.length>0&&JSON.stringify(a.map(signature))===JSON.stringify(b.map(signature));});
 if(c.type==='navPreserve')return JSON.stringify([...parsed.querySelectorAll('nav a')].map(e=>norm(e.textContent)))===JSON.stringify(c.labels)&&JSON.stringify([...parsed.querySelectorAll('main p')].map(signature))===JSON.stringify([...originalDom.querySelectorAll('main p')].map(signature))&&[...parsed.querySelectorAll('link[rel="stylesheet"]')].some(e=>resolveStylesheet(state,c.path,e.getAttribute('href'))?.path===c.target);
 const matches=parsed.querySelectorAll(c.selector);if(matches.length!==1)return false;const el=matches[0];
 if(c.type==='sequence')return JSON.stringify([...el.children].map(e=>e.localName))===JSON.stringify(c.expected);
 if(c.type==='noText')return !el.textContent.includes(c.expected);
 throw Error('Unsupported custom check');
}
export async function scoreIntegratedTask(task,state,{doc=globalThis.document,signal}={}){
 validateIntegratedTask(task);if(!doc)throw Error('Browser DOM required');if(signal?.aborted)throw Error('Scoring cancelled');
 const raw=scoreVirtualSubmission(structuralRubric(task),state,task.starterFiles,{document:doc,CSSStyleSheet:doc.defaultView.CSSStyleSheet});const flags=new Map(raw.results.map(r=>[r.id,r.pass]));
 const results=task.checks.map(c=>{const pass=custom.has(c.type)?customCheck(c,task,state,doc):flags.get(c.id);return {id:c.id,label:c.label,points:c.points,pass,earned:pass?c.points:0};});
 for(const l of task.layouts){const r=await scoreRenderedLayout(state,task.starterFiles,l,{doc,signal});results.push(...r.results);}
 if(signal?.aborted)throw Error('Scoring cancelled');return {score:results.reduce((s,r)=>s+r.earned,0),maxScore:100,results};
}
