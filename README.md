# La Taberna del Órdago · 16.6 Web

Mus, Tute, Brisca y Chinchón en el navegador, con la mesa única, el visor
Mesa y los Chinos. No se necesita cuenta para jugar. Esta es la versión
local contra la IA, no un juego multijugador por Internet.

## Publicar en GitHub Pages

1. Crea un repositorio público aparte, por ejemplo `la-taberna-del-ordago`.
   Las páginas de un repositorio público se pueden abrir con un enlace.
2. Sube **el contenido de este ZIP descomprimido** a la raíz de la rama
   `main`, incluidos `index.html`, `motor-1.bin`, `motor-2.bin` y
   `.nojekyll`. No subas el ZIP sin descomprimir ni dejes los archivos
   dentro de otra carpeta. Todas las piezas están por debajo del límite
   de subida por archivo de la web de GitHub.
3. En **Settings → Pages**, elige **Deploy from a branch**, selecciona
   **main → /(root)** y guarda. Comparte la dirección que GitHub muestre
   en esa misma pantalla cuando acabe el despliegue. Usa siempre HTTPS.
4. Abre esa dirección en Safari del iPhone y pulsa **Jugar**. El botón
   **Instalar en mi móvil** indica cómo añadirla a la pantalla de inicio.
   En iPhone, se hace desde **Compartir → Añadir a pantalla de inicio**.

Primera apertura: el navegador descarga los archivos del juego (unos 56 MB
sin compresión de servidor). Una vez guardados, el navegador puede volver
a abrirlo sin conexión mientras conserve su caché. Los ajustes se guardan
localmente. En móvil se recomienda jugar en horizontal y la web arranca
con ahorro de energía. Requiere WebGL 2.

- GitHub Pages: https://docs.github.com/pages/getting-started-with-github-pages/creating-a-github-pages-site
- Instalación desde Safari: https://support.apple.com/es-es/guide/iphone/iphea86e5236/ios
- Avisos de terceros: archivos LICENCIA-*.txt y AVISOS-GODOT.txt.
