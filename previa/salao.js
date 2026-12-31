(async()=>{
await window.lojasProntas
if(!document.documentElement.dataset.site){
 const original=$('localServices')
 if(location.protocol==='file:'&&original){
  original.replaceWith(original.content)
 }else{
  const section=$('list').closest('section'),channels=$('team')
  const message=document.createElement('p')
  message.textContent='Não foi possível carregar os serviços. Consulte a equipe pelo WhatsApp.'
  const retry=document.createElement('button')
  retry.className='line';retry.textContent='Tentar novamente'
  retry.onclick=()=>location.reload()
  for(const a of channels.querySelectorAll('a')){
   a.href=a.href.split('?')[0]+'?text='+encodeURIComponent('Olá! Gostaria de saber quais serviços estão disponíveis.')
  }
  section.replaceChildren(section.querySelector('h1'),message,channels,retry)
  document.body.classList.add('ready')
  return
 }
}
const list=$('list'),boxes=[...list.querySelectorAll('input')],period=$('period'),team=$('team'),review=team.parentElement
const draft=$('draft'),open=$('contact'),clear=$('clear'),total=$('total')
const key='recanto21-exemplos'
const contacts=[...team.children].map(a=>({a,base:a.href,name:a.lastChild.textContent.trim()}))
const alt=team.cloneNode(true);alt.id='inside'
const group=document.createElement('div');group.className='slots';group.setAttribute('role','group');group.setAttribute('aria-labelledby','dt')
const hours=[...period.options].map(o=>{
 const button=document.createElement('button')
 button.textContent=o.textContent;button.className='action'
 button.onclick=()=>{period.value=o.value;update()}
 group.append(button);return button
})
const done=document.createElement('button');done.className='action';done.textContent='Concluir'
const title=document.createElement('h2');title.className='heading';title.textContent='Solicitar agendamento'
const choice=document.createElement('span')
choice.className='choice'
choice.setAttribute('role','status')
draft.append(group,title,choice,alt,done)
const top=document.createElement('div');top.className='topline'
const state=document.createElement('div');state.className='state'
state.append(total,clear);top.append(list.previousElementSibling,state);list.before(top)
if(window.horarioSalao)top.after(window.horarioSalao)
period.parentElement.remove()
const heading=document.createElement('span');heading.textContent='Solicitar agendamento';heading.className='book';review.querySelector('.sum').replaceChildren(open,heading)
open.setAttribute('aria-haspopup','dialog')
open.onclick=()=>{if(draft.showModal)draft.showModal();else draft.setAttribute('open','')}
done.onclick=()=>{if(draft.close)draft.close();else draft.removeAttribute('open');open.focus();feedback(choice.textContent,open)}
draft.querySelector('form').onsubmit=e=>{e.preventDefault();done.click()}
const groups=[...list.querySelectorAll('details')]
const toolbox=document.createElement('div')
toolbox.className='find'
toolbox.innerHTML='<input type="search" placeholder="Buscar serviço" aria-label="Buscar serviço"><div class="chosen"></div><span role="status" hidden>Nenhum serviço encontrado.</span>'
list.before(toolbox)
const search=toolbox.querySelector('input')
const bar=document.createElement('div')
bar.className='catalog-bar'
const expand=document.createElement('button')
expand.type='button'
expand.className='expand'
expand.setAttribute('aria-controls','list')
const spread=list.closest('.spread')
function setMode(on){
 spread.classList.toggle('catalog-full',on)
 expand.setAttribute('aria-expanded',String(on))
 expand.textContent=on?'Recolher tudo':'Expandir tudo'
}
setMode(false)
toolbox.before(bar)
bar.append(search,expand)
expand.onclick=()=>{
 const apply=()=>{
  const on=!spread.classList.contains('catalog-full')
  groups.forEach(g=>g.open=on)
  setMode(on)
  if(bar.getBoundingClientRect().top<=1||bar.getBoundingClientRect().bottom>innerHeight-130)
   top.scrollIntoView({block:'start',behavior:'instant'})
 }
 if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.startViewTransition(apply)
 else apply()
}
groups.forEach(g=>g.addEventListener('toggle',()=>{
 if(!search.value.trim()&&spread.classList.contains('catalog-full')&&!groups.some(e=>e.open))setMode(false)
}))
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
total.setAttribute('aria-live','polite')
bar.tabIndex=-1
const catalog=groups.map(g=>{
 const name=g.querySelector('summary b').textContent
 return [...g.querySelectorAll('article')].map(row=>({row,text:normalize(name+' '+row.textContent)}))
})
let previous
search.oninput=()=>{
 const term=normalize(search.value.trim())
 expand.hidden=!!term
 if(term&&!previous)previous=groups.map(g=>g.open)
 groups.forEach((g,i)=>{
 const rows=catalog[i]
 rows.forEach(({row,text})=>{const hide=!text.includes(term);if(row.hidden!==hide)row.hidden=hide})
 g.hidden=rows.every(({row})=>row.hidden)
 if(term)g.open=!g.hidden
 else if(previous)g.open=previous[i]
 })
 toolbox.lastChild.hidden=!groups.every(g=>g.hidden)
 if(!term)previous=null
}
function renderSelections(chosen){
 groups.forEach(g=>g.querySelector('summary small').textContent=g.querySelectorAll('input:checked').length||'')
 toolbox.querySelector('.chosen').replaceChildren(...chosen.map((b,i)=>{
  const el=document.createElement('button')
  el.textContent=b.nextElementSibling.textContent+' ×'
  el.setAttribute('aria-label','Remover '+b.nextElementSibling.textContent)
  el.onclick=()=>{b.checked=false;update();feedback("Serviço removido",bar)
   const rest=toolbox.querySelector('.chosen').children
   const next=rest[i]||rest[i-1]||bar
   next.focus({preventScroll:true})}
  return el
 }))
}

function update(){
 const chosen=boxes.filter(b=>b.checked),p=period.value
 renderSelections(chosen)
 hours.forEach((b,i)=>b.setAttribute('aria-pressed',String(period.selectedIndex===i)))
 total.textContent=chosen.length?chosen.length+(chosen.length===1?' serviço':' serviços'):''
 if(chosen.length)heading.dataset.count=chosen.length
 else delete heading.dataset.count
 choice.textContent=[total.textContent,p||'Sem preferência de horário'].filter(Boolean).join(' · ')
 clear.hidden=!p&&!chosen.length
 open.textContent=(p||'Horário')+'  ↑';open.setAttribute('aria-label','Preferência de horário: '+(p||'sem preferência'))
 const services=chosen.map((b,i)=>{
  const label=b.nextElementSibling.textContent.trim().toLocaleLowerCase('pt-BR')
  const category=b.closest('details').querySelector('summary b').textContent
  return category==='Depilação'&&!label.startsWith('depilação')?'depilação ('+label+')':label
 })
 const when={'Manhã':' pela manhã','Tarde':' à tarde','Noite':' à noite'}[p]||''
 const request=services.length>2
  ? 'Gostaria de agendar estes serviços:\n• '+services.join('\n• ')+'\n'
  : 'Gostaria de agendar '+(services.join(' e ')||'um atendimento')+'. '
 const query=request+'Você tem algum horário disponível'+when+'?'
 contacts.forEach(({a,name,base},i)=>{alt.children[i].href=a.href=base+'?text='+encodeURIComponent('Olá, '+name+'! '+query)})
 try{sessionStorage.setItem(key,JSON.stringify({ids:chosen.map(b=>b.id),p}))}catch{}
}
try{const saved=JSON.parse(sessionStorage.getItem(key));if(saved){boxes.forEach(b=>b.checked=saved.ids.includes(b.id));period.value=saved.p}}catch{}
boxes.forEach(b=>b.onchange=()=>{
 const row=b.closest('article')
 const y=row.getBoundingClientRect().top
 update()
 // Manter o serviço sob o dedo ao surgirem ou sumirem linhas de seleção.
 const delta=row.getBoundingClientRect().top-y
 if(Math.abs(delta)>1&&y>=0&&y<innerHeight)window.scrollBy({top:delta,behavior:'instant'})
 feedback((b.checked?'✓ ':'Removido · ')+b.nextElementSibling.textContent.trim(),row)
})
clear.onclick=()=>{period.value='';boxes.forEach(b=>b.checked=false);update();feedback("Seleção limpa",bar);bar.focus({preventScroll:true})}
document.body.classList.add('ready','enhanced')
update()
})()