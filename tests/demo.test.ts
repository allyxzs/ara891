import assert from "node:assert/strict";
import test from "node:test";
import { relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";
import { ESTILOS } from "../src/caligrafia.ts";

test("demo é determinística e cita o plano", () => {
  assert.equal(relatorioDemo(), relatorioDemo());
  const demo = relatorioDemo();
  assert.ok(demo.includes("Cursiva clássica"));
  assert.ok(demo.includes("altura-x de 5 mm"));
  assert.ok(demo.includes("dia 7"));
  for (const estilo of ESTILOS) {
    assert.ok(demo.includes(estilo.nome), estilo.nome);
  }
});

test("gráfico é determinístico e mostra as proporções", () => {
  const grafico = gerarGrafico();
  assert.equal(grafico, gerarGrafico());
  assert.ok(grafico.startsWith("<svg"));
  for (const estilo of ESTILOS) {
    assert.ok(grafico.includes(estilo.nome), estilo.nome);
  }
  assert.ok(grafico.includes("linha de 13 penas")); // cursiva 4+5+4
});
