#!/usr/bin/env node
/*
 * UI readability audit (npm test), for every theme in package.json, ported and Apex.
 *
 * Checks that text stays readable on the surfaces it is drawn on, in every state of the
 * lists and widgets VS Code shows: plain, hovered, selected, focused, inactive, and the
 * match highlights drawn on top of them (the characters you typed in Quick Open, the
 * command palette, the suggest widget). A color the theme does not set is resolved the
 * way VS Code resolves it (its registered default, which often points at another key),
 * so a theme that leaves a key out is checked with what VS Code actually draws.
 *
 * Pairs and thresholds: design/ui-readability.json. Defaults below are copied from the
 * VS Code color registry at the commit pinned in design/ported/sources.json.
 *
 * Usage:  node scripts/ui-audit.js
 * Exit code 1 when anything fails. Development tooling only; not shipped in the VSIX.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const L = require("./apex-lib");

// VS Code defaults: a hex, "@key" (that key's resolved value), or a function of (resolve, isSet)
// returning either (VS Code's ifDefinedThenElse / oneOf).
// Only the keys the readability pairs reach. Source: src/vs/platform/theme/common/colors/*.ts,
// src/vs/workbench/common/theme.ts, suggestWidget.ts.
const alpha = (hex, a) => L.norm(hex) + Math.round(a * 255).toString(16).padStart(2, "0").toUpperCase();
const DEFAULTS = {
    "foreground": { dark: "#CCCCCC", light: "#616161" },
    "editor.background": { dark: "#1E1E1E", light: "#FFFFFF" },
    "editor.foreground": { dark: "#D4D4D4", light: "#000000" },
    "descriptionForeground": { dark: (r) => alpha(r("foreground"), 0.7), light: "#717171" },
    "sideBar.background": { dark: "#252526", light: "#F3F3F3" },
    "sideBar.foreground": "@foreground",
    "editorWidget.background": { dark: "#252526", light: "#F3F3F3" },
    "editorWidget.foreground": "@foreground",
    "quickInput.background": "@editorWidget.background",
    "quickInput.foreground": "@editorWidget.foreground",
    "list.activeSelectionBackground": { dark: "#04395E", light: "#0060C0" },
    "list.activeSelectionForeground": "#FFFFFF",
    "list.inactiveSelectionBackground": { dark: "#37373D", light: "#E4E6F1" },
    "list.inactiveSelectionForeground": "@sideBar.foreground",
    "list.hoverBackground": { dark: "#2A2D2E", light: "#F0F0F0" },
    "list.hoverForeground": "@sideBar.foreground",
    "list.focusBackground": null,
    "list.focusForeground": "@list.activeSelectionForeground",
    "list.highlightForeground": { dark: "#2AAAFF", light: "#0066BF" },
    // light: ifDefinedThenElse(list.activeSelectionBackground, list.highlightForeground, #BBE7FF)
    "list.focusHighlightForeground": { dark: "@list.highlightForeground", light: (r, has) => (has("list.activeSelectionBackground") ? "@list.highlightForeground" : "#BBE7FF") },
    "quickInputList.focusBackground": (r, has) => (has("quickInput.list.focusBackground") ? "@quickInput.list.focusBackground" : "@list.activeSelectionBackground"),
    "quickInput.list.focusBackground": null,
    "quickInputList.focusForeground": "@list.activeSelectionForeground",
    "quickInputList.focusHighlightForeground": "@list.focusHighlightForeground",
    "dropdown.background": { dark: "#3C3C3C", light: "#FFFFFF" },
    "dropdown.foreground": { dark: "#F0F0F0", light: "@foreground" },
    "menu.background": "@dropdown.background",
    "menu.foreground": "@dropdown.foreground",
    "menu.selectionBackground": "@list.hoverBackground",
    "menu.selectionForeground": (r, has) => (has("list.hoverForeground") ? "@list.hoverForeground" : "@menu.foreground"),
    "editorSuggestWidget.background": "@editorWidget.background",
    "editorSuggestWidget.foreground": "@editor.foreground",
    "editorSuggestWidget.selectedBackground": "@quickInputList.focusBackground",
    "editorSuggestWidget.selectedForeground": "@quickInputList.focusForeground",
    "editorSuggestWidget.highlightForeground": "@list.highlightForeground",
    // ifDefinedThenElse(editorSuggestWidget.selectedBackground, list.focusHighlightForeground, quickInputList.focusHighlightForeground)
    "editorSuggestWidget.focusHighlightForeground": (r, has) => (has("editorSuggestWidget.selectedBackground") ? "@list.focusHighlightForeground" : "@quickInputList.focusHighlightForeground"),
    "editorHoverWidget.background": "@editorWidget.background",
    "editorHoverWidget.foreground": "@editorWidget.foreground",
    "notifications.background": "@editorWidget.background",
    "notifications.foreground": "@editorWidget.foreground",
    "input.background": { dark: "#3C3C3C", light: "#FFFFFF" },
    "input.foreground": "@foreground",
    "button.background": { dark: "#0E639C", light: "#007ACC" },
    "button.foreground": "#FFFFFF",
    "button.secondaryBackground": "@list.hoverBackground",
    "button.secondaryForeground": "@foreground",
    "badge.background": { dark: "#4D4D4D", light: "#C4C4C4" },
    "badge.foreground": { dark: "#FFFFFF", light: "#333333" },
    "activityBarBadge.background": "#007ACC",
    "activityBarBadge.foreground": "#FFFFFF",
    "statusBar.background": "#007ACC",
    "statusBar.foreground": "#FFFFFF",
    "titleBar.activeBackground": { dark: "#3C3C3C", light: "#DDDDDD" },
    "titleBar.activeForeground": { dark: "#CCCCCC", light: "#333333" },
    "tab.activeBackground": "@editor.background",
    "tab.activeForeground": { dark: "#FFFFFF", light: "#333333" },
    "tab.inactiveBackground": { dark: "#2D2D2D", light: "#ECECEC" },
    "tab.inactiveForeground": { dark: (r) => alpha(r("tab.activeForeground"), 0.5), light: (r) => alpha(r("tab.activeForeground"), 0.7) },
    "editorGroupHeader.tabsBackground": { dark: "#252526", light: "#F3F3F3" },
    "panel.background": "@editor.background",
    "panelTitle.activeForeground": { dark: "#E7E7E7", light: "#424242" },
    "terminal.background": "@panel.background",
    "terminal.foreground": { dark: "#CCCCCC", light: "#333333" },
    "peekViewResult.background": { dark: "#252526", light: "#F3F3F3" },
    "peekViewResult.selectionBackground": "#3399FF33",
    "peekViewResult.selectionForeground": { dark: "#FFFFFF", light: "#6C6C6C" },
};

/** Resolve a workbench color the way VS Code does: theme value, else the registered default. */
function resolver(theme) {
    const type = theme.type === "light" ? "light" : "dark";
    const c = theme.colors || {};
    const has = (k) => typeof c[k] === "string" && c[k].length > 0;
    const cache = {};
    const origins = {};
    // origin(k): the key whose value k ends up with when VS Code's defaults only point from key to
    // key; null when a default computes a new color (a VS Code hex, or an alpha of another color).
    const r = (k) => {
        if (k in cache) return cache[k];
        let v;
        if (has(k)) {
            v = c[k];
            origins[k] = k;
        } else {
            let d = DEFAULTS[k];
            if (d === undefined) throw new Error(`ui-audit: no VS Code default recorded for ${k}`);
            if (d && typeof d === "object") d = d[type];
            if (typeof d === "function") d = d(r, has);
            if (typeof d === "string" && d.startsWith("@")) {
                const to = d.slice(1);
                v = r(to);
                origins[k] = origins[to];
            } else {
                v = d;
                origins[k] = null;
            }
        }
        return (cache[k] = v);
    };
    const origin = (k) => (r(k), origins[k]);
    return { r, has, origin };
}

