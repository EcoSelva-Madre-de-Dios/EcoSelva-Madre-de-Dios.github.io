# Inventario de rutas y enlaces históricos

Versión de referencia de producción `c0ad648`, con los destinos de la integración local. Los cambios de destino deben conservar un contenido equivalente y probarse al cargar la página y al cambiar su fragmento.

## Rutas canónicas

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio editorial, recorridos regionales, atlas, aula, conservación y ciencia |
| `/region.html` | Nuestra región, localizador, provincias, fuentes y accesos a las lecturas geográficas, históricas y culturales |
| `/territorio.html` | Atlas regional, guía cartográfica, metadatos, lecturas y práctica |
| `/naturaleza.html` | Entrada temática a plantas, animales, ecosistemas, fichas y prácticas |
| `/flora.html` | Flora, usos forestales y recorridos |
| `/fauna.html` | Cuatro grupos de fauna y doce ejemplos documentados |
| `/historia.html` | Historia regional |
| `/ambiente.html` | Entrada temática de Ambiente y conservación, presiones, monitoreo, respuestas, manejo y actividades |
| `/areas-protegidas.html` | Lecturas sobre conservación, seis fichas nacionales y visor temático |
| `/ciencia.html` | Entrada temática, investigaciones explicadas, datos, métodos, fuentes y colaboración |
| `/biblioteca.html` | 78 registros, búsqueda bibliográfica, filtros y fuentes originales |
| `/aula.html` | Recorridos, actividades, glosario educativo y recursos para docentes |
| `/sobre-ecoselva.html` | Iniciativa, misión, visión, colaboración, contacto, privacidad y recursos institucionales |
| `/fuentes-metodologia.html` | Evidencia editorial y cartográfica |
| `/fichas/castana.html` | Ficha, indicadores y fuentes de la castaña |

`/index.html` sirve el mismo Inicio que `/`. Conservar `/#ambiente`, `/#programas`, `/#biblioteca` y `/#explora-madre-de-dios`. Los fragmentos `#conoce-fuentes-ubicacion` y `#conoce-fuentes-provincias` conservan el acceso a la metodología de ubicación y provincias desde Nuestra región. Los enlaces parametrizados de fauna conservan sus parámetros al migrar a `/fauna.html`, con o sin fragmento en la URL original. La ficha de Castaña enlaza `/datos/fichas/castana-indicadores.csv` y `/datos/fichas/castana.json`.

## Matriz de migración · Fases 01 a 08

**Vigente** identifica una pieza existente. **Reorganizar** identifica un trabajo editorial posterior que parte de esa pieza. **Futuro** identifica una necesidad sin destino nuevo publicado en esta fase. Las letras corresponden a las [familias de plantillas](plantillas-editoriales-v2.md).

