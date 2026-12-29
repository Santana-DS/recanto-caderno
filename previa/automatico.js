(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)')

const looks=[30,6,4,14,5,16].map(n=>['ig-'+n+'.jpeg',({6:45,30:50,4:46,14:52,5:57,16:52})[n],0])
const beauty=[['isis-800.webp',99,15],['lindaleve-800.webp',52,37],['beleza-1254.webp',0,14,'left'],['beleza-1254.webp',100,18,'right']]

document.querySelectorAll('.reel').forEach((scene,n)=>{
 const photos=n?beauty:looks
 let pos=0,timer,visible=true,first=true,cycle=0
 function prepare(frame,[file,x,y,crop]){
  frame.dataset.crop=crop||''
  frame.style.setProperty('--x',x+'%');frame.style.setProperty('--y',y+'%')
 }
 prepare(scene.firstElementChild,photos[0])
 function idle(){return reduced.matches||!visible||document.hidden||!!document.querySelector('dialog[open]')}
 function plan(){
  clearTimeout(timer)
  const token=++cycle
  scene.classList.toggle('quiet',idle())
  if(idle())return
  const next=(pos+1)%photos.length
  const im=new Image()
  im.alt='';im.draggable=false;im.src='fotos/'+photos[next][0]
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
  },7000+(first&&n?3500:0))
 }
 document.addEventListener('visibilitychange',plan)
 reduced.addEventListener('change',plan)
 new MutationObserver(plan).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']})
 if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{const on=entry.intersectionRatio>.2;if(on!==visible){visible=on;plan()}},{threshold:[0,.2]}).observe(scene)
 plan()
})
})()