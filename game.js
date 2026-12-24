'use strict';
const $ = id => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ======================= ДАННЫЕ ======================= */
const UPGRADES = [
  { id:'fish',    ico:'🐟', name:'Свежая рыбка',           power:1,      cost:15 },
  { id:'rod',     ico:'🎣', name:'Удочка',                 power:4,      cost:110 },
  { id:'net',     ico:'🕸️', name:'Рыболовная сеть',        power:18,     cost:800 },
  { id:'boat',    ico:'🛶', name:'Лодка',                  power:80,     cost:6000 },
  { id:'ship',    ico:'🚢', name:'Траулер',                power:400,    cost:45000 },
  { id:'factory', ico:'🏭', name:'Рыбзавод',               power:2000,   cost:350000 },
  { id:'ocean',   ico:'🌊', name:'Собственный океан',      power:11000,  cost:3e6 },
  { id:'planet',  ico:'🪐', name:'Рыбная планета',         power:65000,  cost:2.8e7 },
  { id:'galaxy',  ico:'🌌', name:'Рыбная галактика',       power:400000, cost:2.7e8 },
  { id:'multi',   ico:'✨', name:'Рыбная мультивселенная', power:2.6e6,  cost:2.8e9 },
];
const AUTOS = [
  { id:'peng',     ico:'🐧', name:'Пингвин-помощник',  power:1,      cost:50 },
  { id:'otter',    ico:'🦦', name:'Выдра',             power:5,      cost:450 },
  { id:'bear',     ico:'🐻‍❄️', name:'Белый медведь',    power:28,     cost:3500 },
  { id:'whale',    ico:'🐋', name:'Кит-рыбак',         power:150,    cost:28000 },
  { id:'octo',     ico:'🐙', name:'Осьминог-многорук', power:850,    cost:220000 },
  { id:'santa',    ico:'🎅', name:'Дед Мороз',         power:5000,   cost:1.9e6 },
  { id:'mermaid',  ico:'🧜‍♀️', name:'Русалки',          power:30000,  cost:1.7e7 },
  { id:'poseidon', ico:'🔱', name:'Посейдон',          power:190000, cost:1.6e8 },
  { id:'alien',    ico:'👽', name:'Инопланетяне',      power:1.3e6,  cost:1.6e9 },
];
const totalOf = obj => Object.values(obj || {}).reduce((a, b) => a + b, 0);
const ACHS = [
  { id:'c1',    ico:'👆', name:'Первый клик',        desc:'Кликни по тюленю',        check:s => s.clicks >= 1 },
  { id:'c100',  ico:'🖐️', name:'Разминка',           desc:'100 кликов',              check:s => s.clicks >= 100 },
  { id:'c1k',   ico:'💪', name:'Кликер',             desc:'1 000 кликов',            check:s => s.clicks >= 1000 },
  { id:'c10k',  ico:'🦾', name:'Железный палец',     desc:'10 000 кликов',           check:s => s.clicks >= 10000 },
  { id:'c50k',  ico:'⚡', name:'Молния',             desc:'50 000 кликов',           check:s => s.clicks >= 50000 },
  { id:'f1k',   ico:'🐟', name:'Рыбак',              desc:'Поймать 1 000 рыбы',      check:s => s.totalAll >= 1e3 },
  { id:'f1m',   ico:'🎣', name:'Рыболов',            desc:'Поймать 1 млн рыбы',      check:s => s.totalAll >= 1e6 },
  { id:'f1b',   ico:'🚢', name:'Рыбный магнат',      desc:'Поймать 1 млрд рыбы',     check:s => s.totalAll >= 1e9 },
  { id:'f1t',   ico:'🌊', name:'Океан в кармане',    desc:'Поймать 1 трлн рыбы',     check:s => s.totalAll >= 1e12 },
  { id:'f1qa',  ico:'🌌', name:'Космический улов',   desc:'Поймать 1 квадрлн рыбы',  check:s => s.totalAll >= 1e15 },
  { id:'l5',    ico:'😎', name:'Крутизна',           desc:'Дойти до 5 уровня',       check:s => s.maxLevel >= 5 },
  { id:'l10',   ico:'🎩', name:'Аристократ',         desc:'Дойти до 10 уровня',      check:s => s.maxLevel >= 10 },
  { id:'l13',   ico:'👑', name:'Да здравствует король!', desc:'Дойти до 13 уровня',  check:s => s.maxLevel >= 13 },
  { id:'l17',   ico:'😇', name:'Святость',           desc:'Дойти до 17 уровня',      check:s => s.maxLevel >= 17 },
  { id:'l21',   ico:'🌈', name:'Тюлень-Вселенная',   desc:'Максимальный уровень',    check:s => s.maxLevel >= SEAL_LEVELS.length },
  { id:'cb50',  ico:'🔥', name:'Комбо-мастер',       desc:'Комбо ×50',               check:s => s.maxCombo >= 50 },
  { id:'cb150', ico:'☄️', name:'Неудержимый',        desc:'Комбо ×150',              check:s => s.maxCombo >= 150 },
  { id:'cr100', ico:'💥', name:'Критическая масса',  desc:'100 критических кликов',  check:s => s.crits >= 100 },
  { id:'g1',    ico:'🐠', name:'Золотая рыбка',      desc:'Поймать золотую рыбку',   check:s => s.goldens >= 1 },
  { id:'g15',   ico:'🏅', name:'Охотник за золотом', desc:'Поймать 15 золотых рыбок', check:s => s.goldens >= 15 },
  { id:'h50',   ico:'🐧', name:'Команда',            desc:'Нанять 50 помощников',    check:s => totalOf(s.auto) >= 50 },
  { id:'h250',  ico:'🏰', name:'Целая армия',        desc:'Нанять 250 помощников',   check:s => totalOf(s.auto) >= 250 },
  { id:'u100',  ico:'🛒', name:'Шопоголик',          desc:'Купить 100 улучшений клика', check:s => totalOf(s.upg) >= 100 },
  { id:'p1',    ico:'🦪', name:'Новая жизнь',        desc:'Переродиться',            check:s => s.prestiges >= 1 },
  { id:'p5',    ico:'♾️', name:'Колесо перерождений', desc:'Переродиться 5 раз',     check:s => s.prestiges >= 5 },
];
const PHRASES = ['Ар-ар! 🦭', 'Ещё рыбки!', 'Ням-ням 🐟', 'Щекотно!', 'Я расту!', 'Ты лучший!', 'Ещё! Ещё!', 'Буль-буль', 'Вкуснятина!', 'Я не толстый, я пушистый!', 'Хочу стать королём 👑'];
const ROYAL = ['Склонитесь предо мной!', 'Моё величество довольно 👑', 'Больше рыбы для короля!', 'Королевский клик!', 'Подайте мне трон!'];
const DIVINE = ['Я вижу всю вселенную ✨', 'Звёзды на вкус как рыба', 'Бесконечность и рыбка!', 'Я — всё. И я голоден.', 'Мир тебе, кликер 😇'];
const SCENE_EMOJI = {
  ice:    ['🐟', '✨', '💧', '❄️', '🐟'],
  palace: ['🐟', '💰', '💎', '👑', '✨'],
  heaven: ['🐟', '💖', '🌟', '✨', '🕊️'],
  ocean:  ['🐟', '🐚', '🐠', '💧', '🦀'],
  space:  ['🐟', '⭐', '🌟', '💫', '🪐'],
};
const COST_GROWTH = 1.15, CRIT_CHANCE = 0.05, CRIT_MULT = 10;
const SAVE_KEY = 'sealClicker_v2';
const MAX_LEVEL = SEAL_LEVELS.length;
const levelCost = n => n <= 1 ? 0 : Math.round(250 * Math.pow(4, n - 2));
const SUFFIX = ['', 'К', 'М', 'Млрд', 'Трлн', 'Квдр', 'Квнт', 'Скст', 'Сптл', 'Октл', 'Нонл', 'Дцл'];

