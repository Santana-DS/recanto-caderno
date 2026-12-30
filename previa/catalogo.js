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
   if(typeof it.title!=='string'||typeof it.url!=='string'||!/^https:\/\/(?:www\.)?instagram\.com\/(?:boutiquee_lerose\/)?(?:p|reel)\/[\w-]{1,100}\/?$/.test(it.url))return
   if(/^fotos\/[a-f0-9]{64}$/.test(it.photo))it.photo=origin+'/vitrine/'+it.photo
   else if(!local.has(it.photo))return
  }
  window.pecas=items
  document.documentElement.dataset.edicao=version
 }catch{}finally{clearTimeout(timer)}
})()
