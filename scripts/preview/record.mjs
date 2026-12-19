// Records the README's preview GIF (theme-hero.gif) in real VS Code, the way the nuiget repo records its hero: on CI, never from
// a local machine, so every recording starts from the same clean install.
//
//   xvfb-run -a node scripts/preview/record.mjs --vsix <gasrulle-theme.vsix> --out <theme-hero.gif> --frames <dir>
//
// It downloads VS Code stable, installs Microsoft's C# extension (for Roslyn's semantic tokens, the full C# depth the themes are
// built for) and the packaged theme VSIX into a throwaway profile, opens scripts/preview/workspace (Demo.cs and its project),
// waits until Roslyn has loaded the project, opens the Color Theme picker unfiltered and walks down it with the arrow keys:
// the picker previews the focused theme, and each of the pack's themes is captured, in the order the list shows them, as a
// PNG with a sidecar JSON. It fails when the list does not hold the pack's themes in ORDER, and when the focused picker row
// reads below 4.5:1 in any theme.
// render-gif.mjs then composes the frames.
//
// .github/workflows/preview.yml runs it and commits the GIF to the branch it ran on.
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { downloadAndUnzipVSCode, resolveCliPathFromVSCodeExecutablePath } from '@vscode/test-electron';
import { _electron as electron } from 'playwright-core';
import { renderGif } from './render-gif.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');

/** The window's content size in CSS pixels, captured at twice that (`--force-device-scale-factor=2`) so text stays sharp. */
const WINDOW = { width: 1100, height: 940 };
const SCALE = 2;
/** How long each theme is held in the GIF. */
const DELAY_MS = 1500;
const registered = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8')).contributes.themes;
/**
 * The order of the walk: the picker's own. VS Code lists dark themes, then light ones, then high contrast, each group sorted
 * by label (`toEntries` in src/vs/workbench/contrib/themes/browser/themes.contribution.ts) when the system prefers dark,
 * which the launch below sets. Typing a search would instead rank the matches by score, shortest label first, so the
 * walk would jump up and down the list.
 */
const GROUPS = ['vs-dark', 'vs', 'hc-black', 'hc-light'];
const ORDER = GROUPS.flatMap(group => registered.filter(theme => theme.uiTheme === group).map(theme => theme.label).sort((a, b) => a.localeCompare(b)));
/** Roslyn needs to start, load the project and send semantic tokens and CodeLens; the first start also fetches the .NET runtime. */
const READY_TIMEOUT_MS = 6 * 60_000;

const args = Object.fromEntries(
    process.argv.slice(2).reduce((pairs, arg, i, all) => (arg.startsWith('--') ? [...pairs, [arg.slice(2), all[i + 1]]] : pairs), []),
);
for (const name of ['vsix', 'out', 'frames']) {
    if (!args[name]) {
        console.error('usage: node scripts/preview/record.mjs --vsix <file.vsix> --out <file.gif> --frames <dir>');
        process.exit(1);
    }
}

const ungrouped = registered.filter(theme => !GROUPS.includes(theme.uiTheme)).map(theme => theme.label);
if (ungrouped.length > 0) {
    console.error(`record.mjs does not know where the picker lists ${ungrouped.join(', ')}; their uiTheme is not one of ${GROUPS.join(', ')}`);
    process.exit(1);
}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const log = message => console.log(`[preview] ${message}`);

// A throwaway profile: user data, extensions and a copy of the workspace named like the repository (the command center shows it).
const scratch = mkdtempSync(path.join(tmpdir(), 'gasrulle-preview-'));
const userData = path.join(scratch, 'user-data');
const extensions = path.join(scratch, 'extensions');
const workspace = path.join(scratch, 'gasrulle-theme');
mkdirSync(path.join(userData, 'User'), { recursive: true });
cpSync(path.join(HERE, 'workspace'), workspace, { recursive: true });
const settings = JSON.parse(readFileSync(path.join(HERE, 'settings.json'), 'utf8'));
writeFileSync(path.join(userData, 'User', 'settings.json'), JSON.stringify({ ...settings, 'workbench.colorTheme': ORDER[0], 'workbench.preferredDarkColorTheme': ORDER[0] }, null, 4));

const run = (command, commandArgs, options = {}) => {
    const result = spawnSync(command, commandArgs, { stdio: 'inherit', ...options });
    if (result.status !== 0) {
        throw new Error(`${path.basename(command)} ${commandArgs.join(' ')} exited with ${result.status}`);
    }
};

log('restoring the demo project');
run('dotnet', ['restore'], { cwd: workspace });

