# Ciencia y conocimiento regional · Fase 08

La Fase 07 se cerró en `3b2f1a4fa1a16621ef46964553382d14599ff1a7` con el mensaje `feat: implement environmental knowledge and conservation sections`. El artefacto de partida `73c36534bfd7` contiene las seis fichas de Áreas protegidas con nombre único, lectura en dos columnas en escritorio y navegación interna. [Informe de Ambiente y conservación](ambiente-conservacion-v2.md#revisión-de-cierre-de-áreas-protegidas).

## Accesos principales

| Destino | Contenido |
| --- | --- |
| [Ciencia](../ciencia.html) | Presentación regional, investigaciones, Biblioteca, datos, métodos, fuentes y colaboración científica. |
| [Investigación de Rockwell](../ciencia.html#estudio-rockwell-2015) | Castaña y extracción de madera en cinco concesiones. |
| [Investigación de Thomas](../ciencia.html#estudio-thomas-2017) | Estimaciones de los recolectores de castaña, contraste con mediciones y límites. |
| [Biblioteca](../biblioteca.html) | Catálogo original de 78 fuentes. [Documentación de Biblioteca](biblioteca-digital-v2.md). |
| [Datos](../ciencia.html#ciencia-datos) | Indicadores de Castaña, CSV, JSON, Atlas regional y metadatos por capa. |
| [Métodos](../ciencia.html#metodos-investigacion) | Observación, imágenes satelitales y SIG, con acceso al monitoreo ambiental. |
| [Fuentes y metodología](../fuentes-metodologia.html) | Procedencia, límites, metadatos cartográficos y criterios de uso. Los ocho bloques anteriores conservan sus identificadores. |
| [Colaboración científica](../ciencia.html#colaboracion-cientifica) | Información para aportar un estudio, con acceso a la sección original de colaboración. |

Las migas conectan Ciencia, Biblioteca y Fuentes y metodología. El menú, el buscador, el sitemap y la caché incluyen la nueva página. [Inicio](../index.html#investigaciones) conserva el fragmento histórico, los accesos breves y el vídeo silencioso aportado al proyecto con su control original. El vídeo acompaña la entrada y no se usa como evidencia de los estudios.

## Plantilla de investigación explicada

Cada ficha incluye el problema y la pregunta, el área de estudio, el método, los resultados de los autores, una lectura de EcoSelva, los límites y la referencia con título original, autores, año, revista y DOI. Ambas se prepararon con los artículos completos. Los nuevos textos sintetizan la evidencia para un público general y enlazan a las publicaciones para ampliar el examen.

En Rockwell, el análisis de las cinco concesiones y la señal de la concesión con mayor intensidad se presentan por separado. La tabla 1 y la sección de Resultados atribuyen p = 0,09 a la intensidad de extracción en el modelo conjunto. El resumen menciona ese valor junto con la concesión de mayor intensidad. La ficha sigue la tabla 1 y describe la asociación negativa de esa concesión según Resultados y Discusión. El resumen y el cuerpo también usan años distintos para las cosechas, de modo que la ficha mantiene el alcance de dos cosechas. [Artículo original de Rockwell y colaboradores, 2015](https://doi.org/10.1371/journal.pone.0135464).

En Thomas, las estimaciones de cosecha se distinguen de los pesos de campo. Los autores reutilizaron parte de las mediciones de Rockwell en el subconjunto emparejado. La ficha explica por qué ese contraste no debe contarse como evidencia independiente. [Artículo original de Thomas y colaboradores, 2017](https://doi.org/10.1371/journal.pone.0183743) · [Figura del contraste](https://doi.org/10.1371/journal.pone.0183743.g002).

## Fechas y límites

Los datos originales, los registros compilados, los derivados y las representaciones educativas tienen alcances distintos. La lectura cartográfica y los registros de Castaña conservan sus fuentes y herramientas. La página de metodología distingue observación, registro, publicación e incorporación, mantiene los criterios de protección de información sensible sobre pueblos indígenas en aislamiento y enlaza a los créditos visuales.

## Vista local

El artefacto está en `_site/fase-08/publicable/`. Desde el worktree de integración, sirve ese directorio con `python -m http.server 8782 --bind 127.0.0.1 --directory _site/fase-08/publicable` si la vista está detenida. Abre `http://127.0.0.1:8782/ciencia.html`. El paquete de revisión está fuera del artefacto, en `_site/fase-08/EcoSelva-Revision-Visual-Fase-08.zip`.

## Verificación de entrega

El artefacto local `66eaa50893eb` se reprodujo en dos compilaciones de 147 archivos idénticos, incluido `.nojekyll`. El ZIP contiene 44 capturas originales de la compilación final, con ruta, estado, resolución, versión y SHA-256. Su SHA-256 es `86413f5a64e759a606b5b73cef67dc8c3631807dba7d8b178ab1145ea59c2b47`.

| Control | Resultado |
| --- | --- |
| Publicación y preservación | Aprobadas. Trece rutas, 758 identificadores heredados, 78 registros con IDs y URL, 43 archivos de datos, siete GeoJSON y 14 SVG cartográficos conservados. Las 48 huellas comparadas se incluyen en el ZIP, 32 de ellas con copia en el artefacto. |
| Cartografía, interacción, lectura, experiencia y caché | Aprobadas. Se verificaron los dos visores, la navegación y los fragmentos anteriores, el vídeo y la pausa en Inicio, el foco, Escape y la recuperación de un fallo de red en el Atlas. |
| Accesibilidad y reflujo | Axe sin infracciones en los estados comprobados de Ciencia, Biblioteca y Metodología. Texto al 200 % a 1440, 820, 390 y 320 px. En las primeras pruebas, Ciencia desbordaba a 820 px y Biblioteca a 320 px. Se corrigió el ajuste de los textos y se repitieron las comprobaciones sobre el artefacto final. |
| Biblioteca | Aprobados los filtros combinados, el conteo, orden, restablecimiento, estado vacío, enlaces profundos, originales y visor de documentos. Se comprobó la copia con portapapeles real y con selección manual en caso de bloqueo, y el RIS UTF-8 individual y por selección con DOI y nombres completos. |
| Sin JavaScript y actualización PWA | Aprobadas. Las tres lecturas científicas conservan el contenido, las fuentes y controles nativos. La PWA se actualizó de `73c36534bfd7` a `66eaa50893eb` y el filtro de Biblioteca funcionó sin conexión. |
| Pruebas no ejecutadas | Firefox, Safari, dispositivos físicos, lectores de pantalla e importación de RIS en Zotero o EndNote. |

Los archivos de interfaz principales son `ciencia.html`, `ciencia.css`, `biblioteca.html`, `biblioteca.css`, `biblioteca.js`, `fuentes-metodologia.html`, `metodologia.css`, `metodologia.js`, `index.html` y `portada.css`. El generador de Biblioteca sincroniza el catálogo desde el registro original. El generador de navegación, `busqueda.js`, `sitemap.xml`, `service-worker.js` y sus paquetes mantienen los accesos y la lectura sin conexión.
