/* =========================================================
   Doux Paradis — Staff Delivery Mock Dataset
   Aligned with PDF "Final Project Prototyping 2026/2027"
   and wireframes in Tampilan_Staff_Delivery.zip
   ========================================================= */

window.DP_STORE_INFO = {
  name: 'Patiseri Doux Paradis',
  address: 'Jl. Affandi (Gejayan) No. 18, Sleman, Yogyakarta',
  dateLabel: 'Jumat, 27 Nov 2026',
  shortDate: '27 Nov 2026',
  driverName: 'Bima',
  driverInitials: 'BM',
  coords: { lat: -7.7689, lng: 110.3894 },
  groupName: 'GG MU',
  designer: {
    name: 'Refky Muhammad Syahrin',
    nim: '20230140050',
    role: 'UX Desainer 3',
    stories: 'SD01, SD02, SD03'
  }
};

window.DP_UCP3_TASKS = [
  {
    id: 'T1',
    code: 'SD01',
    title: 'Identifikasi prioritas & kesiapan pesanan',
    scenario: 'Anda baru mulai shift. Cari pesanan paling awal yang siap untuk segera diantar beserta alamat dan nomor telepon pemesannya.',
    goal: 'Membuka detail pesanan prioritas (Siap Diantar) dan mengenali bahwa pesanan Dalam Persiapan belum bisa diantar.',
    assumption: 'Driver dapat membedakan status kesiapan & urutan waktu terawal secara cepat.'
  },
  {
    id: 'T2',
    code: 'SD01 + UCP 2 P1',
    title: 'Verifikasi sebelum berangkat',
    scenario: 'Pesanan PSN-0234 (Refky Muhammad Syahrin) sudah siap diantar. Mulai pengantaran dengan memastikan jumlah box dan identitas kemasan.',
    goal: 'Mencentang checkbox "Jumlah box dan identitas kemasan sudah sesuai" lalu menekan "Mulai Pengantaran".',
    assumption: 'Checkbox verifikasi sebelum berangkat dipahami & benar-benar dicek sebelum berangkat.'
  },
  {
    id: 'T3',
    code: 'SD02 + UCP 1 A3',
    title: 'Simulasi pembaruan alamat/jam dari Kasir',
    scenario: 'Saat driver hendak menuju lokasi, Kasir memperbarui alamat dan jam pengantaran. Gunakan tombol "Simulasikan Update Kasir" lalu periksa perubahan pada layar driver.',
    goal: 'Memastikan perubahan alamat & waktu pengantaran langsung terbarui dan terlihat jelas oleh driver.',
    assumption: 'Perubahan alamat atau waktu pengantaran diperbarui pada informasi yang dilihat Driver (UCP 1).'
  },
  {
    id: 'T4',
    code: 'SD02 + UCP 2 P2 + UCP 1 A1',
    title: 'Selesaikan pengantaran COD & cegah selesai ganda',
    scenario: 'Pesanan PSN-0234 sudah sampai dan pemesan melunasi sisa tagihan Rp275.000. Unggah foto bukti, konfirmasi pelunasan, lalu pastikan pesanan tidak bisa diselesaikan dua kali.',
    goal: 'Menunggah foto (wajib) + centang "Pelunasan Rp275.000" (wajib) → Bukti berhasil dicatat → cek detail pesanan terkunci.',
    assumption: 'Checkbox pelunasan wajib sebelum Berhasil Diantar aktif (UCP 2 P2) & sistem mencegah selesai ganda (UCP 1 A1).'
  },
  {
    id: 'T5',
    code: 'SD03',
    title: 'Laporkan kendala pengantaran',
    scenario: 'Saat mengantar pesanan aktif PSN-0233 (Pinaky), penerima tidak berada di lokasi. Laporkan kendala lengkap dengan catatan dan periksa daftar tindak lanjut.',
    goal: 'Memilih alasan kendala, menulis catatan, mengirim laporan, dan memastikan pesanan berstatus Kendala Pengantaran (bukan Selesai).',
    assumption: 'Driver dapat melaporkan kendala dengan jelas dan melacaknya sebagai pesanan perlu tindak lanjut.'
  }
];

window.DP_ISSUE_REASONS = [
  'Penerima tidak berada di lokasi',
  'Alamat tidak dapat ditemukan',
  'Alamat tidak lengkap',
  'Penerima tidak dapat dihubungi',
  'Lainnya'
];

