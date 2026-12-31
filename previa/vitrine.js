(async()=>{
await Promise.all([window.catalogoPronto,window.lojasProntas])
const kind=document.body.dataset.vitrine, fan=kind==='a',grid=kind==='b'
const main=document.querySelector('#principal'), one=s=>main.querySelector(s)
if(kind==='c'&&window.pecas?.length){
 const rack=one('.looks');rack.replaceChildren()
 for(const {title,photo,url,id,offer} of window.pecas){
 const a=document.createElement('a'),im=document.createElement('img'),arrow=document.createElement('span')
 a.href=url||new URL(photo.startsWith('https://')?photo:'../'+photo,location.href).href
 a.selectionKey=id||a.href
 a.offerText=activeOffer(offer)?offerText(offer):''
 a.originalLabel=title+(url?' no Instagram':' · abrir foto')
 a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',title+(a.offerText?' · '+a.offerText:'')+(url?' no Instagram':' · abrir foto'))
 if(rack.children.length>2)im.loading='lazy';im.width=640;im.height=640;im.src=photo.startsWith('data:')||photo.startsWith('https://')?photo:'../'+photo;im.alt=title
 arrow.textContent='↗';a.append(im,arrow);if(offer)stampOffer(a,offer);rack.append(a)
 }
}
const cards=[...main.querySelectorAll('.looks a')]
const links=[...main.querySelectorAll('.wa a')].map(a=>({a,name:a.dataset.professional||a.firstChild.textContent.split(' ')[0],base:a.href}))
const logo=one('.signature'),social=one('.social'),stories=one('.stories'),contacts=one('.wa'),waTitle=one('h2'),title=one('h1')
const items=cards.map(a=>({a,url:a.href,key:a.selectionKey||a.href,img:a.querySelector('img'),name:a.querySelector('img').alt}))
const box=(name,parent=main)=>{const e=document.createElement('div');e.className=name;parent.append(e);return e}
function button(parent,label,html,action){
 const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',label);b.innerHTML=html;b.onclick=action;parent.append(b);return b
}
main.replaceChildren()
main.className='boutique'
const identity=box('identity'), gallery=box('showroom'), talk=box('talk'), ig=box('insta')
identity.append(logo,title)
const opening=contacts.nextElementSibling
talk.append(waTitle,contacts)
if(opening?.classList.contains("siteHours"))talk.append(opening)
identity.after(social);ig.append(stories)
const side=box('side');side.append(identity,social,talk,ig)
const status=document.createElement('span')
status.className='note';status.setAttribute('aria-live','polite')
waTitle.append(status)
const rack=box('rack',gallery)
const chosen=new Set()
let index=0
const buttons=[]
let suggest
if(fan){
 const label=document.createElement('label')
 label.innerHTML='<input type="checkbox" checked> Incluir esta peça'
 status.append(label)
 suggest=label.firstChild
 suggest.onchange=refresh
}
const clear=button(waTitle,'Limpar peças marcadas','Limpar',()=>{chosen.clear();refresh();feedback('Seleção limpa',waTitle)})
window.addEventListener('ofertasEncerradas',()=>{
 items.forEach(({a},i)=>{
  if(a.offerText&&!window.pecas[i]?.offer){
   a.offerText=''
   a.setAttribute('aria-label',a.originalLabel)
  }
 })
 refresh()
})
function refresh(){
 clear.hidden=!chosen.size
 document.body.classList.toggle('withItems',chosen.size>0)
 try{sessionStorage.setItem('looks18',JSON.stringify([...chosen].map(i=>items[i].key)))}catch{}
 const ids=fan?(suggest.checked?[index]:[]):[...chosen]
 for(const {a,base,name} of links){
 const txt='Olá, '+name+'! '+(ids.length===1?'Esta peça ainda está disponível?':'Quais destas peças ainda estão disponíveis?')+'\n'+ids.map(i=>{const it=items[i];return it.name+(it.a.offerText?' · '+it.a.offerText:'')+'\n'+it.url}).join('\n')
 a.href=ids.length?base+'?text='+encodeURIComponent(txt):base
 }
 if(!fan)status.textContent=ids.length?('Consultar '+ids.length+(ids.length===1?' peça':' peças')):''
 buttons.forEach((b,i)=>{const active=chosen.has(i);b.setAttribute('aria-pressed',String(active));b.closest('.print').classList.toggle('picked',active)})
}
const heart='<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M12 21 3.9 13A5.8 5.8 0 0 1 12 4.7 5.8 5.8 0 0 1 20.1 13Z"/></svg>'
items.forEach(({a,img,name},i)=>{
 const frame=box('print',rack)
 a.dataset.url=a.href;a.className='publication';frame.append(a)
 img.decoding='async';img.draggable=false;a.draggable=false
 if(!fan)buttons.push(button(frame,'Incluir na consulta: '+name,heart,()=>{chosen.has(i)?chosen.delete(i):chosen.add(i);refresh();feedback(chosen.size?status.textContent:'Seleção limpa',frame.querySelector('button'))}))
})
const arrow='<svg viewBox="0 0 26 16" width="25" height="16" stroke="currentColor" fill="none" stroke-width="1.4"><path d="M1 8h23m-7-7 7 7-7 7"/></svg>'
try{const urls=JSON.parse(sessionStorage.getItem('looks18')||'[]');items.forEach((it,i)=>{if(urls.includes(it.key))chosen.add(i)})}catch{}
 const instruction=box('instruction',gallery)
 instruction.textContent='Marque as peças para consultar pelo WhatsApp.'
 
 // Avance apenas enquanto a vitrine estiver visível e sem interação manual.
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let timer,animation,resume,manual=false,inView=false,dirAuto=1
 function allowed(){
  return inView&&!manual&&!document.hidden&&!motion.matches&&!gallery.classList.contains('all')&&!document.querySelector('dialog[open]')
 }
 function halt(){
  resume=null
  clearTimeout(timer)
  cancelAnimationFrame(animation)
  if(!coast&&!hold?.moving&&!drag)rack.style.scrollSnapType=''
 }
 function plan(delay=2500){
  halt()
  if(allowed())timer=setTimeout(advance,delay)
 }
 function advance(){
  if(!allowed())return
  const max=rack.scrollWidth-rack.clientWidth
  if(max<=1)return
  const start=rack.scrollLeft, distance=rack.firstElementChild.offsetWidth+10
  if(start>=max-1)dirAuto=-1
  if(start<1)dirAuto=1
  const target=Math.max(0,Math.min(max,(Math.round(start/distance)+dirAuto)*distance))
  let begin=performance.now()
  rack.style.scrollSnapType='none'
  function step(now){
   if(!allowed()){halt();return}
   const t=Math.min(1,Math.max(0,(now-begin)/3400))
   rack.scrollLeft=start+(target-start)*(1-Math.cos(t*Math.PI))/2
   if(t<1){
    resume=()=>{begin=performance.now()-t*3400;animation=requestAnimationFrame(step)}
    animation=requestAnimationFrame(step)
   }
   else plan(4000)
  }
  animation=requestAnimationFrame(step)
 }
 function interact(){manual=true;halt()}
 // O toque pode ser apenas o início da rolagem vertical da página.
 let finger=null
 gallery.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch')interact()
 },{passive:true})
 gallery.addEventListener('touchstart',e=>{
  if(!horizontal())return
  clearTimeout(timer)
  cancelAnimationFrame(animation)
  finger=e.touches[0]
 },{passive:true})
 gallery.addEventListener('touchmove',e=>{
  if(!finger||e.touches.length!==1||!rack.contains(e.target))return
  const dx=Math.abs(e.touches[0].clientX-finger.clientX)
  const dy=Math.abs(e.touches[0].clientY-finger.clientY)
  if(Math.max(dx,dy)<10)return
  finger=null
  if(dx>dy)interact()
 },{passive:true})
 for(const ev of ['touchend','touchcancel'])gallery.addEventListener(ev,e=>{
  if(!e.touches.length){finger=null;if(!manual){if(resume&&allowed())resume();else plan()}}
 },{passive:true})
 gallery.addEventListener('click',interact,true)
 gallery.addEventListener('focusin',interact)
 gallery.addEventListener('wheel',e=>{if(e.deltaX||e.shiftKey)interact()},{passive:true})
 document.addEventListener('visibilitychange',()=>plan())
 window.addEventListener('pageshow',()=>plan())
 let width=innerWidth
 window.addEventListener('resize',()=>{if(width!==innerWidth){width=innerWidth;stopBurst();release();endDrag();plan()}})
 motion.addEventListener('change',()=>plan())
 new MutationObserver(()=>plan()).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']})
 if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
   inView=entry.intersectionRatio>=.3
   plan(1800)
  },{threshold:[0,.3]}).observe(rack)
 }else{inView=true;plan(1800)}
 const controls=box('ruler',gallery)
 const meter=box('meter',controls)
 let lastX=0,signalTimer
 function signal(dir,duration=570){
  clearTimeout(signalTimer)
  meter.dataset.direction=dir>0?'next':'prev'
  if(duration)signalTimer=setTimeout(clearSignal,duration)
 }
 function clearSignal(){
  clearTimeout(signalTimer)
  delete meter.dataset.direction
 }
 const more=button(controls,'Ver todas as peças','Ver todas',()=>{
 if(!gallery.classList.contains('all'))lastX=rack.scrollLeft
 const on=gallery.classList.toggle('all')
 clearSignal()
 main.classList.toggle('expanded',on)
 interact()
 more.textContent=on?'Galeria':'Ver todas'
 more.setAttribute('aria-label',on?'Voltar à galeria':'Ver todas as peças')
 more.setAttribute('aria-expanded',String(on))
 if(!on){rack.scrollLeft=lastX;main.scrollIntoView({block:'start'})}
 position()
 })
 more.setAttribute('aria-expanded','false');gallery.prepend(controls)
 function position(){
 const max=rack.scrollWidth-rack.clientWidth
 let i=Math.round(rack.scrollLeft/(rack.firstElementChild.offsetWidth+10))+1
 const label=gallery.classList.contains('all')?items.length+' peças':(max>0&&rack.scrollLeft>=max-1?items.length:i)+' / '+items.length
 const start=rack.scrollLeft<1,end=rack.scrollLeft>=max-1
 if(label!==meter.textContent)meter.textContent=label
 if(prevButton.disabled!==start)prevButton.disabled=start
 if(nextButton.disabled!==end)nextButton.disabled=end
 }
 rack.addEventListener('scroll',position,{passive:true})
 window.addEventListener('resize',position)
 requestAnimationFrame(position)
 // Mouse, toque e teclado compartilham os mesmos pontos de parada.
 const horizontal=()=>!gallery.classList.contains('all')&&!document.querySelector('dialog[open]')
 const stride=()=>rack.firstElementChild.offsetWidth+10
 const limit=()=>Math.max(0,rack.scrollWidth-rack.clientWidth)
 const clamp=x=>Math.max(0,Math.min(limit(),x))
 let hold=null,drag=null,blocked=false
 function slide(x){
  rack.scrollTo({left:clamp(x),behavior:motion.matches?'instant':'smooth'})
 }
 let burst=null,coast=0,delay=0,stopTap=false
 let goal=0,speed=0,previous=0,xNow=0,extra=false
 function stopCoast(){
  clearTimeout(delay)
  if(coast){
   cancelAnimationFrame(coast)
   if(extra)clearSignal()
   extra=false
   coast=0
   rack.style.scrollSnapType=''
  }
 }
 // Uma só trajetória. Cada toque muda o destino sem reiniciar a velocidade.
 function follow(t){
  const dt=Math.max(0,Math.min(50,t-previous))/1000
  previous=t
  const w=extra?5.6:21
  const gap=xNow-goal,decay=Math.exp(-w*dt),b=speed+w*gap
  xNow=goal+(gap+b*dt)*decay
  speed=(speed-w*b*dt)*decay
  if((xNow-goal)*gap<=0||Math.abs(xNow-goal)<.45){
   rack.scrollLeft=goal
   stopCoast()
   return
  }
  rack.scrollLeft=xNow
  coast=requestAnimationFrame(follow)
 }
 function aim(target){
  goal=target
  if(!coast){
   xNow=rack.scrollLeft
   speed=0
   previous=performance.now()
   rack.style.scrollSnapType='none'
   coast=requestAnimationFrame(follow)
  }
 }
 function tapArrow(dir){
  interact()
  const now=performance.now()
  const repeat=burst?.dir===dir&&now-burst.time<380
  const x=repeat?burst.target:rack.scrollLeft
  const size=stride()
  const target=clamp((dir>0?Math.floor((x+2)/size)+1:Math.ceil((x-2)/size)-1)*size)
  const count=repeat?burst.count+1:1
  burst={dir,time:now,count,target}
  signal(dir)
  if(motion.matches){slide(target);return}
  if(speed*dir<0)speed=0
  aim(target)
  if(count<3)return
  delay=setTimeout(()=>{
   burst=null
   if(!horizontal()||document.hidden||motion.matches||hold||drag)return
   const end=clamp(target+dir*2*size)
   if(Math.abs(end-target)<2)return
   extra=true
   signal(dir,0)
   aim(end)
  },215)
 }
 document.addEventListener('pointerdown',e=>{
  stopTap=!!coast&&rack.contains(e.target)
  if([prevButton,nextButton].includes(e.target.closest('button'))&&!extra){
   clearTimeout(delay)
   return
  }
  stopBurst()
 },true)
 rack.addEventListener('click',e=>{
  if(stopTap&&e.detail){stopTap=false;e.preventDefault();e.stopImmediatePropagation()}
 },true)
 function stopBurst(){burst=null;stopCoast()}
 for(const ev of ['wheel','keydown','blur','pagehide','pointercancel'])window.addEventListener(ev,stopBurst,{passive:true,capture:true})
 document.addEventListener('visibilitychange',stopBurst)
 motion.addEventListener('change',stopBurst)
 function moveOne(dir){
  signal(dir)
  interact()
  const x=rack.scrollLeft
  slide((dir>0?Math.floor((x+2)/stride())+1:Math.ceil((x-2)/stride())-1)*stride())
 }
 function release(event){
  if(!hold)return
  clearTimeout(hold.delay)
  cancelAnimationFrame(hold.frame)
  const {moving:wasMoving,start,dir,key}=hold
  hold=null
  if(wasMoving){
   clearSignal()
   const short=key===null&&Math.abs(rack.scrollLeft-start)<stride()/2
   rack.style.scrollSnapType=''
   if(short&&event?.type==='pointerup')moveOne(dir)
  }
 }
 function begin(dir,key){
  release()
  interact()
  const state=hold={dir,key,moving:false}
  state.delay=setTimeout(()=>{
   if(hold!==state||!horizontal())return release()
   stopBurst()
   state.onHold?.()
   if(motion.matches){moveOne(dir);return release()}
   signal(dir,0)
   state.moving=true
   state.start=rack.scrollLeft
   rack.style.scrollSnapType='none'
   let prev=performance.now()
   function tick(now){
    if(state!==hold)return
    const step=Math.min(48,Math.max(0,now-prev))*stride()/600
    prev=now
    rack.scrollLeft=clamp(rack.scrollLeft+dir*step)
    if(dir>0?rack.scrollLeft>=limit()-1:rack.scrollLeft<=1)return release()
    state.frame=requestAnimationFrame(tick)
   }
   state.frame=requestAnimationFrame(tick)
  },360)
 }
 for(const dir of [-1,1]){
  let skip=false
  const arrowButton=button(controls,dir<0?'Foto anterior':'Próxima foto',arrow,e=>{
   if(!e.detail)moveOne(dir)
   else if(!skip)tapArrow(dir)
   skip=false
  })
  arrowButton.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary)return
   skip=false
   if(e.isTrusted)arrowButton.setPointerCapture(e.pointerId)
   begin(dir,null)
   Object.assign(hold,{id:e.pointerId,x:e.clientX,y:e.clientY,onHold:()=>{skip=true}})
  })
  arrowButton.addEventListener('pointermove',e=>{
   if(hold?.id!==e.pointerId)return
   if(Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>12){skip=true;release()}
  })
  for(const ev of ['lostpointercapture','pointerup','pointercancel'])arrowButton.addEventListener(ev,release)
  arrowButton.oncontextmenu=e=>e.preventDefault()
 }
 const [,prevButton,nextButton]=controls.querySelectorAll('button')
 document.addEventListener('keydown',e=>{
  if(!horizontal()||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest?.('input,select,textarea,[contenteditable]'))return
  const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
  if(!dir)return
  if(e.repeat){if(hold?.key===e.key)e.preventDefault();return}
  const rect=rack.getBoundingClientRect()
  if(rect.bottom<=0||rect.top>=innerHeight)return
  e.preventDefault()
  begin(dir,e.key)
  moveOne(dir)
 })
 document.addEventListener('keyup',e=>{if(hold?.key===e.key)release()})
 rack.addEventListener('pointerdown',e=>{
  blocked=false
  if(!horizontal()||e.pointerType!=='mouse'||e.button!==0||e.target.closest('button'))return
  drag={id:e.pointerId,x:e.clientX,left:rack.scrollLeft}
 })
 rack.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  const delta=drag.x-e.clientX
  if(!blocked&&Math.abs(delta)<7)return
  if(!blocked){
   blocked=true
   if(e.isTrusted)rack.setPointerCapture(e.pointerId)
   rack.style.scrollSnapType='none'
   rack.classList.add('dragging')
  }
  rack.scrollLeft=clamp(drag.left+delta)
 })
 function endDrag(){
  if(!drag)return
  drag=null
  rack.style.scrollSnapType=''
  rack.classList.remove('dragging')
 }
 rack.addEventListener('click',e=>{
  if(blocked&&e.detail){e.preventDefault();blocked=false}
 },true)
 for(const e of ['pointerup','pointercancel','blur','pagehide'])window.addEventListener(e,()=>{release();endDrag()})
 document.addEventListener('visibilitychange',()=>{release();endDrag()})
 more.addEventListener('click',()=>{release();endDrag()})
refresh()
})()
