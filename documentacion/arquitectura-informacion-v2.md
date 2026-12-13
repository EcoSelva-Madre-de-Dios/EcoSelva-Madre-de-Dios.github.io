# Arquitectura de información de EcoSelva 2.0

La arquitectura aprobada en la Fase 01 incorpora Nuestra región, Naturaleza, el Atlas regional y las entradas de Ambiente y conservación, Ciencia y conocimiento y Aula EcoSelva. El propósito, los públicos y los principios permanentes se recogen en la [visión oficial](vision-ecoselva-v2.md).

## Mapa del sitio

~~~mermaid
flowchart TD
    IN["Inicio · /"]
    RE["Nuestra región · /region.html"]
    NA["Naturaleza · /naturaleza.html"]
    AT["Atlas interactivo"]
    CO["Ambiente y conservación"]
    CI["Ciencia y conocimiento · /ciencia.html"]
    AP["Aprende · Aula EcoSelva · /aula.html"]
    SO["Sobre EcoSelva · /sobre-ecoselva.html"]
    IN --> RE & NA & AT & CO & CI & AP & SO
    RE --> UB["Ubicación y provincias · /region.html#conoce-ubicacion y #conoce-provincias"]
    RE --> GE["Geografía y personas · entradas en Región y lecturas en Territorio"]
    RE --> HI["Historia, pueblos y transformaciones · /historia.html"]
    NA --> FA["Fauna · /fauna.html"]
    NA --> FL["Flora y recursos forestales · /flora.html"]
    NA --> CA["Castaña · /fichas/castana.html"]
    NA --> PA["Bosques, ríos y humedales · capítulos de /territorio.html"]
    AT --> AR["Visor regional · /territorio.html"]
    AT -. "visor temático" .-> AN["Áreas protegidas · /areas-protegidas.html"]
    AT -. "cartografía y fuentes" .-> FM["Fuentes y metodología · /fuentes-metodologia.html"]
    CO --> AM["Ambiente, presiones, evidencia y respuestas · /ambiente.html"]
    CO --> AN
    CO -. "manejo forestal" .-> FL
    AM -. "fichas y visor" .-> AN
    AM -. "lectura de manejo" .-> FL
    AM -. "evidencia y métodos" .-> FM
    CI --> IE["Investigaciones · /ciencia.html#investigaciones-destacadas"]
    CI --> ME["Métodos · /ciencia.html#metodos-investigacion"]
    CI --> DE["Datos y evidencia · /ciencia.html#ciencia-datos"]
    CI --> CC["Colaboración · /ciencia.html#colaboracion-cientifica"]
    CI --> BB["Biblioteca · /biblioteca.html"]
    CI --> FM
    ME -. "monitoreo ambiental" .-> AM
    DE -. "indicadores y descargas" .-> CA
    DE -. "metadatos cartográficos" .-> AT
    AP --> RO["Recorridos · /aula.html#aula-recorridos"]
    AP --> EX["Actividades · /aula.html#aula-actividades"]
    AP --> GL["Glosario · /aula.html#aula-glosario"]
    AP --> DO["Recursos docentes · /aula.html#aula-docentes"]
    AP -. "práctica de Territorio" .-> AC["/territorio.html#territorio-actividades"]
    AP -. "recorridos" .-> FL
    AP -. "preguntas de memoria" .-> HI
    AP -. "glosario y ficha" .-> CA
    SO --> PR["Misión, visión, contacto y preferencias · /sobre-ecoselva.html"]
    SO -. "principios y créditos" .-> FM
    CA --> DA["Indicadores de castaña · CSV y JSON"]
    BB --> OR["Fuentes, catálogos y documentos originales"]
~~~

El [inventario de rutas](inventario-rutas.md) detalla las quince rutas canónicas de la integración local, los capítulos, los fragmentos, los puentes y las dependencias. Los enlaces transversales llevan a una pieza existente en su ubicación principal.

## Función y alcance por categoría

