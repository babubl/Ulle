// Routing, progress, home page, chapter map and the lesson frame. Lessons live in js/lessons, words in content/.
import en from '../content/en.js';import {$,el,store,ON,NAME,tint} from './util.js';import {load,me,mine,due,EXAMS,TOPICS,Q} from './data.js';import * as pages from './pages.js';
const TXT={en},L=TXT[document.documentElement.lang]||en,ORDER=['circle','projectile','atom','digestion'];
let prog=store.get('progress',{});const P=id=>prog[id]??={t:[],q:{}};

// ---------- lesson
let live=null,id=null,token=0;
async function open(k){const my=++token;close();id=k;const d=L.lessons[k],s=$('lesson').style;s.setProperty('--k',`var(--${d.subject})`);s.setProperty('--kt',ON[d.subject]);
 $('crumb').textContent=d.name;$('lt').textContent=d.title;$('ll').textContent=d.lead;$('idea').replaceChildren(...d.idea.map(t=>el('p',{textContent:t})));
 $('key').replaceChildren(...d.key.map(([a,b])=>el('div',{},el('b',{textContent:a}),el('span',{textContent:b}))));$('mix').textContent=d.mix;$('book').textContent=d.book;
 const n=ORDER[(ORDER.indexOf(k)+1)%4];$('nextl').replaceChildren(el('a',{className:'btn',href:'#'+n,textContent:'Next: '+L.lessons[n].name}),...(k==='digestion'?[el('a',{className:'btn',href:'#body-digestive',textContent:'Explore the 3D body'})]:[]));
 tries();quiz();
 const api={lesson:d,top:()=>0,done(i){if(P(k).t.includes(i))return;P(k).t.push(i);store.set('progress',prog);tries(i)}};
 try{const m=await import(`./lessons/${k}.js`);if(my!==token)return;live=m.mount($('stage'),$('ctl'),api);window.live=live}catch(e){console.error(e);if(my===token)$('ctl').textContent='This lesson did not load. Check your connection and reload.'}}
function close(){live?.stop();live=null;$('ctl').replaceChildren();$('ctl').onclick=null}
let shown=null;
function tries(just){const d=L.lessons[id],t=P(id).t,left=d.tries.findIndex((_,i)=>!t.includes(i));
 $('tries').replaceChildren(...d.tries.map(([q,a],i)=>el('li',{className:t.includes(i)?'ok':''},el('div',{},el('b',{textContent:q}),...(t.includes(i)?[el('span',{textContent:a})]:[])))));
 const show=i=>{shown=i;$('tn').textContent=i<0?'':`${i+1} of 4`;$('tt').textContent=i<0?'All four done. Scroll down for the idea and a quiz.':d.tries[i][0];$('tb').hidden=true};
 if(just===undefined)return show(left);
 $('tn').textContent='Done';$('tt').textContent=d.tries[just][1];$('tb').hidden=false;$('tb').onclick=()=>show(left)}
function quiz(){const d=L.lessons[id],q=P(id).q;const score=()=>{const n=Object.keys(q).length;$('score').hidden=n<d.quiz.length;if(n<d.quiz.length)return;const r=d.quiz.filter((x,i)=>q[i]===x[2]).length;$('score').replaceChildren(`${r} of ${d.quiz.length} right. `,el('button',{className:'btn',style:'background:var(--ink);color:#fff;margin-left:8px',textContent:'Try again',onclick(){P(id).q={};store.set('progress',prog);quiz()}}))};
 $('quiz').replaceChildren(...d.quiz.map(([t,o,a,w],i)=>{const f=el('fieldset',{},el('legend',{textContent:`${i+1}. ${t}`})),why=el('p',{hidden:true}),bs=o.map((x,j)=>el('button',{className:'o',type:'button',textContent:x,onclick(){q[i]=j;store.set('progress',prog);mark();score()}}));
  const mark=()=>{if(q[i]===undefined)return;bs.forEach((b,j)=>{b.disabled=true;if(j===a)b.classList.add('y');else if(j===q[i])b.classList.add('n')});why.hidden=false;why.textContent=(q[i]===a?'Right. ':'Not quite. ')+w};f.append(...bs,why);mark();return f}));score()}

// ---------- home tiles: three small drawings that run while visible
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,DRAW={
 circle(x,w,h,t){const R=Math.min(h*.23,w*.2),cx=w*.27,cy=h*.46,a=t*.9,px=cx+R*Math.cos(a),py=cy-R*Math.sin(a),x0=cx+R+12;x.strokeStyle='#ffffff';x.lineWidth=3;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();x.beginPath();x.moveTo(cx,cy);x.lineTo(px,py);x.stroke();x.strokeStyle='#ffd23f';x.lineWidth=5;x.beginPath();x.moveTo(px,cy);x.lineTo(px,py);x.stroke();x.beginPath();for(let i=0;i<=w-x0;i+=3){const y=cy-R*Math.sin(a-i/(w*.1));i?x.lineTo(x0+i,y):x.moveTo(x0,y)}x.stroke();x.lineWidth=1;x.strokeStyle='#ffffffaa';x.beginPath();x.moveTo(px,py);x.lineTo(x0,py);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(px,py,8,0,7);x.fill()},
 projectile(x,w,h,t){const y0=h*.74;x.fillStyle='#e8342a';x.fillRect(w*.84,y0-44,3,44);x.beginPath();x.moveTo(w*.84,y0-44);x.lineTo(w*.84+22,y0-36);x.lineTo(w*.84,y0-28);x.fill();x.strokeStyle='#0b0c0f';x.lineWidth=3;x.beginPath();x.moveTo(0,y0);x.lineTo(w,y0);x.stroke();const X=p=>w*.1+w*.74*p,Y=p=>y0-4*h*.5*p*(1-p),p=Math.min(1,(t*.42)%1.25);x.setLineDash([2,9]);x.lineCap='round';x.beginPath();for(let i=0;i<=1;i+=.02)i?x.lineTo(X(i),Y(i)):x.moveTo(X(0),Y(0));x.stroke();x.setLineDash([]);x.fillStyle='#0b0c0f';x.beginPath();x.arc(X(p),Y(p)-7,10,0,7);x.fill()},
 atom(x,w,h,t){const cx=w*.5,cy=h*.45,m=Math.min(w,h);x.strokeStyle='#0b0c0f';x.lineWidth=2.5;for(let s=0;s<3;s++){const R=m*(.36),r=R*.36,q=s*Math.PI/3+.3;x.save();x.translate(cx,cy);x.rotate(q);x.beginPath();x.ellipse(0,0,R,r,0,0,7);x.stroke();x.fillStyle='#fff';for(const o of[0,Math.PI]){const a=t*(1.3+s*.2)+o+s;x.beginPath();x.arc(R*Math.cos(a),r*Math.sin(a),m*.026,0,7);x.fill();x.stroke()}x.restore()}for(let i=0;i<12;i++){const a=i*2.4,r=m*.02*Math.sqrt(i);x.fillStyle=i%2?'#fff':'#c4123a';x.beginPath();x.arc(cx+r*Math.cos(a),cy+r*Math.sin(a),m*.034,0,7);x.fill()}}};
