// 取自 5.7 版场景。独立展台不触发对局逻辑，也不修改场景状态。
;(()=>{
'use strict';
const GW=window.GW,T=GW.T,pi=Math.PI;
const entries=[
 ['bait','声波诱饵','战术声波','#ffe254','向前方投出诱饵，吸引落点 16 米内最多两台巡逻椅。首领不会受骗，但诱饵能移走红心皇后的禁区。',[['投掷','Q'],['作用范围','16 米'],['冷却','14 / 16 / 18 秒']]],
 ['torch','手电筒','断电照明 · 示意','#ffdd91','断电时自动打开近光，照亮拐角和脚边的礼盒。在长走廊切换远光，看得更远，但两侧视野会变窄。',[['开关','G'],['切换光束','H'],['近光 / 远光','17 / 33 米']]],
 ['locker','躲藏舱','躲藏设施','#bf9bff','靠近紫色猫咪舱按 F 躲藏。先绕过拐角，蹲下再进舱。巡逻和计时仍在继续，久藏可能引来搜查。',[['进出','F'],['主动离开冷却','5 秒'],['被迫离开冷却','10 秒']]],
 ['terminal','联锁台','任务设施','#55fff3','寻找悬浮青色晶体的联锁台，靠近后长按 E。每解除一处都会充满电量。最后一处解除后，电梯守卫苏醒。',[['交互','长按 E'],['距离','2.1 米内'],['数量','5 / 7 / 9 台']]],
 ['lift','货运电梯','撤离设施','#ffbf43','击败守卫后到北侧，在黄色圆圈内长按 E 呼叫电梯。门铃会引来巡逻椅。到站后进入青色圆圈，再次长按 E 登梯。',[['呼叫','1 秒'],['候梯','8 / 10 / 12 秒'],['登梯','1.35 秒']]],
 ['cookie','蜜糖饼干','地面陷阱','#ffb427','蜜糖小浣熊在巡逻路线上留下的小熊饼干。踩中就会暴露位置并减速，保持蹲行经过便能解除。',[['留存上限','3 块'],['存在时间','35 秒'],['减速','2 秒']]],
 ['bubble','汽水泡泡','追击机关','#82f8ff','汽水海豚蓄力时会记住你当时的位置。泡泡沿直线飞出，途中不会转弯。看到提示后横移或蹲下就能躲开。',[['蓄力','1.2 秒'],['最远距离','16 米'],['体力','−35%']]],
 ['laser','激光警报','警戒设施','#ff678d','红色光束横穿通道，触碰会引来附近的机械椅。蹲下就能从光束下穿过，噩梦难度下光束不会自动间歇熄灭。',[['通过','蹲行'],['干扰后停机','10 秒'],['数量','6 / 13 / 22 道']]],
 ['portal','传送环','星环中转站','#ef8adb','在环内站定 1 秒，就会被送到同号传送环。落地后先离开圆圈，再走回来才能反向传送。',[['配对','3 组'],['半径','2.12 米'],['蓄力','1 秒']]]
].map(([key,name,tag,color,desc,stats])=>({id:'prop-'+key,category:'prop',name,tag,color,desc,stats}));
function group(parent,x=0,y=0,z=0){
 const obj=new T.Group();if(parent)parent.add(obj);obj.position.set(x,y,z);return obj
}
function mesh(parent,geo,material,x=0,y=0,z=0){
 const obj=new T.Mesh(geo,material);parent.add(obj);obj.position.set(x,y,z);return obj
}
function lit(color,extra={}){return new T.MeshBasicMaterial({color,toneMapped:false,...extra})}
function box(p,c,x,y,z,w,h,d,glow=false){
 return mesh(p,new T.BoxGeometry(w,h,d),glow?lit(c):new T.MeshStandardMaterial({color:c,roughness:.63,metalness:.16}),x,y,z)
}
function ring(p,color,r1,r2,y,opacity=1){
 const q=mesh(p,new T.RingGeometry(r1,r2,64),lit(color,{transparent:true,depthWrite:false,opacity,side:T.DoubleSide}),0,y,0);q.rotation.x=-pi/2;return q
}
function sign(p,s,fg,bg,w,h,x,y,z){
 const cv=document.createElement("canvas");cv.width=Math.min(1024,Math.round(222*w/h));cv.height=222;
 const ctx=cv.getContext("2d");ctx.fillStyle=bg;ctx.fillRect(0,0,cv.width,222);
 ctx.font='900 '+(s.length<=2?198:140)+'px "Arial Black","Microsoft YaHei","Noto Sans CJK SC",Arial,sans-serif';
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=fg;ctx.fillText(s,cv.width*.5,222*.54,cv.width*.9);
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return mesh(p,new T.PlaneGeometry(w,h),lit(0xffffff,{map}),x,y,z)
}
const de=1451065,Pn=3491422,bi=5335425,Rc=16757284;
// 游戏原版材质打包与几何合并。
const kt=T, Jn=T.Vector3, qt=pi, In=42, Ee=(s,t=0,e=1)=>Math.max(t,Math.min(s,e));
function Ff(list){
 const out=new T.BufferGeometry();
 for(const [name,a] of Object.entries(list[0].attributes)){
   const arr=new Float32Array(list.reduce((n,o)=>n+o.attributes[name].array.length,0));
   let i=0;
   for(const o of list){const buf=o.attributes[name].array;arr.set(buf,i);i+=buf.length}
   out.setAttribute(name,new T.BufferAttribute(arr,a.itemSize))
 }
 const idx=[];let n=0;
 for(const o of list){
    if(o.index)for(const i of o.index.array)idx.push(n+i);
    else for(let i=0;i<o.attributes.position.count;i++)idx.push(n+i);
    n+=o.attributes.position.count;
 }
 out.setIndex(idx);return out
}
function Is(s,t,e){
  let n=document.createElement("canvas");
  n.width=s,n.height=t,e(n.getContext("2d"),s,t);
  let i=new kt.CanvasTexture(n);
  return i.colorSpace=kt.SRGBColorSpace,i.anisotropy=4,i
}
function ke(s,t,e,n=0,i=0,r=0){
  let o=new kt.Mesh(s,t);
  return e.add(o),o.position.set(n,i,r),o
}
function un(s,t={}){
  return new kt.MeshBasicMaterial({color:s,toneMapped:!1,...t})
}
function h0(s,t={}){
  return new kt.MeshStandardMaterial({color:s,...t})
}
function $n(s,t,e,n,i,r,o,a=0,l=!1,c=1){
  let h=ke(new kt.PlaneGeometry(e,n),un(16777215,{map:t,transparent:c!==1,opacity:c,depthWrite:c===1}),s,i,r,o);
  return h.rotation.set(l?-qt/2:0,a,0,"YXZ"),h
}
var pM=[h0(16777215,{vertexColors:!0,roughness:.63,metalness:.16}),un(16777215,{vertexColors:!0})],We=class{
  constructor(t){
    this.par=t,this.groups=[[],[]]
  }
  add(t,e,n,i,r,o,a,l,c){
    (o||a||l)&&t.applyMatrix4(new kt.Matrix4().makeRotationFromEuler(new kt.Euler(o,a,l,"YXZ"))),t.translate(n,i,r);
    let h=new kt.Color(e),u=new Float32Array(t.attributes.position.count*3);
    for(let f=0;
    f<u.length;
    f+=3)u[f]=h.r,u[f+1]=h.g,u[f+2]=h.b;
    t.setAttribute("color",new kt.BufferAttribute(u,3)),this.groups[c?1:0].push(t)
  }
  b(t,e,n,i,r,o,a,l=0,c=!1,h=0,u=0){
    this.add(new kt.BoxGeometry(r,o,a),t,e,n,i,u,l,h,c)
  }
  cyl(t,e,n,i,r,o,a="y",l=!1,c=16){
    this.add(new kt.CylinderGeometry(r,r,o,c),t,e,n,i,a==="z"?qt/2:0,0,a==="x"?qt/2:0,l)
  }
  pipe(t,e,n,i=20){
    this.add(new kt.TubeGeometry(new kt.CatmullRomCurve3(n.map(r=>new Jn(...r))),i,e,8,!1),t,0,0,0,0,0,0,!1)
  }
  end(t=!1){
    this.groups.forEach((e,n)=>{
      if(!e.length)return;
      let i=new Map;
      for(let r of e){
        let o=0;
        if(t){
          r.computeBoundingBox();
          let a=r.boundingBox.getCenter(new Jn);
          o=r.boundingBox.getSize(new Jn).length()>14?"far":Math.floor(a.x/6)*32+Math.floor(a.z/6)
        }
        i.has(o)||i.set(o,[]),i.get(o).push(r)
      }
      for(let r of i.values()){
        let o=Ff(r,!1);
        o.computeBoundingSphere();
        let a=ke(o,pM[n],this.par);
        a.receiveShadow=n===0,t&&n===0&&(a.userData.staticStructure=!0)
      }
      e.length=0
    })
  }
};
function mountFixtures(scene,soft){
  const ink=0x132137, plum=0x312b62, purple=0x8665f8, pink=0xff93bd, mint=0x75ffec, gold=0xffb521;
  const pair=[-1,1], quarter=[0,1,2,3].map(k=>k*Math.PI/2);
  const props=[];
  function rounded(c,x,y,w,h,r,color){
    c.fillStyle=color;
    c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
  }
  // A rounded, bevelled square tube, indexed like the stock box geometry.
  function shell(b,color,width,y0,y1,r,glow=false){
    const pos=[],uv=[],ids=[],n=soft?2:4,N=(n+1)*4,h=width/2,k=Math.min((y1-y0)*.27,r*.55);
    for(const [y,dr] of [[y0,k],[y0+k,0],[y1-k,0],[y1,k]]){
      for(let j=0;j<4;j++)for(let z=0;z<=n;z++){
        const a=(j+z/n)*Math.PI/2;
        pos.push((j===0||j===3?h-r:r-h)+Math.cos(a)*(r-dr),y,(j<2?h-r:r-h)+Math.sin(a)*(r-dr));uv.push(0,0)
      }
    }
    for(let j=0;j<N;j++){
      const q=(j+1)%N;
      for(let step=0;step<3;step++){
        const a=step*N+j,c=step*N+q;ids.push(a,a+N,c,c,a+N,c+N)
      }
      if(j>0&&j<N-1)ids.push(0,j,q,3*N,3*N+q,3*N+j)
    }
    const g=new kt.BufferGeometry;
    g.setAttribute('position',new kt.Float32BufferAttribute(pos,3));
    g.setAttribute('uv',new kt.Float32BufferAttribute(uv,2));g.setIndex(ids);g.computeVertexNormals();
    b.add(g,color,0,0,0,0,0,0,glow)
  }
  function wrap(group,map,w,h,y,z){
    const planes=quarter.map(a=>new kt.PlaneGeometry(w,h).translate(0,y,z).rotateY(a));
    const o=ke(Ff(planes),un(0xffffff,{map,alphaTest:.5}),group);o.name='fixture-face'
  }
  function eachSide(b,fn){
    for(const a of quarter){
      const c=Math.cos(a),s=Math.sin(a);
      fn((color,x,y,z,w,h,d,glow=false,tilt=0)=>b.b(color,x*c+z*s,y,z*c-x*s,w,h,d,a,glow,tilt),a)
    }
  }
  function locker(){
    const group=new kt.Group,b=new We(group);
    shell(b,ink,1.48,.01,.18,.15);shell(b,0x7361c4,1.44,.15,.31,.14);
    shell(b,0x95fcff,1.436,.257,.298,.14,true);shell(b,purple,1.39,.29,2.07,.15);
    shell(b,plum,1.42,1.414,1.496,.14);shell(b,0xc6a6ff,1.464,1.48,2.14,.19);
    shell(b,0x7955cb,1.36,2.11,2.2,.17);
    // One ear on each corner. The inset pink triangles are visible from either side.
    for(const x of pair)for(const z of pair){
      const g=new kt.CylinderGeometry(.044,.311,.371,4).rotateY(Math.PI/4);
      const p=g.attributes.position;
      for(let i=0;i<p.count;i++)if(p.getY(i)>0){
        p.setX(i,p.getX(i)+.11*x);p.setZ(i,p.getZ(i)+.11*z)
      }
      g.computeVertexNormals();b.add(g,purple,.428*x,2.31,.428*z,0,0,0,false)
    }
    eachSide(b,(box,a)=>{
      for(const x of pair){
        const v=new kt.BufferGeometry;
        v.setAttribute('position',new kt.Float32BufferAttribute([.296*x,2.164,.642,.578*x,2.164,.642,.532*x,2.416,.597],3));
        v.setAttribute('uv',new kt.Float32BufferAttribute([0,0,0,0,0,0],2));
        v.setIndex(x>0?[0,1,2]:[2,1,0]);v.computeVertexNormals();b.add(v,pink,0,0,0,0,a,0,true);
        box(0xb798ff,.505*x,.865,.692,.057,.99,.056);
        box(0x6e4ddd,.474*x,.857,.704,.015,.99,.03)
      }
      box(plum,0,.858,.699,.91,1.029,.028);
      box(0xac91fd,0,.854,.708,.847,.958,.036);
      box(0x8068cc,0,.480,.728,.838,.2,.015);
      box(plum,.29,.92,.734,.099,.32,.048);
      box(0xf2ecff,.29,.92,.764,.057,.246,.038,true);
      for(let j=0;j<3;j++)box(plum,0,.429+j*.056,.742,.62,.023,.018);
      box(0xe3d6ff,0,1.406,.71,.37,.053,.046,true);
    });
    b.end();
    const face=Is(512,232,c=>{
      rounded(c,0,0,512,232,78,'#6955b5');rounded(c,6,7,500,218,73,'#151d42');
      const fade=c.createLinearGradient(0,15,0,210);fade.addColorStop(0,'#314178');fade.addColorStop(.74,'#101836');
      rounded(c,19,19,474,193,63,fade);
      c.lineCap='round';c.lineWidth=14;c.strokeStyle='#a2fff2';
      for(const d of pair){
        const x=256+d*99;
        rounded(c,x-14,66,28,67,14,'#a2fff2');rounded(c,x-7,74,11,18,5,'#f9ffff');
        rounded(c,x-28+d*38,135,55,18,9,'#ff91b8');
        c.beginPath();c.moveTo(256,123);c.bezierCurveTo(256+d*3,155,256+d*37,159,256+d*45,129);c.stroke()
      }
      for(let j=0;j<4;j++)rounded(c,55+j*14,34,9,10,4,j===3?'#65fff1':'#737db4');
      rounded(c,403,33,50,9,4,'#737db4')
    });
    wrap(group,face,1.11,.493,1.825,.74);
    const print=Is(200,195,c=>{
      c.fillStyle='#ede6ff';
      for(const [x,y,a] of [[26,86,-.45],[72,44,-.16],[128,44,.16],[174,86,.45]]){
        c.beginPath();c.ellipse(x,y,18,27,a,0,Math.PI*2);c.fill()
      }
      c.beginPath();c.moveTo(100,76);
      c.bezierCurveTo(78,76,39,131,39,150);
      c.bezierCurveTo(42,194,89,171,100,171);
      c.bezierCurveTo(111,171,158,194,161,150);
      c.bezierCurveTo(161,131,122,76,100,76);c.fill()
    });
    wrap(group,print,.33,.322,.94,.731);

    return group
  }
  return locker()
}
function makeSweetsFx5(scene){
  const root=new kt.Group();scene.add(root);
  function child(parent){
    const g=new kt.Group();parent.add(g);return g
  }
  function disk(parent,inner,outer,color,opacity,y){
    const m=ke(new kt.RingGeometry(inner,outer,36),un(color,{transparent:true,opacity,depthWrite:false,side:kt.DoubleSide}),parent,0,y,0);
    m.rotation.x=-Math.PI/2;return m
  }
  const dot=(b,c,x,y,z,w,h,d,lit=false)=>b.add(new kt.SphereGeometry(1,9,6).scale(w,h,d),c,x,y,z,0,0,0,lit);
  // 蜂蜜夹心小熊饼干，附环形提示和会摇摆的蜜滴。
  const biscuit=new kt.Group(),cake=new We(biscuit);
  cake.cyl(0x983e27,0,.056,0,.63,.095,"y",false,28);
  cake.cyl(0xffdc73,0,.114,0,.61,.045,"y",false,28);
  cake.cyl(0xe98733,0,.153,0,.63,.068,"y",false,28);
  cake.cyl(0xffbb55,0,.192,0,.59,.038,"y",false,28);
  dot(cake,0xffe79b,0,.214,0,.487,.034,.46);
  for(let k=0;k<22;k++){
    const a=k*qt/11;dot(cake,k%2?0xffef98:0xde7436,Math.sin(a)*.54,.219,Math.cos(a)*.54,.031,.022,.031)
  }
  for(let k of [-1,1]){
    dot(cake,0xe98538,k*.428,.123,-.433,.215,.115,.21);
    dot(cake,0xffbc53,k*.428,.188,-.433,.175,.068,.173);
    dot(cake,0xff8e71,k*.428,.225,-.433,.092,.044,.097);
    dot(cake,0x51243c,k*.21,.251,-.047,.064,.037,.081);
    dot(cake,0xfffcf0,k*.21-.019,.287,-.075,.021,.01,.023,true);
    dot(cake,0xff7887,k*.305,.246,.087,.08,.024,.047)
  }
  dot(cake,0xfff6d4,0,.249,.114,.18,.041,.128);
  dot(cake,0x6f3827,0,.289,.078,.054,.026,.04);
  cake.pipe(0x783324,.015,[[-.095,.282,.14],[0,.295,.17],[.095,.282,.14]],6);
  cake.end();
  const cookies=[];
  for(let i=0;i<3;i++){
    const group=child(root),model=biscuit.clone();group.add(model);
    const rim=disk(group,.838,.898,0xffb427,.83,.037);
    const sparkle=child(group),sugar=new We(sparkle);
    sugar.add(new kt.SphereGeometry(1,4,2).scale(.085,.136,.085),0xffca40,0,0,0,0,0,0,true);
    for(let k of [-1,1])dot(sugar,0xfff1ae,k*.135,-.082,0,.032,.032,.032,true);
    sugar.end();cookies.push({group,model,rim,sparkle})
  }
  // 泡泡的面部、光斑与外壳共用相同的视角朝向。
  const orb=child(root),film=un(0x41defa,{opacity:.42,transparent:true,depthWrite:false});
  ke(new kt.SphereGeometry(.35,20,12),film,orb);
  ke(new kt.RingGeometry(.321,.355,40),un(0x82f8ff,{side:kt.DoubleSide}),orb);
  const fizz=new We(orb);
  for(let k of [-1,1]){
    dot(fizz,0x163f67,k*.124,-.003,.325,.036,.053,.021,true);
    dot(fizz,0xff9dbc,k*.19,-.061,.298,.05,.024,.015,true)
  }
  dot(fizz,0xffffff,-.145,.181,.26,.08,.042,.031,true);
  dot(fizz,0xfefffd,-.043,.237,.25,.028,.026,.024,true);
  dot(fizz,0xd1ffff,.146,-.195,.253,.063,.022,.018,true);
  dot(fizz,0x123d70,0,-.043,.349,.031,.04,.013,true);
  for(let k=0;k<5;k++){
    const a=k*1.25;
    dot(fizz,k%2?0x70ffff:0xffffff,.38*Math.sin(a),.373*Math.cos(a),0,.027,.027,.027,true)
  }
  fizz.end();
  const guide=child(root),mark=disk(guide,.67,.72,0x6cfcff,.87,.065);
  const line=ke(new kt.BoxGeometry(.064,.024,1),un(0x88eeff,{transparent:true,opacity:.7,depthWrite:false}),guide);
  const splash=child(root),pearl=new kt.IcosahedronGeometry(.074,0),tint=un(0xffffff);
  for(let i=0;i<9;i++)ke(pearl,tint,splash);
  return {root,cookies,orb,guide,mark,line,splash,tint}
}
function buildLift57(scene){
  const navy=0x112338,blue=0x305684,deep=0x080e23,cream=0xfff4da,ivory=0xfffff0,peach=0xff7c95,
    gold=0xffb943,yellow=0xffe79e,sea=0x60ffdb,turq=0x13adbc,slate=0x456283,
    pi=Math.PI,both=[-1,1];
  const group=(par,x=0,y=0,z=0)=>{let q=new kt.Group();par.add(q);q.position.set(x,y,z);return q};
  const root=group(scene,0,0,-In);
  root.name="lift57";
  // 脚本只读门扇的实际轨道位置，可在同一场景换轮时复用。
  const doors=scene.children.filter(q=>q.isGroup&&Math.abs(q.position.z+In-.63)<.0001&&Math.abs(q.position.x)>.1&&
    q.children.some(o=>o.geometry?.type==="BoxGeometry"&&Math.abs(o.geometry.parameters.width-.08)<.001))
      .sort((a,b)=>a.position.x-b.position.x);
  const batch=(par,draw)=>{const mesh=new We(par);draw(mesh);mesh.end()};
  function pad(b,c,x,y,z,w,h,d,expo=.71,angle=0,lit=false){
    const geom=new kt.SphereGeometry(1,w>.55?20:12,w>.55?12:8);
    if(expo!==1){
      const pts=geom.attributes.position.array,nrm=geom.attributes.normal.array;
      for(let j=0;j<pts.length;j++){
        let a=Math.abs(pts[j])<1e-5?0:pts[j];
        nrm[j]=Math.sign(a)*Math.abs(a)**(2-expo);
        pts[j]=Math.sign(a)*Math.abs(a)**expo
      }
      geom.normalizeNormals()
    }
    geom.scale(w*.5,h*.5,d*.5);
    b.add(geom,c,x,y,z,0,0,angle,lit)
  }
  function tag(parent,x,y,z,width,height,label,color,background){
    const ratio=width/height;
    const map=Is(800,Math.round(800/ratio),(c,w,h)=>{
      c.fillStyle=background;c.fillRect(0,0,w,h);
      c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";
      c.font='bold '+(h*.74)+'px "Microsoft YaHei","Noto Sans CJK SC",sans-serif';
      c.fillText(label,w/2,h*.535,w*.89)
    });
    return $n(parent,map,width,height,x,y,z)
  }
  function star(b,x,y,z,r,c){
    for(let i=0;i<4;i++){
      const a=i*pi/2,dx=Math.sin(a),dy=Math.cos(a);
      pad(b,c,x+dx*r*.335,y+dy*r*.335,z,r*.485,r*1.32,.032,.81,-a,true)
    }
  }
  const lhs=group(root,-1.38,1.6,.63),rhs=group(root,1.38,1.6,.63);
  const conductor=group(lhs,.105,0,.233),eyes=group(conductor),ears=[],hand=group(conductor,.551,-.488,.027);
  // 软垫式乘务兔，独立双耳、眨眼、车长帽、胸章和招手关节。
  for(const k of both){
    const ear=group(conductor,k*.371,.305,-.037);ears.push(ear);
    batch(ear,b=>{
      pad(b,cream,0,.361,0,.345,.922,.244,.782);
      pad(b,peach,0,.418,.092,.186,.66,.093,.862);
      pad(b,ivory,-.066,.702,.102,.053,.092,.035)
    })
  }
  batch(conductor,b=>{
    pad(b,deep,0,-.24,-.023,1.69,1.15,.226,.576);
    pad(b,0xe18b7b,0,-.072,.029,1.61,1.12,.326,.523);
    pad(b,cream,0,-.022,.086,1.61,1.09,.349,.514);
    pad(b,blue,0,-.047,.204,1.393,.915,.219,.562);
    pad(b,deep,0,-.046,.239,1.324,.838,.211,.586);
    for(let k of both){
      pad(b,peach,k*.429,-.177,.335,.185,.099,.039,.9,k*.17,true);
      pad(b,ivory,k*.457,-.159,.354,.055,.028,.017,1,0,true);
      pad(b,0xe98e32,k*.795,-.031,.087,.23,.495,.281,.675);
      pad(b,gold,k*.805,-.022,.17,.162,.339,.157,.78);
      pad(b,peach,k*.125,-.624,.08,.344,.271,.176,.699,k*.267);
    }
    b.pipe(sea,.027,[[-.123,-.101,.346],[-.063,-.156,.357],[0,-.141,.36],[.066,-.156,.357],[.127,-.098,.346]],10);
    pad(b,gold,0,-.616,.161,.164,.182,.081,.93);
    pad(b,navy,-.005,.546,.178,.78,.302,.356,.534);
    pad(b,blue,-.005,.651,.194,.975,.309,.352,.575);
    pad(b,gold,-.005,.521,.291,.813,.124,.247,.661);
    pad(b,navy,-.005,.419,.321,.945,.131,.352,.623);
    b.cyl(gold,0,.636,.406,.138,.085,"z");
    star(b,0,.639,.458,.096,cream);
    star(b,-.926,.524,.258,.152,yellow);
    star(b,-.735,.773,.262,.083,sea)
  });
  batch(eyes,b=>{for(let k of both){
    pad(b,sea,k*.31,0,.335,.179,.298,.067,.852,-k*.04,true);
    pad(b,ivory,k*.31-.026,.079,.364,.065,.085,.027,.974,.25,true)
  }});
  batch(hand,b=>{
    pad(b,blue,0,.118,.109,.256,.506,.215,.678);
    pad(b,gold,0,.211,.154,.339,.121,.178,.642);
    pad(b,cream,0,.357,.224,.376,.318,.218,.876);
    for(let k=-1;k<=1;k++)pad(b,cream,.137*k,.49-.055*k*k,.214,.14,.2,.175,.923,-k*.389);
    pad(b,peach,0,.369,.324,.187,.124,.099,.874);
    for(let k=-1;k<=1;k++)pad(b,peach,.134*k,.5-.055*k*k,.297,.073,.075,.06,.923)
  });
  // 面板的圆环代表呼叫和候梯进度，机械压键在按住交互键时下沉。
  const dial=group(rhs,-.109,0,.217),plunger=group(dial),dialGlass=un(gold);
  batch(dial,b=>{
    b.cyl(deep,0,0,-.013,.935,.188,"z",false,40);
    b.cyl(slate,0,0,.047,.898,.121,"z",false,40);
    b.cyl(navy,0,0,.098,.837,.104,"z",false,40);
    for(let j=0;j<12;j++){
      const a=j*pi/6;
      b.cyl(0x607a96,.864*Math.sin(a),.864*Math.cos(a),.11,.024,.025,"z",false,6)
    }
    b.cyl(blue,0,0,.146,.686,.103,"z",false,36);
    b.cyl(deep,0,0,.188,.631,.096,"z",false,36);
  });
  const dialFace=Is(260,260,()=>{}),litDial=un(ivory,{map:dialFace});
  ke(new kt.CircleGeometry(.561,48),litDial,plunger,0,0,.284);
  batch(plunger,b=>{b.cyl(cream,0,0,.218,.586,.11,"z",false,36)});
  const dot=ke(new kt.SphereGeometry(.079,10,8),dialGlass,dial,0,.748,.171);
  const tick=ke(new kt.RingGeometry(.71,.785,64,1,0,pi*2),dialGlass,dial,0,0,.158);
  tick.frustumCulled=false;
  const display=group(root,0,0,.995);
  batch(display,b=>{
    for(const k of both){
      const x=3.074*k;
      b.b(deep,x,1.991,.011,.6,3.778,.128);
      b.b(slate,x,1.991,.075,.486,3.613,.117);
      b.b(navy,x,1.968,.13,.389,3.108,.087);
      for(let y of [.334,3.607])b.cyl(gold,x,y,.151,.089,.1,"z",false,8);
      for(let i=0;i<8;i++)b.b(blue,x,.756+i*.344,.18,.262,.25,.026);
      b.b(deep,3.744*k,1.617,.004,.812,2.51,.171);
      b.b(blue,3.744*k,1.617,.095,.705,2.4,.058);
      b.b(navy,3.744*k,1.617,.13,.579,2.26,.059);
      for(let i=0;i<3;i++){
        let y=.918+i*.696;
        for(let side of both)b.b(gold,3.744*k,y+.127*side,.184,.111,.374,.064,0,true,-k*side*.66)
      }
      for(const y of [.49,2.746])b.cyl(0x6387a7,3.744*k,y,.181,.053,.076,"z",false,8);
    }
  });
  const lamps=Array.from({length:8},(_,j)=>{
    const bar=group(display,0,.756+j*.344,.208);
    batch(bar,b=>{for(let k of both)b.b(cream,k*3.074,0,0,.27,.253,.051)});
    const material=un(0xffffff);
    bar.children[0].material=material;
    return material
  });
  // 舱内嵌板。它置于滑门后侧，开门过程中由真实门扇逐步揭开。
  const inside=group(root,0,0,.358);
  batch(inside,b=>{
    b.b(0x203e59,0,1.57,0,5.43,3.205,.037);
    for(const k of both){
      b.b(deep,2.14*k,1.57,.036,1.117,3.19,.055);
      b.b(0x3b6376,2.14*k,1.57,.07,1.05,3.18,.046);
      b.b(0x4c8491,2.48*k,1.57,.102,.205,3.2,.06);
      b.b(sea,2.55*k,1.57,.14,.07,3.23,.02,0,true);
      b.b(turq,1.52*k,1.57,.036,.055,3.19,.034);
      for(let j=0;j<6;j++)b.b(navy,2.116*k,.38+j*.462,.101,.892,.023,.023);
      b.b(navy,2.136*k,1.04,.119,1.034,.23,.02);
      b.b(0xffd26d,2.136*k,1.082,.157,1.031,.063,.034);
      b.b(cream,1.25*k,2.995,.088,.76,.069,.051,0,true);
    }
    b.b(sea,0,.101,.092,5.25,.091,.034,0,true);
    pad(b,deep,0,1.61,.052,2.57,2.13,.052,.408);
    pad(b,0x135566,0,1.61,.085,2.46,2.03,.047,.406);
    star(b,-.792,2.315,.134,.125,yellow);star(b,.78,2.18,.134,.151,sea)
  });
  tag(inside,0,1.075,.123,1.951,.594,"请 进","#102036","#70ffe2");
  // 脚底分段光带和地面三角，向电梯方向循环。
  const floor=group(root,0,.036,1.75),led=un(gold);
  const markers=[3.35,2.5].map(radius=>{
    let line=group(floor);
    const angle=Math.asin(.66/radius);
    const arc=ke(new kt.RingGeometry(radius-.081,radius,72,1,pi-angle,pi+2*angle),led,line);
    arc.rotation.x=-pi/2;
    batch(line,b=>{
      for(let j=-9;j<=9;j++){
        let a=j*pi/18;
        b.b(cream,(radius-.26)*Math.sin(a),.003,(radius-.26)*Math.cos(a),.074,.016,j%3===0?.25:.139,a,true)
      }
    });
    return line
  });
  const strip=Array.from({length:6},(_,j)=>{
    let mat=un(0xffffff);
    for(let side of both){
      const floor=j<4;
      const q=ke(new kt.BoxGeometry(floor?.834:.697,floor?.018:.141,floor?.152:.036),mat,
        floor?root:inside,side*(floor?.345:.26),floor?.068:2.094-(j-4)*.399,
        floor?1.118+j*.749:.14);
      if(floor)q.rotation.y=-side*.583;
      else q.rotation.z=-side*.67;
    }
    return mat
  });
  const palette=new Map(),originals=[];
  // 断电后所有新部件均只接受手电和已有环境光，不创建光源。
  root.traverse(q=>{
    if(!q.isMesh||!q.material.isMeshBasicMaterial)return;
    const m=q.material;
    let surface=palette.get(m);
    if(!surface){surface=new kt.MeshLambertMaterial({map:m.map,vertexColors:m.vertexColors,side:m.side});palette.set(m,surface)}
    originals.push([q,m,surface])
  });
  const release=scene.userData.releaseCircuit;
  scene.userData.releaseCircuit=()=>{
    release?.();
    for(const [obj,m,d] of originals){obj.material=m;d.dispose()}
  };
  let previous,prevFace,lastArc;
  function update(g,st){
    const t=g.t,called=st.called,arrived=called&&st.left<=0;
    const color=arrived?sea:called?0xff9d58:0xffd05c;
    const fraction=arrived?1:called?Ee(1-st.left/st.total):Ee(g.lever||0);
    const dark=g.blackout;
    if(previous!==dark){
      for(const [q,m,d] of originals)q.material=dark?d:m;
      previous=dark
    }
    // 竖屏用更紧凑的双面板布局。即使正对着门，按钮主体仍然可见。
    const phone=globalThis.innerWidth<globalThis.innerHeight,dx=phone?.414:0;
    const sx=doors.length===2?Math.abs(doors[0].position.x):1.38;
    lhs.position.x=-sx+dx;rhs.position.x=sx-dx;
    const retract=arrived?Ee(1-(sx-1.38)/1.35):1;
    lhs.visible=rhs.visible=retract>.01&&g.p.z+In>1.33;
    lhs.scale.setScalar(Math.max(.001,retract*(phone?.71:1)));rhs.scale.copy(lhs.scale);
    conductor.position.y=.043*Math.sin(t*3);
    conductor.rotation.z=.045*Math.sin(t*2.29);
    eyes.scale.y=.11+.89*Ee(Math.abs((t*1.21)%3.9-.91)*11);
    hand.rotation.z=-.773+.39*Math.sin(t*(called?5:7.4));
    ears.forEach((o,j)=>o.rotation.z=(j===1?-1:1)*(.38+.092*Math.sin(3.67*t+j)));
    plunger.position.z=called?-.029:-.037*fraction;
    const status=called?String(Math.ceil(st.left)):"call";
    if(prevFace!==status){
      const c=dialFace.image.getContext("2d");c.save();
      c.fillStyle=called?"#0f253c":"#ffbf43";c.fillRect(0,0,260,260);
      c.translate(130,130);c.textAlign="center";c.textBaseline="middle";
      if(called){
        c.fillStyle=arrived?"#6cffe2":"#ffc472";c.font="900 146px DejaVu Sans, Arial, sans-serif";
        c.fillText(status,0,6,190)
      }else{
        c.strokeStyle="#1a253e";c.lineWidth=24;c.lineCap="round";c.lineJoin="round";
        c.beginPath();c.moveTo(-63,-8);c.lineTo(0,-63);c.lineTo(63,-8);c.moveTo(0,-53);c.lineTo(0,38);c.moveTo(-47,71);c.lineTo(47,71);c.stroke()
      }
      c.restore();dialFace.needsUpdate=true;prevFace=status
    }
    led.color.setHex(color);
    dialGlass.color.setHex(color);
    dot.position.x=.748*Math.sin(2*pi*fraction);dot.position.y=.748*Math.cos(2*pi*fraction);
    tick.visible=fraction>.001;
    if(tick.visible&&fraction!==lastArc){
      // 两排圆环顶点随进度铺开，保留索引和 UV，避免每帧创建网格。
      const attr=tick.geometry.attributes.position;
      for(let j=0;j<=64;j++){
        const a=2*pi*fraction*(1-j/64),x=Math.sin(a),y=Math.cos(a);
        attr.setXYZ(j,.71*x,.71*y,0);attr.setXYZ(j+65,.785*x,.785*y,0)
      }
      attr.needsUpdate=true;
      tick.geometry.boundingSphere??=new kt.Sphere(new kt.Vector3(),.81);
      lastArc=fraction
    }
    lamps.forEach((m,j)=>{
      m.color.setHex(color).multiplyScalar(j<fraction*8?1:.062)
    });
    markers[0].visible=!arrived;markers[1].visible=arrived;
    strip.forEach((m,j)=>{
      const value=.5+.5*Math.cos(t*5.2+j*1.68);
      m.color.setHex(color).multiplyScalar(.14+.86*value)
    });
    if(dark)for(const [m,s] of palette)s.color.copy(m.color)
  }
  return {root,update}
}
const catalog={
 locker(root){
   const obj=mountFixtures(null,false);
   for(const child of [...obj.children])if(child.name==='fixture-sign'||child.geometry?.type==='PlaneGeometry')obj.remove(child);
   root.add(obj)
 },
 cookie(root){
   const part=makeSweetsFx5(group()).cookies[0];
   root.add(part.group);part.group.rotation.x=.68;
   return t=>{part.rim.material.opacity=.72+.24*Math.sin(5*t);part.sparkle.position.set(0,.59+.072*Math.sin(3*t),0);part.sparkle.rotation.y=t*1.8}
 },
 bubble(root){
   const orb=makeSweetsFx5(group()).orb;root.add(orb);orb.rotation.x=-.16;
   return t=>{orb.position.y=.018*Math.sin(9*t)}
 },
 lift(root){
   const scene=group(root),edge=In;scene.position.z=edge-.8;
   box(scene,1187891,0,2,-edge+.19,6.9,4.22,.24);
   box(scene,Rc,0,4.05,-edge+.44,6.9,.25,.35);
   const doors=[];
   for(const s of [-1,1]){
     box(scene,Pn,s*3.08,1.94,-edge+.47,.64,3.95,.64);
     box(scene,1781314,s*3.08,2,-edge+.84,.29,3.29,.22);
     const door=group(scene,s*1.38,0,-edge+.63);
     box(door,4611960,0,1.63,0,2.76,3.26,.19);
     for(let i=0;i<7;i++)box(door,de,0,.23+i*.43,.104,2.77,.049,.05);
     doors.push([s,door,box(door,16601950,-s*1.29,1.58,.13,.08,2.87,.16,true)])
   }
   sign(scene,'货运电梯   /   EXIT','#142236','#ffcc38',5.45,.82,0,3.65,-edge+.98);
   const lift=buildLift57(scene);
   return t=>{
      const phase=t%13,called=phase>=1,done=phase>=9;
      const slide=Math.min(1,Math.max(0,Math.min(phase-9,13-phase)*1.8));
      for(const [s,door,trim] of doors){
        door.position.x=s*(1.38+2.72*slide*slide*(3-2*slide));
        trim.material.color.setHex(done?3473378:16730433)
      }
      lift.update({t,blackout:false,lever:phase,p:{z:0}},{called,left:Math.max(0,9-phase),total:8})
   }
 },
 terminal(root){
   box(root,de,0,.76,0,1.17,1.52,1.17);box(root,bi,0,.24,0,1.29,.44,1.29);box(root,Pn,0,1.5,0,1.3,.25,1.3);
   const c=5570547;
   for(const s of [-1,1]){
      box(root,1455425,0,.93,.59*s,.81,.42,.06);box(root,1455425,.59*s,.93,0,.06,.42,.81);
      box(root,c,0,.95,.6*s,.62,.115,.09,true);box(root,c,.6*s,.95,0,.09,.115,.62,true)
   }
   box(root,c,0,1.415,0,1.33,.057,1.33,true);
   const crystal=mesh(root,new T.OctahedronGeometry(.35),lit(c),0,2.02,0);
   sign(root,'A','#101c2b','#78ffef',.62,.65,0,2.8,0);
   ring(root,0x33f6dc,1.02,1.085,.01,.72);
   return t=>{crystal.rotation.y=t*1.68;crystal.position.y=2+.073*Math.sin(t*3.1)}
 },
 laser(root){
   const ribbon=mesh(root,new T.BoxGeometry(3.5,.18,.097),lit(16720715,{transparent:true,opacity:.38}),0,1.34);
   box(root,16740214,0,1.34,0,3.5,.032,.046,true);
   for(const s of [-1,1]){
     box(root,2437967,1.66*s,1.34,0,.15,.39,.21);
     box(root,14106186,1.66*s,1.34,0,.17,.16,.24,true);
     box(root,de,1.89*s,1.14,0,.33,2.28,.79);
     box(root,bi,1.89*s,.43,0,.39,.055,.8);
     box(root,1713979,1.89*s,.24,0,.39,.48,.79);
     box(root,Rc,1.89*s,2,0,.39,.21,.815);
     box(root,12057343,1.89*s,1.24,.41,.075,.94,.026,true)
   }
   return t=>{ribbon.material.opacity=.23+.13*Math.sin(t*9)}
 },
 portal(root){
   const g=group(root),c=0xef8adb,r=2.12;g.rotation.x=.49;
   mesh(g,new T.CylinderGeometry(2.27,2.27,.23,64),new T.MeshStandardMaterial({color:0x413769}),0,-.135);
   ring(g,c,r-.085,r+.085,0);ring(g,c,r*.8-.055,r*.8+.055,.001,.7);
   for(let j=0;j<24;j++){const tick=group(g);tick.rotation.y=j*pi/12;box(tick,c,0,.014,r*.895,.14,.026,r*.13,true)}
   const mark=sign(g,'1','#fff8fc','#413769',1.48,2.46,0,.01,0);mark.rotation.x=-pi/2;
   const pulse=ring(g,c,r-.11,r,.07,.86);
   sign(g,'传送环   01','#ef8adb','#19182b',2.72,.6,0,1.67,-.9);
   return t=>{const u=(t*.62)%1;pulse.position.y=.055+u*.97;pulse.material.opacity=(1-u)*.84}
 },
 // 诱饵只显示金色声波。展台并列显示同一圈波纹的多个时相。
 bait(root){
   const g=group(root);g.rotation.x=.58;
   const waves=Array.from({length:3},()=>ring(g,16769620,.93,1,.04));
   mesh(g,new T.CylinderGeometry(.26,.34,.25,36),lit(16769620),0,.13,0);
   return t=>{waves.forEach((wave,i)=>{const q=(t*.65+i/3)%1;wave.scale.setScalar(.38+1.74*q);wave.material.opacity=1-q*q;wave.position.y=.02+.24*(1-q)})}
 },
 // 游戏中为跟随视角的聚光灯。展台使用场景机壳、警示色和原光束色温展示远近光。
 torch(root){
   const g=group(root);g.rotation.set(-.4,-1.27,-.25,'YXZ');
   const barrel=(color,z,r1,r2,depth,litUp=false)=>{
      const b=mesh(g,new T.CylinderGeometry(r1,r2,depth,32),litUp?lit(color):new T.MeshStandardMaterial({color,roughness:.5,metalness:.16}),0,0,z);
      b.rotation.x=pi/2;return b
   };
   barrel(Pn,-.36,.31,.31,1.72);
   for(let i=0;i<10;i++)barrel(de,-1.07+i*.105,.32,.32,.047);
   barrel(de,-1.27,.36,.36,.22);barrel(Rc,-1.16,.356,.356,.064);
   barrel(Rc,.06,.33,.33,.12);barrel(de,.44,.4,.4,.29);
   barrel(bi,.71,.6,.39,.43);barrel(Pn,1,.602,.602,.23);
   barrel(Rc,.95,.612,.612,.09);barrel(de,1.11,.629,.629,.13);
   barrel(0xffcf78,1.17,.53,.53,.041);barrel(0xffeed2,1.2,.462,.462,.034,true);
   barrel(0xfffcee,1.226,.18,.18,.026,true);
   box(g,de,-.09,.305,-.16,.31,.13,.36);
   box(g,Rc,-.09,.379,-.16,.22,.081,.254);
   for(let i=0;i<3;i++)box(g,0x75ffec,-.04,.31,-.46-.105*i,.094,.023,.047,true);
   const mode=mesh(g,new T.CylinderGeometry(.85,.44,.9,32,1,true),lit(0xffeed2,{opacity:.15,transparent:true,depthWrite:false,side:T.DoubleSide}),0,0,1.68);
   mode.rotation.x=pi/2;
   return t=>{mode.material.opacity=.14+.04*Math.cos(2*t)}
 }
};
window.GWProps={
 entries,
 make(id){
   const root=group();root.userData.exhibit=id;
   const animate=catalog[id.slice(5)](root);
   if(animate){root.userData.pose=animate;animate(0)}
   return root
 },
 pose(model,t){model.userData.pose?.(t)}
}
})();

