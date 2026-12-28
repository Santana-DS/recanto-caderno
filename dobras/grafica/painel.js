const sedaPrintDrafts=new Map()
window.painelSeda = function (host, read, preview, exportar) {
  if (!host) return function () {};
  var uid = 'ds' + Math.random().toString(36).slice(2, 8);
  var FINISHES = [
    { id: 'plain', label: 'Sem acabamento', swatch: '#d8d2c7' },
    { id: 'gold', label: 'Hot stamping ouro', swatch: 'linear-gradient(135deg,#f3d98b,#b6862e)' },
    { id: 'copper', label: 'Hot stamping cobre', swatch: 'linear-gradient(135deg,#e6a786,#9c5233)' },
    { id: 'silver', label: 'Hot stamping prata', swatch: 'linear-gradient(135deg,#eef1f4,#99a1aa)' },
    { id: 'gloss', label: 'Verniz localizado', swatch: 'linear-gradient(135deg,#ffffff 0%,#cfd8e3 50%,#ffffff 100%)' }
  ];

  var state = { finish: 'gold', area: '', qty: '100', paper: '', notes: '', busy: false, lastFocus: null };
  var currentSvg = { proof: '', mask: '' };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = String(text);
    return n;
  }

  function svgUrl(svg) {
    if (typeof svg !== 'string' || !svg.trim()) return '';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  while (host.firstChild) host.removeChild(host.firstChild);

  var css = [
    '.ds-prod{--bg:#fbf8f3;--card:#fff;--ink:#1e1a16;--mut:#6b6258;--line:#e4dcd0;--acc:#8f6a2e;--err:#a12c2c;--ok:#245c3b;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:24px;margin-top:24px;box-sizing:border-box}',
    '.ds-prod *,.ds-prod *::before,.ds-prod *::after{box-sizing:border-box}',
    '.ds-prod-hd{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line);padding-bottom:16px;margin-bottom:20px}',
    '.ds-prod-kicker{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--acc);margin:0 0 4px}',
    '.ds-prod-title{font-family:Georgia,"Times New Roman",serif;font-size:24px;font-weight:500;margin:0;line-height:1.2}',
    '.ds-prod-sub{font-size:13px;color:var(--mut);margin:6px 0 0}',
    '.ds-prod-meta{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start}',
    '.ds-prod-chip{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:5px 11px;font-size:12px;color:var(--mut)}',
    '.ds-prod-grid{display:grid;grid-template-columns:minmax(270px,1fr) minmax(300px,1.25fr);gap:24px;align-items:start}',
    '@media(max-width:860px){.ds-prod-grid{grid-template-columns:1fr}}',
    '.ds-prod-panel{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:18px}',
    '.ds-prod-fs{border:0;padding:0;margin:0 0 16px}',
    '.ds-prod-lg,.ds-prod-lb{display:block;font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--mut);margin-bottom:7px}',
    '.ds-prod-fin{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px}',
    '.ds-prod-opt{position:relative;display:flex;align-items:center;gap:8px;padding:9px 10px;border:1px solid var(--line);border-radius:9px;cursor:pointer;font-size:13px;background:#fff;transition:border-color .15s,background .15s}',
    '.ds-prod-opt:has(input:checked){border-color:var(--acc);background:#fcf7ed;font-weight:600}',
    '.ds-prod-opt input{position:absolute;opacity:0;width:1px;height:1px}',
    '.ds-prod-opt:has(input:focus-visible){outline:2px solid var(--acc);outline-offset:2px}',
    '.ds-prod-sw{width:14px;height:14px;border-radius:50%;border:1px solid rgba(0,0,0,.18);flex:0 0 14px}',
    '.ds-prod-fld{margin-bottom:14px}',
    '.ds-prod-row{display:grid;grid-template-columns:130px 1fr;gap:12px}',
    '@media(max-width:480px){.ds-prod-row{grid-template-columns:1fr}}',
    '.ds-prod-in,.ds-prod-sel,.ds-prod-ta{width:100%;font:inherit;font-size:14px;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:8px;padding:9px 11px}',
    '.ds-prod-in:focus-visible,.ds-prod-sel:focus-visible,.ds-prod-ta:focus-visible,.ds-prod-btn:focus-visible,.ds-prod-zoom:focus-visible{outline:2px solid var(--acc);outline-offset:2px}',
    '.ds-prod-sel:disabled{background:#f4f0e8;color:var(--mut);cursor:not-allowed}',
    '.ds-prod-ta{min-height:70px;resize:vertical}',
    '.ds-prod-hint{font-size:12px;color:var(--mut);margin:5px 0 0}',
    '.ds-prod-views{display:grid;grid-template-columns:1fr 1fr;gap:14px}',
    '@media(max-width:560px){.ds-prod-views{grid-template-columns:1fr}}',
    '.ds-prod-card{border:1px solid var(--line);border-radius:10px;background:#faf7f2;overflow:hidden;display:flex;flex-direction:column}',
    '.ds-prod-card-hd{display:flex;justify-content:space-between;align-items:center;padding:9px 12px;border-bottom:1px solid var(--line);background:#fff;font-size:12px;font-weight:600}',
    '.ds-prod-zoom{border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:6px;padding:4px 9px;font-size:12px;cursor:pointer}',
    '.ds-prod-zoom:disabled{opacity:.45;cursor:not-allowed}',
    '.ds-prod-stage{aspect-ratio:4/3;display:flex;align-items:center;justify-content:center;padding:12px;position:relative}',
    '.ds-prod-img{max-width:100%;max-height:100%;object-fit:contain;display:block;cursor:zoom-in}',
    '.ds-prod-empty{font-size:13px;color:var(--mut);text-align:center;padding:12px}',
    '.ds-prod-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}',
    '.ds-prod-btn{flex:1 1 150px;padding:11px 16px;border-radius:9px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;border:1px solid var(--ink);transition:opacity .15s}',
    '.ds-prod-btn-pri{background:var(--ink);color:#fff}',
    '.ds-prod-btn-sec{background:#fff;color:var(--ink)}',
    '.ds-prod-btn:disabled{opacity:.5;cursor:wait}',
    '.ds-prod-note{margin:14px 0 0;padding:10px 12px;border-left:3px solid var(--acc);background:#f7f1e6;border-radius:0 8px 8px 0;font-size:12.5px;color:#4a3f30}',
    '.ds-prod-st{margin:10px 0 0;font-size:13px;min-height:18px}',
    '.ds-prod-st[data-t="err"]{color:var(--err)}',
    '.ds-prod-st[data-t="ok"]{color:var(--ok)}',
    '.ds-prod-mod{position:fixed;inset:0;background:rgba(20,17,13,.76);display:none;align-items:center;justify-content:center;padding:20px;z-index:9999}',
    '.ds-prod-mod[data-open="1"]{display:flex}',
    '.ds-prod-mod-box{background:#fff;border-radius:12px;max-width:min(94vw,980px);max-height:92vh;width:100%;display:flex;flex-direction:column;overflow:hidden}',
    '.ds-prod-mod-hd{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid var(--line)}',
    '.ds-prod-mod-ttl{font-weight:600;font-size:14px;margin:0}',
    '.ds-prod-mod-bd{padding:16px;overflow:auto;display:flex;justify-content:center;align-items:center;background:#faf7f2;min-height:240px}',
    '.ds-prod-mod-img{max-width:100%;max-height:76vh;object-fit:contain}'
  ].join('');

  var styleEl = el('style');
  styleEl.textContent = css;
  host.appendChild(styleEl);

  var root = el('section', 'ds-prod');
  root.setAttribute('aria-labelledby', uid + '-ttl');

  var hd = el('header', 'ds-prod-hd');
  var hdL = el('div');
  var kicker = el('p', 'ds-prod-kicker', 'Produção gráfica');
  var titleEl = el('h2', 'ds-prod-title', 'Dobras de Seda');
  titleEl.id = uid + '-ttl';
  var subEl = el('p', 'ds-prod-sub');
  hdL.appendChild(kicker);
  hdL.appendChild(titleEl);
  hdL.appendChild(subEl);
  var metaWrap = el('div', 'ds-prod-meta');
  hd.appendChild(hdL);
  hd.appendChild(metaWrap);
  root.appendChild(hd);

  var grid = el('div', 'ds-prod-grid');
  var formPanel = el('div', 'ds-prod-panel');

  var fs = el('fieldset', 'ds-prod-fs');
  fs.appendChild(el('legend', 'ds-prod-lg', 'Acabamento frontal'));
  var finGrid = el('div', 'ds-prod-fin');
  var finRadios = [];
  FINISHES.forEach(function (f) {
    var lab = el('label', 'ds-prod-opt');
    var inp = el('input');
    inp.type = 'radio';
    inp.name = uid + '-fin';
    inp.value = f.id;
    inp.checked = f.id === state.finish;
    inp.addEventListener('change', function () {
      if (inp.checked) {
        state.finish = f.id;
        syncAreaDisabled();
        renderPreview();
      }
    });
    var sw = el('span', 'ds-prod-sw');
    sw.style.background = f.swatch;
    sw.setAttribute('aria-hidden', 'true');
    lab.appendChild(inp);
    lab.appendChild(sw);
    lab.appendChild(el('span', '', f.label));
    finGrid.appendChild(lab);
    finRadios.push(inp);
  });
  fs.appendChild(finGrid);
  formPanel.appendChild(fs);

  var areaFld = el('div', 'ds-prod-fld');
  var areaLb = el('label', 'ds-prod-lb', 'Área de aplicação (somente frente)');
  areaLb.htmlFor = uid + '-area';
  var areaSel = el('select', 'ds-prod-sel');
  areaSel.id = uid + '-area';
  areaSel.addEventListener('change', function () {
    state.area = areaSel.value;
    renderPreview();
  });
  var areaHint = el('p', 'ds-prod-hint', 'Uma área frontal por vez; sem aplicação no verso.');
  areaFld.appendChild(areaLb);
  areaFld.appendChild(areaSel);
  var specials=el('div','ds-especiais');
  specials.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:10px 0';
  areaFld.appendChild(specials);
  areaFld.appendChild(areaHint);
  formPanel.appendChild(areaFld);

  var row = el('div', 'ds-prod-row');
  var qtyFld = el('div', 'ds-prod-fld');
  var qtyLb = el('label', 'ds-prod-lb', 'Quantidade *');
  qtyLb.htmlFor = uid + '-qty';
  var qtyIn = el('input', 'ds-prod-in');
  qtyIn.id = uid + '-qty';
  qtyIn.type = 'number';
  qtyIn.min = '1';
  qtyIn.max = '1000000';
  qtyIn.step = '1';
  qtyIn.required = true;
  qtyIn.value = state.qty;
  qtyIn.addEventListener('input', function () {
    state.qty = qtyIn.value;
    setStatus('', '');
    renderPreview();
  });
  qtyFld.appendChild(qtyLb);
  qtyFld.appendChild(qtyIn);

  var paperFld = el('div', 'ds-prod-fld');
  var paperLb = el('label', 'ds-prod-lb', 'Papel / gramatura (opcional)');
  paperLb.htmlFor = uid + '-paper';
  var paperIn = el('input', 'ds-prod-in');
  paperIn.id = uid + '-paper';
  paperIn.type = 'text';
  paperIn.maxLength = 120;
  paperIn.addEventListener('input', function () {
    state.paper = paperIn.value;
    renderPreview();
  });
  paperFld.appendChild(paperLb);
  paperFld.appendChild(paperIn);
  row.appendChild(qtyFld);
  row.appendChild(paperFld);
  formPanel.appendChild(row);

  var notesFld = el('div', 'ds-prod-fld');
  var notesLb = el('label', 'ds-prod-lb', 'Observações de produção (opcional)');
  notesLb.htmlFor = uid + '-notes';
  var notesTa = el('textarea', 'ds-prod-ta');
  notesTa.id = uid + '-notes';
  notesTa.maxLength = 600;
  notesTa.placeholder = 'Ex.: dobra, vinco, embalagem ou prazo desejado.';
  notesTa.addEventListener('input', function () {
    state.notes = notesTa.value;
    renderPreview();
  });
  notesFld.appendChild(notesLb);
  notesFld.appendChild(notesTa);
  formPanel.appendChild(notesFld);

  var acts = el('div', 'ds-prod-act');
  var btnPdf = el('button', 'ds-prod-btn ds-prod-btn-pri', 'Ficha PDF');
  btnPdf.type = 'button';
  var btnZip = el('button', 'ds-prod-btn ds-prod-btn-sec', 'Pacote ZIP');
  btnZip.type = 'button';
  acts.appendChild(btnPdf);
  acts.appendChild(btnZip);
  formPanel.appendChild(acts);

  var statusEl = el('p', 'ds-prod-st');
  statusEl.setAttribute('role', 'status');
  statusEl.setAttribute('aria-live', 'polite');
  formPanel.appendChild(statusEl);

  formPanel.appendChild(el('p', 'ds-prod-note', 'Orçamento sujeito à prova da gráfica, conferência de clichê/verniz e disponibilidade do papel.'));

  var prevPanel = el('div', 'ds-prod-panel');
  var views = el('div', 'ds-prod-views');

  function makeCard(label, key) {
    var card = el('div', 'ds-prod-card');
    var chd = el('div', 'ds-prod-card-hd');
    chd.appendChild(el('span', '', label));
    var zbtn = el('button', 'ds-prod-zoom', 'Ampliar');
    zbtn.type = 'button';
    zbtn.addEventListener('click', function () { openModal(label, key); });
    chd.appendChild(zbtn);
    var stage = el('div', 'ds-prod-stage');
    var img = el('img', 'ds-prod-img');
    img.alt = label;
    img.addEventListener('click', function () { openModal(label, key); });
    var empty = el('p', 'ds-prod-empty');
    stage.appendChild(img);
    stage.appendChild(empty);
    card.appendChild(chd);
    card.appendChild(stage);
    return { card: card, img: img, empty: empty, btn: zbtn };
  }

  var proofCard = makeCard('Prova frontal', 'proof');
  var maskCard = makeCard('Máscara técnica', 'mask');
  views.appendChild(proofCard.card);
  views.appendChild(maskCard.card);
  prevPanel.appendChild(views);

  grid.appendChild(formPanel);
  grid.appendChild(prevPanel);
  root.appendChild(grid);

  var modal = el('div', 'ds-prod-mod');
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', uid + '-mttl');
  var mbox = el('div', 'ds-prod-mod-box');
  var mhd = el('div', 'ds-prod-mod-hd');
  var mttl = el('h3', 'ds-prod-mod-ttl');
  mttl.id = uid + '-mttl';
  var mcls = el('button', 'ds-prod-zoom', 'Fechar');
  mcls.type = 'button';
  mhd.appendChild(mttl);
  mhd.appendChild(mcls);
  var mbd = el('div', 'ds-prod-mod-bd');
  var mimg = el('img', 'ds-prod-mod-img');
  mbd.appendChild(mimg);
  mbox.appendChild(mhd);
  mbox.appendChild(mbd);
  modal.appendChild(mbox);
  root.appendChild(modal);
  host.appendChild(root);

  function openModal(label, key) {
    var url = svgUrl(currentSvg[key]);
    if (!url) return;
    state.lastFocus = document.activeElement;
    mttl.textContent = label;
    mimg.alt = label + ' ampliada';
    mimg.src = url;
    modal.setAttribute('data-open', '1');
    mcls.focus();
  }

  function closeModal() {
    if (modal.getAttribute('data-open') !== '1') return;
    modal.removeAttribute('data-open');
    mimg.removeAttribute('src');
    if (state.lastFocus && typeof state.lastFocus.focus === 'function') state.lastFocus.focus();
  }

  mcls.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  root.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  function setStatus(msg, type) {
    statusEl.textContent = msg || '';
    if (type) statusEl.setAttribute('data-t', type);
    else statusEl.removeAttribute('data-t');
  }

  function parseQty() {
    var raw = String(qtyIn.value || '').trim();
    if (!/^\d+$/.test(raw)) return null;
    var n = Number(raw);
    return n >= 1 && n <= 1000000 ? n : null;
  }

  function getOptions(strict) {
    var q = parseQty();
    if (strict && q === null) return null;
    return {
      finish: state.finish,
      area: state.area,
      qty: q === null ? 1 : q,
      paper: String(paperIn.value || '').trim(),
      notes: String(notesTa.value || '').trim(),
      cleanMask: !!state.cleanMask
    };
  }

  state.cleanMask = true;
  var cleanWrap = document.createElement('label');
  cleanWrap.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:8px;font-size:12px;cursor:pointer;';
  var cleanIn = document.createElement('input');
  cleanIn.type = 'checkbox';
  cleanIn.checked = true;
  var cleanTxt = document.createElement('span');
  cleanTxt.textContent = 'Limpar resquícios da máscara (pontinhos e fios externos)';
  cleanWrap.appendChild(cleanIn);
  cleanWrap.appendChild(cleanTxt);
  if (areaHint && areaHint.parentNode) areaHint.parentNode.appendChild(cleanWrap);

  var maskNote = document.createElement('p');
  maskNote.style.cssText = 'margin:6px 0 0;font-size:12px;line-height:1.35;color:#5d464c;';
  if (maskCard && maskCard.card) {
    maskCard.card.appendChild(maskNote);
  }
  cleanIn.addEventListener('change', function () {
    state.cleanMask = !!cleanIn.checked;
    renderPreview();
  });

  function syncAreaDisabled() {
    var isPlain = state.finish === 'plain';
    specials.hidden=isPlain;
    specials.style.display=isPlain?'none':'flex';
    areaSel.disabled = isPlain || areaSel.options.length === 0;
    cleanWrap.style.display = isPlain ? 'none' : 'flex';
    cleanIn.disabled = isPlain;
    areaHint.textContent = isPlain
      ? 'Sem acabamento selecionado: nenhuma máscara será gerada.'
      : 'Uma área frontal por vez; sem aplicação no verso.';
  }

  function setCard(card, svg, emptyMsg) {
    var url = svgUrl(svg);
    if (url) {
      card.img.src = url;
      card.img.style.display = 'block';
      card.empty.style.display = 'none';
      card.btn.disabled = false;
    } else {
      card.img.removeAttribute('src');
      card.img.style.display = 'none';
      card.empty.textContent = emptyMsg;
      card.empty.style.display = 'block';
      card.btn.disabled = true;
    }
  }

  function renderPreview() {
    var res = { proof: '', mask: '' };
    try {
      res = preview(getOptions(false)) || res;
    } catch (err) {
      setStatus('Erro ao gerar prévia: ' + (err && err.message ? err.message : String(err)), 'err');
    }
    specials.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(state.area===b.dataset.spot)));
    currentSvg.proof = res.proof || '';
    currentSvg.mask = state.finish === 'plain' ? '' : (res.mask || '');
    setCard(proofCard, currentSvg.proof, 'Prévia frontal indisponível.');
    setCard(maskCard, currentSvg.mask, state.finish === 'plain' ? 'Sem máscara para opção sem acabamento.' : 'Máscara indisponível para a área selecionada.');
    if (state.finish === 'plain' || !currentSvg.mask) {
      maskNote.textContent = '';
      maskNote.style.display = 'none';
    } else {
      var info = res && res.maskInfo ? res.maskInfo : null;
      var rem = info && typeof info.removed === 'number' ? info.removed : 0;
      var det = info && typeof info.detected === 'number' ? info.detected : (info && typeof info.flagged === 'number' ? info.flagged : 0);
      var msg = 'Conferência pré-produção: revise vazados, filetes e registro antes de exportar.';
      if (state.cleanMask && rem > 0) msg = 'Limpeza aplicada (' + rem + ' resquício(s) externo(s) removido(s)). ' + msg;
      else if (!state.cleanMask && det > 0) msg = 'Detectado(s) ' + det + ' possível(is) resquício(s) externo(s); ative a limpeza se desejar. ' + msg;
      maskNote.textContent = msg;
      maskNote.style.display = 'block';
    }
  }

  async function runExport(zip) {
    if (state.busy) return;
    var opts = getOptions(true);
    if (!opts) {
      setStatus('Informe uma quantidade inteira entre 1 e 1.000.000.', 'err');
      qtyIn.focus();
      return;
    }
    if (state.finish !== 'plain' && !opts.area) {
      setStatus('Selecione uma área frontal para o acabamento.', 'err');
      areaSel.focus();
      return;
    }
    state.busy = true;
    btnPdf.disabled = true;
    btnZip.disabled = true;
    setStatus(zip ? 'Gerando pacote ZIP...' : 'Gerando ficha PDF...', '');
    try {
      await exportar(opts, !!zip);
      setStatus(zip ? 'Pacote ZIP exportado com sucesso.' : 'Ficha PDF exportada com sucesso.', 'ok');
    } catch (err) {
      setStatus('Falha ao exportar: ' + (err && err.message ? err.message : String(err)), 'err');
    } finally {
      state.busy = false;
      btnPdf.disabled = false;
      btnZip.disabled = false;
    }
  }

  btnPdf.addEventListener('click', function () { runExport(false); });
  btnZip.addEventListener('click', function () { runExport(true); });

  let draftKey=''
  function remember(){
    if(draftKey)sedaPrintDrafts.set(draftKey,{qty:qtyIn.value,paper:paperIn.value,notes:notesTa.value,finish:state.finish,area:state.area,cleanMask:cleanIn.checked})
  }
  formPanel.addEventListener('input',remember)
  formPanel.addEventListener('change',remember)
  function refresh() {
    var d = {};
    try { d = read() || {}; } catch (err) {
      setStatus('Erro ao ler dados do editor.', 'err');
    }
    var brand = d.brand ? String(d.brand) : 'Dobras de Seda';
    var model = d.model ? String(d.model) : '';
    var code = d.code ? String(d.code) : '';
    const nextKey=JSON.stringify([brand,d.kind])
    if(nextKey!==draftKey){
      remember()
      draftKey=nextKey
      const draft=sedaPrintDrafts.get(nextKey)||{qty:'100',paper:'',notes:'',finish:'gold',area:'',cleanMask:true}
      Object.assign(state,draft)
      qtyIn.value=draft.qty
      paperIn.value=draft.paper
      notesTa.value=draft.notes
      cleanIn.checked=draft.cleanMask
      finRadios.forEach(r=>r.checked=r.value===draft.finish)
    }
    kicker.textContent = brand + ' · Produção gráfica';
    titleEl.textContent = model ? (model + (code ? ' (' + code + ')' : '')) : (code || brand);
    subEl.textContent = [d.kind, d.size].filter(Boolean).join(' · ');

    while (metaWrap.firstChild) metaWrap.removeChild(metaWrap.firstChild);
    [
      d.code ? 'Cód. ' + d.code : '',
      d.size ? 'Formato ' + d.size : '',
      d.stock ? 'Base ' + d.stock : ''
    ].forEach(function (t) {
      if (t) metaWrap.appendChild(el('span', 'ds-prod-chip', t));
    });
    paperIn.placeholder = d.stock ? 'Padrão: ' + d.stock : 'Ex.: Algodão 300 g/m²';

    var areas = d.areas && typeof d.areas === 'object' ? d.areas : {};
    var keys = Object.keys(areas);
    var prevArea = state.area;
    while (areaSel.firstChild) areaSel.removeChild(areaSel.firstChild);
    keys.forEach(function (k) {
      var o = el('option', '', String(areas[k]));
      o.value = k;
      areaSel.appendChild(o);
    });
    state.area = keys.indexOf(prevArea) !== -1 ? prevArea : (keys[0] || '');
    areaSel.value = state.area;
    specials.replaceChildren();
    keys.filter(k=>k.startsWith('detail')).forEach(function(k){
      var b=el('button','',areas[k].replace('Especial · ',''));
      b.type='button';
      b.style.fontSize='14px';
      b.dataset.spot=k;
      b.onclick=function(){areaSel.value=k;areaSel.dispatchEvent(new Event('change'))};
      specials.appendChild(b);
    });

    syncAreaDisabled();
    renderPreview();
  }

  refresh();
  return refresh;
};