const cs=[...document.querySelectorAll('#tiles canvas')];function tiles(n){if($('home').hidden)return;if(cs[0].getBoundingClientRect().bottom>-200)for(const c of cs){const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);DRAW[c.dataset.k](x,w,h,calm?1:n/1000)}if(!calm&&!window.STOP)requestAnimationFrame(tiles)}
function badges(){document.querySelectorAll('#tiles a').forEach(a=>{const n=(prog[a.hash.slice(1)]?.t||[]).length;a.querySelector('em').textContent=n?(n===4?'Done':n+' of 4'):''})}

// ---------- home
function home(){badges();$('facts').textContent=`${TOPICS.length} topics in plain words, from numbers to DNA, many with something to move.`;
 $('subs').replaceChildren(...[...'MPCB'].map(s=>{const t=TOPICS.filter(x=>x.s===s),d=t.filter(x=>me.learnt[x.id]).length;return tint(el('button',{className:'choice col',onclick(){store.set('sub',s);store.set('mode','topic');pages.pickSub(s);location.hash='learn'}},el('b',{textContent:NAME[s]}),el('span',{textContent:`${t.length} topics${d?`, ${d} learnt`:''}`})),s)}))}

// ---------- routes: #home #learn #t-quad #practice #test #formulas #plan, lessons such as #circle, #body and #company
const PAGES={learn:'Learn',practice:'Practise',test:'Timed test',formulas:'Formulas',plan:'Your plan'};let clean=null;
async function route(){let h=location.hash.slice(1)||'home';if(h==='chapters')h='learn';const les=h in L.lessons,bod=/^(body|heart|space|earth|cell|engine|rocket)(-|$)/.test(h),co=/^company(-|$)/.test(h),top=h.startsWith('t-'),pg=top||co||h in PAGES,hm=!les&&!bod&&!pg,my=++token;
 clean?.();clean=null;close();$('home').hidden=!hm;$('lesson').hidden=!les;$('explore').hidden=!bod;$('page').hidden=!pg;document.body.className=bod?'full':les?'les nofoot':'';$('crumb').hidden=!les;
 document.querySelectorAll('#tabs a,#bar nav a').forEach(a=>{const k=a.hash.slice(1);a.toggleAttribute('aria-current',k===(top?'learn':co?(document.body.clientWidth>759?'company':'home'):hm||les?'home':bod?h.split('-')[0]:h))});
 if(!bod)$('explore').querySelector('iframe')?.remove();document.title=les?L.lessons[h].name+' | Ulle':bod?({body:'Human body',heart:'Beating heart',space:'Solar system',earth:'Inside the Earth',cell:'Living cell',engine:'Car engine',rocket:'Reusable rocket'})[h.split('-')[0]]+' in 3D | Ulle':co?'How to run a space company | Ulle':h in PAGES?PAGES[h]+' | Ulle':'Ulle';
 scrollTo(0,0);if(les)return open(h);
 if(bod){$('explore').querySelector('iframe')?.remove();const f=el('iframe',{title:'3D model',name:'embed',src:h.startsWith('body')?'body.html#'+(h.slice(5)||'all'):'world.html#'+h});f.allow='fullscreen';return $('explore').append(f)}
 if(hm)requestAnimationFrame(tiles);
 if(co){try{const m=await import('./company.js');if(my!==token)return;clean=m.company($('page'),h.slice(8));window.pageReady=h}catch(e){console.error(e);if(my===token)$('page').replaceChildren(el('p',{className:'wrap pg',textContent:'This page did not load. Check your connection and reload.'}))}return}
 try{if(pg&&!TOPICS.length)$('page').replaceChildren(el('p',{className:'wrap pg',textContent:'Loading'}));await load();if(my!==token)return;if(hm)home();else{const c=top?pages.topic(h.slice(2)):pages[h]();clean=typeof c==='function'?c:null;if(top)document.title=($('page').querySelector('h1')?.textContent||'Topic')+' | Ulle'}window.pageReady=h}
 catch(e){console.error(e);if(my===token&&pg)$('page').replaceChildren(el('p',{className:'wrap pg',textContent:'This page did not load. Check your connection and reload.'}))}}
addEventListener('hashchange',route);route();
// Installable app and offline use, once the site runs on its own domain.
if(self===top&&'serviceWorker'in navigator&&!/claude|localhost|\.test$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
