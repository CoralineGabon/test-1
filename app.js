'use strict';

/* =========================================================================
   APOLLINE MATHE-MAGIE — app.js
   Vanille JS, aucune dépendance externe (hormis les photos de la galerie,
   chargées depuis le CDN Pexels — licence Pexels : libres de droits,
   utilisation gratuite, attribution non requise).
   ========================================================================= */

/* -------------------------------------------------------------------------
   1. GALLERY DATA (~50 free-license photos across 3 themes)
   ------------------------------------------------------------------------- */

const CATEGORY_LABELS = {
  ballet: 'Ballett',
  fashion: 'Mode & Défilé',
  dance: 'Moderner Tanz',
};

// Real photos from Pexels (free license, no attribution required).
// URL pattern: https://images.pexels.com/photos/{pexelsId}/pexels-photo-{pexelsId}.jpeg
const RAW_GALLERY = {
  ballet: [
    { pexelsId: 8935909, title: 'Rosa Ballettschuhe' },
    { pexelsId: 35874285, title: 'Ballerina-Figur mit Spitzenschuhen' },
    { pexelsId: 10640401, title: 'Spitzenschuhe auf Holzboden' },
    { pexelsId: 8462946, title: 'Ballerina im weißen Tutu' },
    { pexelsId: 11423560, title: 'Tänzerin auf einem Stuhl' },
    { pexelsId: 6616908, title: 'Ballerina mit erhobenem Bein' },
    { pexelsId: 10628896, title: 'Schatten einer Ballerina' },
    { pexelsId: 5888633, title: 'Ballerina im Sonnenlicht' },
    { pexelsId: 11411300, title: 'Ballerina auf der Treppe' },
    { pexelsId: 2803819, title: 'Ballett-Sprung auf der Bühne' },
    { pexelsId: 17029893, title: 'Tanzpose auf der Bühne' },
    { pexelsId: 34779230, title: 'Anmutige Ballerina' },
    { pexelsId: 16233597, title: 'Tanzfigur im Ballett' },
    { pexelsId: 8853793, title: 'Ballett-Probe im Studio' },
    { pexelsId: 8462936, title: 'Ballerina beim Dehnen' },
    { pexelsId: 31337085, title: 'Ballett in Bewegung' },
    { pexelsId: 8463024, title: 'Tanzpaar in Bewegung' },
    { pexelsId: 7667554, title: 'Kinder beim Tanzen' },
    { pexelsId: 6160476, title: 'Ballerina in Schwarz' },
    { pexelsId: 5149580, title: 'Ballerina bei einer Pirouette' },
    { pexelsId: 5888635, title: 'Ballerina im Handstand' },
    { pexelsId: 18864705, title: 'Ballerina im Nebel' },
    { pexelsId: 17014110, title: 'Ballett-Auftritt auf der Bühne' },
    { pexelsId: 6715556, title: 'Kinder im Ballettsaal' },
    { pexelsId: 6719005, title: 'Aufwärmen im Ballettstudio' },
    { pexelsId: 6715759, title: 'Zwei Kinder an der Ballettstange' },
    { pexelsId: 5888309, title: 'Kinder im Ballettunterricht' },
    { pexelsId: 6719004, title: 'Ballettstunde für Kinder' },
    { pexelsId: 5635565, title: 'Kinderfüße auf Holzboden' },
    { pexelsId: 11212163, title: 'Ballerina mit Spitzenschuhen' },
    { pexelsId: 4216526, title: 'Nahaufnahme Ballettschuhe' },
    { pexelsId: 18357120, title: 'Spitzenschuhe in der Hand' },
    { pexelsId: 11116494, title: 'Ballerina im Park' },
    { pexelsId: 8084026, title: 'Ballerina in Schwarz-Weiß' },
    { pexelsId: 17247349, title: 'Ballerina im Kleid' },
    { pexelsId: 17413623, title: 'Ballerina in Schwarz-Weiß' },
    { pexelsId: 28626138, title: 'Elegantes Ballett-Porträt' },
    { pexelsId: 6616722, title: 'Ballerina in Pose' },
    { pexelsId: 4310835, title: 'Tänzerin auf der Bühne' },
    { pexelsId: 10628969, title: 'Spitzenschuhe an der Ballettstange' },
    { pexelsId: 8463045, title: 'Ballerina auf Zehenspitzen' },
    { pexelsId: 3587324, title: 'Frau in Ballettschuhen' },
    { pexelsId: 7447305, title: 'Nahaufnahme auf Spitze' },
    { pexelsId: 10640395, title: 'Ballerina im Studio' },
    { pexelsId: 5255006, title: 'Weißer Rock und Ballettschuhe' },
    { pexelsId: 17042102, title: 'Ballerina-Füße auf der Straße' },
    { pexelsId: 5255013, title: 'Sonnige Spitzenschuhe' },
    { pexelsId: 8463002, title: 'Tänzer beim Dehnen' },
    { pexelsId: 6713920, title: 'Ballettkinder beim Dehnen' },
    { pexelsId: 5153956, title: 'Dehnübung an der Ballettstange' },
    { pexelsId: 5150477, title: 'Ballettlehrerin mit Schülerin' },
    { pexelsId: 5153959, title: 'Kleine Ballerina beim Dehnen' },
    { pexelsId: 30742638, title: 'Tänzer im Berliner Studio' },
    { pexelsId: 5149631, title: 'Ballett-Aufwärmen im Studio' },
    { pexelsId: 5150534, title: 'Spagat im Ballettstudio' },
    { pexelsId: 10637224, title: 'Ballerina auf Holzboden' },
  ],
  fashion: [
    { pexelsId: 13045753, title: 'Model auf dem Laufsteg' },
    { pexelsId: 8793626, title: 'Model bei der Modenschau' },
    { pexelsId: 9511239, title: 'Auftritt bei der Modenschau' },
    { pexelsId: 5185590, title: 'Kleid auf dem Laufsteg' },
    { pexelsId: 14801125, title: 'Porträt im eleganten Kleid' },
    { pexelsId: 18651085, title: 'Laufsteg-Moment' },
    { pexelsId: 15740610, title: 'Blaues Kleid auf dem Laufsteg' },
    { pexelsId: 9509318, title: 'Weißes Kleid auf dem Laufsteg' },
    { pexelsId: 19837893, title: 'Rotes Kleid auf dem Laufsteg' },
    { pexelsId: 13191609, title: 'Festliches Gewand auf dem Laufsteg' },
    { pexelsId: 18650819, title: 'Model im weißen Outfit' },
    { pexelsId: 17503286, title: 'Farbenfrohes Gewand' },
    { pexelsId: 30706568, title: 'Schwarzes Kleid im Studio' },
    { pexelsId: 30736117, title: 'Weißes Kleid im Fotostudio' },
    { pexelsId: 17570989, title: 'Elegantes Schwarz im Studio' },
    { pexelsId: 35073807, title: 'Oranges Kleid, Studio-Look' },
    { pexelsId: 30736118, title: 'High-Fashion im Studio' },
    { pexelsId: 7256902, title: 'Modedesignerin beim Skizzieren' },
    { pexelsId: 7147490, title: 'Skizze eines Kleides' },
    { pexelsId: 7148032, title: 'Entwurf für ein Outfit' },
    { pexelsId: 7779229, title: 'Models im Fotostudio' },
    { pexelsId: 18869915, title: 'Backstage bei der Modenschau' },
    { pexelsId: 4219103, title: 'Design-Skizze auf Papier' },
    { pexelsId: 4348195, title: 'Modedesign-Werkstatt' },
    { pexelsId: 8989864, title: 'Kleiderständer mit Mode' },
    { pexelsId: 17055571, title: 'Models in Abendkleidern' },
    { pexelsId: 9541934, title: 'Fotoshooting im langen Kleid' },
    { pexelsId: 30816952, title: 'Mode in Bewegung' },
    { pexelsId: 19250302, title: 'Elegantes schwarzes Kleid' },
    { pexelsId: 16894090, title: 'Abendkleid in Szene gesetzt' },
    { pexelsId: 9942928, title: 'Rotes Kleid im Porträt' },
    { pexelsId: 13381636, title: 'Weißes Kleid im Studio' },
    { pexelsId: 29559549, title: 'Porträt im roten Kleid' },
    { pexelsId: 13715603, title: 'Blaues Kleid' },
    { pexelsId: 13018963, title: 'Model im Abendkleid auf dem Laufsteg' },
    { pexelsId: 17244455, title: 'Weißes Kleid bei der Modenschau' },
    { pexelsId: 262039, title: 'Models auf dem Catwalk' },
    { pexelsId: 15369501, title: 'Model in Kleid bei der Show' },
    { pexelsId: 15595670, title: 'Enges Kleid auf dem Laufsteg' },
    { pexelsId: 5185589, title: 'Lila Kleid bei der Modenschau' },
    { pexelsId: 1477437, title: 'Schwarzes Outfit auf dem Laufsteg' },
    { pexelsId: 14801126, title: 'Glitzerndes Abendkleid' },
    { pexelsId: 9512043, title: 'Geblümtes Kleid auf dem Catwalk' },
    { pexelsId: 9511237, title: 'Models beim Catwalk' },
    { pexelsId: 13018961, title: 'Elegantes Gewand auf dem Laufsteg' },
    { pexelsId: 5185594, title: 'Weißes Kleid auf dem Catwalk' },
    { pexelsId: 13057804, title: 'Lila Abendgarderobe auf der Bühne' },
    { pexelsId: 15464885, title: 'Schwarzes Kleid beim Gehen' },
    { pexelsId: 13057803, title: 'Model im lila Kleid' },
  ],
  dance: [
    { pexelsId: 5368935, title: 'Streetdance am Fluss' },
    { pexelsId: 34106575, title: 'Tanzpose vor Wandbild' },
    { pexelsId: 29046685, title: 'Zeitgenössischer Tanz' },
    { pexelsId: 8928882, title: 'Tanz auf der Straße' },
    { pexelsId: 18355844, title: 'Tanzende Freunde' },
    { pexelsId: 7502601, title: 'Tanz im Freien' },
    { pexelsId: 10001398, title: 'Tanz in Schwarz-Weiß' },
    { pexelsId: 11063372, title: 'Breakdance-Moment' },
    { pexelsId: 7972032, title: 'Im Rampenlicht' },
    { pexelsId: 1260580, title: 'Tanz am Zebrastreifen' },
    { pexelsId: 17130464, title: 'Tanz auf dem Marktplatz' },
    { pexelsId: 10570889, title: 'Tanz im Weizenfeld' },
    { pexelsId: 6221578, title: 'Zeitgenössischer Tanz im Studio' },
    { pexelsId: 3949703, title: 'Tänzerin im rosa Kleid' },
    { pexelsId: 19331601, title: 'Traditioneller Tanz beim Fest' },
    { pexelsId: 15964960, title: 'Tanzende Menge' },
    { pexelsId: 2838788, title: 'Tänzer springt hoch' },
    { pexelsId: 2838787, title: 'Tanzvorführung vor Publikum' },
    { pexelsId: 8853918, title: 'Zeitgenössischer Tänzer' },
    { pexelsId: 32987359, title: 'Tanz bei Sonnenuntergang' },
    { pexelsId: 30482170, title: 'Silhouette am Strand' },
    { pexelsId: 31103798, title: 'Tanz am Abendhimmel' },
    { pexelsId: 10954771, title: 'Tänzerin im Sonnenuntergang' },
    { pexelsId: 6258780, title: 'Tanz bei Sonnenaufgang' },
    { pexelsId: 4451960, title: 'Tanz zur goldenen Stunde' },
    { pexelsId: 5277743, title: 'Silhouette in der Dämmerung' },
    { pexelsId: 8853841, title: 'Tanz vor dem Spiegel' },
    { pexelsId: 1701202, title: 'Pirouette in Jeans' },
    { pexelsId: 4226383, title: 'Sprung im Tanzstudio' },
    { pexelsId: 35271616, title: 'Drachentanz-Kostüm' },
    { pexelsId: 34165907, title: 'Bhutanesischer Tanz' },
    { pexelsId: 30961474, title: 'Festumzug in Kostümen' },
    { pexelsId: 5264508, title: 'Tanz in Trachtenkleidung' },
    { pexelsId: 31015731, title: 'Traditioneller philippinischer Tanz' },
    { pexelsId: 13401919, title: 'Tanz in Trachten auf der Straße' },
    { pexelsId: 16977375, title: 'Fest-Tanz in bunten Kostümen' },
    { pexelsId: 29720623, title: 'Anmutiger zeitgenössischer Tanz' },
    { pexelsId: 30366822, title: 'Tanz im metallischen Kostüm' },
    { pexelsId: 21704521, title: 'Silhouette im Dunkeln' },
    { pexelsId: 18319972, title: 'Tanzsilhouette in Schwarz-Weiß' },
    { pexelsId: 29031636, title: 'Künstlerische Tanzsilhouette' },
    { pexelsId: 18319968, title: 'Silhouette einer Tänzerin' },
    { pexelsId: 5135111, title: 'Tanz im Rauch' },
    { pexelsId: 10507546, title: 'Tanz hinter dem Vorhang' },
    { pexelsId: 15202326, title: 'Tänzer im dunklen Raum' },
    { pexelsId: 6533948, title: 'Ballerina im Dunkeln' },
    { pexelsId: 24408966, title: 'Tanz im Scheinwerferlicht' },
    { pexelsId: 19055468, title: 'Schwarz-Weiß-Tanzfoto' },
    { pexelsId: 11677296, title: 'Tanz vor Publikum auf der Straße' },
    { pexelsId: 11063257, title: 'Tanz vor einem Wandgemälde' },
    { pexelsId: 18758962, title: 'Breakdance auf dem Gehweg' },
    { pexelsId: 12387237, title: 'Breakdance-Handstand' },
    { pexelsId: 5368979, title: 'Breakdance in der Stadt' },
    { pexelsId: 5460440, title: 'Tanz in der Pfütze' },
    { pexelsId: 8928723, title: 'Tanz auf dem Gehweg' },
  ],
};

