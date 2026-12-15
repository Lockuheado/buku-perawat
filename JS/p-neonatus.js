/**
 * PANEL NEONATUS (AAP 2022 HYPERBILIRUBINEMIA + GRAFIK REAL-TIME + APGAR)
 * Data ambang berasal dari Supplemental Tables 1–4 (Kemper et al., Pediatrics 2022)
 */

const BILI_H = [1, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84, 88, 92, 96, 120, 144, 168, 192, 216, 240, 264, 288, 312, 336, 359];

// Supplemental Table 1: Fototerapi, TANPA faktor risiko neurotoksisitas tambahan
const PT_NO = {
  40: [8.9,9.6,10.4,10.9,11.7,12.4,13.3,14.0,14.6,15.3,15.9,16.4,17.0,17.5,18.0,18.5,19.0,19.4,19.8,20.2,20.5,20.9,21.2,21.5,21.8,21.8,21.8,21.8,21.8,21.8,21.8,21.8,21.8,21.8,21.8,21.8],
  39: [8.4,9.0,9.9,10.6,11.4,12.1,12.8,13.5,14.2,14.8,15.4,16.0,16.6,17.1,17.6,18.1,18.6,19.0,19.5,19.8,20.2,20.5,20.8,21.1,21.5,21.6,21.7,21.8,21.8,21.8,21.8,21.8,21.8,21.8,21.8,21.8],
  38: [7.9,8.5,9.3,10.1,10.8,11.6,12.3,12.9,13.6,14.2,14.8,15.4,16.0,16.5,17.0,17.5,17.9,18.4,18.8,19.2,19.5,19.9,20.2,20.5,20.7,20.9,21.0,21.1,21.2,21.3,21.4,21.5,21.6,21.7,21.8,21.8],
  37: [7.4,8.0,8.8,9.6,10.3,11.0,11.7,12.4,13.0,13.6,14.2,14.8,15.4,15.9,16.4,16.9,17.3,17.7,18.1,18.5,18.9,19.2,19.5,19.8,20.0,20.2,20.3,20.4,20.5,20.6,20.7,20.8,20.9,21.0,21.1,21.1],
  36: [6.9,7.5,8.3,9.0,9.8,10.5,11.2,11.8,12.5,13.1,13.7,14.2,14.8,15.3,15.8,16.2,16.7,17.1,17.5,17.9,18.2,18.5,18.8,19.1,19.3,19.4,19.5,19.6,19.7,19.8,19.9,20.1,20.2,20.3,20.4,20.4],
  35: [6.4,7.0,7.8,8.5,9.2,9.9,10.6,11.3,11.9,12.5,13.1,13.6,14.2,14.7,15.1,15.6,16.0,16.4,16.8,17.2,17.5,17.8,18.1,18.4,18.6,18.7,18.8,18.9,19.0,19.1,19.2,19.3,19.4,19.5,19.6,19.6]
};

// Supplemental Table 2: Fototerapi, DENGAN >= 1 faktor risiko neurotoksisitas tambahan
const PT_RF = {
  38: [6.4,7.0,7.7,8.5,9.2,9.9,10.5,11.2,11.8,12.4,12.9,13.5,14.0,14.5,14.9,15.4,15.8,16.2,16.6,16.9,17.2,17.5,17.8,18.0,18.2,18.2,18.2,18.2,18.2,18.2,18.2,18.2,18.2,18.2,18.2,18.2],
  37: [5.9,6.5,7.2,8.0,8.7,9.4,10.0,10.7,11.3,11.9,12.4,13.0,13.5,14.0,14.5,14.9,15.3,15.7,16.1,16.5,16.8,17.1,17.4,17.6,17.9,18.0,18.1,18.2,18.2,18.2,18.2,18.2,18.2,18.2,18.2,18.2],
  36: [5.4,6.0,6.7,7.4,8.1,8.8,9.4,10.1,10.7,11.2,11.8,12.3,12.8,13.3,13.8,14.3,14.7,15.1,15.4,15.7,16.0,16.3,16.6,16.8,17.0,17.1,17.3,17.4,17.5,17.6,17.7,17.9,18.0,18.1,18.2,18.2],
  35: [4.9,5.5,6.2,6.9,7.6,8.2,8.9,9.5,10.1,10.6,11.2,11.7,12.2,12.6,13.1,13.5,13.9,14.2,14.6,14.9,15.2,15.5,15.7,15.9,16.1,16.3,16.4,16.5,16.6,16.8,16.9,17.0,17.1,17.3,17.4,17.4]
};

