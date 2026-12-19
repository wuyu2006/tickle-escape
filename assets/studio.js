/* Shared museum turntable. Poses and topology come from the 5.9 game. */
(()=>{
'use strict';
const base=window.GW, extra=window.GWExtras, T=base.T;
// 不改变旧编号与收藏键。新品优先展示，原有分类内的顺序保持不变。
const records=[...base.entries.filter(e=>e.new59),...base.entries.filter(e=>!e.new59),...extra.entries];
const data=new Map(records.map(e=>[e.id,e]));
const V=()=>new T.Vector3();
const ease=t=>1-Math.pow(1-t,4);
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function rig(id,skin=0,fast=false){
 const item=data.get(id), library=base.entries.includes(item)?base:extra;
 const node=library.make(id,skin,fast), pivot=new T.Group(),root=new T.Group();
 library.pose(node,.53);
 node.updateMatrixWorld(true);
 const box=new T.Box3().setFromObject(node,true),extent=box.getSize(V()),center=box.getCenter(V());
 const span=Math.max(extent.x,extent.y,extent.z);
 root.add(pivot);pivot.add(node);pivot.position.copy(center).multiplyScalar(-1);
 const scale=1/span;
 const map=item.category==='map',gear=item.category==='gear',badge=item.category==='skill';
 const elevation=map?.96:gear?.10:badge?.15:id==='prop-portal'?.51:id==='prop-lift'?.28:.20;
 const yaw=map?.31:gear?0:badge?-.28:id==='prop-lift'?-.20:id==='prop-torch'?0:-.32;
 const n=+id.slice(6);
 const zoom=n>=51&&item.category==="chair"?.94:map?.76:gear?1:badge?1.01:({'prop-gift':.85,'prop-lift':.86,'prop-bait':.91,'prop-locker':.94,'prop-terminal':.94})[id] || (n===6?.92:n>=16&&n<=19?[.90,.87,.89,.83][n-16]:n>=20&&n<=23?.94:n>=24&&n<=26?[.89,.84,.86][n-24]:n>=27&&n<=31?.94:n>=32&&n<=39?.95:1);
 return {id,skin,item,library,node,root,elevation,yaw,scale,zoom,extent}
}
function lightStage(){
 const scene=new T.Scene();
 scene.add(new T.HemisphereLight(0xfff6f0,0xb4b3ef,1.27));
 function key(color,power,x,y,z){const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l);return l}
 key(0xfff6e9,2.32,-3.9,5.6,4.7);
 key(0xb4e9ff,.46,4.5,1,3.7);
 const side=key(0x67cbff,3.2,3.4,2.5,-3.8);
 const rim=key(0xff85da,2.9,-3,.6,-2.8);
 scene.userData.lights=[side,rim];return scene
}
function focus(camera,aspect,elevation,zoom){
 const d=2.12/(zoom*Math.min(1,aspect));
 camera.aspect=aspect;camera.position.set(0,d*Math.sin(elevation),d*Math.cos(elevation));
 camera.lookAt(0,0,0);camera.updateProjectionMatrix()
}
function shot(obj,camera,aspect,t=1.4,hero=false){
 obj.library.pose(obj.node,t);
 obj.root.rotation.set(0,hero?-.28:obj.yaw,hero?.095:0,'YXZ');
 obj.root.scale.setScalar(obj.scale);
 focus(camera,aspect,hero?.13:obj.elevation,obj.zoom*(hero?1.021:.962))
}
// Original five-point faceted stars from the game menu, in normalized stage space.
function stageStars(scene){
 const group=new T.Group();scene.add(group);
 const pos=[[-.43,.23,.01,.050,.26],[.40,.18,-.12,.044,-.36],[.36,-.28,.025,.035,.30],[-.435,-.17,-.08,.031,-.13]];
 for(const [x,y,z,r,angle] of pos){
  const p=[],stone=new T.BufferGeometry();
  function at(k){
   const a=Math.PI*k/5+angle,v=k%2?.55:1;
   return [Math.sin(a)*v,Math.cos(a)*v,0]
  }
  for(let k=0;k<10;k++)p.push(0,0,.35,...at(k+1),...at(k),0,0,-.35,...at(k),...at(k+1));
  stone.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));stone.computeVertexNormals();
  const mesh=new T.Mesh(stone,new T.MeshStandardMaterial({color:0xffce54,roughness:.46,emissive:0x672500}));
  mesh.scale.setScalar(r);mesh.position.set(x,y,z);mesh.userData={x,y,angle};group.add(mesh)
 }
 return group
}
function renderer(canvas){
 let slow=false;
 if(!globalThis.WebGLRenderingContext) slow=true;
 try{
  if(!slow){
   const attrs={antialias:true,alpha:true,powerPreference:'high-performance',stencil:false};
   const probe=document.createElement('canvas');
   const gl=probe.getContext('webgl2',attrs)||probe.getContext('webgl',attrs);
   if(!gl)slow=true;
   else{
    const ex=gl.getExtension('WEBGL_debug_renderer_info');
    slow=ex && /SwiftShader|llvmpipe/i.test(gl.getParameter(ex.UNMASKED_RENDERER_WEBGL));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
   }
   if(!slow){
    const r=new T.WebGLRenderer({canvas,...attrs});
    r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;
    r.setClearColor(0,0);return r
   }
  }
 }catch(e){console.warn(e)}
 const s=new base.SoftRenderer(canvas);s.soft=true;return s
}
class Studio{
 constructor(canvas,motion){
  this.canvas=canvas;this.motion=motion;this.scene=lightStage();this.camera=new T.PerspectiveCamera(32,1,.03,35);
  this.stars=stageStars(this.scene);this.renderer=renderer(canvas);this.hold=-1;this.last=0;this.t=1.4;this.paused=false;this.cache=new Map();
  this.drag=null;this.pointer={x:0,y:0};this.follow={x:0,y:0};this.shown=true;
  this.cycle=-100;this.busy=false;this.dirty=true;
  this.bind();this.tick=this.tick.bind(this);
  this.resize=new ResizeObserver(()=>this.size());this.resize.observe(canvas);
  this.watch=new IntersectionObserver(([e])=>{this.shown=e.isIntersecting;this.kick()});
  this.watch.observe(canvas);document.addEventListener('visibilitychange',()=>this.kick())
 }
 size(){
  const el=this.canvas,w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
  const p=Math.min(window.devicePixelRatio||1,2,Math.sqrt((this.renderer.soft?455000:1850000)/w/h));
  this.aspect=w/h;
  this.renderer.setSize(Math.round(w*p),Math.round(h*p),false);this.kick()
 }
 set(id,hero=false,skin=0,dir=1,keep=false){
  const key=id+'/'+skin;this.hero=hero;
  if(this.obj)this.scene.remove(this.obj.root);
  if(!this.cache.has(key)){
   const obj=rig(id,skin,!!this.renderer.soft&&id!=='chair-0'&&id!=='chair-40');
   this.cache.set(key,obj)
  }
  const obj=this.obj=this.cache.get(key);
  this.cache.delete(key);this.cache.set(key,obj);this.scene.add(obj.root);
  if(this.cache.size>7){
   const k=this.cache.keys().next().value,old=this.cache.get(k);
   this.cache.delete(k);old.root.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material?.dispose?.();m.material?.map?.dispose?.()}})
  }
  this.cycle=-100;this.drag=null;this.hold=-1;
  if(!keep)this.reset();this.started=performance.now();
  this.direction=dir;this.intro=keep?0:hero?860:500;
  if(!this.motion.matches&&!keep&&this.canvas.animate&&this.canvas.dataset?.active){
   this.canvas.animate([{opacity:.15},{opacity:1}],{duration:230,easing:'ease-out'})
  }
  if(this.canvas.dataset)this.canvas.dataset.active='true';
  this.size();this.kick()
 }
 bind(){
  const c=this.canvas;
  c.addEventListener('pointerdown',e=>{
   if(e.button!==0||this.drag)return;
   c.setPointerCapture(e.pointerId);
   this.drag={id:e.pointerId,x:e.clientX,y:e.clientY,at:performance.now(),delta:0};
   this.speed=0;this.auto=false;this.hold=Infinity;this.onmove?.();this.kick()
  });
  c.addEventListener('pointermove',e=>{
   const d=this.drag;if(!d||e.pointerId!==d.id)return;
   const dx=e.clientX-d.x,dy=e.clientY-d.y,deg=dx*6/Math.max(260,c.clientWidth);
   d.delta+=Math.abs(dx)+Math.abs(dy);
   this.turn+=deg;
   this.pitch=clamp(this.pitch+dy*.007,-1.38,1.51);
   const now=performance.now();this.speed=.5*this.speed+.5*deg/Math.max(.01,(now-d.at)/1000);
   d.x=e.clientX;d.y=e.clientY;d.at=now;this.kick()
  });
  const finish=e=>{
   if(!this.drag||e.pointerId!==this.drag.id)return;
   const elapsed=performance.now()-this.drag.at,tapped=this.drag.delta<6;
   this.drag=null;this.speed=elapsed>95||tapped||this.motion.matches?0:clamp(this.speed,-5,5);this.kick();
   if(tapped&&e.type==='pointerup')this.ontap?.()
  };
  for(const type of ['pointerup','lostpointercapture','pointercancel'])c.addEventListener(type,finish);
  c.addEventListener('wheel',e=>{if(this.hero)return;e.preventDefault();this.magnify(-Math.sign(e.deltaY)*.12)},{passive:false});
  c.addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){this.turn+=e.key==='ArrowRight'?.34:-.34;this.kick();e.preventDefault();e.stopPropagation()}
   if(e.key==='Enter'&&this.hero)this.ontap?.()
  });
  window.addEventListener('pointermove',e=>{
   if(e.pointerType==='mouse'&&this.hero){this.pointer.x=e.clientX/innerWidth*2-1;this.pointer.y=e.clientY/innerHeight*2-1}
  },{passive:true});
  window.addEventListener('blur',()=>this.pointer.x=this.pointer.y=0);
 }
 motor(){this.cycle=this.t;this.kick()}
 magnify(d){this.zoom=clamp(this.zoom+d,.62,2.13);this.kick()}
 reset(){
  this.auto=false;this.speed=0;this.zoom=this.magnification=1;
  this.turn=this.target=this.hero?-.31:this.obj.yaw;
  this.pitch=this.elev=this.hero?.137:this.obj.elevation;
  this.kick()
 }
 kick(){this.dirty=true;if(!this.pending)this.pending=requestAnimationFrame(this.tick)}
 tick(now){
  this.pending=null;
  if(document.hidden||!this.obj||this.paused||!this.shown)return;
  const animate=!this.motion.matches, dt=Math.min(.075,(now-this.last)/1000||.016);
  const obj=this.obj,root=obj.root;
  const motor=this.t-this.cycle<3.61;
  const intro=animate&&this.intro?clamp((now-this.started)/this.intro,0,1):1;
  if(animate||this.auto||motor||this.drag)this.pending=requestAnimationFrame(this.tick);
  if(this.pending&&!this.dirty&&now-this.last<(this.renderer.soft?39:15))return;
  this.last=now;this.dirty=false;
  if(animate||motor||this.auto)this.t+=dt;
  const t=this.t;
  const mix=animate?1-Math.exp(-dt*13):1;
  this.follow.x+=(this.pointer.x-this.follow.x)*mix*.33;this.follow.y+=(this.pointer.y-this.follow.y)*mix*.33;
  if(!this.drag){this.turn+=this.speed*dt;this.speed*=Math.exp(-dt*5.7)}
  if(this.auto)this.turn+=dt*.55;
  this.target+=(this.turn-this.target)*mix;
  this.elev+=(this.pitch-this.elev)*mix;this.magnification+=(this.zoom-this.magnification)*mix;
  const wave=this.hero&&animate?1:0,show=ease(intro),arrive=(1-show)*this.direction;
  const sway=wave*(.13*Math.sin(t*.76)+this.follow.x*.24);
  root.rotation.set(0,this.target+sway-arrive*1.27,this.hero?.092+wave*.032*Math.cos(t*1.11)-arrive*.17:0,'YXZ');
  root.position.set(arrive*.36,wave*.018*Math.sin(t*2.12)+.085*Math.sin(intro*Math.PI)*(1-intro),0);
  root.scale.setScalar(obj.scale*(.55+.45*show+Math.sin(Math.PI*intro)*.045));
  if(motor&&obj.item.category==='chair')base.motor(obj.node,t,t-this.cycle);
  else obj.library.pose(obj.node,t);
  this.stars.visible=this.hero;
  if(this.hero)this.stars.children.forEach((star,i)=>{
   const {x,y,angle}=star.userData,phase=i*2.6+t;
   star.position.setX(x+.014*Math.cos(phase)+wave*this.follow.x*.03);
   star.position.setY(y+.018*Math.sin(phase*1.23));
   star.rotation.set(.17*Math.sin(t),.5*Math.sin(phase),angle+.28*Math.cos(phase*1.1)+arrive*2);
  });
  const [side,rim]=this.scene.userData.lights;
  side.intensity=3.05+.49*Math.sin(t*1.35);rim.intensity=3.05+.67*Math.cos(t*1.1);
  const heroZoom=['chair-1','chair-8'].includes(obj.id) ? .967 : 1.012;
  let distanceScale=this.hero ? heroZoom : .92;
  // Keep both sets of hovering thrusters in frame during the restart.
  if(motor && obj.item.tier==='悬浮椅'){
   const elapsed=t-this.cycle;
   const k=clamp(Math.min(elapsed/.35,(3.61-elapsed)/.45),0,1);
   distanceScale*=1-.205*k*k*(3-2*k);
  }
  focus(this.camera,this.aspect||1,this.elev-wave*this.follow.y*.07,obj.zoom*this.magnification*distanceScale);
  this.renderer.render(this.scene,this.camera);this.onframe?.(intro,motor)
 }
}
window.Museum={data,records,rig,lightStage,focus,shot,Studio};
})();
