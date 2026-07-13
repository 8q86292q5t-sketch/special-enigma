/* ============================================================
   GLYPHFORGE — a retro pixel crafting puzzle
   Drag across adjacent tiles to BIND them. If they match a
   recipe in your grimoire, they fuse into a crafted item —
   which is itself an ingredient for deeper recipes.
   ============================================================ */

'use strict';

/* ---------------- palette (PICO-8) ---------------- */
const PAL = {
  K: '#000000', b: '#1D2B53', D: '#7E2553', g: '#008751',
  N: '#AB5236', n: '#5F574F', C: '#C2C3C7', W: '#FFF1E8',
  R: '#FF004D', O: '#FFA300', Y: '#FFEC27', G: '#00E436',
  B: '#29ADFF', P: '#83769C', M: '#FF77A8', F: '#FFCCAA',
};

/* ---------------- 12x12 sprite art ---------------- */
const ART = {
  ember: [
    '............',
    '.....K......',
    '....KRK.....',
    '....KROK....',
    '...KRROK.K..',
    '...KROORKRK.',
    '..KROYYORRK.',
    '..KROYYYORK.',
    '..KROYWYORK.',
    '...KROYYOK..',
    '....KKOOK...',
    '.....KKK....',
  ],
  drop: [
    '............',
    '.....K......',
    '....KBK.....',
    '....KBBK....',
    '...KBBBBK...',
    '...KBBBBK...',
    '..KBBWBBBK..',
    '..KBWBBBBK..',
    '..KBBBBBBK..',
    '...KBBBBK...',
    '....KBBK....',
    '.....KK.....',
  ],
  leaf: [
    '............',
    '.......KK...',
    '..KK..KGGK..',
    '.KGGK.KGGGK.',
    '.KGGGKKGGK..',
    '..KGGKGGK...',
    '...KGKGK....',
    '....KGK.....',
    '....KgK.....',
    '....KgK.....',
    '...KgggK....',
    '....KKK.....',
  ],
  ore: [
    '............',
    '..........Y.',
    '....KKK..Y..',
    '...KnnnK.Y..',
    '..KnCnnnK...',
    '.KnnnCnnnK..',
    '.KnCnnnCnK..',
    '.KnnnnnnnK..',
    '.KnnCnnnnK..',
    '..KnnnnnK...',
    '...KKKKK....',
    '............',
  ],
  steam: [
    '............',
    '............',
    '....KKK.....',
    '...KCCCK.K..',
    '..KCWWCCKCK.',
    '.KCWWWWCCCK.',
    '.KCWWWWWWCK.',
    '.KCCWWWWCK..',
    '..KCCCCCCK..',
    '...KKKKKK...',
    '............',
    '............',
  ],
  mud: [
    '............',
    '............',
    '....KKK.....',
    '..KKnnnKK...',
    '.KnnNnnnnK..',
    '.KnnnnnNnnK.',
    'KnnNnnnnnnK.',
    'KnnnnnNnnnK.',
    '.KnnnnnnnK..',
    '..KKKKKKK...',
    '............',
    '............',
  ],
  timber: [
    '............',
    '............',
    '..KKKKKKKK..',
    '.KNFNNFNNNK.',
    '.KNNNNNNFNK.',
    '..KKKKKKKK..',
    '.KFNNFNNNNK.',
    '.KNNNNNFNNK.',
    '..KKKKKKKK..',
    '............',
    '............',
    '............',
  ],
  metal: [
    '............',
    '............',
    '............',
    '...KKKKKK...',
    '..KCWCCCCK..',
    '.KCWCCCCCCK.',
    '.KCCCCCCnCK.',
    'KCCCCCCCCnK.',
    'KnnnnnnnnnK.',
    '.KKKKKKKKK..',
    '............',
    '............',
  ],
  brick: [
    '............',
    '............',
    '.KKKKKKKKKK.',
    '.KNNNKNNNNK.',
    '.KNnNKNNnNK.',
    '.KKKKKKKKKK.',
    '.KNNNNNKNNK.',
    '.KNnNNNKNnK.',
    '.KKKKKKKKKK.',
    '............',
    '............',
    '............',
  ],
  gear: [
    '............',
    '....K..K....',
    '...KCKKCK...',
    '..KCCCCCCK..',
    '.KKCCCCCCKK.',
    '.KCCKKKKCCK.',
    '.KCCK..KCCK.',
    '.KCCKKKKCCK.',
    '.KKCCCCCCKK.',
    '..KCCCCCCK..',
    '...KCKKCK...',
    '....K..K....',
  ],
  torch: [
    '............',
    '.....KK.....',
    '....KYYK....',
    '...KYOOYK...',
    '...KOROOK...',
    '....KOOK....',
    '....KNNK....',
    '....KNnK....',
    '....KNNK....',
    '....KnNK....',
    '....KNNK....',
    '.....KK.....',
  ],
  elixir: [
    '............',
    '....KKK.....',
    '....KFK.....',
    '....KCK.....',
    '...KCMCK....',
    '..KCMMMCK...',
    '.KCMMWMMCK..',
    '.KCMMMMMCK..',
    '.KCMWMMMCK..',
    '..KCMMMCK...',
    '...KKKKK....',
    '............',
  ],
  golem: [
    '............',
    '...KKKKKK...',
    '..KnNNNNnK..',
    '.KNNNNNNNNK.',
    '.KNKKNNKKNK.',
    '.KNKGNNGKNK.',
    '.KNNNNNNNNK.',
    '.KNNKKKKNNK.',
    '.KNNNNNNNNK.',
    '..KnNNNNnK..',
    '...KKKKKK...',
    '............',
  ],
  sunglyph: [
    '............',
    '.....KK.....',
    '..K.KYYK.K..',
    '.KYKYOOYKYK.',
    '..KYOYYOYK..',
    '.KYOYWWYOYK.',
    '.KYOYWWYOYK.',
    '..KYOYYOYK..',
    '.KYKYOOYKYK.',
    '..K.KYYK.K..',
    '.....KK.....',
    '............',
  ],
};

