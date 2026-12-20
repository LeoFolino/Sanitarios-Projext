/* ===== Configuración (editá acá) ===== */
const WHATSAPP = '5491127060578';              // 11 2706-0578

// v1 sin tienda: catálogo y "Comprá por categoría" ocultos. Para volver a mostrarlos:
// poner CATALOGO = true acá y descomentar las 2 secciones marcadas en index.html.
const CATALOGO = false;

const CATEGORIES = ['Sanitarios','Grifería','Vanitorys, bachas y espejos','Repuestos de grifería','Termofusión y cañerías','Tanques de agua','Bombas','Piletas'];
// Etiqueta corta usada en la tarjeta de producto
// Foto de cada categoría (reemplazar por fotos propias del local)
const CAT_IMG = {
  'Sanitarios':'img/categorias/sanitarios.jpg?v=3',
  'Grifería':'img/categorias/griferias.jpg',
  'Vanitorys, bachas y espejos':'img/categorias/vanitorys.jpg?v=2',
  'Repuestos de grifería':'img/categorias/repuestos.jpg',
  'Termofusión y cañerías':'img/categorias/canerias.jpg',
  'Tanques de agua':'img/categorias/tanques.jpg',
  'Bombas':'img/categorias/bombas.jpg',
  'Piletas':'img/categorias/piletas.jpg?v=2'
};
const CAT_LABEL = {'Grifería':'Griferías'};

const BRANDS = [
  {n:'Sigas', img:'img/marcas/sigas.jpg',      sub:'THERMOFUSIÓN', c:'#e8a000', bg:'#111'},
  {n:'Acqua System', img:'img/marcas/acquasystem.jpg',sub:'DISTRIBUIDOR OFICIAL', c:'#1c5ea8'},
  {n:'Awaduct', img:'img/marcas/awaduct.jpg',    sub:'PERFECTO. ETERNO.', c:'#d4451f', bg:'#111', fg:'#f5c518'},
  {n:'FV', img:'img/marcas/fv.jpg',         sub:'ARTE Y TECNOLOGÍA', c:'#0b6fc2'},
  {n:'Rowa', img:'img/marcas/rowa.jpg',       sub:'Totalmente Silenciosas', c:'#c4161c'},
  {n:'Peirano', img:'img/marcas/peirano.jpg',    sub:'Grifería', c:'#7a1020'},
  {n:'Hidro 3', img:'img/marcas/hidro3.jpg',    sub:'Termofusión', c:'#1c4f94'},
  {n:'Rotoplas', img:'img/marcas/rotoplas.jpg',   sub:'más y mejor agua', c:'#0b6fc2'},
  {n:'Tigre', img:'img/marcas/tigre.jpg',      sub:'', c:'#1676c9'},
  {n:'Aqualaf', img:'img/marcas/aqualaf.jpg',    sub:'', c:'#1c4f94'},
  {n:'Waterplast', img:'img/marcas/waterplast.jpg', sub:'', c:'#2b86c5'},
  {n:'Mi Pileta', img:'img/marcas/mipileta.jpg',  sub:'', c:'#0b4f9a'}
];

