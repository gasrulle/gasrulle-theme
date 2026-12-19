#!/usr/bin/env node
/*
 * Apex design-system sync (npm run sync).
 *
 * Pushes the design tokens in design/apex/*.json into their theme files. For each
 * token whose value differs from what the theme file implements, every occurrence
 * of the old hex in that file is replaced with the new one, keeping any alpha
 * suffix (#RRGGBBAA). That carries a role change into derived overlays, terminal
 * colors, bracket highlights and the selection keys in one step.
 *
 * Refuses to run when one old hex would need to become two different new colors
 * (two roles that shared a color are being split): change the theme file by hand
 * for that role first, then run sync again.
 *
 * Usage:  node scripts/apex-sync.js [--check] [token-file ...]
 *   --check  report what would change, write nothing (exit 1 if anything would)
 */
"use strict";
const fs = require("fs");
const path = require("path");
const L = require("./apex-lib");

function plan(tokens, theme) {
    const want = L.flatten(tokens), have = L.flatten(L.extractTokens(theme));
    const map = {}, conflicts = [];
    for (const k of Object.keys(want)) {
        if (want[k] === have[k]) continue;
        const old = have[k];
        if (map[old] && map[old].to !== want[k]) conflicts.push(`${old} would become both ${map[old].to} (${map[old].keys.join(", ")}) and ${want[k]} (${k})`);
        else (map[old] = map[old] || { to: want[k], keys: [] }).keys.push(k);
    }
    // A role that keeps an old hex must not be swept along by another role's change.
    for (const k of Object.keys(want))
        if (want[k] === have[k] && map[have[k]]) conflicts.push(`${k} keeps ${have[k]}, but ${map[have[k]].keys.join(", ")} change it to ${map[have[k]].to}`);
    return { map, conflicts };
}

function apply(src, map) {
    let count = 0;
    const out = src.replace(/#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?(?![0-9a-fA-F])/g, (m, rgb, alpha) => {
        const hit = map[`#${rgb.toUpperCase()}`];
        if (!hit) return m;
        count++;
        return hit.to + (alpha ? alpha.toUpperCase() : "");
    });
    return { out, count };
}

function main(argv) {
    const check = argv.includes("--check");
    const args = argv.filter((a) => a !== "--check");
    const files = args.length ? args.map((f) => ({ file: f, tokens: L.readJsonc(f) })) : L.loadTokenFiles();
    let pending = 0, errors = 0;
    for (const { tokens } of files) {
        const themePath = path.join(L.ROOT, tokens.theme);
        const src = fs.readFileSync(themePath, "utf8");
        const { map, conflicts } = plan(tokens, L.parseJsonc(src));
        if (conflicts.length) {
            errors++;
            console.log(`✗ ${tokens.name}: cannot sync automatically`);
            conflicts.forEach((c) => console.log(`    ${c}`));
            continue;
        }
        const entries = Object.entries(map);
        if (!entries.length) { console.log(`✓ ${tokens.name}: in sync`); continue; }
        pending++;
        const { out, count } = apply(src, map);
        console.log(`${check ? "•" : "✓"} ${tokens.name}: ${entries.length} color(s), ${count} occurrence(s)${check ? " would change" : " updated"}`);
        for (const [from, { to, keys }] of entries) console.log(`    ${from} → ${to}  (${keys.join(", ")})`);
        if (!check) {
            fs.writeFileSync(themePath, out);
            const after = L.flatten(L.extractTokens(L.parseJsonc(out))), want = L.flatten(tokens);
            const left = Object.keys(want).filter((k) => want[k] !== after[k]);
            if (left.length) { errors++; console.log(`    still differs after sync: ${left.join(", ")}`); }
        }
    }
    return errors || (check && pending) ? 1 : 0;
}

if (require.main === module) process.exit(main(process.argv.slice(2)));
module.exports = { plan, apply };
