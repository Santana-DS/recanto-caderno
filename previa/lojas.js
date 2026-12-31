// ADM-08 · Apenas a versão publicada é usada no site.
window.lojasProntas=(async()=>{
 const origin='https://recanto-painel.recantomodaebeleza.workers.dev'
 if(location.protocol!=='https:')return
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),2500)
 try{
  const key='recanto-site-publicado-v1'
  let payload
  try{
   const res=await fetch(origin+'/site.json',{credentials:'omit',cache:'no-store',signal:controller.signal})
   if(!res.ok)throw Error()
   payload=await res.json()
   if(!payload?.version){try{localStorage.removeItem(key)}catch{};return}
  }catch{
   try{payload=JSON.parse(localStorage.getItem(key))}catch{}
   if(!payload)return
  }
  const {site:v,version}=payload
  if(!v||!Number.isSafeInteger(version)||version<1)return
  for(const key of ['shop','salon']){
   if(!Array.isArray(v[key])||!v[key].length||v[key].some(x=>!x.name||typeof x.name!=='string'||!/^[1-9]\d9\d{8}$/.test(x.phone)))return
   const week=v[key+'Hours']
   if(!Array.isArray(week)||week.length!==7||week.some(x=>x!==null&&(!Array.isArray(x)||x.length!==2||!x.every(t=>/^\d\d:\d\d$/.test(t)))))return
  }
  if(!Array.isArray(v.services)||!v.services.length||v.services.some(g=>!g.title||!Array.isArray(g.items)||!g.items.length||g.items.some(x=>typeof x!=='string')))return
  if(!Array.isArray(v.photos)||v.photos.length!==4)return
  const images=v.photos.map(x=>x&&/^fotos\/[a-f0-9]{64}$/.test(x.photo)?{src:origin+'/site/'+x.photo,alt:x.alt}:null)
  const team=document.querySelector('#team'),wa=document.querySelector('.wa')
  const wrap=team||wa
  if(wrap){
   const sample=wrap.querySelector('a')
   wrap.replaceChildren(...(team?v.salon:v.shop).map(({name,phone})=>{
    const link=sample.cloneNode(true)
    link.href='https://wa.me/55'+phone
    link.dataset.professional=name
    link.setAttribute('aria-label','Abrir WhatsApp de '+name)
    if(team)link.lastChild.textContent=name
    else{
     link.firstChild.textContent=name+' ↗'
     link.querySelector('small').textContent='('+phone.slice(0,2)+') '+phone.slice(2,7)+'-'+phone.slice(7)
    }
    return link
   }))
   const week=team?v.salonHours:v.shopHours,days=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom']
   const blocks=[]
   week.forEach((day,i)=>{
    const text=day?day.join('–'):'Fechado'
    if(blocks.at(-1)?.text===text)blocks.at(-1).end=i
    else blocks.push({start:i,end:i,text})
   })
   const info=document.createElement('div');info.className='siteHours'
   const open=blocks.filter(x=>x.text!=='Fechado')
   info.textContent=open.length?open.map(b=>[days[b.start],b.end>b.start?'a '+days[b.end]:'',b.text].filter(Boolean).join(' ')).join(' · '):'Fechado'
   info.setAttribute('aria-label','Horários de atendimento')
   if(team)window.horarioSalao=info
   else wrap.after(info)
   if(team){
    const list=document.getElementById('list')
    list.replaceChildren(...v.services.map(group=>{
     const details=document.createElement('details')
     details.innerHTML='<summary><b></b><small></small></summary>'
     details.querySelector('b').textContent=group.title
     for(const name of group.items){
      const row=document.createElement('article')
      row.innerHTML='<label class="compact"><input type="checkbox"><b></b></label>'
      row.querySelector('input').id='svc-'+encodeURIComponent(JSON.stringify([group.title,name]))
      row.querySelector('b').textContent=name
      details.append(row)
     }
     return details
    }))
    document.querySelectorAll('.shot img').forEach((img,i)=>{
     if(!images[i])return
     const old=img.cloneNode(true)
     img.onerror=()=>img.replaceWith(old)
     img.removeAttribute('srcset');img.src=images[i].src;img.alt=images[i].alt
     img.style.objectPosition='center'
    })
   }
  }
  try{localStorage.setItem(key,JSON.stringify(payload))}catch{}
  document.documentElement.dataset.site=version
  return images
 }catch{}finally{clearTimeout(timer)}
})()
