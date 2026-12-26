ZURA AUDIO DLMS MINI 2×2 — V4.3.3 CLEAN METERING
26 Desember 2026 | Desktop Web • Mobile Web • PWA
====================================================================
V4.3.3 menghapus sepenuhnya notifikasi pop-up hard clip dan headroom,
termasuk pilihan ambang peringatan 0/3/6 dB. Informasi HR/CLIP
tetap pada meter dan diagnostik. Tidak ada pengurangan proteksi audio.
Kode inti DSP persis sama dengan ChatGPT V4.0/V4.1/Claude V4.2.
Skema preset V4 tetap; ESP32 V3.0 dibekukan. Tidak ada .ino/firmware baru.

MEMULAI
1. Backup quick/named preset melalui Export JSON / Library Backup pada
   versi sebelumnya. Jangan hapus storage browser sebelum backup.
2. Desktop: buka DLMS_Mini_2x2_Virtual_V4.3.3.html pada browser terkini.
   PWA: ekstrak seluruh DLMS_Mini_PWA_V4.3.3.zip ke HTTPS/localhost, buka
   index.html dan instal jika browser menyediakan pilihan. Deploy semua
   file bersama-sama, online, cek judul Build 4.3.3 / V4.3.3 CLEAN METERING.
   File lokal dapat membatasi AudioWorklet, capture tab, mic, pemilihan
   output dan PWA. Manifest name V4.3.3, scope cache v4.3.3-clean-metering-v433.
3. Mulai dengan volume OS/perangkat rendah, sample rate 48 kHz, Adaptive
   visual. 96/192 kHz, FIR 1025 taps eksperimental pada perangkat lemah.
   Periksa routing, crossover, limiter dan output sebelum PLAY.
4. Smartphone: Sumber, Mixer, EQ, Proses, Preset. Tombol PLAY/STOP dan
   ALL MUTE/STOP selalu tersedia. Basic menyembunyikan advanced workspace
   (A/B Compare tetap tersedia pada Advanced). Desktop: EMERGENCY STOP
   di header. Mute masing-masing kanal tetap lewat mixer (tuning unlocked).
   Bar MUTE MIDHIGH/MUTE LOWSUB/MIXER/DSP/PRESET dihapus.
5. MP3/WAV dan codec lain tergantung browser; Blob/media element, tidak
   membaca seluruh file ke JS RAM. Multi-GB mengikuti batas OS/decoder.
   Append, reorder, repeat dan auto-next tetap. Bila codec gagal, DSP
   gate langsung nol dan STOP; pilih file lain secara manual.
6. Untuk capture, browser tab audio saja jika didukung. Saat terhubung,
   pada layar >=960px kontrol sumber di kiri, preview di kanan; di bawah
   960px preview ditumpuk di bawah kontrol. Preview tidak terpotong,
   desktop max-height 320px. Saat preview tertutup, kontrol mengisi
   seluruh lebar. Browser tanpa dukungan CSS :has memakai satu kolom.
   Video preview tetap muted; audio diproses DSP. Tidak menjamin
   seluruh audio OS/smartphone. Wake Lock opsional OFF default, release
   saat STOP/hidden; tidak menjamin background/lock screen playback.
7. RTA/Bass di Advanced: grafik batang relatif FFT, respons Cepat/Sedang/
   Lambat, Peak Hold/Reset Peak, tabel angka opsional, spectrogram.
   Bukan SPL atau dBFS RMS terkalibrasi. 31-band GEQ range manual tetap.
   Meter PK/RMS/HOLD/HR/GR tinggi 18 px; visual mixer tidak dicat ketika
   disembunyikan oleh menu mobile, tetapi perhitungan meter/headroom tetap.
   LED hanya memperbarui warna ketika jumlah segmen menyala berubah.
   Ini pengurangan kerja tampilan, bukan bukti penurunan CPU nyata.
8. Tidak ada pop-up HEADROOM atau HARD CLIP. Pengaturan ambang
   peringatan headroom OFF/3/6 dB dihapus; setting lama diabaikan.
   HR dB masih tampil pada meter tiap kanal. Lampu CLIP meter dan
   counter hard clip output di System & Diagnostics masih aktif.
   Nilai HR menunjukkan headroom pra-limiter, bukan jaminan proteksi
   amplifier/speaker. Hard clip counter terpisah dari true peak.
   Limiter, compressor, DSP guard, emergency STOP, output gate,
   serta log kesehatan DSP tetap bekerja seperti sebelumnya. Notifikasi
   transaksi preset, error/diagnostik penting tetap tersedia.
