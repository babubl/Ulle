// The 3D explorer shared by every world. A world file exports { name, groups, build }.
import * as T from 'three';import {OrbitControls} from 'three/addons/controls/OrbitControls.js';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const $=i=>document.getElementById(i),view=$('view'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,V=(...a)=>new T.Vector3(...a);
const [wid,gid]=(location.hash.slice(1)||'space').split('-');
const fail=e=>{console.error(e);$('load').hidden=false;$('load').textContent='This did not load. Check your connection and open it again.'};
const W=(await import(`./worlds/${/^[a-z]+$/.test(wid)?wid:'space'}.js`).catch(e=>(fail(e),{}))).default;
if(W)start().catch(fail);
async function start(){
 $('wn').textContent=document.title=W.name;$('src').innerHTML=W.sources;$('pause').hidden=!W.moves;if(W.link){const a=document.createElement('a');a.id='more';a.href=W.link[0];a.target='_parent';a.textContent=W.link[1];$('about').after(a)}
 const r=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});r.setPixelRatio(Math.min(devicePixelRatio,2));r.setClearColor(0);r.localClippingEnabled=true;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;view.prepend(r.domElement);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.02,900),ctl=new OrbitControls(cam,r.domElement);scene.add(cam);ctl.enableDamping=true;ctl.dampingFactor=.09;ctl.autoRotateSpeed=2;
 const hemi=new T.HemisphereLight(0xffffff,0x39302c,1.3),key=new T.DirectionalLight(0xfff4e8,2.6),rim=new T.DirectionalLight(0xbcd4ff,1.9);key.position.set(-.7,.9,1.2);rim.position.set(1.2,.5,-.9);key.target.position.z=rim.target.position.z=-1;cam.add(key,rim,key.target,rim.target);scene.add(hemi);
 if(W.env){const p=new T.PMREMGenerator(r);scene.environment=p.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=W.env}
 const root=new T.Group();scene.add(root);const TL=new T.TextureLoader(),tex=n=>TL.loadAsync('img/space/'+n).then(t=>{t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=4;return t});
 const say=s=>{if($('about').textContent!==s)$('about').textContent=s};
 const ctx={T,scene,root,cam,hemi,key,rim,tex,say,calm,tall:()=>view.clientWidth<900&&view.clientHeight>view.clientWidth};
 const {items,tick}=await W.build(ctx);
 const used=new Map();for(const it of items){root.add(it.o);it.ms=[];const own=new Map();it.o.traverse(m=>{if(m.material){const a=m.material;/* each part fades alone, so it needs its own materials */if(!used.has(a))used.set(a,it);else if(used.get(a)!==it){if(!own.has(a))own.set(a,a.clone());m.material=own.get(a)}m.material.userData.o??=m.material.opacity;it.ms.push(m)}});it.op=it.to=0;paint(it)}
 let g=null,sel=null,names=true,paused=false,time=0,fly=null,ox=0,oy=0,list=[];
 function paint(it){it.o.visible=it.op>.01;for(const m of it.ms){const a=m.material,o=a.userData.o*it.op,tr=o<.995||!!a.userData.tr;if(a.transparent!==tr){a.transparent=tr;a.needsUpdate=true}a.opacity=o;a.depthWrite=o>.55&&!a.userData.nd}}
 // camera
 const pad=()=>{const w=view.clientWidth,h=view.clientHeight,c=$('card');return w>=900?{l:340,r:c.hidden?60:370,t:30,b:100}:{l:0,r:0,t:document.querySelector('header').offsetHeight-6,b:h-(c.hidden?document.querySelector('footer').getBoundingClientRect().top+14:c.getBoundingClientRect().top-10)}};
 function frame(c,sz,ang,el,tight){const w=view.clientWidth,h=view.clientHeight,p=pad(),aw=Math.max(120,w-p.l-p.r),ah=Math.max(120,h-p.t-p.b),tan=Math.tan(cam.fov*Math.PI/360),d=Math.max(sz[1]*h/ah,sz[0]*h/(aw*(tight||.8)))/(2*tan)*1.06+(sz[2]||0);
  const cur=new T.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)),th=ang==null?(fly?fly.s0.theta+fly.dt:cur.theta):ang*Math.PI/180,ph=el==null?(fly?fly.ph:cur.phi):(90-el)*Math.PI/180;let dt=(th-cur.theta)%(2*Math.PI);if(dt>Math.PI)dt-=2*Math.PI;if(dt<-Math.PI)dt+=2*Math.PI;
  fly={t:calm?1:0,a:ctl.target.clone(),b:c.clone(),s0:cur,r1:d,ph,dt,ox0:ox,oy0:oy,ox1:(p.r-p.l)/2,oy1:(p.b-p.t)/2};ctl.minDistance=.02;ctl.maxDistance=800}
 function step(dt){if(!fly)return;const f=fly;f.t=Math.min(1,f.t+dt/.9);const e=1-(1-f.t)**3;ctl.target.lerpVectors(f.a,f.b,e);cam.position.setFromSpherical(new T.Spherical(f.s0.radius*Math.pow(f.r1/f.s0.radius,e),f.s0.phi+(f.ph-f.s0.phi)*e,f.s0.theta+f.dt*e)).add(ctl.target);ox=f.ox0+(f.ox1-f.ox0)*e;oy=f.oy0+(f.oy1-f.oy0)*e;if(f.t===1){fly=null;ctl.minDistance=f.r1*.12;ctl.maxDistance=f.r1*5}}
 const home=(ang=g.ang??0,el=g.el??12)=>{const f=typeof g.frame==='function'?g.frame(ctx):g.frame;frame(V(...f.c),f.s,ang,el,g.tight)};
 const boxOf=it=>{it.o.updateWorldMatrix(true,true);const b=it.box?it.box():new T.Box3().setFromObject(it.o);return b};
 function show(id){g=W.groups.find(x=>x.id===id)||W.groups[0];sel=null;$('card').hidden=true;document.documentElement.style.setProperty('--c',g.color);$('title').textContent=g.title;say(g.text);
  document.querySelectorAll('#systems button').forEach(b=>{const on=b.dataset.s===g.id;b.setAttribute('aria-pressed',on);if(on){const p=$('systems');p.scrollTo({left:b.offsetLeft-p.clientWidth/2+b.offsetWidth/2,behavior:calm?'auto':'smooth'})}});
  list=g.show.map(k=>items.find(i=>i.k===k)).filter(Boolean);for(const it of items)it.to=list.includes(it)?1:(g.ghost?.[it.k]??0);ctx.group=g.id;tags();home();W.enter?.(ctx,g.id)}
 function select(it){sel=it;$('card').hidden=!it;ctx.sel=it?.k;for(const x of items){const on=list.includes(x);x.to=!it?(on?1:g.ghost?.[x.k]??0):x===it?1:on?(W.dim??.08):g.ghost?.[x.k]?g.ghost[x.k]*.6:0}
  document.querySelectorAll('#tags button').forEach(b=>b.classList.toggle('on',!!it&&b.dataset.k===it.k));if(!it)return;
  $('cname').textContent=it.n;$('cwhat').textContent=it.d;$('facts').replaceChildren(...(it.f||[]).map(([a,b])=>{const s=document.createElement('span'),c=document.createElement('b');c.textContent=b;s.append(a+' ',c);return s}));$('hit').hidden=true;
  const b=boxOf(it),c=b.getCenter(V()),s=b.getSize(V()),m=Math.max(s.x,s.y,s.z)*(it.zoom||1.5);frame(c,[m,m,0],null,null,.95)}
 const hop=d=>{const l=list.filter(i=>!i.mute),i=l.indexOf(sel);select(l[(i+d+l.length)%l.length])};
 $('next').onclick=()=>hop(1);$('prev').onclick=()=>hop(-1);$('shut').onclick=()=>{select(null);home(null,null)};
 // names
 let tg=[];function tags(){const box=$('tags'),NS='http://www.w3.org/2000/svg';box.textContent='';$('lines').textContent='';tg=[];if(!names)return;for(const it of list){if(it.mute)continue;const b=document.createElement('button');b.textContent=it.n;b.dataset.k=it.k;b.onclick=()=>select(it);box.append(b);const q=document.createRange();q.selectNodeContents(b);b.style.width=Math.ceil(q.getBoundingClientRect().width)+6+'px';b.style.maxWidth='none';const p=document.createElementNS(NS,'path'),c=document.createElementNS(NS,'circle');c.setAttribute('r',2);$('lines').append(p,c);tg.push({it,b,p,c,i:0,w:b.offsetWidth,h:b.offsetHeight})}}
 const tmp=V();function place(){if(!tg.length)return;const w=view.clientWidth,h=view.clientHeight,p=pad(),top=p.t+4,bot=h-p.b-4,L=[],R=[],mid=(p.l+w-p.r)/2;
  for(const t of tg){const A=t.it.at||[[0,0,0]];t.it.o.updateWorldMatrix(true,false);let bz=9;for(let i=0;i<A.length;i++){tmp.set(...A[i]).applyMatrix4(t.it.o.matrixWorld).project(cam);if(tmp.z<bz-.00005){bz=tmp.z;t.x=(tmp.x+1)*w/2;t.y=(1-tmp.y)*h/2}}
   t.show=(!sel||sel===t.it)&&bz<1&&t.y>top-4&&t.y<bot+4&&t.x>p.l&&t.x<w-p.r;if(t.show)(t.x<mid?L:R).push(t)}
  for(const[a,b]of[[L,R],[R,L]]){a.sort((m,n)=>Math.abs(n.x-mid)-Math.abs(m.x-mid));while(a.length>b.length+2)b.push(a.pop())}
  for(const[col,rt]of[[L,0],[R,1]]){col.sort((a,b)=>a.y-b.y);let need=col.reduce((s,t)=>s+t.h,0);while(need>bot-top&&col.length){const t=col.pop();t.show=false;need-=t.h}let y=top;for(const t of col){t.ty=Math.max(y,t.y-t.h/2);y=t.ty+t.h}y=bot;for(let i=col.length-1;i>=0;i--){const t=col[i];t.ty=Math.min(t.ty,y-t.h);y=t.ty}
   for(const t of col){const m=w<900?10:(w-p.l-p.r)*.05,tx=rt?w-p.r-m-t.w:p.l+m,ix=rt?tx-5:tx+t.w+5,my=t.ty+t.h/2;t.b.className=(rt?'l':'r')+(sel===t.it?' on':'');t.b.style.transform=`translate(${tx}px,${t.ty}px)`;t.p.setAttribute('d',`M${ix} ${my}L${ix+(rt?-8:8)} ${my}L${t.x} ${t.y}`);t.c.setAttribute('cx',t.x);t.c.setAttribute('cy',t.y)}}
  for(const t of tg){const v=t.show?'':'hidden';t.b.style.visibility=t.p.style.visibility=t.c.style.visibility=v}}
 // touch
 let down=null;const ray=new T.Raycaster();r.domElement.addEventListener('pointerdown',e=>{down=down?{x:1e9}:{x:e.clientX,y:e.clientY,t:Date.now()};if(fly){fly=null;ctl.minDistance=.05}});addEventListener('pointercancel',()=>down=null);
 r.domElement.addEventListener('pointerup',e=>{const d=down;down=null;if(!d||Math.hypot(e.clientX-d.x,e.clientY-d.y)>8||Date.now()-d.t>500)return;const b=view.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);
  const h=ray.intersectObjects(list.filter(i=>!i.mute).map(i=>i.o),true).map(h=>{let o=h.object;if(!o.visible||o.material.clippingPlanes?.some(p=>p.distanceToPoint(h.point)<0))return null;while(o.parent!==root)o=o.parent;return[list.find(i=>i.o===o),h]}).filter(x=>x&&x[0]);
  const pick=h.find(([i,q])=>!i.shell&&q.object.material.userData.o>.5)||h.find(([i])=>!i.shell)||h[0];if(!pick){if(sel){select(null);home(null,null)}return}if(pick[0]!==sel)select(pick[0])});
 // controls
 $('systems').innerHTML=W.groups.map(s=>`<button data-s="${s.id}" style="--s:${s.color}" aria-pressed="false"><i></i>${s.name}</button>`).join('');$('systems').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.s)};
 $('tools').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;if(ctl.autoRotate)$('spin').click();if(sel){const x=boxOf(sel),s=x.getSize(V()),m=Math.max(s.x,s.y,s.z)*(sel.zoom||1.5);frame(x.getCenter(V()),[m,m,0],+b.dataset.v,8,.95)}else home(+b.dataset.v)};
 const tog=(i,f)=>$(i).onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',on);f(on)};tog('spin',on=>ctl.autoRotate=on);tog('names',on=>{names=on;tags()});tog('pause',on=>{paused=on;$('pause').textContent=on?'Play':'Pause'});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&sel)$('shut').click()});
 const size=()=>{const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(g&&!sel)home(null,null)};
 cam.position.set(0,2,30);size();show(gid);const ro=new ResizeObserver(size);ro.observe(view);$('load').hidden=true;document.fonts?.ready.then(tags);window.ready3d=1;
 let last=performance.now();const loop=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;if(!paused&&!(sel&&W.freeze))time+=dt;tick(time,dt,ctx);step(dt);ctl.update(dt);cam.setViewOffset(view.clientWidth,view.clientHeight,ox,oy,view.clientWidth,view.clientHeight);
  for(const it of items)if(it.op!==it.to){const d=it.to-it.op;it.op=calm||Math.abs(d)<.02?it.to:it.op+d*Math.min(1,dt*7);paint(it)}r.render(scene,cam);place()};
 window.world={show,select,items,cam,ctl};window.tick=loop;if(!window.STOP)r.setAnimationLoop(loop);
}