/* ---------------- items & recipes ---------------- */
const ITEMS = {
  ember:    { name: 'EMBER',    tier: 0, color: '#FFA300' },
  drop:     { name: 'DROP',     tier: 0, color: '#29ADFF' },
  leaf:     { name: 'LEAF',     tier: 0, color: '#00E436' },
  ore:      { name: 'ORE',      tier: 0, color: '#C2C3C7' },
  steam:    { name: 'STEAM',    tier: 1, color: '#FFF1E8' },
  mud:      { name: 'MUD',      tier: 1, color: '#5F574F' },
  timber:   { name: 'TIMBER',   tier: 1, color: '#FFCCAA' },
  metal:    { name: 'METAL',    tier: 1, color: '#C2C3C7' },
  brick:    { name: 'BRICK',    tier: 2, color: '#AB5236' },
  gear:     { name: 'GEAR',     tier: 2, color: '#C2C3C7' },
  torch:    { name: 'TORCH',    tier: 2, color: '#FFEC27' },
  elixir:   { name: 'ELIXIR',   tier: 2, color: '#FF77A8' },
  golem:    { name: 'GOLEM',    tier: 3, color: '#AB5236' },
  sunglyph: { name: 'SUNGLYPH', tier: 3, color: '#FFEC27' },
};

const RECIPES = [
  { out: 'steam',    ins: ['ember', 'drop'],             flavor: 'hot air with ambition' },
  { out: 'mud',      ins: ['drop', 'ore'],               flavor: 'the beginning of all pottery' },
  { out: 'timber',   ins: ['leaf', 'leaf', 'leaf'],      flavor: 'three sprouts, one dream' },
  { out: 'metal',    ins: ['ore', 'ore', 'ember'],       flavor: 'rocks, but committed' },
  { out: 'torch',    ins: ['timber', 'ember', 'ember'],  flavor: 'a portable sunset' },
  { out: 'gear',     ins: ['metal', 'metal'],            flavor: 'the tooth of progress' },
  { out: 'elixir',   ins: ['steam', 'leaf', 'drop'],     flavor: 'do not drink. ok, one sip' },
  { out: 'brick',    ins: ['mud', 'mud', 'ember'],       flavor: 'mud that graduated' },
  { out: 'golem',    ins: ['brick', 'brick', 'elixir'],  flavor: 'employee of the month' },
  { out: 'sunglyph', ins: ['torch', 'gear', 'elixir'],   flavor: "the forge's final word" },
];

const BASE_POOL = ['ember', 'drop', 'leaf', 'ore'];
const TIER_POINTS = [0, 100, 300, 1000];
const ENDLESS_MOVE_BONUS = [0, 1, 3, 6];

/* Levels. `recipes` is cumulative: everything unlocked so far. */
const LEVELS = [
  { name: 'FIRST SPARKS',  moves: 10, goals: { steam: 3 },
    recipes: ['steam'] },
  { name: 'MUD & LUMBER',  moves: 12, goals: { mud: 2, timber: 2 },
    recipes: ['steam', 'mud', 'timber'] },
  { name: 'SMELTING DAY',  moves: 14, goals: { metal: 2, steam: 2 },
    recipes: ['steam', 'mud', 'timber', 'metal'] },
  { name: 'LIGHT THE WAY', moves: 16, goals: { torch: 2 },
    recipes: ['steam', 'mud', 'timber', 'metal', 'torch'] },
  { name: 'CLOCKWORK',     moves: 18, goals: { gear: 2, torch: 1 },
    recipes: ['steam', 'mud', 'timber', 'metal', 'torch', 'gear'] },
  { name: 'BREWING 101',   moves: 18, goals: { elixir: 2 },
    recipes: ['steam', 'mud', 'timber', 'metal', 'torch', 'gear', 'elixir'] },
  { name: 'IT LIVES!',     moves: 24, goals: { golem: 1 },
    recipes: ['steam', 'mud', 'timber', 'metal', 'torch', 'gear', 'elixir', 'brick', 'golem'] },
  { name: 'THE SUNGLYPH',  moves: 28, goals: { sunglyph: 1 },
    recipes: RECIPES.map(r => r.out) },
];
const ENDLESS = {
  name: 'ENDLESS FORGE', moves: 25, goals: null, endless: true,
  recipes: RECIPES.map(r => r.out),
};

/* ---------------- sprite rendering ---------------- */
function makeSprite(rows, px) {
  const c = document.createElement('canvas');
  c.width = 12 * px; c.height = 12 * px;
  const g = c.getContext('2d');
  for (let y = 0; y < 12; y++) {
    const row = rows[y] || '';
    for (let x = 0; x < 12; x++) {
      const ch = row[x] || '.';
      if (ch === '.') continue;
      g.fillStyle = PAL[ch] || '#FF00FF';
      g.fillRect(x * px, y * px, px, px);
    }
  }
  return c;
}
for (const id of Object.keys(ITEMS)) {
  ITEMS[id].sprite = makeSprite(ART[id], 3);   // 36px, for the board
  ITEMS[id].icon = makeSprite(ART[id], 2);     // 24px, for HUD / grimoire
}
function iconEl(id) {
  const c = document.createElement('canvas');
  c.width = 24; c.height = 24;
  c.getContext('2d').drawImage(ITEMS[id].icon, 0, 0);
  return c;
}

/* ---------------- audio (chiptune synth) ---------------- */
let AC = null;
function ac() {
  if (!AC) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (Ctor) AC = new Ctor();
  }
  if (AC && AC.state === 'suspended') AC.resume();
  return AC;
}
function tone(freq, dur, { type = 'square', vol = 0.12, when = 0, slide = 0 } = {}) {
  const ctx = ac();
  if (!ctx) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  gain.gain.setValueAtTime(vol, t0);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}
const SFX = {
  pick(n) { tone(330 + n * 55, 0.06, { type: 'square', vol: 0.06 }); },
  match() { tone(880, 0.07, { type: 'triangle', vol: 0.1 }); tone(1320, 0.09, { type: 'triangle', vol: 0.08, when: 0.05 }); },
  fail() { tone(140, 0.12, { type: 'square', vol: 0.1 }); tone(110, 0.16, { type: 'square', vol: 0.1, when: 0.09 }); },
  fuse(tier) {
    const base = [523, 659, 784, 1046];
    for (let i = 0; i <= tier && i < 4; i++)
      tone(base[i], 0.1, { type: 'square', vol: 0.11, when: i * 0.06 });
    if (tier >= 3) tone(1568, 0.35, { type: 'triangle', vol: 0.12, when: 0.28 });
  },
  swap() { tone(420, 0.05, { type: 'triangle', vol: 0.09 }); tone(560, 0.06, { type: 'triangle', vol: 0.08, when: 0.05 }); },
  ascend() { tone(392, 0.5, { type: 'triangle', vol: 0.1, slide: 900 }); [1046, 1318, 1568].forEach((f, i) => tone(f, 0.12, { type: 'square', vol: 0.07, when: 0.25 + i * 0.09 })); },
  land() { tone(160, 0.04, { type: 'square', vol: 0.03 }); },
  win() { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, 0.13, { type: 'square', vol: 0.1, when: i * 0.11 })); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.2, { type: 'square', vol: 0.1, when: i * 0.16 })); },
};
function buzz(ms) { if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} } }