// 5.7 技能徽章与工厂沙盘，图标、场地尺寸和布局取自游戏。
(() => {
'use strict';
const { T, actionSkills, worldMaps } = window.GW;
const props = window.GWProps || {entries:[]};
const maps = [{"size":84,"name":"07 号工厂","desc":"经典四区，利用货箱和走廊摆脱追击。","color":"#ffc34f","boss":"布丁熊总管","local":"发条仓鼠","obstacles":[[-21.8,-6,4.4,0.7,5.9,"wall"],[-13.25,-6,5.5,0.7,5.9,"wall"],[-5.55,-6,3.2,0.7,5.9,"wall"],[-6,-8.05,0.7,4.1,5.9,"wall"],[-6,-15.65,0.7,4.7,5.9,"wall"],[-6,-22.7,0.7,2.6,5.9,"wall"],[-11.65,-12.7,3.2,4.7,2.7,"machine"],[-18.15,-11.8,3.8,2.1,1.95,"box"],[-10.1,-19.7,2.2,2.2,1.16,"box"],[-15.2,-18.45,2.8,3.55,2.7,"tank"],[-21.65,-15.9,2,2,1.2,"box"],[-3,-13.6,2.4,3.9,2.15,"box"],[-12.5,-2.4,2.8,2,1.2,"box"],[-3.1,-3.1,1.7,1.7,4.8,"pillar"],[-5.25,-24,5.5,0.7,5.9,"wall"],[-24,-5.25,0.7,5.5,5.9,"wall"],[-13.2,-24,3.6,0.7,5.9,"wall"],[-24,-13.2,0.7,3.6,5.9,"wall"],[-21.1,-24,5.8,0.7,5.9,"wall"],[-24,-21.1,0.7,5.8,5.9,"wall"],[-24,-27.25,0.72,6.5,5.9,"wall"],[-27.35,-24,6.7,0.72,5.9,"wall"],[-24,-37,0.72,4.8,5.9,"wall"],[-37,-24,4.8,0.72,5.9,"wall"],[-29,-7.2,3.6,2.15,2.23,"box"],[-32.7,-13,0.72,7.2,5.9,"wall"],[-29,-19.8,2.4,3.4,2.7,"tank"],[-38.5,-14.3,3.6,2.6,1.19,"box"],[-37,-5.6,3.2,3,2.7,"machine"],[-7,-30,2.7,4,2.16,"box"],[-14,-34.3,7.4,0.72,5.9,"wall"],[-18.2,-28,3.6,2,1.17,"box"],[-20.5,-38.3,2,2,2.7,"machine"],[-32.5,-32,1.75,1.75,4.8,"pillar"],[-37,-37,3.8,3.7,2.7,"machine"],[-28.5,-28.6,3.4,2.6,1.18,"box"],[-38.6,-30,2,3.8,2.7,"tank"],[-21.8,6,4.4,0.7,5.9,"wall"],[-13.25,6,5.5,0.7,5.9,"wall"],[-5.55,6,3.2,0.7,5.9,"wall"],[-6,8.05,0.7,4.1,5.9,"wall"],[-6,15.65,0.7,4.7,5.9,"wall"],[-6,22.7,0.7,2.6,5.9,"wall"],[-11.65,12.7,3.2,4.7,2.7,"machine"],[-18.15,11.8,3.8,2.1,1.95,"box"],[-10.1,19.7,2.2,2.2,1.16,"box"],[-15.2,18.45,2.8,3.55,2.7,"tank"],[-21.65,15.9,2,2,1.2,"box"],[-3,13.6,2.4,3.9,2.15,"box"],[-12.5,2.4,2.8,2,1.2,"box"],[-3.1,3.1,1.7,1.7,4.8,"pillar"],[-5.25,24,5.5,0.7,5.9,"wall"],[-24,5.25,0.7,5.5,5.9,"wall"],[-13.2,24,3.6,0.7,5.9,"wall"],[-24,13.2,0.7,3.6,5.9,"wall"],[-21.1,24,5.8,0.7,5.9,"wall"],[-24,21.1,0.7,5.8,5.9,"wall"],[-24,27.25,0.72,6.5,5.9,"wall"],[-27.35,24,6.7,0.72,5.9,"wall"],[-24,37,0.72,4.8,5.9,"wall"],[-37,24,4.8,0.72,5.9,"wall"],[-29,7.2,3.6,2.15,2.23,"box"],[-32.7,13,0.72,7.2,5.9,"wall"],[-29,19.8,2.4,3.4,2.7,"tank"],[-38.5,14.3,3.6,2.6,1.19,"box"],[-37,5.6,3.2,3,2.7,"machine"],[-7,30,2.7,4,2.16,"box"],[-14,34.3,7.4,0.72,5.9,"wall"],[-18.2,28,3.6,2,1.17,"box"],[-20.5,38.3,2,2,2.7,"machine"],[-32.5,32,1.75,1.75,4.8,"pillar"],[-37,37,3.8,3.7,2.7,"machine"],[-28.5,31,2.3,4.3,2.7,"machine"],[-33.5,37.6,4.9,1.5,1.2,"box"],[21.8,-6,4.4,0.7,5.9,"wall"],[13.25,-6,5.5,0.7,5.9,"wall"],[5.55,-6,3.2,0.7,5.9,"wall"],[6,-8.05,0.7,4.1,5.9,"wall"],[6,-15.65,0.7,4.7,5.9,"wall"],[6,-22.7,0.7,2.6,5.9,"wall"],[11.65,-12.7,3.2,4.7,2.7,"machine"],[18.15,-11.8,3.8,2.1,1.95,"box"],[10.1,-19.7,2.2,2.2,1.16,"box"],[15.2,-18.45,2.8,3.55,2.7,"tank"],[21.65,-15.9,2,2,1.2,"box"],[3,-13.6,2.4,3.9,2.15,"box"],[12.5,-2.4,2.8,2,1.2,"box"],[3.1,-3.1,1.7,1.7,4.8,"pillar"],[5.25,-24,5.5,0.7,5.9,"wall"],[24,-5.25,0.7,5.5,5.9,"wall"],[13.2,-24,3.6,0.7,5.9,"wall"],[24,-13.2,0.7,3.6,5.9,"wall"],[21.1,-24,5.8,0.7,5.9,"wall"],[24,-21.1,0.7,5.8,5.9,"wall"],[24,-27.25,0.72,6.5,5.9,"wall"],[27.35,-24,6.7,0.72,5.9,"wall"],[24,-37,0.72,4.8,5.9,"wall"],[37,-24,4.8,0.72,5.9,"wall"],[29,-7.2,3.6,2.15,2.23,"box"],[32.7,-13,0.72,7.2,5.9,"wall"],[29,-19.8,2.4,3.4,2.7,"tank"],[38.5,-14.3,3.6,2.6,1.19,"box"],[37,-5.6,3.2,3,2.7,"machine"],[7,-30,2.7,4,2.16,"box"],[14,-34.3,7.4,0.72,5.9,"wall"],[18.2,-28,3.6,2,1.17,"box"],[20.5,-38.3,2,2,2.7,"machine"],[32.5,-32,1.75,1.75,4.8,"pillar"],[37,-37,3.8,3.7,2.7,"machine"],[28.5,-31,2.3,4.3,2.7,"machine"],[33.5,-37.6,4.9,1.5,1.2,"box"],[21.8,6,4.4,0.7,5.9,"wall"],[13.25,6,5.5,0.7,5.9,"wall"],[5.55,6,3.2,0.7,5.9,"wall"],[6,8.05,0.7,4.1,5.9,"wall"],[6,15.65,0.7,4.7,5.9,"wall"],[6,22.7,0.7,2.6,5.9,"wall"],[11.65,12.7,3.2,4.7,2.7,"machine"],[18.15,11.8,3.8,2.1,1.95,"box"],[10.1,19.7,2.2,2.2,1.16,"box"],[15.2,18.45,2.8,3.55,2.7,"tank"],[21.65,15.9,2,2,1.2,"box"],[3,13.6,2.4,3.9,2.15,"box"],[12.5,2.4,2.8,2,1.2,"box"],[3.1,3.1,1.7,1.7,4.8,"pillar"],[5.25,24,5.5,0.7,5.9,"wall"],[24,5.25,0.7,5.5,5.9,"wall"],[13.2,24,3.6,0.7,5.9,"wall"],[24,13.2,0.7,3.6,5.9,"wall"],[21.1,24,5.8,0.7,5.9,"wall"],[24,21.1,0.7,5.8,5.9,"wall"],[24,27.25,0.72,6.5,5.9,"wall"],[27.35,24,6.7,0.72,5.9,"wall"],[24,37,0.72,4.8,5.9,"wall"],[37,24,4.8,0.72,5.9,"wall"],[29,7.2,3.6,2.15,2.23,"box"],[32.7,13,0.72,7.2,5.9,"wall"],[29,19.8,2.4,3.4,2.7,"tank"],[38.5,14.3,3.6,2.6,1.19,"box"],[37,5.6,3.2,3,2.7,"machine"],[7,30,2.7,4,2.16,"box"],[14,34.3,7.4,0.72,5.9,"wall"],[18.2,28,3.6,2,1.17,"box"],[20.5,38.3,2,2,2.7,"machine"],[32.5,32,1.75,1.75,4.8,"pillar"],[37,37,3.8,3.7,2.7,"machine"],[28.5,28.6,3.4,2.6,1.18,"box"],[38.6,30,2,3.8,2.7,"tank"],[-19,0,2.7,3,2.7,"machine"],[19,0,2.7,3,2.7,"machine"],[0,-9,3.2,1.6,1.15,"box"],[0,9,3.2,1.6,1.15,"box"],[-5.1,-36.3,1.75,1.75,4.8,"pillar"],[5.1,-36.3,1.75,1.75,4.8,"pillar"],[8,39,2.3,2,1.23,"box"],[-8,39,2.3,2,1.23,"box"],[16,39,2.3,2,1.23,"box"],[-16,39,2.3,2,1.23,"box"],[-30.3,-3,2.8,2,1.21,"box"],[-30.3,3,2.8,2,1.21,"box"],[30.3,-3,2.8,2,1.21,"box"],[30.3,3,2.8,2,1.21,"box"],[-35,29,1.15,1.15,1.62,"terminal"],[-29,-35,1.15,1.15,1.62,"terminal"],[35,-29,1.15,1.15,1.62,"terminal"],[30,35,1.15,1.15,1.62,"terminal"],[0,0,1.15,1.15,1.62,"terminal"],[-20,20,1.15,1.15,1.62,"terminal"],[20,-20,1.15,1.15,1.62,"terminal"],[-36,0,1.15,1.15,1.62,"terminal"],[36,0,1.15,1.15,1.62,"terminal"],[-2.34,35.3,1.48,1.48,2.5,"locker"],[-32.42,-28.79,1.48,1.48,2.5,"locker"],[-19.07,-19.21,1.48,1.48,2.5,"locker"],[-31.11,26.6,1.48,1.48,2.5,"locker"],[-3.19,18.1,1.48,1.48,2.5,"locker"],[-26.64,0,1.48,1.48,2.5,"locker"],[30.89,-26.6,1.48,1.48,2.5,"locker"],[3.19,-18.1,1.48,1.48,2.5,"locker"],[32.5,27.8,1.48,1.48,2.5,"locker"],[19.07,19.21,1.48,1.48,2.5,"locker"],[26.65,0.22,1.48,1.48,2.5,"locker"],[3.06,-32.79,1.48,1.48,2.5,"locker"]],"zones":[],"gates":[[-16.6,24,0],[24,16.6,1],[-24,-9.7,1],[9.7,-24,0],[-17.9,6,0],[17.9,-6,0],[-6,-11.7,1],[6,11.7,1],[-8.8,-6,0],[8.8,6,0],[-24,16.6,1],[24,-16.6,1],[-16.6,-24,0],[-6,19.7,1],[6,-19.7,1],[16.6,24,0],[16.6,-24,0],[-9.7,24,0],[24,-9.7,1],[-24,9.7,1],[-24,-16.6,1],[9.7,24,0]]},{"size":112,"name":"极光冷库","desc":"冰轨加速但会打滑，蹲下可刹车。","color":"#79eaff","boss":"雪团海豹王","local":"雪泡海獭","obstacles":[[-14,-21.875,0.72,6.25,5.9,"wall"],[-14,-9.025,0.72,12.45,5.9,"wall"],[-14,9.025,0.72,12.45,5.9,"wall"],[-14,21.875,0.72,6.25,5.9,"wall"],[-14,-48.375,0.72,7.25,5.9,"wall"],[-14,-38.125,0.72,6.25,5.9,"wall"],[-14,38.125,0.72,6.25,5.9,"wall"],[-14,48.375,0.72,7.25,5.9,"wall"],[-24,-21.875,0.72,6.25,5.9,"wall"],[-24,-9.025,0.72,12.45,5.9,"wall"],[-24,9.025,0.72,12.45,5.9,"wall"],[-24,21.875,0.72,6.25,5.9,"wall"],[-24,-48.375,0.72,7.25,5.9,"wall"],[-24,-38.125,0.72,6.25,5.9,"wall"],[-24,38.125,0.72,6.25,5.9,"wall"],[-24,48.375,0.72,7.25,5.9,"wall"],[-40,-21.875,0.72,6.25,5.9,"wall"],[-40,-9.025,0.72,12.45,5.9,"wall"],[-40,9.025,0.72,12.45,5.9,"wall"],[-40,21.875,0.72,6.25,5.9,"wall"],[-40,-48.375,0.72,7.25,5.9,"wall"],[-40,-38.125,0.72,6.25,5.9,"wall"],[-40,38.125,0.72,6.25,5.9,"wall"],[-40,48.375,0.72,7.25,5.9,"wall"],[-11.875,-10,4.25,0.72,5.9,"wall"],[-4.275,-10,3.95,0.72,5.9,"wall"],[4.275,-10,3.95,0.72,5.9,"wall"],[11.875,-10,4.25,0.72,5.9,"wall"],[-36.875,-12,6.25,0.72,5.9,"wall"],[-27.125,-12,6.25,0.72,5.9,"wall"],[27.125,-12,6.25,0.72,5.9,"wall"],[36.875,-12,6.25,0.72,5.9,"wall"],[-11.875,-25,4.25,0.72,5.9,"wall"],[-4.475,-25,3.55,0.72,5.9,"wall"],[4.475,-25,3.55,0.72,5.9,"wall"],[11.875,-25,4.25,0.72,5.9,"wall"],[-11.875,-35,4.25,0.72,5.9,"wall"],[-4.475,-35,3.55,0.72,5.9,"wall"],[4.475,-35,3.55,0.72,5.9,"wall"],[11.875,-35,4.25,0.72,5.9,"wall"],[-49.375,-25,3.25,0.72,5.9,"wall"],[-39,-25,10.5,0.72,5.9,"wall"],[-27.125,-25,6.25,0.72,5.9,"wall"],[-49.375,-35,3.25,0.72,5.9,"wall"],[-39,-35,10.5,0.72,5.9,"wall"],[-27.125,-35,6.25,0.72,5.9,"wall"],[27.125,-25,6.25,0.72,5.9,"wall"],[39,-25,10.5,0.72,5.9,"wall"],[49.375,-25,3.25,0.72,5.9,"wall"],[27.125,-35,6.25,0.72,5.9,"wall"],[39,-35,10.5,0.72,5.9,"wall"],[49.375,-35,3.25,0.72,5.9,"wall"],[14,-21.875,0.72,6.25,5.9,"wall"],[14,-9.025,0.72,12.45,5.9,"wall"],[14,9.025,0.72,12.45,5.9,"wall"],[14,21.875,0.72,6.25,5.9,"wall"],[14,-48.375,0.72,7.25,5.9,"wall"],[14,-38.125,0.72,6.25,5.9,"wall"],[14,38.125,0.72,6.25,5.9,"wall"],[14,48.375,0.72,7.25,5.9,"wall"],[24,-21.875,0.72,6.25,5.9,"wall"],[24,-9.025,0.72,12.45,5.9,"wall"],[24,9.025,0.72,12.45,5.9,"wall"],[24,21.875,0.72,6.25,5.9,"wall"],[24,-48.375,0.72,7.25,5.9,"wall"],[24,-38.125,0.72,6.25,5.9,"wall"],[24,38.125,0.72,6.25,5.9,"wall"],[24,48.375,0.72,7.25,5.9,"wall"],[40,-21.875,0.72,6.25,5.9,"wall"],[40,-9.025,0.72,12.45,5.9,"wall"],[40,9.025,0.72,12.45,5.9,"wall"],[40,21.875,0.72,6.25,5.9,"wall"],[40,-48.375,0.72,7.25,5.9,"wall"],[40,-38.125,0.72,6.25,5.9,"wall"],[40,38.125,0.72,6.25,5.9,"wall"],[40,48.375,0.72,7.25,5.9,"wall"],[-11.875,10,4.25,0.72,5.9,"wall"],[-4.275,10,3.95,0.72,5.9,"wall"],[4.275,10,3.95,0.72,5.9,"wall"],[11.875,10,4.25,0.72,5.9,"wall"],[-36.875,12,6.25,0.72,5.9,"wall"],[-27.125,12,6.25,0.72,5.9,"wall"],[27.125,12,6.25,0.72,5.9,"wall"],[36.875,12,6.25,0.72,5.9,"wall"],[-11.875,25,4.25,0.72,5.9,"wall"],[-4.475,25,3.55,0.72,5.9,"wall"],[4.475,25,3.55,0.72,5.9,"wall"],[11.875,25,4.25,0.72,5.9,"wall"],[-11.875,35,4.25,0.72,5.9,"wall"],[-4.475,35,3.55,0.72,5.9,"wall"],[4.475,35,3.55,0.72,5.9,"wall"],[11.875,35,4.25,0.72,5.9,"wall"],[-49.375,25,3.25,0.72,5.9,"wall"],[-39,25,10.5,0.72,5.9,"wall"],[-27.125,25,6.25,0.72,5.9,"wall"],[-49.375,35,3.25,0.72,5.9,"wall"],[-39,35,10.5,0.72,5.9,"wall"],[-27.125,35,6.25,0.72,5.9,"wall"],[27.125,25,6.25,0.72,5.9,"wall"],[39,25,10.5,0.72,5.9,"wall"],[49.375,25,3.25,0.72,5.9,"wall"],[27.125,35,6.25,0.72,5.9,"wall"],[39,35,10.5,0.72,5.9,"wall"],[49.375,35,3.25,0.72,5.9,"wall"],[-48,48,1.15,1.15,1.62,"terminal"],[-32,-47,1.15,1.15,1.62,"terminal"],[48,-48,1.15,1.15,1.62,"terminal"],[32,47,1.15,1.15,1.62,"terminal"],[0,0,1.15,1.15,1.62,"terminal"],[-8,18,1.15,1.15,1.62,"terminal"],[32,-19,1.15,1.15,1.62,"terminal"],[-48,0,1.15,1.15,1.62,"terminal"],[48,0,1.15,1.15,1.62,"terminal"],[-7,-5,1.72,1.72,4.8,"pillar"],[-29,-5,2.6,2.75,1.16,"box"],[-36,-5,3.2,2.8,2.7,"machine"],[-46,-5,3.2,2.8,2.7,"machine"],[-7,-17,2.6,2.75,1.16,"box"],[-29,-17,3.2,2.8,2.7,"machine"],[-36,-17,2.6,2.75,2.17,"box"],[-46,-17,2.6,2.75,2.17,"box"],[-7,-41,2.6,2.75,2.17,"box"],[-29,-41,2.46,3.5,2.7,"tank"],[-36,-41,1.72,1.72,4.8,"pillar"],[-7,-50,1.72,1.72,4.8,"pillar"],[-36,-50,3.2,2.8,2.7,"machine"],[-51,-9,3.2,2.8,2.7,"machine"],[-3,-3,1.72,1.72,4.8,"pillar"],[-7,5,2.46,3.5,2.7,"tank"],[-29,5,1.72,1.72,4.8,"pillar"],[-36,5,2.6,2.75,1.16,"box"],[-46,5,2.6,2.75,1.16,"box"],[-29,17,2.6,2.75,1.16,"box"],[-36,17,3.2,2.8,2.7,"machine"],[-46,17,3.2,2.8,2.7,"machine"],[-7,41,3.2,2.8,2.7,"machine"],[-29,41,2.6,2.75,2.17,"box"],[-36,41,2.46,3.5,2.7,"tank"],[-7,50,2.46,3.5,2.7,"tank"],[-29,50,1.72,1.72,4.8,"pillar"],[-36,50,2.6,2.75,1.16,"box"],[-51,9,3.2,2.8,2.7,"machine"],[-3,3,1.72,1.72,4.8,"pillar"],[7,-5,2.46,3.5,2.7,"tank"],[29,-5,1.72,1.72,4.8,"pillar"],[36,-5,2.6,2.75,1.16,"box"],[46,-5,2.6,2.75,1.16,"box"],[7,-17,1.72,1.72,4.8,"pillar"],[36,-17,3.2,2.8,2.7,"machine"],[46,-17,3.2,2.8,2.7,"machine"],[7,-41,3.2,2.8,2.7,"machine"],[29,-41,2.6,2.75,2.17,"box"],[36,-41,2.46,3.5,2.7,"tank"],[7,-50,2.46,3.5,2.7,"tank"],[29,-50,1.72,1.72,4.8,"pillar"],[36,-50,2.6,2.75,1.16,"box"],[51,-9,3.2,2.8,2.7,"machine"],[3,-3,1.72,1.72,4.8,"pillar"],[7,5,1.72,1.72,4.8,"pillar"],[29,5,2.6,2.75,1.16,"box"],[36,5,3.2,2.8,2.7,"machine"],[46,5,3.2,2.8,2.7,"machine"],[7,17,2.6,2.75,1.16,"box"],[29,17,3.2,2.8,2.7,"machine"],[36,17,2.6,2.75,2.17,"box"],[46,17,2.6,2.75,2.17,"box"],[7,41,2.6,2.75,2.17,"box"],[29,41,2.46,3.5,2.7,"tank"],[36,41,1.72,1.72,4.8,"pillar"],[7,50,1.72,1.72,4.8,"pillar"],[36,50,3.2,2.8,2.7,"machine"],[51,9,3.2,2.8,2.7,"machine"],[3,3,1.72,1.72,4.8,"pillar"],[-2.34,49.3,1.48,1.48,2.5,"locker"],[-45,-43,1.48,1.48,2.5,"locker"],[-11.2,-20.72,1.48,1.48,2.5,"locker"],[-52,-19.6,1.48,1.48,2.5,"locker"],[-45,43,1.48,1.48,2.5,"locker"],[-11.21,21.15,1.48,1.48,2.5,"locker"],[-52,19.6,1.48,1.48,2.5,"locker"],[-43.52,0,1.48,1.48,2.5,"locker"],[45,-43,1.48,1.48,2.5,"locker"],[11.42,-19.02,1.48,1.48,2.5,"locker"],[52,-19.6,1.48,1.48,2.5,"locker"],[45,43,1.48,1.48,2.5,"locker"],[11.32,22,1.48,1.48,2.5,"locker"],[52,19.6,1.48,1.48,2.5,"locker"],[43.57,0.21,1.48,1.48,2.5,"locker"],[3.57,-48.79,1.48,1.48,2.5,"locker"]],"zones":[{"x":-19,"z":0,"w":6.1,"d":103,"kind":"ice","color":"#54caff"},{"x":0,"z":-30,"w":104,"d":6,"kind":"ice","color":"#54caff"},{"x":19,"z":0,"w":6.1,"d":103,"kind":"ice","color":"#54caff"},{"x":0,"z":30,"w":104,"d":6,"kind":"ice","color":"#54caff"}],"gates":[[-32,-35,0],[14,43,1],[40,43,1],[8,35,0],[46,35,0],[-24,-17,1],[-8,-10,0],[-46,-25,0],[14,-17,1],[40,-17,1],[-8,25,0],[32,25,0],[-14,17,1],[-40,17,1],[8,-25,0],[46,-25,0],[24,17,1],[8,10,0],[-32,25,0],[-24,-43,1],[-32,-12,0],[-46,-35,0]]},{"size":120,"name":"熔芯铸造厂","desc":"橙色热区消耗体力，蓝色冷却区快速恢复。","color":"#ff935c","boss":"桃焰小龙王","local":"焦糖虎崽","obstacles":[[-6.25,-10,7.5,0.72,5.9,"wall"],[6.25,-10,7.5,0.72,5.9,"wall"],[-23.875,-27,6.25,0.72,5.9,"wall"],[-10.125,-27,14.25,0.72,5.9,"wall"],[10.125,-27,14.25,0.72,5.9,"wall"],[23.875,-27,6.25,0.72,5.9,"wall"],[-38.375,-43,9.25,0.72,5.9,"wall"],[-23.5,-43,13.5,0.72,5.9,"wall"],[-8.125,-43,10.25,0.72,5.9,"wall"],[8.125,-43,10.25,0.72,5.9,"wall"],[23.5,-43,13.5,0.72,5.9,"wall"],[38.375,-43,9.25,0.72,5.9,"wall"],[31.375,-10,2.75,0.72,5.9,"wall"],[37.625,-10,2.75,0.72,5.9,"wall"],[-37.625,-10,2.75,0.72,5.9,"wall"],[-31.375,-10,2.75,0.72,5.9,"wall"],[-55.125,-24,3.75,0.72,5.9,"wall"],[-47.875,-24,3.75,0.72,5.9,"wall"],[47.875,-24,3.75,0.72,5.9,"wall"],[55.125,-24,3.75,0.72,5.9,"wall"],[-10,-6.25,0.72,7.5,5.9,"wall"],[-10,6.25,0.72,7.5,5.9,"wall"],[-27,-23.875,0.72,6.25,5.9,"wall"],[-27,-10.125,0.72,14.25,5.9,"wall"],[-27,10.125,0.72,14.25,5.9,"wall"],[-27,23.875,0.72,6.25,5.9,"wall"],[-43,-38.375,0.72,9.25,5.9,"wall"],[-43,-23.5,0.72,13.5,5.9,"wall"],[-43,-8.125,0.72,10.25,5.9,"wall"],[-43,8.125,0.72,10.25,5.9,"wall"],[-43,23.5,0.72,13.5,5.9,"wall"],[-43,38.375,0.72,9.25,5.9,"wall"],[-10,31.375,0.72,2.75,5.9,"wall"],[-10,37.625,0.72,2.75,5.9,"wall"],[-10,-37.625,0.72,2.75,5.9,"wall"],[-10,-31.375,0.72,2.75,5.9,"wall"],[-24,-55.125,0.72,3.75,5.9,"wall"],[-24,-47.875,0.72,3.75,5.9,"wall"],[-24,47.875,0.72,3.75,5.9,"wall"],[-24,55.125,0.72,3.75,5.9,"wall"],[-6.25,10,7.5,0.72,5.9,"wall"],[6.25,10,7.5,0.72,5.9,"wall"],[-23.875,27,6.25,0.72,5.9,"wall"],[-10.125,27,14.25,0.72,5.9,"wall"],[10.125,27,14.25,0.72,5.9,"wall"],[23.875,27,6.25,0.72,5.9,"wall"],[-38.375,43,9.25,0.72,5.9,"wall"],[-23.5,43,13.5,0.72,5.9,"wall"],[-8.125,43,10.25,0.72,5.9,"wall"],[8.125,43,10.25,0.72,5.9,"wall"],[23.5,43,13.5,0.72,5.9,"wall"],[38.375,43,9.25,0.72,5.9,"wall"],[31.375,10,2.75,0.72,5.9,"wall"],[37.625,10,2.75,0.72,5.9,"wall"],[-37.625,10,2.75,0.72,5.9,"wall"],[-31.375,10,2.75,0.72,5.9,"wall"],[-55.125,24,3.75,0.72,5.9,"wall"],[-47.875,24,3.75,0.72,5.9,"wall"],[47.875,24,3.75,0.72,5.9,"wall"],[55.125,24,3.75,0.72,5.9,"wall"],[10,-6.25,0.72,7.5,5.9,"wall"],[10,6.25,0.72,7.5,5.9,"wall"],[27,-23.875,0.72,6.25,5.9,"wall"],[27,-10.125,0.72,14.25,5.9,"wall"],[27,10.125,0.72,14.25,5.9,"wall"],[27,23.875,0.72,6.25,5.9,"wall"],[43,-38.375,0.72,9.25,5.9,"wall"],[43,-23.5,0.72,13.5,5.9,"wall"],[43,-8.125,0.72,10.25,5.9,"wall"],[43,8.125,0.72,10.25,5.9,"wall"],[43,23.5,0.72,13.5,5.9,"wall"],[43,38.375,0.72,9.25,5.9,"wall"],[10,31.375,0.72,2.75,5.9,"wall"],[10,37.625,0.72,2.75,5.9,"wall"],[10,-37.625,0.72,2.75,5.9,"wall"],[10,-31.375,0.72,2.75,5.9,"wall"],[24,-55.125,0.72,3.75,5.9,"wall"],[24,-47.875,0.72,3.75,5.9,"wall"],[24,47.875,0.72,3.75,5.9,"wall"],[24,55.125,0.72,3.75,5.9,"wall"],[-52,35,1.15,1.15,1.62,"terminal"],[-52,-52,1.15,1.15,1.62,"terminal"],[35,-50,1.15,1.15,1.62,"terminal"],[52,52,1.15,1.15,1.62,"terminal"],[0,0,1.15,1.15,1.62,"terminal"],[-17,35,1.15,1.15,1.62,"terminal"],[35,-17,1.15,1.15,1.62,"terminal"],[-17,-9,1.15,1.15,1.62,"terminal"],[17,9,1.15,1.15,1.62,"terminal"],[-6,-6,1.72,1.72,4.8,"pillar"],[-13,-14,2.46,3.5,2.7,"tank"],[-23,-13,3.2,2.8,2.7,"machine"],[-23,-23,2.46,3.5,2.7,"tank"],[-13,-23,2.6,2.4,1.15,"box"],[-6,-32,1.72,1.72,4.8,"pillar"],[-14,-38,3.2,2.8,2.7,"machine"],[-16,-31,2.46,3.5,2.7,"tank"],[-6,-40,2.6,2.4,1.15,"box"],[-32,-6,2.6,2.4,1.15,"box"],[-40,-6,1.72,1.72,4.8,"pillar"],[-31,-16,3.2,2.8,2.7,"machine"],[-38,-14,2.6,2.4,1.15,"box"],[-39,-39,2.46,3.5,2.7,"tank"],[-8,-48,3.2,2.8,2.7,"machine"],[-15,-54,2.46,3.5,2.7,"tank"],[-29,-53,1.72,1.72,4.8,"pillar"],[-40,-49,2.6,2.4,1.15,"box"],[-48,-17,3.2,2.8,2.7,"machine"],[-52,-8,2.46,3.5,2.7,"tank"],[-54,-43,2.6,2.4,1.15,"box"],[-47,-32,2.46,3.5,2.7,"tank"],[-6,6,1.72,1.72,4.8,"pillar"],[-13,14,2.46,3.5,2.7,"tank"],[-23,13,3.2,2.8,2.7,"machine"],[-23,23,2.46,3.5,2.7,"tank"],[-13,23,2.6,2.4,1.15,"box"],[-6,32,1.72,1.72,4.8,"pillar"],[-16,31,2.46,3.5,2.7,"tank"],[-6,40,2.6,2.4,1.15,"box"],[-32,6,2.6,2.4,1.15,"box"],[-40,6,1.72,1.72,4.8,"pillar"],[-31,16,3.2,2.8,2.7,"machine"],[-38,14,2.6,2.4,1.15,"box"],[-39,39,2.46,3.5,2.7,"tank"],[-8,48,3.2,2.8,2.7,"machine"],[-15,54,2.46,3.5,2.7,"tank"],[-29,53,1.72,1.72,4.8,"pillar"],[-40,49,2.6,2.4,1.15,"box"],[-48,17,3.2,2.8,2.7,"machine"],[-52,8,2.46,3.5,2.7,"tank"],[-54,43,2.6,2.4,1.15,"box"],[-47,32,2.46,3.5,2.7,"tank"],[6,-6,1.72,1.72,4.8,"pillar"],[13,-14,2.46,3.5,2.7,"tank"],[23,-13,3.2,2.8,2.7,"machine"],[23,-23,2.46,3.5,2.7,"tank"],[13,-23,2.6,2.4,1.15,"box"],[6,-32,1.72,1.72,4.8,"pillar"],[14,-38,3.2,2.8,2.7,"machine"],[16,-31,2.46,3.5,2.7,"tank"],[6,-40,2.6,2.4,1.15,"box"],[32,-6,2.6,2.4,1.15,"box"],[40,-6,1.72,1.72,4.8,"pillar"],[31,-16,3.2,2.8,2.7,"machine"],[39,-39,2.46,3.5,2.7,"tank"],[8,-48,3.2,2.8,2.7,"machine"],[15,-54,2.46,3.5,2.7,"tank"],[29,-53,1.72,1.72,4.8,"pillar"],[40,-49,2.6,2.4,1.15,"box"],[48,-17,3.2,2.8,2.7,"machine"],[52,-8,2.46,3.5,2.7,"tank"],[54,-43,2.6,2.4,1.15,"box"],[47,-32,2.46,3.5,2.7,"tank"],[6,6,1.72,1.72,4.8,"pillar"],[13,14,2.46,3.5,2.7,"tank"],[23,13,3.2,2.8,2.7,"machine"],[23,23,2.46,3.5,2.7,"tank"],[13,23,2.6,2.4,1.15,"box"],[6,32,1.72,1.72,4.8,"pillar"],[14,38,3.2,2.8,2.7,"machine"],[16,31,2.46,3.5,2.7,"tank"],[6,40,2.6,2.4,1.15,"box"],[32,6,2.6,2.4,1.15,"box"],[40,6,1.72,1.72,4.8,"pillar"],[31,16,3.2,2.8,2.7,"machine"],[38,14,2.6,2.4,1.15,"box"],[39,39,2.46,3.5,2.7,"tank"],[8,48,3.2,2.8,2.7,"machine"],[15,54,2.46,3.5,2.7,"tank"],[29,53,1.72,1.72,4.8,"pillar"],[40,49,2.6,2.4,1.15,"box"],[48,17,3.2,2.8,2.7,"machine"],[52,8,2.46,3.5,2.7,"tank"],[54,43,2.6,2.4,1.15,"box"],[47,32,2.46,3.5,2.7,"tank"],[-2.34,53.3,1.48,1.48,2.5,"locker"],[-49,-47,1.48,1.48,2.5,"locker"],[-18.9,-22.58,1.48,1.48,2.5,"locker"],[-56,-21,1.48,1.48,2.5,"locker"],[-49,47,1.48,1.48,2.5,"locker"],[-18.9,22.58,1.48,1.48,2.5,"locker"],[-56,21,1.48,1.48,2.5,"locker"],[-46.08,0,1.48,1.48,2.5,"locker"],[49,-47,1.48,1.48,2.5,"locker"],[19.09,-22.67,1.48,1.48,2.5,"locker"],[56,-21,1.48,1.48,2.5,"locker"],[49,47,1.48,1.48,2.5,"locker"],[19.09,22.67,1.48,1.48,2.5,"locker"],[56,21,1.48,1.48,2.5,"locker"],[46.5,1.2,1.48,1.48,2.5,"locker"],[4,-53,1.48,1.48,2.5,"locker"]],"zones":[{"x":-35,"z":-26,"w":14,"d":10,"kind":"hot","color":"#ff6335"},{"x":-35,"z":26,"w":14,"d":10,"kind":"hot","color":"#ff6335"},{"x":-18,"z":0,"w":10,"d":8,"kind":"hot","color":"#ff6335"},{"x":0,"z":-49,"r":3.7,"kind":"chill","color":"#48d5ff","link":-1},{"x":-26,"z":-35,"w":10,"d":14,"kind":"hot","color":"#ff6335"},{"x":26,"z":-35,"w":10,"d":14,"kind":"hot","color":"#ff6335"},{"x":0,"z":-18,"w":8,"d":10,"kind":"hot","color":"#ff6335"},{"x":-51,"z":0,"r":3.7,"kind":"chill","color":"#48d5ff","link":-1},{"x":35,"z":-26,"w":14,"d":10,"kind":"hot","color":"#ff6335"},{"x":35,"z":26,"w":14,"d":10,"kind":"hot","color":"#ff6335"},{"x":18,"z":0,"w":10,"d":8,"kind":"hot","color":"#ff6335"},{"x":0,"z":49,"r":3.7,"kind":"chill","color":"#48d5ff","link":-1},{"x":-26,"z":35,"w":10,"d":14,"kind":"hot","color":"#ff6335"},{"x":26,"z":35,"w":10,"d":14,"kind":"hot","color":"#ff6335"},{"x":0,"z":18,"w":8,"d":10,"kind":"hot","color":"#ff6335"},{"x":51,"z":0,"r":3.7,"kind":"chill","color":"#48d5ff","link":-1},{"x":-18,"z":-18,"r":3.6,"kind":"chill","color":"#48d5ff","link":-1},{"x":-18,"z":18,"r":3.6,"kind":"chill","color":"#48d5ff","link":-1},{"x":18,"z":-18,"r":3.6,"kind":"chill","color":"#48d5ff","link":-1},{"x":18,"z":18,"r":3.6,"kind":"chill","color":"#48d5ff","link":-1}],"gates":[[-15,43,0],[27,19,1],[24,51.5,1],[15,-43,0],[-43,-32,1],[-19,27,0],[-51.5,24,0],[10,34.5,1],[19,-27,0],[51.5,-24,0],[-10,-34.5,1],[32,43,0],[43,-15,1],[34.5,-10,0],[-43,15,1],[-32,43,0],[27,-19,1],[24,-51.5,1],[-15,-43,0],[-27,19,1],[-24,51.5,1],[-34.5,10,0]]},{"size":128,"name":"星环中转站","desc":"在传送环上站定 1 秒，穿梭同号双环。","color":"#bf9eff","boss":"星梦垂耳兔","local":"星铃水母","obstacles":[[7,3.625,0.72,13.25,5.9,"wall"],[7,16.375,0.72,5.25,5.9,"wall"],[10.125,19,6.25,0.72,5.9,"wall"],[20.125,19,6.75,0.72,5.9,"wall"],[30.75,19,4.5,0.72,5.9,"wall"],[33,10.625,0.72,3.25,5.9,"wall"],[33,17.375,0.72,3.25,5.9,"wall"],[23.125,7,6.25,0.72,5.9,"wall"],[33.375,7,7.25,0.72,5.9,"wall"],[46.625,7,7.25,0.72,5.9,"wall"],[55.875,7,4.25,0.72,5.9,"wall"],[47,10.625,0.72,7.25,5.9,"wall"],[47,21.5,0.72,7.5,5.9,"wall"],[47,30.875,0.72,4.25,5.9,"wall"],[21.3,33,4.6,0.72,5.9,"wall"],[33.325,33,9.85,0.72,5.9,"wall"],[44.375,33,5.25,0.72,5.9,"wall"],[19,35.625,0.72,5.25,5.9,"wall"],[19,46,0.72,8.5,5.9,"wall"],[19,56.375,0.72,5.25,5.9,"wall"],[29.625,47,5.25,0.72,5.9,"wall"],[39.375,47,7.25,0.72,5.9,"wall"],[50.625,47,3.25,0.72,5.9,"wall"],[57.375,47,3.25,0.72,5.9,"wall"],[33,25.375,0.72,2.75,5.9,"wall"],[33,31.625,0.72,2.75,5.9,"wall"],[-16.375,7,5.25,0.72,5.9,"wall"],[-3.625,7,13.25,0.72,5.9,"wall"],[-19,10.125,0.72,6.25,5.9,"wall"],[-19,20.125,0.72,6.75,5.9,"wall"],[-19,30.75,0.72,4.5,5.9,"wall"],[-17.375,33,3.25,0.72,5.9,"wall"],[-10.625,33,3.25,0.72,5.9,"wall"],[-7,23.125,0.72,6.25,5.9,"wall"],[-7,33.375,0.72,7.25,5.9,"wall"],[-7,46.625,0.72,7.25,5.9,"wall"],[-7,55.875,0.72,4.25,5.9,"wall"],[-30.875,47,4.25,0.72,5.9,"wall"],[-21.5,47,7.5,0.72,5.9,"wall"],[-10.625,47,7.25,0.72,5.9,"wall"],[-33,21.3,0.72,4.6,5.9,"wall"],[-33,33.325,0.72,9.85,5.9,"wall"],[-33,44.375,0.72,5.25,5.9,"wall"],[-56.375,19,5.25,0.72,5.9,"wall"],[-46,19,8.5,0.72,5.9,"wall"],[-35.625,19,5.25,0.72,5.9,"wall"],[-47,29.625,0.72,5.25,5.9,"wall"],[-47,39.375,0.72,7.25,5.9,"wall"],[-47,50.625,0.72,3.25,5.9,"wall"],[-47,57.375,0.72,3.25,5.9,"wall"],[-31.625,33,2.75,0.72,5.9,"wall"],[-25.375,33,2.75,0.72,5.9,"wall"],[-7,-16.375,0.72,5.25,5.9,"wall"],[-7,-3.625,0.72,13.25,5.9,"wall"],[-30.75,-19,4.5,0.72,5.9,"wall"],[-20.125,-19,6.75,0.72,5.9,"wall"],[-10.125,-19,6.25,0.72,5.9,"wall"],[-33,-17.375,0.72,3.25,5.9,"wall"],[-33,-10.625,0.72,3.25,5.9,"wall"],[-55.875,-7,4.25,0.72,5.9,"wall"],[-46.625,-7,7.25,0.72,5.9,"wall"],[-33.375,-7,7.25,0.72,5.9,"wall"],[-23.125,-7,6.25,0.72,5.9,"wall"],[-47,-30.875,0.72,4.25,5.9,"wall"],[-47,-21.5,0.72,7.5,5.9,"wall"],[-47,-10.625,0.72,7.25,5.9,"wall"],[-44.375,-33,5.25,0.72,5.9,"wall"],[-33.325,-33,9.85,0.72,5.9,"wall"],[-21.3,-33,4.6,0.72,5.9,"wall"],[-19,-56.375,0.72,5.25,5.9,"wall"],[-19,-46,0.72,8.5,5.9,"wall"],[-19,-35.625,0.72,5.25,5.9,"wall"],[-57.375,-47,3.25,0.72,5.9,"wall"],[-50.625,-47,3.25,0.72,5.9,"wall"],[-39.375,-47,7.25,0.72,5.9,"wall"],[-29.625,-47,5.25,0.72,5.9,"wall"],[-33,-31.625,0.72,2.75,5.9,"wall"],[-33,-25.375,0.72,2.75,5.9,"wall"],[3.625,-7,13.25,0.72,5.9,"wall"],[16.375,-7,5.25,0.72,5.9,"wall"],[19,-30.75,0.72,4.5,5.9,"wall"],[19,-20.125,0.72,6.75,5.9,"wall"],[19,-10.125,0.72,6.25,5.9,"wall"],[10.625,-33,3.25,0.72,5.9,"wall"],[17.375,-33,3.25,0.72,5.9,"wall"],[7,-55.875,0.72,4.25,5.9,"wall"],[7,-46.625,0.72,7.25,5.9,"wall"],[7,-33.375,0.72,7.25,5.9,"wall"],[7,-23.125,0.72,6.25,5.9,"wall"],[10.625,-47,7.25,0.72,5.9,"wall"],[21.5,-47,7.5,0.72,5.9,"wall"],[30.875,-47,4.25,0.72,5.9,"wall"],[33,-44.375,0.72,5.25,5.9,"wall"],[33,-33.325,0.72,9.85,5.9,"wall"],[33,-21.3,0.72,4.6,5.9,"wall"],[35.625,-19,5.25,0.72,5.9,"wall"],[46,-19,8.5,0.72,5.9,"wall"],[56.375,-19,5.25,0.72,5.9,"wall"],[47,-57.375,0.72,3.25,5.9,"wall"],[47,-50.625,0.72,3.25,5.9,"wall"],[47,-39.375,0.72,7.25,5.9,"wall"],[47,-29.625,0.72,5.25,5.9,"wall"],[25.375,-33,2.75,0.72,5.9,"wall"],[31.625,-33,2.75,0.72,5.9,"wall"],[-55,55,1.15,1.15,1.62,"terminal"],[-55,-55,1.15,1.15,1.62,"terminal"],[55,-55,1.15,1.15,1.62,"terminal"],[55,55,1.15,1.15,1.62,"terminal"],[0,0,1.15,1.15,1.62,"terminal"],[-27,27,1.15,1.15,1.62,"terminal"],[27,-27,1.15,1.15,1.62,"terminal"],[-40,0,1.15,1.15,1.62,"terminal"],[40,0,1.15,1.15,1.62,"terminal"],[-13,-13,3.2,2.8,2.7,"machine"],[-13,-24,2.6,2.4,1.15,"box"],[-24,-12,1.72,1.72,4.8,"pillar"],[-17,-29,2.46,3.5,2.7,"tank"],[-38,-13,2.46,3.5,2.7,"tank"],[-40,-29,2.6,2.4,1.15,"box"],[-29,-39,3.2,2.8,2.7,"machine"],[-38,-39,1.72,1.72,4.8,"pillar"],[-13,-41,3.2,2.8,2.7,"machine"],[-25,-55,2.46,3.5,2.7,"tank"],[-5,-35,2.6,2.4,1.15,"box"],[-14,-55,2.46,3.5,2.7,"tank"],[-30,-50,2.6,2.4,1.15,"box"],[-41,-57,3.2,2.8,2.7,"machine"],[-55,-14,2.46,3.5,2.7,"tank"],[-51,-18,2.6,2.4,1.15,"box"],[-57,-28,3.2,2.8,2.7,"machine"],[-58,-43,2.6,2.4,1.15,"box"],[-50,-34,1.72,1.72,4.8,"pillar"],[-4,-25,1.72,1.72,4.8,"pillar"],[-26,-4,1.72,1.72,4.8,"pillar"],[-13,13,3.2,2.8,2.7,"machine"],[-13,24,2.6,2.4,1.15,"box"],[-24,12,1.72,1.72,4.8,"pillar"],[-29,18,2.6,2.4,1.15,"box"],[-38,13,2.46,3.5,2.7,"tank"],[-40,29,2.6,2.4,1.15,"box"],[-29,39,3.2,2.8,2.7,"machine"],[-38,39,1.72,1.72,4.8,"pillar"],[-13,41,3.2,2.8,2.7,"machine"],[-25,55,2.46,3.5,2.7,"tank"],[-30,50,2.6,2.4,1.15,"box"],[-41,57,3.2,2.8,2.7,"machine"],[-55,14,2.46,3.5,2.7,"tank"],[-57,28,3.2,2.8,2.7,"machine"],[-58,43,2.6,2.4,1.15,"box"],[-50,34,1.72,1.72,4.8,"pillar"],[-4,25,1.72,1.72,4.8,"pillar"],[-26,4,1.72,1.72,4.8,"pillar"],[13,-13,3.2,2.8,2.7,"machine"],[13,-24,2.6,2.4,1.15,"box"],[24,-12,1.72,1.72,4.8,"pillar"],[29,-18,2.6,2.4,1.15,"box"],[38,-13,2.46,3.5,2.7,"tank"],[40,-29,2.6,2.4,1.15,"box"],[29,-39,3.2,2.8,2.7,"machine"],[38,-39,1.72,1.72,4.8,"pillar"],[13,-41,3.2,2.8,2.7,"machine"],[25,-55,2.46,3.5,2.7,"tank"],[30,-50,2.6,2.4,1.15,"box"],[41,-57,3.2,2.8,2.7,"machine"],[55,-14,2.46,3.5,2.7,"tank"],[57,-28,3.2,2.8,2.7,"machine"],[58,-43,2.6,2.4,1.15,"box"],[50,-34,1.72,1.72,4.8,"pillar"],[4,-25,1.72,1.72,4.8,"pillar"],[26,-4,1.72,1.72,4.8,"pillar"],[13,13,3.2,2.8,2.7,"machine"],[13,24,2.6,2.4,1.15,"box"],[24,12,1.72,1.72,4.8,"pillar"],[17,29,2.46,3.5,2.7,"tank"],[38,13,2.46,3.5,2.7,"tank"],[40,29,2.6,2.4,1.15,"box"],[29,39,3.2,2.8,2.7,"machine"],[38,39,1.72,1.72,4.8,"pillar"],[13,41,3.2,2.8,2.7,"machine"],[25,55,2.46,3.5,2.7,"tank"],[5,35,2.6,2.4,1.15,"box"],[14,55,2.46,3.5,2.7,"tank"],[30,50,2.6,2.4,1.15,"box"],[41,57,3.2,2.8,2.7,"machine"],[55,14,2.46,3.5,2.7,"tank"],[51,18,2.6,2.4,1.15,"box"],[57,28,3.2,2.8,2.7,"machine"],[58,43,2.6,2.4,1.15,"box"],[50,34,1.72,1.72,4.8,"pillar"],[4,25,1.72,1.72,4.8,"pillar"],[26,4,1.72,1.72,4.8,"pillar"],[-2.34,57.3,1.48,1.48,2.5,"locker"],[-53,-51,1.48,1.48,2.5,"locker"],[-20,-23.68,1.48,1.48,2.5,"locker"],[-60,-22.4,1.48,1.48,2.5,"locker"],[-53,51,1.48,1.48,2.5,"locker"],[-21.78,24.3,1.48,1.48,2.5,"locker"],[-60,22.4,1.48,1.48,2.5,"locker"],[-52,0,1.48,1.48,2.5,"locker"],[53,-51,1.48,1.48,2.5,"locker"],[21.92,-23.68,1.48,1.48,2.5,"locker"],[60,-22.4,1.48,1.48,2.5,"locker"],[53,51,1.48,1.48,2.5,"locker"],[20.96,23.68,1.48,1.48,2.5,"locker"],[60,22.4,1.48,1.48,2.5,"locker"],[52,0,1.48,1.48,2.5,"locker"],[4,-57,1.48,1.48,2.5,"locker"]],"zones":[{"x":-10,"z":55,"r":2.12,"kind":"gate","color":"#ef8adb","link":0},{"x":54,"z":-38,"r":2.12,"kind":"gate","color":"#ef8adb","link":0},{"x":11,"z":-54,"r":2.12,"kind":"gate","color":"#79ecff","link":1},{"x":-53,"z":38,"r":2.12,"kind":"gate","color":"#79ecff","link":1},{"x":39,"z":24,"r":2.12,"kind":"gate","color":"#ffc761","link":2},{"x":-39,"z":-24,"r":2.12,"kind":"gate","color":"#ffc761","link":2}],"gates":[[-47,34,1],[-47,-27,1],[12,-7,0],[40,-19,0],[52,7,0],[33,28.5,1],[-33,40,1],[-33,-14,1],[-54,-47,0],[16,-47,0],[15,19,0],[19,52,1],[-7,52,1],[-28.5,33,0],[-40,-33,0],[14,-33,0],[47,-54,1],[47,27,1],[-19,15,1],[-40,19,0],[-28,-7,0],[-33,-28.5,1]]}];
const entries = [
  ...actionSkills.map((s,i)=>({
    id:'skill-'+i, category:'skill', name:s.name, tag:'技能徽章', desc:s.desc, color:s.color,
    stats:[['启动','R 键'],['持续',s.span ? s.span+' 秒' : '瞬时'],['冷却',s.cd+' 秒']]
  })),
  ...maps.map((m,i)=>({
    id:'map-'+i, category:'map', name:m.name, tag:'地图沙盘', desc:m.desc, color:m.color,
    stats:[['边长',m.size+' 米'],['专属机械椅',m.local],['电梯守卫',m.boss]]
  })),
  ...props.entries
];

function group(parent,x=0,y=0,z=0){
  const g=new T.Group;
  g.position.set(x,y,z);
  if(parent) parent.add(g);
  return g;
}
function mesh(parent,geo,mat,x=0,y=0,z=0){
  const a=new T.Mesh(geo,mat);
  a.position.set(x,y,z);
  parent.add(a);
  return a;
}
function finish(color,shine=0,roughness=.38,metalness=.22){
  return new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:shine,roughness,metalness});
}