// Clean inline SVG demo photo generator (works 100% offline, no external fetch)
window.DP_DEMO_PROOF_SVG = function (orderId, customerName, timeLabel) {
  const safeId = String(orderId || 'PSN-0000').replace(/[<>&]/g, '');
  const safeName = String(customerName || 'Pemesan').replace(/[<>&]/g, '');
  const safeTime = String(timeLabel || '10.00 WIB').replace(/[<>&]/g, '');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f5f0e6"/>
          <stop offset="100%" stop-color="#d7dbd1"/>
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#bg)"/>
      <rect x="0" y="290" width="640" height="110" fill="#c8b48a" opacity="0.45"/>
      <!-- Pastry Box Stack -->
      <rect x="190" y="150" width="260" height="145" rx="14" fill="#fefefd" stroke="#1e3b2f" stroke-width="5"/>
      <rect x="180" y="132" width="280" height="36" rx="8" fill="#1e3b2f"/>
      <rect x="308" y="132" width="24" height="163" fill="#c8b48a"/>
      <rect x="190" y="210" width="260" height="16" fill="#c8b48a" opacity="0.85"/>
      <circle cx="320" cy="218" r="24" fill="#1e3b2f" stroke="#f5f0e6" stroke-width="3"/>
      <text x="320" y="224" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="bold" fill="#e6ddc9">DP</text>
      <!-- Receipt label -->
      <rect x="215" y="176" width="80" height="24" rx="4" fill="#eee8db" stroke="#7f8c6a" stroke-width="1.5"/>
      <text x="255" y="192" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#1e3b2f">${safeId}</text>
      <!-- Camera stamp -->
      <rect x="24" y="24" width="240" height="58" rx="10" fill="rgba(30,59,47,0.88)"/>
      <text x="40" y="49" font-family="sans-serif" font-size="13" font-weight="700" fill="#e6ddc9">BUKTI SERAH TERIMA • DEMO</text>
      <text x="40" y="69" font-family="sans-serif" font-size="12" fill="#f5f0e6">${safeName} · ${safeTime}</text>
      <!-- Check badge -->
      <circle cx="565" cy="70" r="34" fill="#1e3b2f"/>
      <path d="M549 70 L560 81 L583 58" fill="none" stroke="#c8b48a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="320" y="346" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="#1e3b2f">Patiseri Doux Paradis — Yogyakarta</text>
      <text x="320" y="368" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5a634b">Pesanan diterima dalam kondisi baik</text>
    </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
};