function fmt(n) {
  if (!isFinite(n)) return '∞';
  n = Math.floor(n);
  if (n < 1e4) return n.toLocaleString('ru-RU');
  let i = 0;
  while (n >= 1000 && i < SUFFIX.length - 1) { n /= 1000; i++; }
  let s = n < 10 ? n.toFixed(2) : n < 100 ? n.toFixed(1) : n.toFixed(0);
  if (s.includes('.')) s = s.replace(/\.?0+$/, '');
  return s + ' ' + SUFFIX[i];
}

/* ======================= СОСТОЯНИЕ ======================= */
const defaults = () => ({
  fish:0, totalRun:0, totalAll:0, clicks:0, crits:0, goldens:0, maxCombo:0,
  level:1, maxLevel:1, upg:{}, auto:{}, ach:{}, pearls:0, prestiges:0,
  sound:true, buyAmt:1, last:Date.now(),
});
function load() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) {}
  if (!s) { // перенос прогресса со старой версии сайта
    try {
      const o = JSON.parse(localStorage.getItem('sealClicker_v1'));
      if (o) {
        const lv = [1, 3, 5, 6, 8, 12, 15, 16][(o.level || 1) - 1] || 1;
        s = { fish:o.fish || 0, totalRun:o.total || 0, totalAll:o.total || 0, clicks:o.clicks || 0,
              upg:o.upg || {}, auto:o.auto || {}, level:lv, maxLevel:lv };
      }
    } catch (e) {}
  }
  return Object.assign(defaults(), s || {});
}
let state = load();
let resetting = false;
const save = () => { if (resetting) return; state.last = Date.now(); try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {} };

/* ======================= ФОРМУЛЫ ======================= */
const buffs = {};
const buffMult = t => (buffs[t] && buffs[t].until > performance.now()) ? buffs[t].mult : 1;
const count = (kind, id) => state[kind][id] || 0;
const levelMult = () => Math.pow(2, state.level - 1);
const achCount = () => ACHS.filter(a => state.ach[a.id]).length;
const globalMult = () => levelMult() * (1 + state.pearls * 0.1) * (1 + achCount() * 0.02);
const basePerClick = () => 1 + UPGRADES.reduce((s, u) => s + u.power * count('upg', u.id), 0);
const perClick = () => basePerClick() * globalMult() * buffMult('frenzy') * buffMult('click');
const perSec = () => AUTOS.reduce((s, a) => s + a.power * count('auto', a.id), 0) * globalMult() * buffMult('frenzy');
const curLevel = () => SEAL_LEVELS[state.level - 1];
const scene = () => curLevel().scene || 'ice';