| Categoría | Disponible para navegar | Reorganización editorial posterior | Desarrollo futuro |
| --- | --- | --- | --- |
| Inicio | Presentación, historias breves y accesos regionales y temáticos. | Ordenar las entradas por intención y distinguir presentación de exploración. | Portada definitiva en su fase de diseño. |
| Nuestra región | Presentación regional, localizador, provincias y distritos, entradas de geografía, Historia y pueblos y cultura. | Enlazar las lecturas completas de clima, cuencas y personas en Territorio, y la cronología y los capítulos en Historia. | Fichas territoriales autónomas cuando haya contenido y trazabilidad suficientes. |
| Naturaleza | Entrada temática, Flora, Fauna, ficha de Castaña y enlaces a bosques, ríos y humedales. | Relacionar ambientes, especies, recursos forestales y evidencia. Mantener el contexto de registros de Flora y recuentos citados en Fauna. | Fichas verificadas de otras especies y más recorridos sobre ecosistemas. |
| Atlas interactivo | Visor regional de seis capas, visor de Áreas protegidas, explicaciones cartográficas. | Orientar por tarea y enlazar cada capa con su lectura y su fuente. | Nuevas capas solo tras revisión de geometría, método, procedencia y alcance. |
| Ambiente y conservación | Entrada temática con presiones, métodos, respuestas y actividades. Áreas protegidas amplía el contexto de gestión con seis fichas nacionales y su visor. | Conectar los procesos con su evidencia y sus límites. El detalle de manejo forestal abre en Flora. | Material documentado sobre restauración y seguimiento con ámbito y fechas. |
| Ciencia y conocimiento | Entrada temática con estudios explicados, Biblioteca con 78 referencias, datos, métodos, fuentes y colaboración. | Relacionar artículos, informes, mapas y recursos educativos. Los datos de Castaña y el Atlas conservan sus destinos. | Nuevas síntesis a medida que se cotejen sus fuentes y sus métodos. |
| Aprende · Aula EcoSelva | Siete recorridos, seis actividades, diagramas conceptuales, glosario y guías docentes. Las lecturas conservan su ubicación propia. | Incorporar observaciones de docentes, estudiantes y visitantes tras las pruebas de uso. | Más experiencias y guías en función de fuentes y necesidades comprobadas. |
| Sobre EcoSelva | Propósito, misión, visión, colaboración, contacto, metodología y créditos en contexto. | Reunir principios y responsabilidad editorial con acceso secundario. | Página institucional propia cuando la información justifique una lectura autónoma. |

La Biblioteca ofrece filtros separados por tema y tipo sobre los registros vigentes. El tipo identifica artículos científicos, publicaciones académicas, documentos institucionales, normas y recursos cartográficos. Cada ficha conserva la procedencia, la URL y sus contextos. Las referencias parciales se identifican y el RIS se limita a los dos estudios cotejados. [Biblioteca digital](biblioteca-digital-v2.md)

## Navegación principal y secundaria

| Control principal | Destinos en la navegación compartida |
| --- | --- |
| Nuestra región | Ubicación y provincias, Geografía y clima y Pueblos y cultura enlazan fragmentos de `region.html`. Historia regional abre `historia.html`. |
| Naturaleza | La entrada temática abre `naturaleza.html`. Flora y Fauna tienen rutas propias. Bosques amazónicos, Ríos y Humedales enlazan los capítulos de Territorio. La ficha de castaña conserva su ruta. |
| Atlas | Atlas regional; Mapa de áreas protegidas; Fuentes de los mapas. |
| Conservación | Ambiente de Madre de Dios; Áreas protegidas; Manejo del bosque. |
| Ciencia | Ciencia e investigaciones, Biblioteca, Cómo se investiga y Fuentes y metodología. |
| Aprende | Aula EcoSelva; Leer un paisaje; Recorridos de flora; Preguntas de historia; Glosario de la castaña. |

