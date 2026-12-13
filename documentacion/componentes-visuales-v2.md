# Biblioteca visual de EcoSelva 2.0

La [galería local](prototipos-fase-02/index.html) usa contenido editorial, datos y recursos de EcoSelva. Cada ejemplo ofrece una función concreta y conserva enlaces a las piezas originales.

## Componentes y estados

| Componente | Composición y uso | Estados y criterios |
| --- | --- | --- |
| Marca y cabecera | Símbolo original y nombre legible, más territorio. A clara y B oscura con la misma estructura. | El enlace a Inicio tiene nombre accesible. Contorno azul sobre claro y crema sobre bosque. |
| Menú temático | Seis temas, 25 destinos con título y descripción, indicador de apertura único. | Cerrado y abierto nativos. Subrayado y chevrón al abrir, énfasis y estado accesible para destino actual cuando existe. Escape devuelve foco al resumen. |
| Menú compacto | Marca, búsqueda y control Menú en primera fila. Sobre EcoSelva dentro del panel. | Control nativo sin JavaScript. Con mejora progresiva anuncia abierto/cerrado. El panel tiene su propio desplazamiento vertical cuando el contenido supera el alto disponible. |
| Botones | Acción principal rellena. Secundaria delineada y verbo explícito. | Reposo, puntero, contorno, selección cuando aplica y deshabilitado visible. Los controles de cabecera usan 44 px o más a escala normal. |
| Enlace editorial | Texto descriptivo subrayado, integrado en la lectura. | Visitado con color propio y mismo subrayado. Foco visible y refuerzo del subrayado con puntero. |
| Buscador global | Acceso al buscador existente, consulta por secciones, especies y fuentes. | Se conserva su diálogo, sugerencias, selección, resultados, carga, vacío y error con reintento. Escape devuelve el foco. Sin JavaScript se ofrece Biblioteca. |
| Migas | Lista ordenada. Último elemento como página actual. | Orden de lectura y navegación nativos. Foco en enlaces. El sitio actual conserva el árbol aprobado. |
| Etiqueta temática | Identifica una categoría en palabras. | Color secundario con contraste. Una etiqueta informativa es texto estático. |
| Encabezado y entradilla | Etiqueta si orienta, titular y un párrafo breve. | Escala fluida y orden semántico. Los saltos de línea se adaptan al ancho. |
| Tarjeta editorial | Un relato breve con enlace explícito. | Hover y foco en el destino. Si una pieza tiene varias acciones, conserva enlaces separados. |
| Ficha científica | Nombre común y científico, figura acreditada, metadatos y enlaces por nivel de lectura. | Los registros, advertencias y fuentes se mantienen en el contexto de la evidencia. Los enlaces tienen foco y destino estable. |
| Indicador y estadística | Cifra, unidad, fecha, ámbito y fuente visibles. | Cifras tabulares. El dato preliminar se identifica con texto. |
| Figura, leyenda y crédito | Imagen con proporción y punto focal definidos, figura en HTML y pie acreditado. | Alt para la información visual, enlaces de autoría y licencia con foco. Los mapas remiten a sus fuentes y alternativa de lectura. |
| Tabla | Título, encabezados con alcance, unidades y fuente. Las cifras se alinean por valor. | Si crece en complejidad, usa un contenedor con desplazamiento y acceso por teclado. La muestra mantiene sus dos columnas y los números pueden ajustarse a texto ampliado. |
| Cita y referencia | Pasaje del portal con cita estructurada y enlace a la lectura. | El filete complementa la semántica de la cita. El enlace fuente conserva sus estados de lectura. |
| Nota metodológica | Bloque junto a la afirmación o registro con fecha, procedencia, alcance y límites. | Superficie informativa y encabezado explícito. Aviso o error incorporan su descripción. |
| Desplegable | Resumen descriptivo, estructura nativa y cuerpo breve. | Foco en el resumen y estado abierto/cerrado accesible con el navegador. |
| Actividad educativa | Objetivo breve, fotografía acreditada, grupo de respuestas, comprobación y reinicio. | Selección nativa, respuesta anunciada en texto, error o acierto visibles y alternativa comentada sin scripts. |
| Controles de mapa | Localizador existente, acercar, alejar y restablecer, salida de zoom, leyenda y enlace al atlas. | Área desplazable por teclado, límites de zoom señalados con `aria-disabled`, contorno y salida de estado. La muestra mantiene intacta la imagen localizadora. |
| Comunicado piloto | Línea de aviso, detalle desplegable y contacto por correo. | Cierre persistente con clave exclusiva de la galería. Al cerrar, el foco va a la marca o vuelve al control del pie si se abrió desde ahí. Al recuperarlo, el foco va al resumen. |
| Pie de página | Marca, lema y enlaces a identidad, método y contacto. | Enlaces y botón de reapertura con soporte de teclado, foco de contraste inverso. |

