(()=>{
const kind=document.body.dataset.vitrine, fan=kind==='a',grid=kind==='b'
const main=document.querySelector('#principal'), one=s=>main.querySelector(s)
if(kind==='c'&&window.pecas?.length){
 const rack=one('.looks');rack.replaceChildren()
 for(const {title,photo,url} of window.pecas){
 const a=document.createElement('a'),im=document.createElement('img'),arrow=document.createElement('span')
 a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',title+' no Instagram')
 if(rack.children.length>2)im.loading='lazy';im.width=640;im.height=640;im.src=photo.startsWith('data:')?photo:'../'+photo;im.alt=title
 arrow.textContent='↗';a.append(im,arrow);rack.append(a)
 }
}
const cards=[...main.querySelectorAll('.looks a')]
const links=[...main.querySelectorAll('.wa a')].map(a=>({a,name:a.firstChild.textContent.split(' ')[0],base:a.href}))
const logo=one('.signature'),social=one('.social'),stories=one('.stories'),contacts=one('.wa'),waTitle=one('h2'),title=one('h1')
const items=cards.map(a=>({a,url:a.href,img:a.querySelector('img'),name:a.querySelector('img').alt}))
const box=(name,parent=main)=>{const e=document.createElement('div');e.className=name;parent.append(e);return e}
function button(parent,label,html,action){
 const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',label);b.innerHTML=html;b.onclick=action;parent.append(b);return b
}
main.replaceChildren()
main.className='boutique'
const identity=box('identity'), gallery=box('showroom'), talk=box('talk'), ig=box('insta')
identity.append(logo,title)
talk.append(waTitle,contacts)
identity.after(social);ig.append(stories)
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
const clear=button(waTitle,'Limpar peças marcadas','Limpar',()=>{chosen.clear();refresh()})
function refresh(){
 clear.hidden=!chosen.size
 document.body.classList.toggle('withItems',chosen.size>0)
 try{sessionStorage.setItem('looks18',JSON.stringify([...chosen].map(i=>items[i].url)))}catch{}
 const ids=fan?(suggest.checked?[index]:[]):[...chosen]
 for(const {a,base,name} of links){
 const txt='Olá, '+name+'! '+(ids.length===1?'Esta peça ainda está disponível?':'Quais destas peças ainda estão disponíveis?')+'\n'+ids.map(i=>items[i].url).join('\n')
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
 if(!fan)buttons.push(button(frame,'Incluir na consulta: '+name,heart,()=>{chosen.has(i)?chosen.delete(i):chosen.add(i);refresh()}))
})
const arrow='<svg viewBox="0 0 26 16" width="25" height="16" stroke="currentColor" fill="none" stroke-width="1.4"><path d="M1 8h23m-7-7 7 7-7 7"/></svg>'
try{const urls=JSON.parse(sessionStorage.getItem('looks18')||'[]');items.forEach((it,i)=>{if(urls.includes(it.url))chosen.add(i)})}catch{}
 const instruction=box('instruction',gallery)
 instruction.textContent='Marque as peças para consultar pelo WhatsApp.'
 
 if(items.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 let stopped=false
 function stop(){stopped=true;rack.style.scrollSnapType=''}
 for(const ev of ['pointerdown','keydown','focusin','wheel','touchstart'])document.addEventListener(ev,stop,{once:true,passive:true})
 setTimeout(()=>{
 if(stopped||rack.scrollLeft||document.hidden||rack.scrollWidth<=rack.clientWidth)return
 rack.style.scrollSnapType='none'
 const start=performance.now()
 function step(now){
 if(stopped||document.hidden){stop();return}
 const t=Math.min(1,(now-start)/3600)
 rack.scrollLeft=(rack.firstElementChild.offsetWidth+10)*(1-Math.cos(t*Math.PI))/2
 if(t<1)requestAnimationFrame(step);else stop()
 }
 requestAnimationFrame(step)
 },1800)
 }
 const controls=box('ruler',gallery)
 const meter=box('meter',controls)
 const more=button(controls,'Ver todas as peças','Ver todas',()=>{
 const on=gallery.classList.toggle('all')
 more.textContent=on?'Galeria':'Ver todas'
 more.setAttribute('aria-label',on?'Voltar à galeria':'Ver todas as peças')
 more.setAttribute('aria-expanded',String(on))
 if(!on)rack.scrollLeft=0
 position()
 })
 gallery.prepend(controls)
 function position(){
 const max=rack.scrollWidth-rack.clientWidth
 let i=Math.round(rack.scrollLeft/(rack.firstElementChild.offsetWidth+10))+1
 meter.textContent=gallery.classList.contains('all')?items.length+' peças':(max>0&&rack.scrollLeft>=max-1?items.length:i)+' / '+items.length
 const arrows=controls.querySelectorAll('button')
 arrows[1].disabled=rack.scrollLeft<1
 arrows[2].disabled=rack.scrollLeft>=max-1
 }
 rack.addEventListener('scroll',position,{passive:true})
 window.addEventListener('resize',position)
 requestAnimationFrame(position)
 for(const dir of [-1,1]) button(controls,dir<0?'Foto anterior':'Próxima foto',arrow,()=>rack.scrollBy({left:dir*(rack.firstElementChild.offsetWidth+10),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))
refresh()
})()