window.DP_INITIAL_ORDERS = [
  {
    id: 'PSN-0233',
    orderSeq: 1,
    customerName: 'Pinaky',
    phone: '0812 3456 7890',
    address: 'Jl. Palagan Tentara Pelajar KM 8, Ngaglik, Sleman, Yogyakarta',
    district: 'Ngaglik, Sleman',
    scheduleDate: '27 Nov 2026',
    scheduleTime: '09.00',
    timeMinutes: 9 * 60,
    distanceKm: '6,4 km',
    packageType: 'Paket B',
    boxCount: 30,
    scaleLabel: 'Partai kecil (20–50 box)',
    summaryLabel: 'Paket B 30 box',
    status: 'Dalam Pengantaran',
    paymentStatus: 'paid', // 'paid' | 'cod'
    paymentLabel: 'Lunas diverifikasi Kasir',
    remainingAmount: 0,
    priority: true,
    startedAt: '08.35 WIB',
    completedAt: null,
    proofPhoto: null,
    proofFileName: null,
    items: [
      { qty: 30, name: 'Danish Strawberry / Blueberry' },
      { qty: 30, name: 'Macaron (random flavor)' },
      { qty: 30, name: 'Air Mineral / Teh Botol' }
    ],
    mapPreset: 'palagan',
    issueReport: null
  },
  {
    id: 'PSN-0234',
    orderSeq: 2,
    customerName: 'Refky Muhammad Syahrin',
    phone: '0811 2112 335',
    address: 'Jl. Mejing Lor, 04, Ambarketawang, Sleman, Yogyakarta',
    district: 'Gamping, Sleman',
    scheduleDate: '27 Nov 2026',
    scheduleTime: '09.30',
    timeMinutes: 9 * 60 + 30,
    distanceKm: '5,2 km',
    packageType: 'Paket B',
    boxCount: 20,
    scaleLabel: 'Partai kecil (20–50 box)',
    summaryLabel: 'Paket B 20 box',
    status: 'Siap Diantar',
    paymentStatus: 'cod',
    paymentLabel: 'Pelunasan saat serah terima',
    remainingAmount: 275000,
    priority: false,
    startedAt: null,
    completedAt: null,
    proofPhoto: null,
    proofFileName: null,
    items: [
      { qty: 20, name: 'Danish Strawberry / Blueberry' },
      { qty: 20, name: 'Macaron (random flavor)' },
      { qty: 20, name: 'Air Mineral / Teh Botol' }
    ],
    mapPreset: 'mejing',
    issueReport: null
  },
  {
    id: 'PSN-0235',
    orderSeq: 3,
    customerName: 'Muhammad Zaky Malika',
    phone: '0811 2112 3355',
    address: 'Jl. Pogung Lor, 05, Sinduadi, Sleman, Yogyakarta',
    district: 'Mlati, Sleman',
    scheduleDate: '27 Nov 2026',
    scheduleTime: '11.00',
    timeMinutes: 11 * 60,
    distanceKm: '3,8 km',
    packageType: 'Custom',
    boxCount: 35,
    scaleLabel: 'Partai kecil (20–50 box)',
    summaryLabel: 'Custom 35 box',
    status: 'Dalam Persiapan',
    paymentStatus: 'paid',
    paymentLabel: 'Lunas diverifikasi Kasir',
    remainingAmount: 0,
    priority: false,
    startedAt: null,
    completedAt: null,
    proofPhoto: null,
    proofFileName: null,
    items: [
      { qty: 12, name: 'Tiramisu' },
      { qty: 8, name: 'Matcha Roll Cake' },
      { qty: 15, name: 'Quiche Lorraine (slice)' },
      { qty: 35, name: 'Air Mineral 330 ml' }
    ],
    mapPreset: 'pogung',
    issueReport: null
  },
  {
    id: 'PSN-0236',
    orderSeq: 4,
    customerName: 'Rizky Pratama Putra',
    phone: '0813 9876 5432',
    address: 'Jl. Sonosewu Baru, 06, Kasihan, Bantul, Yogyakarta',
    district: 'Kasihan, Bantul',
    scheduleDate: '27 Nov 2026',
    scheduleTime: '13.30',
    timeMinutes: 13 * 60 + 30,
    distanceKm: '7,1 km',
    packageType: 'Paket C',
    boxCount: 50,
    scaleLabel: 'Partai kecil (20–50 box)',
    summaryLabel: 'Paket C 50 box',
    status: 'Siap Diantar',
    paymentStatus: 'paid',
    paymentLabel: 'Lunas diverifikasi Kasir',
    remainingAmount: 0,
    priority: false,
    startedAt: null,
    completedAt: null,
    proofPhoto: null,
    proofFileName: null,
    items: [
      { qty: 50, name: 'Pain au Chocolate' },
      { qty: 50, name: 'Slice Cake (Tiramisu / Cheesecake)' },
      { qty: 50, name: 'Mini Juice (Orange / Apple)' }
    ],
    mapPreset: 'sonosewu',
    issueReport: null
  },
  {
    id: 'PSN-0237',
    orderSeq: 5,
    customerName: 'GG MU',
    phone: '0857 2244 6688',
    address: 'Jl. Bantul KM 6, Pendowoharjo, Bantul, Yogyakarta',
    district: 'Sewon, Bantul',
    scheduleDate: '27 Nov 2026',
    scheduleTime: '14.15',
    timeMinutes: 14 * 60 + 15,
    distanceKm: '8,2 km',
    packageType: 'Paket B',
    boxCount: 25,
    scaleLabel: 'Partai kecil (20–50 box)',
    summaryLabel: 'Paket B 25 box',
    status: 'Kendala Pengantaran',
    paymentStatus: 'paid',
    paymentLabel: 'Lunas diverifikasi Kasir',
    remainingAmount: 0,
    priority: false,
    startedAt: '13.50 WIB',
    completedAt: null,
    proofPhoto: null,
    proofFileName: null,
    items: [
      { qty: 25, name: 'Danish Strawberry / Blueberry' },
      { qty: 25, name: 'Macaron (random flavor)' },
      { qty: 25, name: 'Air Mineral / Teh Botol' }
    ],
    mapPreset: 'bantul',
    issueReport: {
      reason: 'Alamat tidak dapat ditemukan',
      note: 'Nomor rumah tidak terlihat di sepanjang gang KM 6. Menunggu konfirmasi patokan dari pihak patiseri.',
      photo: null,
      photoName: null,
      reportedAt: '14.28 WIB'
    }
  }
];