| Ruta o fragmento actual | Contenido existente | Categoría principal | Destino propuesto | Plantilla | Dependencias | Estado | Históricos asociados |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` y `/index.html` | Identidad, historias y entradas de exploración | Inicio | `/` | A | Cabecera compartida, portada y aviso piloto | Vigente; portada por reorganizar | `#inicio`, `#seguir-explorando` |
| `/#conoce-madre-de-dios` | Ubicación, provincias, capitales y distritos | Nuestra región | Mismo fragmento | B, E | Localizador, tres minimapas, fuentes de ubicación | Vigente; fichas independientes futuras | `#conoce-fuentes-ubicacion`, `#conoce-fuentes-provincias` |
| `/#conoce-provincia-tambopata`, `#conoce-provincia-manu`, `#conoce-provincia-tahuamanu` | Fichas provinciales desplegables | Nuestra región | Mismos fragmentos | E | Controles Conoce, minimapas y créditos | Vigente | Conservar los tres enlaces directos |
| `/territorio.html#conoce-geografia` | Relieve, clima y cuencas | Nuestra región | Mismo fragmento | C | Fuentes regionales, localizador y lecturas del Atlas | Vigente | `#conoce-geografia-titulo`, `#conoce-fuentes-geografia` |
| `/historia.html` y `/historia.html#transformaciones` | Historia, hitos y cambios sociales y económicos | Nuestra región | Misma ruta y capítulo | C | Cronología, fuentes históricas y criterios PIACI | Vigente; organización temática posterior | `#territorio`, `#memoria` y `#fuentes` en Historia |
| `/territorio.html#conoce-personas` | Lenguas, comunidades, bosque y trabajo | Nuestra región | Mismo fragmento | C | Fuentes BDPI y estudios de Castaña | Vigente | `#conoce-personas-titulo`, `#conoce-fuentes-personas` |
| `/#biodiversidad` | Entrada a Naturaleza, Flora y Fauna | Naturaleza | Resumen en Inicio y `/naturaleza.html` como entrada temática | B | Menú, enlaces editoriales y rutas autónomas | Vigente | `/#programas` |
| `/#selva-biodiversidad-panel-fauna` | Grupos y ejemplos de fauna | Naturaleza | `/fauna.html#selva-biodiversidad-panel-fauna` | B, D | JSON de fauna, lectura HTML, fuentes y buscador | Vigente | `/?fauna=mamiferos&especie=Jaguar#biodiversidad` |
| `/flora.html` | Plantas, recursos y productos forestales | Naturaleza | Misma ruta | C | Modelo Flora y referencias | Vigente, con anclas directas a seis especies | 48 puentes de Flora en la lista histórica |
| `/territorio.html#territorio-bosques`, `#territorio-rios`, `#territorio-humedales` | Lecturas de ecosistemas | Naturaleza | Mismos capítulos en Territorio | C | Lecturas HTML, selección de capas y fuentes | Vigente; conexión temática posterior | `#territorio-castanales`, `#territorio-aguajales`, `#territorio-conexiones`, `#territorio-beneficios` |
| `/fichas/castana.html` | Ficha, indicadores, documentos y descargas | Naturaleza | Misma ruta | D | JSON, generador, CSV y derechos de imagen | Vigente; modelo de nuevas fichas | `#lo-esencial`, `#para-entender`, `#datos-evidencia` y descargas |
| `/territorio.html` | Atlas regional y seis capas | Atlas | Misma ruta | F | SVG, GeoJSON, atributos, orden, CRS, fichas y metadatos | Vigente | `/#explora-madre-de-dios`, `#territorio-panel` y anclas de fuentes |
| `/areas-protegidas.html#explorar` | Visor temático | Atlas, acceso transversal | Mismo fragmento dentro de Áreas protegidas | F | Base cartográfica separada y sus metadatos | Vigente | `#explorar` en la página de conservación |
| `/fuentes-metodologia.html#metodologia-cartografica` | Trazabilidad, escalas y límites de mapas | Ciencia, acceso desde Atlas | Mismo fragmento | C | Inventario cartográfico y referencias | Vigente | `#metodologia-capas-atlas` y fuentes por capa |
| `/ambiente.html` y `#presiones` | Deforestación, contaminación, minería e incendios | Ambiente y conservación | Misma ruta y fragmento | C | Citas y evidencia ambiental original | Vigente | `/#ambiente` y puentes previos de cambios |
| `/ambiente.html#respuestas` | Respuestas de conservación | Ambiente y conservación | Mismo fragmento | C | Fuentes de vigilancia, manejo y conservación | Vigente; restauración como lectura específica futura | Conservar `#respuestas` |
| `/areas-protegidas.html` | Fichas y contexto de áreas protegidas | Ambiente y conservación | Misma ruta | C, F | Metadatos, fuentes y criterios PIACI | Vigente | Visor `#explorar` y enlaces a fuentes |
| `/flora.html#flora-manejo` | Manejo y aprovechamiento forestal | Naturaleza, acceso desde Conservación | Mismo fragmento | C | Guías, estudios y referencias de Flora | Vigente | `/#flora-manejo` |
| `/#investigaciones` | Entrada breve y video aportado | Ciencia y conocimiento | Resumen en Inicio y lecturas en `/ciencia.html#investigaciones-destacadas` | B, C | Ciencia, Biblioteca, estudios originales y metodología | Vigente | Conservar `#investigaciones` y el control del video |
| `/biblioteca.html` | 78 referencias y sus contextos | Ciencia y conocimiento | Misma ruta | H | Registro principal `datos/fuentes.json` y catálogo derivado | Vigente, con filtros por tema y tipo | `/#biblioteca` y cada `#titulo-*` |
| `/ambiente.html#monitoreo` y `/fuentes-metodologia.html` | Métodos de campo, satélite, criterios y fuentes | Ciencia, con contexto ambiental en Ambiente | Mismos destinos | C | Fuentes, citas y advertencias científicas | Vigente | Puentes `#territorio-ciencia*` y referencias de Ambiente |
| `/territorio.html#territorio-actividades` | Práctica de tres pasos | Aprende, dentro de Territorio | Mismo fragmento | G | Formulario, fotografía acreditada y respuestas HTML | Vigente | 2 puentes de actividad y 3 anclas de funciones |
| `/flora.html#flora-recorrido`, `/historia.html#memoria`, `/fichas/castana.html#glosario` | Recorridos de plantas, preguntas históricas y glosario de la ficha | Ubicación original, acceso desde Aprende | Mismos fragmentos | G, C, D | Lecturas, preguntas, definiciones y notas | Vigente, complementado por Aula | Puente de Flora y enlaces propios |
| `/#quienes-somos`, `/#colabora`, `/#contacto` | Misión, visión, colaboración y contacto | Sobre EcoSelva | Mismos fragmentos | I | Datos de contacto, principios editoriales y créditos | Vigente; ficha institucional propia futura | Conservar los tres fragmentos |

