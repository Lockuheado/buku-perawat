/**
 * PURE CLINICAL FORMULAS ENGINE (F)
 * Berisi seluruh rumus matematika & klinis keperawatan (29 fungsi).
 */
const F = {
  // --- INFUS & CAIRAN ---
  tetes(v, j, m, fk) {
    if (j < 0 || m < 0) return null;
    const t = j * 60 + m;
    if (!(v > 0) || !(t > 0) || !(fk > 0)) return null;
    const g = (v * fk) / t;
    return { g, mlj: (v * 60) / t, dt: 60 / g, t };
  },

  lama(v, fk, g) {
    if (!(v > 0) || !(fk > 0) || !(g > 0)) return null;
    const m = Math.round((v * fk) / g);
    return { m, j: Math.floor(m / 60), s: m % 60 };
  },

  hs(bb) {
    if (!(bb > 0)) return null;
    const day = bb <= 10 ? 100 * bb : bb <= 20 ? 1000 + 50 * (bb - 10) : 1500 + 20 * (bb - 20);
    const hr = bb <= 10 ? 4 * bb : bb <= 20 ? 40 + 2 * (bb - 10) : 60 + (bb - 20);
    return { day, hr };
  },

  bakar(bb, p, f) {
    if (!(bb > 0) || !(p > 0) || !(f > 0)) return null;
    const tot = f * bb * p;
    return { tot, h8: tot / 2, r8: tot / 16, r16: tot / 32 };
  },

  rehid(bb, tua, lv) {
    if (!(bb > 0)) return null;
    if (lv === 'B') {
      const tot = 75 * bb;
      return { b: true, tot, r: tot / 3 };
    }
    const a = 30 * bb;
    const b2 = 70 * bb;
    const t1 = tua === 'bayi' ? 1 : 0.5;
    const t2 = tua === 'bayi' ? 5 : 2.5;
    return { b: false, a, b2, t1, t2, r1: a / t1, r2: b2 / t2, tot: 100 * bb };
  },

  // --- DOSIS OBAT ---
  dosis(D, H, V) {
    if (!(D > 0) || !(H > 0) || !(V > 0)) return null;
    return (D / H) * V;
  },

  mgkg(mk, bb, jenis, fr, conc) {
    if (!(mk > 0) || !(bb > 0) || !(fr > 0) || !(conc > 0)) return null;
    const kali = jenis === 'kali' ? mk * bb : (mk * bb) / fr;
    const hari = jenis === 'kali' ? kali * fr : mk * bb;
    return { kali, hari, ml: kali / conc };
  },

  enc(c1, c2, v2) {
    if (!(c1 > 0) || !(c2 > 0) || !(v2 > 0) || c2 > c1) return null;
    const v1 = (c2 * v2) / c1;
    return { v1, p: v2 - v1 };
  },

  drip(mode, d, bb, amt, vol) {
    if (!(d > 0) || !(amt > 0) || !(vol > 0)) return null;
    const c = amt / vol;
    let ph;
    if (mode === 'mcgkgmin') {
      if (!(bb > 0)) return null;
      ph = (d * bb * 60) / 1000;
    } else if (mode === 'mcgmin') {
      ph = (d * 60) / 1000;
    } else if (mode === 'mgjam' || mode === 'ujam') {
      ph = d;
    } else if (mode === 'mgkgjam') {
      if (!(bb > 0)) return null;
      ph = d * bb;
    } else {
      return null;
    }
    return { rate: ph / c, c };
  },

  pompa(rate, bb, amt, vol) {
    if (!(rate > 0) || !(bb > 0) || !(amt > 0) || !(vol > 0)) return null;
    const cm = (amt / vol) * 1000;
    const mcgmin = (rate * cm) / 60;
    return { mcgmin, mcgkgmin: mcgmin / bb, mgj: (rate * amt) / vol };
  },

  konv(k, x) {
    if (typeof x !== 'number' || !Number.isFinite(x)) return null;
    const M = {
      'g-mg': x * 1000,
      'mg-g': x / 1000,
      'mg-mcg': x * 1000,
      'mcg-mg': x / 1000,
      'kg-lb': x * 2.2046,
      'lb-kg': x / 2.2046,
      'c-f': (x * 9) / 5 + 32,
      'f-c': ((x - 32) * 5) / 9,
      'gl-mmol': x / 18,
      'mmol-gl': x * 18,
      'sdt-ml': x * 5,
      'ml-sdt': x / 5,
      'sdm-ml': x * 15,
      'ml-sdm': x / 15
    };
    return M[k] ?? null;
  },

  // --- KEBUTUHAN OKSIGEN (BARU) ---
  fio2(alat, flow, spo2, targetKondisi) {
    const fl = parseFloat(flow);
    if (!(fl > 0)) return null;

    let estFio2 = 21;
    let minFlow = 1;
    let maxFlow = 6;
    let tipeAlat = 'Low Flow (Arus Rendah)';
    let catatanAlat = '';

    switch (alat) {
      case 'kanul':
        minFlow = 1; maxFlow = 6;
        tipeAlat = 'Low Flow (Arus Rendah)';
        estFio2 = Math.min(44, Math.round(20 + 4 * fl));
        if (fl > 6) catatanAlat = 'Aliran > 6 Lpm tidak menambah FiO₂ secara signifikan dan mengeringkan mukosa hidung.';
        break;
      case 'simple':
        minFlow = 5; maxFlow = 10;
        tipeAlat = 'Low Flow (Masker Sederhana)';
        estFio2 = Math.min(60, Math.max(40, Math.round(40 + (fl - 5) * 4)));
        if (fl < 5) catatanAlat = 'Awas: Aliran < 5 Lpm berisiko penumpukan CO₂ (rebreathing) di dalam masker!';
        break;
      case 'rm':
        minFlow = 6; maxFlow = 10;
        tipeAlat = 'Masker Rebreathing (RM)';
        estFio2 = Math.min(80, Math.max(60, Math.round(60 + (fl - 6) * 5)));
        catatanAlat = 'Pastikan kantong reservoir tetap mengembang minimal 2/3 bagian saat inspirasi.';
        break;
      case 'nrm':
        minFlow = 10; maxFlow = 15;
        tipeAlat = 'Non-Rebreathing Mask (NRM)';
        estFio2 = Math.min(95, Math.max(80, Math.round(80 + (fl - 10) * 3)));
        if (fl < 10) catatanAlat = 'NRM membutuhkan minimal 10–15 Lpm agar kantong reservoir tidak kempis.';
        break;
      case 'venturi':
        minFlow = 2; maxFlow = 15;
        tipeAlat = 'High Flow / FiO₂ Terkontrol Presisi';
        estFio2 = fl <= 3 ? 24 : fl <= 5 ? 28 : fl <= 8 ? 35 : fl <= 11 ? 40 : 50;
        catatanAlat = 'FiO₂ presisi mengikuti warna adaptor/nozzle Venturi. Pilihan utama pasien PPOK.';
        break;
      case 'hfnc':
        minFlow = 20; maxFlow = 60;
        tipeAlat = 'High Flow Nasal Cannula (HFNC)';
        estFio2 = '21–100% (Diatur di Blender)';
        catatanAlat = 'Aliran tinggi berpemanas & berpelembap aktif. Memberikan efek PEEP ringan dan mengurangi kerja napas.';
        break;
      default:
        return null;
    }

    let evalSpo2 = 'Belum diisi';
    let isBad = false;
    const sp = parseFloat(spo2);

    if (sp > 0) {
      if (targetKondisi === 'ppok') {
        if (sp < 88) {
          evalSpo2 = `SpO₂ ${sp}% (Di bawah target aman PPOK 88–92%)`;
          isBad = true;
        } else if (sp > 93) {
          evalSpo2 = `SpO₂ ${sp}% (Waspada hiperoksia! Turunkan aliran perlahan)`;
        } else {
          evalSpo2 = `SpO₂ ${sp}% (Optimal sesuai target PPOK 88–92%)`;
        }
      } else {
        if (sp < 94) {
          evalSpo2 = `SpO₂ ${sp}% (Di bawah target normal 94–98%)`;
          isBad = true;
        } else {
          evalSpo2 = `SpO₂ ${sp}% (Optimal dalam target normal 94–98%)`;
        }
      }
    }

    return {
      estFio2: typeof estFio2 === 'number' ? `${estFio2}%` : estFio2,
      tipeAlat,
      rentangFlow: `${minFlow} – ${maxFlow} L/menit`,
      catatanAlat,
      evalSpo2,
      isBad
    };
  },

  tabung(faktor, psi, flow, safePsi = 200) {
    const f = parseFloat(faktor);
    const p = parseFloat(psi);
    const fl = parseFloat(flow);
    const safe = parseFloat(safePsi) || 200;
    if (!(f > 0) || !(p > 0) || !(fl > 0)) return null;

    const psiTersedia = Math.max(0, p - safe);
    const totalMenit = Math.round((psiTersedia * f) / fl);
    const jam = Math.floor(totalMenit / 60);
    const menit = totalMenit % 60;
    const sisaLiter = Math.round(psiTersedia * f);
    const habisJam = new Date(Date.now() + totalMenit * 60000).toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    });

    return { totalMenit, jam, menit, sisaLiter, habisJam, isLow: totalMenit < 30 };
  },

  // --- GULA DARAH ---
  d40(g, pct) {
    if (!(g > 0) || !(pct > 0)) return null;
    return g / (pct / 100);
  },

  gir(rate, pct, bb, target) {
    if (!(bb > 0) || !(pct > 0)) return null;
    return {
      g: rate > 0 ? (rate * pct * 10) / (60 * bb) : null,
      r: target > 0 ? (target * bb * 60) / (pct * 10) : null
    };
  },

  lab(na, cl, hco3, gd, bun, alb) {
    const ag = na - (cl + hco3);
    return {
      ag,
      agc: alb > 0 ? ag + 2.5 * (4 - alb) : null,
      nac: na + (1.6 * (gd - 100)) / 100,
      nac2: na + (2.4 * (gd - 100)) / 100,
      oe: 2 * na + gd / 18,
      ot: bun > 0 ? 2 * na + gd / 18 + bun / 2.8 : null
    };
  },

  a1c(a) {
    if (!(a > 0)) return null;
    const mg = 28.7 * a - 46.7;
    return { mg, mm: mg / 18.016 };
  },

  ins(tdd, rule, gd, tg, cho) {
    if (!(tdd > 0)) return null;
    const isf = rule / tdd;
    const icr = 500 / tdd;
    const kor = gd > tg ? (gd - tg) / isf : 0;
    const mk = cho > 0 ? cho / icr : 0;
    return { isf, icr, kor, mk, tot: kor + mk };
  },

  insdrip(bb, upk, u, vol) {
    if (!(bb > 0) || !(upk > 0) || !(u > 0) || !(vol > 0)) return null;
    const uh = upk * bb;
    return { uh, ml: uh / (u / vol) };
  },

  // --- RUMUS KLINIS & LAB ---
  bmi(bb, tb) {
    if (!(bb > 0) || !(tb > 0)) return null;
    const m = tb / 100;
    return bb / (m * m);
  },

  bsa(bb, tb) {
    if (!(bb > 0) || !(tb > 0)) return null;
    return Math.sqrt((tb * bb) / 3600);
  },

  map(s, d) {
    if (!(s > 0) || !(d > 0) || s <= d) return null;
    return { map: (s + 2 * d) / 3, pp: s - d };
  },

  crcl(u, bb, cr, w) {
    if (!(u > 0) || !(bb > 0) || !(cr > 0)) return null;
    return (((140 - u) * bb) / (72 * cr)) * (w ? 0.85 : 1);
  },

  balans(bb, t, oral, infus, urin, lain) {
    if (!(bb > 0)) return null;
    const temp = t > 0 ? t : 36.8;
    const iwl = 15 * bb + (temp > 36.8 ? 200 * (temp - 36.8) : 0);
    const met = 5 * bb;
    const inn = (oral || 0) + (infus || 0) + met;
    const out = (urin || 0) + (lain || 0) + iwl;
    return { iwl, met, inn, out, bal: inn - out };
  },

  kal(bb, tb, u, g, f) {
    if (!(bb > 0) || !(tb > 0) || !(u > 0)) return null;
    const b = 10 * bb + 6.25 * tb - 5 * u + (g === 'L' ? 5 : -161);
    return { bmr: b, tot: b * f };
  },

  hpl(iso, nowMs = Date.now()) {
    if (!iso) return null;
    const p = iso.split('-').map(Number);
    if (p.length !== 3 || p.some(isNaN)) return null;
    const hp = Date.UTC(p[0], p[1] - 1, p[2]);
    const now = new Date(nowMs);
    const td = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    const days = Math.floor((td - hp) / 86400000);
    return {
      hpl: new Date(Date.UTC(p[0] + 1, p[1] - 1 - 3, p[2] + 7)),
      days,
      w: Math.floor(days / 7),
      r: days % 7
    };
  },

  anak(u) {
    if (!(u > 0) || u > 12) return null;
    const bln = u * 12;
    const bb = u < 1 ? bln / 2 + 4 : u < 6 ? (u + 4) * 2 : 3 * u + 7;
    const hipo = u < 1 ? 70 : u <= 10 ? 70 + 2 * u : 90;
    const r = { bb, hipo };
    if (u >= 1) {
      r.unc = u / 4 + 4;
      r.cuf = u / 4 + 3.5;
      r.dep = r.cuf * 3;
    }
    return r;
  },

  prc(hbt, hba, bb) {
    const d = hbt - hba;
    if (!(d > 0) || !(bb > 0)) return null;
    const prc = 3 * bb * d;
    const wb = 6 * bb * d;
    // Perbaikan klinis: estimasi kantong berdasarkan volume riil (~250 mL per kantong PRC)
    const kantong = Math.round((prc / 250) * 10) / 10;
    return { prc, wb, kantong, dHb: d };
  },

  news(rr, sp, o2, sbp, hr, av, t) {
    const a = rr <= 8 ? 3 : rr <= 11 ? 1 : rr <= 20 ? 0 : rr <= 24 ? 2 : 3;
    const b = sp <= 91 ? 3 : sp <= 93 ? 2 : sp <= 95 ? 1 : 0;
    const c = String(o2) === '1' ? 2 : 0;
    const d = sbp <= 90 ? 3 : sbp <= 100 ? 2 : sbp <= 110 ? 1 : sbp <= 219 ? 0 : 3;
    const e = hr <= 40 ? 3 : hr <= 50 ? 1 : hr <= 90 ? 0 : hr <= 110 ? 1 : hr <= 130 ? 2 : 3;
    const f = av === 'A' ? 0 : 3;
    const g = t <= 35 ? 3 : t <= 36 ? 1 : t <= 38 ? 0 : t <= 39 ? 1 : 2;
    const all = [a, b, c, d, e, f, g];
    return { tot: all.reduce((x, y) => x + y, 0), any3: all.some(x => x === 3), all };
  }
};