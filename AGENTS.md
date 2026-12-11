# Instrucciones para trabajar en EcoSelva

## Propósito y criterios editoriales

- Mantén EcoSelva Madre de Dios como portal independiente de educación ambiental, divulgación científica y conocimiento regional. Preserva su identidad amazónica y el lema «Educar para preservar».
- Conserva datos, explicaciones y referencias científicas. Cita fuentes verificables y distingue observaciones documentadas, estimaciones, interpretaciones y ejemplos. Nunca inventes cifras, fuentes o créditos.
- Sigue la [arquitectura de información](documentacion/arquitectura-informacion-v2.md) al ubicar una lectura. Mantén rutas públicas y enlaces históricos, incluidos los fragmentos, las fichas y los puentes. Actualiza el [inventario de rutas](documentacion/inventario-rutas.md) cuando se acuerde un destino distinto.
- Usa `region.html` para el localizador, las provincias y las entradas regionales. Conserva los puentes de Inicio y las lecturas completas en Historia y Territorio. Consulta el [alcance de Nuestra región](documentacion/nuestra-region-v2.md).
- Usa `territorio.html` como entrada del Atlas regional. Separa la consulta del mapa, la guía de uso, los metadatos y las lecturas mediante sus propios fragmentos. Enlaza el visor de `areas-protegidas.html#explorar` y conserva el alcance y las fuentes de cada mapa. Consulta el [Atlas interactivo](documentacion/atlas-interactivo-v2.md).
- Usa `naturaleza.html` como entrada temática. Mantén las lecturas y los recorridos completos en `flora.html`, los grupos y sus ejemplos en `fauna.html`, y las explicaciones de ecosistemas en `territorio.html`. Conserva los fragmentos históricos y las URL parametrizadas de fauna. Consulta el [alcance de Naturaleza](documentacion/naturaleza-v2.md).
- Usa `ambiente.html` como entrada a presiones, métodos, respuestas y actividades. Mantén las seis fichas nacionales y su visor en `areas-protegidas.html`, y el manejo forestal en `flora.html#flora-manejo`. Vincula cada afirmación con su evidencia, su fecha y el ámbito al que corresponde. Consulta [Ambiente y conservación](documentacion/ambiente-conservacion-v2.md).
- Usa `ciencia.html` como entrada de Ciencia y sede de las lecturas de estudios destacados. Distingue resultados de los autores, interpretación editorial y ejemplos. Identifica qué estudios comparten mediciones. Vincula la publicación original, la ficha bibliográfica y el contexto de uso. Consulta [Ciencia y conocimiento](documentacion/ciencia-conocimiento-v2.md).
- Conserva los identificadores, URL y contextos del catálogo. Usa el tema para clasificar el contenido y el tipo para identificar la clase de documento. Coteja con la publicación original los campos bibliográficos que se exporten. Identifica las citas parciales. Consulta [Biblioteca digital](documentacion/biblioteca-digital-v2.md).
- Conserva créditos, licencias, procedencia, fecha, ámbito y límites de las imágenes y de los datos. Identifica las ilustraciones conceptuales. Aplica los criterios de los controles de [Historia](documentacion/control-historia.md) y [Áreas protegidas](documentacion/control-areas-protegidas.md) para información sobre pueblos indígenas en aislamiento.
- Distingue observación, interpretación y conclusión respaldada por evidencia al comparar capas. Una coincidencia espacial por sí sola es una observación. Identifica como no documentados los metadatos que falten.
- Preserva geometrías, propiedades, orden, identificadores, CRS, metadatos y vínculos de los visores. Registra cualquier corrección de un dato con la evidencia y la decisión que la respalda. Consulta el [inventario cartográfico](documentacion/inventario-cartografico.md) y el [control de datos de ubicación](documentacion/control-datos-conoce.md).

## Diseño visual

- Consulta la [dirección artística](documentacion/direccion-artistica-v2.md), el [sistema visual](documentacion/sistema-diseno-v2.md) y la [biblioteca de componentes](documentacion/componentes-visuales-v2.md). Mantén sus prototipos bajo `documentacion/prototipos-fase-02/` como muestras locales sin referencias desde las entradas públicas.
- Mantén junto a cada cifra la fuente, el ámbito y los límites de interpretación. Los registros forestales de Flora tienen métodos distintos y los recuentos citados por CEPLAN en Fauna conservan su contexto y cautelas. Consulta la [plantilla de ficha científica](documentacion/plantilla-ficha-ecoselva.md) para futuras fichas.
- Conserva el símbolo original y los créditos documentales. Comprueba contraste, foco, texto ampliado y lectura con diferentes anchos antes de integrar una propuesta visual aprobada. Los tokens de interfaz cartográfica no determinan la simbología científica.

- Usa los tokens de `tokens.css` y los componentes de la [portada aplicada](documentacion/redisenio-portada-v2.md). Conserva las licencias tipográficas y la simbología de cada visor.

## Fuentes y derivados

- Modifica CSS y JS fuente antes de regenerar los paquetes de `assets/`. Mantén el registro bibliográfico en `datos/fuentes.json` y los modelos de Flora y Castaña bajo `datos/`. Regenera las secciones de HTML, el catálogo JSON, las descargas y los paquetes a partir de sus fuentes.
- Mantén el encabezado y el pie compartidos desde `herramientas/actualizar_navegacion.py`. Genera y verifica en UTF-8. Consulta [ACTUALIZAR-GITHUB.md](ACTUALIZAR-GITHUB.md) para el flujo y sus comandos.
- Mantén el diseño adaptable, teclado, foco, contraste y alternativas de lectura. Consulta los controles de [diseño adaptable](documentacion/control-diseno-responsive.md), [interacciones](documentacion/control-interacciones.md), [lectura](documentacion/control-lectura-clara.md) e [imágenes](documentacion/auditoria-imagenes.md).
- Prefiere cambios pequeños y verificables, con soluciones mantenibles y pocas dependencias. Ejecuta las pruebas pertinentes, comprueba el artefacto local y documenta las limitaciones. Solicita autorización expresa del propietario para publicar. Registra las decisiones transversales en [Decisiones de arquitectura](documentacion/decisiones-arquitectura.md).
