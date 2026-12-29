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
for(const [label,id] of [['Le’Rose Boutique',avaliacoes.moda],['Estúdio Ísis',avaliacoes.beleza]]){
 const link=document.createElement('a')
 link.href='https://search.google.com/local/writereview?placeid='+encodeURIComponent(id)
 link.target='_blank'
 link.rel='noopener noreferrer'
 link.className='channel'
 link.textContent=label
 $('rate').querySelector('.links').append(link)
}
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>$(b.dataset.open).showModal())
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{
 const r=d.getBoundingClientRect()
 if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
}))
if($('list')){
const time=n=>n==null?'Duração a confirmar':n<60?n+' min':Math.floor(n/60)+' h'+(n%60?' '+n%60+' min':'')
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
  const sum=k=>items.some(i=>i[k]==null)?null:items.reduce((a,b)=>a+b[k],0)
  $('total').textContent=items.length?items.length+(items.length===1?' serviço':' serviços')+' · '+time(sum('min')):''
 }
 for(const [id,brand] of Object.entries(catalogos)){
  const group=document.createElement('div')
  group.id=id
  group.innerHTML='<h2>'+brand.nome+'</h2>'
  $('list').append(group)
  brand.itens.forEach((s,i)=>{
   const row=document.createElement('article')
   row.innerHTML='<label><input type="checkbox"><span></span></label><details><summary><b></b><small></small></summary><p></p></details>'
   const box=row.querySelector('input')
   box.id=id+i
   box.checked=!!saved.ids?.includes(box.id)
   box.setAttribute('aria-label','Incluir '+s.nome+' de '+brand.nome)
   row.querySelector('b').textContent=s.nome
   row.querySelector('small').textContent=time(s.min)
   row.querySelector('p').textContent=s.descricao||'Descrição a confirmar.'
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
  $('status').textContent='';$('draft').showModal()
 }
 $('message').oninput=()=>{$('status').textContent=''}
 $('copy').onclick=async()=>{
  if(!$('message').value.trim()){$('status').textContent='Escreva uma mensagem antes de copiar.';return}
  try{await navigator.clipboard.writeText($('message').value);$('status').textContent='Mensagem copiada.'}
  catch{$('message').focus();$('message').select();$('status').textContent='Texto selecionado. Use a opção Copiar do dispositivo.'}
 }
}