// caligrafia.ts — núcleo do ARA 891: estilos e ductus, métricas da
// pauta pela largura da pena, pauta e folha de prática em SVG, plano
// de treino e análise do texto de prática. Zero dependências.

export interface Traco {
  nome: string;
  descricao: string;
  direcao: string;
}

export interface Estilo {
  id: string;
  nome: string;
  descricao: string;
  /** Inclinação das guias em relação à linha de base, em graus. */
  anguloGraus: number;
  /** Altura-x, ascendente e descendente em larguras de pena. */
  alturaX: number;
  ascendente: number;
  descendente: number;
  /** Fonte do sistema usada só para o modelo na pauta. */
  fonte: string;
  tracos: Traco[];
}

export const ESTILOS: Estilo[] = [
  {
    id: "cursiva",
    nome: "Cursiva clássica",
    descricao: "A letra dos convites e diplomas: finos que sobem, grossos que descem, tudo inclinado e ligado.",
    anguloGraus: 55,
    alturaX: 5,
    ascendente: 4,
    descendente: 4,
    fonte: "'Snell Roundhand', 'Brush Script MT', cursive",
    tracos: [
      { nome: "traço de entrada", descricao: "sobe fino e curvo, sem apertar a pena", direcao: "sobe inclinado" },
      { nome: "descida grossa", descricao: "desce reto na inclinação apertando a pena: nasce o grosso", direcao: "desce inclinado" },
      { nome: "oval", descricao: "fecha a barriga das letras a, d, g e q sem levantar a pena", direcao: "gira no sentido anti-horário" },
      { nome: "laço ascendente", descricao: "sobe, cruza a própria descida e forma o olho do b, h e l", direcao: "sobe e cruza" },
      { nome: "laço descendente", descricao: "desce abaixo da linha e volta cruzando: g, j, y e z", direcao: "desce e cruza" },
      { nome: "saída", descricao: "termina fino e já aponta para a próxima letra", direcao: "sobe fino" },
    ],
  },
  {
    id: "italica",
    nome: "Itálica",
    descricao: "A mão dos humanistas do Renascimento: clara, econômica e feita para escrever rápido sem perder a forma.",
    anguloGraus: 80,
    alturaX: 5,
    ascendente: 3,
    descendente: 3,
    fonte: "Georgia, 'Times New Roman', serif",
    tracos: [
      { nome: "descida reta", descricao: "desce quase vertical com a pena a 45°, grosso constante", direcao: "desce" },
      { nome: "arco", descricao: "sobe fino e arqueia para o m, n e p sem fechar a barriga", direcao: "sobe e arqueia" },
      { nome: "oval inclinada", descricao: "oval estreita e inclinada, o coração da itálica", direcao: "gira inclinado" },
      { nome: "serifa de entrada", descricao: "começa com um pezinho curto antes da descida", direcao: "entra curto" },
      { nome: "saída curva", descricao: "termina com curva para cima, pronta para ligar", direcao: "sai curvando" },
    ],
  },
  {
    id: "gotica",
    nome: "Gótica textura",
    descricao: "A letra dos manuscritos medievais: hastes verticais e densas, como uma cerca de lanças no pergaminho.",
    anguloGraus: 90,
    alturaX: 6,
    ascendente: 2,
    descendente: 2,
    fonte: "'Old English Text MT', Georgia, serif",
    tracos: [
      { nome: "haste", descricao: "desce vertical e firme, sempre com a mesma largura", direcao: "desce vertical" },
      { nome: "pé em losango", descricao: "termina a haste com um losango curto virando a pena", direcao: "fecha em losango" },
      { nome: "ombro", descricao: "liga duas hastes pelo topo sem arredondar", direcao: "liga pelo topo" },
      { nome: "barriga quebrada", descricao: "o o vira um hexágono de traços retos", direcao: "quebra em ângulos" },
      { nome: "traço de ligação", descricao: "filete fino entre letras, na altura do meio", direcao: "liga fino" },
    ],
  },
  {
    id: "uncial",
    nome: "Uncial",
    descricao: "A maiúscula arredondada dos evangelhos antigos: larga, calma e feita para ser lida em voz alta.",
    anguloGraus: 75,
    alturaX: 4,
    ascendente: 3,
    descendente: 2,
    fonte: "Georgia, 'Palatino Linotype', serif",
    tracos: [
      { nome: "descida curva", descricao: "desce arqueando levemente, sem pressa", direcao: "desce curvando" },
      { nome: "oval larga", descricao: "barriga generosa, quase um círculo", direcao: "gira largo" },
      { nome: "haste curta", descricao: "ascendentes baixos, a letra mora na altura-x", direcao: "sobe pouco" },
      { nome: "serifa triangular", descricao: "começa com um triângulozinho no topo da haste", direcao: "entra em triângulo" },
      { nome: "fecho suave", descricao: "termina arredondado, sem ângulo vivo", direcao: "fecha redondo" },
    ],
  },
];

