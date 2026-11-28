import { validateVirtualPath } from './virtualFileSystem.js';
import { resolveVirtualReference, resolveHtmlLink, resolveStylesheet, resolveImage } from './virtualPreview.js';
const own = (o,k) => Object.hasOwn(o,k);
const file = (state,path) => own(state,path) && state[path].kind === 'file';
const text = s => String(s).trim().replace(/\s+/g,' ');
const same = (a,b) => a.length===b.length && a.every((x,i)=>x===b[i]);
const types = new Set(['file','directory','exactTree','asset','htmlText','htmlAttribute','htmlAbsent','htmlList','htmlLink','stylesheet','cssProperty','cssImage']);
const browserTypes = new Set(['htmlText','htmlAttribute','htmlAbsent','htmlList','htmlLink','stylesheet','cssProperty','cssImage']);
function within(root,path){return path===root || path.startsWith(root+'/');}
// Invalid rubric is a developer error, not a zero-point learner submission.
export function validateRubric(rubric){
  if (!rubric || !Array.isArray(rubric.checks) || !rubric.checks.length) throw new Error('Invalid rubric');
  const root=validateVirtualPath(rubric.root), ids=new Set(); let max=0;
  for(const c of rubric.checks){
    if(!c || typeof c.id!=='string' || !c.id || ids.has(c.id) || typeof c.label!=='string' || !c.label || !types.has(c.type) || !Number.isSafeInteger(c.points) || c.points<=0) throw new Error('Invalid check');
    ids.add(c.id); max+=c.points;
    if(c.type==='exactTree'){
      if(!Array.isArray(c.entries)||new Set(c.entries).size!==c.entries.length||c.entries.some(p=>validateVirtualPath(p)===root||!within(root,p))) throw new Error('Invalid exact tree');
    }else if(!within(root,validateVirtualPath(c.path))) throw new Error('Check outside submission');
    if(['htmlLink','stylesheet','cssImage'].includes(c.type)&&!within(root,validateVirtualPath(c.target))) throw new Error('Target outside submission');
    if(['htmlText','htmlAttribute','htmlAbsent','htmlList','htmlLink','cssProperty','cssImage'].includes(c.type)&& (typeof c.selector!=='string'||!c.selector.trim())) throw new Error('Invalid selector');
    if(c.type==='asset') validateVirtualPath(c.assetId);
    if(c.type==='htmlAttribute' && (typeof c.attribute!=='string'||!c.attribute)) throw new Error('Invalid attribute');
    if(['htmlText','htmlAttribute','cssProperty'].includes(c.type)&&typeof c.expected!=='string') throw new Error('Invalid expected value');
    if(c.type==='htmlList' && (!Array.isArray(c.expected)||!c.expected.every(x=>typeof x==='string'))) throw new Error('Invalid list');
    if(c.type==='cssProperty' && (typeof c.property!=='string'||!c.property.trim())) throw new Error('Invalid property');
  }
  if(max!==100) throw new Error('Rubric must total 100 points');
  return rubric;
}
function tree(state,root){return Object.keys(state).filter(p=>p.startsWith(root+'/')).sort();}
function assetMatches(state,starter,c){const item=state[c.path];return Boolean(file(state,c.path)&&item.assetId===c.assetId&&resolveImage(state,starter,c.path,'/'+c.path));}
// HTML parsed in an inert template. Learner markup never mounted in the parent.
function dom(state,path,doc){if(!file(state,path)||!/\.html?$/i.test(path))return null;const t=doc.createElement('template');t.innerHTML=state[path].content;return t.content;}
function cssRule(state,c,Sheet){if(!file(state,c.path)||!/\.css$/i.test(c.path))return null;const source=state[c.path].content;
  // Same supported subset as preview. Constructed sheet is never attached.
  if(source.includes('\\')||/@import\b/i.test(source)||/data:/i.test(source.replace(/[\u0000-\u0020\u007f]/g,'')))return null;
  const sheet=new Sheet();sheet.replaceSync(source);let value='',important=false;
  const property=c.type==='cssImage'?'background-image':c.property;
  for(const rule of sheet.cssRules){if(rule.type!==1 || !rule.selectorText.split(',').map(s=>s.trim()).includes(c.selector.trim()))continue;
    const v=rule.style.getPropertyValue(property), imp=rule.style.getPropertyPriority(property)==='important';
    if(v && (!important||imp)){value=v;important=imp;}}
  return value||null;
}
function normalized(doc,property,value){if(!value)return null;const el=doc.createElement('div');el.style.setProperty(property,value);let v=el.style.getPropertyValue(property);if(!v)return null;
  return v.trim().replace(/(^|[\s(,])0(?:\.0+)?(?:px|em|rem|vh|vw)(?=$|[\s),])/g,(m,p)=>p+'0');}
