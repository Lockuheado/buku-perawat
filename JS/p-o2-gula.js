/**
 * PANEL KEBUTUHAN OKSIGEN (2 Kalkulator Baru + Panduan Terapi O₂)
 * & PANEL GULA DARAH (7 Kalkulator + 8 Kartu Referensi Lengkap)
 */

function pOksigen() {
  const cFio2 = K({
    id: 'fio2',
    title: 'Estimasi FiO₂ & Kesesuaian Alat Oksigen',
    desc: 'Hitung perkiraan fraksi oksigen inspirasi (FiO₂) dan evaluasi kesesuaian target saturasi pasien.',
    presets: [
      { l: 'Kanul Nasal 3 Lpm', s: { alat: 'kanul', flow: 3, spo2: 96, target: 'normal' } },
      { l: 'Simple Mask 6 Lpm', s: { alat: 'simple', flow: 6, spo2: 95, target: 'normal' } },
      { l: 'NRM 12 Lpm (Gawat)', s: { alat: 'nrm', flow: 12, spo2: 88, target: 'normal' } },
      { l: 'PPOK Venturi 28%', s: { alat: 'venturi', flow: 4, spo2: 90, target: 'ppok' } }
    ],
    fields: [
      {
        k: 'alat',
        l: 'Jenis Alat Oksigen',
        o: [
          ['kanul', 'Nasal Kanul (1–6 L/menit)'],
          ['simple', 'Simple Face Mask (5–10 L/menit)'],
          ['rm', 'Rebreathing Mask / RM (6–10 L/menit)'],
          ['nrm', 'Non-Rebreathing Mask / NRM (10–15 L/menit)'],
          ['venturi', 'Venturi Mask (FiO₂ Terkontrol / PPOK)'],
          ['hfnc', 'HFNC / High Flow Nasal Cannula (20–60 Lpm)']
        ],
        v: 'kanul'
      },
      { k: 'flow', l: 'Kecepatan Aliran', u: 'L/menit', v: 3 },
      { k: 'spo2', l: 'Saturasi SpO₂ Pasien', u: '%', v: 96, opt: 1 },
      {
        k: 'target',
        l: 'Target Kondisi Pasien',
        o: [
          ['normal', 'Umum / Pasien Akut (Target 94–98%)'],
          ['ppok', 'PPOK / Retensi CO₂ (Target 88–92%)']
        ],
        v: 'normal'
      }
    ],
    formula: 'Nasal Kanul: FiO₂ (%) ≈ 20% + (4 × Laju Alir L/menit)\nTarget SpO₂ Umum: 94–98% · Target Pasien PPOK/COPD: 88–92%',
    run: v => {
      const r = F.fio2(v.alat, v.flow, v.spo2, v.target);
      if (!r) return null;
      return {
        rows: [
          rw('Estimasi FiO₂', r.estFio2, 1),
          rw('Klasifikasi Alat', r.tipeAlat),
          rw('Rentang Aliran Aman Alat', r.rentangFlow),
          rw('Evaluasi Target Saturasi', r.evalSpo2)
        ],
        kind: r.isBad ? 'bad' : '',
        msg: r.catatanAlat || 'Pantau laju pernapasan dan respons klinis pasien tiap 15–30 menit setelah titrasi aliran.'
      };
    }
  });

  const cTabung = K({
    id: 'tabung',
    title: 'Durasi Sisa Tabung Oksigen',
    desc: 'Hitung berapa lama oksigen bertahan sebelum habis saat transfer pasien atau rujukan ambulans.',
    presets: [
      { l: 'Tabung Transport E (1.500 psi @ 3 Lpm)', s: { tipe: 0.28, psi: 1500, flow: 3, safe: 200 } },
      { l: 'Tabung Kecil D (1.000 psi @ 4 Lpm)', s: { tipe: 0.16, psi: 1000, flow: 4, safe: 200 } },
      { l: 'Tabung Sedang M (1.800 psi @ 5 Lpm)', s: { tipe: 1.56, psi: 1800, flow: 5, safe: 200 } }
    ],
    fields: [
      {
        k: 'tipe',
        l: 'Ukuran Silinder Tabung',
        o: [
          [0.28, 'Tabung Transport Troli (Tipe E / ± 680 L)'],
          [0.16, 'Tabung Jinjing Kecil (Tipe D / ± 400 L)'],
          [1.56, 'Tabung Sedang (Tipe M / ± 3.000 L)'],
          [3.14, 'Tabung Besar Bangsal (Tipe G/H / ± 6.900 L)']
        ],
        v: 0.28
      },
      { k: 'psi', l: 'Tekanan di Manometer', u: 'psi', v: 1500 },
      { k: 'flow', l: 'Aliran ke Pasien', u: 'L/menit', v: 3 },
      { k: 'safe', l: 'Batas Tekanan Aman', u: 'psi', v: 200 }
    ],
    formula: 'Waktu (menit) = (Tekanan Manometer − Tekanan Aman) × Faktor Tabung ÷ Flow (Lpm)',
    run: v => {
      const r = F.tabung(v.tipe, v.psi, v.flow, v.safe);
      if (!r) return null;
      return {
        rows: [
          rw('Sisa Waktu Tabung', `${r.jam} Jam ${r.menit} Menit`, 1),
          rw('Sisa Gas Tersedia', `${nf(r.sisaLiter, 0)} Liter`),
          rw('Perkiraan Habis Pukul', r.habisJam)
        ],
        kind: r.isLow ? 'bad' : '',
        msg: r.isLow
          ? 'PERINGATAN: Sisa waktu di bawah 30 menit! Segera siapkan tabung cadangan sebelum memindahkan pasien.'
          : `Tekanan batas aman ${nf(v.safe, 0)} psi disisakan agar residu kotoran dasar tabung tidak masuk ke regulator.`
      };
    }
  });

  const panduanO2 = C('Panduan Lengkap Terapi Oksigen', `
    ${T(['Alat Terapi', 'Aliran Optimal', 'Estimasi FiO₂', 'Indikasi / Keterangan Klinis'], [
      ['Nasal Kanul', '1 – 6 Lpm', '24 – 44%', 'Pasien stabil napas spontan, distress pernapasan ringan.'],
      ['Simple Face Mask', '5 – 10 Lpm', '40 – 60%', 'Butuh FiO₂ sedang, minimal 5 Lpm cegah rebreathing CO₂.'],
      ['Rebreathing (RM)', '6 – 10 Lpm', '60 – 80%', 'Kantong reservoir harus mengembang minimal 2/3 bagian.'],
      ['Non-Rebreathing (NRM)', '10 – 15 Lpm', '80 – 95%+', 'Kegawatan akut, hipoksemia berat. Buka katup saat inhalasi.'],
      ['Venturi Mask', '2 – 15 Lpm', '24 – 50%', 'FiO₂ sangat presisi sesuai adaptor warna. Pilihan utama PPOK.'],
      ['HFNC', '20 – 60 Lpm', '21 – 100%', 'Gagal napas hipoksemik akut, memberi PEEP ringan & pelembap aktif.']
    ])}
    ${N('key', '<b>Target SpO₂ Klinis:</b> Pasien umum/akut target <b>94–98%</b>. Pasien risiko retensi CO₂ (PPOK, emfisema, obesitas hipoventilasi) target <b>88–92%</b> guna mencegah hilangnya dorongan napas hipoksik (<i>hypoxic drive</i>).')}
    ${N('warn', 'Jangan memberikan oksigen aliran tinggi tanpa titrasi pada pasien PPOK kronis karena berisiko memicu narkosis CO₂ dan henti napas.')}
  `);

  return PH('Kebutuhan Oksigen', 'Estimasi fraksi inspirasi FiO₂, durasi sisa tabung O₂, dan evaluasi titrasi saturasi.') +
    GR([cFio2, cTabung]) +
    ST([panduanO2]);
}

