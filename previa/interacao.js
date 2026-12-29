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

 for(const perfil of perfis){
  const link=document.createElement('a')
  link.href=canal('instagram',perfil.instagram)
  link.target='_blank'
  link.rel='noopener noreferrer'
  link.setAttribute('aria-label',perfil.nome+' no Instagram, @'+perfil.instagram)
  const texto=document.createElement('span')
  texto.textContent=perfil.nome
  link.append($('logo-'+perfil.id).content.cloneNode(true),texto,$('instagram').content.cloneNode(true))
  $('profiles').append(link)
  const action=document.createElement('a')
  action.href=link.href
  action.target='_blank'
  action.rel='noopener noreferrer'
  action.className='send'
  action.append($('instagram').content.cloneNode(true),'Instagram · '+perfil.nome+' ↗')
  $('channels').append(action)
 }
 const contatos=profissionais.filter(p=>canal('whatsapp',p.whatsapp)).map(p=>{
  const link=document.createElement('a')
  link.className='primary'
  link.target='_blank'
  link.rel='noopener noreferrer'
  link.setAttribute('aria-label','Abrir WhatsApp de '+p.nome)
  link.append($('whatsapp').content.cloneNode(true),p.nome)
  $('team').append(link)
  return {...p,link}
 })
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
  for(const p of contatos)p.link.href=canal('whatsapp',p.whatsapp,mensagem(p.nome))
  try{sessionStorage.setItem(cache,JSON.stringify({period:$('period').value,ids:items.map(i=>i.box.id)}))}catch{}
  $('clear').hidden=!items.length&&!$('period').value
  $('total').textContent=items.length?items.length+(items.length===1?' serviço':' serviços'):''
 }
 servicos.forEach(s=>{
   const row=document.createElement('article')
   row.innerHTML=s.descricao?'<label><input type="checkbox"></label><details><summary><b></b></summary><p></p></details>':'<label class="compact"><input type="checkbox"><b></b></label>'
   const box=row.querySelector('input')
   box.id=s.id
   box.checked=!!saved.ids?.includes(box.id)
   box.setAttribute('aria-label','Incluir '+s.nome)
   row.querySelector('b').textContent=s.nome
   if(s.descricao)row.querySelector('p').textContent=s.descricao
   box.onchange=update
   $('list').append(row)
   choices.push({...s,box})
  })
 function mensagem(nome){
  const itens=selected().map(s=>s.nome)
  const periodo=$('period').value
  const saudacao=nome?'Olá, '+nome+'!':'Olá!'
  const lista=itens.length?' para '+itens.join(', '):''
  return saudacao+' Quais são os horários disponíveis'+lista+'?'+(periodo?'\nTenho preferência pelo período da '+periodo.toLowerCase()+'.':'')
 }
 $('clear').onclick=()=>{choices.forEach(c=>c.box.checked=false);$('period').value='';update()}
 update()
 $('contact').onclick=()=>{
  $('message').value=mensagem()
  $('status').textContent=''
  $('draft').showModal()
 }
 $('message').oninput=()=>{$('status').textContent=''}
 $('copy').onclick=async()=>{
  if(!$('message').value.trim()){$('status').textContent='Escreva uma mensagem antes de copiar.';return}
  try{await navigator.clipboard.writeText($('message').value);$('status').textContent='Mensagem copiada.'}
  catch{$('message').focus();$('message').select();$('status').textContent='Texto selecionado. Use a opção Copiar do dispositivo.'}
 }
}