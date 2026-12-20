# Sanitarios Casa Franco (SCF)

Sitio web institucional de **Sanitarios Casa Franco**, un comercio de sanitarios, grifería y cañerías de Gregorio de Laferrere (Buenos Aires).

🌐 **En vivo:** https://sanitarioscasafranco.com.ar

## Qué incluye
- Página de una sola vista, responsive (probada desde 360 px hasta escritorio).
- Marcas con las que trabaja el local, ubicación con mapa, horarios y preguntas frecuentes.
- Contacto directo por WhatsApp (botón flotante y pedido de presupuesto).
- Catálogo y categorías ya desarrollados pero **ocultos en la v1** (se activan con `CATALOGO = true` en `sitio/app.js`).

## Tecnologías
HTML, CSS y JavaScript puro, sin dependencias ni build. Tipografías Inter y Roboto Condensed (Google Fonts).

## Estructura
| Carpeta | Contenido |
|---|---|
| `sitio/` | La página (lo que se publica) |
| `docs/` | Documentación técnica |
| `.github/workflows/` | Deploy automático a GitHub Pages |

## Correrlo en local
```
python -m http.server 5501 --directory sitio
```
Abrir http://localhost:5501 (no usar `file://`).

## Deploy
Cada push a `master` publica `sitio/` en GitHub Pages mediante GitHub Actions.

## Notas
Las fotos de productos, categorías y marcas son de ejemplo y pertenecen a sus respectivos titulares (ver `sitio/fuentes.txt`).
