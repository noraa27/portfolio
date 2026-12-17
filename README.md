# Portfolio personal

Web de portfolio en HTML, CSS y JavaScript puro: sin frameworks, sin dependencias, sin paso de compilación.

## Estructura

```
portfolio/
├── index.html   → estructura de la página
├── styles.css   → diseño y animaciones
├── script.js    → lógica (pinta el contenido, animaciones, filtros)
├── data.js      → TU CONTENIDO en español e inglés (lo único que tienes que editar)
└── cv.pdf       → añade aquí tu CV (opcional)
```

## Personalizar

1. Abre `data.js` y cambia nombre, roles, bio, stack, experiencia, proyectos y enlaces.
2. Si quieres un botón de "Descargar CV", copia tu CV como `cv.pdf` en esta carpeta (o borra `cv` de `links` para ocultarlo).
3. Pon `available: false` si no quieres mostrar "Disponible para nuevos retos".
4. Los colores están como variables al principio de `styles.css` (`--accent` es el rosa palo).
5. Las estrellitas del cursor se ajustan en la sección "Destellos de estrellitas" de `script.js`: `SIZE` (tamaño), `SPACING` (cantidad), `LIFE` (duración) y `COLORS`.

## Idiomas (español / inglés)

- El botón **ES / EN** del menú cambia todo el contenido al momento y recuerda la elección.
- La primera vez se elige según el idioma del navegador de quien visita.
- Puedes enlazar directamente una versión: `tu-web/?lang=en` o `tu-web/?lang=es`.
- En `data.js`, cada texto traducible va como `{ es: "...", en: "..." }`. Los textos fijos de la interfaz (menú, botones, títulos) están al final del archivo, en `UI_TEXT`.

## Verlo en local

Abre `index.html` con doble clic, o mejor con un servidor local:

```bash
python3 -m http.server 8000
# y abre http://localhost:8000
```

(En VS Code también vale la extensión *Live Server*.)

## Publicarlo gratis en GitHub Pages

1. Crea un repositorio llamado **`tu-usuario.github.io`** (con tu usuario real).
2. Sube estos archivos a la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "Portfolio inicial"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/tu-usuario.github.io.git
   git push -u origin main
   ```
3. En el repo: **Settings → Pages → Source: Deploy from a branch → `main` / root**.
4. En un par de minutos estará en `https://tu-usuario.github.io`.

Alternativas igual de sencillas: arrastrar la carpeta a [Netlify Drop](https://app.netlify.com/drop) o importar el repo en Vercel.

## Animaciones incluidas

- Nombre que entra letra a letra y roles con efecto máquina de escribir
- Destellos de estrellitas rosas y lilas que siguen al cursor (o al dedo en móvil); al hacer clic sale una lluvia de estrellas
- Manchas de color suaves animadas en la portada
- Aparición de secciones al hacer scroll y contadores animados
- Cinta infinita con las tecnologías
- Línea de experiencia que se rellena según bajas
- Tarjetas de proyecto con inclinación 3D y foco de luz que sigue el ratón
- Botones magnéticos, barra de progreso de lectura y menú móvil con transición circular
- Respeta `prefers-reduced-motion` (quien tenga desactivadas las animaciones en su sistema verá la web sin ellas)