// price: número en pesos, o null para "Consultar precio". img: foto del producto. dark: true si la foto tiene fondo negro.
// CONTENIDO DE EJEMPLO para la presentación: fotos y precios tomados de tiendas online argentinas (ver fuentes.txt).
// Reemplazar por las fotos y precios propios del local antes de publicar.
const PRODUCTS = [
  {name:'Kit inodoro largo Urban con depósito y asiento', brand:'Peirano', cat:'Sanitarios', price:449998, img:'img/productos/inodoro-peirano-urban.jpg'},
  {name:'Kit inodoro largo Mayo con depósito, asiento y accesorios', brand:'Ferrum', cat:'Sanitarios', price:322999, img:'img/productos/inodoro-ferrum-mayo.jpg'},
  {name:'Monocomando para cocina 423/M4', brand:'FV', cat:'Grifería', price:93900, img:'img/productos/fv-cocina-423m4.jpg'},
  {name:'Grifería monocomando para lavatorio Steel', brand:'Peirano', cat:'Grifería', price:111420, img:'img/productos/peirano-lavatorio-steel.jpg'},
  {name:'Grifería monocomando para cocina Move', brand:'Peirano', cat:'Grifería', price:84300, img:'img/productos/peirano-cocina-move.jpg'},
  {name:'Vanitory de apoyo Silver 60 cm nogal', brand:'Schneider', cat:'Vanitorys, bachas y espejos', price:214999, img:'img/productos/vanitory-silver-60.jpg'},
  {name:'Pileta doble de acero inoxidable 64x37x18 cm', brand:'Mi Pileta', cat:'Piletas', price:173900, img:'img/productos/mipileta-bacha-doble.jpg'},
  {name:'Cartucho cerámico para grifería', brand:'FV', cat:'Repuestos de grifería', price:22890, img:'img/productos/fv-cartucho-ceramico.jpg'},
  {name:'Bidet 3 agujeros blanco Bari', brand:'Ferrum', cat:'Sanitarios', price:149245, img:'img/productos/ferrum-bidet-bari.jpg'},
  {name:'Bidet 3 agujeros blanco Andina', brand:'Ferrum', cat:'Sanitarios', price:123690, img:'img/productos/ferrum-bidet-andina.jpg'},
  {name:'Lavatorio blanco Italiana 50 cm', brand:'Roca', cat:'Sanitarios', price:56715, img:'img/productos/lavatorio-pedestal-italiana.jpg'},
  {name:'Cabezal corto para grifería (vástago)', brand:'FV', cat:'Repuestos de grifería', price:14400, img:'img/productos/fv-cabezal-corto.jpg'},
  {name:'Cabezal largo para grifería (vástago)', brand:'FV', cat:'Repuestos de grifería', price:12060, img:'img/productos/fv-cabezal-largo.jpg'},
  {name:'Kit de reparación de grifería FV', brand:'FV', cat:'Repuestos de grifería', price:14500, img:'img/productos/fv-kit-reparacion.jpg'},
  {name:'Kit de reparación de grifería Peirano', brand:'Peirano', cat:'Repuestos de grifería', price:10120, img:'img/productos/kit-reparacion-metal.jpg'},
  {name:'Vanitory Vera 60 cm blanco texturado', brand:'Schneider', cat:'Vanitorys, bachas y espejos', price:289999, img:'img/productos/vanitory-vera-60.jpg'},
  {name:'Vanitory de apoyo con bacha Etna', brand:'Sensi D\' Acqua', cat:'Vanitorys, bachas y espejos', price:349999, img:'img/productos/vanitory-etna.jpg'},
  {name:'Bacha de baño oval acero inoxidable 454', brand:'Mi Pileta', cat:'Vanitorys, bachas y espejos', price:56300, img:'img/productos/bacha-bano-454.jpg'},
  {name:'Espejo rectangular 60 x 80 cm', brand:'Reflejar', cat:'Vanitorys, bachas y espejos', price:78999, img:'img/productos/espejo-60x80.jpg'},
  {name:'Tubo Thermofusion 20 mm x 4 m', brand:'Sigas', cat:'Termofusión y cañerías', price:24905, img:'img/productos/sigas-tubo-20mm.jpg'},
  {name:'Tubo Magnum PN20 20 mm x 4 m', brand:'Acqua System', cat:'Termofusión y cañerías', price:9450, img:'img/productos/acqua-tubo-magnum-20.jpg'},
  {name:'Tanque tricapa gris 600 litros', brand:'Rotoplas', cat:'Tanques de agua', price:239751, img:'img/productos/rotoplas-tanque-600.jpg'},
  {name:'Tanque tricapa gris 1100 litros', brand:'Rotoplas', cat:'Tanques de agua', price:379185, img:'img/productos/rotoplas-tanque-1100.jpg'},
  {name:'Bomba presurizadora Tango Press 24 0,7 HP', brand:'Rowa', cat:'Bombas', price:899999, img:'img/productos/rowa-tango-press-24.jpg', dark:true},
  {name:'Bomba autocebante Minipool 1/3 HP', brand:'Pearl', cat:'Bombas', price:171999, img:'img/productos/pearl-minipool-13hp.jpg'},
  {name:'Codo termofusión 90° 20 mm', brand:'Sigas', cat:'Termofusión y cañerías', price:5500, img:'img/productos/sigas-codo-90-20mm.jpg'},
  {name:'Regulador de gas domiciliario 6 m³ con flexible', brand:'Sigas', cat:'Termofusión y cañerías', price:129965, img:'img/productos/sigas-regulador-gas-6m3.jpg'},
  {name:'Tubo Magnum PN20 25 mm x 4 m', brand:'Acqua System', cat:'Termofusión y cañerías', price:14220, img:'img/productos/acqua-tubo-magnum-25.jpg'},
  {name:'Válvula esférica termofusión 20 mm', brand:'Acqua System', cat:'Termofusión y cañerías', price:68900, img:'img/productos/acqua-valvula-esferica-20.jpg'},
  {name:'Monocomando para cocina con pico móvil', brand:'FV', cat:'Grifería', price:83800, img:'img/productos/fv-cocina-pico-movil.jpg'},
  {name:'Juego para bidet 3 agujeros Pampa', brand:'FV', cat:'Grifería', price:80910, img:'img/productos/fv-bidet-pampa.jpg'},
  {name:'Juego para bañera con transferencia Pampa', brand:'FV', cat:'Grifería', price:107100, img:'img/productos/fv-banera-pampa.jpg'},
  {name:'Ducha de embutir con transferencia Valencia', brand:'Peirano', cat:'Grifería', price:188280, img:'img/productos/peirano-ducha-valencia.jpg'},
  {name:'Ducha de embutir con transferencia Verin Plus', brand:'Peirano', cat:'Grifería', price:92970, img:'img/productos/peirano-ducha-verin.jpg'},
  {name:'Juego para lavatorio 3 agujeros Mallorca', brand:'Peirano', cat:'Grifería', price:146610, img:'img/productos/peirano-lavatorio-mallorca.jpg'},
  {name:'Cámara desengrasadora con canasto', brand:'Waterplast', cat:'Termofusión y cañerías', price:106080, img:'img/productos/waterplast-desengrasadora.jpg'},
  {name:'Rejilla Flex encastrable 10x50 cm', brand:'Waterplast', cat:'Termofusión y cañerías', price:18300, img:'img/productos/waterplast-rejilla-flex.jpg'},
  {name:'Cámara de inspección cloacal 110 mm', brand:'Waterplast', cat:'Termofusión y cañerías', price:52500, img:'img/productos/waterplast-camara-cloacal.jpg'},
  {name:'Mesada de cocina de acero 120x52 cm', brand:'Mi Pileta', cat:'Piletas', price:182880, img:'img/productos/mipileta-mesada-120x52.jpg'},
  {name:'Pileta simple de acero inoxidable 52x32 cm', brand:'Mi Pileta', cat:'Piletas', price:49230, img:'img/productos/mipileta-simple-52x32.jpg'},
  {name:'Tanque multicapa arena 600 litros', brand:'Rotoplas', cat:'Tanques de agua', price:216742, img:'img/productos/rotoplas-multicapa-600.jpg'},
  {name:'Pileta de patio PVC 3 entradas con tapa ciega', brand:'Tigre', cat:'Termofusión y cañerías', price:7599, img:'img/productos/tigre-pileta-patio.jpg'},
  {name:'Ramal PVC a 45° 110 x 63 mm', brand:'Tigre', cat:'Termofusión y cañerías', price:5499, img:'img/productos/tigre-ramal-45.jpg'},
  {name:'Porta rejilla 15 x 15 cm', brand:'Awaduct', cat:'Termofusión y cañerías', price:3889, img:'img/productos/awaduct-porta-rejilla-15.jpg', dark:true},
  {name:'Electrobomba Tango 14 elevadora', brand:'Rowa', cat:'Bombas', price:389299, img:'img/productos/rowa-tango-14-elevadora.webp'}
];

