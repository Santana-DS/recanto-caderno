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
if($('list')){
function canal(tipo,contato,texto=''){
 if(tipo==='whatsapp' && /^\d{10,15}$/.test(contato||''))return 'https://wa.me/'+contato+(texto?'?text='+encodeURIComponent(texto):'')
 
 return ''
}

 const contatos=[...document.querySelectorAll('#team a')].map(link=>({
  nome:link.lastChild.textContent.trim(), whatsapp:new URL(link.href).pathname.slice(1), link
 }))
 const choices=[]
 const cache='recanto7-escolhas'
 let saved={}
 try{saved=JSON.parse(sessionStorage.getItem(cache)||'{}')}catch{}
 $('period').value=saved?.period||''
 $('period').onchange=update
 window.addEventListener('pageshow',update)
 const selected=()=>choices.filter(s=>s.box.checked)
 function update(){
  const items=selected()
  for(const p of contatos)p.link.href=canal('whatsapp',p.whatsapp,mensagem(p.nome))||p.link.href
  try{sessionStorage.setItem(cache,JSON.stringify({period:$('period').value,ids:items.map(i=>i.box.id)}))}catch{}
  $('clear').hidden=!items.length&&!$('period').value
  $('total').textContent=items.length?items.length+(items.length===1?' serviço':' serviços'):''
 }
 for(const row of $('list').querySelectorAll('article')){
  const box=row.querySelector('input')
  box.checked=!!saved?.ids?.includes?.(box.id)
  box.onchange=update
  choices.push({nome:row.querySelector('b').textContent,box})
 }
 function mensagem(nome){
  const itens=selected().map(s=>s.nome)
  const periodo=$('period').value
  const saudacao=nome?'Olá, '+nome+'!':'Olá!'
  const lista=itens.length?' para '+itens.join(', '):''
  return saudacao+' Quais são os horários disponíveis'+lista+'?'+(periodo?'\nTenho preferência pelo período da '+periodo.toLowerCase()+'.':'')
 }
 $('clear').onclick=()=>{choices.forEach(c=>c.box.checked=false);$('period').value='';update()}
 update()
 document.body.classList.add('enhanced')
 $('contact').onclick=()=>{
  $('message').value=mensagem()
  $('status').textContent=''
  const draft=$('draft')
  if(typeof draft.showModal==='function')draft.showModal()
  else {
   draft.setAttribute('open','')
   $('message').focus()
   draft.querySelector('form').onsubmit=e=>{e.preventDefault();draft.removeAttribute('open');$('contact').focus()}
  }
 }
 $('message').oninput=()=>{$('status').textContent=''}
 $('copy').onclick=async()=>{
  if(!$('message').value.trim()){$('status').textContent='Escreva uma mensagem antes de copiar.';return}
  try{await navigator.clipboard.writeText($('message').value);$('status').textContent='Mensagem copiada.'}
  catch{$('message').focus();$('message').select();$('status').textContent='Texto selecionado. Use a opção Copiar do dispositivo.'}
 }
}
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
