import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { closeSync, mkdtempSync, openSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import router from "../dist/.ia.rules/resources/execution-role/route.js";
import operations from "../dist/.ia.rules/resources/execution-role/operations.js";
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
for (const file of ["shared.md", "supervisor.md", "worker.md", "route.ts", "operations.ts"]) {
  assert.ok(manifest.entries.some((item) => item.destination === files + file && item.path === item.destination));
  const source = readFileSync(path.join(root, "src", files, file), "utf8").replace(/\r\n/gu, "\n");
  assert.equal(readFileSync(path.join(root, "dist", files, file), "utf8").replace(/\r\n/gu, "\n"), source);
}

// Oracle indépendant: matérialisation littérale ordonnée des champs de delegation-policy.mts v1.
const repoPath = process.platform === "win32" ? path.resolve(root).toLowerCase() : path.resolve(root);
const request = { repoPath: root, task: "ação", thread_id: threadId, provided_evidence: {content: " x ", source: " y "},
  maintenance_supervision: { version: 1, criticality: 4, scope_sha256: "anterior" },
  response_contract: {version: 1}, authorized_commands: [{id: "check"}] };
const oracle = { assessment: {criticality: 4, version: 1}, authorized_commands: [{id: "check", mode: "write", network: false, repeatable: false}],
  command_sequence: [], commit_policy: "worker", expect_changes: false, mode: "read-only", provided_evidence: {content: "x", source: "y"},
  repoPath, required_change_paths: [], required_command_ids: [], required_read_paths: [], response_contract: {version: 1}, task: "ação", thread_id: threadId };
const digest = createHash("sha256").update(JSON.stringify(oracle)).digest("hex");
assert.equal(operations.scopeHash(request), digest);
assert.notEqual(operations.scopeHash({...request, mode: "write"}), digest);
assert.throws(() => operations.scopeHash({...request, provided_evidence: {}}));
const hashed = spawnSync(process.execPath, [path.join(root, "dist", files, "operations.js"), "--hash-base64",
  Buffer.from(JSON.stringify(request)).toString("base64")], {encoding:"utf8"});
assert.equal(hashed.status, 0, hashed.stderr);
assert.equal(hashed.stdout.trim(), digest);

const receipt = Object.freeze({status:"COMPLETED", revision: 3});
const calls = [];
const host = { ownsJob: (thread, job) => thread === threadId && job === jobId,
  authorize(context) {
    if (context.name === "local_delete") return undefined;
    return () => { calls.push(context); return receipt; };
  } };
const sup = {...identity, supervisor}, worker = {...identity, dispatch};
const call = (launch, name, args) => operations.invokeOperation(launch, root, host, name, args);
assert.equal(call(sup, "local_analyze", request), receipt);
assert.equal(calls[0].args, request);
assert.equal(call(sup, "local_review", {job_id:jobId, reviewer_thread_id:threadId, reviewer_repo_path:root}), receipt);
assert.equal(call(worker, "read_file", {path:"AGENTS.md"}), receipt);
assert.equal(calls.at(-1).jobId, jobId);
for (const [launch, name, args] of [
  [worker, "local_review", {}], [sup, "read_file", {}], [{...identity, autonomous:true}, "local_monitor", {}],
  [sup, "local_status", {job_id:threadId}], [sup, "local_delete", {job_id:jobId}],
  [sup, "local_analyze", {...request, thread_id:jobId}], [sup, "local_analyze", {...request,repoPath:tmpdir()}],
]) assert.throws(() => call(launch, name, args));
assert.equal(calls.length, 3);

// Transporte de teste sem servidor: o processo filho somente devolve argv e o path de destino.
const fixture = mkdtempSync(path.join(tmpdir(), "role-bridge-"));
try {
  writeFileSync(path.join(fixture, "server.mjs"), "throw Error('servidor inerte');");
  writeFileSync(path.join(fixture, "mcp-call.mjs"), [
    "const [name, payload] = process.argv.slice(2);",
    "if (name === 'local_review') process.exit(3);",
    "console.log(JSON.stringify([name,JSON.parse(Buffer.from(payload,'base64')),process.env.LOCAL_WORKER_BRIDGE_SERVER]));",
  ].join("\n"));
  const bridge = operations.createBridgeHost({installRoot:fixture, allow:()=>true, ownsJob:host.ownsJob});
  const invoke = (name,args) => operations.invokeOperation(sup,root,bridge,name,args);
  const content = {...request, task:"acentuação e caracteres de shell & $ |"};
  const [name, received, server] = JSON.parse(await invoke("local_analyze",content));
  assert.equal(name, "local_analyze");
  assert.deepEqual(received, content);
  assert.equal(path.basename(server), "server.mjs");
  assert.throws(() => invoke("local_delete",{job_id:jobId}));
  assert.throws(() => invoke("local_analyze",{...request, task:"x".repeat(262144)}));
  const denied = operations.createBridgeHost({installRoot:fixture, allow:()=>false, ownsJob:host.ownsJob});
  assert.throws(() => operations.invokeOperation(sup,root,denied,"local_monitor",{}));
  await assert.rejects(invoke("local_review",{job_id:jobId,reviewer_repo_path:root,reviewer_thread_id:threadId,
    receipt_token:"credencial-de-teste"}), error => error.message.includes("Falha da ponte") &&
    !error.message.includes("credencial-de-teste"));
} finally {
  rmSync(fixture,{recursive:true});
}

// O host entrega a obrigação somente ao Supervisor. O provedor conserva a verificação técnica.
const supervisorRules = loadExecutionRole({ ...identity, supervisor }, root).rules.at(-1);
const handoffRule = supervisorRules.split("**N7C.**")[0];
for (const term of ["handoff.final_message", "mesmo job_id, raiz, conversa e turno", "monitor_url",
  "monitor_index_url", "Retomada anterior", "ação, resultado comprovado, estado e saldo", "primeiro repasse sem retomada",
  "Novo repasse", "objetivo global, objetivo imediato, ação delegada", "pendências da unidade e até a conclusão definitiva",
  "impedem aceitar o repasse", "jamais fabrique link", "repita o despacho", "N7C", "FAILED", "COMPLETED"]) {
  assert.ok(handoffRule.includes(term), "Contrato ausente do módulo entregue: " + term);
}
// A ponte conserva o estado e o vínculo do recibo, inclusive na promoção do mesmo job.
for (const [operation, state, args] of [
  ["local_analyze", "QUEUED", request],
  ["local_status", "RUNNING", { job_id: jobId }],
  ["local_analyze", "RUNNING", request],
]) {
  const expected = Object.freeze({ status: state, job_id: jobId, thread_id: threadId });
  const provider = { ownsJob: host.ownsJob, authorize: () => () => expected };
  assert.equal(operations.invokeOperation(sup, root, provider, operation, args), expected);
}
assert.doesNotMatch(handoffRule, /Só recibo RUNNING comprova despacho/u);
for (const term of ["aceite durável sem início", "ordem de aceite de cada chat", "pendências podem mudar de posição",
  "pedidos próprios ainda pendentes", "cancelamento antes de substituir", "Falha ou alteração parcial bloqueia",
  "arquivos, estado, efeitos e pré-condições", "Uma pausa U6C não autoriza retomada por promoção"]) {
  assert.ok(handoffRule.includes(term), "Contrato de fila ausente: " + term);
}
if (process.env.AGENTS_TEST_HANDOFF_PROVIDER) {
  const { verifyProviderHandoff } = await import("./provider-handoff.fixture.mjs");
  await verifyProviderHandoff(process.env.AGENTS_TEST_HANDOFF_PROVIDER);
}
