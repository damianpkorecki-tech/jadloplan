'use strict';
// Jadłoplan: własne przepisy, plan posiłków z dniami gotowania, lista zakupów pod wybrane sklepy, kcal, makro i mikro.
// Wszystkie dane zostają w telefonie (localStorage).

/* ---------- stałe ---------- */
const FREE_RECIPES = 1;       // limit własnych przepisów w wersji darmowej
const PREMIUM_RECIPES = 20;   // limit własnych przepisów w Premium
const FREE_WEEKS = 2;         // darmowy plan: bieżący i następny tydzień
const DOW = ['niedz', 'pon', 'wt', 'śr', 'czw', 'pt', 'sob'];
const DOW_FULL = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];
const MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const MEAL_NAMES = {
  1: ['Posiłek'],
  2: ['Śniadanie', 'Obiad'],
  3: ['Śniadanie', 'Obiad', 'Kolacja'],
  4: ['Śniadanie', 'II śniadanie', 'Obiad', 'Kolacja'],
  5: ['Śniadanie', 'II śniadanie', 'Obiad', 'Podwieczorek', 'Kolacja'],
};
// Jaka część dziennych kalorii przypada na każdy posiłek (im mniej posiłków, tym większe porcje).
const MEAL_SHARE = {
  2: [0.45, 0.55],
  3: [0.30, 0.40, 0.30],
  4: [0.25, 0.15, 0.35, 0.25],
  5: [0.25, 0.10, 0.35, 0.10, 0.20],
};
const MIN_MEALS = 2, MAX_MEALS = 5;
const PORTION_MIN = 0.5, PORTION_MAX = 2.5;  // granice automatycznej wielkości porcji
const THEMES = [['zielony', 'Zielony', '#2f6b4f'], ['morski', 'Morski', '#1f6a8a'], ['pomaranczowy', 'Pomarańczowy', '#c2622d'], ['sliwkowy', 'Śliwkowy', '#7a3f73']];
const STORE_PRESETS = ['Biedronka', 'Lidl', 'Kaufland', 'Auchan', 'Carrefour', 'Dino', 'Netto', 'Żabka', 'Targ / warzywniak'];
const ACTIVITY = [[1.2, 'Mało ruchu (praca siedząca)'], [1.375, 'Lekki ruch (1–3 treningi w tyg.)'], [1.55, 'Średni (3–5 treningów)'], [1.725, 'Duży (codzienny trening)']];
const GOALS = [[-0.15, 'Chcę schudnąć'], [0, 'Chcę utrzymać wagę'], [0.1, 'Chcę przytyć']];

/* ---------- daty ---------- */
const pad = x => String(x).padStart(2, '0');
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
const todayKey = () => keyOf(today());
const mondayOf = d => addDays(d, -((d.getDay() + 6) % 7));
const ddmm = d => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`;
const dayLabel = d => `${DOW[d.getDay()]} ${ddmm(d)}`;
const longDate = d => `${DOW_FULL[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
const daysBetween = (a, b) => Math.round((b - a) / 864e5);

/* ---------- stan ---------- */
const KEY = 'jadloplan-v1';
function defaults() {
  return {
    v: 1, onboarded: false, premium: false,
    settings: {
      meals: MEAL_NAMES[3].slice(), shopDays: [1, 4], cookDays: [0, 3], stores: ['Lidl'], catStore: {},
      kcal: 2000, sex: 'm', autoPortions: true, theme: 'zielony', profile: { age: 35, weight: 80, height: 178, act: 1.375, goal: 0 },
    },
    products: {}, prodStore: {}, recipes: {}, plan: {}, eaten: {}, shop: {}, extra: {}, weights: {},
  };
}
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch { S = null; }
if (!S) S = defaults();
// Przykładowe przepisy: dokładamy nowe z kolejnych wersji, ale nie przywracamy tych, które użytkownik usunął.
const SAMPLES_V = 3;
if ((S.samplesV || 0) < SAMPLES_V) {
  const known = new Set(S.knownSamples || []);
  SAMPLES.forEach(r => { if (!known.has(r.id) && !S.recipes[r.id]) S.recipes[r.id] = { ...r, sample: true }; known.add(r.id); });
  S.knownSamples = [...known]; S.samplesV = SAMPLES_V;
}
// Uzupełnienie ustawień ze starszych wersji: liczba posiłków 2–5, porcje dopasowane do celu, motyw.
{
  const st = S.settings;
  if (st.meals.length > MAX_MEALS) st.meals = st.meals.slice(0, MAX_MEALS);
  if (st.meals.length < MIN_MEALS) st.meals = MEAL_NAMES[3].slice();
  st.autoPortions ??= true;
  st.theme ??= 'zielony';
}
let saveTimer;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('Nie udało się zapisać danych'); } }, 150);
}
const set = () => S.settings;
const isPremium = () => !!S.premium;
const meals = () => set().meals;

/* ---------- formatowanie ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => { const x = parseFloat(String(v).replace(',', '.')); return isFinite(x) ? x : null; };
const fmt = (x, d = 1) => x == null ? '–' : (Math.round(x * 10 ** d) / 10 ** d).toString().replace('.', ',');
const r0 = x => Math.round(x || 0);
const grams = g => g < 1000 ? `${r0(g)} g` : `${fmt(g / 1000, 2)} kg`;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const plural = (n, one, few, many) => n === 1 ? one : (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) ? few : many;

/* ---------- produkty i wartości odżywcze ---------- */
const product = id => S.products[id] || PRODUCTS[id];
const allProducts = () => [...Object.values(PRODUCTS), ...Object.values(S.products)];
const catName = id => (CATS.find(c => c[0] === id) || [, 'Inne'])[1];
function emptyN() { const m = {}; MICRO.forEach(x => { m[x[0]] = 0; }); return { kcal: 0, b: 0, t: 0, w: 0, m }; }
function addN(acc, p, g) {
  if (!p || !g) return acc;
  const f = g / 100;
  acc.kcal += p.kcal * f; acc.b += p.b * f; acc.t += p.t * f; acc.w += p.w * f;
  MICRO.forEach(([k]) => { acc.m[k] += (p.m?.[k] || 0) * f; });
  return acc;
}
function scaleN(n, f) {
  const o = { kcal: n.kcal * f, b: n.b * f, t: n.t * f, w: n.w * f, m: {} };
  MICRO.forEach(([k]) => { o.m[k] = n.m[k] * f; });
  return o;
}
function sumN(list) {
  const acc = emptyN();
  list.forEach(n => { acc.kcal += n.kcal; acc.b += n.b; acc.t += n.t; acc.w += n.w; MICRO.forEach(([k]) => { acc.m[k] += n.m[k]; }); });
  return acc;
}
const recipe = id => S.recipes[id];
function recipeTotal(r) { return r.items.reduce((acc, [pid, g]) => addN(acc, product(pid), g), emptyN()); }
const perPortion = r => scaleN(recipeTotal(r), 1 / Math.max(1, r.portions || 1));
const norm = k => { const x = MICRO.find(m => m[0] === k); return set().sex === 'f' ? x[4] : x[3]; };
// Gotowe przepisy oznaczone jako Premium: darmowy użytkownik widzi nazwę i kalorie, ale nie otworzy ani nie zaplanuje.
const FREE_SAMPLES = new Set(['s1', 's2', 's3', 's4', 's5', 's6', 's8', 's12', 's13', 's26', 's28', 's29', 's30', 's34', 's35']);
const PREMIUM_SAMPLES_N = SAMPLES.filter(r => !FREE_SAMPLES.has(r.id)).length;
const isLocked = r => !!r && r.sample && !FREE_SAMPLES.has(r.id) && !isPremium();
const ownLimit = () => isPremium() ? PREMIUM_RECIPES : FREE_RECIPES;
const ownRecipes = () => Object.values(S.recipes).filter(r => !r.sample);