/** Composite a possibly translucent color down to an opaque one over a chain of surfaces. */
function flatten(r, keys) {
    // keys: [top, ..., bottom]; bottom must end opaque. Unset (null) layers are skipped.
    let out = null;
    for (const k of [...keys].reverse()) {
        const v = r(k);
        if (!v) continue;
        out = out ? L.blend(v, out) : L.blend(v, "#000000");
    }
    return out;
}

/**
 * Audit one theme. `port` is the theme's fidelity config (design/ported/*.json) for a ported
 * theme, or null. A ported theme's own pairs (text and surface both set by the theme from its
 * official sources) are the original IDE's design, which wins over project rules, so they only
 * have to clear spec.portFloor, APCA's point below which text cannot be read at all. A pair in a
 * ported theme that VS Code put together itself, because the theme leaves the text or the surface
 * to VS Code's default, or that uses a color no source defines (the config's `unsourced`), was
 * never designed by anyone and must meet the full level, like an Apex theme.
 */
function auditTheme(theme, spec, port = null) {
    const { r, has, origin } = resolver(theme);
    // Pairs the theme sets itself. VS Code reusing one of them for another element (menus take the
    // dropdown colors) is still the theme's own design.
    const own = new Set(spec.pairs.filter((p) => has(p.text) && has(p.on[0])).map((p) => `${p.text}|${p.on[0]}`));
    const unsourced = new Set(Object.keys((port && port.unsourced) || {}).map((h) => L.norm(h).slice(0, 7)));
    const fails = [];
    for (const p of spec.pairs) {
        if (p.when && !r(p.when)) continue; // the state is not drawn by this theme
        const bg = flatten(r, p.on);
        const fgRaw = r(p.text);
        if (!fgRaw || !bg) continue;
        const fg = L.blend(fgRaw, bg);
        const v = L.apca(fg, bg);
        const reused = own.has(`${origin(p.text)}|${origin(p.on[0])}`);
        const fellThrough = reused ? [] : [p.text, p.on[0]].filter((k) => !has(k));
        const invented = [p.text, p.on[0]].map((k) => origin(k) || k).filter((k) => has(k) && unsourced.has(L.norm(r(k)).slice(0, 7)));
        const designed = port && !fellThrough.length && !invented.length;
        const min = designed ? spec.portFloor : spec.levels[p.level];
        if (v >= min - 0.05) continue;
        let why = "";
        if (port && fellThrough.length) why = ` — not set by the theme, so VS Code's default decides: ${fellThrough.join(", ")}`;
        else if (port && invented.length) why = ` — color in no official source (unsourced): ${invented.join(", ")}`;
        else if (designed) why = " — both colors come from the official source, but the pair is below APCA's floor for any text";
        fails.push(`${p.label}: ${p.text} ${fgRaw} on ${p.on[0]} ${r(p.on[0])}: APCA Lc ${v.toFixed(1)} (want ≥ ${min})${why}`);
    }
    return fails;
}