/* ---------------- board constants ---------------- */
const COLS = 6, ROWS = 7, CELL = 48, SPR = 36, PAD = (CELL - SPR) / 2;
const W = COLS * CELL, H = ROWS * CELL;
const MAX_PATH = 6;

const canvas = document.getElementById('board');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

/* ---------------- game state ---------------- */
const save = loadSave();
let state = 'title';          // title | intro | play | win | lose | final
let levelIndex = 0;
let level = LEVELS[0];
let grid = [];                // grid[r][c] = tile | null
let moves = 0, score = 0;
let goalProgress = {};
let crafts = 0;               // total fuses this level
let combo = 0, lastFuseAt = 0;
let path = [];                // [{r,c}]
let dragging = false;
let matchedRecipe = null;     // recipe matching current path, if any
let pathViable = true;        // current path is a sub-multiset of some recipe
let swapReady = false;        // path is 2 mismatched tiles -> release to swap
let pending = null;           // fuse in flight: {r,c,out,timer,rows}
let flyers = [];              // ingredient sprites flying to the fuse target
let ascenders = [];           // tier-3 items lifting off the board
let particles = [];
let floaters = [];            // floating score texts
let shake = 0;
let nextTileId = 1;
let toastTimer = null;

function loadSave() {
  try {
    const s = JSON.parse(localStorage.getItem('glyphforge') || '{}');
    return { max: s.max | 0, high: s.high | 0 };
  } catch (e) { return { max: 0, high: 0 }; }
}
function persist() {
  try { localStorage.setItem('glyphforge', JSON.stringify(save)); } catch (e) {}
}

/* ---------------- helpers ---------------- */
const $ = (id) => document.getElementById(id);
const DIRS = [[0, 1], [0, -1], [1, 0], [-1, 0]];
function randBase() { return BASE_POOL[(Math.random() * BASE_POOL.length) | 0]; }
function recipeFor(id) { return RECIPES.find(r => r.out === id); }
function unlockedRecipes() { return RECIPES.filter(r => level.recipes.includes(r.out)); }

function multisetKey(arr) { return arr.slice().sort().join(','); }
function matchRecipe(itemIds) {
  const key = multisetKey(itemIds);
  return unlockedRecipes().find(r => multisetKey(r.ins) === key) || null;
}
/* is `itemIds` a sub-multiset of some unlocked recipe's ingredients? */
function viablePrefix(itemIds) {
  return unlockedRecipes().some(r => {
    const pool = r.ins.slice();
    return itemIds.every(id => {
      const i = pool.indexOf(id);
      if (i < 0) return false;
      pool.splice(i, 1);
      return true;
    });
  });
}

function newTile(item, fallFrom) {
  return { id: nextTileId++, item, dy: fallFrom, dx: 0, vy: 0, scale: 1, settled: fallFrom === 0 };
}

/* remove one occurrence of `item` from `arr`; null if absent */
function removeOne(arr, item) {
  const i = arr.indexOf(item);
  if (i < 0) return null;
  const cp = arr.slice();
  cp.splice(i, 1);
  return cp;
}

/* do items a and b appear together in some unlocked recipe? */
function pairsWith(a, b) {
  return unlockedRecipes().some(rec => {
    const rest = removeOne(rec.ins, a);
    return !!rest && rest.includes(b);
  });
}

/* THE SKY LISTENS — new tiles are weighted toward landing
   next to their recipe partners already on the board */
function chooseSpawn(r, c) {
  const weights = BASE_POOL.map(item => {
    let s = 0;
    for (const [dr, dc] of DIRS) {
      const rr = r + dr, cc = c + dc;
      if (rr < 0 || rr >= ROWS || cc < 0 || cc >= COLS) continue;
      const t = grid[rr] && grid[rr][cc];
      if (t && t.item && pairsWith(item, t.item)) s++;
    }
    return 1 + 1.5 * s;
  });
  let total = 0;
  for (const w of weights) total += w;
  let roll = Math.random() * total;
  for (let i = 0; i < weights.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return BASE_POOL[i];
  }
  return BASE_POOL[BASE_POOL.length - 1];
}

function fillBoard() {
  grid = [];
  for (let r = 0; r < ROWS; r++) {
    grid.push([]);
    for (let c = 0; c < COLS; c++) {
      grid[r].push(newTile(chooseSpawn(r, c), -(ROWS - r + 1 + Math.random() * 2) * CELL));
    }
  }
  glowDirty = true;
}

function applyGravity() {
  // pass 1: drop survivors
  const spawnSlots = [];
  for (let c = 0; c < COLS; c++) {
    const stack = [];
    for (let r = ROWS - 1; r >= 0; r--) if (grid[r][c]) stack.push({ tile: grid[r][c], from: r });
    for (let r = ROWS - 1; r >= 0; r--) {
      const idx = ROWS - 1 - r;
      if (idx < stack.length) {
        const { tile, from } = stack[idx];
        if (from !== r) { tile.dy += (from - r) * CELL; tile.settled = false; }
        grid[r][c] = tile;
      } else {
        grid[r][c] = null;
        spawnSlots.push({ r, c, above: idx - stack.length });
      }
    }
  }
  // pass 2: fill empties bottom-up so the sky can hear the neighbours
  spawnSlots.sort((a, b) => b.r - a.r);
  for (const s of spawnSlots) {
    grid[s.r][s.c] = newTile(chooseSpawn(s.r, s.c),
      -(s.r + 1) * CELL - s.above * 10 - (1 + Math.random()) * CELL);
  }
  glowDirty = true;
}

/* STEAM RISES — buoyancy is continuous: settled steam bubbles up
   one row at a time through whatever sits above it */
let bubbleTimer = 0;
function updateBuoyancy(dt) {
  bubbleTimer -= dt;
  if (bubbleTimer > 0 || state !== 'play' || pending || dragging || path.length > 0) return;
  bubbleTimer = 0.16;
  for (let c = 0; c < COLS; c++) for (let r = 1; r < ROWS; r++) {
    const t = grid[r][c], u = grid[r - 1][c];
    if (t && u && t.item === 'steam' && u.item !== 'steam' && t.settled && u.settled) {
      grid[r - 1][c] = t; grid[r][c] = u;
      t.dy += CELL;        // steam drawn at old spot, eases up
      u.dy -= CELL; u.vy = 0; // displaced tile falls into steam's place
      t.settled = u.settled = false;
      glowDirty = true;
    }
  }
}