/* ---------- plan ---------- */
const slots = k => S.plan[k] || [];
const entry = (k, i) => slots(k)[i] || null;
function setEntry(k, i, val) {
  const arr = (S.plan[k] ??= []);
  arr[i] = val;
  if (!arr.some(Boolean)) delete S.plan[k];
}
const isCookDay = d => set().cookDays.includes(d.getDay());
const isShopDay = d => set().shopDays.includes(d.getDay());
// Ile kcal powinien mieć dany posiłek, żeby dzień sumował się do celu.
const mealTarget = i => Math.round(set().kcal * (MEAL_SHARE[meals().length] || [])[i] || set().kcal / meals().length);
// Wielkość porcji (1 = jedna porcja z przepisu). Przy włączonym dopasowaniu porcja rośnie lub maleje do celu kcal posiłku.
function portionF(e, i) {
  const r = e && recipe(e.r); if (!r) return 1;
  if (!set().autoPortions) return e.n || 1;
  const base = perPortion(r).kcal;
  if (!base) return 1;
  const f = Math.min(PORTION_MAX, Math.max(PORTION_MIN, mealTarget(i) / base));
  return Math.round(f * 10) / 10;
}
const mealN = (e, i) => scaleN(perPortion(recipe(e.r)), portionF(e, i));
function dayN(k) {
  return sumN(meals().map((_, i) => [entry(k, i), i]).filter(([e]) => e && recipe(e.r)).map(([e, i]) => mealN(e, i)));
}
function eatenN(k) {
  const ea = S.eaten[k] || [];
  return sumN(meals().map((_, i) => [ea[i] && entry(k, i), i]).filter(([e]) => e && recipe(e.r)).map(([e, i]) => mealN(e, i)));
}
const filledCount = k => meals().filter((_, i) => { const e = entry(k, i); return e && recipe(e.r); }).length;
// Ostrzeżenie, gdy zaplanowane dania nie dają dziennego minimum (90% celu) albo wyraźnie go przekraczają.
function kcalWarning(k, compact) {
  const n = dayN(k); const target = set().kcal; const filled = filledCount(k); const all = meals().length;
  if (!filled) return '';
  const low = n.kcal < target * 0.9, high = n.kcal > target * 1.15;
  if (filled < all) {
    if (compact) return '';
    return `<div class="card note row"><div class="emo">🍽️</div><div class="grow"><b>Uzupełnij posiłki</b><div class="small muted">Wybrano ${filled} z ${all}. Brakuje jeszcze ok. ${r0(Math.max(0, target - n.kcal))} kcal do celu ${target} kcal.</div></div></div>`;
  }
  if (low) return compact ? `<div class="kwarn">⚠️ Za mało kalorii: ${r0(n.kcal)} z ${target} kcal. Wybierz bardziej kaloryczne dania.</div>`
    : `<div class="card alert row"><div class="emo">⚠️</div><div class="grow"><b>Za mało kalorii</b><div class="small">Plan dnia daje ${r0(n.kcal)} kcal, a Twoje minimum to ok. ${r0(target * 0.9)} kcal (cel ${target}). Wybierz inne, bardziej kaloryczne dania.</div></div></div>`;
  if (high) return compact ? `<div class="kwarn">⚠️ Za dużo kalorii: ${r0(n.kcal)} z ${target} kcal.</div>`
    : `<div class="card alert row"><div class="emo">⚠️</div><div class="grow"><b>Za dużo kalorii</b><div class="small">Plan dnia daje ${r0(n.kcal)} kcal przy celu ${target} kcal. Wybierz lżejsze dania.</div></div></div>`;
  return '';
}
const portionTxt = f => `${fmt(f)} ${f === 1 ? 'porcja' : f < 1 || f % 1 ? 'porcji' : plural(f, 'porcja', 'porcje', 'porcji')}`;
function defaultDays(d) {
  if (!isCookDay(d) || set().cookDays.length < 2) return isCookDay(d) && set().cookDays.length === 1 ? 7 : 1;
  for (let i = 1; i <= 7; i++) if (isCookDay(addDays(d, i))) return i;
  return 1;
}
function planHorizonOk(d) {
  if (isPremium()) return true;
  return daysBetween(mondayOf(today()), mondayOf(d)) / 7 < FREE_WEEKS && d >= addDays(mondayOf(today()), -7);
}
// Ustawia przepis w danym posiłku na `days` kolejnych dni (gotowanie na kilka dni).
function assign(k, i, rid, days) {
  const d0 = parseKey(k);
  for (let j = 0; j < days; j++) {
    const d = addDays(d0, j);
    if (!planHorizonOk(d)) break;
    setEntry(keyOf(d), i, { r: rid, n: 1, cook: j === 0 ? days : 0, from: j === 0 ? null : k });
  }
}

/* ---------- zakupy ---------- */
function shopDateFor(d) {
  const sd = set().shopDays;
  if (!sd.length) return mondayOf(d);
  for (let i = 0; i < 7; i++) { const x = addDays(d, -i); if (sd.includes(x.getDay())) return x; }
  return d;
}
function nextShop(d) {
  const sd = set().shopDays;
  if (!sd.length) return addDays(mondayOf(d), 7);
  for (let i = 1; i <= 7; i++) { const x = addDays(d, i); if (sd.includes(x.getDay())) return x; }
  return addDays(d, 7);
}
function storeOf(pid) {
  const st = set().stores;
  if (!isPremium() || st.length < 2) return st[0] || 'Sklep';
  const p = product(pid);
  const s = S.prodStore[pid] || set().catStore[p?.cat];
  return st.includes(s) ? s : st[0];
}
function buildList(start) {
  const end = nextShop(start);
  const need = {}; const days = [];
  for (let d = new Date(start); d < end; d = addDays(d, 1)) {
    const k = keyOf(d); let any = false;
    meals().forEach((_, i) => {
      const e = entry(k, i); const r = e && recipe(e.r);
      if (!r) return;
      any = true;
      const f = portionF(e, i) / Math.max(1, r.portions || 1);
      r.items.forEach(([pid, g]) => { need[pid] = (need[pid] || 0) + g * f; });
    });
    if (any) days.push(d);
  }
  const stores = {}; const pantry = [];
  Object.entries(need).forEach(([pid, g]) => {
    const p = product(pid); if (!p) return;
    if (p.pantry) { pantry.push({ pid, g, p }); return; }
    const s = storeOf(pid);
    ((stores[s] ??= {})[p.cat] ??= []).push({ pid, g, p });
  });
  return { start, end: addDays(end, -1), days, stores, pantry, key: keyOf(start) };
}
function qtyText(p, g) {
  if (!g) return '';
  if (!p.unit) return grams(g);
  const [u, ug] = p.unit;
  if (u === 'l') return g >= 1000 ? `${fmt(g / 1000, 1)} l` : `${r0(g / 10) * 10} ml`;
  const n = g / ug;
  const big = ['szt.', 'puszka', 'kostka', 'kubek', 'opak.', 'słoik', 'butelka'];
  if (big.includes(u)) { const c = Math.max(1, Math.ceil(n - 0.15)); return `${grams(g)} · ${c} ${u}`; }
  return `${fmt(Math.ceil(n * 2) / 2, 1)} × ${u}`;
}

/* ---------- ikony ---------- */
const I = {
  left: '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
  right: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
};

/* ---------- drobne elementy UI ---------- */
const view = document.getElementById('view');
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
}
function macroPills(n) {
  return `<span class="pill">białko ${r0(n.b)} g</span><span class="pill">tłuszcz ${r0(n.t)} g</span><span class="pill">węgle ${r0(n.w)} g</span>`;
}
function premiumTeaser(title, text) {
  return `<a class="card gold row" href="#premium"><div class="pico">${I.lock}</div><div class="grow"><b>${esc(title)}</b><div class="small muted">${esc(text)}</div></div>${I.chev}</a>`;
}
function microBars(n, mult = 1) {
  return MICRO.map(([k, label, unit]) => {
    const v = n.m[k] * mult; const pct = v / norm(k) * 100;
    const cls = pct >= 90 ? 'ok' : pct >= 60 ? 'mid' : 'low';
    return `<div class="nbar ${cls}"><div class="row between"><span>${label}</span><span class="tiny">${fmt(v, v < 10 ? 1 : 0)} ${unit} · ${r0(pct)}%</span></div><div class="progress"><i style="width:${Math.min(100, pct)}%"></i></div></div>`;
  }).join('');
}
const lowCount = n => MICRO.filter(([k]) => n.m[k] / norm(k) < 0.6).length;
function backLink(href, label) { return `<a class="back" href="${href}">${I.back}${esc(label)}</a>`; }

/* ---------- arkusz wyboru dania ---------- */
let sheet = null;
function openPicker(k, i) {
  const d = parseKey(k);
  if (!planHorizonOk(d)) { location.hash = '#premium'; toast('Plan na dalsze tygodnie jest w Premium'); return; }
  const e = entry(k, i);
  sheet = { k, i, q: '', r: e?.r || null, days: e?.cook || defaultDays(d) };
  renderSheet();
}
function closeSheet() { sheet = null; document.getElementById('sheet').innerHTML = ''; document.body.classList.remove('noscroll'); }
function renderSheet() {
  const el = document.getElementById('sheet');
  if (!sheet) { el.innerHTML = ''; return; }
  document.body.classList.add('noscroll');
  const d = parseKey(sheet.k);
  const q = sheet.q.toLowerCase();
  const list = Object.values(S.recipes).filter(r => !q || r.name.toLowerCase().includes(q))
    .sort((a, b) => isLocked(a) - isLocked(b) || (a.tag === meals()[sheet.i] ? -1 : 0) - (b.tag === meals()[sheet.i] ? -1 : 0) || a.name.localeCompare(b.name, 'pl'));
  el.innerHTML = `<div class="backdrop" data-act="close"></div>
  <div class="sheet" role="dialog" aria-label="Wybierz danie">
    <div class="row between"><div><div class="tiny">${esc(dayLabel(d))}${set().autoPortions ? ` · cel posiłku ok. ${mealTarget(sheet.i)} kcal` : ''}</div><h2>${esc(meals()[sheet.i])}</h2></div><button class="iconbtn" data-act="close" aria-label="Zamknij">${I.x}</button></div>
    <input id="pq" placeholder="Szukaj przepisu…" value="${esc(sheet.q)}" style="margin-top:12px">
    <div class="picklist">${list.map(r => { const n = perPortion(r); return isLocked(r) ? `<a class="pick locked" href="#premium"><span class="grow"><b>${esc(r.name)}</b><span class="tiny">${r0(n.kcal)} kcal · przepis Premium</span></span><span class="lk">${I.lock}</span></a>` : `<button class="pick ${sheet.r === r.id ? 'on' : ''}" data-pick="${r.id}"><span class="grow"><b>${esc(r.name)}</b><span class="tiny">${set().autoPortions ? (() => { const f = portionF({ r: r.id }, sheet.i); return `${r0(n.kcal * f)} kcal · ${portionTxt(f)}${f >= PORTION_MAX && n.kcal * f < mealTarget(sheet.i) * 0.85 ? ' · za mało kcal' : ''}`; })() : `${r0(n.kcal)} kcal · ${r0(n.b)} g białka / porcja`}</span></span>${sheet.r === r.id ? '<span class="pill ok">wybrane</span>' : ''}</button>`; }).join('') || '<div class="empty small">Brak przepisów. <a href="#przepis-edycja/new">Dodaj pierwszy</a></div>'}</div>
    <div class="row between" style="margin-top:12px">
      <div><b>Na ile dni?</b><div class="tiny">${isCookDay(d) ? 'Dzień gotowania: porcje wypełnią kolejne dni' : 'To samo danie w kolejnych dniach'}</div></div>
      <div class="stepper"><button class="iconbtn" data-act="minus" aria-label="Mniej">−</button><b>${sheet.days}</b><button class="iconbtn" data-act="plus" aria-label="Więcej">+</button></div>
    </div>
    <div class="grid2" style="margin-top:14px">
      <button class="btn ghost" data-act="clear">Usuń z planu</button>
      <button class="btn" data-act="ok" ${sheet.r ? '' : 'disabled'}>Zapisz</button>
    </div>
  </div>`;
  const inp = el.querySelector('#pq');
  inp.oninput = () => { sheet.q = inp.value; const pos = inp.selectionStart; renderSheet(); const n = document.getElementById('pq'); n.focus(); n.setSelectionRange(pos, pos); };
}
document.getElementById('sheet').addEventListener('click', ev => {
  const b = ev.target.closest('[data-act],[data-pick]'); if (!b || !sheet) return;
  if (b.dataset.pick) { sheet.r = b.dataset.pick; renderSheet(); return; }
  const a = b.dataset.act;
  if (a === 'close') return closeSheet();
  if (a === 'minus') { sheet.days = Math.max(1, sheet.days - 1); return renderSheet(); }
  if (a === 'plus') { sheet.days = Math.min(7, sheet.days + 1); return renderSheet(); }
  if (a === 'clear') {
    const e = entry(sheet.k, sheet.i);
    if (e?.cook > 1) for (let j = 1; j < e.cook; j++) { const k2 = keyOf(addDays(parseKey(sheet.k), j)); const e2 = entry(k2, sheet.i); if (e2 && e2.from === sheet.k) setEntry(k2, sheet.i, null); }
    setEntry(sheet.k, sheet.i, null); save(); closeSheet(); render(); return;
  }
  if (a === 'ok' && sheet.r) { const dd = sheet.days; assign(sheet.k, sheet.i, sheet.r, dd); save(); closeSheet(); render(); toast(dd > 1 ? `Zapisano na ${dd} dni` : 'Zapisano'); }
});

