"use strict";
/*
 * Source readers for the ported-theme fidelity audit (ported-audit.js).
 *
 * Every ported theme is checked against the official files of the IDE it ports, pinned to a
 * commit in design/ported/sources.json. This module downloads those files (cached in
 * .cache/ported-sources/), parses them and resolves source references such as
 * "scheme:DEFAULT_KEYWORD" to a color, including JetBrains scheme inheritance
 * (parent_scheme, baseAttributes) and theme inheritance (parentTheme).
 *
 * No dependencies. Development tooling only; not shipped in the VSIX.
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const PORTED_DIR = path.join(ROOT, "design", "ported");
const CACHE_DIR = path.join(ROOT, ".cache", "ported-sources");

// ── Colors ───────────────────────────────────────────────────────────────────
/** Normalizes "#abc", "#aabbcc", "#aabbccdd" (or bare hex digits) to upper-case #RRGGBB[AA]. */
function normHex(v) {
    if (typeof v !== "string") return null;
    let s = v.trim().replace(/^#/, "");
    if (!/^[0-9a-fA-F]+$/.test(s)) return null;
    if (s.length === 3 || s.length === 4) s = s.split("").map((c) => c + c).join("");
    if (s.length !== 6 && s.length !== 8) return null;
    s = s.toUpperCase();
    return "#" + (s.endsWith("FF") && s.length === 8 ? s.slice(0, 6) : s);
}
/** JetBrains scheme values are hex integers without "#" and may drop leading zeros ("ff" is #0000FF). */
function jetbrainsHex(v) {
    if (typeof v === "string") v = v.replace(/^#/, ""); // Rider's schemes write some values with "#"
    if (typeof v !== "string" || !/^[0-9a-fA-F]{1,8}$/.test(v)) return null;
    return normHex(v.length > 6 ? v.padStart(8, "0") : v.padStart(6, "0"));
}
const rgbOf = (h) => h.slice(0, 7);

// ── Download + cache ─────────────────────────────────────────────────────────
function loadSources() {
    return JSON.parse(fs.readFileSync(path.join(PORTED_DIR, "sources.json"), "utf8"));
}

/** Returns the text of one pinned source file, downloading it into the cache when missing. */
function sourceFile(repos, repoId, file) {
    const repo = repos[repoId];
    if (!repo) throw new Error(`Unknown source repository "${repoId}" (define it in design/ported/sources.json)`);
    const local = path.join(CACHE_DIR, repo.repo.replace("/", "__"), repo.commit, file);
    if (fs.existsSync(local)) return fs.readFileSync(local, "utf8");
    const url = `https://raw.githubusercontent.com/${repo.repo}/${repo.commit}/${file}`;
    let text;
    try {
        // curl honors HTTPS_PROXY and system CA settings everywhere, unlike Node's fetch.
        text = execFileSync("curl", ["-fsSL", "--retry", "3", url], { encoding: "utf8", maxBuffer: 64 << 20 });
    } catch (e) {
        throw new Error(`Could not download ${url}: ${(e.stderr || e.message).toString().trim()}`);
    }
    fs.mkdirSync(path.dirname(local), { recursive: true });
    fs.writeFileSync(local, text);
    return text;
}

// ── Minimal XML parser (elements + attributes; enough for scheme and Roslyn files) ──
function parseXml(src) {
    const root = { name: "#root", attrs: {}, children: [] };
    const stack = [root];
    const re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[[\s\S]*?\]\]>|<\/([\w.:-]+)\s*>|<([\w.:-]+)((?:\s+[\w.:-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>/g;
    let m;
    while ((m = re.exec(src))) {
        if (m[1]) {
            if (stack.length > 1) stack.pop();
        } else if (m[2]) {
            const attrs = {};
            m[3].replace(/([\w.:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, (_, k, a, b) => {
                attrs[k] = a !== undefined ? a : b;
            });
            const el = { name: m[2], attrs, children: [] };
            stack[stack.length - 1].children.push(el);
            if (!m[4]) stack.push(el);
        }
    }
    return root;
}
const kids = (el, name) => el.children.filter((c) => c.name === name);
function findAll(el, name, out = []) {
    for (const c of el.children) {
        if (c.name === name) out.push(c);
        findAll(c, name, out);
    }
    return out;
}

// ── Resolvers ────────────────────────────────────────────────────────────────
// Each resolver gets its source definition and returns { resolve(ref) -> hex|null, palette: Set<#RRGGBB> }.

/**
 * JetBrains editor color scheme (.xml): all files are parsed and their <scheme> elements pooled by
 * name. Lookups walk parent_scheme. An attribute defined with baseAttributes and no value of its own
 * resolves its base key starting again from the requested scheme, as the IDE does. A key no scheme
 * sets falls back to the key named in its Java declaration ("fallbackFiles").
 * Refs: "KEY" (foreground), "KEY/BACKGROUND", "KEY/EFFECT_COLOR", "@COLOR_KEY" (colors section).
 */
function jetbrainsScheme(def, read) {
    const schemes = {};
    for (const file of def.files) {
        for (const s of findAll(parseXml(read(file)), "scheme")) {
            const colors = {}, attrs = {};
            for (const c of kids(s, "colors")) for (const o of kids(c, "option")) colors[o.attrs.name] = o.attrs.value;
            for (const a of kids(s, "attributes")) {
                for (const o of kids(a, "option")) {
                    const v = { base: o.attrs.baseAttributes, fields: {} };
                    for (const val of kids(o, "value")) for (const f of kids(val, "option")) v.fields[f.attrs.name] = f.attrs.value;
                    attrs[o.attrs.name] = v;
                }
            }
            schemes[s.attrs.name] = { parent: s.attrs.parent_scheme, colors, attrs };
        }
    }
    if (!schemes[def.scheme]) throw new Error(`Scheme "${def.scheme}" not found in ${def.files.join(", ")}`);
    const chain = [];
    for (let n = def.scheme; n; n = schemes[n] && schemes[n].parent) {
        if (!schemes[n]) throw new Error(`Parent scheme "${n}" not found (add its file to the source)`);
        if (chain.includes(schemes[n])) break;
        chain.push(schemes[n]);
    }
    const fallback = javaFallbacks((def.fallbackFiles || []).map(read));
    function attribute(key, depth = 0) {
        if (depth > 20) return null;
        for (const s of chain) {
            const a = s.attrs[key];
            if (!a) continue;
            if (Object.keys(a.fields).length) return a.fields;
            if (a.base) return attribute(a.base, depth + 1);
            return {};
        }
        // Not set by any scheme: the IDE uses the key's fallback from its TextAttributesKey declaration.
        return fallback[key] ? attribute(fallback[key], depth + 1) : null;
    }
    function resolve(ref) {
        if (ref.startsWith("@")) {
            for (const s of chain) if (ref.slice(1) in s.colors) return jetbrainsHex(s.colors[ref.slice(1)]);
            return null;
        }
        const [key, field = "FOREGROUND"] = ref.split("/");
        const a = attribute(key);
        return a ? jetbrainsHex(a[field]) : null;
    }
    const keys = () => {
        const out = new Set();
        for (const s of chain) {
            for (const k of Object.keys(s.colors)) out.add("@" + k);
            for (const k of Object.keys(s.attrs)) for (const f of ["FOREGROUND", "BACKGROUND", "EFFECT_COLOR"]) out.add(f === "FOREGROUND" ? k : `${k}/${f}`);
        }
        return [...out];
    };
    const palette = new Set();
    for (const s of chain) {
        for (const v of Object.values(s.colors)) if (jetbrainsHex(v)) palette.add(rgbOf(jetbrainsHex(v)));
        for (const a of Object.values(s.attrs))
            for (const [k, v] of Object.entries(a.fields))
                if (k !== "FONT_TYPE" && k !== "EFFECT_TYPE" && jetbrainsHex(v)) palette.add(rgbOf(jetbrainsHex(v)));
    }
    return { resolve, palette, keys };
}

/**
 * Fallback keys declared in IntelliJ Java sources, e.g.
 *   FUNCTION_DECLARATION = TextAttributesKey.createTextAttributesKey("DEFAULT_FUNCTION_DECLARATION", IDENTIFIER);
 * Returns { "DEFAULT_FUNCTION_DECLARATION": "DEFAULT_IDENTIFIER", ... }.
 */
function javaFallbacks(texts) {
    const byConst = {}, pending = [];
    for (const text of texts) {
        const cls = (text.match(/(?:class|interface)\s+(\w+)/) || [])[1];
        const strings = {};
        text.replace(/String\s+(\w+)\s*=\s*"([^"]+)"/g, (_, k, v) => (strings[k] = v));
        const re = /(\w+)\s*=\s*(?:TextAttributesKey\s*\.\s*)?createTextAttributesKey\(\s*(?:"([^"]+)"|(\w+))\s*(?:,\s*(?:(\w+)\s*\.\s*)?(\w+)\s*)?\)/g;
        let m;
        while ((m = re.exec(text))) {
            const name = m[2] || strings[m[3]];
            if (!name) continue;
            byConst[`${cls}.${m[1]}`] = name;
            if (m[5]) pending.push([name, `${m[4] || cls}.${m[5]}`]);
        }
    }
    const out = {};
    for (const [key, ref] of pending) if (byConst[ref]) out[key] = byConst[ref];
    return out;
}

/**
 * JetBrains UI theme (.theme.json): "ui" is flattened to dotted keys ("Panel.background",
 * "*.background"), values may name a color of the theme's "colors" palette, and lookups walk
 * parentTheme (matched by theme name among the given files).
 * Refs: "Panel.background", "$Gray1" (named palette color).
 */
function jetbrainsTheme(def, read) {
    const byName = {};
    for (const file of def.files) {
        const t = JSON.parse(read(file));
        byName[t.name] = t;
    }
    const chain = [];
    // parentTheme may name a theme by its provider id ("ExperimentalDark") instead of its name ("Dark");
    // "themeIds" in the source maps such ids to theme names.
    const find = (n) => byName[n] || byName[(def.themeIds || {})[n]];
    for (let n = def.theme; n && find(n) && !chain.includes(find(n)); n = find(n).parentTheme) chain.push(find(n));
    if (!chain.length) throw new Error(`UI theme "${def.theme}" not found in ${def.files.join(", ")}`);
    const named = Object.assign({}, ...chain.slice().reverse().map((t) => t.colors || {}));
    const value = (v) => {
        for (let i = 0; typeof v === "string" && named[v] !== undefined && i < 10; i++) v = named[v]; // names may chain
        return typeof v === "string" ? normHex(v) : null;
    };
    const flat = {};
    const walk = (o, prefix) => {
        for (const [k, v] of Object.entries(o)) {
            const key = prefix ? `${prefix}.${k}` : k;
            if (v && typeof v === "object" && !Array.isArray(v)) walk(v, key);
            else if (!(key in flat)) flat[key] = v;
        }
    };
    for (const t of chain) walk(t.ui || {}, "");
    const resolve = (ref) => value(ref.startsWith("$") ? named[ref.slice(1)] : flat[ref]);
    const palette = new Set();
    for (const v of [...Object.values(named), ...Object.values(flat)]) if (value(v)) palette.add(rgbOf(value(v)));
    return { resolve, palette, keys: () => [...Object.keys(named).map((k) => "$" + k), ...Object.keys(flat)] };
}

/**
 * Roslyn classification colors (src/VisualStudio/Core/Def/ColorSchemes/*.xml), one <Theme>.
 * Refs: "keyword - control" (Foreground), "inline hints/Background".
 */
function roslynXml(def, read) {
    const colors = {};
    for (const file of def.files) {
        const theme = findAll(parseXml(read(file)), "Theme").find((t) => t.attrs.Name === def.theme);
        if (!theme) throw new Error(`Roslyn theme "${def.theme}" not found in ${file}`);
        for (const c of findAll(theme, "Color")) {
            colors[c.attrs.Name] = {};
            for (const part of c.children) if (part.attrs.Source) colors[c.attrs.Name][part.name] = normHex(part.attrs.Source.slice(2));
        }
    }
    const resolve = (ref) => {
        const [name, part = "Foreground"] = ref.split("/");
        return (colors[name] && colors[name][part]) || null;
    };
    const palette = new Set();
    for (const c of Object.values(colors)) for (const v of Object.values(c)) if (v) palette.add(rgbOf(v));
    const keys = () => Object.entries(colors).flatMap(([n, c]) => Object.keys(c).map((p) => (p === "Foreground" ? n : `${n}/${p}`)));
    return { resolve, palette, keys };
}

/**
 * VS Code built-in color theme (extensions/theme-defaults/themes/*.json), following "include".
 * Refs: "color/editor.background", "scope/keyword.control" (last rule whose scope list names it).
 */
function vscodeTheme(def, read) {
    const parse = require("./apex-lib").parseJsonc;
    const colors = {}, rules = [];
    const load = (file) => {
        const t = parse(read(file));
        if (t.include) load(path.posix.join(path.posix.dirname(file), t.include));
        Object.assign(colors, t.colors || {});
        rules.push(...(t.tokenColors || []));
    };
    for (const file of def.files) load(file);
    const resolve = (ref) => {
        const [kind, ...rest] = ref.split("/");
        const key = rest.join("/");
        if (kind === "color") return normHex(colors[key]);
        if (kind === "scope") {
            let hit = null;
            for (const r of rules) {
                const scopes = typeof r.scope === "string" ? r.scope.split(",").map((s) => s.trim()) : r.scope || [];
                if (scopes.includes(key) && r.settings && r.settings.foreground) hit = normHex(r.settings.foreground);
            }
            return hit;
        }
        return null;
    };
    const palette = new Set();
    for (const v of Object.values(colors)) if (normHex(v)) palette.add(rgbOf(normHex(v)));
    for (const r of rules) for (const v of Object.values(r.settings || {})) if (normHex(v)) palette.add(rgbOf(normHex(v)));
    const keys = () => [
        ...Object.keys(colors).map((k) => "color/" + k),
        ...rules.flatMap((r) => (typeof r.scope === "string" ? r.scope.split(",").map((x) => x.trim()) : r.scope || []).map((x) => "scope/" + x)),
    ];
    return { resolve, palette, keys };
}

/**
 * VS Code workbench color defaults, read from the TypeScript color registry
 * (registerColor('id', { dark: '#hex', ... }), terminal ANSI defaults) and from extension manifests
 * (package.json contributes.colors, e.g. the git extension). Refs: the color id ("editor.background"),
 * resolved only where the dark default is a hex literal; defaults computed from other colors are not
 * evaluated. The palette is every hex literal in these files, so colors derived from a literal still trace.
 */
function vscodeRegistry(def, read) {
    const defaults = {}, palette = new Set();
    const patterns = [
        /registerColor\(\s*['"]([\w.-]+)['"]\s*,\s*\{[^{}]*?\bdark\s*:\s*(?:Color\.fromHex\()?['"](#[0-9a-fA-F]{3,8})['"]\s*\)?\s*[,}]/g,
        /registerColor\(\s*['"]([\w.-]+)['"]\s*,\s*['"](#[0-9a-fA-F]{3,8})['"]/g,
        /['"](terminal\.ansi\w+)['"]\s*:\s*\{\s*index\s*:\s*\d+\s*,\s*defaults\s*:\s*\{[^{}]*?\bdark\s*:\s*['"](#[0-9a-fA-F]{3,8})['"]/g,
    ];
    for (const file of def.files) {
        const src = read(file);
        if (file.endsWith(".json")) {
            for (const c of (JSON.parse(src).contributes || {}).colors || []) {
                const d = c.defaults && normHex(c.defaults.dark);
                if (d) defaults[c.id] = d;
            }
        } else {
            for (const re of patterns) {
                let m;
                while ((m = re.exec(src))) defaults[m[1]] = normHex(m[2]);
            }
        }
        src.replace(/#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![0-9a-fA-F])/g, (h) => palette.add(rgbOf(normHex(h))));
    }
    return { resolve: (ref) => defaults[ref] || null, palette, keys: () => Object.keys(defaults) };
}

/** Values recorded by hand from official documentation that has no machine-readable file. */
function documented(def) {
    const values = {};
    for (const [k, v] of Object.entries(def.values)) values[k] = normHex(v.value);
    return { resolve: (ref) => values[ref] || null, palette: new Set(Object.values(values).filter(Boolean).map(rgbOf)), keys: () => Object.keys(values) };
}

const RESOLVERS = {
    "jetbrains-scheme": jetbrainsScheme,
    "jetbrains-theme": jetbrainsTheme,
    "roslyn-xml": roslynXml,
    "vscode-theme": vscodeTheme,
    "vscode-registry": vscodeRegistry,
    documented,
};

/**
 * Builds every source of one port config: { alias: { resolve, palette, def } }.
 * A source's "files" or "fallbackFiles" may name a shared file list of sources.json instead of listing paths.
 */
function openSources(config, sources) {
    const out = {};
    for (const [alias, raw] of Object.entries(config.sources)) {
        const fn = RESOLVERS[raw.type];
        if (!fn) throw new Error(`${config.name}: unknown source type "${raw.type}" for "${alias}"`);
        const list = (v) => (typeof v === "string" ? (sources.shared || {})[v] : v);
        const def = { ...raw, files: list(raw.files), fallbackFiles: list(raw.fallbackFiles) };
        if (raw.type !== "documented" && !Array.isArray(def.files)) throw new Error(`${config.name}: source "${alias}" has no file list`);
        // A file may name another pinned repository as "repoId::path", for sources split across repositories
        // (Rider's schemes in rider-theme-pack inherit from IntelliJ's in intellij-community).
        const read = (file) => {
            const m = /^([\w-]+)::(.+)$/.exec(file);
            return m ? sourceFile(sources.repos, m[1], m[2]) : sourceFile(sources.repos, def.repo, file);
        };
        out[alias] = { ...fn(def, read), def };
    }
    return out;
}

// ── Theme locations ──────────────────────────────────────────────────────────
/**
 * Reads one location of a theme file:
 *   "colors:editor.background"    workbench color
 *   "semantic:keyword"            semanticTokenColors entry (its foreground)
 *   "textmate:keyword.control"    foreground of the last tokenColors rule whose scope list names it
 */
function themeValue(theme, loc) {
    const i = loc.indexOf(":");
    const kind = loc.slice(0, i), key = loc.slice(i + 1);
    if (kind === "colors") return normHex(theme.colors[key]);
    if (kind === "semantic") {
        const v = (theme.semanticTokenColors || {})[key];
        return normHex(typeof v === "string" ? v : v && v.foreground);
    }
    if (kind === "textmate") {
        let hit = null;
        for (const r of theme.tokenColors || []) {
            const scopes = typeof r.scope === "string" ? r.scope.split(",").map((s) => s.trim()) : r.scope || [];
            if (scopes.includes(key) && r.settings && r.settings.foreground) hit = normHex(r.settings.foreground);
        }
        return hit;
    }
    throw new Error(`Unknown theme location "${loc}" (use colors:, semantic: or textmate:)`);
}

/** Every syntax hex (tokenColors + semanticTokenColors) and workbench hex of a theme, with where it is used. */
function themeColors(theme) {
    const syntax = new Map(), workbench = new Map();
    const add = (map, hex, where) => {
        const h = normHex(hex);
        if (!h) return;
        if (!map.has(rgbOf(h))) map.set(rgbOf(h), []);
        map.get(rgbOf(h)).push(where);
    };
    for (const [k, v] of Object.entries(theme.colors || {})) add(workbench, v, `colors:${k}`);
    for (const [k, v] of Object.entries(theme.semanticTokenColors || {}))
        add(syntax, typeof v === "string" ? v : v && v.foreground, `semantic:${k}`);
    (theme.tokenColors || []).forEach((r, i) => {
        const scopes = [].concat(r.scope || []);
        for (const f of ["foreground", "background"])
            if (r.settings && r.settings[f]) add(syntax, r.settings[f], `textmate:${scopes[0] || "(global)"}${scopes.length > 1 ? ` (+${scopes.length - 1}, rule ${i})` : ` (rule ${i})`}`);
    });
    return { syntax, workbench };
}

function loadPortConfigs() {
    return fs
        .readdirSync(PORTED_DIR)
        .filter((f) => f.endsWith(".json") && f !== "sources.json")
        .sort()
        .map((f) => ({ file: path.join("design", "ported", f), ...JSON.parse(fs.readFileSync(path.join(PORTED_DIR, f), "utf8")) }));
}

module.exports = { ROOT, PORTED_DIR, CACHE_DIR, normHex, rgbOf, loadSources, openSources, themeValue, themeColors, loadPortConfigs, parseXml };
