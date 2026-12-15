// ENGINE tool (shorts-factory): normal stills (the look the viewer sees).
// usage: node src/engine/tools/stills.mjs <bundleDir> <compId> <outDir> <frames comma> [scale]
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const [serveUrl, id, out, frames, scale] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const opts = {browserExecutable: process.env.REMOTION_BROWSER || null, chromiumOptions: {gl: process.env.REMOTION_GL || (process.platform === 'darwin' ? 'angle' : 'swangle')}, timeoutInMilliseconds: 600000};
const composition = await selectComposition({serveUrl, id, ...opts});
for (const f of frames.split(',').map(Number)) {
  const t = Date.now();
  await renderStill({composition, serveUrl, output: path.join(out, `f${String(f).padStart(4, '0')}.jpg`), imageFormat: 'jpeg', jpegQuality: 85, frame: f, scale: Number(scale || 1), ...opts});
  console.log('frame', f, ((Date.now() - t) / 1000).toFixed(1) + 's');
}
