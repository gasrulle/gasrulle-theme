// Composes the README's preview GIF from the recorder's frames, the way the nuiget repo composes its hero GIF:
//
//   node scripts/preview/render-gif.mjs <out.gif> <frame.png>...
//
// Each frame is a PNG with a sidecar `<frame>.json` that holds at least `delayMs`. Frames are encoded at their own size, never
// resampled, each with its own 256-colour palette (every theme has different colours, so one shared palette would band them),
// no dithering, looped forever. The budget below keeps the store page quick to load.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import gifenc from 'gifenc';
import { PNG } from 'pngjs';

const { GIFEncoder, quantize, applyPalette } = gifenc;

/** At most 8 MB and 45 s: the store pages show the GIF inline, and the whole loop should be watched in one sitting. */
export const BUDGET = { maxBytes: 8_000_000, maxMs: 45_000 };

/** Renders the frames into a GIF and returns what was written. Refuses frames of different sizes or a GIF over budget. */
export function renderGif(framePaths, outPath) {
    if (framePaths.length === 0) {
        throw new Error('no frames');
    }
    const gif = GIFEncoder();
    let width;
    let height;
    let totalMs = 0;
    for (const framePath of framePaths) {
        const png = PNG.sync.read(readFileSync(framePath));
        if (width === undefined) {
            ({ width, height } = png);
        } else if (png.width !== width || png.height !== height) {
            throw new Error(`${path.basename(framePath)} is ${png.width}x${png.height}, the first frame ${width}x${height}`);
        }
        const { delayMs } = JSON.parse(readFileSync(framePath.replace(/\.png$/, '.json'), 'utf8'));
        const rgba = new Uint8Array(png.data.buffer, png.data.byteOffset, png.data.length);
        const palette = quantize(rgba, 256, { format: 'rgb565' });
        const index = applyPalette(rgba, palette, 'rgb565');
        gif.writeFrame(index, width, height, { palette, delay: delayMs, repeat: 0 });
        totalMs += delayMs;
    }
    gif.finish();
    const bytes = gif.bytes();
    if (bytes.length > BUDGET.maxBytes) {
        throw new Error(`the GIF is ${bytes.length} bytes, over the ${BUDGET.maxBytes} byte budget`);
    }
    if (totalMs > BUDGET.maxMs) {
        throw new Error(`the GIF runs ${totalMs} ms, over the ${BUDGET.maxMs} ms budget`);
    }
    writeFileSync(outPath, bytes);
    return { width, height, frames: framePaths.length, totalMs, bytes: bytes.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const [out, ...frames] = process.argv.slice(2);
    if (!out || frames.length === 0) {
        console.error('usage: node scripts/preview/render-gif.mjs <out.gif> <frame.png>...');
        process.exit(1);
    }
    const info = renderGif(frames, out);
    console.log(`${out}: ${info.width}x${info.height}, ${info.frames} frames, ${(info.totalMs / 1000).toFixed(1)} s, ${info.bytes} bytes`);
}
