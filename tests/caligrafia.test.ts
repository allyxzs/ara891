import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  ESTILOS,
  TREINO_DEMO,
  analisarTexto,
  buscarEstilo,
  executarTreino,
  gerarFolhaSvg,
  gerarPautaSvg,
  metricas,
  planoTreino,
  treinoDeJson,
} from "../src/caligrafia.ts";

test("catálogo tem os quatro estilos com ductus", () => {
  assert.deepEqual(
    ESTILOS.map((e) => e.id),
    ["cursiva", "italica", "gotica", "uncial"],
  );
  for (const estilo of ESTILOS) {
    assert.ok(estilo.tracos.length >= 5, estilo.id);
    assert.ok(estilo.anguloGraus >= 30 && estilo.anguloGraus <= 90, estilo.id);
    for (const traco of estilo.tracos) {
      assert.ok(traco.nome && traco.descricao && traco.direcao);
    }
  }
});

test("estilo desconhecido é erro claro", () => {
  assert.throws(() => buscarEstilo("hieroglifo"), /cursiva/);
});

test("métricas escalam com a largura da pena", () => {
  const cursiva = buscarEstilo("cursiva");
  const m1 = metricas(cursiva, 1);
  assert.equal(m1.alturaXMm, 5);
  assert.equal(m1.alturaLinhaMm, 13);
  assert.equal(m1.linhasPorPagina, 19); // 247 / 13
  const m2 = metricas(cursiva, 2);
  assert.equal(m2.alturaXMm, 10);
  assert.equal(m2.alturaLinhaMm, 26);
  assert.ok(m2.linhasPorPagina < m1.linhasPorPagina);
  assert.throws(() => metricas(cursiva, 0.1), /fora do comum/);
  assert.throws(() => metricas(cursiva, 10), /fora do comum/);
});

test("pauta SVG tem linhas, guias e texto-modelo", () => {
  const cursiva = buscarEstilo("cursiva");
  const svg = gerarPautaSvg(cursiva, "A pena desliza", 1, 4);
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("pauta de treino"));
  assert.ok(svg.includes("A pena desliza"));
  assert.ok(svg.includes("inclinação de 55°"));
  // linhas de base: uma por linha de pauta
  assert.equal(svg.split('stroke="#5b7fa6"').length - 1, 4);
  // texto com caracteres especiais é escapado
  const escapada = gerarPautaSvg(cursiva, "pão & <tinta>", 1, 2);
  assert.ok(escapada.includes("pão &amp; &lt;tinta&gt;"));
});

test("folha de prática é A4 com as linhas que cabem", () => {
  const gotica = buscarEstilo("gotica");
  const folha = gerarFolhaSvg(gotica, "textura", 1.5);
  assert.ok(folha.includes('width="210mm"'));
  assert.ok(folha.includes('height="297mm"'));
  assert.ok(folha.includes("Folha de prática — Gótica textura"));
  const m = metricas(gotica, 1.5);
  assert.ok(folha.includes(`${m.linhasPorPagina} linhas nesta página`));
});

test("plano de treino gira traços e grupos de letras", () => {
  const cursiva = buscarEstilo("cursiva");
  const plano = planoTreino(cursiva, 20, 7);
  assert.equal(plano.sessoes.length, 7);
  assert.equal(plano.totalMinutos, 140);
  assert.equal(plano.paginasEstimadas, 12); // ceil(140/12)
  assert.equal(plano.sessoes[0].traco, cursiva.tracos[0].nome);
  assert.notEqual(plano.sessoes[0].grupo, plano.sessoes[1].grupo);
  assert.throws(() => planoTreino(cursiva, 1, 7), /fora do comum/);
  assert.throws(() => planoTreino(cursiva, 20, 0), /fora do comum/);
});

test("análise do texto conta letras e cobertura", () => {
  const a = analisarTexto("A pena desliza e a letra nasce");
  assert.equal(a.totalLetras, 24);
  assert.equal(a.maisFrequente, "a");
  assert.ok(a.coberturaAlfabetoPct > 40);
  assert.ok(a.letrasUnicas.includes("ç") === false);
  const vazia = analisarTexto("123 ...");
  assert.equal(vazia.totalLetras, 0);
});

test("treino do exemplo bate com a demo", () => {
  const fonte = readFileSync(
    new URL("../exemplo/treino-demo.json", import.meta.url),
    "utf-8",
  );
  const treino = treinoDeJson(JSON.parse(fonte));
  assert.deepEqual(treino, TREINO_DEMO);
  const resultado = executarTreino(treino);
  assert.equal(resultado.nome, "Cursiva clássica");
  assert.equal(resultado.plano.sessoes.length, 7);
});

test("treino inválido é rejeitado na leitura", () => {
  assert.throws(() => treinoDeJson({ estilo: "cuneiforme" }), /desconhecido/);
  assert.throws(() => treinoDeJson("nada"), /objeto JSON/);
});