9. STOP biasa: gain target nol tau 5 ms, tepat nol dijadwalkan pada waktu
   AudioContext +40 ms, host menunggu maksimal sekitar 48 ms menurut
   timer yang dijadwalkan, lalu gate nol dan suspend. Timer OS tidak
   dijamin presisi. STOP saat error, emergency dan kehilangan/pergantian
   perangkat tidak melakukan fade ini. ALL MUTE/STOP memute kedua OUT
   dan gate langsung nol, membatalkan fade tersisa; unmute manual hanya
   setelah verifikasi output. Digital mute bukan relay daya hardware.
10. Output change saat engine aktif / fade menutup gate dan menunggu
    engine STOP sebelum setSinkId, restart manual. OS fallback output
    default tidak bisa dikendalikan universal oleh browser.

PRESET & AUTO-SAVE — SATU SISTEM DRAFT
- V4.3 TIDAK menjalankan auto-save zura-autosave 700 ms dari Claude.
  Default auto-save OFF; status pilihan V4.1 tetap dikenali jika storage
  sama. Dokumen preset, quick/named slots, history, A/B Compare terpisah.
- Centang "Simpan perubahan MANUAL / CUSTOM" pada Preset Manager bila
  ingin menyimpan draft manual. Hanya konfigurasi manual yang berubah
  disimpan; preset aktif / FLAT tidak ditulis lewat auto-save.
  Auto-save tidak memulihkan tuning lama secara otomatis saat startup.
  Jika ada draft, mengaktifkan kembali auto-save tidak langsung menimpa;
  penulisan terjadi pada edit manual berikutnya.
- Draft conflict: bila nilai tersimpan berubah dari tab lain, auto-save
  sesi ini dijeda. OFF dari tab lain juga menonaktifkan auto-save.
  Pemeriksaan sebelum/sesudah write dan storage event bersifat best-
  effort, bukan transaksi atomik antar-tab. Gunakan satu tab editor.
- Gagal simpan: draft hanya sesi ini bila fallback tersedia; auto-save
  dijeda dan ada pemberitahuan. Ekspor JSON untuk backup. Hapus Draft
  hanya menghapus draft, tidak menghapus quick/named presets.
- PULIHKAN DRAFT (STOP) membutuhkan engine berhenti / tuning unlocked,
  validasi schema, mempertahankan keempat status mute sekarang,
  menghapus identitas preset aktif dan lastq, tanpa memulai audio.
  Bila storage lastq gagal, status hanya sesi ini; preset lama masih
  mungkin dimuat pada restart. Reset ke FLAT tetap tindakan eksplisit.
- Migrasi Claude V4.0/V4.2: data key lama zura-autosave TIDAK dipakai
  atau ditimpa otomatis. Jika key tersedia pada storage origin yang sama
  dan draft biasa kosong, tombol SALIN DRAFT CLAUDE (STOP) tampil.
  Tindakan ini menyalin snapshot tervalidasi saja tanpa mengubah tuning.
  Kemudian tekan PULIHKAN DRAFT jika memang diinginkan. Draft yang sudah
  ada tidak boleh ditimpa migrasi, backup dulu. Key lama tidak dihapus.
  Jika berbeda origin/file storage, gunakan Export JSON dari Claude
  dan import file secara manual. Browser storage bukan backup.
- Preset schema dlms-118-matrix-dynamics-phase-advanced-v4, 4×118, route,
  phase, dynamics, advanced DEQ dan compLink dipertahankan. V4.1/V4.2
  compatible, V3/Claude V4.0 migrasi fitur tambahan OFF. Data tak lengkap
  atau schema tidak dikenal ditolak. Hindari import V4 ke build V3 lama.
- Semua fitur V4.1 tetap, termasuk A/B, Undo/Redo, matrix normalize,
  worklet ACK, adaptive visual, spectrum, measurement dan bridge opsional
  ESP32 V3.0. Tidak ada monitor volume/monitor ON-OFF/ZURA+12.

VALIDASI
Lihat TEST_REPORT_V4.3.3.txt untuk hasil nyata script. Browser native
Chromium belum tersedia di lingkungan ini. Playback codec, PWA runtime,
layout visual, kualitas audio, latency I/O, beban CPU, smartphone dan
penggunaan jangka panjang belum dikonfirmasi secara fisik. Firmware tidak
dibangun. Uji perangkat dengan level rendah lalu laporkan gejala nyata.
