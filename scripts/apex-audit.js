#!/usr/bin/env node
/*
 * Apex design-system audit (npm test).
 *
 * For every token file in design/apex/:
 *   1. Fidelity — the theme file implements exactly the tokens (run `npm run sync` to fix).
 *   2. Rules    — the tokens meet design/apex/rules.json: APCA text contrast and halation
 *                 ceiling, OKLCH chroma ceiling, OKLab distinctness, color-vision-deficiency
 *                 separation, selection visibility/readability, brackets, surfaces, ++ spec.
 *
 * Usage:  node scripts/apex-audit.js [token-file ...]
 * Exit code 1 when anything fails. Development tooling only; not shipped in the VSIX.
 */
"use strict";
const path = require("path");
const L = require("./apex-lib");

// Token pairs that commonly sit next to each other on one line of code.
const ADJACENT = [
    ["keyword", "property"], ["keyword", "function"], ["keyword", "class"], ["keyword", "struct"],
    ["keyword", "interface"], ["keyword", "enum"], ["keyword", "parameter"], ["keyword", "string"],
    ["keyword", "number"], ["class", "function"], ["class", "parameter"], ["class", "property"],
    ["function", "property"], ["enum", "number"], ["interface", "class"], ["typeParameter", "class"],
    ["controlFlow", "function"], ["parameter", "string"], ["tag", "parameter"], ["tag", "keyword"],
    ["tag", "class"],
];
// Highlighted roles that must stand apart from plain identifier text (variable),
// also for readers with red-green color vision deficiency.
const VS_PLAIN = ["keyword", "controlFlow", "function", "property", "parameter", "class", "string", "number", "tag"];
// Roles that must be pairwise distinct (++ spec: every type category distinct).
const DISTINCT = ["variable", "keyword", "string", "function", "number", "property", "parameter",
    "class", "struct", "interface", "enum", "typeParameter", "tag"];
// Keys that must all carry the selection color (the two inactive keys carry it + 66 alpha).
const SELECTION_BG = ["editor.selectionBackground", "list.activeSelectionBackground", "list.focusBackground",
    "quickInputList.focusBackground", "editorSuggestWidget.selectedBackground", "peekViewResult.selectionBackground",
    "terminal.selectionBackground", "selection.background"];
const SELECTION_INACTIVE = ["editor.inactiveSelectionBackground", "list.inactiveSelectionBackground"];
// Workbench text/background pairs that must stay readable (APCA |Lc| >= apca.uiText).
const UI_TEXT_PAIRS = [
    ["foreground", "sideBar.background"], ["sideBar.foreground", "sideBar.background"],
    ["button.foreground", "button.background"], ["button.secondaryForeground", "button.secondaryBackground"],
    ["badge.foreground", "badge.background"], ["input.foreground", "input.background"],
    ["dropdown.foreground", "dropdown.background"], ["editorHoverWidget.foreground", "editorHoverWidget.background"],
    ["editorSuggestWidget.foreground", "editorSuggestWidget.background"], ["tab.activeForeground", "tab.activeBackground"],
    ["terminal.foreground", "terminal.background"], ["list.activeSelectionForeground", "list.activeSelectionBackground"],
    ["editorSuggestWidget.selectedForeground", "editorSuggestWidget.selectedBackground"],
];
// Secondary workbench text (APCA |Lc| >= apca.uiSecondaryText).
const UI_SECONDARY_PAIRS = [
    ["descriptionForeground", "sideBar.background"], ["descriptionForeground", "editor.selectionBackground"],
    ["statusBar.foreground", "statusBar.background"], ["tab.inactiveForeground", "tab.inactiveBackground"],
];
const SELECTION_FG = ["list.activeSelectionForeground", "list.focusForeground", "quickInputList.focusForeground",
    "peekViewResult.selectionForeground", "editorSuggestWidget.selectedForeground"];