export function buscarEstilo(id: string): Estilo {
  const estilo = ESTILOS.find((e) => e.id === id);
  if (!estilo) {
    throw new Error(
      `estilo desconhecido: "${id}" (conhecidos: ${ESTILOS.map((e) => e.id).join(", ")})`,
    );
  }
  return estilo;
}

export interface Metricas {
  larguraPenaMm: number;
  alturaXMm: number;
  ascendenteMm: number;
  descendenteMm: number;
  /** Distância entre linhas de base vizinhas. */
  alturaLinhaMm: number;
  /** Linhas que cabem numa folha A4 com margens de 25 mm. */
  linhasPorPagina: number;
}

export function metricas(estilo: Estilo, larguraPenaMm: number): Metricas {
  if (!(larguraPenaMm >= 0.3 && larguraPenaMm <= 6)) {
    throw new Error(
      `largura de pena fora do comum: ${larguraPenaMm} mm (esperado entre 0,3 e 6)`,
    );
  }
  const alturaXMm = arredondar(estilo.alturaX * larguraPenaMm, 2);
  const ascendenteMm = arredondar(estilo.ascendente * larguraPenaMm, 2);
  const descendenteMm = arredondar(estilo.descendente * larguraPenaMm, 2);
  const alturaLinhaMm = arredondar(alturaXMm + ascendenteMm + descendenteMm, 2);
  return {
    larguraPenaMm,
    alturaXMm,
    ascendenteMm,
    descendenteMm,
    alturaLinhaMm,
    linhasPorPagina: Math.floor(247 / alturaLinhaMm),
  };
}

function arredondar(v: number, casas: number): number {
  const p = 10 ** casas;
  return Math.round(v * p) / p;
}

export function escaparXml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const ESCALA = 4; // px por mm na pauta

/**
 * Pauta de treino em SVG: linhas de ascendente, altura-x, base e
 * descendente, guias de inclinação no ângulo do estilo e o texto-modelo
 * claro para cobrir por cima. Linhas alternam modelo e espaço livre.
 */
