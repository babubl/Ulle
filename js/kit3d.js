// Shared 3D stage: black background, soft lights, turn and zoom.
import * as T from 'three';import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
export {T};
export function stage3d(el,{fov=30,pos=[0,0,5]}={}){
 const r=new T.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.setClearColor(0x0b0c0f);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;el.append(r.domElement);
 r.domElement.style.touchAction='none';
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(fov,1,.02,60),ctl=new OrbitControls(cam,r.domElement);cam.position.set(...pos);ctl.enableDamping=true;ctl.enablePan=false;
 scene.add(new T.HemisphereLight(0xffffff,0x3a3230,1.6),cam);const k=new T.DirectionalLight(0xfff2e4,2.6),m=new T.DirectionalLight(0xbcd4ff,1.8);k.position.set(-.7,.9,1.2);m.position.set(1.2,.4,-.8);k.target.position.z=m.target.position.z=-1;cam.add(k,m,k.target,m.target);
 let cb=()=>{},last=performance.now();const size=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();api.onsize?.(w,h)};
 const ro=new ResizeObserver(size);const tick=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;cb(dt,n/1000);ctl.update();r.render(scene,cam)};
 const tap=fn=>{let d;r.domElement.addEventListener('pointerdown',e=>d=[e.clientX,e.clientY]);r.domElement.addEventListener('pointerup',e=>{if(!d||Math.hypot(e.clientX-d[0],e.clientY-d[1])>8)return;const b=r.domElement.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);fn(ray)})};
 const api={scene,cam,ctl,tap,tick,frame:f=>cb=f,start(){ro.observe(el);size();if(!window.STOP)r.setAnimationLoop(tick);else window.tick=tick},stop(){r.setAnimationLoop(null);ro.disconnect();ctl.dispose();scene.traverse(o=>{o.geometry?.dispose();[o.material].flat().forEach(m=>m?.dispose?.())});r.dispose();r.domElement.remove()}};
 return api}
