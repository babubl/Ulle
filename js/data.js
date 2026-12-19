// Reads the topic text files. Format of each topic:
// # id | Title | classes | live figure
// > big idea     - Concept: explanation     = formula :: meaning     @ worked example :: answer
// Full chapters live in <subject>-full.txt: + section, ~ paragraph, * step of a derivation, ?? exam-level question, $ summary
// ! common slip     ? question | right option | wrong | wrong | wrong :: why
import {store,day} from './util.js';
const FULL={P:'physics-full'};const FILES={M:'maths',P:'physics',C:'chemistry',B:'biology',E:'general'};
export const TOPICS=[],BY={},Q={};let ready;
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.codePointAt(0))>>>0;return h};
function full(text){let t;for(const l of text.split('\n')){if(!l.trim())continue;const k=l.split(' ')[0],b=l.slice(k.length+1);
 if(k==='#'){t=BY[b.trim()];t.more=[];t.exs=[t.ex]}else if(k==='+')t.more.push([b,[]]);else if(k==='~')t.more.at(-1)[1].push(b);else if(k==='*'){const a=t.more.at(-1)[1];Array.isArray(a.at(-1))?a.at(-1).push(b):a.push([b])}
 else if(k==='@')t.exs.push(b.split(' :: '));else if(k==='$')t.recap=b;else if(k==='?'||k==='??'){question(b,t);if(k==='??')Q[t.qs.at(-1)].hard=1}}}
function question(b,t){const[a,w]=b.split(' :: '),[q,...o]=a.split(' | '),id=t.id+'.'+t.qs.length;let h=hash(id+q);const r=o[0],m=[...o];for(let i=3;i>0;i--){h=(h*1103515245+12345)>>>0;const j=(h>>>16)%(i+1);[m[i],m[j]]=[m[j],m[i]]}Q[id]={id,q,o:m,a:m.indexOf(r),why:w,t};t.qs.push(id)}
function parse(text,s){let t;for(const l of text.split('\n')){if(!l.trim())continue;const k=l[0],b=l.slice(2),[a,w]=b.split(' :: ');
 if(k==='#'){const[id,title,cls,fig]=b.split(' | ');t={id,title,cls:cls.trim().split(' ').map(Number),fig:fig?.trim(),s,points:[],keys:[],qs:[]};TOPICS.push(t);BY[id]=t}
 else if(k==='>')t.big=b;else if(k==='-'){const i=b.indexOf(': ');t.points.push([b.slice(0,i),b.slice(i+2)])}else if(k==='=')t.keys.push([a,w]);else if(k==='@')t.ex=[a,w];else if(k==='!')t.slip=b;
 else if(k==='?')question(b,t)}}
export const load=()=>ready??=Promise.all(Object.entries(FILES).map(async([s,f])=>{const r=await fetch(`content/en/${f}.txt`);if(!r.ok)throw Error(f);return[s,await r.text()]})).then(a=>a.forEach(([s,t])=>parse(t,s))).then(()=>Promise.all(Object.values(FULL).map(async f=>{const r=await fetch(`content/en/${f}.txt`);if(!r.ok)throw Error(f);full(await r.text())}))).catch(e=>{ready=null;throw e});
// ---------- what the student is preparing for
export const EXAMS={
 neet:{name:'NEET',subs:'PCB',mix:{P:45,C:45,B:90},min:180,note:'The full size matches recent NEET papers: 180 questions, +4 and −1. Check the official bulletin for your year.'},
 jee:{name:'JEE Main',subs:'PCM',mix:{P:25,C:25,M:25},min:180,note:'The full size matches recent JEE Main papers: 75 questions, +4 and −1. The real paper also has questions where you type a number. These are all multiple choice.'},
 board:{name:'Boards and CUET',subs:'MPCB',mix:{M:20,P:20,C:20,B:20},min:120,note:'A mixed test across all four subjects, +4 and −1.'},
 basic:{name:'Class 9 and 10 basics',subs:'MPCBE',max:10,mix:{M:25,P:15,C:15,B:15,E:5},min:75,note:'For state and general exams that ask school maths and science, +4 and −1.'}};
export const me={exam:store.get('exam',null),date:store.get('date',''),learnt:store.get('learnt',{}),cards:store.get('cards',{}),tests:store.get('tests',[]),
 save(...k){k.forEach(x=>store.set(x,this[x]))}};
export const mine=(ex=me.exam)=>{const e=EXAMS[ex];return e?TOPICS.filter(t=>e.subs.includes(t.s)&&(!e.max||t.cls.some(c=>c<=e.max))):TOPICS};
// Spaced practice: right answers come back after 1, 3, 7, 16 and 35 days. A wrong one comes back tomorrow.
const GAP=[1,3,7,16,35];
export function answer(id,ok){const c=me.cards[id]||{b:-1,r:0,w:0};c.b=ok?Math.min(4,c.b+1):0;ok?c.r++:c.w++;c.ok=ok?1:0;c.due=day()+GAP[c.b];me.cards[id]=c;me.save('cards')}
export const due=()=>Object.keys(me.cards).filter(i=>Q[i]&&me.cards[i].due<=day());
export const wrong=()=>Object.keys(me.cards).filter(i=>Q[i]&&!me.cards[i].ok);
export const strength=t=>{const a=t.qs.map(i=>me.cards[i]).filter(Boolean);return a.length?a.filter(c=>c.ok).length/t.qs.length:null};
export const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
