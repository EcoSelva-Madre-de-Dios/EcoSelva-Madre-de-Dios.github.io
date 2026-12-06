# Nuestra región · Fase 04 de EcoSelva 2.0

La fase aplica el sistema editorial de EcoSelva a Nuestra región e Historia. El trabajo local parte del cierre de la Fase 03 en `838b4b4ddcb7a35ce36c6b96923084a69517106e` sobre `integracion/ecoselva-v2`. [Portada aprobada](redisenio-portada-v2.md) · [Sistema de diseño](sistema-diseno-v2.md)

## Organización de la lectura

| Lugar | Función |
| --- | --- |
| Inicio | Conservar las cifras territoriales principales y una entrada breve para explorar la región. |
| Nuestra región | «Madre de Dios, un territorio vivo» presenta ubicación, provincias, paisajes, Historia, pueblos, cultura y sociedad. El localizador y las fichas son los componentes regionales existentes, con sus créditos y fuentes. |
| Historia | Aplicar el sistema editorial compartido a los seis capítulos y dar acceso a la línea de tiempo, los filtros, los 17 hitos, las cinco fichas de pueblos, las preguntas, la Ley N.º 1782 y las fuentes. |
| Territorio | Mantener las lecturas completas sobre geografía y personas, la práctica de paisaje y el visor de seis capas. Región enlaza esas lecturas en contexto. |

La entrada regional permite descubrir la ubicación y las provincias, comprender relaciones entre paisajes y personas y profundizar mediante las lecturas completas, las actividades y las fuentes. Conserva la procedencia de fotografías, emblemas y mapas, la diferencia entre límites de referencia y demarcación oficial y los criterios para información de pueblos indígenas en aislamiento. [Control territorial](control-datos-conoce.md) · [Control de Historia](control-historia.md) · [Inventario cartográfico](inventario-cartografico.md)

## Rutas, componentes y datos

- `region.html` es la canónica regional. La cabecera y el pie proceden del generador compartido. Inicio conserva los 86 puentes previos y suma 21 puentes regionales con una alternativa manual. Los fragmentos del diálogo antiguo llevan a la sección de provincias y los de fuentes a su bloque común.
- Los IDs de las provincias identifican sus fichas en Región. El diálogo reutiliza los controles existentes. La ficha conserva el elemento HTML desplegable como alternativa.
- Biblioteca, Metodología y las fuentes en contexto siguen enlazadas. Los datos originales y las geometrías sirven como referencia. El [inventario de rutas](inventario-rutas.md) documenta los destinos.
- La figura de Inicio usa `images/mapas/atlas-regional-vista.svg`. El generador toma el contorno y las etiquetas de `datos/presentacion/mapa-base.svg` y los tres trazados de `datos/presentacion/provincias.svg`. La figura define su propio fondo, rellenos y trazos para leerse cuando el SVG se carga como imagen fuera de los estilos del visor. Los valores de los trazados se conservan en la copia. El visor de seis capas, sus geometrías y sus datos siguen en Territorio. [Generador de la vista](../herramientas/generar_vista_atlas.py)

## Vista local

Desde `EcoSelva-v2-integracion`, prepara el directorio de salida en una ubicación vacía y sirve el artefacto por HTTP local.

~~~powershell
python -X utf8 herramientas/actualizar_sitio.py
python -X utf8 herramientas/preparar_publicacion.py _site/fase-04/publicable
python -m http.server 8765 --bind 127.0.0.1 --directory '_site/fase-04/publicable'
~~~

Abre [Inicio local](http://127.0.0.1:8765/), [Nuestra región](http://127.0.0.1:8765/region.html), [Historia](http://127.0.0.1:8765/historia.html) y [Territorio](http://127.0.0.1:8765/territorio.html).

## Verificaciones de aceptación

- Confirmar las diez rutas canónicas, los 25 destinos por cabecera, los enlaces internos, los puentes de las fases anteriores y los nuevos destinos regionales.
- Probar provincias y enlaces profundos en escritorio y móvil. Comprobar apertura, Escape, retorno de foco, lectura sin JavaScript y desplazamiento hasta el último destino del menú.
- Verificar los capítulos, filtros, documentos, créditos y enlaces de fuentes en Historia y las seis capas, leyendas, zoom, metadatos y práctica en Territorio.
- Comparar referencias y recursos científicos con el punto de restauración. Comprobar el mapa de Inicio en el navegador y revisar contraste, ampliación de texto y carga de fuentes locales.

## Resultados en el artefacto local

| Comprobación | Resultado |
| --- | --- |
| Restauración y compilación | Fase 03 registrada en `838b4b4ddcb7a35ce36c6b96923084a69517106e`. Artefacto `b8d9d5ee2975` reproducido en 137 archivos con huellas SHA-256 coincidentes. |
| Rutas y datos | Diez canónicas, 25 destinos por cabecera, 86 puentes previos de Inicio, nueve de Territorio y 21 accesos regionales heredados. Se mantuvieron los 43 archivos de datos, siete GeoJSON, 78 registros bibliográficos y las descargas de Castaña. |
| Región e Historia | Tres fichas, localizador, fuentes y retorno de foco con Escape. El puente de Manu y su desplegable nativo funcionaron con toque y JavaScript desactivado. Historia conserva seis capítulos, 17 hitos, cinco fichas de pueblos, las preguntas y las citas. |
| Interacción y accesibilidad | Las diez rutas pasaron la suite compartida a 320, 390, 820 y 1440 px. Axe registró cero hallazgos en 16 combinaciones de Inicio, Región, Historia y Territorio. Se comprobó texto al 200 % y desplazamiento hasta el último destino del menú a 320 × 440 px. |
| Atlas | Pasaron las comprobaciones de capas, etiquetas y escala en ocho tamaños. La vista de Inicio pasó de 601 471 a 68 124 bytes. Chromium dibujó el SVG como imagen con fondo y límites visibles. El generador conserva el contorno departamental y los tres trazados provinciales. |
| PWA, caché y lectura | Pasaron las suites de experiencia y caché. La actualización de `c1260cd0434e` a `b8d9d5ee2975` permitió abrir Región, su fotografía y el localizador sin conexión. La suite de lectura pasó a 320, 390 y 1440 px. |

Se guardaron 41 PNG en `_site/fase-04/capturas/`, incluidos Inicio con la vista del Atlas, Nuestra región, las fichas provinciales, Historia, la Ley N.º 1782 y el menú con texto ampliado. La verificación visual y funcional se realizó en Chromium. Queda pendiente la revisión en otros motores, lectores de pantalla y dispositivos físicos.

El adjunto recibido termina en el encabezado «9. Navegación y rutas». La integración aplica las secciones recibidas y conserva los accesos anteriores. El árbol de trabajo contiene la Fase 04 para revisión local.