function browserCheck(state,starter,c,doc,Sheet){
  if(c.type==='cssProperty'||c.type==='cssImage'){
    const actual=cssRule(state,c,Sheet);if(!actual)return false;
    if(c.type==='cssProperty'){const a=normalized(doc,c.property,actual),b=normalized(doc,c.property,c.expected);return a!==null&&a===b;}
    const m=actual.match(/^url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)$/i);const href=m&&(m[1]??m[2]??m[3]).trim();
    return Boolean(href&&resolveVirtualReference(c.path,href)===c.target&&resolveImage(state,starter,c.path,href));
  }
  const fragment=dom(state,c.path,doc);if(!fragment)return false;
  if(c.type==='stylesheet')return [...fragment.querySelectorAll('link[href]')].some(e=>(e.getAttribute('rel')||'').toLowerCase().split(/\s+/).includes('stylesheet')&&resolveStylesheet(state,c.path,e.getAttribute('href'))?.path===c.target);
  const elements=[...fragment.querySelectorAll(c.selector)];
  if(c.type==='htmlAbsent')return elements.length===0;
  if(c.type==='htmlLink')return elements.length>0&&elements.every(e=>e.localName==='a'&&resolveHtmlLink(state,c.path,e.getAttribute('href'))===c.target);
  if(c.type==='htmlList')return elements.length===1&&['ol','ul'].includes(elements[0].localName)&&[...elements[0].children].every(e=>e.localName==='li')&&same([...elements[0].children].map(e=>text(e.textContent)),c.expected.map(text));
  if(!elements.length)return false;
  if(c.type==='htmlText')return elements.every(e=>text(e.textContent)===text(c.expected));
  if(c.type==='htmlAttribute')return elements.every(e=>e.getAttribute(c.attribute)===c.expected);
  throw new Error('Unknown browser check');
}
// Each independent check receives either all its points or zero; no hidden full-score override.
// Missing browser runtime is an error, not a failed learner check.
export function scoreVirtualSubmission(rubric,state,starter=[],env={}){
  validateRubric(rubric);
  const doc=env.document??globalThis.document, Sheet=env.CSSStyleSheet??globalThis.CSSStyleSheet;
  if(rubric.checks.some(c=>browserTypes.has(c.type))&&!doc)throw new Error('Browser DOM required');
  if(rubric.checks.some(c=>c.type==='cssProperty'||c.type==='cssImage')&&!Sheet)throw new Error('Browser CSSOM required');
  const results=rubric.checks.map(c=>{
    let pass=false;
    switch(c.type){
      case 'file':pass=file(state,c.path);break;
      case 'directory':pass=own(state,c.path)&&state[c.path].kind==='directory';break;
      case 'exactTree':pass=own(state,rubric.root)&&state[rubric.root].kind==='directory'&&same(tree(state,rubric.root),[...c.entries].sort());break;
      case 'asset':pass=assetMatches(state,starter,c);break;
      default:pass=browserCheck(state,starter,c,doc,Sheet);
    }
    return {id:c.id,label:c.label,pass,earned:pass?c.points:0,points:c.points};
  });
  return {score:results.reduce((s,r)=>s+r.earned,0),maxScore:100,results};
}
