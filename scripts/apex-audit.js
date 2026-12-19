#!/usr/bin/env node
/*
 * Apex design-system audit (npm test).
 *
 * For every token file in design/apex/:
 *   1. Fidelity — the theme file implements exactly the tokens (run `npm run sync` to fix).
 *   2. Rules    — the tokens meet design/apex/rules.json (the dark rules, or rules.profiles.light
 *                 for a light theme): APCA text contrast and halation ceiling, OKLCH chroma ceiling,
 *                 OKLab distinctness, color-vision-deficiency separation, selection, overlays
 *                 (diff, find, highlights, merge, also stacked over the selection), brackets,
 *                 surfaces, font styles, C# depth spec, Language Layer coverage.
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
    // Language Layer neighbors: JSON/JS keys and CSS property names (property) next to their
    // string or keyword-value (number color: `display: block`), Python `self.name` / `self.run()`
    // (self uses the number color), escapes and f-string placeholders (number color) inside strings.
    ["property", "string"], ["property", "number"], ["number", "string"], ["number", "function"],
    // Constants (number color) after control flow: `return true`, `return nil`, `return None`.
    ["controlFlow", "number"],
    // Language Layer phase 2. Rust: lifetimes (type parameter color) after `&` and before `mut`/types
    // (`&'a mut T`), `println!("…")` (macro = function color, then a string), `self.name` (number color).
    // Go: receivers (number color) before their type (`func (s *Server)`). Java: annotations
    // (decorator color) before keywords and types (`@Override public`, `@NotNull String`).
    ["typeParameter", "keyword"], ["function", "string"], ["number", "class"],
    ["decorator", "keyword"], ["decorator", "class"],
];
// Highlighted roles that must stand apart from plain identifier text (variable),
// also for readers with red-green color vision deficiency.
const VS_PLAIN = ["keyword", "controlFlow", "function", "property", "parameter", "class", "string", "number", "tag"];
// Roles that must be pairwise distinct (C# depth spec: every type category distinct).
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

function auditTokens(t, theme, baseRules) {
    const fails = [];
    const fail = (msg) => fails.push(msg);
    const type = t.type || (theme && theme.type) || "dark", light = type === "light";
    const rules = L.rulesFor(baseRules, type);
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
    // Control flow carries more contrast than keywords: lighter on a dark theme, darker on a light one.
    const cfGain = light ? kL - cfL : cfL - kL;
    if (cfGain < rules.controlFlow.minLightnessGain - 0.0005)
        fail(`controlFlow: not ${light ? "darker" : "lighter"} than keyword (ΔL ${cfGain.toFixed(3)}, want ≥ ${rules.controlFlow.minLightnessGain})`);

    // 4. Selection
    const R = rules.selection, sb = t.surfaces.sidebar;
    const sv = L.wcag(sel, bg);
    if (sv < R.vsEditor[0] - 0.005 || sv > R.vsEditor[1] + 0.005) fail(`selection ${sel}: ${sv.toFixed(2)}:1 vs editor (want ${R.vsEditor.join("–")})`);
    if (L.wcag(sel, sb) < R.vsSidebar - 0.005) fail(`selection ${sel}: ${L.wcag(sel, sb).toFixed(2)}:1 vs sidebar (want ≥ ${R.vsSidebar})`);
    for (const k of L.CORE) range(`${k} on selection`, S[k], [R.coreText, null], sel, "selection");
    range("foreground on selection", S.foreground, [R.foreground, null], sel, "selection");
    range("variable on selection", S.variable, [R.foreground, null], sel, "selection");
    const sfL = L.oklch(t.surfaces.selectionForeground)[0], textL = [S.foreground, S.variable].map((h) => L.oklch(h)[0]);
    if (light ? sfL > Math.min(...textL) + 0.0005 : sfL < Math.max(...textL) - 0.0005)
        fail(`selectionForeground ${t.surfaces.selectionForeground}: must be at least as ${light ? "dark" : "light"} as foreground and variable`);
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
    // Dark themes raise the sidebar above the editor; light themes set it a step darker
    // (Light Modern, GitHub Light, Catppuccin Latte, One Light, Tokyo Night Day all do).
    if (light ? !(lum(t.surfaces.sidebar) < lum(t.surfaces.editor)) : !(lum(t.surfaces.editor) < lum(t.surfaces.sidebar)))
        fail(`surfaces: sidebar ${t.surfaces.sidebar} must be ${light ? "darker" : "lighter"} than editor ${t.surfaces.editor}`);
    const eL = rules.surfaces && rules.surfaces.editorLightness;
    if (eL && (lum(bg) < eL[0] - 0.0005 || lum(bg) > eL[1] + 0.0005))
        fail(`surfaces: editor ${bg} has OKLCH L ${lum(bg).toFixed(3)} (want ${eL.join("–")})`);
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
        fails.push(...auditFontStyles(theme, rules.fontStyle, lowChroma));
        fails.push(...auditLanguageLayer(theme, t, rules.languageLayer));
        fails.push(...auditOverlays(theme, rules, t));
    }
    return fails;
}

/*
 * Font styles: every bold or italic in the theme is one the spec names (rules.fontStyle),
 * so emphasis stays a deliberate signal. Bold declarations are required in low-chroma themes.
 */