/* ===== Utilidades ===== */
const $ = s => document.querySelector(s);
const fmt = n => '$' + n.toLocaleString('es-AR');
const wa = t => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const brandOf = n => BRANDS.find(b => b.n === n);
function logoTile(name){
  const b = brandOf(name) || {n:name,c:'#255585'};
  if(b.img){ const i = new Image(); i.src = b.img; i.alt = b.n; i.className = 'logo-img'; i.loading = 'lazy'; return i; }
  const s = document.createElement('div');
  s.className = 'logo-tile';
  s.style.color = b.fg || b.c;
  if(b.bg){ s.style.background = b.bg; s.style.padding='10px 14px'; s.style.borderRadius='6px'; }
  s.innerHTML = `<span>${b.n}</span>` + (b.sub ? `<div style="font-family:var(--b);font-size:9px;font-weight:700;letter-spacing:.5px;margin-top:3px;opacity:.85">${b.sub}</div>` : '');
  return s;
}

/* ===== Estado ===== */
const state = {cat:'', brand:'', q:'', sort:''};

if(CATALOGO){
/* ===== Categorías ===== */
$('#cats').innerHTML = CATEGORIES.map(c => `
  <button class="cat reveal" data-cat="${c}">
    <div class="cat__img"><img src="${CAT_IMG[c]}" alt="${c}" loading="lazy"></div>
    <div class="cat__row"><span>${CAT_LABEL[c] ? CAT_LABEL[c] : c}</span><span class="arrow">➜</span></div>
  </button>`).join('');
document.querySelectorAll('.cat').forEach(b => b.onclick = () => { reset(); state.cat = b.dataset.cat; render(); go('#productos'); });
$('#seeAll').onclick = () => { reset(); render(); };

}

