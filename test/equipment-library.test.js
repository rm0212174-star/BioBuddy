/**
 * ==============================================================================
 * BioBuddy - Laboratory Equipment Library Test Suite
 * File: test/equipment-library.test.js
 * ==============================================================================
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

console.log('🧪 Starting BioBuddy Laboratory Equipment Library Test Suite...\n');

// Set up clean browser-like global environment
global.window = {};
const dataFile = path.resolve(__dirname, '../js/equipment-data.js');
const fileContent = fs.readFileSync(dataFile, 'utf8');
eval(fileContent);

let passed = 0;
let failed = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}\n     ${err.message}`);
    failed++;
  }
}

const equipment = window.BIOBUDDY_EQUIPMENT;
const categories = window.BIOBUDDY_EQUIPMENT_CATEGORIES;
const map = window.BIOBUDDY_EQUIPMENT_MAP;

// 1. Count & Structure
runTest('Exactly 30 verified instruments defined', () => {
  assert.strictEqual(equipment.length, 30, `Expected 30 items, got ${equipment.length}`);
});

runTest('Equipment categories array is defined with 13 categories starting with "All"', () => {
  assert.ok(Array.isArray(categories), 'Categories must be an array');
  assert.strictEqual(categories[0], 'All');
  assert.strictEqual(categories.length, 13);
});

runTest('Equipment lookup map contains all 30 instrument IDs', () => {
  assert.ok(map && typeof map === 'object', 'Equipment map must be an object');
  assert.strictEqual(Object.keys(map).length, 30);
  equipment.forEach(item => {
    assert.strictEqual(map[item.id], item, `Map must contain ${item.id}`);
  });
});

// 2. Instrument Requirements Audit
const requiredFields = [
  'id', 'number', 'name', 'category', 'icon', 'image',
  'shortDesc', 'principle', 'labeledParts', 'applications',
  'sop', 'precautions', 'maintenance', 'vivaQuestions'
];

runTest('Every instrument possesses all required scientific fields', () => {
  equipment.forEach(item => {
    requiredFields.forEach(field => {
      assert.ok(item[field] !== undefined && item[field] !== null, `Instrument ${item.name} missing ${field}`);
    });
  });
});

runTest('Every instrument references an existing, genuine image on disk', () => {
  equipment.forEach(item => {
    const fullPath = path.resolve(__dirname, '..', item.image);
    assert.ok(fs.existsSync(fullPath), `Image file must exist: ${item.image} for ${item.name}`);
    const stats = fs.statSync(fullPath);
    const minBytes = item.image.endsWith('.svg') ? 1000 : 10000;
    assert.ok(stats.size > minBytes, `Image file must not be empty or placeholder: ${item.image} (${stats.size} bytes)`);
  });
});

runTest('Every instrument has 4 to 10 labeled parts with detailed functions', () => {
  equipment.forEach(item => {
    const parts = item.labeledParts;
    assert.ok(Array.isArray(parts) && parts.length >= 4, `${item.name} must have at least 4 labeled parts (has ${parts.length})`);
    parts.forEach(p => {
      assert.ok(p.part && p.part.length > 1, `Part in ${item.name} must have a name`);
      assert.ok(p.function && p.function.length > 15, `Part ${p.part} in ${item.name} must have a descriptive function`);
    });
  });
});

runTest('Every instrument has at least 5 MSc-level biotechnology applications', () => {
  equipment.forEach(item => {
    assert.ok(Array.isArray(item.applications) && item.applications.length >= 5, `${item.name} must have >= 5 applications`);
    item.applications.forEach(app => {
      assert.ok(typeof app === 'string' && app.length > 15, `Application for ${item.name} must be substantial`);
    });
  });
});

runTest('Every instrument has 5+ step Standard Operating Procedure (SOP)', () => {
  equipment.forEach(item => {
    assert.ok(Array.isArray(item.sop) && item.sop.length >= 5, `${item.name} must have >= 5 SOP steps`);
    item.sop.forEach(step => {
      assert.ok(typeof step === 'string' && step.length > 20, `SOP step in ${item.name} must be comprehensive`);
    });
  });
});

runTest('Every instrument has critical safety precautions and hazards', () => {
  equipment.forEach(item => {
    assert.ok(Array.isArray(item.precautions) && item.precautions.length >= 3, `${item.name} must have >= 3 precautions`);
    item.precautions.forEach(prec => {
      assert.ok(typeof prec === 'string' && prec.length > 20, `Precaution in ${item.name} must be substantial`);
    });
  });
});

runTest('Every instrument has maintenance and calibration protocols', () => {
  equipment.forEach(item => {
    assert.ok(Array.isArray(item.maintenance) && item.maintenance.length >= 3, `${item.name} must have >= 3 maintenance points`);
  });
});

runTest('Every instrument has 5 university viva questions with detailed answers', () => {
  equipment.forEach(item => {
    assert.ok(Array.isArray(item.vivaQuestions) && item.vivaQuestions.length >= 5, `${item.name} must have >= 5 viva questions`);
    item.vivaQuestions.forEach(v => {
      assert.ok(v.question && v.question.length > 10, `Viva question in ${item.name} must not be empty`);
      assert.ok(v.answer && v.answer.length > 25, `Viva answer in ${item.name} must be comprehensive`);
    });
  });
});

// 3. User Requested Instruments Checklist
const requestedInstruments = [
  'Compound Microscope',
  'Centrifuge',
  'Micropipette and Types',
  'PCR Thermal Cycler',
  'qPCR Machine (Real-Time PCR)',
  'Agarose Gel Electrophoresis Apparatus',
  'SDS-PAGE Apparatus',
  'Autoclave',
  'Biosafety Cabinet (Class II)',
  'Laminar Flow Cabinet (Clean Bench)',
  'CO2 Incubator',
  'Spectrophotometer (UV-Vis)',
  'NanoDrop (Microvolume Spectrophotometer)',
  'pH Meter',
  'Analytical Balance',
  'ELISA Reader (Microplate Reader)',
  'Flow Cytometer',
  'HPLC System',
  'Bioreactor / Fermenter',
  'Water Bath'
];

runTest('All instruments specifically requested by the user are present in library', () => {
  const names = equipment.map(e => e.name);
  requestedInstruments.forEach(req => {
    assert.ok(names.includes(req), `Library must contain user requested equipment: ${req}`);
  });
});

// 4. Aliases and Backwards Compatibility
runTest('All items have backwards-compatible property aliases', () => {
  equipment.forEach(item => {
    assert.strictEqual(item.description, item.shortDesc, `description alias on ${item.name}`);
    assert.strictEqual(item.parts, item.labeledParts, `parts alias on ${item.name}`);
    assert.strictEqual(item.safety, item.precautions, `safety alias on ${item.name}`);
    assert.ok(item.technique, `technique alias on ${item.name}`);
    item.labeledParts.forEach(p => {
      assert.strictEqual(p.name, p.part, `p.name alias in ${item.name}`);
      assert.strictEqual(p.desc, p.function, `p.desc alias in ${item.name}`);
    });
    item.vivaQuestions.forEach(v => {
      assert.strictEqual(v.q, v.question, `v.q alias in ${item.name}`);
      assert.strictEqual(v.a, v.answer, `v.a alias in ${item.name}`);
    });
  });
});

// 5. Search Functionality Simulation
runTest('Search simulation: finds instruments by technical keywords without error', () => {
  const queries = ['peltier', 'sybr', 'hepa', 'beer-lambert', 'rcf', 'c18', 'rushton', 'nernst', 'trypan'];
  queries.forEach(q => {
    const hits = equipment.filter(item => {
      const nameMatch = (item.name || '').toLowerCase().includes(q);
      const catMatch = (item.category || '').toLowerCase().includes(q);
      const descMatch = (item.shortDesc || item.description || '').toLowerCase().includes(q);
      const principleMatch = (item.principle || '').toLowerCase().includes(q);
      const appsMatch = Array.isArray(item.applications) && item.applications.some(a => (a || '').toLowerCase().includes(q));
      const partsMatch = Array.isArray(item.labeledParts) && item.labeledParts.some(p => 
        (p.part || p.name || '').toLowerCase().includes(q) ||
        (p.function || p.desc || '').toLowerCase().includes(q)
      );
      return nameMatch || catMatch || descMatch || principleMatch || appsMatch || partsMatch;
    });
    assert.ok(hits.length >= 1, `Query "${q}" should match at least 1 equipment item, found ${hits.length}`);
  });
});

console.log(`\n======================================================`);
console.log(`Equipment Library Tests Finished: ${passed} Passed, ${failed} Failed.`);
console.log(`======================================================\n`);

if (failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
