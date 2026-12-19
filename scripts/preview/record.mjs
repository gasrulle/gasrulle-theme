// Records the README's preview GIF (theme-hero.gif) in real VS Code, the way the nuiget repo records its hero: on CI, never from
// a local machine, so every recording starts from the same clean install.
//
//   xvfb-run -a node scripts/preview/record.mjs --vsix <gasrulle-theme.vsix> --out <theme-hero.gif> --frames <dir>
//
// It downloads VS Code stable, installs Microsoft's C# extension (for Roslyn's semantic tokens, the full C# depth the themes are
// built for) and the packaged theme VSIX into a throwaway profile, opens scripts/preview/workspace (Demo.cs and its project),
// waits until Roslyn has loaded the project, opens the Color Theme picker and types each theme's name in ORDER: the picker
// previews the focused theme, and each is captured as a PNG with a sidecar JSON. It fails unless ORDER holds every theme
// registered in package.json exactly once. render-gif.mjs then composes the frames.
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
/** The order of the walk: the README's, flagship first. Every theme in package.json must be in it exactly once. */
const ORDER = [
    'Apex Prime Dark', 'Apex Prime Light', 'Apex Ember', 'Apex Frost', 'Apex Steel', 'Apex Neon', 'Apex Carbon', 'Apex Pastel',
    'Rider Dark', 'Rider Light', 'Rider Islands Dark',
    'IntelliJ Dark (New UI)', 'IntelliJ Darcula', 'IntelliJ Light (New UI)', 'IntelliJ Light (Classic)',
    'Visual Studio Dark 2019', 'Visual Studio Dark 2022', 'Visual Studio Dark 2026',
].map(name => `Gasrulle - ${name}`);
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

const themes = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8')).contributes.themes.map(theme => theme.label);
const unordered = themes.filter(theme => !ORDER.includes(theme));
const unregistered = ORDER.filter(theme => !themes.includes(theme));
if (unordered.length > 0 || unregistered.length > 0 || new Set(ORDER).size !== ORDER.length) {
    console.error(`ORDER in record.mjs must list every theme of package.json once; missing: ${unordered.join(', ') || 'none'}; not registered: ${unregistered.join(', ') || 'none'}`);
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
writeFileSync(path.join(userData, 'User', 'settings.json'), JSON.stringify({ ...settings, 'workbench.colorTheme': ORDER[0] }, null, 4));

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
    await page.keyboard.type('Gasrulle - ');
    await sleep(1_000);
    const focused = () => page.evaluate(() => {
        const row = document.querySelector('.quick-input-list .monaco-list-row.focused');
        return row?.querySelector('.label-name')?.textContent?.trim() ?? row?.getAttribute('aria-label')?.split(',')[0].trim();
    });

    rmSync(args.frames, { recursive: true, force: true });
    mkdirSync(args.frames, { recursive: true });
    const frames = [];
    for (const [i, label] of ORDER.entries()) {
        // Typing the theme's name focuses it in the picker, which previews it in the whole window.
        await page.keyboard.press('Control+A');
        await page.keyboard.type(label);
        await sleep(400);
        for (let step = 0; step < 10 && (await focused()) !== label; step++) {
            await page.keyboard.press('ArrowDown');
            await sleep(200);
        }
        if ((await focused()) !== label) {
            throw new Error(`the picker never focused ${label}`);
        }
        await sleep(1_500);
        const name = String(i + 1).padStart(2, '0');
        const frame = path.join(args.frames, `${name}.png`);
        await page.screenshot({ path: frame });
        writeFileSync(frame.replace(/\.png$/, '.json'), JSON.stringify({ theme: label, delayMs: DELAY_MS, scale: SCALE, window: WINDOW }, null, 2));
        log(`${name} ${label}`);
        frames.push(frame);
    }
    await page.keyboard.press('Escape');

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
