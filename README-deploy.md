Despliegue en GitHub Pages

Este repositorio contiene una página estática (index.html) y recursos asociados.

Acciones incluidas:
- Un workflow de GitHub Actions `.github/workflows/deploy-pages.yml` que publica el contenido del repositorio en GitHub Pages cuando se hace push a la rama `main`.

Pasos para activar GitHub Pages en el repositorio:
1. Ve a la configuración del repositorio en GitHub > Pages.
2. En "Source" selecciona "GitHub Actions" (el workflow añadirá el artefacto y desplegará automáticamente).
3. Guarda la configuración.
4. Haz push a `main` y revisa la pestaña Actions para ver el despliegue.

URL final: https://<tu-usuario>.github.io/<nombre-del-repo>/ (GitHub mostrará la dirección final tras el primer despliegue).

Notas:
- El workflow sube todo el contenido del repo; si deseas excluir archivos, añade reglas en el workflow o un paso de build que genere un directorio `public/` con sólo los artefactos a publicar.
- Asegúrate de que la rama `main` sea la rama por defecto del repositorio.
