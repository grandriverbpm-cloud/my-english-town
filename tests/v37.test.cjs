const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const load=n=>fs.readFileSync(path.join(root,n),'utf8');
class El {
 constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.style={};this.hidden=false;this.disabled=false;this.classList={add:()=>{},remove:()=>{}};this.textContent='';}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this.children=[...nodes];}
 setAttribute(){} close(){} showModal(){} scrollIntoView(){}
 querySelector(sel){return this.children.find(e=>e.className===sel.slice(1))}
 querySelectorAll(sel){return this.children.filter(e=>e.tagName===sel.toUpperCase())}
 getContext(){return null}
}
function boot(seed=null,gameSrc=load('game.js')){
 const elements=new Map(),storage=new Map();
 if(seed)storage.set('myEnglishTownV1',JSON.stringify(seed));
 const ctx=vm.createContext({document:{getElementById:id=>{if(!elements.has(id))elements.set(id,new El());return elements.get(id)},createElement:t=>new El(t)},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},window:{},navigator:{},location:{protocol:'file:'},setTimeout:()=>1,clearTimeout(){},console});
 vm.runInContext(load('data.js')+'\n'+load('art.js')+'\n'+load('question-art.js')+'\n'+gameSrc,ctx);
 const e=x=>vm.runInContext(x,ctx); const json=x=>JSON.parse(JSON.stringify(e(x)));
 return {e,json,storage};
}
const {e,json,storage}=boot();
const report=json(`(()=>{
 const ids=lessons.flatMap(l=>l.questions.map(q=>q.id));
 const core=lessons.flatMap(l=>l.questions.filter(q=>!q.expanded)),expanded=lessons.flatMap(l=>l.questions.filter(q=>q.expanded));
 return {lessons:lessons.length,core:core.length,expanded:expanded.length,uniqueIds:new Set(ids).size,duplicateNew:expanded.filter(q=>core.some(c=>c.en.toLowerCase()===q.en.toLowerCase())).map(x=>x.en),
 targets:[0,4,5].map(t=>{const all=lessons[t].questions,modeLists=Array.from({length:5},(_,m)=>orderedQuestions(t,m,false)),rev=Array.from({length:4},(_,round)=>orderedQuestions(t,0,true,round));return {topic:lessons[t].name,total:all.length,uniqueArt:new Set(all.map(visualSignature)).size,uniqueEn:new Set(all.map(q=>q.en)).size,each:modeLists.map(a=>[a.length,new Set(a.map(x=>x.id)).size,a.filter(x=>x.expanded).length]),cover:new Set(modeLists.flat().map(x=>x.id)).size,reviewCover:new Set(rev.flat().map(x=>x.id)).size,reviewStarts:rev.map(a=>a[0].id)}})};
})()`);
console.log(JSON.stringify(report,null,2));
assert.equal(report.lessons,40);assert.equal(report.core,800);assert.equal(report.expanded,45);assert.equal(report.uniqueIds,845);assert.deepEqual(report.duplicateNew,[]);
for(const r of report.targets){assert.equal(r.total,35);assert.equal(r.uniqueArt,35);assert.equal(r.uniqueEn,35);assert.equal(r.cover,35);assert.equal(r.reviewCover,35);for(const a of r.each)assert.deepEqual(a,[20,20,10]);assert.ok(new Set(r.reviewStarts).size>=3)}
const assets=json('[0,4,5].flatMap(t=>lessons[t].questions).map(q=>questionArt[pictureKey(q)])');
for(const [file,x,y,w,h] of assets){assert.ok(x>=0&&x<w&&y>=0&&y<h);assert.ok(fs.existsSync(path.join(root,file)),file);assert.equal(fs.readFileSync(path.join(root,file)).subarray(8,12).toString(),'WEBP')}
console.log('All 105 target questions have valid art tiles and existing WebP assets.');
// Test picture choices over every target question, all modes and review rounds.
for(const t of [0,4,5])for(let round=0;round<3;round++)for(let i=0;i<35;i++){
 e(`t=${t};q=lessons[t].questions[${i}];previousPictures=[]`);
 assert.equal(e("new Set([q,...optionPool('picture')].map(visualSignature)).size"),3);
}
// Execute a complete mode via actual game code; bypass audio-only wait in simulated DOM.
e('start(0,0)');const completed=[];
for(let i=0;i<20;i++){
 const id=e('q.id');completed.push(id);
 assert.equal(e("new Set($('choices').children.map(el=>visualSignature(lessons[t].questions.find(x=>x.id===Number(el.dataset.id))))).size"),3);
 e("choose(q,$('choices').children.find(el=>Number(el.dataset.id)===q.id))");
 assert.equal(e('s.pending.id'),id);
 e("$('next').disabled=false;$('next').onclick()");
}
assert.equal(new Set(completed).size,20);assert.equal(e("s.progress['0:0']"),20);assert.equal(e('s.coins'),100);assert.equal(e('s.total'),20);assert.equal(e('unlocked(0,1)'),true);
const refreshed=boot(JSON.parse(storage.get('myEnglishTownV1')));assert.equal(refreshed.e('s.coins'),100);assert.equal(refreshed.e("s.progress['0:0']"),20);
console.log('Completed 20-question stage: 100 coins, mode 2 unlocked, persisted save verified.');
const old={coins:475,built:[0,1,4,5],progress:{'0:0':7,'4:0':20,'4:1':5,'1:0':3},rate:.72,showText:true,latest:{t:0,m:0},total:35,pending:{key:'0:0',id:7},houseLevels:{0:3,1:2,4:1,5:4},contentVersion:'3.6',legacyPrefix:{'1:0':2}};
const legacy=boot(old),after=legacy.json('s');
for(const k of Object.keys(old).filter(k=>k!=='contentVersion'))assert.deepEqual(after[k],old[k],k);
assert.equal(after.contentVersion,'3.7');assert.equal(after.sceneLegacyPrefix['0:0'],8);assert.equal(after.sceneLegacyPrefix['4:1'],5);
assert.deepEqual(legacy.json('orderedQuestions(0,0,false).slice(0,8).map(x=>x.id)'),[0,1,2,3,4,5,6,7]);
assert.deepEqual(legacy.json('orderedQuestions(4,1,false).slice(0,5).map(x=>x.id)'),[80,81,82,83,84]);
assert.equal(legacy.e("orderedQuestions(1,0,false).slice(0,5).map(x=>x.id).join(',')"),'20,21,25,26,27');
legacy.e("$('continue').onclick()");assert.equal(legacy.e('q.id'),7);assert.equal(legacy.e('locked'),true);assert.equal(legacy.e("$('next').disabled"),false);
legacy.e("$('next').onclick()");assert.equal(legacy.e('s.coins'),480);assert.equal(legacy.e("s.progress['0:0']"),8);assert.equal(legacy.e('s.total'),36);
const nextId=legacy.e('q.id');assert.equal(legacy.e('q.expanded'),true);
const reloaded=boot(JSON.parse(legacy.storage.get('myEnglishTownV1')));reloaded.e("$('continue').onclick()");assert.equal(reloaded.e('q.id'),nextId);assert.equal(reloaded.e('s.coins'),480);
for(const [topic,mode] of [[4,1],[5,0]]){reloaded.e(`start(${topic},${mode})`);assert.equal(reloaded.e('q.expanded'),true);assert.equal(reloaded.e("$('choices').children.length"),3)}
// Migration across all possible 0..20 completed positions, including pending.
for(const topic of [0,4,5])for(let n=0;n<=20;n++)for(const pending of [false,true]){
 const v=boot({...old,progress:{[topic+':0']:n},pending:pending&&n<20?{key:topic+':0',id:topic*20+n}:null});
 const order=v.json(`orderedQuestions(${topic},0,false).map(x=>x.id)`);
 assert.equal(order.length,20);assert.equal(new Set(order).size,20);
 const pre=n+(pending&&n<20?1:0);assert.deepEqual(order.slice(0,pre),Array.from({length:pre},(_,i)=>topic*20+i));
}
console.log('V3.6 migration verified across 126 saved-progress cases (including pending), preferences, houses and coins unchanged; reload stable.');
