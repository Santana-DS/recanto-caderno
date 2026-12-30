function validOffer(o){
 const money=n=>Number.isSafeInteger(n)&&n>0&&n<=99999999
 return !!o&&typeof o==='object'&&!Array.isArray(o)&&(Object.keys(o).length===1&&Number.isInteger(o.pct)&&o.pct>0&&o.pct<100||Object.keys(o).length===2&&money(o.de)&&money(o.por)&&o.por<o.de)
}
function brl(n){return (n/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function offerText(o){
 return !validOffer(o)?'':o.pct?o.pct+'% OFF':'De '+brl(o.de)+' por '+brl(o.por)
}
function stampOffer(parent,o){
 if(!validOffer(o))return
 const badge=document.createElement('strong')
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
  const res=await fetch(origin+'/vitrine.json',{credentials:'omit',cache:'no-store',signal:ctrl.signal})
  if(!res.ok)return
  const {version,items}=await res.json()
  if(!Number.isSafeInteger(version)||version<1||!Array.isArray(items)||!items.length||items.length>300||!items.some(it=>it.destaque===1))return
  const local=new Set(window.pecas.map(it=>it.photo))
  for(const it of items){
   if(typeof it.title!=='string'||typeof it.url!=='string'||it.url&&!/^https:\/\/(?:www\.)?instagram\.com\/(?:boutiquee_lerose\/)?(?:p|reel)\/[\w-]{1,100}\/?$/.test(it.url))return
   if(!it.url&&!it.id||it.id!==undefined&&(typeof it.id!=='string'||!/^[a-f0-9]{32}$/.test(it.id)))return
   if(/^fotos\/[a-f0-9]{64}$/.test(it.photo))it.photo=origin+'/vitrine/'+it.photo
   else if(!local.has(it.photo))return
  }
  window.pecas=items
  document.documentElement.dataset.edicao=version
 }catch{}finally{clearTimeout(timer)}
})()
