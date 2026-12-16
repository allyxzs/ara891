// demo.ts — demonstração determinística e offline do ARA 891.

import { ESTILOS, TREINO_DEMO, executarTreino } from "./caligrafia.ts";
import type { ResultadoTreino } from "./caligrafia.ts";

export function relatorioResultado(r: ResultadoTreino): string {
  const linhas: string[] = [];
  linhas.push(`${r.nome} — texto de prática: “${r.texto}”`);
  linhas.push(
    `Pena de ${r.metricas.larguraPenaMm} mm · altura-x de ${r.metricas.alturaXMm} mm · ` +
      `linha de ${r.metricas.alturaLinhaMm} mm · ${r.metricas.linhasPorPagina} linhas por página A4`,
  );
  linhas.push(
    `Texto: ${r.analise.totalLetras} letras, ${r.analise.letrasUnicas.length} diferentes ` +
      `(${r.analise.coberturaAlfabetoPct}% do alfabeto), a mais frequente é “${r.analise.maisFrequente}”`,
  );
  linhas.push("Ductus do estilo:");
  for (const traco of r.tracos) {
    linhas.push(`  ${traco.nome} — ${traco.descricao} (${traco.direcao})`);
  }
  linhas.push(
    `Plano: ${r.plano.sessoes.length} dias, ${r.plano.totalMinutos} minutos no total, ` +
      `~${r.plano.paginasEstimadas} páginas de pauta`,
  );
  for (const sessao of r.plano.sessoes) {
    linhas.push(
      `  dia ${sessao.dia}: ${sessao.traco} + ${sessao.grupo} (${sessao.letras}) — ${sessao.minutos} min`,
    );
  }
  return linhas.join("\n") + "\n";
}

export function relatorioDemo(): string {
  const resultado = executarTreino(TREINO_DEMO);
  let saida = "ARA 891 · Caligrafia — demo determinística\n";
  saida += relatorioResultado(resultado);
  saida += "Estilos da escrivaninha:\n";
  for (const estilo of ESTILOS) {
    saida +=
      `  ${estilo.id.padEnd(9)} ${estilo.nome} · inclinação de ${estilo.anguloGraus}° · ` +
      `altura-x de ${estilo.alturaX} penas · ${estilo.tracos.length} traços fundamentais\n`;
  }
  return saida;
}
