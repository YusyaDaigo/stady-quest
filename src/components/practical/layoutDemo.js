import {starter as previous} from './scoringDemo.js';
export const page='index.html';
export const css='css/site.css';
export const starter=[
 {path:page,language:'html',editable:true,content:'<!doctype html><html><head><link rel="stylesheet" href="css/site.css"></head><body><main class="panel"><h1>図書館サイト</h1><p class="banner">利用案内</p></main></body></html>'},
 {path:css,language:'css',editable:true,content:'body { margin: 0; }\n.panel { width: 600px; max-width: 100%; height: 240px; margin: 0 auto; background-color: #edf5ed; }\nh1 { color: #246b45; margin: 0; }\n.banner { height: 40px; background: url(../images/tile.png) repeat-x left top; }'},
 {...previous.find(f=>f.language==='image'),path:'images/tile.png'},
];
export const desktop={page,width:960,height:600,checks:[
 {id:'width',label:'パネル幅600px',type:'width',selector:'.panel',expected:600,points:20},
 {id:'height',label:'パネル高さ240px',type:'height',selector:'.panel',expected:240,points:10},
 {id:'center',label:'パネル中央配置',type:'centerX',selector:'.panel',points:20},
 {id:'color',label:'見出し文字色',type:'style',selector:'h1',property:'color',expected:'rgb(36, 107, 69)',points:10},
 {id:'background',label:'パネル背景色',type:'style',selector:'.panel',property:'background-color',expected:'rgb(237, 245, 237)',points:10},
 {id:'image',label:'支給背景画像',type:'backgroundImage',selector:'.banner',target:'images/tile.png',points:10},
 {id:'repeat',label:'横方向の反復',type:'style',selector:'.banner',property:'background-repeat',expected:'repeat-x',points:5},
 {id:'position',label:'背景画像の左上配置',type:'style',selector:'.banner',property:'background-position',expected:'0% 0%',points:5},
]};
export const mobile={page,width:375,height:600,checks:[{id:'overflow',label:'スマートフォン幅で横はみ出しなし',type:'noOverflowX',points:10}]};
