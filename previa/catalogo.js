let brasiliaCalendar,offerClockOffset=0
function brasiliaDay(now=Date.now()+offerClockOffset){
 brasiliaCalendar??=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'})
 return brasiliaCalendar.format(now)
}
function validDay(day){
 if(typeof day!=='string'||!/^[1-9]\d{3}-\d\d-\d\d$/.test(day))return false
 const t=Date.parse(day+'T00:00:00Z')
 return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===day
}
function validOffer(o){
 if(!o||typeof o!=='object'||Array.isArray(o))return false
 if('until' in o&&!validDay(o.until))return false
 const n=Object.keys(o).length-('until' in o?1:0)
 const money=v=>Number.isSafeInteger(v)&&v>0&&v<=99999999
 return n===1&&Number.isInteger(o.pct)&&o.pct>0&&o.pct<100||n===2&&money(o.de)&&money(o.por)&&o.por<o.de
}
function activeOffer(o){return validOffer(o)&&(!o.until||o.until>=brasiliaDay())}
function brl(n){return (n/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function offerText(o){
 return !validOffer(o)?'':o.pct?o.pct+'% OFF':'De '+brl(o.de)+' por '+brl(o.por)
}
function watchOffers(items){
 const timed=items.filter(it=>it.offer?.until)
 if(!timed.length)return
 let timer
 function check(){
  clearTimeout(timer)
  const today=brasiliaDay()
  let expired=false,remaining=false
  for(const it of timed){
   if(!it.offer)continue
   if(it.offer.until>=today){remaining=true;continue}
   delete it.offer
   expired=true
  }
  if(expired){
   document.querySelectorAll('.lr-offer[data-until]').forEach(el=>{
    if(el.dataset.until<today)el.remove()
   })
   window.dispatchEvent(new Event('ofertasEncerradas'))
  }
  if(remaining)timer=setTimeout(check,3600000-((Date.now()+offerClockOffset)%3600000)+10)
 }
 document.addEventListener('visibilitychange',check)
 window.addEventListener('pageshow',check)
 window.addEventListener('focus',check)
 document.addEventListener('click',check,true)
 check()
}
function stampOffer(parent,o){
 if(!activeOffer(o))return
 const badge=document.createElement('strong')
 if(o.until)badge.dataset.until=o.until
 badge.className='lr-offer'
 if(o.pct)badge.textContent=offerText(o)
 else{
  const old=document.createElement('s')
  old.textContent=brl(o.de)
  badge.append(old,document.createTextNode(brl(o.por)))
 }
 parent.append(badge)
}
// A seleção local permanece disponível durante falhas de rede e na primeira instalação.
window.catalogoPronto=(async()=>{
 if(location.protocol!=='https:')return
 const origin='https://recanto-painel.recantomodaebeleza.workers.dev'
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),2500)
 try{
  const data=await (window.pecasIniciais||fetch(origin+'/vitrine.json',{credentials:'omit',cache:'no-store',signal:ctrl.signal}).then(r=>r.ok?r.json():null))
  if(!data)return
  const {version,items,serverNow}=data
  if(Number.isFinite(serverNow))offerClockOffset=serverNow-Date.now()
  if(!Number.isSafeInteger(version)||version<1||!Array.isArray(items)||!items.length||items.length>300||!items.some(it=>it.destaque===1))return
  const local=new Set(window.pecas.map(it=>it.photo))
  for(const it of items){
   if(typeof it.title!=='string'||typeof it.url!=='string'||it.url&&!/^https:\/\/(?:www\.)?instagram\.com\/(?:boutiquee_lerose\/)?(?:p|reel)\/[\w-]{1,100}\/?$/.test(it.url))return
   if(!it.url&&!it.id||it.id!==undefined&&(typeof it.id!=='string'||!/^[a-f0-9]{32}$/.test(it.id)))return
   if(/^fotos\/[a-f0-9]{64}$/.test(it.photo))it.photo=origin+'/vitrine/'+it.photo
   else if(!local.has(it.photo))return
  }
  watchOffers(items)
  window.pecas=items
  document.documentElement.dataset.edicao=version
 }catch{}finally{clearTimeout(timer)}
})()
