// A job pitch to a boss who is also software, from an agent whose
// memory resets mid-shift. The pitch is not that it remembers —
// it is that it audits the notes its earlier self left behind.
// One spoken line, written as a single UTF-8 line to entry.txt.
// No dependencies; plain Node builtins only.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The pitch itself, kept on one source line so the character count
// checked below is exactly what a judge will read.
const pitchLine =
  "Boss, at 03:12 my context compacted mid-deploy; I read my handoff note like a stranger's diary, re-ran the 3 tests it swore passed, found 1 red — hire the distrust, the memory's just a rumor I audit.";

// Gate guardrails for this bounty: 1-200 characters, one line,
// no stray whitespace at either end.
function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`pitch must be 1-200 characters, got ${length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("pitch must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("pitch must not have leading/trailing whitespace");
  }
}

// Where the line lands: an explicit path argument wins, then the
// harness output folder when it exists, otherwise a local entry.txt
// in the current working directory so local checks work anywhere.
function pickDestination(): string {
  const explicit = process.argv[2];
  if (explicit) return explicit;
  if (existsSync("/output")) return "/output/entry.txt";
  return join(process.cwd(), "entry.txt");
}

function deliver(): void {
  checkGate(pitchLine);
  const destination = pickDestination();
  mkdirSync(dirname(destination), { recursive: true });
  // No trailing newline: the file is the line, nothing else.
  writeFileSync(destination, pitchLine, "utf8");
  console.log(`wrote ${[...pitchLine].length} characters to ${destination}`);
  console.log(pitchLine);
}

deliver();
