# Rediseño de Inicio de EcoSelva 2.0

La dirección editorial científica amazónica se aplica a Inicio y a la interfaz compartida de las nueve rutas. El punto de restauración de la Fase 02 es `d56706d934b571ac01da4311570f70c9dce92f62`.

## Inventario previo y destinos de migración

| Bloque anterior | Destino en la Fase 03 | Contenido y comportamiento que se conservan |
| --- | --- | --- |
| `#inicio`, presentación | Presentación regional | El fragmento, el propósito educativo y la entrada a Conoce. El nuevo H1 explicita Madre de Dios. |
| `#conoce-madre-de-dios` y ubicación | Madre de Dios en cifras y Conoce nuestra región | Superficie aproximada, tres provincias, once distritos, capital, localizador, fuentes y las notas de alcance. |
| `#conoce-provincias`, sus tres fichas y `#conoce-modal` | Conoce nuestra región | Detalles nativos, mejora de diálogo, emblemas, minimapas, capitales, distritos y créditos. |
| Geografía, historia y personas | Conoce nuestra región | `#conoce-geografia`, `#conoce-historia`, `#conoce-personas` y todos sus destinos. |
| `#programas`, `#biodiversidad` y fauna | Conoce nuestra región, recorrido Naturaleza | Pestañas, listados, fichas, cifras con sus alcances, créditos y enlaces parametrizados de fauna. |
| `#explora-madre-de-dios` y conexiones | Atlas interactivo e Historias | Accesos a capas, ambientes y fuentes. El río Tambopata acompaña la lectura sobre paisajes en Historias. |
| `#sabias-que` y diálogo de historias | Historias de nuestra Amazonía | Colección, citas, imágenes acreditadas y notas completas en los detalles disponibles en el HTML. |
| `#seguir-explorando` y `#biblioteca` | Ciencia y conocimiento | El bloque de rutas cruzadas y la entrada a Biblioteca, Atlas y Castaña. |
| `#ambiente` | Ambiente y conservación | Cuatro recorridos y sus destinos específicos. Se añaden entradas a Áreas protegidas y manejo. |
| `#investigaciones` | Ciencia y conocimiento | Acceso a Rockwell y Thomas, vídeo y control de pausa, aportes y acceso a fuentes. |
| `#quienes-somos`, `#colabora` y `#contacto` | Sobre EcoSelva y pie | Misión, visión, responsabilidad, colaboración, privacidad, contacto, fecha de revisión y créditos. |
| Puentes históricos y fragmentos directos | Destinos vigentes | El registro conserva los 86 puentes de Inicio, los nueve de Territorio y las nueve rutas canónicas. |

La práctica de lectura del paisaje, Flora, Historia y el glosario de Castaña alimentan una entrada de Aula con acceso a sus recursos existentes. [Arquitectura aprobada](arquitectura-informacion-v2.md) · [Inventario de rutas](inventario-rutas.md)

## Diferencias frente al prototipo

La cabecera pública aplica A clara. Los grupos pequeños tienen un panel compacto y Naturaleza utiliza dos columnas en escritorio. El panel móvil integra Sobre EcoSelva. El buscador reutiliza los resultados existentes, el diálogo y el retorno de foco. La marca conserva el símbolo y el nombre legible.

La portada usa el texto regional aprobado, reduce la separación inicial y adelanta los indicadores territoriales. La fotografía acredita a Carine06, fecha, original, licencia, reducción y encuadre. El localizador, la figura cartográfica y los esquemas existentes acompañan las entradas temáticas. El catálogo proporciona el total visible de Biblioteca al generar. El comunicado se pliega por defecto y mantiene su preferencia de cierre anterior. La galería conserva su variante oscura y el cambio de tema en documentación.

## Tipografías locales

