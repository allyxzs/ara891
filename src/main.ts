// main.ts — CLI do ARA 891 Caligrafia.
//
//   bin/ara891 demo                     demonstração determinística
//   bin/ara891 serve [--porta N]        escrivaninha em http://127.0.0.1:8910
//   bin/ara891 grafico [arquivo]        proporções dos estilos em SVG
//   bin/ara891 estilos                  catálogo de estilos e ductus
//   bin/ara891 pauta [treino.json] [--svg pauta.svg]
//   bin/ara891 folha [treino.json] [--svg folha.svg]   folha A4 imprimível
//   bin/ara891 plano [treino.json]      plano de treino dia a dia
//   bin/ara891 --help / --version
//
// Sem arquivo, pauta/folha/plano usam o treino fictício da demo.
// Tudo local: nenhum byte sai desta máquina.

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import {
  ESTILOS,
  TREINO_DEMO,
  buscarEstilo,
  executarTreino,
  gerarFolhaSvg,
  gerarPautaSvg,
  treinoDeJson,
} from "./caligrafia.ts";
import type { Treino } from "./caligrafia.ts";
import { relatorioDemo, relatorioResultado } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO } from "./servidor.ts";

export const VERSAO = "1.0.0";

const AJUDA = `ARA 891 · Caligrafia ${VERSAO}
Pena, tinta e pauta — devagar é o atalho.

Estilos com ductus (cursiva, itálica, gótica, uncial), pauta de treino
em SVG calculada pela largura da pena, folha de prática A4 imprimível
e plano de treino dia a dia. TypeScript no Node 22+, zero dependências,
100% local.

Uso:
  ./bin/ara891 demo                   demonstração com a cursiva
  ./bin/ara891 serve                  escrivaninha em http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara891 serve --porta 8910
  ./bin/ara891 estilos                catálogo de estilos e traços
  ./bin/ara891 pauta                  pauta SVG da demo (imprime)
  ./bin/ara891 pauta treino.json --svg pauta.svg
  ./bin/ara891 folha treino.json --svg folha.svg   folha A4 imprimível
  ./bin/ara891 plano treino.json      plano de treino dia a dia
  ./bin/ara891 grafico                imprime o SVG das proporções
  ./bin/ara891 grafico arq.svg        grava o gráfico em arq.svg
  ./bin/ara891 help                   esta ajuda

Sem arquivo, pauta/folha/plano usam a demo.
Formato do treino: veja exemplo/treino-demo.json.
`;

function carregarTreino(args: string[]): Treino {
  const arquivo = args.find((a) => !a.startsWith("--") && a.endsWith(".json"));
  if (!arquivo) return TREINO_DEMO;
  return treinoDeJson(JSON.parse(readFileSync(arquivo, "utf-8")));
}

function destinoSvg(args: string[]): string | undefined {
  const i = args.indexOf("--svg");
  return i >= 0 ? args[i + 1] : undefined;
}

function entregarSvg(svg: string, destino: string | undefined, rotulo: string): void {
  if (destino) {
    writeFileSync(destino, svg);
    console.log(`${rotulo} gravada em ${destino}`);
  } else {
    process.stdout.write(svg);
  }
}

export function executar(argv: string[]): number {
  const [comando, ...args] = argv;
  try {
    switch (comando) {
      case undefined:
      case "help":
      case "--help":
      case "-h":
        console.log(AJUDA);
        return 0;
      case "--version":
      case "versao":
        console.log(`ara891-caligrafia ${VERSAO}`);
        return 0;
      case "demo":
        process.stdout.write(relatorioDemo());
        return 0;
      case "grafico": {
        const destino = args.find((a) => !a.startsWith("--"));
        entregarSvg(gerarGrafico(), destino, "gráfico");
        return 0;
      }
      case "serve":
      case "servir": {
        const i = args.indexOf("--porta");
        const porta = i >= 0 ? Number(args[i + 1]) : PORTA_PADRAO;
        if (!Number.isInteger(porta) || porta < 1 || porta > 65535) {
          console.error("erro: porta inválida");
          return 2;
        }
        servir(porta);
        return 0;
      }
      case "estilos":
        for (const estilo of ESTILOS) {
          console.log(
            `${estilo.id.padEnd(9)} ${estilo.nome} — inclinação de ${estilo.anguloGraus}°, ` +
              `altura-x de ${estilo.alturaX} penas`,
          );
          console.log(`          ${estilo.descricao}`);
          for (const traco of estilo.tracos) {
            console.log(`          · ${traco.nome}: ${traco.descricao}`);
          }
        }
        return 0;
      case "pauta": {
        const treino = carregarTreino(args);
        const estilo = buscarEstilo(treino.estilo);
        entregarSvg(
          gerarPautaSvg(estilo, treino.texto, treino.larguraPenaMm),
          destinoSvg(args),
          "pauta",
        );
        return 0;
      }
      case "folha": {
        const treino = carregarTreino(args);
        const estilo = buscarEstilo(treino.estilo);
        entregarSvg(
          gerarFolhaSvg(estilo, treino.texto, treino.larguraPenaMm),
          destinoSvg(args),
          "folha de prática",
        );
        return 0;
      }
      case "plano": {
        const treino = carregarTreino(args);
        process.stdout.write(relatorioResultado(executarTreino(treino)));
        return 0;
      }
      default:
        console.error(`comando desconhecido: ${comando}\n\n${AJUDA}`);
        return 2;
    }
  } catch (erro) {
    console.error(`erro: ${(erro as Error).message}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = executar(process.argv.slice(2));
}