// 将技能菜单原始 SVG 轮廓化为立体圆头线条。原图圆弧均为半圆。
function badgePaths(d,plot){
  let t=d.match(/[a-zA-Z]|-?(?:\d*\.)?\d+/g), i=0, op, x=0,y=0, start, line;
  const point=(x,y)=>new T.Vector3((x-12)/10,(12-y)/10,0);
  const take=()=>+t[i++];
  const flush=()=>{if(line && line.length>1)plot(line);line=null};
  const add=(a,b)=>{x=a;y=b;line.push(point(x,y))};
  while(i<t.length){
    if(isNaN(+t[i]))op=t[i++];
    const rx=op===op.toLowerCase()?x:0, ry=op===op.toLowerCase()?y:0;
    switch(op.toUpperCase()){
      case 'M': flush(); line=[]; add(rx+take(),ry+take()); start=[x,y]; op=op==='M'?'L':'l';break;
      case 'L': add(rx+take(),ry+take());break;
      case 'V': add(x,ry+take());break;
      case 'H': add(rx+take(),y);break;
      case 'Z': add(...start);flush();break;
      case 'Q': {
        const a=x,b=y,c=rx+take(),e=ry+take(),f=rx+take(),g=ry+take();
        for(let j=1;j<=14;j++){
          const t=j/14,u=1-t;
          add(a*u*u+2*c*t*u+f*t*t,b*u*u+2*e*t*u+g*t*t);
        }
        break;
      }
      case 'A': {
        const radius=take();take();take();take();
        const cw=take(),a=rx+take(),b=ry+take(),cx=(x+a)*.5,cy=(y+b)*.5,r=Math.atan2(y-cy,x-cx);
        for(let j=1;j<=20;j++){
          const w=r+Math.PI*(cw?1:-1)*j/20;
          add(cx+radius*Math.cos(w),cy+radius*Math.sin(w));
        }
        x=a;y=b;
        break;
      }
      default:throw Error('不支持的图标指令 '+op);
    }
  }
  flush();
}

