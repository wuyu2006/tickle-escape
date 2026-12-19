(()=>{
'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const sym=x=>'<svg aria-hidden="true"><use href="#'+x+'"/></svg>';
const two=n=>String(n).padStart(2,'0');
const {records,data,Studio}=Museum;
const motion=matchMedia('(prefers-reduced-motion:reduce)');
const notice=$('#notice'),header=$('#header'),film=$('#film'),viewer=$('#viewer');
let noteTimer;
function notify(text){clearTimeout(noteTimer);notice.textContent=text;notice.hidden=false;noteTimer=setTimeout(()=>notice.hidden=true,2600)}
const sound=$('#music'),track=$('#theme');
let music=false;track.volume=.24;
function syncAudio(){
 sound.setAttribute('aria-pressed',String(music));
 sound.innerHTML=sym(music?'sound':'mute');
 sound.title=music?'关闭音乐':'开启音乐';sound.setAttribute('aria-label',sound.title);
 if(music&&!film.open&&!document.hidden)track.play().catch(()=>{if(!document.hidden&&!film.open&&music){music=false;syncAudio();notify('请再次点按音乐按钮')}});else track.pause()
}
sound.onclick=()=>{music=!music;syncAudio()};
document.addEventListener('visibilitychange',syncAudio);
const toggler=$('#hamburger');
function menu(on){
 header.classList.toggle('open',on);toggler.setAttribute('aria-expanded',String(on));toggler.innerHTML=sym(on?'close':'list')
}
toggler.onclick=()=>menu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(header.classList.contains('open')&&!toggler.contains(e.target))menu(false)});
const sections=$$('main>section'),navLinks=$$('#links a');
function pagePosition(){
 header.classList.toggle('filled',scrollY>30);
 let index=0;
 sections.forEach((s,n)=>{if(s.getBoundingClientRect().top<=innerHeight*.38)index=n});
 navLinks.forEach((b,n)=>{b.classList.toggle('current',index===n);if(index===n)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current')})
}
window.addEventListener('scroll',pagePosition,{passive:true});pagePosition();
const feature=$('#home'),canvas=$('#model'),poster=$('#poster'),stage=$('#platform');
const showSection=new IntersectionObserver(changes=>{
 for(const change of changes){
  if(change.target===feature){
   feature.classList.toggle('away',!change.isIntersecting);
   continue
  }
  if(!change.isIntersecting)continue;
  showSection.unobserve(change.target);
  if(!motion.matches)change.target.animate(
   [{opacity:.16,transform:'translateY(23px)'},{opacity:1,transform:'none'}],
   {duration:680,easing:'cubic-bezier(.16,.75,.27,1)'})
 }
},{threshold:.025});
showSection.observe(feature);
for(const panel of $$('.headline,.map-view,.banner,.guide-body'))showSection.observe(panel);
const featured=[51,59,53,54,62,55,56,52,57,58,60,61,0,1,46,8,42,50].map(n=>data.get('chair-'+n));
let seat=0;
const dots=$('#dots'),name=$('#heroName');
// 选中款两边各显示两张预览，手机也能从箭头切换到所有角色。
function paintSeats(){
 const count=featured.length;
 for(let s=-2;s<=2;s++){
  const pos=(seat+s+count)%count,e=featured[pos];
  let b=dots.children[s+2];
  if(!b){
   b=document.createElement('button');b.append(new Image());
   b.firstChild.alt='';b.onclick=()=>s===0?name.click():selectSeat(seat+s,Math.sign(s));dots.append(b)
  }
  b.title=e.name;b.setAttribute('aria-label',(s===0?'打开图鉴 · ':'切换到 ')+e.name);
  b.setAttribute('aria-pressed',String(s===0));
  b.firstChild.src='assets/thumbs/'+e.id+'.webp'
 }
}
let seed=57;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let i=0;i<52;i++){
 const f=document.createElement('i'),big=i%7===0;
 f.style.cssText='--x:'+random()*100+'%;--y:'+random()*100+'%;--time:'+(3+random()*6)+'s;--delay:'+(-random()*8)+'s;--sz:'+(big?4+random()*4:1+random()*2)+'px;--c:'+['#ffc26b','#fb9ccf','#8cedff','#eee2ff'][i%4];
 if(big)f.className='diamond';$('.sky').append(f)
}
feature.addEventListener('pointermove',e=>{
 if(motion.matches||e.pointerType!=='mouse')return;
 feature.style.setProperty('--mx',((.5-e.clientX/innerWidth)*22)+'px');feature.style.setProperty('--my',((.5-e.clientY/innerHeight)*14)+'px')
});
let studio;
function selectSeat(n,dir=1,initial=false){
 seat=(n+featured.length)%featured.length;
 const e=featured[seat];
 name.textContent=e.name;$('#heroRole').textContent=e.role;feature.style.setProperty('--accent',e.color);
 paintSeats();
 if(!initial&&!motion.matches){
  name.animate([{opacity:.15,transform:'translateX('+18*dir+'px)'},{opacity:1,transform:'none'}],{duration:400,easing:'ease-out'});
  $('.orbit').animate([{opacity:.35,transform:'scale(.83) rotate(-24deg)'},{opacity:1,transform:'none'}],{duration:850,easing:'cubic-bezier(.14,.75,.24,1)'})
 }
 if(studio)studio.set(e.id,true,0,dir);
 else if(!initial)poster.src='assets/thumbs/'+e.id+'.webp'
}
$('#nextSeat').onclick=()=>selectSeat(seat+1);
$('#prevSeat').onclick=()=>selectSeat(seat-1,-1);
name.onclick=()=>inspect(featured[seat].id,featured);
try{
 studio=new Studio(canvas,motion);
 studio.ontap=()=>{if(!viewer.open)name.click()};
 studio.onmove=()=>$('#rotate').setAttribute('aria-pressed','false');
 studio.onframe=(at,playing)=>{
  if(!viewer.open){if(poster.style.opacity!=='0')poster.style.opacity='0'}
  else if(!$('#motor').hidden&&$('#motor').disabled!==playing){
   $('#motor').disabled=playing;$('#motor span').textContent=playing?'正在演示…':'演示停机与重启'
  }
 };
 selectSeat(0,1,true);
 studio.intro=0
}catch(e){console.error(e);studio=null}
if(!studio)selectSeat(0,1,true);
const categories=[['chair','机械椅'],['gear','装备与皮肤'],['skill','主动技能'],['prop','道具与设施'],['map','地图沙盘'],['fav','我的收藏']];
let favorites=new Set();
try{favorites=new Set(JSON.parse(localStorage.getItem('GW-FAVORITES-57')||'[]').filter(i=>data.has(i)))}catch{}
let cat='chair',tier='全部',page=0,items=[],pool=[],entry,skin=0;
const cards=$('#cards'),query=$('#query'),tabs=$('#categories'),tiers=$('#tiers'),pages=$('#pages'),skinbox=$('#skins');
const tierNames=['全部','特殊','普通款','进阶款','悬浮椅','小 BOSS','大 BOSS','专属'];
function tab(parent,title,fn){const b=document.createElement('button');b.innerHTML=title;b.onclick=fn;parent.append(b);return b}
for(const [key,title] of categories){
 const btn=tab(tabs,(key==='fav'?sym('heart'):'')+title+'<small></small>',()=>{cat=key;page=0;query.value='';tier='全部';render()});btn.dataset.key=key
}
for(const val of tierNames)tab(tiers,val,()=>{tier=val;page=0;render()});
function counts(){
 [...tabs.children].forEach(b=>{
  const k=b.dataset.key;b.setAttribute('aria-pressed',String(!query.value.trim()&&cat===k));
  b.querySelector('small').textContent=k==='fav'?favorites.size:records.filter(e=>e.category===k).length
 })
}
const renderPage=()=>matchMedia('(max-width:650px)').matches?6:matchMedia('(max-width:1000px)').matches?8:12;
let perPage=renderPage();
const clean=x=>x.trim().toLowerCase().replace(/\s+/g,'');
function find(e,q){
 return [e.name,e.tag,e.role,e.tier,e.special?'特殊机械椅':'',e.exclusive,e.desc,e.id,...(e.skins?.map(x=>x.name)||[])].some(s=>s&&clean(s).includes(q))
}
function render(){
 const q=clean(query.value);counts();tiers.hidden=!!q||cat!=='chair';
 $('#clearQ').hidden=!q;
 [...tiers.children].forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===tier)));
 items=records.filter(e=>q?find(e,q):cat==='fav'?favorites.has(e.id):e.category===cat&&(cat!=='chair'||tier==='全部'||(tier==='特殊'?e.special:tier==='专属'?e.exclusive:e.tier===tier)));
 const all=Math.ceil(items.length/perPage);
 page=Math.max(0,Math.min(all-1,page));
 $('#results').textContent=(q?'全部分类 · ':'')+'共 '+items.length+' 项';
 cards.replaceChildren();pages.replaceChildren();pages.hidden=all<2;
 if(!items.length){
  const empty=document.createElement('div');empty.className='empty';
  empty.innerHTML=sym(q?'search':'heart')+'<h3>'+(q?'没有找到相关条目':'还没有收藏')+'</h3><p>'+(q?'试试「兔」「礼盒」或「电梯」。':'在图鉴中点亮爱心，把喜欢的展品留在这里。')+'</p>';
  tab(empty,'返回机械椅图鉴',()=>tabs.firstChild.click()).className="glass";cards.append(empty);return
 }
 items.slice(page*perPage,(page+1)*perPage).forEach((e,i)=>{
  const tile=document.createElement('div');tile.className='tile';
  tile.style.cssText='--item:'+e.color+';--num:'+i;
  const inspectButton=tab(tile,'<span class="t-code">'+(e.special?sym('star')+' 特殊':sym('cube')+' '+(e.category==='chair'?e.tier:e.tag))+'</span><img src="assets/thumbs/'+e.id+'.webp" alt="" loading="lazy"><strong>'+e.name+'</strong>'+(e.special?'<span class="ability-tag">'+e.role+'</span>':''),()=>inspect(e.id,items));
  inspectButton.className='open-item';
  const b=tab(tile,sym('heart'),()=>{toggleFav(e);if(cat==='fav'&&!q)render()});
  b.className='heart';b.dataset.id=e.id;favoriteText(b,e);
  cards.append(tile)
 });
 if(all>1){
  const move=i=>{page=i;render();if(tabs.getBoundingClientRect().top<header.offsetHeight)$('#atlas').scrollIntoView()};
  const prev=tab(pages,sym('left'),()=>move(page-1));prev.disabled=page===0;prev.setAttribute('aria-label','上一页');
  for(let i=0;i<all;i++){const b=tab(pages,i+1,()=>move(i));if(i===page)b.setAttribute('aria-current','page')}
  const next=tab(pages,sym('right'),()=>move(page+1));next.disabled=page>=all-1;next.setAttribute('aria-label','下一页')
 }
}
// Gallery art follows the cursor slightly, with an independent specular highlight.
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 let lit=null;
 function clearTile(){
  if(lit){lit.style.removeProperty('transform');lit.classList.remove('shine');lit=null}
 }
 cards.addEventListener('pointermove',e=>{
  if(motion.matches)return;
  const target=e.target.closest('.tile');
  if(target!==lit)clearTile();
  if(!target)return;
  lit=target;
  const r=target.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  target.style.setProperty('--shineX',100*x+'%');
  target.style.setProperty('--shineY',100*y+'%');
  target.style.transform='perspective(700px) rotateY('+((x-.5)*14)+'deg) rotateX('+((.5-y)*12)+'deg)';
  target.classList.add('shine')
 });
 cards.addEventListener('pointerleave',clearTile)
}
function favoriteText(b,e){
 const f=favorites.has(e.id);b.setAttribute('aria-pressed',String(f));b.title=(f?'取消收藏':'收藏')+e.name;b.setAttribute('aria-label',b.title)
}
function toggleFav(e){
 favorites.has(e.id)?favorites.delete(e.id):favorites.add(e.id);
 try{localStorage.setItem('GW-FAVORITES-57',JSON.stringify([...favorites]))}catch{notify('浏览器未开启本地存储，本次浏览期间可查看收藏')}
 counts();
 const b=$('.heart[data-id="'+e.id+'"]');if(b)favoriteText(b,e);
 if(viewer.open)favoriteText($('#fav'),e)
}
query.oninput=()=>{page=0;render()};
$('#clearQ').onclick=()=>{query.value='';page=0;query.focus();render()};
window.addEventListener('resize',()=>{const k=renderPage();if(k!==perPage){page=Math.floor(page*perPage/k);perPage=k;render()}});
function specialGallery(){
 cat='chair';tier='特殊';page=0;query.value='';render();
 tiers.scrollLeft=0;
 $('#atlas').scrollIntoView({behavior:motion.matches?'instant':'smooth'})
}
$('#seeSpecial').onclick=ev=>{
 ev.preventDefault();if(location.hash!=='#special')history.pushState(null,'','#special');
 specialGallery()
};
window.addEventListener('hashchange',()=>{if(location.hash==='#special')specialGallery()});
if(location.hash==='#special')specialGallery();else render();
function showModal(d){document.body.classList.add('lock');d.showModal()}
function inspect(id,set,dir=1){
 pool=set.slice();entry=data.get(id);
 const e=entry;skin=0;
 if(!viewer.open)showModal(viewer);
 const panel=$('#plinth');
 if(studio){panel.append(canvas);canvas.title='拖动旋转，滚轮缩放';canvas.setAttribute('aria-label',e.name+'，拖动旋转，滚轮缩放')}
 else panel.innerHTML='<img src="assets/thumbs/'+id+'.webp" alt="">';
 viewer.style.setProperty('--item',e.color);
 $('#label').textContent=(e.special?'特殊巡逻 · ':e.exclusive?e.exclusive+' · ':'')+(e.tier||e.tag);
 $('#detailName').textContent=e.name;$('#about').textContent=e.desc;
 $('#stats').innerHTML=(e.stats||[]).map(([n,v])=>'<div><dt>'+n+'</dt><dd>'+v+'</dd></div>').join('');
 $('#motor').hidden=e.category!=='chair'||!studio;$('#motor').disabled=false;$('#motor span').textContent='演示停机与重启';
 $('#position').textContent=two(pool.indexOf(e)+1)+'  /  '+two(pool.length);
 for(const button of $$('.browse button'))button.disabled=pool.length===1;
 $('#rotate').setAttribute('aria-pressed','false');
 favoriteText($('#fav'),e);
 skinbox.hidden=!e.skins;
 if(e.skins){
  const list=skinbox.querySelector('div');list.replaceChildren();
  e.skins.forEach((s,i)=>{
   const btn=tab(list,'',()=>{if(skin===i)return;skin=i;skinInfo();studio?.set(id,false,skin,1,true)});
   btn.style.setProperty('--skin',s.color);btn.title=s.name;btn.setAttribute('aria-label',s.name)
  });
  const q=clean(query.value);
  if(q)skin=Math.max(0,e.skins.findIndex(s=>clean(s.name).includes(q)));skinInfo()
 }
 studio?.set(id,false,skin,dir);
 if(!motion.matches)$('.description').animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:275});
 $('.description').scrollTop=0;
}
function skinInfo(){
 const s=entry.skins[skin];
 skinbox.querySelector('span').textContent='皮肤 · '+s.name;
 skinbox.querySelector('p').textContent=s.desc;
 [...skinbox.querySelectorAll('button')].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===skin)))
}
function nextItem(step){const pos=(pool.indexOf(entry)+step+pool.length)%pool.length;inspect(pool[pos].id,pool,step)}
$('#prevItem').onclick=()=>nextItem(-1);$('#nextItem').onclick=()=>nextItem(1);
$('#fav').onclick=()=>toggleFav(entry);
$('#motor').onclick=()=>studio?.motor();
$('#reset').onclick=()=>{studio?.reset();$('#rotate').setAttribute('aria-pressed','false')};
$('#rotate').onclick=()=>{if(studio){studio.auto=!studio.auto;studio.kick();$('#rotate').setAttribute('aria-pressed',String(studio.auto))}};
$$('[data-zoom]').forEach(b=>b.onclick=()=>studio?.magnify(Number(b.dataset.zoom)*.18));
viewer.addEventListener('close',()=>{
 if(studio){
  stage.append(canvas);canvas.title='拖动旋转，点击查看图鉴';canvas.setAttribute('aria-label','拖动旋转机械椅，轻点查看图鉴');
  studio.set(featured[seat].id,true);studio.intro=0
 }
 if(cat==='fav')render()
});
function watch(){
 if(viewer.open||film.open)return;
 showModal(film);syncAudio();
 if(studio)studio.paused=true;
 const frame=document.createElement('iframe');
 frame.title='逃离挠痒痒椅工厂 5.7 · 末班电梯 宣传片';frame.allow='autoplay; fullscreen';frame.allowFullscreen=true;
 frame.src='assets/film.html#watch';$('#screen').append(frame);frame.focus()
}
for(const b of $$('[data-watch]'))b.onclick=watch;
window.addEventListener('message',e=>{if(film.open&&e.source===$('#screen iframe')?.contentWindow&&e.data==='gw-dismiss')film.close()});
film.addEventListener('close',()=>{$('#screen').replaceChildren();syncAudio();if(studio){studio.paused=false;studio.kick()}});
for(const d of [viewer,film]){
 d.querySelector('[data-close]').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
 d.addEventListener('close',()=>document.body.classList.remove('lock'))
}
document.addEventListener('keydown',e=>{
 if(e.code==='Escape')menu(false);
 if(e.altKey||e.ctrlKey||e.metaKey||e.target===query||film.open)return;
 const dir=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
 if(viewer.open&&dir){e.preventDefault();if(pool.length>1)nextItem(dir)}
 else if(dir&&feature.getBoundingClientRect().bottom>innerHeight*.56)selectSeat(seat+dir,dir)
});
const maps=records.filter(e=>e.category==='map');
function zone(i){
 const m=maps[i],img=$('#scene');
 img.src='assets/locations/'+m.id+'.webp';img.alt=m.name+'游戏实景';
 $('.map-view').style.setProperty('--zone',m.color);
 $('#mapIndex').textContent='ZONE  /  '+two(i+1)+'     ·     '+GW.worldMaps[i].size+' m × '+GW.worldMaps[i].size+' m';
 $('#zoneName').textContent=m.name;$('#zoneDesc').textContent=GW.worldMaps[i].desc;
 $('#mapPlay').href='game.html#play-'+i;$('#map3D').onclick=()=>inspect(m.id,maps);
 [...$('#zoneTabs').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
 if(!motion.matches){img.animate([{transform:'scale(1.06)',opacity:.35},{transform:'none',opacity:1}],{duration:710,easing:'cubic-bezier(.16,.77,.21,1)'})}
}
maps.forEach((m,i)=>{
 tab($('#zoneTabs'),'<img src="assets/locations/'+m.id+'.webp" loading="lazy" alt=""><span>'+m.name+'<small>守卫 · '+data.get('chair-'+(20+i)).name+'</small></span>'+sym('right'),()=>zone(i))
});
zone(0);
const panels=[
 [['解除联锁','跟随地图上的青色字母，靠近联锁台长按 E。每解开一处，干扰电量就会充满。'],
 ['击败守卫','最后一处联锁解除后，北侧的电梯守卫苏醒。边移动边干扰它，留意赶来增援的悬浮椅。'],
 ['呼叫电梯','站进北侧黄色圆圈，长按 E 一秒。等候期间可以离开，利用货架或躲藏舱甩开追兵。'],
 ['登梯撤离','电梯到站后，走进青色小圈并长按 E 约 1.35 秒。触屏玩家长按「交互」即可。']],
 [['限时逃脱','封锁倒计时归零前完成撤离。警戒有 5 处联锁，可自由解锁。失控有 7 处，分三批解锁。'],
 ['噩梦难度','每局抽取一条新的逃生路线。没有地图引导线，必须按指定顺序解除 9 处联锁。'],
 ['无尽模式','没有倒计时。每轮击败守卫，搭乘电梯进入下一轮。星轨熊和时钟兔将交替加入巡逻。'],
 ['全程断电','自选开局时可切断电源。警告提示消失，近光适合搜寻礼盒，远光适合观察长走廊。']],
 [['移动','W A S D'],['转向','鼠标'],['疾跑 / 蹲行','Shift / C'],['交互 / 解除联锁','长按 E'],['进出躲藏舱','F'],['干扰 / 瞄准','左键 / 右键'],['声波诱饵','Q'],['主动技能','R'],['查看地图','按住 M'],['切换手电 / 光束','G / H'],['墙后提示','V'],['暂停','Esc']],
 [['移动和转向','左下角摇杆控制移动。滑动右侧空白区域转向，点按「疾跑」或「蹲行」切换姿态。'],
 ['交互与开盒','靠近联锁台或电梯长按「交互」。开礼盒时先对准盒子，看到提示后再点一下「交互」。'],
 ['观察和躲藏','点按小地图可放大。靠近紫色躲藏舱可进出，躲藏期间时间和巡逻照常继续。'],
 ['摆脱追捕','点按对应技能摆脱追兵。被抓后按亮起的顺序输入，或等指针进入绿色区域再点「确认」。']],
 [['每局抽取 3 款','限时和无尽模式从 15 款特殊椅中随机抽取 3 款，每款出场一台。无尽换轮时位置会变，重新开局才重抽。'],
 ['看准再开火','雷达狐会侦测枪声。等扫描结束，或一枪让它停机。遇到棱镜孔雀，蹲下从光幕下方射击。'],
 ['看清地面标记','袋鼠蓄力时横移离开橙圈。线轴蜘蛛的紫圈恰好相反，等绊线消失再走。'],
 ['善用掩体','磁带蜗牛记录位置后，转过墙角就能摆脱回拉。用墙隔开蜜蜂队长和同伴，还能切断加速连线。']]
];
function guide(n){
 [...$('#guideTabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 const box=$('#guideText');box.classList.toggle('keys',n===2);
 box.innerHTML=panels[n].map(([a,b],i)=>n===2?'<div><span>'+a+'</span><kbd>'+b+'</kbd></div>':'<article><small>'+two(i+1)+'</small><h3>'+a+'</h3><p>'+b+'</p></article>').join('');
 if(!motion.matches)box.animate([{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})
}
$$('#guideTabs button').forEach((b,i)=>b.onclick=()=>guide(i));guide(0)
})();
