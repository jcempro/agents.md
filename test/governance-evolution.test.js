const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");

const units = require("../.ia.rules/core/runtime/scripts/unit-manager");
const todo = require("../.ia.rules/core/runtime/scripts/todo-intake");
const longRun = require("../.ia.rules/core/runtime/scripts/long-running");
const visual = require("../.ia.rules/core/runtime/scripts/visual-evidence");

const root = path.resolve(__dirname, "..");

async function main() {
  assert.equal(units.loadCatalog(root).units.length, 4);
  assert.deepEqual(units.discoverUnits("executar TODO.ia.md", root).map((unit) => unit.id), ["governed-state"]);
  assert.deepEqual(units.discoverUnits("auditar custo contextual", root).map((unit) => unit.id), ["context-cost-audit"]);
  assert.deepEqual(units.discoverUnits("contar tokens de um arquivo", root).map((unit) => unit.id), []);
  assert.deepEqual(units.discoverUnits("lista informal", root), []);
  const inventory = units.inventoryMechanisms(root);
  assert.equal(inventory.entries.length, inventory.decisions.maintainScripts + inventory.decisions.maintainScenarios);
  assert.ok(inventory.decisions.maintainScripts > 20);
  assert.ok(inventory.decisions.maintainScenarios > 10);
  assert.ok(inventory.entries.every((entry) => ["manter-script", "manter-cenario"].includes(entry.classification)));

  const consumer = fs.mkdtempSync(path.join(os.tmpdir(), "agents-units-"));
  try {
    fs.cpSync(path.join(root, "dist", ".ia.rules"), path.join(consumer, ".ia.rules"), { recursive: true });
    const first = units.applyInstallation(consumer, "governed-state", "codex");
    assert.ok(first.files.some((file) => file.action === "create"));
    const second = units.applyInstallation(consumer, "governed-state", "codex");
    assert.ok(second.files.every((file) => file.action === "unchanged"));
    const removed = units.removeInstallation(consumer, "governed-state", "codex");
    assert.ok(removed.removed.includes(".agents/skills/governed-state/SKILL.md"));
    const contextAudit = units.applyInstallation(consumer, "context-cost-audit", "codex");
    assert.ok(contextAudit.files.some((file) => file.target.endsWith("context-cost-audit/scripts/context_cost_audit.py")));
    assert.ok(units.applyInstallation(consumer, "context-cost-audit", "codex").files.every((file) => file.action === "unchanged"));
    assert.ok(units.removeInstallation(consumer, "context-cost-audit", "codex").removed.some((file) => file.endsWith("experiment-contract.md")));

    const conflict = path.join(consumer, ".codex", "agents", "validation-audit.toml");
    fs.mkdirSync(path.dirname(conflict), { recursive: true });
    fs.writeFileSync(conflict, "unmanaged=true\n", "utf8");
    assert.throws(() => units.applyInstallation(consumer, "validation-audit", "codex"), /UNIT_DESTINO_NAO_GERENCIADO/u);
    assert.equal(fs.readFileSync(conflict, "utf8"), "unmanaged=true\n");
    const lock = path.join(consumer, ".ia.rules", "state", "locks", "units.lock");
    fs.mkdirSync(path.dirname(lock), { recursive: true });
    fs.writeFileSync(lock, "held\n", "utf8");
    assert.throws(() => units.applyInstallation(consumer, "visual-evidence", "codex"), /UNIT_LOCK_OCUPADO/u);
    fs.rmSync(lock);
  } finally { fs.rmSync(consumer, { recursive: true, force: true }); }

  const todoRoot = fs.mkdtempSync(path.join(os.tmpdir(), "agents-state-"));
  try {
    fs.mkdirSync(path.join(todoRoot, ".ia.rules"), { recursive: true });
    const governance = fs.readFileSync(path.join(root, "TODO.ia.md"), "utf8").split("\n# TO-DOs")[0];
    const sourceTodo = governance + "\n# TO-DOs\n\n⬜ Evoluir a governança de teste\n";
    fs.writeFileSync(path.join(todoRoot, "TODO.ia.md"), sourceTodo);
    fs.writeFileSync(path.join(todoRoot, ".ia.rules", "continue.ia"), "FT-001|status=pendente\n");
    const parsed = todo.parseGovernedTodo(sourceTodo);
    assert.ok(parsed.roots.some((item) => item.text.startsWith("Evoluir a governança")));
    const migrated = todo.migrateCanonicalState(todoRoot);
    assert.equal(migrated.code, "STATE_MIGRATED");
    assert.equal(fs.existsSync(path.join(todoRoot, ".ia.rules", "state", "TODO.ia.md")), false);
    assert.equal(todo.migrateCanonicalState(todoRoot).baseline.governanceHash, parsed.governanceHash);
    assert.equal(todo.inspectTodoIa(todoRoot).status, "ok");
    const task = parsed.roots.find((item) => item.text.startsWith("Evoluir a governança")).text;
    assert.throws(() => todo.transitionTodoRoot(todoRoot, task, "⏳"), /TODO_IMPLEMENTACAO_NAO_AUTORIZADA/u);
    todo.transitionTodoRoot(todoRoot, task, "⏳", { authorization: "human", normativeFtConcluded: true });
    todo.transitionTodoRoot(todoRoot, task, "✅");
    assert.throws(() => todo.transitionTodoRoot(todoRoot, task, null, { approvedHuman: true }), /TODO_REMOCAO_SEM_APROVACAO/u);
    todo.recordMemoryResult(todoRoot, { command: "node fixture", projectHash: "abc", timestamp: "2026-09-12T00:00:00Z", exitCode: 0 });
    assert.match(fs.readFileSync(path.join(todoRoot, ".ia.rules", "state", "memory.md"), "utf8"), /agents-env-v1|environment/u);
    const refusedDir = path.join(todoRoot, ".ia.rules", "state", "decisions", "refused");
    fs.mkdirSync(refusedDir, { recursive: true });
    fs.writeFileSync(path.join(refusedDir, "index.json"), `${JSON.stringify({ entries: [{ relatedArtifacts: [".ia.rules/continue.ia#FT-001"] }] }, null, 2)}\n`);
    todo.concludeFeatureState(todoRoot, ["FT-001"], { authorization: "human" });
    const concludedState = fs.readFileSync(path.join(todoRoot, ".ia.rules", "continue.ia"), "utf8");
    assert.match(concludedState, /FT-001\|status=concluida\|[^\r\n]*autorizacao=humana\|[^\r\n]*validacao=pendente_desenvolvedor/u);
    assert.doesNotMatch(concludedState, /\[pendente\]/u);
    assert.match(concludedState, /historico=\.ia\.rules\/state\/history\/FT-001\.ia\|sha256=[a-f0-9]{64}/u);
    const historyPath = path.join(todoRoot, ".ia.rules", "state", "history", "FT-001.ia");
    const historyBefore = fs.readFileSync(historyPath, "utf8");
    assert.throws(() => todo.reconcileFeatureState(todoRoot, { validated: ["FT-001"] }, { authorization: "human" }), /FT_VALIDACAO_DESENVOLVEDOR_AUSENTE/u);
    const archived = todo.reconcileFeatureState(todoRoot, { validated: ["FT-001"] }, { authorization: "human", validatedBy: "developer" });
    assert.equal(archived.code, "FT_STATE_RECONCILED");
    assert.doesNotMatch(fs.readFileSync(path.join(todoRoot, ".ia.rules", "continue.ia"), "utf8"), /^FT-001\|/mu);
    assert.equal(fs.readFileSync(historyPath, "utf8"), historyBefore);
    assert.deepEqual(todo.reconcileFeatureState(todoRoot, { validated: ["FT-001"] }, { authorization: "human", validatedBy: "developer" }).unchanged, ["FT-001"]);
    assert.match(fs.readFileSync(path.join(todoRoot, ".ia.rules", "state", "FT.implementados.md"), "utf8"), /FT-001.*estado: validada.*history\/FT-001\.ia/u);
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(refusedDir, "index.json"), "utf8")).entries[0].relatedArtifacts, [".ia.rules/state/history/FT-001.ia#FT-001"]);

    fs.writeFileSync(path.join(todoRoot, ".ia.rules", "continue.ia"), "FT-002|nome=Ativa|status=em_andamento\n", "utf8");
    assert.throws(() => todo.reconcileFeatureState(todoRoot, { pendingValidation: ["FT-002"] }, { authorization: "human" }), /FT_NAO_CONCLUIDA:FT-002/u);

    fs.writeFileSync(path.join(todoRoot, ".ia.rules", "continue.ia"), "FT-003|nome=Duplicada|status=concluida\nresultado=primeiro\n\nFT-003|nome=Duplicada|status=concluida\nresultado=segundo\n", "utf8");
    todo.reconcileFeatureState(todoRoot, { validated: ["FT-003"] }, { authorization: "human", validatedBy: "developer" });
    const duplicateHistory = fs.readFileSync(path.join(todoRoot, ".ia.rules", "state", "history", "FT-003.ia"), "utf8");
    assert.match(duplicateHistory, /resultado=primeiro[\s\S]*resultado=segundo/u);

    fs.writeFileSync(path.join(todoRoot, ".ia.rules", "continue.ia"), "FT-004|nome=Colisão|status=concluida\nresultado=íntegro\n", "utf8");
    fs.writeFileSync(path.join(todoRoot, ".ia.rules", "state", "history", "FT-004.ia"), "divergente\n", "utf8");
    assert.throws(() => todo.reconcileFeatureState(todoRoot, { validated: ["FT-004"] }, { authorization: "human", validatedBy: "developer" }), /FT_HISTORICO_COLISAO:FT-004/u);
    assert.match(fs.readFileSync(path.join(todoRoot, ".ia.rules", "continue.ia"), "utf8"), /^FT-004\|/mu);
  } finally { fs.rmSync(todoRoot, { recursive: true, force: true }); }

  assert.equal(longRun.deriveTimeout([100, 200, 300], { minimumMs: 1, maximumMs: 1000 }), 450);
  assert.deepEqual([0, 1, 2, 3].map((attempt) => longRun.boundedBackoff(attempt, { initialMs: 250, maximumMs: 1000, maximumAttempts: 3 })), [250, 500, 1000, null]);
  const longRoot = fs.mkdtempSync(path.join(os.tmpdir(), "agents-long-"));
  try {
    const statePath = path.join(longRoot, "state.json");
    const success = await longRun.runLongProcess(process.execPath, ["-e", "process.exit(0)"], { statePath, timeoutMs: 5000 });
    assert.equal(success.status, "completed");
    const reused = await longRun.resumeLongProcess(process.execPath, ["-e", "process.exit(0)"], { statePath, timeoutMs: 5000 });
    assert.equal(reused.reused, true);
    await assert.rejects(longRun.runLongProcess(process.execPath, ["-e", "setTimeout(()=>{},5000)"], { timeoutMs: 50 }), (error) => error.result.status === "timed_out");
    const controller = new AbortController();
    const cancelled = longRun.runLongProcess(process.execPath, ["-e", "setTimeout(()=>{},5000)"], { timeoutMs: 5000, signal: controller.signal });
    controller.abort();
    await assert.rejects(cancelled, (error) => error.result.status === "cancelled");
    await assert.rejects(longRun.runLongProcess(process.execPath, ["-e", "process.exit(7)"], { timeoutMs: 5000 }), (error) => error.result.status === "failed" && error.result.exitCode === 7);
    longRun.writeState(statePath, { schema: "agents-long-run/v1", command: process.execPath, args: ["-e", "process.exit(0)"], status: "running", pid: 2147483647 });
    const orphaned = await longRun.resumeLongProcess(process.execPath, ["-e", "process.exit(0)"], { statePath, timeoutMs: 5000 });
    assert.equal(orphaned.previousStatus, "orphaned");
  } finally { fs.rmSync(longRoot, { recursive: true, force: true }); }

  const fixtures = path.join(root, "test", "fixtures", "visual");
  const before = Buffer.from(fs.readFileSync(path.join(fixtures, "before.ppm.b64"), "utf8").trim(), "base64");
  const after = Buffer.from(fs.readFileSync(path.join(fixtures, "after.ppm.b64"), "utf8").trim(), "base64");
  assert.deepEqual(visual.imageDimensions(before), { format: "ppm", width: 2, height: 2 });
  assert.deepEqual(visual.imageDimensions(visual.cropPpm(before, { x: 1, y: 1, width: 1, height: 1 })), { format: "ppm", width: 1, height: 1 });
  assert.deepEqual(visual.diffPpm(before, after).region, { x: 1, y: 1, width: 1, height: 1 });
  assert.ok(visual.contrastRatio("#000000", "#ffffff") > 20);
  assert.equal(visual.auditFluidUnits(fs.readFileSync(path.join(fixtures, "responsive.css"), "utf8")).findings.length, 1);
  assert.equal(visual.auditFluidUnits("width: 1px; /* agents-fluid-exception: border */").findings.length, 0);
  const pdf = fs.readFileSync(path.join(fixtures, "sample.pdf"));
  assert.deepEqual(visual.inspectPdf(pdf), { format: "pdf", pages: 1, boxes: [{ widthPt: 612, heightPt: 792 }] });
  assert.equal(visual.validateLedger([{ artifact: "a.ppm", region: "1,1,1,1", observation: "delta", rule: "ref", expected: "igual", criterion: "0", before: "a", after: "b" }]).code, "LEDGER_OK");
  assert.equal(visual.validateVisualMatrix([{ width: 1280, height: 720, zoom: 1, density: 1, theme: "light", font: "system", content: "fixture" }]).code, "VISUAL_MATRIX_OK");
  const rendered = path.join(os.tmpdir(), `agents-render-${process.pid}.pdf`);
  visual.runOptionalRenderer(process.execPath, [path.join(fixtures, "render-fixture.js"), path.join(fixtures, "sample.pdf"), rendered]);
  assert.deepEqual(visual.inspectAsset(rendered), { format: "pdf", pages: 1, boxes: [{ widthPt: 612, heightPt: 792 }] });
  fs.rmSync(rendered, { force: true });

  console.log("governance-evolution.test.js: OK");
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