/* ---------- widok: Dziś ---------- */
function viewToday(k) {
  const d = parseKey(k || todayKey());
  k = keyOf(d);
  const isToday = k === todayKey();
  const plan = dayN(k); const ate = eatenN(k);
  const target = set().kcal;
  const ea = S.eaten[k] || [];
  const cooks = meals().map((m, i) => ({ m, e: entry(k, i) })).filter(x => x.e?.cook > 1 && recipe(x.e.r));
  const shop = isShopDay(d);
  let h = `<header class="top"><div><div class="eyebrow">${isToday ? 'Dziś' : esc(DOW_FULL[d.getDay()])}</div><h1>${esc(isToday ? longDate(d) : `${d.getDate()} ${MONTHS[d.getMonth()]}`)}</h1></div>
    <div class="daynav"><a class="iconbtn" href="#dzis/${keyOf(addDays(d, -1))}" aria-label="Poprzedni dzień">${I.left}</a><a class="iconbtn" href="#dzis/${keyOf(addDays(d, 1))}" aria-label="Następny dzień">${I.right}</a></div></header>`;
  h += `<div class="card"><div class="row between"><div><div class="tiny">Zjedzone</div><div class="big kcal">${r0(ate.kcal)} <small>/ ${target} kcal</small></div></div><div style="text-align:right"><div class="tiny">W planie dnia</div><b class="kcal">${r0(plan.kcal)} kcal</b></div></div>
    <div class="progress" style="margin:10px 0 12px"><i style="width:${Math.min(100, ate.kcal / target * 100)}%"></i></div>
    <div class="recipe-meta">${macroPills(ate)}</div></div>`;
  if (shop || cooks.length) {
    h += '<div class="stack" style="margin-top:12px">';
    if (shop) h += `<a class="card warm row" href="#zakupy/${k}"><div class="emo">🛒</div><div class="grow"><b>Dzień zakupów</b><div class="small muted">Lista na ${esc(dayLabel(d))} – ${esc(dayLabel(addDays(nextShop(d), -1)))}</div></div>${I.chev}</a>`;
    cooks.forEach(x => { h += `<a class="card tint row" href="#przepis/${x.e.r}"><div class="emo">🍳</div><div class="grow"><b>Gotujesz: ${esc(recipe(x.e.r).name)}</b><div class="small muted">${esc(x.m)} na ${x.e.cook} ${plural(x.e.cook, 'dzień', 'dni', 'dni')}</div></div>${I.chev}</a>`; });
    h += '</div>';
  }
  const warn = kcalWarning(k);
  if (warn) h += `<div style="margin-top:12px">${warn}</div>`;
  h += `<section class="section"><h3>Posiłki</h3><div class="stack">`;
  meals().forEach((m, i) => {
    const e = entry(k, i); const r = e && recipe(e.r);
    if (!r) { h += `<button class="card meal empty-meal" data-slot="${i}"><span class="tiny">${esc(m)}</span><span class="row" style="gap:6px;color:var(--accent);font-weight:650">${I.plus} Wybierz danie</span></button>`; return; }
    const f = portionF(e, i); const n = mealN(e, i);
    const from = e.from ? `z gotowania w ${dayLabel(parseKey(e.from))}` : e.cook > 1 ? `gotujesz na ${e.cook} dni` : '';
    h += `<div class="card meal row ${ea[i] ? 'done' : ''}">
      <button class="eat ${ea[i] ? 'on' : ''}" data-eat="${i}" aria-label="Zjedzone">${I.check}</button>
      <a class="grow" href="#przepis/${r.id}/${f}" style="color:inherit;text-decoration:none"><span class="tiny">${esc(m)}${from ? ' · ' + esc(from) : ''}</span><b class="nm">${esc(r.name)}</b><span class="tiny">${portionTxt(f)} · ${r0(n.kcal)} kcal · B ${r0(n.b)} · T ${r0(n.t)} · W ${r0(n.w)}</span></a>
      <button class="iconbtn sm" data-slot="${i}" aria-label="Zmień danie">⇄</button></div>`;
  });
  h += `</div></section>`;
  h += `<section class="section"><h3>Witaminy i minerały (plan dnia)</h3>`;
  h += isPremium() ? `<div class="card">${plan.kcal ? microBars(plan) : '<div class="small muted">Dodaj dania do planu, aby zobaczyć wyliczenia.</div>'}</div>` : premiumTeaser('Mikroskładniki w Premium', 'Witaminy, minerały i błonnik z ostrzeżeniem o niedoborach');
  h += `</section>`;
  if (!Object.keys(S.plan).length) h += `<div class="card tint" style="margin-top:20px"><b>Zacznij od planu</b><p class="small muted" style="margin:4px 0 10px">Wybierz dania na najbliższe dni. Lista zakupów policzy się sama.</p><a class="btn" href="#plan">Otwórz plan</a></div>`;
  view.innerHTML = h;
  view.querySelectorAll('[data-slot]').forEach(b => b.onclick = () => openPicker(k, +b.dataset.slot));
  view.querySelectorAll('[data-eat]').forEach(b => b.onclick = () => { const a = (S.eaten[k] ??= []); a[+b.dataset.eat] = !a[+b.dataset.eat]; save(); render(); });
}

/* ---------- widok: Plan ---------- */
function viewPlan(k) {
  const mon = mondayOf(k ? parseKey(k) : today());
  const prev = addDays(mon, -7), next = addDays(mon, 7);
  const nextOk = planHorizonOk(next);
  let h = `<header class="top"><div><div class="eyebrow">Plan posiłków</div><h1>${ddmm(mon)} – ${ddmm(addDays(mon, 6))}</h1></div>
    <div class="daynav"><a class="iconbtn" href="#plan/${keyOf(prev)}" aria-label="Poprzedni tydzień">${I.left}</a><a class="iconbtn ${nextOk ? '' : 'locked'}" href="${nextOk ? '#plan/' + keyOf(next) : '#premium'}" aria-label="Następny tydzień">${nextOk ? I.right : I.lock}</a></div></header>`;
  h += `<p class="small muted" style="margin:-6px 4px 14px">Dotknij posiłku, żeby wybrać danie. W dzień gotowania jedno danie wypełni kilka dni.</p>`;
  for (let j = 0; j < 7; j++) {
    const d = addDays(mon, j); const dk = keyOf(d); const n = dayN(dk);
    const pills = (isShopDay(d) ? '<span class="pill shop">🛒 zakupy</span>' : '') + (isCookDay(d) ? '<span class="pill ok">🍳 gotowanie</span>' : '');
    h += `<div class="daycard ${dk === todayKey() ? 'today' : ''}"><div class="row between dayhead"><a href="#dzis/${dk}" class="dname"><b>${esc(DOW_FULL[d.getDay()])}</b> <span class="tiny">${ddmm(d)}</span></a><span class="row" style="gap:6px">${pills}</span></div>${n.kcal ? `<div class="daymacro"><b>${r0(n.kcal)} kcal</b><span>B ${r0(n.b)} g</span><span>W ${r0(n.w)} g</span><span>T ${r0(n.t)} g</span></div>${isPremium() ? `<details class="daymicro"><summary>Witaminy i minerały${lowCount(n) ? ` <span class="pill warnp sm">${lowCount(n)} poniżej 60%</span>` : ''}</summary>${microBars(n)}</details>` : `<a class="daymicro locked" href="#premium">${I.lock} Witaminy i minerały w Premium</a>`}` : ''}`;
    h += kcalWarning(dk, true);
    meals().forEach((m, i) => {
      const e = entry(dk, i); const r = e && recipe(e.r);
      h += `<button class="slot ${r ? '' : 'free'}" data-k="${dk}" data-i="${i}"><span class="mname">${esc(m)}</span><span class="grow">${r ? esc(r.name) + (e.from ? ' <span class="tiny">↺</span>' : e.cook > 1 ? ` <span class="pill ok sm">×${e.cook}</span>` : '') : '<span class="add">+ dodaj</span>'}</span></button>`;
    });
    h += `</div>`;
  }
  h += `<button class="btn ghost block" id="copyweek" style="margin-top:16px">Skopiuj ten tydzień na następny</button>`;
  view.innerHTML = h;
  view.querySelectorAll('.slot').forEach(b => b.onclick = () => openPicker(b.dataset.k, +b.dataset.i));
  view.querySelector('#copyweek').onclick = () => {
    if (!nextOk) { location.hash = '#premium'; return; }
    for (let j = 0; j < 7; j++) { const a = keyOf(addDays(mon, j)), b = keyOf(addDays(next, j)); if (S.plan[a]) S.plan[b] = S.plan[a].map(e => e && { ...e, from: e.from ? keyOf(addDays(parseKey(e.from), 7)) : null }); }
    save(); toast('Skopiowano na następny tydzień'); location.hash = '#plan/' + keyOf(next);
  };
}

