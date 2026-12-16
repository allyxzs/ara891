import assert from "node:assert/strict";
import test from "node:test";
import type { AddressInfo } from "node:net";
import { criarServidor } from "../src/servidor.ts";

async function comServidor(fn: (base: string) => Promise<void>): Promise<void> {
  const servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const porta = (servidor.address() as AddressInfo).port;
  try {
    await fn(`http://127.0.0.1:${porta}`);
  } finally {
    servidor.close();
  }
}

test("health, demo, treino e página", async () => {
  await comServidor(async (base) => {
    const health = await (await fetch(`${base}/api/health`)).json() as Record<string, unknown>;
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara891");
    assert.equal(health.porta, 8910);

    const demo = await (await fetch(`${base}/api/demo`)).json() as {
      resultado: { nome: string; pautaSvg: string };
      estilos: unknown[];
    };
    assert.equal(demo.resultado.nome, "Cursiva clássica");
    assert.ok(demo.resultado.pautaSvg.startsWith("<svg"));
    assert.equal(demo.estilos.length, 4);

    const resposta = await fetch(`${base}/api/treino`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        estilo: "gotica",
        texto: "textura medieval",
        larguraPenaMm: 2,
        minutosPorDia: 15,
        dias: 5,
      }),
    });
    assert.equal(resposta.status, 200);
    const treino = await resposta.json() as {
      nome: string;
      metricas: { alturaXMm: number };
      plano: { sessoes: unknown[] };
    };
    assert.equal(treino.nome, "Gótica textura");
    assert.equal(treino.metricas.alturaXMm, 12); // 6 penas × 2 mm
    assert.equal(treino.plano.sessoes.length, 5);

    const invalido = await fetch(`${base}/api/treino`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ estilo: "cuneiforme" }),
    });
    assert.equal(invalido.status, 400);

    const pagina = await (await fetch(`${base}/`)).text();
    assert.ok(pagina.includes("Escrivaninha"));
    assert.ok(pagina.includes("tinteiro"));
    assert.ok(pagina.includes("pena"));

    const nada = await fetch(`${base}/nada`);
    assert.equal(nada.status, 404);
  });
});
