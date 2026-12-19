"use strict";
/*
 * Shared helpers for the Apex design system scripts (apex-audit.js, apex-sync.js).
 * Color math: WCAG 2 contrast, APCA-W3 0.0.98G-4g, OKLab/OKLCH, Machado 2009 CVD simulation.
 * No dependencies. Development tooling only; not shipped in the VSIX.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DESIGN_DIR = path.join(ROOT, "design", "apex");

// ── Color math ───────────────────────────────────────────────────────────────
const norm = (h) => h.toUpperCase().slice(0, 7);
const hexToRgb = (h) => {
    const s = h.replace("#", "");
    return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
};
const toLin = (v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
};
const relLum = (h) => {
    const [r, g, b] = hexToRgb(h).map(toLin);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** WCAG 2 contrast ratio. Used for surface-vs-surface checks only. */
const wcag = (a, b) => {
    const A = relLum(a), B = relLum(b);
    return (Math.max(A, B) + 0.05) / (Math.min(A, B) + 0.05);
};
/** APCA-W3 0.0.98G-4g lightness contrast, returned as |Lc|. Used for all text checks. */
function apca(text, bg) {
    const Y = (h) => {
        const [r, g, b] = hexToRgb(h).map((v) => Math.pow(v / 255, 2.4));
        const y = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
        return y < 0.022 ? y + Math.pow(0.022 - y, 1.414) : y;
    };
    const t = Y(text), k = Y(bg);
    if (Math.abs(k - t) < 0.0005) return 0;
    if (k > t) {
        const s = (Math.pow(k, 0.56) - Math.pow(t, 0.57)) * 1.14;
        return s < 0.1 ? 0 : (s - 0.027) * 100;
    }
    const s = (Math.pow(k, 0.65) - Math.pow(t, 0.62)) * 1.14;
    return s > -0.1 ? 0 : -(s + 0.027) * 100;
}
function oklabFromLinear([r, g, b]) {
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
        0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
}
const oklab = (h) => oklabFromLinear(hexToRgb(h).map(toLin));
/** [L 0–1, C, h degrees] */
const oklch = (h) => {
    const [L, a, b] = oklab(h);
    return [L, Math.hypot(a, b), ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360];
};
const dist = (x, y) => Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) * 100;
/** OKLab Euclidean distance x100 (≈ 2 is a just-noticeable difference on large swatches). */
const deltaE = (a, b) => dist(oklab(a), oklab(b));
/** Machado, Oliveira & Fernandes (2009), severity 1.0, applied in linear RGB. */
const CVD = {
    deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
    protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
};
const simulate = (h, M) => {
    const c = hexToRgb(h).map(toLin);
    return oklabFromLinear(M.map((row) => Math.max(0, Math.min(1, row[0] * c[0] + row[1] * c[1] + row[2] * c[2]))));
};
/** Smallest OKLab distance between two colors as seen with deuteranopia or protanopia. */
const cvdDeltaE = (a, b) => Math.min(...Object.values(CVD).map((M) => dist(simulate(a, M), simulate(b, M))));
const hueDiff = (a, b) => {
    const d = Math.abs(a - b) % 360;
    return Math.min(d, 360 - d);
};

// ── Files ────────────────────────────────────────────────────────────────────
function parseJsonc(src) {
    let out = "", i = 0, inStr = false;
    while (i < src.length) {
        const c = src[i];
        if (inStr) {
            out += c;
            if (c === "\\") { out += src[i + 1]; i += 2; continue; }
            if (c === '"') inStr = false;
            i++; continue;
        }
        if (c === '"') { inStr = true; out += c; i++; continue; }
        if (c === "/" && src[i + 1] === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
        if (c === "/" && src[i + 1] === "*") { i += 2; while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++; i += 2; continue; }
        out += c; i++;
    }
    return JSON.parse(out.replace(/,(\s*[}\]])/g, "$1"));
}
const readJsonc = (file) => parseJsonc(fs.readFileSync(file, "utf8"));
const loadRules = () => readJsonc(path.join(DESIGN_DIR, "rules.json"));
/**
 * Rules for one theme type. rules.profiles.{type} (e.g. "light") overrides the base
 * (dark) rules key by key, one level deep: a profile names only what differs.
 */
function rulesFor(rules, type) {
    const profile = (rules.profiles || {})[type] || {};
    const out = { ...rules };
    for (const [k, v] of Object.entries(profile))
        out[k] = v && typeof v === "object" && !Array.isArray(v) && !k.startsWith("$") ? { ...rules[k], ...v } : v;
    return out;
}
/** Composite a #RRGGBB or #RRGGBBAA overlay onto an opaque background; returns #RRGGBB. */
function blend(overlay, bg) {
    let s = overlay.replace("#", "");
    if (s.length <= 4) s = s.split("").map((ch) => ch + ch).join("");
    if (s.length < 8) return norm("#" + s);
    const a = parseInt(s.slice(6, 8), 16) / 255, f = hexToRgb("#" + s), b = hexToRgb(bg);
    return "#" + f.map((v, i) => Math.round(v * a + b[i] * (1 - a)).toString(16).padStart(2, "0")).join("").toUpperCase();
}
/** All token files: design/apex/*.json except rules.json, sorted by name. */
function loadTokenFiles() {
    return fs.readdirSync(DESIGN_DIR)
        .filter((f) => f.endsWith(".json") && f !== "rules.json")
        .sort()
        .map((f) => ({ file: path.join(DESIGN_DIR, f), tokens: readJsonc(path.join(DESIGN_DIR, f)) }));
}

