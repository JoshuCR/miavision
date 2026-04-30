/* ============================================================
   MIA VISIÓN — js/catalogo.js
   Lógica del catálogo público
   ============================================================ */

const MV_WA      = '593962937107';
const MV_STORAGE = 'mv_productos';

/* ── Productos por defecto (se sobreescriben desde el admin) ── */
const PRODUCTOS_DEFAULT = [
  { id:1,  marca:'Ray-Ban',    nombre:'Aviator Classic',    precio:189, descuento:null, incluido:'c/lentes incluidos', categoria:'monturas',   badge:'new',  sold:false, foto:'' },
  { id:2,  marca:'Oakley',     nombre:'Holbrook Acetato',   precio:145, descuento:null, incluido:'montura sola',       categoria:'monturas',   badge:'top',  sold:false, foto:'' },
  { id:3,  marca:'Persol',     nombre:'Redondo Vintage',    precio:220, descuento:null, incluido:'c/lentes incluidos', categoria:'monturas',   badge:'',     sold:false, foto:'' },
  { id:4,  marca:'Carrera',    nombre:'Sport Edition',      precio:165, descuento:130,  incluido:'montura sola',       categoria:'monturas',   badge:'sale', sold:false, foto:'' },
  { id:5,  marca:'Ray-Ban',    nombre:'Wayfarer Clásico',   precio:175, descuento:null, incluido:'polarizado',         categoria:'sol',        badge:'top',  sold:false, foto:'' },
  { id:6,  marca:'Tom Ford',   nombre:'Round Retro',        precio:210, descuento:null, incluido:'UV400',              categoria:'sol',        badge:'',     sold:false, foto:'' },
  { id:7,  marca:'Oakley',     nombre:'Pilot Sport',        precio:195, descuento:160,  incluido:'polarizado',         categoria:'sol',        badge:'new',  sold:false, foto:'' },
  { id:8,  marca:'Acuvue',     nombre:'1-Day Moist',        precio:28,  descuento:null, incluido:'caja 30 unidades',   categoria:'contacto',   badge:'',     sold:false, foto:'' },
  { id:9,  marca:'Alcon',      nombre:'Dailies Total 1',    precio:36,  descuento:null, incluido:'caja 30 unidades',   categoria:'contacto',   badge:'top',  sold:true,  foto:'' },
  { id:10, marca:'Mia Visión', nombre:'Estuche rígido premium', precio:12, descuento:null, incluido:'', categoria:'accesorios', badge:'', sold:false, foto:'' },
];

function getProductos() {
  try {
    const s = localStorage.getItem(MV_STORAGE);
    return s ? JSON.parse(s) : PRODUCTOS_DEFAULT;
  } catch(e) { return PRODUCTOS_DEFAULT; }
}

function pct(precio, descuento) {
  if (!descuento) return null;
  return Math.round((1 - descuento / precio) * 100);
}

function iconoCat(cat) {
  const m = { 
    monturas: '<svg viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="8" width="24" height="24" rx="12"/><rect x="38" y="8" width="24" height="24" rx="12"/><line x1="26" y1="20" x2="38" y2="20"/></svg>',
    sol:      '<svg viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 28 Q32 8 62 28"/><circle cx="32" cy="28" r="10"/></svg>',
    contacto: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="10"/></svg>',
    accesorios:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="12" y="20" width="40" height="28" rx="4"/><path d="M12 28h40"/></svg>',
  };
  return m[cat] || m.monturas;
}

const WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.532 5.847L.053 23.447a.75.75 0 0 0 .914.972l5.878-1.54A11.942 11.942 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.925 0-3.72-.525-5.254-1.438l-.376-.223-3.892 1.021 1.001-3.757-.245-.389A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>';

function renderCard(p) {
  const descPct   = pct(p.precio, p.descuento);
  const precioFinal = p.descuento || p.precio;

  let badges = '';
  if (p.sold)            badges += '<span class="badge badge-sold">Vendido</span>';
  if (p.badge === 'new') badges += '<span class="badge badge-new">Nuevo</span>';
  if (p.badge === 'top') badges += '<span class="badge badge-top">Más vendido</span>';
  if (p.badge === 'sale' || p.descuento) badges += '<span class="badge badge-sale">Oferta</span>';

  const imgHtml = p.foto
    ? `<img src="${p.foto}" alt="${p.nombre}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
    : '';
  const phStyle = p.foto ? 'display:none' : '';

  const btnLabel = p.sold ? 'Quiero hacer este pedido' : 'Me interesa este producto';

  return `
    <div class="prod-card${p.sold ? ' sold' : ''}" data-cat="${p.categoria}">
      <div class="prod-img">
        ${imgHtml}
        <div class="prod-img-placeholder" style="${phStyle}">${iconoCat(p.categoria)}</div>
        <div class="prod-badges">${badges}</div>
        ${p.sold ? '<div class="sold-overlay"><div class="sold-label">SOLD</div></div>' : ''}
      </div>
      <div class="prod-info">
        <div class="prod-brand">${p.marca}</div>
        <div class="prod-name">${p.nombre}</div>
        ${p.incluido ? `<div class="prod-included">${p.incluido}</div>` : ''}
        <div class="prod-price-row">
          ${p.descuento ? `<span class="prod-price-original">$${p.precio}</span>` : ''}
          <span class="prod-price-current${p.descuento ? ' discounted' : ''}">$${precioFinal}</span>
          ${descPct ? `<span class="prod-discount-badge">-${descPct}%</span>` : ''}
        </div>
        <button class="prod-wa-btn${p.sold ? ' sold-btn' : ''}"
          onclick="mvConsultar(${p.id})">
          ${WA_SVG} ${btnLabel}
        </button>
      </div>
    </div>`;
}

function mvConsultar(id) {
  const p = getProductos().find(x => x.id === id);
  if (!p) return;
  const precioFinal = p.descuento || p.precio;
  const msg = p.sold
    ? `Hola, vi en el catálogo que *${p.marca} ${p.nombre}* está marcado como vendido, pero me gustaría hacer el pedido del mismo producto. ¿Es posible? Precio referencial: $${p.precio}`
    : `Hola, me interesa el siguiente producto del catálogo:\n\n*${p.marca} ${p.nombre}*\nPrecio: $${precioFinal}${p.incluido ? '\nIncluye: ' + p.incluido : ''}\n\n¿Pueden asesorarme?`;
  window.open(`https://wa.me/${MV_WA}?text=${encodeURIComponent(msg)}`, '_blank');
}

let filtroActivo = 'all';

function renderGrid(filter) {
  filtroActivo = filter;
  const productos = getProductos();
  const grid = document.getElementById('cat-grid');
  if (!grid) return;

  let lista = filter === 'all'    ? productos
    : filter === 'oferta'         ? productos.filter(p => p.descuento)
    : productos.filter(p => p.categoria === filter);

  if (!lista.length) {
    grid.innerHTML = `<div class="cat-empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      <p>No hay productos en esta categoría aún.</p>
    </div>`;
    return;
  }
  grid.innerHTML = lista.map(renderCard).join('');
}

/* Filtros */
document.querySelectorAll('.cat-filter').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.cat-filter').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    renderGrid(btn.dataset.filter);
  });
});

/* Init */
renderGrid('all');

/* Escuchar cambios del admin en tiempo real */
window.addEventListener('storage', function(e) {
  if (e.key === MV_STORAGE) renderGrid(filtroActivo);
});
