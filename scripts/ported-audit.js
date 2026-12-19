#!/usr/bin/env node
"use strict";
/*
 * Ported theme fidelity audit (part of `npm test`).
 *
 * Ported themes do not follow the Apex Design Standard; they follow the IDE they port. For every
 * config in design/ported/ this checks the theme file against the official source files, pinned to a
 * commit in design/ported/sources.json:
 *
 *   1. Mapped roles   every "map" entry: each listed theme location has exactly the color the
 *                     source defines for that key (JetBrains schemes resolved through parent_scheme
 *                     and baseAttributes, UI themes through parentTheme).
 *   2. Traceability   every color in the theme (syntax and workbench) appears somewhere in the
 *                     official sources, so no color can be invented. Colors no official file
 *                     defines must be listed under "unsourced" with the reason.
 *   3. Deviations     known differences from the source are listed under "deviations" with the
 *                     reason. They are reported, and the audit fails once one no longer applies so
 *                     the list stays true.
 *
 * Usage: node scripts/ported-audit.js [config-name ...]
 * Sources are downloaded once into .cache/ported-sources/ (needs network the first time).
 */
const path = require("path");
const { readJsonc } = require("./apex-lib");
const P = require("./ported-lib");

const only = process.argv.slice(2);

function auditPort(cfg, sources) {
    const errors = [], notes = [];
    const theme = readJsonc(path.join(P.ROOT, cfg.theme));
    const src = P.openSources(cfg, sources);

    const resolveRef = (ref) => {
        const i = ref.indexOf(":");
        const alias = ref.slice(0, i), key = ref.slice(i + 1);
        if (!src[alias]) throw new Error(`${cfg.file}: unknown source "${alias}" in "${ref}"`);
        return src[alias].resolve(key);
    };
    // "colors:key|rgb" compares the RGB part only, for overlays that add an alpha to a source color.
    const readLoc = (loc) => {
        const [where, mode] = loc.split("|");
        const v = P.themeValue(theme, where);
        return { where, value: v && mode === "rgb" ? P.rgbOf(v) : v, rgbOnly: mode === "rgb" };
    };

    // 1. Mapped roles
    let mapped = 0;
    const deviations = cfg.deviations || {};
    const seenDeviation = new Set();
    for (const [ref, locs] of Object.entries(cfg.map || {})) {
        const want = resolveRef(ref);
        if (!want) {
            errors.push(`${ref}: the source defines no color for this key`);
            continue;
        }
        for (const loc of locs) {
            const { where, value, rgbOnly } = readLoc(loc);
            const expect = rgbOnly ? P.rgbOf(want) : want;
            mapped++;
            if (value === expect) {
                if (deviations[where]) errors.push(`${where}: listed under "deviations" but now matches ${ref} (${want}); remove the entry`);
                continue;
            }
            if (deviations[where] && deviations[where].source === ref) {
                seenDeviation.add(where);
                notes.push(`deviation ${where} = ${value || "(missing)"}, source ${ref} = ${want}: ${deviations[where].reason}`);
                continue;
            }
            errors.push(`${where} = ${value || "(missing)"}, but ${ref} is ${want}`);
        }
    }
    for (const where of Object.keys(deviations))
        if (!seenDeviation.has(where) && !errors.some((e) => e.startsWith(where + ":")))
            errors.push(`deviations: "${where}" is not a mapped location that differs from its source; remove or fix the entry`);

    // 2. Traceability
    const palette = new Set();
    for (const s of Object.values(src)) for (const h of s.palette) palette.add(h);
    const unsourced = {};
    for (const [hex, reason] of Object.entries(cfg.unsourced || {})) unsourced[P.rgbOf(P.normHex(hex))] = reason;
    const { syntax, workbench } = P.themeColors(theme);
    const used = new Set();
    for (const [label, colors] of [["syntax", syntax], ["workbench", workbench]]) {
        for (const [hex, where] of colors) {
            if (palette.has(hex)) continue;
            if (unsourced[hex]) {
                used.add(hex);
                continue;
            }
            const list = where.slice(0, 3).join(", ") + (where.length > 3 ? `, +${where.length - 3} more` : "");
            errors.push(`${label} color ${hex} is not defined by any official source (used by ${list}); match the source or list it under "unsourced" with the reason`);
        }
    }
    for (const hex of Object.keys(unsourced)) {
        if (palette.has(hex)) errors.push(`unsourced: ${hex} is defined by an official source; remove the entry`);
        else if (!used.has(hex)) errors.push(`unsourced: ${hex} is no longer used by the theme; remove the entry`);
    }

    const counts = { mapped, colors: new Set([...syntax.keys(), ...workbench.keys()]).size, unsourced: Object.keys(unsourced).length, deviations: Object.keys(deviations).length };
    return { errors, notes, counts };
}

function main() {
    const sources = P.loadSources();
    const configs = P.loadPortConfigs().filter((c) => !only.length || only.some((o) => c.file.includes(o)));
    let failed = 0;
    for (const cfg of configs) {
        let result;
        try {
            result = auditPort(cfg, sources);
        } catch (e) {
            result = { errors: [e.message], notes: [], counts: null };
        }
        const { errors, notes, counts } = result;
        const summary = counts
            ? ` — ${counts.mapped} mapped roles, ${counts.colors} colors traced, ${counts.unsourced} unsourced, ${counts.deviations} deviations`
            : "";
        console.log(`${errors.length ? "✗" : "✓"} ${cfg.name} (${cfg.file})${summary}`);
        for (const n of notes) console.log(`    ! ${n}`);
        for (const e of errors) console.log(`    ✗ ${e}`);
        if (errors.length) failed++;
    }
    if (failed) {
        console.log(`\n${failed} ported theme(s) differ from their official sources.`);
        process.exit(1);
    }
}

main();