// 轮廓只在折角处分段，曲线使用平滑法线。
function relief(parent,points,mat,r){
  const cap=new T.SphereGeometry(r,12,8),p=new T.Vector3(),q=new T.Vector3();
  let start=0;
  for(let i=0;i<points.length;i++){
    if(i>0 && i+1<points.length){
      p.subVectors(points[i],points[i-1]).normalize();
      q.subVectors(points[i+1],points[i]).normalize();
      if(p.dot(q)>.945)continue;
    }
    const at=points[i];
    if(i===0||at.distanceTo(points[0])>.0001)mesh(parent,cap,mat,at.x,at.y,at.z);
    if(i>start && (i>start+1||at.distanceTo(points[start])>.0001)){
      const path=i===start+1?new T.LineCurve3(points[start],at):new T.CatmullRomCurve3(points.slice(start,i+1),false,'catmullrom',.5);
      mesh(parent,new T.TubeGeometry(path,i-start,r,12,false),mat);
    }
    start=i;
  }
}
function tile(parent,w,h,r,z,thickness,bevel,mat){
  const p=new T.Shape(), a=w/2,b=h/2;
  p.moveTo(a,b-r);
  p.bezierCurveTo(a,b-r*.447715,a-r*.447715,b,a-r,b);
  p.lineTo(-a+r,b);p.bezierCurveTo(-a+r*.447715,b,-a,b-r*.447715,-a,b-r);
  p.lineTo(-a,-b+r);p.bezierCurveTo(-a,-b+r*.447715,-a+r*.447715,-b,-a+r,-b);
  p.lineTo(a-r,-b);p.bezierCurveTo(a-r*.447715,-b,a,-b+r*.447715,a,-b+r);
  p.closePath();
  const geo=new T.ExtrudeGeometry(p,{depth:thickness,steps:1,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,curveSegments:8});
  return mesh(parent,geo,mat,0,0,z-thickness/2);
}
function badge(i){
  const s=actionSkills[i],root=group(),base=group(root),front=group(root,0,0,.345),back=group(root,0,0,-.345);
  base.rotation.z=Math.PI/4;
  back.rotation.y=Math.PI;
  const tint=finish(s.color,.22,.27,.18), bright=finish(s.color,.62,.23,.1),
    rim=finish(0x263c62,.02,.29,.52), core=finish(new T.Color(0x071326).lerp(new T.Color(s.color),.037),.015,.31,.24),
    dark=finish(0x071326,.015,.43,.27), porcelain=finish(0xeaf5ff,.12,.27,.15);
  tile(base,3.21,3.21,.88,0,.23,.112,rim);
  tile(base,3.365,3.365,.974,0,.065,.033,bright);
  for(const side of [-1,1]){
    tile(base,3.115,3.115,.88,side*.21,.09,.043,dark);
    tile(base,2.986,2.986,.842,side*.268,.055,.036,tint);
    tile(base,2.778,2.778,.767,side*.303,.048,.034,core);
    const panel=side===1?front:back;
    for(const x of [-1,1]){
      for(let j=0;j<3;j++)tile(group(panel,x*1.48,.15*(j-1),.025),.062,.088,.029,0,.022,.009,j===1?bright:tint);
    }
  }
  // 双层压印保留 24×24 图标的原有比例。
  const under=group(front,0,0,.042),mark=group(front,0,0,.117);
  badgePaths(s.icon,points=>{
    relief(under,points,dark,.119);
    relief(mark,points,bright,.081);
  });
  // 背面沿用笑能工业的兔耳标志。
  const logo=group(back,0,.015,.04);
  logo.scale.setScalar(.47);
  for(let k=0;k<2;k++){
    const ear=group(logo,k?.95:-1.05,1.16,0);
    ear.rotation.z=(k?-1:1)*Math.PI/15;
    tile(ear,.78,1.98,.389,.006,.11,.052,porcelain);
  }
  tile(group(logo,0,-.55,0),4.22,2.92,1.22,.09,.1,.082,porcelain);
  tile(group(logo,0,-.55,0),3.07,1.77,.842,.209,.08,.059,dark);
  const smile=group(logo,-1.2,1.2,.32);
  badgePaths('M14 29q2-5 5 0m10 0q2-5 5 0m-13 3q3 4 6 0',points=>relief(smile,points,bright,.119));
  root.userData.pulse=t=>{
    bright.emissiveIntensity=.49+.19*Math.sin(2.2*t+i);
    mark.position.z=.118+.018*Math.cos(t*2.2);
  };
  return root;
}

