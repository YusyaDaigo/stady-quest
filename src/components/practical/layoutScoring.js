import { buildVirtualPreview, htmlPaths, resolveImage } from './virtualPreview.js';
import { validateVirtualPath } from './virtualFileSystem.js';

export const LAYOUT_MESSAGE = 'studyquest-layout-score-v1';
const PROPS = new Set(['color','background-color','background-repeat','background-position','text-align','display','margin-top','margin-bottom','margin','padding','min-height','text-decoration-line']);
const TYPES = new Set(['width','height','centerX','style','backgroundImage','noOverflowX']);
export function validateLayoutRubric(rubric) {
  if (!rubric || !/\.html?$/i.test(validateVirtualPath(rubric.page))) throw Error('Invalid layout page');
  for (const [n,min,max] of [['width',240,1920],['height',240,1200]]) {
    if (!Number.isInteger(rubric[n]) || rubric[n]<min || rubric[n]>max) throw Error('Invalid viewport '+n);
  }
  if (!Array.isArray(rubric.checks)||!rubric.checks.length||rubric.checks.length>40) throw Error('Invalid layout checks');
  const ids=new Set();
  for(const c of rubric.checks){
    if(!c||typeof c.id!=='string'||!c.id||ids.has(c.id)||typeof c.label!=='string'||!c.label||!TYPES.has(c.type)||!Number.isInteger(c.points)||c.points<1||c.points>100) throw Error('Invalid layout check');
    ids.add(c.id);
    if(c.type!=='noOverflowX'&&(typeof c.selector!=='string'||!c.selector.trim()||c.selector.length>200)) throw Error('Invalid selector');
    if(['width','height','centerX','noOverflowX'].includes(c.type)&&c.tolerance!==undefined&&(!Number.isFinite(c.tolerance)||c.tolerance<0||c.tolerance>20)) throw Error('Invalid tolerance');
    if(['width','height'].includes(c.type)&&(!Number.isFinite(c.expected)||c.expected<=0||c.expected>5000)) throw Error('Invalid dimension');
    if(c.type==='style'&&(!PROPS.has(c.property)||typeof c.expected!=='string'||!c.expected.trim()||c.expected.length>200)) throw Error('Invalid computed style');
    if(c.state!==undefined&&(c.type!=='style'||c.state!=='focus')) throw Error('Invalid style state');
    if(c.type==='centerX'&&c.container!==undefined&&(typeof c.container!=='string'||!c.container.trim()||c.container.length>200)) throw Error('Invalid container selector');
    if(c.type==='backgroundImage')validateVirtualPath(c.target);
  }
  return rubric;
}
export function summarizeLayout(rubric, measurements){
  validateLayoutRubric(rubric);
  if(!Array.isArray(measurements)||measurements.length!==rubric.checks.length)throw Error('Incomplete measurements');
  const results=rubric.checks.map((c,i)=>{
    const m=measurements[i];
    if(!m||m.id!==c.id||typeof m.pass!=='boolean'||typeof m.actual!=='string'||m.actual.length>250)throw Error('Invalid measurement');
    return {id:c.id,label:c.label,points:c.points,earned:m.pass?c.points:0,pass:m.pass,actual:m.actual};
  });
  return {score:results.reduce((n,r)=>n+r.earned,0),maxScore:results.reduce((n,r)=>n+r.points,0),results};
}
// Runs only in an opaque sandbox. No learner script or same-origin access.
function measure(checks,token,message){
  const start=()=>{
    const one=s=>{const list=document.querySelectorAll(s);return list.length===1?list[0]:null;};
    const visible=el=>{if(!el||!el.getClientRects().length)return false;const r=el.getBoundingClientRect();if(r.width<=0||r.height<=0)return false;for(let p=el;p;p=p.parentElement){const s=getComputedStyle(p);if(s.display==='none'||s.visibility!=='visible'||Number(s.opacity)===0)return false;}return true;};
    const round=n=>Math.round(n*100)/100;
    try{
      const results=checks.map(c=>{
        const result=(pass,actual)=>({id:c.id,pass,actual:String(actual).slice(0,250)});
        const tol=c.tolerance??1;
        if(c.type==='noOverflowX'){
          const root=document.documentElement, extra=Math.max(0,root.scrollWidth-root.clientWidth,document.body.scrollWidth-root.clientWidth);
          return result(extra<=tol,round(extra)+' px overflow');
        }
        const el=one(c.selector);if(!visible(el))return result(false,'missing, ambiguous or hidden');
        const r=el.getBoundingClientRect(), s=getComputedStyle(el);
        if(c.type==='width'||c.type==='height')return result(Math.abs(r[c.type]-c.expected)<=tol,round(r[c.type])+' px');
        if(c.type==='centerX'){
          const parent=c.container?one(c.container):null;
          if(c.container&&(!visible(parent)||!parent.contains(el)||parent===el))return result(false,'invalid container');
          const p=parent?parent.getBoundingClientRect():{left:0,width:document.documentElement.clientWidth};
          const delta=r.left+r.width/2-(p.left+p.width/2);
          return result(Math.abs(delta)<=tol,round(delta)+' px center offset');
        }
        if(c.type==='style'){
          if(c.state==='focus'){
            el.focus({preventScroll:true});
            if(document.activeElement!==el)return result(false,'focus unavailable');
            try{const actual=getComputedStyle(el).getPropertyValue(c.property).trim();return result(actual===c.expected.trim(),actual);}
            finally{el.blur();}
          }
          const actual=s.getPropertyValue(c.property).trim();
          return result(actual===c.expected.trim(),actual);
        }
        if(c.type==='backgroundImage'){
          const actual=s.backgroundImage;
          return result(Boolean(c.image)&&actual===`url("${c.image}")`,actual==='none'?'none':actual===`url("${c.image}")`?'specified image':'different image');
        }
        return result(false,'unsupported');
      });
      parent.postMessage({type:message,token,results},'*');
    }catch(e){parent.postMessage({type:message,token,error:'Layout measurement failed'},'*');}
  };
  addEventListener('load',()=>requestAnimationFrame(()=>requestAnimationFrame(start)),{once:true});
}
const safeJson=v=>JSON.stringify(v).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
export function buildLayoutMeasurement(state,starterFiles,rubric,doc=globalThis.document){
  validateLayoutRubric(rubric);
  const preview=buildVirtualPreview(state,starterFiles,rubric.page,doc);
  const checks=rubric.checks.map(c=>c.type==='backgroundImage'?{...c,image:resolveImage(state,starterFiles,rubric.page,'/'+c.target)}:c);
  const script=`(${measure.toString()})(${safeJson(checks)},${safeJson(preview.token)},${safeJson(LAYOUT_MESSAGE)});`;
  if(!preview.html.endsWith('</body></html>'))throw Error('Unexpected preview format');
  return {...preview,html:preview.html.slice(0,-14)+`<script nonce="${preview.token}">${script}</script></body></html>`};
}
export function scoreRenderedLayout(state,starterFiles,rubric,{doc=globalThis.document,signal,timeoutMs=5000}={}){
  validateLayoutRubric(rubric);
  if(signal?.aborted)return Promise.reject(Error('Layout scoring cancelled'));
  if(!htmlPaths(state).includes(rubric.page))return Promise.resolve(summarizeLayout(rubric,rubric.checks.map(c=>({id:c.id,pass:false,actual:'page missing'}))));
  const preview=buildLayoutMeasurement(state,starterFiles,rubric,doc), win=doc.defaultView;
  return new Promise((resolve,reject)=>{
    const frame=doc.createElement('iframe');let timer;
    frame.setAttribute('sandbox','allow-scripts');frame.referrerPolicy='no-referrer';frame.title='Layout measurement';frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;
    frame.style.cssText=`position:fixed;left:0;top:0;opacity:0;z-index:-1;width:${rubric.width}px;height:${rubric.height}px;border:0;pointer-events:none;`;
    const cleanup=()=>{win.clearTimeout(timer);win.removeEventListener('message',onMessage);signal?.removeEventListener('abort',onAbort);frame.remove();};
    const fail=e=>{cleanup();reject(e);};
    const onAbort=()=>fail(Error('Layout scoring cancelled'));
    const onMessage=e=>{
      if(e.source!==frame.contentWindow||e.origin!=='null'||e.data?.type!==LAYOUT_MESSAGE||e.data.token!==preview.token)return;
      try{if(e.data.error)throw Error(e.data.error);const score=summarizeLayout(rubric,e.data.results);cleanup();resolve(score);}catch(err){fail(err);}
    };
    win.addEventListener('message',onMessage);signal?.addEventListener('abort',onAbort,{once:true});
    timer=win.setTimeout(()=>fail(Error('Layout measurement timed out')),timeoutMs);
    try{frame.srcdoc=preview.html;doc.body.append(frame);}catch(e){fail(e);}
  });
}