## Revisión de los veinte destinos que diferían

| ID en Inicio | Rama auditada | Main | Integración local |
| --- | --- | --- | --- |
| `#conoce-fuentes-geografia` | `territorio.html#conoce-fuentes-geografia` | `fuentes-metodologia.html#metodologia-conoce` | `territorio.html#conoce-fuentes-geografia` |
| `#conoce-fuentes-personas` | `territorio.html#conoce-fuentes-personas` | `historia.html#fuentes` | `territorio.html#conoce-fuentes-personas` |
| `#territorio-actividades` | `territorio.html#territorio-actividades` | `index.html#investigaciones` | `territorio.html#territorio-actividades` |
| `#territorio-actividades-titulo` | `territorio.html#territorio-actividades-titulo` | `index.html#investigaciones` | `territorio.html#territorio-actividades-titulo` |
| `#territorio-beneficios` | `territorio.html#territorio-beneficios` | `territorio.html#territorio-humedales` | `territorio.html#territorio-beneficios` |
| `#territorio-beneficios-titulo` | `territorio.html#territorio-beneficios-titulo` | `territorio.html#territorio-humedales` | `territorio.html#territorio-beneficios-titulo` |
| `#territorio-cambios` | `territorio.html#territorio-cambios` | `ambiente.html#presiones` | `ambiente.html#presiones` |
| `#territorio-cambios-titulo` | `territorio.html#territorio-cambios-titulo` | `ambiente.html#presiones` | `ambiente.html#presiones` |
| `#territorio-ciencia` | `territorio.html#territorio-ciencia` | `ambiente.html#monitoreo` | `ambiente.html#monitoreo` |
| `#territorio-ciencia-titulo` | `territorio.html#territorio-ciencia-titulo` | `ambiente.html#monitoreo` | `ambiente.html#monitoreo` |
| `#territorio-conexiones` | `territorio.html#territorio-conexiones` | `territorio.html#territorio-humedales` | `territorio.html#territorio-conexiones` |
| `#territorio-conexiones-titulo` | `territorio.html#territorio-conexiones-titulo` | `territorio.html#territorio-humedales` | `territorio.html#territorio-conexiones-titulo` |
| `#territorio-fuente-cincia` | `territorio.html#territorio-fuente-cincia` | `ambiente.html#fuente-cincia` | `ambiente.html#fuente-cincia` |
| `#territorio-fuente-geobosques` | `territorio.html#territorio-fuente-geobosques` | `ambiente.html#fuente-geobosques` | `ambiente.html#fuente-geobosques` |
| `#territorio-fuente-incendios` | `territorio.html#territorio-fuente-incendios` | `ambiente.html#fuente-incendios` | `ambiente.html#fuente-incendios` |
| `#territorio-fuente-mercurio` | `territorio.html#territorio-fuente-mercurio` | `ambiente.html#fuente-mercurio` | `ambiente.html#fuente-mercurio` |
| `#territorio-fuente-satelites` | `territorio.html#territorio-fuente-satelites` | `ambiente.html#fuente-satelites` | `ambiente.html#fuente-satelites` |
| `#territorio-funcion-bosque` | `territorio.html#territorio-funcion-bosque` | `territorio.html#territorio-bosques` | `territorio.html#territorio-funcion-bosque` |
| `#territorio-funcion-humedal` | `territorio.html#territorio-funcion-humedal` | `territorio.html#territorio-humedales` | `territorio.html#territorio-funcion-humedal` |
| `#territorio-funcion-rio` | `territorio.html#territorio-funcion-rio` | `territorio.html#territorio-rios` | `territorio.html#territorio-funcion-rio` |

