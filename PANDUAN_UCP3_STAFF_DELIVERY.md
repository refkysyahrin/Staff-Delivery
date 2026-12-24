# Panduan Laporan & User Testing UCP 3 — Staff Delivery

> **Proyek**: Patiseri Doux Paradis (Kelompok **GG MU**)  
> **Anggota**: **Refky Muhammad Syahrin** (`20230140050`) — **UX Desainer 3**  
> **User Story**: `SD01`, `SD02`, `SD03`  
> **Teknik Prototype**: **Functional Prototype** (HTML, CSS, JavaScript berjalan dengan logika interaktif + `localStorage` + data dummy)  
> **Program Studi**: Teknologi Informasi, Fakultas Teknik, Universitas Muhammadiyah Yogyakarta

> ⚠️ **Catatan Deadline**: Pada PPTX UCP 3, slide 1 menulis **4 Januari 2027, 23.59 WIB**, sedangkan slide 16/18/19 menulis **4 Januari 2026**. Pastikan konfirmasi ke dosen pengampu (mengingat konteks proyek 2026/2027 kemungkinan besar **4 Januari 2027, 23.59 WIB**).

---

## 1. Aturan Penamaan File & Struktur Google Drive (WAJIB PERSIS!)

> Salah nama file = **nilai UCP 3 otomatis 0**. Perhatikan spasi dan garis bawah (`_`) tanpa spasi berlebih sebelum `_`.

```text
Folder Kelompok (GG MU)
├── UCP 1
├── UCP 2
└── UCP 3
    ├── UCP 3_20230140050_Refky Muhammad Syahrin.pdf
    └── Dokumentasi Testing
        ├── UX Designer 1_20230140005_Rizky Pratama Putra
        ├── UX Designer 2_20230140017_Muhammad Zaky Malika
        └── UX Designer 3_20230140050_Refky Muhammad Syahrin
            ├── Video Simulasi_UX Designer 3_20230140050_Refky Muhammad Syahrin.mp4
            ├── User Testing 1_[Nama Tester 1].png
            ├── User Testing 2_[Nama Tester 2].png
            ├── User Testing 3_[Nama Tester 3].png
            ├── Video User Testing 1_[Nama Tester 1].mp4
            ├── Video User Testing 2_[Nama Tester 2].mp4
            └── Video User Testing 3_[Nama Tester 3].mp4
```

*Setel akses berbagi seluruh video/folder di Google Drive ke **Viewer (Pelihat)** agar penilai tidak perlu meminta akses.*

---

## 2. Daftar Asumsi yang Diuji & Value User Story

Menggabungkan asumsi dari **Laporan UCP 1 (hlm. 18)** dan **Laporan UCP 2 (hlm. 31)**:

| Kode | User Story | Asumsi yang Diuji (Sumber) | Alasan Dipilih | Value yang Dicapai |
| :--- | :--- | :--- | :--- | :--- |
| **A1** | **SD01** | Perubahan alamat atau waktu pengantaran akan diperbarui pada informasi yang dilihat Driver *(UCP 1)*. | Risiko salah antar sangat tinggi jika Driver tidak sadar adanya revisi jadwal/alamat dari Kasir. Diuji lewat tombol **Simulasikan Update Kasir** di Panel Uji. | Driver tidak salah mengantar pesanan akibat informasi usang. |
| **A2** | **SD01 / SD02** | Checkbox *"Jumlah box dan identitas kemasan sudah sesuai"* sebagai syarat **Mulai Pengantaran** *(UCP 2 — Prioritas 1)*. | Ada keraguan apakah Driver benar-benar memeriksa isi/identitas kemasan atau merasa langkah ini memperlambat. | Meminimalkan pesanan tertukar sebelum berangkat. |
| **A3** | **SD02** | Checkbox *"Pelunasan Rp275.000"* wajib dicentang agar tombol **Berhasil Diantar** aktif *(UCP 2 — Prioritas 2)*. | Pesanan COD/DP membutuhkan kepastian pelunasan saat serah terima, selain foto bukti wajib. | Status selesai hanya tercatat jika bukti & pelunasan terkonfirmasi. |
| **A4** | **SD02** | Sistem mencegah Driver menyelesaikan pesanan dua kali *(UCP 1)*. | Mencegah duplikasi status & pencatatan waktu selesai ganda. | Data status akhir pengantaran akurat & konsisten. |
| **A5** | **SD03** | Driver dapat melaporkan kendala (alasan wajib, catatan opsional, foto opsional) dan pesanan tidak dianggap selesai. | Kendala di lapangan wajib terpantau sebagai tindak lanjut, bukan hilang atau terhitung selesai. | Pihak patiseri mengetahui pesanan gagal antar dan menindaklanjutinya. |