function auditFontStyles(theme, F, lowChroma) {
    const fails = [];
    const want = { ...F.semantic, ...(lowChroma ? F.semanticLowChroma : {}) };
    const have = {};
    for (const [k, v] of Object.entries(theme.semanticTokenColors))
        if (v && typeof v === "object" && "fontStyle" in v) have[k] = v.fontStyle;
    for (const k of new Set([...Object.keys(want), ...Object.keys(have)]))
        if (want[k] !== have[k])
            fails.push(`semanticTokenColors "${k}": fontStyle ${JSON.stringify(have[k] ?? null)}, spec says ${JSON.stringify(want[k] ?? null)}`);
    const tmHave = {};
    for (const r of theme.tokenColors)
        if (r.settings && "fontStyle" in r.settings) tmHave[[].concat(r.scope || [])[0]] = r.settings.fontStyle;
    for (const k of new Set([...Object.keys(F.textmate), ...Object.keys(tmHave)]))
        if (F.textmate[k] !== tmHave[k])
            fails.push(`tokenColors "${k}": fontStyle ${JSON.stringify(tmHave[k] ?? null)}, spec says ${JSON.stringify(F.textmate[k] ?? null)}`);
    return fails;
}

/*
 * Language Layer: every language-specific semantic token and TextMate scope in rules.json →
 * languageLayer is present and carries its role's color (npm run sync adds missing entries).
 */
function auditLanguageLayer(theme, t, LL) {
    if (!LL) return [];
    return L.languageLayerIssues(theme, t, LL).map((i) => i.missing
        ? `Language Layer: ${i.kind === "semantic" ? "semanticTokenColors" : "tokenColors scope"} "${i.key}" is missing (role ${i.role}; run npm run sync)`
        : `Language Layer: ${i.kind === "semantic" ? "semanticTokenColors" : "tokenColors scope"} "${i.key}" is ${i.have ?? "uncolored"}, role ${i.role} is ${i.want}`);
}

/*
 * Overlays: highlights VS Code paints under the code. Each one is composited onto what sits
 * beneath it (VS Code draws: editor → current line → selection → decorations), then checked:
 * visible against what is beneath, code on it still readable (the selection text rules), and
 * the selection still visible through every decoration drawn over it.
 */