function auditTokens(t, theme, rules) {
    const fails = [];
    const fail = (msg) => fails.push(msg);
    const S = t.syntax, C = t.comments, bg = t.surfaces.editor, sel = t.surfaces.selection;
    const A = rules.apca;
    const lc = (hex, on = bg) => L.apca(hex, on);
    const range = (label, hex, [lo, hi], on = bg, where = "editor") => {
        const v = lc(hex, on);
        if (v < lo - 0.05 || (hi !== null && v > hi + 0.05))
            fail(`${label} ${hex}: APCA Lc ${v.toFixed(1)} on ${where} (want ${lo}–${hi ?? "∞"})`);
        return v;
    };

    // 1. Text contrast and halation ceiling
    range("foreground", S.foreground, A.foreground);
    range("variable", S.variable, A.foreground);
    for (const k of L.CORE) range(k, S[k], A.core);
    for (const k of L.SECONDARY) range(k, S[k], A.secondary);
    const cLc = range("comment", C.comment, A.comment);
    range("docBody", C.docBody, [A.docBody[0], Math.max(A.docBody[0], cLc - A.docBodyBelowComment)]);
    const dkLc = range("docKeyword", C.docKeyword, A.docKeyword);
    if (dkLc < cLc - 0.05) fail(`docKeyword: Lc ${dkLc.toFixed(1)} is below comment Lc ${cLc.toFixed(1)}`);

    // 2. Chroma ceiling
    const cMax = t.chromaMax ?? rules.chroma.default;
    for (const k of [...L.CORE, ...L.SECONDARY]) {
        const c = L.oklch(S[k])[1];
        if (c > cMax + 0.0005) fail(`${k} ${S[k]}: OKLCH chroma ${c.toFixed(3)} > ${cMax}`);
    }
    for (const k of ["foreground", "variable"])
        if (L.oklch(S[k])[1] > rules.chroma.neutralForeground)
            fail(`${k} ${S[k]}: OKLCH chroma ${L.oklch(S[k])[1].toFixed(3)} > ${rules.chroma.neutralForeground}`);

    // 3. Distinctness and color vision deficiency
    const lowChroma = L.CORE.every((k) => L.oklch(S[k])[1] <= 0.09);
    const T = lowChroma ? rules.deltaELowChroma : rules.deltaE;
    for (let i = 0; i < DISTINCT.length; i++)
        for (let j = i + 1; j < DISTINCT.length; j++) {
            const [a, b] = [DISTINCT[i], DISTINCT[j]], d = L.deltaE(S[a], S[b]);
            if (d < T.pair) fail(`${a}/${b}: ΔEok ${d.toFixed(1)} < ${T.pair}`);
        }
    for (const [a, b] of ADJACENT) {
        const need = a === "keyword" && b === "enum" ? T.enumKeyword : T.adjacent, d = L.deltaE(S[a], S[b]);
        if (d < need) fail(`adjacent ${a}/${b}: ΔEok ${d.toFixed(1)} < ${need}`);
    }
    const kp = L.cvdDeltaE(S.keyword, S.property);
    if (kp < T.cvdKeywordProperty) fail(`keyword/property: CVD ΔEok ${kp.toFixed(1)} < ${T.cvdKeywordProperty}`);
    for (const k of VS_PLAIN) {
        const d = L.deltaE(S[k], S.variable), cv = L.cvdDeltaE(S[k], S.variable);
        if (d < T.plain) fail(`${k}/variable: ΔEok ${d.toFixed(1)} < ${T.plain}`);
        if (cv < T.cvdPlain) fail(`${k}/variable: CVD ΔEok ${cv.toFixed(1)} < ${T.cvdPlain}`);
    }
    const [kL, , kH] = L.oklch(S.keyword), [cfL, , cfH] = L.oklch(S.controlFlow);
    if (L.hueDiff(kH, cfH) > rules.controlFlow.maxHueShift) fail(`controlFlow: hue ${L.hueDiff(kH, cfH).toFixed(0)}° away from keyword (max ${rules.controlFlow.maxHueShift}°)`);
    if (cfL - kL < rules.controlFlow.minLightnessGain - 0.0005) fail(`controlFlow: not lighter than keyword (ΔL ${(cfL - kL).toFixed(3)})`);

    // 4. Selection
    const R = rules.selection, sb = t.surfaces.sidebar;
    const sv = L.wcag(sel, bg);
    if (sv < R.vsEditor[0] - 0.005 || sv > R.vsEditor[1] + 0.005) fail(`selection ${sel}: ${sv.toFixed(2)}:1 vs editor (want ${R.vsEditor.join("–")})`);
    if (L.wcag(sel, sb) < R.vsSidebar - 0.005) fail(`selection ${sel}: ${L.wcag(sel, sb).toFixed(2)}:1 vs sidebar (want ≥ ${R.vsSidebar})`);
    for (const k of L.CORE) range(`${k} on selection`, S[k], [R.coreText, null], sel, "selection");
    range("foreground on selection", S.foreground, [R.foreground, null], sel, "selection");
    range("variable on selection", S.variable, [R.foreground, null], sel, "selection");
    if (L.oklch(t.surfaces.selectionForeground)[0] < Math.max(L.oklch(S.foreground)[0], L.oklch(S.variable)[0]) - 0.0005)
        fail(`selectionForeground ${t.surfaces.selectionForeground}: must be at least as light as foreground and variable`);
    range("selectionForeground", t.surfaces.selectionForeground, [R.selectionForeground, null], sel, "selection");
    range("comment on selection", C.comment, [R.comment, null], sel, "selection");
    range("docBody on selection", C.docBody, [R.docBody, null], sel, "selection");
    range("docKeyword on selection", C.docKeyword, [R.docKeyword, null], sel, "selection");

    // 5. Brackets
    const syntaxColors = Object.entries(S);
    t.brackets.forEach((b, i) => {
        for (const [k, h] of syntaxColors) {
            const d = L.deltaE(b, h);
            if (d < rules.brackets.vsSyntax) fail(`bracket ${i + 1} ${b}: ΔEok ${d.toFixed(1)} to ${k} ${h} (want ≥ ${rules.brackets.vsSyntax})`);
        }
        if (i < 3 && L.deltaE(b, S.keyword) < rules.brackets.vsKeywordTop3) fail(`bracket ${i + 1} ${b}: too close to keyword (ΔEok ${L.deltaE(b, S.keyword).toFixed(1)})`);
        range(`bracket ${i + 1}`, b, A.secondary);
    });

    // 6. Editor chrome text
    range("lineNumber", t.ui.lineNumber, A.lineNumber);
    range("activeLineNumber", t.ui.activeLineNumber, A.activeLineNumber);

    // 7. Surfaces
    const lum = (h) => L.oklch(h)[0];
    if (!(lum(t.surfaces.editor) < lum(t.surfaces.sidebar))) fail(`surfaces: sidebar ${t.surfaces.sidebar} must be lighter than editor ${t.surfaces.editor}`);
    if (t.achromaticSurfaces)
        for (const k of ["editor", "sidebar", "selection"]) {
            const [r, g, b] = L.hexToRgb(t.surfaces[k]);
            if (!(r === g && g === b)) fail(`surfaces.${k} ${t.surfaces[k]}: achromatic theme needs R=G=B`);
        }

    // 8. Theme-file structure that the tokens rely on
    if (theme) {
        const c = theme.colors;
        for (const k of SELECTION_BG) if (L.norm(c[k] || "#") !== sel) fail(`${k} ${c[k]} should be the selection color ${sel}`);
        for (const k of SELECTION_INACTIVE) if ((c[k] || "").toUpperCase() !== `${sel}66`) fail(`${k} ${c[k]} should be ${sel}66`);
        for (const k of SELECTION_FG)
            if (L.norm(c[k] || "#") !== t.surfaces.selectionForeground) fail(`${k} ${c[k]} should be ${t.surfaces.selectionForeground}`);
        const attr = L.extractTokens(theme).attribute;
        if (attr !== S.parameter) fail(`attributes ${attr} should use the parameter color ${S.parameter}`);
        const ui = (fg, bgk, min) => {
            if (!c[fg] || !c[bgk]) return fail(`missing workbench color ${!c[fg] ? fg : bgk}`);
            const v = L.apca(L.norm(c[fg]), L.norm(c[bgk]));
            if (v < min - 0.05) fail(`${fg} on ${bgk}: APCA Lc ${v.toFixed(1)} (want ≥ ${min})`);
        };
        for (const [fg, bgk] of UI_TEXT_PAIRS) ui(fg, bgk, A.uiText);
        for (const [fg, bgk] of UI_SECONDARY_PAIRS) ui(fg, bgk, A.uiSecondaryText);
        if (theme.semanticHighlighting !== true) fail("semanticHighlighting must be true");
        if ("comment" in theme.semanticTokenColors) fail('semanticTokenColors must not contain a flat "comment" entry');
        if (lowChroma)
            for (const k of ["function.declaration", "method.declaration"]) {
                const v = theme.semanticTokenColors[k];
                if (!v || typeof v === "string" || !/bold/.test(v.fontStyle || "")) fail(`${k} must be bold in a low-chroma theme`);
            }
    }
    return fails;
}

