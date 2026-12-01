import { useId, useState } from 'react';
import { applyFileAction, listTree, suggestedFolder } from './fileManagerModel.js';
import { folderOptions, destinationPath, selectedFolder } from './practicalReviewModel.js';

const labels = { file: 'ファイル作成', folder: 'フォルダ作成', rename: '名前変更', move: '移動', copy: 'コピー', delete: '削除' };
const errors = {
  'Invalid virtual path': '半角英数字・記号（_ . -）の相対パスを指定してください。',
  'Entry does not exist': '対象または親フォルダが存在しません。',
  'Destination already exists': '同じパスが既に存在します。',
  'Parent is not a directory': '親はフォルダでなければなりません。',
  'Too many entries': 'ファイル・フォルダ数の上限に達しました。',
  'Invalid file content': 'ファイル内容が上限を超えています。',
  'Unsupported editable file type': '作成可能な形式は HTML・HTM・CSS・TXT です。',
  'Unsupported destination file type': '移動先または変更後の拡張子に対応していません。',
  'File is read-only': '読み取り専用のファイルです。',
  'Only files can be copied': 'コピーできるのはファイルのみです。',
  'Cannot move folder into itself': 'フォルダを自身の中に移動できません。',
  'Directory is not empty': '配下の削除を明示的に許可してください。',
  'Name must not contain a slash': '名前のみを入力してください。移動には「移動」を使用します。',
};
const buttonStyle = { padding: '6px 10px', fontSize: '13px', whiteSpace: 'normal' };
const inputStyle = { width: '100%', boxSizing: 'border-box', padding: 8, fontSize: 16 };

