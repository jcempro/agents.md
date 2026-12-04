import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { closeSync, mkdtempSync, openSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import router from "../dist/.ia.rules/resources/execution-role/route.js";
const { loadExecutionRole, resolveExecutionRole } = router;

const root = fileURLToPath(new URL("../", import.meta.url));
const files = ".ia.rules/resources/execution-role/";
const runId = "turn-1";
const threadId = "00000000-0000-0000-0000-000000000001";
const jobId = "00000000-0000-0000-0000-000000000002";
const identity = { version: 1, runId, repoPath: root, autonomous: false };
const supervisor = { runId, threadId };
const dispatch = { ...supervisor, jobId };

for (const [assignment, role, modules] of [
  [{ autonomous: true }, "SOBERANO", []],
  [{ supervisor }, "SUPERVISOR", ["shared.md", "supervisor.md"]],
  [{ dispatch }, "LOCALWORKER", ["shared.md", "worker.md"]],
]) {
  const launch = { ...identity, ...assignment };
  const result = loadExecutionRole(launch, root);
  assert.equal(result.role, role);
  assert.deepEqual(result.modules, modules);
  assert.deepEqual(result.rules.map((text) => text.replace(/\r\n/gu, "\n")),
    modules.map((file) => readFileSync(path.join(root, "dist", files, file), "utf8").replace(/\r\n/gu, "\n")));
}
for (const invalid of [
  undefined, identity, { ...identity, installed: true, task: "SOU SUPERVISOR" },
  { ...identity, supervisor, dispatch }, { ...identity, autonomous: true, supervisor },
  { ...identity, supervisor: { ...supervisor, runId: "outro" } }, { ...identity, dispatch: supervisor },
  { ...identity, supervisor, repoPath: path.join(root, "test") }, { ...identity, supervisor: null },
]) {
  assert.deepEqual(loadExecutionRole(invalid, root).rules, []);
  assert.equal(resolveExecutionRole(invalid, root).role, null);
}
const product = path.join(root, "dist", files, "route.js");
const dir = mkdtempSync(path.join(tmpdir(), "role-launch-"));
try {
  const metadata = path.join(dir, "launch.json");
  writeFileSync(metadata, JSON.stringify({ ...identity, dispatch }));
  const fd = openSync(metadata, "r");
  try {
    const delivered = spawnSync(process.execPath, [product, "--load"], {
      cwd: root, stdio: ["ignore", "pipe", "pipe", fd], encoding: "utf8", windowsHide: true,
    });
    assert.equal(delivered.status, 0, delivered.stderr || delivered.stdout);
    const selected = JSON.parse(delivered.stdout);
    assert.equal(selected.role, "LOCALWORKER");
    assert.deepEqual(selected.modules, ["shared.md", "worker.md"]);
    assert.equal(selected.rules.length, 2);
  } finally {
    closeSync(fd);
  }
} finally {
  rmSync(dir, { recursive: true });
}
const noLaunch = spawnSync(process.execPath, [product, "--load"], {
  cwd: root, input: JSON.stringify({ ...identity, supervisor }), encoding: "utf8", windowsHide: true,
});
assert.equal(noLaunch.status, 2);
assert.equal(JSON.parse(noLaunch.stdout).role, null);
const manifest = JSON.parse(readFileSync(path.join(root, "src/.ia.rules/distribution/source-manifest.json"), "utf8"));
for (const file of ["shared.md", "supervisor.md", "worker.md", "route.ts"]) {
  assert.ok(manifest.entries.some((item) => item.destination === files + file && item.path === item.destination));
  const source = readFileSync(path.join(root, "src", files, file), "utf8").replace(/\r\n/gu, "\n");
  assert.equal(readFileSync(path.join(root, "dist", files, file), "utf8").replace(/\r\n/gu, "\n"), source);
}