## Fragmentos directos de Territorio recuperados

| Enlace histórico | Destino |
| --- | --- |
| `territorio.html#conoce-fuentes-geografia` | Contenido o control en Territorio |
| `territorio.html#conoce-fuentes-personas` | Contenido o control en Territorio |
| `territorio.html#conoce-geografia` | Contenido o control en Territorio |
| `territorio.html#conoce-geografia-titulo` | Contenido o control en Territorio |
| `territorio.html#conoce-personas` | Contenido o control en Territorio |
| `territorio.html#conoce-personas-titulo` | Contenido o control en Territorio |
| `territorio.html#territorio-actividades` | Contenido o control en Territorio |
| `territorio.html#territorio-actividades-titulo` | Contenido o control en Territorio |
| `territorio.html#territorio-beneficios` | Contenido o control en Territorio |
| `territorio.html#territorio-beneficios-titulo` | Contenido o control en Territorio |
| `territorio.html#territorio-cambios` | `ambiente.html#presiones` |
| `territorio.html#territorio-cambios-titulo` | `ambiente.html#presiones` |
| `territorio.html#territorio-ciencia` | `ambiente.html#monitoreo` |
| `territorio.html#territorio-ciencia-titulo` | `ambiente.html#monitoreo` |
| `territorio.html#territorio-conexiones` | Contenido o control en Territorio |
| `territorio.html#territorio-conexiones-titulo` | Contenido o control en Territorio |
| `territorio.html#territorio-fuente-cincia` | `ambiente.html#fuente-cincia` |
| `territorio.html#territorio-fuente-geobosques` | `ambiente.html#fuente-geobosques` |
| `territorio.html#territorio-fuente-incendios` | `ambiente.html#fuente-incendios` |
| `territorio.html#territorio-fuente-mercurio` | `ambiente.html#fuente-mercurio` |
| `territorio.html#territorio-fuente-satelites` | `ambiente.html#fuente-satelites` |
| `territorio.html#territorio-funcion-bosque` | Contenido o control en Territorio |
| `territorio.html#territorio-funcion-humedal` | Contenido o control en Territorio |
| `territorio.html#territorio-funcion-rio` | Contenido o control en Territorio |

Las redirecciones a Ambiente admiten un enlace manual si JavaScript no está disponible. Los tres fragmentos de funciones de la práctica llevan al paso 2. El destino para empezar es `/territorio.html#territorio-actividades`.

## Los 86 puentes reconciliados en la Fase 00.2

Se conservan los IDs del HTML de Inicio. Los destinos son relativos a su raíz y también están en el atributo `data-eco-destino`. Los enlaces incorporados en la Fase 04 se registran aparte.

