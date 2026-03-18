# Contribuir

Gracias por colaborar. Esta guía busca que el trabajo sea consistente y fácil de revisar.

## Flujo rápido
1. Crea una rama desde `main` con un nombre corto y claro.
2. Mantén los cambios enfocados y pequeños.
3. Abre un PR con descripción y capturas si afectan UI.

## Estilo y organización
- No hardcodear colores. Usa tokens de `tokens.css`.
- Mantén nombres de clases consistentes con los existentes.
- Prefiere reutilizar componentes antes de crear nuevos.

## Pruebas
Proyecto estático. Para revisar cambios locales:
1. Abre `index.html` en el navegador, o
2. Levanta un servidor local:

```bash
python3 -m http.server 8080
```

## Checklist para PR
- La UI se ve bien en desktop y en `<= 1100px`.
- No rompiste navegación ni interacciones.
- Tokens respetados.
- Capturas adjuntas si cambiaste layout o estilos.
