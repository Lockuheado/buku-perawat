/**
 * PANEL INFUS (6 Kalkulator + 5 Kartu Referensi)
 * & PANEL DOSIS OBAT (7 Kalkulator + 6 Kartu Referensi)
 */

function pInfus() {
  const c1 = K({
    id: 'tetes',
    title: 'Hitung tetesan infus',
    desc: 'Untuk dewasa dan anak. Pilih faktor tetes sesuai kemasan set infus.',
    fields: [
      { k: 'vol', l: 'Volume cairan', u: 'mL', v: 500 },
      { k: 'jam', l: 'Waktu', u: 'jam', v: 8 },
      { k: 'mnt', l: 'Tambahan', u: 'menit', v: 0 },
      { k: 'fk', l: 'Set infus', o: FK, v: 20 }
    ],
    formula: 'tpm = (volume mL × faktor tetes) ÷ waktu (menit)',
    run: v => {
      const fk = +v.fk;
      const r = F.tetes(v.vol, v.jam, v.mnt, fk);
      if (!r) return null;
      return {
        rows: [
          rw('Atur tetesan', nf(Math.round(r.g), 0) + ' tpm', 1),
          rw('Hasil tepat', nf(r.g, 2) + ' tetes/menit'),
          rw('1 tetes tiap', nf(r.dt, 1) + ' detik'),
          rw('Setara pompa', nf(r.mlj, 1) + ' mL/jam')
        ],
        msg: `${nf(v.vol, 2)} × ${fk} ÷ ${nf(r.t, 0)} menit = ${nf(r.g, 2)}, dibulatkan ${nf(Math.round(r.g), 0)} tpm. Hitung tetesan selama 1 menit penuh untuk memastikan.`
      };
    }
  });

  const c2 = K({
    id: 'lama',
    title: 'Infus habis jam berapa?',
    desc: 'Dari tetesan yang berjalan, hitung lama dan perkiraan jam selesai bila dimulai sekarang.',
    fields: [
      { k: 'vol', l: 'Volume', u: 'mL', v: 500 },
      { k: 'tpm', l: 'Tetesan', u: 'tpm', v: 28 },
      { k: 'fk', l: 'Set infus', o: FK, v: 20 }
    ],
    formula: 'menit = (volume × faktor tetes) ÷ tpm',
    run: v => {
      const fk = +v.fk;
      const r = F.lama(v.vol, fk, v.tpm);
      if (!r) return null;
      const fin = new Date(Date.now() + r.m * 60000).toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit'
      });
      return {
        rows: [
          rw('Lama infus', `${r.j} jam ${r.s} menit`, 1),
          rw('Selesai kira-kira pukul (jika mulai sekarang)', fin)
        ]
      };
    }
  });

  const c3 = K({
    id: 'rumatan',
    title: 'Cairan rumatan anak (Holliday-Segar)',
    desc: 'Kebutuhan cairan 24 jam dan per jam untuk anak. Dewasa memakai batas atas sekitar 2.400 mL/hari.',
    fields: [{ k: 'bb', l: 'Berat badan', u: 'kg', v: 12 }],
    formula: '10 kg pertama: 100 mL/kg · 10 kg kedua: +50 mL/kg · sisanya: +20 mL/kg (per 24 jam)\nPer jam (4-2-1): 4 mL/kg · 2 mL/kg · 1 mL/kg',
    run: v => {
      const r = F.hs(v.bb);
      if (!r) return null;
      return {
        rows: [
          rw('Per 24 jam', nf(r.day, 0) + ' mL', 1),
          rw('Per jam (rata-rata 24 jam)', nf(r.day / 24, 1) + ' mL/jam'),
          rw('Per jam (aturan 4-2-1)', nf(r.hr, 0) + ' mL/jam'),
          rw('Set mikro 60 tetes/mL', nf(Math.round(r.hr), 0) + ' tpm')
        ],
        msg: 'Rumatan dipakai bila anak tidak bisa minum. Pilihan jenis cairan mengikuti dokter dan kebijakan RS.'
      };
    }
  });

  const c4 = K({
    id: 'bolus',
    title: 'Bolus cairan anak (syok/dehidrasi berat)',
    desc: 'Bolus kristaloid cepat, lalu nilai ulang tanda vital dan perfusi sebelum mengulang.',
    fields: [
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 15 },
      { k: 'mk', l: 'Volume per kg', u: 'mL/kg', v: 20 }
    ],
    formula: 'bolus = mL/kg × berat badan',
    run: v => {
      if (!(v.bb > 0) || !(v.mk > 0)) return null;
      return {
        rows: [
          rw('Volume satu bolus', nf(v.bb * v.mk, 0) + ' mL', 1),
          rw('Tiga bolus (60 mL/kg)', nf(v.bb * 60, 0) + ' mL')
        ],
        msg: 'Syok anak umumnya 20 mL/kg dalam 5 sampai 20 menit, diulang sesuai respons. Hentikan bila ada tanda kelebihan cairan (ronki, hepatomegali, sesak).'
      };
    }
  });

  const c5 = K({
    id: 'rehid',
    title: 'Rehidrasi diare anak (rencana WHO)',
    desc: 'Rencana B (ORS) untuk dehidrasi ringan-sedang, rencana C (infus RL) untuk dehidrasi berat.',
    fields: [
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 10 },
      { k: 'tua', l: 'Usia', o: [['bayi', 'Di bawah 12 bulan'], ['anak', '12 bulan atau lebih']], v: 'bayi' },
      { k: 'lv', l: 'Derajat', o: [['B', 'Ringan-sedang (ORS)'], ['C', 'Berat (infus RL)']], v: 'B' }
    ],
    run: v => {
      const r = F.rehid(v.bb, v.tua, v.lv);
      if (!r) return null;
      if (r.b) {
        return {
          rows: [
            rw('ORS dalam 3 jam', nf(r.tot, 0) + ' mL', 1),
            rw('Rata-rata', nf(r.r, 0) + ' mL/jam')
          ],
          msg: 'ORS 75 mL/kg dalam 3 jam, beri sedikit-sedikit. Nilai ulang setelah 3 jam. Tambah zinc dan lanjutkan ASI atau makan.'
        };
      }
      return {
        rows: [
          rw('Tahap 1', `${nf(r.a, 0)} mL dalam ${nf(r.t1 * 60, 0)} menit`, 1),
          rw('Kecepatan tahap 1', nf(r.r1, 0) + ' mL/jam'),
          rw('Tahap 2', `${nf(r.b2, 0)} mL dalam ${nf(r.t2, 1)} jam`),
          rw('Kecepatan tahap 2', nf(r.r2, 0) + ' mL/jam'),
          rw('Total RL', nf(r.tot, 0) + ' mL (100 mL/kg)')
        ],
        msg: 'Ringer laktat 100 mL/kg: 30 mL/kg dulu, lalu 70 mL/kg. Nilai ulang tiap 1 sampai 2 jam dan mulai ORS begitu anak bisa minum.'
      };
    }
  });

  const c6 = K({
    id: 'bakar',
    title: 'Cairan luka bakar (Parkland/Baxter)',
    desc: 'Setengah volume diberikan dalam 8 jam pertama sejak waktu luka bakar, setengah sisanya dalam 16 jam berikutnya. Titrasi dengan urin.',
    fields: [
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 60 },
      { k: 'p', l: 'Luas luka bakar', u: '% TBSA', v: 30 },
      { k: 'f', l: 'Faktor', o: [[4, '4 mL (Parkland/Baxter)'], [2, '2 mL (awal ATLS dewasa)'], [3, '3 mL (anak, + rumatan)']], v: 4 }
    ],
    formula: 'total 24 jam = faktor × BB × %TBSA',
    run: v => {
      const r = F.bakar(v.bb, v.p, +v.f);
      if (!r) return null;
      return {
        rows: [
          rw('Total 24 jam', nf(r.tot, 0) + ' mL', 1),
          rw('8 jam pertama', nf(r.h8, 0) + ' mL'),
          rw('Kecepatan 8 jam pertama', nf(r.r8, 0) + ' mL/jam'),
          rw('16 jam berikutnya', nf(r.h8, 0) + ' mL'),
          rw('Kecepatan 16 jam berikutnya', nf(r.r16, 0) + ' mL/jam')
        ],
        msg: 'Target urin: dewasa 0,5 mL/kg/jam (30 sampai 50 mL/jam), anak 1 mL/kg/jam. Naikkan atau turunkan kecepatan 20 persen sesuai urin.'
      };
    }
  });

  const rumus = C('Rumus tetesan dan pintasan cepat', `
    ${FM('tpm = (V × faktor tetes) ÷ (jam × 60)')}
    ${T(['Set infus', 'Faktor', 'Pintasan'], [
      ['Makro', '10, 15 atau 20 tetes/mL (baca kemasan)', '–'],
      ['Makro 20', '20', 'tpm = mL/jam ÷ 3'],
      ['Makro 15', '15', 'tpm = mL/jam ÷ 4'],
      ['Makro 10', '10', 'tpm = mL/jam ÷ 6'],
      ['Mikro (set anak)', '60', 'tpm = mL/jam']
    ])}
    ${N('tip', 'Contoh: RL 500 mL habis 6 jam, set makro 20. 500 × 20 ÷ 360 menit = 27,8, atur <b>28 tpm</b>. Cek cepat: 83 mL/jam ÷ 3 = 28.')}
    ${N('key', 'Mikro = tetesan sama dengan mL/jam. Makro 20 = mL/jam dibagi 3.')}
    ${N('warn', 'Faktor tetes berbeda tiap merek. Selalu baca kemasan set infus. Set transfusi biasanya 10 sampai 15 tetes/mL.')}
  `);

  const tab = C('Tabel tetesan cepat (tpm)', `
    ${H4('Set makro 20 tetes/mL')}${tpmTable(20)}
    ${H4('Set mikro 60 tetes/mL')}${tpmTable(60)}
    <p class="desc">Untuk makro 15 kalikan hasil makro 20 dengan 0,75. Untuk makro 10 kalikan dengan 0,5.</p>
  `);

  const cairan = C('Kebutuhan cairan dan urin menurut usia', `
    ${T(['Kelompok', 'Cairan rumatan', 'Urin normal'], [
      ['Dewasa', '25 sampai 30 mL/kg/hari', '0,5 sampai 1 mL/kg/jam'],
      ['Anak (10 sampai 20 kg)', '1.000 mL + 50 mL/kg di atas 10 kg', '1 sampai 2 mL/kg/jam'],
      ['Bayi', '100 mL/kg/hari (10 kg pertama)', '2 mL/kg/jam'],
      ['Neonatus aterm, hari 1', '60 sampai 80 mL/kg/hari', '1 sampai 3 mL/kg/jam']
    ])}
    ${T(['Neonatus aterm sehat', 'mL/kg/hari'], [
      ['Hari 1', '60 sampai 80'],
      ['Hari 2', '80 sampai 100'],
      ['Hari 3', '100 sampai 120'],
      ['Hari 4', '120 sampai 150'],
      ['Hari 5 dan seterusnya', '150 (hingga sekitar 180)']
    ])}
    ${N('info', 'BBLR dan prematur mengikuti protokol NICU. Oliguria: dewasa di bawah 0,5 mL/kg/jam, anak di bawah 1 mL/kg/jam.')}
  `);

  const jenis = C('Jenis cairan infus', `
    ${T(['Cairan', 'Osmolaritas (mOsm/L)', 'Golongan', 'Catatan'], [
      ['NaCl 0,9%', '308', 'Isotonik', 'Resusitasi, KAD, transfusi'],
      ['Ringer laktat', '273', 'Isotonik', 'Kristaloid seimbang, luka bakar'],
      ['Dekstrosa 5%', '252', 'Isotonik (di botol)', 'Menjadi hipotonik setelah gula dimetabolisme'],
      ['NaCl 0,45%', '154', 'Hipotonik', 'Dehidrasi hipertonik, pantau Na'],
      ['D5 + NaCl 0,45%', '406', 'Hipertonik ringan', 'Rumatan'],
      ['D5 + NaCl 0,9%', '560', 'Hipertonik', 'Rumatan'],
      ['Dekstrosa 10%', '505', 'Hipertonik', 'Hipoglikemia, neonatus'],
      ['NaCl 3%', '1.027', 'Hipertonik', 'Hiponatremia berat, hati-hati']
    ])}
    ${N('warn', 'Cairan hipertonik pekat (NaCl 3%, KCl, D40) hanya dengan instruksi jelas dan pemantauan ketat.')}
  `);

  const tipsInfus = C('Checklist memulai infus', UL([
    'Cek instruksi: jenis, volume, kecepatan, lama. Cocokkan identitas pasien dengan dua penanda.',
    'Periksa kantong: nama cairan, kadaluarsa, kejernihan, kebocoran.',
    'Buang udara dari selang sebelum disambung. Pasang label tanggal, jam, tetesan.',
    'Hitung tetesan 1 menit penuh, evaluasi tiap jam.',
    'Cek lokasi tusukan: bengkak, merah, nyeri, dingin (infiltrasi atau flebitis).',
    'Jangan mempercepat infus yang tertinggal tanpa instruksi, terutama pada anak, lansia, dan gagal jantung atau ginjal.'
  ]));

  return PH('Infus dan tetesan', 'Hitung tetesan makro dan mikro, lama infus, cairan rumatan anak, dehidrasi, dan luka bakar.') +
    GR([c1, c2]) +
    GR([c3, c4, c5, c6]) +
    GR([rumus, tab]) +
    GR([cairan, jenis]) +
    ST([tipsInfus]);
}