| Fragmento en Inicio | Destino en integración |
| --- | --- |
| `#conoce-fuentes-geografia` | `territorio.html#conoce-fuentes-geografia` |
| `#conoce-fuentes-personas` | `territorio.html#conoce-fuentes-personas` |
| `#flora-alimentos` | `flora.html#flora-alimentos` |
| `#flora-alimentos-titulo` | `flora.html#flora-alimentos-titulo` |
| `#flora-caso-aguaje` | `flora.html#flora-caso-aguaje` |
| `#flora-caso-aguaje-titulo` | `flora.html#flora-caso-aguaje-titulo` |
| `#flora-caso-castana` | `flora.html#flora-caso-castana` |
| `#flora-caso-castana-titulo` | `flora.html#flora-caso-castana-titulo` |
| `#flora-caso-madera` | `flora.html#flora-caso-madera` |
| `#flora-caso-madera-titulo` | `flora.html#flora-caso-madera-titulo` |
| `#flora-caso-medicinal` | `flora.html#flora-caso-medicinal` |
| `#flora-caso-medicinal-titulo` | `flora.html#flora-caso-medicinal-titulo` |
| `#flora-caso-paca` | `flora.html#flora-caso-paca` |
| `#flora-caso-paca-titulo` | `flora.html#flora-caso-paca-titulo` |
| `#flora-castana-titulo` | `flora.html#flora-castana-titulo` |
| `#flora-cifras-titulo` | `flora.html#flora-cifras-titulo` |
| `#flora-cultura` | `flora.html#flora-cultura` |
| `#flora-cultura-titulo` | `flora.html#flora-cultura-titulo` |
| `#flora-economia` | `flora.html#flora-economia` |
| `#flora-economia-titulo` | `flora.html#flora-economia-titulo` |
| `#flora-especies-maderables` | `flora.html#flora-especies-maderables` |
| `#flora-especies-no-maderables` | `flora.html#flora-especies-no-maderables` |
| `#flora-fuente-aguaje` | `flora.html#flora-fuente-aguaje` |
| `#flora-fuente-bambu` | `flora.html#flora-fuente-bambu` |
| `#flora-fuente-bdpi` | `flora.html#flora-fuente-bdpi` |
| `#flora-fuente-catalogo` | `flora.html#flora-fuente-catalogo` |
| `#flora-fuente-cesteria` | `flora.html#flora-fuente-cesteria` |
| `#flora-fuente-cobertura` | `flora.html#flora-fuente-cobertura` |
| `#flora-fuente-dispersion` | `flora.html#flora-fuente-dispersion` |
| `#flora-fuente-manejo` | `flora.html#flora-fuente-manejo` |
| `#flora-fuente-osinfor` | `flora.html#flora-fuente-osinfor` |
| `#flora-fuente-pfnm` | `flora.html#flora-fuente-pfnm` |
| `#flora-fuente-rockwell` | `flora.html#flora-fuente-rockwell` |
| `#flora-fuentes` | `flora.html#flora-fuentes` |
| `#flora-fuentes-titulo` | `flora.html#flora-fuentes-titulo` |
| `#flora-maderables` | `flora.html#flora-maderables` |
| `#flora-maderables-titulo` | `flora.html#flora-maderables-titulo` |
| `#flora-manejo` | `flora.html#flora-manejo` |
| `#flora-manejo-titulo` | `flora.html#flora-manejo-titulo` |
| `#flora-medicinales` | `flora.html#flora-medicinales` |
| `#flora-medicinales-titulo` | `flora.html#flora-medicinales-titulo` |
| `#flora-no-maderables` | `flora.html#flora-no-maderables` |
| `#flora-no-maderables-titulo` | `flora.html#flora-no-maderables-titulo` |
| `#flora-productos-usos` | `flora.html#flora-productos-usos` |
| `#flora-recorrido` | `flora.html#flora-recorrido` |
| `#flora-recorrido-titulo` | `flora.html#flora-recorrido-titulo` |
| `#flora-relaciones` | `flora.html#flora-relaciones` |
| `#flora-relaciones-titulo` | `flora.html#flora-relaciones-titulo` |
| `#flora-seguir` | `flora.html#flora-seguir` |
| `#flora-seguir-titulo` | `flora.html#flora-seguir-titulo` |
| `#selva-territorio-fuentes-modal` | `territorio.html#selva-territorio-fuentes-modal` |
| `#selva-territorio-fuentes-titulo` | `territorio.html#selva-territorio-fuentes-titulo` |
| `#territorio-actividades` | `territorio.html#territorio-actividades` |
| `#territorio-actividades-titulo` | `territorio.html#territorio-actividades-titulo` |
| `#territorio-aguajales` | `territorio.html#territorio-aguajales` |
| `#territorio-beneficios` | `territorio.html#territorio-beneficios` |
| `#territorio-beneficios-titulo` | `territorio.html#territorio-beneficios-titulo` |
| `#territorio-bosques` | `territorio.html#territorio-bosques` |
| `#territorio-bosques-titulo` | `territorio.html#territorio-bosques-titulo` |
| `#territorio-cambios` | `ambiente.html#presiones` |
| `#territorio-cambios-titulo` | `ambiente.html#presiones` |
| `#territorio-castanales` | `territorio.html#territorio-castanales` |
| `#territorio-ciencia` | `ambiente.html#monitoreo` |
| `#territorio-ciencia-titulo` | `ambiente.html#monitoreo` |
| `#territorio-conexiones` | `territorio.html#territorio-conexiones` |
| `#territorio-conexiones-titulo` | `territorio.html#territorio-conexiones-titulo` |
| `#territorio-fuente-aguaje` | `territorio.html#territorio-fuente-aguaje` |
| `#territorio-fuente-anp` | `territorio.html#territorio-fuente-anp` |
| `#territorio-fuente-cincia` | `ambiente.html#fuente-cincia` |
| `#territorio-fuente-cobertura` | `territorio.html#territorio-fuente-cobertura` |
| `#territorio-fuente-ecosistemas` | `territorio.html#territorio-fuente-ecosistemas` |
| `#territorio-fuente-geobosques` | `ambiente.html#fuente-geobosques` |
| `#territorio-fuente-incendios` | `ambiente.html#fuente-incendios` |
| `#territorio-fuente-mercurio` | `ambiente.html#fuente-mercurio` |
| `#territorio-fuente-satelites` | `ambiente.html#fuente-satelites` |
| `#territorio-funcion-bosque` | `territorio.html#territorio-funcion-bosque` |
| `#territorio-funcion-humedal` | `territorio.html#territorio-funcion-humedal` |
| `#territorio-funcion-rio` | `territorio.html#territorio-funcion-rio` |
| `#territorio-humedales` | `territorio.html#territorio-humedales` |
| `#territorio-humedales-titulo` | `territorio.html#territorio-humedales-titulo` |
| `#territorio-metodologia` | `territorio.html#territorio-metodologia` |
| `#territorio-metodologia-titulo` | `territorio.html#territorio-metodologia-titulo` |
| `#territorio-panel` | `territorio.html#territorio-panel` |
| `#territorio-provincias` | `territorio.html#territorio-provincias` |
| `#territorio-rios` | `territorio.html#territorio-rios` |
| `#territorio-rios-titulo` | `territorio.html#territorio-rios-titulo` |