// ── Theme <-> token mapping ──────────────────────────────────────────────────
// Each token is read from one canonical place in the theme file. apex-sync.js
// propagates a changed token to every occurrence of its old hex in the file.
const SEMANTIC = {
    variable: "variable", keyword: "keyword", controlFlow: "controlKeyword", string: "string",
    function: "function", number: "number", property: "property", parameter: "parameter",
    class: "class", struct: "struct", interface: "interface", enum: "enum",
    typeParameter: "typeParameter", namespace: "namespace", operator: "operator",
    punctuation: "punctuation", decorator: "decorator", regexp: "regexp",
    docBody: "xmlDocCommentText", docKeyword: "xmlDocCommentName",
};
const TEXTMATE = { tag: "entity.name.tag", attribute: "entity.other.attribute-name", comment: "comment" };
const SURFACES = {
    editor: "editor.background", sidebar: "sideBar.background",
    selection: "editor.selectionBackground", selectionForeground: "list.activeSelectionForeground",
};
const UI = { lineNumber: "editorLineNumber.foreground", activeLineNumber: "editorLineNumber.activeForeground" };
const SYNTAX_KEYS = ["foreground", "variable", "keyword", "controlFlow", "string", "function", "number", "property", "parameter",
    "class", "struct", "interface", "enum", "typeParameter", "tag", "namespace", "operator", "punctuation", "decorator", "regexp"];
const COMMENT_KEYS = ["comment", "docBody", "docKeyword"];
/** Core roles: primary syntax colors held to apca.core and the distinctness rules. */
const CORE = ["keyword", "controlFlow", "string", "function", "number", "property", "parameter",
    "class", "struct", "interface", "enum", "typeParameter", "tag"];
const SECONDARY = ["namespace", "operator", "punctuation", "decorator", "regexp"];

/** Read the design tokens that a theme file currently implements. */
function extractTokens(theme) {
    const s = theme.semanticTokenColors, c = theme.colors;
    const sem = (k) => {
        const v = s[k];
        if (!v) throw new Error(`${theme.name}: missing semanticTokenColors.${k}`);
        return norm(typeof v === "string" ? v : v.foreground);
    };
    const tm = (scope) => {
        const rule = theme.tokenColors.find((r) => [].concat(r.scope || []).includes(scope));
        if (!rule) throw new Error(`${theme.name}: missing tokenColors rule for "${scope}"`);
        return norm(rule.settings.foreground);
    };
    const pick = (k) => (k === "foreground" ? norm(c["editor.foreground"]) : k in SEMANTIC ? sem(SEMANTIC[k]) : tm(TEXTMATE[k]));
    return {
        surfaces: Object.fromEntries(Object.entries(SURFACES).map(([k, key]) => [k, norm(c[key])])),
        ui: Object.fromEntries(Object.entries(UI).map(([k, key]) => [k, norm(c[key])])),
        syntax: Object.fromEntries(SYNTAX_KEYS.map((k) => [k, pick(k)])),
        comments: Object.fromEntries(COMMENT_KEYS.map((k) => [k, pick(k)])),
        brackets: [1, 2, 3, 4, 5, 6].map((i) => norm(c[`editorBracketHighlight.foreground${i}`])),
        attribute: tm(TEXTMATE.attribute),
    };
}
/** Flatten tokens to { "syntax.keyword": "#RRGGBB", "brackets.1": ... }. */
function flatten(t) {
    const out = {};
    for (const group of ["surfaces", "ui", "syntax", "comments"])
        for (const [k, v] of Object.entries(t[group])) out[`${group}.${k}`] = norm(v);
    t.brackets.forEach((v, i) => (out[`brackets.${i + 1}`] = norm(v)));
    return out;
}

// ── Language Layer (rules.json → languageLayer) ──────────────────────────────
/** Hex a Language Layer role resolves to: a syntax or comment token, or "attribute" (= parameter). null = style-only entry. */
function roleColor(t, role) {
    if (role === null) return null;
    if (role === "attribute") return norm(t.syntax.parameter);
    if (role in t.syntax) return norm(t.syntax[role]);
    if (role in t.comments) return norm(t.comments[role]);
    throw new Error(`languageLayer: unknown role "${role}"`);
}
/** The rule VS Code applies for an exact scope: the last tokenColors rule that lists it. */
function textmateRule(theme, scope) {
    let hit = null;
    for (const r of theme.tokenColors) if ([].concat(r.scope || []).includes(scope)) hit = r;
    return hit;
}
/** Language Layer entries the theme lacks or colors differently from the tokens. */
function languageLayerIssues(theme, t, LL) {
    const issues = [];
    for (const [key, role] of Object.entries(LL.semantic)) {
        const want = roleColor(t, role), v = theme.semanticTokenColors[key];
        if (v === undefined) { issues.push({ kind: "semantic", key, role, missing: true }); continue; }
        const have = typeof v === "string" ? v : v.foreground;
        if (want && (!have || norm(have) !== want)) issues.push({ kind: "semantic", key, role, have: have && norm(have), want });
    }
    for (const entry of LL.textmate) {
        const want = roleColor(t, entry.role);
        for (const scope of entry.scopes) {
            const r = textmateRule(theme, scope);
            if (!r) issues.push({ kind: "textmate", key: scope, role: entry.role, entry, missing: true });
            else if (norm(r.settings.foreground || "#") !== want) issues.push({ kind: "textmate", key: scope, role: entry.role, have: r.settings.foreground && norm(r.settings.foreground), want });
        }
    }
    return issues;
}

module.exports = {
    ROOT, DESIGN_DIR, norm, hexToRgb, wcag, apca, oklab, oklch, deltaE, cvdDeltaE, hueDiff, CVD, simulate,
    parseJsonc, readJsonc, loadRules, rulesFor, blend, loadTokenFiles, extractTokens, flatten,
    SYNTAX_KEYS, COMMENT_KEYS, CORE, SECONDARY, roleColor, textmateRule, languageLayerIssues,
};
