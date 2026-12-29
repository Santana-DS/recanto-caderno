(()=>{
const list=$('list'),boxes=[...list.querySelectorAll('input')],period=$('period'),team=$('team'),review=team.parentElement
const draft=$('draft'),open=$('contact'),clear=$('clear'),total=$('total')
const key='recanto18-servicos'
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
draft.append(group,title,alt,done)
const top=document.createElement('div');top.className='topline'
const state=document.createElement('div');state.className='state'
state.append(total,clear);top.append(list.previousElementSibling,state);list.before(top)
period.parentElement.remove()
const heading=document.createElement('span');heading.textContent='Solicitar agendamento';heading.className='book';review.querySelector('.sum').replaceChildren(open,heading)
open.setAttribute('aria-haspopup','dialog')
open.onclick=()=>{if(draft.showModal)draft.showModal();else draft.setAttribute('open','')}
done.onclick=()=>{if(draft.close)draft.close();else draft.removeAttribute('open');open.focus()}
draft.querySelector('form').onsubmit=e=>{e.preventDefault();done.click()}
function update(){
 const chosen=boxes.filter(b=>b.checked),p=period.value
 hours.forEach((b,i)=>b.setAttribute('aria-pressed',String(period.selectedIndex===i)))
 total.textContent=chosen.length?chosen.length+(chosen.length===1?' serviço':' serviços'):''
 clear.hidden=!p&&!chosen.length
 open.textContent=(p||'Horário')+'  ↑';open.setAttribute('aria-label','Preferência de horário: '+(p||'sem preferência'))
 const query='Quero agendar '+(chosen.length?chosen.map(b=>b.nextElementSibling.textContent).join(', '):'um horário')+'. Quais horários estão disponíveis?'+(p?'\nTenho preferência pelo período da '+p.toLowerCase()+'.':'')
 contacts.forEach(({a,name,base},i)=>{alt.children[i].href=a.href=base+'?text='+encodeURIComponent('Olá, '+name+'! '+query)})
 try{sessionStorage.setItem(key,JSON.stringify({ids:chosen.map(b=>b.id),p}))}catch{}
}
try{const saved=JSON.parse(sessionStorage.getItem(key));if(saved){boxes.forEach(b=>b.checked=saved.ids.includes(b.id));period.value=saved.p}}catch{}
boxes.forEach(b=>b.onchange=update)
clear.onclick=()=>{period.value='';boxes.forEach(b=>b.checked=false);update();boxes[0].focus({preventScroll:true})}
document.body.classList.add('ready','enhanced')
update()
})()