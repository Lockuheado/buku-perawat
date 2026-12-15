/**
 * PANEL GAWAT DARURAT (8 Kartu Panduan Lengkap)
 * & PANEL PRAKTIK KEPERAWATAN (9 Kartu Prosedur + 2 Kalkulator Risiko Jatuh)
 */

function pDarurat() {
  const bls = C('BLS: henti jantung', `
    ${OL([
      'Pastikan aman, cek respons.',
      'Panggil bantuan dan minta AED.',
      'Cek napas dan nadi karotis maksimal 10 detik.',
      'Mulai kompresi dada (C-A-B).',
      'Pasang AED segera, ikuti instruksinya.'
    ])}
    ${T(['', 'Dewasa', 'Anak', 'Bayi'], [
      ['Kecepatan', '100 sampai 120/menit', '100 sampai 120/menit', '100 sampai 120/menit'],
      ['Kedalaman', '5 sampai 6 cm', '≥ 1/3 diameter dada (± 5 cm)', '≥ 1/3 diameter dada (± 4 cm)'],
      ['Rasio', '30:2', '30:2 (15:2 dua penolong)', '30:2 (15:2 dua penolong)'],
      ['Teknik', 'Dua tangan', 'Satu atau dua tangan', 'Tumit satu tangan atau dua ibu jari melingkar']
    ])}
    ${N('key', 'Rekoil dada penuh, interupsi di bawah 10 detik, ganti penolong tiap 2 menit. AHA 2025 tidak lagi menganjurkan teknik dua jari pada bayi.')}
  `);

  const acls = C('ACLS: ritme dan obat', `
    ${T(['Ritme', 'Tindakan'], [
      ['VF / VT tanpa nadi (dapat dikejut)', 'Kejut 120 sampai 200 J bifasik (360 J monofasik) lalu RJP 2 menit. Epinefrin tiap 3 sampai 5 menit. Amiodaron setelah kejut ketiga.'],
      ['Asistol / PEA (tidak dapat dikejut)', 'RJP 2 menit, epinefrin sesegera mungkin lalu tiap 3 sampai 5 menit, cari penyebab.']
    ])}
    ${T(['Anak: energi kejut', 'Nilai'], [
      ['Pertama', '2 J/kg'],
      ['Kedua', '4 J/kg'],
      ['Berikutnya', '≥ 4 J/kg (maks 10 J/kg atau dosis dewasa)']
    ])}
    ${N('key', '<b>Penyebab reversibel (H dan T):</b> Hipovolemia, Hipoksia, Hidrogen (asidosis), Hipo/hiperkalemia, Hipotermia · Tension pneumotoraks, Tamponade, Toksin, Trombosis (paru dan koroner).')}
    <p class="desc">ROSC: nadi teraba kembali. Lanjutkan perawatan pasca-henti jantung: oksigenasi, MAP ≥ 65, EKG 12 sadapan, manajemen suhu.</p>
  `);

  const obat = C('Obat emergensi (rujukan umum)', `
    ${T(['Obat', 'Indikasi', 'Dewasa', 'Anak'], [
      ['Epinefrin IV/IO', 'Henti jantung', '1 mg tiap 3 sampai 5 menit', '0,01 mg/kg (0,1 mL/kg larutan 0,1 mg/mL), maks 1 mg'],
      ['Amiodaron', 'VF/VT refrakter', '300 mg, lalu 150 mg', '5 mg/kg'],
      ['Atropin', 'Bradikardia simtomatik', '1 mg tiap 3 sampai 5 menit, maks 3 mg', '0,02 mg/kg'],
      ['Adenosin', 'SVT', '6 mg cepat + bilas NaCl, lalu 12 mg', '0,1 mg/kg (maks 6 mg), lalu 0,2 mg/kg (maks 12 mg)'],
      ['Epinefrin IM', 'Anafilaksis', '0,3 sampai 0,5 mg paha lateral, ulang 5 sampai 15 menit', '0,01 mg/kg, maks 0,3 sampai 0,5 mg'],
      ['Nalokson', 'Depresi napas opioid', '0,4 sampai 2 mg IV/IM, ulang 2 sampai 3 menit', '0,1 mg/kg, maks 2 mg'],
      ['Nitrogliserin SL', 'Nyeri dada iskemik', '0,3 sampai 0,4 mg tiap 5 menit, maks 3 kali', '–'],
      ['Aspirin', 'Sindrom koroner akut', '160 sampai 325 mg dikunyah', '–'],
      ['Kalsium glukonas 10%', 'Hiperkalemia dengan EKG berubah', '10 mL (1 g) IV pelan 2 sampai 3 menit', 'sesuai protokol']
    ])}
    ${N('warn', 'Tabel pengingat, bukan resep. Dosis sebenarnya mengikuti dokter dan protokol RS. Nitrogliserin dihindari bila sistolik di bawah 90 atau memakai obat PDE-5 dalam 24 sampai 48 jam.')}
  `);

  const syok = C('Perdarahan dan syok (klasifikasi ATLS)',
    T(['Kelas', 'Kehilangan darah', 'Nadi', 'Tekanan darah', 'Urin'], [
      ['I', '< 15% (< 750 mL)', '< 100', 'Normal', '> 30 mL/jam'],
      ['II', '15 sampai 30% (750 sampai 1.500 mL)', '100 sampai 120', 'Normal', '20 sampai 30'],
      ['III', '30 sampai 40% (1.500 sampai 2.000 mL)', '120 sampai 140', 'Turun', '5 sampai 15'],
      ['IV', '> 40% (> 2.000 mL)', '> 140', 'Turun', 'Minimal']
    ]) +
    N('info', 'Tekanan darah baru turun saat kelas III, jadi nadi cepat dan akral dingin sudah tanda awal. Penilaian primer: A airway, B breathing, C circulation, D disability, E exposure.')
  );

  const o2 = C('Alat oksigen',
    T(['Alat', 'Aliran', 'FiO₂ perkiraan'], [
      ['Nasal kanul', '1 sampai 6 L/menit', '24 sampai 44%'],
      ['Simple mask', '6 sampai 10 L/menit', '40 sampai 60%'],
      ['Non-rebreathing mask', '10 sampai 15 L/menit', '60 sampai 90%'],
      ['Venturi', 'sesuai katup', '24 sampai 60% (tepat)']
    ]) +
    N('tip', 'Kanul nasal: FiO₂ ≈ 21% + 4% tiap 1 L/menit. Target SpO₂ umumnya 94 sampai 98%, PPOK 88 sampai 92%. Lihat tab <b>Oksigen</b> untuk kalkulator lengkap.')
  );

  const spes = C('Kasus gawat darurat cepat', `
    ${H4('Anafilaksis')}
    ${UL([
      'Hentikan pemicu, epinefrin IM paha lateral, baringkan dengan kaki ditinggikan.',
      'Oksigen, akses IV, kristaloid cepat. Pantau napas dan tekanan darah.'
    ])}
    ${H4('Kejang')}
    ${UL([
      'Lindungi dari cedera, miringkan, jangan memasukkan benda ke mulut, catat durasi.',
      'Kejang lebih dari 5 menit: benzodiazepin sesuai protokol, siapkan oksigen dan cek gula darah.'
    ])}
    ${H4('Stroke')}
    ${UL([
      '<b>BE-FAST</b>: Balance, Eyes, Face, Arm, Speech, Time. Catat jam awal gejala.',
      'Cek gula darah, jalan napas, jangan memberi makan atau minum. Segera ke fasilitas stroke.'
    ])}
    ${H4('Sindrom koroner akut')}
    ${UL([
      'EKG 12 sadapan dalam 10 menit, pantau, akses IV, aspirin, nitrat bila tidak ada kontraindikasi.',
      'Oksigen bila SpO₂ di bawah 90%. <b>MONA</b>: Morfin, Oksigen, Nitrat, Aspirin.'
    ])}
    ${H4('Tension pneumotoraks')}
    ${UL([
      'Sesak berat, trakea bergeser, suara napas hilang satu sisi, hipotensi. Dekompresi jarum segera sesuai wewenang.'
    ])}
  `);

  const mg = C('Magnesium sulfat (preeklampsia/eklampsia)',
    UL([
      'Cek sebelum tiap dosis: napas ≥ 16/menit, refleks patella positif, urin ≥ 30 mL/jam (0,5 mL/kg/jam).',
      'Kadar terapeutik sekitar 4 sampai 7 mEq/L (4,8 sampai 8,4 mg/dL). Refleks hilang menandakan kelebihan.',
      'Antidot: <b>kalsium glukonas 10%</b> 1 g (10 mL) IV pelan sekitar 3 menit. Siapkan di dekat pasien.',
      'Dosis dan rute (IM atau IV) mengikuti protokol obstetri RS.'
    ])
  );

  const tfx = C('Henti napas dan jalan napas',
    UL([
      'Buka jalan napas: head tilt chin lift (jaw thrust bila curiga cedera leher).',
      'Suction maksimal 10 sampai 15 detik. Tekanan dewasa 100 sampai 120 mmHg, anak 95 sampai 110, bayi 50 sampai 95.',
      'Sebelum dan sesudah suction beri oksigen.',
      'Tersedak dewasa dan anak: AHA 2025 menganjurkan pukulan punggung dan hentakan perut bergantian. Bayi: 5 pukulan punggung bergantian dengan 5 tekanan dada.'
    ])
  );

  return PH('Gawat darurat', 'Henti jantung, obat emergensi, syok, oksigen, dan kasus yang paling sering muncul di IGD.') +
    GR([bls, acls]) +
    GR([obat, syok]) +
    GR([o2, tfx]) +
    GR([spes, mg]);
}