// Parent owns the complete VFS state (including empty folders). No OS files or network.
// Remount with a task-specific key when switching tasks.
export default function VirtualFileManager({ state, onStateChange, disabled = false, friendly = false }) {
  const id = useId();
  const [selectedPath, setSelectedPath] = useState('');
  const [action, setAction] = useState(null);
  const [value, setValue] = useState('');
  const [recursive, setRecursive] = useState(false);
  const [error, setError] = useState('');
  const [folder, setFolder] = useState('');
  const [clipboard, setClipboard] = useState(null);
  const [notice, setNotice] = useState('');
  const selected = Object.hasOwn(state, selectedPath) ? selectedPath : '';
  const item = selected ? state[selected] : null;
  const rows = listTree(state);
  const hasDescendants = item?.kind === 'directory' && rows.some(row => row.path.startsWith(selected + '/'));
  const clear = () => { setAction(null); setValue(''); setRecursive(false); setError(''); };
  function select(path) { setSelectedPath(path); clear(); }
  function begin(next) {
    setError(''); setRecursive(false); setAction(next);
    setFolder(selectedFolder(state, selected));
    if(friendly){setValue(['rename','move','copy'].includes(next)?selected.split('/').at(-1):'');return;}
    setValue(next === 'rename' ? selected.split('/').at(-1) : ['file', 'folder'].includes(next) ? suggestedFolder(state, selected) : '');
  }
  function run(next, argument, allowRecursive = false) {
    if (disabled) return;
    try {
      const result = applyFileAction(state, selected, next, argument, allowRecursive);
      onStateChange(result.state);
      setSelectedPath(result.selected);
      clear();
    } catch (err) {
      setError(errors[err.message] || '操作できませんでした。入力内容を確認してください。');
    }
  }
  function executeForm(){
    try {run(action,friendly&&['file','folder','copy','move'].includes(action)?destinationPath(state,folder,value):value,recursive);}
    catch(err){setError(errors[err.message]||'操作できませんでした。');}
  }
  function paste(){
    if(disabled||!clipboard||state[clipboard.path]!==clipboard.item)return;
    try {
      const target=destinationPath(state,selectedFolder(state,selected),clipboard.path.split('/').at(-1));
      if(target===clipboard.path)throw Error('Destination already exists');
      const r=applyFileAction(state,clipboard.path,clipboard.action,target);
      onStateChange(r.state);setSelectedPath(r.selected);clear();setNotice(`貼り付け先：${target}`);
      if(clipboard.action==='move')setClipboard(null);
    }catch(err){setError(errors[err.message]||'貼り付けできませんでした。');}
  }
  return (
    <section aria-label="仮想ファイル管理" style={{ textAlign: 'left', minWidth: 0 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
        <section style={{ border: '1px solid #888', padding: 12, borderRadius: 8, minWidth: 0 }}>
          <h3>ファイル・フォルダ</h3>
          {(!friendly || !disabled) && <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
            {Object.entries(labels).map(([key, label]) => <button type="button" key={key} style={buttonStyle}
              disabled={disabled || (!item && !['file', 'folder'].includes(key)) || (key === 'copy' && item?.kind !== 'file')}
              onClick={() => begin(key)}>{friendly&&key==='copy'?'別名コピー':label}</button>)}
            {friendly && <><button type="button" disabled={!item||disabled||item.kind!=='file'} onClick={()=>{clear();setClipboard({path:selected,item,action:'copy'});setNotice(`コピーを準備：${selected}`);}}>コピー</button><button type="button" disabled={!item||disabled} onClick={()=>{clear();setClipboard({path:selected,item,action:'move'});setNotice(`切り取り：${selected}`);}}>切り取り</button><button type="button" disabled={disabled||!clipboard||state[clipboard.path]!==clipboard.item} onClick={paste}>貼り付け</button></>}
          </div>}
          {friendly&&!disabled&&<><p>保存先を選んで名前を入力。コピー・切り取り後は移動先フォルダを選択し「貼り付け」。元のファイルが変更された場合は再度コピーしてください。</p><p>選択中の保存先：{selectedFolder(state,selected)||'作業フォルダ /'}</p>{notice&&<p role="status">{notice}</p>}</>}
          <div aria-label="ファイル一覧" style={{ maxHeight: 420, overflow: 'auto', display: 'grid', gap: 4 }}>
            <button type="button" aria-pressed={!selected} onClick={() => select('')} style={{ ...buttonStyle, textAlign: 'left' }}>作業フォルダ /</button>
            {rows.map(row => <button type="button" key={row.path} title={row.path} aria-label={row.path} aria-pressed={selected === row.path} onClick={() => select(row.path)}
              style={{ ...buttonStyle, textAlign: 'left', paddingLeft: 8 + Math.min(row.depth, 10) * 16, overflowWrap: 'anywhere', border: selected === row.path ? '2px solid currentColor' : '1px solid #888' }}>
              {row.kind === 'directory' ? '📁 ' : '📄 '}{row.name}{row.kind === 'file' && !row.editable ? '（読取専用）' : ''}
            </button>)}
          </div>
          {action && <form onSubmit={event => { event.preventDefault(); executeForm(); }} style={{ marginTop: 16, display: 'grid', gap: 8 }}>
            <strong>{labels[action]}</strong>
            {action === 'delete' ? <>
              <p style={{ overflowWrap: 'anywhere' }}>「{selected}」を削除しますか？</p>
              {hasDescendants && <label><input type="checkbox" checked={recursive} onChange={event => setRecursive(event.target.checked)} /> 配下の全ファイル・フォルダも削除する</label>}
            </> : <>
              {friendly&&action!=='rename'&&<label>保存先フォルダ <select aria-label="保存先フォルダ" value={folder} onChange={e=>setFolder(e.target.value)}>{folderOptions(state).map(p=><option key={p} value={p}>{p||'作業フォルダ /'}</option>)}</select></label>}
              <label htmlFor={id}>{friendly||action==='rename'?'名前（ファイルは拡張子まで）':'作業フォルダからの相対パス'}</label>
              <input id={id} style={inputStyle} value={value} onChange={event => setValue(event.target.value)} placeholder={friendly||action === 'rename' ? (action==='folder'?'css':'index.html') : 'submit/p01/index.html'} required />
              {!friendly&&action !== 'rename' && <small>親フォルダは先に作成してください。先頭の / は不要です。</small>}
            </>}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="submit" disabled={disabled || (action === 'delete' && hasDescendants && !recursive)}>{action === 'delete' ? '削除を確定' : '実行'}</button>
              <button type="button" onClick={clear}>キャンセル</button>
            </div>
          </form>}
          {error && <p role="alert" style={{ overflowWrap: 'anywhere' }}>{error}</p>}
        </section>
        <section style={{ minWidth: 0 }}>
          <h3 style={{ overflowWrap: 'anywhere' }}>{selected || 'ファイルを選択してください'}</h3>
          {item?.kind === 'file' && item.editable ? <textarea aria-label={`${selected} editor`} spellCheck={false} readOnly={disabled} value={item.content}
            onChange={event => run('write', event.target.value)} style={{ width: '100%', boxSizing: 'border-box', minHeight: 360, resize: 'vertical', padding: 12, fontFamily: 'monospace', fontSize: 16 }} />
            : item?.kind === 'file' ? <p>読み取り専用ファイルです。内容の変更はできません。</p>
            : <p>{disabled?'左側で閲覧するファイルを選択してください。':'左側でファイルを選択するか、新規作成してください。'}</p>}
          <p>移動・名前変更後のHTML/CSSの相対パスは自動修正されません。</p>
        </section>
      </div>
    </section>
  );
}