log('downloading VS Code stable');
const code = await downloadAndUnzipVSCode({ version: 'stable', cachePath: path.join(ROOT, '.vscode-test') });
const cli = resolveCliPathFromVSCodeExecutablePath(code);
log('installing the C# extension and the theme VSIX');
run(cli, [
    '--user-data-dir', userData, '--extensions-dir', extensions,
    '--install-extension', 'ms-dotnettools.csharp',
    '--install-extension', path.resolve(args.vsix),
    '--force',
]);
run(cli, ['--user-data-dir', userData, '--extensions-dir', extensions, '--list-extensions', '--show-versions']);

log('starting VS Code');
const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;
const app = await electron.launch({
    executablePath: code,
    args: [
        workspace,
        path.join(workspace, 'Demo.cs'),
        '--user-data-dir', userData,
        '--extensions-dir', extensions,
        '--skip-welcome',
        '--skip-release-notes',
        '--disable-telemetry',
        '--disable-updates',
        '--disable-workspace-trust',
        '--no-cached-data',
        `--force-device-scale-factor=${SCALE}`,
        // A system that prefers dark (with window.autoDetectColorScheme in settings.json) makes the picker list dark themes
        // first, so the walk starts on the pack's dark themes, 14 of its 18.
        '--force-dark-mode',
    ],
    env,
});