## Accesos incorporados en la Fase 03

| Fragmento | Contenido |
| --- | --- |
| `/#madre-de-dios-en-cifras` | Superficie aproximada, provincias y distritos con contexto de sus fuentes. |
| `/#historias-amazonia` | Lecturas del paisaje y Castaña junto a las historias breves existentes. |
| `/#aula-ecoselva` | Entrada breve a Aula EcoSelva, actividades y recursos para docentes. |
| `#eco-pilot-title` | Resumen del comunicado compartido al que apunta el pie de cada ruta. |

`/#explora-madre-de-dios` identifica un bloque independiente con una vista estática derivada del Atlas y acceso al visor. `/#conoce-madre-de-dios` identifica la entrada resumida a Nuestra región. Los estudios destacados siguen disponibles desde `/#investigaciones`. [Mapa de migración de Inicio](redisenio-portada-v2.md)

## Accesos de Nuestra región · Fase 04

Inicio conserva `/#conoce-madre-de-dios` como entrada y `/#madre-de-dios-en-cifras` como resumen de datos. Los 21 puentes regionales de la tabla se incorporan a los 86 de la Fase 00.2. Cada puente está disponible desde `/` y `/index.html` y ofrece un enlace manual cuando JavaScript está desactivado.

| Fragmento histórico de Inicio | Destino en `/region.html` |
| --- | --- |
| `#conoce-titulo` | Titular regional, con el mismo fragmento |
| `#conoce-ubicacion`, `#conoce-ubicacion-titulo`, `#conoce-localizador-etiqueta` | Ubicación y localizador, con el mismo fragmento |
| `#conoce-provincias`, `#conoce-provincias-titulo`, `#conoce-provincia-tambopata`, `#conoce-provincia-manu`, `#conoce-provincia-tahuamanu` | Provincias y fichas, con el mismo fragmento |
| `#conoce-localizador-nota`, `#conoce-fuentes-ubicacion`, `#conoce-fuentes-provincias`, `#conoce-fuentes-comunes` | Fuentes de ubicación y provincias, `#conoce-fuentes-comunes` |
| `#conoce-geografia`, `#conoce-geografia-titulo` | Entrada a geografía y clima, con el mismo fragmento |
| `#conoce-historia`, `#conoce-historia-titulo` | Entrada histórica, con el mismo fragmento |
| `#conoce-personas`, `#conoce-personas-titulo` | Entrada a pueblos y cultura, con el mismo fragmento |
| `#conoce-modal`, `#conoce-modal-titulo` | Sección visible de provincias, `#conoce-provincias` |

Territorio conserva sus lecturas y fragmentos de geografía y personas. Historia mantiene sus capítulos, fuentes y línea de tiempo. Los contextos de la Biblioteca que enlazan `index.html#conoce-fuentes-comunes` llegan a su bloque por el puente. [Nuestra región](nuestra-region-v2.md)

## Accesos de Naturaleza · Fase 05

