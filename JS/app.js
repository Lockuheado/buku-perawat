/**
 * APP CONTROLLER: FLASHCARDS, QUIZ, SEARCH, TAB ROUTING & THEME
 */

/* ---------- DATA KARTU HAFALAN (63 Kartu) ---------- */
const FC = [
  ['Oksigen', 'Berapa persen FiO₂ udara bebas (room air)?', '21% (0,21). Setiap penambahan 1 Lpm kanul nasal menambah sekitar 4% FiO₂.'],
  ['Oksigen', 'Berapa laju alir minimal simple mask?', 'Minimal 5 Liter/menit untuk membilas karbon dioksida (CO₂) agar tidak terhirup kembali.'],
  ['Oksigen', 'Kapan NRM digunakan dan berapa alirannya?', 'Pada kegawatan hipoksemia berat dengan aliran 10–15 Lpm, menghasilkan FiO₂ hingga 80–95%+.'],
  ['Oksigen', 'Berapa target saturasi pasien PPOK?', '88% – 92% untuk menghindari hilangnya dorongan napas hipoksik (hypoxic drive).'],
  ['Infus', 'Rumus tetesan infus?', 'tpm = (volume mL × faktor tetes) ÷ waktu (menit)'],
  ['Infus', 'Faktor tetes set mikro dan makro?', 'Mikro 60 tetes/mL. Makro umumnya 20 (ada 10 dan 15, baca kemasan).'],
  ['Infus', 'Pintasan makro 20?', 'tpm = mL/jam ÷ 3'],
  ['Infus', 'Pintasan makro 15?', 'tpm = mL/jam ÷ 4'],
  ['Infus', 'Set mikro: tetesan per menit sama dengan?', 'mL/jam (60 tetes/mL)'],
  ['Infus', 'Holliday-Segar per 24 jam?', '100 mL/kg untuk 10 kg pertama + 50 mL/kg untuk 10 kg kedua + 20 mL/kg untuk sisanya'],
  ['Infus', 'Aturan 4-2-1 per jam?', '4 mL/kg (10 kg pertama), 2 mL/kg (10 kg kedua), 1 mL/kg (sisanya)'],
  ['Infus', 'Bolus syok anak?', '20 mL/kg kristaloid cepat, nilai ulang, dapat diulang'],
  ['Infus', 'Rumus Parkland?', '4 mL × BB × %TBSA. Setengah di 8 jam pertama sejak luka bakar, setengah di 16 jam berikutnya.'],
  ['Infus', 'Target urin pada luka bakar?', 'Dewasa 0,5 mL/kg/jam, anak 1 mL/kg/jam'],
  ['Infus', 'ORS dehidrasi ringan-sedang anak?', '75 mL/kg dalam 3 jam'],
  ['Dosis', 'Rumus dasar dosis obat?', '(D ÷ H) × V'],
  ['Dosis', '1 g = ? mg dan 1 mg = ? mcg?', '1 g = 1.000 mg · 1 mg = 1.000 mcg'],
  ['Dosis', '1% sama dengan berapa mg/mL?', '10 mg/mL. Adrenalin 1:1.000 = 0,1% = 1 mg/mL.'],
  ['Dosis', 'Dekstrosa 40%: berapa gram dalam 25 mL?', '0,4 g/mL, jadi 25 mL = 10 g'],
  ['Dosis', 'mcg/kg/menit ke mL/jam?', 'dosis × BB × 60 ÷ konsentrasi (mcg/mL)'],
  ['Dosis', 'Rumus pengenceran?', 'C1 × V1 = C2 × V2'],
  ['Dosis', '1 sendok teh dan 1 sendok makan?', '5 mL dan 15 mL'],
  ['Dosis', 'Enam benar pemberian obat?', 'Pasien, obat, dosis, rute, waktu, dokumentasi'],
  ['Dosis', 'Dosis parasetamol anak?', '10 sampai 15 mg/kg/kali, tiap 4 sampai 6 jam, maks 60 mg/kg/hari'],
  ['Dosis', 'KCl pekat boleh dibolus?', 'Tidak. Harus diencerkan dan dipompa pelan. 7,46% = 1 mEq/mL.'],
  ['Gula darah', 'Definisi hipoglikemia dan tingkatannya?', 'Di bawah 70 mg/dL. Level 1: < 70 dan ≥ 54. Level 2: < 54. Level 3: butuh bantuan orang lain.'],
  ['Gula darah', 'Aturan 15 pada hipoglikemia?', 'Beri 15 sampai 20 g karbohidrat cepat, cek ulang 15 menit, ulangi bila masih rendah.'],
  ['Gula darah', 'Gejala adrenergik vs neuroglikopenik?', 'Adrenergik: gemetar, keringat, berdebar, lapar. Neuroglikopenik: bingung, pelo, kejang, koma.'],
  ['Gula darah', 'Diagnosis DM?', 'Puasa ≥ 126, 2 jam TTGO ≥ 200, sewaktu ≥ 200 + gejala, HbA1c ≥ 6,5%'],
  ['Gula darah', 'Kriteria KAD (2024)?', 'Glukosa ≥ 200 atau riwayat DM + keton (BHB ≥ 3) + pH < 7,3 atau HCO₃ < 18'],
  ['Gula darah', 'Kriteria HHS?', 'Glukosa ≥ 600, osmolalitas total > 320 (efektif > 300), tanpa ketosis dan asidosis bermakna'],
  ['Gula darah', 'Insulin drip KAD dan HHS?', 'KAD 0,1 U/kg/jam. HHS 0,05 U/kg/jam.'],
  ['Gula darah', 'Kalium sebelum insulin?', 'Bila K < 3,5 mmol/L, beri K dulu dan tunda insulin.'],
  ['Gula darah', 'Kapan dekstrosa ditambahkan pada KAD?', 'Saat gula darah di bawah 250 mg/dL'],
  ['Gula darah', 'Anion gap?', 'Na − (Cl + HCO₃). Normal 8 sampai 12.'],
  ['Gula darah', 'Mencampur insulin dalam satu spuit?', 'Jernih (reguler) dulu, keruh (NPH) kemudian.'],
  ['Gula darah', 'Metformin: kapan dihindari?', 'eGFR di bawah 30, tahan sebelum kontras'],
  ['Gula darah', 'Akarbosa dan hipoglikemia?', 'Diatasi dengan glukosa murni, bukan gula pasir'],
  ['Gula darah', 'eAG dari HbA1c?', '28,7 × HbA1c − 46,7'],
  ['Rumus', 'MAP?', '(sistolik + 2 × diastolik) ÷ 3. Target ≥ 65 mmHg.'],
  ['Rumus', 'IMT?', 'BB (kg) ÷ TB² (m)'],
  ['Rumus', 'Cockcroft-Gault?', '(140 − usia) × BB ÷ (72 × Cr), perempuan × 0,85'],
  ['Rumus', 'IWL dewasa?', '15 × BB (+ 200 × (suhu − 36,8) bila demam) per 24 jam'],
  ['Rumus', 'Naegele?', 'HPHT + 7 hari − 3 bulan + 1 tahun'],
  ['Rumus', 'Perkiraan BB anak 1 sampai 5 tahun?', '(usia + 4) × 2'],
  ['Rumus', 'Batas hipotensi anak 1 sampai 10 tahun?', 'Sistolik < 70 + 2 × usia'],
  ['Rumus', 'GCS: komponen dan skor?', 'E4 V5 M6. Maksimal 15, minimal 3. GCS ≤ 8 berat.'],
  ['Rumus', 'Apgar?', 'Appearance, Pulse, Grimace, Activity, Respiration (0 sampai 2). 7 sampai 10 normal.'],
  ['Rumus', 'ROME pada AGD?', 'Respiratory Opposite, Metabolic Equal'],
  ['Darurat', 'RJP dewasa?', '100 sampai 120/menit, kedalaman 5 sampai 6 cm, rasio 30:2'],
  ['Darurat', 'Energi defibrilasi?', 'Bifasik 120 sampai 200 J, monofasik 360 J. Anak 2 J/kg lalu 4 J/kg.'],
  ['Darurat', 'Epinefrin henti jantung?', '1 mg IV/IO tiap 3 sampai 5 menit. Anak 0,01 mg/kg.'],
  ['Darurat', 'Amiodaron VF/VT?', '300 mg, lalu 150 mg'],
  ['Darurat', 'Ritme yang dapat dikejut?', 'VF dan VT tanpa nadi'],
  ['Darurat', 'H dan T?', 'Hipovolemia, Hipoksia, Hidrogen, Hipo/hiperkalemia, Hipotermia · Tension pneumotoraks, Tamponade, Toksin, Trombosis'],
  ['Darurat', 'Terapi utama anafilaksis?', 'Epinefrin IM 0,3 sampai 0,5 mg di paha lateral'],
  ['Darurat', 'Oksigen: nasal kanul vs NRM?', 'Kanul 1 sampai 6 L (24 sampai 44%). NRM 10 sampai 15 L (60 sampai 90%).'],
  ['Darurat', 'Syok perdarahan kelas III?', '30 sampai 40% volume darah, nadi 120 sampai 140, tekanan darah turun'],
  ['Darurat', 'Syarat MgSO₄ dan antidotnya?', 'Napas ≥ 16, refleks patella +, urin ≥ 30 mL/jam. Antidot kalsium glukonas 10%.'],
  ['Praktik', 'Transfusi: batas waktu dan cairan?', 'Selesai ≤ 4 jam. Hanya NaCl 0,9%.'],
  ['Praktik', 'Suction: durasi?', 'Maksimal 10 sampai 15 detik'],
  ['Praktik', 'Kateter IV 18 G warna dan 22 G warna?', '18 G hijau, 22 G biru'],
  ['Praktik', 'Volume maksimal IM deltoid dan glutea?', 'Deltoid 1 mL, glutea 3 mL']
];