function unitPrice(it, kind) { return it.cost * Math.pow(COST_GROWTH, count(kind, it.id)); }
function bulkCost(it, kind, n) { return Math.ceil(unitPrice(it, kind) * (Math.pow(COST_GROWTH, n) - 1) / (COST_GROWTH - 1)); }
function maxAffordable(it, kind) {
  return Math.max(0, Math.floor(Math.log(state.fish * (COST_GROWTH - 1) / unitPrice(it, kind) + 1) / Math.log(COST_GROWTH)));
}
function buyN(it, kind) {
  if (state.buyAmt !== 'max') return state.buyAmt;
  let n = Math.max(1, maxAffordable(it, kind));
  while (n > 1 && bulkCost(it, kind, n) > state.fish) n--;
  return n;
}
function addFish(g) { state.fish += g; state.totalRun += g; state.totalAll += g; }

/* ======================= ЗВУК ======================= */
let actx = null;
function tone(freq, dur, type = 'sine', vol = .15, slide = 0, delay = 0) {
  if (!state.sound) return;
  try {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    const t0 = actx.currentTime + delay;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t0 + dur);
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + dur + .02);
  } catch (e) {}
}
const sfx = {
  click: () => tone(320 + Math.min(combo, 80) * 9, .11, 'sine', .16, 1.7),
  crit:  () => { tone(500, .3, 'square', .06, 2.2); tone(900, .35, 'sine', .14, 1.5, .03); },
  buy:   () => tone(560, .1, 'triangle', .12, 1.6),
  level: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .4, 'triangle', .14, 0, i * .11)),
  gold:  () => [988, 1319, 1760, 2093].forEach((f, i) => tone(f, .25, 'sine', .1, 0, i * .07)),
  ach:   () => { tone(784, .18, 'triangle', .12); tone(1175, .3, 'triangle', .12, 0, .12); },
};

/* ======================= ЧАСТИЦЫ ======================= */
const fxCanvas = $('fx'), fx = fxCanvas.getContext('2d');
function resizeFx() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  fxCanvas.width = innerWidth * dpr; fxCanvas.height = innerHeight * dpr;
  fx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resizeFx); resizeFx();
