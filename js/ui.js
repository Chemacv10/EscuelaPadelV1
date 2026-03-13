// ─────────────────────────────────────────────
//  ESCUELA DE PÁDEL — UI helpers compartidos
// ─────────────────────────────────────────────

// ── Navegación ────────────────────────────────

/**
 * Renderiza el menú de navegación en el elemento #nav-container.
 * @param {string} moduloActivo  id del módulo actual (ej: 'alumnos')
 */
function renderNav(moduloActivo) {
  const el = document.getElementById('nav-container');
  if (!el) return;
  el.innerHTML = MODULOS.map(m => `
    <a class="nav-item ${m.id === moduloActivo ? 'active' : ''}" href="${m.href}">
      <div class="nav-icon"><img src="${m.icon}" alt="${m.label}"></div>
      <div class="nav-label">${m.label}</div>
    </a>`).join('');
}

// ── Header ────────────────────────────────────

/**
 * Renderiza el header estándar.
 * @param {object} opts  { titulo, subtitulo, icono, botonDerecho }
 *   botonDerecho: 'menu' | 'config' | 'back' | null
 *   onConfig: función a llamar al pulsar ⚙
 *   onBack: href destino del botón ←
 */
function renderHeader({ titulo = 'Escuela de Pádel', subtitulo = '', icono = 'icons/inicio.png',
                         botonDerecho = 'menu', onConfig = null, onBack = null } = {}) {
  const el = document.getElementById('header-container');
  if (!el) return;

  let boton = '';
  if (botonDerecho === 'config') {
    boton = `<button class="btn-icon" onclick="(${onConfig})()" title="Configuración">⚙</button>`;
  } else if (botonDerecho === 'back') {
    boton = `<a class="btn-icon" href="${onBack}">←</a>`;
  } else if (botonDerecho === 'menu') {
    boton = `<button class="btn-icon" onclick="UI.menuUsuario()">⋮</button>`;
  }

  el.innerHTML = `
    <div class="header">
      <div class="hlogo"><img src="${icono}" alt="${titulo}"></div>
      <div class="htext">
        <div class="htitle">${titulo}</div>
        ${subtitulo ? `<div class="hsub">${subtitulo}</div>` : ''}
      </div>
      ${boton}
    </div>
    <div class="sep"></div>`;
}

// ── Filtros ───────────────────────────────────

/**
 * Activa el botón de filtro pulsado y desactiva los hermanos.
 * Llama a onChange(valor) con el value del botón.
 */
function initFiltros(containerSelector, onChange) {
  const btns = document.querySelectorAll(`${containerSelector} .fbtn`);
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (onChange) onChange(btn.dataset.value || '');
    });
  });
}

// ── Bottom Sheets ─────────────────────────────

function openSheet(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}

function closeSheet(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

// Cerrar sheet al pulsar el overlay
document.addEventListener('click', e => {
  if (e.target.classList.contains('overlay')) {
    e.target.classList.remove('open');
  }
});

// ── Cards expandibles ─────────────────────────

function toggleCard(id) {
  const exp = document.getElementById('exp-' + id);
  const chev = document.getElementById('chev-' + id);
  const card = document.getElementById('card-' + id);
  if (!exp) return;
  const abierta = exp.classList.toggle('open');
  if (chev) chev.classList.toggle('open', abierta);
  if (card) card.classList.toggle('card-open', abierta);
}

// ── Toast ─────────────────────────────────────

function toast(msg, tipo = 'ok') {
  const t = document.createElement('div');
  t.className = `toast toast-${tipo}`;
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('visible'));
  setTimeout(() => {
    t.classList.remove('visible');
    setTimeout(() => t.remove(), 300);
  }, 2800);
}

// ── Loading ───────────────────────────────────

function showLoading(containerId) {
  const el = document.getElementById(containerId);
  if (el) el.innerHTML = '<div class="loading"><div class="spinner"></div></div>';
}

function showEmpty(containerId, msg = 'Sin datos aún') {
  const el = document.getElementById(containerId);
  if (el) el.innerHTML = `<div class="empty-state">${msg}</div>`;
}

function showError(containerId, msg = 'Error al cargar') {
  const el = document.getElementById(containerId);
  if (el) el.innerHTML = `<div class="empty-state error">${msg}</div>`;
}

// ── Avatares ──────────────────────────────────

const COLORES_AV = ['#2563eb','#16a34a','#f59e0b','#e05a5a','#7c3aed','#0891b2','#be185d','#b45309'];

function iniciales(nombre = '') {
  const partes = nombre.trim().split(' ');
  if (partes.length >= 2) return (partes[0][0] + partes[1][0]).toUpperCase();
  return nombre.slice(0, 2).toUpperCase();
}

function colorAvatar(nombre = '') {
  let hash = 0;
  for (let i = 0; i < nombre.length; i++) hash = nombre.charCodeAt(i) + ((hash << 5) - hash);
  return COLORES_AV[Math.abs(hash) % COLORES_AV.length];
}

function avatarHTML(nombre, claseExtra = '') {
  return `<div class="av ${claseExtra}" style="background:${colorAvatar(nombre)}">${iniciales(nombre)}</div>`;
}

// ── Chips de nivel ────────────────────────────

const CHIP_NIVEL = {
  'Principiante':     'cvd',
  'Intermedio':       'caz',
  'Avanzado':         'cor',
  'Iniciación 1':     'cvd',
  'Iniciación 2':     'cvd',
  'Perfeccionamiento':'caz',
  'Competición':      'cor',
};

function chipNivel(nivel) {
  const cls = CHIP_NIVEL[nivel] || 'cgr';
  return `<span class="chip ${cls}">${nivel}</span>`;
}

// ── Formato de fecha ──────────────────────────

function formatFecha(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  const dias = ['dom','lun','mar','mié','jue','vie','sáb'];
  const meses = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  return `${dias[d.getDay()]}, ${d.getDate()} ${meses[d.getMonth()]}`;
}

function formatAnio(isoStr) {
  if (!isoStr) return '';
  return new Date(isoStr).getFullYear();
}

// ── Confirmación ──────────────────────────────

function confirmar(mensaje, onOk) {
  const overlay = document.getElementById('confirm-overlay');
  const texto   = document.getElementById('confirm-texto');
  const btnOk   = document.getElementById('confirm-ok');
  if (!overlay) return;
  texto.textContent = mensaje;
  overlay.classList.add('open');
  btnOk.onclick = () => { overlay.classList.remove('open'); onOk(); };
}

// ── UI namespace (para llamar desde HTML inline) ──
const UI = {
  openSheet,
  closeSheet,
  toggleCard,
  toast,
  confirmar,
  menuUsuario: () => {
    // TODO: implementar menú de usuario (logout, configuración escuela)
    if (confirm('¿Cerrar sesión?')) logout();
  }
};
