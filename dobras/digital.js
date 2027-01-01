// Identidade digital · estado por estabelecimento, somente nesta sessão.
(()=>{
const records=new Map()
document.addEventListener('paste',e=>{
 const root=document.querySelector('#stage .digi')
 if(root&&!root.contains(e.target)&&e.clipboardData.files.length)root.onpaste?.(e)
})
let view='google'
const formats={google:'Capa do Google',avatar:'Foto de perfil',art:'Capas de divulgação',card:'Cartão digital'}
const looks=['Arco de luz','Margem de seda','Janela dupla']
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
function image(src){
 const im=new Image()
 im.src=src
 return im.decode().then(()=>im)
}
function mark(c,type,base,fold){
 const svg=c.logo(type,base,fold)
 const [, ,w,h]=svg.match(/viewBox="([^"]+)"/)[1].trim().split(/\s+/).map(Number)
 const width=Math.round(1600*Math.min(1,w/h)),height=Math.round(1600*Math.min(1,h/w))
 return image('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg width="'+width+'" height="'+height+'" ')))
}
function fit(g,img,x,y,w,h){
 const z=Math.min(w/img.width,h/img.height)
 g.drawImage(img,x+(w-img.width*z)/2,y+(h-img.height*z)/2,img.width*z,img.height*z)
}
function crop(g,img,s,x,y,w,h){
 const z=Math.max(w/img.width,h/img.height)*s.zoom
 const dx=img.width*z-w,dy=img.height*z-h
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip()
 g.drawImage(img,x-dx*s.x,y-dy*s.y,w+dx,h+dy)
 g.restore()
 return [dx,dy,z]
}
function fabric(g,c,x,y,angle){
 g.save();g.translate(x,y);g.rotate(angle)
 for(let k=0;k<30;k++){
  g.beginPath();g.moveTo(-1100,-120+k*13)
  g.bezierCurveTo(-100,-700+k*20,200,540-k*15,1350,-120+k*9)
  g.lineWidth=k===13?5:1.5;g.strokeStyle=c.gold;g.globalAlpha=k===13?1:.5;g.stroke()
 }
 g.restore()
}
function compose(g,c,photo,s,logo,mode){
 const bg=c.bg,ink=c.ink,gold=c.gold
 g.fillStyle=bg;g.fillRect(0,0,1600,900)
 if(mode===0){
  fabric(g,c,450,850,.13)
  g.fillStyle=gold;g.beginPath();g.arc(1160,442,361,Math.PI,2*Math.PI);g.lineTo(1521,900);g.lineTo(799,900);g.fill()
  g.save();g.beginPath();g.arc(1160,442,348,Math.PI,2*Math.PI);g.lineTo(1508,900);g.lineTo(812,900);g.clip()
  crop(g,photo,s,812,94,696,806);g.restore()
  fit(g,logo,110,160,580,495)
 }else if(mode===1){
  g.fillStyle=ink;g.fillRect(0,0,1600,900)
  fabric(g,c,1370,140,-.35)
  g.save();g.beginPath();g.moveTo(0,0);g.lineTo(880,0);g.bezierCurveTo(580,270,980,700,650,900);g.lineTo(0,900);g.closePath()
  g.clip();crop(g,photo,s,0,0,885,900);g.restore()
  g.strokeStyle=gold;g.lineWidth=5;g.beginPath();g.moveTo(915,-5);g.bezierCurveTo(610,270,1010,700,685,905);g.stroke()
  fit(g,logo,885,270,620,430)
 }else{
  fabric(g,c,1250,900,.34)
  crop(g,photo,s,80,70,480,760)
  g.save();g.beginPath();g.ellipse(770,450,185,300,0,0,Math.PI*2);g.clip()
  crop(g,photo,{...s,zoom:s.zoom*1.75},585,150,370,600);g.restore()
  g.strokeStyle=gold;g.lineWidth=2;g.beginPath();g.ellipse(770,450,196,311,0,0,Math.PI*2);g.stroke()
  fit(g,logo,1015,180,515,490)
 }
}
window.digital=(host,c,choose,openSocial)=>{
 const id=Number(c.code[0])-1
 const handles=['boutiquee_lerose','estudio_isis','studiolindaeleve2024']
 if(!records.has(id))records.set(id,{x:.5,y:[.035,.26,.34][id],zoom:1,ratio:0,guide:false,mode:0,mono:true,invert:false,size:.7,handle:handles[id],line:'Recanto das Emas · Brasília',demo:image(window.sedaSamples[id]),file:null,token:0})
 const s=records.get(id)
 const root=document.createElement('section');root.className='digi';host.append(root)
 const $=sel=>root.querySelector(sel)
 const group=(labels,n)=>labels.map((t,i)=>'<button aria-pressed="'+(n===i)+'">'+t+'</button>').join('')
 const buttons=(key,fn)=>$(key).querySelectorAll('button').forEach((b,i)=>b.onclick=()=>fn(i))
 const range=(field,label,min,max)=>'<label>'+label+'<input type="range" aria-label="'+label+'" data-n="'+field+'" min="'+min+'" max="'+max+'" step=".01" value="'+s[field]+'"></label>'
 const refresh=()=>{if(!root.isConnected)return;root.remove();window.digital(host,c,choose,openSocial)}
 const photo=view==='google'||view==='art',google=view==='google'
 const [W,H]=google?[[1600,900],[1440,1080],[1080,1080]][s.ratio]:view==='art'?[1600,900]:view==='avatar'?[720,720]:[1080,1350]
 const guide=google?'<label><input type="checkbox" id="dGuide" '+(s.guide?'checked':'')+'> Mostrar área central</label>':''
 root.innerHTML=`<div class="dTitle"><div><small>DOBRAS DE SEDA　/　${c.code}</small><h2>Identidade digital</h2></div><div class="dRow dBrands">${group(['Le’Rose','Estúdio Ísis','Linda & Leve'],id)}</div></div>
 <div class="dRow dNav">${group(Object.values(formats),Object.keys(formats).indexOf(view))}<button>Posts e stories ↗</button></div>
 <div class="dGrid"><div class="dProof"><div class="dFrame" style="width:min(100%, ${W}px, ${62*W/H}vh)"><canvas width="${W}" height="${H}" aria-label="Prévia de ${c.brand}"></canvas></div>
 <div class="dMeta"><strong>${c.brand}</strong><span>${W} × ${H} px</span></div>
 <div class="dNote" role="status"></div></div>
 <div class="dEdit"><h3>${formats[view]}</h3>
 ${photo?`<input hidden type="file" accept="image/png,image/jpeg,image/webp" id="dFile">
 <div class="dRow"><button class="dLoad">${s.file?'Trocar foto':'Escolher foto'}</button>${s.file?'<button class="dRemove">Remover</button>':''}</div>
 <small>Arraste um arquivo ou cole uma imagem. Ela fica só nesta sessão.</small>
 ${google?'<div class="dRow dRatio">'+['16:9','4:3','1:1'].map((t,i)=>'<button aria-pressed="'+(i===s.ratio)+'"><canvas width="'+[160,120,90][i]+'" height="90"></canvas>'+t+'</button>').join('')+'</div>': '<div class="dStyles">'+looks.map((t,i)=>'<button aria-pressed="'+(i===s.mode)+'"><canvas width="320" height="180"></canvas>'+t+'</button>').join('')+'</div>'}
 ${range('zoom','Zoom',1,4)}${range('x','Horizontal',0,1)}${range('y','Vertical',0,1)}
 <div class="dRow"><button class="dReset">Centralizar</button>${guide}</div>`:
 view==='avatar'?`<div class="dRow dType">${group(['Monograma','Completa'],s.mono?0:1)}</div>${range('size','Tamanho',.4,.83)}<small>O círculo indica o recorte do perfil e não sai no PNG.</small>`:
 '<label>Instagram<input id="dHandle" maxlength="32"></label><label>Localização ou contato<input id="dLine" maxlength="45"></label>'}
 ${photo?'':'<label><input type="checkbox" id="dInvert" '+(s.invert?'checked':'')+'> Inverter fundo e tinta</label>'}
 <button class="dSave" disabled>Baixar ${google?'foto JPG':'PNG'}</button>
 ${google?'<small>Foto sem texto ou moldura. O Google pode variar o recorte e a imagem de destaque.</small>':view==='art'?'<small>Composições para divulgação e redes sociais.</small>':''}
 </div></div>`
 buttons('.dBrands',i=>{if(i!==id)choose(i)})
 buttons('.dNav',i=>{if(i===4)return openSocial();view=Object.keys(formats)[i];refresh()})
 const canvas=$('.dFrame canvas'),save=$('.dSave'),note=$('.dNote')
 canvas.style.width='100%'
 const g=canvas.getContext('2d')
 const bg=s.invert?c.ink:c.bg,ink=s.invert?c.bg:c.ink
 const assets=google?[]:view==='art'?[mark(c,c.layout,c.ink,c.gold),mark(c,c.layout,c.bg,c.gold)]:[mark(c,view==='avatar'&&s.mono?'simbolo':c.layout,ink,c.gold)]
 const ready=Promise.all([photo?s.file||s.demo:null,...assets])
 let drawing=0,delta=[0,0]
 function draw(){
  if(drawing)return
  drawing=requestAnimationFrame(async()=>{
   drawing=0
   try{
    const [pic,logo,reverse]=await ready
    if(!root.isConnected)return
    let info=''
    if(photo){
     if(google){
      delta=crop(g,pic,s,0,0,W,H)
      root.querySelectorAll('.dRatio canvas').forEach(el=>crop(el.getContext('2d'),pic,s,0,0,el.width,el.height))
      for(const [i,k] of ['x','y'].entries())$('[data-n='+k+']').disabled=delta[i]<.1
      $('.dFrame').classList.toggle('guide',s.guide)
     }else{
      compose(g,c,pic,s,s.mode===1?reverse:logo,s.mode)
      root.querySelectorAll('.dStyles canvas').forEach((el,i)=>{
       const t=el.getContext('2d');t.setTransform(.2,0,0,.2,0,0);compose(t,c,pic,s,i===1?reverse:logo,i)
      })
     }
     info=!s.file?'Foto de referência. Para publicar, use uma foto real e autorizada.':google&&delta[2]>1.01?'Este corte amplia a foto original. Prefira uma imagem maior.':google?'Arraste a foto para ajustar o corte.':'Use os ajustes para posicionar a foto.'
    }else{
     g.fillStyle=bg;g.fillRect(0,0,W,H)
     if(view==='avatar'){
      fit(g,logo,W*(1-s.size)/2,H*(1-s.size)/2,W*s.size,H*s.size)
      $('.dFrame').classList.add('circle')
     }else{
      fabric(g,c,430,120,.1);fabric(g,c,550,1320,-.18)
      fit(g,logo,165,310,750,530)
      g.fillStyle=ink;g.textAlign='center';g.font='48px Georgia'
      g.fillText(s.handle.trim()?'@'+s.handle.trim().replace(/^@/,''):'',540,1000,930)
      g.font='32px Arial';g.fillText(s.line,540,1068,920)
     }
     info=view==='avatar'?'Para Google, Instagram e WhatsApp.':'Para compartilhar em conversas e publicações.'
    }
    note.textContent=info;save.disabled=false; if(photo)save.textContent=s.file?(google?'Baixar foto JPG':'Baixar PNG'):'Baixar estudo · '+(google?'JPG':'PNG')
   }catch{note.textContent='Não foi possível abrir a imagem. Tente outro arquivo.';save.disabled=true}
  })
 }
 root.querySelectorAll('[data-n]').forEach(el=>el.oninput=()=>{s[el.dataset.n]=+el.value;draw()})
 if(photo){
  async function load(file){
   if(!file||!/^image\/(jpeg|webp|png)$/.test(file.type)){note.textContent='Use JPG, PNG ou WebP.';return}
   const url=URL.createObjectURL(file),token=++s.token
   try{
    const pic=await image(url)
    if(token!==s.token||!root.isConnected)return
    s.file=pic;s.zoom=1;s.x=s.y=.5;refresh()
   }catch{note.textContent='Arquivo ilegível. Escolha outra foto.'}
   finally{URL.revokeObjectURL(url)}
  }
  $('.dLoad').onclick=()=>$('#dFile').click()
  $('#dFile').onchange=e=>load(e.target.files[0])
  if(s.file)$('.dRemove').onclick=()=>{s.file=null;s.x=.5;s.y=[.035,.26,.34][id];s.zoom=1;refresh()}
  root.ondragover=e=>e.preventDefault()
  root.ondrop=e=>{e.preventDefault();load(e.dataTransfer.files[0])}
  root.tabIndex=0
  root.onpaste=e=>{if(e.clipboardData.files.length)load(e.clipboardData.files[0])}
  $('.dReset').onclick=()=>{s.x=s.y=.5;s.zoom=1;refresh()}
  if(google){
   buttons('.dRatio',i=>{s.ratio=i;refresh()})
   $('#dGuide').onchange=e=>{s.guide=e.target.checked;draw()}
   let drag
   canvas.style.touchAction='none';canvas.style.cursor='grab'
   canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,s.x,s.y]}
   canvas.onlostpointercapture=()=>drag=null
   canvas.onpointermove=e=>{
    if(!drag)return
    const k=W/canvas.getBoundingClientRect().width
    if(delta[0]>.1)s.x=clamp(drag[2]+(drag[0]-e.clientX)*k/delta[0],0,1)
    if(delta[1]>.1)s.y=clamp(drag[3]+(drag[1]-e.clientY)*k/delta[1],0,1)
    for(const key of ['x','y'])$('[data-n='+key+']').value=s[key]
    draw()
   }
  }else buttons('.dStyles',i=>{s.mode=i;refresh()})
 }else{
  $('#dInvert').onchange=e=>{s.invert=e.target.checked;refresh()}
  if(view==='avatar')buttons('.dType',i=>{s.mono=!i;refresh()})
  else for(const key of ['handle','line']){
   const field=key==='line'?$('#dLine'):$('#dHandle')
   field.value=s[key];field.oninput=()=>{s[key]=field.value;draw()}
  }
 }
 save.onclick=()=>{draw();requestAnimationFrame(()=>requestAnimationFrame(()=>canvas.toBlob(blob=>{
  if(!blob)return
  const a=document.createElement('a');a.href=URL.createObjectURL(blob)
  a.download=[photo&&!s.file?'Estudo':'',c.code,formats[view],view==='art'?looks[s.mode]:'',W+'x'+H].filter(Boolean).join('-')+(google?'.jpg':'.png')
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 },google?'image/jpeg':'image/png',.94)))}
 draw()
}
})()
