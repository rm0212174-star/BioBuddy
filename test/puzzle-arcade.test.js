/**
 * ==============================================================================
 * BioBuddy - Puzzle Arcade Comprehensive Test Suite
 * File: test/puzzle-arcade.test.js
 * 
 * Verifies all 6 arcade games, curriculum datasets, game logic,
 * local persistence, streak math, and DOM integration.
 * ==============================================================================
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { BioBuddyArcade, BioBuddyArcadeManager, ARCADE_DATA } = require('../js/arcade-engine.js');

let passCount = 0;
let failCount = 0;

function it(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

console.log('🧪 Starting BioBuddy Puzzle Arcade Test Suite...\n');

// 1. Name Detective Datasets
it('Name Detective contains at least 20 verified scientific mysteries', () => {
  assert.ok(ARCADE_DATA.nameDetective.length >= 20, `Found ${ARCADE_DATA.nameDetective.length}`);
});

it('Name Detective spans all required categories: Fungi, Microbes, Instruments, Chemicals, Elements, Plants, Animals, Everyday Science', () => {
  const categories = new Set(ARCADE_DATA.nameDetective.map(item => item.category));
  assert.ok(categories.has('Fungi'), 'Must include Fungi');
  assert.ok(categories.has('Microbes'), 'Must include Microbes');
  assert.ok(categories.has('Instruments'), 'Must include Instruments');
  assert.ok(categories.has('Chemicals'), 'Must include Chemicals');
  assert.ok(categories.has('Elements'), 'Must include Elements');
  assert.ok(categories.has('Plants'), 'Must include Plants');
  assert.ok(categories.has('Animals'), 'Must include Animals');
  assert.ok(categories.has('Everyday Science'), 'Must include Everyday Science');
});

it('Every Name Detective mystery has exactly 4 progressive clues, aliases, and educational DidYouKnow', () => {
  ARCADE_DATA.nameDetective.forEach((item, idx) => {
    assert.ok(item.id, `Item ${idx} missing id`);
    assert.ok(item.name, `Item ${idx} missing name`);
    assert.ok(Array.isArray(item.aliases) && item.aliases.length > 0, `Item ${item.name} missing aliases`);
    assert.strictEqual(item.clues.length, 4, `Item ${item.name} must have 4 clues`);
    assert.ok(item.didYouKnow && item.didYouKnow.length > 20, `Item ${item.name} missing didYouKnow fact`);
  });
});

// 2. Word Search Packs
it('Word Search contains multiple themed puzzle packs with valid grids and placements', () => {
  assert.ok(ARCADE_DATA.wordSearchPacks.length >= 4, `Found ${ARCADE_DATA.wordSearchPacks.length} packs`);
  ARCADE_DATA.wordSearchPacks.forEach((pack) => {
    assert.ok(pack.title, 'Pack missing title');
    assert.ok(pack.gridSize >= 8, 'Grid size must be >= 8');
    assert.strictEqual(pack.grid.length, pack.gridSize, 'Grid rows match gridSize');
    pack.grid.forEach(row => assert.strictEqual(row.length, pack.gridSize, 'Grid columns match gridSize'));

    // Check every word placement matches characters in grid
    pack.wordPlacements.forEach((placement) => {
      const [r1, c1] = placement.start;
      const [r2, c2] = placement.end;
      const dr = Math.sign(r2 - r1);
      const dc = Math.sign(c2 - c1);
      const steps = Math.max(Math.abs(r2 - r1), Math.abs(c2 - c1));
      let wordFromGrid = '';
      for (let i = 0; i <= steps; i++) {
        wordFromGrid += pack.grid[r1 + i * dr][c1 + i * dc];
      }
      assert.strictEqual(wordFromGrid, placement.word, `Word placement ${placement.word} does not match grid characters`);
    });
  });
});

// 3. Unscramble the Word
it('Unscramble the Word contains >= 15 terms with definitions across difficulty levels', () => {
  assert.ok(ARCADE_DATA.unscrambleWords.length >= 15, `Found ${ARCADE_DATA.unscrambleWords.length} words`);
  const diffs = new Set(ARCADE_DATA.unscrambleWords.map(w => w.difficulty));
  assert.ok(diffs.has('Easy'));
  assert.ok(diffs.has('Medium'));
  assert.ok(diffs.has('Hard'));

  ARCADE_DATA.unscrambleWords.forEach((item) => {
    assert.ok(item.word && item.word === item.word.toUpperCase(), `Word ${item.word} must be uppercase`);
    assert.ok(item.definition && item.definition.length > 15, `Word ${item.word} missing definition`);
  });
});

// 4. Match & Connect
it('Match & Connect contains multiple curriculum sets with valid term-principle pairs', () => {
  assert.ok(ARCADE_DATA.matchSets.length >= 5, `Found ${ARCADE_DATA.matchSets.length} sets`);
  ARCADE_DATA.matchSets.forEach((set) => {
    assert.ok(set.title, 'Set missing title');
    assert.ok(set.pairs.length >= 4, `Set ${set.title} must have at least 4 pairs`);
    set.pairs.forEach((pair) => {
      assert.ok(pair.term, 'Pair missing term');
      assert.ok(pair.principle && pair.principle.length > 10, 'Pair missing principle description');
    });
  });
});

// 5. Escape the Lab
it('Escape the Lab contains a 5-stage sequential scientific escape room sequence', () => {
  const room = ARCADE_DATA.escapeRooms[0];
  assert.ok(room, 'Must have at least 1 escape room');
  assert.strictEqual(room.stations.length, 5, 'Must have exactly 5 stations');

  const s1 = room.stations[0];
  assert.ok(s1.acceptableAnswers.includes('CHNOPS'), 'Station 1 must accept CHNOPS');

  const s2 = room.stations[1];
  assert.ok(s2.acceptableAnswers.includes('72'), 'Station 2 must accept 72 for Taq extension temp');

  const s3 = room.stations[2];
  assert.ok(s3.acceptableAnswers.includes('9'), 'Station 3 must accept Hole 9 as counterbalance for Hole 3');

  const s4 = room.stations[3];
  assert.ok(s4.acceptableAnswers.includes('AATT'), 'Station 4 must accept AATT as palindromic 5\'->3\' complement');

  const s5 = room.stations[4];
  assert.ok(s5.acceptableAnswers.includes('4.76'), 'Station 5 must accept 4.76 as pH when [A-] = [HA]');
});

// 6. Arcade State Manager & Local Persistence
it('BioBuddyArcadeManager initializes clean state and updates XP correctly', () => {
  const manager = new BioBuddyArcadeManager();
  assert.strictEqual(typeof manager.state.totalXp, 'number');
  assert.strictEqual(typeof manager.state.dailyStreak, 'number');
  assert.ok(manager.state.gamesPlayed);

  const initialXp = manager.state.totalXp;
  manager.addXp(150, 'nameDetective');
  assert.strictEqual(manager.state.totalXp, initialXp + 150);
  assert.strictEqual(manager.state.gamesPlayed.nameDetective, 1);
});

it('recordDailyCompletion enforces once-per-day completion and manages consecutive streak', () => {
  const manager = new BioBuddyArcadeManager();
  const today = manager.getDailyDateString();

  // Fresh completion
  manager.state.lastDailyDate = null;
  manager.state.dailyStreak = 0;
  const res1 = manager.recordDailyCompletion(200);
  assert.strictEqual(res1.alreadyCompleted, false);
  assert.strictEqual(res1.streak, 1);
  assert.strictEqual(manager.state.lastDailyDate, today);

  // Duplicate same day completion prevented
  const res2 = manager.recordDailyCompletion(200);
  assert.strictEqual(res2.alreadyCompleted, true);
  assert.strictEqual(res2.streak, 1);

  // Next day increments streak
  const todayDate = new Date(today + 'T00:00:00Z');
  const tomorrowSim = new Date(todayDate.getTime() + 86400000).toISOString().slice(0, 10);
  manager.getDailyDateString = () => tomorrowSim;
  manager.state.lastDailyDate = today; // Yesterday
  const res3 = manager.recordDailyCompletion(200);
  assert.strictEqual(res3.alreadyCompleted, false);
  assert.strictEqual(res3.streak, 2);
});

// 7. Sound Toggle
it('toggleSound alternates soundEnabled boolean and persists setting', () => {
  const manager = new BioBuddyArcadeManager();
  const initial = manager.state.soundEnabled;
  const toggled = manager.toggleSound();
  assert.strictEqual(toggled, !initial);
  assert.strictEqual(manager.state.soundEnabled, !initial);
});

// 8. DOM Integration Check in index.html
it('index.html contains all required Arcade DOM elements and navigation anchors', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  assert.ok(html.includes('id="view-arcade"'), 'index.html must have view-arcade');
  assert.ok(html.includes('id="arcadeLobbyView"'), 'index.html must have arcadeLobbyView');
  assert.ok(html.includes('id="arcadeGameArena"'), 'index.html must have arcadeGameArena');
  assert.ok(html.includes('id="dockArcadeBtn"'), 'index.html must have dockArcadeBtn');
  assert.ok(html.includes('id="sidebarArcadeLink"'), 'index.html must have sidebarArcadeLink');
  assert.ok(html.includes('data-arcade-launch="nameDetective"'), 'Must have nameDetective card');
  assert.ok(html.includes('data-arcade-launch="wordSearch"'), 'Must have wordSearch card');
  assert.ok(html.includes('data-arcade-launch="unscramble"'), 'Must have unscramble card');
  assert.ok(html.includes('data-arcade-launch="matchConnect"'), 'Must have matchConnect card');
  assert.ok(html.includes('data-arcade-launch="escapeLab"'), 'Must have escapeLab card');
  assert.ok(html.includes('data-arcade-launch="dailyChallenge"'), 'Must have dailyChallenge card');
  assert.ok(html.includes('src="js/arcade-engine.js'), 'Must load arcade-engine.js');
});

// 9. App.js routing check
it('js/app.js handles arcade view switching, dock button, and route mapping', () => {
  const appJs = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
  assert.ok(appJs.includes("case 'arcade':"), 'switchView must have case arcade');
  assert.ok(appJs.includes("window.BioBuddyArcade.initOrResume"), 'switchView must invoke arcade engine');
  assert.ok(appJs.includes("dockArcadeBtn"), 'dockArcadeBtn click listener must be registered');
  assert.ok(appJs.includes("dest === 'arcade'"), 'delegated click listener must route to arcade');
});

console.log('\n======================================================');
console.log(`Puzzle Arcade Tests Finished: ${passCount} Passed, ${failCount} Failed.`);
console.log('======================================================\n');

if (failCount > 0) process.exit(1);