Las diez rutas anteriores, los 86 puentes originales de Inicio, los nueve de Territorio y los 21 enlaces de Nuestra región conservan su función. La portada ofrece un resumen en `/#biodiversidad` y `/#programas` con enlaces visibles a Naturaleza, Flora y Fauna. Los puentes incorporados al trasladar los paneles son adicionales.

| Enlace histórico de Inicio | Destino |
| --- | --- |
| `#selva-biodiversidad-tab-flora`, `#selva-biodiversidad-panel-flora` | `/flora.html#selva-biodiversidad-panel-flora` |
| `#selva-biodiversidad-tab-fauna`, `#selva-biodiversidad-panel-fauna`, `#selva-fauna-modal`, `#selva-fauna-modal-titulo` | `/fauna.html#selva-biodiversidad-panel-fauna` |
| `/?fauna=mamiferos&especie=Jaguar#biodiversidad` y consultas equivalentes sin fragmento | `/fauna.html`, con los mismos parámetros para grupo y especie |

Flora conserva los destinos de sus seis especies dentro de las dos agrupaciones. Los enlaces directos añadidos son `#flora-especie-shihuahuaco`, `#flora-especie-cedro`, `#flora-especie-capirona`, `#flora-especie-castana`, `#flora-especie-aguaje` y `#flora-especie-huasai`. Los recorridos y sus etapas permanecen en `/flora.html#flora-recorrido`. [Rediseño de Flora y Fauna](redisenio-flora-fauna-v2.md)

## Accesos del Atlas · Fase 06

El menú conserva **Atlas** y la ruta canónica `/territorio.html`. El buscador global conecta el mapa regional con sus lecturas. La [guía del Atlas](atlas-interactivo-v2.md) documenta las seis capas y sus límites de interpretación.

| Ruta y fragmento | Destino |
| --- | --- |
| `/#explora-madre-de-dios` | Vista estática y acceso al Atlas desde Inicio. |
| `/territorio.html#explora-madre-de-dios` | Entrada histórica del visor regional. |
| `/territorio.html#atlas-mapa` | Mapa regional, búsqueda cartográfica, leyenda y consulta de elementos. |
| `/territorio.html#atlas-guia` | Guía de observación, interpretación y contraste de evidencia. |
| `/territorio.html#atlas-metadatos` | Procedencia, fechas, escalas, CRS, unidades y límites de las seis capas. |
| `/territorio.html#atlas-lecturas` | Acceso a los capítulos territoriales y a la práctica «Practica cómo leer un paisaje». |
| `/territorio.html#territorio-panel` | Panel histórico de información de los elementos. |
| `/region.html#conoce-distrito-…` | Destino directo de cada distrito en la sección provincial. |
| `/areas-protegidas.html#explorar` | Visor de conservación y enlace de regreso al Atlas regional. |
| `/areas-protegidas.html#ficha-…` | Fichas de las seis áreas nacionales del visor de conservación. |

