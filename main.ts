const fs = require('fs');
const path = require('path');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// The joke pairs Mercury retrograde with a broken deploy.
const entryText = 'Virgo: Mercury is in retrograde and so is your deploy. Today you will fix the bug by deleting the feature. The stars approve.\n';
fs.writeFileSync(path.join(outDir, 'entry.txt'), entryText);
