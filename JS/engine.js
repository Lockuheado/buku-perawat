/**
 * UI HELPERS & CALCULATOR ENGINE
 * Dipakai bersama oleh seluruh file panel dan app.js
 */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

// Format angka aman (tidak salah ubah null menjadi 0)
const nf = (n, d = 1) => {
  if (typeof n !== 'number' || !Number.isFinite(n)) return '–';
  return n.toLocaleString('id-ID', { maximumFractionDigits: d, minimumFractionDigits: 0 });
};

const esc = s => String(s).replace(/[&<>'"]/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  "'": '&#39;',
  '"': '&quot;'
}[c]));

const strip = s => String(s).replace(/<[^>]*>/g, '');

// Komponen HTML Helper
const T = (head, rows, o = {}) => {
  const th = head.map(x => `<th>${x}</th>`).join('');
  const tb = rows
    .map(r => `<tr>${r.map((x, i) => (i === 0 && !o.nofirst ? `<th scope="row">${x}</th>` : `<td>${x}</td>`)).join('')}</tr>`)
    .join('');
  return `<div class="tw"><table><thead><tr>${th}</tr></thead><tbody>${tb}</tbody></table></div>`;
};

const NOTE_L = { tip: 'Tips', warn: 'Awas', info: 'Catatan', key: 'Hafalkan' };
const N = (k, t) => `<p class="note ${k === 'tip' ? '' : k}"><b>${NOTE_L[k] || 'Info'}</b>${t}</p>`;
const FM = t => `<p class="fm">${t}</p>`;
const UL = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const OL = a => `<ol>${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const C = (title, body, id) => `<article class="card"${id ? ` id="${id}"` : ''} data-title="${esc(strip(title))}"><h3>${title}</h3>${body}</article>`;
const GR = a => `<div class="grid">${a.join('')}</div>`;
const ST = a => `<div class="stack">${a.join('')}</div>`;
const PH = (t, d) => `<header class="ph"><h2><span>${t}</span></h2><p>${d}</p></header>`;
const H4 = t => `<h4>${t}</h4>`;
const rw = (l, v, big) => [l, v, big ? 1 : 0];

// Data bersama faktor tetes infus
const FK = [
  [20, 'Makro 20 tetes/mL'],
  [15, 'Makro 15 tetes/mL'],
  [10, 'Makro 10 tetes/mL'],
  [60, 'Mikro 60 tetes/mL']
];

const tpmTable = fk => {
  const vols = [100, 250, 500, 1000];
  const jam = [1, 2, 3, 4, 6, 8, 12, 24];
  return T(
    ['Volume / waktu', ...jam.map(j => `${j} jam`)],
    vols.map(v => [`${v} mL`, ...jam.map(j => nf(Math.round((v * fk) / (j * 60)), 0))])
  );
};

// Mesin Pendaftaran & Eksekusi Kalkulator
const CALCS = {};

function K(c) {
  CALCS[c.id] = c;
  const fieldsHtml = c.fields.map(fd => {
    const id = `${c.id}-${fd.k}`;
    if (fd.o) {
      const opts = fd.o.map(o => `<option value="${o[0]}"${String(o[0]) === String(fd.v) ? ' selected' : ''}>${o[1]}</option>`).join('');
      return `<label class="fld" for="${id}"><span>${fd.l}</span><select id="${id}" data-k="${fd.k}">${opts}</select></label>`;
    }
    const isDate = fd.t === 'date';
    const isText = fd.t === 'text';
    const attrs = (isDate || isText) ? '' : ' inputmode="decimal" autocomplete="off"';
    return `<label class="fld" for="${id}"><span>${fd.l}${fd.u ? ` <i>${fd.u}</i>` : ''}</span><input id="${id}" data-k="${fd.k}" type="${isDate ? 'date' : 'text'}"${attrs} value="${fd.v == null ? '' : esc(fd.v)}"></label>`;
  }).join('');

  const presetsHtml = c.presets
    ? `<div class="chips">${c.presets.map((p, i) => `<button type="button" data-p="${i}">${p.l}</button>`).join('')}</div>`
    : '';

  return `<article class="card calc" id="calc-${c.id}" data-id="${c.id}" data-title="${esc(c.title)}">
    <h3>${c.title}</h3>
    <p class="desc">${c.desc || ''}</p>
    ${presetsHtml}
    <div class="fields">${fieldsHtml}</div>
    <div class="res" id="res-${c.id}" aria-live="polite"></div>
    ${c.formula ? FM(c.formula) : ''}
  </article>`;
}

function runCalc(c) {
  if (!c) return;
  const root = $('#calc-' + c.id);
  if (!root) return;

  const v = {};
  let bad = false;

  c.fields.forEach(fd => {
    const el = root.querySelector(`[data-k="${fd.k}"]`);
    if (!el) return;
    if (fd.o) {
      v[fd.k] = el.value;
      return;
    }
    if (fd.t === 'date') {
      v[fd.k] = el.value;
      if (!el.value) bad = true;
      return;
    }
    if (fd.t === 'text') {
      v[fd.k] = String(el.value).trim();
      if (!v[fd.k] && !fd.opt) bad = true;
      return;
    }
    const raw = String(el.value).trim().replace(',', '.');
    const n = raw === '' && fd.opt ? 0 : parseFloat(raw);
    v[fd.k] = n;
    if (!Number.isFinite(n)) bad = true;
  });

  const out = $('#res-' + c.id);
  if (!out) return;

  if (bad) {
    out.innerHTML = '<p class="empty">Isi semua kolom untuk melihat hasil.</p>';
    return;
  }

  if (typeof F === 'undefined') {
    out.innerHTML = '<p class="rmsg bad">Error: File <b>JS/formulas.js</b> belum terbaca! Cek nama file, lokasi di dalam folder JS, dan pastikan sudah di-Save.</p>';
    return;
  }

  let r = null;
  try {
    r = c.run(v);
  } catch (e) {
    console.error('Error di kalkulator ' + c.id + ':', e);
    out.innerHTML = `<p class="rmsg bad">Terjadi error sistem: ${esc(e.message)}</p>`;
    return;
  }

  if (!r) {
    out.innerHTML = '<p class="empty">Periksa lagi angkanya. Nilai harus lebih dari nol dan masuk akal.</p>';
    return;
  }

  // Siapkan teks untuk disalin (mendukung format khusus r.copy untuk SBAR/SOAP)
  const textToCopy = r.copy || (
    `[${c.title}]\n` +
    r.rows.map(x => `• ${x[0]}: ${x[1]}`).join('\n') +
    (r.msg ? `\nCatatan: ${r.msg}` : '')
  );

  out.innerHTML = (r.chart ? `<div class="chart-wrap">${r.chart}</div>` : '') +
    r.rows
      .map(x => `<div class="r${x[2] ? ' big' : ''}"><span>${x[0]}</span><b>${x[1]}</b></div>`)
      .join('') +
    (r.msg ? `<p class="rmsg ${r.kind || ''}">${r.msg}</p>` : '') +
    `<button type="button" class="btn-copy" data-copy="${esc(textToCopy)}">📋 Salin Hasil</button>`;
}

// Event delegation untuk input teks, select dropdown, dan tombol preset
document.addEventListener('input', e => {
  const card = e.target.closest?.('.calc');
  if (card && CALCS[card.dataset.id]) runCalc(CALCS[card.dataset.id]);
});

document.addEventListener('change', e => {
  const card = e.target.closest?.('.calc');
  if (card && CALCS[card.dataset.id]) runCalc(CALCS[card.dataset.id]);
});

document.addEventListener('click', e => {
  const btn = e.target.closest?.('.chips button');
  if (!btn) return;
  const card = btn.closest('.calc');
  if (!card) return;
  const c = CALCS[card.dataset.id];
  const preset = c?.presets?.[+btn.dataset.p];
  if (!preset) return;
  Object.keys(preset.s).forEach(k => {
    const el = card.querySelector(`[data-k="${k}"]`);
    if (el) el.value = preset.s[k];
  });
  runCalc(c);
});

// Handler tombol Salin Hasil
document.addEventListener('click', e => {
  const btn = e.target.closest?.('.btn-copy');
  if (!btn) return;
  const text = btn.dataset.copy;
  if (!text) return;

  navigator.clipboard.writeText(text).then(() => {
    const oldText = btn.textContent;
    btn.textContent = '✅ Hasil Tersalin!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = oldText;
      btn.classList.remove('copied');
    }, 1800);
  }).catch(err => {
    console.error('Gagal menyalin:', err);
  });
});