const parts = [], sprites = {};
function sprite(ch) {
  if (!sprites[ch]) {
    const c = document.createElement('canvas'); c.width = c.height = 80;
    const x = c.getContext('2d');
    x.font = '60px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, 40, 44);
    sprites[ch] = c;
  }
  return sprites[ch];
}
function addPart(p) {
  if (parts.length > 700) parts.shift();
  parts.push(Object.assign({ vx:0, vy:0, g:0, drag:1, rot:0, vr:0, size:20, life:1, max:1 }, p));
}
const easeOut = k => 1 - Math.pow(1 - k, 3);
function stepFx(dt) {
  fx.clearRect(0, 0, innerWidth, innerHeight);
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.life -= dt;
    if (p.life <= 0) { parts.splice(i, 1); continue; }
    const d = Math.pow(p.drag, dt * 60);
    p.vx *= d; p.vy *= d; p.vy += p.g * dt;
    p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
    const t = p.life / p.max;
    fx.globalAlpha = Math.min(1, t * 2.5);
    switch (p.kind) {
      case 'emoji': {
        fx.save(); fx.translate(p.x, p.y); fx.rotate(p.rot);
        fx.drawImage(sprite(p.ch), -p.size / 2, -p.size / 2, p.size, p.size); fx.restore(); break;
      }
      case 'dot':
        fx.fillStyle = p.color; fx.beginPath(); fx.arc(p.x, p.y, p.size * (0.4 + 0.6 * t), 0, 7); fx.fill(); break;
      case 'ring':
        fx.strokeStyle = p.color; fx.lineWidth = Math.max(.5, p.width * t);
        fx.beginPath(); fx.arc(p.x, p.y, p.r0 + (p.r1 - p.r0) * easeOut(1 - t), 0, 7); fx.stroke(); break;
      case 'confetti':
        fx.save(); fx.translate(p.x, p.y); fx.rotate(p.rot); fx.fillStyle = p.color;
        fx.fillRect(-p.size / 2, -p.size / 4, p.size, Math.max(1, p.size / 2 * Math.abs(Math.cos(p.rot * 2)))); fx.restore(); break;
      case 'text': {
        const k = 1 - t, sc = k < .12 ? 0.5 + k / .12 * 0.7 : 1.2 - Math.min(.2, k - .12);
        fx.font = `900 ${Math.round(p.size * sc)}px "Segoe UI",system-ui,sans-serif`;
        fx.textAlign = 'center'; fx.lineJoin = 'round'; fx.lineWidth = 6; fx.strokeStyle = 'rgba(0,0,0,.6)';
        fx.strokeText(p.text, p.x, p.y); fx.fillStyle = p.color; fx.fillText(p.text, p.x, p.y); break;
      }
    }
  }
  fx.globalAlpha = 1;
}
function burst(x, y, crit) {
  addPart({ kind:'ring', x, y, r0:10, r1:crit ? 160 : 75, width:crit ? 12 : 6, color:crit ? '#ffd54f' : 'rgba(255,255,255,.9)', life:.45, max:.45 });
  if (crit) addPart({ kind:'ring', x, y, r0:5, r1:240, width:6, color:'#ff5252', life:.6, max:.6 });
  const n = crit ? 28 : 9;
  for (let i = 0; i < n; i++) {
    const a = rand(-Math.PI, 0), sp = rand(150, crit ? 700 : 400);
    addPart({ kind:'dot', x, y, vx:Math.cos(a) * sp, vy:Math.sin(a) * sp, g:900, drag:.985, size:rand(3, 6.5),
      color:pick(crit ? ['#ffd54f', '#ff8a65', '#fff59d', '#ffffff'] : ['#b3e5fc', '#81d4fa', '#ffffff', '#4fc3f7']), life:rand(.5, .9), max:.9 });
  }
  const em = SCENE_EMOJI[scene()], m = crit ? 12 : (Math.random() < .5 ? 2 : 3);
  for (let i = 0; i < m; i++)
    addPart({ kind:'emoji', ch:pick(em), x, y, vx:rand(-280, 280), vy:rand(-560, -260), g:1100, drag:.99,
      size:rand(24, crit ? 50 : 36), rot:rand(-1, 1), vr:rand(-8, 8), life:rand(.8, 1.2), max:1.2 });
}
function floatText(x, y, text, color = '#ffd54f', size = 28) {
  addPart({ kind:'text', text, x, y, vy:-130, drag:.97, size, color, life:1.05, max:1.05 });
}
function confetti(n = 180) {
  const cols = ['#ff5252', '#ffd54f', '#69f0ae', '#40c4ff', '#e040fb', '#ff6e40', '#ffffff'];
  for (let i = 0; i < n; i++)
    addPart({ kind:'confetti', x:rand(0, innerWidth), y:rand(-250, -10), vx:rand(-90, 90), vy:rand(120, 380), g:200, drag:.995,
      size:rand(8, 15), rot:rand(0, 6), vr:rand(-10, 10), color:pick(cols), life:rand(2.6, 4), max:4 });
}
function sparkleAt(x, y, n = 10, cols = ['#fff59d', '#ffd54f', '#ffffff']) {
  for (let i = 0; i < n; i++) {
    const a = rand(0, Math.PI * 2), sp = rand(60, 260);
    addPart({ kind:'dot', x, y, vx:Math.cos(a) * sp, vy:Math.sin(a) * sp, drag:.94, size:rand(2, 4.5), color:pick(cols), life:rand(.4, .8), max:.8 });
  }
}

/* ======================= ТЮЛЕНЬ ======================= */
let sealSvg = null, lookEl = null;
function drawSeal() {
  $('sealBounce').innerHTML = sealSVG(state.level, 'main');
  sealSvg = $('sealBounce').querySelector('svg');
  lookEl = sealSvg.querySelector('.look');
  $('sealName').textContent = `Ур. ${state.level} · ${curLevel().name}`;
  updateLevelCard();
}
let curScene = null;
function applyScene() {
  const sc = scene();
  if (sc === curScene) return;
  curScene = sc;
  $('arena').className = 'arena scene-' + sc;
  const d = $('sceneDeco');
  d.innerHTML = '';
  const add = (cls, css = {}) => { const e = document.createElement('div'); e.className = cls; Object.assign(e.style, css); d.appendChild(e); return e; };
  if (sc === 'ice' || sc === 'space') {
    for (let i = 0; i < (sc === 'space' ? 80 : 45); i++) {
      const s = rand(1, sc === 'space' ? 3.2 : 2.4) + 'px';
      add('d-star', { left:rand(0, 100) + '%', top:rand(0, sc === 'ice' ? 55 : 100) + '%', width:s, height:s, animationDelay:-rand(0, 3) + 's', animationDuration:rand(1.5, 4) + 's' });
    }
  }
  if (sc === 'ice') { add('d-aurora'); add('d-moon'); }
  if (sc === 'palace') { add('d-rays'); add('d-curtain l'); add('d-curtain r'); }
  if (sc === 'heaven') {
    add('d-rays light');
    for (let i = 0; i < 7; i++) add('d-cloud', { top:rand(5, 70) + '%', animationDuration:rand(25, 50) + 's', animationDelay:-rand(0, 50) + 's', '--s':rand(.6, 1.4) });
  }
  if (sc === 'ocean') {
    add('d-lightrays');
    for (let i = 0; i < 26; i++) { const s = rand(6, 22) + 'px'; add('d-bubble', { left:rand(0, 100) + '%', width:s, height:s, animationDuration:rand(5, 12) + 's', animationDelay:-rand(0, 12) + 's' }); }
  }
  if (sc === 'space') {
    add('d-nebula'); add('d-planet');
    for (let i = 0; i < 3; i++) add('d-shoot', { left:rand(40, 100) + '%', top:rand(0, 40) + '%', animationDelay:-rand(0, 6) + 's', animationDuration:rand(5, 9) + 's' });
  }
}
function updateLevelCard() {
  const next = SEAL_LEVELS[state.level];
  $('lcPreview').innerHTML = next ? sealSVG(state.level + 1, 'lc') : '🏆';
}

