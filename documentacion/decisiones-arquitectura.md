# Decisiones de arquitectura de EcoSelva 2.0

## 2026-12-05 · Línea base y flujo

**Aprobada para integración local.** Partir de `c0ad648b1d1235776ac4873161c549df6e3cee79`, el commit confirmado en producción, con un directorio de trabajo independiente para `integracion/ecoselva-v2`. La rama auditada `aa976db09509c1b84b5adeebb0dfaaa1d4223687` aporta cambios selectivos. La fase de diseño se regirá por la [visión oficial](vision-ecoselva-v2.md).

El respaldo conserva las referencias Git. El ZIP de GitHub Pages devolvió HTTP 401 en el entorno disponible. La reconstrucción local de `7f5658f51237` coincidió con las 18 huellas públicas comprobadas. Su empaquetado corresponde al respaldo local. El registro externo de restauración contiene las huellas y el procedimiento para recuperar ambas copias.

## 2026-12-05 · Caché y publicación

**Aplicada localmente.** Incorporar `herramientas/verificar_cache.cjs` al flujo de verificación con el trabajador de servicio de `main`. La prueba comprueba recursos versionados, recuperación offline y conservación de cachés ajenas. La prueba desde el artefacto de producción reprodujo la recuperación de una portada anterior al quedar sin conexión con una URL parametrizada ya visitada. El trabajador consulta primero la coincidencia exacta y mantiene la clave de caché de la línea base. Cualquier cambio en el versionado automático del trabajador requiere validación propia con clientes que ya tienen una versión almacenada.

La generación parte de los archivos fuente. El [flujo de actualización](../ACTUALIZAR-GITHUB.md) describe las herramientas y el artefacto. La integración local precede a cualquier autorización de publicación.

## 2026-12-05 · Destino educativo y fuentes ambientales

**Aplicada localmente.** Recuperar la práctica de tres pasos en `territorio.html#territorio-actividades`. Las relaciones entre ambientes, geografía y personas vuelven a tener destinos propios. Los cambios del bosque, el monitoreo y sus cinco referencias permanecen en Ambiente y los enlaces previos conservan un acceso equivalente. El [inventario de rutas](inventario-rutas.md) registra la cobertura.

La fotografía del río Tambopata de Andreas König se usa en Inicio para ubicar el paisaje y en Territorio para identificar un ambiente visible. Ambos usos conservan la procedencia, la licencia CC BY-SA 3.0 y el contexto del encuadre. La prueba de unicidad admite ese par de páginas y documenta el otro uso compartido preexistente: la vista satelital de agua ilustra un meandro en Inicio y los límites de interpretación de imágenes en Ambiente. Su autor, ubicación y licencia siguen pendientes de documentación según la [auditoría de imágenes](auditoria-imagenes.md). La ilustración conceptual de observación de campo queda en Ambiente, con su identificación como ilustración creada con IA.

## 2026-12-05 · Alcance de los recuentos de fauna

