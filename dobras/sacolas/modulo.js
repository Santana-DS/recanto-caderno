window.sacolas = function (host, ctx) {
  'use strict';
  ctx = ctx || {};
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var safeColor = function (c, fb) {
    return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(c || '').trim()) ? String(c).trim() : fb;
  };
  var code = String(ctx.code || '1A');
  var brand = String(ctx.brand || 'Le’Rose Boutique');
  var bg = safeColor(ctx.bg, '#ffffff');
  var ink = safeColor(ctx.ink, '#771122');
  var gold = safeColor(ctx.gold, '#ceaa77');
  var isLR = /^1[a-z]?$/i.test(code) || /rose/i.test(brand);

  var uid = 'sac' + Math.floor(Math.random() * 1e6);
  var getLogo = function (tipo, c1, c2) {
    if (typeof ctx.logo !== 'function') return '';
    try {
      return String(ctx.logo(tipo, c1 || ink, c2 || gold) || '');
    } catch (e) {
      return '';
    }
  };
  var placeLogo = function (tipo, x, y, w, h, c1, c2) {
    var raw = getLogo(tipo, c1, c2);
    if (!raw) return '';
    return raw.replace(
      /<svg\b([^>]*)>/i,
      '<svg$1 x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid meet">'
    );
  };

  var SIZES = {
    P: { k: 'P', nome: 'Pequena', cm: '18 × 22 × 8 cm', w: 180, h: 220, d: 80, px: [148, 181, 66] },
    M: { k: 'M', nome: 'Média', cm: '25 × 30 × 10 cm', w: 250, h: 300, d: 100, px: [184, 221, 74] },
    G: { k: 'G', nome: 'Grande', cm: '32 × 40 × 12 cm', w: 320, h: 400, d: 120, px: [192, 240, 72] }
  };
  var MODELS = {
    atelier: { k: 'atelier', nome: 'Atelier Dobra', sub: 'Fita diagonal em relevo de seda' },
    couture: { k: 'couture', nome: 'Couture Plissada', sub: 'Moldura arquitetônica e sanfona plissada' },
    vitrine: { k: 'vitrine', nome: 'Vitrine Arco', sub: 'Arco editorial contrastado com filete champagne' }
  };
  var PAPERS = {
    algodao: { k: 'algodao', nome: 'Algodão Marfim', tone: 'light', base: '#faf6ef', shade: '#efe6d8' },
    seda: { k: 'seda', nome: 'Cartão Vinho Seda', tone: 'dark', base: ink, shade: '#3a0812' },
    perola: { k: 'perola', nome: 'Couché Pérola', tone: 'bg', base: bg, shade: '#ece7e1' }
  };
  var HANDLES = {
    gorgurao: { k: 'gorgurao', nome: 'Fita Gorgurão' },
    cordao: { k: 'cordao', nome: 'Cordão Torcido' },
    cetim: { k: 'cetim', nome: 'Laço de Cetim' }
  };

  var css = [
    '.sac-wrap{--bg:' + bg + ';--ink:' + ink + ';--gold:' + gold + ';font-family:Georgia,"Times New Roman",serif;color:var(--ink);background:linear-gradient(160deg,#fbf8f4 0%,#f3ebe2 100%);border-radius:18px;padding:18px;box-sizing:border-box;border:1px solid rgba(119,17,34,.12);overflow:hidden}',
    '.sac-wrap *{box-sizing:border-box}',
    '.sac-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px;border-bottom:1px solid rgba(119,17,34,.14);padding-bottom:12px;margin-bottom:16px}',
    '.sac-kicker{font:600 10px/1.2 system-ui,-apple-system,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--gold)}',
    '.sac-title{margin:4px 0 0;font-size:clamp(20px,3.2vw,28px);font-weight:500;letter-spacing:.02em;color:var(--ink)}',
    '.sac-badge{font:600 11px/1 system-ui,-apple-system,sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:6px 11px;border-radius:999px;border:1px solid var(--gold);background:rgba(255,255,255,.72);color:var(--ink)}',
    '.sac-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(260px,.85fr);gap:18px;align-items:start}',
    '@media(max-width:760px){.sac-grid{grid-template-columns:1fr}}',
    '.sac-stage-card{background:radial-gradient(circle at 50% 34%,#ffffff 0%,#f4ede4 72%,#e9dfd3 100%);border-radius:16px;border:1px solid rgba(119,17,34,.1);padding:14px;display:flex;flex-direction:column;align-items:center;gap:12px;position:relative}',
    '.sac-stage{width:100%;height:340px;display:flex;align-items:center;justify-content:center;perspective:980px;cursor:grab;touch-action:none;user-select:none;position:relative;overflow:hidden}',
    '.sac-stage:active{cursor:grabbing}',
    '.sac-shadow{position:absolute;bottom:22px;width:190px;height:34px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(45,15,20,.26) 0%,rgba(45,15,20,0) 72%);pointer-events:none;transition:transform .25s ease}',
    '.sac-bag{position:relative;transform-style:preserve-3d;transition:width .35s ease,height .35s ease}',
    '.sac-face{position:absolute;top:0;left:0;backface-visibility:hidden;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}',
    '.sac-face svg{display:block;width:100%;height:100%}',
    '.sac-sheen{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:.55;transition:opacity .25s ease}',
    '.sac-handle{position:absolute;left:50%;pointer-events:none;transform-style:preserve-3d}',
    '.sac-handle svg{display:block;width:100%;height:100%;overflow:visible}',
    '.sac-views{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;width:100%}',
    '.sac-btn,.sac-chip{font:600 11px/1.1 system-ui,-apple-system,sans-serif;letter-spacing:.06em;border:1px solid rgba(119,17,34,.2);background:#fff;color:var(--ink);padding:7px 11px;border-radius:999px;cursor:pointer;transition:all .18s ease}',
    '.sac-btn:hover,.sac-chip:hover{border-color:var(--gold);transform:translateY(-1px)}',
    '.sac-btn.on,.sac-chip.on{background:var(--ink);color:#fff;border-color:var(--ink)}',
    '.sac-panel{display:flex;flex-direction:column;gap:12px}',
    '.sac-box{background:rgba(255,255,255,.78);border:1px solid rgba(119,17,34,.11);border-radius:14px;padding:12px 13px}',
    '.sac-lbl{font:700 10px/1.2 system-ui,-apple-system,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin:0 0 8px}',
    '.sac-row{display:flex;flex-wrap:wrap;gap:6px}',
    '.sac-models{display:grid;grid-template-columns:1fr;gap:6px}',
    '.sac-mcard{text-align:left;padding:9px 11px;border-radius:11px;border:1px solid rgba(119,17,34,.16);background:#fff;cursor:pointer;transition:all .18s ease}',
    '.sac-mcard strong{display:block;font:600 13px/1.2 Georgia,serif;color:var(--ink)}',
    '.sac-mcard span{display:block;font:400 11px/1.3 system-ui,-apple-system,sans-serif;color:#6c575a;margin-top:2px}',
    '.sac-mcard.on{background:var(--ink);border-color:var(--ink)}',
    '.sac-mcard.on strong{color:#fff}',
    '.sac-mcard.on span{color:#f0dfca}',
    '.sac-meta{display:flex;justify-content:space-between;align-items:center;font:500 11px/1.3 system-ui,-apple-system,sans-serif;color:#5c464a;width:100%;padding:0 4px}',
    '.sac-dl{display:grid;grid-template-columns:1fr 1fr;gap:6px}',
    '.sac-dl .sac-btn{border-radius:10px;padding:9px 8px;text-align:center}',
    '.sac-dl .sac-btn.primary{grid-column:1/-1;background:linear-gradient(135deg,var(--ink),#4f0b17);color:#fff;border-color:var(--gold)}',
    '.sac-lock{text-align:center;padding:34px 20px;background:rgba(255,255,255,.85);border-radius:16px;border:1px dashed var(--gold)}',
    '.sac-lock-logo{width:72px;height:72px;margin:0 auto 12px}',
    '.sac-lock p{max-width:440px;margin:8px auto 0;font:400 13px/1.5 system-ui,-apple-system,sans-serif;color:#5a4649}'
  ].join('');

  if (!isLR) {
    host.innerHTML =
      '<style>' + css + '</style>' +
      '<div class="sac-wrap">' +
      '<div class="sac-lock">' +
      '<div class="sac-lock-logo">' + getLogo('simbolo', ink, gold) + '</div>' +
      '<div class="sac-kicker">Coleção Dobras de Seda · Exclusivo Le’Rose</div>' +
      '<h2 class="sac-title">Sacolas disponíveis apenas para Le’Rose Boutique</h2>' +
      '<p>A assinatura ativa (' + esc(code) + ' · ' + esc(brand) + ') recebe cartões, paletas e vinhetas. Selecione Le’Rose Boutique (1A ou 1F) no seletor global para explorar as sacolas 3D.</p>' +
      '</div></div>';
    return;
  }

  var st = {
    model: 'atelier',
    size: 'M',
    paper: 'algodao',
    handle: 'gorgurao',
    foil: true,
    rotY: -26,
    rotX: -8,
    auto: true
  };

  var palette = function () {
    var p = PAPERS[st.paper];
    var dark = p.tone === 'dark';
    return {
      fill: p.base,
      shade: p.shade,
      fg: dark ? '#faf6ef' : ink,
      sub: dark ? 'rgba(250,246,239,.26)' : 'rgba(119,17,34,.14)',
      accent: st.foil ? 'url(#' + uid + 'foil)' : (dark ? 'rgba(250,246,239,.22)' : 'rgba(119,17,34,.16)'),
      foilHex: st.foil ? gold : (dark ? '#d7c6b6' : ink)
    };
  };

  var foilDefs = function (idPrefix) {
    return (
      '<defs>' +
      '<linearGradient id="' + idPrefix + 'foil" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="' + gold + '"/>' +
      '<stop offset="38%" stop-color="#f7e7c8"/>' +
      '<stop offset="68%" stop-color="' + gold + '"/>' +
      '<stop offset="100%" stop-color="#a8804a"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + idPrefix + 'silk" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#ffffff" stop-opacity=".22"/>' +
      '<stop offset="50%" stop-color="#000000" stop-opacity="0"/>' +
      '<stop offset="100%" stop-color="#000000" stop-opacity=".12"/>' +
      '</linearGradient>' +
      '</defs>'
    );
  };

  var faceArt = function (face, W, H, idPrefix) {
    var pal = palette();
    var m = st.model;
    if(st.foil)pal.accent='url(#'+idPrefix+'foil)';
    var out = [];
    out.push('<rect width="' + W + '" height="' + H + '" fill="' + pal.fill + '"/>');
    out.push('<rect width="' + W + '" height="' + H + '" fill="url(#' + idPrefix + 'silk)"/>');
    out.push('<line x1="0" y1="' + (H * 0.11).toFixed(1) + '" x2="' + W + '" y2="' + (H * 0.11).toFixed(1) + '" stroke="' + pal.sub + '" stroke-width="0.9" stroke-dasharray="3 3"/>');

    if (face === 'frente' || face === 'verso') {
      var isFront = face === 'frente';
      if (m === 'atelier') {
        var d1 = isFront
          ? 'M0,' + (H * 0.72).toFixed(1) + ' Q' + (W * 0.42).toFixed(1) + ',' + (H * 0.56).toFixed(1) + ' ' + W + ',' + (H * 0.34).toFixed(1) + ' L' + W + ',' + (H * 0.48).toFixed(1) + ' Q' + (W * 0.48).toFixed(1) + ',' + (H * 0.7).toFixed(1) + ' 0,' + (H * 0.86).toFixed(1) + ' Z'
          : 'M0,' + (H * 0.36).toFixed(1) + ' Q' + (W * 0.54).toFixed(1) + ',' + (H * 0.58).toFixed(1) + ' ' + W + ',' + (H * 0.74).toFixed(1) + ' L' + W + ',' + (H * 0.83).toFixed(1) + ' Q' + (W * 0.52).toFixed(1) + ',' + (H * 0.67).toFixed(1) + ' 0,' + (H * 0.45).toFixed(1) + ' Z';
        out.push('<path d="' + d1 + '" fill="' + pal.shade + '" opacity=".85"/>');
        out.push('<path d="' + d1 + '" fill="none" stroke="' + pal.accent + '" stroke-width="' + (st.foil ? '2.2' : '1') + '"/>');
      } else if (m === 'couture') {
        var pad = Math.min(W, H) * 0.08;
        out.push('<rect x="' + pad + '" y="' + (H * 0.15) + '" width="' + (W - pad * 2) + '" height="' + (H * 0.76) + '" rx="3" fill="none" stroke="' + pal.accent + '" stroke-width="' + (st.foil ? '1.8' : '1') + '"/>');
        out.push('<rect x="' + (pad + 5) + '" y="' + (H * 0.15 + 5) + '" width="' + (W - (pad + 5) * 2) + '" height="' + (H * 0.76 - 10) + '" rx="2" fill="none" stroke="' + pal.sub + '" stroke-width="0.9"/>');
        for (var i = 0; i < 5; i++) {
          var py = H * 0.76 + i * 5.5;
          out.push('<line x1="' + (pad + 12) + '" y1="' + py + '" x2="' + (W - pad - 12) + '" y2="' + py + '" stroke="' + pal.sub + '" stroke-width="0.8"/>');
        }
      } else {
        var ax = W * 0.14, aw = W * 0.72, ay = H * 0.2, ah = H * 0.71, r = aw / 2;
        var arch = 'M' + ax + ',' + (ay + ah) + ' L' + ax + ',' + (ay + r) + ' A' + r + ',' + r + ' 0 0 1 ' + (ax + aw) + ',' + (ay + r) + ' L' + (ax + aw) + ',' + (ay + ah) + ' Z';
        out.push('<path d="' + arch + '" fill="' + pal.shade + '" opacity="' + (isFront ? '.78' : '.48') + '" stroke="' + pal.accent + '" stroke-width="' + (st.foil ? '2' : '1') + '"/>');
      }

      var eh = H * 0.068;
      var ex1 = W * 0.34, ex2 = W * 0.66;
      out.push('<circle cx="' + ex1 + '" cy="' + eh + '" r="3.6" fill="#231215" stroke="' + pal.accent + '" stroke-width="1.6"/>');
      out.push('<circle cx="' + ex2 + '" cy="' + eh + '" r="3.6" fill="#231215" stroke="' + pal.accent + '" stroke-width="1.6"/>');

      if (isFront) {
        var lw = W * (st.size === 'G' ? 0.52 : 0.62);
        var lh = H * 0.36;
        var lx = (W - lw) / 2;
        var ly = H * (m === 'vitrine' ? 0.35 : 0.28);
        var logoType = st.size === 'G' ? 'horizontal' : 'vertical';
        out.push(placeLogo(logoType, lx, ly, lw, lh, pal.fg, pal.foilHex));
        if (st.foil) {
          out.push('<line x1="' + (W * 0.32) + '" y1="' + (H * 0.87) + '" x2="' + (W * 0.68) + '" y2="' + (H * 0.87) + '" stroke="' + pal.accent + '" stroke-width="1.4"/>');
        }
      } else {
        var sw = Math.min(W, H) * 0.26;
        out.push(placeLogo('simbolo', (W - sw) / 2, H * 0.34, sw, sw, pal.fg, pal.foilHex));
        out.push('<text x="' + (W / 2) + '" y="' + (H * 0.72) + '" text-anchor="middle" fill="' + pal.fg + '" font-family="Georgia,serif" font-size="' + (Math.max(8, W * 0.042)).toFixed(1) + '" letter-spacing="2.2" opacity=".78">DOBRAS DE SEDA</text>');
        out.push('<line x1="' + (W * 0.38) + '" y1="' + (H * 0.77) + '" x2="' + (W * 0.62) + '" y2="' + (H * 0.77) + '" stroke="' + pal.accent + '" stroke-width="1.2"/>');
      }
    } else {
      out.push('<line x1="' + (W / 2) + '" y1="0" x2="' + (W / 2) + '" y2="' + H + '" stroke="' + pal.sub + '" stroke-width="1.2"/>');
      out.push('<path d="M0,' + H + ' L' + (W / 2) + ',' + (H - W * 0.42) + ' L' + W + ',' + H + '" fill="none" stroke="' + pal.sub + '" stroke-width="1"/>');
      if (m === 'couture') {
        for (var j = 1; j < 7; j++) {
          var yy = H * (0.16 + j * 0.1);
          out.push('<path d="M' + (W * 0.14) + ',' + yy + ' L' + (W * 0.5) + ',' + (yy + 7) + ' L' + (W * 0.86) + ',' + yy + '" fill="none" stroke="' + pal.accent + '" stroke-width="1.1" opacity=".85"/>');
        }
      } else {
        var sym = Math.min(W * 0.58, 42);
        out.push(placeLogo('simbolo', (W - sym) / 2, H * 0.42, sym, sym, pal.fg, pal.foilHex));
        out.push('<path d="M' + (W * 0.18) + ',' + (H * 0.24) + ' Q' + (W * 0.5) + ',' + (H * 0.2) + ' ' + (W * 0.82) + ',' + (H * 0.24) + '" fill="none" stroke="' + pal.accent + '" stroke-width="1.3"/>');
        out.push('<path d="M' + (W * 0.18) + ',' + (H * 0.76) + ' Q' + (W * 0.5) + ',' + (H * 0.8) + ' ' + (W * 0.82) + ',' + (H * 0.76) + '" fill="none" stroke="' + pal.accent + '" stroke-width="1.3"/>');
      }
    }
    return out.join('');
  };

  var buildFaceSVG = function (face, forExport) {
    var sz = SIZES[st.size];
    var isSide = face === 'lateral-e' || face === 'lateral-d';
    var W = isSide ? sz.d : sz.w;
    var H = sz.h;
    if(economy){
      const w=W*scale/100,h=Math.min(H*.66,w*1.16)
      const base=forExport?'':'<rect width="100%" height="100%" fill="'+(kraft==='pardo'?'#c79860':'#fffdf5')+'"/>'
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="'+W+'mm" height="'+H+'mm">'+base+(face==='frente'?placeLogo(ctx.layout,(W-w)/2,(H-h)/2+H*.035,w,h,single,single):'')+'</svg>'
    }
    var pfx = forExport ? 'exp_' + face.replace('-', '') + '_' : uid;
    var sizeAttr = forExport ? ' width="' + W + 'mm" height="' + H + 'mm"' : '';
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '"' + sizeAttr + '>' +
      foilDefs(pfx) +
      faceArt(face, W, H, pfx) +
      '</svg>'
    );
  };

  var buildDielineSVG = function () {
    var sz = SIZES[st.size];
    var W = sz.w, H = sz.h, D = sz.d;
    var pad = 28, glue = 22, topFlap = 24, botFlap = Math.round(D * 0.62);
    var totalW = pad * 2 + glue + D + W + D + W;
    var totalH = pad * 2 + topFlap + H + botFlap + 38;
    var x0 = pad + glue, y0 = pad + topFlap;
    var pal = palette();
    var pfx = 'die_';
    var panels = [
      { f: 'lateral-e', x: x0, w: D },
      { f: 'frente', x: x0 + D, w: W },
      { f: 'lateral-d', x: x0 + D + W, w: D },
      { f: 'verso', x: x0 + D + W + D, w: W }
    ];
    var body = panels.map(function (p) {
      return '<g transform="translate(' + p.x + ',' + y0 + ')">' + faceArt(p.f, p.w, H, pfx) + '<rect width="' + p.w + '" height="' + H + '" fill="none" stroke="#8a7276" stroke-width="0.9" stroke-dasharray="5 4"/></g>';
    }).join('');
    var info = esc(brand + ' · ' + MODELS[st.model].nome + ' · Tam. ' + sz.k + ' (' + sz.cm + ') · ' + PAPERS[st.paper].nome + ' · ' + HANDLES[st.handle].nome + (st.foil ? ' · Detalhes champagne' : ' · Detalhes planos'));
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + totalW + ' ' + totalH + '" width="' + totalW + 'mm" height="' + totalH + 'mm">' +
      foilDefs(pfx) +
      '<rect width="' + totalW + '" height="' + totalH + '" fill="#ffffff"/>' +
      '<polygon points="' + pad + ',' + (y0 + 12) + ' ' + x0 + ',' + y0 + ' ' + x0 + ',' + (y0 + H) + ' ' + pad + ',' + (y0 + H - 12) + '" fill="' + pal.shade + '" stroke="#444" stroke-width="1"/>' +
      '<rect x="' + x0 + '" y="' + pad + '" width="' + (D * 2 + W * 2) + '" height="' + topFlap + '" fill="' + pal.fill + '" stroke="#444" stroke-width="1"/>' +
      '<rect x="' + x0 + '" y="' + (y0 + H) + '" width="' + (D * 2 + W * 2) + '" height="' + botFlap + '" fill="' + pal.shade + '" stroke="#444" stroke-width="1"/>' +
      body +
      '<rect x="' + x0 + '" y="' + y0 + '" width="' + (D * 2 + W * 2) + '" height="' + H + '" fill="none" stroke="#222" stroke-width="1.2"/>' +
      '<text x="' + pad + '" y="' + (totalH - 12) + '" fill="' + ink + '" font-family="Georgia,serif" font-size="13">' + info + '</text>' +
      '</svg>'
    );
  };

  var handleSVG = function (W) {
    var col = st.foil ? gold : (st.paper === 'seda' ? '#f6eee3' : ink);
    var h = 58;
    var x1 = W * 0.34, x2 = W * 0.66, cx = W * 0.5;
    var path = 'M' + x1 + ',' + h + ' C' + (x1 - 4) + ',6 ' + (x2 + 4) + ',6 ' + x2 + ',' + h;
    var inner = '';
    if(economy){inner='<path d="'+path+'" fill="none" stroke="'+(kraft==='pardo'?'#986437':'#dfd3c0')+'" stroke-width="5"/>'} else if (st.handle === 'gorgurao') {
      inner = '<path d="' + path + '" fill="none" stroke="' + col + '" stroke-width="7.5" stroke-linecap="round"/>' +
        '<path d="' + path + '" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="1.6" stroke-dasharray="2 3"/>';
    } else if (st.handle === 'cordao') {
      inner = '<path d="' + path + '" fill="none" stroke="' + col + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="' + path + '" fill="none" stroke="#2b1418" stroke-opacity=".35" stroke-width="4.5" stroke-dasharray="4 4"/>';
    } else {
      inner = '<path d="' + path + '" fill="none" stroke="' + col + '" stroke-width="6.5" stroke-linecap="round"/>' +
        '<path d="M' + cx + ',12 C' + (cx - 18) + ',2 ' + (cx - 20) + ',24 ' + cx + ',15 C' + (cx + 20) + ',24 ' + (cx + 18) + ',2 ' + cx + ',12 Z" fill="' + col + '" stroke="#fff" stroke-opacity=".4" stroke-width="0.8"/>';
    }
    return '<svg viewBox="0 0 ' + W + ' ' + h + '">' + inner + '</svg>';
  };

  host.innerHTML =
    '<style>' + css + '</style>' +
    '<div class="sac-wrap">' +
    '<div class="sac-head">' +
    '<div><div class="sac-kicker">Coleção Dobras de Seda · Exclusivo Le’Rose</div><h2 class="sac-title">Sacolas Editoriais 3D</h2></div>' +
    '<div class="sac-badge">' + esc(code) + ' · ' + esc(brand) + '</div>' +
    '</div>' +
    '<div class="sac-grid">' +
    '<div class="sac-stage-card">' +
    '<div class="sac-meta"><span class="sac-spec"></span><span>Arraste para girar 360°</span></div>' +
    '<div class="sac-stage" aria-label="Prévia 3D da sacola">' +
    '<div class="sac-shadow"></div>' +
    '<div class="sac-bag"></div>' +
    '</div>' +
    '<div class="sac-views">' +
    '<button type="button" class="sac-chip" data-view="iso">3/4</button>' +
    '<button type="button" class="sac-chip" data-view="frente">Frente</button>' +
    '<button type="button" class="sac-chip" data-view="verso">Verso</button>' +
    '<button type="button" class="sac-chip" data-view="esq">Lateral Esq.</button>' +
    '<button type="button" class="sac-chip" data-view="dir">Lateral Dir.</button>' +
    '<button type="button" class="sac-chip on" data-auto="1">Girar</button>' +
    '</div>' +
    '</div>' +
    '<div class="sac-panel">' +
    '<div class="sac-box"><div class="sac-lbl">Modelos Artísticos</div><div class="sac-models">' +
    Object.keys(MODELS).map(function (k) {
      var m = MODELS[k];
      return '<button type="button" class="sac-mcard' + (st.model === k ? ' on' : '') + '" data-model="' + k + '"><strong>' + esc(m.nome) + '</strong><span>' + esc(m.sub) + '</span></button>';
    }).join('') +
    '</div></div>' +
    '<div class="sac-box"><div class="sac-lbl">Tamanho · Papel · Alça</div>' +
    '<div class="sac-row" style="margin-bottom:8px">' +
    ['P', 'M', 'G'].map(function (k) {
      return '<button type="button" class="sac-btn' + (st.size === k ? ' on' : '') + '" data-size="' + k + '">' + k + ' · ' + esc(SIZES[k].nome) + '</button>';
    }).join('') +
    '</div>' +
    '<div class="sac-row" style="margin-bottom:8px">' +
    Object.keys(PAPERS).map(function (k) {
      return '<button type="button" class="sac-btn' + (st.paper === k ? ' on' : '') + '" data-paper="' + k + '">' + esc(PAPERS[k].nome) + '</button>';
    }).join('') +
    '</div>' +
    '<div class="sac-row" style="margin-bottom:8px">' +
    Object.keys(HANDLES).map(function (k) {
      return '<button type="button" class="sac-btn' + (st.handle === k ? ' on' : '') + '" data-handle="' + k + '">' + esc(HANDLES[k].nome) + '</button>';
    }).join('') +
    '</div>' +
    '<div class="sac-row"><button type="button" class="sac-btn on" data-foil="1">Detalhes champagne: ativos</button></div>' +
    '</div>' +
    '<div class="sac-box"><div class="sac-lbl">Exportar SVG das Faces</div>' +
    '<div class="sac-dl">' +
    '<button type="button" class="sac-btn" data-dl="frente">Frente SVG</button>' +
    '<button type="button" class="sac-btn" data-dl="verso">Verso SVG</button>' +
    '<button type="button" class="sac-btn" data-dl="lateral-e">Lateral Esq. SVG</button>' +
    '<button type="button" class="sac-btn" data-dl="lateral-d">Lateral Dir. SVG</button>' +
    '<button type="button" class="sac-btn primary" data-dl="planificacao">Baixar Planificação Completa SVG</button>' +
    '</div></div>' +
    '</div></div></div>';

  var stage = host.querySelector('.sac-stage');
  var bag = host.querySelector('.sac-bag');
  var specEl = host.querySelector('.sac-spec');

  var applyTransform = function () {
    bag.style.transform = 'rotateX(' + st.rotX.toFixed(1) + 'deg) rotateY(' + st.rotY.toFixed(1) + 'deg)';
    var sheen = host.querySelector('.sac-sheen');
    if (sheen) {
      var pos = ((st.rotY % 360) + 360) % 360;
      sheen.style.opacity = st.foil ? '0.52' : '0';
      sheen.style.background = 'linear-gradient(' + (105 + pos * 0.4) + 'deg,rgba(255,255,255,0) 28%,rgba(255,240,206,.55) 50%,rgba(255,255,255,0) 72%)';
    }
  };

  let atualizarProducao;
  var renderBag = function () {
    if(!economy&&atualizarProducao) atualizarProducao();
    var sz = SIZES[st.size];
    var W = sz.px[0], H = sz.px[1], D = sz.px[2];
    var hd = D / 2, hw = W / 2;
    var pal = palette();
    bag.style.width = W + 'px';
    bag.style.height = H + 'px';
    specEl.textContent = MODELS[st.model].nome + ' · ' + sz.k + ' (' + sz.cm + ')';
    if(economy){
      specEl.textContent='Kraft '+kraft+' · '+sz.k+' · '+sz.cm
      tools.querySelector('output').textContent=scale+'%'
      pal={shade:kraft==='pardo'?'#ac784b':'#efebe2'}
    }
    var hSvg = handleSVG(W);
    bag.innerHTML =
      '<div class="sac-face" style="width:' + W + 'px;height:' + H + 'px;transform:translateZ(' + hd + 'px)">' + buildFaceSVG('frente', false) + '<div class="sac-sheen"></div></div>' +
      '<div class="sac-face" style="width:' + W + 'px;height:' + H + 'px;transform:rotateY(180deg) translateZ(' + hd + 'px)">' + buildFaceSVG('verso', false) + '</div>' +
      '<div class="sac-face" style="width:' + D + 'px;height:' + H + 'px;left:' + ((W - D) / 2) + 'px;transform:rotateY(-90deg) translateZ(' + hw + 'px)">' + buildFaceSVG('lateral-e', false) + '</div>' +
      '<div class="sac-face" style="width:' + D + 'px;height:' + H + 'px;left:' + ((W - D) / 2) + 'px;transform:rotateY(90deg) translateZ(' + hw + 'px)">' + buildFaceSVG('lateral-d', false) + '</div>' +
      '<div class="sac-face" style="width:' + W + 'px;height:' + D + 'px;top:' + (H - hd) + 'px;background:' + pal.shade + ';transform:rotateX(-90deg)"></div>' +
      '<div class="sac-handle" style="width:' + W + 'px;height:58px;top:-44px;margin-left:' + (-hw) + 'px;transform:translateZ(' + (hd - 3) + 'px)">' + hSvg + '</div>' +
      '<div class="sac-handle" style="width:' + W + 'px;height:58px;top:-44px;margin-left:' + (-hw) + 'px;transform:translateZ(' + (-(hd - 3)) + 'px)">' + hSvg + '</div>';
    applyTransform();
  };

  var syncActive = function (attr, val) {
    var els = host.querySelectorAll('[' + attr + ']');
    for (var i = 0; i < els.length; i++) {
      els[i].classList.toggle('on', els[i].getAttribute(attr) === val);
    }
  };

  host.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!t || !host.contains(t)) return;
    if (t.hasAttribute('data-model')) {
      st.model = t.getAttribute('data-model');
      syncActive('data-model', st.model);
      renderBag();
    } else if (t.hasAttribute('data-size')) {
      st.size = t.getAttribute('data-size');
      syncActive('data-size', st.size);
      renderBag();
    } else if (t.hasAttribute('data-paper')) {
      st.paper = t.getAttribute('data-paper');
      syncActive('data-paper', st.paper);
      renderBag();
    } else if (t.hasAttribute('data-handle')) {
      st.handle = t.getAttribute('data-handle');
      syncActive('data-handle', st.handle);
      renderBag();
    } else if (t.hasAttribute('data-foil')) {
      st.foil = !st.foil;
      t.classList.toggle('on', st.foil);
      t.textContent = st.foil ? 'Detalhes champagne: ativos' : 'Detalhes champagne: inativos';
      renderBag();
    } else if (t.hasAttribute('data-auto')) {
      st.auto = !st.auto;
      t.classList.toggle('on', st.auto);
    } else if (t.hasAttribute('data-view')) {
      var v = t.getAttribute('data-view');
      st.auto = false;
      var autoBtn = host.querySelector('[data-auto]');
      if (autoBtn) autoBtn.classList.remove('on');
      var map = { iso: [-26, -8], frente: [0, -4], verso: [180, -4], esq: [90, -5], dir: [-90, -5] };
      if (map[v]) {
        st.rotY = map[v][0];
        st.rotX = map[v][1];
        applyTransform();
      }
    } else if (t.hasAttribute('data-dl')) {
      var dl = t.getAttribute('data-dl');
      var svg = dl === 'planificacao' ? buildDielineSVG() : buildFaceSVG(dl, true);
      var fname = 'lerose-sacola-' + st.model + '-' + st.size.toLowerCase() + '-' + dl + '.svg';
      if (typeof ctx.save === 'function') ctx.save(fname, svg);
    }
  });

  var drag = false, lx = 0, ly = 0;
  stage.addEventListener('pointerdown', function (e) {
    drag = true;
    st.auto = false;
    var autoBtn = host.querySelector('[data-auto]');
    if (autoBtn) autoBtn.classList.remove('on');
    lx = e.clientX;
    ly = e.clientY;
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  });
  stage.addEventListener('pointermove', function (e) {
    if (!drag) return;
    st.rotY += (e.clientX - lx) * 0.65;
    st.rotX = Math.max(-34, Math.min(24, st.rotX - (e.clientY - ly) * 0.35));
    lx = e.clientX;
    ly = e.clientY;
    applyTransform();
  });
  var endDrag = function () { drag = false; };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  let economy=false,kraft='pardo',single='#65172b',scale=60
  const production=document.createElement('div')
  host.append(production)
  const tools=document.createElement('section')
  tools.innerHTML='<div class="flex"><button data-ed="premium">Coleção original</button><button data-ed="eco">Econômica · uma tinta</button></div><div id="simple"><p>Frente em uma cor, alça de papel torcido e demais faces sem impressão. O papel aparece só na prévia. Confirme medidas, disponibilidade de alças e preço por tiragem com o fornecedor.</p><div class="flex"><select aria-label="Papel kraft"><option value="pardo">Kraft pardo</option><option value="branco">Kraft branco</option></select><label>Tinta <input type="color" value="#65172b"></label><label>Largura da marca <input type="range" min="30" max="84" value="60"> <output></output></label><button data-arte>Frente SVG</button><button data-cotar>Pedido de orçamento ↓</button></div></div>'
  tools.style.margin='15px 0';host.prepend(tools)
  const opts=tools.querySelector('#simple')
  function edition(on){
   economy=on
   opts.hidden=!on;production.hidden=on
   tools.querySelectorAll('[data-ed]').forEach(b=>b.setAttribute('aria-pressed',String(on===(b.dataset.ed==='eco'))))
   host.querySelectorAll('.sac-panel .sac-box').forEach(b=>b.hidden=on&&!b.querySelector('[data-size]'))
   host.querySelectorAll('[data-paper],[data-handle],[data-foil]').forEach(b=>b.parentElement.hidden=on)
   host.querySelector('[data-size]').closest('.sac-box').querySelector('.sac-lbl').textContent=on?'Tamanho':'Tamanho · Papel · Alça'
   host.querySelectorAll('.sac-panel [hidden]').forEach(el=>el.style.display='none')
   if(!on)host.querySelectorAll('.sac-panel .sac-box,.sac-panel .sac-row').forEach(el=>el.style.removeProperty('display'))
   renderBag()
  }
  tools.querySelector('[data-ed=eco]').onclick=()=>edition(true)
  tools.querySelector('[data-ed=premium]').onclick=()=>edition(false)
  tools.querySelector('select').onchange=e=>{kraft=e.target.value;renderBag()}
  tools.querySelector('[type=color]').oninput=e=>{single=e.target.value;renderBag()}
  tools.querySelector('[type=range]').oninput=e=>{scale=+e.target.value;renderBag()}
  tools.querySelector('[data-arte]').onclick=()=>ctx.save('Kraft-'+code+'-'+st.size+'.svg',buildFaceSVG('frente',true))
  tools.querySelector('[data-cotar]').onclick=()=>{
   const b=new Blob(['Le’Rose Boutique · '+code+' · '+st.size+' · '+SIZES[st.size].cm+' (largura × altura × lateral)\nKraft '+kraft+' · alça de papel torcido · sem acabamento especial.\nUma tinta de referência '+single+' na frente. Verso e laterais sem impressão. Largura reservada à marca '+scale+'%.\nFavor informar lote mínimo, preço por quantidade, gramatura, custo da matriz, frete e prazo. Confirmar prova de tinta no papel.'],{type:'text/plain;charset=utf-8'})
   const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='Cotacao-kraft-'+code+'-'+st.size+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  }
  atualizarProducao=window.producaoSeda(production,ctx,()=>({
    modeloId:st.model,kind:'Sacola',model:MODELS[st.model].nome,size:st.size+' · '+SIZES[st.size].cm+' (L × A × lateral)',stock:PAPERS[st.paper].nome,handle:HANDLES[st.handle].nome,
    front:buildFaceSVG('frente',true),
    files:{Verso:buildFaceSVG('verso',true),Esquerda:buildFaceSVG('lateral-e',true),Direita:buildFaceSVG('lateral-d',true),Planificacao:buildDielineSVG()}
  }))
  edition(false);
  var tick = function () {
    if (!host.isConnected) return;
    if (st.auto && !drag) {
      st.rotY = (st.rotY + 0.32) % 360;
      applyTransform();
    }
    window.requestAnimationFrame(tick);
  };
  window.requestAnimationFrame(tick);
};