/** Fidelity configs of the ported themes, keyed by theme path. */
function loadPortConfigs(root) {
    const dir = path.join(root, "design", "ported");
    const out = {};
    for (const f of fs.readdirSync(dir)) {
        if (!f.endsWith(".json") || f === "sources.json") continue;
        const c = L.readJsonc(path.join(dir, f));
        if (c.theme) out[path.normalize(c.theme)] = c;
    }
    return out;
}

function main() {
    const root = L.ROOT;
    const spec = L.readJsonc(path.join(root, "design", "ui-readability.json"));
    const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
    const ports = loadPortConfigs(root);
    let failed = 0;
    for (const t of pkg.contributes.themes) {
        const theme = L.readJsonc(path.join(root, t.path));
        const fails = auditTheme(theme, spec, ports[path.normalize(t.path)] || null);
        if (fails.length) failed++;
        console.log(`${fails.length ? "✗" : "✓"} ${t.label.replace(/^Gasrulle - /, "")} — UI text${fails.length ? `: ${fails.length} issue(s)` : `, ${spec.pairs.length} states readable`}`);
        for (const m of fails) console.log(`    ${m}`);
    }
    return failed ? 1 : 0;
}

if (require.main === module) process.exit(main());
module.exports = { resolver, auditTheme, loadPortConfigs, DEFAULTS };