/* FORGE UNDERTOW — a fuse inhales: rows that lost ingredients
   compact horizontally toward the product's column */
function undertow(rows, tc) {
  let moved = false;
  for (const r of rows) {
    let write = tc - 1;
    for (let c = tc - 1; c >= 0; c--) {
      const t = grid[r][c];
      if (!t) continue;
      if (c !== write) {
        grid[r][write] = t; grid[r][c] = null;
        t.dx += (c - write) * CELL; t.settled = false; moved = true;
      }
      write--;
    }
    write = tc + 1;
    for (let c = tc + 1; c < COLS; c++) {
      const t = grid[r][c];
      if (!t) continue;
      if (c !== write) {
        grid[r][write] = t; grid[r][c] = null;
        t.dx += (c - write) * CELL; t.settled = false; moved = true;
      }
      write++;
    }
  }
  if (moved) tone(560, 0.1, { type: 'triangle', vol: 0.06, slide: -330 });
}

/* KINDRED GLOW — find a connected, dragable path on the board for
   each unlocked recipe; those tiles shimmer */
let glowCells = new Set();
let glowDirty = true;

function dfsExtend(pathCells, rest) {
  if (rest.length === 0) return pathCells;
  const last = pathCells[pathCells.length - 1];
  for (const [dr, dc] of DIRS) {
    const r = last.r + dr, c = last.c + dc;
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
    if (pathCells.some(p => p.r === r && p.c === c)) continue;
    const t = grid[r][c];
    if (!t) continue;
    const rest2 = removeOne(rest, t.item);
    if (!rest2) continue;
    const res = dfsExtend(pathCells.concat([{ r, c }]), rest2);
    if (res) return res;
  }
  return null;
}

function computeGlow() {
  glowCells = new Set();
  for (const rec of unlockedRecipes()) {
    let found = null;
    for (let r = 0; r < ROWS && !found; r++) for (let c = 0; c < COLS && !found; c++) {
      const t = grid[r][c];
      if (!t) continue;
      const rest = removeOne(rec.ins, t.item);
      if (!rest) continue;
      found = dfsExtend([{ r, c }], rest);
    }
    if (found) for (const p of found) glowCells.add(p.r + ',' + p.c);
  }
}

function allSettled() {
  if (pending || flyers.length) return false;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const t = grid[r][c];
    if (!t || !t.settled) return false;
  }
  return true;
}

/* ---------------- level flow ---------------- */
function startLevel(i) {
  levelIndex = i;
  level = i >= LEVELS.length ? ENDLESS : LEVELS[i];
  moves = level.moves;
  score = 0;
  crafts = 0;
  combo = 0;
  goalProgress = {};
  if (level.goals) for (const k of Object.keys(level.goals)) goalProgress[k] = 0;
  path = []; matchedRecipe = null; swapReady = false;
  pending = null; flyers = []; ascenders = [];
  fillBoard();
  showIntro();
}

function newRecipesForLevel(i) {
  const cur = i >= LEVELS.length ? ENDLESS.recipes : LEVELS[i].recipes;
  const prev = i <= 0 ? [] : (i - 1 >= LEVELS.length ? ENDLESS.recipes : LEVELS[i - 1].recipes);
  return cur.filter(id => !prev.includes(id));
}

function showIntro() {
  state = 'intro';
  const fresh = newRecipesForLevel(levelIndex);
  let html = `<div class="bigTitle">${level.endless ? '∞ ENDLESS FORGE' : 'LEVEL ' + (levelIndex + 1)}<br>${level.name}</div>`;
  if (level.goals) {
    html += `<div class="overlayText dim">CRAFT THE ORDER:</div><div class="overlayGoals" id="introGoals"></div>`;
    html += `<div class="overlayText">${level.moves} MOVES</div>`;
  } else {
    html += `<div class="overlayText">NO ORDERS. NO MERCY.<br><span class="dim">EVERY FUSE COSTS 1 MOVE.<br>CRAFTING GRANTS MOVES BACK:<br></span><span class="gold">TIER 1 +1 &nbsp; TIER 2 +3 &nbsp; TIER 3 +6</span><br><span class="dim">CHASE THE HIGH SCORE.</span></div>`;
    html += `<div class="overlayText dim">BEST: <span class="gold">${save.high}</span></div>`;
  }
  if (fresh.length) {
    html += `<div class="newRecipe"><div class="newRecipeLabel">★ NEW RECIPE${fresh.length > 1 ? 'S' : ''} INSCRIBED ★</div><div id="introRecipes"></div></div>`;
  }
  html += `<div class="menuBtns"><button class="primary" id="btnGo">FORGE!</button><button id="btnBackTitle">TITLE</button></div>`;
  $('overlayContent').innerHTML = html;
  if (level.goals) {
    const g = $('introGoals');
    for (const [item, count] of Object.entries(level.goals)) {
      const d = document.createElement('div');
      d.className = 'goal';
      d.appendChild(iconEl(item));
      const s = document.createElement('span');
      s.className = 'goalCount';
      s.textContent = '×' + count;
      d.appendChild(s);
      g.appendChild(d);
    }
  }
  if (fresh.length) {
    const holder = $('introRecipes');
    for (const id of fresh) holder.appendChild(recipeRowEl(recipeFor(id), false));
  }
  $('btnGo').addEventListener('click', () => { ac(); beginPlay(); });
  $('btnBackTitle').addEventListener('click', showTitle);
  $('overlay').classList.remove('hidden');
  updateHud();
}

function beginPlay() {
  state = 'play';
  $('overlay').classList.add('hidden');
  updateHud();
  toast(level.endless ? 'THE FORGE HUNGERS'
    : levelIndex === 0 ? 'DRAG TO BIND A RECIPE · DRAG JUST 2 TILES TO SWAP THEM'
    : 'GOLD GLINTS = A RECIPE LIES READY · 2-TILE DRAG = SWAP', 3200);
}

