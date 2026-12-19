import {stage2d,font} from '../kit2d.js';
const S='#ffd23f',C='#ff7ab0',B='#5f7bff',EX={0:'0',30:'1/2',45:'1/√2',60:'√3/2',90:'1'};
const exact=d=>{const m=((d%360)+360)%360,r=m%180,k=r>90?180-r:r,s=EX[k];return s===undefined?null:(m>180&&s!=='0'?'−':'')+s};
const RAD={0:'0',30:'π/6',45:'π/4',60:'π/3',90:'π/2',120:'2π/3',135:'3π/4',150:'5π/6',180:'π',210:'7π/6',225:'5π/4',240:'4π/3',270:'3π/2',300:'5π/3',315:'7π/4',330:'11π/6',360:'2π'};
export function mount(el,ctl,api){
 let d=30,play=false,turn=0,drag=false,moved=false,rad=false,cx=0,cy=0,R=1;
 ctl.innerHTML=`<output id="cr"></output><label class="sl">Angle <input id="ca" type="range" min="0" max="360" value="30"></label><div class="row"><button data-a="30">30°</button><button data-a="45">45°</button><button data-a="60">60°</button><button data-a="90">90°</button><button id="cp" aria-pressed="false">Play</button><button id="cd" aria-pressed="false">Radians</button></div>`;
 const $=i=>ctl.querySelector(i);
 const fmt=(v,e)=>v.toFixed(2).replace('-','−').replace(/^−0\.00$/,'0.00')+(e&&/[√/]/.test(e)?` <small>${e}</small>`:'');
 function read(){const a=Math.round(d),s=Math.sin(a*Math.PI/180),c=Math.cos(a*Math.PI/180);$('#ca').value=a;
  $('#cr').innerHTML=`<span><i>Angle</i><b>${rad?(RAD[a]||(a*Math.PI/180).toFixed(2)):a+'°'}</b></span><span style="--k:${S}"><i>sin θ, height</i><b>${fmt(s,exact(a))}</b></span><span style="--k:${C}"><i>cos θ, across</i><b>${fmt(c,exact(a+90))}</b></span><span><i>tan θ</i><b>${a%180===90?'None':fmt(s/c)}</b></span>`}
 function set(n,user=true){n=Math.max(0,Math.min(360,n));const was=d;d=n;read();if(!user)return;moved=true;turn+=Math.abs(n-was)<40?n-was:0;const a=Math.round(d);
  if(a===45||a===225)api.done(0);if(a>272&&a<358)api.done(1);if(a===150)api.done(2);if(a>=359&&turn>250)api.done(3)}
 const st=stage2d(el,(x,w,h,dt)=>{
  if(play){const n=d+dt*60;set(n>=360?360:n);if(n>=360)setTimeout(()=>{if(play){d=0;turn=0}},500)}
  const top=api.top();R=Math.min((h-top-44)/2,w*.21,190);cx=Math.max(R+30,w*.25);cy=top+(h-top)/2;
  const t=d*Math.PI/180,px=cx+R*Math.cos(t),py=cy-R*Math.sin(t),x0=cx+R+34,W=w-x0-16;x.lineCap='round';x.textBaseline='middle';
  x.strokeStyle='#33363f';x.lineWidth=1;x.beginPath();x.moveTo(cx-R-14,cy);x.lineTo(w-10,cy);x.moveTo(cx,cy-R-14);x.lineTo(cx,cy+R+14);x.moveTo(x0,cy-R);x.lineTo(x0,cy+R);x.stroke();
  x.fillStyle='#5f7bff22';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.strokeStyle=B;x.lineWidth=3;x.stroke();
  x.fillStyle='#ffffff1c';x.beginPath();x.moveTo(cx,cy);x.lineTo(px,py);x.lineTo(px,cy);x.fill();
  x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(cx,cy);x.lineTo(px,py);x.stroke();x.beginPath();x.arc(cx,cy,R*.22,0,-t,true);x.stroke();
  x.lineWidth=5;x.strokeStyle=C;x.beginPath();x.moveTo(cx,cy);x.lineTo(px,cy);x.stroke();x.strokeStyle=S;x.beginPath();x.moveTo(px,cy);x.lineTo(px,py);x.stroke();
  const curve=(f,col,a,to)=>{x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=a<1?1.5:3.5;x.beginPath();for(let i=0;i<=to;i+=2){const X=x0+W*i/360,Y=cy-R*f(i*Math.PI/180);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.globalAlpha=1};
  curve(Math.cos,C,.45,360);curve(Math.cos,C,1,d);curve(Math.sin,S,.45,360);curve(Math.sin,S,1,d);
  const X=x0+W*d/360;x.setLineDash([3,5]);x.strokeStyle='#ffffff99';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(X,py);x.stroke();x.setLineDash([]);
  x.fillStyle=S;x.beginPath();x.arc(X,py,5,0,7);x.fill();x.fillStyle=C;x.beginPath();x.arc(X,cy-R*Math.cos(t),5,0,7);x.fill();
  x.fillStyle='#fff';x.beginPath();x.arc(px,py,12,0,7);x.fill();x.strokeStyle=B;x.lineWidth=4;x.stroke();
  x.font=font(13);x.fillStyle='#a8adba';x.textAlign='center';for(const a of W<230?[180,360]:[90,180,270,360]){const q=x0+W*a/360;x.fillText(rad?RAD[a]:a+'°',a===360?q-6:q,cy+13)}
  x.fillText('1',cx+R+12,cy+13);x.fillText('1',cx-10,cy-R-9);
  x.textAlign='left';x.fillStyle=S;x.fillText('sine',x0+W*.28,cy-R-9);x.fillStyle=C;x.textAlign='center';x.fillText('cosine',x0+W*.5,cy+R+12)},'Unit circle beside its sine and cosine waves');
 const go=e=>{const[a,b]=st.at(e);let n=Math.atan2(cy-b,a-cx)*180/Math.PI;if(n<0)n+=360;if(d>300&&n<60)n=360;else if(d<60&&n>300)n=0;const s=[0,30,45,60,90,120,135,150,180,210,225,240,270,300,315,330,360].find(v=>Math.abs(v-n)<2.5);set(s??Math.round(n))};
 st.c.style.touchAction='none';st.c.onpointerdown=e=>{const[a,b]=st.at(e);if(Math.hypot(a-cx,b-cy)>R+40)return;drag=true;stop();if(d>=359){d=0;turn=0}st.c.setPointerCapture(e.pointerId);go(e)};st.c.onpointermove=e=>drag&&go(e);st.c.onpointerup=st.c.onpointercancel=()=>drag=false;
 const stop=()=>{play=false;$('#cp').setAttribute('aria-pressed',false);$('#cp').textContent='Play'};
 $('#ca').oninput=e=>{stop();set(+e.target.value)};ctl.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a){stop();set(+b.dataset.a)}};
 $('#cp').onclick=()=>{if(play)return stop();play=true;if(d>=359){d=0}turn=d;$('#cp').setAttribute('aria-pressed',true);$('#cp').textContent='Pause'};
 $('#cd').onclick=e=>{rad=!rad;e.currentTarget.setAttribute('aria-pressed',rad);read()};
 read();return{stop:st.stop,set}}
