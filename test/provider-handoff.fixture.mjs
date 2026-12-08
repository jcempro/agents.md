import assert from "node:assert/strict";
import { createServer } from "node:http";
import { randomUUID, randomBytes } from "node:crypto";
import { copyFile, cp, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

/** Exercita o Stop e o formatador oficiais, com recibos sintéticos e um monitor HTTP em loopback. */
export async function verifyProviderHandoff(provider) {
  const dir = await mkdtemp(path.join(tmpdir(), "agents-handoff-"));
  const job = randomUUID(), thread = randomUUID(), turn = randomUUID();
  const token = randomBytes(32).toString("hex");
  const monitor = createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    res.writeHead(url.pathname === "/job/" + job && url.searchParams.get("token") === token ? 200 : 404,
      { "content-type": "text/html" });
    res.end("fixture");
  });
  try {
    for (const name of ["handoff", "job-store", "monitor", "monitor-page", "job-control", "supervisor-review"]) {
      await copyFile(path.join(provider, name + ".mjs"), path.join(dir, name + ".mjs"));
    }
    await cp(path.join(provider, "node_modules", "zod"), path.join(dir, "node_modules", "zod"), { recursive: true, dereference: true });
    const { handoffNotice, checkStop } = await import(pathToFileURL(path.join(dir, "handoff.mjs")));
    await new Promise((resolve, reject) => monitor.once("error", reject).listen(0, "127.0.0.1", resolve));
    const descriptor = { port: monitor.address().port, token };
    const data = async (file, payload) => {
      const target = path.join(dir, file);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, JSON.stringify(payload));
    };
    const context = { previous: { action: "Conferir a fila", result: "Dois itens encontrados", status: "Concluída", remaining: ["Validar os itens"] },
      goal: "Publicar a correção", objective: "Verificar a migração", action: "Executar a regressão",
      unit_pending: ["Revisar a saída"], global_pending: ["Publicar", "Verificar a adoção"] };
    const dispatch = { job_id: job, status: "RUNNING" };
    await data("monitor.json", descriptor);
    await data("handoffs/" + thread + ".json", { job_id: job, turn_id: turn });
    await data("jobs/" + job + "/dispatch.json", dispatch);
    await data("jobs/" + job + "/state.json", dispatch);
    const request = { thread_id: thread, repoPath: dir, continuity: { originTurnId: turn }, handoff: context };
    await data("jobs/" + job + "/request.json", request);
    const event = { hook_event_name: "Stop", session_id: thread, turn_id: turn, cwd: dir };
    const check = (message) => checkStop({ ...event, last_assistant_message: message });
    const full = handoffNotice(context, job, descriptor).final_message;
    for (const fact of [job, ...Object.values(context.previous).flat(), context.goal, context.objective,
      context.action, ...context.unit_pending, ...context.global_pending]) assert.ok(full.includes(fact));
    assert.deepEqual(await check(full), {});
    for (const incomplete of [full.replace(/\[Monitorar este job\]\([^\n]+$/mu, ""), full.slice(full.indexOf("**Novo repasse**")),
      full.replace("Verificar a adoção", "Etapas restantes"), full.replace(job, randomUUID())]) {
      assert.notEqual(incomplete, full);
      assert.equal((await check(incomplete)).decision, "block");
    }
    request.handoff = { ...context, previous: null };
    await data("jobs/" + job + "/request.json", request);
    const first = handoffNotice(request.handoff, job, descriptor).final_message;
    assert.match(first, /Primeiro repasse, sem retomada anterior/u);
    assert.deepEqual(await check(first), {});
    await data("monitor.json", { ...descriptor, token: randomBytes(32).toString("hex") });
    await assert.rejects(check(first), /indisponível/u);
  } finally {
    if (monitor.listening) await new Promise((resolve) => monitor.close(resolve));
    await rm(dir, { recursive: true, force: true });
  }
}