// 沙盘采用原游戏 chooseWorld 得到的每个障碍、机关、传送点和区域坐标。
// 将固定部分批量合并，同时兼容软件光栅化与 WebGL。
function scenery(parent){
  const xyz=[],normals=[],colors=[],idx=[],b=new T.BoxGeometry(1,1,1),c=new T.CylinderGeometry(.5,.5,1,16);
  const n=new T.Vector3, swatches=new Map;
  function append(geo,color,x,y,z,w,h,d,angle=0){
    if(!swatches.has(color))swatches.set(color,new T.Color(color));
    const col=swatches.get(color),start=xyz.length/3;
    const p=geo.attributes.position.array,nn=geo.attributes.normal.array;
    const a=Math.cos(angle),s=Math.sin(angle);
    for(let i=0;i<p.length;i+=3){
      xyz.push(x+a*p[i]*w+s*p[i+2]*d,y+p[i+1]*h,z-s*p[i]*w+a*p[i+2]*d);
      n.set(a*nn[i]/w+s*nn[i+2]/d,nn[i+1]/h,-s*nn[i]/w+a*nn[i+2]/d).normalize();
      normals.push(n.x,n.y,n.z);
      colors.push(col.r,col.g,col.b);
    }
    for(const cur of geo.index.array)idx.push(cur+start);
  }
  return {
    box:(...args)=>append(b,...args),
    cyl:(col,x,y,z,r,h)=>append(c,col,x,y,z,r*2,h,r*2),
    build(){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
      g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      g.setIndex(idx);
      g.computeBoundingBox();
      g.computeBoundingSphere();
      mesh(parent,g,new T.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:.085}));
    }
  };
}