/* --- Клик --- */
let combo = 0, lastClick = 0, faceTimer = 0;
function clickSeal(e) {
  const now = performance.now();
  combo = (now - lastClick < 1000) ? combo + 1 : 1;
  lastClick = now;
  if (combo > state.maxCombo) state.maxCombo = combo;
  const crit = Math.random() < CRIT_CHANCE;
  const comboMult = 1 + Math.min(combo, 100) / 100;
  const gain = perClick() * comboMult * (crit ? CRIT_MULT : 1);
  addFish(gain);
  state.clicks++;
  if (crit) state.crits++;

  // анимация тела
  const b = $('sealBounce');
  b.classList.remove('b1', 'b2', 'b3', 'b4'); void b.offsetWidth;
  b.classList.add(crit ? 'b4' : pick(['b1', 'b1', 'b2', 'b3']));
  // мордочка и ласты
  if (sealSvg) {
    sealSvg.classList.remove('clap'); void sealSvg.getBoundingClientRect();
    sealSvg.classList.add('happy', 'clap');
    clearTimeout(faceTimer);
    faceTimer = setTimeout(() => sealSvg && sealSvg.classList.remove('happy', 'clap'), crit ? 650 : 280);
  }
  // частицы и цифры
  burst(e.clientX, e.clientY, crit);
  floatText(e.clientX + rand(-12, 12), e.clientY - 24, (crit ? 'КРИТ! ' : '') + '+' + fmt(gain), crit ? '#ff5252' : '#ffd54f', crit ? 46 : 28);
  if (crit) {
    const l = $('layout'); l.classList.remove('shake'); void l.offsetWidth; l.classList.add('shake');
    sfx.crit();
  } else sfx.click();
  // счётчик
  const fb = $('fishBox'); fb.classList.add('bump'); setTimeout(() => fb.classList.remove('bump'), 80);
  // комбо
  const c = $('combo');
  if (combo >= 5) {
    c.innerHTML = `🔥 Комбо ×${combo}<small>+${Math.min(combo, 100)}% к клику</small>`;
    c.classList.add('show'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
  }
  if (Math.random() < .035) say(randomPhrase());
}
$('sealHolder').addEventListener('pointerdown', e => { if (e.button === 0 || e.pointerType !== 'mouse') clickSeal(e); });
$('sealHolder').addEventListener('contextmenu', e => e.preventDefault());

function randomPhrase() {
  if (state.level >= 17) return pick(DIVINE);
  if (state.level >= 12) return pick(ROYAL.concat(PHRASES.slice(0, 4)));
  return pick(PHRASES);
}
function say(text, ms = 1900) {
  const b = $('bubble');
  b.textContent = text; b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
  clearTimeout(say.t); say.t = setTimeout(() => b.classList.remove('show'), ms);
}

/* --- Глаза следят за курсором --- */
addEventListener('pointermove', e => {
  if (!sealSvg || !lookEl) return;
  const r = sealSvg.getBoundingClientRect(), hy = +sealSvg.dataset.hy;
  const hx = r.left + 210 / 420 * r.width, hyy = r.top + (hy + 110) / 420 * r.height;
  const dx = clamp((e.clientX - hx) / 250, -1, 1), dy = clamp((e.clientY - hyy) / 250, -1, 1);
  lookEl.setAttribute('transform', `translate(${(dx * 4.5).toFixed(1)} ${(dy * 3.5).toFixed(1)})`);
});

/* ======================= ПРОКАЧКА ======================= */
$('levelBtn').addEventListener('click', () => {
  const nextLv = state.level + 1, cost = levelCost(nextLv);
  if (nextLv > MAX_LEVEL || state.fish < cost) return;
  state.fish -= cost;
  state.level = nextLv;
  state.maxLevel = Math.max(state.maxLevel, nextLv);
  evolve();
});
function evolve() {
  const h = $('sealHolder');
  h.classList.remove('evolving'); void h.offsetWidth; h.classList.add('evolving');
  const fl = $('flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
  sfx.level();
  setTimeout(() => {
    drawSeal(); applyScene();
    const r = h.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    sparkleAt(cx, cy, 60);
    for (let i = 0; i < 3; i++) addPart({ kind:'ring', x:cx, y:cy, r0:20, r1:300 + i * 120, width:10, color:['#fff59d', '#ff80ab', '#80d8ff'][i], life:.7 + i * .15, max:.7 + i * .15 });
    const em = SCENE_EMOJI[scene()];
    for (let i = 0; i < 24; i++) {
      const a = rand(0, Math.PI * 2), sp = rand(250, 650);
      addPart({ kind:'emoji', ch:pick(em), x:cx, y:cy, vx:Math.cos(a) * sp, vy:Math.sin(a) * sp - 200, g:700, drag:.985, size:rand(28, 52), rot:0, vr:rand(-6, 6), life:rand(1.2, 1.8), max:1.8 });
    }
  }, 500);
  confetti();
  const L = curLevel();
  $('bannerName').textContent = L.name;
  $('bannerDesc').textContent = `${L.desc} · вся добыча ×2`;
  const bn = $('banner'); bn.classList.add('show');
  clearTimeout(evolve.t); evolve.t = setTimeout(() => bn.classList.remove('show'), 2800);
  setTimeout(() => say(state.level === MAX_LEVEL ? 'Я стал ВСЕМ! 🌈' : pick(['Смотри, какой я теперь! 😍', 'Ого, я изменился!', 'Ещё сильнее!', 'Вот это да!'])), 1100);
  if (curTab === 'evo') buildGallery();
  save();
}

/* ======================= МАГАЗИН ======================= */
function visibleItems(list, kind) {
  const res = []; let teaser = false;
  list.forEach((it, i) => {
    const vis = i === 0 || count(kind, it.id) > 0 || state.totalRun >= it.cost * 0.2 || (state.prestiges > 0 && i < 3);
    if (vis) res.push({ it, locked:false });
    else if (!teaser) { teaser = true; res.push({ it, locked:true }); }
  });
  return res;
}
const shopSig = () => [['upg', UPGRADES], ['auto', AUTOS]].map(([k, l]) => visibleItems(l, k).map(x => x.it.id + (x.locked ? '?' : '')).join()).join('|');
let lastShopSig = '';
function buildShop() {
  const mk = (list, kind) => visibleItems(list, kind).map(({ it, locked }) => locked
    ? `<div class="item locked"><span class="ico">❓</span><span class="info"><b>???</b><small>Откроется позже</small></span><span class="right"><span class="cost">🐟 ${fmt(it.cost)}</span></span></div>`
    : `<button class="item" data-kind="${kind}" data-id="${it.id}"><span class="ico">${it.ico}</span><span class="info"><b>${it.name}</b><small class="desc"></small></span><span class="right"><span class="cost"></span><span class="owned"></span></span></button>`
  ).join('');
  $('upgList').innerHTML = mk(UPGRADES, 'upg');
  $('autoList').innerHTML = mk(AUTOS, 'auto');
  lastShopSig = shopSig();
  renderShop();
}
const setText = (el, v) => { if (el && el.textContent !== v) el.textContent = v; };
function renderShop() {
  const gm = globalMult();
  document.querySelectorAll('button.item[data-kind]').forEach(btn => {
    const kind = btn.dataset.kind, it = (kind === 'upg' ? UPGRADES : AUTOS).find(x => x.id === btn.dataset.id);
    const n = buyN(it, kind), c = bulkCost(it, kind, n);
    btn.disabled = state.fish < c;
    setText(btn.querySelector('.desc'), `+${fmt(it.power * gm)} ${kind === 'upg' ? 'за клик' : 'в секунду'}`);
    setText(btn.querySelector('.cost'), `🐟 ${fmt(c)}${n > 1 ? ' (×' + n + ')' : ''}`);
    setText(btn.querySelector('.owned'), String(count(kind, it.id)));
  });
}
document.addEventListener('click', e => {
  const btn = e.target.closest('button.item[data-kind]');
  if (!btn || btn.disabled) return;
  const kind = btn.dataset.kind, it = (kind === 'upg' ? UPGRADES : AUTOS).find(x => x.id === btn.dataset.id);
  const n = buyN(it, kind), c = bulkCost(it, kind, n);
  if (state.fish < c) return;
  state.fish -= c;
  state[kind][it.id] = count(kind, it.id) + n;
  sfx.buy();
  btn.classList.remove('bought'); void btn.offsetWidth; btn.classList.add('bought');
  const r = btn.getBoundingClientRect();
  sparkleAt(r.left + 30, r.top + r.height / 2, 12, ['#69f0ae', '#b9f6ca', '#ffffff']);
  renderShop();
});
document.querySelectorAll('.buyamt button').forEach(b => b.addEventListener('click', () => {
  state.buyAmt = b.dataset.amt === 'max' ? 'max' : +b.dataset.amt;
  syncBuyAmt(); renderShop();
}));
function syncBuyAmt() {
  document.querySelectorAll('.buyamt button').forEach(b => b.classList.toggle('active', String(state.buyAmt) === b.dataset.amt));
}

/* ======================= ВКЛАДКИ ======================= */
let curTab = 'shop';
document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
function setTab(t) {
  curTab = t;
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === t));
  document.querySelectorAll('.pane').forEach(p => p.classList.toggle('active', p.id === 'pane-' + t));
  if (t === 'evo') buildGallery();
  if (t === 'ach') buildAch();
  if (t === 'prestige') renderPrestige();
}
function buildGallery() {
  $('gallery').innerHTML = SEAL_LEVELS.map((L, i) => {
    const lv = i + 1, open = lv <= state.maxLevel;
    return `<div class="evo ${open ? '' : 'locked'} ${lv === state.level ? 'current' : ''}">${sealSVG(lv, 'g' + lv)}<b>${open ? L.name : '???'}</b><small>Ур. ${lv}</small></div>`;
  }).join('');
}
function buildAch() {
  const got = achCount();
  $('achHint').innerHTML = `Получено <b>${got} из ${ACHS.length}</b>. Каждая награда даёт <b>+2%</b> ко всей добыче (сейчас <b>+${got * 2}%</b>).`;
  $('achList').innerHTML = ACHS.map(a => `<div class="ach ${state.ach[a.id] ? 'got' : 'locked'}"><span class="ai">${a.ico}</span><span><b>${a.name}</b><br><small>${a.desc}</small></span></div>`).join('');
}
function checkAch() {
  for (const a of ACHS) {
    if (!state.ach[a.id] && a.check(state)) {
      state.ach[a.id] = 1;
      toast(`🏆 Награда: <b>${a.name}</b><br><small>${a.desc} · +2% к добыче</small>`, 'ach');
      sfx.ach();
      if (curTab === 'ach') buildAch();
    }
  }
}

