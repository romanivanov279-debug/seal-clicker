'use strict';
/* =========================================================
   Облики тюленя: 21 уровень эволюции.
   f — «упитанность» (0 = худенький малыш, 1+ = огромный)
   ========================================================= */
const SEAL_LEVELS = [
  { name:'Малыш-тюлень',            desc:'Маленький и голодный',          f:0 },
  { name:'Сытый тюлень',            desc:'Наконец-то покушал!',           f:.1 },
  { name:'Тюлень в шарфике',        desc:'Тёплый красный шарф',           f:.16, neck:'scarf' },
  { name:'Пухляш',                  desc:'Щёчки стали круглее',           f:.26, neck:'scarf' },
  { name:'Крутой тюлень',           desc:'Чёрные очки',                   f:.32, neck:'scarf', eyes:'glasses' },
  { name:'Новогодний тюлень',       desc:'Шапка Деда Мороза',             f:.38, neck:'scarf', eyes:'glasses', head:'santa' },
  { name:'Толстячок',               desc:'Появился второй подбородок',    f:.48, neck:'scarf', head:'santa' },
  { name:'Богатый тюлень',          desc:'Золотая цепь',                  f:.54, eyes:'glasses', head:'santa', chest:'chain' },
  { name:'Тюлень-рыцарь',           desc:'Шлем и меч',                    f:.58, head:'helmet', chest:'chain', hand:'sword' },
  { name:'Барон фон Тюлень',        desc:'Цилиндр, монокль и трость',     f:.63, head:'tophat', eyes:'monocle', chest:'chain', hand:'cane' },
  { name:'Граф Ластоногий',         desc:'Алый плащ',                     f:.68, head:'tophat', eyes:'monocle', chest:'chain', hand:'cane', cape:'red' },
  { name:'Принц тюленей',           desc:'Маленькая корона и орден',      f:.73, head:'smallcrown', chest:'medal', cape:'red', scene:'palace' },
  { name:'Король тюленей',          desc:'Корона, мантия и скипетр',      f:.78, head:'crown', neck:'ermine', cape:'royal', hand:'scepter', scene:'palace' },
  { name:'Король на троне',         desc:'Собственный золотой трон',      f:.83, head:'crown', neck:'ermine', cape:'royal', hand:'scepter', platform:'throne', scene:'palace' },
  { name:'Император морей',         desc:'Императорская корона и сияние', f:.88, head:'emperor', neck:'ermine', cape:'imperial', hand:'scepter', platform:'throne', aura:'gold', scene:'palace' },
  { name:'Золотой император',       desc:'Весь из чистого золота!',       f:.92, skin:'gold', head:'emperor', neck:'ermine', cape:'imperial', hand:'scepter', platform:'throne', aura:'gold', scene:'palace' },
  { name:'Святой тюлень',           desc:'Нимб и ангельские крылья',      f:.95, skin:'pearl', head:'halo', wings:true, platform:'cloud', aura:'divine', scene:'heaven' },
  { name:'Повелитель океанов',      desc:'Трезубец Посейдона',            f:.98, skin:'ocean', head:'coral', chest:'shell', hand:'trident', platform:'wave', aura:'ocean', scene:'ocean' },
  { name:'Звёздный тюлень',         desc:'Сделан из звёзд',               f:1.02, skin:'cosmic', head:'starcrown', platform:'planet', aura:'cosmic', scene:'space' },
  { name:'Галактический император', desc:'Вокруг вращаются планеты',      f:1.07, skin:'cosmic', head:'emperor', cape:'cosmic', hand:'scepter', orbit:true, platform:'planet', aura:'cosmic', scene:'space' },
  { name:'Тюлень-Вселенная',        desc:'Высшая форма тюленя',           f:1.14, skin:'rainbow', head:'halo', wings:true, orbit:true, platform:'planet', aura:'rainbow', scene:'space' },
];

