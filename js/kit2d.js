// Shared 2D canvas stage, sharp on every screen.
export function stage2d(el,draw,label){const c=document.createElement('canvas');c.setAttribute('role','img');c.setAttribute('aria-label',label||'');el.append(c);const x=c.getContext('2d');let w=0,h=0,raf,last=performance.now();
 const size=()=>{const d=Math.min(devicePixelRatio||1,2);w=el.clientWidth;h=el.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)};
 const ro=new ResizeObserver(size);ro.observe(el);size();
 const tick=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;if(w&&h){x.clearRect(0,0,w,h);draw(x,w,h,dt,n/1000)}if(!window.STOP)raf=requestAnimationFrame(tick)};if(window.STOP)window.tick=tick;else raf=requestAnimationFrame(tick);
 return{c,stop(){cancelAnimationFrame(raf);ro.disconnect();c.remove()},at:e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]}}}
export const font=(s,w=500)=>`${w} ${s}px "Anek Latin","Anek Tamil",system-ui,sans-serif`;
export function arrow(x,a,b,c,d,col,lw=3){const t=Math.atan2(d-b,c-a),l=Math.hypot(c-a,d-b);if(l<4)return;const h=Math.min(11,l*.5);x.strokeStyle=x.fillStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(a,b);x.lineTo(c-Math.cos(t)*h*.8,d-Math.sin(t)*h*.8);x.stroke();x.beginPath();x.moveTo(c,d);x.lineTo(c-h*Math.cos(t-.45),d-h*Math.sin(t-.45));x.lineTo(c-h*Math.cos(t+.45),d-h*Math.sin(t+.45));x.fill()}