/* ---------- DATA KUIS PILIHAN GANDA (30 Soal) ---------- */
const QZ = [
  ['Berapakah perkiraan FiO₂ pada pemberian oksigen kanul nasal 3 L/menit?', ['24%', '28%', '32%', '40%'], 2, '20% + (4 × 3 Lpm) = 32% (sekitar 32–33%).'],
  ['Infus 500 mL harus habis dalam 8 jam memakai set makro 20. Berapa tetesan per menit?', ['21 tpm', '28 tpm', '42 tpm', '63 tpm'], 0, '500 × 20 ÷ 480 menit = 20,8, dibulatkan 21 tpm.'],
  ['Set mikro 60 tetes/mL dan cairan 60 mL/jam. Tetesan per menit?', ['20 tpm', '30 tpm', '60 tpm', '120 tpm'], 2, 'Pada set mikro, tpm sama dengan mL/jam.'],
  ['Dokter meminta 750 mg. Tersedia 250 mg/5 mL. Volume yang diberikan?', ['5 mL', '10 mL', '15 mL', '20 mL'], 2, '(750 ÷ 250) × 5 = 15 mL.'],
  ['Anak 20 kg, dosis 15 mg/kg/kali, sirup 24 mg/mL. Volume sekali pemberian?', ['10 mL', '12,5 mL', '15 mL', '18 mL'], 1, '15 × 20 = 300 mg. 300 ÷ 24 = 12,5 mL.'],
  ['Kebutuhan cairan 24 jam anak 15 kg menurut Holliday-Segar?', ['1.250 mL', '1.500 mL', '1.000 mL', '1.750 mL'], 0, '1.000 + 50 × 5 = 1.250 mL.'],
  ['Luka bakar 40% pada dewasa 70 kg. Cairan Parkland 24 jam?', ['5.600 mL', '8.400 mL', '11.200 mL', '2.800 mL'], 2, '4 × 70 × 40 = 11.200 mL. Setengah di 8 jam pertama.'],
  ['Berapa mL dekstrosa 40% untuk memberi 10 g glukosa?', ['10 mL', '25 mL', '40 mL', '50 mL'], 1, '10 g ÷ 0,4 g/mL = 25 mL.'],
  ['Batas bawah hipoglikemia menurut ADA (level 1)?', ['< 100 mg/dL', '< 90 mg/dL', '< 70 mg/dL', '< 54 mg/dL'], 2, 'Level 1 adalah di bawah 70 dan ≥ 54; di bawah 54 adalah level 2.'],
  ['Pasien DM sadar, gula darah 52 mg/dL, berkeringat dingin. Tindakan awal?', ['Insulin reguler', 'Beri 15 sampai 20 g karbohidrat cepat serap', 'Tunggu dan observasi', 'Beri makan berat saja'], 1, 'Aturan 15: karbohidrat cepat, cek ulang 15 menit.'],
  ['Insulin drip standar untuk KAD?', ['0,01 U/kg/jam', '0,05 U/kg/jam', '0,1 U/kg/jam', '1 U/kg/jam'], 2, 'Konsensus 2024: 0,1 U/kg/jam. HHS 0,05 U/kg/jam.'],
  ['Kalium 3,0 mmol/L pada KAD sebelum insulin. Tindakan?', ['Mulai insulin langsung', 'Beri kalium dan tunda insulin', 'Beri NaHCO₃', 'Hentikan cairan'], 1, 'Insulin menurunkan kalium lebih jauh dan berisiko aritmia.'],
  ['Mencampur insulin reguler dan NPH dalam satu spuit: urutan?', ['NPH dulu', 'Reguler dulu (jernih ke keruh)', 'Bebas', 'Tidak boleh dicampur'], 1, 'Jernih dulu, keruh kemudian.'],
  ['Anion gap: Na 135, Cl 100, HCO₃ 12. Nilainya?', ['11', '23', '35', '−23'], 1, '135 − (100 + 12) = 23, meningkat.'],
  ['Tekanan darah 90/60. MAP-nya?', ['60', '70', '75', '80'], 1, '(90 + 120) ÷ 3 = 70 mmHg.'],
  ['Kecepatan kompresi dada dewasa?', ['60 sampai 80/menit', '80 sampai 100/menit', '100 sampai 120/menit', '120 sampai 140/menit'], 2, '100 sampai 120 per menit.'],
  ['Rasio kompresi:ventilasi untuk satu penolong dewasa?', ['15:2', '30:2', '5:1', '30:1'], 1, '30 kompresi dan 2 napas.'],
  ['Ritme yang dapat dikejut?', ['Asistol', 'PEA', 'VF', 'Bradikardia'], 2, 'VF dan VT tanpa nadi.'],
  ['Terapi pertama anafilaksis?', ['Antihistamin', 'Epinefrin IM', 'Kortikosteroid', 'Salbutamol'], 1, 'Epinefrin IM 0,3 sampai 0,5 mg di paha lateral.'],
  ['GCS: mata spontan, bingung, melokalisir nyeri. Skor?', ['11', '12', '13', '14'], 2, '4 + 4 + 5 = 13.'],
  ['ROME pada AGD. R artinya?', ['Respiratory Opposite', 'Renal Opposite', 'Respiratory Open', 'Rapid Output'], 0, 'Respiratory Opposite: pH dan PaCO₂ berlawanan.'],
  ['Batas waktu menyelesaikan satu kantong darah?', ['2 jam', '4 jam', '6 jam', '8 jam'], 1, 'Maksimal 4 jam setelah keluar dari penyimpanan.'],
  ['Cairan yang boleh bersama transfusi?', ['Ringer laktat', 'Dekstrosa 5%', 'NaCl 0,9%', 'Dekstrosa 10%'], 2, 'Hanya NaCl 0,9%.'],
  ['Kateter IV warna hijau?', ['16 G', '18 G', '20 G', '22 G'], 1, '18 G hijau, 20 G merah muda, 22 G biru.'],
  ['Syarat pemberian MgSO₄ berikut yang benar?', ['Napas ≥ 16 dan refleks patella (+)', 'Napas ≥ 10', 'Refleks patella hilang', 'Urin 10 mL/jam'], 0, 'Napas ≥ 16, refleks patella positif, urin ≥ 30 mL/jam.'],
  ['Antidot toksisitas magnesium?', ['Nalokson', 'Flumazenil', 'Kalsium glukonas', 'Atropin'], 2, 'Kalsium glukonas 10% IV pelan.'],
  ['Naegele: HPHT 10 Mei. HPL kira-kira?', ['17 Februari', '10 Februari', '17 Maret', '3 Februari'], 0, '10 Mei + 7 hari = 17 Mei; − 3 bulan = 17 Februari tahun berikutnya.'],
  ['Pemberian obat golongan sulfonilurea paling sering berisiko menimbulkan?', ['Hiperkalemia', 'Hipoglikemia', 'Asidosis laktat', 'Hipernatremia'], 1, 'Sulfonilurea merangsang sekresi insulin, sehingga risiko hipoglikemia tinggi.'],
  ['Anak 5 tahun, perkiraan BB (APLS)?', ['14 kg', '16 kg', '18 kg', '20 kg'], 2, '(5 + 4) × 2 = 18 kg.'],
  ['Batas sistolik hipotensi anak 6 tahun (PALS)?', ['70', '82', '90', '100'], 1, '70 + 2 × 6 = 82 mmHg.']
];

