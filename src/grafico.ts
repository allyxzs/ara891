// grafico.ts — proporções de cada estilo em larguras de pena,
// geradas pelo próprio código, determinísticas byte a byte.

import { ESTILOS, escaparXml } from "./caligrafia.ts";

export function gerarGrafico(): string {
  const largura = 860;
  const altura = 470;
  const x0 = 210;
  const maior = Math.max(...ESTILOS.map((e) => e.alturaX + e.ascendente + e.descendente));
  const escala = 520 / maior;
  const partes: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">`,
    `<rect width="${largura}" height="${altura}" fill="#f7f1e3"/>`,
    `<text x="48" y="46" font-family="Georgia,serif" font-size="22" fill="#3a2c1c">ARA 891 · Caligrafia — proporções dos estilos</text>`,
    `<text x="48" y="72" font-family="Georgia,serif" font-size="14" fill="#8a7355">em larguras de pena: ascendente (claro), altura-x (tinta) e descendente (cinza)</text>`,
  ];
  ESTILOS.forEach((estilo, i) => {
    const y = 118 + i * 82;
    const wAsc = estilo.ascendente * escala;
    const wX = estilo.alturaX * escala;
    const wDesc = estilo.descendente * escala;
    partes.push(
      `<text x="48" y="${y + 4}" font-family="Georgia,serif" font-size="16" fill="#3a2c1c">${escaparXml(estilo.nome)}</text>`,
      `<text x="48" y="${y + 24}" font-family="Georgia,serif" font-size="12.5" fill="#8a7355">inclinação de ${estilo.anguloGraus}°</text>`,
      `<rect x="${x0}" y="${y - 18}" width="${wAsc.toFixed(1)}" height="30" fill="#c9b18a"/>`,
      `<rect x="${(x0 + wAsc).toFixed(1)}" y="${y - 18}" width="${wX.toFixed(1)}" height="30" fill="#3a2c1c"/>`,
      `<rect x="${(x0 + wAsc + wX).toFixed(1)}" y="${y - 18}" width="${wDesc.toFixed(1)}" height="30" fill="#9a8a72"/>`,
      `<text x="${(x0 + wAsc / 2).toFixed(1)}" y="${y + 3}" font-family="monospace" font-size="14" text-anchor="middle" fill="#3a2c1c">${estilo.ascendente}</text>`,
      `<text x="${(x0 + wAsc + wX / 2).toFixed(1)}" y="${y + 3}" font-family="monospace" font-size="14" text-anchor="middle" fill="#f7f1e3">${estilo.alturaX}</text>`,
      `<text x="${(x0 + wAsc + wX + wDesc / 2).toFixed(1)}" y="${y + 3}" font-family="monospace" font-size="14" text-anchor="middle" fill="#fffdf4">${estilo.descendente}</text>`,
      `<text x="${(x0 + wAsc + wX + wDesc + 12).toFixed(1)}" y="${y + 3}" font-family="Georgia,serif" font-size="13" fill="#6b543a">linha de ${estilo.ascendente + estilo.alturaX + estilo.descendente} penas</text>`,
    );
  });
  partes.push(
    `<text x="48" y="442" font-family="Georgia,serif" font-size="13" fill="#8a7355">com pena de 1 mm, a altura-x da cursiva é de 5 mm; troque a pena e a pauta inteira acompanha</text>`,
    "</svg>",
    "",
  );
  return partes.join("\n");
}