export function gerarPautaSvg(
  estilo: Estilo,
  texto: string,
  larguraPenaMm: number,
  linhas = 6,
): string {
  const m = metricas(estilo, larguraPenaMm);
  const largura = 860;
  const margem = 48;
  const alturaLinha = m.alturaLinhaMm * ESCALA;
  const altura = Math.round(margem + linhas * alturaLinha + 30);
  const inclinacao = Math.tan(((90 - estilo.anguloGraus) * Math.PI) / 180);
  const partes: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">`,
    `<rect width="${largura}" height="${altura}" fill="#fffdf4"/>`,
    `<text x="${margem}" y="30" font-family="Georgia,serif" font-size="19" fill="#3a2c1c">${escaparXml(estilo.nome)} — pauta de treino</text>`,
    `<text x="${margem}" y="50" font-family="Georgia,serif" font-size="13" fill="#8a7355">pena de ${m.larguraPenaMm} mm · altura-x de ${m.alturaXMm} mm · inclinação de ${estilo.anguloGraus}° · cubra o modelo claro e repita na linha livre</text>`,
  ];
  for (let i = 0; i < linhas; i++) {
    const topo = margem + 16 + i * alturaLinha;
    const yAsc = topo;
    const yX = topo + m.ascendenteMm * ESCALA;
    const yBase = yX + m.alturaXMm * ESCALA;
    const yDesc = yBase + m.descendenteMm * ESCALA;
    // guias de inclinação
    for (let x = margem; x < largura - margem; x += 44) {
      const desvio = inclinacao * alturaLinha;
      partes.push(
        `<line x1="${(x + desvio).toFixed(1)}" y1="${topo.toFixed(1)}" x2="${x}" y2="${(topo + alturaLinha).toFixed(1)}" stroke="#c9d6e4" stroke-width="1"/>`,
      );
    }
    partes.push(
      `<line x1="${margem}" y1="${yAsc}" x2="${largura - margem}" y2="${yAsc}" stroke="#d8cbb2" stroke-dasharray="5 4"/>`,
      `<line x1="${margem}" y1="${yX}" x2="${largura - margem}" y2="${yX}" stroke="#a8bfdc"/>`,
      `<line x1="${margem}" y1="${yBase}" x2="${largura - margem}" y2="${yBase}" stroke="#5b7fa6" stroke-width="1.6"/>`,
      `<line x1="${margem}" y1="${yDesc}" x2="${largura - margem}" y2="${yDesc}" stroke="#d8cbb2" stroke-dasharray="5 4"/>`,
    );
    if (i % 2 === 0 && texto.trim() !== "") {
      const fonte = Math.round(m.alturaXMm * ESCALA * 1.25);
      partes.push(
        `<text x="${margem + 8}" y="${yBase}" font-family="${estilo.fonte}" font-size="${fonte}" fill="#3a2c1c" opacity="0.32">${escaparXml(texto)}</text>`,
      );
    }
  }
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}

/**
 * Folha de prática imprimível em A4 (viewBox em décimos de mm):
 * cabeçalho com o estilo e as linhas da pauta cabendo na página.
 */
