export const starter = [
 {path:'submit/p01/index.html',language:'html',editable:true,content:'<!doctype html><html><head><link rel="stylesheet" href="css/site.css"></head><body><h1>工房サイト</h1><p class="sample">背景画像確認</p><a href="pages/guide.html">見学案内</a></body></html>'},
 {path:'submit/p01/pages/guide.html',language:'html',editable:true,content:'<link rel="stylesheet" href="../css/site.css"><h1>見学案内</h1><a href="../index.html">戻る</a>'},
 {path:'submit/p01/css/site.css',language:'css',editable:true,content:'h1 { color: #246b45; } .sample { background: url(../images/tile.png) repeat-x; }'},
 {path:'submit/p01/images/tile.png',language:'image',editable:false,content:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAOklEQVR4nGOMmpbHwMDQFFXGgAqYsIrWLetivPPhCaYoVAemaFNUGRNWURQdyKIICTRRqASmKAMDAwDzVRkd1rjiYwAAAABJRU5ErkJggg=='},
];
const root='submit/p01', index=root+'/index.html', guide=root+'/pages/guide.html', css=root+'/css/site.css', image=root+'/images/tile.png';
export const rubric={root,checks:[
 {id:'folder',label:'提出フォルダ',type:'directory',path:root,points:5},
 ...[index,guide,css].map((path,i)=>({id:'file'+i,label:'指定ファイル '+path.split('/').at(-1),type:'file',path,points:5})),
 {id:'tree',label:'不要ファイルなし・提出構成',type:'exactTree',entries:[index,guide,css,image,root+'/pages',root+'/css',root+'/images'],points:10},
 {id:'sheet1',label:'トップのCSS参照',type:'stylesheet',path:index,target:css,points:10},
 {id:'sheet2',label:'案内のCSS参照',type:'stylesheet',path:guide,target:css,points:10},
 {id:'link1',label:'案内へのリンク',type:'htmlLink',path:index,selector:'a',target:guide,points:10},
 {id:'link2',label:'トップへのリンク',type:'htmlLink',path:guide,selector:'a',target:index,points:10},
 {id:'heading',label:'トップの見出し',type:'htmlText',path:index,selector:'h1',expected:'工房サイト',points:10},
 {id:'color',label:'見出しの色指定',type:'cssProperty',path:css,selector:'h1',property:'color',expected:'rgb(36, 107, 69)',points:10},
 {id:'asset',label:'支給画像の保持',type:'asset',path:image,assetId:image,points:5},
 {id:'background',label:'背景画像の参照',type:'cssImage',path:css,selector:'.sample',target:image,points:5},
]};
