const $=id=>document.getElementById(id)
const {pin,avaliacoes}=destinos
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
for(const [label,id] of [['Le’Rose Boutique',avaliacoes.moda],['Estúdio Ísis · Linda & Leve',avaliacoes.beleza]]){
 const link=document.createElement('a')
 link.href='https://search.google.com/local/writereview?placeid='+encodeURIComponent(id)
 link.target='_blank'
 link.rel='noopener noreferrer'
 link.className='channel'
 const names=document.createElement('span')
 for(const part of label.split(' · ')){
  const line=document.createElement('span')
  line.textContent=part
  names.append(line,' ')
 }
 link.append(names)
 $('rate').querySelector('.links').append(link)
}
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>$(b.dataset.open).showModal())
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{
 const r=d.getBoundingClientRect()
 if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
}))
if($('list')){
function canal(tipo,contato,texto=''){
 if(tipo==='whatsapp' && /^\d{10,15}$/.test(contato||''))return 'https://wa.me/'+contato+(texto?'?text='+encodeURIComponent(texto):'')
 if(tipo==='instagram' && /^[a-zA-Z0-9._]{1,30}$/.test(contato||''))return 'https://www.instagram.com/'+contato+'/'
 return ''
}
function renderContacts(group,id,brand){
 const bar=document.createElement('div')
 bar.className='contacts'
 for(const tipo of ['instagram','whatsapp']){
  const url=canal(tipo,brand[tipo])
  const node=document.createElement(url?'a':'span')
  node.append($(tipo).content.cloneNode(true))
  node.append(tipo==='instagram'?'Instagram':'WhatsApp')
  if(url){node.href=url;node.target='_blank';node.rel='noopener noreferrer'}
  else node.setAttribute('aria-disabled','true')
  bar.append(node)
 }
 if(!brand.instagram&&!brand.whatsapp){
  const note=document.createElement('small')
  note.textContent='Em breve'
  bar.append(note)
 }else for(const s of bar.querySelectorAll('[aria-disabled]'))s.append(' · em breve')
 group.append(bar)
}
function refreshDraft(){
 const area=$('channels')
 area.replaceChildren()
 const selectedBrands=Object.values(catalogos).filter(b=>selected().some(s=>s.brand===b))
 const brands=selectedBrands.length?selectedBrands:Object.values(catalogos)
 const added=new Set()
 for(const b of brands){
  for(const tipo of ['whatsapp','instagram']){
   const href=canal(tipo,b[tipo],$('message').value.trim())
   if(!href||added.has(href))continue
   added.add(href)
   const a=document.createElement('a')
   a.href=href;a.target='_blank';a.rel='noopener noreferrer'
   a.className='send'
   a.append($(tipo).content.cloneNode(true))
   a.append((tipo==='whatsapp'?'Abrir WhatsApp':'Abrir Instagram')+(brands.length>1&&brands.some(o=>o[tipo]!==b[tipo])?' · '+b.nome:''))
   area.append(a)
  }
 }
}
 const choices=[]
 const cache='recanto7-escolhas'
 let saved={}
 try{saved=JSON.parse(sessionStorage.getItem(cache)||'{}')}catch{}
 $('period').value=saved.period||''
 $('period').onchange=update
 window.addEventListener('pageshow',update)
 const selected=()=>choices.filter(s=>s.box.checked)
 function update(){
  const items=selected()
  try{sessionStorage.setItem(cache,JSON.stringify({period:$('period').value,ids:items.map(i=>i.box.id)}))}catch{}
  $('clear').hidden=!items.length
  $('total').textContent=items.length?items.length+(items.length===1?' serviço':' serviços'):''
 }
 for(const [id,brand] of Object.entries(catalogos)){
  const group=document.createElement('div')
  group.id=id
  const title=document.createElement('h2')
  title.append($('logo-'+id).content.cloneNode(true),brand.nome)
  group.append(title)
  renderContacts(group,id,brand)
  $('list').append(group)
  brand.itens.forEach((s,i)=>{
   const row=document.createElement('article')
   row.innerHTML=s.descricao?'<label><input type="checkbox"></label><details><summary><b></b></summary><p></p></details>':'<label class="compact"><input type="checkbox"><b></b></label>'
   const box=row.querySelector('input')
   box.id=id+i
   box.checked=!!saved.ids?.includes(box.id)
   box.setAttribute('aria-label','Incluir '+s.nome+' de '+brand.nome)
   row.querySelector('b').textContent=s.nome
   if(s.descricao)row.querySelector('p').textContent=s.descricao
   box.onchange=update
   group.append(row)
   choices.push({...s,box,brand})
  })
 }
 $('clear').onclick=()=>{choices.forEach(c=>c.box.checked=false);update()}
 update()
 $('contact').onclick=()=>{
  const lines=Object.values(catalogos).map(b=>{
   const list=selected().filter(s=>s.brand===b).map(s=>s.nome)
   return list.length?b.nome+' — '+list.join(', '):''
  }).filter(Boolean)
  const period=$('period').value
  $('message').value=['Olá! Quais são os horários disponíveis?',...lines,period?'Preferência de horário — '+period:''].filter(Boolean).join('\n')
  $('status').textContent='';refreshDraft();$('draft').showModal()
 }
 $('message').oninput=()=>{refreshDraft();$('status').textContent=''}
 $('copy').onclick=async()=>{
  if(!$('message').value.trim()){$('status').textContent='Escreva uma mensagem antes de copiar.';return}
  try{await navigator.clipboard.writeText($('message').value);$('status').textContent='Mensagem copiada.'}
  catch{$('message').focus();$('message').select();$('status').textContent='Texto selecionado. Use a opção Copiar do dispositivo.'}
 }
}