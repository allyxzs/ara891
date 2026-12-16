#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif do ARA 891 com PIL.

Desenha a escrivaninha: tampo de madeira escura, folha pautada com a
frase-modelo, pena de ganso e tinteiro. No gif, a pena escreve a frase
letra a letra sobre a pauta. Determinístico.
"""
import math
import os
import sys

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
SERIF_B = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SERIF_I = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
FRASE = "A pena desliza e a letra nasce"


def fonte(caminho, tamanho):
    try:
        return ImageFont.truetype(caminho, tamanho)
    except OSError:
        return ImageFont.load_default()


def tampo(largura, altura):
    img = Image.new("RGB", (largura, altura), (61, 42, 24))
    d = ImageDraw.Draw(img)
    for x in range(0, largura, 150):
        d.line([(x, 0), (x, altura)], fill=(48, 33, 18), width=3)
        d.line([(x + 3, 0), (x + 3, altura)], fill=(74, 52, 31), width=1)
    return img


def folha(img, x, y, largura, altura, letras=0, frase=FRASE):
    """Folha pautada com guias de inclinação e a frase (até `letras`)."""
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([x + 8, y + 10, x + largura + 8, y + altura + 10], 4,
                        fill=(0, 0, 0))
    d.rounded_rectangle([x, y, x + largura, y + altura], 4,
                        fill=(255, 253, 244), outline=(201, 177, 138), width=2)
    d.text((x + 36, y + 24), "Cursiva clássica — pauta de treino",
           font=fonte(SERIF_B, 24), fill=(58, 44, 28))
    d.text((x + 36, y + 58), "pena de 1 mm · altura-x de 5 mm · inclinação de 55°",
           font=fonte(SERIF, 17), fill=(138, 115, 85))
    topo = y + 104
    altura_linha = 78
    linhas = max(1, (altura - 140) // altura_linha)
    for i in range(linhas):
        ty = topo + i * altura_linha
        # guias inclinadas a 55°
        desvio = altura_linha / math.tan(math.radians(55))
        gx = x + 36
        while gx < x + largura - 36:
            d.line([(gx + desvio, ty), (gx, ty + altura_linha)],
                   fill=(201, 214, 228), width=1)
            gx += 44
        y_x = ty + 24
        y_base = y_x + 30
        y_desc = ty + altura_linha
        d.line([(x + 36, ty), (x + largura - 36, ty)],
               fill=(216, 203, 178), width=1)
        d.line([(x + 36, y_x), (x + largura - 36, y_x)],
               fill=(168, 191, 220), width=1)
        d.line([(x + 36, y_base), (x + largura - 36, y_base)],
               fill=(91, 127, 166), width=2)
        d.line([(x + 36, y_desc), (x + largura - 36, y_desc)],
               fill=(216, 203, 178), width=1)
        if i % 2 == 0:
            texto = frase if letras == 0 else frase[:letras]
            d.text((x + 44, y_base - 34), texto,
                   font=fonte(SERIF_I, 34), fill=(90, 74, 58))
    return (x + 44, topo + 54 - 34)


def pena_e_tinteiro(img, cx, cy, escala=1.0):
    d = ImageDraw.Draw(img)
    # pena de ganso
    pontos = [(cx + 150 * escala, cy - 120 * escala),
              (cx + 40 * escala, cy - 128 * escala),
              (cx - 90 * escala, cy - 40 * escala),
              (cx + 20 * escala, cy - 56 * escala),
              (cx + 120 * escala, cy - 84 * escala)]
    d.polygon(pontos, fill=(247, 241, 227), outline=(201, 177, 138), width=2)
    d.line([(cx + 150 * escala, cy - 120 * escala),
            (cx - 110 * escala, cy - 18 * escala)],
           fill=(179, 155, 109), width=max(2, int(4 * escala)))
    d.polygon([(cx - 110 * escala, cy - 18 * escala),
               (cx - 128 * escala, cy - 8 * escala),
               (cx - 100 * escala, cy - 34 * escala)], fill=(58, 44, 28))
    for i in range(4):
        bx = cx + (90 - i * 42) * escala
        by = cy - (104 - i * 12) * escala
        d.line([(bx, by), (bx - 14 * escala, by + 26 * escala)],
               fill=(216, 203, 178), width=2)
    # tinteiro de vidro com tampa de latão ao lado
    d.rounded_rectangle([cx - 58, cy, cx + 58, cy + 104], 14,
                        fill=(36, 26, 16), outline=(23, 16, 10), width=3)
    d.rectangle([cx - 34, cy - 22, cx + 34, cy], fill=(46, 32, 19),
                outline=(23, 16, 10), width=3)
    d.ellipse([cx - 42, cy - 30, cx + 42, cy - 12], fill=(28, 36, 71))
    d.ellipse([cx + 78, cy + 84, cx + 126, cy + 104], fill=(176, 140, 62),
              outline=(120, 92, 36), width=2)


def print_png():
    img = tampo(1200, 760)
    d = ImageDraw.Draw(img)
    d.text((48, 34), "Escrivaninha · ARA 891 Caligrafia",
           font=fonte(SERIF_B, 34), fill=(243, 229, 200))
    d.text((48, 80), "pena, tinta e pauta — devagar é o atalho · 127.0.0.1:8910",
           font=fonte(SERIF, 20), fill=(216, 196, 156))
    folha(img, 60, 140, 760, 560)
    pena_e_tinteiro(img, 990, 330)
    # ficha do plano
    d.rounded_rectangle([860, 500, 1152, 700], 6, fill=(243, 229, 200),
                        outline=(160, 130, 90), width=2)
    linhas = ["Plano de treino", "7 dias · 20 min por dia",
              "140 minutos no total", "~12 páginas de pauta",
              "dia 1: traço de entrada", "dia 2: descida grossa",
              "dia 3: oval …"]
    for i, linha in enumerate(linhas):
        d.text((884, 518 + i * 26), linha,
               font=fonte(SERIF_B if i == 0 else SERIF, 18), fill=(91, 65, 38))
    img.save(os.path.join(RAIZ, "assets", "print.png"))


def demo_gif():
    quadros = []
    passos = 16
    for i in range(passos + 1):
        img = tampo(820, 560)
        d = ImageDraw.Draw(img)
        d.text((36, 24), "ARA 891 · escrevendo na pauta",
               font=fonte(SERIF_B, 26), fill=(243, 229, 200))
        letras = round(len(FRASE) * i / passos)
        inicio = folha(img, 60, 90, 620, 420, letras=max(1, letras))
        # a pena acompanha o fim do texto escrito
        largura_texto = d.textlength(FRASE[:letras], font=fonte(SERIF_I, 34))
        pena_e_tinteiro(img, int(inicio[0] + largura_texto + 120),
                        int(inicio[1] + 90), escala=0.62)
        d.text((36, 524), f"{letras} de {len(FRASE)} caracteres",
               font=fonte(SERIF, 19), fill=(216, 196, 156))
        quadros.append(img)
    quadros += [quadros[-1]] * 6
    quadros[0].save(os.path.join(RAIZ, "assets", "demo.gif"),
                    save_all=True, append_images=quadros[1:],
                    duration=150, loop=0)


def main():
    print_png()
    demo_gif()
    print("assets gerados: print.png e demo.gif")


if __name__ == "__main__":
    sys.exit(main())