---

## 3. Prosedur User Testing (Sesuai PPTX Slide 8)

- **Tester**: Minimal **3 tester** sesuai ketentuan:
  - *Pilihan A*: 2 dosen + 1 instruktur Prodi TI UMY, **atau**
  - *Pilihan B*: 3 dosen Prodi TI UMY, **atau**
  - Target user sebenarnya (driver/kurir pengantaran makanan) / expert UI/UX.
- **Metode**: Usability testing tatap muka dengan metode **Think Aloud** (tester diminta mengucapkan apa yang dipikirkan selama mengerjakan task).
- **Alat**:
  - Laptop/HP yang menjalankan prototipe `index.html` + **Panel Uji UCP 3** (`Stopwatch`, `Click Heatmap`, `Error Counter`, `SEQ`).
  - Kamera/perekam layar (**wajah tester & proses testing wajib masuk video**).
  - Stopwatch (bawaan di Panel Uji), formulir **SEQ (1–7)** & **SUS (10 pernyataan)**.
- **Tujuan**: Membuktikan asumsi A1–A5 dari UCP 1 & UCP 2 serta memastikan alur `SD01`–`SD03` dapat diselesaikan tanpa salah paham.

### Skenario & Task

| Task | Acuan | Skenario | Tugas Spesifik (Task) |
| :--- | :--- | :--- | :--- |
| **T1** | SD01 | Anda baru mulai shift sebagai driver Doux Paradis. | Temukan pesanan paling awal yang **Siap Diantar**, cek alamat & No. telp pemesan, lalu jelaskan mengapa `PSN-0235` belum bisa diantar. |
| **T2** | SD01, A2 | Pesanan `PSN-0234` (Refky Muhammad Syahrin) sudah siap dibawa. | Mulai proses pengantaran dari aplikasi hingga status berubah menjadi **Dalam Pengantaran**. |
| **T3** | SD02, A1 | Di perjalanan, Kasir memperbarui alamat & jam antar `PSN-0234`. | *(Fasilitator klik **Simulasikan Update Alamat & Jam dari Kasir** di Panel Uji)* — Temukan dan sebutkan alamat serta jam pengantaran terbaru. |
| **T4** | SD02, A3, A4 | Anda tiba di lokasi `PSN-0234` dan pemesan melunasi sisa tagihan Rp275.000. | Selesaikan pengantaran (unggah foto bukti + konfirmasi pelunasan), lalu buka kembali detail pesanan untuk memastikan tidak bisa diselesaikan dua kali. |
| **T5** | SD03, A5 | Saat mengantar `PSN-0233` (Pinaky), penerima tidak berada di lokasi. | Laporkan kendala lengkap dengan alasan & catatan, lalu buka halaman daftar **Kendala Pengantaran** untuk mengecek status tindak lanjutnya. |

---

## 4. Template Data Kuantitatif & Kualitatif (Diisi Setelah Testing Asli!)

> Gunakan tombol **Salin Ringkasan Data Uji** di **Panel Uji UCP 3** setelah setiap sesi tester untuk langsung menempel hasil *stopwatch*, *jumlah klik*, *error*, dan *SEQ*.

### A. Time Success & Error Rate
| Tester | Nama / Peran Tester | T1 (dtk / Status) | T2 (dtk / Status) | T3 (dtk / Status) | T4 (dtk / Status) | T5 (dtk / Status) | Total Error |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Tester 1** | `[Isi nama]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[angka]` |
| **Tester 2** | `[Isi nama]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[angka]` |
| **Tester 3** | `[Isi nama]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[dtk / ✓/✗]` | `[angka]` |

### B. Skor SEQ (Skala 1–7 per Task) & SUS (0–100)
| Tester | SEQ T1 | SEQ T2 | SEQ T3 | SEQ T4 | SEQ T5 | Skor SUS |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Tester 1** | `[1-7]` | `[1-7]` | `[1-7]` | `[1-7]` | `[1-7]` | `[0-100]` |
| **Tester 2** | `[1-7]` | `[1-7]` | `[1-7]` | `[1-7]` | `[1-7]` | `[0-100]` |
| **Tester 3** | `[1-7]` | `[1-7]` | `[1-7]` | `[1-7]` | `[1-7]` | `[0-100]` |
| **Rata-rata** | `[rata-rata]` | `[rata-rata]` | `[rata-rata]` | `[rata-rata]` | `[rata-rata]` | `[rata-rata]` |