function winLevel() {
  state = 'win';
  SFX.win();
  buzz([40, 60, 40, 60, 120]);
  const wasLast = levelIndex === LEVELS.length - 1;
  if (levelIndex + 1 > save.max) { save.max = levelIndex + 1; persist(); }
  setTimeout(() => {
    let html;
    if (wasLast) {
      html = `<div class="logo" style="font-size:15px">THE SUNGLYPH<br>IS FORGED</div>
        <div class="overlayText">THE GRIMOIRE FALLS SILENT.<br>THE FORGE... DOES NOT.<br><span class="gold">ENDLESS FORGE UNLOCKED</span></div>
        <div class="overlayText dim">SCORE ${score} &nbsp; MOVES LEFT ${moves}</div>
        <div class="menuBtns"><button class="primary" id="btnNext">ENTER THE ENDLESS</button><button id="btnBackTitle">TITLE</button></div>`;
    } else {
      html = `<div class="bigTitle">ORDER COMPLETE!</div>
        <div class="overlayText">SCORE <span class="gold">${score}</span><br>MOVES LEFT <span class="gold">${moves}</span></div>
        <div class="menuBtns"><button class="primary" id="btnNext">NEXT LEVEL</button><button id="btnBackTitle">TITLE</button></div>`;
    }
    $('overlayContent').innerHTML = html;
    $('btnNext').addEventListener('click', () => startLevel(levelIndex + 1));
    $('btnBackTitle').addEventListener('click', showTitle);
    $('overlay').classList.remove('hidden');
  }, 700);
}

function loseLevel() {
  state = 'lose';
  SFX.lose();
  buzz(180);
  const isEndless = !!level.endless;
  if (isEndless && score > save.high) { save.high = score; persist(); }
  setTimeout(() => {
    let html;
    if (isEndless) {
      const isBest = score >= save.high && score > 0;
      html = `<div class="bigTitle">THE FORGE<br>GROWS COLD</div>
        <div class="overlayText">SCORE <span class="gold">${score}</span> &nbsp; CRAFTS ${crafts}<br>${isBest ? '<span class="gold">★ NEW BEST! ★</span>' : 'BEST ' + save.high}</div>
        <div class="menuBtns"><button class="primary" id="btnRetry">STOKE IT AGAIN</button><button id="btnBackTitle">TITLE</button></div>`;
    } else {
      html = `<div class="bigTitle">OUT OF MOVES</div>
        <div class="overlayText dim">THE ORDER GOES UNFILLED...</div>
        <div class="menuBtns"><button class="primary" id="btnRetry">RETRY</button><button id="btnBackTitle">TITLE</button></div>`;
    }
    $('overlayContent').innerHTML = html;
    $('btnRetry').addEventListener('click', () => startLevel(levelIndex));
    $('btnBackTitle').addEventListener('click', showTitle);
    $('overlay').classList.remove('hidden');
  }, 700);
}

function showTitle() {
  state = 'title';
  let html = `<div class="logo">GLYPH<br>FORGE</div>
    <div class="logoSub">A PIXEL CRAFTING PUZZLE<br>DRAG · BIND · FUSE · ASCEND</div>
    <div class="overlayText dim">DRAG ACROSS TILES TO BIND THEM.<br>MATCH A RECIPE AND THEY FUSE.<br>CRAFTED THINGS FORGE GREATER THINGS.</div>
    <div class="menuBtns"><button class="primary" id="btnPlay">${save.max > 0 ? 'FORGE ON' : 'BEGIN'}</button></div>
    <div class="levelChips" id="chips"></div>`;
  $('overlayContent').innerHTML = html;
  $('btnPlay').addEventListener('click', () => { ac(); startLevel(Math.min(save.max, LEVELS.length)); });
  const chips = $('chips');
  for (let i = 0; i <= LEVELS.length; i++) {
    const b = document.createElement('button');
    b.textContent = i === LEVELS.length ? '∞' : String(i + 1);
    const locked = i > save.max;
    if (locked) b.classList.add('locked');
    b.addEventListener('click', () => {
      if (locked) { SFX.fail(); return; }
      ac(); startLevel(i);
    });
    chips.appendChild(b);
  }
  $('overlay').classList.remove('hidden');
  $('levelName').textContent = 'GLYPHFORGE';
  updateHud();
}

/* ---------------- HUD ---------------- */
function updateHud() {
  $('moves').textContent = state === 'title' ? '-' : String(moves);
  $('moves').classList.toggle('low', state === 'play' && moves <= 3);
  $('score').textContent = String(score);
  if (state !== 'title') {
    $('levelName').textContent = level.endless ? '∞ ' + level.name : 'LV' + (levelIndex + 1) + ' ' + level.name;
  }
  const g = $('goals');
  g.innerHTML = '';
  if (level.goals && state !== 'title') {
    for (const [item, count] of Object.entries(level.goals)) {
      const d = document.createElement('div');
      d.className = 'goal' + (goalProgress[item] >= count ? ' done' : '');
      d.appendChild(iconEl(item));
      const s = document.createElement('span');
      s.className = 'goalCount';
      s.textContent = `${Math.min(goalProgress[item], count)}/${count}`;
      d.appendChild(s);
      g.appendChild(d);
    }
  } else if (level.endless && state !== 'title') {
    const d = document.createElement('div');
    d.className = 'goalHint';
    d.innerHTML = `FUSE TO SURVIVE &nbsp;·&nbsp; T1 +1 &nbsp; T2 +3 &nbsp; T3 +6 &nbsp;·&nbsp; BEST ${save.high}`;
    g.appendChild(d);
  } else {
    const d = document.createElement('div');
    d.className = 'goalHint';
    d.textContent = 'BIND · FUSE · ASCEND';
    g.appendChild(d);
  }
}

function toast(msg, ms = 2000) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

/* ---------------- grimoire ---------------- */
function recipeRowEl(recipe, locked) {
  const row = document.createElement('div');
  row.className = 'recipeRow' + (locked ? ' locked' : '');
  recipe.ins.forEach((id, i) => {
    if (i > 0) {
      const op = document.createElement('span');
      op.className = 'op'; op.textContent = '+';
      row.appendChild(op);
    }
    row.appendChild(iconEl(id));
  });
  const eq = document.createElement('span');
  eq.className = 'eq'; eq.textContent = '=';
  row.appendChild(eq);
  row.appendChild(iconEl(recipe.out));
  const meta = document.createElement('div');
  meta.className = 'recipeMeta';
  const nm = document.createElement('div');
  nm.className = 'recipeName';
  nm.textContent = locked ? '???' : ITEMS[recipe.out].name;
  const fl = document.createElement('div');
  fl.className = 'recipeFlavor';
  fl.textContent = locked ? 'not yet inscribed' : recipe.flavor;
  meta.appendChild(nm); meta.appendChild(fl);
  row.appendChild(meta);
  return row;
}