## Cómo revisar

Desde el worktree `EcoSelva-v2-integracion`, inicia un servidor en loopback. Si `python` es el alias de Microsoft Store, usa `py -3` o el ejecutable Python ya disponible en tu entorno.

~~~powershell
Set-Location -LiteralPath 'C:\Users\USUARIO\Documents\GitHub\EcoSelva-v2-integracion'
python -m http.server 8766 --bind 127.0.0.1
~~~

Abre [la galería local](http://127.0.0.1:8766/documentacion/prototipos-fase-02/). Cambia entre **A · Clara** y **B · Oscura** en la barra de revisión. El enlace **EcoSelva · Galería de diseño** lleva al índice de muestras. Los accesos temáticos y el buscador abren las rutas reales del portal desde el mismo servidor. La galería utiliza CSS, JavaScript y recursos locales. Los enlaces de licencia, fuentes externas y correo se activan si se siguen.

| Archivo | Función |
| --- | --- |
| `prototipos-fase-02/index.html` | Entradas, muestras, portada y tres prototipos de contenido. |
| `prototipos-fase-02/tokens.css` | Color, estados, tipografía, retícula y ritmo. |
| `prototipos-fase-02/galeria.css` | Composiciones y estilos de la galería. |
| `prototipos-fase-02/galeria.js` | Aviso, práctica de observación y controles de la muestra cartográfica. Reutiliza la lógica de navegación, diálogos y buscador del repositorio. |

Las capturas se guardan por dispositivo en `_site/fase-02/capturas/`. Los prefijos `escritorio--`, `tableta--` y `movil--` identifican 1440 × 900, 820 × 1024 y 390 × 844 px. Los sufijos distinguen las dos cabeceras con portada y menú abierto, comunicado, tipografía, componentes, ficha, actividad y lectura. En escritorio también hay vistas de marca, paleta, buscador, mapa y datos. Los dos especímenes tipográficos se comparan lado a lado en escritorio y tableta y se apilan en móvil.

El artefacto de control se genera con `herramientas/preparar_publicacion.py` desde sus entradas y dependencias públicas. Los prototipos viven en documentación y carecen de referencias entrantes desde esas entradas. El verificador temporal y las capturas están en el directorio ignorado `_site/`.

## Verificación del prototipo

Chromium comprobó el foco al abrir y cerrar menús, el retorno del buscador y del comunicado, el desplazamiento del panel compacto, el cierre persistente, la respuesta y reinicio de la práctica, el zoom de la muestra cartográfica y los controles táctiles principales de al menos 44 × 44 px. Se comprobó el desbordamiento con texto al 200 % en los tres tamaños de captura y a 320 px con JavaScript desactivado. Axe registró cero hallazgos en los 15 estados examinados. La revisión en otros motores, lectores de pantalla y dispositivos físicos queda pendiente.

La galería contiene 66 referencias declaradas con sus recursos y anclas locales comprobados. El artefacto local de control `f82bf1ae2fe5` contiene 125 recursos de publicación iguales al punto de restauración y `.nojekyll`. Se verificó una cobertura de cero prototipos en el artefacto. Las 37 capturas tienen los tres tamaños documentados.

## Aplicación de la Fase 03

La cabecera clara, el pie, el buscador y el aviso piloto se sirven en las nueve rutas. La navegación conserva seis grupos y 25 destinos. Los grupos pequeños usan un panel de una columna en escritorio y Naturaleza admite dos. En móvil, el panel desplazable incluye Sobre EcoSelva. El foco continúa visible al abrir, al recorrer los destinos y al volver a los controles.

El aviso aparece plegado en el HTML. Conserva texto, sugerencias, cierre persistente y reapertura desde el pie. Si JavaScript está desactivado, el texto sigue disponible mediante el despliegue nativo y el acceso de búsqueda lleva a Biblioteca. [Rediseño e implementación](redisenio-portada-v2.md)

## Aplicación de la Fase 06 · Componentes cartográficos

| Componente | Composición y uso | Estados y criterios |
| --- | --- | --- |
| Entrada al Atlas | Encabezado breve con accesos al mapa, la guía, fuentes y lecturas. | Los fragmentos separan acciones inmediatas de la lectura extensa y sirven como destinos del menú y buscador. |
| Búsqueda cartográfica | Consulta por nombre dentro del Atlas regional, junto a la selección de capas. | El resultado identifica el elemento. La selección y el retorno de foco se prueban mediante teclado. |
| Capas y controles | Seis capas independientes, marcas textuales de selección y controles de zoom y restablecimiento. El mapa ocupa el espacio central. | Los paneles se adaptan al ancho y los controles conservan acceso por tacto y teclado. Se dispone de lectura alternativa cuando el visor no está disponible. |
| Leyenda y fuentes | Muestra gráfica acompañada por la categoría en texto, con fuentes, alcance y enlace a metadatos. | La leyenda responde a las capas o categorías activas. Los patrones complementan el color. Las variables de interfaz conservan la simbología temática. |
| Ficha del elemento | Nombre, tipo, datos disponibles, procedencia, contexto y enlaces relacionados. | La selección de un resultado y la apertura de una referencia conservan destinos y foco recuperable. |
| Visor de conservación | Mapa, filtros de categoría, leyenda junto a fuentes, lista de áreas y consulta de ficha. | Los filtros se ajustan a varias filas. La ficha compacta conserva Escape y retorno de foco. Si falla la carga interactiva permanecen la lista y la alternativa estática. |

La tipografía editorial distingue la entrada al visor y los títulos de consulta. Inter acompaña los controles, la leyenda, los metadatos y los datos de cada elemento. [Atlas interactivo](atlas-interactivo-v2.md)

## Aplicación de la Fase 08 · Estudios y biblioteca

| Componente | Composición y uso | Estados y criterios |
| --- | --- | --- |
| Lectura de un estudio | Pregunta, método, resultados de los autores, interpretación regional y límites. La referencia reúne el título original, la autoría y el DOI. | El fragmento lleva directamente a la lectura. El contexto distingue las observaciones compartidas entre estudios y ofrece accesos a la publicación y a la ficha del catálogo. |
| Búsqueda bibliográfica | Campo de consulta, filtros de tema y tipo, conteo de resultados, ordenamiento y acción de restablecimiento. | El conteo y el estado vacío indican cómo continuar. Los filtros y su restablecimiento conservan acceso por teclado y se ajustan al ancho disponible. |
| Ficha bibliográfica | Título con ancla, metadatos, contexto, previsualización cuando existe y acceso a la fuente original. | La colección y sus enlaces siguen disponibles con JavaScript desactivado. Las mejoras interactivas conservan el identificador de cada ficha. |
| Copia y exportación | La acción de copiar indica el alcance de la referencia. El RIS se ofrece para Rockwell y Thomas con campos cotejados. | El estado de la acción informa si se copió la referencia. Los nombres, las tildes y el DOI proceden del texto original cotejado. |
| Índice metodológico | Enlaces a criterios editoriales, cartografía y créditos, con una guía de fechas. | Sus fragmentos conservan las referencias anteriores. La guía explica observación, registro, publicación e incorporación al portal. |

Los títulos editoriales usan Source Serif 4. La interfaz, los metadatos y las advertencias usan Inter. [Ciencia y conocimiento](ciencia-conocimiento-v2.md) · [Biblioteca digital](biblioteca-digital-v2.md)

## Fase 09 · Recorridos y prácticas

- Los recorridos usan una rejilla editorial de listas, con preguntas y enlaces a materiales existentes.
- La práctica incluye un grupo de radios, un botón de revisión, reinicio y una región de estado con texto explicativo. La solución usa un desplegable nativo. El foco vuelve a la primera opción al reiniciar.
- Los diagramas conceptuales funcionan como figuras con listas en orden de lectura. El título y el texto describen la relación o secuencia. La fotografía de apertura conserva crédito, procedencia y licencia.
- La impresión desde el enlace de una experiencia conserva tareas, opciones y fuentes. Las guías docentes se leen en su sección. [Aula EcoSelva](aula-ecoselva-v2.md)

## Fase 10.A · Consolidación

La portada presenta entradas temáticas alineadas en una misma retícula. Aula combina pictogramas conceptuales y texto ordenado mediante secuencias, relaciones y contrastes. Los paneles tienen un control nativo y mantienen su enlace directo. Sobre EcoSelva utiliza un ancho editorial de lectura con la cabecera y el pie compartidos.

El comunicado reserva el ancho del cierre y mantiene una estructura estable en móvil. La caja de búsqueda del Atlas ocupa su espacio durante la carga, se activa al llegar sus datos y conserva las alternativas estáticas. Las rutas, capas y huellas cartográficas se comprueban por separado.
