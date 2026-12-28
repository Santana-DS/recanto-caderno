window.filmes = function (host, ctx) {
  'use strict';
  if (!host) return;
  var c = ctx || {};
  var code = String(c.code || '1A');
  var brand = String(c.brand || 'Marca');
  var bg = c.bg || '#ffffff';
  var ink = c.ink || '#771122';
  var gold = c.gold || '#ceaa77';
  var layoutPref = c.layout === 'horizontal' ? 'horizontal' : 'vertical';

  var st = {
    modelo: 'veu',
    formato: 'stories',
    tema: 'claro',
    ciclo: 'continuo',
    run: 1
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function slug(s) {
    return String(s || 'vinheta')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'vinheta';
  }

  function brandProfile(cd) {
    if (cd.charAt(0) === '2') {
      return {
        id: 'isis',
        label: 'Mecha fluida · brilho editorial',
        dur: 6.2,
        motifs: function (w, h, cx, cy, p) {
          var s = h > w ? 1.15 : 0.85;
          return {
            drapeA: 'M -60 ' + (cy - 280 * s) + ' C ' + (cx - 180) + ' ' + (cy - 480 * s) + ', ' + (cx + 180) + ' ' + (cy - 60 * s) + ', ' + (w + 60) + ' ' + (cy - 260 * s) + ' L ' + (w + 60) + ' ' + (cy - 120 * s) + ' C ' + (cx + 160) + ' ' + (cy + 40 * s) + ', ' + (cx - 200) + ' ' + (cy - 340 * s) + ', -60 ' + (cy - 150 * s) + ' Z',
            drapeB: 'M -60 ' + (cy + 260 * s) + ' C ' + (cx - 160) + ' ' + (cy + 80 * s) + ', ' + (cx + 200) + ' ' + (cy + 460 * s) + ', ' + (w + 60) + ' ' + (cy + 220 * s) + ' L ' + (w + 60) + ' ' + (cy + 340 * s) + ' C ' + (cx + 180) + ' ' + (cy + 560 * s) + ', ' + (cx - 180) + ' ' + (cy + 200 * s) + ', -60 ' + (cy + 380 * s) + ' Z',
            lineA: 'M -40 ' + (cy - 340 * s) + ' C ' + (cx - 120) + ' ' + (cy - 500 * s) + ', ' + (cx + 140) + ' ' + (cy - 140 * s) + ', ' + (w + 40) + ' ' + (cy - 310 * s),
            lineB: 'M -40 ' + (cy + 330 * s) + ' C ' + (cx - 140) + ' ' + (cy + 160 * s) + ', ' + (cx + 160) + ' ' + (cy + 500 * s) + ', ' + (w + 40) + ' ' + (cy + 290 * s),
            ornTop: '<path d="M ' + (cx - 140) + ' ' + (cy - 260 * s) + ' Q ' + cx + ' ' + (cy - 340 * s) + ' ' + (cx + 140) + ' ' + (cy - 260 * s) + '" fill="none" stroke="' + p.gold + '" stroke-width="2.2"/><path d="M ' + (cx - 95) + ' ' + (cy - 242 * s) + ' Q ' + cx + ' ' + (cy - 300 * s) + ' ' + (cx + 95) + ' ' + (cy - 242 * s) + '" fill="none" stroke="' + p.ink + '" stroke-opacity="0.45" stroke-width="1.5"/>',
            ornBot: '<path d="M ' + (cx - 140) + ' ' + (cy + 260 * s) + ' Q ' + cx + ' ' + (cy + 340 * s) + ' ' + (cx + 140) + ' ' + (cy + 260 * s) + '" fill="none" stroke="' + p.gold + '" stroke-width="2.2"/>'
          };
        }
      };
    }
    if (cd.charAt(0) === '3') {
      return {
        id: 'linda',
        label: 'Véu leve · cadência botânica',
        dur: 7.2,
        motifs: function (w, h, cx, cy, p) {
          var s = h > w ? 1.15 : 0.85;
          return {
            drapeA: 'M -40 ' + (cy - 360 * s) + ' Q ' + (cx - 120) + ' ' + (cy - 140 * s) + ' ' + cx + ' ' + (cy - 300 * s) + ' T ' + (w + 40) + ' ' + (cy - 240 * s) + ' L ' + (w + 40) + ' ' + (cy - 110 * s) + ' Q ' + (cx + 140) + ' ' + (cy - 240 * s) + ' ' + cx + ' ' + (cy - 170 * s) + ' T -40 ' + (cy - 220 * s) + ' Z',
            drapeB: 'M -40 ' + (cy + 240 * s) + ' Q ' + (cx - 140) + ' ' + (cy + 380 * s) + ' ' + cx + ' ' + (cy + 250 * s) + ' T ' + (w + 40) + ' ' + (cy + 310 * s) + ' L ' + (w + 40) + ' ' + (cy + 430 * s) + ' Q ' + (cx + 120) + ' ' + (cy + 280 * s) + ' ' + cx + ' ' + (cy + 390 * s) + ' T -40 ' + (cy + 360 * s) + ' Z',
            lineA: 'M -40 ' + (cy - 300 * s) + ' Q ' + (cx * 0.5) + ' ' + (cy - 440 * s) + ' ' + cx + ' ' + (cy - 290 * s) + ' T ' + (w + 40) + ' ' + (cy - 280 * s),
            lineB: 'M -40 ' + (cy + 300 * s) + ' Q ' + (cx * 0.5) + ' ' + (cy + 440 * s) + ' ' + cx + ' ' + (cy + 290 * s) + ' T ' + (w + 40) + ' ' + (cy + 280 * s),
            ornTop: '<path d="M ' + cx + ' ' + (cy - 320 * s) + ' C ' + (cx - 55) + ' ' + (cy - 275 * s) + ', ' + (cx - 55) + ' ' + (cy - 235 * s) + ', ' + cx + ' ' + (cy - 210 * s) + ' C ' + (cx + 55) + ' ' + (cy - 235 * s) + ', ' + (cx + 55) + ' ' + (cy - 275 * s) + ', ' + cx + ' ' + (cy - 320 * s) + ' Z" fill="' + p.gold + '" fill-opacity="0.22" stroke="' + p.gold + '" stroke-width="1.8"/>',
            ornBot: '<circle cx="' + cx + '" cy="' + (cy + 285 * s) + '" r="6" fill="' + p.gold + '"/><circle cx="' + (cx - 26) + '" cy="' + (cy + 285 * s) + '" r="3" fill="' + p.ink + '" fill-opacity="0.45"/><circle cx="' + (cx + 26) + '" cy="' + (cy + 285 * s) + '" r="3" fill="' + p.ink + '" fill-opacity="0.45"/>'
          };
        }
      };
    }
    return {
      id: 'lerose',
      label: 'Dobra de seda · corte de ateliê',
      dur: 6.6,
      motifs: function (w, h, cx, cy, p) {
        var s = h > w ? 1.15 : 0.85;
        return {
          drapeA: 'M -60 ' + (cy - 420 * s) + ' C ' + (cx - 240) + ' ' + (cy - 180 * s) + ', ' + (cx + 220) + ' ' + (cy - 520 * s) + ', ' + (w + 60) + ' ' + (cy - 210 * s) + ' L ' + (w + 60) + ' ' + (cy - 80 * s) + ' C ' + (cx + 200) + ' ' + (cy - 360 * s) + ', ' + (cx - 220) + ' ' + (cy - 40 * s) + ', -60 ' + (cy - 260 * s) + ' Z',
          drapeB: 'M -60 ' + (cy + 220 * s) + ' C ' + (cx - 220) + ' ' + (cy + 460 * s) + ', ' + (cx + 240) + ' ' + (cy + 140 * s) + ', ' + (w + 60) + ' ' + (cy + 390 * s) + ' L ' + (w + 60) + ' ' + (cy + 520 * s) + ' C ' + (cx + 220) + ' ' + (cy + 280 * s) + ', ' + (cx - 200) + ' ' + (cy + 580 * s) + ', -60 ' + (cy + 360 * s) + ' Z',
          lineA: 'M -40 ' + (cy - 360 * s) + ' C ' + (cx - 200) + ' ' + (cy - 140 * s) + ', ' + (cx + 200) + ' ' + (cy - 460 * s) + ', ' + (w + 40) + ' ' + (cy - 200 * s),
          lineB: 'M -40 ' + (cy + 260 * s) + ' C ' + (cx - 200) + ' ' + (cy + 480 * s) + ', ' + (cx + 200) + ' ' + (cy + 160 * s) + ', ' + (w + 40) + ' ' + (cy + 400 * s),
          ornTop: '<path d="M ' + cx + ' ' + (cy - 310 * s) + ' L ' + (cx + 18) + ' ' + (cy - 285 * s) + ' L ' + cx + ' ' + (cy - 260 * s) + ' L ' + (cx - 18) + ' ' + (cy - 285 * s) + ' Z" fill="none" stroke="' + p.gold + '" stroke-width="2"/>',
          ornBot: '<path d="M ' + (cx - 90) + ' ' + (cy + 285 * s) + ' L ' + cx + ' ' + (cy + 305 * s) + ' L ' + (cx + 90) + ' ' + (cy + 285 * s) + '" fill="none" stroke="' + p.gold + '" stroke-width="2"/>'
        };
      }
    };
  }

  function palette() {
    if (st.tema === 'noturno') {
      return { bg: ink, ink: bg, gold: gold, veil: gold, logoA: bg, logoB: gold, veilOp: 0.14 };
    }
    if (st.tema === 'ouro') {
      return { bg: bg, ink: gold, gold: ink, veil: gold, logoA: ink, logoB: gold, veilOp: 0.2 };
    }
    return { bg: bg, ink: ink, gold: gold, veil: ink, logoA: ink, logoB: gold, veilOp: 0.09 };
  }

  function nestLogo(tipo, x, y, w, h, c1, c2) {
    if (typeof c.logo !== 'function') return '';
    var raw = c.logo(tipo, c1, c2);
    if (!raw) return '';
    return raw.replace(/<svg\b/, '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"');
  }

  function buildSVG() {
    var W = 1080;
    var H = st.formato === 'stories' ? 1920 : 1080;
    var cx = W / 2;
    var cy = H / 2;
    var p = palette();
    var prof = brandProfile(code);
    var m = prof.motifs(W, H, cx, cy, p);
    var uid = 'flm' + st.run + '_' + st.modelo.slice(0, 2);
    var loop = st.ciclo === 'continuo' ? 'infinite' : '1';
    var altLoop = st.ciclo === 'continuo' ? 'infinite alternate' : '1';
    var dur = prof.dur;
    var pad = st.formato === 'stories' ? 72 : 56;
    var mainType = (st.formato === 'quadrado' && layoutPref === 'horizontal') ? 'horizontal' : 'vertical';
    var logoW = mainType === 'horizontal' ? 660 : 520;
    var logoH = mainType === 'horizontal' ? 240 : 420;
    var logoX = Math.round(cx - logoW / 2);
    var logoY = Math.round(cy - logoH / 2);

    var defs = '' +
      '<radialGradient id="' + uid + '_rg" cx="50%" cy="46%" r="68%">' +
      '<stop offset="0%" stop-color="' + p.gold + '" stop-opacity="' + (st.tema === 'noturno' ? '0.18' : '0.16') + '"/>' +
      '<stop offset="65%" stop-color="' + p.bg + '" stop-opacity="0"/>' +
      '<stop offset="100%" stop-color="' + p.ink + '" stop-opacity="0.08"/>' +
      '</radialGradient>' +
      '<linearGradient id="' + uid + '_sh" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="' + p.gold + '" stop-opacity="0"/>' +
      '<stop offset="50%" stop-color="' + p.gold + '" stop-opacity="0.24"/>' +
      '<stop offset="100%" stop-color="' + p.gold + '" stop-opacity="0"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + uid + '_curt" x1="0%" y1="0%" x2="100%" y2="0%">' +
      '<stop offset="0%" stop-color="' + p.ink + '" stop-opacity="0.96"/>' +
      '<stop offset="82%" stop-color="' + p.ink + '" stop-opacity="0.9"/>' +
      '<stop offset="100%" stop-color="' + p.gold + '" stop-opacity="0.72"/>' +
      '</linearGradient>' +
      '<clipPath id="' + uid + '_clip"><rect x="' + (logoX - 20) + '" y="' + (logoY - 20) + '" width="' + (logoW + 40) + '" height="' + (logoH + 40) + '"/></clipPath>';

    var css = '' +
      '.' + uid + '_draw{stroke-dasharray:1900;stroke-dashoffset:1900;animation:' + uid + '_dr 2.2s cubic-bezier(.22,1,.36,1) .15s forwards;}' +
      '.' + uid + '_draw2{stroke-dasharray:1900;stroke-dashoffset:1900;animation:' + uid + '_dr 2.5s cubic-bezier(.22,1,.36,1) .45s forwards;}' +
      '.' + uid + '_frame{stroke-dasharray:6200;stroke-dashoffset:6200;animation:' + uid + '_fr 2.4s cubic-bezier(.22,1,.36,1) .1s forwards;}' +
      '.' + uid + '_float{transform-box:fill-box;transform-origin:center;animation:' + uid + '_fl ' + dur + 's ease-in-out ' + altLoop + ';}' +
      '.' + uid + '_float2{transform-box:fill-box;transform-origin:center;animation:' + uid + '_fl2 ' + (dur + 1.4).toFixed(1) + 's ease-in-out ' + altLoop + ';}' +
      '.' + uid + '_rise{opacity:0;animation:' + uid + '_rs 1.4s cubic-bezier(.22,1,.36,1) .65s forwards;}' +
      '.' + uid + '_rise2{opacity:0;animation:' + uid + '_rs 1.4s cubic-bezier(.22,1,.36,1) 1.15s forwards;}' +
      '.' + uid + '_bar{transform-box:fill-box;transform-origin:center;transform:scaleX(0);animation:' + uid + '_scx 1.2s cubic-bezier(.22,1,.36,1) 1.05s forwards;}' +
      '.' + uid + '_curtL{animation:' + uid + '_cL 2.1s cubic-bezier(.65,0,.2,1) .25s forwards;}' +
      '.' + uid + '_curtR{animation:' + uid + '_cR 2.1s cubic-bezier(.65,0,.2,1) .25s forwards;}' +
      '.' + uid + '_spin{transform-box:fill-box;transform-origin:center;animation:' + uid + '_sp ' + (dur * 4).toFixed(1) + 's linear ' + loop + ';}' +
      '.' + uid + '_sheen{animation:' + uid + '_shn ' + (dur + 0.8).toFixed(1) + 's ease-in-out ' + loop + ';}' +
      '.' + uid + '_wave{stroke-dasharray:1600;stroke-dashoffset:1600;animation:' + uid + '_wv ' + dur + 's cubic-bezier(.4,0,.2,1) ' + loop + ';}' +
      '@keyframes ' + uid + '_dr{to{stroke-dashoffset:0;}}' +
      '@keyframes ' + uid + '_fr{to{stroke-dashoffset:0;}}' +
      '@keyframes ' + uid + '_fl{0%{transform:translateY(-10px) scale(1);}100%{transform:translateY(14px) scale(1.03);}}' +
      '@keyframes ' + uid + '_fl2{0%{transform:translateY(12px) scale(1.02);}100%{transform:translateY(-12px) scale(0.99);}}' +
      '@keyframes ' + uid + '_rs{0%{opacity:0;transform:translateY(28px);}100%{opacity:1;transform:translateY(0);}}' +
      '@keyframes ' + uid + '_scx{to{transform:scaleX(1);}}' +
      '@keyframes ' + uid + '_cL{0%{transform:translateX(0);}100%{transform:translateX(-485px);}}' +
      '@keyframes ' + uid + '_cR{0%{transform:translateX(0);}100%{transform:translateX(485px);}}' +
      '@keyframes ' + uid + '_sp{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}' +
      '@keyframes ' + uid + '_shn{0%{transform:translateX(-1100px);}100%{transform:translateX(1200px);}}' +
      '@keyframes ' + uid + '_wv{0%{stroke-dashoffset:1600;opacity:.25;}45%{stroke-dashoffset:0;opacity:.95;}80%{stroke-dashoffset:0;opacity:.8;}100%{stroke-dashoffset:-1600;opacity:.2;}}';

    var frame = '' +
      '<rect class="' + uid + '_frame" x="' + pad + '" y="' + pad + '" width="' + (W - pad * 2) + '" height="' + (H - pad * 2) + '" rx="28" fill="none" stroke="' + p.gold + '" stroke-opacity="0.55" stroke-width="2"/>' +
      '<rect x="' + (pad + 14) + '" y="' + (pad + 14) + '" width="' + (W - (pad + 14) * 2) + '" height="' + (H - (pad + 14) * 2) + '" rx="20" fill="none" stroke="' + p.ink + '" stroke-opacity="0.16" stroke-width="1"/>';

    var body = '';
    if (st.modelo === 'veu') {
      body = '' +
        '<path class="' + uid + '_float" d="' + m.drapeA + '" fill="' + p.veil + '" fill-opacity="' + p.veilOp + '"/>' +
        '<path class="' + uid + '_float2" d="' + m.drapeB + '" fill="' + p.gold + '" fill-opacity="' + (p.veilOp + 0.04) + '"/>' +
        '<path class="' + uid + '_draw" d="' + m.lineA + '" fill="none" stroke="' + p.ink + '" stroke-opacity="0.55" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path class="' + uid + '_draw2" d="' + m.lineB + '" fill="none" stroke="' + p.gold + '" stroke-opacity="0.85" stroke-width="2.4" stroke-linecap="round"/>' +
        '<ellipse class="' + uid + '_float" cx="' + cx + '" cy="' + cy + '" rx="' + (st.formato === 'stories' ? 350 : 340) + '" ry="' + (st.formato === 'stories' ? 430 : 310) + '" fill="none" stroke="' + p.gold + '" stroke-opacity="0.28" stroke-width="1.6"/>' +
        '<g class="' + uid + '_rise">' + m.ornTop + m.ornBot + '</g>' +
        '<g clip-path="url(#' + uid + '_clip)"><g class="' + uid + '_rise">' + nestLogo(mainType, logoX, logoY, logoW, logoH, p.logoA, p.logoB) + '</g></g>';
    } else if (st.modelo === 'abertura') {
      var symW = 240;
      var symY = st.formato === 'stories' ? cy - 250 : cy - 210;
      var nomW = 620;
      var nomH = 190;
      var nomY = st.formato === 'stories' ? cy + 45 : cy + 35;
      var rRing = st.formato === 'stories' ? 360 : 320;
      body = '' +
        '<circle class="' + uid + '_spin" cx="' + cx + '" cy="' + cy + '" r="' + rRing + '" fill="none" stroke="' + p.gold + '" stroke-opacity="0.48" stroke-width="2" stroke-dasharray="12 18"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rRing - 36) + '" fill="none" stroke="' + p.ink + '" stroke-opacity="0.14" stroke-width="1.4"/>' +
        '<g class="' + uid + '_rise">' + m.ornTop + '</g>' +
        '<g class="' + uid + '_rise"><g class="' + uid + '_float">' + nestLogo('simbolo', Math.round(cx - symW / 2), Math.round(symY), symW, symW, p.logoA, p.logoB) + '</g></g>' +
        '<line class="' + uid + '_bar" x1="' + (cx - 140) + '" y1="' + (cy + 16) + '" x2="' + (cx + 140) + '" y2="' + (cy + 16) + '" stroke="' + p.gold + '" stroke-width="2"/>' +
        '<g class="' + uid + '_rise2">' + nestLogo('nome', Math.round(cx - nomW / 2), Math.round(nomY), nomW, nomH, p.logoA, p.logoB) + m.ornBot + '</g>' +
        '<path class="' + uid + '_curtL" d="M 0 0 L ' + cx + ' 0 C ' + (cx - 55) + ' ' + (H * 0.34) + ', ' + (cx + 45) + ' ' + (H * 0.66) + ', ' + cx + ' ' + H + ' L 0 ' + H + ' Z" fill="url(#' + uid + '_curt)"/>' +
        '<path class="' + uid + '_curtR" d="M ' + W + ' 0 L ' + cx + ' 0 C ' + (cx + 55) + ' ' + (H * 0.34) + ', ' + (cx - 45) + ' ' + (H * 0.66) + ', ' + cx + ' ' + H + ' L ' + W + ' ' + H + ' Z" fill="url(#' + uid + '_curt)"/>';
    } else {
      var waves = '';
      for (var i = 0; i < 5; i++) {
        var dy = (i - 2) * (st.formato === 'stories' ? 115 : 78);
        var amp = (i % 2 === 0 ? 1 : -1) * (prof.id === 'linda' ? 120 : prof.id === 'isis' ? 155 : 180);
        var col = i % 2 === 0 ? p.gold : p.ink;
        var op = i % 2 === 0 ? '0.62' : '0.26';
        waves += '<path class="' + uid + '_wave" style="animation-delay:' + (i * 0.32).toFixed(2) + 's" d="M -80 ' + (cy + dy) + ' C ' + (cx - 180) + ' ' + (cy + dy - amp) + ', ' + (cx + 180) + ' ' + (cy + dy + amp) + ', ' + (W + 80) + ' ' + (cy + dy) + '" fill="none" stroke="' + col + '" stroke-opacity="' + op + '" stroke-width="' + (i === 2 ? '3.2' : '2') + '" stroke-linecap="round"/>';
      }
      var crestW = 160;
      var crestY = st.formato === 'stories' ? pad + 120 : pad + 72;
      body = '' +
        waves +
        '<polygon class="' + uid + '_sheen" points="-260,0 80,0 -180,' + H + ' -520,' + H + '" fill="url(#' + uid + '_sh)"/>' +
        '<g class="' + uid + '_rise"><g class="' + uid + '_float2">' + nestLogo('simbolo', Math.round(cx - crestW / 2), Math.round(crestY), crestW, crestW, p.gold, p.logoA) + '</g></g>' +
        '<g class="' + uid + '_rise2"><g class="' + uid + '_float">' + nestLogo(mainType, logoX, Math.round(logoY + (st.formato === 'stories' ? 60 : 40)), logoW, logoH, p.logoA, p.logoB) + '</g></g>';
    }

    return '' +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc('Vinheta ' + brand) + '">' +
      '<defs>' + defs + '</defs>' +
      '<style>' + css + '</style>' +
      '<rect width="' + W + '" height="' + H + '" fill="' + p.bg + '"/>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#' + uid + '_rg)"/>' +
      body +
      frame +

      '</svg>';
  }

  function render() {
    var prof = brandProfile(code);
    var svg = buildSVG();
    var isStories = st.formato === 'stories';

    host.innerHTML = '' +
      '<style>' +
      '.filmes-wrap{--flm-bg:' + bg + ';--flm-ink:' + ink + ';--flm-gold:' + gold + ';font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:var(--flm-ink);max-width:1040px;margin:0 auto;padding:12px;box-sizing:border-box;}' +
      '.filmes-grid{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:18px;align-items:start;}' +
      '.filmes-panel{background:color-mix(in srgb,var(--flm-bg) 92%,var(--flm-ink) 8%);border:1px solid color-mix(in srgb,var(--flm-gold) 45%,transparent);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:14px;}' +
      '.filmes-head{border-bottom:1px solid color-mix(in srgb,var(--flm-gold) 32%,transparent);padding-bottom:10px;}' +
      '.filmes-eyebrow{font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.72;margin:0 0 4px;}' +
      '.filmes-title{font-family:Georgia,serif;font-size:20px;font-weight:500;margin:0;line-height:1.2;}' +
      '.filmes-meta{font-size:12px;opacity:.75;margin:4px 0 0;}' +
      '.filmes-group{display:flex;flex-direction:column;gap:6px;}' +
      '.filmes-label{font-size:11px;letter-spacing:.1em;text-transform:uppercase;opacity:.72;font-weight:600;}' +
      '.filmes-pills{display:flex;flex-wrap:wrap;gap:6px;}' +
      '.filmes-btn{appearance:none;border:1px solid color-mix(in srgb,var(--flm-ink) 24%,transparent);background:var(--flm-bg);color:var(--flm-ink);padding:8px 11px;border-radius:999px;font-size:12px;font-weight:500;cursor:pointer;transition:transform .16s ease,background .16s ease,color .16s ease,border-color .16s ease;}' +
      '.filmes-btn:hover{border-color:var(--flm-gold);}' +
      '.filmes-btn.filmes-on{background:var(--flm-ink);color:var(--flm-bg);border-color:var(--flm-ink);}' +
      '.filmes-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-top:6px;}' +
      '.filmes-cta{appearance:none;border:1px solid var(--flm-ink);background:var(--flm-ink);color:var(--flm-bg);padding:10px 12px;border-radius:12px;font-size:12px;font-weight:600;cursor:pointer;}' +
      '.filmes-cta-sec{background:transparent;color:var(--flm-ink);border-color:color-mix(in srgb,var(--flm-gold) 70%,var(--flm-ink));}' +
      '.filmes-stage{display:flex;justify-content:center;align-items:center;min-height:420px;padding:16px;border-radius:22px;background:radial-gradient(circle at top,color-mix(in srgb,var(--flm-gold) 16%,transparent),color-mix(in srgb,var(--flm-ink) 6%,transparent));border:1px solid color-mix(in srgb,var(--flm-gold) 35%,transparent);}' +
      '.filmes-frame{width:100%;max-width:' + (isStories ? '340px' : '500px') + ';aspect-ratio:' + (isStories ? '9 / 16' : '1 / 1') + ';border-radius:18px;overflow:hidden;box-shadow:0 18px 42px rgba(0,0,0,.16);background:var(--flm-bg);}' +
      '.filmes-frame>svg{width:100%;height:100%;display:block;}' +
      '@media (max-width:760px){.filmes-grid{grid-template-columns:1fr;}.filmes-stage{min-height:300px;padding:12px;}.filmes-frame{max-width:' + (isStories ? '290px' : '100%') + ';}}' +
      '</style>' +
      '<div class="filmes-wrap">' +
      '<div class="filmes-grid">' +
      '<aside class="filmes-panel">' +
      '<div class="filmes-head">' +
      '<p class="filmes-eyebrow">Vinhetas · Dobras de Seda</p>' +
      '<h2 class="filmes-title">' + esc(brand) + '</h2>' +
      '<p class="filmes-meta">' + esc(code + ' · ' + prof.label) + '</p>' +
      '</div>' +
      '<div class="filmes-group"><span class="filmes-label">Coreografia</span><div class="filmes-pills">' +
      btn('modelo', 'veu', 'Véu de Seda') +
      btn('modelo', 'abertura', 'Abertura Editorial') +
      btn('modelo', 'cadencia', 'Cadência') +
      '</div></div>' +
      '<div class="filmes-group"><span class="filmes-label">Formato</span><div class="filmes-pills">' +
      btn('formato', 'stories', 'Stories 9:16') +
      btn('formato', 'quadrado', 'Quadrado 1:1') +
      '</div></div>' +
      '<div class="filmes-group"><span class="filmes-label">Cores da marca</span><div class="filmes-pills">' +
      btn('tema', 'claro', 'Claro') +
      btn('tema', 'noturno', 'Noturno') +
      btn('tema', 'ouro', 'Seda & Ouro') +
      '</div></div>' +
      '<div class="filmes-group"><span class="filmes-label">Movimento</span><div class="filmes-pills">' +
      btn('ciclo', 'continuo', 'Contínuo') +
      btn('ciclo', 'unico', '1 ciclo') +
      '</div></div>' +
      '<div class="filmes-actions">' +
      '<button type="button" class="filmes-cta filmes-cta-sec" data-act="replay">Repetir</button>' +
      '<button type="button" class="filmes-cta" data-act="export">Exportar SVG</button>' +
      '</div>' +
      '</aside>' +
      '<section class="filmes-stage" aria-label="Prévia da vinheta">' +
      '<div class="filmes-frame">' + svg + '</div>' +
      '</section>' +
      '</div>' +
      '</div>';

    var btns = host.querySelectorAll('.filmes-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var k = this.getAttribute('data-k');
        var v = this.getAttribute('data-v');
        if (k && v) {
          st[k] = v;
          st.run += 1;
          render();
        }
      });
    }

    var replay = host.querySelector('[data-act="replay"]');
    if (replay) {
      replay.addEventListener('click', function () {
        st.run += 1;
        render();
      });
    }

    var exp = host.querySelector('[data-act="export"]');
    if (exp) {
      exp.addEventListener('click', function () {
        var out = buildSVG();
        var fname = 'vinheta-' + slug(brand) + '-' + slug(code) + '-' + st.modelo + '-' + st.formato + '.svg';
        if (typeof c.save === 'function') c.save(fname, out);
      });
    }
  }

  function btn(k, v, label) {
    var on = st[k] === v ? ' filmes-on' : '';
    return '<button type="button" class="filmes-btn' + on + '" data-k="' + k + '" data-v="' + v + '">' + esc(label) + '</button>';
  }

  render();
};