const SKINS = {
  gray:    { fur:'#9aa7b4', dark:'#7d8b99', belly:'#d6dee6', spot:'#7d8b99' },
  gold:    { fur:'#f6c12e', dark:'#d39a00', belly:'#fff1bf', spot:'#e2a500' },
  pearl:   { fur:'#f4f1ff', dark:'#cfc6f0', belly:'#ffffff', spot:'#e3dcff' },
  ocean:   { fur:'#2e8fd6', dark:'#1c6aa8', belly:'#a5ecff', spot:'#1a5c94' },
  cosmic:  { fur:'url(#cosmic-$)', dark:'#2a1660', belly:'#8f74ff', spot:'#fff' },
  rainbow: { fur:'url(#rainbow-$)', dark:'#8e44ff', belly:'#fff6fb', spot:'#fff' },
};
const AURAS = { gold:'#ffd54f', divine:'#fff8e1', ocean:'#4dd0e1', cosmic:'#b388ff', rainbow:'#ff80ab' };

function starPts(x, y, r) {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    p.push((x + Math.cos(a) * rr).toFixed(1) + ',' + (y + Math.sin(a) * rr).toFixed(1));
  }
  return p.join(' ');
}

/* --- Аксессуары головы (координаты головы: центр 0,0, радиус 60) --- */
const ERMINE_DOTS = y => [-40, -20, 0, 20, 40].map(x => `<path d="M${x} ${y - 4} v8" stroke="#222" stroke-width="3" stroke-linecap="round"/>`).join('');
const HEAD = {
  santa: `<path d="M-56 -36 Q-26 -112 98 -64 Q54 -72 56 -36 Z" fill="#e53935"/>
    <path d="M-36 -52 Q-8 -98 78 -68" stroke="#ff8a80" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>
    <rect x="-64" y="-50" width="128" height="22" rx="11" fill="#fff"/><circle cx="98" cy="-64" r="13" fill="#fff"/>`,
  helmet: `<path d="M-62 -22 Q-64 -88 0 -90 Q64 -88 62 -22 Z" fill="#b0bec5" stroke="#78909c" stroke-width="3"/>
    <path d="M-40 -70 Q-20 -84 0 -84" stroke="#eceff1" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="-66" y="-32" width="132" height="13" rx="6" fill="#90a4ae" stroke="#78909c" stroke-width="2"/>
    <line x1="0" y1="-88" x2="0" y2="-32" stroke="#78909c" stroke-width="4"/>
    <path d="M0 -88 Q-8 -126 34 -136 Q16 -116 24 -100 Q10 -94 0 -88 Z" fill="#e53935"/>`,
  tophat: `<g transform="rotate(-10 0 -50)"><rect x="-32" y="-130" width="64" height="80" rx="5" fill="#212121"/>
    <rect x="-32" y="-72" width="64" height="12" fill="#b71c1c"/><rect x="-25" y="-126" width="8" height="60" fill="#fff" opacity=".1"/>
    <ellipse cx="0" cy="-50" rx="54" ry="10" fill="#111"/></g>`,
  smallcrown: `<g transform="translate(0 -54)"><polygon points="-32,8 -27,-26 -13,-10 0,-36 13,-10 27,-26 32,8" fill="#ffca28" stroke="#c79100" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="0" cy="-2" r="5" fill="#e53935"/><circle cx="-18" cy="0" r="3.5" fill="#29b6f6"/><circle cx="18" cy="0" r="3.5" fill="#66bb6a"/></g>`,
  crown: `<g transform="translate(0 -50)"><path d="M-50 10 L-46 -44 L-24 -16 L0 -60 L24 -16 L46 -44 L50 10 Z" fill="#ffca28" stroke="#c79100" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-38 -20 L-36 0 M0 -40 L0 0 M38 -20 L36 0" stroke="#fff59d" stroke-width="3" opacity=".6"/>
    <rect x="-53" y="-2" width="106" height="16" rx="5" fill="#ffb300" stroke="#c79100" stroke-width="2"/>
    <circle cx="0" cy="6" r="6.5" fill="#e53935"/><circle cx="-30" cy="6" r="5" fill="#29b6f6"/><circle cx="30" cy="6" r="5" fill="#66bb6a"/>
    <circle cx="-46" cy="-46" r="5.5" fill="#fff59d"/><circle cx="0" cy="-62" r="6.5" fill="#fff59d"/><circle cx="46" cy="-46" r="5.5" fill="#fff59d"/></g>`,
  emperor: `<g transform="translate(0 -46)"><path d="M-46 0 Q-50 -64 0 -70 Q50 -64 46 0 Z" fill="#6a1b9a"/>
    <path d="M-44 0 Q-40 -50 0 -70 Q40 -50 44 0 M0 0 V-70" stroke="#ffca28" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="0" cy="-76" r="10" fill="#ffca28" stroke="#c79100" stroke-width="2"/>
    <path d="M0 -86 V-106 M-9 -97 H9" stroke="#ffca28" stroke-width="5.5" stroke-linecap="round"/>
    <rect x="-52" y="-14" width="104" height="12" rx="4" fill="#ffca28" stroke="#c79100" stroke-width="2"/>
    <circle cx="-26" cy="-8" r="4" fill="#e53935"/><circle cx="0" cy="-8" r="4.5" fill="#29b6f6"/><circle cx="26" cy="-8" r="4" fill="#66bb6a"/>
    <rect x="-58" y="-4" width="116" height="20" rx="10" fill="#fff"/>${ERMINE_DOTS(6)}</g>`,
  halo: `<ellipse class="halo" cx="0" cy="-90" rx="40" ry="11" fill="none" stroke="#fff59d" stroke-width="7"/>`,
  coral: `<g transform="translate(0 -54)"><path d="M-40 6 Q-46 -20 -34 -38 M-36 -16 Q-24 -22 -22 -34 M0 6 Q-6 -30 4 -50 M0 -22 Q12 -28 15 -40 M40 6 Q46 -20 32 -38 M36 -16 Q24 -22 23 -32" stroke="#ff7043" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="-52" y="0" width="104" height="13" rx="6" fill="#26c6da"/>
    <circle cx="-32" cy="6" r="4.5" fill="#fff"/><circle cx="-11" cy="6" r="4.5" fill="#fff"/><circle cx="11" cy="6" r="4.5" fill="#fff"/><circle cx="32" cy="6" r="4.5" fill="#fff"/></g>`,
  starcrown: [[-150, 11], [-120, 13], [-90, 17], [-60, 13], [-30, 11]].map(([a, r]) => {
    const x = Math.cos(a * Math.PI / 180) * 76, y = Math.sin(a * Math.PI / 180) * 76;
    return `<polygon class="twinkle" points="${starPts(x, y, r)}" fill="#fff59d" stroke="#ffd54f" stroke-width="2"/>`;
  }).join(''),
};
const EYES = {
  glasses: `<rect x="-47" y="-19" width="42" height="25" rx="9" fill="#111"/><rect x="5" y="-19" width="42" height="25" rx="9" fill="#111"/>
    <line x1="-6" y1="-10" x2="6" y2="-10" stroke="#111" stroke-width="4"/>
    <line x1="-40" y1="-13" x2="-28" y2="-13" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>
    <line x1="12" y1="-13" x2="24" y2="-13" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>`,
  monocle: `<circle cx="24" cy="-6" r="15" fill="#fff" fill-opacity=".18" stroke="#ffca28" stroke-width="3"/>
    <path d="M38 0 Q52 28 40 56" stroke="#ffca28" stroke-width="2" fill="none" stroke-dasharray="3 3"/>`,
};
const NECK = {
  scarf: `<rect x="-60" y="44" width="120" height="22" rx="11" fill="#e53935"/><rect x="-60" y="51" width="120" height="5" fill="#fff" opacity=".5"/>
    <rect x="18" y="56" width="22" height="48" rx="6" fill="#c62828" transform="rotate(12 29 60)"/>`,
  ermine: `<path d="M-72 42 Q0 76 72 42 L74 62 Q0 98 -74 62 Z" fill="#fff"/>
    ${[-50, -25, 0, 25, 50].map(x => `<path d="M${x} ${66 + (Math.abs(x) < 30 ? 10 : 2)} v8" stroke="#222" stroke-width="3" stroke-linecap="round"/>`).join('')}`,
};
const HAND = {
  sword: `<rect x="-4.5" y="-120" width="9" height="108" fill="#e0e6ea" stroke="#90a4ae" stroke-width="2"/>
    <polygon points="-4.5,-120 4.5,-120 0,-136" fill="#e0e6ea" stroke="#90a4ae" stroke-width="2"/>
    <rect x="-20" y="-14" width="40" height="8" rx="4" fill="#8d6e63"/><rect x="-3.5" y="-6" width="7" height="22" rx="3" fill="#5d4037"/>
    <circle cx="0" cy="18" r="5" fill="#ffca28"/>`,
  cane: `<rect x="-3.5" y="-100" width="7" height="118" rx="3" fill="#212121"/><circle cx="0" cy="-104" r="9" fill="#ffca28" stroke="#c79100" stroke-width="2"/>`,
  scepter: `<rect x="-4" y="-110" width="8" height="128" rx="4" fill="#ffca28" stroke="#c79100" stroke-width="2"/>
    <circle cx="0" cy="-120" r="14" fill="#ffca28" stroke="#c79100" stroke-width="3"/><circle cx="0" cy="-120" r="6" fill="#e53935"/>
    <path d="M0 -134 V-150 M-7 -143 H7" stroke="#ffca28" stroke-width="5" stroke-linecap="round"/>`,
  trident: `<rect x="-4" y="-116" width="8" height="136" rx="4" fill="#ffca28" stroke="#c79100" stroke-width="2"/>
    <path d="M-24 -150 V-120 Q-24 -110 0 -110 Q24 -110 24 -120 V-150 M0 -110 V-162" stroke="#ffca28" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M-24 -150 l-6 9 M-24 -150 l6 9 M24 -150 l-6 9 M24 -150 l6 9 M0 -162 l-7 10 M0 -162 l7 10" stroke="#ffca28" stroke-width="5" stroke-linecap="round"/>`,
};