function auditOverlays(theme, rules, t) {
    const fails = [];
    const fail = (m) => fails.push(m);
    const c = theme.colors, O = rules.overlays, R = rules.selection;
    const bg = t.surfaces.editor, sel = t.surfaces.selection;
    const texts = (T) => [...L.CORE.map((k) => [k, t.syntax[k], T.coreText]),
        ["foreground", t.syntax.foreground, T.foreground], ["variable", t.syntax.variable, T.foreground],
        ["comment", t.comments.comment, T.comment], ["docBody", t.comments.docBody, T.docBody],
        ["docKeyword", t.comments.docKeyword, T.docKeyword]];
    // One overlay: the selection text rules. A decoration stacked on the selection: one APCA step lower.
    const readable = (surface, where, T = R) => {
        for (const [n, h, min] of texts(T)) {
            const v = L.apca(h, surface);
            if (v < min - 0.05) fail(`${n} ${h} on ${where}: APCA Lc ${v.toFixed(1)} (want ≥ ${min})`);
        }
    };
    const comp = { "editor.selectionBackground": sel };
    const stackOn = (key, under) => {
        const spec = O.keys[key];
        return spec.on ? L.blend(c[key], L.blend(c[spec.on], under)) : L.blend(c[key], under);
    };
    for (const [key, spec] of Object.entries(O.keys)) {
        const v = c[key];
        if (!v || (spec.on && !c[spec.on])) { fail(`missing overlay color ${v ? spec.on : key}`); continue; }
        if (spec.alpha !== false && !/^#[0-9a-fA-F]{8}$/.test(v)) fail(`${key} ${v}: needs an #RRGGBBAA alpha so it does not hide the selection and decorations under it`);
        const base = spec.base ? L.norm(c[spec.base]) : bg;
        const under = spec.on ? L.blend(c[spec.on], base) : base;
        const s = (comp[key] = L.blend(v, under));
        const d = L.deltaE(s, under);
        if (d < spec.visible - 0.05) fail(`${key} ${v}: ΔEok ${d.toFixed(1)} from ${spec.on || spec.base || "the editor"} (want ≥ ${spec.visible})`);
        if (spec.max && d > spec.max + 0.05) fail(`${key} ${v}: ΔEok ${d.toFixed(1)} from the editor (want ≤ ${spec.max}, it is on every cursor line)`);
        readable(s, key);
        // Decorations are drawn over the selection: selected code must stay visibly selected and readable.
        if (spec.overSelection) {
            const onSel = stackOn(key, sel), off = stackOn(key, bg), ds = L.deltaE(onSel, off);
            if (ds < O.selectionThrough - 0.05) fail(`selection under ${key}: ΔEok ${ds.toFixed(1)} between selected and unselected (want ≥ ${O.selectionThrough})`);
            readable(onSel, `selection + ${key}`, O.stackedText);
        }
    }
    for (const [key, min] of Object.entries(O.borders || {})) {
        if (!c[key]) { fail(`missing ${key}`); continue; }
        const v = L.apca(L.blend(c[key], bg), bg);
        if (v < min - 0.05) fail(`${key} ${c[key]}: APCA Lc ${v.toFixed(1)} on the editor (want ≥ ${min})`);
    }
    for (const [weak, strong] of O.weaker)
        if (comp[weak] && comp[strong] && L.deltaE(comp[weak], bg) >= L.deltaE(comp[strong], bg))
            fail(`${weak} must be fainter than ${strong} (ΔEok ${L.deltaE(comp[weak], bg).toFixed(1)} vs ${L.deltaE(comp[strong], bg).toFixed(1)})`);
    for (const [a, b] of O.pairs.keys) {
        if (!comp[a] || !comp[b]) continue;
        const d = L.deltaE(comp[a], comp[b]), cv = L.cvdDeltaE(comp[a], comp[b]);
        if (d < O.pairs.deltaE - 0.05) fail(`${a} / ${b}: ΔEok ${d.toFixed(1)} (want ≥ ${O.pairs.deltaE})`);
        if (cv < O.pairs.cvd - 0.05) fail(`${a} / ${b}: CVD ΔEok ${cv.toFixed(1)} (want ≥ ${O.pairs.cvd}, red-green readers must tell them apart)`);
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
module.exports = { auditTokens, auditFontStyles, auditLanguageLayer, auditOverlays, checkFidelity, ADJACENT, VS_PLAIN, DISTINCT };
