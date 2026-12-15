/**
 * PANEL ASKEP & OPERAN (2 Generator SBAR/SOAP + 4 Kartu Referensi 3S)
 */

function pAskep() {
  /* ---------- GENERATOR 1: LAPORAN SBAR ---------- */
  const sbar = K({
    id: 'sbar',
    title: 'Generator Laporan SBAR',
    desc: 'Susun laporan ke dokter jaga atau operan shift. Pilih template atau isi langsung, lalu klik Salin Hasil.',
    presets: [
      {
        l: 'Sesak / Desaturasi',
        s: {
          pasien: 'Tn. B (58 th), Ruang Mawar Bed 4',
          s: 'Pasien mengeluh sesak napas memberat sejak 1 jam lalu, tampak gelisah.',
          b: 'Dx PPOK eksaserbasi, terpasang infus RL 20 tpm, O2 kanul nasal 3 L/menit.',
          ttv: 'TD 135/85 mmHg · N 108x/mnt · RR 28x/mnt · S 37,1°C · SpO2 88%',
          a: 'Pola napas tidak efektif & desaturasi (ronki/wheezing + di kedua lapang paru).',
          r: 'Mohon advis evaluasi terapi oksigen (masker/nebulisasi) dan pemeriksaan AGD.'
        }
      },
      {
        l: 'Demam Tinggi',
        s: {
          pasien: 'An. R (6 th, 20 kg), Ruang Anak Bed 2',
          s: 'Demam tinggi mendadak dan menggigil sejak 30 menit lalu, anak tampak lemas.',
          b: 'Dx DHF hari ke-3, terpasang infus RL 60 mL/jam, parasetamol terakhir 5 jam lalu.',
          ttv: 'TD 95/65 mmHg · N 124x/mnt · RR 24x/mnt · S 39,4°C · Akral hangat',
          a: 'Hipertermia, risiko syok hipovolemik perlu pemantauan ketat.',
          r: 'Mohon advis pemberian antipiretik ekstra / IV dan cek ulang hematokrit-trombosit.'
        }
      },
      {
        l: 'Hipotensi / Syok',
        s: {
          pasien: 'Ny. S (64 th), HCU Bed 1',
          s: 'Pasien tampak mengantuk (somnolen), mengeluh pusing dan lemas mendadak.',
          b: 'Dx Sepsis e.c. pneumonia, riwayat DM tipe 2, akses IV perifer terpasang 2 jalur.',
          ttv: 'TD 80/50 mmHg (MAP 60) · N 122x/mnt lemah · RR 26x/mnt · Urin 15 mL/jam',
          a: 'Penurunan perfusi jaringan & hipovolemia/syok septik.',
          r: 'Mohon advis loading kristaloid cepat dan persiapan vasopresor (Norepinefrin drip).'
        }
      }
    ],
    fields: [
      { k: 'pasien', l: 'Identitas Pasien & Ruang', t: 'text', v: 'Tn. A (54 th), Ruang Melati Bed 3' },
      { k: 's', l: 'S — Situation (Keluhan/kondisi saat ini)', t: 'text', v: 'Pasien mengeluh sesak napas dan nyeri dada sejak 30 menit lalu.' },
      { k: 'b', l: 'B — Background (Diagnosis, riwayat, terapi terpasang)', t: 'text', v: 'Riwayat hipertensi, terpasang NaCl 0,9% 20 tpm.' },
      { k: 'ttv', l: 'Tanda Vital & Data Penunjang Terkini', t: 'text', v: 'TD 150/90 · N 104x/mnt · RR 26x/mnt · S 36,8°C · SpO2 91%' },
      { k: 'a', l: 'A — Assessment (Penilaian/masalah keperawatan)', t: 'text', v: 'Nyeri akut dan penurunan saturasi oksigen ringan.' },
      { k: 'r', l: 'R — Recommendation (Usulan/tindakan yang dimohonkan)', t: 'text', v: 'Mohon advis EKG 12 sadapan, terapi oksigen, dan analgesik.' }
    ],
    run(v) {
      const copyText =
        `*LAPORAN SBAR*\n` +
        `Pasien: ${v.pasien}\n\n` +
        `*S (Situation):* ${v.s}\n` +
        `*B (Background):* ${v.b}\n` +
        `*TTV/Data:* ${v.ttv}\n` +
        `*A (Assessment):* ${v.a}\n` +
        `*R (Recommendation):* ${v.r}`;

      return {
        rows: [
          rw('Pasien', esc(v.pasien)),
          rw('S (Situation)', esc(v.s)),
          rw('B (Background)', esc(v.b)),
          rw('Tanda Vital', esc(v.ttv)),
          rw('A (Assessment)', esc(v.a)),
          rw('R (Recommendation)', esc(v.r))
        ],
        copy: copyText
      };
    }
  });

  /* ---------- GENERATOR 2: CATATAN CPPT SOAP ---------- */
  const soap = K({
    id: 'soap',
    title: 'Generator CPPT (SOAP)',
    desc: 'Format cepat catatan perkembangan terintegrasi perawat siap tempel ke SIMRS/rekam medis.',
    presets: [
      {
        l: 'Nyeri Akut',
        s: {
          s: 'Pasien mengatakan nyeri area luka operasi, skala nyeri 6/10, terasa perih saat bergerak.',
          o: 'Tampak meringis, melindungi area luka, TD 135/85 mmHg, N 96x/mnt, luka bersih tidak merembes.',
          a: 'Nyeri Akut (D.0077) belum teratasi sebagian.',
          p: 'Observasi skala nyeri & TTV, ajarkan teknik napas dalam, posisi nyaman, kolaborasi pemberian analgesik sesuai jadwal.'
        }
      },
      {
        l: 'Bersihan Jalan Napas',
        s: 'Pasien mengatakan batuk berdahak sulit keluar dan dada terasa penuh.',
        s: {
          s: 'Pasien mengatakan batuk berdahak kental dan sulit dikeluarkan.',
          o: 'Ronki basah (+) di basal paru, RR 24x/mnt, SpO2 94% dengan O2 kanul 3 Lpm, tampak batuk tidak efektif.',
          a: 'Bersihan Jalan Napas Tidak Efektif (D.0001).',
          p: 'Posisikan semi-Fowler, anjurkan minum air hangat, ajarkan batuk efektif, lakukan fisioterapi dada/suction bila perlu, kolaborasi mukolitik.'
        }
      },
      {
        l: 'Hipertermia',
        s: {
          s: 'Pasien/keluarga mengatakan badan terasa panas dan berkeringat.',
          o: 'Akral teraba hangat, kulit kemerahan, S 38,6°C, N 104x/mnt, mukosa bibir agak kering.',
          a: 'Hipertermia (D.0130).',
          p: 'Monitor suhu tiap 2 jam, beri kompres hangat di lipatan tubuh, anjurkan asupan cairan adekuat, longgarkan pakaian, kolaborasi antipiretik.'
        }
      }
    ],
    fields: [
      { k: 's', l: 'S — Subjektif (Keluhan pasien/keluarga)', t: 'text', v: 'Pasien mengatakan nyeri luka pasca operasi skala 5/10.' },
      { k: 'o', l: 'O — Objektif (TTV, pemeriksaan fisik, lab)', t: 'text', v: 'TD 130/80 · N 92x/mnt · RR 20x/mnt · S 36,9°C · Tampak meringis.' },
      { k: 'a', l: 'A — Analisis (Diagnosis SDKI & status masalah)', t: 'text', v: 'Nyeri Akut (D.0077) teratasi sebagian.' },
      { k: 'p', l: 'P — Penatalaksanaan (Rencana / SIKI lanjutan)', t: 'text', v: 'Lanjutkan manajemen nyeri non-farmakologis dan kolaborasi analgesik.' }
    ],
    run(v) {
      const copyText =
        `S: ${v.s}\n` +
        `O: ${v.o}\n` +
        `A: ${v.a}\n` +
        `P: ${v.p}`;

      return {
        rows: [
          rw('S (Subjektif)', esc(v.s)),
          rw('O (Objektif)', esc(v.o)),
          rw('A (Analisis)', esc(v.a)),
          rw('P (Penatalaksanaan)', esc(v.p))
        ],
        copy: copyText
      };
    }
  });

  /* ---------- KARTU REFERENSI 3S (SDKI - SLKI - SIKI) ---------- */
  const sdkiResp = C('3S Populer: Respirasi & Sirkulasi',
    T(['SDKI (Diagnosis)', 'SLKI (Luaran Utama)', 'SIKI (Intervensi Utama)'], [
      ['Bersihan Jalan Napas Tidak Efektif (D.0001)', 'Bersihan jalan napas meningkat (batuk efektif, sputum turun, ronki turun)', 'Manajemen Jalan Napas · Latihan Batuk Efektif · Penghisapan Jalan Napas'],
      ['Gangguan Pertukaran Gas (D.0003)', 'Pertukaran gas meningkat (PaO₂, PaCO₂, pH membaik, dispnea turun)', 'Pemantauan Respirasi · Terapi Oksigen'],
      ['Pola Napas Tidak Efektif (D.0005)', 'Pola napas membaik (frekuensi, kedalaman, penggunaan otot bantu turun)', 'Manajemen Jalan Napas · Pemantauan Respirasi · Posisi Semi-Fowler'],
      ['Penurunan Curah Jantung (D.0008)', 'Curah jantung meningkat (TD, nadi, CRT, urin output membaik)', 'Perawatan Jantung · Pemantauan Tanda Vital'],
      ['Perfusi Perifer Tidak Efektif (D.0009)', 'Perfusi perifer meningkat (akral hangat, CRT < 2 dtk, nadi perifer kuat)', 'Perawatan Sirkulasi · Manajemen Sensasi Perifer']
    ])
  );

  const sdkiCairan = C('3S Populer: Cairan, Suhu & Metabolik',
    T(['SDKI (Diagnosis)', 'SLKI (Luaran Utama)', 'SIKI (Intervensi Utama)'], [
      ['Hipovolemia (D.0023)', 'Status cairan membaik (turgor baik, urin ≥ 0,5 mL/kg/jam, nadi normal)', 'Manajemen Hipovolemia · Manajemen Syok Hipovolemik · Pemantauan Cairan'],
      ['Hipervolemia (D.0022)', 'Keseimbangan cairan meningkat (edema turun, asites/ronki berkurang)', 'Manajemen Hipervolemia · Pemantauan Cairan (balans ketat)'],
      ['Ketidakstabilan Kadar Glukosa Darah (D.0027)', 'Kestabilan kadar glukosa darah meningkat (GDS dalam rentang target)', 'Manajemen Hiperglikemia · Manajemen Hipoglikemia'],
      ['Hipertermia (D.0130)', 'Termoregulasi membaik (suhu tubuh normal 36,5–37,5°C, menggigil hilang)', 'Manajemen Hipertermia · Regulasi Temperatur'],
      ['Defisit Nutrisi (D.0019)', 'Status nutrisi membaik (porsi makan habis, IMT/albumin terjaga)', 'Manajemen Nutrisi · Pemantauan Nutrisi']
    ])
  );

  const sdkiUmum = C('3S Populer: Nyeri, Infeksi & Keamanan',
    T(['SDKI (Diagnosis)', 'SLKI (Luaran Utama)', 'SIKI (Intervensi Utama)'], [
      ['Nyeri Akut (D.0077)', 'Tingkat nyeri menurun (keluhan nyeri, meringis, gelisah menurun)', 'Manajemen Nyeri · Pemberian Analgesik · Teknik Relaksasi'],
      ['Gangguan Integritas Kulit/Jaringan (D.0129)', 'Integritas kulit & jaringan meningkat (perfusi, granulasi membaik)', 'Perawatan Luka · Perawatan Integritas Kulit'],
      ['Risiko Infeksi (D.0142)', 'Tingkat infeksi menurun (demam, kemerahan, bengkak, leukosit normal)', 'Pencegahan Infeksi · Perawatan Luka · Teknik Aseptik'],
      ['Risiko Jatuh (D.0143)', 'Tingkat jatuh menurun (tidak ada kejadian jatuh selama rawat inap)', 'Pencegahan Jatuh · Manajemen Keselamatan Lingkungan'],
      ['Ansietas (D.0080)', 'Tingkat ansietas menurun (verbalisasi khawatir & tegang berkurang)', 'Reduksi Ansietas · Terapi Relaksasi']
    ])
  );

  const tipsOperan = C('Checklist Operan Shift & Lapor Dokter Efektif',
    UL([
      '<b>Pastikan data objektif terbaru:</b> Ukur ulang TTV dan cek kesadaran sebelum menelepon dokter agar tidak menebak-nebak.',
      '<b>Siapkan rekam medis / hasil lab:</b> Catat hasil lab kritis, riwayat alergi, dan terapi cairan/obat drip yang sedang berjalan.',
      '<b>Komunikasi tertutup (Read-back / TBaK):</b> Untuk instruksi lisan atau via telepon, <b>T</b>ulis lengkap, <b>Ba</b>ca ulang ke dokter, dan minta <b>K</b>onfirmasi kebenarannya.',
      '<b>Dokumentasi waktu:</b> Selalu catat jam berapa dokter dihubungi, siapa dokternya, dan apa advis jelasnya di CPPT.'
    ]) +
    N('tip', 'Gunakan tombol <b>📋 Salin Hasil</b> di bawah generator SBAR dan SOAP agar penulisan operan atau laporan WhatsApp lebih cepat dan seragam.')
  );

  return PH('Askep, SBAR & 3S', 'Generator cepat laporan SBAR & CPPT SOAP siap salin, serta panduan ringkas SDKI, SLKI, dan SIKI.') +
    GR([sbar, soap]) +
    ST([sdkiResp, sdkiCairan, sdkiUmum, tipsOperan]);
}