function checkFidelity(t, theme, rules) {
    const want = L.flatten(t), have = L.flatten(L.extractTokens(theme));
    const fails = Object.keys(want).filter((k) => want[k] !== have[k])
        .map((k) => `theme file has ${k} = ${have[k]}, token file says ${want[k]} (run npm run sync)`);
    // Every syntax color in the theme must come from the tokens (or a documented extra),
    // so no stale or invented palette color can hide in a TextMate or semantic rule.
    const allowed = new Set([...Object.values(want), ...rules.extraSyntaxColors.map(L.norm),
        ...Object.keys(t.extraSyntaxColors || {}).map(L.norm)]);
    const seen = {};
    const note = (hex, where) => {
        if (!hex) return;
        const h = L.norm(hex);
        if (!allowed.has(h)) (seen[h] = seen[h] || []).push(where);
    };
    for (const r of theme.tokenColors) note(r.settings && r.settings.foreground, `tokenColors "${[].concat(r.scope || [])[0]}"`);
    for (const [k, v] of Object.entries(theme.semanticTokenColors)) note(typeof v === "string" ? v : v.foreground, `semanticTokenColors "${k}"`);
    for (const [h, where] of Object.entries(seen))
        fails.push(`${h} is not a token (${where.slice(0, 3).join(", ")}${where.length > 3 ? ", …" : ""}); add it to the token file or use a token`);
    return fails;
}

function main(argv) {
    const rules = L.loadRules();
    const files = argv.length ? argv.map((f) => ({ file: f, tokens: L.readJsonc(f) })) : L.loadTokenFiles();
    let total = 0;
    for (const { file, tokens } of files) {
        const theme = L.readJsonc(path.join(L.ROOT, tokens.theme));
        const fails = [...checkFidelity(tokens, theme, rules), ...auditTokens(tokens, theme, rules)];
        total += fails.length;
        console.log(`${fails.length ? "✗" : "✓"} ${tokens.name} (${path.relative(L.ROOT, file)})${fails.length ? ` — ${fails.length} issue(s)` : ""}`);
        for (const m of fails) console.log(`    ${m}`);
    }
    if (!files.length) { console.log("No token files found in design/apex/."); return 1; }
    return total ? 1 : 0;
}

if (require.main === module) process.exit(main(process.argv.slice(2)));
module.exports = { auditTokens, checkFidelity, ADJACENT, VS_PLAIN, DISTINCT };