function diorama(i){
  const m=maps[i], theme=worldMaps[i], L=m.size, H=L*.5, root=group(),body=group(root),
    {box,cyl,build}=scenery(body), markers=[];
  const floor=['#173046','#163449','#392531','#241e40'][i],
    plate=theme.plate||0x40546b, stripe=theme.accent||0xffc34f,
    ink=0x101b32, dark=0x253657, locker=0xbc84ff, node=0x47ffdf,
    other=theme.other||0x61bddb, light=theme.light||0xffce75;
  const accentAt=(x,z)=>{
    if(i)return stripe;
    const key=z<=-24?7:z>=24?8:x<=-24?5:x>=24?6:Math.abs(x)<5.99||Math.abs(z)<5.99?4:z>0?x<0?0:3:x<0?1:2;
    return [16734336,4703977,16756012,7726482,9925631,2989823,2487499,15942261,16755521][key];
  };
  body.scale.setScalar(3.9/L);
  // 双层金属底板、灯带与箭头。
  box(ink,0,-4.4,0,L+2,2.8,L+2);
  box(stripe,0,-2.86,0,L+2.6,.65,L+2.6);
  box(plate,0,-1.4,0,L+4,2.25,L+4);
  box(floor,0,-.18,0,L+.5,.36,L+.5);
  if(!i){
    for(const [x,z,w,h,col] of [[-42,-24,18,48,0x123d5e],[24,-24,18,48,0x0d4248],[-42,-42,84,18,0x442636],[-42,24,84,18,0x393b30]])
      box(col,x+w*.5,.015,z+h*.5,w,.03,h);
  }else{
    for(let x=-H+8;x<H;x+=8){
      box(plate,x,.023,0,.136,.04,L);
      box(plate,0,.023,x,L,.04,.136);
    }
  }
  for(let sign of [-1,1]){
    for(let axis of [0,1]){
      const edge=sign*(H+.7),x=axis?edge:0,z=axis?0:edge;
      box(ink,x,.68,z,axis?1.6:L+2,1.85,axis?L+2:1.6);
      box(stripe,x,1.65,z,axis?.63:L+2,.3,axis?L+2:.63);
      for(let j=-4;j<=4;j++){
        const d=j*L*.124;
        box(dark,axis?x:d,1,axis?d:z,2.1,2.3,2.1);
        box(light,axis?x:d,2.17,axis?d:z,.9,.13,.9);
      }
    }
    box(0xffc74c,sign*3.17,2.65,-H+.45,1.13,5.3,1.35);
    box(0xffc74c,sign*1.79,2.95,-H+.81,2.9,5.5,.68);
    box(ink,sign*1.79,2.95,-H+1.15,2.06,4.35,.24);
    box(0xcdfdff,sign*.92,.16,H-4.55,.78,.24,2.97,-sign*.75);
  }
  box(0xffc74c,0,6,-H+.72,7.5,1.28,1.33);
  // 冷库冰轨、熔芯热区和冷却区、星环的同色传送点。
  for(const q of m.zones){
    if(q.r){
      const gate=q.kind==='gate',r=gate?q.r*1.42:q.r;
      cyl(q.color,q.x,.128,q.z,r,.145);
      cyl(plate,q.x,.212,q.z,r*.764,.07);
      cyl(q.color,q.x,.248,q.z,r*.54,.045);
      if(gate){
        for(let j=0;j<=q.link;j++)box(ink,q.x+(j-q.link/2)*.73,.3,q.z,.37,.06,1.65);
      }
    }else{
      const cold=q.kind==='ice',w=q.w,d=q.d;
      box(q.color,q.x,.111,q.z,w,.104,d);
      box(cold?0x3799d9:0xd63419,q.x,.18,q.z,w-.86,.054,d-.86);
      if(cold){
        for(const s of [-1,1]){
          const horizontal=w>d;
          box(light,q.x+(horizontal?0:s*1.39),.223,q.z+(horizontal?s*1.39:0),horizontal?w:.35,.03,horizontal?.35:d);
        }
      }else{
        for(let j=-1;j<=1;j++)box(0xffb045,q.x+1.63*j,.243,q.z,.48,.078,4.65,-.45);
      }
    }
  }
  for(const [x,z,w,d,h,kind] of m.obstacles){
    const accent=accentAt(x,z);
    // 以游戏中的占地为准，略压低高墙，便于俯视内部。
    if(kind==='wall'){
      
      box(ink,x,.19,z,w+.92,.42,d+.92);
      box(plate,x,h*.335,z,w+.46,h*.67,d+.46);
      box(accent,x,h*.683,z,w+.52,.34,d+.52);
      box(light,x,h*.727,z,w*.88,.18,d*.88);
    }else if(kind==='terminal'){
      cyl(ink,x,1.16,z,1.81,2.32);
      cyl(node,x,2.46,z,1.72,.68);
      cyl(ink,x,2.84,z,.95,.16);
      markers.push(mesh(body,new T.OctahedronGeometry(1.78),finish(node,.45),x,5.44,z));
    }else if(kind==='locker'){
      box(0x5837a1,x,1.65,z,w+.8,3.3,d+.8);
      box(locker,x,3.4,z,w+.8,.42,d+.8);
      box(locker,x,2.17,z+(d+.85)*.5,w*.78,.51,.14);
    }else if(kind==='tank'){
      for(const s of [-1,1]){
        cyl(0x7896ab,x,h*.5,z+s*d*.24,w*.43,h);
        cyl(plate,x,h+.12,z+s*d*.24,w*.415,.28);
        cyl(accent,x,h+.34,z+s*d*.24,w*.26,.19);
      }
    }else if(kind==='pillar'){
      box(dark,x,h*.5,z,w,h,d);
      box(other,x,h+.06,z,w+.21,.36,d+.21);
    }else {
      box(ink,x,.09,z,w+.53,.23,d+.53);
      box(kind==='box'?accent:plate,x,h*.5,z,w,h,d);
      box(kind==='box'?plate:other,x,h+.06,z,w*.74,.148,d*.72);
    }
  }
  for(const [x,z,v] of m.gates)box(0xff3252,x,1.22,z,v?.22:3.5,.22,v?3.5:.22);
  build();
  root.userData.pulse=t=>{
    markers.forEach((a,n)=>{
      a.rotation.y=.66*t;
      a.position.y=5.68+.48*Math.sin(t*2.4+.52*n);
    });
  };
  return root;
}

function make(id){
  let model;
  if(id.startsWith('map-'))model=diorama(Number(id.slice(4)));
  else if(id.startsWith('skill-'))model=badge(Number(id.slice(6)));
  else model=props.make(id);
  model.userData.exhibit=id;
  return model;
}
function pose(model,t){
  if(model.userData.pulse)model.userData.pulse(t);
  else if(props.pose)props.pose(model,t);
}
window.GWExtras={entries,make,pose};
})();