El logotipo abre Inicio. Sobre EcoSelva tiene acceso secundario en la cabecera y el pie. El buscador permanece junto al menú. En móvil, el botón Menú descubre la misma lista. Los desplegables nativos admiten teclado y los destinos se conservan con JavaScript desactivado.

- **Migas de pan.** Orientan en páginas interiores a partir de un padre con contenido real. Historia vuelve a Nuestra región, Flora y Fauna a Naturaleza y la ficha de Castaña a Flora. Territorio identifica su función de Atlas y Áreas protegidas remite a Ambiente como categoría principal. Los capítulos mantienen su identificación en la URL.
- **Índice interno.** En lecturas largas, empieza por temas comprensibles y enlaza encabezados estables. El índice de Territorio da paso a la práctica y la ficha de Castaña conserva sus tres niveles de lectura.
- **Siguiente lectura y regreso.** Ofrece una acción principal con un destino explícito. También da un camino para regresar a la categoría, sin depender del botón Atrás ni de resultados de búsqueda antiguos.
- **Referencias.** Ubica la cita junto a la afirmación, ofrece el contexto de uso y conserva el original y el enlace profundo. En capas y tablas, destaca fecha, ámbito, método y límites.
- **Fichas y cartografía.** «Castaña → castañales → manejo → estudios» enlaza [ficha](../fichas/castana.html), [castañales](../territorio.html#territorio-castanales), [manejo](../flora.html#flora-manejo) e [investigaciones](../ciencia.html#investigaciones-destacadas). «Río Tambopata → cuencas → Atlas → áreas protegidas» enlaza la [lectura de ríos](../territorio.html#territorio-rios), el [visor regional](../territorio.html) y el [mapa temático](../areas-protegidas.html#explorar).
- **Aula transversal.** Las lecturas remiten a una actividad relacionada cuando existe. Territorio ofrece una salida a su práctica; Historia enlaza [memoria](../historia.html#memoria) y sus [fuentes](../historia.html#fuentes). El menú Aprende reúne estos accesos para quien llega con una intención educativa.

## Modelo de profundidad

| Nivel | Qué permite hacer | Aplicación con contenido actual |
| --- | --- | --- |
| Descubre | Orientarse y reconocer un asunto mediante lenguaje cotidiano, imágenes acreditadas y una pregunta concreta. | Localizador de Madre de Dios, especies y hábitats en Naturaleza y lo esencial de Castaña. |
| Comprende | Explicar un proceso, comparar ambientes o poner a prueba una interpretación. | Recorridos de Flora, lectura del Atlas, práctica de paisaje, métodos ambientales y capítulos de Historia. |
| Profundiza | Examinar datos, método, limitaciones y referencias originales. | Biblioteca, fichas de áreas protegidas, metadatos de mapas e indicadores y descargas de Castaña. |

La profundidad funciona como criterio editorial flexible. La ficha de Castaña usa tramos explícitos; la Biblioteca sirve directamente a la consulta de evidencia; un mapa combina orientación, lectura y metadatos. Los [recorridos de usuario](recorridos-usuario-v2.md) y las [familias de plantillas](plantillas-editoriales-v2.md) desarrollan esos usos.

El [informe de Ambiente y conservación](ambiente-conservacion-v2.md) reúne el rediseño de ambas rutas. La lectura de Ambiente distingue qué se observó, qué preguntas admite la evidencia y qué respuesta se documenta. Áreas protegidas distingue la categoría, la superficie total y la porción en Madre de Dios cuando existe un registro. Las seis fichas corresponden a la selección nacional documentada en el visor.

## Consolidación editorial

Inicio conserva los accesos temáticos y destaca el Atlas. Sobre EcoSelva agrupa el cierre institucional, la participación, el contacto, las estadísticas opcionales y el material audiovisual. Los fragmentos de Inicio conservan un acceso navegable a sus destinos. Aula revela cada práctica al llegar por su enlace profundo y reúne sus ayudas visuales y fuentes en el mismo panel. [Inventario de rutas](inventario-rutas.md)