export function gerarFolhaSvg(
  estilo: Estilo,
  texto: string,
  larguraPenaMm: number,
): string {
  const m = metricas(estilo, larguraPenaMm);
  const linhas = Math.max(1, m.linhasPorPagina);
  const pauta = gerarPautaSvg(estilo, texto, larguraPenaMm, linhas);
  // Reaproveita a pauta dentro da folha A4, escalada para a largura útil.
  const interna = pauta
    .replace(/^<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "");
  const alturaPauta = 48 + 16 + linhas * m.alturaLinhaMm * ESCALA + 30;
  const escalaFolha = 1900 / 860;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 2100 2970">`,
    `<rect width="2100" height="2970" fill="#fffdf4"/>`,
    `<text x="100" y="110" font-family="Georgia,serif" font-size="52" fill="#3a2c1c">Folha de prática — ${escaparXml(estilo.nome)}</text>`,
    `<text x="100" y="170" font-family="Georgia,serif" font-size="34" fill="#8a7355">pena de ${m.larguraPenaMm} mm · altura-x de ${m.alturaXMm} mm · ${linhas} linhas nesta página · data: ____/____/________</text>`,
    `<g transform="translate(100,210) scale(${escalaFolha.toFixed(4)})">`,
    interna,
    `</g>`,
    `<text x="100" y="${Math.min(2900, 210 + alturaPauta * escalaFolha + 70)}" font-family="Georgia,serif" font-size="30" fill="#8a7355">ARA 891 Caligrafia — devagar é o atalho: um traço de cada vez.</text>`,
    `</svg>`,
    "",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Plano de treino e análise do texto
// ---------------------------------------------------------------------------

export const GRUPOS_LETRAS: { nome: string; letras: string }[] = [
  { nome: "ovais", letras: "a c d g o q" },
  { nome: "hastes", letras: "b h k l" },
  { nome: "arcos", letras: "m n p r" },
  { nome: "diagonais", letras: "v w x y z" },
  { nome: "curvas e pontos", letras: "e f i j s t u" },
  { nome: "maiúsculas", letras: "A B C D E F G H" },
];

export interface Sessao {
  dia: number;
  traco: string;
  grupo: string;
  letras: string;
  minutos: number;
}

export interface Plano {
  sessoes: Sessao[];
  totalMinutos: number;
  paginasEstimadas: number;
}

export function planoTreino(
  estilo: Estilo,
  minutosPorDia: number,
  dias: number,
): Plano {
  if (!(minutosPorDia >= 5 && minutosPorDia <= 240)) {
    throw new Error(
      `minutos por dia fora do comum: ${minutosPorDia} (esperado entre 5 e 240)`,
    );
  }
  if (!(Number.isInteger(dias) && dias >= 1 && dias <= 365)) {
    throw new Error(`dias fora do comum: ${dias} (esperado entre 1 e 365)`);
  }
  const sessoes: Sessao[] = [];
  for (let dia = 1; dia <= dias; dia++) {
    const traco = estilo.tracos[(dia - 1) % estilo.tracos.length];
    const grupo = GRUPOS_LETRAS[(dia - 1) % GRUPOS_LETRAS.length];
    sessoes.push({
      dia,
      traco: traco.nome,
      grupo: grupo.nome,
      letras: grupo.letras,
      minutos: minutosPorDia,
    });
  }
  const totalMinutos = minutosPorDia * dias;
  return {
    sessoes,
    totalMinutos,
    // Uma página de pauta bem feita leva uns 12 minutos de mão calma.
    paginasEstimadas: Math.ceil(totalMinutos / 12),
  };
}

export interface AnaliseTexto {
  totalLetras: number;
  letrasUnicas: string[];
  coberturaAlfabetoPct: number;
  maisFrequente: string;
}

export function analisarTexto(texto: string): AnaliseTexto {
  const letras = [...texto.toLowerCase()].filter((c) => /[a-zà-ÿ]/.test(c));
  const contagem = new Map<string, number>();
  for (const letra of letras) {
    contagem.set(letra, (contagem.get(letra) ?? 0) + 1);
  }
  const unicas = [...contagem.keys()].sort();
  let maisFrequente = "";
  let maior = 0;
  for (const [letra, n] of contagem) {
    if (n > maior) {
      maior = n;
      maisFrequente = letra;
    }
  }
  return {
    totalLetras: letras.length,
    letrasUnicas: unicas,
    coberturaAlfabetoPct: arredondar((unicas.length / 26) * 100, 1),
    maisFrequente,
  };
}

// ---------------------------------------------------------------------------
// Treino completo (o objeto do exemplo, da CLI e da API)
// ---------------------------------------------------------------------------

export interface Treino {
  estilo: string;
  texto: string;
  larguraPenaMm: number;
  minutosPorDia: number;
  dias: number;
}

export interface ResultadoTreino {
  estilo: string;
  nome: string;
  texto: string;
  metricas: Metricas;
  analise: AnaliseTexto;
  plano: Plano;
  tracos: Traco[];
}

export function treinoDeJson(dados: unknown): Treino {
  if (typeof dados !== "object" || dados === null) {
    throw new Error("o treino precisa ser um objeto JSON");
  }
  const d = dados as Record<string, unknown>;
  const treino: Treino = {
    estilo: typeof d.estilo === "string" ? d.estilo : "cursiva",
    texto: typeof d.texto === "string" ? d.texto : "",
    larguraPenaMm: typeof d.larguraPenaMm === "number" ? d.larguraPenaMm : 1,
    minutosPorDia: typeof d.minutosPorDia === "number" ? d.minutosPorDia : 20,
    dias: typeof d.dias === "number" ? d.dias : 7,
  };
  buscarEstilo(treino.estilo); // valida já na leitura
  return treino;
}

export function executarTreino(treino: Treino): ResultadoTreino {
  const estilo = buscarEstilo(treino.estilo);
  return {
    estilo: estilo.id,
    nome: estilo.nome,
    texto: treino.texto,
    metricas: metricas(estilo, treino.larguraPenaMm),
    analise: analisarTexto(treino.texto),
    plano: planoTreino(estilo, treino.minutosPorDia, treino.dias),
    tracos: estilo.tracos,
  };
}

export const TREINO_DEMO: Treino = {
  estilo: "cursiva",
  texto: "A pena desliza e a letra nasce",
  larguraPenaMm: 1,
  minutosPorDia: 20,
  dias: 7,
};