/* ======================= ПЕРЕРОЖДЕНИЕ ======================= */
const pearlGain = () => Math.floor(Math.sqrt(state.totalRun / 1e8));
function renderPrestige() {
  setText($('pearls'), fmt(state.pearls));
  setText($('pearlBonus'), '+' + fmt(state.pearls * 10) + '%');
  setText($('pearlGain'), fmt(pearlGain()));
  $('prestigeBtn').disabled = state.level < 12 || pearlGain() < 1;
  $('stats').innerHTML = [
    ['Всего кликов', fmt(state.clicks)], ['Поймано за всё время', fmt(state.totalAll)], ['Поймано в этой жизни', fmt(state.totalRun)],
    ['Критических кликов', fmt(state.crits)], ['Золотых рыбок', fmt(state.goldens)], ['Лучшее комбо', '×' + state.maxCombo],
    ['Перерождений', state.prestiges], ['Открыто обликов', state.maxLevel + ' / ' + MAX_LEVEL],
  ].map(([k, v]) => `<div>${k} <b>${v}</b></div>`).join('');
}
$('prestigeBtn').addEventListener('click', () => {
  const g = pearlGain();
  if (state.level < 12 || g < 1) return;
  if (!confirm(`Переродиться? Ты получишь ${g} 🦪 жемчуга (+${g * 10}% навсегда), но рыба, улучшения и уровень тюленя сбросятся.`)) return;
  state.pearls += g; state.prestiges++;
  Object.assign(state, { fish:0, totalRun:0, level:1, upg:{}, auto:{} });
  drawSeal(); curScene = null; applyScene(); buildShop(); renderPrestige();
  confetti(250); sfx.level();
  toast(`🦪 Перерождение! +${g} жемчуга. Теперь бонус +${fmt(state.pearls * 10)}%`, 'gold');
  save();
});

