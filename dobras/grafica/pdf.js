function pdfDocument(objects){
 let pdf='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n',offsets=''
 objects.forEach((body,i)=>{
  offsets+=String(pdf.length).padStart(10,'0')+' 00000 n \n'
  pdf+=(i+1)+' 0 obj\n'+body+'\nendobj\n'
 })
 const pos=pdf.length
 pdf+='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n'+offsets+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+pos+'\n%%EOF\n'
 return Uint8Array.from(pdf,c=>c.charCodeAt(0))
}
async function quoteImage([title,svg]){
 const view=svg.match(/viewBox=["']([^"']+)/)
 if(!view)throw Error('Sem dimensões para o anexo '+title)
 const [,,w,h]=view[1].trim().split(/[\s,]+/).map(Number)
 if(!(w>0&&h>0))throw Error('Dimensões inválidas em '+title)
 const scale=1280/Math.max(w,h)
 const canvas=document.createElement('canvas')
 canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)
 const source=svg.replace(/<svg\b[^>]*>/,tag=>tag.replace(/\s(?:width|height)="[^"]*"/g,'').replace('>', ' width="'+canvas.width+'" height="'+canvas.height+'">'))
 const url=URL.createObjectURL(new Blob([source],{type:'image/svg+xml'}))
 try{
  const img=new Image()
  img.src=url
  await img.decode()
  const ctx=canvas.getContext('2d'),mono=/m[áa]scara/i.test(title)
  ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.imageSmoothingEnabled=!mono
  ctx.drawImage(img,0,0,canvas.width,canvas.height)
  if(mono){
   const data=ctx.getImageData(0,0,canvas.width,canvas.height).data
   const row=Math.ceil(canvas.width/8),chunks=[]
   for(let y=0;y<canvas.height;y++){
    let line=''
    for(let bx=0;bx<row;bx++){
     let byte=0
     for(let b=0;b<8;b++){
      const x=bx*8+b
      let bit=1
      if(x<canvas.width){
       const o=(y*canvas.width+x)*4
       bit=(data[o]+data[o+1]+data[o+2])<384?0:1
      }
      byte=(byte<<1)|bit
     }
     line+=String.fromCharCode(byte)
    }
    chunks.push(line)
   }
   return {title,w:canvas.width,h:canvas.height,mono:true,bytes:chunks.join('')}
  }
  return {title,w:canvas.width,h:canvas.height,bytes:atob(canvas.toDataURL('image/jpeg',.94).split(',')[1])}
 }finally{URL.revokeObjectURL(url)}
}
async function quotePDF(order){
 const figures=[]
 for(const item of order.figures)figures.push(await quoteImage(item))

 const measure=document.createElement('canvas').getContext('2d')
 const textWidth=(s,f,z)=>{measure.font=z+'px Arial';return measure.measureText(s).width}
 const pages=[],wine='#691630',ink='#34272b',muted='#675358'
 let y,ops
 function line(t,x,y,z=11,c=ink,font='Arial'){
  const str=Array.from(String(t).replace(/[‘’]/g,"'").replace(/[–—]/g,'-'),ch=>ch.charCodeAt(0)>255?'3f':ch.charCodeAt(0).toString(16).padStart(2,'0')).join('')
  ops+='BT /F1 '+z+' Tf '+[1,3,5].map(i=> (parseInt(c.slice(i,i+2),16)/255).toFixed(3)).join(' ')+' rg 1 0 0 -1 '+x+' '+y+' Tm <'+str+'> Tj ET\n'
 }
 function band(x,y,w,h,rgb){ops+=rgb+' rg '+x+' '+y+' '+w+' '+h+' re f\n'}
 function wrap(s,width,z){
  const rows=[]
  let part=''
  for(const word of s.split(' ')){
   if(part&&textWidth(part+' '+word,'Arial',z)>width){rows.push(part);part=''}
   if(part)part+=' '
   for(const ch of word){
    if(textWidth(part+ch,'Arial',z)>width){rows.push(part);part=''}
    part+=ch
   }
  }
  if(part)rows.push(part)
  return rows
 }
 function begin(){
  ops='q 1 0 0 -1 0 842 cm\n'
  band(0,0,595,7,'.41 .09 .19')
  line('SOLICITAÇÃO DE ORÇAMENTO',40,44,10,wine)
  line(order.stamp,494,44,10,muted)
  line(order.brand,40,86,26,wine,'Georgia')
  line(order.product,40,109,12,muted)
  line('TIRAGEM',376,78,9,muted)
  const size=Math.min(17,176/textWidth(order.amount,'Arial',1))
  line(order.amount,376,105,size,wine)
  y=135
 }
 function end(){
  band(40,787,515,1,'.8 .71 .68')
  line('Apenas para orçamento. Produção sujeita à aprovação da prova.',40,811,10,wine)
  line(String(pages.length+1),544,811,10,muted)
  pages.push(ops+'Q\n')
 }
 begin()
 for(const [label,value] of [...order.rows,['Proposta',order.request],['Arquivos',order.files.join('  /  ')]]){
  const z=label==='Arquivos'?9.5:10.8,lines=wrap(value,383,z),h=lines.length*14+14
  if(y+h>777){end();begin()}
  band(40,y,515,.55,'.84 .77 .74')
  line(label,40,y+17,10,wine)
  lines.forEach((t,n)=>line(t,171,y+17+n*14,z,ink))
  y+=h
 }
 end()
 const startImage=3+2*(pages.length+Math.ceil(figures.length/4))
 const refs=figures.map((_,i)=>'/Fig'+i+' '+(startImage+i)+' 0 R').join(' ')
 for(let offset=0;offset<figures.length;offset+=4){
  begin()
  line('ANEXO VISUAL    /    Sem escala. Conferir medidas na ficha.',40,145,11,wine)
  const count=Math.min(4,figures.length-offset),columns=count>2?2:1
  for(let j=0;j<count;j++){
   const n=offset+j,f=figures[n],x=40+(j%columns)*265,top=166+Math.floor(j/columns)*302
   const width=columns===2?250:515,fit=Math.min((width-16)/f.w,234/f.h),w=f.w*fit,h=f.h*fit
   line(f.title,x,top+12,10,wine)
   band(x,top+23,width,252,'.94 .93 .91')
   ops+='q '+w+' 0 0 '+(-h)+' '+(x+(width-w)/2)+' '+(top+149+h/2)+' cm /Fig'+n+' Do Q\n'
  }
  end()
 }
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*2)+' 0 R').join(' ')+'] >>']
 for(const page of pages){
  objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >> >> /XObject << '+refs+' >> >> /Contents '+(objects.length+2)+' 0 R >>','<< /Length '+page.length+' >>\nstream\n'+page+'endstream')
 }
 for(const f of figures)objects.push(f.mono
  ?'<< /Type /XObject /Subtype /Image /Width '+f.w+' /Height '+f.h+' /ColorSpace /DeviceGray /BitsPerComponent 1 /Length '+f.bytes.length+' >>\nstream\n'+f.bytes+'\nendstream'
  :'<< /Type /XObject /Subtype /Image /Width '+f.w+' /Height '+f.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+f.bytes.length+' >>\nstream\n'+f.bytes+'\nendstream')
 return pdfDocument(objects)
}
// ZIP sem compressão, nomes ASCII e conteúdo UTF-8. Funciona localmente sem servidor.
function zipEntries(files,items){
 const enc=new TextEncoder()
 const body=[],directory=[]
 let offset=0,length=0
 const word=n=>[n&255,n>>>8&255],long=n=>[...word(n),...word(n>>>16)]
 const now=new Date(),day=(now.getFullYear()-1980)*512+(now.getMonth()+1)*32+now.getDate(),time=now.getHours()*2048+now.getMinutes()*32+(now.getSeconds()>>1)
 items.forEach((data,i)=>{
  const name=enc.encode(files[i])
  let crc=-1
  for(const byte of data){
   crc^=byte
   for(let n=0;n<8;n++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
  }
  const meta=[...word(20),...word(0),...word(0),...word(time),...word(day),...long(~crc),...long(data.length),...long(data.length),...word(name.length),...word(0)]
  const header=Uint8Array.from([80,75,3,4,...meta,...name])
  const entry=Uint8Array.from([80,75,1,2,...word(20),...meta,...word(0),...word(0),...word(0),...long(0),...long(offset),...name])
  body.push(header,data);directory.push(entry)
  offset+=header.length+data.length;length+=entry.length
 })
 const last=Uint8Array.from([80,75,5,6,0,0,0,0,...word(items.length),...word(items.length),...long(length),...long(offset),0,0])
 return new Blob([...body,...directory,last],{type:'application/zip'})
}