// Supplemental Table 3: Transfusi Tukar, TANPA faktor risiko neurotoksisitas tambahan
const ET_NO = {
  38: [18.0,18.5,19.1,19.7,20.3,20.8,21.4,21.9,22.3,22.8,23.2,23.6,24.0,24.4,24.7,25.1,25.4,25.7,25.9,26.2,26.4,26.6,26.7,26.9,27.0,27.0,27.0,27.0,27.0,27.0,27.0,27.0,27.0,27.0,27.0,27.0],
  37: [17.0,17.5,18.1,18.7,19.2,19.8,20.3,20.8,21.3,21.8,22.3,22.7,23.1,23.5,23.9,24.3,24.6,24.9,25.2,25.5,25.8,26.0,26.2,26.4,26.6,26.7,26.9,27.0,27.0,27.0,27.0,27.0,27.0,27.0,27.0,27.0],
  36: [15.9,16.5,17.1,17.7,18.2,18.7,19.1,19.6,20.1,20.6,21.0,21.5,21.9,22.3,22.7,23.1,23.4,23.8,24.1,24.4,24.6,24.9,25.2,25.4,25.5,25.7,25.9,26.1,26.2,26.4,26.5,26.7,26.8,26.9,27.0,27.0],
  35: [14.9,15.4,16.0,16.5,17.0,17.4,17.9,18.4,18.9,19.4,19.8,20.2,20.7,21.1,21.5,21.8,22.2,22.6,22.9,23.2,23.5,23.8,24.1,24.3,24.5,24.7,24.9,25.1,25.3,25.5,25.7,25.9,26.0,26.2,26.3,26.3]
};

// Supplemental Table 4: Transfusi Tukar, DENGAN >= 1 faktor risiko neurotoksisitas tambahan
const ET_RF = {
  38: [14.8,15.4,15.9,16.4,16.9,17.3,17.7,18.1,18.5,18.9,19.3,19.7,20.1,20.5,20.8,21.2,21.5,21.8,22.1,22.4,22.7,22.9,23.1,23.4,23.5,23.5,23.5,23.5,23.5,23.5,23.5,23.5,23.5,23.5,23.5,23.5],
  37: [14.3,14.8,15.4,15.9,16.4,16.8,17.2,17.7,18.1,18.5,18.9,19.3,19.7,20.1,20.4,20.7,21.1,21.4,21.7,21.9,22.2,22.5,22.7,22.9,23.1,23.2,23.4,23.5,23.5,23.5,23.5,23.5,23.5,23.5,23.5,23.5],
  36: [13.7,14.3,14.8,15.3,15.8,16.3,16.6,17.1,17.5,17.9,18.3,18.7,19.1,19.4,19.7,20.1,20.3,20.6,20.9,21.1,21.4,21.6,21.8,22.0,22.1,22.3,22.5,22.6,22.8,22.9,23.1,23.2,23.3,23.4,23.5,23.5],
  35: [13.1,13.7,14.3,14.8,15.3,15.8,16.1,16.5,17.0,17.4,17.7,18.1,18.5,18.8,19.1,19.4,19.6,19.9,20.1,20.3,20.5,20.7,20.8,21.0,21.1,21.3,21.5,21.7,21.9,22.1,22.3,22.5,22.6,22.8,22.9,22.9]
};

// Interpolasi linier nilai ambang tepat pada jam tertentu
function interpBili(arr, h) {
  const hr = Math.max(1, Math.min(359, h));
  for (let i = 0; i < BILI_H.length - 1; i++) {
    const h0 = BILI_H[i], h1 = BILI_H[i + 1];
    if (hr >= h0 && hr <= h1) {
      const t = (hr - h0) / (h1 - h0);
      return Math.round((arr[i] + t * (arr[i + 1] - arr[i])) * 10) / 10;
    }
  }
  return arr[arr.length - 1];
}

