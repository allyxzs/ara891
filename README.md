# ARA 891 · Caligrafia

![Demonstração: a pena escrevendo a frase de prática letra a letra sobre a pauta](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="Logo do ARA 891: folha pautada com pena de ganso e tinteiro">

**Pena, tinta e pauta — devagar é o atalho.**

O ARA 891 é o agente de caligrafia da família ARA: quatro estilos com o
ductus descrito traço a traço, pauta de treino calculada pela largura
da sua pena, folha de prática A4 imprimível e plano de treino dia a
dia — tudo local e privado, em TypeScript no Node 22+ com zero
dependências, sem mandar nada para a nuvem.

## O que ele faz

- **Quatro estilos com ductus**: cursiva clássica, itálica, gótica
  textura e uncial. Cada um traz inclinação, proporções em larguras de
  pena (ascendente, altura-x e descendente) e os traços fundamentais
  explicados: como entra, como desce, onde cruza.
- **Pauta de treino em SVG**: as linhas de ascendente, altura-x, base e
  descendente saem da largura da pena (pena de 1 mm na cursiva =
  altura-x de 5 mm), com guias de inclinação no ângulo do estilo e o
  seu texto-modelo claro para cobrir por cima, alternando com a linha
  livre para repetir de memória.
- **Folha de prática A4 imprimível**: cabeçalho com estilo e pena,
  tantas linhas quantas couberem na página e espaço para a data —
  porque comparar a folha de hoje com a do mês passado é o melhor
  termômetro.
- **Plano de treino**: dias × minutos girando os traços fundamentais do
  estilo e os grupos de letras por forma (ovais, hastes, arcos,
  diagonais…), com estimativa de páginas de pauta.
- **Análise do texto de prática**: letras diferentes, cobertura do
  alfabeto e a letra mais frequente — para montar frases que treinem o
  alfabeto inteiro.
- **Escrivaninha web**: tampo de madeira escura, folha pautada no
  centro, pena de ganso deitada e tinteiro de vidro com a tampa aberta;
  troque estilo, texto e pena e a pauta se redesenha na hora, com botão
  para imprimir a folha.

## Demo

A demonstração é determinística e offline: uma semana de cursiva com
pena de 1 mm e a frase “A pena desliza e a letra nasce” (o mesmo treino
de [`exemplo/treino-demo.json`](exemplo/treino-demo.json)).

```console
$ ./bin/ara891 demo
ARA 891 · Caligrafia — demo determinística
Cursiva clássica — texto de prática: “A pena desliza e a letra nasce”
Pena de 1 mm · altura-x de 5 mm · linha de 13 mm · 19 linhas por página A4
Texto: 24 letras, 12 diferentes (46.2% do alfabeto), a mais frequente é “a”
Ductus do estilo:
  traço de entrada — sobe fino e curvo, sem apertar a pena (sobe inclinado)
  descida grossa — desce reto na inclinação apertando a pena: nasce o grosso (desce inclinado)
  oval — fecha a barriga das letras a, d, g e q sem levantar a pena (gira no sentido anti-horário)
  laço ascendente — sobe, cruza a própria descida e forma o olho do b, h e l (sobe e cruza)
  laço descendente — desce abaixo da linha e volta cruzando: g, j, y e z (desce e cruza)
  saída — termina fino e já aponta para a próxima letra (sobe fino)
Plano: 7 dias, 140 minutos no total, ~12 páginas de pauta
  dia 1: traço de entrada + ovais (a c d g o q) — 20 min
  dia 2: descida grossa + hastes (b h k l) — 20 min
  dia 3: oval + arcos (m n p r) — 20 min
  dia 4: laço ascendente + diagonais (v w x y z) — 20 min
  dia 5: laço descendente + curvas e pontos (e f i j s t u) — 20 min
  dia 6: saída + maiúsculas (A B C D E F G H) — 20 min
  dia 7: traço de entrada + ovais (a c d g o q) — 20 min
Estilos da escrivaninha:
  cursiva   Cursiva clássica · inclinação de 55° · altura-x de 5 penas · 6 traços fundamentais
  italica   Itálica · inclinação de 80° · altura-x de 5 penas · 5 traços fundamentais
  gotica    Gótica textura · inclinação de 90° · altura-x de 6 penas · 5 traços fundamentais
  uncial    Uncial · inclinação de 75° · altura-x de 4 penas · 5 traços fundamentais
```

![Print da escrivaninha com folha pautada, pena, tinteiro e ficha do plano](assets/print.png)

![Gráfico das proporções dos quatro estilos em larguras de pena, gerado pelo próprio código](assets/grafico.svg)

## Como rodar

Requer Node 22+ (type stripping nativo) — nenhuma dependência.

```bash
./bin/ara891 demo                                # a demo acima
./bin/ara891 estilos                             # catálogo e ductus
./bin/ara891 pauta exemplo/treino-demo.json --svg pauta.svg
./bin/ara891 folha exemplo/treino-demo.json --svg folha.svg   # A4 imprimível
./bin/ara891 plano exemplo/treino-demo.json
./bin/ara891 grafico assets/grafico.svg
./bin/ara891 serve                               # escrivaninha em http://127.0.0.1:8910
./bin/ara891 --version
```

Ou pelos atalhos do `Makefile`: `make demo`, `make serve`, `make test`,
`make check`.

### Formato do treino

```json
{"estilo": "cursiva", "texto": "A pena desliza e a letra nasce",
 "larguraPenaMm": 1, "minutosPorDia": 20, "dias": 7}
```

`estilo` aceita `cursiva`, `italica`, `gotica` ou `uncial`.

## API local

O servidor escuta **só em 127.0.0.1:8910**, sem log de acesso:

| Rota | O que devolve |
| --- | --- |
| `GET /` | a escrivaninha (página) |
| `GET /api/health` | `{"ok":true,"agente":"ara891","porta":8910,…}` |
| `GET /api/demo` | resultado da demo com pauta SVG + estilos |
| `POST /api/treino` | treino em JSON → métricas, plano, ductus e pauta SVG |

## Testes

```bash
make test    # node --test — 12 testes
make check   # testes + gráfico byte a byte + demo + plano/pauta/folha
```

Os testes cobrem o catálogo e o ductus, as métricas pela largura da
pena, a pauta e a folha A4 em SVG, o plano de treino, a análise do
texto, o exemplo que bate com a demo, a demo e o gráfico
determinísticos e as rotas da API com servidor de verdade em porta
efêmera.

## Privacidade

Local e privado por desenho: o servidor só escuta em `127.0.0.1`, não
há telemetria, CDN nem rede externa, e os seus treinos nunca saem da
sua máquina.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
