// Last Text at One Percent — make.fun entry.
// Competition: u-azazex-last-text-at-one-percent-ba9fc876.
// Node 22, standard library only. The program writes one fixed line to
// entry.txt under /output (or $MAKEFUN_OUTPUT_DIR when set). The line is
// deterministic: the same bytes every run, no trailing newline, so the
// judge reads exactly one last text and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The last text. The joke lands first: the phone dies like a loyal
// confidant taking its owner's secrets to the grave — "3 a.m. searches"
// and "47 open tabs" are things only a phone would know, so the voice
// is unmistakably the dying phone, not its owner. The smug sign-off
// "You're welcome." gives the phone a personality that survives its
// last percent. Every clause earns its place; nothing is wasted.
// Drafted from six candidates, then revised twice: "kept" became
// "held" (a phone holds data), and "You are welcome" became the
// contracted "You're welcome." for a real texting voice.
const ENTRY =
  "1% left. I held your secrets, your 3 a.m. searches, and your 47 open tabs. Now I take them all to the grave. You're welcome.";

// The gate reads a single line of 1-200 UTF-8 characters. Anything
// outside that range, any whitespace-only line, or any embedded newline
// fails the entry before the judge ever sees it.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, cap is 200`);
  }
  if (!text.trim() || text.includes('\n')) {
    throw new Error('entry must be a single non-empty line');
  }
}

function writeEntry(text: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, 'entry.txt');
  writeFileSync(target, text, 'utf8');
  return target;
}

// Read the file back and compare raw bytes, not just the decoded
// string: a trailing newline would add a byte and a second line, and
// the grader reads exactly what is on disk.
function verifyEntry(target: string, text: string): void {
  const written = readFileSync(target);
  if (written.length !== Buffer.byteLength(text, 'utf8')) {
    throw new Error('entry.txt byte length does not match the entry');
  }
  if (written[written.length - 1] === 0x0a) {
    throw new Error('entry.txt must not end with a newline');
  }
  if (written.toString('utf8') !== text) {
    throw new Error('entry.txt does not match the entry after writing');
  }
}

validateEntry(ENTRY);
const target = writeEntry(ENTRY);
verifyEntry(target, ENTRY);
console.log(`wrote entry.txt: ${ENTRY.length} characters`);
