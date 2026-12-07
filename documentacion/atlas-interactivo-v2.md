# Atlas interactivo y educación cartográfica · Fase 06

La Fase 05 queda registrada en `0958e22d6ff4fdf902d352e35db4dd3f342cc585` con el mensaje `feat: implement biodiversity and species knowledge sections`. La revisión de cierre comprobó publicación, interacción, experiencia y caché. La Fase 06 se mantiene local en `integracion/ecoselva-v2`.

## Experiencia del Atlas

[Territorio](../territorio.html#atlas-mapa) conserva la entrada canónica y sus fragmentos históricos. La interfaz reúne búsqueda por nombre, seis capas combinables, mapa, leyenda activa y fichas. Los paneles de capas y registros se pliegan con controles HTML. En pantallas pequeñas el Atlas ofrece el mapa con ambos paneles inicialmente plegados. La búsqueda activa la capa correspondiente al elegir un resultado. Una ficha puede abrirse desde el mapa, la búsqueda o el listado de la capa. Escape y «Volver a donde estabas» devuelven el foco al origen.

Los datos de una ficha se distinguen de su contexto, la fuente cartográfica y los enlaces de lectura. Las provincias y distritos tienen destinos precisos en [Nuestra región](../region.html#conoce-provincias). Las fichas de cobertura, ríos y humedales enlazan sus lecturas en Territorio y [Naturaleza](../naturaleza.html). Los enlaces de conservación llevan a las fichas de [Áreas protegidas](../areas-protegidas.html#explorar). El visor de conservación conserva su propia selección y metodología y enlaza de vuelta al Atlas regional.

## Lectura y fuentes

- [Cómo usar el Atlas](../territorio.html#atlas-guia) guía desde la selección de una capa hasta la comprobación de su fuente.
- [Fuentes y alcance por capa](../territorio.html#atlas-metadatos) presenta procedencia, fecha, cobertura, escala o resolución, sistema de referencia, unidad y límites de cada capa. Los metadatos ausentes se declaran como tales.
- [Lecturas del territorio](../territorio.html#atlas-lecturas) y la [práctica de paisaje](../territorio.html#territorio-actividades) mantienen sus explicaciones y referencias. La práctica distingue observar, proponer una explicación y comprobar qué conclusión respalda la evidencia.

La coincidencia espacial orienta preguntas. Para sostener una relación se necesita evidencia adicional y determinar si las fuentes son comparables. La guía también indica que los límites administrativos son educativos, que la cobertura MINAM 2015 es histórica, que los seis ríos forman una selección y que MasaAgua no equivale a un inventario completo de humedales. Los recortes de las ANP conservan sus alcances diferenciados. [Inventario cartográfico](inventario-cartografico.md).

## Correcciones de la revisión visual

La ficha de Fauna solo muestra una foto individual cuando coincide con la especie documentada en la imagen existente. Las demás fichas indican que no disponen de una fotografía individual. Cuando se explora el grupo sin ficha abierta, la figura de referencia conserva sus créditos y el nombre de la especie fotografiada.

El localizador de Nuestra región aumenta su tamaño en escritorio y reutiliza el SVG existente. Las tarjetas de provincias muestran capitales y nombres de distritos, con once fragmentos nuevos. Se mantiene el control de detalle para abrir las fichas con los minimapas.

## Rendimiento y alternativa de lectura

Inicio mantiene la vista estática ligera. Los datos del Atlas se cargan al acercarse al visor y los SVG adicionales al activar las capas correspondientes. El service worker almacena esos recursos por petición para la lectura sin conexión después de abrirlos. La [vista regional estática](../images/mapas/atlas-regional-vista.svg) y las lecturas sirven al primer acceso sin el mapa interactivo en caché. El visor de conservación mantiene su imagen estática y las fichas cuando falla la carga interactiva.

## Vista local

Desde `EcoSelva-v2-integracion` ejecuta `python herramientas/actualizar_sitio.py` y `python herramientas/preparar_publicacion.py _site/mi-atlas`. Sirve la carpeta resultante con `python -m http.server 8777 --bind 127.0.0.1 --directory _site/mi-atlas`. Usa un destino de compilación vacío y abre `http://127.0.0.1:8777/territorio.html`. La prueba del service worker en localhost se inicia añadiendo `?eco-sw-test=1` a Inicio.

## Validación de la entrega

El artefacto local `3b7d94f15817` se reprodujo en dos compilaciones de 143 archivos con huellas idénticas, incluido `.nojekyll`. El ZIP reúne 54 capturas del mismo artefacto, con su procedencia, tamaño y SHA-256.

| Control | Resultado |
| --- | --- |
| Publicación estática y generación | Aprobadas para las doce rutas. Pasaron los enlaces, metadatos, fragmentos, fuentes y descargas. |
| Cartografía | Aprobada en diez tamaños. Se comprobaron la escala gráfica, las etiquetas, la activación de capas y la carga por intención. |
| Interacción y lectura | Aprobadas. Búsqueda, selección múltiple, teclado, retorno de foco, Escape, gestos táctiles, selección antes de cargar y reintento tras un fallo de red. |
| Accesibilidad | Axe sin infracciones en los estados probados de ambos visores. Reflujo con texto al 200 % a 1440, 820, 390 y 320 px. |
| Experiencia, caché y PWA | Aprobadas. Actualización desde `da44d66ef70a`, vista estática disponible durante el primer acceso sin conexión y reapertura de una capa ya consultada. |
| Fallos detectados y corregidos | Elementos navegables de capas superpuestas que quedaban ocultos a tecnologías de asistencia, interferencia entre arrastre y Enter en conservación, y tamaño o superposición de controles en tableta y móvil. Las pruebas pasaron al repetirlas sobre el artefacto final. |
| Pruebas no ejecutadas | Firefox, Safari, dispositivos físicos y lectores de pantalla. |

## Integridad cartográfica

Se conservaron las doce rutas, los 723 identificadores de la Fase 05 (incluidos los 674 heredados registrados), las 78 referencias, los 43 archivos de datos y los 14 SVG cartográficos. Las huellas SHA-256 se calcularon con finales de línea LF en los archivos de texto. Los siete GeoJSON coinciden con la base aprobada.

| Archivo GeoJSON | SHA-256 |
| --- | --- |
| `datos/conservacion/anp.geojson` | `5f44b3395ec32d140f03aa15efafb1f5f563011bc3a1491cf1be3cbbf255cb54` |
| `datos/territorio/cobertura-vegetal.geojson` | `985f6cc8d498c0c5233b395c98b910ec565c972c98e7c214c05b95a51b5caebc` |
| `datos/territorio/distritos.geojson` | `c70433638a268cf44bfdf36d4162c819e4eaf8fc72604e5eb2cf5c540160db30` |
| `datos/territorio/limite.geojson` | `1f1fe81a52358912d400f45984ac46d6d60752afbf959036d11de07ddcef4b0c` |
| `datos/territorio/masas-agua.geojson` | `94670d0d39b5c5a7765c191dae7362bf78758e3f65c3668fce4b88a7aedf40be` |
| `datos/territorio/provincias.geojson` | `b08320925fefa6614c04d516838a3baecf17c52e4b9da35bcc0336cc7148d8e5` |
| `datos/territorio/rios.geojson` | `e3d3bc12a868f339955810717a0a1348e510e69ede4feca2ffdd5880dbfc3350` |

El ZIP incluye las 48 huellas de los archivos cotejados y el registro de procedencia de las capturas. Las escalas y fechas ausentes y los problemas geométricos de cobertura están documentados en el [inventario cartográfico](inventario-cartografico.md).

## Alcance de las huellas del artefacto

El CSV compara 48 recursos versionados con la base científica. De esos recursos, 32 tienen una copia en el sitio local y 16 pertenecen solo a los insumos o a la trazabilidad del repositorio. Una celda vacía en `sha256_artefacto_lf` significa que el empaquetador excluyó el recurso sin referencias públicas. Su huella de fuente permanece disponible.

| Recursos excluidos | Motivo |
| --- | --- |
| `cobertura-vegetal.geojson`, `limite.geojson`, `masas-agua.geojson`, `rios.geojson` | Cuatro insumos geométricos. El visor usa sus derivados SVG, incluidos el mapa base y el SVG de cobertura. Los GeoJSON de provincias, distritos y conservación sí alimentan el visor. |
| `capas-adicionales.svg`, `cobertura-bosques.svg` | Dos SVG previos a los recursos específicos de `datos/presentacion/`. Se usan para comprobar la concordancia de las capas publicadas. |
| `CobVeg_180615.shp.xml` | Metadatos del proveedor preservados como evidencia del insumo de cobertura. |
| `bosques-capa-config.json`, `cobertura-categorias.json`, `cobertura-descripciones.json`, `cobertura-trazabilidad.json` | Configuración, registros y trazabilidad de cobertura. El visor emplea sus modelos de consulta ya referenciados. |
| `fichas-escenas.json`, `fichas.json`, `presentacion-escenas.json`, `presentacion-profesional.json`, `referencia-contextual.json` | Modelos preservados para documentación o preparación. La página importa los registros activos, las etiquetas, las descripciones y las lecturas que referencia. |

Los 16 recursos se encuentran en `datos/territorio/`. Incorporarlos a la publicación duplicaría recursos o expondría insumos que la interfaz no consulta.

## Archivos de la entrega

- `territorio.html`, `territorio.css` y `territorio.js` contienen el Atlas regional, su guía, búsqueda y fichas. `areas-protegidas.html`, `areas-protegidas.css`, `areas-protegidas.js` y `ecoselva.js` contienen los ajustes del visor de conservación.
- `region.html`, `region.css`, `fauna.html`, `fauna.css` y `herramientas/actualizar_fauna.py` contienen las correcciones de la revisión visual. `service-worker.js` identifica la caché de la Fase 06.
- El sitio local está en `_site/fase-06/publicable/`. Con la vista detenida, ejecuta `python -m http.server 8777 --bind 127.0.0.1 --directory _site/fase-06/publicable` y abre `http://127.0.0.1:8777/territorio.html`.
- El ZIP de revisión es `_site/fase-06/EcoSelva-Revision-Visual-Fase-06.zip`.

## Revisión de cierre para el punto de restauración

En la versión local `74448b8fa06e`, los controles pasan encima del mapa a 768, 820, 900 y 1024 px. El panel usa tres columnas en esos anchos, dos a 390 px y una a 320 px, con las seis casillas en el flujo de la página. Las leyendas quedan completas sin un recorte interno. La vista inicial muestra Provincias, y Restablecer mapa vuelve a esa vista. Los controles permiten desactivar Provincias. Cuando se consulta otra capa, se puede seleccionar su geometría sin que el interior de un polígono provincial capture el clic. Los límites y el acceso por teclado a Provincias siguen disponibles.

En Fauna, la ficha sin foto ocupa todo el ancho del grupo y mantiene el aviso sobre la ausencia de una imagen individual. El control de lectura verifica que la foto acreditada reaparezca al volver al animal documentado.

Se comprobaron visualmente los tamaños intermedios y las seis capas en móvil. Las suites esenciales de publicación, cartografía, interacción, lectura, experiencia y caché se ejecutaron durante el cierre. Las fuentes, geometrías y rutas se cotejaron con la base aprobada.
