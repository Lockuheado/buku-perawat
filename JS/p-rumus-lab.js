/**
 * PANEL RUMUS KLINIS (9 Kalkulator + 2 Kartu Referensi Lengkap)
 * & PANEL LAB, VITAL, DAN SKORING (2 Kalkulator + 5 Kartu Referensi Lengkap)
 */

function pRumus() {
  const bmi = K({
    id: 'bmi',
    title: 'Indeks massa tubuh (IMT)',
    desc: 'Kategori memakai kriteria Asia-Pasifik.',
    fields: [
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 65 },
      { k: 'tb', l: 'Tinggi badan', u: 'cm', v: 160 }
    ],
    formula: 'IMT = BB (kg) ÷ TB² (m)',
    run: v => {
      const r = F.bmi(v.bb, v.tb);
      if (r == null) return null;
      const k = r < 18.5 ? 'Kurus' : r < 23 ? 'Normal' : r < 25 ? 'Berat badan lebih' : r < 30 ? 'Obesitas I' : 'Obesitas II';
      return {
        rows: [
          rw('IMT', nf(r, 1) + ' kg/m²', 1),
          rw('Kategori', k)
        ],
        msg: 'Asia-Pasifik: <18,5 kurus · 18,5–22,9 normal · 23–24,9 lebih · 25–29,9 obes I · ≥30 obes II.'
      };
    }
  });

  const bsa = K({
    id: 'bsa',
    title: 'Luas permukaan tubuh (Mosteller)',
    desc: 'Dipakai untuk dosis tertentu seperti kemoterapi.',
    fields: [
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 65 },
      { k: 'tb', l: 'Tinggi badan', u: 'cm', v: 160 }
    ],
    formula: 'LPT (m²) = √(TB cm × BB kg ÷ 3600)',
    run: v => {
      const r = F.bsa(v.bb, v.tb);
      if (r == null) return null;
      return { rows: [rw('LPT', nf(r, 2) + ' m²', 1)] };
    }
  });

  const map = K({
    id: 'map',
    title: 'Mean arterial pressure (MAP)',
    desc: 'Target MAP minimal 65 mmHg untuk perfusi organ.',
    fields: [
      { k: 's', l: 'Sistolik', u: 'mmHg', v: 90 },
      { k: 'd', l: 'Diastolik', u: 'mmHg', v: 60 }
    ],
    formula: 'MAP = (sistolik + 2 × diastolik) ÷ 3',
    run: v => {
      const r = F.map(v.s, v.d);
      if (!r) return null;
      return {
        rows: [
          rw('MAP', nf(r.map, 0) + ' mmHg', 1),
          rw('Tekanan nadi', nf(r.pp, 0) + ' mmHg')
        ],
        kind: r.map < 65 ? 'bad' : '',
        msg: r.map < 65 ? 'MAP di bawah 65: risiko hipoperfusi, lapor segera.' : 'Normal sekitar 70 sampai 100 mmHg.'
      };
    }
  });

  const crcl = K({
    id: 'crcl',
    title: 'Klirens kreatinin (Cockcroft-Gault)',
    desc: 'Perkiraan fungsi ginjal untuk penyesuaian dosis obat.',
    fields: [
      { k: 'u', l: 'Usia', u: 'tahun', v: 60 },
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 60 },
      { k: 'cr', l: 'Kreatinin serum', u: 'mg/dL', v: 1.2 },
      { k: 'w', l: 'Jenis kelamin', o: [[0, 'Laki-laki'], [1, 'Perempuan']], v: 0 }
    ],
    formula: 'CrCl = (140 − usia) × BB ÷ (72 × Cr) · perempuan × 0,85',
    run: v => {
      const r = F.crcl(v.u, v.bb, v.cr, +v.w === 1);
      if (r == null || r < 0) return null;
      return {
        rows: [rw('CrCl', nf(r, 0) + ' mL/menit', 1)],
        msg: 'Untuk dewasa. Penyesuaian dosis obat mengikuti rekomendasi apoteker atau dokter.'
      };
    }
  });

  const bal = K({
    id: 'bal',
    title: 'Balans cairan 24 jam (dewasa)',
    desc: 'Perkiraan insensible water loss (IWL) dan air metabolisme ikut dihitung.',
    fields: [
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 60 },
      { k: 't', l: 'Suhu', u: '°C', v: 38.5 },
      { k: 'oral', l: 'Minum + makan cair', u: 'mL', v: 1200 },
      { k: 'inf', l: 'Infus + obat IV', u: 'mL', v: 1500 },
      { k: 'ur', l: 'Urin', u: 'mL', v: 1400 },
      { k: 'ln', l: 'Muntah/drain/feses cair', u: 'mL', v: 200, opt: 1 }
    ],
    formula: 'IWL = 15 × BB + 200 × (suhu − 36,8) · air metabolisme = 5 × BB\nbalans = (masuk + air metabolisme) − (urin + lain + IWL)',
    run: v => {
      const r = F.balans(v.bb, v.t, v.oral, v.inf, v.ur, v.ln);
      if (!r) return null;
      return {
        rows: [
          rw('Balans cairan', (r.bal > 0 ? '+' : '') + nf(r.bal, 0) + ' mL', 1),
          rw('Total masuk', nf(r.inn, 0) + ' mL'),
          rw('Total keluar', nf(r.out, 0) + ' mL'),
          rw('IWL', nf(r.iwl, 0) + ' mL'),
          rw('Air metabolisme', nf(r.met, 0) + ' mL')
        ],
        msg: 'IWL anak: (30 − usia tahun) × BB per 24 jam. Hasil perkiraan, nilai bersama tanda klinis.'
      };
    }
  });

  const kal = K({
    id: 'kal',
    title: 'Kebutuhan energi (Mifflin-St Jeor)',
    desc: 'Perkiraan kebutuhan kalori harian dewasa.',
    fields: [
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 60 },
      { k: 'tb', l: 'Tinggi badan', u: 'cm', v: 165 },
      { k: 'u', l: 'Usia', u: 'tahun', v: 40 },
      { k: 'g', l: 'Jenis kelamin', o: [['L', 'Laki-laki'], ['P', 'Perempuan']], v: 'P' },
      { k: 'f', l: 'Aktivitas', o: [[1.2, 'Tirah baring'], [1.3, 'Ringan'], [1.5, 'Sedang']], v: 1.2 }
    ],
    formula: 'BMR laki-laki = 10×BB + 6,25×TB − 5×usia + 5\nBMR perempuan = 10×BB + 6,25×TB − 5×usia − 161',
    run: v => {
      const r = F.kal(v.bb, v.tb, v.u, v.g, +v.f);
      if (!r || !(r.bmr > 0)) return null;
      return {
        rows: [
          rw('Kebutuhan harian', nf(r.tot, 0) + ' kkal', 1),
          rw('BMR', nf(r.bmr, 0) + ' kkal')
        ],
        msg: 'Faktor stres (infeksi, luka bakar) ditentukan ahli gizi.'
      };
    }
  });

  const hpl = K({
    id: 'hpl',
    title: 'Hari perkiraan lahir (Naegele)',
    desc: 'Dari hari pertama haid terakhir (HPHT).',
    fields: [{ k: 'd', l: 'HPHT', t: 'date', v: '2026-08-01' }],
    formula: 'HPL = HPHT + 7 hari − 3 bulan + 1 tahun (untuk siklus 28 hari, kira-kira 280 hari)',
    run: v => {
      const r = F.hpl(v.d, Date.now());
      if (!r || isNaN(r.hpl.getTime())) return null;
      const s = r.hpl.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
      });
      return {
        rows: [
          rw('HPL', s, 1),
          rw('Usia kehamilan hari ini', r.days < 0 ? 'HPHT di masa depan' : `${r.w} minggu ${r.r} hari`)
        ]
      };
    }
  });

  const anak = K({
    id: 'anak',
    title: 'Perkiraan cepat anak (usia ≤ 12 tahun)',
    desc: 'Berat badan, ukuran pipa endotrakeal, dan batas hipotensi. Untuk bayi, isi desimal (0,5 = 6 bulan).',
    fields: [{ k: 'u', l: 'Usia', u: 'tahun', v: 4 }],
    formula: 'BB: bayi = bulan÷2 + 4 · 1–5 th = (usia+4)×2 · 6–12 th = usia×3 + 7\nETT: tanpa cuff = usia÷4 + 4 · dengan cuff = usia÷4 + 3,5 · kedalaman = ETT × 3 cm\nHipotensi sistolik: < 70 + 2 × usia (1–10 th)',
    run: v => {
      const r = F.anak(v.u);
      if (!r) return null;
      const rows = [
        rw('Perkiraan BB', nf(r.bb, 1) + ' kg', 1),
        rw('Hipotensi bila sistolik di bawah', nf(r.hipo, 0) + ' mmHg')
      ];
      if (r.unc != null) {
        rows.push(
          rw('ETT tanpa cuff', nf(r.unc, 1) + ' mm'),
          rw('ETT dengan cuff', nf(r.cuf, 1) + ' mm'),
          rw('Kedalaman di bibir', nf(r.dep, 0) + ' cm')
        );
      } else {
        rows.push(rw('ETT bayi', '3,0 sampai 3,5 mm'));
      }
      return {
        rows,
        msg: 'Hanya perkiraan saat tidak ada alat ukur. Gunakan pita Broselow atau timbangan bila tersedia.'
      };
    }
  });

  const prc = K({
    id: 'prc',
    title: 'Kebutuhan transfusi PRC',
    desc: 'Perkiraan volume untuk menaikkan hemoglobin.',
    fields: [
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 20 },
      { k: 'ha', l: 'Hb sekarang', u: 'g/dL', v: 6 },
      { k: 'ht', l: 'Hb target', u: 'g/dL', v: 10 }
    ],
    formula: 'PRC (mL) = 3 × BB × ΔHb · whole blood = 6 × BB × ΔHb\nPerkiraan kantong berdasarkan volume ±250 mL per kolf',
    run: v => {
      const r = F.prc(v.ht, v.ha, v.bb);
      if (!r) return null;
      return {
        rows: [
          rw('PRC', nf(r.prc, 0) + ' mL', 1),
          rw('Whole blood', nf(r.wb, 0) + ' mL'),
          rw('Perkiraan setara kantong (±250 mL)', nf(r.kantong, 1) + ' kantong')
        ],
        msg: `Target kenaikan ΔHb ${nf(r.dHb, 1)} g/dL. Jumlah dan kecepatan transfusi ditetapkan dokter. Satu kantong selesai maksimal 4 jam.`
      };
    }
  });

  const daftar = C('Daftar rumus satu halaman',
    T(['Kebutuhan', 'Rumus'], [
      ['Tetesan infus', '(V × faktor) ÷ menit'],
      ['Dosis obat', '(D ÷ H) × V'],
      ['mcg/kg/menit ke mL/jam', 'dosis × BB × 60 ÷ mcg per mL'],
      ['Pengenceran', 'C1V1 = C2V2'],
      ['MAP', '(S + 2D) ÷ 3'],
      ['Tekanan nadi', 'S − D'],
      ['IMT', 'BB ÷ TB² (m)'],
      ['Anion gap', 'Na − (Cl + HCO₃)'],
      ['Osmolalitas efektif', '2 × Na + GD ÷ 18'],
      ['Na terkoreksi', 'Na + 1,6 × (GD − 100) ÷ 100'],
      ['eAG', '28,7 × HbA1c − 46,7'],
      ['GIR', 'mL/jam × % × 10 ÷ (BB × 60)'],
      ['IWL dewasa', '15 × BB (+ 200 × (suhu − 36,8))'],
      ['IWL anak', '(30 − usia) × BB'],
      ['Naegele', 'HPHT + 7 hari − 3 bulan + 1 tahun'],
      ['Konversi suhu', '°F = °C × 9/5 + 32'],
      ['Glukosa', 'mmol/L = mg/dL ÷ 18']
    ]) +
    N('key', 'Rumus tersulit untuk diingat: <b>(D ÷ H) × V</b> dan <b>V × faktor ÷ menit</b>. Hafalkan dua ini dulu.')
  );

  const bakar = C('Luas luka bakar: aturan sembilan', `
    ${T(['Bagian', 'Dewasa', 'Anak (1 tahun)'], [
      ['Kepala dan leher', '9%', '18%'],
      ['Dada dan perut (depan)', '18%', '18%'],
      ['Punggung dan bokong', '18%', '18%'],
      ['Tiap lengan', '9%', '9%'],
      ['Tiap tungkai', '18%', '14%'],
      ['Genital', '1%', '–']
    ])}
    ${N('tip', 'Telapak tangan pasien beserta jari kira-kira 1% TBSA. Hitung hanya luka bakar derajat 2 dan 3.')}
  `);

  return PH('Rumus klinis', 'Kalkulator rumus yang paling sering dipakai di bangsal, IGD, dan ICU.') +
    GR([map, bmi, bsa, crcl, bal, kal, hpl, anak, prc]) +
    GR([daftar, bakar]);
}