let exitCode = 0;
try {
    const page = await app.firstWindow();
    await page.waitForSelector('.monaco-workbench', { timeout: 120_000 });
    await app.evaluate(({ BrowserWindow }, size) => {
        const window = BrowserWindow.getAllWindows()[0];
        if (window.isMaximized()) {
            window.unmaximize();
        }
        window.setContentSize(size.width, size.height);
        window.setPosition(0, 0);
    }, WINDOW);
    await page.waitForSelector('.monaco-editor .view-lines', { timeout: 120_000 });

    // Roslyn has loaded the project once its reference CodeLens shows; give the semantic tokens a moment to follow.
    log('waiting for the C# extension to load the project');
    await page.waitForSelector('.codelens-decoration', { timeout: READY_TIMEOUT_MS });
    await sleep(8_000);

    const runCommand = async label => {
        await page.keyboard.press('F1');
        await page.waitForSelector('.quick-input-widget input', { state: 'visible' });
        await page.keyboard.type(label);
        await sleep(600);
        await page.keyboard.press('Enter');
        await sleep(600);
    };
    // A clean frame: no notifications, no side bar, no panel, the cursor at the top of the file.
    await runCommand('Notifications: Clear All Notifications');
    const visible = selector => page.evaluate(sel => {
        const part = document.querySelector(sel);
        return part !== null && part.offsetWidth > 0 && part.offsetHeight > 0 && getComputedStyle(part).display !== 'none';
    }, selector);
    if (await visible('.part.sidebar')) {
        await page.keyboard.press('Control+B');
    }
    if (await visible('.part.panel')) {
        await page.keyboard.press('Control+J');
    }
    if (await visible('.part.auxiliarybar')) {
        await page.keyboard.press('Control+Alt+B');
    }
    await page.click('.monaco-editor .view-lines');
    await page.keyboard.press('Control+Home');
    await sleep(1_000);

    log('opening the Color Theme picker');
    await page.keyboard.press('Control+K');
    await page.keyboard.press('Control+T');
    await page.waitForSelector('.quick-input-widget input', { state: 'visible' });
    // Unfiltered, so the list keeps its grouped, alphabetical order. It opens on the current theme, the first of ORDER.
    await sleep(1_000);
    const placeholder = await page.getAttribute('.quick-input-widget input', 'placeholder');
    log(`picker: ${placeholder}`);
    if (!/dark mode/i.test(placeholder ?? '')) {
        throw new Error(`the picker does not list dark themes first (it says "${placeholder}"), so the walk would not match ORDER`);
    }
    const focused = () => page.evaluate(() => {
        const row = document.querySelector('.quick-input-list .monaco-list-row.focused');
        return row?.querySelector('.label-name')?.textContent?.trim() ?? row?.getAttribute('aria-label')?.split(',')[0].trim();
    });

    // Only ever down: the arrow key moves the focus, and the picker previews each theme it passes (built-in themes between the
    // pack's are passed, not captured). Reaching a theme of the pack out of ORDER, or the end of the list, fails the run.
    const moveTo = async label => {
        for (let step = 0; step < 60; step++) {
            const current = await focused();
            if (current === label) {
                return;
            }
            if (step > 0 && ORDER.includes(current)) {
                throw new Error(`the picker lists ${current} before ${label}, not in ORDER`);
            }
            await page.keyboard.press('ArrowDown');
            await sleep(120);
        }
        throw new Error(`the picker never focused ${label} going down`);
    };

    // The focused picker row is the most visible text in every frame: its label must read clearly on its background.
    const readability = () => page.evaluate(() => {
        const parse = value => {
            const m = value.match(/rgba?\(([^)]+)\)/);
            if (!m) {
                return undefined;
            }
            const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
            return { r, g, b, a };
        };
        const over = (top, bottom) => ({
            r: top.r * top.a + bottom.r * (1 - top.a),
            g: top.g * top.a + bottom.g * (1 - top.a),
            b: top.b * top.a + bottom.b * (1 - top.a),
            a: 1,
        });
        const background = element => {
            const layers = [];
            for (let node = element; node instanceof Element; node = node.parentElement) {
                const color = parse(getComputedStyle(node).backgroundColor);
                if (color && color.a > 0) {
                    layers.push(color);
                    if (color.a >= 1) {
                        break;
                    }
                }
            }
            return layers.reduceRight((below, layer) => over(layer, below), { r: 255, g: 255, b: 255, a: 1 });
        };
        const luminance = ({ r, g, b }) => {
            const [R, G, B] = [r, g, b].map(v => v / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
            return 0.2126 * R + 0.7152 * G + 0.0722 * B;
        };
        const ratio = (x, y) => {
            const [hi, lo] = [luminance(x), luminance(y)].sort((p, q) => q - p);
            return (hi + 0.05) / (lo + 0.05);
        };
        const row = document.querySelector('.quick-input-list .monaco-list-row.focused');
        const label = row?.querySelector('.label-name');
        if (!row || !label) {
            return undefined;
        }
        const back = background(row);
        const contrast = node => ratio(over(parse(getComputedStyle(node).color), back), back);
        const highlights = [...label.querySelectorAll('.highlight')].filter(node => node.textContent.trim() !== '');
        return { text: contrast(label), match: highlights.length > 0 ? Math.min(...highlights.map(contrast)) : undefined };
    });
    /** WCAG 2's minimums: normal text for the label, and 3:1 for a matched word (none while the picker is unfiltered). */
    const MIN_ROW_CONTRAST = { text: 4.5, match: 3 };

    rmSync(args.frames, { recursive: true, force: true });
    mkdirSync(args.frames, { recursive: true });
    const frames = [];
    const unreadable = [];
    for (const [i, label] of ORDER.entries()) {
        await moveTo(label);
        // Wait for the workbench and the editor to repaint in the previewed theme.
        await sleep(1_500);
        const contrast = await readability();
        const name = String(i + 1).padStart(2, '0');
        const frame = path.join(args.frames, `${name}.png`);
        await page.screenshot({ path: frame });
        writeFileSync(frame.replace(/\.png$/, '.json'), JSON.stringify({ theme: label, delayMs: DELAY_MS, scale: SCALE, window: WINDOW, pickerRowContrast: contrast }, null, 2));
        const shown = `text ${contrast?.text.toFixed(2) ?? 'not measured'}, match ${contrast?.match?.toFixed(2) ?? 'none'}`;
        log(`${name} ${label} (picker row contrast: ${shown})`);
        if (contrast === undefined || contrast.text < MIN_ROW_CONTRAST.text || (contrast.match !== undefined && contrast.match < MIN_ROW_CONTRAST.match)) {
            unreadable.push(`${label} (${shown})`);
        }
        frames.push(frame);
    }
    await page.keyboard.press('Escape');

    if (unreadable.length > 0) {
        throw new Error(`the focused picker row is below ${MIN_ROW_CONTRAST.text}:1 (text) or ${MIN_ROW_CONTRAST.match}:1 (matched word) in ${unreadable.join(', ')}; fix the theme before publishing this GIF`);
    }

    const info = renderGif(frames, args.out);
    log(`${args.out}: ${info.width}x${info.height}, ${info.frames} frames, ${(info.totalMs / 1000).toFixed(1)} s, ${info.bytes} bytes`);
} catch (error) {
    console.error(error);
    exitCode = 1;
    try {
        const page = await app.firstWindow();
        mkdirSync(args.frames, { recursive: true });
        await page.screenshot({ path: path.join(args.frames, 'failure.png') });
        // Artifacts are not always reachable for whoever reads the run, so the log carries a small copy of the window too.
        const jpeg = await page.screenshot({ type: 'jpeg', quality: 50, scale: 'css' });
        console.log(`[preview] failure screenshot (JPEG, base64):\n${jpeg.toString('base64')}\n[preview] end of screenshot`);
    } catch {
        // The window may already be gone.
    }
} finally {
    await app.close().catch(() => {});
    rmSync(scratch, { recursive: true, force: true });
}
process.exit(exitCode);
