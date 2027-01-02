import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
let errors = 0;

function pass(msg) {
  console.log(`  [OK] ${msg}`);
}
function fail(msg) {
  console.error(`  [FEHLER] ${msg}`);
  errors++;
}

console.log('=== Punjabi Lern-App Qualitaets-Check ===');

// 1. Check JS files with node --check
for (const rel of ['api/gemini.js', 'data/punjabi-data.js']) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    fail(`${rel} fehlt!`);
    continue;
  }
  try {
    execFileSync(process.execPath, ['--check', full], { stdio: 'pipe' });
    pass(`${rel} Syntax gueltig`);
  } catch (err) {
    fail(`${rel} Syntaxfehler: ${err.stderr?.toString() || err.message}`);
  }
}

// 2. Check index.html
const htmlPath = path.join(root, 'index.html');
if (!fs.existsSync(htmlPath)) {
  fail('index.html fehlt!');
} else {
  const html = fs.readFileSync(htmlPath, 'utf8');

  // Check API proxy interceptor & no hardcoded key
  if (html.includes('/api/gemini') && html.includes('generativelanguage')) {
    pass('Fetch-Proxy-Umleitung auf /api/gemini in index.html vorhanden');
  } else {
    fail('Fetch-Proxy-Umleitung auf /api/gemini in index.html fehlt!');
  }

  if (/AIza[0-9A-Za-z_-]{20,}/.test(html)) {
    fail('WARNUNG: Moeglicher hartcodierter Google API-Key in index.html gefunden!');
  } else {
    pass('Kein hartcodierter API-Key im Code gefunden');
  }

  // Validate inline <script> blocks
  const scriptRegex = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  let idx = 0;
  while ((match = scriptRegex.exec(html)) !== null) {
    idx++;
    const code = match[1];
    try {
      new Function(code);
      pass(`index.html Inline-Script #${idx} Syntax gueltig (${code.length} Zeichen)`);
    } catch (err) {
      fail(`index.html Inline-Script #${idx} Syntaxfehler: ${err.message}`);
    }
  }
  if (idx === 0) fail('Keine Inline-Scripts in index.html gefunden!');
}

// 3. Validate data integrity in data/punjabi-data.js
const dataPath = path.join(root, 'data/punjabi-data.js');
if (fs.existsSync(dataPath)) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(dataPath, 'utf8'), sandbox);
  const D = sandbox.window.PUNJABI_DATA;
  if (!D) {
    fail('window.PUNJABI_DATA wurde nicht gesetzt!');
  } else {
    // Check stages
    if (Array.isArray(D.GURMUKHI_STAGES) && D.GURMUKHI_STAGES.length === 7) {
      const charSet = new Set();
      let dupes = 0;
      for (const st of D.GURMUKHI_STAGES) {
        for (const c of st.chars) {
          if (!c.char || !c.latin || !c.mouth || !c.mnemonic) fail(`Gurmukhi-Zeichen unvollstaendig in Stufe ${st.id}`);
          if (charSet.has(c.char)) dupes++;
          charSet.add(c.char);
        }
      }
      if (dupes === 0) pass(`GURMUKHI_STAGES: 7 Stufen, ${charSet.size} eindeutige Zeichen`);
      else fail(`GURMUKHI_STAGES enthaelt ${dupes} doppelte Zeichen`);
    } else {
      fail('GURMUKHI_STAGES muss genau 7 Stufen enthalten');
    }

    // Check sentences
    const sIds = new Set();
    for (const s of D.SENTENCE_CARDS || []) {
      if (!s.id || !s.pa || !s.latin || !s.de || !Array.isArray(s.words) || s.words.length === 0) {
        fail(`Satzkarte unvollstaendig: ${s?.id}`);
      }
      if (sIds.has(s.id)) fail(`Doppelte Satzkarten-ID: ${s.id}`);
      sIds.add(s.id);
    }
    pass(`SENTENCE_CARDS: ${sIds.size} gueltige Satzkarten mit Wort-Roentgenblick`);

    // Check Malwai vocab
    const vWords = new Set();
    for (const v of D.MALWAI_VOCAB || []) {
      if (!v.id || !v.pa || !v.latin || !v.de) fail(`Vokabel unvollstaendig: ${v?.id}`);
      if (vWords.has(v.pa)) fail(`Doppelte Vokabel: ${v.pa}`);
      vWords.add(v.pa);
    }
    pass(`MALWAI_VOCAB: ${vWords.size} eindeutige Malwai-/Song-Woerter`);

    // Check minimal pairs
    const mpIds = new Set();
    for (const m of D.MINIMAL_PAIRS || []) {
      if (!m.id || !m.a?.pa || !m.b?.pa) fail(`Minimalpaar unvollstaendig: ${m?.id}`);
      if (mpIds.has(m.id)) fail(`Doppelte Minimalpaar-ID: ${m.id}`);
      mpIds.add(m.id);
    }
    pass(`MINIMAL_PAIRS: ${mpIds.size} gueltige Minimalpaare`);

    // Check dialogues
    if ((D.MINI_DIALOGUES || []).length >= 4) {
      pass(`MINI_DIALOGUES: ${D.MINI_DIALOGUES.length} Dialoge vorhanden`);
    } else {
      fail('Zu wenige MINI_DIALOGUES');
    }
  }
}

console.log('-----------------------------------------');
if (errors === 0) {
  console.log('ALLE CHECKS BESTANDEN (0 Fehler).');
  process.exit(0);
} else {
  console.error(`CHECKS FEHLGESCHLAGEN: ${errors} Fehler.`);
  process.exit(1);
}