// Generator Grafik SVG Real-Time
function renderBiliChart(ptArr, etArr, patHour, patBili, zoomMode, dotColor) {
  const xMax = zoomMode === '72' ? 72 : zoomMode === '336' ? 336 : (patHour <= 84 ? 96 : 336);
  const yMax = Math.max(28, Math.ceil(patBili / 2) * 2 + 2);
  const W = 600, H = 290;
  const padL = 42, padR = 16, padT = 30, padB = 36;
  const pW = W - padL - padR;
  const pH = H - padT - padB;

  const px = h => padL + (Math.min(h, xMax) / xMax) * pW;
  const py = v => padT + pH - (Math.max(0, Math.min(v, yMax)) / yMax) * pH;

  // Bangun polyline untuk 3 kurva
  const ptsPT = [], ptsESC = [], ptsET = [];
  for (let i = 0; i < BILI_H.length; i++) {
    const h = BILI_H[i];
    if (h > xMax && i > 0 && BILI_H[i - 1] < xMax) {
      const vPt = interpBili(ptArr, xMax);
      const vEt = interpBili(etArr, xMax);
      ptsPT.push(`${px(xMax).toFixed(1)},${py(vPt).toFixed(1)}`);
      ptsESC.push(`${px(xMax).toFixed(1)},${py(vEt - 2).toFixed(1)}`);
      ptsET.push(`${px(xMax).toFixed(1)},${py(vEt).toFixed(1)}`);
      break;
    }
    if (h <= xMax) {
      ptsPT.push(`${px(h).toFixed(1)},${py(ptArr[i]).toFixed(1)}`);
      ptsESC.push(`${px(h).toFixed(1)},${py(etArr[i] - 2).toFixed(1)}`);
      ptsET.push(`${px(h).toFixed(1)},${py(etArr[i]).toFixed(1)}`);
    }
  }

  // Grid Y (tiap 4 mg/dL)
  let gridY = '';
  for (let y = 4; y <= yMax; y += 4) {
    const yy = py(y).toFixed(1);
    gridY += `<line x1="${padL}" y1="${yy}" x2="${W - padR}" y2="${yy}" stroke="var(--soft)" stroke-width="1"/>`;
    gridY += `<text x="${padL - 6}" y="${+yy + 3}" text-anchor="end" font-size="10" font-weight="600" fill="var(--muted)">${y}</text>`;
  }

  // Grid X
  let gridX = '';
  const stepX = xMax <= 96 ? 12 : 48;
  for (let x = 0; x <= xMax; x += stepX) {
    const xx = px(x).toFixed(1);
    const lbl = xMax <= 96 ? `${x}j` : `${x / 24}h`;
    gridX += `<line x1="${xx}" y1="${padT}" x2="${xx}" y2="${H - padB}" stroke="var(--soft)" stroke-width="1"/>`;
    gridX += `<text x="${xx}" y="${H - padB + 14}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--muted)">${lbl}</text>`;
  }

  // Titik Pasien & Label
  const cx = px(patHour);
  const cy = py(patBili);
  const clampedH = Math.min(patHour, xMax);
  const tagText = `${nf(patBili, 1)} mg/dL (${patHour}j)`;
  const tagW = tagText.length * 6.4 + 14;
  const tagX = cx + tagW + 10 > W - padR ? cx - tagW - 8 : cx + 8;
  const tagY = cy - 22 < padT ? cy + 8 : cy - 24;

  const xLabel = xMax <= 96 ? `Usia Bayi (Jam) · Zoom 0–${xMax} jam` : 'Usia Bayi (Hari) · 0–14 hari (336 jam)';

  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Grafik Kurva Bilirubin AAP 2022" style="display:block;font-family:var(--f-body);user-select:none;">
    <!-- Legend atas -->
    <g font-size="10.5" font-weight="700">
      <line x1="${padL}" y1="13" x2="${padL + 16}" y2="13" stroke="#0284C7" stroke-width="3"/>
      <text x="${padL + 20}" y="17" fill="var(--ink)">Fototerapi</text>
      <line x1="${padL + 92}" y1="13" x2="${padL + 108}" y2="13" stroke="#D97706" stroke-width="2.5" stroke-dasharray="4 3"/>
      <text x="${padL + 112}" y="17" fill="var(--ink)">Eskalasi (ET−2)</text>
      <line x1="${padL + 210}" y1="13" x2="${padL + 226}" y2="13" stroke="#DC2626" stroke-width="3"/>
      <text x="${padL + 230}" y="17" fill="var(--ink)">Transfusi Tukar</text>
    </g>

    <!-- Grid & Bingkai -->
    ${gridY}
    ${gridX}
    <rect x="${padL}" y="${padT}" width="${pW}" height="${pH}" fill="none" stroke="var(--line)" stroke-width="1.8" rx="4"/>

    <!-- Kurva AAP 2022 -->
    <polyline points="${ptsPT.join(' ')}" fill="none" stroke="#0284C7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="${ptsESC.join(' ')}" fill="none" stroke="#D97706" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="${ptsET.join(' ')}" fill="none" stroke="#DC2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Garis Silang Titik Pasien -->
    <line x1="${cx.toFixed(1)}" y1="${padT}" x2="${cx.toFixed(1)}" y2="${H - padB}" stroke="var(--ink)" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <line x1="${padL}" y1="${cy.toFixed(1)}" x2="${W - padR}" y2="${cy.toFixed(1)}" stroke="var(--ink)" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>

    <!-- Titik Pasien -->
    <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7.5" fill="${dotColor}" stroke="#0D2B2E" stroke-width="2.5"/>
    ${patHour > xMax ? `<text x="${cx - 10}" y="${padT + 14}" text-anchor="end" font-size="9.5" font-weight="700" fill="#DC2626">Usia >${xMax}j (geser ke Penuh)</text>` : ''}

    <!-- Tag Nilai Pasien -->
    <rect x="${tagX.toFixed(1)}" y="${tagY.toFixed(1)}" width="${tagW.toFixed(1)}" height="20" rx="6" fill="var(--ink)"/>
    <text x="${(tagX + tagW / 2).toFixed(1)}" y="${(tagY + 13.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--surface)">${tagText}</text>

    <!-- Label Sumbu -->
    <text x="12" y="${padT + pH / 2}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)" transform="rotate(-90 12 ${padT + pH / 2})">TSB / TcB (mg/dL)</text>
    <text x="${padL + pW / 2}" y="${H - 6}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">${xLabel}</text>
  </svg>`;
}

function pNeonatus() {
  /* ---------- KALKULATOR 1: BILIRUBIN NEONATUS + GRAFIK AAP 2022 ---------- */
  const biliCalc = K({
    id: 'bili2022',
    title: 'Kalkulator & Grafik Bilirubin Neonatus (AAP 2022)',
    desc: 'Untuk bayi usia gestasi ≥ 35 minggu (usia 0–14 hari). Grafik dan batas ambang langsung berubah mengikuti input.',
    presets: [
      { l: 'Aman (39mgg, 36j, 11)', s: { ga: 39, rf: 0, hari: 1, jam: 12, tes: 'tcb', bili: 11, alb: '', zoom: 'auto' } },
      { l: 'Cek TSB! (40mgg, 48j, TcB 15)', s: { ga: 40, rf: 0, hari: 2, jam: 0, tes: 'tcb', bili: 15, alb: '', zoom: 'auto' } },
      { l: 'Fototerapi (37mgg, 48j, 16,5)', s: { ga: 37, rf: 0, hari: 2, jam: 0, tes: 'tsb', bili: 16.5, alb: '', zoom: 'auto' } },
      { l: 'Eskalasi NICU (38mgg+RF, 48j, 19)', s: { ga: 38, rf: 1, hari: 2, jam: 0, tes: 'tsb', bili: 19, alb: '2.8', zoom: 'auto' } }
    ],
    fields: [
      {
        k: 'ga', l: 'Usia gestasi (minggu)', v: 39,
        o: [[40, '≥ 40 minggu'], [39, '39 minggu'], [38, '38 minggu'], [37, '37 minggu'], [36, '36 minggu'], [35, '35 minggu']]
      },
      {
        k: 'rf', l: 'Faktor risiko neurotoksisitas tambahan', v: 0,
        o: [
          [0, 'Tidak ada (DAT-, G6PD-, stabil, Alb ≥ 3,0)'],
          [1, 'Ada ≥ 1 (DAT+, G6PD, Sepsis, Alb < 3,0, Tidak stabil)']
        ]
      },
      { k: 'hari', l: 'Usia bayi: Hari ke-', u: '0–14', v: 1 },
      { k: 'jam', l: 'Tambahan jam', u: '0–23', v: 12 },
      { k: 'tes', l: 'Jenis pemeriksaan', v: 'tsb', o: [['tsb', 'TSB (Darah Serum)'], ['tcb', 'TcB (Kulit Transkutan)']] },
      { k: 'bili', l: 'Kadar Bilirubin Total', u: 'mg/dL', v: 14.5 },
      { k: 'alb', l: 'Albumin (opsional)', u: 'g/dL', opt: true, v: '' },
      { k: 'zoom', l: 'Tampilan grafik', v: 'auto', o: [['auto', 'Otomatis (Zoom/Penuh)'], ['72', 'Fokus 0–72 jam'], ['336', 'Penuh 0–14 hari']] }
    ],
    formula: 'Eskalasi perawatan = Ambang Transfusi Tukar − 2,0 mg/dL (KAS 17)\nJangan kurangi TSB dengan bilirubin direk/terkonjugasi.',
    run(v) {
      if (v.hari < 0 || v.jam < 0 || v.jam > 23 || !(v.bili > 0)) return null;
      const ga = +v.ga;
      const hasRf = (+v.rf === 1) || (v.alb > 0 && v.alb < 3.0);
      const totalJam = Math.round(v.hari * 24 + v.jam);
      const lookupJam = Math.max(1, Math.min(359, totalJam));

      const gaGroup = ga >= 38 ? 38 : ga;
      const ptArr = hasRf ? PT_RF[gaGroup] : PT_NO[ga];
      const etArr = hasRf ? ET_RF[gaGroup] : ET_NO[gaGroup];

      const pt = interpBili(ptArr, lookupJam);
      const et = interpBili(etArr, lookupJam);
      const escLvl = Math.round((et - 2) * 10) / 10;
      const diff = Math.round((pt - v.bili) * 10) / 10;

      // Penentuan Status & Warna Titik
      let status = '';
      let aksi = '';
      let dotColor = '#16A34A';
      let kind = '';

      if (v.bili >= et) {
        status = '🚨 ATAS AMBANG TRANSFUSI TUKAR';
        aksi = 'DARURAT MEDIS: Siapkan transfusi tukar segera (KAS 22–23), fototerapi intensif + hidrasi IV, lab STAT, cek TSB tiap 2 jam.';
        dotColor = '#DC2626';
        kind = 'bad';
      } else if (v.bili >= escLvl) {
        status = '⚠️ ESKALASI PERAWATAN (Escalation of Care)';
        aksi = 'EMERGENCY NICU (KAS 17–20): Konsul dokter anak/NICU cito, lab STAT (Bili total/direk, CBC, Albumin, Crossmatch), fototerapi intensif + hidrasi IV, cek TSB tiap 2 jam.';
        dotColor = '#EA580C';
        kind = 'bad';
      } else if (v.bili >= pt) {
        status = '💡 DI ATAS AMBANG FOTOTERAPI';
        aksi = 'Mulai fototerapi intensif (LED ~475 nm, ≥30 µW/cm²/nm). Pertahankan ASI, cek TSB ulang dalam ≤12 jam, cek CBC & DAT (KAS 10, 12, 14).';
        dotColor = '#0284C7';
        kind = 'bad';
      } else {
        status = '✅ DI BAWAH AMBANG FOTOTERAPI';
        dotColor = '#16A34A';
        if (totalJam < 12) {
          aksi = 'Usia < 12 jam: Grafik tindak lanjut Gambar 7 belum berlaku. Jika kuning < 24 jam, waspada hemolisis & pantau ketat.';
        } else if (diff <= 1.9) {
          aksi = totalJam < 24
            ? 'Tindak lanjut (Gambar 7): Tunda pulang, pertimbangkan fototerapi, ulang TSB 4–8 jam.'
            : 'Tindak lanjut (Gambar 7): Ulang TSB dalam 4–24 jam (tunda pulang & fototerapi / home fototerapi / kontrol ketat).';
        } else if (diff <= 3.4) {
          aksi = 'Tindak lanjut (Gambar 7): Kontrol ulang TSB atau TcB dalam 4–24 jam.';
        } else if (diff <= 5.4) {
          aksi = 'Tindak lanjut (Gambar 7): Kontrol ulang TSB atau TcB dalam 1–2 hari.';
        } else if (diff <= 6.9) {
          aksi = totalJam < 72
            ? 'Tindak lanjut (Gambar 7): Pulang < 72 jam → kontrol dalam 2 hari.'
            : 'Tindak lanjut (Gambar 7): Pulang ≥ 72 jam → evaluasi sesuai penilaian klinis.';
        } else {
          aksi = totalJam < 72
            ? 'Tindak lanjut (Gambar 7): Pulang < 72 jam → kontrol dalam 3 hari.'
            : 'Tindak lanjut (Gambar 7): Pulang ≥ 72 jam → evaluasi sesuai penilaian klinis.';
        }
      }

      // Peringatan khusus TcB (KAS 6) & Albumin < 3.0
      const notes = [];
      if (v.alb > 0 && v.alb < 3.0 && +v.rf === 0) {
        notes.push('Albumin < 3,0 g/dL otomatis mengaktifkan kurva Faktor Risiko Neurotoksisitas!');
      }
      if (v.tes === 'tcb' && (v.bili >= 15 || diff <= 3.0)) {
        notes.push('WAJIB KONFIRMASI TSB DARAH (KAS 6): Nilai TcB ≥ 15 mg/dL atau dalam selisih ≤ 3 mg/dL dari batas fototerapi.');
        kind = 'bad';
      }
      if (totalJam === 0) {
        notes.push('Usia 0 jam menggunakan ambang batas awal jam ke-1.');
      } else if (totalJam > 359) {
        notes.push('Usia > 14 hari: Kurva AAP berhenti di hari ke-14. Jika bayi masih kuning, cek bilirubin direk (KAS 9).');
      }

      const rows = [
        rw('Status Klinis', status, 1),
        rw('Ambang Fototerapi (Jam ke-' + lookupJam + ')', `${nf(pt, 1)} mg/dL`),
        rw('Ambang Eskalasi (ET − 2)', `${nf(escLvl, 1)} mg/dL`),
        rw('Ambang Transfusi Tukar', `${nf(et, 1)} mg/dL`),
        rw('Selisih ke Fototerapi', diff >= 0 ? `−${nf(diff, 1)} mg/dL di bawah batas` : `+${nf(Math.abs(diff), 1)} mg/dL DI ATAS batas`),
        rw('Rekomendasi', aksi)
      ];

      // Hitung Rasio Bilirubin / Albumin jika Albumin diisi
      if (v.alb > 0) {
        const ba = v.bili / v.alb;
        const baCut = ga >= 38 ? (hasRf ? 7.2 : 8.0) : (hasRf ? 6.8 : 7.2);
        rows.push(rw('Rasio B/A (Ambang ≥ ' + nf(baCut, 1) + ')', `${nf(ba, 2)} ${ba >= baCut ? '⚠️ MELEBIHI BATAS' : '(Aman)'}`));
      }

      const chartSvg = renderBiliChart(ptArr, etArr, totalJam, v.bili, v.zoom, dotColor);

      const copyText =
        `[Bilirubin Neonatus AAP 2022]\n` +
        `• Gestasi: ${ga >= 40 ? '≥40' : ga} mgg | Usia: ${v.hari}h ${v.jam}j (${totalJam} jam)\n` +
        `• FR Neurotoksisitas: ${hasRf ? 'Ada (≥1)' : 'Tidak ada'}\n` +
        `• Kadar (${v.tes.toUpperCase()}): ${nf(v.bili, 1)} mg/dL\n` +
        `• Ambang Fototerapi: ${nf(pt, 1)} | Eskalasi: ${nf(escLvl, 1)} | Transfusi Tukar: ${nf(et, 1)} mg/dL\n` +
        `• Status: ${status}\n` +
        `• Tindak Lanjut: ${aksi}`;

      return {
        chart: chartSvg,
        rows,
        msg: notes.join(' '),
        kind,
        copy: copyText
      };
    }
  });

  /* ---------- KALKULATOR 2: LAJU KENAIKAN BILIRUBIN (RATE OF RISE - KAS 7) ---------- */
  const rateCalc = K({
    id: 'bilirot',
    title: 'Laju Kenaikan Bilirubin (Rate of Rise)',
    desc: 'Deteksi dini hemolisis dari 2 kali hasil pemeriksaan TcB atau TSB berurutan (KAS 7).',
    fields: [
      { k: 'b1', l: 'Bilirubin awal', u: 'mg/dL', v: 6.5 },
      { k: 'b2', l: 'Bilirubin terbaru', u: 'mg/dL', v: 10.2 },
      { k: 'dt', l: 'Selang waktu', u: 'jam', v: 12 },
      { k: 'usia', l: 'Usia bayi saat cek', v: 'lt24', o: [['lt24', '24 jam pertama (≤ 24 jam)'], ['gt24', 'Setelah 24 jam (> 24 jam)']] }
    ],
    formula: 'laju = (bilirubin terbaru − awal) ÷ selang waktu (jam)',
    run(v) {
      if (!(v.b1 >= 0) || !(v.b2 >= 0) || !(v.dt > 0)) return null;
      const rate = (v.b2 - v.b1) / v.dt;
      const limit = v.usia === 'lt24' ? 0.3 : 0.2;
      const fast = rate >= limit;

      return {
        rows: [
          rw('Laju Kenaikan', `${nf(rate, 2)} mg/dL/jam`, 1),
          rw('Batas Waspada Hemolisis', `≥ ${nf(limit, 1)} mg/dL/jam`),
          rw('Penilaian (KAS 7)', fast ? '⚠️ KENAIKAN CEPAT — Curiga Hemolisis! Cek DAT.' : rate < 0 ? 'Menurun secara spontan' : 'Laju peningkatan wajar')
        ],
        msg: fast ? 'Kenaikan cepat menandakan potensi hemolisis (inkoagulabilitas ABO/Rh, G6PD). Segera cek DAT bila belum dilakukan.' : '',
        kind: fast ? 'bad' : ''
      };
    }
  });

  /* ---------- KALKULATOR 3: SKOR APGAR INTERAKTIF ---------- */
  const apgar = K({
    id: 'apgar',
    title: 'Skor APGAR Neonatus',
    desc: 'Penilaian adaptasi bayi baru lahir pada menit ke-1 dan menit ke-5.',
    presets: [
      { l: 'Bugar (10)', s: { a: 2, p: 2, g: 2, ac: 2, r: 2 } },
      { l: 'Asfiksia Sedang (5)', s: { a: 1, p: 2, g: 1, ac: 0, r: 1 } }
    ],
    fields: [
      { k: 'a', l: 'A — Appearance (Warna kulit)', v: 2, o: [[0, '0: Biru / pucat seluruh tubuh'], [1, '1: Tubuh merah, ekstremitas biru'], [2, '2: Seluruh tubuh kemerahan']] },
      { k: 'p', l: 'P — Pulse (Denyut jantung)', v: 2, o: [[0, '0: Tidak ada'], [1, '1: < 100 x/menit'], [2, '2: ≥ 100 x/menit']] },
      { k: 'g', l: 'G — Grimace (Refleks rangsangan)', v: 2, o: [[0, '0: Tidak ada respons'], [1, '1: Meringis / gerakan lemah'], [2, '2: Batuk / bersin / menangis kuat']] },
      { k: 'ac', l: 'A — Activity (Tonus otot)', v: 2, o: [[0, '0: Lunglai / lemas'], [1, '1: Fleksi ekstremitas sedikit'], [2, '2: Gerak aktif']] },
      { k: 'r', l: 'R — Respiration (Usaha napas)', v: 2, o: [[0, '0: Tidak ada napas'], [1, '1: Lemah / merintih / tidak teratur'], [2, '2: Menangis kuat / teratur']] }
    ],
    formula: '7–10: Bugar (Normal) · 4–6: Asfiksia Ringan-Sedang · 0–3: Asfiksia Berat',
    run(v) {
      const s = (+v.a) + (+v.p) + (+v.g) + (+v.ac) + (+v.r);
      let kat = 'Bugar / Normal (7–10)';
      let kind = '';
      if (s <= 3) { kat = 'Asfiksia Berat (0–3) — Resusitasi Aktif Segera'; kind = 'bad'; }
      else if (s <= 6) { kat = 'Asfiksia Ringan-Sedang (4–6) — Pantau & Stimulasi/VTP'; kind = 'bad'; }

      return {
        rows: [
          rw('Total Skor APGAR', `${s} / 10`, 1),
          rw('Interpretasi', kat)
        ],
        kind
      };
    }
  });

  /* ---------- KARTU REFERENSI KLINIS AAP 2022 ---------- */
  const faktor = C('Faktor Risiko (Tabel 1 vs Tabel 2 AAP 2022)', `
    ${H4('Faktor Risiko Hiperbilirubinemia (Tabel 1)')}
    ${UL([
      'Usia gestasi lebih muda (makin rendah di bawah 40 minggu, risiko makin tinggi).',
      'Kuning muncul dalam 24 jam pertama setelah lahir.',
      'Kadar TcB/TSB sebelum pulang mendekati ambang fototerapi atau naik cepat (≥ 0,3 / ≥ 0,2 mg/dL/jam).',
      'Riwayat saudara/orang tua butuh fototerapi atau transfusi tukar; keturunan dengan risiko G6PD.',
      'ASI eksklusif dengan asupan suboptimal, sefalhematoma/memar luas, Down syndrome, bayi makrosomia ibu DM.'
    ])}
    ${H4('Faktor Risiko Neurotoksisitas (Tabel 2 — Menurunkan Ambang Terapi!)')}
    ${UL([
      'Usia gestasi <b>< 38 minggu</b> (otomatis dihitung saat memilih gestasi 35–37 minggu).',
      '<b>Albumin < 3,0 g/dL</b>.',
      '<b>Penyakit hemolitik isoimun (DAT positif)</b>, defisiensi <b>G6PD</b>, atau hemolisis lain.',
      '<b>Sepsis</b> atau <b>ketidakstabilan klinis bermakna</b> dalam 24 jam terakhir.'
    ])}
  `);

  const foto = C('Fototerapi Intensif, Stop & Kontrol Rebound', `
    ${UL([
      '<b>Spesifikasi Fototerapi Intensif:</b> Lampu LED biru spektrum sempit (~475 nm, rentang 460–490 nm) dengan iradiasi minimal <b>30 µW/cm²/nm</b> ke permukaan kulit seluas mungkin.',
      '<b>ASI tetap dilanjutkan:</b> Menjeda fototerapi sebentar untuk menyusui tidak menurunkan efektivitas (kecuali TSB mendekati batas eskalasi).',
      '<b>KAS 2 (Larangan):</b> Jangan memberi air putih atau air gula/dekstrosa oral untuk menurunkan kuning!',
      '<b>KAS 12 (Pemantauan):</b> Cek TSB pertama dalam <b>≤ 12 jam</b> setelah mulai fototerapi (jangan pakai TcB di kulit yang terpapar sinar!).',
      '<b>KAS 15 (Menghentikan Terapi):</b> Opsi stop jika TSB turun <b>≥ 2 mg/dL di bawah ambang</b> saat terapi dimulai.',
      '<b>KAS 16 (Cek Rebound):</b> Risiko tinggi rebound (mulai fototerapi < 48 jam, DAT+, hemolitik) → cek TSB <b>6–12 jam</b> setelah stop + ulang besoknya.'
    ])}
  `);

  const eskalasi = C('Eskalasi Perawatan & Ikterus Berkepanjangan', `
    ${H4('Protokol Darurat Eskalasi (KAS 17–23)')}
    ${UL([
      'Dipicu bila TSB mencapai <b>2 mg/dL di bawah ambang transfusi tukar</b>.',
      'Kirim lab <b>STAT</b>: Bilirubin total & direk, darah lengkap, albumin, kimia darah, golongan darah & <i>crossmatch</i>.',
      'Pasang hidrasi IV + fototerapi intensif cito + konsul NICU segera. Ukur TSB minimal <b>tiap 2 jam</b>.',
      'Pada hemolitik isoimun (DAT+), dapat dipertimbangkan <b>IVIG 0,5–1 g/kg</b> habis dalam 2 jam (KAS 21).',
      'Tanda <b>Ensefalopati Bilirubin Akut</b> (hipertonia, opistotonus, melengking, apnea): Transfusi tukar cito!'
    ])}
    ${H4('Kuning Berkepanjangan / Kolestasis (KAS 9)')}
    ${UL([
      'Bayi ASI masih kuning pada usia <b>3–4 minggu</b>, atau bayi formula masih kuning pada <b>2 minggu</b> → wajib cek <b>Bilirubin Total & Direk/Terkonjugasi</b>.',
      'Waspada atresia bilier jika bilirubin direk <b>> 1,0 mg/dL</b> atau terkonjugasi <b>≥ 0,3 mg/dL</b> (aturan lama >20% total sudah dihapus).'
    ])}
    ${N('info', 'Pedoman AAP 2022 dirancang untuk fasilitas dengan fototerapi intensif dan kontrol terjamin. Penyesuaian klinis tetap mengikuti SPO RS & advis dokter anak.')}
  `);

  return PH('Neonatus & Ikterus', 'Kalkulator & grafik kurva hiperbilirubinemia presisi (AAP 2022 untuk ≥ 35 minggu), laju kenaikan bilirubin, dan skor APGAR.') +
    ST([biliCalc]) +
    GR([rateCalc, apgar]) +
    GR([faktor, foto]) +
    ST([eskalasi]);
}