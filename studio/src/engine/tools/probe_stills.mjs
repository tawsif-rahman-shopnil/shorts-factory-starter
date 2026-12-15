// ENGINE tool (shorts-factory): render probe stills and collect the browser probe's results (VOID / COPLANAR / PROPVIS).
// usage: node src/engine/tools/probe_stills.mjs <bundleDir> <outDir> <frames comma> [scale=0.5]
//   stills are rendered with --props {"exp": "probe+void+noink+nobloom+nograde+nonoise+notone+nocolour+nolens", "voice": false}:
//   magenta clear colour, no post-processing (so a hole in the set stays pure magenta). Writes <outDir>/probe.json.
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const [serveUrl, out, frames, scale] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
// SF_PROBE_PTS=<json file> {frame: [[who, x, y, z], ...]}: world points to test for visibility (LIMBPOP flick candidates)
const pts = process.env.SF_PROBE_PTS ? JSON.parse(fs.readFileSync(process.env.SF_PROBE_PTS, 'utf8')) : {};
const inputProps = {exp: 'probe+void+noink+nobloom+nograde+nonoise+notone+nocolour+nolens', voice: false, pts};
const opts = {browserExecutable: process.env.REMOTION_BROWSER || null, chromiumOptions: {gl: process.env.REMOTION_GL || (process.platform === 'darwin' ? 'angle' : 'swangle')}, timeoutInMilliseconds: 600000};
const composition = await selectComposition({serveUrl, id: 'Video', inputProps, ...opts});
const res = {};
for (const f of frames.split(',').map(Number)) {
  const t = Date.now(); let got = null;
  await renderStill({composition, serveUrl, inputProps, output: path.join(out, `p${String(f).padStart(5, '0')}.png`), imageFormat: 'png', frame: f, scale: Number(scale || 0.5), ...opts,
    onBrowserLog: (l) => { if (l.text.startsWith('SFPROBE ')) got = JSON.parse(l.text.slice(8)); }});
  res[f] = got ?? {f, error: 'no probe output'};
  console.log('probe', f, ((Date.now() - t) / 1000).toFixed(1) + 's', got ? `tris ${got.tris} coplanar ${got.coplanar?.length} props ${got.propvis?.map((p) => p.prop + ' ' + p.vis).join(' ')}` : 'NO OUTPUT');
}
fs.writeFileSync(path.join(out, 'probe.json'), JSON.stringify(res));