Los fragmentos de las lecturas previas y `#territorio-actividades` conservan su destino. Las selecciones administrativas apuntan a las fichas de [Nuestra región](../region.html#conoce-provincias) y las de conservación a sus fichas en [Áreas protegidas](../areas-protegidas.html#explorar). Los accesos entre visores mantienen el contexto de las fuentes.

## Accesos de Ambiente y conservación · Fase 07

Inicio conserva `/#ambiente` como entrada con tres destinos: [Ambiente](../ambiente.html), [Áreas protegidas](../areas-protegidas.html) y [Manejo del bosque](../flora.html#flora-manejo). Los contenidos antes resumidos en cuatro tarjetas se consultan en sus lecturas originales, con accesos desde Territorio y el buscador.

| Acceso | Destino |
| --- | --- |
| Transformaciones del bosque | [Ambiente · Bosques](../ambiente.html#bosques) |
| Agua y contaminación | [Ambiente · Agua](../ambiente.html#agua) |
| Observación, datos geográficos y satélites | [Ambiente · Monitoreo](../ambiente.html#monitoreo) |
| Conservación y gestión | [Ambiente · Respuestas](../ambiente.html#respuestas) |
| `/ambiente.html#areas-protegidas` | Contexto ambiental y acceso a las lecturas, fichas y visor de Áreas protegidas. |
| `/ambiente.html#manejo-sostenible` | Diferencias entre respuestas y acceso a la lectura de manejo forestal en Flora. |
| `/ambiente.html#actividades-ambiente` | Actividades y lecturas relacionadas sobre evidencia ambiental. |
| `/areas-protegidas.html#fichas-anp` | Índice y lectura de las seis fichas de áreas de administración nacional. |

Los capítulos históricos de Ambiente, las referencias individuales y los fragmentos de cada ficha conservan sus destinos. El visor `/areas-protegidas.html#explorar` mantiene sus vínculos con fichas, filtros, fuentes y Atlas regional. [Ambiente y conservación](ambiente-conservacion-v2.md)

## Accesos de Ciencia y conocimiento · Fase 08

| Acceso | Destino |
| --- | --- |
| `/#investigaciones` | Entrada de Ciencia desde Inicio, con video y control de pausa. |
| `/ciencia.html` | Entrada temática de Ciencia e investigaciones. |
| `/ciencia.html#investigaciones-destacadas` | Lecturas de estudios sobre la castaña y el uso del bosque. |
| `/ciencia.html#estudio-rockwell-2015` | Lectura del estudio de Rockwell y colaboradores, con su DOI y ficha bibliográfica. |
| `/ciencia.html#estudio-thomas-2017` | Lectura del estudio de Thomas y colaboradores, con su DOI y ficha bibliográfica. |
| `/ciencia.html#ciencia-biblioteca` | Acceso al catálogo de 78 referencias. |
| `/ciencia.html#ciencia-datos` | Indicadores, descargas de Castaña, Atlas y metadatos. |
| `/ciencia.html#metodos-investigacion` | Observación en campo, imágenes satelitales, SIG y monitoreo ambiental. |
| `/ciencia.html#ciencia-fuentes` | Acceso a los criterios editoriales, cartográficos y visuales. |
| `/ciencia.html#colaboracion-cientifica` | Envío de aportes mediante el canal existente en `/#colabora`. |
| `/biblioteca.html#titulo-doc-rockwell` y `#titulo-doc-thomas` | Fichas del catálogo con los accesos originales. |

La Fase 08 agrega una ruta canónica a las doce de la Fase 07 y parte de sus 758 identificadores registrados. Se conservan los destinos de las citas y los enlaces a los originales. [Ciencia y conocimiento](ciencia-conocimiento-v2.md) · [Biblioteca digital](biblioteca-digital-v2.md)

## Accesos de Aula EcoSelva · Fase 09

| Ruta o fragmento | Propósito |
| --- | --- |
| `/aula.html` | Entrada de aprendizaje del menú Aprende y de Inicio. |
| `#aula-recorridos` | Siete recorridos por tema con materiales en su ubicación principal. |
| `#aula-actividades` | Índice de las seis experiencias y guía de los tres niveles. |
| `#aula-reconocer-region`, `#aula-interpretar-paisaje`, `#aula-relaciones-bosque` | Experiencias de geografía, observación y ecosistemas. |
| `#aula-interpretar-mapa`, `#aula-cambios-bosque`, `#aula-leer-investigacion` | Experiencias de cartografía, conservación y lectura científica. |
| `#aula-glosario` | Dieciséis conceptos y navegación alfabética. |
| `#aula-docentes` | Tres guías para trabajar con fuentes y preguntas. |

[Aula EcoSelva e inventario educativo](aula-ecoselva-v2.md)

## Accesos consolidados · Fase 10.A

| Ruta o fragmento anterior | Acceso vigente |
| --- | --- |
| `/#quienes-somos` | Presentación breve y enlace al propósito en `/sobre-ecoselva.html#quienes-somos`. |
| `/#colabora` y `/#contacto` | Enlaces directos en la portada a `/sobre-ecoselva.html#colabora` y `/sobre-ecoselva.html#contacto`. |
| `/#seguir-explorando`, `/#conexiones-titulo` y `/#explorar-titulo` | Accesos históricos a la sección de lecturas complementarias de Sobre EcoSelva. |
| `/#investigaciones-video` | Acceso histórico al video con reproducción manual. [Material institucional](../sobre-ecoselva.html#investigaciones-video) |
| `/#biblioteca` | Acceso al catálogo desde Ciencia en Inicio. |
| `/sobre-ecoselva.html#privacidad` | Aviso y control de estadísticas opcionales. |
| `/aula.html#aula-*` | Los enlaces profundos a actividades revelan su práctica y conservan las fuentes, la alternativa HTML y la impresión. |