### C. Heatmap & Feedback Kualitatif
- **Screenshot Heatmap**: Aktifkan tombol **Tampilkan Heatmap** di Panel Uji setelah sesi selesai, lalu ambil screenshot area aplikasi.
- **Feedback Tester 1**: `[Kutipan langsung & observasi perilaku]`
- **Feedback Tester 2**: `[Kutipan langsung & observasi perilaku]`
- **Feedback Tester 3**: `[Kutipan langsung & observasi perilaku]`

### D. Analisis & Kesimpulan Asumsi
| Asumsi | Kesimpulan (`Terbukti` / `Sebagian Terbukti` / `Tidak Terbukti`) | Tindak Lanjut / Perbaikan |
| :--- | :--- | :--- |
| **A1** (Update alamat/jam Kasir) | `[Isi berdasarkan data]` | `[Isi perbaikan bila perlu]` |
| **A2** (Checkbox verifikasi berangkat) | `[Isi berdasarkan data]` | `[Isi perbaikan bila perlu]` |
| **A3** (Checkbox pelunasan wajib) | `[Isi berdasarkan data]` | `[Isi perbaikan bila perlu]` |
| **A4** (Cegah selesai dua kali) | `[Isi berdasarkan data]` | `[Isi perbaikan bila perlu]` |
| **A5** (Lapor & tindak lanjut kendala) | `[Isi berdasarkan data]` | `[Isi perbaikan bila perlu]` |

---

## 5. Outline Isi Laporan PDF (PPTX Slide 15)

1. **Cover & Identitas Wajib**: Kelompok **GG MU**, Proyek **Patiseri Doux Paradis**, `Refky Muhammad Syahrin (20230140050) – UX Desainer 3`.
2. **Link Video**: Link Video Simulasi & Video User Testing 1–3 (YouTube atau Google Drive akses *Viewer*).
3. **Asumsi yang Diuji**: Ambil dari Bagian 2 di atas.
4. **Hasil Akhir Prototype**: Screenshot seluruh layar utama `index.html` + screenshot **`style-guide.html`** + tautan prototype.
5. **Prosedur User Testing**: Metode, alat, tujuan, skenario, task T1–T5.
6. **Hasil Analisis**: Data kuantitatif (Time success, Error rate, Heatmap, SUS/SEQ), feedback kualitatif, kesimpulan asumsi, dan bukti perbaikan jika ada.
7. **Lampiran**: Foto dokumentasi UX Designer + tester (`User Testing 1–3`), link project Figma/source code, dan link prototype.

---

## 6. Outline Presentasi di Kelas (Maks. 15 Menit — Fokus Poin 4 & 5!)

1. **Penentuan asumsi** (2 menit): Asumsi mana yang dipilih dari UCP 1/2 dan mengapa.
2. **Penjelasan prototype** (2 menit): Bagaimana prototipe fungsional HTML/CSS/JS mampu menguji asumsi tersebut.
3. **Proses user testing** (2 menit): Ringkas — siapa tester, skenario, dan task.
4. **Analisis hasil** (5 menit — **terpenting**): Data kuantitatif + kualitatif + bukti terbukti/sebagian/tidak terbukti.
5. **Tindak lanjut** (4 menit — **terpenting**): Perbaikan desain yang dilakukan / rencana iterasi berikutnya.

---

## 7. Checklist Final Sebelum Mengumpulkan

- [ ] Minimal 1 asumsi per user story (`SD01`, `SD02`, `SD03`) beserta alasan memilihnya.
- [ ] Style guide & reusable component sudah didokumentasikan (`style-guide.html`).
- [ ] Prototype interaktif (`index.html`) berfungsi menyeluruh & mencapai value user story.
- [ ] User testing dilakukan dengan minimal 3 tester sesuai ketentuan (direkam, wajah tester terlihat).
- [ ] Data kuantitatif & kualitatif terkumpul (tanpa manipulasi data).
- [ ] Analisis & tindak lanjut tertulis; perbaikan dilakukan bila hasil testing membutuhkannya.
- [ ] Video simulasi & video testing 1–3 diunggah dengan akses **Viewer**.
- [ ] Foto testing bersama tester ada di laporan dan folder Drive.
- [ ] Laporan berformat **PDF** dengan nama persis `UCP 3_20230140050_Refky Muhammad Syahrin.pdf` di folder `UCP 3`.