function pLab() {
  const gcs = K({
    id: 'gcs',
    title: 'Glasgow Coma Scale',
    desc: 'Pilih respons terbaik pada tiap komponen.',
    fields: [
      { k: 'e', l: 'Mata (E)', o: [[4, '4 Spontan'], [3, '3 Terhadap suara'], [2, '2 Terhadap nyeri'], [1, '1 Tidak ada']], v: 4 },
      { k: 'v', l: 'Verbal (V)', o: [[5, '5 Orientasi baik'], [4, '4 Bingung'], [3, '3 Kata tidak tepat'], [2, '2 Suara tidak jelas'], [1, '1 Tidak ada']], v: 5 },
      { k: 'm', l: 'Motorik (M)', o: [[6, '6 Menuruti perintah'], [5, '5 Melokalisir nyeri'], [4, '4 Menarik'], [3, '3 Fleksi abnormal'], [2, '2 Ekstensi abnormal'], [1, '1 Tidak ada']], v: 6 }
    ],
    run: v => {
      const t = (+v.e) + (+v.v) + (+v.m);
      const k = t >= 14 ? 'Cedera ringan (14 sampai 15)' : t >= 9 ? 'Sedang (9 sampai 13)' : 'Berat (3 sampai 8)';
      return {
        rows: [
          rw('Skor GCS', `E${v.e} V${v.v} M${v.m} = ${t}`, 1),
          rw('Kategori', k)
        ],
        kind: t <= 8 ? 'bad' : '',
        msg: t <= 8 ? 'GCS 8 atau kurang: pikirkan proteksi jalan napas.' : ''
      };
    }
  });

  const news = K({
    id: 'news',
    title: 'NEWS2 (skor peringatan dini)',
    desc: 'Skala SpO₂ standar. Skor 5 atau lebih, atau satu parameter bernilai 3, butuh respons segera.',
    fields: [
      { k: 'rr', l: 'Napas', u: 'x/menit', v: 18 },
      { k: 'sp', l: 'SpO₂', u: '%', v: 96 },
      { k: 'o2', l: 'Oksigen', o: [[0, 'Udara ruangan'], [1, 'Oksigen tambahan']], v: 0 },
      { k: 'sbp', l: 'Sistolik', u: 'mmHg', v: 120 },
      { k: 'hr', l: 'Nadi', u: 'x/menit', v: 80 },
      { k: 'av', l: 'Kesadaran', o: [['A', 'Sadar penuh'], ['C', 'Bingung baru / V / P / U']], v: 'A' },
      { k: 't', l: 'Suhu', u: '°C', v: 37 }
    ],
    run: v => {
      const r = F.news(v.rr, v.sp, String(v.o2), v.sbp, v.hr, v.av, v.t);
      const lv = r.tot >= 7
        ? 'Risiko tinggi: respons emergensi'
        : r.tot >= 5
          ? 'Risiko menengah: tinjauan segera oleh dokter'
          : r.any3
            ? 'Rendah, tetapi ada parameter bernilai 3: tinjauan segera'
            : 'Risiko rendah: pemantauan rutin';
      return {
        rows: [
          rw('Skor NEWS2', String(r.tot), 1),
          rw('Interpretasi', lv)
        ],
        kind: r.tot >= 5 || r.any3 ? 'bad' : '',
        msg: `Skor per parameter: napas ${r.all[0]}, SpO₂ ${r.all[1]}, oksigen ${r.all[2]}, sistolik ${r.all[3]}, nadi ${r.all[4]}, kesadaran ${r.all[5]}, suhu ${r.all[6]}.`
      };
    }
  });

  const normal = C('Nilai normal laboratorium dewasa',
    T(['Parameter', 'Nilai normal'], [
      ['Hemoglobin', 'L 13 sampai 17 · P 12 sampai 15 g/dL'],
      ['Hematokrit', 'L 40 sampai 52 · P 36 sampai 46 %'],
      ['Leukosit', '4.000 sampai 11.000 /µL'],
      ['Trombosit', '150.000 sampai 400.000 /µL'],
      ['Glukosa puasa', '70 sampai 99 mg/dL'],
      ['HbA1c', '< 5,7 %'],
      ['Natrium', '135 sampai 145 mmol/L'],
      ['Kalium', '3,5 sampai 5,0 mmol/L'],
      ['Klorida', '98 sampai 107 mmol/L'],
      ['Kalsium total', '8,5 sampai 10,5 mg/dL'],
      ['Magnesium', '1,7 sampai 2,2 mg/dL'],
      ['Ureum / BUN', '10 sampai 50 / 7 sampai 20 mg/dL'],
      ['Kreatinin', 'L 0,7 sampai 1,3 · P 0,6 sampai 1,1 mg/dL'],
      ['Asam urat', 'L 3,4 sampai 7,0 · P 2,4 sampai 6,0 mg/dL'],
      ['SGOT / SGPT', '≤ 40 U/L'],
      ['Albumin', '3,5 sampai 5,0 g/dL'],
      ['Bilirubin total', '0,3 sampai 1,2 mg/dL'],
      ['Kolesterol total / TG', '< 200 / < 150 mg/dL'],
      ['PT / INR', '11 sampai 13,5 detik / 0,8 sampai 1,2'],
      ['aPTT', 'sekitar 25 sampai 35 detik (cek rentang lab)'],
      ['Laktat', '0,5 sampai 2,0 mmol/L'],
      ['D-dimer', '< 500 ng/mL']
    ]) +
    N('info', 'Rentang bisa berbeda tiap laboratorium dan metode. Pakai rentang rujukan di lembar hasil.')
  );

  const agd = C('Analisis gas darah', `
    ${T(['Parameter', 'Normal'], [
      ['pH', '7,35 sampai 7,45'],
      ['PaCO₂', '35 sampai 45 mmHg'],
      ['PaO₂', '80 sampai 100 mmHg'],
      ['HCO₃', '22 sampai 26 mmol/L'],
      ['Base excess', '−2 sampai +2'],
      ['SaO₂', '≥ 95%']
    ])}
    ${T(['Gangguan', 'pH', 'PaCO₂', 'HCO₃'], [
      ['Asidosis respiratorik', '↓', '↑', 'normal / ↑'],
      ['Asidosis metabolik', '↓', 'normal / ↓', '↓'],
      ['Alkalosis respiratorik', '↑', '↓', 'normal / ↓'],
      ['Alkalosis metabolik', '↑', 'normal / ↑', '↑']
    ])}
    ${N('key', '<b>ROME</b>: Respiratory Opposite (pH dan PaCO₂ berlawanan), Metabolic Equal (pH dan HCO₃ searah).')}
  `);

  const elek = C('Gangguan elektrolit: tanda khas',
    T(['Gangguan', 'Tanda utama'], [
      ['Hiponatremia (< 135)', 'Mual, sakit kepala, bingung, kejang. Koreksi pelan.'],
      ['Hipernatremia (> 145)', 'Haus, gelisah, kejang, kulit kering.'],
      ['Hipokalemia (< 3,5)', 'Lemas, kram, aritmia, gelombang U, T mendatar.'],
      ['Hiperkalemia (> 5,0)', 'Lemas, aritmia, T tinggi runcing, PR memanjang, QRS lebar.'],
      ['Hipokalsemia', 'Kesemutan, tetani, Chvostek dan Trousseau positif.'],
      ['Hipermagnesemia', 'Refleks tendon hilang, napas melambat, hipotensi.']
    ])
  );

  const vital = C('Tanda vital', `
    ${T(['Parameter', 'Dewasa normal'], [
      ['Tekanan darah', '< 120/80 mmHg (optimal)'],
      ['Nadi', '60 sampai 100 x/menit'],
      ['Napas', '12 sampai 20 x/menit'],
      ['Suhu', '36,5 sampai 37,5 °C'],
      ['SpO₂', '95 sampai 100% (PPOK target 88 sampai 92%)'],
      ['MAP', '≥ 65 mmHg']
    ])}
    ${T(['Usia anak', 'Nadi (x/menit)', 'Napas (x/menit)'], [
      ['Bayi baru lahir', '120 sampai 160', '30 sampai 60'],
      ['Bayi (1 sampai 12 bulan)', '100 sampai 160', '30 sampai 50'],
      ['Toddler (1 sampai 3 tahun)', '90 sampai 150', '24 sampai 40'],
      ['Prasekolah (3 sampai 5 tahun)', '80 sampai 140', '22 sampai 34'],
      ['Sekolah (6 sampai 12 tahun)', '70 sampai 120', '18 sampai 30'],
      ['Remaja (> 12 tahun)', '60 sampai 100', '12 sampai 20']
    ])}
    ${T(['Klasifikasi tekanan darah (PERHI 2019)', 'Sistolik / diastolik'], [
      ['Optimal', '< 120 dan < 80'],
      ['Normal', '120 sampai 129 dan/atau 80 sampai 84'],
      ['Normal tinggi', '130 sampai 139 dan/atau 85 sampai 89'],
      ['Hipertensi derajat 1', '140 sampai 159 dan/atau 90 sampai 99'],
      ['Hipertensi derajat 2', '160 sampai 179 dan/atau 100 sampai 109'],
      ['Hipertensi derajat 3', '≥ 180 dan/atau ≥ 110']
    ])}
    <p class="desc">Rentang anak adalah kisaran umum. Bandingkan dengan kondisi anak, tidak berdiri sendiri.</p>
  `);

  const skor = C('Skor penilaian keperawatan', `
    ${H4('Apgar (menit 1 dan 5), tiap komponen 0 sampai 2')}
    ${T(['Komponen', '0', '1', '2'], [
      ['Appearance (warna)', 'Biru/pucat', 'Tubuh merah muda, ujung biru', 'Merah muda seluruhnya'],
      ['Pulse (nadi)', 'Tidak ada', '< 100', '≥ 100'],
      ['Grimace (refleks)', 'Tidak ada', 'Meringis', 'Menangis/batuk'],
      ['Activity (tonus)', 'Lemas', 'Fleksi sedikit', 'Gerak aktif'],
      ['Respiration', 'Tidak ada', 'Lemah/tidak teratur', 'Menangis kuat']
    ])}
    <p class="desc">7 sampai 10 normal · 4 sampai 6 asfiksia sedang · 0 sampai 3 asfiksia berat.</p>

    ${H4('Skala nyeri NRS (0 sampai 10)')}
    ${T(['Skor', 'Kategori'], [
      ['0', 'Tidak nyeri'],
      ['1 sampai 3', 'Ringan'],
      ['4 sampai 6', 'Sedang'],
      ['7 sampai 10', 'Berat']
    ])}

    ${H4('Risiko dekubitus Braden (skor 6 sampai 23)')}
    ${T(['Skor', 'Risiko'], [
      ['≥ 19', 'Tidak berisiko'],
      ['15 sampai 18', 'Ringan'],
      ['13 sampai 14', 'Sedang'],
      ['10 sampai 12', 'Tinggi'],
      ['≤ 9', 'Sangat tinggi']
    ])}
    <p class="desc">Komponen: persepsi sensori, kelembapan, aktivitas, mobilitas, nutrisi, gesekan.</p>

    ${H4('Risiko jatuh Morse')}
    ${T(['Item', 'Skor'], [
      ['Riwayat jatuh dalam 3 bulan', '25'],
      ['Diagnosis sekunder', '15'],
      ['Alat bantu: kruk/tongkat/walker · furnitur', '15 · 30'],
      ['Terpasang infus/heparin lock', '20'],
      ['Gaya berjalan: lemah · terganggu', '10 · 20'],
      ['Status mental: lupa keterbatasan', '15']
    ])}
    <p class="desc">Umumnya 0 sampai 24 tidak berisiko · 25 sampai 44 rendah · ≥ 45 tinggi. Batas bisa berbeda di tiap RS.</p>
  `);

  return PH('Nilai normal, vital, dan skor', 'Nilai rujukan, interpretasi AGD, tanda vital dewasa dan anak, serta skor yang sering ditanyakan.') +
    GR([gcs, news]) +
    GR([normal, agd]) +
    GR([vital, elek]) +
    ST([skor]);
}