/* ---------- KONFIGURASI PANEL & RENDERING ---------- */
(function () {
  /* ---------- LOGIKA MODE JAGA MALAM (DARK MODE) ---------- */
  const themeBtn = $('#theme-btn');
  const savedTheme = localStorage.getItem('bsp-theme') || 'light';

  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeBtn) themeBtn.textContent = '☀️ Siang';
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('bsp-theme', 'light');
        themeBtn.textContent = '🌙 Jaga Malam';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('bsp-theme', 'dark');
        themeBtn.textContent = '☀️ Siang';
      }
    });
  }

  const P = [
    { id: 'mulai', n: 'Mulai', c: '--c-mulai' },
    { id: 'infus', n: 'Infus', c: '--c-infus', b: pInfus },
    { id: 'dosis', n: 'Dosis Obat', c: '--c-dosis', b: pDosis },
    { id: 'oksigen', n: 'Oksigen', c: '--c-oksigen', b: pOksigen },
    { id: 'gula-darah', n: 'Gula Darah', c: '--c-gula', b: pGula },
    { id: 'neonatus', n: 'Neonatus', c: '--c-neonatus', b: pNeonatus },
    { id: 'rumus', n: 'Rumus Klinis', c: '--c-rumus', b: pRumus },
    { id: 'lab-vital', n: 'Lab dan Vital', c: '--c-lab', b: pLab },
    { id: 'darurat', n: 'Gawat Darurat', c: '--c-darurat', b: pDarurat },
    { id: 'praktik', n: 'Praktik', c: '--c-praktik', b: pPraktik },
    { id: 'askep', n: 'Askep & SBAR', c: '--c-askep', b: pAskep },
    { id: 'hafalan', n: 'Hafalan', c: '--c-hafal' }
  ];

  const built = {};
  P.forEach(p => {
    if (p.b) {
      try {
        built[p.id] = p.b();
      } catch (err) {
        console.error(`Error building panel ${p.id}:`, err);
        built[p.id] = `<p class="empty">Gagal memuat panel ${p.n}.</p>`;
      }
    }
  });

  built.hafalan = PH('Hafalan dan kuis', `Kartu balik ${FC.length} topik dan kuis ${QZ.length} soal. Tandai kartu yang sudah hafal supaya tersimpan di perangkat ini.`) +
    `<div class="grid">
      <article class="card" data-title="Kartu hafalan">
        <h3>Kartu hafalan</h3>
        <div class="chips" id="fcc"></div>
        <div id="fcb" aria-live="polite"></div>
        <div class="btns" id="fcn"></div>
        <div class="prog"><i id="fcp" style="width:0%"></i></div>
        <p class="desc" id="fcs"></p>
      </article>
      <article class="card" data-title="Kuis">
        <h3>Kuis pilihan ganda</h3>
        <div id="quiz"></div>
      </article>
    </div>` +
    ST([
      C('Singkatan dan jembatan keledai',
        T(['Singkatan', 'Arti'], [
          ['ROME', 'Respiratory Opposite, Metabolic Equal (AGD)'],
          ['MONA', 'Morfin, Oksigen, Nitrat, Aspirin (nyeri dada iskemik)'],
          ['BE-FAST', 'Balance, Eyes, Face, Arm, Speech, Time (stroke)'],
          ['SBAR', 'Situation, Background, Assessment, Recommendation'],
          ['AVPU', 'Alert, Verbal, Pain, Unresponsive'],
          ['SAMPLE', 'Symptoms, Allergies, Medications, Past history, Last meal, Events'],
          ['PQRST', 'Provoking, Quality, Region, Severity, Time (nyeri)'],
          ['DRSABC', 'Danger, Response, Shout, Airway, Breathing, Circulation'],
          ['H dan T', 'Penyebab reversibel henti jantung'],
          ['Jernih dulu, keruh kemudian', 'Urutan menarik insulin reguler dan NPH']
        ])
      )
    ]);

  const tileDescs = {
    infus: 'Tetesan makro dan mikro, rumatan anak, dehidrasi, luka bakar.',
    dosis: 'Dosis, pengenceran, obat drip, konversi satuan.',
    oksigen: 'Estimasi FiO₂, durasi sisa tabung O₂, dan titrasi saturasi.',
    'gula-darah': 'Hipoglikemia, KAD, HHS, insulin, obat diabetes.',
    neonatus: 'Grafik & kalkulator bilirubin AAP 2022, rate of rise, APGAR.',
    rumus: 'MAP, IMT, CrCl, balans cairan, HPL, transfusi.',
    'lab-vital': 'Nilai normal, AGD, vital, GCS, NEWS2, skor.',
    darurat: 'RJP, ACLS, obat emergensi, syok, oksigen.',
    praktik: 'Injeksi, kateter IV, transfusi, keselamatan.',
    askep: 'Generator SBAR & SOAP siap salin, plus panduan SDKI-SLKI-SIKI.',
    hafalan: 'Kartu balik dan kuis untuk menghafal.'
  };

  const tiles = P.filter(p => p.id !== 'mulai').map(p => {
    const n = (built[p.id]?.match(/class="card calc"/g) || []).length;
    return `<button type="button" class="tile" style="--c:var(${p.c})" data-go="${p.id}">
      <strong>${p.n}</strong>
      <span>${tileDescs[p.id] || ''}</span>
      ${n ? `<em>${n} kalkulator</em>` : `<em>Interaktif</em>`}
    </button>`;
  }).join('');

  built.mulai = PH('Selamat datang', 'Sembilan topik, 33 kalkulator klinis lengkap, semuanya dalam Bahasa Indonesia dan responsif di layar web maupun ponsel.') +
    `<div class="tiles">${tiles}</div>` +
    GR([
      C('Cara memakai', UL([
        'Pilih topik dari deretan tab di atas, atau ketik kata kunci di kolom cari.',
        'Kalkulator sudah berisi contoh. Ganti angkanya dan hasil berubah langsung. Boleh pakai koma atau titik desimal.',
        'Gunakan tab <b>Hafalan</b> untuk mengulang rumus dengan kartu dan kuis.',
        'Buka lewat ponsel: tab dapat digeser ke samping.'
      ])),
      C('Pegangan keselamatan', UL([
        'Alat bantu belajar dan rujukan cepat, <b>bukan pengganti instruksi dokter, SPO rumah sakit, dan label obat</b>.',
        'Hitung ulang dua kali dan cek satuan (mg, mcg, mL, unit).',
        'Obat berisiko tinggi wajib double check oleh dua perawat.',
        'Dosis, protokol, dan nilai rujukan bisa berbeda antar fasilitas. Ikuti kebijakan tempat Anda bekerja.',
        'Bila hasil perhitungan terasa terlalu besar atau terlalu kecil, berhenti dan tanyakan.'
      ]))
    ]) +
    GR([
      C('Rujukan yang dipakai',
        UL([
          'PERKENI: konsensus pengelolaan DM tipe 2 dan hipoglikemia (target dan diagnosis).',
          'ADA Standards of Care 2025 dan Konsensus ADA/EASD/JBDS/AACE/DTS 2024 tentang krisis hiperglikemia: <a href="https://www.ccjm.org/content/92/3/152" target="_blank" rel="noopener">ringkasan CCJM</a>, <a href="https://professional.diabetes.org/sites/dpro/files/2025-05/hypoglycemia-hcp-5-27-25.pdf" target="_blank" rel="noopener">ADA hipoglikemia</a>.',
          '<a href="https://alomedika.com/penyakit/endokrinologi/hipoglikemia/penatalaksanaan" target="_blank" rel="noopener">Alomedika: penatalaksanaan hipoglikemia</a>.',
          'AHA 2020 dan pembaruan 2025 untuk RJP: <a href="https://blog.protrainings.com/whats-new-in-cpr-and-first-aid-understanding-the-2025-guideline-updates/" target="_blank" rel="noopener">ringkasan 2025</a>.',
          'WHO Pocket Book of Hospital Care for Children (rehidrasi), Pedoman Terapi Oksigen, ATLS, INS Infusion Therapy Standards, dan buku ajar keperawatan standar.'
        ]) +
        N('info', 'Periksa edisi terbaru pedoman dan kebijakan SPO RS Anda.')
      ),
      C('Tentang buku saku ini', '<p>Dibuat sebagai rujukan cepat dan alat hafalan untuk perawat dan mahasiswa keperawatan. Semua rumus kalkulator diuji dengan contoh hitung manual.</p><p><span class="pill" style="--c:var(--c-rumus)">-20tpm-</span></p>')
    ]);

  /* ---------- MOUNT KE DOM ---------- */
  const main = $('#main');
  const tabs = $('#tabs');

  main.innerHTML = P.map(p => `<section class="panel" id="p-${p.id}" role="tabpanel" aria-labelledby="t-${p.id}" style="--c:var(${p.c})" hidden>${built[p.id] || ''}</section>`).join('');
  tabs.innerHTML = P.map(p => `<button type="button" class="tab" role="tab" id="t-${p.id}" data-id="${p.id}" aria-controls="p-${p.id}" aria-selected="false" style="--c:var(${p.c})">${p.n}</button>`).join('');

  Object.keys(CALCS).forEach(k => runCalc(CALCS[k]));

  /* ---------- ROUTING & TAB NAVIGATION ---------- */
  function show(id, keepScroll) {
    if (!P.some(p => p.id === id)) id = 'mulai';
    $$('.panel').forEach(s => { s.hidden = s.id !== 'p-' + id; });
    $$('.tab').forEach(t => {
      const on = t.dataset.id === id;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on && t.scrollIntoView) {
        try { t.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {}
      }
    });
    if (!keepScroll) {
      const h = ($('.hero') || {}).offsetHeight || 0;
      if (window.scrollY > h) window.scrollTo(0, h);
    }
    return id;
  }

  function go(id, keepScroll) {
    id = show(id, keepScroll);
    if (location.hash.slice(1) !== id) {
      try { location.hash = id; } catch (e) {}
    }
  }

  tabs.addEventListener('click', e => {
    const b = e.target.closest('.tab');
    if (b) go(b.dataset.id);
  });

  // Navigasi keyboard panah kiri/kanan pada tab bar
  tabs.addEventListener('keydown', e => {
    const allTabs = $$('.tab', tabs);
    const cur = document.activeElement;
    const i = allTabs.indexOf(cur);
    if (i === -1) return;
    if (e.key === 'ArrowRight') {
      const next = allTabs[(i + 1) % allTabs.length];
      next.focus();
      go(next.dataset.id);
    } else if (e.key === 'ArrowLeft') {
      const prev = allTabs[(i - 1 + allTabs.length) % allTabs.length];
      prev.focus();
      go(prev.dataset.id);
    }
  });

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-go]');
    if (t) go(t.dataset.go);
  });

  window.addEventListener('hashchange', () => show(location.hash.slice(1)));
  show(location.hash.slice(1) || 'mulai', true);

  /* ---------- SEARCH ENGINE ---------- */
  const idx = $$('.card[data-title]').map(el => {
    const pn = P.find(p => el.closest('#p-' + p.id)) || P[0];
    return {
      el,
      title: el.dataset.title,
      low: (el.dataset.title + ' ' + el.textContent).toLowerCase(),
      pid: pn.id,
      pn: pn.n
    };
  });

  const q = $('#q');
  const qr = $('#qr');

  if (q && qr) {
    q.addEventListener('input', () => {
      const terms = q.value.toLowerCase().trim().split(/\s+/).filter(x => x.length > 0);
      if (!terms.length) {
        qr.hidden = true;
        return;
      }
      const res = idx
        .filter(i => terms.every(t => i.low.includes(t)))
        .sort((a, b) => {
          const scoreB = terms.filter(t => b.title.toLowerCase().includes(t)).length;
          const scoreA = terms.filter(t => a.title.toLowerCase().includes(t)).length;
          return scoreB - scoreA;
        })
        .slice(0, 12);

      qr.innerHTML = res.length
        ? res.map(r => `<button type="button" data-i="${idx.indexOf(r)}"><span>${esc(r.title)}</span><small>${esc(r.pn)}</small></button>`).join('')
        : '<p class="empty" style="padding:8px 10px;margin:0">Tidak ada hasil. Coba kata lain.</p>';
      qr.hidden = false;
    });

    qr.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const r = idx[+b.dataset.i];
      qr.hidden = true;
      q.value = '';
      go(r.pid, true);
      setTimeout(() => {
        r.el.scrollIntoView({ block: 'start', behavior: 'smooth' });
        r.el.classList.remove('flash');
        void r.el.offsetWidth;
        r.el.classList.add('flash');
      }, 40);
    });

    document.addEventListener('click', e => {
      if (!e.target.closest('.search')) qr.hidden = true;
    });

    q.addEventListener('keydown', e => {
      if (e.key === 'Escape') qr.hidden = true;
    });
  }

  /* ---------- FLASHCARDS ENGINE ---------- */
  (function () {
    const fcc = $('#fcc');
    const fcb = $('#fcb');
    const fcn = $('#fcn');
    const fcp = $('#fcp');
    const fcs = $('#fcs');
    if (!fcc || !fcb || !fcn) return;

    const cats = ['Semua', ...new Set(FC.map(c => c[0]))];
    let cat = 'Semua', pos = 0, flip = false, deck = [], known = [];

    try {
      known = JSON.parse(localStorage.getItem('bsp-hafal') || '[]');
      if (!Array.isArray(known)) known = [];
    } catch (e) {
      known = [];
    }

    const save = () => {
      try { localStorage.setItem('bsp-hafal', JSON.stringify(known)); } catch (e) {}
    };

    const build = () => {
      deck = FC.map((c, i) => ({ i, c })).filter(x => cat === 'Semua' || x.c[0] === cat);
      if (pos >= deck.length) pos = 0;
    };

    const draw = () => {
      build();
      fcc.innerHTML = cats.map(c => `<button type="button" data-c="${c}"${c === cat ? ' style="background:var(--c-hafal);color:var(--on-c)"' : ''}>${c}</button>`).join('');
      const d = deck[pos];
      if (!d) {
        fcb.innerHTML = '<p class="empty">Tidak ada kartu.</p>';
        return;
      }
      const ok = known.includes(d.i);
      fcb.innerHTML = `<div class="fcbox${flip ? ' back' : ''}">
        <span class="cat">${d.c[0]} · kartu ${pos + 1} dari ${deck.length}${ok ? ' · hafal' : ''}</span>
        <div class="t">${esc(d.c[1])}</div>
        ${flip ? `<div class="a">${esc(d.c[2])}</div>` : '<span class="cat">Coba jawab dulu, lalu balik kartu</span>'}
      </div>`;

      fcn.innerHTML = `
        <button type="button" class="btn" data-a="prev">Sebelumnya</button>
        <button type="button" class="btn pri" data-a="flip">${flip ? 'Tutup jawaban' : 'Lihat jawaban'}</button>
        <button type="button" class="btn" data-a="next">Berikutnya</button>
        <button type="button" class="btn ok" data-a="know">${ok ? 'Batal hafal' : 'Sudah hafal'}</button>
        <button type="button" class="btn" data-a="shuf">Acak</button>
      `;

      const n = known.filter(i => FC[i] && (cat === 'Semua' || FC[i][0] === cat)).length;
      const tot = deck.length;
      if (fcp) fcp.style.width = (tot ? Math.round((n / tot) * 100) : 0) + '%';
      if (fcs) fcs.textContent = `${n} dari ${tot} kartu sudah ditandai hafal.`;
    };

    fcc.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      cat = b.dataset.c;
      pos = 0;
      flip = false;
      draw();
    });

    fcn.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const a = b.dataset.a;
      if (a === 'flip') {
        flip = !flip;
      } else if (a === 'next') {
        pos = (pos + 1) % deck.length;
        flip = false;
      } else if (a === 'prev') {
        pos = (pos - 1 + deck.length) % deck.length;
        flip = false;
      } else if (a === 'know') {
        const i = deck[pos].i;
        const k = known.indexOf(i);
        if (k > -1) known.splice(k, 1);
        else {
          known.push(i);
          pos = (pos + 1) % deck.length;
          flip = false;
        }
        save();
      } else if (a === 'shuf') {
        if (deck.length > 1) {
          let next;
          do { next = Math.floor(Math.random() * deck.length); } while (next === pos);
          pos = next;
        }
        flip = false;
      }
      draw();
    });

    draw();
  })();

  /* ---------- QUIZ ENGINE ---------- */
  (function () {
    const box = $('#quiz');
    if (!box) return;

    let qs = [], i = 0, score = 0, wrong = [], done = false;

    const shuffle = a => {
      const copy = a.slice();
      for (let k = copy.length - 1; k > 0; k--) {
        const j = Math.floor(Math.random() * (k + 1));
        [copy[k], copy[j]] = [copy[j], copy[k]];
      }
      return copy;
    };

    function menu() {
      box.innerHTML = `<p class="desc">Pilih jumlah soal. Soal dan urutan pilihan diacak tiap kali.</p>
        <div class="btns">
          <button type="button" class="btn pri" data-n="10">10 soal</button>
          <button type="button" class="btn" data-n="20">20 soal</button>
          <button type="button" class="btn" data-n="${QZ.length}">Semua (${QZ.length})</button>
        </div>`;
    }

    function start(n) {
      qs = shuffle(QZ).slice(0, n);
      i = 0;
      score = 0;
      wrong = [];
      render();
    }

    function render() {
      if (i >= qs.length) {
        finish();
        return;
      }
      const q = qs[i];
      done = false;
      const opts = shuffle(q[1].map((t, k) => ({ t, ok: k === q[2] })));
      box.innerHTML = `<div class="qh"><span>Soal ${i + 1}/${qs.length}</span><span>Benar ${score}</span></div>
        <p><b>${esc(q[0])}</b></p>
        <div class="opts">${opts.map(o => `<button type="button" class="opt" data-ok="${o.ok ? 1 : 0}">${esc(o.t)}</button>`).join('')}</div>
        <div id="qfb" aria-live="polite"></div>`;
    }

    function finish() {
      const pct = Math.round((score / qs.length) * 100);
      box.innerHTML = `<p style="font:800 2rem var(--f-display);margin:0">${score} / ${qs.length}</p>
        <p class="desc">${pct >= 80 ? 'Mantap, tinggal dirapikan.' : pct >= 50 ? 'Lumayan. Ulangi kartu yang salah.' : 'Ayo ulang kartu hafalan dulu, lalu coba lagi.'}</p>
        ${wrong.length ? `<h4>Soal yang perlu diulang</h4>${UL(wrong.map(w => `${esc(w[0])} <b>${esc(w[1][w[2]])}</b>`))}` : ''}
        <div class="btns">
          <button type="button" class="btn pri" data-n="${qs.length}">Ulangi</button>
          <button type="button" class="btn" data-m="1">Pilih jumlah soal</button>
        </div>`;
    }

    box.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.n) { start(+b.dataset.n); return; }
      if (b.dataset.m) { menu(); return; }
      if (b.dataset.next) { i++; render(); return; }
      if (b.classList.contains('opt') && !done) {
        done = true;
        const q = qs[i];
        const ok = b.dataset.ok === '1';
        $$('.opt', box).forEach(x => {
          x.disabled = true;
          if (x.dataset.ok === '1') x.classList.add('good');
        });
        if (ok) score++;
        else {
          b.classList.add('bad');
          wrong.push(q);
        }
        $('#qfb').innerHTML = `<div class="fb"><b>${ok ? 'Benar.' : 'Belum tepat.'}</b> ${q[3]}</div>
          <div class="btns"><button type="button" class="btn pri" data-next="1">${i + 1 >= qs.length ? 'Lihat skor' : 'Soal berikutnya'}</button></div>`;
      }
    });

    menu();
  })();
})();