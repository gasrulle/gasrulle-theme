#!/usr/bin/env node
/*
 * Apex design-system docs (npm run docs).
 *
 * Regenerates the Apex palette tables in README.md, CLAUDE.md and
 * .github/copilot-instructions.md from the token files in design/apex/, so the
 * documented hex values can never drift from the themes. A table lives between
 *     <!-- apex-palette:VARIANT -->  and  <!-- /apex-palette:VARIANT -->
 * where VARIANT is the token file name (ember, frost, ...).
 *
 * Usage:  node scripts/apex-docs.js [--check]
 *   --check  write nothing; exit 1 if any table is out of date
 */
"use strict";
const fs = require("fs");
const path = require("path");
const L = require("./apex-lib");

const DOCS = ["README.md", "CLAUDE.md", path.join(".github", "copilot-instructions.md")];
const ROWS = [
    ["Editor BG", "surfaces.editor", "editor"],
    ["Sidebar BG", "surfaces.sidebar", "sidebar"],
    ["Selection", "surfaces.selection", "selection"],
    ["Foreground", "syntax.foreground", "foreground"],
    ["Variables", "syntax.variable", "variable"],
    ["Keywords", "syntax.keyword", "keyword"],
    ["Control Flow", "syntax.controlFlow", "controlFlow"],
    ["Strings", "syntax.string", "string"],
    ["Functions", "syntax.function", "function"],
    ["Numbers", "syntax.number", "number", "also enum members, italic"],
    ["Properties", "syntax.property", "property"],
    ["Parameters", "syntax.parameter", "parameter"],
    ["Classes", "syntax.class", "class"],
    ["Structs", "syntax.struct", "struct"],
    ["Interfaces", "syntax.interface", "interface"],
    ["Enums", "syntax.enum", "enum"],
    ["Type Parameters", "syntax.typeParameter", "typeParameter"],
    ["Tags", "syntax.tag", "tag", "HTML/JSX/Vue/XML tags, CSS element selectors"],
    ["Attributes", "syntax.parameter", null, "Parameter color: markup attributes, JSX props, CSS class/id selectors"],
    ["Comments", "comments.comment", "comment"],
    ["Doc Comments", "comments.docBody", "docBody"],
    ["Doc Keywords", "comments.docKeyword", "docKeyword"],
];

function table(t) {
    const flat = L.flatten(t), bg = t.surfaces.editor;
    const lines = ["| Role | Hex | APCA Lc | Notes |", "|------|-----|---------|-------|"];
    for (const [label, key, noteKey, extra] of ROWS) {
        const hex = flat[key];
        const lc = key.startsWith("surfaces.") ? "—" : L.apca(hex, bg).toFixed(0);
        const note = [noteKey && t.notes && t.notes[noteKey], extra].filter(Boolean).join("; ");
        lines.push(`| ${label} | \`${hex}\` | ${lc} | ${note} |`);
    }
    return lines.join("\n");
}

function render(src, tables) {
    return src.replace(/(<!-- apex-palette:([a-z-]+) -->)[\s\S]*?(<!-- \/apex-palette:\2 -->)/g, (m, open, v, close) => {
        if (!tables[v]) throw new Error(`no token file design/apex/${v}.json for marker apex-palette:${v}`);
        return `${open}\n${tables[v]}\n${close}`;
    });
}

function main(argv) {
    const check = argv.includes("--check");
    const tables = Object.fromEntries(L.loadTokenFiles().map(({ file, tokens }) => [path.basename(file, ".json"), table(tokens)]));
    let stale = 0;
    for (const doc of DOCS) {
        const file = path.join(L.ROOT, doc);
        const src = fs.readFileSync(file, "utf8"), out = render(src, tables);
        if (src === out) { console.log(`✓ ${doc}: up to date`); continue; }
        stale++;
        if (check) console.log(`✗ ${doc}: palette tables are out of date (run npm run docs)`);
        else { fs.writeFileSync(file, out); console.log(`✓ ${doc}: palette tables regenerated`); }
    }
    return check && stale ? 1 : 0;
}

if (require.main === module) process.exit(main(process.argv.slice(2)));
module.exports = { table, render };