function openGrimoire() {
  const list = $('recipeList');
  list.innerHTML = '';
  const legend = document.createElement('div');
  legend.className = 'legend';
  legend.innerHTML = 'EMBER · DROP · LEAF · ORE FALL FROM THE SKY. EVERYTHING ELSE, YOU FORGE.<br>' +
    'DRAG JUST TWO MISMATCHED TILES TO SWAP THEM (COSTS 1 MOVE).<br>' +
    'GOLD GLINTS MARK A RECIPE LYING CONNECTED. STEAM RISES.<br>' +
    'EVERY FUSE INHALES ITS ROWS TOWARD THE PRODUCT — HERD TILES BY CHOOSING WHERE YOU FORGE.<br>' +
    'TIER-3 WONDERS ASCEND ON THEIR OWN, BLESSING YOU WITH BONUS POINTS.';
  list.appendChild(legend);
  for (const r of RECIPES) list.appendChild(recipeRowEl(r, !level.recipes.includes(r.out)));
  $('grimoire').classList.remove('hidden');
}

/* ---------------- actions ---------------- */
function spendMove(n = 1) {
  moves -= n;
  updateHud();
}

function checkEnd() {
  if (level.goals) {
    const done = Object.entries(level.goals).every(([k, v]) => goalProgress[k] >= v);
    if (done) { winLevel(); return; }
  }
  if (moves <= 0) loseLevel();
}

function pathItems() { return path.map(p => grid[p.r][p.c].item); }

function evaluatePath() {
  matchedRecipe = null;
  pathViable = true;
  swapReady = false;
  if (path.length === 0) return;
  const items = pathItems();
  matchedRecipe = matchRecipe(items);
  pathViable = viablePrefix(items);
  swapReady = !matchedRecipe && items.length === 2 && items[0] !== items[1];
}

/* drag two mismatched tiles -> they trade places (costs 1 move) */
function trySwap(a, b) {
  const ta = grid[a.r][a.c], tb = grid[b.r][b.c];
  if (!ta || !tb) return;
  if (ta.item === tb.item) {
    SFX.fail();
    ta.scale = tb.scale = 0.85;
    toast('SWAPPING LIKE FOR LIKE GAINS NOTHING');
    return;
  }
  grid[a.r][a.c] = tb;
  grid[b.r][b.c] = ta;
  // start each tile drawn at its old cell and let the physics ease it home
  ta.dx += (a.c - b.c) * CELL; ta.dy += (a.r - b.r) * CELL;
  tb.dx += (b.c - a.c) * CELL; tb.dy += (b.r - a.r) * CELL;
  ta.vy = tb.vy = 0;
  ta.settled = tb.settled = false;
  SFX.swap();
  buzz(20);
  glowDirty = true;
  spendMove();
  floaters.push({
    x: (a.c + b.c) / 2 * CELL + CELL / 2, y: (a.r + b.r) / 2 * CELL + CELL / 2,
    life: 0.9, text: 'SWAP -1', color: '#29ADFF',
  });
  checkEnd();
}

function commitPath() {
  const done = path.slice();
  const recipe = matchedRecipe;
  path = []; matchedRecipe = null; pathViable = true; swapReady = false;
  if (done.length < 2) return;
  if (!recipe) {
    if (done.length === 2) { trySwap(done[0], done[1]); return; }
    SFX.fail();
    buzz(60);
    for (const p of done) { const t = grid[p.r][p.c]; if (t) t.scale = 0.85; }
    toast('THE GRIMOIRE KNOWS NO SUCH BINDING');
    return;
  }
  // fuse!
  const target = done[done.length - 1];
  flyers = [];
  for (let i = 0; i < done.length - 1; i++) {
    const p = done[i];
    const t = grid[p.r][p.c];
    flyers.push({
      item: t.item,
      x: p.c * CELL + PAD, y: p.r * CELL + PAD + t.dy,
      tx: target.c * CELL + PAD, ty: target.r * CELL + PAD,
      t: 0,
    });
    grid[p.r][p.c] = null;
  }
  grid[target.r][target.c] = null;
  const rows = [...new Set(done.map(p => p.r))];
  pending = { r: target.r, c: target.c, out: recipe.out, timer: 0.14, rows };
  spendMove();
  SFX.match();
}

function resolveFuse() {
  const { r, c, out, rows } = pending;
  pending = null;
  flyers = [];
  const item = ITEMS[out];
  const tile = newTile(out, 0);
  tile.scale = 1.9;
  if (item.tier >= 3) tile.ascendAt = performance.now() + 3500;
  grid[r][c] = tile;
  burst(c * CELL + CELL / 2, r * CELL + CELL / 2, item.color, 8 + item.tier * 8);
  burst(c * CELL + CELL / 2, r * CELL + CELL / 2, '#FFF1E8', 4 + item.tier * 3);
  SFX.fuse(item.tier);
  buzz(item.tier >= 2 ? [30, 40, 60] : 25);
  shake = Math.min(10, 2 + item.tier * 3);

  // combo
  const now = performance.now();
  combo = (now - lastFuseAt < 3200) ? Math.min(combo + 1, 5) : 1;
  lastFuseAt = now;

  const pts = TIER_POINTS[item.tier] * combo;
  score += pts;
  crafts++;
  floaters.push({
    x: c * CELL + CELL / 2, y: r * CELL, life: 1.3,
    text: '+' + pts + (combo > 1 ? ' x' + combo : ''),
    color: combo > 1 ? '#FFEC27' : '#FFF1E8',
  });
  if (item.tier >= 3) {
    floaters.push({ x: W / 2, y: H / 2 - 30, life: 2, text: item.name + '!', color: item.color, big: true });
  }

  if (level.endless) {
    const bonus = ENDLESS_MOVE_BONUS[item.tier];
    if (bonus > 0) {
      moves += bonus;
      floaters.push({ x: c * CELL + CELL / 2, y: r * CELL + CELL, life: 1.3, text: '+' + bonus + ' MOVES', color: '#00E436' });
    }
  }
  if (level.goals && out in goalProgress) goalProgress[out]++;

  undertow(rows, c);
  applyGravity();
  updateHud();
  checkEnd();
}

/* tier-3 creations are terminal: they linger, then ASCEND off the
   board in a shower of sparks — bonus points, and space reclaimed */
function launchAscension(r, c) {
  const t = grid[r][c];
  grid[r][c] = null;
  ascenders.push({ item: t.item, x: c * CELL + PAD + t.dx, y: r * CELL + PAD + t.dy, vy: -26 });
  const bonus = 500;
  score += bonus;
  floaters.push({ x: c * CELL + CELL / 2, y: r * CELL, life: 1.6, text: ITEMS[t.item].name + ' ASCENDS +' + bonus, color: ITEMS[t.item].color });
  if (level.endless) {
    moves += 2;
    floaters.push({ x: c * CELL + CELL / 2, y: r * CELL + CELL, life: 1.3, text: '+2 MOVES', color: '#00E436' });
  }
  SFX.ascend();
  buzz([20, 30, 50]);
  applyGravity();
  updateHud();
}

