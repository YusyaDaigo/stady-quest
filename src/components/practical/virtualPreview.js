import { validateVirtualPath } from './virtualFileSystem.js';

const MIME = { png: 'png', jpg: 'jpeg', jpeg: 'jpeg', webp: 'webp', gif: 'gif', avif: 'avif' };
const ext = path => path.split('.').at(-1).toLowerCase();
const own = (obj, key) => Object.hasOwn(obj, key);
export function resolveVirtualReference(from, href) {
  try { validateVirtualPath(from); } catch { return null; }
  if (typeof href !== 'string' || href.length > 2048 || /[\\\u0000-\u001f\u007f]/.test(href)) return null;
  href = href.trim();
  if (!href || href.startsWith('#') || href.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(href)) return null;
  const raw = href.split(/[?#]/, 1)[0];
  if (!raw || raw.endsWith('/')) return null;
  const parts = raw.startsWith('/') ? [] : from.split('/').slice(0, -1);
  for (const segment of raw.replace(/^\//, '').split('/')) {
    if (segment === '.') continue;
    if (segment === '..') { if (!parts.length) return null; parts.pop(); }
    else if (segment) parts.push(segment);
    else return null;
  }
  try { return validateVirtualPath(parts.join('/')); } catch { return null; }
}
function fileAt(state, path) { return path && own(state, path) && state[path].kind === 'file' ? state[path] : null; }
export function htmlPaths(state) { return Object.keys(state).filter(p => fileAt(state,p) && /\.html?$/i.test(p)).sort(); }
export function resolveHtmlLink(state, from, href) {
  const path = resolveVirtualReference(from, href);
  return fileAt(state,path) && /\.html?$/i.test(path) ? path : null;
}
export function resolveStylesheet(state, from, href) {
  const path = resolveVirtualReference(from, href);
  const file = fileAt(state,path);
  return file && ext(path) === 'css' && typeof file.content === 'string' ? {path, content:file.content} : null;
}
export function resolveImage(state, starterFiles, from, href) {
  const path = resolveVirtualReference(from, href), item = fileAt(state,path);
  if (!item || item.editable !== false || !item.assetId || !own(MIME,ext(path))) return null;
  const asset = starterFiles.find(f => f.path === item.assetId && f.language === 'image' && f.editable === false);
  const mime = MIME[ext(path)];
  if (!asset || asset.content !== item.content || MIME[ext(asset.path)] !== mime || typeof item.content !== 'string' || item.content.length > 2800000) return null;
  return new RegExp(`^data:image/${mime};base64,[A-Za-z0-9+/]+={0,2}$`,'i').test(item.content) ? item.content : null;
}
// Supports ordinary url(...) references used in the tasks. CSP independently denies network.
export function rewriteCssImages(css, state, starterFiles, sourcePath) {
  return css.replace(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/gi,
    (_,a,b,c) => `url("${resolveImage(state,starterFiles,sourcePath,(a??b??c??'').trim()) || 'data:,'}")`);
}
const TAGS = new Set('a abbr article aside b blockquote br caption cite code dd del details div dl dt em figcaption figure footer h1 h2 h3 h4 h5 h6 header hr i img kbd li main mark nav ol p pre q s samp section small span strong sub summary sup table tbody td th thead tfoot time tr u ul var wbr'.split(' '));
const ATTRS = new Set('id class title lang dir alt width height colspan rowspan scope start reversed value datetime open'.split(' '));
export const PREVIEW_MESSAGE = 'studyquest-virtual-preview-link';
// Only trusted constant script is allowed to execute. User scripts and active HTML are omitted.
const BRIDGE = `document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var p=a.getAttribute('data-sq-path');if(p){e.preventDefault();parent.postMessage({type:'${PREVIEW_MESSAGE}',path:p,token:document.documentElement.getAttribute('data-sq-token')},'*');}else if(!(a.getAttribute('href')||'').startsWith('#')){e.preventDefault();}},true);`;
export function buildVirtualPreview(state, starterFiles, page, doc = globalThis.document) {
  if (!doc || !htmlPaths(state).includes(page)) throw new Error('Preview page unavailable');
  const token = Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)), n=>n.toString(16).padStart(2,'0')).join('');
  const template = doc.createElement('template'); // Inert: never mount original learner markup.
  template.innerHTML = state[page].content;
  const output = doc.createElement('template');
  const styles = [];
  const missing = [];
  const cssText = (css,source) => {
    // Reject learner-supplied data URLs and CSS escapes (which could disguise URLs).
    // Normal CSS url() is rewritten only after this check. No @import support.
    if (css.includes('\\') || /data:/i.test(css.replace(/[\u0000-\u0020\u007f]/g,'')) || /@import\b/i.test(css)) {
      missing.push(`CSS: unsupported syntax (${source})`); return '';
    }
    return rewriteCssImages(css,state,starterFiles,source).replaceAll('<','\\3c ');
  };
  function visit(node, parent) {
    if (node.nodeType === 3) { parent.append(output.content.ownerDocument.createTextNode(node.textContent)); return; }
    if (node.nodeType !== 1 || node.namespaceURI !== 'http://www.w3.org/1999/xhtml') return;
    const tag = node.localName;
    if (tag === 'link' && (node.getAttribute('rel')||'').toLowerCase().split(/\s+/).includes('stylesheet')) {
      const href = node.getAttribute('href') || '';
      const sheet = resolveStylesheet(state,page,href);
      if (sheet) styles.push(cssText(sheet.content,sheet.path)); else missing.push(`CSS: ${href}`);
      return;
    }
    if (tag === 'style') { styles.push(cssText(node.textContent,page)); return; }
    if (!TAGS.has(tag)) return;
    const el = output.content.ownerDocument.createElement(tag);
    for (const attr of node.attributes) {
      if (ATTRS.has(attr.name)) el.setAttribute(attr.name,attr.value);
      else if (attr.name === 'style') el.setAttribute('style',cssText(attr.value,page));
    }
    if (tag === 'a') {
      const href = node.getAttribute('href') || '';
      const target = resolveHtmlLink(state,page,href);
      if (target) { el.setAttribute('href','#'); el.setAttribute('data-sq-path',target); }
      else if (/^#[A-Za-z0-9_.:-]*$/.test(href)) el.setAttribute('href',href);
      else if (href) missing.push(`LINK: ${href}`);
    }
    if (tag === 'img') {
      const href = node.getAttribute('src') || '';
      const value = resolveImage(state,starterFiles,page,href);
      el.setAttribute('src',value || 'data:,');
      if (!value) missing.push(`IMAGE: ${href}`);
    }
    for (const child of node.childNodes) visit(child,el);
    parent.append(el);
  }
  for (const node of template.content.childNodes) visit(node,output.content);
  const policy = `default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'nonce-${token}'; connect-src 'none'; font-src 'none'; media-src 'none'; form-action 'none'; object-src 'none'; base-uri 'none'; frame-src 'none'`;
  const html = `<!doctype html><html lang="ja" data-sq-token="${token}"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${policy}">${styles.map(css=>`<style>${css}</style>`).join('')}</head><body>${output.innerHTML}<script nonce="${token}">${BRIDGE}</script></body></html>`;
  return {html, token, missing};
}
