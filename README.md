# Prototipo Desktop - Base Frontend

Objetivo: entregar una base visual y estructural para que el equipo de frontend construya el producto con consistencia.

## Colaboración
- Guía para contribuir: `CONTRIBUTING.md`.
- Código de conducta: `CODE_OF_CONDUCT.md`.
- Licencia: `LICENSE`.

## Cómo ejecutar
Opción 1, abrir `index.html` en el navegador.

Opción 2, servidor local:

```bash
python3 -m http.server 8080
```

## Alcance
- Layout desktop con hero, navegación, secciones de colección y cards.
- Paleta cálida, tipografías editoriales y ritmo de espaciado claro.
- Animaciones suaves de entrada (solo CSS).

## Estructura
- `index.html`: markup del prototipo.
- `styles.css`: layout y estilos de componentes.
- `tokens.css`: design tokens para color, tipografía, radios y espaciado.
- `NetflixApp.png`: imagen de referencia/preview.

## Design Tokens
Archivo: `tokens.css`
- Colores base: `--bg`, `--ink`, `--muted`, `--accent`.
- Sombras y radios: `--shadow`, `--radius`, `--radius-sm`…
- Tipografías: `--font-serif`, `--font-sans`.
- Espaciado: `--space-1` a `--space-8`.

## Componentes
- Topbar: `topbar`, `brand`, `nav`, `search`, `pill`.
- Hero: `hero`, `hero-copy`, `hero-media`, `hero-card`.
- Cards: `card`, `card-cover`, `card-body`.
- Tiles: `tile`, `tile-cover`, `tile-body`.

## Breakpoints
- `1100px`: colapsa layout a 1 columna.
- `700px`: reduce paddings y tipografía.

## Interacción
- Entradas con `data-animate` y `@keyframes rise`.
- Hover básico en navegación.

## Notas de implementación
- Mantener el sistema de tokens y no hardcodear colores.
- Si hay que añadir estados (hover/active), derivar del token base.
- Para producción, sustituir textos y precios por datos reales.
