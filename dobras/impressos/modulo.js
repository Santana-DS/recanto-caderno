const impSeda = new Map();
window.impressos = (host,ctx)=>{ if(!impSeda.has(ctx.brand)){let mod;
(function () {
  'use strict';

  /* =========================================================================
   * Coleção Dobras de Seda · Módulo Impressos
   * Cartões multifuncionais (todas as marcas) e Etiquetas (exclusivo Le'Rose)
   * Contrato: window.impressos = function(host, ctx) { ... }
   * ========================================================================= */

  var uidCounter = 0;
  function nextUid(prefix) {
    uidCounter += 1;
    return 'imp_' + (prefix || 'u') + '_' + uidCounter;
  }

  /* Estado persistente entre trocas de modelos e atualizações globais */
  var state = {
    piece: location.hash==='#tags'?'etiqueta':'cartao',       // 'cartao' | 'etiqueta'
    cardModel: 'plissado', // 'plissado' | 'atelier' | 'selo'
    tagModel: location.hash==='#tags'?'vinco':'gota',      // 'gota' | 'arco' | 'fitadupla'
    viewMode: 'par',       // 'par' | 'frente' | 'verso'
    cardTone: 'claro',     // 'claro' | 'tinto'
    card: {
      titulo: '',
      linha1: '',
      linha2: '',
      linha3: '',
      nota: '',
      pautas: true
    },
    tag: {
      preco: '',
      tamanho: '',
      referencia: '',
      nota: ''
    },
    qr: {
      dataUrl: '',
      fileName: '',
      onCard: true,
      onTag: true
    }
  };

  var CARD_MODELS = [
    {id:'portico',nome:'Pórtico',desc:'Facetas e filetes de ouro'},
    {id:'vies',nome:'Viés',desc:'Dois planos e uma dobra diagonal'},
    {id:'mare',nome:'Maré',desc:'Curvas de seda e verso em duas áreas'},
    {
      id: 'plissado',
      nome: 'Plissado de Seda',
      desc: 'Ondas translúcidas e fio dourado contínuo'
    },
    {
      id: 'atelier',
      nome: 'Atelier Editorial',
      desc: 'Moldura arquitetônica e filigrana de estúdio'
    },
    {
      id: 'selo',
      nome: 'Selo & Fita',
      desc: 'Faixa acetinada com medalhão em marca-d’água'
    }
  ];

  const couture={
    vinco:{nome:'Vinco de Seda',desc:'Corte reto · dobra ilustrada',path:'M0 0H500V900H0Z'},
    barra:{nome:'Barra em Viés',desc:'Recorte diagonal · assinatura lateral',path:'M0 0H500V755L0 900Z'},
    lapela:{nome:'Lapela',desc:'Gola de alfaiataria · ponta central',path:'M0 0H500V764L250 900L0 764Z'},
    parfum:{nome:'Parfum',desc:'Ombros curvos · rótulo de perfumaria',path:'M155 0H345V99C345 168 500 132 500 263V848Q500 900 448 900H52Q0 900 0 848V263C0 132 155 168 155 99Z'}
  }
  function coutureTag(ctx,id,back){
    const p=getPalette(ctx),t=state.tag,uid=nextUid('couture')
    const {ink,bg,gold}=p,v=id==='vinco',a=id==='barra',l=id==='lapela',f=id==='parfum'
    const shape=back&&a?'M0 0H500V900L0 755Z':couture[id].path
    const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
    const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
    const line=(d,c=gold,t=4)=>`<path d="${d}" stroke="${c}" stroke-width="${t}" fill="none"/>`
    const jewel=(x,y,r=12)=>path('M'+x+' '+(y-r)+'l'+r*.65+' '+r+' -'+r*.65+' '+r+' -'+r*.65+' -'+r+'Z',gold)
    const logo=(type,x,y,w,h,color=ink)=>embedLogo(ctx,type,x,y,w,h,color,gold)
    const qr=state.qr.onTag&&state.qr.dataUrl
    const ref=String(t.referencia||'').trim(),price=String(t.preco||'').trim(),size=String(t.tamanho||'').trim()
    const light=luminance(bg)>.62?bg:'#fffaf0',dark=luminance(ink)<.32?ink:'#4b1525'
    const label=(txt,x,y,font,limit,c=dark,family='Arial',sp=0)=>{
      const g=document.createElement('canvas').getContext('2d')
      g.font=font+'px '+family
      const attr=g.measureText(txt).width+sp*txt.length>limit?' textLength="'+limit+'" lengthAdjust="spacingAndGlyphs"':''
      return `<text x="${x}" y="${y}" font-family="${family}" font-size="${font}" letter-spacing="${sp}" fill="${c}" text-anchor="middle"${attr}>${escSvg(txt)}</text>`
    }
    let body=''
    if(!back){
      body+=rect(0,0,500,900,a||f?ink:bg)
      if(v){
        body+=path('M0 749L500 594V900H0Z',p.softTint)+path('M0 749L500 594L500 680Z',p.silkMid)
        body+=line('M250 102V214 M45 761L455 634')+jewel(250,222)
        body+=logo('vertical',88,257,324,329)
        body+=line('M197 819H232 M268 819H303')+jewel(250,819,15)
      }else if(a){
        body+=path('M0 0H127L0 690Z',p.inkDeep)+path('M0 735L500 587V755L0 900Z',p.inkLight)
        body+=line('M45 784L455 665 M45 805L455 686 M427 55V563')+jewel(427,577)
        body+=logo('simbolo',48,206,273,274,bg)
        body+='<g transform="translate(323 608) rotate(-90)">'+logo('nome',0,0,462,83,bg)+'</g>'
      }else if(l){
        body+=path('M0 0H500V171L250 276L0 171Z',ink)+path('M0 0H125L250 276L0 99Z M500 0H375L250 276L500 99Z',p.inkLight)
        body+=path('M0 151L104 107L250 276L0 192Z M500 151L396 107L250 276L500 192Z',p.inkDeep)
        body+=line('M44 178L250 275L456 178 M46 735L250 846L454 735')+jewel(250,769,19)
        body+=logo('vertical',84,322,332,358)
      }else{
        body+=line('M180 117H320 M180 131H320 M38 337V825Q38 860 73 860H427Q462 860 462 825V337')
        body+=path('M40 337Q250 109 460 337V697Q250 858 40 697Z',bg)
        body+=line('M57 345Q250 140 443 345V689Q250 833 57 689Z')
        body+=jewel(250,284,13)+logo('vertical',92,322,316,365)+jewel(250,710)
      }
    }else{
      const top=f?229:158
      body+=rect(0,0,500,900,v||l?ink:light)
      if(v||l)body+=rect(31,top-26,438,l?590:686,light,l?15:0)
      if(a)body+=path('M0 715L500 860V910H0Z',ink)+line('M40 706L460 828')
      if(l)body+=line('M83 746L250 835L417 746')+jewel(250,779)
      if(f)body+=line('M180 117H320 M180 131H320 M54 823H446')
      body+=logo('nome',116,top,268,86,dark)
      const split=top+138
      body+=line('M62 '+(split-25)+'H438 M62 '+(split+105)+'H438 M303 '+(split-25)+'v130',gold,2)
      body+=label('PREÇO',182,split+10,21,212,dark,'Arial',3)+label('TAMANHO',373,split+10,21,122,dark,'Arial',.6)
      if(price)body+=label(price,182,split+76,43,213,dark,'Georgia')
      else body+=line('M80 '+(split+79)+'h206',dark,1.5)
      if(size)body+=label(size,373,split+76,40,115,dark,'Georgia')
      else body+=line('M321 '+(split+79)+'h103',dark,1.5)
      if(ref)body+=label('REF.  '+ref,250,split+149,23,365,dark,'Arial',1)
      const yy=split+(ref?175:133),cx=qr?(a?352:150):250
      if(qr)body+=renderQrFrame(a?60:240,yy,200,p,qr,dark)
      const notes=wrapLines(t.nota,qr?14:30,qr?4:3)
      if(notes.length)notes.forEach((str,k)=>body+=label(str,cx,yy+102+(k-(notes.length-1)/2)*29,22,qr?156:370,dark,'Georgia'))
      else body+=logo('simbolo',cx-60,yy+36,120,120,dark)
      if(v)body+=line('M80 777H224 M276 777H420')+jewel(250,777)
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="50mm" height="90mm" viewBox="0 0 500 900"><defs><clipPath id="${uid}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${uid})">${body}${renderEyelet(250,70,p)}</g></svg>`
  }
  var TAG_MODELS = [
    ...Object.entries(couture).map(([id,{nome,desc}])=>({id,nome,desc})),
    {
      id: 'gota',
      nome: 'Gota de Seda',
      desc: 'Corte chanfrado clássico e véu ondulado'
    },
    {
      id: 'arco',
      nome: 'Arco Atelier',
      desc: 'Silhueta em portal com duplo filete dourado'
    },
    {
      id: 'fitadupla',
      nome: 'Fita Dupla',
      desc: 'Formato esguio com barra contrastante e pesponto'
    }
  ];

  /* -------------------------------------------------------------------------
   * Utilitários de texto, cor e segurança
   * ------------------------------------------------------------------------- */

  function escSvg(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isBoutiqueCtx(ctx) {
    var code = String((ctx && ctx.code) || '');
    var brand = String((ctx && ctx.brand) || '');
    return /^1/i.test(code) || /rose/i.test(brand);
  }

  function sanitizeHex(hex, fallback) {
    var s = String(hex || '').trim();
    if (/^#[0-9a-fA-F]{6}$/.test(s)) return s;
    if (/^#[0-9a-fA-F]{3}$/.test(s)) {
      return '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
    }
    return fallback;
  }

  function hexToRgb(hex) {
    var h = sanitizeHex(hex, '#222222').slice(1);
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    function c(v) {
      var n = Math.max(0, Math.min(255, Math.round(v)));
      return (n < 16 ? '0' : '') + n.toString(16);
    }
    return '#' + c(r) + c(g) + c(b);
  }

  function mixHex(hexA, hexB, weightB) {
    var a = hexToRgb(hexA);
    var b = hexToRgb(hexB);
    var t = Math.max(0, Math.min(1, weightB));
    return rgbToHex(
      a.r + (b.r - a.r) * t,
      a.g + (b.g - a.g) * t,
      a.b + (b.b - a.b) * t
    );
  }

  function hexAlpha(hex, alpha) {
    var c = hexToRgb(hex);
    return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
  }

  function luminance(hex) {
    var c = hexToRgb(hex);
    function ch(v) {
      var s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    }
    return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
  }

  function getPalette(ctx) {
    var bg = sanitizeHex(ctx && ctx.bg, '#ffffff');
    var ink = sanitizeHex(ctx && ctx.ink, '#771122');
    var gold = sanitizeHex(ctx && ctx.gold, '#ceaa77');
    var bgIsDark = luminance(bg) < 0.35;
    return {
      bg: bg,
      ink: ink,
      gold: gold,
      bgIsDark: bgIsDark,
      softTint: mixHex(bg, ink, 0.06),
      silkMid: mixHex(bg, ink, 0.14),
      goldSoft: mixHex(bg, gold, 0.22),
      goldPale: mixHex(bg, gold, 0.11),
      inkDeep: mixHex(ink, '#000000', 0.22),
      inkLight: mixHex(ink, bg, 0.22),
      muted: mixHex(ink, bg, 0.42),
      hairline: mixHex(bg, gold, 0.55)
    };
  }

  function slugFile(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'impresso';
  }

  function wrapLines(text, maxChars, maxLines) {
    var clean = String(text || '').trim().replace(/\s+/g, ' ');
    if (!clean) return [];
    var words = clean.split(' ');
    var lines = [];
    var cur = '';
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (!cur) {
        cur = w;
      } else if ((cur + ' ' + w).length <= maxChars) {
        cur += ' ' + w;
      } else {
        lines.push(cur);
        cur = w;
        if (lines.length >= maxLines - 1) break;
      }
    }
    if (cur && lines.length < maxLines) {
      if (lines.length === maxLines - 1 && i < words.length - 1) {
        cur = cur.slice(0, Math.max(1, maxChars - 1)) + '…';
      }
      lines.push(cur);
    }
    return lines;
  }

  function embedLogo(ctx, tipo, x, y, w, h, corPrincipal, corDobra, opacity) {
    if (!ctx || typeof ctx.logo !== 'function') return '';
    var raw = '';
    try {
      raw = ctx.logo(tipo, corPrincipal, corDobra) || '';
    } catch (e) {
      return '';
    }
    if (!raw) return '';
    var op = (typeof opacity === 'number' && opacity < 1) ? ' opacity="' + opacity + '"' : '';
    return '<g' + op + '><svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" overflow="visible">' + raw + '</svg></g>';
  }

  function renderQrFrame(x, y, size, pal, dataUrl, inkColor) {
    if (!dataUrl) return '';
    var c = Math.round(size * 0.14);
    var pad = Math.round(size * 0.08);
    var inner = size - pad * 2;
    var safeUrl = escSvg(dataUrl);
    return (
      '<g>' +
        '<rect x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" rx="8" fill="#ffffff" stroke="' + pal.gold + '" stroke-width="1.2" stroke-opacity="0.7"/>' +
        '<path d="M ' + (x + 2) + ' ' + (y + c) + ' L ' + (x + 2) + ' ' + (y + 2) + ' L ' + (x + c) + ' ' + (y + 2) +
          ' M ' + (x + size - c) + ' ' + (y + 2) + ' L ' + (x + size - 2) + ' ' + (y + 2) + ' L ' + (x + size - 2) + ' ' + (y + c) +
          ' M ' + (x + 2) + ' ' + (y + size - c) + ' L ' + (x + 2) + ' ' + (y + size - 2) + ' L ' + (x + c) + ' ' + (y + size - 2) +
          ' M ' + (x + size - c) + ' ' + (y + size - 2) + ' L ' + (x + size - 2) + ' ' + (y + size - 2) + ' L ' + (x + size - 2) + ' ' + (y + size - c) +
          '" fill="none" stroke="' + (inkColor || pal.ink) + '" stroke-width="1.8" stroke-linecap="round"/>' +
        '<image x="' + (x + pad) + '" y="' + (y + pad) + '" width="' + inner + '" height="' + inner + '" href="' + safeUrl + '" xlink:href="' + safeUrl + '" preserveAspectRatio="xMidYMid meet"/>' +
      '</g>'
    );
  }

  var FONT_SERIF = "'Didot', 'Bodoni MT', 'Palatino Linotype', 'Book Antiqua', Georgia, serif";
  var FONT_SANS = "'Avenir Next', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

  /* -------------------------------------------------------------------------
   * Geradores SVG — CARTÕES MULTIFUNCIONAIS (Frente e Verso)
   * Respeita ctx.layout ('horizontal' 900x500 | 'vertical' 500x900)
   * ------------------------------------------------------------------------- */

  const extraCards=['portico','vies','mare']
  function makeCard(ctx,id,tone,back){
    const p=getPalette(ctx),v=ctx.layout==='vertical',W=v?500:900,H=v?900:500
    const b=Number(ctx.code[0]),deep=tone==='tinto'&&!back
    const bg=deep?p.ink:p.bg,ink=deep?p.bg:p.ink,g=p.gold
    const qr=state.qr.dataUrl&&state.qr.onCard
    const c=state.card
    const panel=(x,y,w,h,color)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"/>`
    const path=(d,f='none',stroke='none',sw=3.6)=>`<path d="${d}" fill="${f}" stroke="${stroke}" stroke-width="${sw}"/>`
    const thread=d=>path(d,'none',g)
    const badge=(x,y,color)=>`<g transform="translate(${x} ${y})">`+[
      path('M0 -14L8 0L0 14L-8 0Z',color),
      path('M-15 8Q-4 -13 15 -8Q6 10 -15 8Z',color),
      path('M0 0C-24 -25 -27 17 0 0C24 -25 27 17 0 0Z',color)
    ][b-1]+'</g>'
    const frame=(n,t)=>`M${n+t} ${n}H${W-n-t}l${t} ${t}V${H-n-t}l-${t} ${t}H${n+t}l-${t} -${t}V${n+t}Z`
    const logo=(x,y,w,h,type=v?'vertical':'horizontal',a=ink,accent=g)=>embedLogo(ctx,type,x,y,w,h,a,accent)
    let s=panel(0,0,W,H,bg)
    if(!back){
      if(id==='portico'){
        s+=path(frame(24,48),mixHex(bg,ink,.07))+path(frame(45,42),bg,g,4)
        if(b===1)s+=thread(frame(58,35))
        if(b===2)s+=path(frame(60,36),'none',ink,2)
        if(b===3)s+=thread('M60 98Q'+W/2+' 28 '+(W-60)+' 98M60 '+(H-98)+'Q'+W/2+' '+(H-28)+' '+(W-60)+' '+(H-98))
        for(const y of [46,H-46])s+=panel(W/2-30,y-16,60,32,bg)+badge(W/2,y,g)
        s+=v?logo(87,162,326,576):logo(136,108,628,284)
      }else if(id==='vies'){
        const start=[445,365,408][b-1],end=start-181
        const d='M0 0H'+start+'L'+end+' 500H0Z'
        s+='<g'+(v?' transform="translate(500 0) rotate(90)"':'')+'>'+path(d,ink)
        s+=path('M0 500L'+start+' 0L'+end+' 500Z',mixHex(ink,g,.19))
        for(const k of b===1?[0,14]:[0])s+=thread('M'+(start-46-k)+' 48l-146 404')
        s+=badge(106,98,g)+'</g>'
        s+=v?logo(100,445,300,374):logo(start+12,69,900-start-54,360,'vertical')
      }else{
        const sweep=['M0 312C245 620 533 253 900 380','M0 449C319 209 590 634 900 305','M0 344C235 511 535 322 900 406'][b-1]
        s+='<g transform="scale('+W/900+' '+H/500+')">'+path(sweep+'V500H0Z',ink)
        s+='<g transform="translate(0 -22)">'+path(sweep+'V530H0Z',mixHex(ink,bg,.76))+'</g>'+path(sweep+'V500H0Z',ink)
        s+='<g transform="translate(0 -10)">'+thread(sweep)+'</g></g>'
        s+=v?logo(78,95,344,408):logo(126,60,648,225)
        s+=badge(W/2,H-45,g)
      }
    }else{
      const title=String(c.titulo||'').trim()
      const lines=[c.linha1,c.linha2,c.linha3].map(v=>String(v||'').trim()).filter(Boolean)
      const measure=document.createElement('canvas').getContext('2d')
      function text(t,x,y,sz,max,center=false,color=ink,serif=false){
        if(!t)return ''
        const family=serif?'Georgia':'Arial'
        measure.font=sz+'px '+family
        let fit=measure.measureText(t).width>max?' textLength="'+max+'" lengthAdjust="spacingAndGlyphs"':''
        return `<text x="${x}" y="${y}" font-family="${family}" font-size="${sz}" text-anchor="${center?'middle':'start'}" fill="${color}"${fit}>${escSvg(t)}</text>`
      }
      const left=id==='mare'&&!v
      const x=v?250:left?360:65,max=v?390:465
      const tx=v?250:left?165:735,ty=v?678:250
      if(id==='portico')s+=thread(frame(27,29))+badge(W/2,28,g)
      if(id==='vies')s+=path('M0 0H'+W+'V95H0Z',ink)+thread('M42 108H'+(W-42))
      if(id==='mare'){
        s+=path(v?'M0 525Q250 596 500 525V900H0Z':'M0 0H295Q359 237 295 500H0Z',p.softTint)
        s+=thread(v?'M38 520Q250 575 462 520':'M285 42Q335 237 285 458')
      }
      if(!left&&!v)s+=path('M566 '+(id==='vies'?150:62)+'V441','none',p.hairline,2)
      const head=title||ctx.brand
      s+=text(head,x,id==='vies'?61:v?114:104,36,max,v,id==='vies'?bg:ink,true)
      if(id!=='vies')s+=thread('M'+(v?180:x)+' '+(v?146:134)+'h140')
      const first=v?215:198
      for(let k=0;k<(lines.length||(+c.pautas*3));k++){
        const pos=first+k*(v?66:56)
        s+=lines.length?text(lines[k],x,pos,26,max,v):path('M'+(v?56:x)+' '+pos+'h'+max,'none',p.muted,1.5)
      }
      wrapLines(c.nota,v?34:40,3).forEach((t,j)=>s+=text(t,x,(v?414:382)+j*28,21,max,v,ink,true))
      const mid=id==='vies'&&!v?287:ty
      if(qr)s+=renderQrFrame(tx-110,mid-110,220,p,state.qr.dataUrl,ink)
      else s+=logo(tx-91,mid-96,182,182,'simbolo')
      s+=badge(tx,mid+139,g)
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W/10}mm" height="${H/10}mm" viewBox="0 0 ${W} ${H}">${s}</svg>`
  }
  function buildCardFrontSvg(ctx, modelId, tone) {
    if(extraCards.includes(modelId))return makeCard(ctx,modelId,tone,false)
    var pal = getPalette(ctx);
    var isVert = ctx.layout === 'vertical';
    var W = isVert ? 500 : 900;
    var H = isVert ? 900 : 500;
    var uid = nextUid('cf');
    var isTinto = tone === 'tinto';

    var baseBg = isTinto ? pal.ink : pal.bg;
    var fgMain = isTinto ? pal.bg : pal.ink;
    var silkA = isTinto ? pal.inkDeep : pal.softTint;
    var silkB = isTinto ? pal.inkLight : pal.goldPale;
    var silkC = isTinto ? mixHex(pal.ink, pal.gold, 0.28) : pal.silkMid;
    var logoType = isVert ? 'vertical' : 'horizontal';
    var logoInk = fgMain;
    var logoGold = pal.gold;

    var defs =
      '<defs>' +
        '<clipPath id="' + uid + '_clip"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="22"/></clipPath>' +
        '<linearGradient id="' + uid + '_silk1" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="' + silkB + '" stop-opacity="0.95"/>' +
          '<stop offset="55%" stop-color="' + silkA + '" stop-opacity="0.72"/>' +
          '<stop offset="100%" stop-color="' + silkC + '" stop-opacity="0.88"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + uid + '_silk2" x1="100%" y1="0%" x2="0%" y2="100%">' +
          '<stop offset="0%" stop-color="' + pal.gold + '" stop-opacity="0.28"/>' +
          '<stop offset="50%" stop-color="' + silkC + '" stop-opacity="0.35"/>' +
          '<stop offset="100%" stop-color="' + baseBg + '" stop-opacity="0"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + uid + '_gold" x1="0%" y1="0%" x2="100%" y2="0%">' +
          '<stop offset="0%" stop-color="' + pal.gold + '" stop-opacity="0.25"/>' +
          '<stop offset="50%" stop-color="' + pal.gold + '" stop-opacity="0.95"/>' +
          '<stop offset="100%" stop-color="' + pal.gold + '" stop-opacity="0.25"/>' +
        '</linearGradient>' +
      '</defs>';

    var art = '';
    var logoBlock = '';

    if (modelId === 'plissado') {
      if (isVert) {
        art =
          '<path d="M -20 620 C 120 540, 260 690, 520 580 L 520 920 L -20 920 Z" fill="url(#' + uid + '_silk1)"/>' +
          '<path d="M -20 710 C 160 640, 310 780, 520 675 L 520 920 L -20 920 Z" fill="url(#' + uid + '_silk2)"/>' +
          '<path d="M -20 130 C 150 60, 320 175, 520 90 L 520 -20 L -20 -20 Z" fill="url(#' + uid + '_silk1)" opacity="0.65"/>' +
          '<path d="M -10 628 C 125 548, 265 698, 510 588" fill="none" stroke="url(#' + uid + '_gold)" stroke-width="2.2"/>' +
          '<path d="M -10 668 C 145 595, 290 735, 510 632" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.45" stroke-width="1"/>' +
          '<rect x="26" y="26" width="448" height="848" rx="14" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.45" stroke-width="1.1"/>' +
          '<circle cx="250" cy="790" r="3" fill="' + pal.gold + '"/>';
        logoBlock = embedLogo(ctx, 'vertical', 85, 220, 330, 300, logoInk, logoGold, 1);
      } else {
        art =
          '<path d="M 540 -20 C 460 150, 620 310, 515 520 L 920 520 L 920 -20 Z" fill="url(#' + uid + '_silk1)"/>' +
          '<path d="M 645 -20 C 570 165, 735 320, 620 520 L 920 520 L 920 -20 Z" fill="url(#' + uid + '_silk2)"/>' +
          '<path d="M 552 -10 C 472 155, 632 315, 528 510" fill="none" stroke="url(#' + uid + '_gold)" stroke-width="2.2"/>' +
          '<path d="M 596 -10 C 516 158, 678 318, 574 510" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.45" stroke-width="1"/>' +
          '<rect x="24" y="24" width="852" height="452" rx="14" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.45" stroke-width="1.1"/>' +
          embedLogo(ctx, 'simbolo', 670, 145, 175, 210, fgMain, pal.gold, 0.14);
        logoBlock = embedLogo(ctx, 'horizontal', 72, 130, 420, 240, logoInk, logoGold, 1);
      }
    } else if (modelId === 'atelier') {
      if (isVert) {
        art =
          '<path d="M 46 110 A 204 204 0 0 1 454 110 L 454 836 L 46 836 Z" fill="url(#' + uid + '_silk1)" opacity="0.5"/>' +
          '<rect x="28" y="28" width="444" height="844" rx="12" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.7" stroke-width="1.3"/>' +
          '<path d="M 46 128 C 46 58, 454 58, 454 128 L 454 836 L 46 836 Z" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.55" stroke-width="1"/>' +
          '<path d="M 110 770 L 222 770 M 278 770 L 390 770" stroke="' + pal.gold + '" stroke-width="1.2"/>' +
          '<polygon points="250,762 258,770 250,778 242,770" fill="' + pal.gold + '"/>' +
          '<path d="M 46 660 Q 250 615 454 660" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.35" stroke-width="1"/>';
        logoBlock = embedLogo(ctx, 'vertical', 85, 240, 330, 310, logoInk, logoGold, 1);
      } else {
        art =
          '<rect x="26" y="26" width="848" height="448" rx="12" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.75" stroke-width="1.3"/>' +
          '<path d="M 48 76 L 76 48 L 824 48 L 852 76 L 852 424 L 824 452 L 76 452 L 48 424 Z" fill="url(#' + uid + '_silk1)" fill-opacity="0.38" stroke="' + pal.gold + '" stroke-opacity="0.55" stroke-width="1"/>' +
          '<path d="M 120 402 L 415 402 M 485 402 L 780 402" stroke="' + pal.gold + '" stroke-width="1.1" stroke-opacity="0.8"/>' +
          '<polygon points="450,394 458,402 450,410 442,402" fill="' + pal.gold + '"/>' +
          '<path d="M 120 98 L 780 98" stroke="' + pal.gold + '" stroke-width="0.9" stroke-opacity="0.45"/>';
        logoBlock = embedLogo(ctx, 'horizontal', 180, 128, 540, 235, logoInk, logoGold, 1);
      }
    } else {
      /* selo */
      if (isVert) {
        art =
          '<path d="M 0 0 L 142 0 C 122 300, 162 600, 128 900 L 0 900 Z" fill="' + (isTinto ? pal.inkDeep : pal.ink) + '"/>' +
          '<path d="M 142 0 C 122 300, 162 600, 128 900" fill="none" stroke="' + pal.gold + '" stroke-width="2.4"/>' +
          '<path d="M 156 0 C 136 300, 176 600, 142 900" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.45" stroke-width="1"/>' +
          '<circle cx="142" cy="180" r="48" fill="' + baseBg + '" stroke="' + pal.gold + '" stroke-width="1.6"/>' +
          '<circle cx="142" cy="180" r="41" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.45" stroke-width="0.9"/>' +
          embedLogo(ctx, 'simbolo', 110, 148, 64, 64, fgMain, pal.gold, 0.92) +
          embedLogo(ctx, 'simbolo', 235, 625, 220, 220, fgMain, pal.gold, 0.07);
        logoBlock = embedLogo(ctx, 'vertical', 176, 290, 286, 280, logoInk, logoGold, 1);
      } else {
        art =
          '<path d="M 0 0 L 245 0 C 215 170, 275 335, 228 500 L 0 500 Z" fill="' + (isTinto ? pal.inkDeep : pal.ink) + '"/>' +
          '<path d="M 245 0 C 215 170, 275 335, 228 500" fill="none" stroke="' + pal.gold + '" stroke-width="2.4"/>' +
          '<path d="M 259 0 C 229 170, 289 335, 242 500" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.45" stroke-width="1"/>' +
          '<circle cx="242" cy="250" r="56" fill="' + baseBg + '" stroke="' + pal.gold + '" stroke-width="1.7"/>' +
          '<circle cx="242" cy="250" r="48" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.45" stroke-width="0.9"/>' +
          embedLogo(ctx, 'simbolo', 204, 212, 76, 76, fgMain, pal.gold, 0.94) +
          embedLogo(ctx, 'simbolo', 685, 280, 185, 185, fgMain, pal.gold, 0.07);
        logoBlock = embedLogo(ctx, 'horizontal', 330, 130, 505, 240, logoInk, logoGold, 1);
      }
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Frente do cartão ' + escSvg(ctx.brand) + '">' +
        defs +
        '<g clip-path="url(#' + uid + '_clip)">' +
          '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="' + baseBg + '"/>' +
          art +
          logoBlock +
        '</g>' +
      '</svg>'
    );
  }

  function buildCardBackSvg(ctx, modelId) {
    if(extraCards.includes(modelId))return makeCard(ctx,modelId,'claro',true)
    var pal = getPalette(ctx);
    var isVert = ctx.layout === 'vertical';
    var W = isVert ? 500 : 900;
    var H = isVert ? 900 : 500;
    var uid = nextUid('cb');
    var c = state.card;
    var hasQr = !!(state.qr.dataUrl && state.qr.onCard);

    var titulo = String(c.titulo || '').trim();
    var lines = [c.linha1, c.linha2, c.linha3]
      .map(function (s) { return String(s || '').trim(); })
      .filter(Boolean);
    var notaLines = wrapLines(c.nota, isVert ? 34 : (hasQr ? 40 : 56), 3);

    var defs =
      '<defs>' +
        '<clipPath id="' + uid + '_clip"><rect x="0" y="0" width="' + W + '" height="' + H + '" rx="22"/></clipPath>' +
        '<linearGradient id="' + uid + '_wave" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="' + pal.goldPale + '" stop-opacity="0.9"/>' +
          '<stop offset="100%" stop-color="' + pal.softTint + '" stop-opacity="0.85"/>' +
        '</linearGradient>' +
      '</defs>';

    var deco = '';
    if (modelId === 'plissado') {
      if (isVert) {
        deco =
          '<path d="M -10 760 C 140 705, 320 805, 510 740 L 510 910 L -10 910 Z" fill="url(#' + uid + '_wave)"/>' +
          '<path d="M -10 764 C 140 709, 320 809, 510 744" fill="none" stroke="' + pal.gold + '" stroke-width="1.6" stroke-opacity="0.7"/>' +
          '<rect x="24" y="24" width="452" height="852" rx="14" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.4" stroke-width="1"/>';
      } else {
        deco =
          '<path d="M -10 388 C 240 335, 580 435, 910 368 L 910 510 L -10 510 Z" fill="url(#' + uid + '_wave)"/>' +
          '<path d="M -10 392 C 240 339, 580 439, 910 372" fill="none" stroke="' + pal.gold + '" stroke-width="1.6" stroke-opacity="0.7"/>' +
          '<rect x="22" y="22" width="856" height="456" rx="14" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.4" stroke-width="1"/>';
      }
    } else if (modelId === 'atelier') {
      var isRoseCard = String((ctx && ctx.code) || '').charAt(0) === '1';
      if (isVert) {
        deco =
          '<rect x="26" y="26" width="448" height="848" rx="12" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.65" stroke-width="1.2"/>' +
          '<rect x="40" y="40" width="420" height="820" rx="8" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.3" stroke-width="0.9"/>' +
          '<line x1="76" y1="168" x2="424" y2="168" stroke="' + pal.gold + '" stroke-opacity="0.55" stroke-width="1"/>' +
          (isRoseCard
            ? '<polygon points="250,162 256,168 250,174 244,168" fill="' + pal.gold + '" fill-opacity="0.78"/>' +
              '<circle cx="52" cy="52" r="2.2" fill="' + pal.gold + '" fill-opacity="0.65"/>' +
              '<circle cx="448" cy="52" r="2.2" fill="' + pal.gold + '" fill-opacity="0.65"/>' +
              '<circle cx="52" cy="848" r="2.2" fill="' + pal.gold + '" fill-opacity="0.65"/>' +
              '<circle cx="448" cy="848" r="2.2" fill="' + pal.gold + '" fill-opacity="0.65"/>'
            : '');
      } else {
        deco =
          '<rect x="24" y="24" width="852" height="452" rx="12" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.65" stroke-width="1.2"/>' +
          '<rect x="38" y="38" width="824" height="424" rx="8" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.3" stroke-width="0.9"/>' +
          '<line x1="68" y1="138" x2="832" y2="138" stroke="' + pal.gold + '" stroke-opacity="0.5" stroke-width="1"/>' +
          (isRoseCard
            ? '<polygon points="450,132 456,138 450,144 444,138" fill="' + pal.gold + '" fill-opacity="0.78"/>' +
              '<circle cx="50" cy="50" r="2.2" fill="' + pal.gold + '" fill-opacity="0.65"/>' +
              '<circle cx="850" cy="50" r="2.2" fill="' + pal.gold + '" fill-opacity="0.65"/>' +
              '<circle cx="50" cy="450" r="2.2" fill="' + pal.gold + '" fill-opacity="0.65"/>' +
              '<circle cx="850" cy="450" r="2.2" fill="' + pal.gold + '" fill-opacity="0.65"/>'
            : '');
      }
    } else {
      /* selo */
      if (isVert) {
        deco =
          '<rect x="0" y="0" width="500" height="16" fill="' + pal.ink + '"/>' +
          '<rect x="0" y="16" width="500" height="3" fill="' + pal.gold + '"/>' +
          '<rect x="0" y="884" width="500" height="16" fill="' + pal.ink + '"/>' +
          '<rect x="0" y="881" width="500" height="3" fill="' + pal.gold + '"/>' +
          embedLogo(ctx, 'simbolo', 290, 560, 175, 175, pal.ink, pal.gold, 0.06);
      } else {
        deco =
          '<rect x="0" y="0" width="18" height="500" fill="' + pal.ink + '"/>' +
          '<rect x="18" y="0" width="3" height="500" fill="' + pal.gold + '"/>' +
          '<rect x="882" y="0" width="18" height="500" fill="' + pal.ink + '"/>' +
          '<rect x="879" y="0" width="3" height="500" fill="' + pal.gold + '"/>' +
          embedLogo(ctx, 'simbolo', 670, 290, 170, 170, pal.ink, pal.gold, 0.06);
      }
    }

    var content = '';
    if (isVert) {
      /* Cabeçalho com nome da marca */
      content += embedLogo(ctx, 'nome', 100, 62, 300, 82, pal.ink, pal.gold, 0.95);

      var yCur = 222;
      if (titulo) {
        content += '<text x="250" y="' + yCur + '" text-anchor="middle" font-family="' + FONT_SERIF + '" font-size="27" font-weight="600" letter-spacing="1.2" fill="' + pal.ink + '">' + escSvg(titulo) + '</text>';
        yCur += 24;
        content += '<line x1="175" y1="' + yCur + '" x2="325" y2="' + yCur + '" stroke="' + pal.gold + '" stroke-width="1.2"/>';
        if (String((ctx && ctx.code) || '').charAt(0) === '1') {
          content += '<polygon points="250,' + (yCur - 4) + ' 254,' + yCur + ' 250,' + (yCur + 4) + ' 246,' + yCur + '" fill="' + pal.gold + '"/>';
        }
        yCur += 46;
      } else {
        yCur += 14;
      }

      if (lines.length > 0) {
        for (var i = 0; i < lines.length; i++) {
          content += '<text x="250" y="' + yCur + '" text-anchor="middle" font-family="' + FONT_SANS + '" font-size="20" letter-spacing="0.4" fill="' + pal.ink + '">' + escSvg(lines[i]) + '</text>';
          yCur += 40;
        }
      } else if (c.pautas) {
        /* Pautas editoriais limpas para preenchimento manual */
        for (var p = 0; p < 3; p++) {
          content += '<line x1="84" y1="' + (yCur + 8) + '" x2="416" y2="' + (yCur + 8) + '" stroke="' + pal.gold + '" stroke-opacity="0.55" stroke-width="1.1" stroke-dasharray="2 4"/>';
          yCur += 52;
        }
      }

      if (notaLines.length > 0) {
        yCur += 16;
        for (var n = 0; n < notaLines.length; n++) {
          content += '<text x="250" y="' + yCur + '" text-anchor="middle" font-family="' + FONT_SERIF + '" font-style="italic" font-size="18" fill="' + pal.muted + '">' + escSvg(notaLines[n]) + '</text>';
          yCur += 28;
        }
      }

      if (hasQr) {
        var qrY = Math.max(yCur + 22, 540);
        if (qrY > 620) qrY = 620;
        content += renderQrFrame(165, qrY, 170, pal, state.qr.dataUrl, pal.ink);
      } else {
        content += embedLogo(ctx, 'simbolo', 218, 765, 64, 64, pal.ink, pal.gold, 0.32);
      }
    } else {
      /* Horizontal 900x500 */
      content += embedLogo(ctx, 'horizontal', 66, 48, 250, 74, pal.ink, pal.gold, 0.95);

      var leftX = 72;
      var textMaxX = hasQr ? 610 : 828;
      var yH = 188;

      if (titulo) {
        content += '<text x="' + leftX + '" y="' + yH + '" font-family="' + FONT_SERIF + '" font-size="29" font-weight="600" letter-spacing="0.9" fill="' + pal.ink + '">' + escSvg(titulo) + '</text>';
        yH += 20;
        content += '<line x1="' + leftX + '" y1="' + yH + '" x2="' + (leftX + 120) + '" y2="' + yH + '" stroke="' + pal.gold + '" stroke-width="1.4"/>';
        yH += 42;
      }

      if (lines.length > 0) {
        for (var j = 0; j < lines.length; j++) {
          content += '<text x="' + leftX + '" y="' + yH + '" font-family="' + FONT_SANS + '" font-size="20" letter-spacing="0.4" fill="' + pal.ink + '">' + escSvg(lines[j]) + '</text>';
          yH += 36;
        }
      } else if (c.pautas) {
        for (var k = 0; k < 3; k++) {
          content += '<line x1="' + leftX + '" y1="' + (yH + 6) + '" x2="' + (textMaxX - 24) + '" y2="' + (yH + 6) + '" stroke="' + pal.gold + '" stroke-opacity="0.55" stroke-width="1.1" stroke-dasharray="2 4"/>';
          yH += 44;
        }
      }

      if (notaLines.length > 0) {
        yH += 14;
        for (var m = 0; m < notaLines.length; m++) {
          content += '<text x="' + leftX + '" y="' + yH + '" font-family="' + FONT_SERIF + '" font-style="italic" font-size="18" fill="' + pal.muted + '">' + escSvg(notaLines[m]) + '</text>';
          yH += 26;
        }
      }

      if (hasQr) {
        content += renderQrFrame(650, 152, 182, pal, state.qr.dataUrl, pal.ink);
      } else {
        content += embedLogo(ctx, 'simbolo', 748, 52, 82, 82, pal.ink, pal.gold, 0.25);
      }
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Verso do cartão ' + escSvg(ctx.brand) + '">' +
        defs +
        '<g clip-path="url(#' + uid + '_clip)">' +
          '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="' + pal.bg + '"/>' +
          deco +
          content +
        '</g>' +
      '</svg>'
    );
  }

  /* -------------------------------------------------------------------------
   * Geradores SVG — ETIQUETAS (Exclusivo Le'Rose Boutique)
   * Frente (identidade + faca + ilhós) e Verso (preço, tamanho, referência, QR)
   * ------------------------------------------------------------------------- */

  function tagShapeData(modelId) {
    if(couture[modelId])return {W:500,H:900,path:couture[modelId].path,holeX:250,holeY:70}
    if (modelId === 'arco') {
      return {
        W: 540,
        H: 940,
        path: 'M 20 270 A 250 250 0 0 1 520 270 L 520 906 Q 520 924 502 924 L 38 924 Q 20 924 20 906 Z',
        inner: 'M 40 270 A 230 230 0 0 1 500 270 L 500 896 Q 500 904 492 904 L 48 904 Q 40 904 40 896 Z',
        holeX: 270,
        holeY: 96
      };
    }
    if (modelId === 'fitadupla') {
      return {
        W: 460,
        H: 980,
        path: 'M 36 20 L 424 20 Q 440 20 440 36 L 440 944 Q 440 960 424 960 L 36 960 Q 20 960 20 944 L 20 36 Q 20 20 36 20 Z',
        inner: 'M 48 34 L 412 34 Q 424 34 424 46 L 424 934 Q 424 946 412 946 L 48 946 Q 36 946 36 934 L 36 46 Q 36 34 48 34 Z',
        holeX: 230,
        holeY: 82
      };
    }
    /* gota */
    return {
      W: 500,
      H: 940,
      path: 'M 145 20 L 355 20 L 480 148 L 480 904 Q 480 920 464 920 L 36 920 Q 20 920 20 904 L 20 148 Z',
      inner: 'M 154 38 L 346 38 L 462 156 L 462 894 Q 462 902 454 902 L 46 902 Q 38 902 38 894 L 38 156 Z',
      holeX: 250,
      holeY: 88
    };
  }

  function renderEyelet(x, y, pal) {
    return (
      '<g>' +
        '<circle cx="' + x + '" cy="' + y + '" r="24" fill="' + pal.gold + '" fill-opacity="0.28" stroke="' + pal.gold + '" stroke-width="2.2"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="14" fill="#ffffff" stroke="' + pal.ink + '" stroke-opacity="0.35" stroke-width="1.2"/>' +
      '</g>'
    );
  }

  function buildTagFrontSvg(ctx, modelId) {
    if(couture[modelId])return coutureTag(ctx,modelId,false)
    var pal = getPalette(ctx);
    var sh = tagShapeData(modelId);
    var uid = nextUid('tf');

    var defs =
      '<defs>' +
        '<clipPath id="' + uid + '_clip"><path d="' + sh.path + '"/></clipPath>' +
        '<linearGradient id="' + uid + '_silk" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="' + pal.goldPale + '" stop-opacity="0.95"/>' +
          '<stop offset="60%" stop-color="' + pal.softTint + '" stop-opacity="0.75"/>' +
          '<stop offset="100%" stop-color="' + pal.silkMid + '" stop-opacity="0.92"/>' +
        '</linearGradient>' +
      '</defs>';

    var art = '';
    var logoBlock = '';

    if (modelId === 'gota') {
      art =
        '<path d="M 0 640 C 130 560, 310 700, 500 595 L 500 940 L 0 940 Z" fill="url(#' + uid + '_silk)"/>' +
        '<path d="M 0 648 C 130 568, 310 708, 500 603" fill="none" stroke="' + pal.gold + '" stroke-width="2"/>' +
        '<path d="M 0 710 C 165 645, 340 770, 500 685" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.45" stroke-width="1"/>' +
        '<path d="' + sh.inner + '" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.6" stroke-width="1.2"/>' +
        '<polygon points="250,822 258,830 250,838 242,830" fill="' + pal.gold + '"/>';
      logoBlock = embedLogo(ctx, 'vertical', 85, 250, 330, 320, pal.ink, pal.gold, 1);
    } else if (modelId === 'arco') {
      art =
        '<path d="' + sh.inner + '" fill="url(#' + uid + '_silk)" fill-opacity="0.45" stroke="' + pal.gold + '" stroke-width="1.4"/>' +
        '<path d="M 56 270 A 214 214 0 0 1 484 270 L 484 884 L 56 884 Z" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.4" stroke-width="0.9"/>' +
        '<path d="M 20 740 Q 270 675 520 740 L 520 940 L 20 940 Z" fill="' + pal.ink + '"/>' +
        '<path d="M 20 740 Q 270 675 520 740" fill="none" stroke="' + pal.gold + '" stroke-width="2.2"/>' +
        embedLogo(ctx, 'simbolo', 228, 775, 84, 84, pal.bg, pal.gold, 0.9);
      logoBlock = embedLogo(ctx, 'vertical', 100, 260, 340, 330, pal.ink, pal.gold, 1);
    } else {
      /* fitadupla */
      art =
        '<rect x="20" y="20" width="84" height="940" fill="' + pal.ink + '"/>' +
        '<line x1="104" y1="20" x2="104" y2="960" stroke="' + pal.gold + '" stroke-width="2.4"/>' +
        '<line x1="116" y1="36" x2="116" y2="944" stroke="' + pal.gold + '" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="4 5"/>' +
        '<path d="M 104 700 C 210 640, 330 755, 440 680 L 440 960 L 104 960 Z" fill="url(#' + uid + '_silk)"/>' +
        '<path d="M 104 704 C 210 644, 330 759, 440 684" fill="none" stroke="' + pal.gold + '" stroke-width="1.6"/>' +
        embedLogo(ctx, 'simbolo', 34, 830, 56, 56, pal.bg, pal.gold, 0.88);
      logoBlock = embedLogo(ctx, 'vertical', 124, 265, 290, 300, pal.ink, pal.gold, 1);
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' + sh.W + ' ' + sh.H + '" role="img" aria-label="Frente da TAG pendente ' + escSvg(ctx.brand) + '">' +
        defs +
        '<g clip-path="url(#' + uid + '_clip)">' +
          '<rect x="0" y="0" width="' + sh.W + '" height="' + sh.H + '" fill="' + pal.bg + '"/>' +
          art +
          logoBlock +
          renderEyelet(sh.holeX, sh.holeY, pal) +
        '</g>' +
        '<path d="' + sh.path + '" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.65" stroke-width="1.5"/>' +
      '</svg>'
    );
  }

  function buildTagBackSvg(ctx, modelId) {
    if(couture[modelId])return coutureTag(ctx,modelId,true)
    var pal = getPalette(ctx);
    var sh = tagShapeData(modelId);
    var uid = nextUid('tb');
    var t = state.tag;
    var preco = String(t.preco || '').trim();
    var tamanho = String(t.tamanho || '').trim();
    var referencia = String(t.referencia || '').trim();
    var notaLines = wrapLines(t.nota, 28, 2);
    var hasQr = !!(state.qr.dataUrl && state.qr.onTag);
    var cx = Math.round(sh.W / 2);

    var defs =
      '<defs>' +
        '<clipPath id="' + uid + '_clip"><path d="' + sh.path + '"/></clipPath>' +
      '</defs>';

    var deco =
      '<path d="' + sh.inner + '" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.45" stroke-width="1.1"/>' +
      embedLogo(ctx, 'nome', cx - 120, 152, 240, 62, pal.ink, pal.gold, 0.92) +
      '<line x1="' + (cx - 125) + '" y1="234" x2="' + (cx + 125) + '" y2="234" stroke="' + pal.gold + '" stroke-opacity="0.55" stroke-width="1"/>';

    if (modelId === 'fitadupla') {
      deco += '<rect x="20" y="916" width="420" height="44" fill="' + pal.ink + '"/>';
    } else if (modelId === 'arco') {
      deco += '<path d="M 40 845 Q ' + cx + ' 815 ' + (sh.W - 40) + ' 845" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.45" stroke-width="1"/>';
    } else {
      deco += '<path d="M 20 840 C 160 805, 340 875, 480 830 L 480 920 L 20 920 Z" fill="' + pal.softTint + '"/>';
    }

    var fields = '';
    var boxW = sh.W - 120;
    var boxX = 60;

    /* Bloco Preço */
    fields +=
      '<g>' +
        '<rect x="' + boxX + '" y="270" width="' + boxW + '" height="118" rx="14" fill="' + (!preco && pal.bgIsDark?'#fffaf0':pal.softTint) + '" stroke="' + pal.gold + '" stroke-opacity="0.55" stroke-width="1.1"/>' +
        '<text x="' + cx + '" y="302" text-anchor="middle" font-family="' + FONT_SANS + '" font-size="13" letter-spacing="2.6" fill="' + (!preco && pal.bgIsDark?'#50142a':pal.muted) + '">PREÇO</text>';
    if (preco) {
      fields += '<text x="' + cx + '" y="356" text-anchor="middle" font-family="' + FONT_SERIF + '" font-size="38" font-weight="600" fill="' + pal.ink + '">' + escSvg(preco) + '</text>';
    } else {
      fields += '<line x1="' + (boxX + 46) + '" y1="358" x2="' + (boxX + boxW - 46) + '" y2="358" stroke="' + pal.gold + '" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="3 4"/>';
    }
    fields += '</g>';

    /* Blocos Tamanho e Referência */
    var halfGap = 16;
    var halfW = Math.round((boxW - halfGap) / 2);
    var rowY = 414;

    /* Tamanho */
    fields +=
      '<g>' +
        '<rect x="' + boxX + '" y="' + rowY + '" width="' + halfW + '" height="106" rx="12" fill="' + (!tamanho && pal.bgIsDark?'#fffaf0':pal.bg) + '" stroke="' + pal.gold + '" stroke-opacity="0.5" stroke-width="1"/>' +
        '<text x="' + (boxX + halfW / 2) + '" y="' + (rowY + 30) + '" text-anchor="middle" font-family="' + FONT_SANS + '" font-size="12" letter-spacing="2.2" fill="' + (!tamanho && pal.bgIsDark?'#50142a':pal.muted) + '">TAMANHO</text>';
    if (tamanho) {
      fields += '<text x="' + (boxX + halfW / 2) + '" y="' + (rowY + 78) + '" text-anchor="middle" font-family="' + FONT_SERIF + '" font-size="30" font-weight="600" fill="' + pal.ink + '">' + escSvg(tamanho) + '</text>';
    } else {
      fields += '<line x1="' + (boxX + 26) + '" y1="' + (rowY + 78) + '" x2="' + (boxX + halfW - 26) + '" y2="' + (rowY + 78) + '" stroke="' + pal.gold + '" stroke-opacity="0.65" stroke-width="1.1" stroke-dasharray="3 4"/>';
    }
    fields += '</g>';

    /* Referência */
    var refX = boxX + halfW + halfGap;
    fields +=
      '<g>' +
        '<rect x="' + refX + '" y="' + rowY + '" width="' + halfW + '" height="106" rx="12" fill="' + (!referencia && pal.bgIsDark?'#fffaf0':pal.bg) + '" stroke="' + pal.gold + '" stroke-opacity="0.5" stroke-width="1"/>' +
        '<text x="' + (refX + halfW / 2) + '" y="' + (rowY + 30) + '" text-anchor="middle" font-family="' + FONT_SANS + '" font-size="12" letter-spacing="2.2" fill="' + (!referencia && pal.bgIsDark?'#50142a':pal.muted) + '">REFERÊNCIA</text>';
    if (referencia) {
      fields += '<text x="' + (refX + halfW / 2) + '" y="' + (rowY + 76) + '" text-anchor="middle" font-family="' + FONT_SANS + '" font-size="21" font-weight="500" letter-spacing="0.8" fill="' + pal.ink + '">' + escSvg(referencia) + '</text>';
    } else {
      fields += '<line x1="' + (refX + 24) + '" y1="' + (rowY + 78) + '" x2="' + (refX + halfW - 24) + '" y2="' + (rowY + 78) + '" stroke="' + pal.gold + '" stroke-opacity="0.65" stroke-width="1.1" stroke-dasharray="3 4"/>';
    }
    fields += '</g>';

    /* Nota opcional */
    var nextY = 562;
    if (notaLines.length > 0) {
      for (var i = 0; i < notaLines.length; i++) {
        fields += '<text x="' + cx + '" y="' + nextY + '" text-anchor="middle" font-family="' + FONT_SERIF + '" font-style="italic" font-size="18" fill="' + pal.muted + '">' + escSvg(notaLines[i]) + '</text>';
        nextY += 26;
      }
      nextY += 10;
    }

    /* QR opcional ou símbolo discreto */
    if (hasQr) {
      var qrSize = 166;
      var qrY = Math.max(nextY + 12, 620);
      fields += renderQrFrame(cx - qrSize / 2, qrY, qrSize, pal, state.qr.dataUrl, pal.ink);
    } else {
      fields += embedLogo(ctx, 'simbolo', cx - 36, 700, 72, 72, pal.ink, pal.gold, 0.24);
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' + sh.W + ' ' + sh.H + '" role="img" aria-label="Verso da TAG pendente ' + escSvg(ctx.brand) + '">' +
        defs +
        '<g clip-path="url(#' + uid + '_clip)">' +
          '<rect x="0" y="0" width="' + sh.W + '" height="' + sh.H + '" fill="' + pal.bg + '"/>' +
          deco +
          fields +
          renderEyelet(sh.holeX, sh.holeY, pal) +
        '</g>' +
        '<path d="' + sh.path + '" fill="none" stroke="' + pal.gold + '" stroke-opacity="0.65" stroke-width="1.5"/>' +
      '</svg>'
    );
  }

  /* -------------------------------------------------------------------------
   * Montagem de Par Completo (Frente + Verso num único SVG para download)
   * ------------------------------------------------------------------------- */

  function buildPairSvg(frontSvg, backSvg, itemW, itemH, label) {
    frontSvg=frontSvg.replace(/ width="[0-9.]+mm" height="[0-9.]+mm"/,'')
    backSvg=backSvg.replace(/ width="[0-9.]+mm" height="[0-9.]+mm"/,'')
    var pad = 48;
    var gap = 56;
    var totalW = pad * 2 + itemW * 2 + gap;
    var totalH = pad * 2 + itemH + 34;

    function cropMarks(x, y, w, h) {
      var m = 14;
      var o = 6;
      return (
        '<g stroke="#999999" stroke-width="1" stroke-opacity="0.65">' +
          '<line x1="' + (x - o - m) + '" y1="' + y + '" x2="' + (x - o) + '" y2="' + y + '"/>' +
          '<line x1="' + x + '" y1="' + (y - o - m) + '" x2="' + x + '" y2="' + (y - o) + '"/>' +
          '<line x1="' + (x + w + o) + '" y1="' + y + '" x2="' + (x + w + o + m) + '" y2="' + y + '"/>' +
          '<line x1="' + (x + w) + '" y1="' + (y - o - m) + '" x2="' + (x + w) + '" y2="' + (y - o) + '"/>' +
          '<line x1="' + (x - o - m) + '" y1="' + (y + h) + '" x2="' + (x - o) + '" y2="' + (y + h) + '"/>' +
          '<line x1="' + x + '" y1="' + (y + h + o) + '" x2="' + x + '" y2="' + (y + h + o + m) + '"/>' +
          '<line x1="' + (x + w + o) + '" y1="' + (y + h) + '" x2="' + (x + w + o + m) + '" y2="' + (y + h) + '"/>' +
          '<line x1="' + (x + w) + '" y1="' + (y + h + o) + '" x2="' + (x + w) + '" y2="' + (y + h + o + m) + '"/>' +
        '</g>'
      );
    }

    var x1 = pad;
    var x2 = pad + itemW + gap;
    var y = pad + 26;

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' + totalW + ' ' + totalH + '" role="img" aria-label="' + escSvg(label) + '">' +
        '<rect x="0" y="0" width="' + totalW + '" height="' + totalH + '" fill="#f8f6f3"/>' +
        '<text x="' + (x1 + itemW / 2) + '" y="36" text-anchor="middle" font-family="' + FONT_SANS + '" font-size="15" letter-spacing="3" fill="#6b6460">FRENTE</text>' +
        '<text x="' + (x2 + itemW / 2) + '" y="36" text-anchor="middle" font-family="' + FONT_SANS + '" font-size="15" letter-spacing="3" fill="#6b6460">VERSO</text>' +
        cropMarks(x1, y, itemW, itemH) +
        cropMarks(x2, y, itemW, itemH) +
        '<svg x="' + x1 + '" y="' + y + '" width="' + itemW + '" height="' + itemH + '">' + frontSvg + '</svg>' +
        '<svg x="' + x2 + '" y="' + y + '" width="' + itemW + '" height="' + itemH + '">' + backSvg + '</svg>' +
      '</svg>'
    );
  }

  /* -------------------------------------------------------------------------
   * CSS Escopado com prefixo exclusivo .imp-
   * ------------------------------------------------------------------------- */

  function buildCss(pal) {
    var surface = pal.bgIsDark ? mixHex(pal.bg, '#ffffff', 0.08) : '#ffffff';
    var panelBg = pal.bgIsDark ? mixHex(pal.bg, '#ffffff', 0.05) : mixHex(pal.bg, pal.ink, 0.025);
    var stageBg = pal.bgIsDark ? mixHex(pal.bg, '#000000', 0.22) : mixHex(pal.bg, pal.gold, 0.09);
    var textMain = pal.bgIsDark ? mixHex(pal.ink, '#ffffff', 0.85) : pal.ink;
    var textSoft = pal.bgIsDark ? mixHex(pal.bg, '#ffffff', 0.65) : mixHex(pal.ink, pal.bg, 0.36);
    var borderCol = hexAlpha(pal.gold, 0.42);
    var borderStrong = hexAlpha(pal.ink, 0.24);

    return (
      '.imp-root{' +
        '--imp-bg:' + pal.bg + ';' +
        '--imp-ink:' + pal.ink + ';' +
        '--imp-gold:' + pal.gold + ';' +
        '--imp-surface:' + surface + ';' +
        '--imp-panel:' + panelBg + ';' +
        '--imp-stage:' + stageBg + ';' +
        '--imp-text:' + textMain + ';' +
        '--imp-muted:' + textSoft + ';' +
        '--imp-border:' + borderCol + ';' +
        '--imp-border-strong:' + borderStrong + ';' +
        'font-family:' + FONT_SANS + ';' +
        'color:var(--imp-text);' +
        'max-width:1240px;' +
        'margin:0 auto;' +
        'padding:14px;' +
        'box-sizing:border-box;' +
      '}' +
      '.imp-root *,.imp-root *::before,.imp-root *::after{box-sizing:border-box;}' +
      '.imp-head{' +
        'display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:14px;' +
        'padding:16px 20px;border-radius:20px;' +
        'background:linear-gradient(135deg,var(--imp-surface),var(--imp-panel));' +
        'border:1px solid var(--imp-border);' +
        'margin-bottom:16px;' +
      '}' +
      '.imp-kicker{' +
        'font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:var(--imp-muted);margin:0 0 4px;' +
      '}' +
      '.imp-title{' +
        'font-family:' + FONT_SERIF + ';font-size:clamp(22px,3vw,30px);font-weight:600;margin:0;line-height:1.15;color:var(--imp-text);' +
      '}' +
      '.imp-sub{' +
        'font-size:13px;color:var(--imp-muted);margin:5px 0 0;line-height:1.4;' +
      '}' +
      '.imp-tabs{' +
        'display:inline-flex;gap:6px;padding:4px;border-radius:999px;' +
        'background:var(--imp-stage);border:1px solid var(--imp-border);' +
      '}' +
      '.imp-tab{' +
        'appearance:none;border:0;background:transparent;color:var(--imp-text);' +
        'font:600 13px/1 ' + FONT_SANS + ';letter-spacing:0.04em;' +
        'padding:10px 16px;border-radius:999px;cursor:pointer;min-height:40px;' +
        'transition:background 0.25s ease,color 0.25s ease,transform 0.2s ease;' +
      '}' +
      '.imp-tab:hover{transform:translateY(-1px);}' +
      '.imp-tab[aria-pressed="true"]{' +
        'background:var(--imp-ink);color:var(--imp-bg);box-shadow:0 4px 14px ' + hexAlpha(pal.ink, 0.24) + ';' +
      '}' +
      '.imp-tab:focus-visible,.imp-btn:focus-visible,.imp-model-card:focus-visible,.imp-input:focus-visible,.imp-textarea:focus-visible{' +
        'outline:2px solid var(--imp-gold);outline-offset:2px;' +
      '}' +
      '.imp-grid{' +
        'display:grid;grid-template-columns:minmax(0,1.45fr) minmax(300px,0.95fr);gap:18px;align-items:start;' +
      '}' +
      '@media (max-width:880px){.imp-grid{grid-template-columns:1fr;}}' +
      '.imp-stage-wrap{' +
        'background:radial-gradient(circle at 18% 12%,var(--imp-surface),var(--imp-stage));' +
        'border:1px solid var(--imp-border);border-radius:24px;padding:18px;' +
        'position:relative;overflow:hidden;' +
      '}' +
      '.imp-stage-bar{' +
        'display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;' +
      '}' +
      '.imp-seg{' +
        'display:inline-flex;gap:4px;padding:3px;border-radius:12px;' +
        'background:var(--imp-surface);border:1px solid var(--imp-border);' +
      '}' +
      '.imp-seg-btn{' +
        'appearance:none;border:0;background:transparent;color:var(--imp-muted);' +
        'font:600 12px/1 ' + FONT_SANS + ';padding:8px 12px;border-radius:9px;cursor:pointer;min-height:36px;' +
        'transition:all 0.2s ease;' +
      '}' +
      '.imp-seg-btn[aria-pressed="true"]{' +
        'background:var(--imp-ink);color:var(--imp-bg);' +
      '}' +
      '.imp-canvas{' +
        'display:grid;gap:18px;align-items:center;justify-items:center;min-height:280px;padding:10px 4px;' +
      '}' +
      '.imp-canvas.imp-pair{grid-template-columns:repeat(2,minmax(0,1fr));}' +
      '@media (max-width:640px){.imp-canvas.imp-pair{grid-template-columns:1fr;}}' +
      '.imp-canvas.imp-single{grid-template-columns:minmax(0,1fr);}' +
      '.imp-art-slot{' +
        'width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;' +
        'animation:impReveal 0.36s cubic-bezier(0.22,1,0.36,1);' +
      '}' +
      '@keyframes impReveal{from{opacity:0;transform:translateY(8px) scale(0.985);}to{opacity:1;transform:none;}}' +
      '.imp-art-frame{' +
        'width:100%;max-width:460px;border-radius:18px;' +
        'filter:drop-shadow(0 14px 26px ' + hexAlpha(pal.ink, 0.14) + ');' +
        'transition:transform 0.35s cubic-bezier(0.22,1,0.36,1);' +
      '}' +
      '.imp-art-frame.imp-frame-vert{max-width:300px;}' +
      '.imp-canvas.imp-single .imp-art-frame{max-width:560px;}' +
      '.imp-canvas.imp-single .imp-art-frame.imp-frame-vert{max-width:340px;}' +
      '.imp-art-frame:hover{transform:translateY(-3px);}' +
      '.imp-art-frame svg{display:block;width:100%;height:auto;}' +
      '.imp-art-label{' +
        'font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:var(--imp-muted);font-weight:600;' +
      '}' +
      '.imp-models-strip{' +
        'margin-top:16px;padding-top:14px;border-top:1px solid var(--imp-border);' +
      '}' +
      '.imp-section-label{' +
        'font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:var(--imp-muted);font-weight:700;margin:0 0 10px;' +
      '}' +
      '.imp-models-grid{' +
        'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;' +
      '}' +
      '@media (max-width:560px){.imp-models-grid{grid-template-columns:1fr;}}' +
      '.imp-model-card{' +
        'appearance:none;text-align:left;cursor:pointer;padding:10px;border-radius:16px;' +
        'background:var(--imp-surface);border:1.5px solid var(--imp-border);color:var(--imp-text);' +
        'display:flex;flex-direction:column;gap:8px;' +
        'transition:border-color 0.2s ease,transform 0.2s ease,box-shadow 0.2s ease;' +
      '}' +
      '.imp-model-card:hover{transform:translateY(-2px);border-color:var(--imp-gold);}' +
      '.imp-model-card[aria-pressed="true"]{' +
        'border-color:var(--imp-ink);box-shadow:0 6px 18px ' + hexAlpha(pal.ink, 0.14) + ';' +
      '}' +
      '.imp-thumb{' +
        'width:100%;aspect-ratio:16/10;border-radius:10px;overflow:hidden;' +
        'background:var(--imp-stage);display:flex;align-items:center;justify-content:center;padding:6px;' +
      '}' +
      '.imp-thumb svg{max-width:100%;max-height:100%;width:auto;height:auto;display:block;}' +
      '.imp-model-name{font-family:' + FONT_SERIF + ';font-size:15px;font-weight:600;line-height:1.2;}' +
      '.imp-model-desc{font-size:12px;color:var(--imp-muted);line-height:1.35;}' +
      '.imp-panel{' +
        'background:var(--imp-surface);border:1px solid var(--imp-border);border-radius:22px;padding:18px;' +
        'display:flex;flex-direction:column;gap:14px;' +
      '}' +
      '.imp-field{display:flex;flex-direction:column;gap:5px;}' +
      '.imp-field-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;}' +
      '@media (max-width:460px){.imp-field-row{grid-template-columns:1fr;}}' +
      '.imp-label{font-size:12px;font-weight:600;color:var(--imp-text);letter-spacing:0.02em;}' +
      '.imp-hint{font-size:11px;color:var(--imp-muted);}' +
      '.imp-input,.imp-textarea{' +
        'width:100%;border:1px solid var(--imp-border-strong);border-radius:12px;' +
        'background:var(--imp-panel);color:var(--imp-text);' +
        'font:400 14px/1.4 ' + FONT_SANS + ';padding:10px 12px;min-height:42px;' +
        'transition:border-color 0.2s ease,background 0.2s ease;' +
      '}' +
      '.imp-textarea{resize:vertical;min-height:68px;}' +
      '.imp-input:focus,.imp-textarea:focus{border-color:var(--imp-ink);background:var(--imp-surface);}' +
      '.imp-check-row{' +
        'display:flex;align-items:center;gap:8px;font-size:13px;color:var(--imp-text);cursor:pointer;min-height:36px;' +
      '}' +
      '.imp-check-row input{width:17px;height:17px;accent-color:var(--imp-ink);cursor:pointer;}' +
      '.imp-qr-box{' +
        'padding:12px;border-radius:14px;background:var(--imp-panel);border:1px dashed var(--imp-border-strong);' +
        'display:flex;flex-direction:column;gap:8px;' +
      '}' +
      '.imp-qr-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;}' +
      '.imp-file-input{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;}' +
      '.imp-btn{' +
        'appearance:none;border:1px solid var(--imp-border-strong);background:var(--imp-surface);color:var(--imp-text);' +
        'font:600 13px/1 ' + FONT_SANS + ';padding:10px 14px;border-radius:12px;cursor:pointer;min-height:40px;' +
        'display:inline-flex;align-items:center;justify-content:center;gap:6px;' +
        'transition:background 0.2s ease,color 0.2s ease,border-color 0.2s ease,transform 0.15s ease;' +
      '}' +
      '.imp-btn:hover{border-color:var(--imp-ink);transform:translateY(-1px);}' +
      '.imp-btn-primary{' +
        'background:var(--imp-ink);color:var(--imp-bg);border-color:var(--imp-ink);' +
      '}' +
      '.imp-btn-primary:hover{opacity:0.92;}' +
      '.imp-downloads{' +
        'display:flex;flex-direction:column;gap:8px;padding-top:12px;border-top:1px solid var(--imp-border);' +
      '}' +
      '.imp-dl-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;}' +
      '@media (max-width:420px){.imp-dl-row{grid-template-columns:1fr;}}' +
      '.imp-status{font-size:12px;color:var(--imp-muted);min-height:16px;}' +
      '@media (prefers-reduced-motion:reduce){.imp-art-slot,.imp-art-frame,.imp-btn,.imp-tab,.imp-model-card{animation:none!important;transition:none!important;}}'
    );
  }

  /* -------------------------------------------------------------------------
   * Ponto de entrada obrigatório: window.impressos(host, ctx)
   * ------------------------------------------------------------------------- */

  mod = function (host, ctx) {
    if (!host) return;
    ctx = ctx || {};
    var pal = getPalette(ctx);
    var isBoutique = isBoutiqueCtx(ctx);
    if (!isBoutique && state.piece === 'etiqueta') {
      state.piece = 'cartao';
    }

    host.innerHTML = '';

    var styleEl = document.createElement('style');
    styleEl.textContent = buildCss(pal);
    host.appendChild(styleEl);

    var root = document.createElement('section');
    root.className = 'imp-root';
    root.setAttribute('aria-label', 'Impressos editoriais');
    host.appendChild(root);

    /* Cabeçalho */
    var head = document.createElement('header');
    head.className = 'imp-head';
    root.appendChild(head);

    var headText = document.createElement('div');
    head.appendChild(headText);

    var kicker = document.createElement('p');
    kicker.className = 'imp-kicker';
    kicker.textContent = 'Coleção Dobras de Seda · Impressos';
    headText.appendChild(kicker);

    var title = document.createElement('h2');
    title.className = 'imp-title';
    title.textContent = isBoutique ? 'Cartões & TAGs Pendentes' : 'Cartões Multifuncionais';
    headText.appendChild(title);

    var sub = document.createElement('p');
    sub.className = 'imp-sub';
    sub.textContent = (ctx.brand || 'Marca') + ' · Assinatura ' + (ctx.code || '') + ' · Orientação ' + (ctx.layout === 'vertical' ? 'vertical' : 'horizontal');
    headText.appendChild(sub);

    /* Seletor de tipo (Etiquetas apenas para Le'Rose Boutique) */
    if (isBoutique) {
      var tabs = document.createElement('div');
      tabs.className = 'imp-tabs';
      tabs.setAttribute('role', 'group');
      tabs.setAttribute('aria-label', 'Tipo de impresso');

      var btnCard = document.createElement('button');
      btnCard.type = 'button';
      btnCard.className = 'imp-tab';
      btnCard.setAttribute('data-piece', 'cartao');
      btnCard.textContent = 'Cartões';

      var btnTag = document.createElement('button');
      btnTag.type = 'button';
      btnTag.className = 'imp-tab';
      btnTag.setAttribute('data-piece', 'etiqueta');
      btnTag.textContent = 'TAGs Pendentes';

      tabs.appendChild(btnCard);
      tabs.appendChild(btnTag);
      head.appendChild(tabs);
    }

    /* Grade principal: Palco + Painel */
    var grid = document.createElement('div');
    grid.className = 'imp-grid';
    root.appendChild(grid);

    /* Coluna esquerda: Palco de visualização + Seletor de propostas */
    var stageWrap = document.createElement('div');
    stageWrap.className = 'imp-stage-wrap';
    grid.appendChild(stageWrap);

    var stageBar = document.createElement('div');
    stageBar.className = 'imp-stage-bar';
    stageWrap.appendChild(stageBar);

    /* Controle Frente / Verso / Par */
    var viewSeg = document.createElement('div');
    viewSeg.className = 'imp-seg';
    viewSeg.setAttribute('role', 'group');
    viewSeg.setAttribute('aria-label', 'Visualização das faces');
    [
      { id: 'par', label: 'Frente & Verso' },
      { id: 'frente', label: 'Frente' },
      { id: 'verso', label: 'Verso' }
    ].forEach(function (v) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'imp-seg-btn';
      b.setAttribute('data-view', v.id);
      b.textContent = v.label;
      viewSeg.appendChild(b);
    });
    stageBar.appendChild(viewSeg);

    /* Controle de tom da frente (apenas cartões) */
    var toneSeg = document.createElement('div');
    toneSeg.className = 'imp-seg imp-tone-seg';
    toneSeg.setAttribute('role', 'group');
    toneSeg.setAttribute('aria-label', 'Tom da frente do cartão');
    [
      { id: 'claro', label: 'Fundo claro' },
      { id: 'tinto', label: 'Fundo seda' }
    ].forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'imp-seg-btn';
      b.setAttribute('data-tone', t.id);
      b.textContent = t.label;
      toneSeg.appendChild(b);
    });
    stageBar.appendChild(toneSeg);

    var canvas = document.createElement('div');
    canvas.className = 'imp-canvas';
    stageWrap.appendChild(canvas);

    var modelsStrip = document.createElement('div');
    modelsStrip.className = 'imp-models-strip';
    stageWrap.appendChild(modelsStrip);

    var modelsHeading = document.createElement('p');
    modelsHeading.className = 'imp-section-label';
    modelsHeading.textContent = 'Propostas artísticas';
    modelsStrip.appendChild(modelsHeading);

    var modelsGrid = document.createElement('div');
    modelsGrid.className = 'imp-models-grid';
    modelsStrip.appendChild(modelsGrid);

    /* Coluna direita: Painel de edição, QR e downloads */
    var panel = document.createElement('aside');
    panel.className = 'imp-panel';
    panel.setAttribute('aria-label', 'Personalização e download');
    grid.appendChild(panel);

    var formContainer = document.createElement('div');
    formContainer.className = 'imp-form-container';
    panel.appendChild(formContainer);

    /* Bloco QR opcional */
    var qrBox = document.createElement('div');
    qrBox.className = 'imp-qr-box';
    panel.appendChild(qrBox);

    var qrTitle = document.createElement('p');
    qrTitle.className = 'imp-section-label';
    qrTitle.style.margin = '0';
    qrTitle.textContent = 'QR Code no verso (opcional)';
    qrBox.appendChild(qrTitle);

    var qrHint = document.createElement('span');
    qrHint.className = 'imp-hint imp-qr-status';
    qrBox.appendChild(qrHint);

    var qrActions = document.createElement('div');
    qrActions.className = 'imp-qr-actions';
    qrBox.appendChild(qrActions);

    var fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/png,image/jpeg';
    fileInput.className = 'imp-file-input';
    qrBox.appendChild(fileInput);

    var btnImportQr = document.createElement('button');
    btnImportQr.type = 'button';
    btnImportQr.className = 'imp-btn';
    btnImportQr.textContent = 'Importar PNG/JPEG';
    qrActions.appendChild(btnImportQr);

    var btnRemoveQr = document.createElement('button');
    btnRemoveQr.type = 'button';
    btnRemoveQr.className = 'imp-btn imp-qr-remove';
    btnRemoveQr.textContent = 'Remover QR';
    qrActions.appendChild(btnRemoveQr);

    var qrToggleLabel = document.createElement('label');
    qrToggleLabel.className = 'imp-check-row imp-qr-toggle-wrap';
    var qrToggle = document.createElement('input');
    qrToggle.type = 'checkbox';
    var qrToggleText = document.createElement('span');
    qrToggleText.textContent = 'Exibir QR nesta peça';
    qrToggleLabel.appendChild(qrToggle);
    qrToggleLabel.appendChild(qrToggleText);
    qrBox.appendChild(qrToggleLabel);

    /* Bloco Downloads SVG */
    var dlWrap = document.createElement('div');
    dlWrap.className = 'imp-downloads';
    panel.appendChild(dlWrap);

    var dlHeading = document.createElement('p');
    dlHeading.className = 'imp-section-label';
    dlHeading.style.margin = '0';
    dlHeading.textContent = 'Baixar arte vetorial (SVG)';
    dlWrap.appendChild(dlHeading);

    var dlRow = document.createElement('div');
    dlRow.className = 'imp-dl-row';
    dlWrap.appendChild(dlRow);

    var btnDlFront = document.createElement('button');
    btnDlFront.type = 'button';
    btnDlFront.className = 'imp-btn';
    btnDlFront.textContent = 'Baixar Frente';
    dlRow.appendChild(btnDlFront);

    var btnDlBack = document.createElement('button');
    btnDlBack.type = 'button';
    btnDlBack.className = 'imp-btn';
    btnDlBack.textContent = 'Baixar Verso';
    dlRow.appendChild(btnDlBack);

    var btnDlPair = document.createElement('button');
    btnDlPair.type = 'button';
    btnDlPair.className = 'imp-btn imp-btn-primary';
    btnDlPair.textContent = 'Baixar Par Completo (Frente + Verso)';
    dlWrap.appendChild(btnDlPair);

    var dlStatus = document.createElement('div');
    dlStatus.className = 'imp-status';
    dlStatus.setAttribute('aria-live', 'polite');
    dlWrap.appendChild(dlStatus);

    /* -----------------------------------------------------------------------
     * Funções de renderização parcial (preservam foco e campos)
     * ----------------------------------------------------------------------- */

    function getCurrentSvgs() {
      if (state.piece === 'etiqueta' && isBoutique) {
        var sh = tagShapeData(state.tagModel);
        return {
          front: buildTagFrontSvg(ctx, state.tagModel),
          back: buildTagBackSvg(ctx, state.tagModel),
          w: sh.W,
          h: sh.H,
          isVert: true,
          modelId: state.tagModel
        };
      }
      var isVert = ctx.layout === 'vertical';
      return {
        front: buildCardFrontSvg(ctx, state.cardModel, state.cardTone),
        back: buildCardBackSvg(ctx, state.cardModel),
        w: isVert ? 500 : 900,
        h: isVert ? 900 : 500,
        isVert: isVert,
        modelId: state.cardModel
      };
    }

    let atualizarProducao;
    function renderStage() {
      if(atualizarProducao) atualizarProducao();
      var svgs = getCurrentSvgs();
      var isTagPreview = state.piece === 'etiqueta' && isBoutique;
      var cordColor = (ctx && ctx.gold) ? ctx.gold : '#c9a66b';
      canvas.innerHTML = '';
      canvas.className = 'imp-canvas ' + (state.viewMode === 'par' ? 'imp-pair' : 'imp-single');

      function addSlot(svgMarkup, caption) {
        var slot = document.createElement('div');
        slot.className = 'imp-art-slot';
        if (isTagPreview) {
          var cord = document.createElement('div');
          cord.className = 'imp-tag-cord';
          cord.setAttribute('aria-hidden', 'true');
          cord.style.cssText = 'line-height:0;margin:0 auto -12px;position:relative;z-index:2;pointer-events:none;';
          cord.innerHTML =
            '<svg width="68" height="44" viewBox="0 0 68 44" fill="none" xmlns="http://www.w3.org/2000/svg">' +
              '<path d="M34 42 C30 28 20 14 34 4 C48 14 38 28 34 42" stroke="' + cordColor + '" stroke-width="2.2" stroke-linecap="round"/>' +
              '<path d="M34 42 C32 30 25 18 34 7" stroke="#ffffff" stroke-opacity="0.45" stroke-width="0.9" stroke-linecap="round"/>' +
              '<circle cx="34" cy="40" r="2.2" fill="' + cordColor + '"/>' +
            '</svg>';
          slot.appendChild(cord);
        }
        var frame = document.createElement('div');
        frame.className = 'imp-art-frame' + (svgs.isVert ? ' imp-frame-vert' : '');
        frame.innerHTML = svgMarkup;
        var cap = document.createElement('span');
        cap.className = 'imp-art-label';
        cap.textContent = isTagPreview ? caption + ' · TAG pendente (furo + respiro)' : caption;
        slot.appendChild(frame);
        slot.appendChild(cap);
        if (isTagPreview) {
          var simNote = document.createElement('span');
          simNote.className = 'imp-art-sim-note';
          simNote.style.cssText = 'display:block;font-size:11px;opacity:.76;margin-top:2px;text-align:center;';
          simNote.textContent = 'Cordão ilustrativo só na simulação · fora da arte final';
          slot.appendChild(simNote);
        }
        canvas.appendChild(slot);
      }

      if (state.viewMode === 'par' || state.viewMode === 'frente') {
        addSlot(svgs.front, 'Frente');
      }
      if (state.viewMode === 'par' || state.viewMode === 'verso') {
        addSlot(svgs.back, 'Verso');
      }
    }

    function renderModels() {
      var list = (state.piece === 'etiqueta' && isBoutique) ? TAG_MODELS : CARD_MODELS;
      var activeId = (state.piece === 'etiqueta' && isBoutique) ? state.tagModel : state.cardModel;
      modelsGrid.innerHTML = '';

      list.forEach(function (m) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'imp-model-card';
        btn.setAttribute('aria-pressed', m.id === activeId ? 'true' : 'false');

        var thumb = document.createElement('div');
        thumb.className = 'imp-thumb';
        thumb.innerHTML = (state.piece === 'etiqueta' && isBoutique)
          ? buildTagFrontSvg(ctx, m.id)
          : buildCardFrontSvg(ctx, m.id, state.cardTone);

        var name = document.createElement('span');
        name.className = 'imp-model-name';
        name.textContent = m.nome;

        var desc = document.createElement('span');
        desc.className = 'imp-model-desc';
        desc.textContent = m.desc;

        btn.appendChild(thumb);
        btn.appendChild(name);
        btn.appendChild(desc);

        btn.addEventListener('click', function () {
          if (state.piece === 'etiqueta' && isBoutique) {
            state.tagModel = m.id;
          } else {
            state.cardModel = m.id;
          }
          syncModelPressed();
          renderStage();
        });

        modelsGrid.appendChild(btn);
      });
    }

    function syncModelPressed() {
      var activeId = (state.piece === 'etiqueta' && isBoutique) ? state.tagModel : state.cardModel;
      var list = (state.piece === 'etiqueta' && isBoutique) ? TAG_MODELS : CARD_MODELS;
      var cards = modelsGrid.querySelectorAll('.imp-model-card');
      for (var i = 0; i < cards.length; i++) {
        cards[i].setAttribute('aria-pressed', list[i] && list[i].id === activeId ? 'true' : 'false');
      }
    }

    function makeField(labelText, value, placeholder, onInput, isTextarea) {
      var wrap = document.createElement('div');
      wrap.className = 'imp-field';
      var lbl = document.createElement('label');
      lbl.className = 'imp-label';
      var id = nextUid('fld');
      lbl.setAttribute('for', id);
      lbl.textContent = labelText;

      var input = document.createElement(isTextarea ? 'textarea' : 'input');
      if (!isTextarea) input.type = 'text';
      input.id = id;
      input.className = isTextarea ? 'imp-textarea' : 'imp-input';
      input.value = value || '';
      input.placeholder = placeholder || '';
      input.addEventListener('input', function () {
        onInput(input.value);
        renderStage();
      });

      wrap.appendChild(lbl);
      wrap.appendChild(input);
      return wrap;
    }

    function renderForm() {
      formContainer.innerHTML = '';

      var secTitle = document.createElement('p');
      secTitle.className = 'imp-section-label';
      secTitle.textContent = (state.piece === 'etiqueta' && isBoutique)
        ? 'Dados da etiqueta (opcionais)'
        : 'Verso editável do cartão (opcional)';
      formContainer.appendChild(secTitle);

      var box = document.createElement('div');
      box.style.display = 'flex';
      box.style.flexDirection = 'column';
      box.style.gap = '10px';
      formContainer.appendChild(box);

      if (state.piece === 'etiqueta' && isBoutique) {
        box.appendChild(makeField(
          'Preço',
          state.tag.preco,
          'Opcional (deixe vazio para preencher à mão)',
          function (v) { state.tag.preco = v; },
          false
        ));

        var row = document.createElement('div');
        row.className = 'imp-field-row';
        row.appendChild(makeField(
          'Tamanho (ou vazio p/ caneta)',
          state.tag.tamanho,
          'Vazio para preencher à caneta',
          function (v) { state.tag.tamanho = v; },
          false
        ));
        row.appendChild(makeField(
          'Referência (opcional)',
          state.tag.referencia,
          'Opcional (código interno)',
          function (v) { state.tag.referencia = v; },
          false
        ));
        box.appendChild(row);

        box.appendChild(makeField(
          'Nota ou cuidado da peça',
          state.tag.nota,
          'Opcional',
          function (v) { state.tag.nota = v; },
          true
        ));

        var tagHint = document.createElement('p');
        tagHint.className = 'imp-sub';
        tagHint.textContent = 'TAG pendente física com furo de fixação e respiro no topo. Deixe preço ou tamanho vazios para preencher à caneta.';
        box.appendChild(tagHint);
      } else {
        box.appendChild(makeField(
          'Título ou uso do cartão',
          state.card.titulo,
          'Opcional (ex.: título, nome ou função)',
          function (v) { state.card.titulo = v; },
          false
        ));
        box.appendChild(makeField(
          'Linha 1',
          state.card.linha1,
          'Opcional',
          function (v) { state.card.linha1 = v; },
          false
        ));
        box.appendChild(makeField(
          'Linha 2',
          state.card.linha2,
          'Opcional',
          function (v) { state.card.linha2 = v; },
          false
        ));
        box.appendChild(makeField(
          'Linha 3',
          state.card.linha3,
          'Opcional',
          function (v) { state.card.linha3 = v; },
          false
        ));
        box.appendChild(makeField(
          'Mensagem ou observação',
          state.card.nota,
          'Opcional',
          function (v) { state.card.nota = v; },
          true
        ));

        var pautaLabel = document.createElement('label');
        pautaLabel.className = 'imp-check-row';
        var pautaCheck = document.createElement('input');
        pautaCheck.type = 'checkbox';
        pautaCheck.checked = !!state.card.pautas;
        pautaCheck.addEventListener('change', function () {
          state.card.pautas = pautaCheck.checked;
          renderStage();
        });
        var pautaSpan = document.createElement('span');
        pautaSpan.textContent = 'Mostrar pautas para escrita manual quando vazio';
        pautaLabel.appendChild(pautaCheck);
        pautaLabel.appendChild(pautaSpan);
        box.appendChild(pautaLabel);
      }
    }

    function syncControls() {
      /* Abas Cartão / Etiqueta */
      var pieceBtns = host.querySelectorAll('.imp-tab');
      for (var i = 0; i < pieceBtns.length; i++) {
        pieceBtns[i].setAttribute('aria-pressed', pieceBtns[i].getAttribute('data-piece') === state.piece ? 'true' : 'false');
      }

      /* Visualização Frente / Verso / Par */
      var viewBtns = host.querySelectorAll('[data-view]');
      for (var j = 0; j < viewBtns.length; j++) {
        viewBtns[j].setAttribute('aria-pressed', viewBtns[j].getAttribute('data-view') === state.viewMode ? 'true' : 'false');
      }

      /* Tom da frente (somente cartões) */
      toneSeg.style.display = (state.piece === 'etiqueta' && isBoutique) ? 'none' : 'inline-flex';
      var toneBtns = host.querySelectorAll('[data-tone]');
      for (var k = 0; k < toneBtns.length; k++) {
        toneBtns[k].setAttribute('aria-pressed', toneBtns[k].getAttribute('data-tone') === state.cardTone ? 'true' : 'false');
      }

      /* Estado do QR */
      var hasQr = !!state.qr.dataUrl;
      qrHint.textContent = hasQr
        ? ('Imagem carregada: ' + (state.qr.fileName || 'QR importado'))
        : 'Importe uma imagem PNG ou JPEG local para embutir no SVG.';
      btnRemoveQr.style.display = hasQr ? 'inline-flex' : 'none';
      qrToggleLabel.style.display = hasQr ? 'flex' : 'none';
      qrToggle.checked = (state.piece === 'etiqueta' && isBoutique) ? !!state.qr.onTag : !!state.qr.onCard;
    }

    /* -----------------------------------------------------------------------
     * Eventos
     * ----------------------------------------------------------------------- */

    var pieceTabBtns = host.querySelectorAll('.imp-tab');
    for (var pi = 0; pi < pieceTabBtns.length; pi++) {
      pieceTabBtns[pi].addEventListener('click', function (ev) {
        var nextPiece = ev.currentTarget.getAttribute('data-piece');
        if (nextPiece === state.piece) return;
        state.piece = nextPiece;
        syncControls();
        renderModels();
        renderForm();
        renderStage();
      });
    }

    var viewButtons = host.querySelectorAll('[data-view]');
    for (var vi = 0; vi < viewButtons.length; vi++) {
      viewButtons[vi].addEventListener('click', function (ev) {
        state.viewMode = ev.currentTarget.getAttribute('data-view');
        syncControls();
        renderStage();
      });
    }

    var toneButtons = host.querySelectorAll('[data-tone]');
    for (var ti = 0; ti < toneButtons.length; ti++) {
      toneButtons[ti].addEventListener('click', function (ev) {
        state.cardTone = ev.currentTarget.getAttribute('data-tone');
        syncControls();
        renderModels();
        renderStage();
      });
    }

    btnImportQr.addEventListener('click', function () {
      fileInput.click();
    });

    fileInput.addEventListener('change', function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) return;
      if (!/^image\/(png|jpeg)$/i.test(file.type)) {
        dlStatus.textContent = 'Selecione uma imagem PNG ou JPEG.';
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        state.qr.dataUrl = String(reader.result || '');
        state.qr.fileName = file.name || 'qr.png';
        state.qr.onCard = true;
        state.qr.onTag = true;
        fileInput.value = '';
        dlStatus.textContent = 'QR importado e pronto para o SVG.';
        syncControls();
        renderStage();
      };
      reader.onerror = function () {
        dlStatus.textContent = 'Não foi possível ler a imagem selecionada.';
      };
      reader.readAsDataURL(file);
    });

    btnRemoveQr.addEventListener('click', function () {
      state.qr.dataUrl = '';
      state.qr.fileName = '';
      dlStatus.textContent = 'QR removido.';
      syncControls();
      renderStage();
    });

    qrToggle.addEventListener('change', function () {
      if (state.piece === 'etiqueta' && isBoutique) {
        state.qr.onTag = qrToggle.checked;
      } else {
        state.qr.onCard = qrToggle.checked;
      }
      renderStage();
    });

    function saveFile(suffix, svgString) {
      var codeSlug = slugFile(ctx.code || 'marca');
      var pieceSlug = (state.piece === 'etiqueta' && isBoutique) ? 'etiqueta' : 'cartao';
      var modelSlug = slugFile((state.piece === 'etiqueta' && isBoutique) ? state.tagModel : state.cardModel);
      var filename = 'dobras-' + codeSlug + '-' + pieceSlug + '-' + modelSlug + '-' + suffix + '.svg';
      if (typeof ctx.save === 'function') {
        ctx.save(filename, svgString);
        dlStatus.textContent = 'Download iniciado: ' + filename;
      } else {
        dlStatus.textContent = 'Função de download indisponível neste contexto.';
      }
    }

    btnDlFront.addEventListener('click', function () {
      var svgs = getCurrentSvgs();
      saveFile('frente', svgs.front);
    });

    btnDlBack.addEventListener('click', function () {
      var svgs = getCurrentSvgs();
      saveFile('verso', svgs.back);
    });

    btnDlPair.addEventListener('click', function () {
      var svgs = getCurrentSvgs();
      var pair = buildPairSvg(
        svgs.front,
        svgs.back,
        svgs.w,
        svgs.h,
        (ctx.brand || 'Marca') + ' Frente e Verso'
      );
      saveFile('frente-verso', pair);
    });

    atualizarProducao=window.producaoSeda(host,ctx,()=>{
      const s=getCurrentSvgs(),tag=state.piece==='etiqueta'&&isBoutique
      const mm=svg=>/^<svg [^>]*width=/.test(svg)?svg:svg.replace('<svg ', '<svg width="'+s.w/10+'mm" height="'+s.h/10+'mm" ')
      const files={'Verso':mm(s.back)}
      if(tag){
        const sh=tagShapeData(s.modelId)
        files.Corte=mm('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+s.w+' '+s.h+'"><g fill="none" stroke="#b71046" stroke-width="1"><path d="'+sh.path+'"/><circle cx="'+sh.holeX+'" cy="'+sh.holeY+'" r="14"/></g></svg>')
      }
      if(tag&&s.modelId==='barra')files.CorteVerso=files.Corte.replace(tagShapeData('barra').path,'M0 0H500V900L0 755Z')
      return {modeloId:s.modelId,kind:tag?'Etiqueta':'Cartão',model:couture[s.modelId]?.nome||({portico:'Pórtico',vies:'Viés',mare:'Maré',plissado:'Plissado de Seda',atelier:'Atelier Editorial',selo:'Selo e Fita',arco:'Arco',gota:'Gota',fitadupla:'Fita dupla'})[s.modelId]||s.modelId,size:s.w/10+' × '+s.h/10+' mm'+(tag&&!couture[s.modelId]?' (prancha com corte interno)':''),stock:'A definir',front:mm(s.front),files}
    })
    /* Renderização inicial */
    syncControls();
    renderModels();
    renderForm();
    renderStage();
  };
})();

impSeda.set(ctx.brand,mod)} impSeda.get(ctx.brand)(host,ctx) };