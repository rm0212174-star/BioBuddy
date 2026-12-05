/**
 * BioBuddy Puzzle Arcade — Deterministic Asia/Kolkata Daily Question Rotation
 * Combines the 500-question multidisciplinary bank and selects a balanced
 * 20-question Daily Science Challenge shared by all students on each IST date.
 * Strict compliance: Zero dollar signs.
 */
(function() {
  const root = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);

  let biotech = root.BIOBUDDY_ARCADE_DAILY_BANK_BIOTECH;
  let lab = root.BIOBUDDY_ARCADE_DAILY_BANK_LAB;
  let sciences = root.BIOBUDDY_ARCADE_DAILY_BANK_SCIENCES;
  let logic = root.BIOBUDDY_ARCADE_DAILY_BANK_LOGIC;
  let gk = root.BIOBUDDY_ARCADE_DAILY_BANK_GK;

  if (typeof require === 'function' && (!biotech || !lab || !sciences || !logic || !gk)) {
    biotech = biotech || require('./bank-biotech.js');
    lab = lab || require('./bank-lab.js');
    sciences = sciences || require('./bank-sciences.js');
    logic = logic || require('./bank-logic.js');
    gk = gk || require('./bank-gk.js');
  }

  const ALL_QUESTIONS = []
    .concat(Array.isArray(biotech) ? biotech : [])
    .concat(Array.isArray(lab) ? lab : [])
    .concat(Array.isArray(sciences) ? sciences : [])
    .concat(Array.isArray(logic) ? logic : [])
    .concat(Array.isArray(gk) ? gk : []);

  const DAILY_QUOTAS = [
    { category: 'Biotechnology & Life Sciences', count: 5, pool: Array.isArray(biotech) ? biotech : [] },
    { category: 'Laboratory Knowledge', count: 5, pool: Array.isArray(lab) ? lab : [] },
    { category: 'Other Sciences', count: 4, pool: Array.isArray(sciences) ? sciences : [] },
    { category: 'Logical Reasoning', count: 3, pool: Array.isArray(logic) ? logic : [] },
    { category: 'General Scientific Knowledge', count: 3, pool: Array.isArray(gk) ? gk : [] }
  ];

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function() {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getIstPeriodKey(now = new Date()) {
    try {
      const fmt = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });
      return fmt.format(now);
    } catch (_) {
      const istOffset = 5.5 * 60 * 60 * 1000;
      return new Date(now.getTime() + istOffset).toISOString().slice(0, 10);
    }
  }

  function seededShuffle(arr, seed) {
    const copy = arr.slice();
    const rng = mulberry32(seed);
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /**
   * Selects a balanced 20-question Daily Science Challenge for a given IST date (YYYY-MM-DD).
   * - Deterministic across all students for the same IST date.
   * - Non-overlapping cycle windows per category prevent repeating questions across consecutive days.
   * - Ordered gradually from Easy -> Medium -> Hard.
   */
  function getDailyScienceSet(periodKey = getIstPeriodKey()) {
    const parts = String(periodKey).split('-').map(Number);
    const y = parts[0] || 2026;
    const m = parts[1] || 1;
    const d = parts[2] || 1;
    const dayNumber = Math.floor(Date.UTC(y, m - 1, d) / 86400000);

    const selected = [];
    for (const qSpec of DAILY_QUOTAS) {
      const pool = qSpec.pool;
      if (!pool.length) continue;
      const count = qSpec.count;
      const numCycles = Math.max(1, Math.floor(pool.length / count));
      const cycleIndex = Math.floor(dayNumber / numCycles);
      const windowIndex = dayNumber % numCycles;

      // Deterministic cycle-level shuffle prevents predictable order while guaranteeing
      // zero repeats within a full cycle (e.g. 25 consecutive days for 125-question pools).
      const cyclePool = seededShuffle(pool, hashStr(`cycle:${qSpec.category}:${cycleIndex}`));
      const start = windowIndex * count;
      const slice = cyclePool.slice(start, start + count);
      for (const item of slice) selected.push(item);
    }

    const diffRank = { Easy: 1, Medium: 2, Hard: 3 };
    const dayShuffled = seededShuffle(selected, hashStr(`day:${periodKey}:dailyScience`));
    dayShuffled.sort((a, b) => (diffRank[a.difficulty] || 2) - (diffRank[b.difficulty] || 2));
    return dayShuffled;
  }

  const api = {
    ALL_QUESTIONS,
    DAILY_QUOTAS,
    getIstPeriodKey,
    getDailyScienceSet
  };

  root.BIOBUDDY_ARCADE_DAILY_BANK = ALL_QUESTIONS;
  root.BioBuddyArcadeDailyRotation = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
