# Portafolio (Glass)

Este paquete contiene un portafolio estático (HTML, CSS, JS) con pestañas y enlaces a 6 ejercicios de GitHub.

## Estructura

```
/
├─ index.html
├─ style.css
├─ app.js
└─ assets/
   ├─ img/
   │  └─ foto.jpg        # Reemplaza por tu foto
   └─ music/
      └─ track.mp3       # Reemplaza por tu música (opcional)
```

## Publicación en GitHub Pages
1. Sube todo el contenido a tu repositorio (rama `main`).
2. En **Settings → Pages**: Source = `Deploy from a branch`; Branch = `main` / folder = `/ (root)`.
3. Guarda y espera 1–2 minutos. Tu sitio quedará disponible en `https://<tu_usuario>.github.io/<tu_repo>/`.

## Personalización
- Cambia los textos de perfil en `index.html`.
- Reemplaza `assets/img/foto.jpg` por tu fotografía.
- Reemplaza `assets/music/track.mp3` por un MP3 válido. El botón flotante controla reproducción.
- Para añadir/quitar proyectos, edita la lista `<ul class="project-grid">` en `index.html`.