**Pendiente de revisión científica.** El reporte de CEPLAN de diciembre de 2024 cita los valores 214, 755, 132 y 124 al describir áreas naturales protegidas. En el pasaje no se documentan el alcance geográfico exacto, el periodo o el método de esos recuentos. Se mantienen los valores y el enlace en el registro. La descripción de lectura y de catálogo los presenta como cifras citadas por la fuente. [Informe de CEPLAN, página 23](https://cdn.www.gob.pe/uploads/document/file/7432540/6332224-19-madre-de-dios_informacion-para-el-planeamiento-con-enfoque-territorial_dic2024.pdf?v=1735362686#page=23)

## Fase 01 · Arquitectura temática y destinos

**Aprobada para desarrollo local.** El punto de restauración de la Fase 00.2 es `9d29b0f269a01ab4ebe476d0cf97812ad439c02e`. Se adoptó una navegación compartida de seis accesos, con Inicio en el logotipo, Sobre EcoSelva como enlace secundario y buscador global. La arquitectura aprobada quedó registrada en `47e7ec236403471a06577b162380c25268ac1f6d`. Los nombres breves Atlas, Conservación y Ciencia corresponden a sus categorías completas en la [arquitectura de información](arquitectura-informacion-v2.md).

Se conservaron las nueve canónicas, los 86 puentes, los fragmentos recuperados y los enlaces parametrizados de fauna. Una pieza conserva su URL y ubicación principal; los accesos desde otras categorías enlazan ese mismo contenido. Atlas regional y visor de Áreas protegidas mantienen sus ámbitos. Aprende reúne materiales existentes mediante enlaces directos, y los futuros centros temáticos, fichas territoriales y recursos docentes se documentan como desarrollos posteriores.

El menú usa controles HTML nativos para abrir los destinos sin JavaScript. La mejora progresiva organiza foco, estado activo y cierre mediante Escape. El generador de navegación mantiene la cabecera y los pies compartidos; la paleta, los tokens, los modelos de datos y la tecnología del portal son los de la línea base.

## Fase 02 · Dirección artística y prototipos

**Aprobada para implementación local.** El punto de restauración es `d56706d934b571ac01da4311570f70c9dce92f62`. La propuesta recomienda una cabecera editorial clara, una superficie de papel, titulares serif y fotografías documentales sin una capa general de oscurecimiento. La galería también muestra la cabecera verde profunda. La comparación tipográfica usa sustitutos locales hasta disponer de Source Serif 4, Inter y Manrope para una comprobación en igualdad de condiciones.

La galería, sus estilos y su comportamiento viven bajo `documentacion/prototipos-fase-02/`. La Fase 02 conserva la navegación aprobada y reutiliza los scripts del menú y el buscador para probar los estados. El cierre del aviso guarda su preferencia en una clave propia de la galería. El flujo de publicación toma recursos desde las entradas del portal y excluye la galería y los resultados de prueba.

La Fase 03 aplica la variante clara y concreta el uso de tipografías, marca, tokens y aviso. La documentación preserva separadamente los criterios científicos de los visores. [Dirección artística](direccion-artistica-v2.md) · [Sistema visual](sistema-diseno-v2.md) · [Componentes](componentes-visuales-v2.md)


## Fase 03 · Portada, tipografía y caché

**Aplicada localmente.** El punto de restauración de la Fase 03 es `838b4b4ddcb7a35ce36c6b96923084a69517106e`. Inicio organiza las nueve entradas aprobadas y conserva sus rutas, lecturas, fuentes y enlaces profundos. Los visores se abren desde sus rutas propias. La portada emplea el mapa base existente como figura y enlaza a métodos y visor. El recuento de la Biblioteca deriva de su catálogo durante la generación.

El generador sirve la variante clara a las nueve rutas. Las fuentes WOFF2 latinas y sus avisos OFL forman parte del artefacto. La caché `ecoselva-v2-portada-1` incorpora la CSS de Inicio, las fuentes y las versiones de la fotografía de portada. Se mantiene la clave de cierre del comunicado. [Rediseño de Inicio](redisenio-portada-v2.md) · [Componentes](componentes-visuales-v2.md)

## Fase 04 · Nuestra región, Historia y compatibilidad

**Aplicación local.** `region.html` concentra el localizador, las fichas provinciales y las fuentes de ubicación. Inicio conserva las cifras y la entrada regional resumida. Los enlaces heredados en Inicio usan el mecanismo de puentes existente y conservan un enlace manual sin JavaScript. Los contextos que apuntan al bloque de fuentes mantienen el acceso mediante ese puente.

La cabecera compartida conserva los 25 destinos y dirige Ubicación y provincias, Geografía y clima y Pueblos y cultura a Región. Historia regional conserva la ruta `historia.html` y sus capítulos. Las lecturas territoriales y el Atlas regional conservan la URL y el comportamiento de `territorio.html`. La revisión integral del Atlas queda en la Fase 06. [Inventario de rutas](inventario-rutas.md) · [Nuestra región](nuestra-region-v2.md)

## Fase 05 · Naturaleza, Flora, Fauna y fichas de especies

`naturaleza.html` reúne las entradas a plantas, animales, ecosistemas y actividades. Flora y Fauna conservan lecturas de detalle en rutas autónomas, y los capítulos sobre bosques, ríos y humedales permanecen en Territorio. Inicio presenta entradas breves y conserva las historias y los accesos históricos. [Inventario de rutas](inventario-rutas.md) · [Naturaleza](naturaleza-v2.md)

Flora conserva su modelo, su generación y los alcances de los dos recuentos forestales. Fauna utiliza los cuatro grupos y doce ejemplos documentados, con lectura HTML y enlaces directos. El material de CEPLAN mantiene los valores y la fecha documental, junto con las limitaciones conocidas de su alcance, periodo y método. [Rediseño de Flora y Fauna](redisenio-flora-fauna-v2.md)

La ficha de castaña conserva niveles, indicadores, referencias, glosario, fórmula de cita y descargas. Su plantilla sirve de base para futuras fichas con evidencia suficiente, con campos ajustables al tipo de especie. [Plantilla de ficha](plantilla-ficha-ecoselva.md)

## Fase 05 · Punto de restauración aceptado

La revisión visual de las fases 04 y 05 sirvió de base para la Fase 06. El cierre de Naturaleza, Flora, Fauna y Castaña queda en `0958e22d6ff4fdf902d352e35db4dd3f342cc585`, en la rama local `integracion/ecoselva-v2`.

## Fase 06 · Atlas regional y visor de conservación

`territorio.html` se mantiene como ruta canónica del Atlas. El mapa, la guía, los metadatos y el sumario de lecturas tienen fragmentos propios. Los enlaces heredados y el acceso estático desde Inicio siguen disponibles. Este diseño conserva el visor SVG, sus registros y la carga según la intención de consulta. [Inventario de rutas](inventario-rutas.md) · [Atlas interactivo](atlas-interactivo-v2.md)

`areas-protegidas.html#explorar` conserva un visor específico de seis áreas nacionales. Su leyenda, filtros por categoría, vínculos a fichas y referencias describen los datos de conservación. Los dos visores ofrecen navegación contextual y cada uno conserva su alcance, su metodología y sus fuentes. La revisión integral de Ambiente y Conservación queda en la Fase 07. [Inventario cartográfico](inventario-cartografico.md)

La práctica de lectura de paisajes mantiene su destino. El Atlas guía la comparación de capas desde la observación hasta la interpretación y la evidencia que permitiría respaldarla. Una coincidencia espacial por sí sola deja abierta la explicación. Las actividades que requieran más desarrollo pedagógico corresponden a la Fase 09. [Hoja de ruta](hoja-de-ruta-v2.md)

Las correcciones de la revisión visual se concentran en la lectura del localizador, el acceso a provincias y distritos y la correspondencia de la fotografía con la ficha consultada en Fauna. La ficha de fauna indica cuando falta una foto individual.

## Fase 06 · Cierre de la revisión visual

El cierre del Atlas quedó registrado en `161c8d2c1ce68d2654fb34c21a745b39ec769621`, con el artefacto local `74448b8fa06e` como base de la Fase 07. El panel de capas se sitúa por encima del mapa en tableta, las seis casillas quedan en el flujo de la página en móvil y las leyendas se leen completas. Provincias es la capa inicial y la que se recupera al restablecer. La selección directa de los elementos superpuestos sigue disponible. La ficha de fauna sin fotografía ocupa el espacio de lectura disponible. [Informe del Atlas](atlas-interactivo-v2.md)

## Fase 07 · Ambiente y conservación en sus rutas propias

`ambiente.html` reúne la presentación, los procesos y presiones, los métodos de observación y monitoreo, las respuestas documentadas y los accesos de aprendizaje. El contenido de los cuatro resúmenes de Inicio se consulta en sus fragmentos existentes de Ambiente. `/#ambiente` ofrece tres accesos editoriales a Ambiente, Áreas protegidas y Manejo del bosque. [Rediseño de Inicio](redisenio-portada-v2.md)

`areas-protegidas.html` ordena el contexto, la lectura de las superficies, las seis fichas de administración nacional y el visor de conservación. Los datos de área total y porción departamental conservan sus ámbitos. El visor temático y el Atlas regional mantienen fuentes, metodologías y alcances propios con enlaces en ambos sentidos. La información sensible sobre pueblos indígenas en aislamiento se trata según el [control de Áreas protegidas](control-areas-protegidas.md).

El [informe de Ambiente y conservación](ambiente-conservacion-v2.md) acompaña la implementación local en `integracion/ecoselva-v2` sobre el punto de restauración de la Fase 06. Las rutas, referencias y datos conservan su trazabilidad. [Inventario de rutas](inventario-rutas.md)

## Fase 07 · Punto de restauración

El cierre local de Ambiente y conservación quedó registrado en `3b2f1a4fa1a16621ef46964553382d14599ff1a7`. El artefacto corregido `73c36534bfd7` sirve de base para la Fase 08, con doce rutas y 758 identificadores registrados. Las fichas de Áreas protegidas reúnen la categoría, el nombre y la lectura en una composición que evita repetir encabezados al desplegar. [Ambiente y conservación](ambiente-conservacion-v2.md)

## Fase 08 · Ciencia y conocimiento

`ciencia.html` concentra la interpretación editorial de las investigaciones, los métodos, los datos, las fuentes y la colaboración científica. Los estudios explicados de Rockwell y Thomas tienen fragmentos propios y enlazan con sus publicaciones originales y las fichas del catálogo. El contraste de Thomas reutiliza mediciones de Rockwell en un subconjunto de árboles. El contexto de estas lecturas se conserva también en Castaña y en Historia.

`biblioteca.html` conserva los 78 registros. Los filtros separan tema y tipo documental. La copia bibliográfica señala las referencias parciales y la exportación RIS se limita a los dos artículos con metadatos cotejados. El catálogo se genera desde `datos/fuentes.json`. [Biblioteca digital](biblioteca-digital-v2.md)

Inicio conserva `/#investigaciones` como acceso breve, con el video aportado y su control de pausa. Fuentes y metodología mantiene sus ocho bloques y añade una guía para leer las fechas y un acceso a créditos. Los indicadores y descargas de Castaña y los dos visores cartográficos conservan sus rutas. [Ciencia y conocimiento](ciencia-conocimiento-v2.md)

## Fase 09 · Aula EcoSelva

`aula.html` reúne la navegación educativa y añade seis experiencias pequeñas. El paisaje de tres pasos se practica en Territorio y se amplía en Aula con una pregunta de evidencia. Historia conserva la cronología y sus reflexiones. Las preguntas abiertas de Historia se incorporan a la guía docente. El glosario educativo enlaza sus contextos y conserva el acceso al vocabulario especializado de Castaña.

Las fichas de práctica usan controles nativos y explicaciones HTML. JavaScript actualiza una región de estado. Las respuestas se procesan localmente y no se incluyen etiquetas de Analytics en Aula. Los estilos de impresión permiten imprimir la experiencia seleccionada desde su URL con fragmento. [Modelo pedagógico](modelo-pedagogico-v2.md)

## Fase 10.A · Portada, privacidad y caché

La ruta `sobre-ecoselva.html` concentra el desarrollo institucional de Inicio. Los identificadores históricos siguen en Inicio para que los enlaces anteriores conserven su función. El menú, los pies, el buscador y el sitemap enlazan la página canónica.

La etiqueta de estadísticas deja de cargarse como script inmediato. El visitante puede conceder o revocar la autorización en el dominio público. La medición explícita usa la ruta sin parámetros ni fragmentos. El código excluye Aula y la vista local. El ensayo se realiza con solicitudes simuladas. [Documentación de Google sobre datos de Analytics](https://support.google.com/analytics/answer/6004245)

El trabajador de servicio conserva los recursos esenciales y ofrece un mensaje específico si la página solicitada no está guardada. Se verifica su actualización desde la base de la Fase 09 y desde los recursos esenciales de la versión pública precedente.

## 2026-12-13 · Hotfix 2.0.1 de actualización PWA

La preparación de publicación inserta en el trabajador de servicio el mismo identificador que marca los HTML y los recursos versionados. Lo calcula antes de insertar el valor, a partir de las fuentes. Cada build publicado tiene su caché propia con prefijo `ecoselva-v2.0.1-`.

La instalación solicita los recursos esenciales con `cache: 'reload'` y una URL que incluye el identificador del build. Comprueba que cada HTML corresponde al build antes de escribir la caché. Ante una respuesta antigua o una descarga fallida, el navegador conserva el trabajador activo. La activación espera a que terminen los clientes del trabajador anterior y retira las cachés de EcoSelva después de la instalación completa.

La prueba de migración usa los artefactos de producción anterior, del piloto y del candidato. Comprueba una precarga con vigencia HTTP de 600 segundos, cambios de trabajador entre pestañas, reapertura y las 15 rutas en desconexión. [Prueba de migración](../herramientas/verificar_migracion_pwa.cjs)

## 2026-12-26 · Dominio de EcoSelva

Se adopta `https://ecoselvamdd.org.pe` como dirección canónica de las páginas públicas. La publicación sigue en GitHub Pages. El sitemap, las vistas previas al compartir y la comprobación de rutas usan el nuevo origen. La ficha de Castaña usa su URL canónica al generar la cita y los metadatos. El manifiesto y el trabajador de servicio resuelven rutas en el dominio desde el que se abre la aplicación. Cada dominio tiene su propio almacenamiento en el navegador.
