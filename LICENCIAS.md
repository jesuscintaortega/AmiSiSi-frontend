# Licencias y Derechos de Autor — Proyecto AmiSiSi
### Creado por Jesús Cinta Ortega — CEO de AmiSiSi

Este documento detalla la autoría, fuente original, tipo de licencia, modificaciones técnicas y métricas de optimización aplicadas a todos los recursos multimedia incluidos en el proyecto **AmiSiSi** (archivos optimizados en `src/media/` y originales en `media-bruto/`), cumpliendo estrictamente con las condiciones legales de cada licencia.

---

## 1. Fotografías e imágenes (`src/media/img/`)

| Archivo en producción | Archivo bruto original | Autor | Fuente | Licencia | Modificaciones realizadas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cazadora.webp` (JPEG de respaldo en `media-bruto/`) | `pexels-gaith-reo-2471988-4091883.jpg` | Gaith Reo | [Pexels](https://www.pexels.com/es-es/foto/ciudad-moda-hombre-acera-4091883/) | [Pexels License](https://www.pexels.com/es-es/license/) (Uso libre gratuito) | WebP reescalado a 433 × 700 px, sin metadatos y calidad 80. |
| `sudadera.webp` (JPEG de respaldo en `media-bruto/`) | `pexels-modelstma-20752934.jpg` | TMA Management (`@modelstma`) | [Pexels](https://www.pexels.com/photo/20752934/) | [Pexels License](https://www.pexels.com/es-es/license/) (Uso libre gratuito) | WebP reescalado a 467 × 700 px, sin metadatos y calidad 80. |
| `pantalon.webp` (JPEG de respaldo en `media-bruto/`) | `pexels-ahcapture-29817645.jpg` | Alireza Heidarpour (`@ahcapture`) | [Pexels](https://www.pexels.com/es-es/foto/joven-con-capucha-en-entorno-urbano-29817645/) | [Pexels License](https://www.pexels.com/es-es/license/) (Uso libre gratuito) | WebP reescalado a 526 × 700 px, sin metadatos y calidad 80. |
| `Nubes.png` | `Nubes.png` | Generada con Google Gemini | [Google Gemini](https://gemini.google.com/) | Uso libre (contenido generado por IA) | Imagen de fondo corporativa conservada como identidad visual de la marca. |

---

## 2. Iconos Vectoriales SVG (`src/media/img/`)

| Archivos optimizados | Autor | Fuente | Licencia | Modificaciones realizadas |
| :--- | :--- | :--- | :--- | :--- |
| `search.svg`, `cart2.svg`, `person.svg`, `house.svg`, `list.svg`, `box-arrow-right.svg` | The Bootstrap Authors | [Bootstrap Icons](https://icons.getbootstrap.com/) | [MIT License](https://github.com/twbs/icons/blob/main/LICENSE) | Limpieza y minificación de código SVG con SVGOMG. |

---

## 3. Audio (`src/media/audio/`)

| Archivo optimizado | Archivo bruto original | Título y Autor | Fuente | Licencia | Modificaciones realizadas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `jazz-fondo.mp3` / `jazz-fondo.ogg` | `564001__migfus20__jazz-background-music-loop.mp3` | *Jazz Background Music Loop* — **Migfus20** (Schwarzenegger Belonio) | [Freesound](https://freesound.org/people/Migfus20/sounds/564001/) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (Reconocimiento 4.0 Internacional) | Recorte a 45 s, normalización a -3,0 dB y desvanecimiento de entrada/salida. MP3 Estéreo (96 kbps, 44100 Hz) y OGG Vorbis (44100 Hz, estéreo) como formatos alternativos. |
| `click-teclado.mp3` | `766639__stavsounds__keyboard_tactile_8.ogg` | *Keyboard_Tactile_8* — **StavSounds** | [Freesound](https://freesound.org/people/StavSounds/sounds/766639/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) (Dominio Público) | Normalización a -1,0 dB en Audacity y exportación a MP3 Mono (96 kbps, 44100 Hz). |

---

## 4. Vídeo (`src/media/video/`)

| Archivo optimizado | Archivo bruto original | Autor | Fuente | Licencia | Modificaciones realizadas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `promo-amisisi.mp4` / `promo-amisisi.webm` | `10352446-uhd_4096_2160_25fps.mp4` | **cottonbro studio** | [Pexels](https://www.pexels.com/video/10352446/) | [Pexels License](https://www.pexels.com/es-es/license/) (Uso libre gratuito) | MP4 H.264 a 1080p y WebM VP8 a 1280 × 676, ambos de unos 24 s, ofrecidos en orden de preferencia con respaldo entre formatos. |

---

## 5. Formatos y tamaños de producción

| Recurso | Formato servido primero | Respaldo | Pesos en disco |
| :--- | :--- | :--- | :--- |
| Fotografías de categorías | WebP | JPEG original en `media-bruto/img/` | WebP: 26.854 B, 38.826 B y 16.114 B. |
| Música jazz (45 s) | OGG Vorbis | MP3, 96 kbps | OGG: 594.492 B; MP3: 541.088 B. |
| Vídeo promocional | WebM VP8 | MP4 H.264 | WebM: 2.938.274 B; MP4: 4.584.953 B. |
| Efecto de teclado | MP3 | — | 3.448 B. |
| Iconos vectoriales | SVG | — | 2.419 B para los seis iconos. |

El navegador usa la primera fuente que admite; los archivos de respaldo no se descargan en navegadores que reproducen/decodifican el formato principal. Los JPEG originales se conservan como fallback de compatibilidad; los navegadores con soporte WebP descargan las versiones optimizadas. Los tres WebP suman 81.794 B, frente a 6.630.745 B de las fotografías originales (reducción aproximada del 98,8 % para navegadores compatibles). El WebM ocupa aproximadamente un 35,9 % menos que el MP4. El fondo corporativo `Nubes.png` (1.433.444 B) se conserva como recurso visual independiente.

---

## Notas legales
* **Atribución CC BY 4.0:** La pista *Jazz Background Music Loop* de **Migfus20** se utiliza bajo licencia [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/), acreditando al autor original e indicando expresamente las modificaciones de recorte, normalización y compresión aplicadas.
* **Dominio Público (CC0) y Licencias Libres:** El efecto de teclado de **StavSounds** está liberado en dominio público (CC0 1.0), los iconos vectoriales de **The Bootstrap Authors** se usan bajo licencia libre MIT, las fotografías y el vídeo de **Pexels** se emplean conforme a la Pexels License y el fondo `Nubes.png` es una imagen generada con Google Gemini para el proyecto.