/* --- Главная функция: возвращает SVG тюленя нужного уровня --- */
function sealSVG(level, uid) {
  const L = SEAL_LEVELS[Math.max(1, Math.min(level, SEAL_LEVELS.length)) - 1];
  const skin = L.skin || 'gray';
  const P = {};
  for (const k in SKINS[skin]) P[k] = SKINS[skin][k].replace('$', uid);
  const sparkly = skin === 'cosmic' || skin === 'rainbow';
  const f = L.f, G = 270, cx = 150;
  const rx = 100 + 50 * f, ry = 60 + 24 * f, by = G - ry, top = G - 2 * ry;
  const hr = 58 + 10 * f, hy = top - 2, hs = hr / 60, hb = hy + hr;
  const auraCol = AURAS[L.aura] || '#fff';
  const out = [];
  const o = s => out.push(s);

  o(`<defs>
    <radialGradient id="aura-${uid}"><stop offset="0" stop-color="${auraCol}" stop-opacity=".85"/><stop offset=".55" stop-color="${auraCol}" stop-opacity=".25"/><stop offset="1" stop-color="${auraCol}" stop-opacity="0"/></radialGradient>
    <radialGradient id="cosmic-${uid}" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#7c4dff"/><stop offset=".5" stop-color="#3a1a8a"/><stop offset="1" stop-color="#120838"/></radialGradient>
    <linearGradient id="rainbow-${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5f6d"/><stop offset=".2" stop-color="#ffc371"/><stop offset=".4" stop-color="#f9f871"/><stop offset=".6" stop-color="#6ee7b7"/><stop offset=".8" stop-color="#60a5fa"/><stop offset="1" stop-color="#c084fc"/></linearGradient>
    <linearGradient id="capeg-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0b3d"/><stop offset="1" stop-color="#4a1fa8"/></linearGradient>
  </defs>`);

  // Сияние
  if (L.aura) o(`<circle class="aura-glow" cx="${cx}" cy="${top + 40}" r="${rx + 95}" fill="url(#aura-${uid})"/>`);

  // Спинка трона
  const pw = rx + 55;
  if (L.platform === 'throne') {
    const tw = rx + 46, tt = hy - hr - 70;
    o(`<rect x="${cx - tw}" y="${tt}" width="${2 * tw}" height="${G - tt}" rx="46" fill="#ffb300" stroke="#b26a00" stroke-width="6"/>
       <rect x="${cx - tw + 16}" y="${tt + 16}" width="${2 * tw - 32}" height="${G - tt - 10}" rx="34" fill="#a3152a"/>
       <path d="M${cx} ${tt + 28} l14 22 -14 22 -14 -22z" fill="#ffca28"/>
       <circle cx="${cx - tw}" cy="${tt + 8}" r="14" fill="#ffca28" stroke="#b26a00" stroke-width="4"/>
       <circle cx="${cx + tw}" cy="${tt + 8}" r="14" fill="#ffca28" stroke="#b26a00" stroke-width="4"/>
       <circle cx="${cx}" cy="${tt - 4}" r="16" fill="#ffca28" stroke="#b26a00" stroke-width="4"/>`);
  }

  // Подставка
  switch (L.platform || 'ice') {
    case 'ice':
      o(`<ellipse cx="${cx}" cy="${G + 12}" rx="${pw + 6}" ry="24" fill="#81b9e8"/><ellipse cx="${cx}" cy="${G + 5}" rx="${pw}" ry="20" fill="#e8f4ff"/>
         <ellipse cx="${cx - pw * 0.5}" cy="${G + 2}" rx="${pw * 0.22}" ry="5" fill="#fff"/>`);
      break;
    case 'throne':
      o(`<rect x="${cx - pw - 10}" y="${G - 6}" width="${2 * pw + 20}" height="20" rx="8" fill="#8e1023"/>
         <rect x="${cx - pw - 30}" y="${G + 12}" width="${2 * pw + 60}" height="18" rx="8" fill="#6a0b1a"/>
         <rect x="${cx - pw - 10}" y="${G - 6}" width="${2 * pw + 20}" height="5" rx="2" fill="#ffca28"/>`);
      break;
    case 'cloud':
      o(`<ellipse cx="${cx}" cy="${G + 16}" rx="${pw}" ry="22" fill="#e3ecff"/>`);
      [[-1, 2, 32], [-.55, 8, 40], [0, 10, 46], [.55, 8, 40], [1, 2, 32]].forEach(([k, dy, r]) =>
        o(`<circle cx="${cx + k * (rx + 10)}" cy="${G + dy}" r="${r}" fill="#fff"/>`));
      break;
    case 'wave': {
      const x0 = cx - pw - 20, n = Math.ceil((2 * pw + 40) / 40);
      let d = `M${x0} ${G + 6}`;
      for (let i = 0; i < n; i++) d += ' q20 -16 40 0';
      o(`<path d="${d} L${x0 + n * 40} ${G + 40} L${x0} ${G + 40} Z" fill="#0288d1"/><path d="${d}" fill="none" stroke="#e1f5fe" stroke-width="5" stroke-linecap="round"/>`);
      break;
    }
    case 'planet':
      o(`<ellipse cx="${cx}" cy="${G + 12}" rx="${pw + 4}" ry="24" fill="#24124f"/><ellipse cx="${cx}" cy="${G + 6}" rx="${pw}" ry="19" fill="#5b2bbf"/>
         <ellipse cx="${cx}" cy="${G + 8}" rx="${pw + 40}" ry="30" fill="none" stroke="#c7a6ff" stroke-width="3" opacity=".7"/>`);
      break;
  }

  // Крылья
  if (L.wings) {
    const ax = rx * 0.45, ay = top + 34;
    const wing = `<path d="M0 0 C-30 -70 -120 -80 -150 -30 C-128 -28 -120 -16 -128 -6 C-104 -6 -98 6 -106 16 C-80 14 -70 26 -76 36 C-46 30 -20 22 0 12 Z" fill="#fff" stroke="#d9d4ff" stroke-width="3"/>
      <path d="M-20 0 C-50 -30 -90 -40 -125 -26 M-25 10 C-55 -6 -80 -8 -100 4" stroke="#e4e0ff" stroke-width="3" fill="none"/>`;
    o(`<g transform="translate(${cx - ax} ${ay})"><g class="wing">${wing}</g></g>
       <g transform="translate(${cx + ax} ${ay}) scale(-1 1)"><g class="wing">${wing}</g></g>`);
  }

  // Плащ / мантия
  if (L.cape) {
    const cw = rx + 20, sx = rx * 0.5, sy = hb - 34;
    const fill = { red:'#c62828', royal:'#b71c1c', imperial:'#6a1b9a', cosmic:`url(#capeg-${uid})` }[L.cape];
    const edge = `M${cx - sx} ${sy} Q${cx - cw - 14} ${G - 70} ${cx - cw} ${G + 4} M${cx + sx} ${sy} Q${cx + cw + 14} ${G - 70} ${cx + cw} ${G + 4}`;
    o(`<path d="M${cx - sx} ${sy} Q${cx - cw - 14} ${G - 70} ${cx - cw} ${G + 4} L${cx + cw} ${G + 4} Q${cx + cw + 14} ${G - 70} ${cx + sx} ${sy} Z" fill="${fill}"/>`);
    if (L.cape === 'royal') o(`<path d="${edge}" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${edge}" stroke="#222" stroke-width="4" fill="none" stroke-dasharray="2 20"/>`);
    if (L.cape === 'imperial') o(`<path d="${edge}" stroke="#ffca28" stroke-width="8" fill="none" stroke-linecap="round"/>`);
    if (L.cape === 'cosmic') {
      o(`<path d="${edge}" stroke="#b388ff" stroke-width="5" fill="none" stroke-linecap="round"/>`);
      [[-1.05, -0.2], [-1.12, 0.5], [1.05, -0.1], [1.12, 0.55], [-0.95, 0.9], [1, 0.95]].forEach(([kx, ky]) =>
        o(`<polygon class="twinkle" points="${starPts(cx + kx * rx, by + ky * ry * 0.8, 5)}" fill="#fff"/>`));
    }
  }

  // Задние ласты, тело, пузико
  o(`<ellipse cx="${cx - rx * 0.3}" cy="${G - 4}" rx="${26 + 6 * f}" ry="10" fill="${P.dark}"/>
     <ellipse cx="${cx + rx * 0.3}" cy="${G - 4}" rx="${26 + 6 * f}" ry="10" fill="${P.dark}"/>
     <ellipse cx="${cx}" cy="${by}" rx="${rx}" ry="${ry}" fill="${P.fur}"/>`);
  const bry = ry * 0.72, bcy = by + ry * 0.2, brx = rx * (0.6 + 0.08 * f);
  o(`<ellipse cx="${cx}" cy="${bcy}" rx="${brx}" ry="${bry}" fill="${P.belly}"/>`);
  if (f > .45) o(`<path d="M${cx - brx * 0.7} ${bcy + bry * 0.35} Q${cx} ${bcy + bry * 0.62} ${cx + brx * 0.7} ${bcy + bry * 0.35}" stroke="${P.dark}" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>`);
  if (f > .75) o(`<path d="M${cx - brx * 0.5} ${bcy + bry * 0.66} Q${cx} ${bcy + bry * 0.86} ${cx + brx * 0.5} ${bcy + bry * 0.66}" stroke="${P.dark}" stroke-width="3" fill="none" opacity=".3" stroke-linecap="round"/>`);

  // Пятнышки или звёзды
  if (sparkly) {
    [[-.72, -.25, 6], [-.55, -.55, 4], [.7, -.3, 5], [.58, .15, 4], [-.62, .3, 4], [.3, -.7, 3]].forEach(([kx, ky, r], i) =>
      o(`<polygon class="twinkle" style="animation-delay:${-i * 0.4}s" points="${starPts(cx + kx * rx, by + ky * ry, r * 1.6)}" fill="${P.spot}"/>`));
  } else {
    [[-.7, -.2, 6], [-.56, -.5, 4], [.68, -.25, 5], [.56, .15, 4]].forEach(([kx, ky, r]) =>
      o(`<circle cx="${cx + kx * rx}" cy="${by + ky * ry}" r="${r}" fill="${P.spot}"/>`));
  }

  // Грудь: цепь / орден / ракушка
  if (L.chest === 'chain') o(`<path d="M${cx - rx * 0.42} ${hb - 18} Q${cx} ${hb + 46} ${cx + rx * 0.42} ${hb - 18}" stroke="#ffca28" stroke-width="6" fill="none" stroke-dasharray="9 4" stroke-linecap="round"/>
     <circle cx="${cx}" cy="${hb + 16}" r="15" fill="#ffca28" stroke="#c79100" stroke-width="3"/>
     <text x="${cx}" y="${hb + 23}" text-anchor="middle" font-size="19" font-weight="900" fill="#8d6e00" font-family="Arial">$</text>`);
  if (L.chest === 'medal') o(`<path d="M${cx - 14} ${hb - 10} L${cx} ${hb + 14} L${cx + 14} ${hb - 10}" stroke="#1e88e5" stroke-width="9" fill="none"/>
     <polygon points="${starPts(cx, hb + 22, 16)}" fill="#ffca28" stroke="#c79100" stroke-width="2"/>`);
  if (L.chest === 'shell') o(`<path d="M${cx - rx * 0.4} ${hb - 16} Q${cx} ${hb + 40} ${cx + rx * 0.4} ${hb - 16}" stroke="#fff" stroke-width="7" fill="none" stroke-dasharray="0.1 11" stroke-linecap="round"/>
     <path d="M${cx} ${hb + 34} L${cx - 17} ${hb + 13} Q${cx} ${hb} ${cx + 17} ${hb + 13} Z" fill="#ffab91" stroke="#ff7043" stroke-width="2"/>
     <path d="M${cx} ${hb + 34} L${cx - 7} ${hb + 7} M${cx} ${hb + 34} L${cx} ${hb + 5} M${cx} ${hb + 34} L${cx + 7} ${hb + 7}" stroke="#ff7043" stroke-width="1.5"/>`);

  // Предмет в ласте
  if (L.hand) o(`<g transform="translate(${cx + rx - 6} ${G - 46}) rotate(18)">${HAND[L.hand]}</g>`);

  // Передние ласты (машут при клике)
  const flip = `<g class="flip"><ellipse cx="-14" cy="8" rx="${32 + 6 * f}" ry="${14 + 2 * f}" transform="rotate(-32 -14 8)" fill="${P.dark}"/></g>`;
  o(`<g transform="translate(${cx - rx + 14} ${G - 44})">${flip}</g><g transform="translate(${cx + rx - 14} ${G - 44}) scale(-1 1)">${flip}</g>`);

  // ---- Голова ----
  const eyeCol = skin === 'cosmic' ? '#fff8e1' : '#1b1b1b', eyeHi = skin === 'cosmic' ? '#7c4dff' : '#fff';
  const mw = 26 + 8 * f, mh = 16 + 4 * f, ck = 42 + 4 * f;
  o(`<g transform="translate(${cx} ${hy.toFixed(1)}) scale(${hs.toFixed(3)})">`);
  o(`<circle r="60" fill="${P.fur}"/>`);
  if (sparkly) [[-30, -36], [34, -30], [-44, 4]].forEach(([x, y], i) =>
    o(`<polygon class="twinkle" style="animation-delay:${-i * 0.6}s" points="${starPts(x, y, 5)}" fill="#fff"/>`));
  o(`<ellipse cy="20" rx="${mw}" ry="${mh}" fill="${P.belly}"/>`);
  if (f > .4) o(`<path d="M${-mw} ${30 + mh * 0.6} Q0 ${44 + mh} ${mw} ${30 + mh * 0.6}" stroke="${P.dark}" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>`);
  o(`<ellipse cx="${-ck}" cy="16" rx="${11 + 6 * f}" ry="${7 + 3 * f}" fill="#ff8fab" opacity=".55"/>
     <ellipse cx="${ck}" cy="16" rx="${11 + 6 * f}" ry="${7 + 3 * f}" fill="#ff8fab" opacity=".55"/>`);
  o(`<g class="look"><g class="eyes-n"><circle cx="-24" cy="-6" r="9.5" fill="${eyeCol}"/><circle cx="-20.5" cy="-10" r="3.5" fill="${eyeHi}"/>
       <circle cx="24" cy="-6" r="9.5" fill="${eyeCol}"/><circle cx="27.5" cy="-10" r="3.5" fill="${eyeHi}"/></g></g>
     <g class="eyes-h" stroke="${eyeCol}" stroke-width="4.5" fill="none" stroke-linecap="round"><path d="M-33 -4 Q-24 -16 -15 -4"/><path d="M15 -4 Q24 -16 33 -4"/></g>`);
  o(`<ellipse cy="11" rx="8" ry="5.5" fill="#2b2b2b"/><ellipse cx="-2.5" cy="9.5" rx="2.5" ry="1.5" fill="#fff" opacity=".5"/>
     <path class="mouth-n" d="M-9 24 Q-4.5 30 0 24 Q4.5 30 9 24" stroke="#2b2b2b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
     <g class="mouth-o"><path d="M-10 22 Q0 42 10 22 Z" fill="#7b2d2d"/><path d="M-5 31 Q0 37 5 31 Q0 28 -5 31Z" fill="#ff8a80"/></g>
     <g stroke="#555" stroke-width="1.5" stroke-linecap="round" opacity=".8">
       <line x1="-20" y1="18" x2="-56" y2="12"/><line x1="-20" y1="24" x2="-58" y2="28"/>
       <line x1="20" y1="18" x2="56" y2="12"/><line x1="20" y1="24" x2="58" y2="28"/></g>`);
  if (L.neck) o(NECK[L.neck]);
  if (L.eyes) o(EYES[L.eyes]);
  if (L.head) o(HEAD[L.head]);
  o(`</g>`);

  // Орбита с планетами
  if (L.orbit) {
    const oy = top + 60;
    const path = `M${cx - 200} ${oy} A200 60 0 1 1 ${cx + 200} ${oy} A200 60 0 1 1 ${cx - 200} ${oy}`;
    o(`<path d="${path}" fill="none" stroke="#d1b3ff" stroke-opacity=".35" stroke-width="2"/>`);
    [['#ff7043', 11, 0], ['#4fc3f7', 8, -2.5], ['#ffd54f', 13, -5], ['#81c784', 7, -7.5]].forEach(([c, r, b]) =>
      o(`<circle r="${r}" fill="${c}"><animateMotion dur="10s" begin="${b}s" repeatCount="indefinite" path="${path}"/></circle>`));
  }

  return `<svg class="seal-svg${skin === 'rainbow' ? ' rainbow' : ''}" viewBox="-60 -110 420 420" data-hy="${hy.toFixed(1)}" xmlns="http://www.w3.org/2000/svg">${out.join('')}</svg>`;
}
