#!/usr/bin/env node
/*
 Adds a creative extended_description to every artwork record in metadata JSON files
 that doesn't already have one. Operates on multiple directories.

 Usage: node scripts/add_extended_description.js
*/

const fs = require('fs');
const path = require('path');

/** Deterministic hash from string to 32-bit int */
function hashStringToInt(input) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

/** Deterministic pseudo-random generator (Mulberry32) */
function mulberry32(seed) {
  let t = seed >>> 0;
  return function rand() {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function choice(rand, arr) {
  return arr[Math.floor(rand() * arr.length)];
}

function buildDescription(seed, title, category, keywords) {
  const rand = mulberry32(seed);

  const tones = [
    'electric', 'luminous', 'velvet', 'glacial', 'honeyed', 'mercurial', 'volatile', 'serene', 'nocturnal',
    'phantom', 'baroque', 'industrial', 'vintage', 'neon', 'sepia', 'iridescent', 'granular', 'celestial'
  ];
  const actions = [
    'fractures', 'threads', 'braids', 'dissolves', 'folds', 'coils', 'distills', 'maps', 'splices', 'tilts',
    'orbits', 'hovers', 'glitches', 'echoes', 'haunts', 'illuminates', 'whispers'
  ];
  const materials = [
    'paper ghosts', 'pigment dust', 'carbon lines', 'digital residue', 'archival silence', 'wireframe light',
    'borrowed textures', 'mechanical breath', 'ink memory', 'film static'
  ];
  const moods = [
    'a quiet revolt', 'a future archaeology', 'a tender malfunction', 'a ritual of diagrams', 'a coded elegy',
    'a soft collision', 'a lucid daydream', 'a patient storm', 'an unfinished map'
  ];

  const titleText = `No. ${title}`;
  const cat = category || 'Collection';
  const keyTxt = (keywords && keywords.length) ? `— ${keywords.slice(0, 4).join(', ')}` : '';

  const s1 = `A ${choice(rand, tones)} atmosphere gathers around ${titleText}, where ${choice(rand, actions)} geometry and ${choice(rand, materials)} keep time together.`;
  const s2 = `The piece listens more than it speaks: edges drift, colors recalibrate, and the surface performs ${choice(rand, moods)}.`;
  const s3 = `Situated in the ${cat} series${keyTxt}, it favors suggestion over certainty, letting the eye author the final chapter.`;

  return `${s1} ${s2} ${s3}`;
}

function processArray(json, whereLabel) {
  if (!Array.isArray(json)) return { updated: 0 };
  let updated = 0;
  for (const item of json) {
    if (item && typeof item === 'object' && !item.extended_description) {
      const seed = hashStringToInt(`${item.file}|${item.title}|${item.category}`);
      item.extended_description = buildDescription(
        seed,
        String(item.title || '').padStart(4, '0'),
        item.category || '',
        item.keywords || []
      );
      updated += 1;
    }
  }
  return { updated };
}

function loadJSON(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error(`Failed to parse JSON: ${filePath} -> ${err.message}`);
  }
}

function saveJSON(filePath, data) {
  const out = JSON.stringify(data, null, 2) + '\n';
  fs.writeFileSync(filePath, out, 'utf8');
}

function processFile(filePath) {
  const json = loadJSON(filePath);
  let updated = 0;
  if (Array.isArray(json)) {
    updated = processArray(json, filePath).updated;
  } else if (json && typeof json === 'object' && Array.isArray(json.items)) {
    // In case of alternate shapes
    updated = processArray(json.items, filePath).updated;
  }

  if (updated > 0) {
    saveJSON(filePath, json);
  }
  return { updated };
}

function processDir(dirPath) {
  const files = fs.readdirSync(dirPath)
    .filter((f) => f.endsWith('.json'))
    .filter((f) => f !== 'index.json');
  let total = 0;
  for (const file of files) {
    const fp = path.join(dirPath, file);
    const { updated } = processFile(fp);
    total += updated;
  }
  return total;
}

const targets = [
  path.resolve(__dirname, '..', 'metadata', 'metadata.json'),
  path.resolve(__dirname, '..', 'metadata', 'metadata-minimal.json'),
];

const targetDirs = [
  path.resolve(__dirname, '..', 'metadata-chunks'),
  path.resolve(__dirname, '..', 'jfsn-art-gallery', 'public', 'metadata-chunks'),
];

let grandTotal = 0;

for (const t of targets) {
  if (fs.existsSync(t)) {
    const { updated } = processFile(t);
    grandTotal += updated;
    console.log(`Updated ${updated} records in ${t}`);
  }
}

for (const d of targetDirs) {
  if (fs.existsSync(d)) {
    const updated = processDir(d);
    grandTotal += updated;
    console.log(`Updated ${updated} records across JSON files in ${d}`);
  }
}

console.log(`Done. Total records updated: ${grandTotal}`);