function pPraktik() {
  /* ---------- KALKULATOR RISIKO JATUH DEWASA (MORSE FALL SCALE) ---------- */
  const mfs = K({
    id: 'mfs',
    title: 'Risiko Jatuh Dewasa (Morse Fall Scale)',
    desc: 'Skrining cepat risiko jatuh pasien dewasa rawat inap.',
    presets: [
      { l: 'Risiko Rendah (0)', s: { riwayat: 0, sekunder: 0, alat: 0, iv: 0, gaya: 0, mental: 0 } },
      { l: 'Risiko Sedang (35)', s: { riwayat: 0, sekunder: 15, alat: 0, iv: 20, gaya: 0, mental: 0 } },
      { l: 'Risiko Tinggi (75)', s: { riwayat: 25, sekunder: 15, alat: 0, iv: 20, gaya: 0, mental: 15 } }
    ],
    fields: [
      { k: 'riwayat', l: '1. Riwayat jatuh (dalam 3 bulan terakhir)', v: 0, o: [[0, 'Tidak (0)'], [25, 'Ya (+25)']] },
      { k: 'sekunder', l: '2. Diagnosis sekunder (≥ 2 diagnosis medis)', v: 15, o: [[0, 'Tidak (0)'], [15, 'Ya (+15)']] },
      { k: 'alat', l: '3. Alat bantu berjalan', v: 0, o: [[0, 'Tidak ada / Bedrest / Dibantu perawat (0)'], [15, 'Kruk / Tongkat / Walker (+15)'], [30, 'Berpegangan pada perabot / dinding (+30)']] },
      { k: 'iv', l: '4. Terapi IV / Heparin lock / Infus terpasang', v: 20, o: [[0, 'Tidak (0)'], [20, 'Ya (+20)']] },
      { k: 'gaya', l: '5. Gaya berjalan (Gait)', v: 0, o: [[0, 'Normal / Bedrest / Imobilisasi (0)'], [10, 'Lemah (+10)'], [20, 'Terganggu / Sempoyongan (+20)']] },
      { k: 'mental', l: '6. Status mental', v: 0, o: [[0, 'Sadar kemampuan diri / Orientasi baik (0)'], [15, 'Lupa keterbatasan diri / Disorientasi (+15)']] }
    ],
    formula: '0–24: Rendah · 25–44: Sedang · ≥ 45: Tinggi (sesuaikan cut-off SPO RS)',
    run(v) {
      const skor = (+v.riwayat) + (+v.sekunder) + (+v.alat) + (+v.iv) + (+v.gaya) + (+v.mental);
      let kat = 'Risiko Rendah (0–24)';
      let aksi = 'Perawatan dasar, orientasi ruang, pastikan bel mudah dijangkau.';
      let kind = '';

      if (skor >= 45) {
        kat = 'Risiko Tinggi (≥ 45)';
        aksi = 'Pasang gelang & segitiga kuning, pagar tempat tidur terkunci, edukasi keluarga, observasi ketat tiap shift.';
        kind = 'bad';
      } else if (skor >= 25) {
        kat = 'Risiko Sedang (25–44)';
        aksi = 'Terapkan protokol pencegahan jatuh standar RS, cek alas kaki & pencahayaan.';
      }

      return {
        rows: [
          rw('Total Skor MFS', `${skor} poin`, 1),
          rw('Kategori Risiko', kat),
          rw('Intervensi', aksi)
        ],
        msg: skor >= 45 ? 'Perhatian: Lakukan asesmen ulang berkala sesuai SPO Keselamatan Pasien (IPSG 6).' : '',
        kind
      };
    }
  });

  /* ---------- KALKULATOR RISIKO JATUH ANAK (HUMPTY DUMPTY) ---------- */
  const humpty = K({
    id: 'humpty',
    title: 'Risiko Jatuh Anak (Humpty Dumpty)',
    desc: 'Penilaian risiko jatuh khusus pasien pediatri / anak.',
    presets: [
      { l: 'Risiko Rendah (7)', s: { usia: 1, jk: 1, diag: 1, kog: 1, ling: 1, op: 1, obat: 1 } },
      { l: 'Risiko Tinggi (16)', s: { usia: 4, jk: 2, diag: 3, kog: 3, ling: 2, op: 1, obat: 1 } }
    ],
    fields: [
      { k: 'usia', l: '1. Usia anak', v: 3, o: [[4, '< 3 tahun (+4)'], [3, '3 sampai 7 tahun (+3)'], [2, '7 sampai 13 tahun (+2)'], [1, '≥ 13 tahun (+1)']] },
      { k: 'jk', l: '2. Jenis kelamin', v: 2, o: [[2, 'Laki-laki (+2)'], [1, 'Perempuan (+1)']] },
      { k: 'diag', l: '3. Diagnosis', v: 3, o: [[4, 'Diagnosis neurologi (+4)'], [3, 'Perubahan oksigenasi: sesak, dehidrasi, anemia, pusing (+3)'], [2, 'Gangguan perilaku / psikiatri (+2)'], [1, 'Diagnosis lainnya (+1)']] },
      { k: 'kog', l: '4. Gangguan kognitif', v: 2, o: [[3, 'Tidak menyadari keterbatasan diri (+3)'], [2, 'Lupa akan adanya keterbatasan (+2)'], [1, 'Orientasi baik terhadap diri sendiri (+1)']] },
      { k: 'ling', l: '5. Faktor lingkungan', v: 2, o: [[4, 'Riwayat jatuh / Bayi-balita di tempat tidur dewasa (+4)'], [3, 'Pakai alat bantu / Bayi di boks / Pencahayaan kurang (+3)'], [2, 'Pasien berada di tempat tidur (+2)'], [1, 'Area rawat jalan (+1)']] },
      { k: 'op', l: '6. Respons pembedahan / sedasi / anestesi', v: 1, o: [[3, 'Dalam 24 jam (+3)'], [2, 'Dalam 48 jam (+2)'], [1, '> 48 jam atau tidak menjalani tindakan (+1)']] },
      { k: 'obat', l: '7. Penggunaan medikamentosa', v: 1, o: [[3, 'Multipel: sedatif, hipnotik, barbiturat, antidepresan, diuretik, narkotik (+3)'], [2, 'Salah satu dari obat di atas (+2)'], [1, 'Medikasi lainnya / Tidak ada (+1)']] }
    ],
    formula: 'Skor 7–11: Risiko Rendah · Skor ≥ 12: Risiko Tinggi',
    run(v) {
      const skor = (+v.usia) + (+v.jk) + (+v.diag) + (+v.kog) + (+v.ling) + (+v.op) + (+v.obat);
      const tinggi = skor >= 12;

      return {
        rows: [
          rw('Total Skor Humpty Dumpty', `${skor} poin`, 1),
          rw('Kategori Risiko', tinggi ? 'Risiko Tinggi (≥ 12)' : 'Risiko Rendah (7–11)'),
          rw('Intervensi', tinggi
            ? 'Pasang gelang & penanda kuning, pagar tempat tidur/boks selalu naik, edukasi orang tua, jangan tinggalkan anak tanpa pengawasan.'
            : 'Protokol pencegahan jatuh standar anak, pastikan pagar bed terpasang saat anak tidur.')
        ],
        msg: tinggi ? 'Pasien risiko jatuh tinggi! Libatkan orang tua/penjaga dalam pengawasan.' : '',
        kind: tinggi ? 'bad' : ''
      };
    }
  });

  const benar = C('Prinsip pemberian obat', `
    ${OL([
      'Benar pasien',
      'Benar obat',
      'Benar dosis',
      'Benar rute',
      'Benar waktu',
      'Benar dokumentasi'
    ])}
    ${N('key', 'Perluasan (12 benar): ditambah benar informasi, hak menolak, pengkajian, evaluasi, reaksi terhadap makanan, dan reaksi obat.')}
    ${UL([
      'Cek gelang identitas dan tanya nama lengkap. Jangan hanya nomor kamar.',
      'Cek alergi sebelum memberi obat. Baca label tiga kali: mengambil, menyiapkan, mengembalikan.',
      'Dokumentasi segera setelah memberi, bukan sebelumnya.'
    ])}
  `);

  const inj = C('Injeksi: rute, sudut, volume',
    T(['Rute', 'Sudut', 'Volume maks', 'Lokasi', 'Jarum'], [
      ['Intradermal', '10 sampai 15°', '0,1 mL', 'Lengan bawah', '26 sampai 27 G'],
      ['Subkutan', '45 sampai 90°', '1 sampai 1,5 mL', 'Lengan atas, paha, perut', '25 sampai 27 G'],
      ['Intramuskular dewasa', '90°', 'Deltoid 1 mL · glutea 3 mL', 'Ventrogluteal, deltoid', '21 sampai 23 G'],
      ['IM bayi', '90°', '1 mL', 'Vastus lateralis (paha)', '22 sampai 25 G']
    ]) +
    N('tip', 'Pilih ventrogluteal untuk IM volume besar karena jauh dari saraf dan pembuluh besar. Aspirasi tidak dianjurkan rutin pada injeksi IM.')
  );

  const iv = C('Ukuran kateter IV (IV catheter)',
    T(['Ukuran', 'Warna', 'Laju alir (mL/menit)', 'Dipakai untuk'], [
      ['14 G', 'Oranye', '± 240 sampai 270', 'Trauma, resusitasi cepat'],
      ['16 G', 'Abu-abu', '± 180', 'Bedah, transfusi'],
      ['18 G', 'Hijau', '± 80 sampai 90', 'Transfusi, cairan cepat'],
      ['20 G', 'Merah muda', '± 60', 'Umum dewasa'],
      ['22 G', 'Biru', '± 31 sampai 36', 'Dewasa kecil, anak, lansia'],
      ['24 G', 'Kuning', '± 20', 'Anak, bayi, vena kecil'],
      ['26 G', 'Ungu', '± 13', 'Neonatus']
    ])
  );

  const tfx = C('Transfusi darah', `
    ${UL([
      'Dua perawat memverifikasi pasien, golongan darah, nomor kantong, jenis komponen, kadaluarsa.',
      'Pakai set transfusi berfilter. Hanya <b>NaCl 0,9%</b> yang boleh menyatu dengan darah (bukan RL, bukan dekstrosa).',
      'Ukur tanda vital sebelum, 15 menit setelah mulai, lalu berkala. 15 menit pertama dengan kecepatan lambat.',
      'Selesaikan dalam <b>maksimal 4 jam</b> setelah kantong keluar dari penyimpanan.',
      'Penggantian set transfusi: tiap kantong atau maksimal tiap 4 jam.'
    ])}
    ${N('warn', 'Demam, menggigil, nyeri pinggang, sesak, ruam, atau hipotensi: <b>hentikan transfusi</b>, ganti selang dengan NaCl 0,9%, pertahankan akses IV, lapor dokter, simpan kantong dan selangnya.')}
  `);

  const posisi = C('Posisi pasien',
    T(['Posisi', 'Keterangan'], [
      ['Semi-Fowler', '30 sampai 45°, gangguan napas, pasca-operasi, mencegah aspirasi'],
      ['Fowler', '45 sampai 90°'],
      ['Trendelenburg', 'Kepala lebih rendah, syok hipovolemik (sesuai instruksi)'],
      ['Sims', 'Miring ke kiri, enema, pemeriksaan rektal'],
      ['Dorsal recumbent', 'Telentang lutut ditekuk, pemasangan kateter wanita'],
      ['Litotomi', 'Persalinan, pemeriksaan ginekologi']
    ])
  );

  const ukur = C('Ukuran selang dan alat',
    T(['Alat', 'Ukuran'], [
      ['NGT dewasa', 'Fr 14 sampai 18'],
      ['NGT anak', 'Fr 5 sampai 10'],
      ['Kateter urin dewasa', 'Fr 14 sampai 16 (wanita), 16 sampai 18 (pria)'],
      ['Kateter urin anak', 'Fr 8 sampai 10']
    ]) +
    N('tip', 'Panjang NGT kira-kira dari ujung hidung ke telinga lalu ke prosesus xifoideus (NEX). Pastikan letak dengan aspirasi dan pH cairan lambung sesuai SPO.')
  );

  const infeksi = C('Kebersihan dan penggantian alat', `
    ${H4('Lima momen cuci tangan (WHO)')}
    ${OL([
      'Sebelum menyentuh pasien',
      'Sebelum tindakan bersih atau aseptik',
      'Setelah terpapar cairan tubuh',
      'Setelah menyentuh pasien',
      'Setelah menyentuh lingkungan pasien'
    ])}
    <p class="desc">Cuci dengan sabun 40 sampai 60 detik, atau handrub alkohol 20 sampai 30 detik.</p>
    ${T(['Alat', 'Penggantian umum'], [
      ['Set infus primer', '72 sampai 96 jam (ikuti kebijakan RS)'],
      ['Set darah', 'Tiap kantong atau 4 jam'],
      ['Set lipid atau nutrisi parenteral', '24 jam'],
      ['Kateter IV perifer', 'Sesuai indikasi klinis atau kebijakan RS']
    ])}
  `);

  const fleb = C('Skala flebitis',
    T(['Skor', 'Tanda'], [
      ['0', 'Tidak ada gejala'],
      ['1', 'Kemerahan di lokasi, dengan atau tanpa nyeri'],
      ['2', 'Nyeri, kemerahan, bengkak'],
      ['3', 'Nyeri, merah, garis merah, vena teraba mengeras'],
      ['4', 'Seperti 3, vena mengeras lebih dari 2,5 cm, keluar nanah']
    ]) +
    N('warn', 'Skor 1 atau lebih: hentikan infus, lepas kateter, pasang di tempat lain, dokumentasikan.')
  );

  const kom = C('Komunikasi SBAR',
    T(['Huruf', 'Isi'], [
      ['S Situation', 'Siapa pasien, apa masalah sekarang'],
      ['B Background', 'Diagnosis, riwayat, terapi'],
      ['A Assessment', 'Tanda vital, temuan, penilaian Anda'],
      ['R Recommendation', 'Apa yang diminta atau diusulkan']
    ])
  );

  return PH('Praktik keperawatan', 'Prinsip pemberian obat, injeksi, kateter IV, transfusi, pencegahan risiko jatuh, dan keselamatan pasien.') +
    GR([mfs, humpty]) +
    GR([benar, inj, iv, tfx]) +
    GR([posisi, ukur, infeksi, fleb]) +
    ST([kom]);
}