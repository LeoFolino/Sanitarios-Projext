# Documentación técnica

Sitio estático (HTML, CSS y JavaScript puro, sin build ni dependencias) para **Sanitarios Casa Franco**.

## Correrlo en local
```
python -m http.server 5501 --directory sitio
```
Abrir http://localhost:5501 (no usar `file://`).

## Estructura
- `sitio/index.html`: todas las secciones (barra superior, header, hero, marcas, quiénes somos, presupuesto, ubicación con mapa, preguntas frecuentes, CTA, footer y botón flotante de WhatsApp).
- `sitio/styles.css`: estilos. Paleta `--blue:#255585; --blue-b:#0378CA; --yellow:#F2C713; --dark:#2D2C32`. Tipografías Inter (texto) y Roboto Condensed (títulos).
- `sitio/app.js`: configuración y lógica. Al inicio: `WHATSAPP`, `CATEGORIES`, `CAT_IMG`, `BRANDS`, `PRODUCTS` y el flag `CATALOGO`.
- `sitio/img/`: logos de marcas, fotos de productos, imágenes de categorías y fotos del local.
- `sitio/CNAME`: dominio propio para GitHub Pages.

## Datos del negocio
Honorio Luque 5967, Gregorio de Laferrere, Buenos Aires · WhatsApp 11 2706-0578 · Instagram @sanitarioscasafranco · +20 años en el rubro.

## Versión 1.0.0: sin tienda
Las secciones "Comprá por categoría" y "Nuestros productos" (catálogo con filtros) están comentadas en `index.html` y desactivadas con `const CATALOGO = false;` en `app.js`.

Para activarlas en una versión futura:
1. `CATALOGO = true` en `app.js`.
2. Quitar el comentario del bloque marcado en `index.html`.
3. Volver a agregar "Productos" al menú, "Ver productos" en el hero y el link del pie.

Los botones "Presupuesto" abren WhatsApp directamente.

## Caché
Los recursos llevan `?v=N` (`styles.css`, `app.js` e imágenes de categoría). Subir el número al cambiarlos.

## Pendientes
- Reemplazar fotos y precios de ejemplo por material propio (orígenes en `sitio/fuentes.txt`).
- Hidro 3 y Aqualaf no tienen productos cargados.

## Deploy
GitHub Actions publica `sitio/` en GitHub Pages en cada push a `master`.

## Versionado y releases
La versión se define en el archivo `VERSION` (formato `X.Y.Z`, sin `v`). Al mergear a `master` un cambio de ese archivo, el workflow `release.yml` crea el tag `vX.Y.Z` y la Release en GitHub con notas automáticas. Si la release ya existe, no hace nada.

## Modo oscuro
Botón de tema en el header (`#themeToggle`). Por defecto sigue la preferencia del sistema (`prefers-color-scheme`); la elección del usuario se guarda en `localStorage` (clave `theme`). Un script mínimo en el `<head>` aplica el tema antes del primer render para evitar parpadeos. Los estilos oscuros están al final de `styles.css`, bajo `:root[data-theme="dark"]`.

## Decoración navideña

Archivos: `sitio/navidad.css` y `sitio/navidad.js` (enlazados al final de `index.html`).

- Se activa sola del **1 de diciembre al 6 de enero**, según la fecha del visitante.
- Para probarla fuera de fecha: agregar `?navidad=1` a la URL. Con `?navidad=0` se fuerza apagada.
- Incluye: gorro navideño sobre el logo (y sobre el botón de WhatsApp), guirnalda de luces bajo la barra, nieve, banda "¡Feliz Navidad!" con adornos colgantes, moño sobre la foto de "Quiénes somos" y saludo en el pie.
- Respeta "reducir movimiento" del sistema (sin nieve ni animaciones) y funciona en modo claro y oscuro.
- Para quitarla del todo: borrar los dos archivos y sus dos líneas en `index.html`.
