// Autor: JeanCarloEM.com · https://jeancarloem.com
// Repositório: https://github.com/Axiotrel/agents.md
// Licença: MPL-2.0 · https://www.mozilla.org/MPL/2.0/
// Uso, cópia, modificação e distribuição conforme a MPL-2.0. Fornecido sem garantias.
// RCF §0 · Manifesto do construtor.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

/** Lê manifestos e a prévia JSON do npm, inclusive com BOM do PowerShell. */
const readJson = (file: string) => JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/u, ""));
const [version, upstream, preview] = process.argv.slice(2);
const pkg = readJson("package.json");
const config = readJson("config/repository.json").metadata;
const policy = readJson("src/.ia.rules/core/update/upstream.json");
const release = readJson(".ia.rules/release-manifest.json");
const [packed] = readJson(preview);
const lock = readJson("package-lock.json");
const distributed = readJson("dist/package.json");
const url = `https://github.com/${upstream}`;

assert.equal(pkg.version, version, "Versão do package.json diverge da release");
assert.equal(packed.version, version);
assert.equal(packed.name, pkg.name);
assert.equal(lock.version, version);
assert.equal(lock.packages[""].version, version);
assert.equal(lock.name, pkg.name);
assert.equal(lock.packages[""].name, pkg.name);
assert.equal(lock.packages[""].license, pkg.license);
for (const field of ["name", "version", "description", "license", "main", "repository", "homepage", "bugs", "author", "agentsUpstream"]) {
  assert.deepEqual(distributed[field], pkg[field], `Campo divergente no pacote da release: ${field}`);
}
assert.deepEqual(readJson("dist/.ia.rules/package.release.json"), distributed);
assert.ok(pkg.name && pkg.description?.trim());
assert.equal(pkg.license, config.licenseId);
assert.equal(config.repository, url);
assert.equal(pkg.repository?.type, "git");
assert.equal(pkg.repository.url, `git+${url}.git`);
assert.equal(pkg.homepage, `${url}#readme`);
assert.equal(pkg.bugs?.url, `${url}/issues`);
assert.deepEqual(pkg.agentsUpstream, policy);
assert.equal(policy.upstreamRepository, upstream, "Upstream diverge do destino canônico no provedor");

// A ponte destina-se ao ZIP de migração. O pacote da raiz expõe a instalação moderna.
const expected = release.files.filter((entry) => entry.condition !== "legacy-update-bridge").map((entry) => entry.path);
const paths = packed.files.map((entry) => entry.path);
assert.ok(paths.includes(pkg.main), "Entrada principal ausente do pacote");
assert.deepEqual(paths.sort(), [...new Set([...expected, "LICENSE", "README.md"])].sort(), "Conteúdo npm divergente do manifesto");
console.log(`${packed.name}@${version}: ${paths.length} arquivos públicos, ${upstream}`);
