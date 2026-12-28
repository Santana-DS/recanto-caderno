(()=>{
const el=id=>document.getElementById(id),pick=el('pick'),layout=el('layout'),palette=el('palette')
const brands=['Le’Rose Boutique','Estúdio Ísis','Linda & Leve']
const names=['Pétala de Seda','Fita de Cetim','Mecha de Cetim','Lume de Ameixa','Prega Violeta','Laço de Jade']
const pages={logos:'Assinaturas',favoritos:'♡ Favoritos',filmes:'Vinhetas',impressos:'Cartões e etiquetas',adesivos:'Adesivos',sacolas:'Sacolas',fachadas:'Fachada e painel',social:'Redes sociais',orcamento:'Orçamento'}
let tab=location.hash==='#adesivos'?'adesivos':'logos',custom=['#fff9ee','#631425','#d3af76'],lastRose=6
const colors=['bg','ink','gold']
const paletteSet=[
 ['Le’Rose','#fff9ee','#67122b','#d4ad74'],
 ['Cor da assinatura'],['Noite'],['Jardim','#f1f4e7','#124535','#b78244'],['Café','#f8e6d6','#562524','#b46240'],['Uma tinta','#ffffff','#161616','#161616'],
 ['Rosa antigo','#f9e5e5','#702943','#ad5265'],['Azul porcelana','#f0f5fa','#14335a','#517aa2'],
 ['Pistache','#f5f4df','#354c37','#8c793a'],['Lavanda','#f6f1fb','#462459','#9368b1'],
 ['Cobre e petróleo','#093d40','#fff1d9','#f1ae77'],['Champanhe','#2d1e23','#fff6e3','#d8ba83'],
 ['Personalizada']]
palette.replaceChildren(...paletteSet.map(([n])=>new Option(n,n)))
const paint=m=>palette.value==='Personalizada'?custom:palette.value==='Cor da assinatura'?['#fff9ee',m.ink,'#d4ad74']:palette.value==='Noite'?[m.dark,'#fff9ee','#eac389']:paletteSet[palette.selectedIndex].slice(1)
function save(name,svg){
 const link=document.createElement('a')
 link.download=name;link.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}))
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2500)
}
function context(m){
 const [bg,ink,gold]=paint(m)
 function logo(type=layout.value,base=ink,fold=gold){
  function layer(ids){
   const ps=ids.filter(i=>m.parts[i])
   const [x,y]=[1,2].map(j=>Math.min(...ps.map(i=>m.parts[i][j]))-3)
   const [w,h]=[1,2].map((j,k)=>Math.max(...ps.map(i=>m.parts[i][j]+m.parts[i][j+2]))+3-[x,y][k])
   const paths=ps.map(i=>'<path data-seda="'+i+'" fill="'+(i%2?fold:base)+'"'+(m.parts[i][5]?' transform="'+m.parts[i][5]+'"':'')+' d="'+m.parts[i][0]+'"/>').join('')
   return {x,y,w,h,paths}
  }
  let {x,y,w,h,paths}=layer(type==='simbolo'?[0,1]:type==='nome'?[2,3]:[0,1,2,3])
  if(type==='horizontal'){
   const a=layer([0,1]),b=layer([2,3]),zoom=b.h*1.38/a.h
   x=y=0;h=a.h*zoom;w=a.w*zoom+b.w+b.h*.32
   paths='<g transform="scale('+zoom+') translate('+(-a.x)+' '+(-a.y)+')">'+a.paths+'</g><g transform="translate('+(w-b.w-b.x)+' '+((h-b.h)/2-b.y)+')">'+b.paths+'</g>'
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+[x,y,w,h].join(' ')+'" fill-rule="evenodd">'+paths+'</svg>'
 }
 return {ref:m.code,code:number(collection.indexOf(m)),brand:brands[+m.code[0]-1],bg,ink,gold,layout:layout.value,logo,save}
}

const collection=fontes.slice()
const studies=[["1A.2", "Arco de seda", "M22 26H88V29C67 30 62 34 62 50V190H110Q135 190 143 166H146L140 194H22V191Q48 191 48 173V50Q48 29 22 29Z M80 53H137C214 53 212 131 146 134C178 144 172 216 223 201C180 230 162 181 154 159Q147 135 130 135H114V173H101V72Q101 56 80 56ZM114 57V131H132C194 131 192 57 136 57Z", "M28 178C65 139 105 137 153 154C104 145 61 159 28 178Z"], ["1F.2", "Fita fina", "M252 205H362V211C329 213 323 222 323 248V536Q305 543 298 559C348 529 454 578 485 501C483 561 447 592 403 592H252V586Q287 584 287 551V248Q287 213 252 211Z M476 205H605C690 205 734 260 727 337C703 243 592 312 566 228Q561 213 551 215Q535 216 535 238V370L500 366V247Q500 213 476 211Z M500 434L535 428V551Q535 585 579 586V592H476V586Q500 583 500 551Z M601 420Q654 397 669 359Q661 397 632 416C700 423 702 578 772 583V589C672 621 674 442 601 420Z", "M442 405C423 450 521 469 446 525C448 494 383 479 442 405Z M461 432C421 340 559 417 629 377C577 430 496 404 461 432Z M646 411C671 388 688 336 670 293C741 317 728 389 646 411Z"], ["1C1", "Entrelace", "M21 33H95V36Q66 36 66 57V162Q66 186 93 186H127Q160 186 178 142H181L168 191H21V188Q51 188 51 162V57Q51 36 21 36Z", "M48 76C80 37 179 20 193 73C202 109 165 129 126 129C168 144 162 217 226 199C164 236 159 153 126 135Q119 130 111 130V181H98V70H111V126C213 122 197 0 48 76Z M98 195H111V201Q111 212 132 212V215H78V212Q98 212 98 201Z"], ["1C2", "Linha contínua", "M30 175C79 142 71 10 135 22C181 31 93 130 42 167C86 138 132 223 209 176C154 239 79 146 30 183ZM62 147C124 100 164 24 135 26C105 27 100 96 62 147Z", "M86 109C135 43 225 37 206 89C198 112 158 126 139 127C174 127 165 186 216 149C175 200 165 141 146 133Q140 130 134 130L114 165L103 161L148 87L163 81L136 124C208 111 225 12 86 109Z"], ["1C3", "Eixo", "M46 41H57V178H160V183H46Z M91 47H102V167H91Z M157 144L207 209H194L144 144Z", "M78 33H146C220 33 220 136 146 136H78V131H143C201 131 201 38 143 38H78Z"], ["1G1", "Fio Sobreposto", "M 24 18 L 76 18 L 76 23 Q 54 23 54 38 L 54 218 L 150 218 Q 162 218 162 188 L 166 188 L 166 224 L 24 224 L 24 219 Q 46 219 46 204 L 46 38 Q 46 23 24 23 Z", "M 82 18 L 154 18 C 188 18 204 40 204 71 C 204 98 189 117 162 122 C 175 130 183 158 195 194 C 201 212 208 219 224 219 L 224 224 L 198 224 C 191 218 188 206 184 194 C 173 158 165 131 150 125 L 110 125 L 110 206 Q 110 219 128 219 L 128 224 L 82 224 L 82 219 Q 102 219 102 206 L 102 36 Q 102 23 82 23 Z M 110 24 L 150 24 C 179 24 194 43 194 71 C 194 99 179 119 150 119 L 110 119 Z"], ["1G2", "Selo Oval", "M 60 62 L 66 62 L 66 172 L 106 172 L 106 178 L 60 178 Z M 118 62 L 148 62 C 166 62 180 76 180 94 C 180 110 169 123 153 125 L 181 178 L 174 178 L 146 126 L 124 126 L 124 178 L 118 178 Z M 124 68 L 148 68 C 162 68 174 80 174 94 C 174 108 162 120 148 120 L 124 120 Z", "M 120 12 C 174 12 218 60 218 120 C 218 180 174 228 120 228 C 66 228 22 180 22 120 C 22 60 66 12 120 12 Z M 120 16 C 172 16 214 63 214 120 C 214 177 172 224 120 224 C 68 224 26 177 26 120 C 26 63 68 16 120 16 Z M 120 28 L 123 32 L 120 36 L 117 32 Z M 120 204 L 123 208 L 120 212 L 117 208 Z"], ["1G3", "Fita Contínua", "M 26 24 L 68 24 L 68 28 Q 51 28 51 42 L 51 192 C 51 208 62 212 84 212 C 122 212 154 202 198 206 L 208 209 C 156 210 124 220 82 220 C 54 220 44 211 44 192 L 44 42 Q 44 28 26 28 Z", "M 88 24 L 152 24 C 182 24 198 44 198 71 C 198 96 184 114 158 118 C 176 126 186 154 198 176 C 206 188 214 190 222 186 L 224 190 C 214 197 200 196 190 181 C 178 162 169 130 146 121 L 113 121 L 113 182 Q 113 192 128 192 L 128 196 L 88 196 L 88 192 Q 106 192 106 182 L 106 38 Q 106 28 88 28 Z M 113 30 L 150 30 C 175 30 190 47 190 71 C 190 95 175 115 150 115 L 113 115 Z"], ["2A.2", "Arco de seda", "M29 55H103V58Q74 58 74 80V171Q74 193 88 193V196H29V193Q58 193 58 171V80Q58 58 29 58Z M188 47L192 95H189C176 34 110 47 110 82C110 114 202 109 202 158C202 207 147 219 108 192L99 203H96L92 153H95C108 210 185 217 185 169C185 130 94 137 94 90C94 54 132 34 178 56L185 47Z", "M55 43Q74 7 94 13Q97 26 55 43Z M20 169Q83 107 164 145Q85 125 20 169Z"], ["2F.2", "Fita fina", "M31 52H122V56Q91 56 91 79V117Q78 112 65 114V79Q65 56 31 56Z M65 155L91 150V185Q91 206 96 206V210H31V206Q65 206 65 185Z M72 42Q81 28 90 9L111 15L74 44Z M190 52L194 96C175 60 143 49 119 76C132 47 165 44 182 59Z M158 120C244 145 206 242 106 201L102 163C124 219 189 218 189 175C189 150 155 146 131 135Z", "M31 144C43 92 119 161 175 103C147 157 53 133 31 164Q24 157 31 144Z M118 85Q128 64 152 67Q113 83 148 114L124 123Q103 106 118 85Z"], ["2C1", "Entrelace", "M34 54H126V57Q90 58 90 83V183Q90 206 126 207V210H34V207Q71 206 71 183V83Q71 57 34 57Z M72 43Q87 5 105 11Q112 23 72 43Z", "M190 44L194 96H191C175 30 65 61 103 94C131 119 206 112 206 166C206 216 123 218 55 174Q148 217 177 181C207 136 94 140 83 100C71 55 133 39 178 56Z"], ["2C2", "Linha contínua", "M21 145Q50 127 82 84Q99 76 112 78C71 149 68 206 156 93L162 95C97 192 22 203 75 103Q51 136 21 148Z M89 64Q113 25 126 29Q141 37 89 64Z", "M46 182C123 213 186 166 168 118C137 41 212 18 186 73C165 113 96 166 134 164Q153 162 162 142C160 171 99 185 122 148C138 122 214 47 180 55C162 60 177 92 191 124C218 184 104 215 46 182Z"], ["3A.2", "Arco de seda", "M19 27H97V30Q66 31 66 53V175H99Q141 175 147 144H150L144 180H19V177Q51 177 51 155V53Q51 30 19 30Z M94 58H168V61Q139 61 139 83V150L124 161V83Q124 61 94 61Z M124 185H139V205H178Q206 205 219 169H222L216 210H94V207Q124 206 124 185Z", "M26 164C69 118 164 137 199 99C172 150 77 128 26 164Z"], ["3F.2", "Fita fina", "M16 37H98V41Q68 41 68 63V144Q52 149 43 164V63Q43 41 16 41Z M16 182C51 145 111 202 154 148C142 210 51 175 16 187Z M103 60H182V64Q153 64 153 88V130Q141 137 129 139.4V88Q129 64 103 64Z M129 192L153 184V204Q208 218 218 160H221V211H104V207Q129 206 129 192Z", "M55 158C71 112 120 169 172 113C145 169 84 133 55 158Z M175 112Q197 110 196 84Q212 109 167 128Z"], ["3C1", "Entrelace", "M17 30H106V33Q71 33 71 60V165H104C147 165 168 134 181 94H184L168 170H17V167Q53 167 53 138V60Q53 33 17 33Z", "M78 74H163V77Q128 77 128 103V147L111 156V103Q111 77 78 77Z M111 176H128V204H163C198 204 213 172 222 142H225L212 209H78V206Q111 206 111 176Z"], ["3C2", "Linha contínua", "M18 169C73 120 51 27 111 27C154 27 86 120 45 152C82 131 138 225 210 170C152 237 68 143 18 176Z M53 141C119 74 134 30 111 32C82 36 85 103 53 141Z", "M92 156C129 137 136 55 190 53C237 52 160 132 125 147C157 137 192 178 225 127C208 187 155 135 92 160Z M137 135C191 92 217 49 190 58C168 66 160 111 137 135Z"]]
const measure=document.createElementNS('http://www.w3.org/2000/svg','svg')
measure.style.cssText='position:absolute;visibility:hidden;width:1px;height:1px'
document.body.append(measure)
for(const [code,title,ink,fold] of studies){
 const g=document.createElementNS(measure.namespaceURI,'g')
 measure.append(g)
 for(const d of [ink,fold]){
  const path=document.createElementNS(measure.namespaceURI,'path')
  path.setAttribute('d',d);g.append(path)
 }
 const {x,y,width:w,height:h}=g.getBBox()
 const base=fontes[{1:1,2:2,3:4}[code[0]]]
 const [,left,top,width]=base.parts[2],rose=code[0]==='1'
 const k=Math.min((rose?366:width*.71)/w,(rose?304:width*.6)/h)
 const mid=left+width/2,bottom=rose?590:top-width*.102
 const transform='translate('+(mid-(x+w/2)*k)+' '+(bottom-(y+h)*k)+') scale('+k+')'
 const layer=d=>[d,mid-w*k/2,bottom-h*k,w*k,h*k,transform]
 collection.push({...base,code,parts:[layer(ink),layer(fold),...base.parts.slice(2)]})
 names.push(title)
}
measure.remove()
const isBoutique=i=>collection[i].code.startsWith('1')
const labels=['Rosa inaugural','Fita de cetim','Mecha azul','Lume','Véu violeta','Laço de jade','Arco','Fita','Enlace','Gesto']
const ids=[0,6,7,8,9,12,14,15,16,17,2,3,18,19,20,21,4,5]
const byBrand=b=>ids.filter(i=>collection[i].code[0]===b)
const displayName=i=>i===12?'Selo oval':i<6?labels[i]:labels[6+['A.2','F.2','C1','C2'].indexOf(collection[i].code.slice(1))]
const number=i=>{const b=collection[i].code[0];return b+'.'+String((i===0?5:i===12?6:byBrand(b).filter(n=>n!==0).indexOf(i)+1)).padStart(2,'0')}
const groupsFor=b=>[['Assinaturas',byBrand(b).sort((a,b)=>number(a).localeCompare(number(b)))]]
const key='recanto-seda-favoritos-v1'
let favorites=[]
try{favorites=JSON.parse(localStorage.getItem(key)||'[]').filter(f=>ids.includes(f.i)&&Array.isArray(f.colors)&&f.colors.length===3&&f.colors.every(x=>/^#[a-f0-9]{6}$/i.test(x))&&['horizontal','vertical'].includes(f.layout))}catch{}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(favorites))}catch{alert('O navegador bloqueou o armazenamento. Copie a seleção antes de sair.')}
}
function button(txt,action){
 const b=document.createElement('button');b.textContent=txt;b.onclick=action;return b
}
function star(i){
 const colors=paint(collection[i]).slice(),same=f=>f.i===i&&f.layout===layout.value&&String(f.colors)===String(colors)
 const b=button('',()=>{
  const pos=favorites.findIndex(same)
  if(pos<0)favorites.push({i,colors,layout:layout.value,note:''})
  else{if(favorites[pos].note&&!confirm('Remover esta favorita e sua nota?'))return;favorites.splice(pos,1)}
  persist();update()
 })
 function update(){let on=favorites.some(same);b.textContent=on?'♥ Favorita':'♡ Favoritar';b.setAttribute('aria-pressed',on)}
 update();return b
}
function showFavorites(stage){
 const intro=document.createElement('p')
 intro.textContent='Esta seleção fica neste navegador. Adicione uma nota e compartilhe o resumo com a equipe.'
 stage.append(intro)
 if(!favorites.length){stage.append('Escolha ♡ Favoritar em Assinaturas para começar.');return}
 const grid=document.createElement('div');grid.className='unit';grid.style.marginTop='18px'
 const summary=()=>favorites.map(f=>[brands[+collection[f.i].code[0]-1],number(f.i),displayName(f.i),f.layout,f.colors.join(' '),f.note].filter(Boolean).join(' · ')).join('\n')
 const out=document.createElement('textarea');out.readOnly=true;out.hidden=true;out.style.cssText='width:100%;height:135px'
 out.setAttribute('aria-label','Resumo da seleção')
 const act=button('Compartilhar seleção',async()=>{
  const text=summary()
  if(navigator.share)try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}
  out.hidden=false;out.value=text;out.select()
  try{await navigator.clipboard.writeText(text);act.textContent='Resumo copiado'}catch{act.textContent='Selecione e copie o resumo'}
 })
 stage.append(act,out,grid)
 for(const f of favorites){
  const box=document.createElement('article'),m=collection[f.i],c=context(m)
  box.className='swatch';box.style.background=f.colors[0];box.style.color=f.colors[1]
  box.innerHTML='<b>'+brands[+m.code[0]-1]+' · '+number(f.i)+' '+displayName(f.i)+'</b>'+c.logo(f.layout,f.colors[1],f.colors[2])
  const note=document.createElement('textarea');note.placeholder='O que você gostou?';note.setAttribute('aria-label','Opinião sobre '+displayName(f.i));note.maxLength=350;note.value=f.note;note.style.cssText='width:100%;font:inherit;border:1px solid #bda893;padding:8px;border-radius:8px'
  note.oninput=()=>{f.note=note.value;out.hidden=true;act.textContent='Compartilhar seleção';persist()}
  box.append(note,button('Usar esta',()=>{pick.value=f.i;palette.value='Personalizada';custom=f.colors.slice();layout.value=f.layout;tab='logos';render()}),button('Remover',()=>{if(f.note&&!confirm('Remover esta favorita e sua nota?'))return;favorites.splice(favorites.indexOf(f),1);persist();render()}))
  grid.append(box)
 }
}
brands.forEach((label,b)=>{
 const group=document.createElement('optgroup')
 group.label=label
 for(const [,indices] of groupsFor(String(b+1)))for(const i of indices)
  group.append(new Option(number(i)+' · '+displayName(i),i))
 pick.append(group)
})
let logoFilter=0
pick.value='6'
function render(){
 const prev=el('stage'),stage=document.createElement('div')
 stage.id='stage';prev.replaceWith(stage)
 const index=Number(pick.value)
 if(isBoutique(index))lastRose=index
 const ctx=context(collection[index])
 colors.forEach(key=>el(key).value=ctx[key])
 el('tabs').replaceChildren()
 for(const [id,label] of Object.entries(pages)){
  const b=document.createElement('button');b.textContent=id==='impressos'?(isBoutique(index)?'Cartões e TAGs':'Cartões'):label;b.setAttribute('aria-pressed',id===tab)
  b.onclick=()=>{if(id==='logos')logoFilter=0;tab=id;if(tab==='sacolas'&&!isBoutique(index))pick.value=String(lastRose);render()}
  el('tabs').append(b)
 }
 Array.from(pick.options).forEach((o,i)=>o.disabled=tab==='sacolas'&&!isBoutique(Number(o.value)))
 el('choices').hidden=tab==='favoritos'
 el('choices').style.display=tab==='favoritos'?'none':'flex'
 if(tab==='favoritos'){showFavorites(stage);return}
 if(tab!=='logos'){window[tab](stage,ctx);stage.prepend(star(index));return}
 if(logoFilter&&logoFilter!==Number(ctx.code[0]))logoFilter=Number(ctx.code[0])
 const filters=document.createElement('div');filters.className='flex logoFilters'
 ;['Todas · 18',...brands].forEach((name,b)=>{
  const btn=button(name,()=>{
   logoFilter=b
   if(b&&ctx.code[0]!==String(b))pick.value=String(groupsFor(String(b))[0][1][0])
   render()
  })
  btn.setAttribute('aria-pressed',String(logoFilter===b));filters.append(btn)
 })
 stage.append(filters)
 const groups=brands.flatMap((name,b)=>logoFilter&&logoFilter!==b+1?[]:[[name,groupsFor(String(b+1))[0][1]]])
 for(const [title,indices] of groups){
 if(title){
  const h=document.createElement('h2');h.textContent=title;stage.append(h)
 }
 const list=document.createElement('div');list.className='unit';stage.append(list)
 list.classList.add('logoGrid')
 for(const i of indices){
  const item=context(collection[i]),box=document.createElement('div')
  box.className='swatch';box.style.background=item.bg;box.style.color=item.ink
  box.innerHTML='<span class="ey">'+item.code+' · '+displayName(i)+'</span>'+item.logo()+'<div class="flex"><button>Ampliar</button><button>'+(index===i?'Em uso ✓':'Usar esta')+'</button></div>'
  box.querySelector('button').onclick=()=>{const dlg=el('spot');dlg.style.background=item.bg;dlg.style.color=item.ink;dlg.querySelector('div').innerHTML=item.logo();dlg.showModal()}
  box.querySelectorAll('button')[1].onclick=()=>{pick.value=String(i);render()}
  {
   const link=document.createElement('button');link.textContent='SVG ↓'
   link.onclick=()=>save(item.code+'-'+item.layout+'.svg',item.logo())
   box.lastChild.append(star(i),link)
  }
  list.append(box)
 }
 }
 const row=document.createElement('div');row.id='download';row.className='flex';row.textContent='SVG transparente · '+ctx.code
 for(const [key,label] of [[ctx.layout,'Assinatura'],['simbolo','Símbolo'],['nome','Nome']]){
  const b=document.createElement('button');b.textContent=label+' ↓';b.onclick=()=>save(ctx.code+'-'+key+'.svg',ctx.logo(key));row.append(b)
 }
 stage.prepend(row)

}
const fachState={tipo:'letreiro',comp:'moldura',view:'dia',mat:'fosco',w:300,h:80,scale:78,dens:55,sub:''}
const fachPresets={
 letreiro:{label:'Letreiro de fachada',w:300,h:80,minW:120,maxW:600,minH:40,maxH:180,pad:.14,desc:'Testeira ou placa externa'},
 painel:{label:'Painel backdrop',w:240,h:200,minW:120,maxW:400,minH:150,maxH:300,pad:.12,desc:'Fundo de fotos, recepção ou provador'},
 placa:{label:'Placa de vitrine',w:60,h:40,minW:25,maxW:120,minH:20,maxH:100,pad:.15,desc:'Porta, balcão ou vitrine'}
}
const fachComps={limpa:'Assinatura limpa',moldura:'Moldura de seda',trama:'Trama contínua',serie:'Série deslocada',xadrez:'Xadrez marca e símbolo',coroa:'Coroa e laterais',galeria:'Colunas verticais'}
const fachViews={dia:'Ambiente dia',noite:'Ambiente noite',tecnica:'Prancha técnica'}
const fachMats={fosco:'Base fosca',tecido:'Tecido fosco',acm:'ACM escovado'}
window.fachadas=function(host,ctx){
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const slug=s=>String(s||'marca').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
 const clamp=(v,a,b,fb)=>{const n=Number(v);return Number.isFinite(n)?Math.min(b,Math.max(a,Math.round(n))):fb}
 const lum=hex=>{
  const h=String(hex||'#000000').replace('#','')
  const p=h.length===3?h.split('').map(x=>x+x):[h.slice(0,2),h.slice(2,4),h.slice(4,6)]
  const [r,g,b]=p.map(v=>{const n=parseInt(v,16)/255;return n<=.03928?n/12.92:Math.pow((n+.055)/1.055,2.4)})
  return .2126*r+.7152*g+.0722*b
 }
 const contrast=(a,b)=>{const l1=lum(a),l2=lum(b);return (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)}
 const embedLogo=(svgStr,x,y,w,h,op=1)=>{
  const m=svgStr.match(/viewBox="([^"]+)"/)
  const vb=m?m[1]:'0 0 100 100'
  const inner=svgStr.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')
  return '<svg x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" viewBox="'+vb+'" preserveAspectRatio="xMidYMid meet" fill-rule="evenodd"'+(op<1?' opacity="'+op+'"':'')+'>'+inner+'</svg>'
 }
 const defSym=(id,svgStr)=>{
  const m=svgStr.match(/viewBox="([^"]+)"/)
  const vb=m?m[1]:'0 0 100 100'
  const inner=svgStr.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')
  const parts=vb.trim().split(/\s+/).map(Number)
  const ratio=(parts[2]&&parts[3])?parts[2]/parts[3]:1
  return {id,ratio,def:'<symbol id="'+id+'" viewBox="'+vb+'" preserveAspectRatio="xMidYMid meet"><g fill-rule="evenodd">'+inner+'</g></symbol>'}
 }
 const useSym=(id,x,y,w,h,op=1)=>'<use href="#'+id+'" xlink:href="#'+id+'" x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'"'+(op<1?' opacity="'+op.toFixed(2)+'"':'')+'/>'
 function buildArt(st,forScene){
  const p=fachPresets[st.tipo]||fachPresets.letreiro
  const W=st.w*10,H=st.h*10,u=Math.min(W,H),uid='f'+st.tipo+st.comp+W+H+(forScene?'s':'a')
  let defs='',body='<rect width="'+W+'" height="'+H+'" fill="'+ctx.bg+'"/>'
  const sub=st.sub.trim(),pad=u*p.pad,isRepeat=st.comp==='serie'||st.comp==='xadrez'||st.comp==='coroa'||st.comp==='galeria'
  if(isRepeat){
   const dens=clamp(st.dens,25,100,55),sc=clamp(st.scale,40,100,78)/100
   const lMain=defSym('lm_'+uid,ctx.logo(ctx.layout,ctx.ink,ctx.gold))
   const lSym=defSym('ls_'+uid,ctx.logo('simbolo',ctx.gold,ctx.ink))
   defs+=lMain.def+lSym.def+'<clipPath id="clp_'+uid+'"><rect width="'+W+'" height="'+H+'"/></clipPath>'
   const factor=1.35-(dens-25)/75*.65
   const stepX=Math.max(85,Math.min(480,u*.195))*factor
   const stepY=Math.max(stepX*.44,Math.min(stepX*.82,(stepX*.72)/Math.max(.85,lMain.ratio)*1.58))
   const cw=stepX*(.56+.24*sc),ch=stepY*(.54+.24*sc)
   const sw=Math.min(cw,ch*1.05)*.82,sh=sw
   let grid=''
   const cols=Math.ceil(W/stepX)+2,rows=Math.ceil(H/stepY)+2
   const ox=(W-(cols-2)*stepX)/2,oy=(H-(rows-2)*stepY)/2
   if(st.comp==='galeria'){
    for(let c=-1;c<=cols;c++){
     const gx=ox+c*stepX
     grid+='<line x1="'+(gx-stepX*.5).toFixed(1)+'" y1="0" x2="'+(gx-stepX*.5).toFixed(1)+'" y2="'+H+'" stroke="'+ctx.gold+'" stroke-width="'+Math.max(1,u*.0014).toFixed(1)+'" opacity=".2"/>'
     const oddCol=Math.abs(c)%2===1
     for(let r=-1;r<=rows;r++){
      const cy=oy+r*stepY+(oddCol?stepY*.5:0)
      if(oddCol&&Math.abs(r)%2===1){
       grid+=useSym(lSym.id,gx-sw/2,cy-sh/2,sw,sh,.32)
      }else{
       grid+=useSym(lMain.id,gx-cw/2,cy-ch/2,cw,ch,oddCol?.78:.94)
      }
     }
    }
   }else{
    if(st.comp==='xadrez'){
     const lw=Math.max(1,u*.0012).toFixed(1)
     for(let r=-1;r<=rows;r++){
      for(let c=-1;c<=cols;c++){
       if(Math.abs(r+c)%2===1)grid+='<rect x="'+(ox+(c-.5)*stepX).toFixed(1)+'" y="'+(oy+(r-.5)*stepY).toFixed(1)+'" width="'+stepX.toFixed(1)+'" height="'+stepY.toFixed(1)+'" fill="'+ctx.gold+'" opacity=".055"/>'
      }
     }
     for(let r=0;r<=rows;r++)grid+='<line x1="0" y1="'+(oy+(r-.5)*stepY).toFixed(1)+'" x2="'+W+'" y2="'+(oy+(r-.5)*stepY).toFixed(1)+'" stroke="'+ctx.gold+'" stroke-width="'+lw+'" opacity=".14"/>'
     for(let c=0;c<=cols;c++)grid+='<line x1="'+(ox+(c-.5)*stepX).toFixed(1)+'" y1="0" x2="'+(ox+(c-.5)*stepX).toFixed(1)+'" y2="'+H+'" stroke="'+ctx.gold+'" stroke-width="'+lw+'" opacity=".14"/>'
    }
    const vW=Math.min(W,H*9/16),calmRx=Math.min(W*.22,vW*.34),calmRy=H*.32
    for(let r=-1;r<=rows;r++){
     const shift=(st.comp!=='xadrez'&&Math.abs(r)%2===1)?stepX*.5:0
     const cy=oy+r*stepY
     for(let c=-1;c<=cols;c++){
      const cx=ox+c*stepX+shift
      if(st.comp==='serie'){
       grid+=useSym(lMain.id,cx-cw/2,cy-ch/2,cw,ch,.93)
      }else if(st.comp==='xadrez'){
       if(Math.abs(r+c)%2===0)grid+=useSym(lMain.id,cx-cw/2,cy-ch/2,cw,ch,.95)
       else grid+=useSym(lSym.id,cx-sw/2,cy-sh/2,sw,sh,.3)
      }else if(st.comp==='coroa'){
       const dx=(cx-W*.5)/calmRx,dy=(cy-H*.58)/calmRy,dist=Math.hypot(dx,dy)
       if(cy<H*.24||dist>=1.18){
        grid+=useSym(lMain.id,cx-cw/2,cy-ch/2,cw,ch,.95)
       }else if(dist>=.92){
        grid+=useSym(lSym.id,cx-sw/2,cy-sh/2,sw,sh,.2)
       }else{
        grid+=useSym(lSym.id,cx-sw/2,cy-sh/2,sw,sh,.08)
       }
      }
     }
    }
   }
   body+='<g clip-path="url(#clp_'+uid+')">'+grid+'</g>'
   if(st.comp==='coroa'){
    const m=u*.032,swLine=Math.max(1.5,u*.0024).toFixed(1)
    body+='<line x1="'+m+'" y1="'+m+'" x2="'+(W-m)+'" y2="'+m+'" stroke="'+ctx.gold+'" stroke-width="'+swLine+'" opacity=".55"/>'
    body+='<line x1="'+m+'" y1="'+(H-m)+'" x2="'+(W-m)+'" y2="'+(H-m)+'" stroke="'+ctx.gold+'" stroke-width="'+swLine+'" opacity=".4"/>'
   }
   if(sub){
    const fs=Math.max(14,Math.round(u*.044)),ls=(fs*.18).toFixed(1),bh=fs*2.2,by=H-bh
    body+='<rect x="0" y="'+by.toFixed(1)+'" width="'+W+'" height="'+bh.toFixed(1)+'" fill="'+ctx.bg+'" opacity=".9"/>'
    body+='<text x="'+(W/2)+'" y="'+(H-fs*.72).toFixed(1)+'" text-anchor="middle" fill="'+ctx.ink+'" font-family="Georgia,serif" font-size="'+fs+'" letter-spacing="'+ls+'">'+esc(sub)+'</text>'
   }
  }else{
   if(st.comp==='trama'){
    const tile=Math.max(120,Math.round(u*.24)),sym=ctx.logo('simbolo',ctx.gold,ctx.ink),sz=tile*.42
    defs+='<pattern id="pat_'+uid+'" width="'+tile+'" height="'+tile+'" patternUnits="userSpaceOnUse">'+embedLogo(sym,tile*.08,tile*.08,sz,sz,.14)+embedLogo(sym,tile*.58,tile*.58,sz,sz,.12)+'</pattern>'
    defs+='<radialGradient id="rad_'+uid+'" cx="50%" cy="50%" r="46%"><stop offset="0%" stop-color="'+ctx.bg+'" stop-opacity=".92"/><stop offset="70%" stop-color="'+ctx.bg+'" stop-opacity=".68"/><stop offset="100%" stop-color="'+ctx.bg+'" stop-opacity="0"/></radialGradient>'
    body+='<rect width="'+W+'" height="'+H+'" fill="url(#pat_'+uid+')"/><ellipse cx="'+(W/2)+'" cy="'+(H/2)+'" rx="'+(W*.42)+'" ry="'+(H*.4)+'" fill="url(#rad_'+uid+')"/>'
   }
   if(st.comp==='moldura'){
    const m1=u*.055,m2=u*.082,sw=Math.max(2,u*.005),c=u*.07
    body+='<rect x="'+m1+'" y="'+m1+'" width="'+(W-m1*2)+'" height="'+(H-m1*2)+'" fill="none" stroke="'+ctx.gold+'" stroke-width="'+sw+'" opacity=".85"/>'
    body+='<rect x="'+m2+'" y="'+m2+'" width="'+(W-m2*2)+'" height="'+(H-m2*2)+'" fill="none" stroke="'+ctx.gold+'" stroke-width="'+(sw*.55)+'" opacity=".45"/>'
    const corners=[
     'M '+m1+' '+(m1+c)+' Q '+m1+' '+m1+' '+(m1+c)+' '+m1,
     'M '+(W-m1-c)+' '+m1+' Q '+(W-m1)+' '+m1+' '+(W-m1)+' '+(m1+c),
     'M '+(W-m1)+' '+(H-m1-c)+' Q '+(W-m1)+' '+(H-m1)+' '+(W-m1-c)+' '+(H-m1),
     'M '+(m1+c)+' '+(H-m1)+' Q '+m1+' '+(H-m1)+' '+m1+' '+(H-m1-c)
    ]
    body+='<path d="'+corners.join(' ')+'" fill="none" stroke="'+ctx.gold+'" stroke-width="'+(sw*2.1)+'" stroke-linecap="round"/>'
   }
   const subH=sub?u*.12:0
   const aw=(W-pad*2)*(st.scale/100),ah=(H-pad*2-subH)*(st.scale/100)
   const lx=(W-aw)/2,ly=(H-subH-ah)/2
   body+=embedLogo(ctx.logo(ctx.layout,ctx.ink,ctx.gold),lx,ly,aw,ah,1)
   if(sub){
    const fs=Math.max(14,Math.round(u*.052)),ls=(fs*.18).toFixed(1),ty=H-pad*.62
    if(st.comp==='limpa')body+='<line x1="'+(W*.38)+'" y1="'+(ty-fs*1.35)+'" x2="'+(W*.62)+'" y2="'+(ty-fs*1.35)+'" stroke="'+ctx.gold+'" stroke-width="'+Math.max(1.5,u*.004)+'" opacity=".7"/>'
    body+='<text x="'+(W/2)+'" y="'+ty.toFixed(1)+'" text-anchor="middle" fill="'+ctx.ink+'" font-family="Georgia,serif" font-size="'+fs+'" letter-spacing="'+ls+'">'+esc(sub)+'</text>'
   }
  }
  if(forScene&&st.mat==='acm'){
   defs+='<linearGradient id="acm_'+uid+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff" stop-opacity=".14"/><stop offset="45%" stop-color="#fff" stop-opacity="0"/><stop offset="55%" stop-color="#000" stop-opacity=".06"/><stop offset="100%" stop-color="#fff" stop-opacity=".08"/></linearGradient>'
   body+='<rect width="'+W+'" height="'+H+'" fill="url(#acm_'+uid+')"/>'
  }
  if(forScene&&st.mat==='tecido'){
   defs+='<pattern id="tec_'+uid+'" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 9 H18 M9 0 V18" stroke="#000" stroke-opacity=".035" stroke-width="1"/></pattern>'
   body+='<rect width="'+W+'" height="'+H+'" fill="url(#tec_'+uid+')"/>'
  }
  return {W,H,defs,body}
 }
 function artSvg(st){
  const a=buildArt(st,false)
  return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+a.W+'mm" height="'+a.H+'mm" viewBox="0 0 '+a.W+' '+a.H+'">'+(a.defs?'<defs>'+a.defs+'</defs>':'')+a.body+'</svg>'
 }
 function techSvg(st){
  const p=fachPresets[st.tipo]||fachPresets.letreiro,a=buildArt(st,false)
  const boxX=110,boxY=110,boxW=880,boxH=430,sc=Math.min(boxW/a.W,boxH/a.H)
  const dw=a.W*sc,dh=a.H*sc,dx=boxX+(boxW-dw)/2,dy=boxY+(boxH-dh)/2
  const safe=Math.min(dw,dh)*p.pad,area=(st.w*st.h/10000).toFixed(2)
  const cr=contrast(ctx.bg,ctx.ink).toFixed(1)
  const vW=Math.min(dw,dh*9/16),vX=dx+(dw-vW)/2,vCm=Math.min(st.w,Math.round(st.h*9/16))
  const vGuide=st.tipo==='painel'
   ?'<rect x="'+vX.toFixed(1)+'" y="'+dy.toFixed(1)+'" width="'+vW.toFixed(1)+'" height="'+dh.toFixed(1)+'" fill="none" stroke="#8a4b2a" stroke-width="1.3" stroke-dasharray="8 4" stroke-opacity=".75"/>'
    +'<text x="'+(dx+dw/2).toFixed(1)+'" y="'+(dy+dh+16).toFixed(1)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#8a4b2a">Recorte vertical 9:16 (~'+vCm+' × '+st.h+' cm)</text>'
   :''
  return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1100 760">'
   +(a.defs?'<defs>'+a.defs+'</defs>':'')
   +'<rect width="1100" height="760" fill="#fffdf9"/><rect x="24" y="24" width="1052" height="712" rx="12" fill="none" stroke="#dacbc1" stroke-width="1.5"/>'
   +'<text x="48" y="62" font-family="system-ui,sans-serif" font-size="13" letter-spacing="2.4" fill="#6b4853">DOBRAS DE SEDA · PRANCHA DE PRODUÇÃO</text>'
   +'<text x="1052" y="62" text-anchor="end" font-family="Georgia,serif" font-size="20" fill="#3b1723">'+esc(ctx.brand)+' · '+esc(ctx.code)+'</text>'
   +'<line x1="48" y1="78" x2="1052" y2="78" stroke="#e7dad1"/>'
   +'<line x1="'+dx+'" y1="'+(dy-18)+'" x2="'+(dx+dw)+'" y2="'+(dy-18)+'" stroke="#601730" stroke-width="1.2"/>'
   +'<line x1="'+dx+'" y1="'+(dy-24)+'" x2="'+dx+'" y2="'+(dy-12)+'" stroke="#601730" stroke-width="1.2"/>'
   +'<line x1="'+(dx+dw)+'" y1="'+(dy-24)+'" x2="'+(dx+dw)+'" y2="'+(dy-12)+'" stroke="#601730" stroke-width="1.2"/>'
   +'<text x="'+(dx+dw/2)+'" y="'+(dy-24)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" fill="#3b1723">'+st.w+' cm ('+(st.w*10)+' mm)</text>'
   +'<line x1="'+(dx-18)+'" y1="'+dy+'" x2="'+(dx-18)+'" y2="'+(dy+dh)+'" stroke="#601730" stroke-width="1.2"/>'
   +'<line x1="'+(dx-24)+'" y1="'+dy+'" x2="'+(dx-12)+'" y2="'+dy+'" stroke="#601730" stroke-width="1.2"/>'
   +'<line x1="'+(dx-24)+'" y1="'+(dy+dh)+'" x2="'+(dx-12)+'" y2="'+(dy+dh)+'" stroke="#601730" stroke-width="1.2"/>'
   +'<text x="'+(dx-28)+'" y="'+(dy+dh/2)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" fill="#3b1723" transform="rotate(-90 '+(dx-28)+' '+(dy+dh/2)+')">'+st.h+' cm ('+(st.h*10)+' mm)</text>'
   +'<svg x="'+dx.toFixed(1)+'" y="'+dy.toFixed(1)+'" width="'+dw.toFixed(1)+'" height="'+dh.toFixed(1)+'" viewBox="0 0 '+a.W+' '+a.H+'">'+a.body+'</svg>'
   +'<rect x="'+dx.toFixed(1)+'" y="'+dy.toFixed(1)+'" width="'+dw.toFixed(1)+'" height="'+dh.toFixed(1)+'" fill="none" stroke="#3b1723" stroke-opacity=".25"/>'
   +'<rect x="'+(dx+safe).toFixed(1)+'" y="'+(dy+safe).toFixed(1)+'" width="'+(dw-safe*2).toFixed(1)+'" height="'+(dh-safe*2).toFixed(1)+'" fill="none" stroke="#601730" stroke-dasharray="6 5" stroke-opacity=".45"/>'
   +vGuide
   +'<line x1="48" y1="586" x2="1052" y2="586" stroke="#e7dad1"/>'
   +'<text x="48" y="616" font-family="system-ui,sans-serif" font-size="13" fill="#6b4853">PEÇA E MEDIDAS</text>'
   +'<text x="48" y="640" font-family="Georgia,serif" font-size="18" fill="#3b1723">'+esc(p.label)+' · '+st.w+' × '+st.h+' cm ('+area+' m²)</text>'
   +'<text x="48" y="664" font-family="system-ui,sans-serif" font-size="13" fill="#5a3b45">Composição: '+esc(fachComps[st.comp])+' · Disposição: '+esc(ctx.layout)+' · Contraste: '+cr+':1</text>'
   +'<text x="620" y="616" font-family="system-ui,sans-serif" font-size="13" fill="#6b4853">CORES ATIVAS (HEX)</text>'
   +'<rect x="620" y="628" width="24" height="24" rx="5" fill="'+ctx.bg+'" stroke="#cbb8ad"/><text x="652" y="645" font-family="monospace" font-size="13" fill="#3b1723">Fundo '+esc(ctx.bg)+'</text>'
   +'<rect x="765" y="628" width="24" height="24" rx="5" fill="'+ctx.ink+'" stroke="#cbb8ad"/><text x="797" y="645" font-family="monospace" font-size="13" fill="#3b1723">Tinta '+esc(ctx.ink)+'</text>'
   +'<rect x="910" y="628" width="24" height="24" rx="5" fill="'+ctx.gold+'" stroke="#cbb8ad"/><text x="942" y="645" font-family="monospace" font-size="13" fill="#3b1723">Dobra '+esc(ctx.gold)+'</text>'
   +'<text x="48" y="712" font-family="system-ui,sans-serif" font-size="12" fill="#6b4853">Linha tracejada: margem de segurança sugerida. Confira medidas no local, iluminação e substrato com a gráfica antes de produzir.</text>'
   +'</svg>'
 }
 function sceneSvg(st){
  if(st.view==='tecnica')return techSvg(st)
  const p=fachPresets[st.tipo]||fachPresets.letreiro,a=buildArt(st,true),night=st.view==='noite'
  const wallTop=night?'#1b1418':'#f1ece4',wallBot=night?'#120c10':'#e2d8cc',floor=night?'#0d090c':'#d4c7b8'
  const maxW=st.tipo==='placa'?480:690,maxH=st.tipo==='painel'?360:310
  const sc=Math.min(maxW/a.W,maxH/a.H),dw=a.W*sc,dh=a.H*sc
  const dx=(1000-dw)/2,dy=st.tipo==='painel'?510-dh:Math.max(92,(460-dh)/2)
  let person=''
  if(st.tipo==='letreiro'||st.tipo==='painel'){
   const pxPerCm=dh/st.h,ph=Math.min(280,Math.max(95,170*pxPerCm)),px=Math.max(76,dx-56),py=512
   const headR=ph*.085,bodyH=ph*.46,legH=ph*.37
   person='<g opacity="'+(night?'.26':'.22')+'" fill="'+(night?'#f6ead9':'#3b1723')+'">'
    +'<circle cx="'+px+'" cy="'+(py-ph+headR)+'" r="'+headR+'"/>'
    +'<rect x="'+(px-headR*1.25)+'" y="'+(py-ph+headR*2.2)+'" width="'+(headR*2.5)+'" height="'+bodyH+'" rx="'+(headR*.9)+'"/>'
    +'<rect x="'+(px-headR*.9)+'" y="'+(py-legH)+'" width="'+(headR*.75)+'" height="'+legH+'" rx="'+(headR*.3)+'"/>'
    +'<rect x="'+(px+headR*.15)+'" y="'+(py-legH)+'" width="'+(headR*.75)+'" height="'+legH+'" rx="'+(headR*.3)+'"/>'
    +'<text x="'+px+'" y="'+(py+22)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12">1,70 m</text></g>'
  }
  const spots=night?'<ellipse cx="'+(dx+dw*.28)+'" cy="'+(dy+dh*.3)+'" rx="'+(dw*.32)+'" ry="'+(dh*.75)+'" fill="#fff3dc" opacity=".09"/><ellipse cx="'+(dx+dw*.72)+'" cy="'+(dy+dh*.3)+'" rx="'+(dw*.32)+'" ry="'+(dh*.75)+'" fill="#fff3dc" opacity=".09"/>':''
  const halo=night?'<rect x="'+(dx-8)+'" y="'+(dy-8)+'" width="'+(dw+16)+'" height="'+(dh+16)+'" rx="6" fill="'+ctx.gold+'" opacity=".28" filter="url(#fblur)"/>':'<rect x="'+(dx+7)+'" y="'+(dy+10)+'" width="'+dw+'" height="'+dh+'" rx="3" fill="#210815" opacity=".16" filter="url(#fblur)"/>'
  const vGuide=st.tipo==='painel'&&st.guide!==false?(()=>{const gw=Math.min(dw,dh*9/16),gx=dx+(dw-gw)/2,c=night?'#f6dfb8':'#631425';return '<g opacity=".78"><rect x="'+gx.toFixed(1)+'" y="'+dy.toFixed(1)+'" width="'+gw.toFixed(1)+'" height="'+dh.toFixed(1)+'" fill="none" stroke="'+c+'" stroke-width="1.4" stroke-dasharray="6 5"/><text x="'+(gx+gw/2).toFixed(1)+'" y="'+(dy-8).toFixed(1)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="'+c+'">Recorte 9:16 · '+Math.round(Math.min(st.w,st.h*9/16))+' × '+st.h+' cm</text></g>'})():''
  return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1000 600"><defs>'
   +'<linearGradient id="fwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+wallTop+'"/><stop offset="100%" stop-color="'+wallBot+'"/></linearGradient>'
   +'<filter id="fblur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter>'+(a.defs||'')+'</defs>'
   +'<rect width="1000" height="515" fill="url(#fwall)"/><rect y="515" width="1000" height="85" fill="'+floor+'"/><line x1="0" y1="515" x2="1000" y2="515" stroke="'+(night?'#32262c':'#c4b5a5')+'"/>'
   +spots+halo
   +'<svg x="'+dx.toFixed(1)+'" y="'+dy.toFixed(1)+'" width="'+dw.toFixed(1)+'" height="'+dh.toFixed(1)+'" viewBox="0 0 '+a.W+' '+a.H+'">'+a.body+'</svg>'
   +'<rect x="'+dx.toFixed(1)+'" y="'+dy.toFixed(1)+'" width="'+dw.toFixed(1)+'" height="'+dh.toFixed(1)+'" fill="none" stroke="'+(night?'#fff':'#3b1723')+'" stroke-opacity=".18"/>'
   +vGuide+(st.tipo==='painel'?'':person)
   +'<text x="32" y="568" font-family="system-ui,sans-serif" font-size="13" fill="'+(night?'#e5d6c6':'#52323c')+'">'+esc(ctx.brand)+' · '+esc(p.label)+' · '+st.w+' × '+st.h+' cm · '+esc(fachMats[st.mat])+'</text>'
   +'</svg>'
 }
 function draw(){
  const st=fachState,p=fachPresets[st.tipo]||fachPresets.letreiro
  st.w=clamp(st.w,p.minW,p.maxW,p.w);st.h=clamp(st.h,p.minH,p.maxH,p.h);st.scale=clamp(st.scale,50,105,78);st.dens=clamp(st.dens,25,95,55)
  const isRep=/^(serie|xadrez|coroa|galeria)$/.test(st.comp)
  const cr=contrast(ctx.bg,ctx.ink),area=(st.w*st.h/10000).toFixed(2),safeCm=(Math.min(st.w,st.h)*p.pad).toFixed(1)
  const pills=(obj,key)=>Object.entries(obj).map(([k,v])=>'<button type="button" data-k="'+key+'" data-v="'+k+'" aria-pressed="'+(st[key]===k)+'">'+esc(typeof v==='string'?v:v.label)+'</button>').join('')
  host.innerHTML='<div class="fach-wrap">'
   +'<section class="fach-card fach-ctrl">'
   +'<div class="fach-grp"><span class="fach-lbl">Peça</span><div class="fach-pills">'+pills(fachPresets,'tipo')+'</div><p class="fach-note">'+esc(p.desc)+'</p></div>'
   +'<div class="fach-grp"><span class="fach-lbl">Composição</span><div class="fach-pills">'+pills(fachComps,'comp')+'</div></div>'
   +'<div class="fach-grp"><span class="fach-lbl">Visualização</span><div class="fach-pills">'+pills(fachViews,'view')+'</div></div>'
   +'<div class="fach-grp"><span class="fach-lbl">Substrato na prévia</span><div class="fach-pills">'+pills(fachMats,'mat')+'</div></div>'
   +(st.tipo==='painel'?'<div class="fach-grp"><span class="fach-lbl">Formatos de backdrop</span><div class="fach-pills">'+[[180,220,'180×220'],[200,200,'200×200'],[240,200,'240×200'],[300,220,'300×220']].map(([bw,bh,bl])=>'<button type="button" data-sz="'+bw+'x'+bh+'" aria-pressed="'+(st.w===bw&&st.h===bh)+'">'+bl+' cm</button>').join('')+'<button type="button" id="fachGuide" aria-pressed="'+(st.guide!==false)+'">Guia 9:16</button></div></div>':'')
   +'<div class="fach-row"><label class="fach-field">Largura (cm)<input id="fachW" type="number" min="'+p.minW+'" max="'+p.maxW+'" value="'+st.w+'"></label><label class="fach-field">Altura (cm)<input id="fachH" type="number" min="'+p.minH+'" max="'+p.maxH+'" value="'+st.h+'"></label></div>'
   +'<label class="fach-field">Escala da assinatura (<span id="fachSVal">'+st.scale+'</span>%)<input id="fachS" type="range" min="50" max="105" value="'+st.scale+'"></label>'
   +(isRep?'<label class="fach-field">Densidade da trama (<span id="fachDVal">'+st.dens+'</span>%)<input id="fachDens" type="range" min="25" max="95" value="'+st.dens+'"></label>':'')
   +'<label class="fach-field">Linha auxiliar opcional (vazio por padrão)<input id="fachSub" type="text" maxlength="48" placeholder="Ex.: palavra ou referência" value="'+esc(st.sub)+'"></label>'
   +'<div class="flex"><button type="button" id="fachPrev">Ver prancha</button><button type="button" class="down" id="fachArt">Arte final SVG ↓</button><button type="button" id="fachTech">Prancha técnica SVG ↓</button></div>'
   +'</section>'
   +'<section class="fach-stage">'
   +'<div class="fach-view">'+sceneSvg(st)+'</div>'
   +'<div class="fach-meta">'
   +'<div class="fach-stat">Dimensão final<strong>'+st.w+' × '+st.h+' cm</strong></div>'
   +'<div class="fach-stat">Área aproximada<strong>'+area+' m²</strong></div>'
   +'<div class="fach-stat">Margem segura<strong>'+safeCm+' cm</strong></div>'
   +(st.tipo==='painel'?'<div class="fach-stat">Recorte 9:16<strong>'+Math.round(Math.min(st.w,st.h*9/16))+' × '+st.h+' cm</strong></div>':'')
   +'<div class="fach-stat">Contraste fundo/tinta<strong>'+cr.toFixed(1)+':1 · '+(cr>=4.5?'Adequado':'Atenção')+'</strong></div>'
   +'</div>'
   +'<p class="fach-note">A arte final SVG sai em escala real (mm), sem a cena de parede, usando a assinatura '+esc(ctx.code)+' e a paleta ativa.</p>'
   +'</section></div>'
  host.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{
   const k=b.dataset.k,v=b.dataset.v
   st[k]=v
   if(k==='tipo'){const np=fachPresets[v];st.w=np.w;st.h=np.h}
   draw()
  })
  const fg=host.querySelector('#fachGuide')
  if(fg)fg.onclick=()=>{st.guide=st.guide===false;draw()}
  host.querySelectorAll('button[data-sz]').forEach(b=>b.onclick=()=>{const [nw,nh]=b.dataset.sz.split('x').map(Number);st.w=clamp(nw,p.minW,p.maxW,p.w);st.h=clamp(nh,p.minH,p.maxH,p.h);draw()})
  const fw=host.querySelector('#fachW'),fh=host.querySelector('#fachH'),fs=host.querySelector('#fachS'),fd=host.querySelector('#fachDens'),fsub=host.querySelector('#fachSub')
  const view=host.querySelector('.fach-view'),sval=host.querySelector('#fachSVal'),dval=host.querySelector('#fachDVal')
  const refresh=()=>{sval.textContent=st.scale;if(dval)dval.textContent=Math.round(Number(st.dens)||55);view.innerHTML=sceneSvg(st)}
  fw.onchange=()=>{st.w=clamp(fw.value,p.minW,p.maxW,p.w);draw()}
  fh.onchange=()=>{st.h=clamp(fh.value,p.minH,p.maxH,p.h);draw()}
  fs.oninput=()=>{st.scale=clamp(fs.value,50,105,78);refresh()}
  if(fd)fd.oninput=()=>{st.dens=clamp(fd.value,25,95,55);refresh()}
  fsub.oninput=()=>{st.sub=fsub.value.slice(0,48);refresh()}
  const baseName=slug(ctx.brand)+'-'+slug(ctx.code)+'-'+st.tipo+'-'+st.w+'x'+st.h+'cm.svg'
  host.querySelector('#fachPrev').onclick=()=>{const dlg=el('spot');dlg.style.background='#faf8f4';dlg.style.color='#3b1723';dlg.querySelector('div').innerHTML=techSvg(st);dlg.showModal()}
  host.querySelector('#fachArt').onclick=()=>ctx.save('fachada-'+baseName,artSvg(st))
  host.querySelector('#fachTech').onclick=()=>ctx.save('prancha-'+baseName,techSvg(st))
 }
 draw()
}
const socialState={fmt:'feed',comp:'moldura',scale:74,guides:true,title:'',sub:''}
const socialPresets={
 avatar:{label:'Avatar 1:1',w:1080,h:1080,pad:.16,ratio:'1:1',desc:'Foto de perfil com recorte circular'},
 feed:{label:'Post 4:5',w:1080,h:1350,pad:.12,ratio:'4:5',desc:'Publicação vertical para o feed'},
 quadrado:{label:'Post 1:1',w:1080,h:1080,pad:.12,ratio:'1:1',desc:'Publicação quadrada para o feed'},
 story:{label:'Story 9:16',w:1080,h:1920,pad:.11,ratio:'9:16',desc:'Tela cheia vertical com zonas seguras'},
 destaque:{label:'Capa destaque',w:1080,h:1080,pad:.18,ratio:'1:1',desc:'Ícone circular para destaques do perfil'}
}
const socialComps={limpa:'Assinatura limpa',moldura:'Moldura de seda',trama:'Trama de seda',faixa:'Faixa editorial'}
window.social=function(host,ctx){
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const slug=s=>String(s||'marca').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
 const clamp=(v,a,b,fb)=>{const n=Number(v);return Number.isFinite(n)?Math.min(b,Math.max(a,Math.round(n))):fb}
 const lum=hex=>{
  const h=String(hex||'#000000').replace('#','')
  const p=h.length===3?h.split('').map(x=>x+x):[h.slice(0,2),h.slice(2,4),h.slice(4,6)]
  const [r,g,b]=p.map(v=>{const n=parseInt(v,16)/255;return n<=.03928?n/12.92:Math.pow((n+.055)/1.055,2.4)})
  return .2126*r+.7152*g+.0722*b
 }
 const contrast=(a,b)=>{const l1=lum(a),l2=lum(b);return (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)}
 const embedLogo=(svgStr,x,y,w,h,op=1)=>{
  const m=svgStr.match(/viewBox="([^"]+)"/)
  const vb=m?m[1]:'0 0 100 100'
  const inner=svgStr.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')
  return '<svg x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" viewBox="'+vb+'" preserveAspectRatio="xMidYMid meet" fill-rule="evenodd"'+(op<1?' opacity="'+op+'"':'')+'>'+inner+'</svg>'
 }
 function savePng(name,svgStr,w,h){
  const url=URL.createObjectURL(new Blob([svgStr],{type:'image/svg+xml;charset=utf-8'}))
  const img=new Image()
  img.onload=()=>{
   const c=document.createElement('canvas');c.width=w;c.height=h
   c.getContext('2d').drawImage(img,0,0,w,h)
   URL.revokeObjectURL(url)
   c.toBlob(b=>{
    if(!b)return
    const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(b);a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),2500)
   },'image/png')
  }
  img.onerror=()=>URL.revokeObjectURL(url)
  img.src=url
 }
 function buildSvg(st,forPreview){
  const p=socialPresets[st.fmt]||socialPresets.feed,W=p.w,H=p.h,u=Math.min(W,H)
  const uid='s'+st.fmt+st.comp+(forPreview?'p':'e'),isCircle=st.fmt==='avatar'||st.fmt==='destaque',isStory=st.fmt==='story'
  let defs='',body='<rect width="'+W+'" height="'+H+'" fill="'+ctx.bg+'"/>'
  if(st.comp==='trama'){
   const tile=Math.round(u*.22),sym=ctx.logo('simbolo',ctx.gold,ctx.ink),sz=tile*.42
   defs+='<pattern id="pat_'+uid+'" width="'+tile+'" height="'+tile+'" patternUnits="userSpaceOnUse">'+embedLogo(sym,tile*.08,tile*.08,sz,sz,.14)+embedLogo(sym,tile*.58,tile*.58,sz,sz,.11)+'</pattern>'
   defs+='<radialGradient id="rad_'+uid+'" cx="50%" cy="50%" r="46%"><stop offset="0%" stop-color="'+ctx.bg+'" stop-opacity=".93"/><stop offset="72%" stop-color="'+ctx.bg+'" stop-opacity=".68"/><stop offset="100%" stop-color="'+ctx.bg+'" stop-opacity="0"/></radialGradient>'
   body+='<rect width="'+W+'" height="'+H+'" fill="url(#pat_'+uid+')"/><ellipse cx="'+(W/2)+'" cy="'+(H/2)+'" rx="'+(W*.44)+'" ry="'+(H*.42)+'" fill="url(#rad_'+uid+')"/>'
  }
  if(st.comp==='faixa'){
   body+='<path d="M0 '+(H*.72)+' Q '+(W*.5)+' '+(H*.58)+' '+W+' '+(H*.78)+' L '+W+' '+H+' L 0 '+H+' Z" fill="'+ctx.gold+'" opacity=".16"/>'
   body+='<path d="M0 '+(H*.75)+' Q '+(W*.5)+' '+(H*.61)+' '+W+' '+(H*.81)+'" fill="none" stroke="'+ctx.gold+'" stroke-width="4" opacity=".65"/>'
   body+='<path d="M0 '+(H*.14)+' Q '+(W*.5)+' '+(H*.22)+' '+W+' '+(H*.1)+'" fill="none" stroke="'+ctx.gold+'" stroke-width="3" opacity=".4"/>'
  }
  if(st.comp==='moldura'){
   if(isCircle){
    body+='<circle cx="'+(W/2)+'" cy="'+(H/2)+'" r="'+(u*.44)+'" fill="none" stroke="'+ctx.gold+'" stroke-width="5" opacity=".85"/>'
    body+='<circle cx="'+(W/2)+'" cy="'+(H/2)+'" r="'+(u*.415)+'" fill="none" stroke="'+ctx.gold+'" stroke-width="2.5" opacity=".45"/>'
   }else{
    const m1=u*.055,m2=u*.08,c=u*.065
    body+='<rect x="'+m1+'" y="'+m1+'" width="'+(W-m1*2)+'" height="'+(H-m1*2)+'" fill="none" stroke="'+ctx.gold+'" stroke-width="4" opacity=".82"/>'
    body+='<rect x="'+m2+'" y="'+m2+'" width="'+(W-m2*2)+'" height="'+(H-m2*2)+'" fill="none" stroke="'+ctx.gold+'" stroke-width="2" opacity=".42"/>'
    const corners=[
     'M '+m1+' '+(m1+c)+' Q '+m1+' '+m1+' '+(m1+c)+' '+m1,
     'M '+(W-m1-c)+' '+m1+' Q '+(W-m1)+' '+m1+' '+(W-m1)+' '+(m1+c),
     'M '+(W-m1)+' '+(H-m1-c)+' Q '+(W-m1)+' '+(H-m1)+' '+(W-m1-c)+' '+(H-m1),
     'M '+(m1+c)+' '+(H-m1)+' Q '+m1+' '+(H-m1)+' '+m1+' '+(H-m1-c)
    ]
    body+='<path d="'+corners.join(' ')+'" fill="none" stroke="'+ctx.gold+'" stroke-width="8" stroke-linecap="round"/>'
   }
  }
  const t=st.title.trim(),s=st.sub.trim(),topM=isStory?270:u*p.pad,botM=isStory?320:u*p.pad,sideM=u*p.pad
  const txtH=(t?92:0)+(s?54:0)+(t&&s?18:0)
  const availW=W-sideM*2,availH=H-topM-botM-txtH
  const aw=availW*(st.scale/100),ah=availH*(st.scale/100)
  const lx=(W-aw)/2,ly=topM+(availH-ah)/2
  const logoMode=st.fmt==='destaque'?'simbolo':ctx.layout
  body+=embedLogo(ctx.logo(logoMode,ctx.ink,ctx.gold),lx,ly,aw,ah,1)
  if(t||s){
   const maxTxtW=isCircle?u*.52:availW*.92
   let ty=H-botM-(s?44:16)
   if(t){
    const fsT=Math.min(54,Math.max(24,Math.floor(maxTxtW/Math.max(1,t.length*.68))))
    const tyT=s?ty-Math.round(fsT*.95+10):ty
    body+='<text x="'+(W/2)+'" y="'+tyT.toFixed(1)+'" text-anchor="middle" fill="'+ctx.ink+'" font-family="Georgia,serif" font-size="'+fsT+'" letter-spacing="'+(fsT*.07).toFixed(1)+'">'+esc(t)+'</text>'
   }
   if(s){
    const fsS=Math.min(30,Math.max(18,Math.floor(maxTxtW/Math.max(1,s.length*.62))))
    body+='<text x="'+(W/2)+'" y="'+ty.toFixed(1)+'" text-anchor="middle" fill="'+ctx.ink+'" opacity=".82" font-family="system-ui,sans-serif" font-size="'+fsS+'" letter-spacing="'+(fsS*.09).toFixed(1)+'">'+esc(s)+'</text>'
   }
  }
  if(forPreview&&st.guides){
   const gCol=lum(ctx.bg)<.3?'#fff3dc':'#601730'
   if(isCircle){
    body+='<path d="M0 0 H'+W+' V'+H+' H0 Z M'+(W/2)+' '+(H*.03)+' a'+(u*.47)+' '+(u*.47)+' 0 1 0 0 '+(u*.94)+' a'+(u*.47)+' '+(u*.47)+' 0 1 0 0 '+(-u*.94)+' Z" fill="#000" fill-rule="evenodd" opacity=".16"/>'
    body+='<circle cx="'+(W/2)+'" cy="'+(H/2)+'" r="'+(u*.47)+'" fill="none" stroke="'+gCol+'" stroke-width="3" stroke-dasharray="14 10" opacity=".65"/>'
   }else if(isStory){
    body+='<rect width="'+W+'" height="250" fill="#000" opacity=".12"/><rect y="1600" width="'+W+'" height="320" fill="#000" opacity=".12"/>'
    body+='<line x1="0" y1="250" x2="'+W+'" y2="250" stroke="'+gCol+'" stroke-width="3" stroke-dasharray="14 10" opacity=".65"/>'
    body+='<line x1="0" y1="1600" x2="'+W+'" y2="1600" stroke="'+gCol+'" stroke-width="3" stroke-dasharray="14 10" opacity=".65"/>'
   }else{
    body+='<rect x="'+sideM+'" y="'+topM+'" width="'+(W-sideM*2)+'" height="'+(H-topM-botM)+'" fill="none" stroke="'+gCol+'" stroke-width="3" stroke-dasharray="14 10" opacity=".5"/>'
   }
  }
  const styleAttr=forPreview?' style="max-height:540px;width:auto;max-width:100%;display:block;margin:0 auto"':''
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"'+styleAttr+'>'+(defs?'<defs>'+defs+'</defs>':'')+body+'</svg>'
 }
 function draw(){
  const st=socialState,p=socialPresets[st.fmt]||socialPresets.feed
  st.scale=clamp(st.scale,45,100,74)
  const cr=contrast(ctx.bg,ctx.ink)
  const pills=(obj,key)=>Object.entries(obj).map(([k,v])=>'<button type="button" data-k="'+key+'" data-v="'+k+'" aria-pressed="'+(st[key]===k)+'">'+esc(typeof v==='string'?v:v.label)+'</button>').join('')
  host.innerHTML='<div class="fach-wrap">'
   +'<section class="fach-card fach-ctrl">'
   +'<div class="fach-grp"><span class="fach-lbl">Formato</span><div class="fach-pills">'+pills(socialPresets,'fmt')+'</div><p class="fach-note">'+esc(p.desc)+'</p></div>'
   +'<div class="fach-grp"><span class="fach-lbl">Composição</span><div class="fach-pills">'+pills(socialComps,'comp')+'</div></div>'
   +'<label class="fach-field">Escala da assinatura (<span id="socSVal">'+st.scale+'</span>%)<input id="socS" type="range" min="45" max="100" value="'+st.scale+'"></label>'
   +'<label class="fach-field">Título opcional (vazio por padrão)<input id="socTitle" type="text" maxlength="34" placeholder="Ex.: palavra ou campanha" value="'+esc(st.title)+'"></label>'
   +'<label class="fach-field">Subtítulo opcional (vazio por padrão)<input id="socSub" type="text" maxlength="48" placeholder="Ex.: complemento curto" value="'+esc(st.sub)+'"></label>'
   +'<label class="fach-field" style="flex-direction:row;align-items:center;gap:8px;cursor:pointer"><input id="socGuides" type="checkbox" style="width:auto;margin:0"'+(st.guides?' checked':'')+'> Mostrar guias de recorte na prévia</label>'
   +'<div class="flex"><button type="button" class="down" id="socPng">Baixar PNG ↓</button><button type="button" id="socSvg">Baixar SVG ↓</button></div>'
   +'</section>'
   +'<section class="fach-stage">'
   +'<div class="fach-view">'+buildSvg(st,true)+'</div>'
   +'<div class="fach-meta">'
   +'<div class="fach-stat">Resolução<strong>'+p.w+' × '+p.h+' px</strong></div>'
   +'<div class="fach-stat">Proporção<strong>'+p.ratio+'</strong></div>'
   +'<div class="fach-stat">Assinatura<strong>'+esc(ctx.code)+' · '+esc(st.fmt==='destaque'?'símbolo':ctx.layout)+'</strong></div>'
   +'<div class="fach-stat">Contraste fundo/tinta<strong>'+cr.toFixed(1)+':1 · '+(cr>=4.5?'Adequado':'Atenção')+'</strong></div>'
   +'</div>'
   +'<p class="fach-note">As guias aparecem somente na prévia e nunca entram nos arquivos PNG ou SVG exportados.</p>'
   +'</section></div>'
  host.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{st[b.dataset.k]=b.dataset.v;draw()})
  const view=host.querySelector('.fach-view'),sval=host.querySelector('#socSVal')
  const ss=host.querySelector('#socS'),stitle=host.querySelector('#socTitle'),ssub=host.querySelector('#socSub'),sguides=host.querySelector('#socGuides')
  const refresh=()=>{sval.textContent=st.scale;view.innerHTML=buildSvg(st,true)}
  ss.oninput=()=>{st.scale=clamp(ss.value,45,100,74);refresh()}
  stitle.oninput=()=>{st.title=stitle.value.slice(0,34);refresh()}
  ssub.oninput=()=>{st.sub=ssub.value.slice(0,48);refresh()}
  sguides.onchange=()=>{st.guides=sguides.checked;refresh()}
  const baseName='social-'+slug(ctx.brand)+'-'+slug(ctx.code)+'-'+st.fmt+'-'+p.w+'x'+p.h
  host.querySelector('#socSvg').onclick=()=>ctx.save(baseName+'.svg',buildSvg(st,false))
  host.querySelector('#socPng').onclick=()=>savePng(baseName+'.png',buildSvg(st,false),p.w,p.h)
 }
 draw()
}
const stickers={model:'livre',place:'center',shape:'circle',size:50,mode:'mono',logo:'assinatura',base:'pardo',bag:250}
let savedOriginal={...stickers}
window.adesivos=(host,c)=>{
 const st=stickers
 const shapes={circle:['Redondo',1],oval:['Oval',.68],square:['Quadrado',1],rect:['Retangular',.57],strip:['Faixa',.36],petal:['Roseta',1],arch:['Arco',1.25]}
 const controls=(key,label,values)=>'<label>'+label+'<select data-st="'+key+'">'+Object.entries(values).map(([v,t])=>'<option value="'+v+'" '+(String(st[key])===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'
 host.insertAdjacentHTML('beforeend','<h2>Adesivos · '+c.brand+'</h2><div class="stick"><div class="stickEdit">'+
 controls('shape','Formato',Object.fromEntries(Object.entries(shapes).slice(0,4).map(([k,v])=>[k,v[0]])))+
 controls('size','Largura',{30:'30 mm',40:'40 mm',50:'50 mm',60:'60 mm',70:'70 mm',80:'80 mm',100:'100 mm'})+
 controls('logo','Arte',{assinatura:'Marca completa',simbolo:'Símbolo',nome:'Nome'})+
 controls('mode','Impressão',{mono:'Uma tinta · papel branco',duo:'Duas cores · papel branco',full:'Paleta com fundo',reverse:'Inverso · uma tinta no branco'})+
 controls('place','Posição no kraft',{center:'Centro',high:'Alto',low:'Base',corner:'Canto inferior direito'})+
 controls('base','Simular sobre',{pardo:'Kraft pardo',branco:'Kraft branco'})+
 controls('bag','Tamanho de referência',{180:'P · 18 × 22 cm',250:'M · 25 × 30 cm',320:'G · 32 × 40 cm'})+
 '<p id="stkInfo"></p><div class="flex" id="stkActions"></div></div><div class="stkArt"></div><div class="stkBag"></div></div><p class="fach-note">O kraft é apenas uma simulação. Em uma ou duas tintas sobre papel branco, o fundo é transparente. No modo inverso, o branco representa o papel sem tinta. A arte e o contorno de corte são arquivos separados na mesma escala. Confirme a sangria e o gabarito com a gráfica. A folha A4 é uma prova para imprimir a 100%, sem ajustar à página.</p>')
 const models={
  livre:['Essencial','circle',50,'assinatura','mono','center','O modelo original, com formato livre.'],
  medalha:['Medalhão','circle',60,'assinatura','duo','center','Dois aros finos e um detalhe próprio de cada marca.'],
  faixa:['Faixa de seda','strip',100,'nome','mono','low','Uma faixa horizontal para destacar o nome com uma só tinta.'],
  jardim:['Roseta','petal',70,'simbolo','reverse','high','Recorte ondulado e monograma em reserva. Consulte a disponibilidade da faca.'],
  portal:['Arcada','arch',60,'assinatura','full','center','Uma moldura em arco para acompanhar a altura da sacola. Corte especial.'],
  cameo:['Camafeu','oval',80,'nome','reverse','center','Selo oval de alto contraste com ornamentos espelhados.'],
  postal:['Bilhete','rect',100,'assinatura','duo','corner','Símbolo e nome separados por uma linha de pontos, como um bilhete de ateliê.']
 }
 function design(st){
  const model=st.model,w=+st.size,h=Math.round(w*shapes[st.shape][1]),W=w*10,H=h*10
  const round=['circle','oval'].includes(st.shape)
  const outline=()=>{
   if(st.shape==='arch')return 'M0 '+H+'V'+W/2+'A'+W/2+' '+W/2+' 0 0 1 '+W+' '+W/2+'V'+H+'Z'
   const pt=(i,r)=>[W/2+W*r*Math.cos(i*Math.PI/16),H/2+H*r*Math.sin(i*Math.PI/16)].map(x=>x.toFixed(3)).join(' ')
   return 'M'+pt(-1,.456)+Array.from({length:16},(_,i)=>'Q'+pt(i*2,.553)+' '+pt(i*2+1,.456)).join('')+'Z'
  }
  const shape=attrs=>round?'<ellipse cx="'+W/2+'" cy="'+H/2+'" rx="'+W/2+'" ry="'+H/2+'" '+attrs+'/>':(['arch','petal'].includes(st.shape)?'<path d="'+outline()+'" '+attrs+'/>':'<rect width="'+W+'" height="'+H+'" '+attrs+'/>')
  const type=st.logo==='assinatura'?c.layout:st.logo,mono=st.mode==='mono',reverse=st.mode==='reverse',full=st.mode==='full'||reverse
  const light=hex=>hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).reduce((s,v,i)=>s+v*[.21,.72,.07][i],0)
  const dark=light(c.ink)<.72?c.ink:light(c.bg)<.6?c.bg:'#251619'
  const tone=reverse?'#ffffff':full?c.ink:dark,gold=mono?tone:reverse?'#ffffff':c.gold
  const back=reverse?dark:full?c.bg:'#ffffff'
  const path=(d,color=gold,sw=3)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round"/>'
  const motif={
   1:'M-25 10Q-4 16 8-7M-10 10C-37 6-35-19-10 10M-4 5C-3-26 24-18-4 5M0 5Q12-1 27 9Q13 18 0 5',
   2:'M-28 6C-6 16 6-25 28-11M-24 13C-4 20 10-14 26-5M-9 15Q12 0 19 5',
   3:'M0 5C-14-26-39-12-13 1C-33 6-12 22 0 5C12 22 33 6 13 1C39-12 14-26 0 5M0 5L0-6'
  }[c.code[0]]
  const mark=(x,y,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+path(motif,gold,3.6)+'</g>'
  const line=(x,y,r,col,sw=3)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+r+'" stroke="'+col+'" stroke-width="'+sw+'" fill="none"/>'
  const badge=(which,x,y,w,h)=>c.logo(which,tone,gold).replace('<svg ','<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" ')
  const standard=round?(type==='vertical'?.70:.78):.83
  let ratio=standard,dec='',cy=500
  if(model==='medalha'){
   dec=line(500,500,452,tone,6)+line(500,500,428,gold,3)+mark(500,145,2.55)+[105,895].map(x=>'<path fill="'+gold+'" d="M'+x+' 480l13 20-13 20-13-20Z"/>').join('')
   ratio=.604;cy=528
  }else if(model==='faixa'){
   dec=path('M26 25H974M26 335H974',tone,5)+path('M26 40H974M26 320H974',gold,2.6)+mark(75,180,1.4)+mark(925,180,1.4)
   ratio=.735
  }else if(model==='jardim'){
   dec=line(500,500,407,gold,4)+line(500,500,384,tone,3)+Array.from({length:16},(_,i)=>'<circle transform="rotate('+i*22.5+' 500 500)" cx="500" cy="66" r="7" fill="'+gold+'"/>').join('')
   ratio=.55
  }else if(model==='portal'){
   dec=path('M53 1197V500A447 447 0 0 1 947 500V1197Z',tone,6)+path('M83 1167V500A417 417 0 0 1 917 500V1167Z',gold,3)+mark(500,188,3.5)+path('M300 1062Q495 985 700 1062Q524 1026 300 1062Z',gold,5)
   ratio=.648;cy=516
  }else if(model==='cameo'){
   dec='<ellipse cx="500" cy="340" rx="456" ry="300" fill="none" stroke="'+gold+'" stroke-width="4"/>'+mark(500,123,2.2)+mark(500,557,2.2)+path('M300 121H390M610 121H700M300 557H390M610 557H700')
   ratio=type==='nome'?.735:.50
  }else if(model==='postal'){
   dec=path('M38 38H962V532H38ZM55 55H945V515H55Z',gold,4)
   if(st.logo==='assinatura')dec+='<path d="M367 77V493" stroke="'+tone+'" stroke-dasharray="6 10" stroke-width="3"/>'+mark(656,135,1.95)+path('M550 424H762')
   ratio=.76
  }
  const special=model==='postal'&&st.logo==='assinatura'
  const content=special?badge('simbolo',84,112,249,346)+badge('nome',420,192,465,187):badge(type,500-500*ratio,cy*H/W-500*ratio*H/W,1000*ratio,1000*ratio*H/W)
  const art='<g transform="scale('+W/1000+')">'+dec+content+'</g>'
  const svg=(body,width=W,height=H)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+width/10+'mm" height="'+height/10+'mm" viewBox="0 0 '+width+' '+height+'">'+body+'</svg>'
  const blank=shape('fill="'+back+'"'),cut=shape('fill="none" stroke="#ff00ff" stroke-width="1"')
  return {art,blank,cut,svg,w,h,W,H,shape,mono,full,reverse,tone,special,type,preview:svg(blank+art)}
 }
 function kraft(st,piece){
  const {w,h,blank,art}=piece
  const bw=+st.bag,bh=({180:220,250:300,320:400})[bw],brown=st.base==='pardo',x=24,y=83
  const left=x+(st.place==='corner'?bw-w-14:(bw-w)/2)
  const top=y+({center:(bh-h)/2,high:24,low:bh-h-20,corner:bh-h-14})[st.place]
  const edge=brown?'#91613b':'#bbb4a8',handle=brown?'#b98956':'#ddd6c8',id='kraft'+st.model
  const loop='M'+(x+bw*.27)+' '+(y+5)+'c0-92 '+bw*.46+'-92 '+bw*.46+' 0'
  const paper=shape=>'<path d="'+shape+'" fill="none" stroke="'+edge+'" opacity=".43" stroke-width=".75"/>'
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(bw+55)+' '+(bh+113)+'"><defs><linearGradient id="'+id+'" x2="100%" y2="15%">'+
   (brown?'<stop stop-color="#bf8e5b"/><stop offset=".09" stop-color="#d4a976"/><stop offset=".76" stop-color="#c99b65"/><stop offset="1" stop-color="#b98953"/>':'<stop stop-color="#ebe7de"/><stop offset=".1" stop-color="#fffefa"/><stop offset=".82" stop-color="#f7f5ee"/><stop offset="1" stop-color="#e7e1d6"/>')+
   '</linearGradient><pattern id="'+id+'fiber" width="11" height="17" patternUnits="userSpaceOnUse"><path d="M1 3l1 1M9 12l-.6 1M6 7l.5-.5M2 15h1" stroke="#704927" stroke-width=".32" opacity=".31"/></pattern></defs>'+
   '<path d="'+loop+'" transform="translate(6 -5)" fill="none" stroke="'+edge+'" stroke-width="4"/><path d="'+loop+'" fill="none" stroke="'+handle+'" stroke-width="5"/><path d="'+loop+'" fill="none" stroke="'+edge+'" stroke-dasharray=".8 1.6" opacity=".5" stroke-width="4"/>'+
   '<path d="M24 83l9-7h'+bw+'v'+bh+'l-9 7Z" fill="'+edge+'"/><path d="M24 83l9-7h'+bw+'l-9 7Z" fill="'+handle+'"/>'+
   '<rect x="24" y="83" width="'+bw+'" height="'+bh+'" fill="url(#'+id+')"/><rect x="24" y="83" width="'+bw+'" height="'+bh+'" fill="url(#'+id+'fiber)"/>'+
   paper('M24 96h'+bw+'M24 '+(y+bh-11)+'h'+bw)+
   '<g transform="translate('+left+' '+top+') scale(.1)">'+piece.shape('fill="#42240f" opacity=".16" transform="translate(0 5)"')+blank+art+'</g></svg>'
 }
 function choose(key){
  if(st.model==='livre')savedOriginal={...st}
  const [name,shape,size,logo,mode,place]=models[key]
  Object.assign(st,key==='livre'?savedOriginal:{shape,size,logo,mode,place},{model:key,bag:st.bag,base:st.base})
  host.querySelectorAll('[data-st]').forEach(e=>e.value=st[e.dataset.st])
  draw()
 }

 const cards=document.createElement('div')
 cards.className='stampModels'
 const keys=Object.keys(models)
 for(const key of keys){
  const [title,shape,size,logo,mode,place]=models[key]
  const example=key==='livre'?savedOriginal:{...st,shape,size,logo,mode,place,model:key}
  const tile=button('',()=>choose(key));tile.dataset.stamp=key
  tile.innerHTML=design(example).preview+'<span>'+title+'</span>'
  cards.append(tile)
 }
 const switcher=document.createElement('div')
 switcher.className='stampSwitch'
 const cycle=d=>choose(keys[(keys.indexOf(st.model)+d+keys.length)%keys.length])
 const prev=button('←',()=>cycle(-1)),next=button('→',()=>cycle(1))
 prev.setAttribute('aria-label','Modelo anterior');next.setAttribute('aria-label','Próximo modelo')
 const desc=document.createElement('div');switcher.append(prev,desc,next)
 host.querySelector('.stick').before(cards,switcher)
 function draw(){
  const piece=design(st)
  const {art,blank,cut,svg,w,h,W,H,shape,mono,full,reverse,tone,special,type,preview}=piece
  const bag=kraft(st,piece)
  const info=models[st.model]
  host.querySelector('[data-st=shape]').closest('label').hidden=st.model!=='livre'
  for(const card of cards.children)card.setAttribute('aria-pressed',card.dataset.stamp===st.model)
  const current=cards.querySelector('[aria-pressed=true]');cards.scrollLeft+=current.getBoundingClientRect().left-cards.getBoundingClientRect().left-(cards.clientWidth-current.offsetWidth)/2
  desc.innerHTML='<strong>'+info[0]+'</strong> · '+info[6]
  host.querySelector('.stkArt').innerHTML=preview+'<span>Arte ampliada · '+w+' × '+h+' mm</span>'
  host.querySelector('.stkBag').innerHTML=bag+'<span>Aplicação proporcional</span>'
  const nx=Math.floor(1940/(W+40)),ny=Math.floor(2720/(H+40)),num=nx*ny
  const label=info[0]+' · '+shapes[st.shape][0]+' · '+w+' × '+h+' mm · '+(mono?'1 tinta':reverse?'1 tinta inversa':full?'fundo impresso':'2 cores')
  stickerSpec=info[0]+' '+w+'×'+h+'mm · '+(special?'dupla':type)+' · '+(reverse?'inversa':mono?'1 cor':full?'fundo':'2 cores')+' · '+c.code
  let warning=(st.logo==='assinatura'&&(w<50||h<35))?' Confira as letras pequenas na prova. Para este tamanho, experimente o símbolo isolado.':''
  if(!full&&tone!==c.ink)warning+=' A tinta clara foi substituída pela cor do fundo da paleta para leitura no branco.'
  host.querySelector('#stkInfo').textContent=label+'. '+num+' por folha de prova.'+warning
  const prefix='Adesivo-'+st.model+'-'+st.mode+'-'+c.code+'-'+st.shape+'-'+w+'x'+h+'mm-'
  function sheet(){
   let s='<defs><g id="sticker">'+blank+art+shape('fill="none" stroke="#999" stroke-width="1"')+'</g></defs>'
   for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)s+='<use href="#sticker" x="'+((2100-nx*(W+40))/2+20+x*(W+40))+'" y="'+(100+y*(H+40))+'"/>'
   return svg(s+'<path stroke="#222" stroke-width="2" d="M100 2850h500m-500 -12v24m500 -24v24"/><text x="640" y="2863" font-family="sans-serif" font-size="34">50 mm · imprimir a 100% · '+c.code+'</text>',2100,2970)
  }
  const actions=host.querySelector('#stkActions')
  actions.replaceChildren(button('Baixar arte SVG',()=>save(prefix+'arte.svg',svg((full?blank:'')+art))),button('Corte SVG',()=>save(prefix+'corte.svg',svg(cut))),button('Prova A4',()=>save(prefix+'A4.svg',sheet())))
  actions.append(button('Imprimir A4',()=>{
   const proof=document.createElement('div');proof.id='stickPrint';proof.innerHTML=sheet()
   document.body.append(proof)
   try{window.print()}finally{proof.remove()}
  }))
  actions.append(button('Adicionar ao orçamento',()=>{tab='orcamento';render();el('stage').querySelector('[data-add=adesivo]').click()}))
 }
 host.querySelectorAll('[data-st]').forEach(e=>e.onchange=()=>{st[e.dataset.st]=e.value;draw()})
 draw()
}
let stickerSpec=''
const orcCatalog=[
 {id:'adesivo',label:'Adesivo',spec:'Definir tamanho e papel',qtd:100,roseOnly:false},
 {id:'cartao',label:'Cartão de visita',spec:'9 × 5 cm · papel estruturado',qtd:250,roseOnly:false},
 {id:'agradecimento',label:'Cartão de agradecimento',spec:'10 × 15 cm · papel estruturado',qtd:100,roseOnly:false},
 {id:'etiqueta',label:'Etiqueta de preço',spec:'5 × 9 cm · furo superior',qtd:250,roseOnly:true},
 {id:'sacola',label:'Sacola da loja',spec:'24 × 32 × 10 cm · papel estruturado',qtd:100,roseOnly:true},
 {id:'letreiro',label:'Letreiro de fachada',spec:'240 × 60 cm · comunicação visual',qtd:1,roseOnly:false},
 {id:'painel',label:'Painel interno',spec:'180 × 120 cm · comunicação visual',qtd:1,roseOnly:false},
 {id:'placa',label:'Placa de vitrine',spec:'60 × 40 cm · acrílico ou vinil',qtd:1,roseOnly:false}
]
const ORC_KEY='dobras_seda_orc_v1'
const orcStore=(()=>{
 try{const raw=localStorage.getItem(ORC_KEY);if(raw){const d=JSON.parse(raw);if(d&&typeof d==='object')return d}}catch(e){}
 return {}
})()
function orcSave(){try{localStorage.setItem(ORC_KEY,JSON.stringify(orcStore))}catch(e){}}
function orcBrandState(brandKey){
 if(!orcStore[brandKey]||!Array.isArray(orcStore[brandKey].items)){
  orcStore[brandKey]={fornecedor:'',prazo:'',obs:'',nextId:2,items:[{id:1,label:'Cartão de visita',spec:'9 × 5 cm · papel estruturado',qtd:250,unit:''}]}
 }
 const cur=orcStore[brandKey]
 for(const k of ['fornecedor','prazo','obs'])if(typeof cur[k]!=='string')cur[k]=''
 const seen=new Set()
 cur.items=cur.items.filter(it=>it&&typeof it==='object').map(it=>{
  let id=Math.floor(Number(it.id)||0)
  if(id<1||seen.has(id))id=seen.size+1
  while(seen.has(id))id++
  seen.add(id)
  return {id,label:typeof it.label==='string'?it.label.slice(0,48):'',spec:typeof it.spec==='string'?it.spec.slice(0,72):'',qtd:Math.max(1,Math.min(99999,Math.round(Number(it.qtd)||1))),unit:typeof it.unit==='string'?it.unit.slice(0,18):''}
 })
 const maxId=cur.items.reduce((a,it)=>Math.max(a,Number(it&&it.id)||0),0)
 if(!Number.isFinite(cur.nextId)||cur.nextId<=maxId)cur.nextId=maxId+1
 return cur
}
window.orcamento=function(host,ctx){
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const slug=s=>String(s||'marca').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
 const cut=(s,n)=>{const t=String(s||'').trim();return t.length>n?t.slice(0,n-1)+'…':t}
 const isRose=ctx.code[0]==='1',brandKey=ctx.code[0],st=orcBrandState(brandKey)
 const allowed=orcCatalog.filter(c=>!c.roseOnly||isRose)
 const parseNum=v=>{let s=String(v==null?'':v).replace(/R\$|\s/gi,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');if(!s)return null;const n=Number(s);return Number.isFinite(n)&&n>=0?n:null}
 const fmtMoney=n=>n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})
 const hexToRgb=hex=>{
  const h=String(hex||'#000000').replace('#','')
  const p=h.length===3?h.split('').map(x=>x+x):[h.slice(0,2),h.slice(2,4),h.slice(4,6)]
  return p.map(v=>parseInt(v,16)||0)
 }
 const hexToCmyk=hex=>{
  const [r,g,b]=hexToRgb(hex).map(v=>v/255),k=1-Math.max(r,g,b)
  if(k>=.999)return '0/0/0/100'
  const c=(1-r-k)/(1-k),m=(1-g-k)/(1-k),y=(1-b-k)/(1-k)
  return [c,m,y,k].map(v=>Math.round(v*100)).join('/')
 }
 const embedLogo=(svgStr,x,y,w,h)=>{
  const m=svgStr.match(/viewBox="([^"]+)"/),vb=m?m[1]:'0 0 100 100'
  const inner=svgStr.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')
  return '<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+vb+'" preserveAspectRatio="xMidYMid meet" fill-rule="evenodd">'+inner+'</svg>'
 }
 const saveTxt=(name,text)=>{
  const a=document.createElement('a')
  a.download=name;a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500)
 }
 const fallbackCopy=txt=>{
  const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0'
  document.body.append(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove()
 }
 const normQty=v=>Math.max(1,Math.min(99999,Math.round(Number(v)||1)))
 function totals(){
  let qty=0,priced=0,sum=0
  for(const it of st.items){
   const q=normQty(it.qtd)
   qty+=q
   const u=parseNum(it.unit)
   if(u!==null){priced++;sum+=q*u}
  }
  return {count:st.items.length,qty,priced,sum}
 }
 function buildTxt(){
  const t=totals()
  const lines=[
   'DOBRAS DE SEDA · FICHA DE ORÇAMENTO',
   'Marca: '+ctx.brand+' ('+ctx.code+' · '+ctx.layout+')',
   'Paleta de referência:',
   '- Fundo: '+ctx.bg+' | RGB '+hexToRgb(ctx.bg).join(', ')+' | CMYK aprox. '+hexToCmyk(ctx.bg),
   '- Tinta: '+ctx.ink+' | RGB '+hexToRgb(ctx.ink).join(', ')+' | CMYK aprox. '+hexToCmyk(ctx.ink),
   '- Dobra: '+ctx.gold+' | RGB '+hexToRgb(ctx.gold).join(', ')+' | CMYK aprox. '+hexToCmyk(ctx.gold),
   ''
  ]
  if(st.fornecedor.trim())lines.push('Fornecedor / gráfica: '+st.fornecedor.trim())
  if(st.prazo.trim())lines.push('Prazo informado: '+st.prazo.trim())
  if(st.obs.trim())lines.push('Observações: '+st.obs.trim())
  if(st.fornecedor.trim()||st.prazo.trim()||st.obs.trim())lines.push('')
  lines.push('ITENS ('+t.count+' · '+t.qty+' un.):')
  if(!st.items.length)lines.push('(Nenhum item adicionado)')
  st.items.forEach((it,i)=>{
   const q=normQty(it.qtd),u=parseNum(it.unit)
   const val=u!==null?' | Unit.: R$ '+fmtMoney(u)+' | Sub.: R$ '+fmtMoney(q*u):' | Valor: a cotar'
   lines.push((i+1)+'. '+(it.label||'Item sem nome')+(it.spec?' — '+it.spec:'')+' | Qtd: '+q+val)
  })
  lines.push('')
  lines.push('Total cotado: '+(t.priced?'R$ '+fmtMoney(t.sum)+' ('+t.priced+'/'+t.count+' itens com valor)':'Aguardando cotação'))
  lines.push('Nota: CMYK aproximado para referência; validar em prova de cor.')
  return lines.join('\n')
 }
 function buildCsv(){
  const qCsv=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"'
  const rows=[['Marca','Assinatura','Peça','Especificação','Quantidade','Unitário (R$)','Subtotal (R$)','Fornecedor','Prazo','Observações'].map(qCsv).join(';')]
  for(const it of st.items){
   const q=normQty(it.qtd),u=parseNum(it.unit)
   rows.push([ctx.brand,ctx.code,it.label||'Item sem nome',it.spec||'',q,u!==null?fmtMoney(u):'',u!==null?fmtMoney(q*u):'',st.fornecedor.trim(),st.prazo.trim(),st.obs.trim()].map(qCsv).join(';'))
  }
  return '\uFEFF'+rows.join('\r\n')
 }
 const saveCsv=(name,csv)=>{
  const a=document.createElement('a')
  a.download=name;a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}))
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500)
 }
 const fmtTotal=t=>t.priced?'R$ '+fmtMoney(t.sum)+(t.priced<t.count?' ('+t.priced+'/'+t.count+')':''):'Aguardando valores'
 function buildSheetSvg(){
  const t=totals(),rowH=46,listCount=Math.max(1,st.items.length),H=Math.max(660,386+listCount*rowH)
  const pal=[['Fundo',ctx.bg],['Tinta',ctx.ink],['Dobra',ctx.gold]]
  const swSvg=pal.map(([lbl,hex],i)=>{
   const x=48+i*304
   return '<rect x="'+x+'" y="196" width="288" height="58" rx="8" fill="#faf4ec" stroke="#e0d2c7"/>'
    +'<rect x="'+(x+12)+'" y="210" width="30" height="30" rx="5" fill="'+esc(hex)+'" stroke="#b8a59a"/>'
    +'<text x="'+(x+52)+'" y="223" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#3f252d">'+lbl+' · '+esc(hex)+'</text>'
    +'<text x="'+(x+52)+'" y="241" font-family="system-ui,sans-serif" font-size="11" fill="#6b4853">RGB '+hexToRgb(hex).join(', ')+' · CMYK '+hexToCmyk(hex)+'</text>'
  }).join('')
  let rowsSvg=''
  const startY=316
  if(!st.items.length){
   rowsSvg='<text x="64" y="'+(startY+28)+'" font-family="system-ui,sans-serif" font-size="13" fill="#6b4853">Nenhum item adicionado à ficha.</text>'
  }else{
   rowsSvg=st.items.map((it,i)=>{
    const y=startY+i*rowH,q=normQty(it.qtd),u=parseNum(it.unit)
    return (i%2?'<rect x="48" y="'+y+'" width="904" height="'+rowH+'" fill="#faf5ef"/>':'')
     +'<line x1="48" y1="'+(y+rowH)+'" x2="952" y2="'+(y+rowH)+'" stroke="#eadfd6"/>'
     +'<text x="62" y="'+(y+28)+'" font-family="system-ui,sans-serif" font-size="12" fill="#6b4853">'+(i+1)+'</text>'
     +'<text x="96" y="'+(y+20)+'" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#351e25">'+esc(cut(it.label||'Item sem nome',36))+'</text>'
     +'<text x="96" y="'+(y+37)+'" font-family="system-ui,sans-serif" font-size="11" fill="#6b4853">'+esc(cut(it.spec||'Sem especificação',58))+'</text>'
     +'<text x="672" y="'+(y+28)+'" text-anchor="end" font-family="system-ui,sans-serif" font-size="13" fill="#351e25">'+q+'</text>'
     +'<text x="808" y="'+(y+28)+'" text-anchor="end" font-family="system-ui,sans-serif" font-size="13" fill="#351e25">'+(u!==null?'R$ '+fmtMoney(u):'—')+'</text>'
     +'<text x="938" y="'+(y+28)+'" text-anchor="end" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#351e25">'+(u!==null?'R$ '+fmtMoney(q*u):'A cotar')+'</text>'
   }).join('')
  }
  const footY=startY+listCount*rowH+26
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 '+H+'" width="1000" height="'+H+'">'
   +'<rect width="1000" height="'+H+'" fill="#fffdf9"/><rect x="22" y="22" width="956" height="'+(H-44)+'" rx="12" fill="none" stroke="#dacbc1" stroke-width="1.5"/>'
   +'<text x="48" y="62" font-family="system-ui,sans-serif" font-size="12" letter-spacing="2.2" fill="#6b4853">DOBRAS DE SEDA · FICHA DE ORÇAMENTO</text>'
   +'<text x="48" y="98" font-family="Georgia,serif" font-size="28" fill="#351e25">'+esc(ctx.brand)+'</text>'
   +'<text x="48" y="126" font-family="system-ui,sans-serif" font-size="13" fill="#6b4853">Assinatura '+esc(ctx.code)+' · composição '+esc(ctx.layout)+' · '+t.count+' itens ('+t.qty+' un.)</text>'
   +'<text x="48" y="152" font-family="system-ui,sans-serif" font-size="12" fill="#6b4853">Fornecedor: '+esc(cut(st.fornecedor||'—',30))+'   ·   Prazo: '+esc(cut(st.prazo||'—',24))+'</text>'
   +'<text x="48" y="174" font-family="system-ui,sans-serif" font-size="12" fill="#6b4853">Observações: '+esc(cut(st.obs||'—',64))+'</text>'
   +'<rect x="716" y="46" width="236" height="126" rx="10" fill="'+esc(ctx.bg)+'" stroke="'+esc(ctx.gold)+'" stroke-width="1.5"/>'
   +embedLogo(ctx.logo(ctx.layout,ctx.ink,ctx.gold),734,58,200,102)
   +swSvg
   +'<rect x="48" y="276" width="904" height="38" rx="6" fill="#f3e9df"/>'
   +'<text x="62" y="300" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#4b2e37">#</text>'
   +'<text x="96" y="300" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#4b2e37">PEÇA E ESPECIFICAÇÃO</text>'
   +'<text x="672" y="300" text-anchor="end" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#4b2e37">QTD</text>'
   +'<text x="808" y="300" text-anchor="end" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#4b2e37">UNITÁRIO</text>'
   +'<text x="938" y="300" text-anchor="end" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#4b2e37">SUBTOTAL</text>'
   +rowsSvg
   +'<text x="938" y="'+(footY+6)+'" text-anchor="end" font-family="Georgia,serif" font-size="19" fill="#351e25">Total cotado: '+esc(fmtTotal(t))+'</text>'
   +'<text x="48" y="'+(footY+6)+'" font-family="system-ui,sans-serif" font-size="11" fill="#6b4853">CMYK aproximado para referência; validar cores em prova física.</text>'
   +'</svg>'
 }
 let lastMsg=''
 function draw(){
  const t=totals(),fp=fachPresets[fachState.tipo]||fachPresets.letreiro,sp=socialPresets[socialState.fmt]||socialPresets.feed
  const swatches=[['Fundo',ctx.bg],['Tinta',ctx.ink],['Dobra',ctx.gold]].map(([lbl,hex])=>{
   const rgb=hexToRgb(hex).join(', '),cmyk=hexToCmyk(hex)
   return '<div class="fach-stat orc-swatch"><span class="orc-swatch-dot" style="background:'+esc(hex)+'"></span><span>'+lbl+'<strong>'+esc(hex)+'</strong><small style="display:block;opacity:.75">RGB '+rgb+' · CMYK '+cmyk+'</small></span></div>'
  }).join('')
  const addBtns=allowed.map(c=>'<button type="button" data-add="'+c.id+'">+ '+esc(c.label)+'</button>').join('')+'<button type="button" data-add="livre">+ Item livre</button>'
  const rows=st.items.length?st.items.map((it,idx)=>{
   const u=parseNum(it.unit),sub=u!==null?'R$ '+fmtMoney(normQty(it.qtd)*u):'—'
   return '<div class="fach-card orc-item" data-row="'+it.id+'">'
    +'<div class="orc-head"><strong data-title="'+it.id+'">#'+(idx+1)+' · '+esc(it.label||'Item sem nome')+'</strong><div class="orc-acts">'
    +'<button type="button" data-up="'+idx+'" aria-label="Mover item para cima"'+(idx===0?' disabled':'')+'>↑</button>'
    +'<button type="button" data-dn="'+idx+'" aria-label="Mover item para baixo"'+(idx===st.items.length-1?' disabled':'')+'>↓</button>'
    +'<button type="button" data-dup="'+it.id+'">Duplicar</button>'
    +'<button type="button" data-del="'+it.id+'">Remover</button></div></div>'
    +'<div class="fach-row"><label class="fach-field">Peça<input data-f="label" data-id="'+it.id+'" type="text" maxlength="48" value="'+esc(it.label)+'"></label><label class="fach-field">Especificação / medida<input data-f="spec" data-id="'+it.id+'" type="text" maxlength="72" value="'+esc(it.spec)+'"></label></div>'
    +'<div class="fach-row"><label class="fach-field">Quantidade<input data-f="qtd" data-id="'+it.id+'" type="number" min="1" max="99999" value="'+esc(normQty(it.qtd))+'"></label><label class="fach-field">Valor unitário opcional (R$)<input data-f="unit" data-id="'+it.id+'" type="text" inputmode="decimal" placeholder="Vazio até cotar" value="'+esc(it.unit)+'"></label></div>'
    +'<div class="fach-note">Subtotal estimado: <strong data-sub="'+it.id+'">'+sub+'</strong></div>'
    +'</div>'
  }).join(''):'<p class="fach-note">Nenhum item na lista. Adicione peças no painel ao lado para montar a ficha de orçamento.</p>'
  host.innerHTML='<div class="fach-wrap">'
   +'<section class="fach-card fach-ctrl">'
   +'<div class="fach-grp"><span class="fach-lbl">Adicionar peça · '+esc(ctx.brand)+'</span><div class="fach-pills">'+addBtns+'</div><p class="fach-note">'+(isRose?'Le’Rose Boutique inclui opções de TAGs pendentes de preço e sacolas.':'TAGs pendentes de preço e sacolas são exclusivas da Le’Rose Boutique.')+'</p></div>'
   +'<div class="fach-grp"><span class="fach-lbl">Importar da coleção ativa</span><div class="fach-pills"><button type="button" id="orcFromFach">+ Fachada: '+esc(fp.label)+' ('+fachState.w+' × '+fachState.h+' cm)</button><button type="button" id="orcFromSoc">+ Redes: '+esc(sp.label)+' ('+sp.w+' × '+sp.h+' px)</button></div></div>'
   +'<label class="fach-field">Fornecedor / gráfica (opcional)<input id="orcForn" type="text" maxlength="48" placeholder="Preencha se desejar" value="'+esc(st.fornecedor)+'"></label>'
   +'<label class="fach-field">Prazo informado (opcional)<input id="orcPrazo" type="text" maxlength="36" placeholder="Ex.: dias úteis" value="'+esc(st.prazo)+'"></label>'
   +'<label class="fach-field">Observações de produção (opcional)<input id="orcObs" type="text" maxlength="120" placeholder="Acabamento, papel, instalação..." value="'+esc(st.obs)+'"></label>'
   +'<div class="flex"><button type="button" id="orcPrev">Ver prancha</button><button type="button" class="down" id="orcSvg">Baixar ficha SVG ↓</button><button type="button" id="orcCsv">Baixar CSV ↓</button><button type="button" id="orcTxt">Baixar TXT ↓</button><button type="button" id="orcCopy">Copiar resumo</button><button type="button" id="orcClear"'+(st.items.length?'':' disabled')+'>Limpar</button></div>'
   +'<p class="orc-status" id="orcStatus" aria-live="polite">'+esc(lastMsg)+'</p>'
   +'</section>'
   +'<section class="fach-stage">'
   +'<div class="fach-meta">'
   +'<div class="fach-stat">Marca e assinatura<strong>'+esc(ctx.brand)+' · '+esc(ctx.code)+'</strong></div>'
   +'<div class="fach-stat">Itens na ficha<strong id="orcCount">'+t.count+' ('+t.qty+' un.)</strong></div>'
   +'<div class="fach-stat">Total cotado<strong id="orcTotal">'+esc(fmtTotal(t))+'</strong></div>'
   +'</div>'
   +'<div class="fach-meta">'+swatches+'</div>'
   +'<div class="orc-list">'+rows+'</div>'
   +'<p class="fach-note">A ficha fica salva localmente neste navegador. Valores unitários ficam vazios por padrão; confirme o CMYK em prova de cor.</p>'
   +'</section></div>'
  lastMsg=''
  host.querySelectorAll('button[data-add]').forEach(b=>b.onclick=()=>{
   const key=b.dataset.add,found=allowed.find(c=>c.id===key)
   st.items.push(found?{id:st.nextId++,label:found.label,spec:key==='adesivo'&&stickerSpec.endsWith(ctx.code)?stickerSpec:found.spec,qtd:found.qtd,unit:''}:{id:st.nextId++,label:'',spec:'',qtd:1,unit:''})
   lastMsg='Peça adicionada à ficha.';orcSave();draw()
  })
  host.querySelector('#orcFromFach').onclick=()=>{
   const mat=fachMats[fachState.mat]||fachState.mat,comp=fachComps[fachState.comp]||fachState.comp
   const isRep=/^(serie|xadrez|coroa|galeria)$/.test(fachState.comp)
   st.items.push({id:st.nextId++,label:fp.label,spec:fachState.w+' × '+fachState.h+' cm · '+mat+' · '+comp+(isRep?' · dens. '+Math.round(Number(fachState.dens)||55)+'%':''),qtd:1,unit:''})
   lastMsg='Peça importada de Fachada e painel.';orcSave();draw()
  }
  host.querySelector('#orcFromSoc').onclick=()=>{
   const comp=socialComps[socialState.comp]||socialState.comp
   st.items.push({id:st.nextId++,label:'Arte digital · '+sp.label,spec:sp.w+' × '+sp.h+' px ('+sp.ratio+') · '+comp,qtd:1,unit:''})
   lastMsg='Formato importado de Redes sociais.';orcSave();draw()
  }
  host.querySelectorAll('button[data-up]').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.up;if(i>0){const [m]=st.items.splice(i,1);st.items.splice(i-1,0,m);orcSave();draw()}
  })
  host.querySelectorAll('button[data-dn]').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.dn;if(i<st.items.length-1){const [m]=st.items.splice(i,1);st.items.splice(i+1,0,m);orcSave();draw()}
  })
  host.querySelectorAll('button[data-dup]').forEach(b=>b.onclick=()=>{
   const id=+b.dataset.dup,i=st.items.findIndex(x=>x.id===id)
   if(i>=0){const src=st.items[i];st.items.splice(i+1,0,{id:st.nextId++,label:src.label,spec:src.spec,qtd:normQty(src.qtd),unit:src.unit});lastMsg='Item duplicado.';orcSave();draw()}
  })
  host.querySelectorAll('button[data-del]').forEach(b=>b.onclick=()=>{
   const id=+b.dataset.del;st.items=st.items.filter(it=>it.id!==id);lastMsg='Item removido.';orcSave();draw()
  })
  const clearBtn=host.querySelector('#orcClear'),statusEl=host.querySelector('#orcStatus')
  let clearArm=false,clearTimer=0
  clearBtn.onclick=()=>{
   if(!clearArm){
    clearArm=true;clearBtn.textContent='Confirmar limpar?'
    if(statusEl)statusEl.textContent='Toque novamente para limpar a lista.'
    clearTimer=setTimeout(()=>{clearArm=false;if(clearBtn.isConnected)clearBtn.textContent='Limpar'},3500)
    return
   }
   clearTimeout(clearTimer);st.items=[];lastMsg='Lista limpa.';orcSave();draw()
  }
  host.querySelector('#orcForn').oninput=e=>{st.fornecedor=e.target.value.slice(0,48);orcSave()}
  host.querySelector('#orcPrazo').oninput=e=>{st.prazo=e.target.value.slice(0,36);orcSave()}
  host.querySelector('#orcObs').oninput=e=>{st.obs=e.target.value.slice(0,120);orcSave()}
  const baseName='orcamento-'+slug(ctx.brand)+'-'+slug(ctx.code)
  host.querySelector('#orcPrev').onclick=()=>{const dlg=el('spot');dlg.style.background='#faf8f4';dlg.style.color='#3b1723';dlg.querySelector('div').innerHTML=buildSheetSvg();dlg.showModal()}
  host.querySelector('#orcSvg').onclick=()=>{ctx.save(baseName+'.svg',buildSheetSvg());if(statusEl)statusEl.textContent='Ficha SVG baixada.'}
  host.querySelector('#orcCsv').onclick=()=>{saveCsv(baseName+'.csv',buildCsv());if(statusEl)statusEl.textContent='Planilha CSV baixada.'}
  host.querySelector('#orcTxt').onclick=()=>{saveTxt(baseName+'.txt',buildTxt());if(statusEl)statusEl.textContent='Resumo TXT baixado.'}
  const copyBtn=host.querySelector('#orcCopy')
  copyBtn.onclick=()=>{
   const txt=buildTxt(),done=()=>{copyBtn.textContent='Copiado ✓';if(statusEl)statusEl.textContent='Resumo copiado para a área de transferência.';setTimeout(()=>{if(copyBtn.isConnected)copyBtn.textContent='Copiar resumo'},1800)}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done).catch(()=>{fallbackCopy(txt);done()})}else{fallbackCopy(txt);done()}
  }
  const updateTotals=()=>{
   const nt=totals()
   const cEl=host.querySelector('#orcCount'),tEl=host.querySelector('#orcTotal')
   if(cEl)cEl.textContent=nt.count+' ('+nt.qty+' un.)'
   if(tEl)tEl.textContent=fmtTotal(nt)
  }
  host.querySelectorAll('input[data-f]').forEach(inp=>{
   inp.oninput=()=>{
    const id=+inp.dataset.id,f=inp.dataset.f,idx=st.items.findIndex(x=>x.id===id),it=st.items[idx]
    if(!it)return
    if(f==='qtd'){it.qtd=normQty(inp.value)}
    else if(f==='unit'){it.unit=inp.value.slice(0,18)}
    else{it[f]=inp.value.slice(0,f==='label'?48:72)}
    if(f==='label'){const tl=host.querySelector('[data-title="'+id+'"]');if(tl)tl.textContent='#'+(idx+1)+' · '+(it.label||'Item sem nome')}
    const u=parseNum(it.unit),subEl=host.querySelector('[data-sub="'+id+'"]')
    if(subEl)subEl.textContent=u!==null?'R$ '+fmtMoney(normQty(it.qtd)*u):'—'
    updateTotals();orcSave()
   }
   if(inp.dataset.f==='qtd')inp.onblur=()=>{inp.value=normQty(inp.value)}
  })
 }
 draw()
}
for(const control of [pick,layout,palette])control.onchange=render
colors.forEach(id=>el(id).onchange=()=>{custom=colors.map(k=>el(k).value);palette.value='Personalizada';render()})
render()
})()