/* ---------- widok: Zakupy ---------- */
let hideBought = false;
function viewShop(k) {
  const cur = shopDateFor(today());
  const start = k ? shopDateFor(parseKey(k)) : cur;
  const L = buildList(start);
  const checked = (S.shop[L.key] ??= {});
  const extra = (S.extra[L.key] ??= []);
  const chips = []; let d = addDays(cur, 0);
  const firstChip = shopDateFor(addDays(cur, -1)) < cur ? shopDateFor(addDays(cur, -1)) : cur;
  d = firstChip;
  for (let i = 0; i < 5; i++) { chips.push(d); d = nextShop(d); }
  const all = Object.values(L.stores).flatMap(c => Object.values(c).flat());
  const done = all.filter(x => checked[x.pid]).length + extra.filter(x => x.done).length;
  const total = all.length + extra.length;
  let h = `<header class="top"><div><div class="eyebrow">Zakupy</div><h1>${esc(dayLabel(L.start))}</h1></div><div class="tiny" style="text-align:right">${done}/${total}<br>kupione</div></header>`;
  h += `<div class="chips">${chips.map(c => `<a class="chip ${keyOf(c) === L.key ? 'on' : ''}" href="#zakupy/${keyOf(c)}"><b>${esc(DOW[c.getDay()])}</b><small>${ddmm(c)}</small></a>`).join('')}</div>`;
  h += `<div class="card"><div class="small">Na dni: <b>${esc(dayLabel(L.start))} – ${esc(dayLabel(L.end))}</b></div><div class="progress" style="margin-top:10px"><i style="width:${total ? done / total * 100 : 0}%"></i></div></div>`;
  if (!total && !L.pantry.length) {
    h += `<div class="card empty" style="margin-top:14px"><div class="big-emoji">🛒</div><p>Na te dni nie ma jeszcze dań w planie.</p><a class="btn" href="#plan/${L.key}">Zaplanuj posiłki</a></div>`;
  }
  h += `<button class="toggle ${hideBought ? 'on' : ''}" id="hide" style="margin-top:12px"><span>Ukryj kupione</span><span class="switch"></span></button>`;
  const storeNames = Object.keys(L.stores).sort((a, b) => set().stores.indexOf(a) - set().stores.indexOf(b));
  storeNames.forEach(s => {
    h += `<section class="section"><h2 class="store">${esc(s)}</h2>`;
    CATS.forEach(([cid, cname]) => {
      const items = L.stores[s][cid]; if (!items) return;
      const vis = items.filter(x => !(hideBought && checked[x.pid])).sort((a, b) => a.p.name.localeCompare(b.p.name, 'pl'));
      if (!vis.length) return;
      h += `<h3 style="margin:14px 4px 6px">${esc(cname)}</h3><ul class="checklist card" style="padding:0 14px">${vis.map(x => `<li><button class="check ${checked[x.pid] ? 'on' : ''}" data-pid="${x.pid}"><span class="box">${I.check}</span><span class="txt">${esc(x.p.name)} <span class="q">— ${esc(qtyText(x.p, x.g))}</span></span></button></li>`).join('')}</ul>`;
    });
    h += `</section>`;
  });
  h += `<section class="section"><h3>Dopisane ręcznie</h3><ul class="checklist card" style="padding:0 14px">${extra.map((x, i) => (hideBought && x.done) ? '' : `<li class="row"><button class="check grow ${x.done ? 'on' : ''}" data-ex="${i}"><span class="box">${I.check}</span><span class="txt">${esc(x.t)}</span></button><button class="iconbtn sm" data-del="${i}" aria-label="Usuń">${I.x}</button></li>`).join('')}
    <li><form id="addx" class="row" style="padding:10px 0"><input name="t" placeholder="np. papier do pieczenia" autocomplete="off"><button class="btn" aria-label="Dodaj">${I.plus}</button></form></li></ul></section>`;
  if (L.pantry.length) h += `<section class="section"><h3>Sprawdź w domu</h3><div class="card small muted">${L.pantry.map(x => `${esc(x.p.name)}${x.g ? ' (' + esc(qtyText(x.p, x.g)) + ')' : ''}`).join(', ')}</div></section>`;
  if (!isPremium() && set().stores.length) h += `<div style="margin-top:20px">${premiumTeaser('Lista podzielona na kilka sklepów', 'Np. mięso w Biedronce, warzywa na targu. W Premium')}</div>`;
  view.innerHTML = h;
  view.querySelector('#hide').onclick = () => { hideBought = !hideBought; render(); };
  view.querySelectorAll('[data-pid]').forEach(b => b.onclick = () => { checked[b.dataset.pid] = !checked[b.dataset.pid]; save(); render(); });
  view.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { extra[+b.dataset.ex].done = !extra[+b.dataset.ex].done; save(); render(); });
  view.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { extra.splice(+b.dataset.del, 1); save(); render(); });
  view.querySelector('#addx').onsubmit = ev => { ev.preventDefault(); const t = ev.target.t.value.trim(); if (!t) return; extra.push({ t, done: false }); save(); render(); setTimeout(() => view.querySelector('#addx input')?.focus(), 0); };
}

/* ---------- widok: Przepisy ---------- */
function viewRecipes() {
  const own = ownRecipes().length;
  const list = Object.values(S.recipes).sort((a, b) => isLocked(a) - isLocked(b) || a.name.localeCompare(b.name, 'pl'));
  const locked = list.filter(isLocked).length;
  let h = `<header class="top"><div><div class="eyebrow">Przepisy</div><h1>Twoje dania</h1></div><a class="btn" href="#przepis-edycja/new">${I.plus} Nowy</a></header>`;
  h += `<p class="small muted" style="margin:-4px 4px 12px">Twoje własne przepisy: ${own} z ${ownLimit()}${isPremium() ? '' : ' (w Premium do ' + PREMIUM_RECIPES + ')'}. Gotowe przepisy się nie liczą.</p>`;
  if (locked) h += `<div style="margin-bottom:12px">${premiumTeaser(`${locked} ${plural(locked, 'przepis', 'przepisy', 'przepisów')} w Premium`, 'Odblokuj całą bazę gotowych dań z wyliczonymi wartościami')}</div>`;
  h += `<div class="stack">${list.map(r => { const n = perPortion(r); return isLocked(r) ? `<a class="card row lockedcard" href="#premium"><div class="grow"><b class="nm">${esc(r.name)}</b><div class="tiny">${r0(n.kcal)} kcal / porcja · Premium</div></div><span class="lk">${I.lock}</span></a>` : `<a class="card row" href="#przepis/${r.id}"><div class="grow"><b class="nm">${esc(r.name)}</b><div class="tiny">${r0(n.kcal)} kcal · ${r0(n.b)} g białka / porcja · ${r.portions} ${plural(r.portions, 'porcja', 'porcje', 'porcji')}${r.sample ? ' · przykład' : ''}</div></div>${I.chev}</a>`; }).join('')}</div>`;
  view.innerHTML = h;
}
function viewRecipe(id, fArg) {
  const r = recipe(id);
  if (!r) { location.hash = '#przepisy'; return; }
  if (isLocked(r)) { location.replace('#premium'); toast('Ten przepis jest w Premium'); return; }
  const n = perPortion(r);
  let h = backLink('#przepisy', 'Przepisy');
  h += `<h1 style="font-size:24px">${esc(r.name)}</h1><div class="recipe-meta"><span class="pill ok">${r0(n.kcal)} kcal / porcja</span><span class="pill">${r.portions} ${plural(r.portions, 'porcja', 'porcje', 'porcji')}</span>${r.tag ? `<span class="pill">${esc(r.tag)}</span>` : ''}</div>`;
  const pf = num(fArg);
  if (pf && pf !== 1) {
    const np = scaleN(n, pf);
    h += `<div class="card tint" style="margin-top:14px"><b>Twoja porcja w planie: ${portionTxt(pf)}</b><div class="small muted">${r0(np.kcal)} kcal · B ${r0(np.b)} g · T ${r0(np.t)} g · W ${r0(np.w)} g. Porcja jest dopasowana do Twojego celu kalorii i liczby posiłków.</div></div>`;
    h += `<section class="section"><h3>Składniki na Twoją porcję</h3><ul class="checklist card" style="padding:4px 14px">${r.items.map(([pid, g]) => { const p = product(pid); return p ? `<li class="ing"><span>${esc(p.name)}</span><span class="tiny">${g ? esc(qtyText(p, g * pf / Math.max(1, r.portions || 1))) : 'do smaku'}</span></li>` : ''; }).join('')}</ul></section>`;
  }
  h += `<section class="section"><h3>Wartości na porcję</h3><div class="card"><table class="macro"><tr><td>Kalorie</td><td><b>${r0(n.kcal)} kcal</b></td></tr><tr><td>Białko</td><td>${fmt(n.b)} g</td></tr><tr><td>Tłuszcz</td><td>${fmt(n.t)} g</td></tr><tr><td>Węglowodany</td><td>${fmt(n.w)} g</td></tr><tr><td>Błonnik</td><td>${fmt(n.m.fib)} g</td></tr></table></div></section>`;
  h += `<section class="section"><h3>Witaminy i minerały (porcja)</h3>${isPremium() ? `<div class="card">${microBars(n)}</div>` : premiumTeaser('Pełne mikroskładniki w Premium', '16 witamin i minerałów dla każdego przepisu')}</section>`;
  h += `<section class="section"><h3>Składniki (cały przepis)</h3><ul class="checklist card" style="padding:4px 14px">${r.items.map(([pid, g]) => { const p = product(pid); return p ? `<li class="ing"><span>${esc(p.name)}</span><span class="tiny">${g ? esc(qtyText(p, g)) : 'do smaku'}</span></li>` : ''; }).join('')}</ul></section>`;
  if (r.steps?.trim()) h += `<section class="section"><h3>Przygotowanie</h3><ol class="steps card" style="padding:4px 14px">${r.steps.split('\n').filter(s => s.trim()).map((s, i) => `<li class="check"><span class="num">${i + 1}</span><span class="txt">${esc(s)}</span></li>`).join('')}</ol></section>`;
  h += `<div class="grid2" style="margin-top:20px"><a class="btn ghost" href="#przepis-edycja/${r.id}">Edytuj</a><button class="btn ghost danger" id="del">Usuń</button></div>`;
  view.innerHTML = h;
  view.querySelector('#del').onclick = ev => {
    const b = ev.currentTarget;
    if (!b.dataset.sure) { const used = Object.values(S.plan).some(a => a.some(e => e && e.r === id)); b.dataset.sure = 1; b.textContent = 'Na pewno usunąć?'; toast(used ? 'Przepis zniknie też z planu' : 'Dotknij ponownie, aby usunąć'); return; }
    delete S.recipes[id];
    Object.keys(S.plan).forEach(k => S.plan[k].forEach((e, i) => { if (e && e.r === id) setEntry(k, i, null); }));
    save(); toast('Usunięto przepis'); location.hash = '#przepisy';
  };
}

