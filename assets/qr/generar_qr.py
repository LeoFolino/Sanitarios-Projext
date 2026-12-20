"""Genera el QR del sitio con el logo SCF en el centro (SVG vectorial + PNG).

Requisitos: pip install segno fonttools pillow   (opcional: opencv-python para verificar)
Uso:        python assets/qr/generar_qr.py [carpeta_de_salida]

El QR usa corrección de errores nivel H para tolerar el logo del centro.
La fuente del logo es Arial Black (viene con Windows); cambiar FONT_PATH en otros sistemas.
"""
import sys
import segno
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from PIL import Image, ImageDraw, ImageFont

URL = "https://sanitarioscasafranco.com.ar/?utm_source=qr"
BLUE = "#255585"
TEXT = "SCF"
FONT_PATH = "C:/Windows/Fonts/ariblk.ttf"
LOGO_WIDTH_RATIO = 0.205      # ancho del logo respecto al QR
BORDER = 4                    # zona silenciosa, en módulos
PNG_SIZE = 1600
OUT = sys.argv[1] if len(sys.argv) > 1 else "."

qr = segno.make(URL, error="h", boost_error=False)
matrix = [list(row) for row in qr.matrix]
n = len(matrix)
size = n + 2 * BORDER

font = TTFont(FONT_PATH)
glyph_set = font.getGlyphSet()
cmap = font.getBestCmap()
upm = font["head"].unitsPerEm
track = -0.045 * upm          # junta un poco las letras

names = [cmap[ord(c)] for c in TEXT]
advances = [font["hmtx"][g][0] for g in names]
text_adv = sum(advances) + track * (len(TEXT) - 1)

logo_w = n * LOGO_WIDTH_RATIO                 # en módulos
scale = logo_w / text_adv
cap = font["OS/2"].sCapHeight * scale
box_w, box_h = logo_w + 2.2, cap + 2.2        # caja blanca detrás del logo
cx = cy = size / 2
bx0, by0 = cx - box_w / 2, cy - box_h / 2


def covered(x, y):
    X, Y = x + BORDER, y + BORDER
    return X + 1 > bx0 and X < bx0 + box_w and Y + 1 > by0 and Y < by0 + box_h


# ---------- SVG ----------
runs = []
for y in range(n):
    x = 0
    while x < n:
        if matrix[y][x] and not covered(x, y):
            start = x
            while x < n and matrix[y][x] and not covered(x, y):
                x += 1
            runs.append(f"M{start + BORDER} {y + BORDER}h{x - start}v1h-{x - start}z")
        else:
            x += 1

glyph_cmds = []
pen_x = cx - logo_w / 2
base_y = cy + cap / 2
for g, adv in zip(names, advances):
    pen = SVGPathPen(glyph_set)
    glyph_set[g].draw(TransformPen(pen, (scale, 0, 0, -scale, pen_x, base_y)))
    glyph_cmds.append(pen.getCommands())
    pen_x += (adv + track) * scale

svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" shape-rendering="crispEdges">'
    f'<rect width="{size}" height="{size}" fill="#fff"/>'
    f'<path d="{"".join(runs)}" fill="{BLUE}"/>'
    f'<g shape-rendering="geometricPrecision"><path d="{"".join(glyph_cmds)}" fill="{BLUE}"/></g></svg>'
)
with open(f"{OUT}/qr-scf.svg", "w", encoding="utf-8") as f:
    f.write(svg)

# ---------- PNG ----------
k = PNG_SIZE / size
img = Image.new("RGB", (PNG_SIZE, PNG_SIZE), "white")
draw = ImageDraw.Draw(img)
for y in range(n):
    for x in range(n):
        if matrix[y][x] and not covered(x, y):
            draw.rectangle(
                [(x + BORDER) * k, (y + BORDER) * k, (x + BORDER + 1) * k - 1, (y + BORDER + 1) * k - 1],
                fill=BLUE,
            )
fs = 100
while True:
    pil_font = ImageFont.truetype(FONT_PATH, fs)
    width = sum(pil_font.getlength(c) for c in TEXT) + track / upm * fs * (len(TEXT) - 1)
    if width >= logo_w * k:
        break
    fs += 2
x_pos = cx * k - width / 2
for c in TEXT:
    draw.text((x_pos, cy * k), c, font=pil_font, fill=BLUE, anchor="lm")
    x_pos += pil_font.getlength(c) + track / upm * fs
img.save(f"{OUT}/qr-scf.png")

# ---------- Verificación opcional ----------
try:
    import cv2
    data, _, _ = cv2.QRCodeDetector().detectAndDecode(cv2.imread(f"{OUT}/qr-scf.png"))
    print("Decodificado:", data)
    assert data == URL, "El QR generado no decodifica a la URL esperada"
except ImportError:
    print("(opencv no instalado: se omitió la verificación)")
