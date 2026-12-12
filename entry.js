// Writes the 401-character letter to output/entry.txt and $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset or empty); if a write is refused, verifies the existing file.
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const letter = 'Hey. That sick feeling in your stomach? Everyone who stays in crypto has had it, usually right after pressing a button they only half understood. Mine taught me one rule: never let a setting make decisions for you. Read every toggle before it touches your money. You did not fail, you paid tuition, and it was cheaper than most. Breathe, write down what happened, and come back slower. I will be here.';

function writeOrVerify(filePath) {
  try {
    fs.writeFileSync(filePath, letter, { encoding: 'utf8' });
    return;
  } catch (writeError) {
    try {
      if (fs.readFileSync(filePath, 'utf8') === letter) return;
    } catch (_) {
      // The error below reports the exact path whose write and verification failed.
    }
    throw new Error(`Failed to write or verify ${filePath}`, { cause: writeError });
  }
}

const repoOutputDir = path.join(__dirname, 'output');
fs.mkdirSync(repoOutputDir, { recursive: true });
writeOrVerify(path.join(repoOutputDir, 'entry.txt'));
const graderDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
try {
  fs.mkdirSync(graderDir, { recursive: true });
} catch (_) {
  // Let writeOrVerify check whether the expected file already exists.
}
writeOrVerify(path.join(graderDir, 'entry.txt'));
console.log(Array.from(letter).length);
