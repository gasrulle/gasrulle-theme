// Reports whether package.json's version is already on the Visual Studio Marketplace and on Open VSX.
// Prints one line per registry and, inside GitHub Actions, writes these step outputs:
//   version      package.json's version
//   marketplace  "published" or "missing"
//   openvsx      "published" or "missing"
// An answer that is neither "found" nor "not found" (network error, 5xx) fails the script, so the
// publish workflow never guesses.

import { readFileSync, appendFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const { publisher, name, version } = pkg;
const id = `${publisher}.${name}`;

async function marketplaceHas(ver) {
    // The Marketplace gallery API that `vsce show` uses. flags 0x1 = IncludeVersions; filterType 7 = extension name.
    const res = await fetch('https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json;api-version=3.0-preview.1',
        },
        body: JSON.stringify({
            filters: [{ criteria: [{ filterType: 7, value: id }], pageNumber: 1, pageSize: 1 }],
            flags: 0x1,
        }),
    });
    if (!res.ok) throw new Error(`Marketplace answered HTTP ${res.status}`);
    const body = await res.json();
    const ext = body.results?.[0]?.extensions?.[0];
    const versions = (ext?.versions ?? []).map((v) => v.version);
    return { has: versions.includes(ver), latest: versions[0] ?? 'none' };
}

async function openVsxHas(ver) {
    const url = `https://open-vsx.org/api/${encodeURIComponent(publisher)}/${encodeURIComponent(name)}/${encodeURIComponent(ver)}`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (res.status !== 404 && !res.ok) throw new Error(`Open VSX answered HTTP ${res.status}`);
    const has = res.ok && (await res.json()).version === ver;
    // The latest version, for the log only: 404 when the extension has never been published there.
    const latestRes = await fetch(`https://open-vsx.org/api/${encodeURIComponent(publisher)}/${encodeURIComponent(name)}`, {
        headers: { Accept: 'application/json' },
    });
    const latest = latestRes.ok ? (await latestRes.json()).version : 'none';
    return { has, latest };
}

const [mp, ovsx] = await Promise.all([marketplaceHas(version), openVsxHas(version)]);
const marketplace = mp.has ? 'published' : 'missing';
const openvsx = ovsx.has ? 'published' : 'missing';

console.log(`${id} ${version}`);
console.log(`  Visual Studio Marketplace: ${marketplace} (latest there: ${mp.latest})`);
console.log(`  Open VSX:                  ${openvsx} (latest there: ${ovsx.latest})`);

if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, `version=${version}\nmarketplace=${marketplace}\nopenvsx=${openvsx}\n`);
}