/* ---------- edytor przepisu ---------- */
let draft = null;
function viewEditor(id) {
  if (!draft || draft._for !== id) {
    if (id === 'new') {
      if (ownRecipes().length >= ownLimit()) {
        if (isPremium()) { location.replace('#przepisy'); toast(`Limit ${PREMIUM_RECIPES} własnych przepisów. Usuń któryś, aby dodać nowy`); }
        else { location.replace('#premium'); toast('W wersji darmowej możesz dodać 1 własny przepis'); }
        return;
      }
      draft = { _for: id, id: uid(), name: '', portions: 2, tag: '', items: [], steps: '', q: '' };
    } else {
      const r = recipe(id); if (!r || isLocked(r)) { location.hash = '#przepisy'; return; }
      draft = { _for: id, ...JSON.parse(JSON.stringify(r)), q: '' };
    }
  }
  const D = draft;
  let h = backLink(id === 'new' ? '#przepisy' : '#przepis/' + id, 'Anuluj');
  h += `<h1 style="font-size:24px">${id === 'new' ? 'Nowy przepis' : 'Edycja przepisu'}</h1>
  <div class="stack" style="margin-top:14px">
    <label class="field"><span>Nazwa</span><input id="f-name" value="${esc(D.name)}" placeholder="np. Leczo z kurczakiem"></label>
    <div class="grid2"><label class="field"><span>Liczba porcji</span><input id="f-por" type="number" min="1" max="20" value="${D.portions}"></label>
    <label class="field"><span>Posiłek</span><select id="f-tag"><option value="">dowolny</option>${[...new Set([...meals(), 'Śniadanie', 'Obiad', 'Kolacja'])].map(m => `<option ${D.tag === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select></label></div>
  </div>
  <section class="section"><h3>Składniki</h3><div class="card" style="padding:6px 14px" id="ings">${D.items.map(([pid, g], i) => { const p = product(pid); return `<div class="ingrow"><span class="grow">${esc(p?.name || pid)}${p?.unit ? `<span class="tiny"> · 1 ${esc(p.unit[0])} ≈ ${p.unit[1]} g</span>` : ''}</span><span class="unit" style="width:96px"><input type="number" inputmode="decimal" min="0" data-g="${i}" value="${g}"><em>g</em></span><button class="iconbtn sm" data-rm="${i}" aria-label="Usuń składnik">${I.x}</button></div>`; }).join('') || '<div class="small muted" style="padding:10px 0">Dodaj składniki z wyszukiwarki poniżej.</div>'}</div>
    <div style="position:relative;margin-top:10px"><input id="f-q" placeholder="Dodaj składnik: wpisz np. kurczak, ryż…" value="${esc(D.q)}" autocomplete="off"><div id="res" class="results"></div></div>
    <a class="small" href="#produkt-nowy" style="display:inline-block;margin:8px 4px">+ Nie ma produktu? Dodaj własny</a>
  </section>
  <section class="section"><h3>Na porcję</h3><div class="card" id="sum"></div></section>
  <section class="section"><h3>Przygotowanie</h3><textarea id="f-steps" rows="6" placeholder="Każdy krok w nowej linii">${esc(D.steps)}</textarea></section>
  <button class="btn block" id="save" style="margin-top:18px">Zapisz przepis</button>`;
  view.innerHTML = h;
  const upd = () => {
    const n = scaleN(D.items.reduce((acc, [pid, g]) => addN(acc, product(pid), g), emptyN()), 1 / Math.max(1, D.portions || 1));
    view.querySelector('#sum').innerHTML = `<b class="kcal" style="font-size:20px">${r0(n.kcal)} kcal</b><div class="recipe-meta">${macroPills(n)}</div>`;
  };
  const showRes = () => {
    const q = D.q.trim().toLowerCase(); const box = view.querySelector('#res');
    if (!q) { box.innerHTML = ''; return; }
    const res = allProducts().filter(p => p.name.toLowerCase().includes(q)).slice(0, 8);
    box.innerHTML = res.map(p => `<button data-add="${p.id}"><b>${esc(p.name)}</b><span class="tiny">${p.kcal} kcal / 100 g</span></button>`).join('') || `<a href="#produkt-nowy" class="small" style="display:block;padding:10px">Brak „${esc(D.q)}”. Dodaj własny produkt</a>`;
    box.querySelectorAll('[data-add]').forEach(b => b.onclick = () => {
      const p = product(b.dataset.add);
      D.items.push([p.id, p.unit && !['l'].includes(p.unit[0]) ? p.unit[1] : 100]); D.q = ''; render();
      setTimeout(() => { const ins = view.querySelectorAll('[data-g]'); const last = ins[ins.length - 1]; last?.focus(); last?.select(); }, 0);
    });
  };
  view.querySelector('#f-name').oninput = e => { D.name = e.target.value; };
  view.querySelector('#f-por').oninput = e => { D.portions = Math.max(1, Math.min(20, parseInt(e.target.value) || 1)); upd(); };
  view.querySelector('#f-tag').onchange = e => { D.tag = e.target.value; };
  view.querySelector('#f-steps').oninput = e => { D.steps = e.target.value; };
  view.querySelector('#f-q').oninput = e => { D.q = e.target.value; showRes(); };
  view.querySelectorAll('[data-g]').forEach(inp => inp.oninput = () => { D.items[+inp.dataset.g][1] = num(inp.value) || 0; upd(); });
  view.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { D.items.splice(+b.dataset.rm, 1); render(); });
  view.querySelector('#save').onclick = () => {
    if (!D.name.trim()) { toast('Podaj nazwę przepisu'); view.querySelector('#f-name').focus(); return; }
    if (!D.items.length) { toast('Dodaj przynajmniej jeden składnik'); return; }
    const { _for, q, ...r } = D; r.name = r.name.trim();
    if (_for !== 'new' && S.recipes[_for]?.sample) r.sample = true;
    S.recipes[r.id] = r; draft = null; save(); toast('Zapisano przepis'); location.hash = '#przepis/' + r.id;
  };
  upd(); showRes();
}

/* ---------- własny produkt ---------- */
function viewNewProduct() {
  let h = backLink(draft ? `#przepis-edycja/${draft._for}` : '#przepisy', 'Wróć');
  h += `<h1 style="font-size:24px">Własny produkt</h1><p class="small muted">Wartości przepisz z etykiety (na 100 g).</p>
  <form id="pf" class="stack" style="margin-top:12px">
    <label class="field"><span>Nazwa</span><input name="name" required placeholder="np. Serek proteinowy"></label>
    <label class="field"><span>Kategoria (dział w sklepie)</span><select name="cat">${CATS.map(c => `<option value="${c[0]}">${esc(c[1])}</option>`).join('')}</select></label>
    <div class="grid2"><label class="field"><span>Kalorie</span><span class="unit"><input name="kcal" type="number" step="any" required><em>kcal</em></span></label><label class="field"><span>Białko</span><span class="unit"><input name="b" type="number" step="any" value="0"><em>g</em></span></label>
    <label class="field"><span>Tłuszcz</span><span class="unit"><input name="t" type="number" step="any" value="0"><em>g</em></span></label><label class="field"><span>Węglowodany</span><span class="unit"><input name="w" type="number" step="any" value="0"><em>g</em></span></label>
    <label class="field"><span>Błonnik</span><span class="unit"><input name="fib" type="number" step="any" value="0"><em>g</em></span></label><label class="field"><span>Opakowanie / sztuka</span><span class="unit"><input name="ug" type="number" step="any" placeholder="opcjonalnie"><em>g</em></span></label></div>
    <button class="btn block">Zapisz produkt</button></form>`;
  view.innerHTML = h;
  view.querySelector('#pf').onsubmit = ev => {
    ev.preventDefault(); const f = Object.fromEntries(new FormData(ev.target));
    const id = 'u' + uid(); const ug = num(f.ug);
    S.products[id] = { id, name: f.name.trim(), cat: f.cat, kcal: num(f.kcal) || 0, b: num(f.b) || 0, t: num(f.t) || 0, w: num(f.w) || 0, m: { fib: num(f.fib) || 0 }, unit: ug ? ['opak.', ug] : null, pantry: false, own: true };
    save(); toast('Dodano produkt');
    if (draft) { draft.items.push([id, ug || 100]); draft.q = ''; location.hash = '#przepis-edycja/' + draft._for; } else location.hash = '#przepisy';
  };
}

/* ---------- Więcej / ustawienia ---------- */
function viewMore() {
  let h = `<header class="top"><div><div class="eyebrow">Więcej</div><h1>Profil</h1></div></header>`;
  h += isPremium() ? `<div class="card tint row"><div class="pico">${I.star}</div><div class="grow"><b>Premium aktywne</b><div class="small muted">Dziękujemy za wsparcie!</div></div></div>` : `<a class="card gold row" href="#premium"><div class="pico">${I.star}</div><div class="grow"><b>Przejdź na Premium</b><div class="small muted">Wszystkie funkcje na zawsze, jednorazowo ${PREMIUM_PRICE_FALLBACK}</div></div>${I.chev}</a>`;
  h += `<div class="stack" style="margin-top:14px">
    <a class="card row" href="#ustawienia"><div class="grow"><b>Ustawienia diety</b><div class="tiny">${meals().length} ${plural(meals().length, 'posiłek', 'posiłki', 'posiłków')} · ${set().kcal} kcal · zakupy: ${set().shopDays.length ? WEEK_ORDER.filter(x => set().shopDays.includes(x)).map(x => DOW[x]).join(', ') : 'brak'}</div></div>${I.chev}</a>
    <a class="card row" href="#ustawienia"><div class="grow"><b>Motyw kolorystyczny</b><div class="tiny">${esc((THEMES.find(t => t[0] === set().theme) || THEMES[0])[1])}</div></div>${I.chev}</a>
    <a class="card row" href="#pomiary"><div class="grow"><b>Pomiary</b><div class="tiny">Waga i wykres postępów${isPremium() ? '' : ' · Premium'}</div></div>${I.chev}</a>
    <a class="card row" href="#kopia"><div class="grow"><b>Kopia danych</b><div class="tiny">Zapisz lub wczytaj przepisy i plan</div></div>${I.chev}</a>
  </div>
  <a class="card row" href="polityka-prywatnosci.html" target="_blank" rel="noopener" style="margin-top:12px"><div class="grow"><b>Polityka prywatności</b><div class="tiny">Twoje dane zostają w telefonie</div></div>${I.chev}</a>
  <a class="card row" href="regulamin.html" target="_blank" rel="noopener" style="margin-top:8px"><div class="grow"><b>Regulamin</b><div class="tiny">Zasady korzystania, Premium i reklamacje</div></div>${I.chev}</a>
  <p class="tiny" style="margin:24px 6px">Wartości odżywcze są orientacyjne i pochodzą z tabel składu żywności. Jadłoplan nie jest wyrobem medycznym i nie służy do diagnozowania ani leczenia chorób. Nie zastępuje porady lekarza ani dietetyka.</p>`;
  view.innerHTML = h;
}

function weekdayChips(name, sel) {
  return `<div class="wchips" data-name="${name}">${WEEK_ORDER.map(x => `<button type="button" class="wchip ${sel.includes(x) ? 'on' : ''}" data-d="${x}">${DOW[x]}</button>`).join('')}</div>`;
}
function calcKcal(p, sex) {
  const bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age + (sex === 'f' ? -161 : 5);
  return Math.round(bmr * p.act * (1 + p.goal) / 50) * 50;
}
function settingsForm(onboarding) {
  const s = set(); const p = s.profile;
  return `
  <section class="section" data-step="1"><h3>O Tobie</h3><div class="card stack">
    <div class="seg" data-name="sex"><button type="button" data-v="m" class="${s.sex === 'm' ? 'on' : ''}">Mężczyzna</button><button type="button" data-v="f" class="${s.sex === 'f' ? 'on' : ''}">Kobieta</button></div>
    <div class="grid3"><label class="field"><span>Wiek</span><input type="number" id="p-age" value="${p.age}"></label><label class="field"><span>Waga</span><span class="unit"><input type="number" step="any" id="p-weight" value="${p.weight}"><em>kg</em></span></label><label class="field"><span>Wzrost</span><span class="unit"><input type="number" id="p-height" value="${p.height}"><em>cm</em></span></label></div>
    <label class="field"><span>Aktywność</span><select id="p-act">${ACTIVITY.map(a => `<option value="${a[0]}" ${p.act === a[0] ? 'selected' : ''}>${a[1]}</option>`).join('')}</select></label>
    <label class="field"><span>Cel</span><select id="p-goal">${GOALS.map(g => `<option value="${g[0]}" ${p.goal === g[0] ? 'selected' : ''}>${g[1]}</option>`).join('')}</select></label>
    <label class="field"><span>Dzienny cel kalorii</span><span class="unit"><input type="number" id="p-kcal" value="${s.kcal}"><em>kcal</em></span></label>
    <div class="tiny">Wyliczone wzorem Mifflina-St Jeora. Możesz wpisać własną wartość.</div>
  </div></section>
  <section class="section" data-step="2"><h3>Ile posiłków dziennie jesz?</h3><div class="card stack">
    <div class="small muted">Wybierz od 2 do 5. Porcje dopasujemy tak, żeby razem dawały Twój cel ${s.kcal} kcal: przy 2 posiłkach są większe, przy 5 mniejsze.</div>
    <div class="seg" data-name="meals">${[2, 3, 4, 5].map(n => `<button type="button" data-v="${n}" class="${s.meals.length === n ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="stack" id="mealnames">${s.meals.map((m, i) => `<div class="mealrow"><input data-meal="${i}" value="${esc(m)}" aria-label="Nazwa posiłku ${i + 1}"><span class="pill">ok. ${mealTarget(i)} kcal</span></div>`).join('')}</div>
    ${onboarding ? '' : `<label class="row between" style="gap:12px"><span><b class="small">Dopasuj porcje do celu kcal</b><div class="tiny">Wyłączone: zawsze 1 porcja z przepisu.</div></span><input type="checkbox" id="autoP" ${s.autoPortions ? 'checked' : ''} style="width:24px;height:24px"></label>`}
  </div></section>
  ${onboarding ? '' : `<section class="section" data-step="0"><h3>Motyw kolorystyczny</h3><div class="card"><div class="themes">${THEMES.map(([id, nm, c]) => `<button type="button" class="themebtn ${s.theme === id ? 'on' : ''}" data-theme="${id}"><i style="background:${c}"></i>${esc(nm)}</button>`).join('')}</div><div class="tiny" style="margin-top:8px">Tryb jasny lub ciemny ustawia się sam, tak jak w telefonie.</div></div></section>`}
  <section class="section" data-step="3"><h3>W które dni robisz zakupy?</h3><div class="card">${weekdayChips('shopDays', s.shopDays)}<div class="tiny" style="margin-top:8px">Lista zakupów obejmie dni do kolejnych zakupów.</div></div></section>
  <section class="section" data-step="4"><h3>W które dni gotujesz?</h3><div class="card">${weekdayChips('cookDays', s.cookDays)}<div class="tiny" style="margin-top:8px">W dzień gotowania jedno danie wypełni plan do następnego gotowania. Zaznacz wszystkie, jeśli gotujesz codziennie.</div></div></section>
  <section class="section" data-step="5"><h3>Twoje sklepy</h3><div class="card stack">
    <div class="wchips stores">${[...new Set([...STORE_PRESETS, ...s.stores])].map(n => `<button type="button" class="wchip ${s.stores.includes(n) ? 'on' : ''}" data-store="${esc(n)}">${esc(n)}</button>`).join('')}</div>
    <form id="addstore" class="row"><input name="n" placeholder="Inny sklep…" autocomplete="off"><button class="btn ghost" aria-label="Dodaj sklep">${I.plus}</button></form>
    ${isPremium() ? '' : '<div class="tiny">W wersji darmowej lista zakupów jest dla 1 sklepu. Kilka sklepów odblokujesz w Premium.</div>'}
    ${!onboarding && isPremium() && s.stores.length > 1 ? `<hr class="sep"><b class="small">Co kupujesz gdzie?</b>${CATS.map(([cid, cn]) => `<label class="field"><span>${esc(cn)}</span><select data-cat="${cid}">${s.stores.map(st => `<option ${(s.catStore[cid] || s.stores[0]) === st ? 'selected' : ''}>${esc(st)}</option>`).join('')}</select></label>`).join('')}` : ''}
  </div></section>`;
}
function bindSettings(root, rerender) {
  const s = set(); const p = s.profile;
  const recalc = () => { s.kcal = calcKcal(p, s.sex); const k = root.querySelector('#p-kcal'); if (k) k.value = s.kcal; save(); };
  root.querySelectorAll('.seg').forEach(seg => seg.onclick = ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (seg.dataset.name === 'sex') { s.sex = b.dataset.v; recalc(); }
    if (seg.dataset.name === 'meals') { const n = +b.dataset.v; s.meals = MEAL_NAMES[n].slice(); save(); }
    rerender();
  });
  [['#p-age', 'age'], ['#p-weight', 'weight'], ['#p-height', 'height']].forEach(([sel, f]) => { const el = root.querySelector(sel); if (el) el.oninput = () => { p[f] = num(el.value) || 0; recalc(); }; });
  const act = root.querySelector('#p-act'); if (act) act.onchange = () => { p.act = +act.value; recalc(); };
  const goal = root.querySelector('#p-goal'); if (goal) goal.onchange = () => { p.goal = +goal.value; recalc(); };
  const kc = root.querySelector('#p-kcal'); if (kc) kc.oninput = () => { s.kcal = Math.max(800, num(kc.value) || 0) || 2000; save(); };
  const ap = root.querySelector('#autoP'); if (ap) ap.onchange = () => { s.autoPortions = ap.checked; save(); };
  root.querySelectorAll('[data-theme]').forEach(b => b.onclick = () => { s.theme = b.dataset.theme; applyTheme(); save(); rerender(); });
  root.querySelectorAll('[data-meal]').forEach(inp => inp.oninput = () => { s.meals[+inp.dataset.meal] = inp.value || `Posiłek ${+inp.dataset.meal + 1}`; save(); });
  root.querySelectorAll('.wchips[data-name]').forEach(w => w.onclick = ev => {
    const b = ev.target.closest('[data-d]'); if (!b) return;
    const arr = s[w.dataset.name]; const d = +b.dataset.d; const i = arr.indexOf(d);
    i >= 0 ? arr.splice(i, 1) : arr.push(d); save(); rerender();
  });
  root.querySelectorAll('[data-store]').forEach(b => b.onclick = () => {
    const n = b.dataset.store; const i = s.stores.indexOf(n);
    if (i >= 0) { if (s.stores.length > 1) s.stores.splice(i, 1); else return toast('Wybierz co najmniej jeden sklep'); }
    else if (!isPremium() && s.stores.length >= 1) s.stores = [n];
    else s.stores.push(n);
    save(); rerender();
  });
  const as = root.querySelector('#addstore');
  if (as) as.onsubmit = ev => { ev.preventDefault(); const n = as.n.value.trim(); if (!n) return; if (!s.stores.includes(n)) { if (!isPremium()) s.stores = [n]; else s.stores.push(n); } save(); rerender(); };
  root.querySelectorAll('[data-cat]').forEach(sel => sel.onchange = () => { s.catStore[sel.dataset.cat] = sel.value; save(); });
}
function viewSettings() {
  view.innerHTML = backLink('#wiecej', 'Profil') + `<h1 style="font-size:24px">Ustawienia diety</h1>` + settingsForm(false);
  bindSettings(view, () => { const y = scrollY; viewSettings(); scrollTo(0, y); });
}

/* ---------- kreator startowy ---------- */
let obStep = 1;
function viewOnboarding() {
  const titles = ['', 'Policzmy Twoje kalorie', 'Ile posiłków dziennie?', 'Zakupy', 'Gotowanie', 'Sklepy'];
  const tmp = document.createElement('div'); tmp.innerHTML = settingsForm(true);
  const sec = tmp.querySelector(`[data-step="${obStep}"]`);
  sec.querySelector('h3').remove();
  view.innerHTML = `<div class="onb"><div class="eyebrow">Krok ${obStep} z 5</div><div class="progress" style="margin:8px 0 18px"><i style="width:${obStep * 20}%"></i></div>
    ${obStep === 1 ? '<div class="big-emoji">🥗</div><h1 style="margin:8px 0 4px">Witaj w Jadłoplanie</h1><p class="muted" style="margin:0 0 6px">Ustawimy aplikację pod Ciebie. Zajmie to minutę.</p>' : `<h1 style="margin-bottom:6px">${titles[obStep]}</h1>`}
    ${sec.outerHTML}
    <div class="grid2" style="margin-top:20px">${obStep > 1 ? '<button class="btn ghost" id="ob-back">Wstecz</button>' : '<span></span>'}<button class="btn" id="ob-next">${obStep < 5 ? 'Dalej' : 'Zaczynamy'}</button></div></div>`;
  bindSettings(view, viewOnboarding);
  if (obStep === 1 && !S._kcalSet) { set().kcal = calcKcal(set().profile, set().sex); view.querySelector('#p-kcal').value = set().kcal; }
  view.querySelector('#ob-next').onclick = () => {
    if (obStep < 5) { obStep++; S._kcalSet = true; viewOnboarding(); scrollTo(0, 0); return; }
    S.onboarded = true; delete S._kcalSet;
    if (set().profile.weight) S.weights[todayKey()] = set().profile.weight;
    save(); location.hash = '#plan';
  };
  const bk = view.querySelector('#ob-back'); if (bk) bk.onclick = () => { obStep--; viewOnboarding(); scrollTo(0, 0); };
}

/* ---------- Pomiary ---------- */
function viewWeights() {
  let h = backLink('#wiecej', 'Profil') + `<h1 style="font-size:24px">Pomiary</h1>`;
  if (!isPremium()) { view.innerHTML = h + `<div style="margin-top:14px">${premiumTeaser('Pomiary w Premium', 'Zapisuj wagę i śledź postępy na wykresie')}</div>`; return; }
  const entries = Object.entries(S.weights).sort(([a], [b]) => a.localeCompare(b));
  const first = entries[0]?.[1], last = entries[entries.length - 1]?.[1];
  h += `<div class="stats" style="margin-top:14px"><div class="stat"><b>${last != null ? fmt(last) : '–'}</b><span>kg teraz</span></div><div class="stat"><b class="${last < first ? 'good' : ''}">${first != null ? (last - first > 0 ? '+' : '') + fmt(last - first) : '–'}</b><span>kg zmiana</span></div><div class="stat"><b>${entries.length}</b><span>pomiarów</span></div></div>`;
  if (entries.length > 1) {
    const W = 320, H = 140, pd = 24; const vals = entries.map(e => e[1]); const mn = Math.min(...vals) - 1, mx = Math.max(...vals) + 1;
    const pts = entries.map(([k, v], i) => [pd + i * (W - 2 * pd) / (entries.length - 1), H - pd - (v - mn) / (mx - mn) * (H - 2 * pd)]);
    h += `<div class="card chart" style="margin-top:12px"><svg viewBox="0 0 ${W} ${H}"><line class="grid" x1="${pd}" x2="${W - pd}" y1="${H - pd}" y2="${H - pd}"/><polyline class="line" points="${pts.map(p => p.join(',')).join(' ')}"/>${pts.map(p => `<circle class="pt" cx="${p[0]}" cy="${p[1]}" r="3.5"/>`).join('')}<text x="${pd}" y="${H - 6}">${ddmm(parseKey(entries[0][0]))}</text><text x="${W - pd}" y="${H - 6}" text-anchor="end">${ddmm(parseKey(entries[entries.length - 1][0]))}</text></svg></div>`;
  }
  h += `<form id="wf" class="card row" style="margin-top:12px"><span class="unit grow"><input name="w" type="number" step="0.1" inputmode="decimal" placeholder="Waga dziś"><em>kg</em></span><button class="btn">Zapisz</button></form>`;
  h += `<ul class="checklist card" style="margin-top:12px;padding:0 14px">${entries.slice().reverse().map(([k, v]) => `<li class="ing"><span>${esc(dayLabel(parseKey(k)))}</span><span class="row"><b>${fmt(v)} kg</b><button class="iconbtn sm" data-wdel="${k}" aria-label="Usuń">${I.x}</button></span></li>`).join('')}</ul>`;
  view.innerHTML = h;
  view.querySelector('#wf').onsubmit = ev => { ev.preventDefault(); const v = num(ev.target.w.value); if (!v) return; S.weights[todayKey()] = v; save(); render(); };
  view.querySelectorAll('[data-wdel]').forEach(b => b.onclick = () => { delete S.weights[b.dataset.wdel]; save(); render(); });
}

/* ---------- Premium ---------- */
// Płatności przez Google Play Billing (cordova-plugin-purchase, bez zewnętrznych serwerów).
// Premium to jednorazowy zakup na zawsze (produkt w Play Console: „premium_na_zawsze”, 4,99 zł).
// Zakup jest przypisany do konta Google, więc wraca po reinstalacji lub na nowym telefonie.
const PREMIUM_PRICE_FALLBACK = '4,99 zł';
const APP_VERSION = '1.0.4';
const PRODUCTS_IAP = [
  { id: 'premium_na_zawsze', kind: 'once' },
];
const TEST_BUILD = !window.Capacitor?.isNativePlatform?.() || window.JADLOPLAN_TEST === true; // przeglądarka albo APK do testów
const Billing = {
  ready: false, failed: false, busy: false, started: false,
  store: null, lastError: '', status: 'czekam na moduł płatności',
  products() { return this.store ? PRODUCTS_IAP.map(x => ({ ...x, p: this.store.get(x.id) })).filter(x => x.p && x.p.canPurchase !== undefined && x.p.offers?.length) : []; },
  owned() { return !!this.store && PRODUCTS_IAP.some(x => this.store.owned(x.id)); },
  sync() {
    if (!this.ready) return;
    if (this.owned() && !S.premium) { S.premium = true; save(); render(); }
  },
  async init() {
    if (this.started) return;
    const C = window.CdvPurchase; if (!C) { this.failed = true; this.status = 'brak modułu płatności w tej wersji aplikacji'; return; }
    this.started = true; this.status = 'łączę z Google Play';
    const { store, ProductType, Platform } = C; this.store = store;
    store.verbosity = C.LogLevel.WARNING;
    store.register(PRODUCTS_IAP.map(x => ({ id: x.id, type: x.kind === 'sub' ? ProductType.PAID_SUBSCRIPTION : ProductType.NON_CONSUMABLE, platform: Platform.GOOGLE_PLAY })));
    store.when()
      .approved(t => t.finish())
      .finished(() => { this.busy = false; this.sync(); if (S.premium) toast('Premium aktywne. Dziękujemy!'); })
      .productUpdated(() => { if (location.hash === '#premium') render(); })
      .receiptUpdated(() => this.sync());
    store.error(e => {
      this.lastError = `${e?.code ?? ''} ${e?.message ?? e ?? ''}`.trim();
      const buying = this.busy; this.busy = false;
      if (buying && e?.code !== C.ErrorCode.PAYMENT_CANCELLED) toast('Płatność nie powiodła się. Spróbuj ponownie.');
      if (location.hash === '#premium') render();
    });
    try {
      const errs = await store.initialize([Platform.GOOGLE_PLAY]);
      this.ready = true; this.failed = !!errs?.length && !this.products().length;
      if (errs?.length) this.lastError = errs.map(e => `${e.code} ${e.message}`).join('; ');
      this.status = 'połączono z Google Play';
      // Brak zakupu w Google Play nie zabiera Premium od razu (np. gdy telefon jest offline): tylko dodaje, gdy zakup jest.
      if (this.owned() && !S.premium) { S.premium = true; save(); render(); }
    } catch (e) { this.failed = true; this.lastError = String(e?.message || e); this.status = 'błąd połączenia z Google Play'; }
    if (location.hash === '#premium') render();
  },
  async buy(id) {
    const x = this.products().find(y => y.id === id); if (!x || this.busy) return;
    this.busy = true; render();
    const err = await x.p.getOffer().order();
    if (err) { this.busy = false; render(); }
  },
  async retry() {
    if (!this.started) return this.init();
    toast('Pytam Google Play ponownie…');
    try { await this.store.update(); } catch (e) { this.lastError = String(e?.message || e); }
    this.sync(); render();
  },
  // Krótki opis stanu płatności, żeby dało się ustalić, dlaczego zakup nie jest dostępny.
  diag() {
    const ids = PRODUCTS_IAP.map(x => x.id).join(', ');
    const parts = [`Stan: ${this.status}`];
    if (this.ready && !this.products().length) parts.push(`Google Play nie zwrócił produktu ${ids}`);
    if (this.lastError) parts.push(`Błąd: ${this.lastError}`);
    return parts.join(' · ');
  },
  async restore() {
    if (!this.store) return toast('Przywracanie działa w aplikacji z Google Play');
    toast('Sprawdzam zakupy w Google Play…');
    await this.store.restorePurchases();
    this.sync(); toast(S.premium ? 'Przywrócono Premium' : 'Nie znaleziono zakupów na tym koncie Google');
  },
};
document.addEventListener('deviceready', () => Billing.init(), false);
// Zapas: gdyby zdarzenie „deviceready” nie dotarło, startujemy po chwili, jeśli moduł płatności jest dostępny.
setTimeout(() => { if (!Billing.started && window.CdvPurchase) Billing.init(); }, 4000);

const offerPrice = x => x.p.pricing?.price || x.p.getOffer()?.pricingPhases?.[0]?.price || PREMIUM_PRICE_FALLBACK;
function viewPremium() {
  const perks = [['🧪', 'Witaminy i minerały', '16 mikroskładników w każdym przepisie i dniu, z ostrzeżeniem o niedoborach'], ['📖', 'Cała baza przepisów', `${PREMIUM_SAMPLES_N} dodatkowych gotowych dań z wyliczonymi wartościami`], ['✍️', `Do ${PREMIUM_RECIPES} własnych przepisów`, `W wersji darmowej: ${FREE_RECIPES}`], ['🏪', 'Kilka sklepów', 'Lista zakupów podzielona na Twoje sklepy'], ['📅', 'Plan na dłużej', 'Planuj dowolną liczbę tygodni do przodu'], ['📈', 'Pomiary', 'Waga i wykres postępów']];
  let h = backLink('#wiecej', 'Profil') + `<div class="premium-hero"><div class="big-emoji">⭐</div><h1>Jadłoplan Premium</h1><p class="muted">Wszystkie funkcje bez ograniczeń.</p></div>`;
  h += `<div class="card stack">${perks.map(p => `<div class="row"><div class="emo">${p[0]}</div><div class="grow"><b>${p[1]}</b><div class="small muted">${p[2]}</div></div></div>`).join('')}</div>`;
  const list = Billing.products();
  if (isPremium()) {
    h += `<div class="card tint" style="margin-top:14px"><b>Premium jest aktywne.</b><div class="small muted">Dziękujemy za wsparcie!</div></div>`;
  } else if (list.length) {
    h += `<div class="plans">${list.map(x => `<button class="plan" data-buy="${x.id}" ${Billing.busy ? 'disabled' : ''}><b>${esc(offerPrice(x))}</b><span class="tiny">jednorazowo, na zawsze</span></button>`).join('')}</div>`;
    h += `<p class="tiny" style="text-align:center;margin:10px 0 0">Płacisz raz przez Google Play. Bez subskrypcji i bez kolejnych opłat.</p>`;
    h += `<p class="tiny" style="text-align:center;margin:8px 0 0">Kupując, akceptujesz <a href="regulamin.html" target="_blank" rel="noopener">Regulamin</a> i zgadzasz się na natychmiastowe udostępnienie Premium. Przyjmujesz do wiadomości, że tracisz wtedy prawo odstąpienia od umowy. Zwrot możesz zgłosić w Google Play.</p>`;
  } else {
    h += `<div class="plans"><div class="plan" style="cursor:default"><b>${PREMIUM_PRICE_FALLBACK}</b><span class="tiny">jednorazowo, na zawsze</span></div></div>`;
    const native = !!window.Capacitor?.isNativePlatform?.();
    const msg = !native ? 'Zakup jest możliwy w aplikacji na Androida pobranej z Google Play.'
      : Billing.store && !Billing.ready ? 'Łączę się z Google Play…'
      : 'Google Play nie udostępnił jeszcze zakupu. Sprawdź internet i spróbuj ponownie. Jeśli aplikacja nie jest zainstalowana ze Sklepu Play, zakup nie zadziała.';
    h += `<p class="tiny" style="text-align:center;margin:10px 0 0">${msg}</p>`;
    if (native) h += `<button class="btn ghost block" id="retry" style="margin-top:10px">Spróbuj ponownie</button><p class="tiny muted" style="text-align:center;margin:8px 0 0;word-break:break-word">${esc(Billing.diag())} · wersja ${esc(APP_VERSION)}</p>`;
  }
  if (!isPremium()) h += `<button class="btn ghost block" id="restore" style="margin-top:14px">Przywróć zakupy</button><p class="tiny" style="text-align:center;margin:6px 0 0">Kupiłeś już Premium? Zakup jest przypisany do Twojego konta Google, więc działa też po zmianie telefonu.</p>`;
  if (TEST_BUILD) h += `<hr class="sep" style="margin:22px 0 12px"><div class="tiny" style="text-align:center">Wersja testowa (nie trafia do sklepu)</div><button class="btn ghost block" id="testtoggle" style="margin-top:8px">${isPremium() ? 'Wyłącz' : 'Włącz'} Premium testowo</button>`;
  view.innerHTML = h;
  view.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => Billing.buy(b.dataset.buy));
  const r = view.querySelector('#restore'); if (r) r.onclick = () => Billing.restore();
  const rt = view.querySelector('#retry'); if (rt) rt.onclick = () => Billing.retry();
  const t = view.querySelector('#testtoggle'); if (t) t.onclick = () => { S.premium = !S.premium; save(); toast(S.premium ? 'Tryb testowy: Premium włączone' : 'Tryb testowy: Premium wyłączone'); render(); };
}

/* ---------- kopia danych ---------- */
function viewBackup() {
  view.innerHTML = backLink('#wiecej', 'Profil') + `<h1 style="font-size:24px">Kopia danych</h1><p class="small muted">Dane są tylko w tym telefonie. Zrób kopię przed zmianą telefonu.</p>
    <div class="stack" style="margin-top:14px"><button class="btn block" id="exp">Zapisz kopię do pliku</button><label class="btn ghost block">Wczytaj kopię z pliku<input type="file" id="imp" accept="application/json,.json" hidden></label></div>`;
  view.querySelector('#exp').onclick = () => {
    const blob = new Blob([JSON.stringify(S)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `jadloplan-${todayKey()}.json`; a.click();
  };
  view.querySelector('#imp').onchange = async ev => {
    try { const d = JSON.parse(await ev.target.files[0].text()); if (!d.settings || !d.recipes) throw 0; const prem = S.premium; S = { ...defaults(), ...d, premium: prem }; save(); toast('Wczytano kopię'); location.hash = '#dzis'; } catch { toast('To nie jest plik kopii Jadłoplanu'); }
  };
}

/* ---------- router ---------- */
function applyTheme() {
  const t = set().theme || 'zielony';
  document.documentElement.dataset.theme = t;
}
const TABS = { dzis: 'dzis', plan: 'plan', zakupy: 'zakupy', przepisy: 'przepisy', przepis: 'przepisy', 'przepis-edycja': 'przepisy', 'produkt-nowy': 'przepisy', wiecej: 'wiecej', ustawienia: 'wiecej', pomiary: 'wiecej', premium: 'wiecej', kopia: 'wiecej' };
function render() {
  const [route, arg, arg2] = (location.hash.slice(1) || 'dzis').split('/');
  applyTheme();
  if (!S.onboarded && route !== 'start') { location.replace('#start'); return; }
  document.body.classList.toggle('onboarding', route === 'start');
  if (route !== 'przepis-edycja' && route !== 'produkt-nowy') draft = null;
  ({
    dzis: () => viewToday(arg), plan: () => viewPlan(arg), zakupy: () => viewShop(arg), przepisy: viewRecipes,
    przepis: () => viewRecipe(arg, arg2), 'przepis-edycja': () => viewEditor(arg), 'produkt-nowy': viewNewProduct,
    wiecej: viewMore, ustawienia: viewSettings, pomiary: viewWeights, premium: viewPremium, kopia: viewBackup, start: viewOnboarding,
  }[route] || (() => { location.replace('#dzis'); }))();
  const tab = TABS[route];
  document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
}
window.addEventListener('hashchange', () => { closeSheet(); render(); scrollTo(0, 0); });
render();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
