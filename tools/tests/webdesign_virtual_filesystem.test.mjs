import test from 'node:test';
import assert from 'node:assert/strict';
import { createVirtualFileSystem as init, createDirectory as mkdir, createTextFile as create,
  writeTextFile as write, copyFile as copy, moveEntry as move, deleteEntry as del,
  toFileContents as contents, validateVirtualPath as validate } from '../../src/components/practical/virtualFileSystem.js';
const starter = () => init([{path:'home.htm',language:'html',editable:true,content:'<a href="guide.htm">guide</a>'},
  {path:'guide.htm',language:'html',editable:true,content:'guide'},
  {path:'layout.css',language:'css',editable:true,content:'body {}'},
  {path:'notes.txt',language:'text',editable:false,content:'notes'}]);
test('starter and implicit parent directories, explicit empty folder', () => {
  let s=init([{path:'a/b/index.html',language:'html',editable:true,content:'x'}]);
  s=mkdir(s,'empty'); assert.equal(s.a.kind,'directory'); assert.equal(s['a/b'].kind,'directory');
  assert.deepEqual(contents(s),{'a/b/index.html':'x'}); assert.equal(s.empty.kind,'directory');
});
test('P01 submission: create folders, move/rename, repair links, exclude notes', () => {
  const original=starter(); let s=mkdir(original,'submit'); s=mkdir(s,'submit/p01');
  s=mkdir(s,'submit/p01/css'); s=mkdir(s,'submit/p01/pages');
  s=move(s,'home.htm','submit/p01/index.html'); s=move(s,'guide.htm','submit/p01/pages/guide.html');
  s=move(s,'layout.css','submit/p01/css/site.css');
  assert.match(s['submit/p01/index.html'].content,/guide\.htm/);
  s=write(s,'submit/p01/index.html','<link rel="stylesheet" href="css/site.css"><a href="pages/guide.html">guide</a>');
  s=write(s,'submit/p01/pages/guide.html','<link rel="stylesheet" href="../css/site.css"><a href="../index.html">home</a>');
  assert.deepEqual(Object.keys(contents(s)).filter(p=>p.startsWith('submit/')).sort(),['submit/p01/css/site.css','submit/p01/index.html','submit/p01/pages/guide.html']);
  assert.equal(s['notes.txt'].content,'notes'); assert.ok(original['home.htm']); assert.ok(!original.submit);
});
test('file creation and immutable write',()=>{const a=create(starter(),'new.html'); const b=write(a,'new.html','hello');assert.equal(a['new.html'].content,'');assert.equal(b['new.html'].content,'hello');assert.ok(Object.isFrozen(b));});
test('copy keeps original and later edit is independent',()=>{const a=copy(starter(),'home.htm','copy.html');const b=write(a,'copy.html','new');assert.notEqual(b['home.htm'].content,b['copy.html'].content);});
test('directory move relocates descendants and empty folders',()=>{let s=mkdir(starter(),'a');s=mkdir(s,'a/empty');s=create(s,'a/f.css','x');s=move(s,'a','b');assert.equal(s['b/f.css'].content,'x');assert.ok(s['b/empty']);assert.ok(!s.a);});
test('nonempty folder delete requires explicit recursive flag',()=>{let s=mkdir(starter(),'a');s=create(s,'a/f.css');assert.throws(()=>del(s,'a'));assert.ok(!del(s,'a',{recursive:true})['a/f.css']);});
test('path traversal, absolute URLs, unsafe names rejected',()=>{for(const p of ['../a','/a','a/../b','a//b','a\\b','https://x','a/%2e%2e','a?x','__proto__/x','a/constructor','a/.','a/',''])assert.throws(()=>validate(p),p);});
test('collisions and missing/non-directory parents fail without changes',()=>{const s=starter();for(const fn of [()=>create(s,'home.htm'),()=>mkdir(s,'home.htm'),()=>create(s,'missing/f.css'),()=>create(s,'home.htm/f.css'),()=>move(s,'home.htm','guide.htm'),()=>copy(s,'home.htm','guide.htm')])assert.throws(fn);assert.equal(Object.keys(s).length,4);});
test('folder cannot be moved into own subtree',()=>{let s=mkdir(starter(),'a');s=mkdir(s,'a/b');assert.throws(()=>move(s,'a','a/b/c'));});
test('read-only asset provenance survives copy and move, edits blocked',()=>{let s=init([{path:'assets/p.png',language:'image',editable:false,content:'data:image/png;base64,AAAA'}]);s=copy(s,'assets/p.png','copy.png');s=move(s,'assets/p.png','moved.png');assert.equal(s['moved.png'].assetId,'assets/p.png');assert.equal(s['copy.png'].content,s['moved.png'].content);assert.throws(()=>write(s,'moved.png','x'));assert.throws(()=>move(s,'moved.png','moved.jpg'));assert.throws(()=>create(s,'fake.png'));});
test('unsupported extension and invalid content rejected',()=>{const s=starter();assert.throws(()=>create(s,'script.js'));assert.throws(()=>create(s,'x.html',null));assert.throws(()=>move(s,'home.htm','x.exe'));assert.throws(()=>write(s,'notes.txt','x'));});
test('duplicate starter paths and path kind conflicts rejected',()=>{const f={path:'a.html',language:'html',editable:true,content:''};assert.throws(()=>init([f,f]));assert.throws(()=>init([f,{...f,path:'a.html/b.html'}]));});
test('capacity and length limits enforced',()=>{let s=init([]);for(let i=0;i<256;i++)s=mkdir(s,`f${i}`);assert.throws(()=>mkdir(s,'overflow'));assert.throws(()=>validate('x'.repeat(81)));assert.throws(()=>create(init([]),'x.html','x'.repeat(3000001)));});
test('independent sessions and missing paths',()=>{const a=starter(), b=starter();assert.notEqual(write(a,'home.htm','x')['home.htm'].content,b['home.htm'].content);assert.throws(()=>del(a,'missing'));assert.throws(()=>move(a,'missing','x.html'));});
