(async()=>{

const reduced=matchMedia('(prefers-reduced-motion: reduce)')

const looks=()=>(window.pecas||[]).filter(p=>p.destaque)
 .sort((a,b)=>a.destaque-b.destaque).map(p=>[p.photo,p.x??50,0,null,p.offer])
const beautyInterval=7000
// Três trocas da boutique para duas do salão, com entradas defasadas.
const boutiqueInterval=beautyInterval*2/3
const beauty=[['fotos/isis-800.webp',99,15],['fotos/lindaleve-800.webp',52,37],['fotos/beleza-1254.webp',0,14,'left'],['fotos/beleza-1254.webp',100,18,'right']]

document.querySelectorAll('.reel').forEach(async(scene,n)=>{
 const gallery=n?await window.lojasProntas:null
 if(!n)await window.catalogoPronto
 for(const [i,slot] of [1,2,0,3].entries())if(gallery?.[slot])beauty[i]=[gallery[slot].src,50,0,null]
 const photos=n?beauty:looks()
 let pos=0,timer,visible=true,first=true,cycle=0
 function prepare(frame,[file,x,y,crop,offer]){
  if(offer)stampOffer(frame,offer)
  frame.dataset.crop=crop||''
  frame.style.setProperty('--x',x+'%');frame.style.setProperty('--y',y+'%')
 }
 if(!photos.length)return
 if(n&&gallery?.[1]){
  const img=scene.querySelector('img'),old=img.src
  img.onerror=()=>{img.onerror=null;img.src=old}
  img.src=beauty[0][0]
 }
 if(!n)scene.querySelector('img').src=photos[0][0]
 prepare(scene.firstElementChild,photos[0])
 if(photos.length===1)return
 function idle(){return reduced.matches||!visible||document.hidden||!!document.querySelector('dialog[open]')}
 function plan(){
  clearTimeout(timer)
  const token=++cycle
  scene.classList.toggle('quiet',idle())
  if(idle())return
  const next=(pos+1)%photos.length
  const im=new Image()
  im.alt='';im.draggable=false;im.src=photos[next][0]
  timer=setTimeout(async()=>{
   if(!im.complete)await new Promise(done=>{im.onload=im.onerror=done})
   if(im.naturalWidth&&im.decode)await im.decode().catch(()=>{})
   if(token!==cycle||idle())return
   first=false;pos=next
   if(im.naturalWidth){
    const old=scene.querySelector('.active'),frame=document.createElement('div')
    frame.className='frame';prepare(frame,photos[pos]);frame.append(im)
    scene.append(frame)
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
     old.classList.replace('active','out');frame.classList.add('active')
     setTimeout(()=>old.remove(),1300)
    }))
   }
   plan()
  },n?beautyInterval*(first?1.5:1):boutiqueInterval)
 }
 document.addEventListener('visibilitychange',plan)
 reduced.addEventListener('change',plan)
 new MutationObserver(plan).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']})
 if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{const on=entry.intersectionRatio>.2;if(on!==visible){visible=on;plan()}},{threshold:[0,.2]}).observe(scene)
 plan()
})
})()