/* ---------------- particles & juice ---------------- */
function burst(x, y, color, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 40 + Math.random() * 160;
    particles.push({
      x, y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60,
      life: 0.4 + Math.random() * 0.5,
      color, size: 2 + ((Math.random() * 3) | 0),
    });
  }
}

/* ---------------- input ---------------- */
function cellFromEvent(e) {
  const rect = canvas.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (W / rect.width);
  const y = (e.clientY - rect.top) * (H / rect.height);
  const c = Math.floor(x / CELL), r = Math.floor(y / CELL);
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return null;
  return { r, c, x, y };
}

canvas.addEventListener('pointerdown', (e) => {
  if (state !== 'play' || pending) return;
  ac();
  const cell = cellFromEvent(e);
  if (!cell || !grid[cell.r][cell.c] || !grid[cell.r][cell.c].settled) return;
  canvas.setPointerCapture(e.pointerId);
  dragging = true;
  path = [{ r: cell.r, c: cell.c }];
  SFX.pick(0);
  evaluatePath();
  e.preventDefault();
});

canvas.addEventListener('pointermove', (e) => {
  if (!dragging || state !== 'play') return;
  const cell = cellFromEvent(e);
  if (!cell) return;
  // require the pointer to be near the cell centre, so diagonal swipes
  // don't grab corners the player didn't mean to touch
  const cx = cell.c * CELL + CELL / 2, cy = cell.r * CELL + CELL / 2;
  if (Math.abs(cell.x - cx) > CELL * 0.38 || Math.abs(cell.y - cy) > CELL * 0.38) return;
  const last = path[path.length - 1];
  if (cell.r === last.r && cell.c === last.c) return;
  // backtrack
  if (path.length >= 2) {
    const prev = path[path.length - 2];
    if (cell.r === prev.r && cell.c === prev.c) {
      path.pop();
      SFX.pick(path.length);
      evaluatePath();
      return;
    }
  }
  const adj = Math.abs(cell.r - last.r) + Math.abs(cell.c - last.c) === 1;
  const used = path.some(p => p.r === cell.r && p.c === cell.c);
  const tile = grid[cell.r][cell.c];
  if (adj && !used && tile && tile.settled && path.length < MAX_PATH) {
    path.push({ r: cell.r, c: cell.c });
    SFX.pick(path.length);
    evaluatePath();
    if (matchedRecipe) buzz(15);
  }
});

function endDrag() {
  if (!dragging) return;
  dragging = false;
  commitPath();
}
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', () => { dragging = false; path = []; matchedRecipe = null; swapReady = false; });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('gesturestart', (e) => e.preventDefault());

/* buttons */
$('btnBook').addEventListener('click', () => { ac(); openGrimoire(); });
$('btnCloseBook').addEventListener('click', () => $('grimoire').classList.add('hidden'));
$('grimoire').addEventListener('click', (e) => { if (e.target === $('grimoire')) $('grimoire').classList.add('hidden'); });

/* ---------------- render / update loop ---------------- */
let lastT = performance.now();

function update(dt) {
  // tile physics: fall (dy<0), buoyant rise (dy>0), sideways undertow (dx)
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const t = grid[r][c];
    if (!t) continue;
    if (t.dy < 0) {
      t.vy += 1400 * dt;
      t.dy += t.vy * dt;
      if (t.dy >= 0) {
        if (t.vy > 260) { t.dy = -1; t.vy = -t.vy * 0.22; SFX.land(); }
        else { t.dy = 0; t.vy = 0; }
      }
    } else if (t.dy > 0) {
      t.dy -= (140 + t.dy * 7) * dt;
      if (t.dy <= 0) t.dy = 0;
      else if (t.item === 'steam' && Math.random() < dt * 6) {
        particles.push({
          x: c * CELL + 8 + Math.random() * (CELL - 16), y: r * CELL + PAD + t.dy,
          vx: (Math.random() - 0.5) * 20, vy: -45, life: 0.35, color: '#FFF1E8', size: 2,
        });
      }
    }
    if (t.dx !== 0) {
      const step = Math.max(220, Math.abs(t.dx) * 10) * dt;
      if (Math.abs(t.dx) <= step) t.dx = 0;
      else t.dx -= Math.sign(t.dx) * step;
    }
    t.settled = t.dy === 0 && t.dx === 0;
    if (t.scale !== 1) {
      t.scale += (1 - t.scale) * Math.min(1, dt * 14);
      if (Math.abs(t.scale - 1) < 0.02) t.scale = 1;
    }
  }
  updateBuoyancy(dt);
  // tier-3 items lift off once their time comes
  if (state === 'play' && !pending) {
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const t = grid[r][c];
      if (t && t.ascendAt && performance.now() >= t.ascendAt && t.settled &&
          !path.some(p => p.r === r && p.c === c)) {
        launchAscension(r, c);
      }
    }
  }
  for (let i = ascenders.length - 1; i >= 0; i--) {
    const a = ascenders[i];
    a.vy -= 340 * dt;
    a.y += a.vy * dt;
    if (Math.random() < dt * 30) {
      particles.push({
        x: a.x + Math.random() * SPR, y: a.y + SPR,
        vx: (Math.random() - 0.5) * 40, vy: 30, life: 0.5,
        color: Math.random() < 0.5 ? '#FFEC27' : '#FFF1E8', size: 2,
      });
    }
    if (a.y < -SPR - 10) ascenders.splice(i, 1);
  }
  // kindred glow: recompute once the dust settles
  if (glowDirty && state === 'play' && allSettled()) {
    computeGlow();
    glowDirty = false;
  }
  // flyers
  for (const f of flyers) f.t = Math.min(1, f.t + dt / 0.14);
  if (pending) {
    pending.timer -= dt;
    if (pending.timer <= 0) resolveFuse();
  }
  // particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    p.vy += 500 * dt;
    p.x += p.vx * dt; p.y += p.vy * dt;
  }
  for (let i = floaters.length - 1; i >= 0; i--) {
    const f = floaters[i];
    f.life -= dt;
    f.y -= 26 * dt;
    if (f.life <= 0) floaters.splice(i, 1);
  }
  if (shake > 0) shake = Math.max(0, shake - dt * 30);
}