function pexelsUrl(pexelsId, width) {
  return `https://images.pexels.com/photos/${pexelsId}/pexels-photo-${pexelsId}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}

// Round-robin interleave of several arrays to build a varied unlock order.
function interleave(arrays) {
  const result = [];
  const maxLen = Math.max(...arrays.map((a) => a.length));
  for (let i = 0; i < maxLen; i++) {
    for (const arr of arrays) {
      if (i < arr.length) result.push(arr[i]);
    }
  }
  return result;
}

function buildGallery() {
  const buckets = {};
  for (const cat of Object.keys(RAW_GALLERY)) {
    buckets[cat] = RAW_GALLERY[cat].map((raw) => ({
      id: `p${raw.pexelsId}`,
      category: cat,
      title: raw.title,
      thumbUrl: pexelsUrl(raw.pexelsId, 360),
      fullUrl: pexelsUrl(raw.pexelsId, 1000),
    }));
  }
  return interleave([buckets.ballet, buckets.fashion, buckets.dance]);
}

const GALLERY_ITEMS = buildGallery();
const TOTAL_ITEMS = GALLERY_ITEMS.length;
const ITEMS_BY_ID = Object.fromEntries(GALLERY_ITEMS.map((it) => [it.id, it]));

/* -------------------------------------------------------------------------
   2. UNLOCK PROGRESSION
   ------------------------------------------------------------------------- */

// Cumulative unlock count reached once `count` correct answers (this session)
// have been given. Milestones every 10; deltas alternate +1, +2, +1, +2, ...
// This reproduces exactly: 10->1, 20->3, 30->4, 40->6, 50->7, ...
function unlockedCountForSessionTotal(count) {
  const milestoneIndex = Math.floor(count / 10);
  if (milestoneIndex <= 0) return 0;
  let cumulative = 0;
  for (let i = 1; i <= milestoneIndex; i++) {
    cumulative += (i % 2 === 1) ? 1 : 2;
  }
  return Math.min(cumulative, TOTAL_ITEMS);
}

/* -------------------------------------------------------------------------
   3. STORAGE HELPERS (robust against empty / corrupt localStorage)
   ------------------------------------------------------------------------- */

const STORAGE_KEYS = {
  unlockedIds: 'apolline_gallery_unlocked_ids',
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch (e) {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // localStorage unavailable (private mode / quota) -> fail silently
  }
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function loadUnlockedIds() {
  const stored = loadJSON(STORAGE_KEYS.unlockedIds, null);
  if (Array.isArray(stored)) {
    return stored.filter((id) => ITEMS_BY_ID[id]).slice(0, TOTAL_ITEMS);
  }
  return [];
}

/* -------------------------------------------------------------------------
   4. APP STATE
   ------------------------------------------------------------------------- */

const state = {
  sessionCorrect: 0,                       // resets every reload
  unlockedIds: new Set(loadUnlockedIds()), // persists (random per unlock)
  currentQuestion: null,
  lastQuestionKey: null,
  answered: false,
};

function unlockedItems() {
  return GALLERY_ITEMS.filter((it) => state.unlockedIds.has(it.id));
}

function isUnlocked(item) {
  return state.unlockedIds.has(item.id);
}

/* -------------------------------------------------------------------------
   5. MATH QUESTION GENERATION
   ------------------------------------------------------------------------- */

const OPERATIONS = ['add', 'sub', 'mul', 'div', 'divRest', 'twoStep', 'riddle'];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateQuestion() {
  let attempt;
  do {
    const op = OPERATIONS[randInt(0, OPERATIONS.length - 1)];
    attempt = buildQuestion(op);
  } while (attempt.key === state.lastQuestionKey);
  state.lastQuestionKey = attempt.key;
  return attempt;
}

function buildQuestion(op) {
  if (op === 'add') {
    const a = randInt(1, 89);
    const b = randInt(1, 100 - a);
    return { op, a, b, result: a + b, symbol: '+', key: `add_${a}_${b}` };
  }
  if (op === 'sub') {
    const a = randInt(10, 100);
    const b = randInt(1, a - 1);
    return { op, a, b, result: a - b, symbol: '−', key: `sub_${a}_${b}` };
  }
  if (op === 'mul') {
    const a = randInt(1, 10);
    const b = randInt(1, 10);
    return { op, a, b, result: a * b, symbol: '×', key: `mul_${a}_${b}` };
  }
  if (op === 'div') {
    // division: exact, derived from multiplication tables
    const divisor = randInt(1, 10);
    const quotient = randInt(1, 10);
    const dividend = divisor * quotient;
    return { op, a: dividend, b: divisor, result: quotient, symbol: '÷', key: `div_${dividend}_${divisor}` };
  }
  if (op === 'divRest') return buildDivRestQuestion();
  if (op === 'twoStep') return buildTwoStepQuestion();
  return buildRiddleQuestion();
}

// Division with a non-zero remainder: dividend up to 100, divisor from {3,4,6,7}.
function buildDivRestQuestion() {
  const divisors = [3, 4, 6, 7];
  const divisor = randomFrom(divisors);
  const maxQuotient = Math.floor((100 - (divisor - 1)) / divisor);
  const quotient = randInt(1, maxQuotient);
  const remainder = randInt(1, divisor - 1);
  const dividend = divisor * quotient + remainder;
  return {
    op: 'divRest', a: dividend, b: divisor, result: quotient, remainder, symbol: '÷',
    key: `divRest_${dividend}_${divisor}`,
  };
}

// Two-step expression where a ×/÷ pair must be computed before a +/− pair,
// in either textual order (matching real operator precedence).
function buildTwoStepQuestion() {
  const layout = randomFrom(['A', 'B']);
  const opAdd = randomFrom(['+', '−']);
  const opMul = randomFrom(['×', '÷']);

  let mulLeft;
  let mulRight;
  let mid;
  if (opMul === '×') {
    mulLeft = randInt(2, 9);
    mulRight = randInt(2, 9);
    mid = mulLeft * mulRight;
  } else {
    mulRight = randInt(2, 9);
    const q = randInt(2, 9);
    mulLeft = mulRight * q;
    mid = q;
  }

  let a;
  let b;
  let c;
  let result;
  if (layout === 'A') {
    // a opAdd (b opMul c) — the ×/÷ pair comes second, textually.
    b = mulLeft;
    c = mulRight;
    if (opAdd === '+') {
      a = randInt(1, 100 - mid);
      result = a + mid;
    } else {
      a = randInt(mid, 100);
      result = a - mid;
    }
  } else {
    // (a opMul b) opAdd c — the ×/÷ pair comes first, textually.
    a = mulLeft;
    b = mulRight;
    if (opAdd === '+') {
      c = randInt(1, 100 - mid);
      result = mid + c;
    } else {
      c = randInt(0, mid);
      result = mid - c;
    }
  }

  return {
    op: 'twoStep', layout, a, b, c, opAdd, opMul, mid, result,
    key: `twoStep_${layout}_${a}_${b}_${c}_${opAdd}_${opMul}`,
  };
}

// A short logic riddle: 3 German clues that together identify a number 10-99.
const MULTIPLE_WORDS = { 2: 'Zweier', 3: 'Dreier', 4: 'Vierer', 5: 'Fünfer', 6: 'Sechser', 7: 'Siebener', 8: 'Achter', 9: 'Neuner', 10: 'Zehner' };
const RIDDLE_MIN = 10;
const RIDDLE_MAX = 99;

function digitSum(x) {
  return Math.floor(x / 10) + (x % 10);
}

// One candidate clue for the riddle: human-readable German text, plus a
// predicate used to brute-force-check exactly which numbers satisfy it.
function makeClue(type, n) {
  if (type === 'parity') {
    const text = n % 2 === 0 ? 'Meine Zahl ist gerade.' : 'Meine Zahl ist ungerade.';
    return { type, text, pred: (x) => x % 2 === n % 2 };
  }
  if (type === 'multiple') {
    const divisors = [2, 3, 4, 5, 6, 7, 8, 9].filter((d) => n % d === 0);
    if (divisors.length === 0) return null;
    const d = randomFrom(divisors);
    return { type, text: `Sie ist eine ${MULTIPLE_WORDS[d]}zahl.`, pred: (x) => x % d === 0 };
  }
  if (type === 'between') {
    const lo = Math.max(1, n - randInt(2, 8));
    const hi = n + randInt(2, 8);
    return { type, text: `Sie liegt zwischen ${lo} und ${hi}.`, pred: (x) => x > lo && x < hi };
  }
  if (type === 'compare') {
    if (Math.random() < 0.5) {
      const x0 = Math.max(0, n - randInt(3, 12));
      return { type, text: `Sie ist größer als ${x0}.`, pred: (x) => x > x0 };
    }
    const y0 = n + randInt(3, 12);
    return { type, text: `Sie ist kleiner als ${y0}.`, pred: (x) => x < y0 };
  }
  if (type === 'digitsum') {
    const s = digitSum(n);
    return { type, text: `Die Quersumme (Ziffernsumme) ist ${s}.`, pred: (x) => digitSum(x) === s };
  }
  // operation: a simple reversible calculation on the secret number.
  const ops = [
    { text: `Verdoppelt man sie, erhält man ${n * 2}.`, pred: (x) => x * 2 === n * 2 },
    { text: `Zählt man 10 dazu, erhält man ${n + 10}.`, pred: (x) => x + 10 === n + 10 },
    { text: `Verdreifacht man sie, erhält man ${n * 3}.`, pred: (x) => x * 3 === n * 3 },
  ];
  if (n >= RIDDLE_MIN + 10) {
    ops.push({ text: `Zieht man 10 ab, erhält man ${n - 10}.`, pred: (x) => x - 10 === n - 10 });
  }
  const chosen = randomFrom(ops);
  return { type: 'operation', text: chosen.text, pred: chosen.pred };
}

// Brute-forces every number in [RIDDLE_MIN, RIDDLE_MAX] against a set of
// clues and returns how many satisfy ALL of them at once.
function countMatches(clues) {
  let count = 0;
  for (let x = RIDDLE_MIN; x <= RIDDLE_MAX; x++) {
    if (clues.every((c) => c.pred(x))) count++;
  }
  return count;
}

// Tries random 3-clue (then 4-clue) combinations for a given secret number
// until the brute-force check confirms exactly one number in range matches
// all of them — i.e. the riddle has a single, verified, unique solution.
function tryBuildCluesForNumber(n) {
  const availableTypes = ['parity', 'between', 'compare', 'digitsum', 'operation'];
  if (n % 2 === 0 ? [2, 4, 6, 8].some((d) => n % d === 0) : true) {
    // 'multiple' is only worth offering when a divisor actually exists.
  }
  availableTypes.unshift('multiple');

  for (let attempt = 0; attempt < 60; attempt++) {
    const clueCount = attempt < 40 ? 3 : 4;
    const types = shuffle(availableTypes).slice(0, Math.min(clueCount, availableTypes.length));
    const clues = types.map((t) => makeClue(t, n)).filter(Boolean);
    if (clues.length < 3) continue;
    if (countMatches(clues) === 1) {
      return clues;
    }
  }
  return null;
}

function buildRiddleQuestion() {
  for (let i = 0; i < 25; i++) {
    const n = randInt(RIDDLE_MIN, RIDDLE_MAX);
    const clues = tryBuildCluesForNumber(n);
    if (clues) {
      const texts = shuffle(clues).map((c) => c.text);
      return { op: 'riddle', result: n, clues: texts, key: `riddle_${n}_${texts.join('|')}` };
    }
  }
  // Extremely unlikely fallback: a direct, unambiguous clue.
  const n = randInt(RIDDLE_MIN, RIDDLE_MAX);
  return { op: 'riddle', result: n, clues: [`Meine Zahl ist genau ${n}.`], key: `riddle_fallback_${n}` };
}

/* -------------------------------------------------------------------------
   6. SINGAPORE-STYLE VISUAL REPRESENTATION
   ------------------------------------------------------------------------- */

function buildVisual(q) {
  if (q.op === 'add') return buildBarAddition(q);
  if (q.op === 'sub') return buildBarSubtraction(q);
  if (q.op === 'mul') return buildGrid(q.a, q.b, 'mul');
  if (q.op === 'divRest') return buildDivRestVisual(q);
  return buildGrid(q.result, q.b, 'div', q.a);
}

// Bar model: proportional rectangle split into two labeled parts.
function buildBarAddition(q) {
  const width = 320;
  const waFinal = (q.a / (q.a + q.b)) * width;
  const wbFinal = width - waFinal;
  return `
    <div class="bar-model" role="img" aria-label="Streifenmodell Addition">
      <div class="bar-row">
        <div class="bar-segment bar-a" style="width:${waFinal}px">${q.a}</div>
        <div class="bar-segment bar-b" style="width:${wbFinal}px">${q.b}</div>
      </div>
      <div class="bar-row bar-total-row">
        <div class="bar-segment bar-total" style="width:${width}px">?</div>
      </div>
    </div>`;
}

function buildBarSubtraction(q) {
  const width = 320;
  const wb = (q.b / q.a) * width;
  const wRest = width - wb;
  return `
    <div class="bar-model" role="img" aria-label="Streifenmodell Subtraktion">
      <div class="bar-row">
        <div class="bar-segment bar-total" style="width:${width}px">${q.a}</div>
      </div>
      <div class="bar-row">
        <div class="bar-segment bar-b" style="width:${wb}px">${q.b}</div>
        <div class="bar-segment bar-question" style="width:${wRest}px">?</div>
      </div>
    </div>`;
}

// Array / grid model for multiplication and division.
function buildGrid(rows, cols, mode, dividendLabel) {
  rows = Math.max(1, Math.min(10, rows));
  cols = Math.max(1, Math.min(10, cols));
  let html = '<div class="grid-model" role="img" aria-label="Punktefeld">';
  if (mode === 'div') {
    html += `<div class="grid-caption">${dividendLabel} in ${cols}er-Gruppen</div>`;
  }
  html += '<div class="grid-rows">';
  for (let r = 0; r < rows; r++) {
    html += '<div class="grid-row">';
    for (let c = 0; c < cols; c++) {
      html += '<span class="grid-dot"></span>';
    }
    html += '</div>';
  }
  html += '</div></div>';
  return html;
}

// Division with remainder: full b-sized packages, plus an isolated,
// differently-styled "Rest" package for whatever is left over.
function buildDivRestVisual(q) {
  let html = '<div class="grid-model divrest-model" role="img" aria-label="Aufteilung mit Rest">';
  html += `<div class="grid-caption">${q.a} in ${q.b}er-Päckchen aufteilen</div>`;
  html += '<div class="divrest-packages">';
  for (let p = 0; p < q.result; p++) {
    html += '<div class="divrest-package">';
    for (let d = 0; d < q.b; d++) html += '<span class="grid-dot"></span>';
    html += '</div>';
  }
  if (q.remainder > 0) {
    html += '<div class="divrest-package divrest-remainder">';
    for (let d = 0; d < q.remainder; d++) html += '<span class="grid-dot rest-dot"></span>';
    html += '</div>';
  }
  html += '</div></div>';
  return html;
}

// Equation text with the operation that must be computed first (× or ÷)
// visually boxed, per operator precedence — whichever side it falls on.
function buildTwoStepText(q) {
  const badge = (n) => `<span class="step-badge">${n}</span>`;
  if (q.layout === 'A') {
    return `${q.a} ${q.opAdd} <span class="priority-box">${badge(1)}${q.b} ${q.opMul} ${q.c}</span> = ?`;
  }
  return `<span class="priority-box">${badge(1)}${q.a} ${q.opMul} ${q.b}</span> ${q.opAdd} ${q.c} = ?`;
}

function buildTwoStepLegend(q) {
  const first = q.layout === 'A' ? `${q.b} ${q.opMul} ${q.c}` : `${q.a} ${q.opMul} ${q.b}`;
  const second = q.layout === 'A' ? `${q.a} ${q.opAdd} (Ergebnis)` : `(Ergebnis) ${q.opAdd} ${q.c}`;
  return `
    <div class="twostep-legend">
      <span><span class="step-badge">1</span> zuerst: ${first}</span>
      <span><span class="step-badge">2</span> dann: ${second}</span>
    </div>`;
}

function buildRiddleClues(q) {
  const items = q.clues.map((c) => `<li class="riddle-clue">${c}</li>`).join('');
  return `<ul class="riddle-clues" role="img" aria-label="Zahlenrätsel-Hinweise">${items}</ul>`;
}

function buildExplanationVisual(q) {
  if (q.op === 'mul') {
    return `<p class="explain-text">${q.a} × ${q.b} = ${q.result} ✨</p>`;
  }
  if (q.op === 'div') {
    return `<p class="explain-text">${q.a} ÷ ${q.b} = ${q.result}, weil ${q.b} × ${q.result} = ${q.a} ✨</p>`;
  }
  if (q.op === 'add') {
    return `<p class="explain-text">${q.a} + ${q.b} = ${q.result} ✨</p>`;
  }
  if (q.op === 'sub') {
    return `<p class="explain-text">${q.a} − ${q.b} = ${q.result} ✨</p>`;
  }
  if (q.op === 'divRest') {
    return `<p class="explain-text">${q.a} ÷ ${q.b} = ${q.result} Rest ${q.remainder}, weil ${q.b} × ${q.result} = ${q.b * q.result} und ${q.b * q.result} + ${q.remainder} = ${q.a} ✨</p>`;
  }
  if (q.op === 'twoStep') {
    const first = q.layout === 'A' ? `${q.b} ${q.opMul} ${q.c}` : `${q.a} ${q.opMul} ${q.b}`;
    const second = q.layout === 'A' ? `${q.a} ${q.opAdd} ${q.mid}` : `${q.mid} ${q.opAdd} ${q.c}`;
    return `<p class="explain-text">Zuerst: ${first} = ${q.mid} ✨<br>Dann: ${second} = ${q.result} ✨</p>`;
  }
  // riddle
  return `<p class="explain-text">Die gesuchte Zahl war ${q.result} ✨</p>`;
}

/* -------------------------------------------------------------------------
   7. ENCOURAGEMENT MESSAGES (German)
   ------------------------------------------------------------------------- */

const PRAISE_MESSAGES = [
  'Super!', 'Wunderbar!', 'Klasse gemacht, Apolline!', 'Du bist eine Mathe-Königin!',
  'Fantastisch!', 'Genau richtig!', 'Bravo, weiter so!', 'Du strahlst wie ein Star! ✨',
  'Perfekt gerechnet!', 'Toll gemacht!', 'Hurra, richtig!', 'Yay, das war Spitzenklasse!',
  'Mathe-Zauberin am Werk! 🪄', 'Du rockst das! 🎤', 'Sensationell!', 'Ein Volltreffer!',
  'Bühne frei für dich, Superstar! 🌟', 'Traumhaft gerechnet!', 'Du glänzt wie ein Diamant! 💎',
  'Applaus, Applaus! 👏', 'Mega gemacht!', 'Das war zauberhaft! ✨', 'Champion-Level erreicht! 🏆',
  'Du tanzt durch die Matheaufgaben! 💃', 'Grandios!', 'Volltreffer, Apolline!',
];

const GENTLE_MESSAGES = [
  'Fast geschafft! Schau dir die Lösung an.',
  'Kein Problem, das üben wir noch!',
  'Nicht schlimm, beim nächsten Mal klappt es!',
  'Gute Idee, aber schau mal hier die richtige Lösung.',
];

const UNLOCK_MESSAGES = [
  'Neues Bild für deine Sammlung!',
  'Du hast ein Bild freigeschaltet!',
  'Wow, schau mal, was du gewonnen hast!',
  'Ein neuer Schatz für deine Galerie!',
  'Klasse! Deine Sammlung wächst!',
];

function randomFrom(arr) {
  return arr[randInt(0, arr.length - 1)];
}

/* -------------------------------------------------------------------------
   8. GALLERY UI (grid + showcase + collection viewer)
   ------------------------------------------------------------------------- */

const CATEGORY_ICONS = { ballet: '🩰', fashion: '👗', dance: '💃' };

// A locked thumbnail never loads its real image — just a tinted placeholder
// with a lock, so nothing is fetched (or peekable) before it's earned.
function lockedThumbHTML() {
  return `<div class="thumb-locked"><span class="lock-icon">🔒</span></div>`;
}

function unlockedThumbHTML(item) {
  return `<img class="thumb-img" src="${item.thumbUrl}" alt="${item.title}" loading="lazy"
    onerror="this.closest('.thumb-frame').classList.add('thumb-broken')">`;
}

function renderGallery() {
  const container = document.getElementById('gallery-content');
  let html = '';
  for (const catKey of Object.keys(CATEGORY_LABELS)) {
    const items = GALLERY_ITEMS.filter((it) => it.category === catKey);
    const unlockedCount = items.filter(isUnlocked).length;
    html += `<div class="gallery-category">
      <h3>${CATEGORY_ICONS[catKey]} ${CATEGORY_LABELS[catKey]} <span class="cat-count">${unlockedCount}/${items.length}</span></h3>
      <div class="gallery-grid">`;
    for (const item of items) {
      const unlocked = isUnlocked(item);
      html += `
        <button class="thumb-frame ${unlocked ? 'unlocked' : 'locked'}"
                data-item-id="${item.id}"
                ${unlocked ? '' : 'disabled aria-disabled="true"'}
                title="${unlocked ? item.title : '???'}">
          ${unlocked ? unlockedThumbHTML(item) : lockedThumbHTML()}
        </button>`;
    }
    html += `</div></div>`;
  }
  container.innerHTML = html;

  container.querySelectorAll('.thumb-frame.unlocked').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-item-id');
      const list = unlockedItems();
      const index = list.findIndex((it) => it.id === id);
      openCollectionViewer(index >= 0 ? index : 0);
    });
  });
}

function toggleGalleryPanel() {
  document.getElementById('gallery-panel').classList.toggle('open');
}

function renderShowcase() {
  const container = document.getElementById('showcase-content');
  const list = unlockedItems();
  if (list.length === 0) {
    container.innerHTML = `
      <div class="showcase-empty">
        <div class="showcase-empty-icon">🖼️</div>
        <p>Löse Aufgaben, um deine ersten Bilder freizuschalten!</p>
      </div>`;
    return;
  }
  const latest = list[list.length - 1];
  container.innerHTML = `
    <p class="showcase-label">Zuletzt freigeschaltet</p>
    <button class="showcase-frame" id="showcase-open-btn" title="${latest.title}">
      <img src="${latest.thumbUrl}" alt="${latest.title}"
        onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'viewer-broken',textContent:'Bild nicht verfügbar'}))">
    </button>
    <p class="showcase-title">${latest.title}</p>
    <p class="showcase-count">${list.length} / ${TOTAL_ITEMS} Bilder gesammelt</p>`;
  const openBtn = document.getElementById('showcase-open-btn');
  if (openBtn) {
    openBtn.addEventListener('click', () => openCollectionViewer(list.length - 1));
  }
}

/* -------------------------------------------------------------------------
   9. COLLECTION VIEWER (full-screen, navigable through unlocked images)
   ------------------------------------------------------------------------- */

let viewerIndex = 0;

function openCollectionViewer(startIndex) {
  const list = unlockedItems();
  if (list.length === 0) return;
  viewerIndex = Math.max(0, Math.min(startIndex || 0, list.length - 1));
  renderCollectionViewer();
  document.getElementById('collection-viewer').classList.add('visible');
}

function closeCollectionViewer() {
  document.getElementById('collection-viewer').classList.remove('visible');
}

function stepCollectionViewer(delta) {
  const list = unlockedItems();
  if (list.length === 0) return;
  viewerIndex = (viewerIndex + delta + list.length) % list.length;
  renderCollectionViewer();
}

function renderCollectionViewer() {
  const list = unlockedItems();
  const overlay = document.getElementById('collection-viewer');
  if (list.length === 0) {
    overlay.innerHTML = '';
    return;
  }
  const item = list[viewerIndex];
  overlay.innerHTML = `
    <div class="viewer-topbar">
      <span class="viewer-counter">${viewerIndex + 1} / ${list.length}</span>
      <button id="viewer-close-btn" class="close-btn" aria-label="Schließen">✕</button>
    </div>
    <div class="viewer-stage">
      <button id="viewer-prev-btn" class="viewer-nav-btn" aria-label="Zurück" ${list.length < 2 ? 'disabled' : ''}>‹</button>
      <img class="viewer-image" src="${item.fullUrl}" alt="${item.title}"
        onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'viewer-broken',textContent:'Bild konnte nicht geladen werden 😢'}))">
      <button id="viewer-next-btn" class="viewer-nav-btn" aria-label="Weiter" ${list.length < 2 ? 'disabled' : ''}>›</button>
    </div>
    <p class="viewer-caption">${CATEGORY_ICONS[item.category]} ${item.title}</p>`;

  document.getElementById('viewer-close-btn').addEventListener('click', closeCollectionViewer);
  document.getElementById('viewer-prev-btn').addEventListener('click', () => stepCollectionViewer(-1));
  document.getElementById('viewer-next-btn').addEventListener('click', () => stepCollectionViewer(1));
}

/* -------------------------------------------------------------------------
   10. PROGRESS BAR & UNLOCK LOGIC
   ------------------------------------------------------------------------- */

function updateProgressBar() {
  const bar = document.getElementById('progress-fill');
  const label = document.getElementById('progress-label');
  if (state.unlockedIds.size >= TOTAL_ITEMS) {
    bar.style.width = '100%';
    label.textContent = 'Alle Bilder freigeschaltet! 🎉';
    return;
  }
  const progressInMilestone = state.sessionCorrect % 10;
  const pct = (progressInMilestone / 10) * 100;
  bar.style.width = `${pct}%`;
  label.textContent = `⭐ ${progressInMilestone} / 10 für das nächste Bild!`;
}

// Picks newly-unlocked items at random from whatever is still locked, so the
// reveal order is a surprise every time (including on a fresh replay).
function checkUnlocks() {
  const target = unlockedCountForSessionTotal(state.sessionCorrect);
  const currentCount = state.unlockedIds.size;
  if (target > currentCount) {
    const needed = target - currentCount;
    const locked = GALLERY_ITEMS.filter((it) => !state.unlockedIds.has(it.id));
    const chosen = shuffle(locked).slice(0, needed);
    chosen.forEach((it) => state.unlockedIds.add(it.id));
    saveJSON(STORAGE_KEYS.unlockedIds, Array.from(state.unlockedIds));
    return chosen;
  }
  return [];
}

/* -------------------------------------------------------------------------
   11. GAME FLOW
   ------------------------------------------------------------------------- */

function startGame() {
  document.getElementById('welcome-screen').classList.add('hidden');
  document.getElementById('game-screen').classList.remove('hidden');
  renderShowcase();
  renderGallery();
  updateProgressBar();
  nextQuestion();
}

function nextQuestion() {
  state.answered = false;
  state.currentQuestion = generateQuestion();
  renderQuestion();
}

function renderQuestion() {
  const q = state.currentQuestion;
  const textEl = document.getElementById('question-text');
  const visualEl = document.getElementById('question-visual');
  const inputsEl = document.getElementById('answer-inputs');

  if (q.op === 'divRest') {
    textEl.textContent = `${q.a} ${q.symbol} ${q.b} = ?`;
    visualEl.innerHTML = buildVisual(q);
    inputsEl.innerHTML = `
      <div class="dual-input-group">
        <label class="dual-input-label" for="answer-input-result">Ergebnis</label>
        <input id="answer-input-result" class="answer-input answer-input-field" type="text"
          inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="?" aria-label="Ergebnis">
      </div>
      <div class="dual-input-group">
        <label class="dual-input-label" for="answer-input-rest">Rest</label>
        <input id="answer-input-rest" class="answer-input answer-input-field" type="text"
          inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="?" aria-label="Rest">
      </div>`;
  } else if (q.op === 'twoStep') {
    textEl.innerHTML = buildTwoStepText(q);
    visualEl.innerHTML = buildTwoStepLegend(q);
    inputsEl.innerHTML = singleInputHTML();
  } else if (q.op === 'riddle') {
    textEl.textContent = 'Zahlenrätsel 🔍';
    visualEl.innerHTML = buildRiddleClues(q);
    inputsEl.innerHTML = singleInputHTML('Zahl?');
  } else {
    textEl.textContent = `${q.a} ${q.symbol} ${q.b} = ?`;
    visualEl.innerHTML = buildVisual(q);
    inputsEl.innerHTML = singleInputHTML();
  }

  setupAnswerInputs();
  document.getElementById('feedback-panel').innerHTML = '';
  document.getElementById('feedback-panel').className = 'feedback-panel';
  document.getElementById('check-btn').textContent = 'Prüfen';
}

function singleInputHTML(placeholder) {
  return `<input id="answer-input" class="answer-input answer-input-field" type="text"
    inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="${placeholder || '?'}" aria-label="Deine Antwort">`;
}

// (Re)binds digit-only filtering + Enter-to-submit on whichever answer
// field(s) are currently in the DOM, and focuses the first one.
function setupAnswerInputs() {
  const fields = document.querySelectorAll('.answer-input-field');
  fields.forEach((field) => {
    field.readOnly = false;
    field.value = '';
    field.addEventListener('input', () => {
      field.value = field.value.replace(/[^0-9]/g, '');
    });
    field.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submitAnswer();
      }
    });
  });
  if (fields[0]) fields[0].focus();
}

function submitAnswer() {
  if (state.answered) {
    nextQuestion();
    return;
  }
  const q = state.currentQuestion;
  let correct;

  if (q.op === 'divRest') {
    const resultInput = document.getElementById('answer-input-result');
    const restInput = document.getElementById('answer-input-rest');
    if (resultInput.value.trim() === '') { resultInput.focus(); return; }
    if (restInput.value.trim() === '') { restInput.focus(); return; }
    correct = parseInt(resultInput.value, 10) === q.result && parseInt(restInput.value, 10) === q.remainder;
    resultInput.readOnly = true;
    restInput.readOnly = true;
  } else {
    const input = document.getElementById('answer-input');
    if (input.value.trim() === '') { input.focus(); return; }
    correct = parseInt(input.value, 10) === q.result;
    input.readOnly = true;
  }

  state.answered = true;
  const feedbackPanel = document.getElementById('feedback-panel');
  document.getElementById('check-btn').textContent = 'Nächste Aufgabe';

  if (correct) {
    state.sessionCorrect++;
    feedbackPanel.className = 'feedback-panel feedback-correct';
    feedbackPanel.innerHTML = `<p class="feedback-message">${randomFrom(PRAISE_MESSAGES)} ✅</p>`;
    launchConfetti(45);
    launchSparkleBurst();
    updateProgressBar();
    const newlyUnlocked = checkUnlocks();
    if (newlyUnlocked.length > 0) {
      renderGallery();
      renderShowcase();
      showUnlockAnimation(newlyUnlocked);
    }
  } else {
    feedbackPanel.className = 'feedback-panel feedback-incorrect';
    feedbackPanel.innerHTML = `
      <p class="feedback-message">${randomFrom(GENTLE_MESSAGES)}</p>
      ${buildExplanationVisual(q)}`;
  }
}

/* -------------------------------------------------------------------------
   12. CONFETTI & UNLOCK ANIMATIONS
   ------------------------------------------------------------------------- */

function launchConfetti(count) {
  const layer = document.getElementById('confetti-layer');
  const colors = ['#ff9aa2', '#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff', '#bdb2ff', '#ffd700'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[randInt(0, colors.length - 1)];
    piece.style.animationDuration = `${0.8 + Math.random() * 0.8}s`;
    piece.style.animationDelay = `${Math.random() * 0.2}s`;
    layer.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
}

// A handful of floating sparkle emoji rising from the question card, for
// extra festivity on every correct answer (separate from the falling confetti).
function launchSparkleBurst() {
  const card = document.querySelector('.question-card');
  if (!card) return;
  const sparkles = ['✨', '⭐', '🌟', '💖', '🎉'];
  const rect = card.getBoundingClientRect();
  for (let i = 0; i < 10; i++) {
    const el = document.createElement('div');
    el.className = 'sparkle-piece';
    el.textContent = sparkles[randInt(0, sparkles.length - 1)];
    el.style.left = `${rect.left + rect.width * Math.random()}px`;
    el.style.top = `${rect.top + rect.height * 0.5}px`;
    el.style.setProperty('--drift', `${randInt(-40, 40)}px`);
    el.style.animationDuration = `${0.9 + Math.random() * 0.6}s`;
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}

function showUnlockAnimation(items) {
  const overlay = document.getElementById('unlock-overlay');
  const item = items[0];
  const moreCount = items.length - 1;
  overlay.innerHTML = `
    <div class="unlock-modal">
      <div class="unlock-stars">✨⭐✨⭐✨</div>
      <h2>${randomFrom(UNLOCK_MESSAGES)}</h2>
      <button class="unlock-image-frame" id="unlock-image-btn" title="${item.title}">
        <img src="${item.fullUrl}" alt="${item.title}"
          onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'viewer-broken',textContent:'Bild konnte nicht geladen werden 😢'}))">
      </button>
      <p class="unlock-item-title">${CATEGORY_ICONS[item.category]} ${item.title}${moreCount > 0 ? ` <span class="unlock-more">+${moreCount} weitere</span>` : ''}</p>
      <button id="unlock-continue-btn" class="primary-btn">Weiter ✨</button>
    </div>`;
  overlay.classList.add('visible');
  launchConfetti(40);
  document.getElementById('unlock-continue-btn').addEventListener('click', () => {
    overlay.classList.remove('visible');
    overlay.innerHTML = '';
  });
  const imageBtn = document.getElementById('unlock-image-btn');
  if (imageBtn) {
    imageBtn.addEventListener('click', () => {
      overlay.classList.remove('visible');
      overlay.innerHTML = '';
      const list = unlockedItems();
      const index = list.findIndex((it) => it.id === item.id);
      openCollectionViewer(index >= 0 ? index : 0);
    });
  }
}

/* -------------------------------------------------------------------------
   13. EVENT WIRING
   ------------------------------------------------------------------------- */

function init() {
  document.getElementById('play-btn').addEventListener('click', startGame);
  document.getElementById('check-btn').addEventListener('click', submitAnswer);
  document.getElementById('gallery-toggle-btn').addEventListener('click', toggleGalleryPanel);
  document.getElementById('gallery-close-btn').addEventListener('click', toggleGalleryPanel);
  document.getElementById('collection-toggle-btn').addEventListener('click', () => openCollectionViewer(unlockedItems().length - 1));

  document.addEventListener('keydown', (e) => {
    const viewer = document.getElementById('collection-viewer');
    if (!viewer.classList.contains('visible')) return;
    if (e.key === 'Escape') closeCollectionViewer();
    if (e.key === 'ArrowLeft') stepCollectionViewer(-1);
    if (e.key === 'ArrowRight') stepCollectionViewer(1);
  });
}

document.addEventListener('DOMContentLoaded', init);
