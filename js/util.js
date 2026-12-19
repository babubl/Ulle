export const $=i=>document.getElementById(i);
export const el=(t,o={},...k)=>{const e=document.createElement(t);const{style,data,aria,...r}=o;Object.assign(e,r);if(style)e.style.cssText=style;for(const d in data)e.dataset[d]=data[d];for(const a in aria)e.setAttribute('aria-'+a,aria[a]);e.append(...k.flat().filter(x=>x!=null&&x!==false));return e};
export const store={get(k,d){try{return JSON.parse(localStorage.getItem('turnable.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('turnable.'+k,JSON.stringify(v))}catch{}}};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// ^2 ^{n+1} raise, _1 _{n} lower
export const fmt=s=>esc(s).replace(/\^\{([^}]+)\}|\^(.)/gu,(_,a,b)=>`<sup>${a||b}</sup>`).replace(/_\{([^}]+)\}|_(.)/gu,(_,a,b)=>`<sub>${a||b}</sub>`);
export const rich=(t,s,o={})=>{const e=el(t,o);e.innerHTML=fmt(s);return e};
export const day=(d=new Date())=>Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5);
export const ON={M:'#fff',P:'#0b0c0f',C:'#0b0c0f',B:'#0b0c0f',E:'#0b0c0f'};
export const NAME={M:'Maths',P:'Physics',C:'Chemistry',B:'Biology',E:'Science basics'};
export const tint=(e,s)=>{e.style.setProperty('--k',`var(--${s})`);e.style.setProperty('--kt',ON[s]);return e};
