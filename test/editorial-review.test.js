const assert = require("node:assert/strict");
const cp = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { classifyPath, prepareReviewPackage, review } = require("../dist/.ia.rules/core/runtime/scripts/editorial-review");

async function main() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "editorial-fixture-")), packages = [];
  const git = (...args) => cp.execFileSync("git", args, { cwd: root, windowsHide: true }).toString().trim();
  const put = (p, bytes) => fs.writeFileSync(path.join(root, p), bytes);
  try {
    git("init", "-q"); git("config", "user.email", "fixture@example.invalid"); git("config", "user.name", "Fixture");
    fs.mkdirSync(path.join(root, "pages")); fs.mkdirSync(path.join(root, "drafts"));
    put("pages/old.md", "rename me"); put("pages/gone.md", "delete"); put("pages/stable.md", "same");
    git("add", "."); git("commit", "-qm", "base"); const base = git("rev-parse", "HEAD");
    fs.renameSync(path.join(root, "pages/old.md"), path.join(root, "pages/new.md"));
    fs.unlinkSync(path.join(root, "pages/gone.md")); put("drafts/a.md", "new\n"); put("private.md", "excluded");
    git("add", "-A"); git("commit", "-qm", "head");
    const policy = { roots: [{ path: "pages", class: "human" }, { path: "drafts", class: "tts" }], extensions: [".md"], prompt: "Revisar.", maxFileBytes: 100, maxTotalBytes: 100, maxFiles: 3 };
    const prepare = (p = policy) => { const pack = prepareReviewPackage(root, base, "HEAD", p); packages.push(path.dirname(pack.directory)); return pack; };
    put("drafts/a.md", "modificação local a preservar");
    const status = git("status", "--porcelain=v1"), first = prepare(), again = prepare();
    assert.deepEqual(first.manifest, again.manifest);
    assert.deepEqual(first.manifest.selected.map((x) => x.path), ["drafts/a.md", "pages/new.md"]);
    assert.equal(first.manifest.selected[1].from, "pages/old.md");
    assert.equal(fs.readFileSync(path.join(first.directory, "1.document"), "utf8"), "new\n");
    assert.ok(first.manifest.excluded.some((x) => x.reason === "removed"));
    assert.ok(!JSON.stringify(first.manifest).includes("private.md"));
    assert.equal(classifyPath(root, { path: "../outside" }, policy).reason, "unsafe_path");
    assert.equal(classifyPath(root, { path: "pages/link.md", mode: "120000" }, policy).reason, "not_regular");
    assert.throws(() => prepareReviewPackage(root, "bad-base", "HEAD", policy));
    assert.throws(() => prepare({ ...policy, maxFiles: 1 }), /LIMITE_LOTE/);
    assert.throws(() => prepare({ ...policy, maxTotalBytes: 3 }), /LIMITE_LOTE/);
    assert.ok(prepare({ ...policy, maxFileBytes: 2 }).manifest.excluded.some((x) => x.reason === "file_limit"));
    assert.equal((await review(first)).reason, "provider_not_configured");
    const finding = { path: "drafts/a.md", region: "1", severity: "info", rule: "tts", explanation: "Cadência", suggestion: "Pausa" };
    assert.deepEqual((await review(first, () => [finding])).findings, [finding]);
    for (const item of [{ ...finding, path: "private.md" }, { ...finding, region: "99" }, { ...finding, other: true }]) assert.equal((await review(first, () => [item])).status, "pending");
    assert.equal((await review(first, () => new Promise(() => {}), 5)).status, "pending");
    assert.equal(git("status", "--porcelain=v1"), status);
    assert.equal(fs.readFileSync(path.join(root, "drafts/a.md"), "utf8"), "modificação local a preservar");
  } finally {
    for (const folder of [...packages, root]) fs.rmSync(folder, { recursive: true, force: true });
  }
}
main().catch((err) => { console.error(err); process.exitCode = 1; });
