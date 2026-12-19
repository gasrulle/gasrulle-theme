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
 * It also adds any Language Layer entry (rules.json → languageLayer) the theme file lacks,
 * colored from the tokens.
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

/*
 * Language Layer: add the entries rules.json → languageLayer requires and the theme lacks.
 * Semantic keys go at the end of semanticTokenColors; TextMate scopes become new rules before
 * the "// ── Invalid" block (or at the end of tokenColors). Colors come from the tokens, font
 * styles from rules.json → fontStyle. Entries that exist with a wrong color are left to the audit.
 */
function addLanguageLayer(src, tokens, rules) {
    const LL = rules.languageLayer;
    if (!LL) return { out: src, added: [] };
    const theme = L.parseJsonc(src);
    const missing = L.languageLayerIssues(theme, tokens, LL).filter((i) => i.missing);
    if (!missing.length) return { out: src, added: [] };
    const F = rules.fontStyle, added = [];
    const sem = missing.filter((i) => i.kind === "semantic").map((i) => {
        added.push(i.key);
        const color = L.roleColor(tokens, i.role), style = F.semantic[i.key];
        if (style === undefined) return `        "${i.key}": "${color}"`;
        const fields = [color && `            "foreground": "${color}"`, `            "fontStyle": "${style}"`].filter(Boolean);
        return `        "${i.key}": {\n${fields.join(",\n")}\n        }`;
    });
    // TextMate: one new rule per languageLayer entry, holding only the scopes the theme lacks.
    const byEntry = new Map();
    for (const i of missing.filter((m) => m.kind === "textmate")) {
        if (!byEntry.has(i.entry)) byEntry.set(i.entry, []);
        byEntry.get(i.entry).push(i.key);
        added.push(i.key);
    }
    const tm = [...byEntry].map(([entry, scopes]) => {
        scopes.sort();
        const style = F.textmate[scopes[0]];
        const settings = [`                "foreground": "${L.roleColor(tokens, entry.role)}"`];
        if (style !== undefined) settings.push(`                "fontStyle": "${style}"`);
        return `        {\n            "scope": [\n${scopes.map((x) => `                "${x}"`).join(",\n")}\n            ],\n` +
            `            "settings": {\n${settings.join(",\n")}\n            }\n        }`;
    });
    let out = src;
    if (tm.length) {
        const block = `        // ── Language Layer (added by npm run sync) ──\n${tm.join(",\n")},\n`;
        const marker = out.indexOf("        // ── Invalid");
        if (marker >= 0) out = out.slice(0, marker) + block + out.slice(marker);
        else {
            const end = out.search(/\n    \],\s*\n    "semanticTokenColors"/);
            if (end < 0) throw new Error(`${tokens.name}: cannot find the end of tokenColors`);
            out = out.slice(0, end) + `,\n${block.replace(/,\n$/, "")}` + out.slice(end);
        }
    }
    if (sem.length) {
        const end = out.search(/\n    \}\s*\n\}\s*$/);
        if (end < 0) throw new Error(`${tokens.name}: cannot find the end of semanticTokenColors`);
        out = out.slice(0, end) + `,\n        // ── Language Layer (added by npm run sync) ──\n${sem.join(",\n")}` + out.slice(end);
    }
    L.parseJsonc(out); // must still parse
    return { out, added };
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
        const rules = L.loadRules();
        if (conflicts.length) {
            errors++;
            console.log(`✗ ${tokens.name}: cannot sync automatically`);
            conflicts.forEach((c) => console.log(`    ${c}`));
            continue;
        }
        const entries = Object.entries(map);
        const { out: recolored, count } = apply(src, map);
        const { out, added } = addLanguageLayer(recolored, tokens, rules);
        if (!entries.length && !added.length) { console.log(`✓ ${tokens.name}: in sync`); continue; }
        pending++;
        if (entries.length) console.log(`${check ? "•" : "✓"} ${tokens.name}: ${entries.length} color(s), ${count} occurrence(s)${check ? " would change" : " updated"}`);
        for (const [from, { to, keys }] of entries) console.log(`    ${from} → ${to}  (${keys.join(", ")})`);
        if (added.length) console.log(`${check ? "•" : "✓"} ${tokens.name}: ${added.length} Language Layer entr${added.length === 1 ? "y" : "ies"}${check ? " would be" : ""} added (${added.slice(0, 4).join(", ")}${added.length > 4 ? ", …" : ""})`);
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
module.exports = { plan, apply, addLanguageLayer };
