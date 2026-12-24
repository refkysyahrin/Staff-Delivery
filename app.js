/* =========================================================
   Doux Paradis — Staff Delivery Interactive App
   Supports User Stories SD01, SD02, SD03
   ========================================================= */

(function () {
  'use strict';

  const STORAGE_KEY = 'doux_paradis_staff_delivery_v1';

  // ---- Icons (Crisp inline SVG matching palette & weight) ----
  const ICONS = {
    clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`,
    pin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    phone: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    box: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
    arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    arrowLeft: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
    checkLg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
    alert: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    camera: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
    external: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    wallet: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>`,
    shieldCheck: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>`,
    nav: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`,
    whatsapp: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    scooter: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M9 17.5h4.5l2-6.5h-4"/><path d="M15.5 11L13.5 6.5H10"/><path d="M5 12h6l2 5.5"/></svg>`
  };

  // ---- Map Route Presets (styled Yogyakarta map matching color palette) ----
  const MAP_PRESETS = {
    palagan: {
      roadLabel: 'Jl. Palagan Tentara Pelajar',
      destX: 300, destY: 50,
      storeX: 98, storeY: 132,
      path: 'M 98 132 C 135 122, 162 110, 195 96 C 232 82, 265 68, 300 50'
    },
    mejing: {
      roadLabel: 'Jl. Ring Road Barat · Mejing',
      destX: 74, destY: 62,
      storeX: 300, storeY: 138,
      path: 'M 300 138 C 248 128, 200 112, 162 96 C 122 80, 96 72, 74 62'
    },
    pogung: {
      roadLabel: 'Jl. Kaliurang · Pogung Lor',
      destX: 222, destY: 52,
      storeX: 112, storeY: 126,
      path: 'M 112 126 L 154 114 C 180 106, 196 84, 222 52'
    },
    sonosewu: {
      roadLabel: 'Jl. Wates · Sonosewu Baru',
      destX: 288, destY: 146,
      storeX: 108, storeY: 54,
      path: 'M 108 54 C 148 70, 178 100, 212 120 C 236 135, 262 142, 288 146'
    },
    bantul: {
      roadLabel: 'Jl. Bantul KM 6',
      destX: 294, destY: 152,
      storeX: 118, storeY: 44,
      path: 'M 118 44 C 144 82, 192 92, 224 118 C 248 138, 272 148, 294 152'
    }
  };

  // ---- Application State ----
  const state = {
    orders: loadOrders(),
    view: 'list', // 'list' | 'detail' | 'active' | 'success' | 'issues' | 'issueDetail'
    filter: 'all', // 'all' | 'pending' | 'active' | 'done' | 'issue'
    selectedOrderId: null,
    activeOrderId: null,
    lastCompletedOrderId: null,
    sheetMode: null, // 'verifyStart' | 'handover' | 'reportIssue' | 'issueSent' | 'contact' | null
    sheetOrderId: null,
    // Temporary form states
    verifyChecked: false,
    handoverPhoto: null,
    handoverPhotoName: '',
    handoverCodConfirmed: false,
    issueReason: window.DP_ISSUE_REASONS[0],
    issueNote: '',
    issuePhoto: null,
    issuePhotoName: '',
    // UCP 3 testing companion state
    testPanelOpen: false,
    heatmapVisible: false,
    heatmapPoints: [],
    clickCount: 0,
    errorCount: 0,
    timerSeconds: 0,
    timerRunning: false,
    taskResults: {} // { T1: { done: bool, seq: string } }
  };

  // ---- DOM Refs ----
  const el = {
    desktopStage: document.getElementById('desktopStage'),
    appShell: document.getElementById('appShell'),
    heatmapLayer: document.getElementById('heatmapLayer'),
    headerDate: document.getElementById('headerDate'),
    driverName: document.getElementById('driverName'),
    driverInitials: document.getElementById('driverInitials'),
    activeBanner: document.getElementById('activeBanner'),
    appMain: document.getElementById('appMain'),
    navList: document.getElementById('navList'),
    navActive: document.getElementById('navActive'),
    navIssues: document.getElementById('navIssues'),
    badgeList: document.getElementById('badgeList'),
    badgeActive: document.getElementById('badgeActive'),
    badgeIssues: document.getElementById('badgeIssues'),
    sheetBackdrop: document.getElementById('sheetBackdrop'),
    sheetHeader: document.getElementById('sheetHeader'),
    sheetKicker: document.getElementById('sheetKicker'),
    sheetTitle: document.getElementById('sheetTitle'),
    sheetBody: document.getElementById('sheetBody'),
    sheetCloseBtn: document.getElementById('sheetCloseBtn'),
    toast: document.getElementById('toast'),
    proofFileInput: document.getElementById('proofFileInput'),
    issueFileInput: document.getElementById('issueFileInput'),
    btnResetDemo: document.getElementById('btnResetDemo'),
    btnHeaderReset: document.getElementById('btnHeaderReset'),
    btnExpandFrame: document.getElementById('btnExpandFrame'),
    // UCP 3 testing panel controls
    btnToggleTestPanel: document.getElementById('btnToggleTestPanel'),
    btnCloseTestPanel: document.getElementById('btnCloseTestPanel'),
    testPanel: document.getElementById('testPanel'),
    testTimerDisplay: document.getElementById('testTimerDisplay'),
    testClickCount: document.getElementById('testClickCount'),
    testErrorCount: document.getElementById('testErrorCount'),
    btnTimerToggle: document.getElementById('btnTimerToggle'),
    btnAddError: document.getElementById('btnAddError'),
    btnTimerReset: document.getElementById('btnTimerReset'),
    btnSimulateCashierUpdate: document.getElementById('btnSimulateCashierUpdate'),
    btnToggleHeatmap: document.getElementById('btnToggleHeatmap'),
    btnClearHeatmap: document.getElementById('btnClearHeatmap'),
    testTasksContainer: document.getElementById('testTasksContainer'),
    btnCopyTestReport: document.getElementById('btnCopyTestReport')
  };

  // ---- Storage Helpers ----
  function cloneInitialOrders() {
    return JSON.parse(JSON.stringify(window.DP_INITIAL_ORDERS));
  }

  function loadOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {
      // Fallback to initial mock data
    }
    return cloneInitialOrders();
  }

  function saveOrders() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.orders));
    } catch (_) {
      // Ignore quota errors (e.g., large camera photo)
    }
  }

  function resetDemo() {
    state.orders = cloneInitialOrders();
    state.view = 'list';
    state.filter = 'all';
    state.selectedOrderId = null;
    state.activeOrderId = getActiveOrders()[0]?.id || null;
    state.lastCompletedOrderId = null;
    closeSheet();
    saveOrders();
    render();
    showToast('Data demo berhasil dikembalikan ke kondisi awal.');
  }

  // ---- Utility Helpers ----
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatRupiah(num) {
    return 'Rp' + Number(num || 0).toLocaleString('id-ID');
  }

  function getCurrentTimeWIB() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${hh}.${mm} WIB`;
  }

  function getOrderById(id) {
    return state.orders.find((o) => o.id === id) || null;
  }

  function getSortedOrders() {
    return [...state.orders].sort((a, b) => a.timeMinutes - b.timeMinutes);
  }

  function getPendingOrders() {
    return getSortedOrders().filter(
      (o) => o.status === 'Siap Diantar' || o.status === 'Dalam Persiapan'
    );
  }

  function getActiveOrders() {
    return getSortedOrders().filter((o) => o.status === 'Dalam Pengantaran');
  }

  function getDoneOrders() {
    return getSortedOrders().filter((o) => o.status === 'Selesai');
  }

  function getIssueOrders() {
    return getSortedOrders().filter((o) => o.status === 'Kendala Pengantaran');
  }

  function getPriorityOrderId() {
    const candidates = getSortedOrders().filter(
      (o) => o.status !== 'Selesai' && o.status !== 'Kendala Pengantaran'
    );
    return candidates[0]?.id || null;
  }

  function getCounts() {
    return {
      all: state.orders.length,
      pending: getPendingOrders().length,
      active: getActiveOrders().length,
      done: getDoneOrders().length,
      issue: getIssueOrders().length
    };
  }

  function getFilteredOrders() {
    const sorted = getSortedOrders();
    switch (state.filter) {
      case 'pending': return sorted.filter((o) => o.status === 'Siap Diantar' || o.status === 'Dalam Persiapan');
      case 'active': return sorted.filter((o) => o.status === 'Dalam Pengantaran');
      case 'done': return sorted.filter((o) => o.status === 'Selesai');
      case 'issue': return sorted.filter((o) => o.status === 'Kendala Pengantaran');
      default: return sorted;
    }
  }

  function getStatusBadge(status) {
    const map = {
      'Siap Diantar': { cls: 'status-badge--ready', label: 'Siap Diantar' },
      'Dalam Pengantaran': { cls: 'status-badge--active', label: 'Dalam Pengantaran' },
      'Dalam Persiapan': { cls: 'status-badge--prep', label: 'Dalam Persiapan' },
      'Kendala Pengantaran': { cls: 'status-badge--issue', label: 'Kendala Pengantaran' },
      'Selesai': { cls: 'status-badge--done', label: 'Selesai' }
    };
    const info = map[status] || { cls: 'status-badge--prep', label: status };
    return `<span class="status-badge ${info.cls}"><span class="status-dot" aria-hidden="true"></span>${escapeHtml(info.label)}</span>`;
  }

  function getGoogleMapsUrl(address) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
  }

  function getTelHref(phone) {
    return 'tel:' + String(phone || '').replace(/[^+\d]/g, '');
  }

  function getWhatsAppHref(order) {
    const digits = String(order.phone || '').replace(/\D/g, '');
    const intl = digits.startsWith('0') ? '62' + digits.slice(1) : digits;
    const msg = `Halo ${order.customerName}, saya ${window.DP_STORE_INFO.driverName} dari Patiseri Doux Paradis sedang mengantar pesanan ${order.id} (${order.summaryLabel}) ke ${order.address}.`;
    return `https://wa.me/${intl}?text=${encodeURIComponent(msg)}`;
  }

  // ---- Toast ----
  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('is-visible');
    }, 2800);
  }

  // ---- Styled Yogyakarta Route Map SVG ----
  function renderRouteMap(order, showDistance = true) {
    const p = MAP_PRESETS[order.mapPreset] || MAP_PRESETS.palagan;
    return `
      <div class="map-card">
        <svg class="map-svg" viewBox="0 0 380 196" role="img" aria-label="Peta rute pengantaran ke ${escapeHtml(order.address)}">
          <!-- Warm Cream Base -->
          <rect width="380" height="196" fill="#eff1ea"/>
          <!-- Park / Green blocks -->
          <path d="M 0 0 L 90 0 L 72 60 L 0 42 Z" fill="#d7dbd1"/>
          <path d="M 270 112 L 380 96 L 380 196 L 245 196 Z" fill="#dfe4d7"/>
          <rect x="132" y="136" width="66" height="40" rx="8" fill="#e6e4d9"/>
          <rect x="24" y="88" width="54" height="46" rx="6" fill="#e6e4d9"/>
          <rect x="260" y="16" width="84" height="50" rx="6" fill="#e6e4d9"/>
          <!-- Secondary Roads -->
          <path d="M 0 92 L 380 78" stroke="#fefefd" stroke-width="8" stroke-linecap="round"/>
          <path d="M 164 0 L 188 196" stroke="#fefefd" stroke-width="9" stroke-linecap="round"/>
          <path d="M 48 196 L 122 0" stroke="#fefefd" stroke-width="6" stroke-linecap="round"/>
          <path d="M 244 0 L 312 196" stroke="#fefefd" stroke-width="6" stroke-linecap="round"/>
          <!-- Ring road subtle curve -->
          <path d="M -10 158 Q 190 138 390 162" fill="none" stroke="#e6ddc9" stroke-width="10"/>
          <!-- Dashed Grid Label Hint -->
          <text x="190" y="186" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="700" fill="#7f8c6a" letter-spacing="0.06em">${escapeHtml(p.roadLabel.toUpperCase())}</text>
          <!-- Active Route Halo -->
          <path d="${p.path}" fill="none" stroke="#fefefd" stroke-width="10" stroke-linecap="round"/>
          <!-- Active Route Stroke -->
          <path d="${p.path}" fill="none" stroke="#1e3b2f" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="9 6"/>
          <!-- Origin Marker: Doux Paradis -->
          <g transform="translate(${p.storeX}, ${p.storeY})">
            <circle r="13" fill="#c8b48a" opacity="0.45"/>
            <circle r="8" fill="#1e3b2f" stroke="#fefefd" stroke-width="2.5"/>
            <rect x="-42" y="12" width="84" height="19" rx="9.5" fill="#1e3b2f"/>
            <text x="0" y="25" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" font-weight="800" fill="#f5f0e6">DOUX PARADIS</text>
          </g>
          <!-- Destination Pin -->
          <g transform="translate(${p.destX}, ${p.destY})">
            <circle r="16" fill="#7f8c6a" opacity="0.32"/>
            <path d="M0 -22 C-9 -22 -15 -15 -15 -7 C-15 4 0 16 0 16 C0 16 15 4 15 -7 C15 -15 9 -22 0 -22 Z" fill="#1e3b2f" stroke="#fefefd" stroke-width="2.5"/>
            <circle cy="-7" r="5" fill="#c8b48a"/>
          </g>
        </svg>
        <div class="map-route-chip">${ICONS.nav}<span>${escapeHtml(order.district)}</span></div>
        ${showDistance ? `
          <div class="map-distance-badge">
            <div class="map-distance-val">${escapeHtml(order.distanceKm)}</div>
            <div class="map-distance-sub">dari toko</div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ---- View Renderers ----

  function renderOrderList() {
    const counts = getCounts();
    const filtered = getFilteredOrders();
    const priorityId = getPriorityOrderId();
    const seqMap = new Map();
    getSortedOrders().forEach((o, i) => {
      seqMap.set(o.id, String(i + 1).padStart(2, '0'));
    });

    const cardsHtml = filtered.length === 0
      ? `
        <div class="empty-state">
          <div class="empty-icon">${ICONS.box}</div>
          <div class="empty-title">Tidak ada pesanan pada kategori ini</div>
          <div class="empty-text">Semua tugas dengan filter yang dipilih sedang kosong. Pilih tab "Semua" untuk melihat seluruh jadwal hari ini.</div>
          <button type="button" class="btn btn-primary" data-action="set-filter" data-filter="all">Tampilkan Semua Pesanan</button>
        </div>
      `
      : filtered.map((order) => {
          const isPriority = order.id === priorityId;
          const isActive = order.status === 'Dalam Pengantaran';
          const isReady = order.status === 'Siap Diantar';
          const isPrep = order.status === 'Dalam Persiapan';
          const isIssue = order.status === 'Kendala Pengantaran';
          const isDone = order.status === 'Selesai';

          let actionsHtml = '';
          if (isActive) {
            actionsHtml = `
              <button type="button" class="btn btn-sage" data-action="open-active" data-id="${order.id}">
                Buka Pengantaran ${ICONS.arrowRight}
              </button>
              <button type="button" class="btn btn-secondary" data-action="open-detail" data-id="${order.id}">
                Lihat Detail
              </button>
            `;
          } else if (isReady) {
            actionsHtml = `
              <button type="button" class="btn btn-primary" data-action="start-verify" data-id="${order.id}">
                Mulai Pengantaran ${ICONS.arrowRight}
              </button>
              <button type="button" class="btn btn-secondary" data-action="open-detail" data-id="${order.id}">
                Lihat Detail
              </button>
            `;
          } else if (isIssue) {
            actionsHtml = `
              <button type="button" class="btn btn-outline-dashed" data-action="open-issue-detail" data-id="${order.id}">
                Lihat Detail Kendala
              </button>
              <button type="button" class="btn btn-secondary" data-action="open-detail" data-id="${order.id}">
                Lihat Detail Pesanan
              </button>
            `;
          } else {
            actionsHtml = `
              <button type="button" class="btn btn-secondary" data-action="open-detail" data-id="${order.id}">
                Lihat Detail
              </button>
            `;
          }

          return `
            <article class="order-card ${isPriority ? 'is-priority' : ''}">
              ${isPriority ? `<div class="priority-badge">Prioritas Pengantaran</div>` : ''}
              <div class="order-card-top">
                <div class="urutan-box">
                  <span class="urutan-label">Urutan</span>
                  <span class="urutan-num">${seqMap.get(order.id)}</span>
                </div>
                <div class="jam-box">
                  <span class="jam-icon">${ICONS.clock}</span>
                  <div>
                    <div class="jam-label">Jam Antar</div>
                    <div class="jam-val">${escapeHtml(order.scheduleTime)}</div>
                  </div>
                </div>
              </div>
              <div class="order-card-body">
                <div class="order-meta-row">
                  <span class="order-id">${escapeHtml(order.id)} · ${escapeHtml(order.scheduleDate)}</span>
                  ${getStatusBadge(order.status)}
                </div>
                <h3 class="order-customer">${escapeHtml(order.customerName)}</h3>
                <div class="order-address-row">
                  ${ICONS.pin}
                  <span>${escapeHtml(order.address)}</span>
                </div>
                <div class="order-phone-row">
                  ${ICONS.phone}
                  <span>${escapeHtml(order.phone)}</span>
                </div>
                <hr class="dashed-divider" />
                <div class="order-summary-row">
                  <div class="summary-left">
                    ${ICONS.box}
                    <span>${escapeHtml(order.summaryLabel)}</span>
                  </div>
                  <span class="distance-pill">${escapeHtml(order.distanceKm)}</span>
                </div>
                ${order.updatedByCashier ? `
                  <div class="updated-banner">
                    ${ICONS.alert.replace('width="26" height="26"', 'width="15" height="15" style="flex-shrink:0;margin-top:1px;"')}
                    <span><strong>Diperbarui Kasir (${escapeHtml(order.updatedByCashier.at)}):</strong> ${escapeHtml(order.updatedByCashier.note)}</span>
                  </div>
                ` : ''}
                ${order.paymentStatus === 'cod' && !isDone ? `
                  <div class="card-cod-note">
                    ${ICONS.wallet}
                    <span>Belum lunas - Sisa ${formatRupiah(order.remainingAmount)}</span>
                  </div>
                ` : ''}
                ${isDone && order.completedAt ? `
                  <div class="card-cod-note" style="background: var(--sage-50); border-color: var(--sage-400); color: var(--forest-600);">
                    ${ICONS.check}
                    <span>Selesai diantar pukul ${escapeHtml(order.completedAt)}</span>
                  </div>
                ` : ''}
                <div class="card-actions">${actionsHtml}</div>
                ${isPrep ? `<div class="card-note-foot">* Menunggu konfirmasi selesai & dikemas oleh Dapur</div>` : ''}
              </div>
            </article>
          `;
        }).join('');

    return `
      <div class="page-kicker">Rute Staff Delivery</div>
      <h1 class="page-title">Daftar Pengantaran<br />Hari Ini</h1>
      <p class="page-subtitle">Pesanan diurutkan berdasarkan waktu pengantaran paling awal.</p>

      <div class="filter-stack" role="tablist" aria-label="Filter status pengantaran">
        <button type="button" class="filter-btn ${state.filter === 'all' ? 'is-active' : ''}" data-action="set-filter" data-filter="all" role="tab" aria-selected="${state.filter === 'all'}">
          <span class="count-circle">${counts.all}</span>
          <span>Semua</span>
        </button>
        <div class="filter-grid-2">
          <button type="button" class="filter-btn ${state.filter === 'pending' ? 'is-active' : ''}" data-action="set-filter" data-filter="pending" role="tab" aria-selected="${state.filter === 'pending'}">
            <span class="count-circle">${counts.pending}</span>
            <span>Belum diantar</span>
          </button>
          <button type="button" class="filter-btn ${state.filter === 'active' ? 'is-active' : ''}" data-action="set-filter" data-filter="active" role="tab" aria-selected="${state.filter === 'active'}">
            <span class="count-circle">${counts.active}</span>
            <span>Dalam Pengantaran</span>
          </button>
          <button type="button" class="filter-btn ${state.filter === 'done' ? 'is-active' : ''}" data-action="set-filter" data-filter="done" role="tab" aria-selected="${state.filter === 'done'}">
            <span class="count-circle">${counts.done}</span>
            <span>Selesai</span>
          </button>
          <button type="button" class="filter-btn ${state.filter === 'issue' ? 'is-active' : ''}" data-action="set-filter" data-filter="issue" role="tab" aria-selected="${state.filter === 'issue'}">
            <span class="count-circle">${counts.issue}</span>
            <span>Berkendala</span>
          </button>
        </div>
      </div>

      <div class="section-row">
        <h2 class="section-title">Antrean pengantaran</h2>
        <span class="section-meta">${filtered.length} tugas ditampilkan</span>
      </div>

      <div class="orders-list">${cardsHtml}</div>
    `;
  }

  function renderOrderDetail() {
    const order = getOrderById(state.selectedOrderId);
    if (!order) return renderOrderList();

    const isReady = order.status === 'Siap Diantar';
    const isActive = order.status === 'Dalam Pengantaran';
    const isPrep = order.status === 'Dalam Persiapan';
    const isDone = order.status === 'Selesai';
    const isIssue = order.status === 'Kendala Pengantaran';

    let bottomActionHtml = '';
    if (isReady) {
      bottomActionHtml = `
        <button type="button" class="btn btn-primary" data-action="start-verify" data-id="${order.id}">
          Mulai Pengantaran ${ICONS.arrowRight}
        </button>
      `;
    } else if (isActive) {
      bottomActionHtml = `
        <button type="button" class="btn btn-sage" data-action="open-active" data-id="${order.id}">
          Buka Proses Pengantaran ${ICONS.arrowRight}
        </button>
      `;
    } else if (isPrep) {
      bottomActionHtml = `
        <button type="button" class="btn btn-primary" disabled>
          Mulai Pengantaran ${ICONS.arrowRight}
        </button>
        <div class="detail-footer-note">* Menunggu Dapur menandai pesanan sebagai Siap Diantar</div>
      `;
    } else if (isIssue) {
      bottomActionHtml = `
        <button type="button" class="btn btn-outline-dashed" data-action="open-issue-detail" data-id="${order.id}">
          Lihat Detail Kendala
        </button>
      `;
    } else if (isDone) {
      bottomActionHtml = `
        <div class="locked-done-banner">
          ${ICONS.shieldCheck}
          <span>Pesanan telah selesai — tidak dapat diselesaikan ulang.</span>
        </div>
        <button type="button" class="btn btn-secondary" data-action="go-list">
          ${ICONS.arrowLeft} Kembali ke Daftar
        </button>
      `;
    }

    return `
      <button type="button" class="back-btn" data-action="go-list">
        ${ICONS.arrowLeft} <span>Kembali ke daftar</span>
      </button>

      <div class="page-kicker">Detail Pesanan - ${escapeHtml(order.id)}</div>
      <h1 class="page-title page-title--compact">${escapeHtml(order.status)}</h1>
      <div style="font-size: 18px; font-weight: 800; color: var(--forest-700); margin-bottom: 10px;">
        ${escapeHtml(order.customerName)}
      </div>
      <div class="mb-8">${getStatusBadge(order.status)}</div>

      ${order.updatedByCashier ? `
        <div class="updated-banner">
          ${ICONS.alert.replace('width="26" height="26"', 'width="16" height="16" style="flex-shrink:0;margin-top:1px;"')}
          <span><strong>Diperbarui Kasir (${escapeHtml(order.updatedByCashier.at)}):</strong> ${escapeHtml(order.updatedByCashier.note)}</span>
        </div>
      ` : ''}

      ${renderRouteMap(order, true)}

      <a class="btn btn-secondary mb-12" href="${getGoogleMapsUrl(order.address)}" target="_blank" rel="noopener noreferrer">
        ${ICONS.external} <span>Buka Lokasi di Google Maps</span>
      </a>

      <!-- Section 01: Tujuan Pengantaran -->
      <section class="info-section-card" aria-label="Tujuan Pengantaran">
        <div class="info-section-head">
          <span class="step-circle">01</span>
          <div>
            <div class="info-section-title">Tujuan Pengantaran</div>
            <div class="info-section-sub">Informasi dari Kasir</div>
          </div>
        </div>
        <div class="detail-field">
          <div class="detail-label">Nama pemesan</div>
          <div class="detail-value">${escapeHtml(order.customerName)}</div>
        </div>
        <div class="detail-field">
          <div class="detail-label">Nomor telepon</div>
          <div class="detail-value detail-value--accent" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span>${escapeHtml(order.phone)}</span>
            <button type="button" class="link-btn" data-action="open-contact" data-id="${order.id}">Hubungi</button>
          </div>
        </div>
        <div class="detail-field">
          <div class="detail-label">Alamat lengkap</div>
          <div class="detail-value">${escapeHtml(order.address)}</div>
        </div>
        <div class="detail-field">
          <div class="detail-label">Jadwal pengantaran</div>
          <div class="detail-value">${escapeHtml(order.scheduleDate)} - ${escapeHtml(order.scheduleTime)} WIB</div>
        </div>
        <div class="detail-field">
          <div class="detail-label">Pembayaran</div>
          <div class="mt-8" style="margin-top:4px;">
            ${order.paymentStatus === 'cod' && !isDone
              ? `<span class="detail-value--cod">${ICONS.wallet} Belum lunas - Sisa ${formatRupiah(order.remainingAmount)}</span>`
              : `<span class="detail-value--paid">${ICONS.shieldCheck} Lunas</span>`
            }
          </div>
        </div>
      </section>

      <!-- Section 02: Verifikasi Barang -->
      <section class="info-section-card" aria-label="Verifikasi Barang">
        <div class="info-section-head">
          <span class="step-circle">02</span>
          <div>
            <div class="info-section-title">Verifikasi Barang</div>
            <div class="info-section-sub">Disiapkan &amp; dikemas oleh Dapur</div>
          </div>
        </div>

        <div class="package-box-banner">
          <div class="package-icon-wrap">${ICONS.box}</div>
          <div>
            <div class="package-title">${escapeHtml(order.packageType)} - ${order.boxCount} box</div>
            <div class="package-sub">Identitas kemasan: ${escapeHtml(order.customerName)} · ${escapeHtml(order.scaleLabel)}</div>
          </div>
        </div>

        <div class="items-list">
          ${order.items.map((item) => `
            <div class="item-row">
              <span class="item-qty">${item.qty}x</span>
              <span class="item-name">${escapeHtml(item.name)}</span>
            </div>
          `).join('')}
        </div>
      </section>

      ${isDone && (order.completedAt || order.proofPhoto) ? `
        <section class="info-section-card" aria-label="Bukti Pengantaran">
          <div class="info-section-head">
            <span class="step-circle">03</span>
            <div>
              <div class="info-section-title">Bukti Pengantaran</div>
              <div class="info-section-sub">Selesai pukul ${escapeHtml(order.completedAt || '-')}</div>
            </div>
          </div>
          <div class="proof-card-inline">
            <div style="font-size:12.5px;font-weight:700;color:var(--forest-600);display:flex;align-items:center;gap:6px;">
              ${ICONS.check} <span>${escapeHtml(order.proofFileName || 'bukti_pengantaran.jpg')}</span>
            </div>
            ${order.proofPhoto ? `<img src="${order.proofPhoto}" alt="Foto bukti pengantaran ${escapeHtml(order.id)}" class="proof-img-preview" />` : ''}
          </div>
        </section>
      ` : ''}

      <div class="card-actions mt-12">${bottomActionHtml}</div>
    `;
  }

  function renderActiveDelivery() {
    const activeOrders = getActiveOrders();

    if (activeOrders.length === 0) {
      return `
        <div class="page-kicker">Monitoring Aktif</div>
        <h1 class="page-title page-title--compact">Proses Pengantaran</h1>
        <p class="page-subtitle">Hanya menampilkan pesanan yang sudah berangkat.</p>
        <div class="empty-state">
          <div class="empty-icon">${ICONS.scooter}</div>
          <div class="empty-title">Belum ada pengantaran aktif</div>
          <div class="empty-text">Pilih pesanan berstatus <strong>Siap Diantar</strong> dari daftar harian lalu tekan <strong>Mulai Pengantaran</strong> untuk berangkat.</div>
          <button type="button" class="btn btn-primary" data-action="go-list">
            Lihat Daftar Pengantaran Hari Ini
          </button>
        </div>
      `;
    }

    if (!activeOrders.some((o) => o.id === state.activeOrderId)) {
      state.activeOrderId = activeOrders[0].id;
    }
    const order = getOrderById(state.activeOrderId);

    const switcherHtml = activeOrders.length > 1
      ? `
        <div class="active-switcher" aria-label="Pilih pengantaran aktif">
          ${activeOrders.map((ao) => `
            <button type="button" class="switcher-pill ${ao.id === order.id ? 'is-selected' : ''}" data-action="switch-active" data-id="${ao.id}">
              ${escapeHtml(ao.id)} · ${escapeHtml(ao.customerName)}
            </button>
          `).join('')}
        </div>
      `
      : '';

    const paymentCallout = order.paymentStatus === 'cod'
      ? `
        <div class="payment-callout payment-callout--cod">
          <div class="payment-callout-title">${ICONS.wallet} <span>Pelunasan saat serah terima</span></div>
          <div class="payment-callout-text">Pastikan <strong>${formatRupiah(order.remainingAmount)}</strong> diterima sebelum menyerahkan pesanan. Jika ditolak atau belum dibayar, laporkan kendala.</div>
        </div>
      `
      : `
        <div class="payment-callout payment-callout--paid">
          <div class="payment-callout-title">${ICONS.shieldCheck} <span>Lunas diverifikasi Kasir</span></div>
          <div class="payment-callout-text">Staff Delivery tidak perlu menagih pembayaran saat serah terima.</div>
        </div>
      `;

    return `
      <h1 class="page-title page-title--compact">Proses Pengantaran</h1>
      <p class="page-subtitle">Hanya menampilkan pesanan yang sudah berangkat.</p>

      ${switcherHtml}

      <section class="active-dest-card" aria-label="Informasi pemesan aktif">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
          ${getStatusBadge(order.status)}
          <span style="font-size:11.5px;font-weight:700;color:var(--sage-700);">Berangkat ${escapeHtml(order.startedAt || '-')}</span>
        </div>
        ${order.updatedByCashier ? `
          <div class="updated-banner">
            ${ICONS.alert.replace('width="26" height="26"', 'width="15" height="15" style="flex-shrink:0;margin-top:1px;"')}
            <span><strong>Diperbarui Kasir (${escapeHtml(order.updatedByCashier.at)}):</strong> ${escapeHtml(order.updatedByCashier.note)}</span>
          </div>
        ` : ''}
        <h2 class="active-dest-address">${escapeHtml(order.address)}</h2>
        <div class="active-dest-meta">
          <span><strong>${escapeHtml(order.customerName)}</strong></span>
          <span>${escapeHtml(order.id)}</span>
          <span>Jadwal ${escapeHtml(order.scheduleTime)} WIB</span>
          <span>${escapeHtml(order.phone)}</span>
        </div>
        <div class="active-dest-summary">
          <span style="display:inline-flex;align-items:center;gap:6px;">${ICONS.box} ${escapeHtml(order.summaryLabel)}</span>
          <button type="button" class="link-btn" data-action="open-detail" data-id="${order.id}">Lihat item</button>
        </div>
        <button type="button" class="btn btn-secondary" data-action="open-contact" data-id="${order.id}">
          ${ICONS.phone} <span>Hubungi Pemesan</span>
        </button>
      </section>

      <div class="active-map-wrap">
        ${renderRouteMap(order, true)}
        <a class="btn btn-secondary" href="${getGoogleMapsUrl(order.address)}" target="_blank" rel="noopener noreferrer">
          ${ICONS.external} <span>Buka Google Maps</span>
        </a>
      </div>

      <section class="action-panel-card" aria-label="Tindakan penyelesaian pengantaran">
        ${paymentCallout}
        <button type="button" class="btn btn-primary" data-action="open-handover" data-id="${order.id}">
          ${ICONS.check} <span>Tandai Berhasil Diantar</span>
        </button>
        <button type="button" class="btn btn-outline-dashed" data-action="open-report-issue" data-id="${order.id}">
          Laporkan Kendala
        </button>
      </section>
    `;
  }

  function renderDeliverySuccess() {
    const order = getOrderById(state.lastCompletedOrderId);
    if (!order) return renderOrderList();

    return `
      <div class="success-panel">
        <div class="success-ring">${ICONS.checkLg}</div>
        <div class="success-kicker">Pengantaran Selesai · ${escapeHtml(order.id)}</div>
        <h1 class="success-title">Bukti berhasil dicatat</h1>

        ${order.proofPhoto ? `<img src="${order.proofPhoto}" alt="Foto bukti pengantaran" class="success-proof-thumb" />` : ''}

        <div class="success-table">
          <div class="success-table-row">
            <div class="success-table-label">Pemesan</div>
            <div class="success-table-val">${escapeHtml(order.customerName)}</div>
          </div>
          <div class="success-table-row">
            <div class="success-table-label">Status akhir</div>
            <div class="success-table-val">Selesai</div>
          </div>
          <div class="success-table-row">
            <div class="success-table-label">Waktu selesai</div>
            <div class="success-table-val">${escapeHtml(order.completedAt || getCurrentTimeWIB())}</div>
          </div>
          <div class="success-table-row">
            <div class="success-table-label">Pembayaran</div>
            <div class="success-table-val">Lunas</div>
          </div>
        </div>

        <button type="button" class="btn btn-primary" data-action="go-list">
          Kembali ke daftar
        </button>
      </div>
    `;
  }

  function renderIssuesList() {
    const issues = getIssueOrders();

    const listHtml = issues.length === 0
      ? `
        <div class="empty-state">
          <div class="empty-icon">${ICONS.shieldCheck}</div>
          <div class="empty-title">Tidak ada kendala pengantaran</div>
          <div class="empty-text">Seluruh laporan kendala akan muncul di sini dan tetap berstatus belum selesai hingga ditindaklanjuti.</div>
          <button type="button" class="btn btn-primary" data-action="go-list">Kembali ke Daftar Harian</button>
        </div>
      `
      : issues.map((order) => `
          <article class="issue-card">
            <div class="issue-card-head">
              <div class="issue-tri-icon">${ICONS.alert}</div>
              <div>
                <div class="issue-kicker">Tindak Lanjut · ${escapeHtml(order.id)}</div>
                <h2 class="issue-title">${escapeHtml(order.issueReport?.reason || 'Kendala pengantaran')}</h2>
                <div class="issue-sub">${escapeHtml(order.customerName)} · Menunggu tindak lanjut</div>
                ${order.issueReport?.reportedAt ? `<div style="font-size:11px;color:var(--cream-800);margin-top:3px;">Dilaporkan pukul ${escapeHtml(order.issueReport.reportedAt)}</div>` : ''}
              </div>
            </div>
            <button type="button" class="btn btn-primary" data-action="open-issue-detail" data-id="${order.id}">
              Lihat Detail Kendala
            </button>
          </article>
        `).join('');

    return `
      <div class="page-kicker">Tindak Lanjut</div>
      <h1 class="page-title page-title--compact">Kendala Pengantaran</h1>
      <p class="page-subtitle">Lihat laporan dan instruksi tindak lanjut untuk tiap pesanan yang belum berhasil diantar.</p>
      ${listHtml}
    `;
  }

  function renderIssueDetail() {
    const order = getOrderById(state.selectedOrderId);
    if (!order || !order.issueReport) return renderIssuesList();

    const rep = order.issueReport;
    return `
      <button type="button" class="back-btn" data-action="go-issues">
        ${ICONS.arrowLeft} <span>Kembali ke daftar kendala</span>
      </button>

      <div class="page-kicker">Detail Kendala - ${escapeHtml(order.id)}</div>
      <h1 class="page-title page-title--compact">${escapeHtml(rep.reason)}</h1>
      <div class="mb-12">${getStatusBadge(order.status)}</div>

      <section class="issue-detail-box" aria-label="Laporan Staff Delivery">
        <h3>Laporan Staff Delivery</h3>
        <div class="issue-report-row">
          <strong>Tujuan:</strong> ${escapeHtml(order.address)}
          <div style="margin-top:4px;color:var(--cream-900);font-size:13px;">
            • ${escapeHtml(order.customerName)} (${escapeHtml(order.phone)})<br />
            • ${escapeHtml(order.summaryLabel)} · Jadwal ${escapeHtml(order.scheduleTime)} WIB
          </div>
        </div>
        <div class="issue-report-row">
          <strong>Waktu laporan:</strong> ${escapeHtml(rep.reportedAt || '-')}
        </div>
        <div class="issue-report-row">
          <strong>Catatan:</strong> ${escapeHtml(rep.note || 'Tidak ada catatan tambahan.')}
        </div>
        <div class="issue-report-row">
          <strong>Foto pendukung:</strong><br />
          ${rep.photo
            ? `<img src="${rep.photo}" alt="Foto bukti kendala ${escapeHtml(order.id)}" class="proof-img-preview" />`
            : `<span style="color:var(--cream-800);font-style:italic;">Tidak ada foto pendukung.</span>`
          }
        </div>
      </section>

      <div class="payment-callout payment-callout--cod">
        <div class="payment-callout-title">${ICONS.alert} <span>Status: Belum Selesai</span></div>
        <div class="payment-callout-text">Pesanan ini tidak dianggap selesai. Pihak patiseri sedang menindaklanjuti untuk konfirmasi alamat atau jadwal antar ulang.</div>
      </div>

      <div class="card-actions">
        <button type="button" class="btn btn-secondary" data-action="open-contact" data-id="${order.id}">
          ${ICONS.phone} <span>Hubungi Pemesan</span>
        </button>
        <button type="button" class="btn btn-primary" data-action="retry-delivery" data-id="${order.id}">
          Antar Ulang Pesanan ${ICONS.arrowRight}
        </button>
      </div>
    `;
  }

  // ---- Bottom Sheet Renderers ----
  function openSheet(mode, orderId) {
    state.sheetMode = mode;
    state.sheetOrderId = orderId;

    if (mode === 'verifyStart') {
      state.verifyChecked = false;
    } else if (mode === 'handover') {
      state.handoverPhoto = null;
      state.handoverPhotoName = '';
      state.handoverCodConfirmed = false;
    } else if (mode === 'reportIssue') {
      state.issueReason = window.DP_ISSUE_REASONS[0];
      state.issueNote = '';
      state.issuePhoto = null;
      state.issuePhotoName = '';
    }

    renderSheetContent();
    el.sheetBackdrop.classList.add('is-open');
    el.sheetBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeSheet() {
    state.sheetMode = null;
    state.sheetOrderId = null;
    el.sheetBackdrop.classList.remove('is-open');
    el.sheetBackdrop.setAttribute('aria-hidden', 'true');
  }

  function renderSheetContent() {
    const order = getOrderById(state.sheetOrderId);
    if (!order && state.sheetMode !== null) {
      closeSheet();
      return;
    }

    el.sheetHeader.classList.remove('hidden');

    if (state.sheetMode === 'verifyStart') {
      el.sheetKicker.textContent = order.id;
      el.sheetTitle.textContent = 'Verifikasi sebelum berangkat';
      el.sheetBody.innerHTML = `
        <div style="font-size:15px;font-weight:800;color:var(--forest-700);margin-bottom:4px;">
          ${escapeHtml(order.scheduleTime)} WIB - ${order.boxCount} box (${escapeHtml(order.packageType)})
        </div>
        <div style="font-size:13px;color:var(--cream-900);line-height:1.45;margin-bottom:16px;">
          ${escapeHtml(order.customerName)} · ${escapeHtml(order.address)}
        </div>

        ${order.paymentStatus === 'cod' ? `
          <div class="payment-callout payment-callout--cod">
            <div class="payment-callout-title">${ICONS.wallet} <span>Pelunasan saat serah terima - diizinkan Kasir</span></div>
            <div class="payment-callout-text">Pastikan <strong>${formatRupiah(order.remainingAmount)}</strong> diterima sebelum menyerahkan pesanan. Jika ditolak atau belum dibayar, laporkan kendala.</div>
          </div>
        ` : `
          <div class="payment-callout payment-callout--paid">
            <div class="payment-callout-title">${ICONS.shieldCheck} <span>Lunas diverifikasi Kasir</span></div>
            <div class="payment-callout-text">Pesanan sudah lunas. Staff Delivery cukup menyerahkan pesanan dan mengunggah bukti foto.</div>
          </div>
        `}

        <label class="checkbox-card ${state.verifyChecked ? 'is-checked' : ''}" id="verifyLabel">
          <input type="checkbox" id="verifyCheckbox" ${state.verifyChecked ? 'checked' : ''} />
          <span>Jumlah box dan identitas kemasan sudah sesuai (${escapeHtml(order.customerName)})</span>
        </label>

        <button type="button" class="btn btn-primary" id="btnConfirmStart" ${state.verifyChecked ? '' : 'disabled'}>
          Mulai Pengantaran ${ICONS.arrowRight}
        </button>
      `;
    } else if (state.sheetMode === 'handover') {
      const needsCod = order.paymentStatus === 'cod';
      const canComplete = Boolean(state.handoverPhoto) && (!needsCod || state.handoverCodConfirmed);
      el.sheetKicker.textContent = `${order.id} · ${order.customerName}`;
      el.sheetTitle.textContent = 'Konfirmasi serah terima';
      el.sheetBody.innerHTML = `
        <div class="form-step">
          <div class="form-step-head">
            <span class="form-step-num">1</span>
            <label class="form-label">Foto bukti pengantaran <span class="tag-required">Wajib</span></label>
          </div>
          <p class="form-help">Pastikan pesanan dan penerima terlihat jelas sebelum menyelesaikan pengantaran.</p>
          <button type="button" class="upload-zone ${state.handoverPhoto ? 'has-file' : ''}" data-action="trigger-proof-upload">
            ${state.handoverPhoto
              ? `<span style="display:inline-flex;align-items:center;gap:6px;color:var(--forest-600);">${ICONS.check} ${escapeHtml(state.handoverPhotoName)} berhasil ditambahkan</span>`
              : `<span style="display:inline-flex;align-items:center;gap:6px;">${ICONS.camera} Ambil / unggah foto</span>`
            }
          </button>
          ${state.handoverPhoto ? `<img src="${state.handoverPhoto}" alt="Pratinjau bukti pengantaran" class="proof-img-preview" />` : ''}
          <div class="upload-demo-row">
            <button type="button" class="link-btn" data-action="use-demo-proof">
              ${state.handoverPhoto ? 'Ganti dengan foto demo' : 'Gunakan foto demo (uji cepat)'}
            </button>
          </div>
        </div>

        <div class="form-step">
          <div class="form-step-head">
            <span class="form-step-num">2</span>
            <label class="form-label">Konfirmasi pelunasan</label>
          </div>
          ${needsCod ? `
            <p class="form-help">Sisa tagihan menurut data Kasir: <strong>${formatRupiah(order.remainingAmount)}</strong></p>
            <label class="checkbox-card ${state.handoverCodConfirmed ? 'is-checked' : ''}" style="margin-bottom:0;">
              <input type="checkbox" id="codCheckbox" ${state.handoverCodConfirmed ? 'checked' : ''} />
              <span>Pelunasan ${formatRupiah(order.remainingAmount)}</span>
            </label>
          ` : `
            <div class="readonly-box">
              ${ICONS.shieldCheck}
              <div>
                <div style="font-weight:800;color:var(--forest-600);">Lunas diverifikasi Kasir</div>
                <div style="font-size:11.5px;color:var(--cream-900);">Staff Delivery tidak perlu menagih.</div>
              </div>
            </div>
          `}
        </div>

        <div class="form-step">
          <div class="form-step-head">
            <span class="form-step-num">3</span>
            <label class="form-label">Waktu selesai</label>
          </div>
          <div class="readonly-box">
            ${ICONS.clock}
            <span>Waktu selesai dicatat otomatis saat dikonfirmasi.</span>
          </div>
        </div>

        <div class="btn-row mt-16">
          <button type="button" class="btn btn-secondary" data-action="close-sheet">Batal</button>
          <button type="button" class="btn btn-primary" id="btnConfirmComplete" ${canComplete ? '' : 'disabled'}>
            Berhasil Diantar
          </button>
        </div>
      `;
    } else if (state.sheetMode === 'reportIssue') {
      el.sheetKicker.textContent = `Laporkan Kendala · ${order.id}`;
      el.sheetTitle.textContent = 'Apa yang terjadi?';
      el.sheetBody.innerHTML = `
        <div class="form-step">
          <label class="form-label mb-8" for="issueReasonSelect">Alasan kendala <span class="tag-required">Wajib</span></label>
          <select id="issueReasonSelect" class="form-select">
            ${window.DP_ISSUE_REASONS.map((r) => `
              <option value="${escapeHtml(r)}" ${state.issueReason === r ? 'selected' : ''}>${escapeHtml(r)}</option>
            `).join('')}
          </select>
        </div>

        <div class="form-step">
          <label class="form-label mb-8" for="issueNoteInput">Catatan kendala untuk pihak patiseri <span class="tag-optional">Opsional</span></label>
          <textarea id="issueNoteInput" class="form-textarea" placeholder="Contoh: Sudah menghubungi pemesan 2 kali, tetapi belum ada jawaban.">${escapeHtml(state.issueNote)}</textarea>
        </div>

        <div class="form-step">
          <label class="form-label mb-8">Bukti foto <span class="tag-optional">Opsional</span></label>
          <button type="button" class="upload-zone ${state.issuePhoto ? 'has-file' : ''}" data-action="trigger-issue-upload">
            ${state.issuePhoto
              ? `<span style="display:inline-flex;align-items:center;gap:6px;">${ICONS.check} ${escapeHtml(state.issuePhotoName)} ditambahkan</span>`
              : `<span style="display:inline-flex;align-items:center;gap:6px;">${ICONS.plus} Tambahkan Foto</span>`
            }
          </button>
          ${state.issuePhoto ? `<img src="${state.issuePhoto}" alt="Pratinjau foto kendala" class="proof-img-preview" />` : ''}
        </div>

        <div class="card-actions mt-16">
          <button type="button" class="btn btn-primary" data-action="submit-issue">Kirim Laporan</button>
          <button type="button" class="btn btn-secondary" data-action="close-sheet">Batal</button>
        </div>
      `;
    } else if (state.sheetMode === 'issueSent') {
      el.sheetHeader.classList.add('hidden');
      el.sheetBody.innerHTML = `
        <div class="sheet-confirm-center">
          <div class="sheet-confirm-icon">${ICONS.checkLg}</div>
          <h2 class="sheet-confirm-title">Laporan diteruskan</h2>
          <p class="sheet-confirm-text">
            Pihak patiseri menerima kendala untuk pesanan <strong>${escapeHtml(order.id)}</strong>. Tunggu instruksi tindak lanjut. Pesanan tidak dianggap selesai.
          </p>
          <button type="button" class="btn btn-primary" data-action="go-issues-from-sheet">
            Lihat daftar kendala
          </button>
        </div>
      `;
    } else if (state.sheetMode === 'contact') {
      el.sheetKicker.textContent = `Hubungi Pemesan · ${order.id}`;
      el.sheetTitle.textContent = order.customerName;
      el.sheetBody.innerHTML = `
        <div class="readonly-box mb-12">
          ${ICONS.phone}
          <span style="font-size:15px;font-weight:800;">${escapeHtml(order.phone)}</span>
        </div>
        <p class="form-help mb-12">Alamat pengantaran: ${escapeHtml(order.address)}</p>
        <div class="card-actions">
          <a class="btn btn-primary" href="${getTelHref(order.phone)}">
            ${ICONS.phone} <span>Telepon Pemesan</span>
          </a>
          <a class="btn btn-sage" href="${getWhatsAppHref(order)}" target="_blank" rel="noopener noreferrer">
            ${ICONS.whatsapp} <span>Kirim Pesan WhatsApp</span>
          </a>
          <button type="button" class="btn btn-secondary" data-action="close-sheet">Tutup</button>
        </div>
      `;
    }
  }

  // ---- Main Render Pipeline ----
  function render() {
    const counts = getCounts();

    // Update header
    el.headerDate.textContent = window.DP_STORE_INFO.dateLabel;
    el.driverName.textContent = window.DP_STORE_INFO.driverName;
    el.driverInitials.textContent = window.DP_STORE_INFO.driverInitials;

    // Update nav active states
    const isListNav = state.view === 'list' || state.view === 'detail' || state.view === 'success';
    const isActiveNav = state.view === 'active';
    const isIssuesNav = state.view === 'issues' || state.view === 'issueDetail';

    el.navList.classList.toggle('is-active', isListNav);
    el.navActive.classList.toggle('is-active', isActiveNav);
    el.navIssues.classList.toggle('is-active', isIssuesNav);

    // Update badges (matching UCP 2 wireframes: all 3 nav items show count)
    if (el.badgeList) {
      el.badgeList.textContent = counts.all;
      el.badgeList.classList.toggle('hidden', counts.all === 0);
    }

    el.badgeActive.textContent = counts.active;
    el.badgeActive.classList.toggle('hidden', counts.active === 0);

    el.badgeIssues.textContent = counts.issue;
    el.badgeIssues.classList.toggle('hidden', counts.issue === 0);

    // Active banner strictly on Proses Pengantaran when there's an active delivery
    el.activeBanner.classList.toggle('hidden', !(state.view === 'active' && counts.active > 0));

    // Render view HTML
    let html = '';
    switch (state.view) {
      case 'detail': html = renderOrderDetail(); break;
      case 'active': html = renderActiveDelivery(); break;
      case 'success': html = renderDeliverySuccess(); break;
      case 'issues': html = renderIssuesList(); break;
      case 'issueDetail': html = renderIssueDetail(); break;
      default: html = renderOrderList(); break;
    }

    el.appMain.innerHTML = html;
    el.appMain.scrollTop = 0;
  }

  // ---- Event Delegation ----
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action], [data-nav]');
    if (!target) return;

    // Bottom Navigation
    if (target.dataset.nav) {
      closeSheet();
      const nav = target.dataset.nav;
      if (nav === 'list') state.view = 'list';
      if (nav === 'active') state.view = 'active';
      if (nav === 'issues') state.view = 'issues';
      render();
      return;
    }

    const action = target.dataset.action;
    const id = target.dataset.id;

    switch (action) {
      case 'set-filter':
        state.filter = target.dataset.filter || 'all';
        render();
        break;

      case 'go-list':
        closeSheet();
        state.view = 'list';
        render();
        break;

      case 'go-issues':
      case 'go-issues-from-sheet':
        closeSheet();
        state.view = 'issues';
        render();
        break;

      case 'open-detail':
        state.selectedOrderId = id;
        state.view = 'detail';
        render();
        break;

      case 'open-active':
        state.activeOrderId = id;
        state.view = 'active';
        render();
        break;

      case 'switch-active':
        state.activeOrderId = id;
        render();
        break;

      case 'open-issue-detail':
        state.selectedOrderId = id;
        state.view = 'issueDetail';
        render();
        break;

      case 'start-verify':
        openSheet('verifyStart', id);
        break;

      case 'open-handover':
        openSheet('handover', id);
        break;

      case 'open-report-issue':
        openSheet('reportIssue', id);
        break;

      case 'open-contact':
        openSheet('contact', id);
        break;

      case 'close-sheet':
        closeSheet();
        break;

      case 'trigger-proof-upload':
        el.proofFileInput.value = '';
        el.proofFileInput.click();
        break;

      case 'use-demo-proof': {
        const order = getOrderById(state.sheetOrderId);
        if (!order) break;
        state.handoverPhoto = window.DP_DEMO_PROOF_SVG(order.id, order.customerName, getCurrentTimeWIB());
        state.handoverPhotoName = `bukti_pengantaran_${order.id.toLowerCase()}.jpg`;
        renderSheetContent();
        showToast('Foto bukti demo berhasil ditambahkan.');
        break;
      }

      case 'trigger-issue-upload':
        el.issueFileInput.value = '';
        el.issueFileInput.click();
        break;

      case 'submit-issue': {
        const order = getOrderById(state.sheetOrderId);
        if (!order) break;
        const reasonEl = document.getElementById('issueReasonSelect');
        const noteEl = document.getElementById('issueNoteInput');
        order.status = 'Kendala Pengantaran';
        order.issueReport = {
          reason: reasonEl ? reasonEl.value : state.issueReason,
          note: noteEl ? noteEl.value.trim() : '',
          photo: state.issuePhoto,
          photoName: state.issuePhotoName,
          reportedAt: getCurrentTimeWIB()
        };
        saveOrders();
        state.sheetMode = 'issueSent';
        render();
        renderSheetContent();
        break;
      }

      case 'retry-delivery': {
        const order = getOrderById(id);
        if (!order) break;
        order.status = 'Siap Diantar';
        saveOrders();
        openSheet('verifyStart', order.id);
        render();
        showToast(`${order.id} siap diverifikasi untuk antar ulang.`);
        break;
      }
    }
  });

  // Dynamic Inputs inside Bottom Sheet
  el.sheetBody.addEventListener('change', (e) => {
    if (e.target.id === 'verifyCheckbox') {
      state.verifyChecked = e.target.checked;
      const lbl = document.getElementById('verifyLabel');
      const btn = document.getElementById('btnConfirmStart');
      if (lbl) lbl.classList.toggle('is-checked', state.verifyChecked);
      if (btn) btn.disabled = !state.verifyChecked;
    }

    if (e.target.id === 'codCheckbox') {
      state.handoverCodConfirmed = e.target.checked;
      renderSheetContent();
    }

    if (e.target.id === 'issueReasonSelect') {
      state.issueReason = e.target.value;
    }
  });

  el.sheetBody.addEventListener('input', (e) => {
    if (e.target.id === 'issueNoteInput') {
      state.issueNote = e.target.value;
    }
  });

  // Confirm buttons inside sheet (Start Delivery & Complete Delivery)
  el.sheetBody.addEventListener('click', (e) => {
    if (e.target.closest('#btnConfirmStart')) {
      const order = getOrderById(state.sheetOrderId);
      if (!order || !state.verifyChecked) return;
      order.status = 'Dalam Pengantaran';
      order.startedAt = getCurrentTimeWIB();
      state.activeOrderId = order.id;
      saveOrders();
      closeSheet();
      state.view = 'active';
      render();
      showToast(`Pengantaran ${order.id} dimulai.`);
    }

    if (e.target.closest('#btnConfirmComplete')) {
      const order = getOrderById(state.sheetOrderId);
      if (!order || !state.handoverPhoto) return;
      if (order.paymentStatus === 'cod' && !state.handoverCodConfirmed) return;
      order.status = 'Selesai';
      order.paymentStatus = 'paid';
      order.remainingAmount = 0;
      order.completedAt = getCurrentTimeWIB();
      order.proofPhoto = state.handoverPhoto;
      order.proofFileName = state.handoverPhotoName || 'bukti_pengantaran.jpg';
      state.lastCompletedOrderId = order.id;
      saveOrders();
      closeSheet();
      state.view = 'success';
      render();
      showToast(`Pengantaran ${order.id} berhasil diselesaikan.`);
    }
  });

  // File Uploads (Real Photo Preview)
  el.proofFileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      state.handoverPhoto = ev.target.result;
      state.handoverPhotoName = file.name;
      renderSheetContent();
    };
    reader.readAsDataURL(file);
  });

  el.issueFileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      state.issuePhoto = ev.target.result;
      state.issuePhotoName = file.name;
      renderSheetContent();
    };
    reader.readAsDataURL(file);
  });

  // Close sheet controls
  el.sheetCloseBtn.addEventListener('click', closeSheet);
  el.sheetBackdrop.addEventListener('click', (e) => {
    if (e.target === el.sheetBackdrop && state.sheetMode !== 'issueSent') {
      closeSheet();
    }
  });

  // Desktop toolbar controls
  el.btnResetDemo.addEventListener('click', resetDemo);
  el.btnHeaderReset.addEventListener('click', resetDemo);
  el.btnExpandFrame.addEventListener('click', () => {
    const expanded = el.desktopStage.classList.toggle('is-expanded');
    el.btnExpandFrame.textContent = expanded ? 'Standar' : 'Perlebar';
  });

  // Escape key closes sheet
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && el.sheetBackdrop.classList.contains('is-open')) {
      closeSheet();
    }
  });

  // =========================================================
  // UCP 3 User Testing Companion Panel Logic
  // =========================================================
  let timerInterval = null;

  function formatTimer(sec) {
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(sec % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function renderTestMetrics() {
    if (!el.testTimerDisplay) return;
    el.testTimerDisplay.textContent = formatTimer(state.timerSeconds);
    el.testClickCount.textContent = String(state.clickCount);
    el.testErrorCount.textContent = String(state.errorCount);
    el.btnTimerToggle.textContent = state.timerRunning ? 'Jeda Timer' : 'Mulai Timer';
    el.btnToggleHeatmap.textContent = state.heatmapVisible ? 'Sembunyikan Heatmap' : 'Tampilkan Heatmap';
    el.heatmapLayer.classList.toggle('hidden', !state.heatmapVisible);
  }

  function renderHeatmapPoints() {
    if (!el.heatmapLayer) return;
    el.heatmapLayer.innerHTML = state.heatmapPoints
      .map((pt) => `<span class="heatmap-dot" style="left:${pt.xPct}%;top:${pt.yPct}%;" title="${escapeHtml(pt.view)}"></span>`)
      .join('');
  }

  function renderTestTasks() {
    if (!el.testTasksContainer || !Array.isArray(window.DP_UCP3_TASKS)) return;
    el.testTasksContainer.innerHTML = window.DP_UCP3_TASKS.map((task) => {
      const saved = state.taskResults[task.id] || { done: false, seq: '' };
      return `
        <div class="task-item">
          <div class="task-item-top">
            <span class="task-badge">${escapeHtml(task.id)}</span>
            <span class="task-code">${escapeHtml(task.code)}</span>
          </div>
          <div class="task-title">${escapeHtml(task.title)}</div>
          <div class="task-scenario">${escapeHtml(task.scenario)}</div>
          <div class="task-controls">
            <label class="task-check-label">
              <input type="checkbox" data-task-done="${task.id}" ${saved.done ? 'checked' : ''} />
              <span>Berhasil</span>
            </label>
            <select class="task-seq-select" data-task-seq="${task.id}" aria-label="Skor SEQ ${task.id}">
              <option value="">SEQ (1–7)</option>
              ${[1, 2, 3, 4, 5, 6, 7].map((n) => `<option value="${n}" ${String(saved.seq) === String(n) ? 'selected' : ''}>SEQ: ${n}/7</option>`).join('')}
            </select>
          </div>
        </div>
      `;
    }).join('');
  }

  function toggleTestPanel(forceState) {
    state.testPanelOpen = typeof forceState === 'boolean' ? forceState : !state.testPanelOpen;
    el.testPanel.classList.toggle('hidden', !state.testPanelOpen);
    el.desktopStage.classList.toggle('has-panel', state.testPanelOpen);
    el.btnToggleTestPanel.textContent = state.testPanelOpen ? 'Tutup Uji' : 'Panel Uji';
    if (state.testPanelOpen) {
      renderTestMetrics();
      renderTestTasks();
    }
  }

  if (el.btnToggleTestPanel) {
    el.btnToggleTestPanel.addEventListener('click', () => toggleTestPanel());
  }
  if (el.btnCloseTestPanel) {
    el.btnCloseTestPanel.addEventListener('click', () => toggleTestPanel(false));
  }

  // Record click heatmap positions inside mobile shell
  if (el.appShell) {
    el.appShell.addEventListener('click', (e) => {
      const rect = el.appShell.getBoundingClientRect();
      const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      state.clickCount += 1;
      state.heatmapPoints.push({ xPct: xPct.toFixed(1), yPct: yPct.toFixed(1), view: state.view });
      if (state.heatmapPoints.length > 200) state.heatmapPoints.shift();
      renderHeatmapPoints();
      renderTestMetrics();
    });
  }

  if (el.btnTimerToggle) {
    el.btnTimerToggle.addEventListener('click', () => {
      state.timerRunning = !state.timerRunning;
      if (state.timerRunning) {
        timerInterval = setInterval(() => {
          state.timerSeconds += 1;
          renderTestMetrics();
        }, 1000);
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      renderTestMetrics();
    });
  }

  if (el.btnAddError) {
    el.btnAddError.addEventListener('click', () => {
      state.errorCount += 1;
      renderTestMetrics();
      showToast(`Error tercatat (${state.errorCount})`);
    });
  }

  if (el.btnTimerReset) {
    el.btnTimerReset.addEventListener('click', () => {
      clearInterval(timerInterval);
      timerInterval = null;
      state.timerRunning = false;
      state.timerSeconds = 0;
      state.clickCount = 0;
      state.errorCount = 0;
      renderTestMetrics();
      showToast('Metrik sesi uji direset.');
    });
  }

  if (el.btnToggleHeatmap) {
    el.btnToggleHeatmap.addEventListener('click', () => {
      state.heatmapVisible = !state.heatmapVisible;
      renderHeatmapPoints();
      renderTestMetrics();
    });
  }

  if (el.btnClearHeatmap) {
    el.btnClearHeatmap.addEventListener('click', () => {
      state.heatmapPoints = [];
      state.clickCount = 0;
      renderHeatmapPoints();
      renderTestMetrics();
      showToast('Titik heatmap dikosongkan.');
    });
  }

  // Simulasi Asumsi UCP 1 #3: Perubahan alamat & jam antar dari Kasir
  if (el.btnSimulateCashierUpdate) {
    el.btnSimulateCashierUpdate.addEventListener('click', () => {
      const target = getOrderById('PSN-0234') || getPendingOrders()[0] || state.orders[0];
      if (!target) return;
      const nowWib = getCurrentTimeWIB();
      const alreadyUpdated = Boolean(target.updatedByCashier);
      if (!alreadyUpdated) {
        target.address = 'Jl. Godean KM 5, Perum Nogotirto Asri No. 12, Sleman, Yogyakarta';
        target.district = 'Gamping, Sleman';
        target.scheduleTime = '10.15';
        target.timeMinutes = 10 * 60 + 15;
        target.distanceKm = '5,8 km';
        target.updatedByCashier = {
          at: nowWib,
          note: 'Alamat diubah ke Perum Nogotirto Asri No. 12 & jam antar dimundurkan ke 10.15 WIB.'
        };
      } else {
        target.address = 'Jl. Mejing Lor, 04, Ambarketawang, Sleman, Yogyakarta';
        target.district = 'Gamping, Sleman';
        target.scheduleTime = '09.30';
        target.timeMinutes = 9 * 60 + 30;
        target.distanceKm = '5,2 km';
        target.updatedByCashier = null;
      }
      saveOrders();
      render();
      showToast(alreadyUpdated
        ? `Perubahan Kasir untuk ${target.id} dikembalikan.`
        : `Kasir memperbarui alamat & jam antar ${target.id}.`);
    });
  }

  if (el.testTasksContainer) {
    el.testTasksContainer.addEventListener('change', (e) => {
      const doneId = e.target.dataset.taskDone;
      const seqId = e.target.dataset.taskSeq;
      if (doneId) {
        state.taskResults[doneId] = state.taskResults[doneId] || { done: false, seq: '' };
        state.taskResults[doneId].done = e.target.checked;
      }
      if (seqId) {
        state.taskResults[seqId] = state.taskResults[seqId] || { done: false, seq: '' };
        state.taskResults[seqId].seq = e.target.value;
      }
    });
  }

  if (el.btnCopyTestReport) {
    el.btnCopyTestReport.addEventListener('click', () => {
      const lines = [
        `### Ringkasan Sesi User Testing — Staff Delivery (UCP 3)`,
        `- Total waktu (Stopwatch): ${formatTimer(state.timerSeconds)}`,
        `- Total klik: ${state.clickCount}`,
        `- Total salah langkah (error): ${state.errorCount}`,
        ``,
        `| Task | Acuan | Status | SEQ (1-7) |`,
        `| :--- | :--- | :--- | :--- |`
      ];
      (window.DP_UCP3_TASKS || []).forEach((t) => {
        const res = state.taskResults[t.id] || {};
        lines.push(`| ${t.id}: ${t.title} | ${t.code} | ${res.done ? 'Berhasil' : 'Belum'} | ${res.seq ? res.seq + '/7' : '-'} |`);
      });
      const text = lines.join('\n');
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast('Ringkasan data uji disalin ke clipboard!'))
          .catch(() => showToast('Gagal menyalin otomatis.'));
      } else {
        showToast('Clipboard tidak tersedia di browser ini.');
      }
    });
  }

  // Initial render
  state.activeOrderId = getActiveOrders()[0]?.id || null;
  render();
  renderTestMetrics();
  renderTestTasks();
})();