| Archivo | Función | Bytes | Origen |
| --- | --- | ---: | --- |
| `tipografias/source-serif-4-600-latin.woff2` | Source Serif 4, peso 600 y tamaño óptico 36, titulares | 21 688 | [Adobe vía Google Fonts](https://fonts.gstatic.com/s/sourceserif4/v15/vEFy2_tTDB4M7-auWDN0ahZJW3IX2ih5nk3AucvUbf2OAVIJmeUDygwjisltnhtdDg.woff2) |
| `tipografias/inter-latin.woff2` | Inter variable 400–800, texto, controles y datos | 48 256 | [Inter vía Google Fonts](https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2) |
| `tipografias/inter-italic-latin.woff2` | Inter cursiva variable 400–700, créditos y nombres científicos | 51 832 | [Inter cursiva vía Google Fonts](https://fonts.gstatic.com/s/inter/v20/UcC53FwrK3iLTcvneQg7Ca725JhhKnNqk6L5UUM.woff2) |

Los archivos WOFF2 latinos cubren ñ, tildes, diéresis y signos de apertura. Se usan Georgia y Segoe UI o la fuente de sistema como alternativas. La publicación conserva los avisos SIL OFL 1.1. [Licencia Source Serif](../tipografias/source-serif-OFL.txt) · [Licencia Inter](../tipografias/inter-OFL.txt) · [Proyecto Source Serif](https://adobe-fonts.github.io/source-serif/) · [Proyecto Inter](https://rsms.me/inter/)

## Archivos principales

- `index.html`, `portada.css` y `assets/eco-portada.css` definen Inicio.
- `tokens.css`, `navegacion.css`, `navegacion.js`, `busqueda.js` y las fuentes de `aviso-piloto` sirven la interfaz compartida. Los paquetes CSS y JS se regeneran desde sus fuentes.
- `herramientas/actualizar_navegacion.py`, `actualizar_biblioteca.py` y `actualizar_assets.py` mantienen el HTML y los paquetes reproducibles. `service-worker.js` actualiza la caché del portal.
- Las pruebas estática, de lectura e interacciones conservan las verificaciones de rutas, fuentes y datos. Comprueban el orden nuevo, la foto prioritaria y los 25 destinos.

## Vista local

Desde el worktree `EcoSelva-v2-integracion` ejecuta:

~~~powershell
python -m http.server 8765 --bind 127.0.0.1 --directory '_site/fase-03/publicable'
~~~

Abre [Inicio local](http://127.0.0.1:8765/). Las capturas están en `_site/fase-03/capturas/`.

## Resultado de las verificaciones

| Comprobación | Resultado |
| --- | --- |
| Generación reproducible | Aprobada. Dos compilaciones de `c1260cd0434e` coincidieron por SHA-256 en sus 135 archivos. Incluyen 134 recursos y `.nojekyll`. La documentación conserva únicamente el inventario cartográfico ya enlazado desde el portal. |
| Estática y sintaxis | Aprobadas. El verificador del sitio y la prueba de caché pasaron. Node comprobó la sintaxis de 55 archivos JS y CJS. |
| Rutas, citas y datos | Aprobadas. Nueve canónicas, conjuntos de identificadores previos, 25 destinos por cabecera, 86 puentes de Inicio y nueve de Territorio. Se comprobaron las referencias previas, 78 registros bibliográficos, 43 archivos de datos, siete GeoJSON, cinco indicadores, nueve referencias de Castaña y las descargas CSV y JSON. |
| Interacciones y lectura | Aprobadas en Chromium. Las nueve rutas se recorrieron a 320, 390, 820 y 1440 px. Pasaron teclado, foco, búsqueda, aviso, diálogos, accesos de fauna, recarga sin scripts y pruebas de lectura en tres anchos. |
| Contraste, reflujo y toque | Axe registró cero hallazgos en Inicio a los cuatro tamaños comprobados. La suite compartida pasó en las nueve rutas. Se comprobó texto al 200 % y el menú a 320 × 440 px con texto ampliado. Los controles principales midieron al menos 44 × 44 px y el toque del menú abrió y cerró el panel. |
| Atlas y visores | Aprobados. Ocho tamaños con capas, escalas y etiquetas. Los cuerpos editoriales de las ocho rutas interiores conservan el HTML previo al separar cabecera, pie y enlaces de tipografía. |
| Tipografía y rendimiento | Chromium confirmó Source Serif 4 e Inter como fuentes renderizadas y cargó redonda y cursiva para una muestra en español. En la primera pantalla se descargaron 69 944 bytes de fuentes y el vídeo se mantuvo diferido. Se eligió WebP de 768 px en tableta y móvil y JPEG de 1280 px en escritorio. El CLS local observado se situó entre 0,002 y 0,026 en las cuatro mediciones. |
| PWA | Aprobada la actualización de `f82bf1ae2fe5` a `c1260cd0434e` en el mismo origen local y la recarga sin conexión con foto y tipografía de Inicio. |
| Revisión en otros entornos | Pendiente en otros motores, lectores de pantalla, dispositivos físicos y medición de rendimiento de campo. |

## Archivos y capturas

Se modificaron las nueve páginas canónicas. Las fuentes editables son `tokens.css`, `portada.css`, `patrones.css`, `navegacion.css`, `mejoras-experiencia.css`, `aviso-piloto.css`, `navegacion.js`, `aviso-piloto.js`, `busqueda.js`, `script.js` y `service-worker.js`. Se regeneraron `eco-base.css`, `eco-base.js`, `eco-editorial.css`, `eco-editorial.js`, `eco-patterns.css`, `eco-tokens.css` y el nuevo `eco-portada.css` en `assets/`. La carpeta `tipografias/` contiene los tres WOFF2 y las dos licencias.

Se actualizaron los generadores de assets, Biblioteca y navegación, y los verificadores estático, de interacciones y de lectura. Se añadió este informe y se actualizaron `AGENTS.md`, `sistema-diseno-v2.md`, `componentes-visuales-v2.md`, `inventario-rutas.md`, `decisiones-arquitectura.md` y `hoja-de-ruta-v2.md`.

Las 60 capturas se obtuvieron de `_site/fase-03/publicable`. Incluyen primera pantalla e Inicio completo a 1440 × 900, 820 × 1024, 390 × 844 y 320 × 780 px. Los nombres distinguen cada sección, menú, aviso y buscador. Cuatro capturas interiores muestran la cabecera compartida en Historia, Territorio, Castaña y Biblioteca.

La implementación queda lista para revisión antes de la Fase 04. El único commit de esta intervención registra el punto de restauración de la Fase 02. La propuesta aplicada de la Fase 03 permanece en el árbol de trabajo.

## Continuidad de Inicio en la Fase 05

La sección `/#biodiversidad` ofrece entradas breves a [Naturaleza](../naturaleza.html), [Flora](../flora.html) y [Fauna](../fauna.html). `/#programas` conserva el acceso al mismo bloque. Flora mantiene los registros y recorridos completos. Fauna reúne los cuatro grupos y doce ejemplos, con el contexto de los valores citados por CEPLAN. Los capítulos sobre ecosistemas permanecen en Territorio.

Inicio conserva el acceso a la ficha de castaña, las historias breves y los enlaces de aprendizaje. Los fragmentos de pestañas, paneles y diálogo de fauna enlazan sus destinos en Flora o Fauna. Las consultas parametrizadas de fauna conservan los valores de grupo y especie. [Inventario de rutas](inventario-rutas.md) · [Naturaleza](naturaleza-v2.md)

## Continuidad de Inicio en la Fase 07

La sección `/#ambiente` presenta el propósito de Ambiente y conservación y ofrece tres enlaces a [Ambiente](../ambiente.html), [Áreas protegidas](../areas-protegidas.html) y [Manejo del bosque](../flora.html#flora-manejo).

Las lecturas de los cuatro resúmenes de la portada se consultan en [transformaciones del bosque](../ambiente.html#bosques), [agua y contaminación](../ambiente.html#agua), [observación y monitoreo](../ambiente.html#monitoreo) y [respuestas de conservación](../ambiente.html#respuestas). Los enlaces históricos de cambios, investigación y referencias conservan sus destinos en Ambiente. [Inventario de rutas](inventario-rutas.md) · [Ambiente y conservación](ambiente-conservacion-v2.md)

## Continuidad de Inicio en la Fase 08

La sección `/#investigaciones` presenta Ciencia y ofrece accesos a los [estudios explicados](../ciencia.html#investigaciones-destacadas), la [Biblioteca](../biblioteca.html) y [Fuentes y metodología](../fuentes-metodologia.html). El video aportado al proyecto permanece como fondo de la entrada, con su control de pausa y la preferencia de reducción de movimiento. Su procedencia sigue pendiente de confirmación.

Ciencia reúne las lecturas de Rockwell y Thomas con los DOI y enlaces a sus referencias en Biblioteca. Mantiene el acceso a los datos de Castaña, los métodos y el canal existente de colaboración científica. [Inventario de rutas](inventario-rutas.md) · [Ciencia y conocimiento](ciencia-conocimiento-v2.md)

## Fase 09 · Entrada a Aula

Inicio conserva `#aula-ecoselva` y su título. El bloque breve ofrece la entrada canónica, actividades y recursos docentes. Las cuatro lecturas que presentaba la portada figuran en el índice, los recorridos o las guías de Aula y conservan su destino original. [Aula EcoSelva](aula-ecoselva-v2.md)

## Propuestas para evaluar en la Fase 10

- Revisar la repetición de Atlas, Biblioteca y Castaña entre «Seguir explorando» y los bloques temáticos. Probar qué accesos conviene presentar en cada punto con usuarios reales.
- Comparar los distintos enlaces a Naturaleza y Conservación en «Todo está conectado» y en sus entradas temáticas. Preservar las relaciones explicadas y los enlaces directos cuando aporten una tarea propia.
- Revisar las reiteraciones entre el índice temático, los accesos de Historia y las entradas de Nuestra región. Comprobar identificadores históricos, destinos equivalentes y lectura móvil antes de simplificar. [Inventario de rutas](inventario-rutas.md)

## Portada consolidada · Fase 10.A

La fotografía acreditada del lago Sandoval y las cifras de superficie, provincias y distritos preceden a cuatro entradas temáticas. El Atlas conserva su vista cartográfica y un acceso principal. Las historias de bosque, agua y castaña mantienen sus lecturas. Las seis curiosidades y sus citas siguen disponibles desde un desplegable. Aula conserva una entrada breve antes del cierre institucional.

La misión, visión, colaboración, contacto, créditos y aviso de estadísticas se consultan en [Sobre EcoSelva](../sobre-ecoselva.html). El video de investigaciones conserva sus dos formatos y un control de reproducción manual en su destino propio. La reorganización retira fondos decorativos y accesos redundantes de Inicio. El [inventario](inventario-rutas.md) registra los enlaces históricos que siguen navegables.

## Corrección de calidad · Fase 10.A.1

Las cuatro entradas temáticas de Inicio comparten estructura, superficie clara y una retícula de cuatro, dos o una columna. Sus anclas conservan la navegación histórica. El contador de Biblioteca se mantiene junto a su unidad. Los estilos de las secciones anteriores quedan fuera de estas entradas, incluido el degradado heredado de Naturaleza.

Sandoval mantiene la prioridad alta y el navegador elige cuándo decodificarla. Tambopata conserva la carga diferida y se dimensiona según su proporción 1280:801. La revisión visual espera la pintura verificable de ambas. El candidato local `3b5424810ac0` se comprobó con caché vacía y caliente, red limitada simulada, desplazamiento, movimiento reducido, JavaScript desactivado y actualización PWA.

Las capturas, la procedencia, las huellas y el informe de validación se encuentran en `_site/fase-10a-1/EcoSelva-Candidato-Final.zip`.