function pGula() {
  const d40 = K({
    id: 'd40',
    title: 'Volume dekstrosa untuk hipoglikemia',
    desc: 'Hitung volume dari gram glukosa yang diinstruksikan.',
    fields: [
      { k: 'g', l: 'Glukosa', u: 'gram', v: 10 },
      { k: 'pct', l: 'Cairan', o: [[40, 'Dekstrosa 40%'], [50, 'Dekstrosa 50%'], [20, 'Dekstrosa 20%'], [10, 'Dekstrosa 10%']], v: 40 }
    ],
    formula: 'mL = gram ÷ (konsentrasi % ÷ 100)',
    run: v => {
      const r = F.d40(v.g, +v.pct);
      if (r == null) return null;
      return {
        rows: [rw('Volume', nf(r, 1) + ' mL', 1)],
        msg: 'Contoh: 10 g dari D40% = 25 mL. Berikan bolus IV pelan sesuai instruksi lalu cek ulang gula darah 15 menit kemudian.'
      };
    }
  });

  const danak = K({
    id: 'dnak',
    title: 'Hipoglikemia anak dan neonatus (D10%)',
    desc: 'Bolus dekstrosa 10%, umumnya 2 mL/kg (0,2 g/kg).',
    fields: [
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 3 },
      { k: 'gk', l: 'Dosis', u: 'g/kg', v: 0.2 }
    ],
    formula: 'mL D10% = BB × g/kg ÷ 0,1',
    run: v => {
      if (!(v.bb > 0) || !(v.gk > 0)) return null;
      const g = v.bb * v.gk;
      return {
        rows: [
          rw('Glukosa', nf(g, 2) + ' g'),
          rw('Bolus D10%', nf(g / 0.1, 1) + ' mL', 1)
        ],
        msg: 'Setelah bolus, lanjutkan infus dekstrosa sesuai protokol dan cek gula darah 15 menit sesudahnya.'
      };
    }
  });

  const gir = K({
    id: 'gir',
    title: 'Glucose infusion rate (GIR)',
    desc: 'Laju pemberian glukosa untuk neonatus atau pasien dengan drip dekstrosa.',
    fields: [
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 3 },
      { k: 'pct', l: 'Dekstrosa', u: '%', v: 10 },
      { k: 'rate', l: 'Kecepatan infus', u: 'mL/jam', v: 6 },
      { k: 'tg', l: 'Target GIR', u: 'mg/kg/menit', v: 6 }
    ],
    formula: 'GIR = (mL/jam × % × 10) ÷ (BB × 60)',
    run: v => {
      const r = F.gir(v.rate, v.pct, v.bb, v.tg);
      if (!r) return null;
      return {
        rows: [
          rw('GIR saat ini', nf(r.g, 2) + ' mg/kg/menit', 1),
          rw('Kecepatan untuk target', nf(r.r, 1) + ' mL/jam')
        ]
      };
    }
  });

  const lab = K({
    id: 'labdm',
    title: 'Rumus krisis hiperglikemia',
    desc: 'Anion gap, natrium terkoreksi, dan osmolalitas. BUN = ureum ÷ 2,14.',
    fields: [
      { k: 'na', l: 'Natrium', u: 'mmol/L', v: 130 },
      { k: 'cl', l: 'Klorida', u: 'mmol/L', v: 96 },
      { k: 'hco3', l: 'Bikarbonat', u: 'mmol/L', v: 12 },
      { k: 'gd', l: 'Glukosa', u: 'mg/dL', v: 480 },
      { k: 'bun', l: 'BUN', u: 'mg/dL', v: 25 },
      { k: 'alb', l: 'Albumin (opsional)', u: 'g/dL', v: 4, opt: 1 }
    ],
    formula: 'AG = Na − (Cl + HCO₃) · Na terkoreksi = Na + 1,6 × (GD − 100) ÷ 100\nOsm efektif = 2 × Na + GD ÷ 18 · Osm total = + BUN ÷ 2,8',
    run: v => {
      const r = F.lab(v.na, v.cl, v.hco3, v.gd, v.bun, v.alb);
      const rows = [
        rw('Anion gap', nf(r.ag, 1) + ' mmol/L', 1),
        rw('Na terkoreksi (faktor 1,6)', nf(r.nac, 1)),
        rw('Na terkoreksi (faktor 2,4)', nf(r.nac2, 1)),
        rw('Osmolalitas efektif', nf(r.oe, 1) + ' mOsm/kg'),
        rw('Osmolalitas total', r.ot == null ? '–' : nf(r.ot, 1) + ' mOsm/kg')
      ];
      if (r.agc != null && v.alb > 0 && v.alb !== 4) {
        rows.splice(1, 0, rw('Anion gap dikoreksi albumin', nf(r.agc, 1)));
      }
      return {
        rows,
        msg: `Anion gap normal 8 sampai 12. Osm efektif di atas 300 atau total di atas 320 mendukung HHS. ${r.ag > 12 ? 'Anion gap meningkat: asidosis gap tinggi, pikirkan ketoasidosis.' : ''}`
      };
    }
  });

  const insd = K({
    id: 'insd',
    title: 'Insulin drip (KAD dan HHS)',
    desc: 'Kecepatan pompa untuk insulin reguler. Mulai insulin hanya setelah kalium dipastikan di atas 3,5 mmol/L.',
    fields: [
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 60 },
      { k: 'upk', l: 'Dosis', o: [[0.1, '0,1 U/kg/jam (KAD)'], [0.05, '0,05 U/kg/jam (HHS)']], v: 0.1 },
      { k: 'u', l: 'Insulin dalam larutan', u: 'unit', v: 50 },
      { k: 'vol', l: 'Volume total', u: 'mL', v: 50 }
    ],
    formula: 'unit/jam = U/kg/jam × BB · mL/jam = unit/jam ÷ (unit ÷ mL)',
    run: v => {
      const r = F.insdrip(v.bb, +v.upk, v.u, v.vol);
      if (!r) return null;
      return {
        rows: [
          rw('Atur pompa', nf(r.ml, 2) + ' mL/jam', 1),
          rw('Insulin', nf(r.uh, 1) + ' unit/jam')
        ],
        msg: 'Cek gula darah tiap jam. Saat gula darah di bawah 250 mg/dL tambahkan dekstrosa 5 sampai 10%, insulin tetap jalan sampai ketosis teratasi.'
      };
    }
  });

  const a1c = K({
    id: 'a1c',
    title: 'HbA1c ke rata-rata gula darah (eAG)',
    desc: 'Perkiraan rata-rata gula darah 2 sampai 3 bulan terakhir.',
    fields: [{ k: 'a', l: 'HbA1c', u: '%', v: 8 }],
    formula: 'eAG (mg/dL) = 28,7 × HbA1c − 46,7',
    run: v => {
      if (!(v.a > 0)) return null;
      const r = F.a1c(v.a);
      return {
        rows: [
          rw('Rata-rata glukosa', nf(r.mg, 0) + ' mg/dL', 1),
          rw('Dalam mmol/L', nf(r.mm, 1))
        ]
      };
    }
  });

  const ins = K({
    id: 'ins',
    title: 'Koreksi dan insulin makan (latihan)',
    desc: 'Aturan 1800 untuk insulin kerja cepat, 1500 untuk reguler. Untuk belajar. Dosis nyata ditetapkan dokter atau edukator diabetes.',
    fields: [
      { k: 'tdd', l: 'Total insulin harian', u: 'unit', v: 40 },
      { k: 'rule', l: 'Aturan', o: [[1800, '1800 (kerja cepat)'], [1500, '1500 (reguler)']], v: 1800 },
      { k: 'gd', l: 'Gula darah sekarang', u: 'mg/dL', v: 250 },
      { k: 'tg', l: 'Target', u: 'mg/dL', v: 120 },
      { k: 'cho', l: 'Karbohidrat makan', u: 'gram', v: 60, opt: 1 }
    ],
    formula: 'ISF = aturan ÷ TDD · rasio karbohidrat = 500 ÷ TDD\nkoreksi = (GD − target) ÷ ISF · makan = karbo ÷ rasio',
    run: v => {
      const r = F.ins(v.tdd, +v.rule, v.gd, v.tg, v.cho);
      if (!r) return null;
      return {
        rows: [
          rw('1 unit menurunkan', nf(r.isf, 0) + ' mg/dL'),
          rw('1 unit per karbohidrat', nf(r.icr, 0) + ' gram'),
          rw('Koreksi', nf(r.kor, 1) + ' unit'),
          rw('Insulin makan', nf(r.mk, 1) + ' unit'),
          rw('Total (latihan)', nf(r.tot, 1) + ' unit', 1)
        ],
        kind: 'bad',
        msg: 'Hasil latihan, bukan instruksi pemberian.'
      };
    }
  });

  const hipo = C('Hipoglikemia: kenali dan tangani', `
    ${T(['Tingkat', 'Kriteria'], [
      ['Level 1', 'Gula darah di bawah 70 dan ≥ 54 mg/dL'],
      ['Level 2', 'Di bawah 54 mg/dL'],
      ['Level 3', 'Perubahan status mental atau fisik yang butuh bantuan orang lain, berapa pun angkanya']
    ])}
    ${H4('Gejala')}
    ${UL([
      '<b>Adrenergik:</b> gemetar, keringat dingin, berdebar, lapar, cemas, pucat.',
      '<b>Neuroglikopenik:</b> bingung, pusing, bicara pelo, perilaku aneh, kejang, penurunan kesadaran.'
    ])}
    ${H4('Penanganan pasien sadar (aturan 15)')}
    ${OL([
      'Beri 15 sampai 20 g karbohidrat cepat serap: 3 sampai 4 sendok teh gula, 150 sampai 200 mL jus atau minuman manis, atau 3 sampai 4 tablet glukosa.',
      'Cek gula darah ulang <b>15 menit</b> kemudian.',
      'Bila masih di bawah 70 mg/dL, ulangi.',
      'Setelah normal, beri makanan selingan atau makan berikutnya bila jadwal masih lama.'
    ])}
    ${H4('Pasien tidak sadar atau tidak bisa menelan')}
    ${UL([
      'Jangan memasukkan makanan ke mulut. Amankan jalan napas.',
      'Pasang akses IV: dekstrosa IV <b>10 sampai 25 g</b> (mis. D40% 25 sampai 50 mL, atau D50%) bolus pelan 1 sampai 3 menit sesuai SPO.',
      'Tanpa akses IV: glukagon 1 mg IM atau SC bila tersedia.',
      'Cek gula darah 15 menit, ulangi bila perlu, lalu lanjutkan infus dekstrosa 5 sampai 10% dan pantau berkala.'
    ])}
    ${N('warn', 'Akarbosa: hipoglikemia harus diatasi dengan glukosa murni, bukan gula pasir. Cari penyebab: dosis insulin atau sulfonilurea, telat makan, aktivitas, gangguan ginjal.')}
  `, 'hipo');

  const hiper = C('KAD dan HHS: kriteria (konsensus 2024)', `
    ${T(['', 'KAD (ketoasidosis)', 'HHS'], [
      ['Glukosa', '≥ 200 mg/dL atau riwayat DM', '≥ 600 mg/dL'],
      ['Keton', 'BHB ≥ 3,0 mmol/L atau urin keton ≥ 2+', 'BHB < 3,0 mmol/L, urin keton ≤ 2+'],
      ['pH / bikarbonat', 'pH < 7,3 atau HCO₃ < 18', 'pH ≥ 7,3 dan HCO₃ ≥ 15'],
      ['Osmolalitas', 'Bervariasi', 'Efektif > 300 atau total > 320 mOsm/kg'],
      ['Insulin drip', '0,1 U/kg/jam', '0,05 U/kg/jam']
    ])}
    ${N('info', 'Dulu KAD memakai gula darah di atas 250. Konsensus ADA/EASD 2024 memakai 200 mg/dL. Kalau ada keton dan asidosis, KAD tetap dipikirkan walau gula darah tidak terlalu tinggi.')}
  `);

  const tataKad = C('Penatalaksanaan krisis hiperglikemia', `
    ${OL([
      '<b>Cairan:</b> NaCl 0,9% atau kristaloid seimbang 500 sampai 1.000 mL/jam selama 2 sampai 4 jam pertama bila tidak ada gagal jantung atau ginjal. Pada lansia dan gagal jantung atau ginjal pakai bolus lebih kecil (mis. 250 mL).',
      '<b>Kalium dulu:</b> bila K di bawah 3,5 mmol/L, beri K 10 mmol/jam dan tunda insulin sampai K di atas 3,5.',
      '<b>Insulin:</b> drip IV 0,1 U/kg/jam (KAD) atau 0,05 U/kg/jam (HHS).',
      '<b>Kalium rumatan:</b> mulai bila K turun di bawah 5,0, target 4 sampai 5 mmol/L.',
      '<b>Dekstrosa:</b> tambah D5 sampai D10% saat gula darah di bawah 250 mg/dL.',
      '<b>Pantau:</b> gula darah tiap jam, kalium saat awal, 2 jam setelah insulin, lalu tiap 4 jam.'
    ])}
    ${T(['Batas penurunan pada HHS', 'Nilai'], [
      ['Glukosa', 'tidak lebih cepat dari 90 sampai 120 mg/dL/jam'],
      ['Natrium', 'tidak lebih dari 10 mmol/L per 24 jam'],
      ['Osmolalitas', 'tidak lebih dari 3 sampai 8 mOsm/kg/jam']
    ])}
    ${N('tip', 'KAD dianggap teratasi bila keton di bawah 0,6 mmol/L dan pH ≥ 7,3 atau bikarbonat ≥ 18. Sambungkan insulin SC dan lanjutkan drip 1 sampai 2 jam setelah suntikan SC pertama.')}
  `);

  const insTab = C('Jenis insulin (kerja kurang lebih)', `
    ${T(['Golongan', 'Contoh', 'Mula kerja', 'Puncak', 'Lama'], [
      ['Kerja cepat', 'Aspart, lispro, glulisin', '10 sampai 20 menit', '1 sampai 3 jam', '3 sampai 5 jam'],
      ['Kerja pendek (reguler)', 'Actrapid, Humulin R', '30 sampai 60 menit', '2 sampai 4 jam', '5 sampai 8 jam'],
      ['Kerja menengah (NPH)', 'Insulatard, Humulin N', '1 sampai 2 jam', '4 sampai 12 jam', '12 sampai 18 jam'],
      ['Kerja panjang', 'Glargin, detemir', '1 sampai 2 jam', 'Hampir tanpa puncak', 'sekitar 24 jam'],
      ['Sangat panjang', 'Degludec', 'sekitar 1 jam', 'Tanpa puncak', 'lebih dari 42 jam'],
      ['Campuran 70/30', 'Mixtard, Novomix', 'sekitar 30 menit', 'Dua puncak', '10 sampai 16 jam']
    ])}
    ${N('key', 'Hanya insulin reguler dan kerja cepat yang boleh IV. Reguler jernih, NPH keruh: kalau dicampur dalam satu spuit, <b>jernih dulu, keruh kemudian</b>.')}
  `);

  const oad = C('Obat antidiabetik oral dan suntik non-insulin',
    T(['Golongan', 'Contoh', 'Pesan untuk perawat'], [
      ['Biguanid', 'Metformin', 'Beri bersama atau sesudah makan. Hindari bila eGFR di bawah 30. Tahan sebelum kontras iodium. Efek: mual, diare.'],
      ['Sulfonilurea', 'Glimepirid, glibenklamid, gliklazid', 'Risiko hipoglikemia utama, terutama lansia dan gangguan ginjal. Beri sebelum atau bersama makan.'],
      ['Glinid', 'Repaglinid, nateglinid', 'Beri 15 menit sebelum makan. Kalau tidak makan, jangan diberi.'],
      ['Tiazolidindion', 'Pioglitazon', 'Edema dan gagal jantung. Kontraindikasi pada gagal jantung.'],
      ['Penghambat α-glukosidase', 'Akarbosa', 'Diminum bersama suapan pertama. Kembung. Hipoglikemia pakai glukosa murni.'],
      ['DPP-4 inhibitor', 'Sitagliptin, vildagliptin, linagliptin', 'Risiko hipoglikemia rendah. Waspada nyeri perut hebat (pankreatitis).'],
      ['SGLT2 inhibitor', 'Dapagliflozin, empagliflozin', 'Infeksi genital dan saluran kemih, dehidrasi, ketoasidosis euglikemik. Tahan saat sakit berat, puasa, 3 hari sebelum operasi.'],
      ['GLP-1 RA (suntik)', 'Liraglutid, semaglutid, dulaglutid', 'Mual, muntah, nyeri perut. Suntik SC, bukan pengganti insulin.']
    ])
  );

  const diag = C('Diagnosis dan target (PERKENI)', `
    ${T(['Pemeriksaan', 'Normal', 'Prediabetes', 'Diabetes'], [
      ['Glukosa puasa', '70 sampai 99', '100 sampai 125', '≥ 126 mg/dL'],
      ['Glukosa 2 jam TTGO', '< 140', '140 sampai 199', '≥ 200 mg/dL'],
      ['Glukosa sewaktu', '–', '–', '≥ 200 + gejala klasik'],
      ['HbA1c', '< 5,7%', '5,7 sampai 6,4%', '≥ 6,5%']
    ])}
    ${T(['Target kendali', 'Nilai'], [
      ['HbA1c', '< 7% (individual)'],
      ['Glukosa puasa', '80 sampai 130 mg/dL'],
      ['Glukosa 2 jam sesudah makan', '< 180 mg/dL']
    ])}
    <p class="desc">Gejala klasik: poliuria, polidipsia, polifagia, berat badan turun tanpa sebab.</p>
  `);

  const suntik = C('Teknik penyuntikan insulin', UL([
    'Cek jenis, dosis, kadaluarsa. NPH keruh: gulung 10 kali dan balik 10 kali sampai rata, jangan dikocok.',
    'Pen: pasang jarum baru tiap suntik, lakukan <b>priming 2 unit</b>.',
    'Sudut 90° (jarum pen 4 sampai 6 mm), cubit kulit hanya bila sangat kurus.',
    'Tahan jarum di bawah kulit <b>10 detik</b> setelah tombol ditekan penuh. Jangan dimasase.',
    'Rotasi lokasi: perut (paling cepat serap), paha, lengan atas, bokong. Jaga jarak 2 cm dari titik sebelumnya.',
    'Simpan insulin belum dibuka di lemari es (2 sampai 8°C), yang sedang dipakai di suhu ruang sampai 28 hari.',
    'Insulin kerja cepat disuntik tepat sebelum atau saat makan, siapkan makanan dulu.'
  ]));

  const sick = C('Pesan edukasi pasien diabetes', UL([
    'Saat sakit tetap minum cukup, cek gula darah lebih sering, jangan menghentikan insulin basal tanpa saran dokter.',
    'Bawa gula atau permen ke mana pun. Ketahui gejala hipoglikemia.',
    'Perawatan kaki: periksa tiap hari, pakai alas kaki, jangan jalan telanjang kaki, potong kuku lurus.',
    'Hubungi tenaga kesehatan bila gula darah di atas 300 mg/dL berulang, muntah terus, napas cepat dalam, atau napas berbau buah.'
  ]));

  return PH('Gula darah: hipo dan hiperglikemia', 'Penanganan hipoglikemia, krisis hiperglikemia (KAD dan HHS), insulin, obat diabetes, dan kalkulatornya.') +
    GR([hipo, d40, danak, gir]) +
    GR([hiper, tataKad]) +
    GR([lab, insd]) +
    GR([insTab, oad]) +
    GR([diag, a1c]) +
    GR([ins, suntik]) +
    ST([sick]);
}