function draw() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, W, H);
  if (shake > 0.5) {
    ctx.translate(((Math.random() - 0.5) * shake) | 0, ((Math.random() - 0.5) * shake) | 0);
  }

  // slots
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    ctx.fillStyle = (r + c) % 2 ? '#131a33' : '#161e3b';
    ctx.fillRect(c * CELL + 2, r * CELL + 2, CELL - 4, CELL - 4);
    ctx.fillStyle = '#0c1226';
    ctx.fillRect(c * CELL + 2, r * CELL + CELL - 6, CELL - 4, 4);
  }

  // selection underlay
  if (path.length > 0) {
    const col = matchedRecipe ? '#FFEC27'
      : (swapReady && !pathViable) ? '#29ADFF'
      : pathViable ? '#FFF1E8' : '#FF004D';
    ctx.strokeStyle = col;
    ctx.lineWidth = 6;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    for (let i = 0; i < path.length; i++) {
      const p = path[i];
      const x = p.c * CELL + CELL / 2, y = p.r * CELL + CELL / 2;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
    for (const p of path) {
      ctx.strokeStyle = col;
      ctx.lineWidth = 3;
      ctx.strokeRect(p.c * CELL + 3.5, p.r * CELL + 3.5, CELL - 7, CELL - 7);
    }
  }

  // tiles
  const now = performance.now();
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const t = grid[r][c];
    if (!t) continue;
    const item = ITEMS[t.item];
    const x = c * CELL + PAD + t.dx, y = r * CELL + PAD + t.dy;
    if (item.tier >= 3) {
      const pulse = 0.25 + 0.15 * Math.sin(now / 200);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = item.color;
      ctx.fillRect(c * CELL + 2 + t.dx, r * CELL + 2 + t.dy, CELL - 4, CELL - 4);
      ctx.globalAlpha = 1;
    }
    if (t.scale === 1) {
      ctx.drawImage(item.sprite, x | 0, y | 0);
    } else {
      const s = SPR * t.scale;
      ctx.drawImage(item.sprite, x + (SPR - s) / 2, y + (SPR - s) / 2, s, s);
    }
    // kindred glow: a completed recipe lies connected through here
    if (!glowDirty && t.settled && path.length === 0 && glowCells.has(r + ',' + c)) {
      const a = 0.35 + 0.35 * Math.sin(now / 170 + r * 7 + c * 13);
      ctx.globalAlpha = Math.max(0, a);
      ctx.fillStyle = '#FFEC27';
      ctx.fillRect(c * CELL + 4, r * CELL + 4, 4, 4);
      ctx.fillRect(c * CELL + CELL - 8, r * CELL + CELL - 8, 4, 4);
      ctx.globalAlpha = 1;
    }
  }

  // flyers (ingredients converging on the fuse target)
  for (const f of flyers) {
    const e = 1 - (1 - f.t) * (1 - f.t);
    const x = f.x + (f.tx - f.x) * e;
    const y = f.y + (f.ty - f.y) * e;
    const s = SPR * (1 - 0.4 * e);
    ctx.drawImage(ITEMS[f.item].sprite, x + (SPR - s) / 2, y + (SPR - s) / 2, s, s);
  }

  // fuse target glow
  if (pending) {
    ctx.globalAlpha = 0.5 + 0.3 * Math.sin(performance.now() / 40);
    ctx.fillStyle = '#FFF1E8';
    ctx.fillRect(pending.c * CELL + 4, pending.r * CELL + 4, CELL - 8, CELL - 8);
    ctx.globalAlpha = 1;
  }

  // ascending tier-3 items
  for (const a of ascenders) {
    ctx.drawImage(ITEMS[a.item].sprite, a.x | 0, a.y | 0);
  }

  // swap indicator while dragging two mismatched tiles
  if (swapReady && path.length === 2) {
    const last = path[1];
    const px = last.c * CELL + CELL / 2;
    const py = Math.max(14, last.r * CELL - 10);
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.fillRect(px - 16, py - 9, 32, 18);
    ctx.strokeStyle = '#29ADFF';
    ctx.lineWidth = 2;
    ctx.strokeRect(px - 16, py - 9, 32, 18);
    ctx.fillStyle = '#29ADFF';
    // right-pointing arrow (top) and left-pointing arrow (bottom)
    ctx.fillRect(px - 10, py - 5, 14, 2);
    ctx.fillRect(px + 4, py - 6, 2, 4);
    ctx.fillRect(px + 6, py - 5, 2, 2);
    ctx.fillRect(px - 4, py + 3, 14, 2);
    ctx.fillRect(px - 6, py + 2, 2, 4);
    ctx.fillRect(px - 8, py + 3, 2, 2);
  }

  // product preview while dragging a matched recipe
  if (matchedRecipe && path.length > 0) {
    const last = path[path.length - 1];
    const px = last.c * CELL + CELL / 2, py = last.r * CELL - 8;
    const spr = ITEMS[matchedRecipe.out].sprite;
    const yy = Math.max(4, py - SPR);
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.fillRect(px - SPR / 2 - 4, yy - 4, SPR + 8, SPR + 8);
    ctx.strokeStyle = '#FFEC27';
    ctx.lineWidth = 2;
    ctx.strokeRect(px - SPR / 2 - 4, yy - 4, SPR + 8, SPR + 8);
    ctx.drawImage(spr, px - SPR / 2, yy);
  }

  // particles
  for (const p of particles) {
    ctx.globalAlpha = Math.min(1, p.life * 2.5);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x | 0, p.y | 0, p.size, p.size);
  }
  ctx.globalAlpha = 1;

  // floating texts
  for (const f of floaters) {
    ctx.globalAlpha = Math.min(1, f.life * 1.6);
    ctx.font = (f.big ? '16px' : '10px') + " 'Press Start 2P', monospace";
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000';
    ctx.fillText(f.text, f.x + 2, f.y + 2);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, f.y);
  }
  ctx.globalAlpha = 1;
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  update(dt);
  draw();
  requestAnimationFrame(frame);
}

/* ---------------- responsive sizing ---------------- */
function resize() {
  const stage = $('stage');
  const availW = stage.clientWidth - 12;
  const availH = stage.clientHeight - 12;
  const scale = Math.min(availW / W, availH / H);
  // snap to halves for chunkier, more even pixels
  const snapped = Math.max(0.5, Math.floor(scale * 2) / 2);
  canvas.style.width = (W * snapped) + 'px';
  canvas.style.height = (H * snapped) + 'px';
}
window.addEventListener('resize', resize);

/* ---------------- boot ---------------- */
fillBoard();
showTitle();
resize();
requestAnimationFrame(frame);
setTimeout(resize, 60);