/* ======================= ЗОЛОТАЯ РЫБКА ======================= */
let nextGolden = performance.now() + rand(30000, 60000);
function spawnGolden() {
  const el = document.createElement('div');
  const ltr = Math.random() < .5;
  el.className = 'golden ' + (ltr ? 'ltr' : 'rtl');
  el.innerHTML = '<i><span>🐟</span></i>';
  el.style.top = rand(12, 70) + 'vh';
  el.addEventListener('pointerdown', e => {
    e.stopPropagation();
    catchGolden(e.clientX, e.clientY);
    el.remove();
  });
  $('goldenLayer').appendChild(el);
  setTimeout(() => el.remove(), 11500);
}
function catchGolden(x, y) {
  state.goldens++;
  sfx.gold();
  sparkleAt(x, y, 40);
  addPart({ kind:'ring', x, y, r0:10, r1:180, width:10, color:'#ffd54f', life:.6, max:.6 });
  const r = Math.random();
  if (r < .45) {
    const g = Math.max(perSec() * 120, perClick() * 60, 100);
    addFish(g);
    floatText(x, y - 30, '+' + fmt(g) + ' 🐟', '#ffd54f', 40);
    toast(`🐠 Золотая рыбка! <b>+${fmt(g)}</b> рыбы`, 'gold');
  } else if (r < .8) {
    buffs.frenzy = { mult:7, until:performance.now() + 30000, label:'🔥 Лихорадка ×7' };
    toast('🔥 <b>Рыбная лихорадка!</b> Вся добыча ×7 на 30 секунд', 'gold');
  } else {
    buffs.click = { mult:30, until:performance.now() + 12000, label:'⚡ Клик ×30' };
    toast('⚡ <b>Клик-шторм!</b> Клики ×30 на 12 секунд. Кликай быстрее!', 'gold');
  }
}
function goldenTrail() {
  document.querySelectorAll('.golden').forEach(el => {
    if (Math.random() < .5) {
      const r = el.getBoundingClientRect();
      addPart({ kind:'dot', x:r.left + r.width / 2 + rand(-15, 15), y:r.top + r.height / 2 + rand(-10, 10), vy:rand(20, 60), size:rand(2, 4), color:pick(['#fff59d', '#ffd54f']), life:.7, max:.7 });
    }
  });
}

