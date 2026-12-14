# AmiSiSi - Maquetación Front-End 

Este repositorio contiene la maquetación front-end del e-commerce **AmiSiSi**, basada en los diseños interactivos creados previamente en Figma. El proyecto cumple con los estándares de diseño responsive, accesibilidad semántica e incluye un sistema de tematización (Modo Claro / Modo Oscuro).

##  Tecnologías Utilizadas
* **HTML5:** Estructura semántica validada y accesible (incluyendo roles ARIA).
* **SCSS / CSS3:** Arquitectura modular, uso de variables y anidamiento para personalizar la UI.
* **Bootstrap 5:** Framework base utilizado para el sistema de rejilla (Grid de 12 columnas) y componentes responsivos, con variables sobreescritas desde SCSS para aplicar la identidad corporativa.
* **JavaScript:** Lógica de manipulación del DOM para alternar el Modo Oscuro.
* **Multimedia:** Vídeo WebM con respaldo MP4 y controles nativos, imágenes WebP con fallback JPEG, música jazz OGG/MP3 con un botón compacto para activar/silenciar y efecto de teclado.

##  Estructura del Proyecto
El repositorio sigue la estructura requerida:
* `/src/index.html`, `/src/carrito.html`, `/src/formulario.html`: Archivos principales con la estructura semántica.
* `/src/scss/`: Directorio que contiene la arquitectura modular de Sass y las variables de diseño.
* `/src/css/`: Directorio que contiene el archivo `custom.css` final compilado y minificado.
* `/src/js/`: Scripts funcionales básicos.
* `/src/media/img/`: Assets gráficos e imágenes del proyecto.
* `/src/media/audio/` y `/src/media/video/`: Recursos multimedia adicionales.
* `/media-bruto/`: Archivos fuente originales antes de optimizarlos para producción.

El vídeo promocional se reproduce en bucle, silenciado y con controles nativos. La música de fondo comienza silenciada y se controla desde un botón compacto en la esquina del vídeo: el primer toque activa el sonido y los siguientes lo silencian o lo reactivan. El volumen se limita al 12 %; si el navegador bloquea el autoplay silenciado, el primer toque inicia la música con sonido. El navegador selecciona WebM/OGG cuando los admite y conserva MP4/MP3 como alternativas. Las imágenes de categoría usan WebP con JPEG de respaldo. El vídeo usa `preload="metadata"` y la pista de fondo `preload="auto"`.

El informe de testing y las capturas actuales de dos navegadores y dos perfiles de dispositivo están en [TESTING.md](./TESTING.md) y [TESTING.pdf](./TESTING.pdf). El informe registra también los avisos observados en las consolas y las comprobaciones que no se han forzado.

##  Instrucciones para Compilar Sass
El proyecto está configurado para compilarse fácilmente. Si otro desarrollador necesita hacer cambios en los estilos, debe seguir estos pasos:

1. Abrir el proyecto en **Visual Studio Code**.
2. Instalar la extensión **Live Sass Compiler** (de Glenn Marks).
3. Abrir la carpeta `/src/scss` y realizar los cambios necesarios en el archivo `custom.scss` o sus parciales.
4. Hacer clic en el botón **"Watch Sass"** situado en la barra de estado inferior de VS Code.
5. Configurar la compilación para actualizar `/src/css/custom.css`.

##  Tematización (Modo Oscuro)
La interfaz soporta un cambio de tema dinámico. A través de un script JS enlazado al botón de la barra de navegación, se alterna el atributo `data-bs-theme="dark/light"` en la etiqueta HTML. Los estilos de Sass están configurados para responder a este atributo y cambiar de forma fluida el color de fondo, tipografías y contenedores translúcidos (efecto glassmorphism).

##  Validación W3C
El código fuente ha sido refactorizado y validado mediante las herramientas oficiales del W3C, garantizando la ausencia de errores estructurales y de jerarquía.

### Validación HTML
Se han validado independientemente las tres vistas principales del proyecto, obteniendo 0 errores en todas ellas:

**1. Página de Inicio (index.html)**

![Validación Index](src/media/img/validacion-index.png)

**2. Página del Carrito (carrito.html)**

![Validación Carrito](src/media/img/validacion-carrito.png)

**3. Página de Usuario (formulario.html)**

![Validación Formulario](src/media/img/validacion-formulario.png)

### Validación CSS
La hoja de estilos compilada final también ha sido validada sin errores:

![Validación CSS W3C](src/media/img/validacion-css.png)