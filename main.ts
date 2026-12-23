// The dying phone's excuse at 1% battery, for make.fun's
// u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a
// ($2, single place). Writes one funny line, at most 140
// characters, to /output/entry.txt: the phone rationing its last
// 1% while the charger sat in the other room all along.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const TEXT =
  "I'm not dead, I'm just rationing. The last 1% is reserved for when you finally admit the charger was in the other room all along.";

if (TEXT.length > 140 || TEXT.trim().length === 0) {
  throw new Error(`line is ${TEXT.length} characters, over the 140 limit or blank`);
}
// Verified locally: 129 characters, one line, phone voice rationing
// its last 1% (charger in the other room all along).
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT + '\n', 'utf8');