function pDosis() {
  const dasar = K({
    id: 'dasar',
    title: 'Dosis dan volume obat',
    desc: 'Rumus dasar. Untuk tablet isi volume sediaan 1, hasilnya jumlah tablet.',
    fields: [
      { k: 'D', l: 'Dosis diminta', u: 'mg', v: 125 },
      { k: 'H', l: 'Tersedia', u: 'mg', v: 250 },
      { k: 'V', l: 'Dalam volume', u: 'mL / tablet', v: 5 }
    ],
    formula: 'jumlah = (D ÷ H) × V   (D dosis diminta, H dosis tersedia, V volume sediaan)',
    run: v => {
      const r = F.dosis(v.D, v.H, v.V);
      if (r == null) return null;
      return {
        rows: [
          rw('Berikan', nf(r, 2), 1),
          rw('Bila V = mL', nf(r, 2) + ' mL'),
          rw('Bila V = 1 tablet', nf(r, 2) + ' tablet')
        ],
        msg: `(${nf(v.D, 3)} ÷ ${nf(v.H, 3)}) × ${nf(v.V, 3)} = ${nf(r, 3)}. Satuan D dan H harus sama. Volume kecil di bawah 1 mL ambil dengan spuit 1 mL.`
      };
    }
  });

  const mgkg = K({
    id: 'mgkg',
    title: 'Dosis menurut berat badan',
    desc: 'Isi dosis dari instruksi (mg/kg) dan konsentrasi sediaan. Contoh sirup 120 mg/5 mL berarti 24 mg/mL.',
    fields: [
      { k: 'mk', l: 'Dosis', u: 'mg/kg', v: 10 },
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 15 },
      { k: 'jenis', l: 'Dosis itu per', o: [['kali', 'Sekali pemberian'], ['hari', 'Sehari (dibagi)']], v: 'kali' },
      { k: 'fr', l: 'Frekuensi', u: 'kali/hari', v: 4 },
      { k: 'conc', l: 'Konsentrasi', u: 'mg/mL', v: 24 }
    ],
    formula: 'sekali = mg/kg × BB (atau ÷ frekuensi bila per hari) · mL = sekali ÷ konsentrasi',
    run: v => {
      const r = F.mgkg(v.mk, v.bb, v.jenis, v.fr, v.conc);
      if (!r) return null;
      return {
        rows: [
          rw('Sekali pemberian', nf(r.kali, 1) + ' mg', 1),
          rw('Volume sekali pemberian', nf(r.ml, 2) + ' mL'),
          rw('Setara sendok takar 5 mL', nf(r.ml / 5, 2) + ' sdt'),
          rw('Total per hari', nf(r.hari, 1) + ' mg')
        ],
        msg: 'Bandingkan total per hari dengan dosis maksimum di formularium atau leaflet sebelum memberikan.'
      };
    }
  });

  const enc = K({
    id: 'enc',
    title: 'Pengenceran (C1 × V1 = C2 × V2)',
    desc: 'Berapa larutan pekat yang diambil, dan berapa pelarutnya.',
    fields: [
      { k: 'c1', l: 'Konsentrasi awal', u: '%', v: 40 },
      { k: 'c2', l: 'Konsentrasi akhir', u: '%', v: 10 },
      { k: 'v2', l: 'Volume akhir', u: 'mL', v: 100 }
    ],
    formula: 'V1 = (C2 × V2) ÷ C1 · pelarut = V2 − V1',
    run: v => {
      const r = F.enc(v.c1, v.c2, v.v2);
      if (!r) return null;
      return {
        rows: [
          rw('Ambil larutan pekat', nf(r.v1, 2) + ' mL', 1),
          rw('Tambah pelarut', nf(r.p, 2) + ' mL')
        ],
        msg: 'Konsentrasi akhir harus lebih kecil dari konsentrasi awal.'
      };
    }
  });

  const konsen = K({
    id: 'konsen',
    title: 'Persen ke mg/mL dan rasio',
    desc: 'Sediaan tertulis dalam persen atau rasio, misalnya adrenalin 1:1000.',
    fields: [{ k: 'p', l: 'Konsentrasi', u: '%', v: 0.1 }],
    formula: '1% = 10 mg/mL · rasio 1:N berarti 1 g dalam N mL',
    run: v => {
      if (!(v.p > 0)) return null;
      return {
        rows: [
          rw('Setara', nf(v.p * 10, 3) + ' mg/mL', 1),
          rw('Setara', nf(v.p * 10000, 1) + ' mcg/mL'),
          rw('Rasio', `1 : ${nf(100 / v.p, 0)}`)
        ],
        msg: 'Contoh: 0,1% = 1 mg/mL = 1:1.000. Rasio 1:10.000 = 0,1 mg/mL.'
      };
    }
  });

  const PRE = [
    { l: 'Dopamin 200 mg/50 mL', s: { mode: 'mcgkgmin', d: 5, amt: 200, vol: 50 } },
    { l: 'Dobutamin 250 mg/50 mL', s: { mode: 'mcgkgmin', d: 5, amt: 250, vol: 50 } },
    { l: 'Norepinefrin 4 mg/50 mL', s: { mode: 'mcgkgmin', d: 0.1, amt: 4, vol: 50 } },
    { l: 'Nitrogliserin 50 mg/50 mL', s: { mode: 'mcgmin', d: 10, amt: 50, vol: 50 } },
    { l: 'Heparin 25.000 U/250 mL', s: { mode: 'ujam', d: 1000, amt: 25000, vol: 250 } }
  ];

  const drip = K({
    id: 'drip',
    title: 'Obat drip: dosis ke mL/jam',
    desc: 'Hitung kecepatan syringe pump atau infus pump. Tombol di bawah hanya mengisi contoh pengenceran umum, bukan instruksi.',
    presets: PRE,
    fields: [
      { k: 'mode', l: 'Satuan dosis', o: [['mcgkgmin', 'mcg/kg/menit'], ['mcgmin', 'mcg/menit'], ['mgjam', 'mg/jam'], ['mgkgjam', 'mg/kg/jam'], ['ujam', 'unit/jam']], v: 'mcgkgmin' },
      { k: 'd', l: 'Dosis diminta', v: 5 },
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 60 },
      { k: 'amt', l: 'Obat dalam larutan', u: 'mg (unit bila unit/jam)', v: 200 },
      { k: 'vol', l: 'Volume total', u: 'mL', v: 50 }
    ],
    formula: 'mL/jam = dosis per jam ÷ konsentrasi per mL\nmcg/kg/menit: dosis × BB × 60 ÷ konsentrasi (mcg/mL)',
    run: v => {
      const r = F.drip(v.mode, v.d, v.bb, v.amt, v.vol);
      if (!r) return null;
      const mcg = v.mode === 'ujam' ? `${nf(r.c, 2)} unit/mL` : `${nf(r.c * 1000, 1)} mcg/mL`;
      return {
        rows: [
          rw('Atur pompa', nf(r.rate, 2) + ' mL/jam', 1),
          rw('Konsentrasi larutan', mcg)
        ],
        msg: 'Contoh: dopamin 200 mg/50 mL = 4.000 mcg/mL. 5 mcg/kg/menit × 60 kg × 60 ÷ 4.000 = 4,5 mL/jam. Obat berisiko tinggi wajib double check dengan perawat lain.'
      };
    }
  });

  const pompa = K({
    id: 'pompa',
    title: 'Dari kecepatan pompa ke dosis',
    desc: 'Cek dosis yang sedang berjalan dari angka di pompa.',
    fields: [
      { k: 'rate', l: 'Kecepatan pompa', u: 'mL/jam', v: 4.5 },
      { k: 'bb', l: 'Berat badan', u: 'kg', v: 60 },
      { k: 'amt', l: 'Obat dalam larutan', u: 'mg', v: 200 },
      { k: 'vol', l: 'Volume total', u: 'mL', v: 50 }
    ],
    formula: 'mcg/kg/menit = mL/jam × (mg × 1000 ÷ mL) ÷ 60 ÷ BB',
    run: v => {
      const r = F.pompa(v.rate, v.bb, v.amt, v.vol);
      if (!r) return null;
      return {
        rows: [
          rw('Dosis berjalan', nf(r.mcgkgmin, 3) + ' mcg/kg/menit', 1),
          rw('Dosis', nf(r.mcgmin, 1) + ' mcg/menit'),
          rw('Dosis', nf(r.mgj, 2) + ' mg/jam')
        ]
      };
    }
  });

  const KV = [
    ['g-mg', 'g → mg'],
    ['mg-g', 'mg → g'],
    ['mg-mcg', 'mg → mcg'],
    ['mcg-mg', 'mcg → mg'],
    ['kg-lb', 'kg → lb'],
    ['lb-kg', 'lb → kg'],
    ['c-f', '°C → °F'],
    ['f-c', '°F → °C'],
    ['gl-mmol', 'Glukosa mg/dL → mmol/L'],
    ['mmol-gl', 'Glukosa mmol/L → mg/dL'],
    ['sdt-ml', 'Sendok teh → mL'],
    ['ml-sdt', 'mL → sendok teh'],
    ['sdm-ml', 'Sendok makan → mL'],
    ['ml-sdm', 'mL → sendok makan']
  ];

  const konv = K({
    id: 'konv',
    title: 'Konversi cepat satuan',
    desc: 'Pilih jenis konversi, isi angkanya.',
    fields: [
      { k: 'x', l: 'Angka', v: 2.5 },
      { k: 'k', l: 'Konversi', o: KV, v: 'g-mg' }
    ],
    run: v => {
      const r = F.konv(v.k, v.x);
      if (r == null) return null;
      const lbl = KV.find(o => o[0] === v.k)?.[1] || 'Hasil';
      return { rows: [rw(lbl, nf(r, 3), 1)] };
    }
  });

  const ukuran = C('Satuan dan konversi yang wajib hafal',
    T(['Satuan', 'Setara'], [
      ['1 g', '1.000 mg'],
      ['1 mg', '1.000 mcg (µg)'],
      ['1 kg', '1.000 g · 2,2 lb'],
      ['1 L', '1.000 mL (1 mL = 1 cc)'],
      ['1 sendok teh', '5 mL'],
      ['1 sendok makan', '15 mL (3 sendok teh)'],
      ['1 ons cairan', '30 mL'],
      ['1 mL makro 20', '20 tetes'],
      ['1 mL mikro', '60 tetes'],
      ['1 mEq KCl 7,46%', '1 mL']
    ]) +
    N('warn', 'Kesalahan paling sering: mg dengan mcg dan titik desimal. Tulis angka 0,5 mg (bukan .5) dan 5 mg (bukan 5,0).')
  );

  const sediaan = C('Konsentrasi sediaan yang sering dipakai',
    T(['Sediaan', 'Konsentrasi'], [
      ['Adrenalin 1:1.000', '1 mg/mL'],
      ['Adrenalin 1:10.000', '0,1 mg/mL'],
      ['Atropin sulfat', '0,25 mg/mL'],
      ['Furosemid', '10 mg/mL (20 mg/2 mL)'],
      ['Diazepam', '5 mg/mL (10 mg/2 mL)'],
      ['Ondansetron', '2 mg/mL (4 mg/2 mL)'],
      ['Ranitidin', '25 mg/mL (50 mg/2 mL)'],
      ['Metoklopramid', '5 mg/mL (10 mg/2 mL)'],
      ['Ketorolac', '30 mg/mL'],
      ['Lidokain 2%', '20 mg/mL'],
      ['Heparin', '5.000 unit/mL'],
      ['Insulin U-100', '100 unit/mL'],
      ['Dekstrosa 40%', '0,4 g/mL (25 mL = 10 g)'],
      ['Dekstrosa 10%', '0,1 g/mL'],
      ['MgSO₄ 20% / 40%', '200 mg/mL / 400 mg/mL'],
      ['Kalsium glukonas 10%', '100 mg/mL (10 mL = 1 g)'],
      ['KCl 7,46% dan NaHCO₃ 8,4%', '1 mEq/mL']
    ]) +
    N('info', 'Konsentrasi bisa berbeda antar merek dan negara. Konsentrasi di label obat yang menentukan.')
  );

  const kisaran = C('Kisaran dosis infus kontinu (rujukan umum)',
    T(['Obat', 'Kisaran lazim', 'Catatan'], [
      ['Dopamin', '2 sampai 20 mcg/kg/menit', 'Dosis tinggi lebih vasokonstriktif'],
      ['Dobutamin', '2 sampai 20 mcg/kg/menit', 'Inotropik, pantau aritmia'],
      ['Norepinefrin', 'Mulai 0,05 sampai 0,1 mcg/kg/menit, titrasi', 'Target MAP ≥ 65 mmHg, jalur sentral'],
      ['Epinefrin', '0,01 sampai 0,5 mcg/kg/menit', 'Titrasi ketat'],
      ['Nitrogliserin', 'Mulai 5 sampai 10 mcg/menit, naik bertahap', 'Pantau tekanan darah'],
      ['Heparin (VTE)', 'Bolus 80 U/kg lalu 18 U/kg/jam', 'Sesuaikan dengan aPTT per protokol'],
      ['Insulin drip KAD', '0,1 U/kg/jam', 'Lihat tab Gula Darah']
    ]) +
    N('warn', 'Tabel ini referensi belajar, bukan instruksi. Dosis tiap pasien ditetapkan dokter dan protokol RS.')
  );

  const anak = C('Kisaran dosis anak yang sering ditanyakan',
    T(['Obat', 'Dosis anak', 'Catatan'], [
      ['Parasetamol oral', '10 sampai 15 mg/kg/kali, tiap 4 sampai 6 jam', 'Maks 60 mg/kg/hari'],
      ['Ibuprofen oral', '5 sampai 10 mg/kg/kali, tiap 6 sampai 8 jam', 'Maks 40 mg/kg/hari, hindari bila dehidrasi'],
      ['Amoksisilin oral', '25 sampai 50 mg/kg/hari dibagi 3 dosis', 'Infeksi berat hingga 90 mg/kg/hari sesuai dokter'],
      ['Zinc (diare)', '10 mg/hari (di bawah 6 bulan), 20 mg/hari (6 bulan ke atas)', 'Selama 10 hari'],
      ['Diazepam rektal', '5 mg (BB di bawah 10 kg), 10 mg (BB 10 kg ke atas)', 'Kejang, ulangi sesuai protokol'],
      ['Diazepam IV', '0,2 sampai 0,5 mg/kg, maks 10 mg/dosis', 'Pelan, siapkan bantuan napas']
    ]) +
    N('warn', 'Selalu cek dosis maksimum di formularium dan tanyakan ke apoteker bila ragu. Jangan membulatkan ke atas untuk anak.')
  );

  const hal = C('Obat risiko tinggi (high alert) dan LASA', UL([
    '<b>High alert:</b> insulin, heparin, kalium klorida pekat, NaCl 3%, MgSO₄, opioid, obat drip vasoaktif, kemoterapi, sedatif.',
    'Wajib <b>double check</b> oleh dua perawat: obat, dosis, pengenceran, kecepatan pompa.',
    'KCl pekat <b>tidak boleh bolus</b>. Encerkan dan berikan lewat pompa, perifer umumnya maks 10 mEq/jam.',
    '<b>LASA</b> (look alike sound alike): beri label berbeda, simpan terpisah, gunakan tall man lettering (mis. hydrOXYzine dan hydrALAZINE).',
    'Insulin ditulis dalam <b>unit</b>, jangan disingkat U atau IU, pakai spuit insulin.',
    'Jangan menyuntikkan obat yang tidak berlabel atau tidak Anda siapkan sendiri.'
  ]));

  const contoh = C('Latihan soal singkat', `
    ${H4('Soal 1')}<p>Dokter meminta amoksisilin 500 mg. Tersedia sirup 250 mg/5 mL. Berapa mL?</p>${FM('(500 ÷ 250) × 5 = 10 mL')}
    ${H4('Soal 2')}<p>Anak 18 kg, parasetamol 10 mg/kg/kali, sirup 120 mg/5 mL (24 mg/mL). Berapa mL tiap pemberian?</p>${FM('10 × 18 = 180 mg · 180 ÷ 24 = 7,5 mL')}
    ${H4('Soal 3')}<p>Furosemid 40 mg IV. Tersedia 20 mg/2 mL. Berapa mL?</p>${FM('(40 ÷ 20) × 2 = 4 mL')}
  `);

  return PH('Dosis obat', 'Rumus dasar, dosis per berat badan, pengenceran, obat drip, dan konversi satuan.') +
    GR([dasar, mgkg, enc, konsen, drip, pompa, konv]) +
    GR([ukuran, sediaan]) +
    GR([kisaran, anak]) +
    ST([hal, contoh]);
}