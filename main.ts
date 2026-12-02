// Last Words at 1 Percent — make.fun entry (Node 22, standard library only).
// Writes the phone's one line of last words to entry.txt in the output directory.
// The grader mounts /output; locally MAKEFUN_OUTPUT_DIR stands in for it.
//
// Revision notes: v1 ended on a generic "we both know how this ends". The final
// line trades that for three true 1%-battery sacrifices a phone actually makes
// (killing background apps, dropping off 5G, dimming the screen) and lands the
// punchline on the most battery-expensive thing a person can choose instead:
// filming a sunset in 4K. No charger jokes; every clause is phone-specific.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'I killed your background apps, dropped to 4G and dimmed my face to a whisper to stretch my last 1% — and you spent it filming a sunset in 4K.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