/* ===== Marcas ===== */
$('#brands').innerHTML = '';
BRANDS.forEach(b => {
  const el = document.createElement('button');
  el.className = 'brand reveal';
  el.appendChild(logoTile(b.n));
  if(CATALOGO) el.onclick = () => { reset(); state.brand = b.n; render(); go('#productos'); };
  else el.classList.add('brand--static');
  $('#brands').appendChild(el);
});
let sel;
if(CATALOGO){
sel = $('#brand');
const allBrands = [...new Set([...BRANDS.map(b=>b.n), ...PRODUCTS.map(p=>p.brand)])];
allBrands.forEach(n => sel.insertAdjacentHTML('beforeend', `<option>${n}</option>`));

/* ===== Filtros ===== */
const chipList = ['Todas', ...CATEGORIES];
$('#chips').innerHTML = chipList.map(c => `<button class="chip" data-c="${c==='Todas'?'':c}">${c==='Grifería'?'Griferías':c}</button>`).join('');
document.querySelectorAll('.chip').forEach(c => c.onclick = () => { state.cat = c.dataset.c; render(); });
$('#q').oninput = e => { state.q = e.target.value.trim().toLowerCase(); render(); };
sel.onchange = e => { state.brand = e.target.value; render(); };
$('#sort').onchange = e => { state.sort = e.target.value; render(); };
$('#clear').onclick = () => { reset(); render(); };
function reset(){ state.cat=''; state.brand=''; state.q=''; state.sort=''; $('#q').value=''; sel.value=''; $('#sort').value=''; }
function go(id){ document.querySelector(id).scrollIntoView({behavior:'smooth'}); }

/* ===== Render de productos ===== */
function render(){
  let list = PRODUCTS.filter(p =>
    (!state.cat || p.cat === state.cat) &&
    (!state.brand || p.brand === state.brand) &&
    (!state.q || (p.name + ' ' + p.brand + ' ' + p.cat).toLowerCase().includes(state.q)));
  if(state.sort === 'az') list.sort((a,b) => a.name.localeCompare(b.name,'es'));
  if(state.sort === 'asc' || state.sort === 'desc'){
    const d = state.sort === 'asc' ? 1 : -1;
    list.sort((a,b) => d * ((a.price ?? Infinity) - (b.price ?? Infinity)) || 0);
    if(d === -1) list.sort((a,b) => (b.price??-1) - (a.price??-1));
  }
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.c === state.cat));
  sel.value = state.brand;
  const filtered = state.cat || state.brand || state.q;
  if(!filtered) list = list.slice(0, 8);
  $('#count').textContent = `Mostrando ${list.length} producto${list.length===1?'':'s'}`;
  $('#clear').hidden = !filtered;
  $('#empty').hidden = list.length > 0;

  const wrap = $('#products'); wrap.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('article'); card.className = 'prod';
    const msg = `Hola! Consulta por: ${p.name} (${p.brand})`;
    card.innerHTML = `
      <span class="prod__badge">${p.brand}</span>
      <div class="prod__img"></div>
      <div class="prod__body">
        <span class="prod__cat">${CAT_LABEL[p.cat] || p.cat}</span>
        <h3 class="prod__name">${p.name}</h3>
        <div class="prod__price ${p.price?'':'prod__price--ask'}">${p.price ? fmt(p.price) : 'Consultar precio'}</div>
        <div class="prod__act">
          <a class="buy" target="_blank" rel="noopener" href="${wa(msg)}" style="text-align:center">Comprar</a>
          <a class="icon" target="_blank" rel="noopener" href="${wa(msg)}" title="Consultar por WhatsApp" style="display:grid;place-items:center">💬</a>
        </div>
      </div>`;
    const box = card.querySelector('.prod__img');
    if(p.dark) box.style.background = '#000';
    if(p.img){ const i = new Image(); i.src = p.img; i.alt = p.name; i.onerror = () => { box.innerHTML=''; box.appendChild(logoTile(p.brand)); }; box.appendChild(i); }
    else box.appendChild(logoTile(p.brand));
    wrap.appendChild(card);
  });
}
render();

}

/* ===== Enlaces de WhatsApp / tienda ===== */
document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

/* ===== Modo oscuro ===== */
const themeBtn = $('#themeToggle');
const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';
function syncThemeBtn(){
  const d = isDark();
  themeBtn.setAttribute('aria-label', d ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  themeBtn.title = d ? 'Modo claro' : 'Modo oscuro';
}
themeBtn.onclick = () => {
  const next = isDark() ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try{ localStorage.setItem('theme', next); }catch(e){}
  syncThemeBtn();
};
syncThemeBtn();

/* ===== Menú móvil ===== */
$('#burger').onclick = () => $('#nav').classList.toggle('open');
document.querySelectorAll('#nav a').forEach(a => a.onclick = () => $('#nav').classList.remove('open'));

/* ===== Animación de entrada ===== */
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.1});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
