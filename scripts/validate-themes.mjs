// Checks every theme that package.json registers before it is packaged or published:
// - the file exists and parses as JSONC (comments and trailing commas allowed, as VS Code reads it)
// - its "type" matches the registered uiTheme (vs-dark → dark, vs → light, hc-black → hc, hc-light → hcLight)
// - every color value in colors, tokenColors and semanticTokenColors is a valid hex color
// - every label starts with "Gasrulle - " and no two themes share a label or a file
// Exits 1 and prints one line per problem when anything is wrong.

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, printParseErrorCode } from 'jsonc-parser';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const themes = pkg.contributes?.themes ?? [];

const HEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const UI_TO_TYPE = { 'vs-dark': 'dark', vs: 'light', 'hc-black': 'hc', 'hc-light': 'hcLight' };

const problems = [];
const seenLabels = new Set();
const seenPaths = new Set();

if (themes.length === 0) {
    problems.push('package.json registers no themes under contributes.themes');
}

for (const entry of themes) {
    const where = entry.label ?? entry.path ?? '(unnamed theme)';

    if (!entry.label?.startsWith('Gasrulle - ')) {
        problems.push(`${where}: label must start with "Gasrulle - "`);
    }
    if (seenLabels.has(entry.label)) problems.push(`${where}: label is registered twice`);
    seenLabels.add(entry.label);
    if (seenPaths.has(entry.path)) problems.push(`${where}: file ${entry.path} is registered twice`);
    seenPaths.add(entry.path);

    const expectedType = UI_TO_TYPE[entry.uiTheme];
    if (!expectedType) problems.push(`${where}: unknown uiTheme "${entry.uiTheme}"`);

    const file = resolve(root, entry.path ?? '');
    if (!entry.path || !existsSync(file)) {
        problems.push(`${where}: file ${entry.path} does not exist`);
        continue;
    }

    const errors = [];
    const theme = parse(readFileSync(file, 'utf8'), errors, { allowTrailingComma: true });
    if (errors.length > 0) {
        for (const e of errors) problems.push(`${entry.path}: ${printParseErrorCode(e.error)} at offset ${e.offset}`);
        continue;
    }

    if (expectedType && theme.type !== expectedType) {
        problems.push(`${entry.path}: "type" is "${theme.type}" but uiTheme ${entry.uiTheme} needs "${expectedType}"`);
    }

    const checkColor = (value, path) => {
        if (typeof value !== 'string' || !HEX.test(value)) {
            problems.push(`${entry.path}: ${path} is not a hex color: ${JSON.stringify(value)}`);
        }
    };

    for (const [key, value] of Object.entries(theme.colors ?? {})) {
        // null resets a workbench color to the default and is allowed by VS Code.
        if (value !== null) checkColor(value, `colors["${key}"]`);
    }

    (theme.tokenColors ?? []).forEach((rule, i) => {
        for (const key of ['foreground', 'background']) {
            if (rule.settings?.[key] !== undefined) checkColor(rule.settings[key], `tokenColors[${i}].settings.${key}`);
        }
    });

    for (const [key, value] of Object.entries(theme.semanticTokenColors ?? {})) {
        if (typeof value === 'string') checkColor(value, `semanticTokenColors["${key}"]`);
        else if (value?.foreground !== undefined) checkColor(value.foreground, `semanticTokenColors["${key}"].foreground`);
    }
}

if (problems.length > 0) {
    for (const p of problems) console.log(`::error::${p}`);
    console.log(`\n${problems.length} problem(s) in ${themes.length} theme(s).`);
    process.exit(1);
}
console.log(`All ${themes.length} themes are valid.`);
