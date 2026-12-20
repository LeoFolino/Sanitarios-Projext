# QR del sitio

QR estático que apunta a `https://sanitarioscasafranco.com.ar/?utm_source=qr` (el parámetro `utm_source=qr` permite distinguir en las métricas las visitas que llegan escaneándolo).

| Archivo | Uso |
|---|---|
| `qr-scf.svg` | Vectorial: para imprimir en cualquier tamaño (carteles, vidriera, folletos). |
| `qr-scf.png` | 1600 × 1600 px: para pantallas, redes y documentos. |
| `generar_qr.py` | Script para regenerarlo (si cambia la URL o el color). |

## Recomendaciones de impresión
- Tamaño mínimo: 2 × 2 cm (más grande si se verá de lejos).
- Mantener el margen blanco alrededor y usarlo siempre oscuro sobre fondo claro.
- Probarlo con varios celulares antes de imprimir.

## Regenerar
```
pip install segno fonttools pillow opencv-python
python assets/qr/generar_qr.py assets/qr
```