/* ======================= ИНТЕРФЕЙС ======================= */
function toast(html, cls = '') {
  const t = document.createElement('div');
  t.className = 'toast ' + cls; t.innerHTML = html;
  $('toasts').appendChild(t);
  void t.offsetWidth; t.classList.add('show');
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 3400);
}
function render() {
  const now = performance.now();
  setText($('fish'), fmt(state.fish));
  setText($('perClick'), fmt(perClick()));
  setText($('perSec'), fmt(perSec()));

  // баффы
  const bh = Object.entries(buffs).filter(([, b]) => b.until > now)
    .map(([k, b]) => `<span class="buff ${k}">${b.label} · ${Math.ceil((b.until - now) / 1000)}с</span>`).join('');
  if ($('buffs').innerHTML !== bh) $('buffs').innerHTML = bh;

  // комбо гаснет
  if (now - lastClick > 1200 && combo) { combo = 0; $('combo').classList.remove('show'); }

  // карточка уровня
  const nextLv = state.level + 1, next = SEAL_LEVELS[state.level];
  const btn = $('levelBtn');
  if (next) {
    const cost = levelCost(nextLv), pct = clamp(state.fish / cost, 0, 1);
    setText($('lcTitle'), `Ур. ${nextLv}: ${next.name}`);
    setText($('lcDesc'), `${next.desc} · добыча ×2`);
    setText($('lcCost'), `🐟 ${fmt(cost)}`);
    btn.disabled = state.fish < cost;
    btn.classList.toggle('ready', !btn.disabled);
    $('lcFill').style.width = (pct * 100).toFixed(1) + '%';
    $('xpFill').style.width = (pct * 100).toFixed(1) + '%';
    setText($('xpText'), pct >= 1 ? `✨ Можно прокачать до «${next.name}»!` : `${Math.floor(pct * 100)}% до «${next.name}»`);
  } else {
    setText($('lcTitle'), 'Максимальный уровень!');
    setText($('lcDesc'), 'Твой тюлень — легенда. Попробуй перерождение 🦪');
    setText($('lcCost'), '');
    btn.disabled = true; btn.classList.remove('ready');
    $('lcFill').style.width = '100%'; $('xpFill').style.width = '100%';
    setText($('xpText'), '🌈 Тюлень достиг высшей формы');
  }

  if (shopSig() !== lastShopSig) buildShop(); else renderShop();
  if (curTab === 'prestige') renderPrestige();
}

/* ======================= ЗВУК / СБРОС ======================= */
function syncSound() { $('soundBtn').textContent = state.sound ? '🔊 Звук' : '🔇 Звук'; }
$('soundBtn').addEventListener('click', () => { state.sound = !state.sound; syncSound(); });
$('resetBtn').addEventListener('click', () => {
  if (!confirm('Точно сбросить ВЕСЬ прогресс, включая жемчуг и награды?')) return;
  resetting = true;
  localStorage.removeItem(SAVE_KEY); localStorage.removeItem('sealClicker_v1');
  location.reload();
});

/* ======================= СНЕГ ======================= */
for (let i = 0; i < 40; i++) {
  const s = document.createElement('div');
  s.className = 'flake';
  s.textContent = Math.random() < .5 ? '❄' : '•';
  s.style.left = Math.random() * 100 + 'vw';
  s.style.fontSize = rand(6, 18) + 'px';
  s.style.opacity = rand(.25, .8);
  s.style.animationDuration = rand(7, 17) + 's';
  s.style.animationDelay = -rand(0, 17) + 's';
  $('snow').appendChild(s);
}

/* ======================= ГЛАВНЫЙ ЦИКЛ ======================= */
let lastFrame = performance.now(), lastReal = Date.now(), uiAcc = 0, achAcc = 0;
function loop(t) {
  const dt = Math.min(.1, (t - lastFrame) / 1000); lastFrame = t;
  const nowReal = Date.now(), realDt = clamp((nowReal - lastReal) / 1000, 0, 8 * 3600); lastReal = nowReal;
  const ps = perSec();
  if (ps > 0) addFish(ps * realDt);
  if (t > nextGolden) { spawnGolden(); nextGolden = t + rand(45000, 110000); }
  goldenTrail();
  stepFx(dt);
  uiAcc += dt; if (uiAcc >= .1) { uiAcc = 0; render(); }
  achAcc += dt; if (achAcc >= .5) { achAcc = 0; checkAch(); }
  requestAnimationFrame(loop);
}

/* ======================= СТАРТ ======================= */
(function start() {
  // доход, пока игрока не было (50%, максимум 8 часов)
  const away = clamp((Date.now() - (state.last || Date.now())) / 1000, 0, 8 * 3600);
  const offline = perSec() * away * 0.5;
  drawSeal(); applyScene(); buildShop(); syncBuyAmt(); syncSound(); render();
  if (offline >= 1 && away > 30) {
    addFish(offline);
    setTimeout(() => toast(`🌙 Пока тебя не было, помощники поймали <b>${fmt(offline)}</b> рыбы!`, 'gold'), 600);
  }
  setTimeout(() => say(state.clicks ? 'С возвращением! 🦭' : 'Кликни меня! 🦭', 2500), 800);
  setInterval(save, 3000);
  addEventListener('beforeunload', save);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
  requestAnimationFrame(loop);
})();
