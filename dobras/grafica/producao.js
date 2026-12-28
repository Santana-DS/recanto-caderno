window.producaoSeda=function(host,ctx,get){
 const panel=document.createElement('section')
 panel.style.cssText='grid-column:1/-1;min-width:0;width:100%;margin-top:28px'
 host.append(panel)
 const jump=document.createElement('button')
 jump.type='button';jump.className='down';jump.textContent='Acabamentos e orçamento ↓'
 jump.style.cssText='grid-column:1/-1;margin-bottom:18px'
 jump.onclick=()=>panel.scrollIntoView({block:'start'})
 host.prepend(jump)
 const parse=s=>{
  const root=new DOMParser().parseFromString(s,'image/svg+xml').documentElement
  if(root.localName!=='svg'||root.querySelector('parsererror'))throw Error('Confira o SVG da peça.')
  return root
 }
 const colors={gold:'#c39736',copper:'#b6673b',silver:'#929ba4',gloss:'#8cb8c1'}
 const names={plain:'Sem acabamento',gold:'Hot stamping ouro',silver:'Hot stamping prata',copper:'Hot stamping cobre',gloss:'Verniz localizado'}
 const art=()=>{
  const d=get(),root=parse(d.front)
  const areas={fold:'Dobra champagne',main:'Cor principal do símbolo',symbol:'Símbolo completo',name:'Nome',full:'Assinatura completa'}
  const selected=Array.from(root.querySelectorAll('path[data-seda]')).filter(p=>!p.closest('[opacity]')||Number(p.closest('[opacity]').getAttribute('opacity'))===1)
  const trims=[...root.querySelectorAll('path[stroke],rect[stroke],line[stroke]')].filter(p=>{
   const stroke=p.getAttribute('stroke')
   return !p.closest('defs')&&(stroke.toLowerCase()===ctx.gold.toLowerCase()||/^url\(#[^)]*(gold|foil)\)/i.test(stroke))
  })
  if(trims.length)areas.trim='Filetes e ornamentos champagne'
  for(const [key,layers] of Object.entries({fold:[1],main:[0],symbol:[0,1],name:[2,3],full:[0,1,2,3]})){
   if(!selected.some(n=>layers.includes(+n.getAttribute('data-seda'))))delete areas[key]
  }
  const series={'Cartão':'cartoes','Etiqueta':'etiquetas','Sacola':'sacolas'}[d.kind]
  const details=window.sedaDetalhes?.[series]?.[d.modeloId]||[]
  const extra={}
  details.forEach((item,i)=>extra['detail'+i]='Especial · '+item.nome)
  Object.assign(areas,extra)
  return {...d,details,brand:ctx.brand,code:ctx.code,root,areas,selected,trims}
 }
 const draw=(d,o)=>{
  if(o.finish==='plain')return {proof:d.front,mask:''}
  if(/^detail[01]$/.test(o.area)){
   const item=d.details[Number(o.area.slice(-1))]
   const r=d.root,box=r.viewBox.baseVal
   const accent=r.ownerDocument.createElementNS(r.namespaceURI,'path')
   accent.setAttribute('d',box.width>box.height?item.H:item.V)
   if(d.kind==='Sacola')accent.setAttribute('transform','scale('+box.width/250+' '+box.height/300+')')
   if(item.peso){
    accent.setAttribute('fill','none')
    accent.setAttribute('stroke-linecap','round')
    accent.setAttribute('stroke-linejoin','round')
    accent.setAttribute('stroke-width',item.peso)
   }else accent.setAttribute('fill-rule','evenodd')
   const attr=item.peso?'stroke':'fill'
   accent.setAttribute(attr,colors[o.finish])
   r.append(accent)
   const proof=r.outerHTML
   const plate=r.cloneNode(false)
   accent.setAttribute(attr,'#000000')
   plate.append(accent)
   return {proof,mask:plate.outerHTML}
  }
  const trim=o.area==='trim',attr=trim?'stroke':'fill'
  const list=trim?d.trims:d.selected.filter(p=>({fold:[1],main:[0],symbol:[0,1],name:[2,3],full:[0,1,2,3]})[o.area]?.includes(Number(p.getAttribute('data-seda'))))
  if(!list.length)throw Error('Selecione outra área para esta peça.')
  for(const p of list){
   p.setAttribute('data-spot','1')
   p.setAttribute(attr,colors[o.finish])
   p.removeAttribute('opacity');p.removeAttribute(attr+'-opacity')
  }
  const proof=d.root.outerHTML
  const mask=d.root.cloneNode(true)
  function cleanSubpaths(dStr,code,seda,apply){
   const tk=String(dStr||'').match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g)
   if(!tk||!tk.length)return {d:dStr,total:0,detected:0,removed:0,specks:0,hairlines:0}
   const arity={M:2,m:2,L:2,l:2,H:1,h:1,V:1,v:1,C:6,c:6,S:4,s:4,Q:4,q:4,T:2,t:2,A:7,a:7,Z:0,z:0}
   const subs=[]
   let i=0,cmd='',cx=0,cy=0,sx=0,sy=0,cur=null
   const addPt=(x,y)=>{
    if(!cur)return
    if(x<cur.minX)cur.minX=x;if(x>cur.maxX)cur.maxX=x
    if(y<cur.minY)cur.minY=y;if(y>cur.maxY)cur.maxY=y
   }
   while(i<tk.length){
    if(/[a-zA-Z]/.test(tk[i]))cmd=tk[i++]
    const n=arity[cmd]
    if(n===undefined)return {d:dStr,total:0,detected:0,removed:0,specks:0,hairlines:0}
    if(n===0){if(cur)cur.out.push(cmd);cx=sx;cy=sy;continue}
    let firstPair=true
    while(i<tk.length&&!/[a-zA-Z]/.test(tk[i])){
     if(i+n>tk.length)return {d:dStr,total:0,detected:0,removed:0,specks:0,hairlines:0}
     const vals=[]
     for(let k=0;k<n;k++)vals.push(Number(tk[i++]))
     if(vals.some(Number.isNaN))return {d:dStr,total:0,detected:0,removed:0,specks:0,hairlines:0}
     const rel=cmd===cmd.toLowerCase()
     if(cmd==='M'||cmd==='m'){
      const nx=rel?cx+vals[0]:vals[0],ny=rel?cy+vals[1]:vals[1]
      if(firstPair){
       cur={out:['M',nx,ny],minX:nx,maxX:nx,minY:ny,maxY:ny}
       subs.push(cur);sx=nx;sy=ny;cx=nx;cy=ny;firstPair=false
      }else{
       cur.out.push(rel?'l':'L',vals[0],vals[1]);cx=nx;cy=ny;addPt(cx,cy)
      }
     }else{
      if(!cur){cur={out:['M',cx,cy],minX:cx,maxX:cx,minY:cy,maxY:cy};subs.push(cur)}
      cur.out.push(cmd,...vals)
      if(cmd==='H'||cmd==='h'){cx=rel?cx+vals[0]:vals[0];addPt(cx,cy)}
      else if(cmd==='V'||cmd==='v'){cy=rel?cy+vals[0]:vals[0];addPt(cx,cy)}
      else if(cmd==='A'||cmd==='a'){cx=rel?cx+vals[5]:vals[5];cy=rel?cy+vals[6]:vals[6];addPt(cx,cy)}
      else{
       for(let k=0;k<n;k+=2)addPt(rel?cx+vals[k]:vals[k],rel?cy+vals[k+1]:vals[k+1])
       cx=rel?cx+vals[n-2]:vals[n-2];cy=rel?cy+vals[n-1]:vals[n-1]
      }
     }
    }
   }
   if(subs.length<=1)return {d:dStr,total:subs.length,detected:0,removed:0,specks:0,hairlines:0}
   let gMinX=Infinity,gMaxX=-Infinity,gMinY=Infinity,gMaxY=-Infinity,maxArea=0
   for(const s of subs){
    s.w=Math.max(0,s.maxX-s.minX);s.h=Math.max(0,s.maxY-s.minY);s.area=s.w*s.h
    if(s.minX<gMinX)gMinX=s.minX;if(s.maxX>gMaxX)gMaxX=s.maxX
    if(s.minY<gMinY)gMinY=s.minY;if(s.maxY>gMaxY)gMaxY=s.maxY
    if(s.area>maxArea)maxArea=s.area
   }
   const isSymbol=seda===0||seda===1
   if(!isSymbol)return {d:dStr,total:subs.length,detected:0,removed:0,specks:0,hairlines:0}
   const gMax=Math.max(gMaxX-gMinX,gMaxY-gMinY,1),ref=Math.sqrt(maxArea)
   const is1AFold=code==='1A'&&seda===1&&subs.length>=20&&maxArea>0
   let specks=0,hairlines=0
   const kept=[]
   for(let a=0;a<subs.length;a++){
    const s=subs[a]
    const sMax=Math.max(s.w,s.h),sMin=Math.min(s.w,s.h)
    const degen=sMax<gMax*0.002
    if(is1AFold){
     const isHair=!degen&&sMin<ref*0.06&&sMax>=ref*0.12
     const isSpeck=degen||(!isHair&&(sMin<ref*0.10||sMax<ref*0.22||s.area<maxArea*0.035))
     if(isSpeck)specks++
     else if(isHair)hairlines++
     else kept.push(s)
    }else{
     if(degen)specks++
     else kept.push(s)
    }
   }
   const detected=specks+hairlines
   const canApply=apply&&detected>0&&kept.length>0
   return {d:canApply?kept.map(s=>s.out.join(' ')).join(' '):dStr,total:subs.length,detected,removed:canApply?detected:0,specks,hairlines}
  }
  const maskInfo={cleaned:Boolean(o.cleanMask),detected:0,removed:0,specks:0,hairlines:0}
  for(const n of [...mask.querySelectorAll('*')].reverse()){
   if(n.closest('defs'))continue
   if(n.hasAttribute('data-spot')){
    n.setAttribute(attr,'#000000');n.setAttribute(trim?'fill':'stroke','none')
    n.removeAttribute('opacity');n.removeAttribute('fill-opacity');n.removeAttribute('stroke-opacity');n.removeAttribute('filter')
    if(!trim){n.removeAttribute('stroke-width');n.removeAttribute('stroke-dasharray')}
    if(!trim&&n.tagName.toLowerCase()==='path'){
     const rawSeda=n.getAttribute('data-seda')
     if(rawSeda!==null&&rawSeda.trim()!==''){
      const seda=Number(n.getAttribute('data-seda'))
      const res=cleanSubpaths(n.getAttribute('d'),ctx.ref||d.code,seda,Boolean(o.cleanMask))
      if(res.removed>0)n.setAttribute('d',res.d)
      maskInfo.detected+=res.detected;maskInfo.removed+=res.removed;maskInfo.specks+=res.specks;maskInfo.hairlines+=res.hairlines
     }
    }
   }else if(!n.querySelector('[data-spot]'))n.remove()
   else{n.removeAttribute('opacity');n.removeAttribute('fill-opacity');n.removeAttribute('stroke-opacity');n.removeAttribute('filter')}
  }
  mask.querySelectorAll('[data-spot]').forEach(n=>n.removeAttribute('data-spot'))
  mask.querySelectorAll('linearGradient,radialGradient,pattern,filter').forEach(n=>n.remove())
  return {proof,mask:mask.outerHTML,maskInfo}
 }
 async function download(o,zip){
  const d=art(),{proof,mask}=draw(d,o)
  const qty=Number(o.qty)
  if(!Number.isInteger(qty)||qty<1||qty>1000000)throw Error('Tiragem inválida')
  const files={Frente:d.front,...d.files}
  if(o.finish!=='plain'&&!mask)throw Error('Confira a área escolhida antes de baixar.')
  for(const source of Object.values(files))parse(source)
  if(mask){files.Prova=proof;files.Mascara=mask}
  const rows=[['Modelo',d.model+' · '+d.code],['Formato',d.size],['Papel e gramatura',o.paper.trim()||d.stock]]
  if(d.handle)rows.push(['Alça',d.handle])
  if(d.kind==='Etiqueta')rows.push(['Furo','Referência de 2,8 mm. Confirmar cordão e faca.'])
  rows.push(['Acabamento',names[o.finish]+(mask?' · Frente · '+d.areas[o.area]:'')])
  if(mask&&o.area.startsWith('detail'))rows.push(['Ornamento','Aplicar somente pela máscara, sem imprimir o ornamento na base.'])
  if(mask)rows.push(['Máscara','Preto = aplicação. Arte de base mantida. Validar reserva, espessuras e registro. '+(o.finish==='gloss'?'Azul na prova simula o brilho.':'Cor metalizada ilustrativa.')])
  rows.push(['Conferência','SVG RGB sem sangria adicional. Validar gabarito e fontes antes da produção.'])
  if(files.CorteVerso)rows.push(['Corte em viés','CorteVerso.svg espelha o corte frontal. Conferir registro e sentido de virada.'])
  if(o.notes.trim())rows.push(['Observações',o.notes.trim().replace(/\s+/g,' ')])
  const request='Cotar valor unitário, total, frete, prazo e prova. Separar custos de faca e clichê quando houver.'
  const amount=qty.toLocaleString('pt-BR')+' un.',product=d.kind+' · Dobras de Seda',stamp=new Date().toLocaleDateString('pt-BR')
  const titles=['Ficha.pdf','Pedido.txt',...Object.keys(files).map(x=>x+'.svg')]
  const figures=Object.entries(files).map(([key,s])=>[key+'.svg',s])
  const pdf=await quotePDF({brand:d.brand,product,amount,stamp,rows,request,figures,files:titles})
  const text=[stamp,d.brand,product,amount,...rows.map(r=>r.join(' — ')),request,...titles,'Somente orçamento. Produção sujeita à aprovação da prova.'].join('\n')
  const blob=zip?zipEntries(titles,[pdf,...['\uFEFF'+text,...Object.values(files)].map(x=>new TextEncoder().encode(x))]):new Blob([pdf],{type:'application/pdf'})
  const a=document.createElement('a');a.download='Seda-'+ctx.code+'-'+d.kind+'-'+String(d.modeloId||'modelo').replace(/[^a-zA-Z0-9_-]/g,'')+'-'+o.finish+(zip?'.zip':'.pdf')
  a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),8000)
 }
 const refresh=window.painelSeda(panel,art,o=>draw(art(),o),download)
 const note=document.createElement('p')
 note.textContent='A simulação de acabamento aparece na prova abaixo. A máscara é aplicada na frente, sobre a arte de base. Para a gráfica, use o pacote ZIP. Os downloads do editor não incluem a máscara.'
 panel.prepend(note)
 return ()=>{if(host.isConnected)refresh()}
}
