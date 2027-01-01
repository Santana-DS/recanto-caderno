const $=id=>document.getElementById(id)
const pin=null
const ref="Le'Rose Boutique, Quadra 205, Recanto das Emas, Brasília, DF"
const query=encodeURIComponent(ref)
function mapLink(ua,touch){
 const dest=pin||query
 if(/Android/i.test(ua))return 'geo:0,0?q='+dest
 if(/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&touch>1))return 'https://maps.apple.com/?q='+dest
 return 'https://www.google.com/maps/search/?api=1&query='+dest
}
document.querySelectorAll('[data-map]').forEach(a=>{
 a.href=mapLink(navigator.userAgent,navigator.maxTouchPoints)
 if(a.protocol==='geo:')a.removeAttribute('target')
})
document.querySelectorAll('[data-open]').forEach(b=>{
 const panel=$(b.dataset.open)
 if(typeof panel.showModal==='function'){
  $('avaliar').hidden=true
  b.onclick=e=>{e.preventDefault();panel.showModal()}
 }
})
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{
 const r=d.getBoundingClientRect()
 if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
}))
// Keep keyboard focus clear of the fixed navigation and the contact bar.
document.addEventListener('focusin', e=>{
 const el=e.target
 if(el.closest('dialog,nav,.review')||!el.matches(':focus-visible'))return
 const bounds=el.getBoundingClientRect()
 const floor=Math.min(innerHeight,...[...document.querySelectorAll('nav,.review')].filter(n=>['fixed','sticky'].includes(getComputedStyle(n).position)).map(n=>n.getBoundingClientRect().top))
 if(bounds.bottom>floor-6||bounds.top<0)window.scrollBy(0,bounds.top-(floor-bounds.height)/2)
 const rail=el.closest('.looks')
 if(rail){
  const frame=rail.getBoundingClientRect()
  if(bounds.left<frame.left||bounds.right>frame.right)rail.scrollLeft+=bounds.left-frame.left
 }
})


const temaBtn=document.querySelector('.tema')
function aplicarTema(){
 const escuro=rootTema.hasAttribute('data-seda')
 temaBtn.hidden=false
 temaBtn.setAttribute('aria-pressed',String(escuro))
 temaBtn.title=escuro?'Usar tema claro':'Usar modo escuro'
 document.querySelectorAll('img[src*="marcas/"]:not(.permanente)').forEach(im=>{im.src=im.getAttribute('src').replace(/(-seda)?\.svg$/,escuro?'-seda.svg':'.svg')})
}
function trocar(){
 const escuro=rootTema.toggleAttribute('data-seda')
 const valor=escuro?'seda':'claro'
 try{localStorage.setItem(chaveTema,valor)}catch{}
 aplicarTema()
}
aplicarTema()
function sincronizarTema(){
 try{
  const valor=localStorage.getItem(chaveTema)
  if(['claro','seda'].includes(valor)&&rootTema.hasAttribute('data-seda')!==(valor==='seda')){
   rootTema.toggleAttribute('data-seda',valor==='seda')
   aplicarTema()
  }
 }catch{}
}
window.addEventListener('pageshow',e=>{if(e.persisted)sincronizarTema()})
window.addEventListener('storage',e=>{if(e.key===chaveTema)sincronizarTema()})

window.addEventListener('message',e=>{
 if(window.parent===window||e.source!==window.parent||e.origin!==location.origin)return
 const alvo=e.data?.recantoTema
 if(['seda','claro'].includes(alvo)&&(alvo==='seda')!==rootTema.hasAttribute('data-seda'))temaBtn.click()
})
const reduzido=matchMedia('(prefers-reduced-motion: reduce)')
let transicao
temaBtn.onclick=()=>{
 if(reduzido.matches){trocar();return}
 if(!document.startViewTransition){
   rootTema.classList.add('alternando')
   trocar()
   setTimeout(()=>rootTema.classList.remove('alternando'),550)
   return
 }
 transicao?.skipTransition()
 transicao=document.startViewTransition(async()=>{
   trocar()
   await Promise.allSettled([...document.querySelectorAll('img[src*="marcas/"]:not(.permanente)')].map(i=>i.decode()))
 })
}

// Um único aviso visível fora da área do toque. Não adia a abertura de links.
const reaction=document.createElement('div')
reaction.className='reaction'
reaction.setAttribute('role','status')
reaction.setAttribute('aria-atomic','true')
document.body.append(reaction)
let reactionTimer
function feedback(text,source){
 const host=source?.closest('dialog[open]')||document.body
 if(reaction.parentElement!==host)host.append(reaction)
 reaction.textContent=text
 reaction.classList.toggle('below',!!source&&source.getBoundingClientRect().top<105&&host===document.body)
 reaction.classList.add('on')
 clearTimeout(reactionTimer)
 reactionTimer=setTimeout(()=>reaction.classList.remove('on'),1450)
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a')
 if(!link||e.defaultPrevented)return
 if(link.closest('#team,#inside,.wa')){
  feedback('WhatsApp · '+link.textContent.trim().split(/\s/)[0],link)
 }else if(link.matches('[data-map]'))feedback('Como chegar',link)
 else if(link.closest('#rate'))feedback('Avaliar no Google',link)
 else if(link.hostname.endsWith('instagram.com'))feedback('Instagram',link)
})
document.addEventListener('visibilitychange',()=>reaction.classList.remove('on'))
document.addEventListener('close',e=>{if(e.target.contains(reaction))reaction.classList.remove('on')},true)

window.addEventListener('pagereveal',e=>{
 if(!e.viewTransition)return
 rootTema.classList.add('entradaPagina')
 const limpar=()=>rootTema.classList.remove('entradaPagina')
 e.viewTransition.finished.then(limpar,limpar)
})
